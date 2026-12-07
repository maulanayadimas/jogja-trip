const ALLOWED = /(^|\.)google\.com$|(^|\.)google\.co\.id$|(^|\.)goo\.gl$|^share\.google$/i;

const UA_BROWSER = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const UA_CURL = "curl/8.7.1";

function allowed(url) {
  return url.protocol === "https:" && ALLOWED.test(url.hostname);
}

function extractName(finalUrl, html) {
  try {
    const u = new URL(finalUrl);
    const q = u.searchParams.get("q");
    if (q) return q.replace(/\+/g, " ").trim();
  } catch { /* ignore */ }

  const place = finalUrl.match(/\/maps\/place\/([^/@?]+)/);
  if (place) {
    try { return decodeURIComponent(place[1].replace(/\+/g, " ")).trim(); } catch { /* ignore */ }
  }

  const og = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);
  if (og) return og[1].replace(/\s*-\s*Google Maps\s*$/i, "").trim();

  const title = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (title) return title[1].replace(/\s*-\s*Google Maps\s*$/i, "").trim();
  return "";
}

function extractCoords(finalUrl, html) {
  const m = finalUrl.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)
    || finalUrl.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
    || html.match(/"latitude"\s*:\s*(-?\d+\.\d+)[\s\S]{0,120}"longitude"\s*:\s*(-?\d+\.\d+)/);
  if (!m) return null;
  return [+m[1], +m[2]];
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
    let finalUrl = current.href;
    let html = "";
    for (let i = 0; i < 6; i++) {
      const response = await fetch(current.href, {
        redirect: "manual",
        headers: {
          "user-agent": UA,
          "accept-language": "id-ID,id;q=0.9,en;q=0.8",
          "accept": "text/html,application/xhtml+xml"
        }
      });

    // Google serves a JS shell to browser UAs for goo.gl Maps links; retry like curl.
    const genericName = !name || /^(google maps|google search)$/i.test(name);
    if (genericName && !coords && /(^|\.)goo\.gl$/i.test(start.hostname)) {
      ({ finalUrl, html } = await resolveChain(start, UA_CURL));
      name = extractName(finalUrl, html);
      coords = extractCoords(finalUrl, html);
    }

    res.status(200).json({
      url: finalUrl,
      name,
      lat: coords ? coords[0] : null,
      lng: coords ? coords[1] : null
    });
  } catch (err) {
    res.status(502).json({ error: "resolve failed", detail: String(err && err.message || err) });
  }
};