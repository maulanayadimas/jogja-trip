const ALLOWED = /(^|\.)google\.com$|(^|\.)google\.co\.id$|(^|\.)goo\.gl$|^share\.google$|(^|\.)g\.co$/i;

const UA_BROWSER = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const UA_CURL = "curl/8.7.1";

function allowed(url) {
  return url.protocol === "https:" && ALLOWED.test(url.hostname);
}

function decode(value) {
  const raw = String(value || "");
  try { return decodeURIComponent(raw.replace(/\+/g, " ")); }
  catch { return raw.replace(/\+/g, " "); }
}

function cleanName(value) {
  return decode(value)
    .replace(/\s*[-–—·|]\s*Google Maps\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function splitLabel(value) {
  const full = cleanName(value);
  const comma = full.indexOf(",");
  if (comma < 1) return { name: full, address: "" };
  return {
    name: full.slice(0, comma).trim(),
    address: full.slice(comma + 1).trim()
  };
}

function isCoord(value) {
  return /^-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?$/.test(String(value || "").trim());
}

function validCoords(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

function coordsFromValue(value) {
  if (!value) return null;
  const m = decode(value).match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const lat = +m[1], lng = +m[2];
  return validCoords(lat, lng) ? [lat, lng] : null;
}

function extractName(finalUrl, html) {
  try {
    const u = new URL(finalUrl);
    for (const key of ["q", "query", "destination", "daddr", "name"]) {
      const value = u.searchParams.get(key);
      if (value && !isCoord(value) && !/^place_id:/i.test(value)) {
        const name = splitLabel(value).name;
        if (name) return name;
      }
    }
  } catch { /* ignore */ }

  const place = finalUrl.match(/\/maps\/(?:place|search)\/([^/@?]+)/);
  if (place) {
    const name = splitLabel(place[1]).name;
    if (name && !/^place_id:/i.test(name) && !isCoord(name)) return name;
  }

  const dataName = finalUrl.match(/!2s([^!]+)/);
  if (dataName) {
    const name = splitLabel(dataName[1]).name;
    if (name && !isCoord(name)) return name;
  }

  const og = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);
  if (og) return splitLabel(og[1]).name;

  const title = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (title) return splitLabel(title[1]).name;
  return "";
}

function extractAddress(finalUrl, html) {
  try {
    const u = new URL(finalUrl);
    for (const key of ["q", "query", "destination", "daddr", "name"]) {
      const value = u.searchParams.get(key);
      if (!value || isCoord(value) || /^place_id:/i.test(value)) continue;
      const address = splitLabel(value).address;
      if (address) return address;
    }
  } catch { /* ignore */ }

  const place = finalUrl.match(/\/maps\/(?:place|search)\/([^/@?]+)/);
  if (place) {
    const address = splitLabel(place[1]).address;
    if (address) return address;
  }

  const dataName = finalUrl.match(/!2s([^!]+)/);
  if (dataName) {
    const address = splitLabel(dataName[1]).address;
    if (address) return address;
  }

  const structured = html.match(/"formatted_address"\s*:\s*"([^"]+)"/i)
    || html.match(/"formattedAddress"\s*:\s*"([^"]+)"/i)
    || html.match(/"address"\s*:\s*"([^"]+)"/i)
    || html.match(/itemprop=["']streetAddress["'][^>]*content=["']([^"']+)/i);
  if (structured) return cleanName(structured[1]);

  const description = html.match(/<meta[^>]+(?:name|property)=["'](?:og:)?description["'][^>]+content=["']([^"']+)/i);
  if (description) {
    const text = cleanName(description[1]);
    const street = text.match(/(?:·|\.)\s*((?:Jl\.|Jalan)\s.+)$/i);
    if (street) return street[1];
  }
  return "";
}

function extractCoords(finalUrl, html) {
  const n = "(-?\\d+(?:\\.\\d+)?)";
  const direct = finalUrl.match(new RegExp(`!3d${n}!4d${n}`))
    || finalUrl.match(new RegExp(`@${n},${n}`));
  if (direct) {
    const lat = +direct[1], lng = +direct[2];
    if (validCoords(lat, lng)) return [lat, lng];
  }

  try {
    const u = new URL(finalUrl);
    for (const key of ["q", "ll", "sll", "query", "destination", "daddr", "center", "coords"]) {
      const coords = coordsFromValue(u.searchParams.get(key));
      if (coords) return coords;
    }
  } catch { /* ignore */ }

  const m = html.match(/"latitude"\s*:\s*(-?\d+(?:\.\d+)?)[\s\S]{0,160}"longitude"\s*:\s*(-?\d+(?:\.\d+)?)/)
    || html.match(/"lat"\s*:\s*(-?\d+(?:\.\d+)?)[\s\S]{0,80}"lng"\s*:\s*(-?\d+(?:\.\d+)?)/);
  if (!m) return null;
  const lat = +m[1], lng = +m[2];
  return validCoords(lat, lng) ? [lat, lng] : null;
}

async function resolveChain(start, ua) {
  let current = start;
  for (let i = 0; i < 6; i++) {
    const response = await fetch(current.href, {
      redirect: "manual",
      headers: {
        "user-agent": ua,
        "accept-language": "id-ID,id;q=0.9,en;q=0.8"
      }
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) throw new Error("redirect without location");
      const next = new URL(location, current);
      if (!allowed(next)) throw new Error("redirect host not allowed");
      current = next;
      continue;
    }

    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return { finalUrl: current.href, html: await response.text() };
  }
  throw new Error("too many redirects");
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  const raw = req.query.url;
  const target = Array.isArray(raw) ? raw[0] : raw;
  if (!target || typeof target !== "string") {
    res.status(400).json({ error: "url required" });
    return;
  }

  let start;
  try { start = new URL(target); } catch {
    res.status(400).json({ error: "invalid url" });
    return;
  }
  if (!allowed(start)) {
    res.status(400).json({ error: "host not allowed" });
    return;
  }

  try {
    let { finalUrl, html } = await resolveChain(start, UA_BROWSER);
    let name = extractName(finalUrl, html);
    let address = extractAddress(finalUrl, html);
    let coords = extractCoords(finalUrl, html);

    // Google serves a JS shell to browser UAs for goo.gl Maps links; retry like curl.
    const genericName = !name || /^(google maps|google search)$/i.test(name);
    if (genericName && !coords && /(^|\.)goo\.gl$/i.test(start.hostname)) {
      ({ finalUrl, html } = await resolveChain(start, UA_CURL));
      name = extractName(finalUrl, html);
      address = extractAddress(finalUrl, html);
      coords = extractCoords(finalUrl, html);
    }

    res.status(200).json({
      url: finalUrl,
      name,
      address,
      lat: coords ? coords[0] : null,
      lng: coords ? coords[1] : null
    });
  } catch (err) {
    res.status(502).json({ error: "resolve failed", detail: String(err && err.message || err) });
  }
};