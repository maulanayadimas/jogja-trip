/* global L, PLACES, DEFAULT_STATE */
(() => {
  "use strict";

  const CATS = {
    budaya: { label: "Budaya" },
    alam: { label: "Alam" },
    kuliner: { label: "Kuliner" },
    kopi: { label: "Kopi" },
    belanja: { label: "Belanja" },
    wellness: { label: "Wellness" },
    olahraga: { label: "Olahraga" },
    lainnya: { label: "Lainnya" }
  };
  const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  // Jam buka dalam menit (buka, tutup) untuk tempat dengan jam yang sudah dicek.
  const OPEN = {
    "pasar-ngasem": [300, 1020],
    "makmur": [600, 1290],
    "palka": [600, 1290],
    "taman-sari": [540, 900],
    "wangi-lab": [540, 1260],
    "bakmi-gandhok": [960, 1320],
    "jagongan": [480, 1380],
    "hayati": [420, 1320],
    "tekoff": [420, 1320],
    "samasta": [540, 1320],
    "artomoro": [600, 1320],
    "space-roastery": [0, 1440],
    "kopicham": [420, 1320],
    "kopi-klotok": [390, 1320],
    "kopi-merapi": [420, 1440],
    "buku-akik": [600, 1110],
    "bunker": [0, 1440],
    "canopea": [480, 1320],
    "gesing": [360, 1080],
    "laguna-depok": [360, 1140],
    "gang-soka": [540, 1020],
    "lega-legi": [480, 1320],
    "omore": [480, 1380],
    "ullen": [510, 960],

    /* tempat tambahan */
    "malioboro": [0, 1440],
    "keraton": [480, 900],
    "vredeburg": [480, 960],
    "sonobudoyo": [480, 960],
    "taman-pintar": [540, 960],
    "alun-alun-kidul": [0, 1440],
    "gembira-loka": [480, 960],
    "prambanan": [390, 1020],
    "ratu-boko": [360, 1020],
    "parangtritis": [0, 1440],
    "gumuk-pasir": [0, 1440],
    "heha-sky-view": [600, 1320],
    "obelix-hills": [600, 1320],
    "kalibiru": [420, 1020],
    "merapi-park": [480, 1020],
    "pasar-kotagede": [300, 1020],
    "sate-klathak": [600, 1260],
    "gudeg-yu-djum": [360, 1260],
    "raminten": [600, 1380],
    "bakpia-pathok": [420, 1260],
    "hutan-pinus": [420, 1020],
    "jomblang": [480, 840],
    "timang": [480, 1020],
    "heha-ocean": [480, 1200],
    "tugu": [0, 1440],

    /* viral Sep–Des 2026 */
    "kebun-amarilis": [420, 1020],
    "teras-menoreh": [480, 1260],
    "pantai-glagah": [0, 1440],
    "ibarbo-park": [540, 1260],
    "tumpeng-menoreh": [0, 1440],
    "wonderville": [540, 1260],
    "oase-malioboro": [600, 1320],
    "blue-butter": [600, 1320],
    "stonehenge": [450, 1020],
    "titik-tentram": [900, 1320],
    "rolas-intimate": [480, 1320],
    "on-the-rock": [420, 1320],
    "pictniq": [480, 1020]
  };

  const TRANSPORT_MODES = {
    motor: {
      label: "Motor pribadi", perKm: 10000 / 45, daily: 0, parking: 2000,
      capacity: 2, online: false, note: "Pertalite Rp10.000/L, ±45 km/L, 1 motor untuk 2 orang."
    },
    car: {
      label: "Mobil pribadi", perKm: 10000 / 12, daily: 0, parking: 5000,
      capacity: 4, online: false, note: "Pertalite Rp10.000/L, ±12 km/L, 1 mobil untuk 4 orang."
    },
    rental: {
      label: "Sewa mobil lepas kunci", perKm: 10000 / 12, daily: 350000, parking: 5000,
      capacity: 4, online: false, note: "±Rp350 rb/hari + BBM + parkir."
    },
    rental_driver: {
      label: "Sewa mobil + driver", perKm: 0, daily: 600000, parking: 5000,
      capacity: 4, online: false, note: "±Rp600 rb/hari; BBM biasanya termasuk."
    },
    ojek: {
      label: "Ojek online", perKm: 2500, base: 8000, daily: 0, parking: 0,
      capacity: 1, online: true, note: "±Rp2.500/km + biaya dasar; 1 motor per orang."
    },
    gocar: {
      label: "Mobil online", perKm: 4500, base: 10000, daily: 0, parking: 0,
      capacity: 4, online: true, note: "±Rp4.500/km + biaya dasar; 1 mobil untuk 4 orang."
    },
    rental_motor: {
      label: "Sewa motor (Booyah)", perKm: 10000 / 45, daily: 60000, parking: 2000,
      capacity: 2, online: false, rentalMotor: true,
      note: "Honda Beat Rp60 rb/hari · Booyah, depan Stasiun Lempuyangan · 2 helm SNI + jas hujan."
    }
  };

  const MOTOR_RENTALS = [
    { id: "beat", name: "Honda Beat FI", price: 60000 },
    { id: "vario110", name: "Honda Vario 110 FI", price: 65000 },
    { id: "genio", name: "Honda Genio New", price: 70000 },
    { id: "xride", name: "Yamaha X-Ride 125 New", price: 70000 },
    { id: "beat-street", name: "Honda Beat Street", price: 75000 },
    { id: "vario125", name: "Honda Vario 125 FI", price: 75000 },
    { id: "vario150", name: "Honda Vario 150", price: 85000 },
    { id: "nmax", name: "Yamaha NMAX", price: 120000 }
  ];

  const MOTOR_VENDORS = [
    {
      name: "Booyah Rental Motor",
      area: "Depan Stasiun Lempuyangan",
      lempuyangan: true,
      map: "https://www.google.com/maps/search/?api=1&query=Stasiun+Lempuyangan+Yogyakarta",
      site: "https://booyahjogja.com/",
      wa: "https://api.whatsapp.com/send?phone=6282137074866&text=Halo%20Booyah%2C%20saya%20mau%20sewa%20motor%20di%20Jogja",
      prices: "Beat Rp60 rb · Vario 110 Rp65 rb · Genio/X-Ride Rp70 rb · Beat Street/Vario 125 Rp75 rb · Vario 150 Rp85 rb · NMAX Rp120 rb",
      notes: "2 helm SNI + jas hujan. E-KTP + 1 ID pendukung + SIM C. Khusus domisili luar Jogja."
    },
    {
      name: "Frent Jogja",
      area: "Antar-jemput area Jogja (radius 3 km)",
      site: "https://frentjogja.com/tarif-sewa-motor-jogja/",
      wa: "",
      prices: "Beat Rp70–80 rb · Beat Street/Genio Rp80 rb · Scoopy/Vario 125/Fazzio Rp90 rb · Vario 160/Filano/Stylo Rp105 rb · NMAX/PCX Rp130 rb · Vespa Rp150 rb",
      notes: "2 helm SNI + 2 jas hujan. Weekend/high season bisa beda. Add-on helm anak Rp5 rb, kursi anak/phone holder Rp20 rb."
    },
    {
      name: "Sindu Trans",
      area: "Antar-jemput hotel/stasiun area Jogja",
      site: "https://www.sindutrans.com/sewa-motor-jogja/",
      wa: "https://wa.me/6287829609156?text=Halo%20Sindu%20Trans%2C%20saya%20mau%20sewa%20motor%20di%20Jogja",
      prices: "Beat/Vario 125 Rp75 rb · NMAX/PCX Rp100 rb · 3 hari Rp200–275 rb · mingguan Rp400–550 rb",
      notes: "Gratis 2 helm + jas hujan. KTP + SIM C. Layanan 24 jam; harga final via WhatsApp."
    },
    {
      name: "AY Rental Motor",
      area: "Kantor Pandeyan / drop point Lempuyangan",
      lempuyangan: true,
      map: "https://www.google.com/maps/search/?api=1&query=Stasiun+Lempuyangan+Yogyakarta",
      site: "https://link.ayrentalmotor.com/",
      wa: "https://wa.me/628559000794?text=Halo%20AY%20Rental%2C%20saya%20mau%20sewa%20motor%20di%20Jogja",
      prices: "Mio M3 Rp60 rb · Beat Street Rp75 rb · Scoopy Rp85 rb · Vario 125 Rp100 rb · Stylo Rp120 rb · PCX Rp130 rb · ADV Rp150 rb · Vespa Rp195 rb",
      notes: "Khusus KTP luar Jogja. Gratis antar-jemput 5 km. 2 helm, 2 jas hujan, phone holder."
    }
  ];

  const COST_DEFAULTS = {
    budaya: { ticket: [10000, 50000], food: [0, 0] },
    alam: { ticket: [5000, 30000], food: [0, 0] },
    kuliner: { ticket: [0, 0], food: [30000, 75000] },
    kopi: { ticket: [0, 0], food: [25000, 50000] },
    belanja: { ticket: [0, 0], food: [0, 0] },
    wellness: { ticket: [75000, 150000], food: [0, 0] },
    olahraga: { ticket: [0, 0], food: [0, 0] },
    lainnya: { ticket: [0, 30000], food: [0, 50000] }
  };

  // Estimasi Desember 2026, per orang.
  const COST_OVERRIDES = {
    prambanan: { ticket: [50000, 75000], food: [0, 0] },
    "ratu-boko": { ticket: [40000, 50000], food: [0, 0] },
    ullen: { ticket: [50000, 100000], food: [0, 0] },
    "taman-sari": { ticket: [15000, 25000], food: [0, 0] },
    keraton: { ticket: [15000, 20000], food: [0, 0] },
    vredeburg: { ticket: [10000, 20000], food: [0, 0] },
    sonobudoyo: { ticket: [10000, 15000], food: [0, 0] },
    "taman-pintar": { ticket: [30000, 60000], food: [0, 0] },
    "gembira-loka": { ticket: [70000, 85000], food: [0, 0] },
    malioboro: { ticket: [0, 0], food: [0, 0] },
    tugu: { ticket: [0, 0], food: [0, 0] },
    "pasar-ngasem": { ticket: [0, 0], food: [10000, 30000] },
    "alun-alun-kidul": { ticket: [0, 0], food: [10000, 30000] },
    "rumah-yuni": { ticket: [0, 0], food: [0, 0] },
    "ibarbo-park": { ticket: [30000, 85000], food: [0, 0] },
    wonderville: { ticket: [30000, 60000], food: [0, 0] },
    "oase-malioboro": { ticket: [0, 50000], food: [0, 0] },
    "blue-butter": { ticket: [0, 0], food: [30000, 60000] },
    stonehenge: { ticket: [20000, 30000], food: [0, 0] },
    "titik-tentram": { ticket: [0, 0], food: [30000, 75000] },
    "rolas-intimate": { ticket: [0, 0], food: [25000, 50000] },
    "on-the-rock": { ticket: [40000, 40000], food: [50000, 150000] },
    pictniq: { ticket: [30000, 50000], food: [0, 0] },
    "tumpeng-menoreh": { ticket: [49000, 100000], food: [30000, 75000] },
    "kebun-amarilis": { ticket: [20000, 30000], food: [0, 0] },
    "teras-menoreh": { ticket: [0, 0], food: [30000, 75000] },
    "pantai-glagah": { ticket: [5000, 10000], food: [0, 0] },
    parangtritis: { ticket: [10000, 20000], food: [0, 0] },
    pandansari: { ticket: [10000, 20000], food: [0, 0] },
    "laguna-depok": { ticket: [0, 0], food: [50000, 150000] },
    gesing: { ticket: [10000, 20000], food: [0, 0] },
    makmur: { ticket: [0, 0], food: [40000, 80000] },
    "bakmi-gandhok": { ticket: [0, 0], food: [25000, 50000] },
    jagongan: { ticket: [0, 0], food: [25000, 50000] },
    "artomoro": { ticket: [0, 0], food: [30000, 60000] },
    "lega-legi": { ticket: [0, 0], food: [30000, 75000] },
    "kopi-klotok": { ticket: [0, 0], food: [30000, 50000] },
    "kopi-merapi": { ticket: [0, 0], food: [25000, 50000] },
    canopea: { ticket: [0, 0], food: [30000, 60000] },
    "vindotys": { ticket: [0, 0], food: [50000, 100000] },
    "caffe-kotagede": { ticket: [0, 0], food: [25000, 50000] },
    prana: { ticket: [75000, 150000], food: [0, 0] },
    "pulen-ponti": { ticket: [0, 0], food: [20000, 45000] },
    "warung-pojok-mbak-yuni": { ticket: [0, 0], food: [10000, 25000] },
    "soto-kridosono": { ticket: [0, 0], food: [15000, 30000] },
    "soto-dalbe": { ticket: [0, 0], food: [20000, 35000] },
    "soto-kadipiro": { ticket: [0, 0], food: [20000, 35000] },
    "gudeg-sagan": { ticket: [0, 0], food: [20000, 40000] },
    "nasi-tempong-mas-rio": { ticket: [0, 0], food: [20000, 40000] },
    "legit-dapur-kebun": { ticket: [0, 0], food: [30000, 75000] },
    "racikan-resto": { ticket: [0, 0], food: [30000, 60000] },
    "dapur-manado": { ticket: [0, 0], food: [30000, 70000] },
    "roka-ramen": { ticket: [0, 0], food: [30000, 60000] },
    "los-ciken": { ticket: [0, 0], food: [20000, 40000] },
    "ayam-tojoyo": { ticket: [0, 0], food: [25000, 50000] },
    "yammie-patuk": { ticket: [0, 0], food: [15000, 30000] },
    "pawon-tempuran": { ticket: [0, 0], food: [30000, 75000] },
    "gudeg-bu-tekluk": { ticket: [0, 0], food: [20000, 40000] },
    "gudeg-mercon-yuyah": { ticket: [0, 0], food: [25000, 50000] },
    "sate-klatak-mbah-joyo": { ticket: [0, 0], food: [25000, 50000] }
  };

  const CUSTOM_KEY = "jogja-custom-places-v1";

  function loadCustomPlaces() {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(p => p && p.id && p.name && isFinite(p.lat) && isFinite(p.lng)).map(p => ({
        ...p,
        id: String(p.id),
        name: String(p.name).slice(0, 80),
        cat: CATS[p.cat] ? p.cat : "lainnya",
        area: p.area || "Custom",
        lat: +p.lat,
        lng: +p.lng,
        dur: Math.min(300, Math.max(10, +p.dur || 45)),
        hours: p.hours || "—",
        address: String(p.address || "").slice(0, 160),
        note: p.note || "Ditambahkan manual.",
        custom: true
      }));
    } catch { return []; }
  }

  const customPlaces = loadCustomPlaces();
  customPlaces.forEach(p => {
    if (!PLACES.some(x => x.id === p.id)) PLACES.push(p);
  });

  const PLACE_BY_ID = Object.fromEntries(PLACES.map(p => [p.id, p]));
  const PLACE_INDEX = new Map(PLACES.map((p, i) => [p.id, i + 1]));
  const STORE_KEY = "jogja-plan-v2";
  const MATRIX_PREFIX = "jogja-matrix-v2-";
  const APP_CONFIG = window.APP_CONFIG || {};
  const SYNC_ENABLED = Boolean(APP_CONFIG.supabaseUrl && APP_CONFIG.supabaseAnonKey && APP_CONFIG.tripId);

  const $ = (sel, root = document) => root.querySelector(sel);

  /* ---------------- state ---------------- */

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function normalizeState(s) {
    if (!s || !s.base || !isFinite(s.base.lat) || !isFinite(s.base.lng)) return null;
    if (!Array.isArray(s.days) || s.days.length === 0) return null;
    s.base.lat = +s.base.lat;
    s.base.lng = +s.base.lng;
    s.base.name = typeof s.base.name === "string" && s.base.name.trim() ? s.base.name : "Titik awal";
    if (!TRANSPORT_MODES[s.transportMode]) s.transportMode = "motor";
    s.travelers = Math.min(8, Math.max(1, parseInt(s.travelers, 10) || 2));
    if (!MOTOR_RENTALS.some(x => x.id === s.motorRental)) s.motorRental = "beat";
    s.days = s.days.filter(day => day && typeof day === "object" && typeof day.date === "string" && Array.isArray(day.stops));
    if (!s.days.length) return null;
    s.days.forEach(day => {
      if (typeof day.start !== "string" || !/^\d{1,2}:\d{2}$/.test(day.start)) day.start = "09:00";
      day.returnToBase = typeof day.returnToBase === "boolean" ? day.returnToBase : true;
      if (day.startPoint) {
        const sp = day.startPoint;
        if (isFinite(sp.lat) && isFinite(sp.lng)) {
          day.startPoint = {
            name: typeof sp.name === "string" && sp.name.trim() ? sp.name : "Titik awal",
            lat: +sp.lat,
            lng: +sp.lng
          };
        } else {
          delete day.startPoint;
        }
      }
      day.stops = day.stops.filter(st => st && (st.break || PLACE_BY_ID[st.id]));
    });
    return s;
  }

  function initialState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      return normalizeState(JSON.parse(raw)) || clone(DEFAULT_STATE);
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  /* ---------------- cost estimates ---------------- */

  function fmtRp(n) {
    if (!isFinite(n) || n <= 0) return "Rp0";
    if (n >= 1000000) return `Rp${(n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
    if (n >= 1000) return `Rp${Math.round(n / 1000)} rb`;
    return `Rp${Math.round(n)}`;
  }

  function fmtRange(a, b) {
    if (!isFinite(a) || !isFinite(b)) return "—";
    if (a <= 0 && b <= 0) return "Gratis";
    if (a === b) return fmtRp(a);
    const lo = a <= 0 ? "0" : fmtRp(a).replace("Rp", "");
    const hi = fmtRp(b).replace("Rp", "");
    if (lo === hi) return fmtRp(b);
    return `Rp${lo}–${hi}`;
  }

  function placeCost(p) {
    if (p.cost && Array.isArray(p.cost.ticket) && Array.isArray(p.cost.food)) return p.cost;
    return COST_OVERRIDES[p.id] || COST_DEFAULTS[p.cat] || { ticket: [0, 0], food: [0, 0] };
  }

  function costText(p) {
    const c = placeCost(p);
    const parts = [];
    if (c.ticket[0] > 0 || c.ticket[1] > 0) parts.push(`Tiket ${fmtRange(c.ticket[0], c.ticket[1])}`);
    else parts.push("Tiket gratis");
    if (c.food[0] > 0 || c.food[1] > 0) parts.push(`Makan/ngopi ${fmtRange(c.food[0], c.food[1])}`);
    else if (p.cat === "belanja") parts.push("Belanja tidak dihitung");
    return parts.join(" · ");
  }

  function planCosts() {
    const ticket = [0, 0], food = [0, 0];
    let stops = 0;
    state.days.forEach(day => day.stops.forEach(st => {
      if (st.break) return;
      const p = PLACE_BY_ID[st.id];
      if (!p) return;
      const c = placeCost(p);
      ticket[0] += +c.ticket[0] || 0;
      ticket[1] += +c.ticket[1] || 0;
      food[0] += +c.food[0] || 0;
      food[1] += +c.food[1] || 0;
      stops += 1;
    }));
    return { ticket, food, stops };
  }

  function transportPerDay(day, comp, mode, travelers) {
    const km = comp.totalDist / 1000;
    const stops = day.stops.filter(s => !s.break).length;
    const vehicles = mode.capacity === 1 ? travelers : Math.ceil(travelers / mode.capacity);
    if (mode.online) {
      const legs = stops + (day.returnToBase ? 1 : 0);
      return mode.capacity === 1
        ? (km * mode.perKm + mode.base * legs) * travelers
        : (km * mode.perKm + mode.base * legs) * vehicles;
    }
    return km * mode.perKm * vehicles + (mode.daily || 0) * vehicles + (mode.parking || 0) * vehicles;
  }

  function currentTransportMode() {
    const mode = TRANSPORT_MODES[state.transportMode] || TRANSPORT_MODES.motor;
    if (!mode.rentalMotor) return mode;
    const bike = MOTOR_RENTALS.find(x => x.id === state.motorRental) || MOTOR_RENTALS[0];
    return {
      ...mode,
      daily: bike.price,
      note: `${bike.name} · ${fmtRp(bike.price)}/hari · Booyah, depan Stasiun Lempuyangan.`
    };
  }

  function planTransport() {
    const mode = currentTransportMode();
    const travelers = Math.min(8, Math.max(1, parseInt(state.travelers, 10) || 2));
    const days = state.days.length;
    let dist = 0;
    let stops = 0;
    let total = 0;
    state.days.forEach(day => {
      const comp = computeDay(day);
      dist += comp.totalDist / 1000;
      stops += day.stops.filter(s => !s.break).length;
      total += transportPerDay(day, comp, mode, travelers);
    });
    const vehicles = mode.capacity === 1 ? travelers : Math.ceil(travelers / mode.capacity);
    return { mode, travelers, days, stops, dist, vehicles, total, perPerson: total / travelers };
  }

  function dayCosts(day) {
    const comp = computeDay(day);
    const ticket = [0, 0], food = [0, 0];
    day.stops.forEach(st => {
      if (st.break) return;
      const p = PLACE_BY_ID[st.id];
      if (!p) return;
      const c = placeCost(p);
      ticket[0] += +c.ticket[0] || 0;
      ticket[1] += +c.ticket[1] || 0;
      food[0] += +c.food[0] || 0;
      food[1] += +c.food[1] || 0;
    });
    const mode = currentTransportMode();
    const travelers = Math.min(8, Math.max(1, parseInt(state.travelers, 10) || 2));
    const transportTotal = transportPerDay(day, comp, mode, travelers);
    const tp = transportTotal / travelers;
    return {
      ticket,
      food,
      transport: [tp * 0.9, tp * 1.1],
      total: [ticket[0] + food[0] + tp * 0.9, ticket[1] + food[1] + tp * 1.1],
      transportTotal,
      travelers
    };
  }

  function transportLegCost(meters, day, comp) {
    const mode = currentTransportMode();
    const travelers = Math.min(8, Math.max(1, parseInt(state.travelers, 10) || 2));
    const km = Math.max(0, meters / 1000);
    const vehicles = mode.capacity === 1 ? travelers : Math.ceil(travelers / mode.capacity);
    if (mode.online) {
      const total = mode.capacity === 1
        ? (km * mode.perKm + mode.base) * travelers
        : (km * mode.perKm + mode.base) * vehicles;
      return total / travelers;
    }
    const stops = Math.max(1, (day?.stops || []).filter(s => !s.break).length);
    const dailyFixed = ((mode.daily || 0) + (mode.parking || 0)) * vehicles;
    return (km * mode.perKm * vehicles + dailyFixed / stops) / travelers;
  }

  function costSummaryText() {
    const c = planCosts();
    const t = planTransport();
    const tp = [t.perPerson * 0.9, t.perPerson * 1.1];
    return `tiket ${fmtRange(c.ticket[0], c.ticket[1])} · F&B ${fmtRange(c.food[0], c.food[1])} · transport ${fmtRange(tp[0], tp[1])} per orang (${t.mode.label}, ${t.travelers} orang)`;
  }

  function renderMotorRef() {
    const vendorCard = v => `<article class="motorvendor ${v.lempuyangan ? "lempuyangan" : ""}">
      <div class="motorvendor-top">
        <h4>${esc(v.name)}</h4>
        ${v.lempuyangan ? '<span class="tag-lempuyangan">Lempuyangan</span>' : ""}
      </div>
      <span class="motorvendor-area">${esc(v.area)}</span>
      <p class="motorprice">${esc(v.prices)}</p>
      <p class="note">${esc(v.notes)}</p>
      <div class="motorlinks">
        <a href="${esc(v.site)}" target="_blank" rel="noopener noreferrer">Buka situs</a>
        ${v.wa ? `<a href="${esc(v.wa)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>` : ""}
        ${v.map ? `<a href="${esc(v.map)}" target="_blank" rel="noopener noreferrer">Peta Lempuyangan</a>` : ""}
      </div>
    </article>`;
    const near = MOTOR_VENDORS.filter(v => v.lempuyangan);
    const other = MOTOR_VENDORS.filter(v => !v.lempuyangan);
    return `<section class="motorref">
      <div class="motorref-head">
        <div><p class="eyebrow">Referensi transport</p><h3>Sewa motor Jogja</h3></div>
        <button type="button" class="btn ghost small" data-use-motor>Pakai mode sewa motor</button>
      </div>
      <p class="muted">Harga per hari, 24 jam. Cek ketersediaan dan syarat final lewat masing-masing vendor.</p>
      <h4 class="motorref-sub">Sekitar Stasiun Lempuyangan</h4>
      <div class="motorvendors">${near.map(vendorCard).join("")}</div>
      <h4 class="motorref-sub">Alternatif antar-jemput</h4>
      <div class="motorvendors">${other.map(vendorCard).join("")}</div>
      <p class="costnote">Harga dari situs resmi vendor (Desember 2026); bisa berubah saat high season. Booyah dan AY punya titik di/depan Stasiun Lempuyangan.</p>
    </section>`;
  }

  function renderCostCard() {
    const c = planCosts();
    const t = planTransport();
    const tp = [t.perPerson * 0.9, t.perPerson * 1.1];
    const total = [
      c.ticket[0] + c.food[0] + tp[0],
      c.ticket[1] + c.food[1] + tp[1]
    ];
    const opts = Object.entries(TRANSPORT_MODES).map(([key, m]) =>
      `<option value="${key}" ${state.transportMode === key ? "selected" : ""}>${m.label}</option>`).join("");
    const bikeOpts = MOTOR_RENTALS.map(b =>
      `<option value="${b.id}" ${state.motorRental === b.id ? "selected" : ""}>${b.name} · ${fmtRp(b.price)}</option>`).join("");
    const bikeField = state.transportMode === "rental_motor"
      ? `<label class="field"><span>Motor</span><select id="motorRental">${bikeOpts}</select></label>`
      : "";
    const dayRows = state.days.map(day => {
      const dc = dayCosts(day);
      return `<div class="daycost-row">
        <div class="day">${dayChipLabel(day)}</div>
        <div data-label="Tiket">${fmtRange(dc.ticket[0], dc.ticket[1])}</div>
        <div data-label="F&B">${fmtRange(dc.food[0], dc.food[1])}</div>
        <div data-label="Transport">${fmtRange(dc.transport[0], dc.transport[1])}</div>
        <div class="total" data-label="Total">${fmtRange(dc.total[0], dc.total[1])}</div>
      </div>`;
    }).join("");
    return `<section class="costcard">
      <div class="costhead">
        <div><p class="eyebrow">Estimasi biaya</p><h3>Per orang</h3></div>
        <p class="cost-note">Tiket & F&B per orang · transport dibagi ${t.travelers} orang</p>
      </div>
      <div class="costcontrols">
        <label class="field"><span>Moda transport</span><select id="transportMode">${opts}</select></label>
        <label class="field"><span>Jumlah orang</span><input id="travelers" type="number" min="1" max="8" value="${t.travelers}"></label>
        ${bikeField}
      </div>
      <div class="costgrid">
        <div><b>${fmtRange(c.ticket[0], c.ticket[1])}</b><span>Tiket masuk</span></div>
        <div><b>${fmtRange(c.food[0], c.food[1])}</b><span>Makan & ngopi</span></div>
        <div><b>${fmtRange(tp[0], tp[1])}</b><span>Transport / orang</span></div>
        <div><b>${fmtRange(total[0], total[1])}</b><span>Total / orang</span></div>
      </div>
      <div class="daycosts">
        <div class="daycost-grid">
          <div class="daycost-row head"><div>Hari</div><div>Tiket</div><div>F&B</div><div>Transport</div><div>Total</div></div>
          ${dayRows}
        </div>
      </div>
      <p class="costnote">${t.mode.label} · ${fmtRange(t.total * 0.9, t.total * 1.1)} untuk ${t.vehicles} kendaraan · ${t.dist.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km. ${t.mode.note}</p>
      <p class="costnote">Belum termasuk penginapan, belanja, dan biaya tak terduga. Estimasi harga Desember 2026.</p>
    </section>`;
  }

  let state = initialState();
  let activeDay = 0;
  let activeTab = "plan";
  let applyingRemote = false;
  let lastRemoteAt = 0;
  let syncPushTimer = null;
  let syncBusy = false;
  let pendingPush = false;
  let matrix = null;
  let matrixSig = "";
  let matrixLoading = null;
  let planDayToken = 0;
  let filter = { q: "", cat: "all" };
  let measureMode = "route";
  let addDay = 0;
  let addFilter = { q: "", cat: "all" };
  let mapGmap = null;
  let gmapMarker = null;
  let gmapPoint = null;
  const routeCache = new Map();

  /* ---------------- utils ---------------- */

  const nfKm = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });

  function fmtDist(m) {
    if (m == null || !isFinite(m)) return "—";
    if (m < 950) return `${Math.max(10, Math.round(m / 10) * 10)} m`;
    return `${nfKm.format(m / 1000)} km`;
  }

  function fmtDur(min) {
    if (!isFinite(min)) return "—";
    if (min >= 60) {
      const h = Math.floor(min / 60), r = Math.round(min % 60);
      return r ? `${h} j ${r} mnt` : `${h} j`;
    }
    return `${Math.round(min)} mnt`;
  }

  const pad = n => String(n).padStart(2, "0");
  function fmtTime(min) {
    const m = Math.round(min);
    return `${pad(Math.floor(m / 60) % 24)}.${pad(m % 60)}`;
  }

  function parseTime(str) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(str || "");
    return m ? (+m[1]) * 60 + (+m[2]) : 540;
  }

  function fmtInputTime(min) {
    const m = Math.max(0, Math.min(1439, Math.round(min)));
    return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  }

  function shiftDayToEnd(day, target) {
    const originalStart = day.start;
    let comp = computeDay(day);
    let bestStart = day.start;
    let bestEnd = comp.end;
    let bestDist = Math.abs(target - comp.end);

    for (let i = 0; i < 8 && bestDist > 1; i++) {
      const delta = target - bestEnd;
      const next = Math.max(0, Math.min(1439, Math.round(parseTime(day.start) + delta)));
      if (next === parseTime(day.start)) break;
      day.start = fmtInputTime(next);
      comp = computeDay(day);
      const dist = Math.abs(target - comp.end);
      if (dist < bestDist - 0.5) {
        bestStart = day.start;
        bestEnd = comp.end;
        bestDist = dist;
      } else {
        break;
      }
    }

    day.start = bestStart;
    if (bestDist > 2) {
      toast(`Jam selesai ${fmtTime(target)} belum tercapai; perkiraan ${fmtTime(bestEnd)}. Atur durasi atau mulai secara manual.`);
    } else if (bestStart !== originalStart) {
      toast(`Jam mulai digeser ke ${fmtTime(parseTime(day.start))}.`);
    }
    return computeDay(day);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function dayDate(day) {
    const [y, m, d] = day.date.split("-").map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  function dayLabel(day) {
    const d = dayDate(day);
    return `${DAY_NAMES[d.getDay()]}, ${d.getDate()} ${new Intl.DateTimeFormat("id-ID", { month: "long" }).format(d)} ${d.getFullYear()}`;
  }

  function dayChipLabel(day) {
    const d = dayDate(day);
    return `${DAY_NAMES[d.getDay()].slice(0, 3)}, ${d.getDate()}`;
  }

  function haversine(a, b) {
    const R = 6371000;
    const toRad = x => x * Math.PI / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const la1 = toRad(a.lat), la2 = toRad(b.lat);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function point(id) {
    return id === "base" ? state.base : PLACE_BY_ID[id];
  }

  function leg(from, to) {
    if (from === to) return { dist: 0, dur: 0, exact: true };
    const i = from === "base" ? 0 : PLACE_INDEX.get(from);
    const j = to === "base" ? 0 : PLACE_INDEX.get(to);
    if (matrix && matrix.dist && matrix.dist[i] && matrix.dist[i][j] != null) {
      return { dist: matrix.dist[i][j], dur: matrix.dur[i][j], exact: true };
    }
    const km = haversine(point(from), point(to)) * 1.32 / 1000;
    return { dist: km * 1000, dur: (km / 32 * 60 + 2) * 60, exact: false };
  }

  function legIdx(i, j) {
    return leg(i === 0 ? "base" : PLACES[i - 1].id, j === 0 ? "base" : PLACES[j - 1].id);
  }

  function legByIndex(i, j) {
    return legIdx(i, j).dist;
  }

  function isSamePoint(a, b) {
    return a && b && Math.abs(a.lat - b.lat) < 1e-6 && Math.abs(a.lng - b.lng) < 1e-6;
  }

  function dayStartPoint(day) {
    const sp = day && day.startPoint;
    if (sp && isFinite(sp.lat) && isFinite(sp.lng)) return sp;
    return state.base;
  }

  function legFromPoint(point, toId) {
    if (isSamePoint(point, state.base)) return leg("base", toId);
    const p = PLACE_BY_ID[toId];
    if (!p) return { dist: 0, dur: 0, exact: false };
    const km = haversine(point, p) * 1.32 / 1000;
    return { dist: km * 1000, dur: (km / 32 * 60 + 2) * 60, exact: false };
  }

  function legToPoint(fromId, point) {
    if (isSamePoint(point, state.base)) return leg(fromId, "base");
    const p = PLACE_BY_ID[fromId];
    if (!p) return { dist: 0, dur: 0, exact: false };
    const km = haversine(p, point) * 1.32 / 1000;
    return { dist: km * 1000, dur: (km / 32 * 60 + 2) * 60, exact: false };
  }

  function driveMinutes(seconds) {
    return Math.max(1, Math.round(seconds / 60 * 1.1));
  }

  /* ---------------- schedule ---------------- */

  function computeDay(day) {
    let t = parseTime(day.start);
    const startPoint = dayStartPoint(day);
    let prev = null;
    let totalDist = 0;
    let totalDrive = 0;
    const items = [];

    day.stops.forEach((stop, si) => {
      if (stop.break) {
        items.push({ type: "break", label: stop.label || "Istirahat", arrive: t, depart: t + (stop.dur || 30), stopIndex: si });
        t += stop.dur || 30;
        return;
      }
      const p = PLACE_BY_ID[stop.id];
      if (!p) return;
      const L = prev === null ? legFromPoint(startPoint, stop.id) : leg(prev, stop.id);
      const drive = driveMinutes(L.dur);
      t += drive;
      totalDist += L.dist;
      totalDrive += drive;

      const [open, close] = OPEN[p.id] || [0, 1440];
      let wait = 0;
      if (t < open) { wait = open - t; t = open; }

      const dur = stop.dur ?? p.dur;
      items.push({
        type: "place", place: p, stop, stopIndex: si,
        arrive: t, depart: t + dur, dur,
        dist: L.dist, drive, exact: L.exact,
        wait, open, late: t + dur > close
      });
      t += dur;
      prev = stop.id;
    });

    let returned = false;
    if (day.returnToBase && day.stops.length) {
      const L = legToPoint(prev, startPoint);
      const drive = driveMinutes(L.dur);
      t += drive;
      totalDist += L.dist;
      totalDrive += drive;
      items.push({ type: "return", arrive: t, dist: L.dist, drive, exact: L.exact });
      returned = true;
    }

    return { items, end: t, totalDist, totalDrive, returned };
  }

  /* ---------------- distance matrix ---------------- */

  function setStatus(kind) {
    const el = $("#status");
    if (!el) return;
    el.dataset.state = kind;
    const text = {
      loading: "Menghitung jarak…",
      ready: "Rute jalan siap",
      approx: "Perkiraan jarak",
      offline: "Perkiraan (offline)"
    }[kind] || "…";
    el.textContent = text;
    el.title = kind === "ready"
      ? "Jarak dan waktu tempuh dihitung dari rute jalan OpenStreetMap/OSRM."
      : "Rute jalan belum tersedia; jarak dihitung garis lurus + faktor jalan. Angka bisa berbeda dari kondisi sebenarnya.";
  }

  function readMatrixCache(sig) {
    try {
      const raw = localStorage.getItem(MATRIX_PREFIX + sig);
      if (!raw) return null;
      const c = JSON.parse(raw);
      if (!c.dist || !c.dur || !c.ts) return null;
      if (Date.now() - c.ts > 14 * 86400000) return null;
      return { dist: c.dist, dur: c.dur };
    } catch { return null; }
  }

  function writeMatrixCache(sig, m) {
    try {
      localStorage.setItem(MATRIX_PREFIX + sig, JSON.stringify({ dist: m.dist, dur: m.dur, ts: Date.now() }));
    } catch { /* storage penuh: abaikan */ }
  }

  async function fetchJSON(url, ms = 15000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function scheduleMatrix() {
    const run = () => ensureMatrix();
    if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 1200 });
    else setTimeout(run, 600);
  }

  function ensureMatrix() {
    const sig = `${state.base.lat.toFixed(4)},${state.base.lng.toFixed(4)}|${PLACES.map(p => p.id).join(",")}`;
    if (matrix && matrixSig === sig) return Promise.resolve();
    if (matrixLoading && matrixLoading.sig === sig) return matrixLoading.p;

    matrix = null;
    matrixSig = sig;
    setStatus("loading");
    render();

    const cached = readMatrixCache(sig);
    if (cached) {
      matrix = cached;
      setStatus("ready");
      render();
      return Promise.resolve();
    }

    const coords = [[state.base.lat, state.base.lng], ...PLACES.map(p => [p.lat, p.lng])];
    const q = coords.map(([lat, lng]) => `${lng},${lat}`).join(";");

    const p = (async () => {
      try {
        const data = await fetchJSON(`https://router.project-osrm.org/table/v1/driving/${q}?annotations=distance,duration`);
        if (data.code !== "Ok" || !data.distances) throw new Error(data.code || "OSRM error");
        if (matrixSig !== sig) return;
        matrix = { dist: data.distances, dur: data.durations };
        writeMatrixCache(sig, matrix);
        setStatus("ready");
      } catch {
        if (matrixSig !== sig) return;
        matrix = null;
        setStatus(navigator.onLine ? "approx" : "offline");
      } finally {
        if (matrixLoading && matrixLoading.sig === sig) matrixLoading = null;
        if (matrixSig === sig) render();
      }
    })();

    matrixLoading = { sig, p };
    return p;
  }

  /* ---------------- plan render ---------------- */

  function renderDayChips() {
    const el = $("#dayChips");
    el.innerHTML = state.days.map((day, i) => {
      const c = computeDay(day);
      const count = day.stops.filter(s => !s.break).length;
      return `<button class="chip ${i === activeDay ? "active" : ""}" data-day="${i}" type="button">
        <span class="chip-day">${dayChipLabel(day)}</span>
        <span class="chip-meta">${count} tempat · ${fmtDist(c.totalDist)}</span>
      </button>`;
    }).join("");
  }

  function mapsDirectionsUrl(lat, lng) {
    const origin = `${state.base.lat},${state.base.lng}`;
    const destination = `${lat},${lng}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
  }

  function renderPlan() {
    const day = state.days[activeDay];
    const comp = computeDay(day);
    const dc = dayCosts(day);
    const nStops = day.stops.filter(s => !s.break).length;
    const items = comp.items;

    renderOverview();
    renderDayChips();

    $("#dayHeader").innerHTML = `
      <div class="dayhead">
        <div class="daytitle">
          <h2>${dayLabel(day)}</h2>
          <p class="day-sub">${nStops} tempat · ${fmtDist(comp.totalDist)} · ${fmtDur(comp.totalDrive)} berkendara</p>
          <div class="daystart-row">
            <button type="button" class="daystart-chip" id="dayStartBtn" title="Ubah titik awal khusus hari ini">
              <span>Titik awal hari</span>
              <b>${esc(dayStartPoint(day).name)}</b>
            </button>
            ${day.startPoint
              ? '<span class="daystart-note">khusus hari ini</span><button type="button" class="linkbtn" id="resetDayStartInline">pakai utama</button>'
              : '<span class="daystart-note">ikut titik awal utama</span>'}
          </div>
        </div>
        <div class="daytools">
          <div class="clock">
            <label class="field"><span>Mulai</span><input type="time" id="startTime" value="${esc(day.start)}" lang="id"></label>
            <label class="field"><span>Selesai</span><input type="time" id="endTime" value="${fmtInputTime(comp.end)}" lang="id" title="Ubah jam selesai; jam mulai ikut menyesuaikan"></label>
          </div>
          <label class="switch"><input type="checkbox" id="returnToggle" ${day.returnToBase ? "checked" : ""}> Pulang ke titik awal</label>
          <div class="dayactions">
            <button class="btn ghost small" id="optimizeBtn" type="button" title="Urutkan ulang dengan mempertimbangkan jam buka">Optimalkan</button>
            <button class="btn accent small" id="addPlaceBtn" type="button" title="Tambah destinasi ke hari ini">+ Tambah</button>
          </div>
        </div>
      </div>`;

    let html = "";
    let num = 0;

    items.forEach(it => {
      if (it.type === "return") {
        html += `<div class="endcard"><span>Kembali ke titik awal · <b>${fmtDist(it.dist)}</b> · ${it.drive} mnt</span><span>Tiba <b>${fmtTime(it.arrive)}</b></span></div>`;
        return;
      }
      if (it.type === "break") {
        html += `<div class="endcard"><span>${esc(it.label)}</span><span>${fmtTime(it.arrive)}–${fmtTime(it.depart)}</span></div>`;
        return;
      }

      num += 1;
      const p = it.place;
      const mapsHref = mapsDirectionsUrl(p.lat, p.lng);
      const fromLabel = num === 1 ? "Dari titik awal" : "Lanjut";
      if (it.wait > 0) {
        html += `<div class="leg">Menunggu buka ${fmtTime(it.open)} · ${fmtDur(it.wait)}</div>`;
      }
      html += `
        <div class="leg">${fromLabel} · <strong>${fmtDist(it.dist)}</strong> · ${it.drive} mnt${it.exact ? "" : " <span class=\"approx\">≈</span>"}</div>
        <article class="stop" data-i="${it.stopIndex}" data-cat="${p.cat}" data-maps="${esc(mapsHref)}">
          <div class="stop-time"><strong>${fmtTime(it.arrive)}</strong><span>${fmtTime(it.depart)}</span></div>
          <div class="stop-card">
            <div class="stop-top">
              <span class="numb">${num}</span>
              <div class="stop-head">
                <h3>${esc(p.name)}
                  ${p.approx ? '<span class="pill warn" title="Koordinat masih perkiraan">Lokasi perkiraan</span>' : ""}
                  ${it.stop.opt ? '<span class="pill opt">Opsional</span>' : ""}
                  ${it.late ? '<span class="pill warn">Lewat tutup</span>' : ""}
                </h3>
                <p class="meta">${CATS[p.cat]?.label || p.cat} · ${esc(p.area)} · ${esc(p.hours)}</p>
                ${p.address ? `<p class="addr">${esc(p.address)}</p>` : ""}
                ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
                <a class="maps-link" href="${esc(mapsHref)}" target="_blank" rel="noopener noreferrer">Buka di Google Maps ↗</a>
                <p class="costline">${esc(costText(p))} · transport ≈ ${fmtRange(transportLegCost(it.dist, day, comp) * 0.9, transportLegCost(it.dist, day, comp) * 1.1)}</p>
              </div>
              <div class="stop-actions">
                <button data-act="up" aria-label="Naikkan" title="Naikkan urutan" ${it.stopIndex === 0 ? "disabled" : ""}>↑</button>
                <button data-act="down" aria-label="Turunkan" title="Turunkan urutan" ${it.stopIndex === day.stops.length - 1 ? "disabled" : ""}>↓</button>
                <button data-act="del" class="del" aria-label="Hapus destinasi" title="Hapus destinasi">×</button>
              </div>
            </div>
            <div class="durrow">
              <span>Durasi</span>
              <button data-act="minus" aria-label="Kurangi durasi">−</button>
              <span class="durval">${it.dur} mnt</span>
              <button data-act="plus" aria-label="Tambah durasi">+</button>
            </div>
          </div>
        </article>`;
    });

    if (!nStops) {
      html = `<div class="endcard"><span>Belum ada tempat di hari ini. Tambahkan destinasi pertama.</span></div>`;
    }

    html += `<button class="add-card" type="button" data-add-day>+ Tambah destinasi ke hari ini</button>`;

    html += `
      <div class="summary">
        <div><b>${fmtDist(comp.totalDist)}</b>total jarak</div>
        <div><b>${fmtDur(comp.totalDrive)}</b>berkendara</div>
        <div><b>${nStops}</b>tempat</div>
        <div><b>±${fmtTime(comp.end)}</b>perkiraan selesai</div>
        <div class="daycostline">Estimasi hari ini: tiket <b>${fmtRange(dc.ticket[0], dc.ticket[1])}</b> · F&B <b>${fmtRange(dc.food[0], dc.food[1])}</b> · transport <b>${fmtRange(dc.transport[0], dc.transport[1])}</b> · total <b>${fmtRange(dc.total[0], dc.total[1])}</b>/orang</div>
      </div>
      ${renderCostCard()}
      ${renderMotorRef()}
      <div class="resetrow"><button type="button" id="resetBtn">Kembalikan rencana awal</button></div>`;

    $("#planBody").innerHTML = html;
    renderPlanMap(comp);
  }

  /* ---------------- plan map ---------------- */

  let mapPlan = null;
  let planMarkers = null;
  let planLine = null;

  function makeMap(el, zoom = 12) {
    const m = L.map(el, { scrollWheelZoom: false, zoomControl: true })
      .setView([state.base.lat, state.base.lng], zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      updateWhenIdle: true,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(m);
    return m;
  }

  function baseIcon() {
    return L.divIcon({ className: "", html: '<span class="pin base">A</span>', iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14] });
  }

  function stopIcon(n, cat) {
    return L.divIcon({ className: "", html: `<span class="pin cat-${cat}">${n}</span>`, iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14] });
  }

  function dotIcon(cat) {
    return L.divIcon({ className: "", html: `<span class="dot cat-${cat}"></span>`, iconSize: [12, 12], iconAnchor: [6, 6], popupAnchor: [0, -7] });
  }

  function renderPlanMap(comp) {
    if (typeof L === "undefined") return;
    if (!mapPlan) {
      const el = $("#mapPlan");
      if (!el) return;
      mapPlan = makeMap(el, 12);
      planMarkers = L.layerGroup().addTo(mapPlan);
      planLine = L.layerGroup().addTo(mapPlan);
    }
    planMarkers.clearLayers();
    planLine.clearLayers();

    const day = state.days[activeDay];
    const start = dayStartPoint(day);

    L.marker([start.lat, start.lng], { icon: baseIcon() })
      .addTo(planMarkers)
      .bindPopup(`<strong>Titik awal ${dayChipLabel(day)}</strong><span class="popdist">${esc(start.name)}</span>`);

    const stops = comp.items.filter(i => i.type === "place");
    const coords = [[start.lat, start.lng]];
    stops.forEach((it, i) => {
      coords.push([it.place.lat, it.place.lng]);
      L.marker([it.place.lat, it.place.lng], { icon: stopIcon(i + 1, it.place.cat) })
        .addTo(planMarkers)
        .bindPopup(`<strong>${esc(it.place.name)}</strong><span class="popdist">${fmtTime(it.arrive)}–${fmtTime(it.depart)} · ${esc(it.place.area)}</span>`);
    });
    if (day.returnToBase && stops.length) coords.push([start.lat, start.lng]);

    if (coords.length < 2) {
      mapPlan.setView([start.lat, start.lng], 13);
      return;
    }
    mapPlan.fitBounds(L.latLngBounds(coords), { padding: [34, 34] });
    drawPlanRoute(coords);
  }

  function drawPlanRoute(coords) {
    planLine.clearLayers();
    L.polyline(coords, { color: "#b4522c", weight: 3, opacity: .5, dashArray: "5 8" }).addTo(planLine);

    const key = coords.map(c => `${c[0].toFixed(5)},${c[1].toFixed(5)}`).join("|");
    const token = ++planDayToken;

    const draw = geom => {
      if (!geom || token !== planDayToken) return;
      const latlngs = geom.coordinates.map(([lng, lat]) => [lat, lng]);
      planLine.clearLayers();
      L.polyline(latlngs, { color: "#fffdf8", weight: 8, opacity: .9 }).addTo(planLine);
      L.polyline(latlngs, { color: "#b4522c", weight: 4, opacity: .92 }).addTo(planLine);
    };

    if (routeCache.has(key)) { draw(routeCache.get(key)); return; }
    const q = coords.map(([lat, lng]) => `${lng},${lat}`).join(";");
    fetchJSON(`https://router.project-osrm.org/route/v1/driving/${q}?overview=full&geometries=geojson`, 12000)
      .then(data => {
        if (data.code === "Ok" && data.routes && data.routes[0]) {
          routeCache.set(key, data.routes[0].geometry);
          draw(data.routes[0].geometry);
        } else {
          routeCache.set(key, null);
        }
      })
      .catch(() => { routeCache.set(key, null); /* garis putus-putus tetap tampil */ });
  }

  /* ---------------- explore ---------------- */

  let mapExplore = null;
  let exploreMarkers = null;
  let exploreInitialized = false;

  function dayRouteIds() {
    const day = state.days[activeDay];
    return ["base", ...(day ? day.stops.filter(s => s.id).map(s => s.id) : [])];
  }

  function measureLabel() {
    if (measureMode === "base") return "dari titik awal";
    const day = state.days[activeDay];
    return day && day.stops.some(s => s.id) ? "dari rute hari ini" : "dari titik awal";
  }

  function measureLeg(p) {
    if (measureMode === "base") return leg("base", p.id);
    const day = state.days[activeDay];
    if (!day) return leg("base", p.id);
    const start = dayStartPoint(day);
    let best = legFromPoint(start, p.id);
    for (const stop of day.stops.filter(s => s.id)) {
      if (stop.id === p.id) return { dist: 0, dur: 0, exact: true };
      const L = leg(stop.id, p.id);
      if (L.dist < best.dist) best = L;
    }
    return best;
  }

  function filteredPlaces() {
    const q = filter.q.trim().toLowerCase();
    return PLACES.filter(p => {
      if (filter.cat === "viral" && !p.viral) return false;
      if (filter.cat === "custom" && !p.custom) return false;
      if (!["all", "viral", "custom"].includes(filter.cat) && p.cat !== filter.cat) return false;
      if (!q) return true;
      return `${p.name} ${p.area} ${p.address || ""} ${p.note} ${CATS[p.cat]?.label || ""}`.toLowerCase().includes(q);
    }).sort((a, b) => measureLeg(a).dist - measureLeg(b).dist);
  }

  function renderExplore() {
    $("#exploreTitle").textContent = `Jelajahi ${PLACES.length} tempat`;
    const cats = ["all", ...Object.keys(CATS), "viral", "custom"];
    $("#catFilters").innerHTML = cats.map(c => {
      const label = c === "all" ? "Semua" : c === "viral" ? "Viral" : c === "custom" ? "Custom" : CATS[c].label;
      const count = c === "all" ? PLACES.length : c === "viral" ? PLACES.filter(p => p.viral).length : c === "custom" ? PLACES.filter(p => p.custom).length : PLACES.filter(p => p.cat === c).length;
      return `<button type="button" class="fchip ${filter.cat === c ? "active" : ""}" data-cat="${c}">${label} · ${count}</button>`;
    }).join("");

    const list = filteredPlaces();
    const day = state.days[activeDay];
    const inDay = new Set(day.stops.filter(s => s.id).map(s => s.id));
    const dayOptions = state.days.map((d, i) =>
      `<option value="${i}" ${i === activeDay ? "selected" : ""}>${dayChipLabel(d)}</option>`).join("");

    const routeBtn = document.querySelector('#measureToggle [data-measure="route"]');
    if (routeBtn) routeBtn.textContent = `Rute ${dayChipLabel(day)}`;
    document.querySelectorAll("#measureToggle [data-measure]").forEach(b =>
      b.classList.toggle("active", b.dataset.measure === measureMode));
    const measureDay = $("#exploreDay");
    if (measureDay) measureDay.innerHTML = dayOptions;

    $("#exploreGrid").innerHTML = list.map(p => {
      const L = measureLeg(p);
      const drive = driveMinutes(L.dur);
      const inRoute = inDay.has(p.id) && measureMode !== "base";
      const daysFor = placeDayIndices(p.id);
      const selectedHas = daysFor.includes(activeDay);
      const distHtml = inRoute
        ? `<b>Di rute ${dayChipLabel(day)}</b>`
        : `<b>${fmtDist(L.dist)}</b> · ${drive} mnt ${measureLabel()}`;
      const extraInDay = inDay.has(p.id) && measureMode === "base"
        ? ' · <span class="inplan">ada di hari ini</span>'
        : "";
      const mapsHref = mapsDirectionsUrl(p.lat, p.lng);
      return `<article class="place" data-id="${p.id}" data-cat="${p.cat}" data-days="${daysFor.join(",")}" data-maps="${esc(mapsHref)}">
        <div class="place-top">
          <h3>${esc(p.name)}${p.viral ? ' <span class="tag-viral">Viral</span>' : ""}${p.custom ? ' <span class="tag-custom">Custom</span>' : ""}${p.approx ? ' <span class="pill warn" title="Koordinat masih perkiraan">Lokasi perkiraan</span>' : ""}</h3>
          <span class="cat">${CATS[p.cat]?.label || p.cat}</span>
        </div>
        <p class="meta">${esc(p.area)} · ${esc(p.hours)}</p>
        ${daysFor.length ? `<p class="day-presence">Ada di ${placeDaysLabel(daysFor)}</p>` : ""}
        ${p.address ? `<p class="addr">${esc(p.address)}</p>` : ""}
        ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
        <a class="maps-link" href="${esc(mapsHref)}" target="_blank" rel="noopener noreferrer">Buka di Google Maps ↗</a>
        <p class="costline">${esc(costText(p))}</p>
        <div class="place-foot">
          <span class="dist">${distHtml}${extraInDay}</span>
          <span class="addbox">
            <select data-dayselect aria-label="Pilih hari">${dayOptions}</select>
            <button type="button" class="btn accent" data-add="${p.id}" ${selectedHas ? "disabled" : ""}>${selectedHas ? "Sudah ada" : "Tambah"}</button>
          </span>
        </div>
      </article>`;
    }).join("") || `<div class="endcard"><span>Tidak ada tempat yang cocok.</span></div>`;

    renderExploreMap(list);
  }

  function renderExploreMap(list) {
    if (typeof L === "undefined") return;
    if (!mapExplore) {
      const el = $("#mapExplore");
      if (!el) return;
      mapExplore = makeMap(el, 11);
      exploreMarkers = L.layerGroup().addTo(mapExplore);

      const fitControl = L.control({ position: "topright" });
      fitControl.onAdd = () => {
        const btn = L.DomUtil.create("button", "map-fit");
        btn.type = "button";
        btn.textContent = "Semua titik";
        L.DomEvent.disableClickPropagation(btn);
        btn.addEventListener("click", () => {
          const pts = [[state.base.lat, state.base.lng], ...PLACES.map(p => [p.lat, p.lng])];
          mapExplore.fitBounds(L.latLngBounds(pts), { padding: [30, 30], maxZoom: 11 });
        });
        return btn;
      };
      fitControl.addTo(mapExplore);
    }
    exploreMarkers.clearLayers();

    const day = state.days[activeDay];
    const focus = measureMode === "base" ? state.base : dayStartPoint(day);
    L.marker([focus.lat, focus.lng], { icon: baseIcon() })
      .addTo(exploreMarkers)
      .bindPopup(`<strong>Titik awal</strong><span class="popdist">${esc(focus.name)}</span>`);

    const bounds = [[focus.lat, focus.lng]];
    const inDay = new Set(day ? day.stops.filter(s => s.id).map(s => s.id) : []);
    list.forEach(p => {
      const Lg = measureLeg(p);
      bounds.push([p.lat, p.lng]);
      const popDist = inDay.has(p.id) && measureMode !== "base"
        ? "Ada di rute hari ini"
        : `${fmtDist(Lg.dist)} · ${driveMinutes(Lg.dur)} mnt ${measureLabel()}`;
      const marker = L.marker([p.lat, p.lng], { icon: dotIcon(p.cat) })
        .addTo(exploreMarkers)
        .bindPopup(`<strong>${esc(p.name)}</strong><span class="popdist">${popDist}</span>`);
      marker.on("click", () => {
        const card = document.querySelector(`.place[data-id="${p.id}"]`);
        if (!card) return;
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.add("flash");
        setTimeout(() => card.classList.remove("flash"), 1200);
      });
    });

    if (list.length === PLACES.length) {
      if (!exploreInitialized) {
        mapExplore.setView([state.base.lat, state.base.lng], 11);
        exploreInitialized = true;
      }
    } else if (bounds.length > 1) {
      mapExplore.fitBounds(L.latLngBounds(bounds), { padding: [30, 30], maxZoom: 13 });
    } else {
      mapExplore.setView(bounds[0], 13);
    }
  }

  /* ---------------- base dialog ---------------- */

  let baseMap = null;
  let baseMarker = null;
  let draft = null;
  let baseSearchTimer = null;
  let baseEditDay = null;

  function openBaseDialog(dayIndex = null) {
    baseEditDay = Number.isInteger(dayIndex) ? dayIndex : null;
    const editingDay = baseEditDay !== null ? state.days[baseEditDay] : null;
    const source = editingDay ? dayStartPoint(editingDay) : state.base;
    draft = { ...source };
    $("#baseEyebrow").textContent = editingDay ? "Titik awal hari" : "Titik awal utama";
    $("#baseTitle").textContent = editingDay ? `Titik awal ${dayChipLabel(editingDay)}` : "Ubah titik awal utama";
    $("#resetDayStart").hidden = !(editingDay && editingDay.startPoint);
    $("#saveBase").textContent = editingDay ? "Simpan titik awal hari" : "Simpan titik awal";
    $("#baseScopeNote").textContent = editingDay
      ? `Titik awal ini hanya untuk ${dayLabel(editingDay)}. Hari lain tidak berubah.`
      : "Titik awal utama berlaku untuk semua hari yang belum punya titik awal sendiri.";
    $("#baseNameInput").value = draft.name;
    $("#baseLat").value = draft.lat.toFixed(6);
    $("#baseLng").value = draft.lng.toFixed(6);
    $("#baseSearch").value = "";
    $("#baseResults").hidden = true;
    $("#baseResults").innerHTML = "";

    $("#baseDialog").showModal();
    $("#baseDialog .dialog-card").focus({ preventScroll: true });
    requestAnimationFrame(() => {
      if (typeof L === "undefined") return;
      if (!baseMap) {
        baseMap = makeMap($("#mapBase"), 13);
        baseMap.on("click", e => setDraft(e.latlng.lat, e.latlng.lng, false));
      }
      baseMap.invalidateSize();
      setDraft(draft.lat, draft.lng, true);
    });
  }

  function setDraft(lat, lng, recenter) {
    draft.lat = +lat;
    draft.lng = +lng;
    $("#baseLat").value = draft.lat.toFixed(6);
    $("#baseLng").value = draft.lng.toFixed(6);
    if (typeof L === "undefined" || !baseMap) return;
    if (!baseMarker) {
      baseMarker = L.marker([lat, lng], { icon: baseIcon(), draggable: true }).addTo(baseMap);
      baseMarker.on("dragend", () => {
        const pos = baseMarker.getLatLng();
        draft.lat = pos.lat;
        draft.lng = pos.lng;
        $("#baseLat").value = pos.lat.toFixed(6);
        $("#baseLng").value = pos.lng.toFixed(6);
      });
    } else {
      baseMarker.setLatLng([lat, lng]);
    }
    if (recenter) baseMap.setView([lat, lng], 14);
  }

  function parseCoordText(text) {
    return parseCoords(text);
  }

  async function runBaseSearch() {
    const q = $("#baseSearch").value.trim();
    const box = $("#baseResults");
    if (q.length < 3) { box.hidden = true; return; }
    box.hidden = false;

    if (/share\.google|maps\.app\.goo\.gl|goo\.gl\/maps/i.test(q)) {
      box.innerHTML = `<div class="empty">Membaca link Google Maps…</div>`;
      try {
        const res = await fetch(`/api/resolve?url=${encodeURIComponent(q)}`, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const coords = (data.lat != null && data.lng != null) ? [data.lat, data.lng] : parseCoords(data.url || "");
        if (coords) {
          setDraft(coords[0], coords[1], true);
          if (data.name) $("#baseNameInput").value = data.name;
          box.innerHTML = `<div class="empty">Link terbaca: ${esc(data.name || "lokasi")} (${coords[0].toFixed(5)}, ${coords[1].toFixed(5)})</div>`;
          return;
        }
        if (data.name) {
          $("#baseSearch").value = data.name;
          await runBaseSearch();
          return;
        }
        box.innerHTML = `<div class="empty">Link terbaca, tapi lokasi tidak ditemukan. Klik peta atau isi koordinat.</div>`;
      } catch {
        box.innerHTML = `<div class="empty">Link pendek butuh /api/resolve (Vercel). Salin URL panjang atau koordinat.</div>`;
      }
      return;
    }

    const coords = parseCoordText(q);
    if (coords) {
      const nm = parseMapsName(q);
      setDraft(coords[0], coords[1], true);
      if (nm) $("#baseNameInput").value = nm;
      box.innerHTML = `<button type="button" data-lat="${coords[0]}" data-lng="${coords[1]}" data-name="${esc(nm || "Titik dari tautan")}">
        Koordinat terdeteksi: ${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}
        <span class="rsub">Klik untuk memakai titik ini, lalu simpan.</span>
      </button>`;
      return;
    }

    box.innerHTML = `<div class="empty">Mencari…</div>`;
    try {
      const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lat=${draft.lat}&lon=${draft.lng}`;
      const data = await fetchJSON(url, 10000);
      if (!data.features || !data.features.length) {
        box.innerHTML = `<div class="empty">Tidak ditemukan. Klik peta atau isi koordinat.</div>`;
        return;
      }
      box.innerHTML = data.features.map((f, i) => {
        const p = f.properties || {};
        const [lng, lat] = f.geometry.coordinates;
        const sub = [p.street, p.district, p.city, p.state].filter(Boolean).join(", ");
        return `<button type="button" data-res="${i}" data-lat="${lat}" data-lng="${lng}" data-name="${esc(p.name || q)}">
          ${esc(p.name || q)}<span class="rsub">${esc(sub || `${lat.toFixed(5)}, ${lng.toFixed(5)}`)}</span>
        </button>`;
      }).join("");
    } catch {
      box.innerHTML = `<div class="empty">Pencarian gagal. Klik peta atau isi koordinat.</div>`;
    }
  }

  function saveBase() {
    const lat = parseFloat($("#baseLat").value);
    const lng = parseFloat($("#baseLng").value);
    if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
      toast("Koordinat tidak valid.");
      return;
    }
    const name = $("#baseNameInput").value.trim() || "Titik awal";
    const editingDay = baseEditDay !== null ? state.days[baseEditDay] : null;

    if (editingDay) {
      editingDay.startPoint = { name, lat, lng };
      persist();
      $("#baseDialog").close();
      render();
      toast(`Titik awal ${dayChipLabel(editingDay)} diperbarui.`);
    } else {
      state.base = { name, lat, lng };
      exploreInitialized = false;
      persist();
      $("#baseDialog").close();
      matrix = null;
      matrixSig = "";
      render();
      ensureMatrix();
      toast("Titik awal utama diperbarui. Jarak dihitung ulang.");
    }
    baseEditDay = null;
  }

  function resetDayStart() {
    if (baseEditDay === null) return;
    const day = state.days[baseEditDay];
    if (!day) return;
    delete day.startPoint;
    persist();
    $("#baseDialog").close();
    render();
    toast(`Titik awal ${dayChipLabel(day)} kembali ke titik awal utama.`);
    baseEditDay = null;
  }

  /* ---------------- interactions ---------------- */

  let toastTimer = null;
  function toast(msg, action) {
    const el = $("#toast");
    el.innerHTML = "";
    const text = document.createElement("span");
    text.textContent = msg;
    el.append(text);

    if (action) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-action";
      btn.textContent = action.label;
      btn.addEventListener("click", () => {
        el.hidden = true;
        clearTimeout(toastTimer);
        action.fn();
      });
      el.append(btn);
    }

    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, action ? 6000 : 2600);
  }

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
    if (SYNC_ENABLED && !applyingRemote) scheduleSyncPush();
  }

  /* ---------------- Supabase sync ---------------- */

  function sbHeaders() {
    return {
      apikey: APP_CONFIG.supabaseAnonKey,
      Authorization: `Bearer ${APP_CONFIG.supabaseAnonKey}`,
      "Content-Type": "application/json"
    };
  }

  function setSyncStatus(kind) {
    const el = $("#syncStatus");
    if (!el) return;
    if (!SYNC_ENABLED) { el.hidden = true; return; }
    el.hidden = false;
    el.dataset.state = kind;
    el.textContent = { syncing: "Menyinkronkan…", ready: "Tersinkron", error: "Sync gagal" }[kind] || "Sync";
    el.title = kind === "error"
      ? "Gagal terhubung ke Supabase. Data tetap tersimpan lokal."
      : "Tersinkron dengan Supabase.";
  }

  function syncPayload() {
    return {
      base: state.base,
      days: state.days,
      customPlaces,
      transportMode: state.transportMode,
      travelers: state.travelers,
      motorRental: state.motorRental
    };
  }

  function applyRemoteState(remote) {
    if (!remote) return false;
    applyingRemote = true;
    try {
      (remote.customPlaces || []).forEach(p => {
        if (!p || !p.id || PLACE_BY_ID[p.id]) return;
        registerCustomPlace({
          ...p,
          cat: CATS[p.cat] ? p.cat : "lainnya",
          area: p.area || "Custom",
          lat: +p.lat,
          lng: +p.lng,
          dur: Math.min(300, Math.max(10, +p.dur || 45)),
          hours: p.hours || "—",
          address: String(p.address || "").slice(0, 160),
          note: p.note || "Ditambahkan manual.",
          custom: true
        });
      });

      const next = normalizeState(clone(remote));
      if (!next) return false;

      state = next;
      activeDay = Math.min(activeDay, state.days.length - 1);
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      render();
      ensureMatrix();
      return true;
    } finally {
      applyingRemote = false;
    }
  }

  async function syncPull(initial = false) {
    if (!SYNC_ENABLED) return;
    if (!initial && (syncBusy || document.querySelector("dialog[open]") || document.activeElement?.matches("input, select, textarea"))) return;
    try {
      const url = `${APP_CONFIG.supabaseUrl}/rest/v1/trip_state?id=eq.${encodeURIComponent(APP_CONFIG.tripId)}&select=state,updated_at`;
      const res = await fetch(url, { headers: sbHeaders(), cache: "no-store" });
      if (!res.ok) throw new Error(`Supabase ${res.status}`);
      const rows = await res.json();

      if (!rows.length) {
        if (initial || !lastRemoteAt) await syncPush();
        return;
      }

      const ts = Date.parse(rows[0].updated_at) || 0;
      if (initial || ts > lastRemoteAt) {
        lastRemoteAt = ts;
        if (applyRemoteState(rows[0].state)) setSyncStatus("ready");
        else setSyncStatus("error");
      }
    } catch (err) {
      console.warn("Supabase pull:", err.message);
      setSyncStatus("error");
    }
  }

  async function syncPush() {
    if (!SYNC_ENABLED || applyingRemote) return;
    if (syncBusy) { pendingPush = true; return; }
    syncBusy = true;
    syncPushTimer = null;
    setSyncStatus("syncing");
    try {
      const url = `${APP_CONFIG.supabaseUrl}/rest/v1/trip_state?on_conflict=id&select=updated_at`;
      const res = await fetch(url, {
        method: "POST",
        headers: { ...sbHeaders(), Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({ id: APP_CONFIG.tripId, state: syncPayload() })
      });
      if (!res.ok) throw new Error(`Supabase ${res.status}`);
      const rows = await res.json();
      const ts = rows[0] && rows[0].updated_at ? Date.parse(rows[0].updated_at) : 0;
      lastRemoteAt = ts || Date.now();
      setSyncStatus("ready");
    } catch (err) {
      console.warn("Supabase push:", err.message);
      setSyncStatus("error");
    } finally {
      syncBusy = false;
      if (pendingPush) {
        pendingPush = false;
        scheduleSyncPush();
      }
    }
  }

  function scheduleSyncPush() {
    if (!SYNC_ENABLED || applyingRemote) return;
    clearTimeout(syncPushTimer);
    syncPushTimer = setTimeout(syncPush, 400);
  }

  function initSync() {
    if (!SYNC_ENABLED) return;
    setSyncStatus("syncing");
    syncPull(true);
    setInterval(() => {
      if (!document.hidden) syncPull();
    }, 5000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) syncPull();
    });
  }

  function optimizeDay(day) {
    const stops = day.stops.filter(s => !s.break);
    if (stops.length < 3) { toast("Minimal 3 tempat untuk optimasi."); return; }

    // Jeda istirahat tetap menempel pada tempat yang mendahuluinya.
    const breakAfter = new Map();
    const leadingBreaks = [];
    let lastId = null;
    day.stops.forEach(s => {
      if (s.break) {
        if (lastId) {
          if (!breakAfter.has(lastId)) breakAfter.set(lastId, []);
          breakAfter.get(lastId).push(s);
        } else {
          leadingBreaks.push(s);
        }
      } else {
        lastId = s.id;
      }
    });

    const start = dayStartPoint(day);
    const useBase = isSamePoint(start, state.base);
    const fromStart = id => useBase ? leg("base", id) : legFromPoint(start, id);
    const toStart = id => useBase ? leg(id, "base") : legToPoint(id, start);
    const ids = stops.map(s => s.id);
    const durById = new Map(stops.map(s => [s.id, s.dur ?? PLACE_BY_ID[s.id].dur]));

    const endTime = order => {
      let t = parseTime(day.start);
      let prev = null;
      for (const id of order) {
        const L = prev === null ? fromStart(id) : leg(prev, id);
        t += driveMinutes(L.dur);
        const p = PLACE_BY_ID[id];
        const [open] = OPEN[p.id] || [0, 1440];
        if (t < open) t = open;
        t += durById.get(id) ?? p.dur;
        prev = id;
      }
      if (day.returnToBase && prev) t += driveMinutes(toStart(prev).dur);
      return t;
    };

    // Nearest neighbour dari titik awal hari itu.
    const remaining = ids.slice();
    let order = [];
    let prev = null;
    while (remaining.length) {
      let bestK = 0, bestD = Infinity;
      remaining.forEach((id, k) => {
        const d = prev === null ? fromStart(id).dist : leg(prev, id).dist;
        if (d < bestD) { bestD = d; bestK = k; }
      });
      const id = remaining.splice(bestK, 1)[0];
      order.push(id);
      prev = id;
    }

    // 2-opt dengan objektif waktu selesai (termasuk jam buka).
    let best = endTime(order);
    let improved = true, guard = 0;
    while (improved && guard++ < 50) {
      improved = false;
      for (let i = 0; i < order.length - 1; i++) {
        for (let k = i + 1; k < order.length; k++) {
          const cand = order.slice();
          cand.splice(i, k - i + 1, ...order.slice(i, k + 1).reverse());
          const t = endTime(cand);
          if (t < best - 0.5) {
            order = cand;
            best = t;
            improved = true;
          }
        }
      }
    }

    const changed = order.join(",") !== ids.join(",");
    const rebuilt = [...leadingBreaks];
    order.forEach(id => {
      const stop = stops.find(s => s.id === id);
      if (stop) rebuilt.push(stop);
      (breakAfter.get(id) || []).forEach(b => rebuilt.push(b));
    });
    day.stops = rebuilt;
    persist();
    render();
    if (!changed) {
      toast("Urutan sudah optimal; tidak ada perubahan.");
    } else {
      toast(useBase
        ? "Urutan dioptimalkan dari titik awal."
        : "Urutan dioptimalkan dengan titik awal khusus hari ini.");
    }
  }
  function addPlace(id, dayIndex, opts = {}) {
    const p = PLACE_BY_ID[id];
    const day = state.days[dayIndex];
    if (!p || !day) return false;
    if (day.stops.some(s => s.id === id)) {
      if (!opts.silent) toast("Tempat ini sudah ada di hari itu.");
      return false;
    }
    day.stops.push({ id, dur: p.dur });
    persist();
    render();
    if (!opts.silent) toast(`${p.name} ditambahkan ke ${dayChipLabel(day)}.`);
    return true;
  }

  function openAddDialog(dayIndex = activeDay) {
    if (!state.days[dayIndex]) return;
    addDay = dayIndex;
    addFilter = { q: "", cat: "all" };
    $("#addSearch").value = "";
    $("#addTitle").textContent = dayLabel(state.days[addDay]);
    $("#addDialog").showModal();
    $("#addDialog .dialog-card").focus({ preventScroll: true });
    renderAddList();
  }

  function minDistanceToDay(place, day) {
    const pts = [dayStartPoint(day), ...day.stops.filter(s => s.id && PLACE_BY_ID[s.id]).map(s => PLACE_BY_ID[s.id])];
    let min = Infinity;
    pts.forEach(q => { min = Math.min(min, haversine(place, q)); });
    return min;
  }

  function placeDayIndices(id) {
    return state.days.map((day, i) => day.stops.some(s => s.id === id) ? i : -1).filter(i => i >= 0);
  }

  function placeDaysLabel(indices) {
    return indices.map(i => dayChipLabel(state.days[i])).join(", ");
  }

  function renderAddList() {
    const day = state.days[addDay];
    if (!day) return;
    const existing = new Set(day.stops.filter(s => s.id).map(s => s.id));
    const q = addFilter.q.trim().toLowerCase();
    const cats = ["all", ...Object.keys(CATS), "famous", "viral", "custom"];

    $("#addDay").innerHTML = state.days.map((d, i) =>
      `<option value="${i}" ${i === addDay ? "selected" : ""}>${dayChipLabel(d)} · ${d.stops.filter(s => !s.break).length} tempat</option>`).join("");

    $("#addCats").innerHTML = cats.map(c => {
      const label = c === "all" ? "Semua" : c === "famous" ? "Terkenal" : c === "viral" ? "Viral" : c === "custom" ? "Custom" : CATS[c].label;
      const count = c === "all"
        ? PLACES.length
        : c === "famous"
          ? PLACES.filter(p => p.famous).length
          : c === "viral"
            ? PLACES.filter(p => p.viral).length
            : c === "custom"
              ? PLACES.filter(p => p.custom).length
              : PLACES.filter(p => p.cat === c).length;
      return `<button type="button" class="fchip ${addFilter.cat === c ? "active" : ""}" data-add-cat="${c}">${label} · ${count}</button>`;
    }).join("");

    const hasStops = day.stops.some(s => s.id);
    const list = PLACES.filter(p => {
      if (addFilter.cat === "famous" && !p.famous) return false;
      if (addFilter.cat === "viral" && !p.viral) return false;
      if (addFilter.cat === "custom" && !p.custom) return false;
      if (!["all", "famous", "viral", "custom"].includes(addFilter.cat) && p.cat !== addFilter.cat) return false;
      if (!q) return true;
      return `${p.name} ${p.area} ${p.address || ""} ${p.note} ${CATS[p.cat]?.label || ""}`.toLowerCase().includes(q);
    }).map(p => ({ p, near: minDistanceToDay(p, day) }))
      .sort((a, b) => a.near - b.near);

    $("#addList").innerHTML = list.length
      ? list.map(({ p, near }) => {
        const inDay = existing.has(p.id);
        const daysFor = placeDayIndices(p.id);
        const otherDays = daysFor.filter(i => i !== addDay);
        return `<div class="add-row ${inDay ? "in-day" : ""}">
          <div class="add-main">
            <b>${esc(p.name)}${p.famous ? ' <span class="tag-famous">Terkenal</span>' : ""}${p.viral ? ' <span class="tag-viral">Viral</span>' : ""}${p.custom ? ' <span class="tag-custom">Custom</span>' : ""}${p.approx ? " (lokasi perkiraan)" : ""}</b>
            <span>${CATS[p.cat]?.label || p.cat} · ${esc(p.area)} · ≈ ${fmtDist(near * 1.2)} ${hasStops ? "dari rute" : "dari titik awal"}</span>
            <span class="add-cost">${esc(costText(p))}</span>
            ${otherDays.length ? `<span class="day-presence">Juga di ${placeDaysLabel(otherDays)}</span>` : ""}
          </div>
          ${inDay
            ? `<span class="in-day-label">Sudah ada di ${dayChipLabel(day)}</span>`
            : `<button type="button" class="btn accent small" data-add-id="${p.id}">Tambah</button>`}
        </div>`;
      }).join("")
      : `<div class="endcard"><span>Tidak ada tempat yang cocok.</span></div>`;

    const count = day.stops.filter(s => !s.break).length;
    const available = list.filter(p => !existing.has(p.id)).length;
    $("#addCount").textContent = `${count} tempat di hari ini · ${available} bisa ditambah`;
  }

  /* ---------------- Google Maps custom place ---------------- */

  function persistCustomPlaces() {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(customPlaces)); } catch { /* ignore */ }
  }

  function registerCustomPlace(p) {
    if (PLACE_BY_ID[p.id]) return false;
    PLACES.push(p);
    customPlaces.push(p);
    PLACE_BY_ID[p.id] = p;
    PLACE_INDEX.set(p.id, PLACES.length);
    persistCustomPlaces();
    matrix = null;
    matrixSig = "";
    return true;
  }

  function decodeText(value) {
    const raw = String(value || "");
    try { return decodeURIComponent(raw.replace(/\+/g, " ")); }
    catch { return raw.replace(/\+/g, " "); }
  }

  function cleanPlaceName(value) {
    return decodeText(value)
      .replace(/\s*[-–—·|]\s*Google Maps\s*$/i, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s,;]+|[\s,;]+$/g, "")
      .trim();
  }

  function splitPlaceLabel(value) {
    const full = cleanPlaceName(value);
    const comma = full.indexOf(",");
    if (comma < 1) return { name: full, address: "" };
    return {
      name: full.slice(0, comma).trim(),
      address: full.slice(comma + 1).trim()
    };
  }

  function validCoords(lat, lng) {
    return isFinite(lat) && isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
  }

  function parseCoords(text) {
    const s = decodeText(text);
    const n = "(-?\\d+(?:\\.\\d+)?)";
    const patterns = [
      new RegExp(`@${n},${n}`),
      new RegExp(`!3d${n}!4d${n}`),
      new RegExp(`[?&](?:q|ll|sll|query|destination|daddr|center|coords|geocode)=${n}\\s*,\\s*${n}`),
      new RegExp(`(?:geo|loc):${n}\\s*,\\s*${n}`),
      new RegExp(`^${n}\\s*,\\s*${n}$`),
      new RegExp(`${n}\\s*,\\s*${n}`)
    ];
    for (const re of patterns) {
      const m = s.match(re);
      if (!m) continue;
      const lat = +m[1], lng = +m[2];
      if (validCoords(lat, lng)) return [lat, lng];
    }
    return null;
  }

  function mapsLabel(text) {
    const s = decodeText(text);
    const patterns = [
      /\/maps\/place\/([^/@?]+)/,
      /\/maps\/search\/([^/@?]+)/,
      /[?&](?:q|query|name)=([^&]+)/,
      /[?&](?:destination|daddr)=([^&]+)/,
      /!2s([^!]+)/
    ];
    for (const re of patterns) {
      const m = s.match(re);
      if (m) return m[1];
    }
    return "";
  }

  function parseMapsName(text) {
    const raw = mapsLabel(text);
    if (!raw) return "";
    const name = splitPlaceLabel(raw).name;
    if (!name) return "";
    if (/^place_id:/i.test(name)) return "";
    if (/^-?\d+(?:\.\d+)?\s*,\s*-?\d+(?:\.\d+)?$/.test(name)) return "";
    if (/^https?:/i.test(name)) return "";
    return name;
  }

  function parseMapsAddress(text) {
    const raw = mapsLabel(text);
    if (!raw) return "";
    const address = splitPlaceLabel(raw).address;
    if (!address || /^https?:/i.test(address)) return "";
    return address;
  }

  function updateGmapStatus() {
    if (!gmapPoint) {
      $("#gmapStatus").textContent = "";
      return;
    }
    $("#gmapStatus").textContent = `Koordinat: ${gmapPoint.lat.toFixed(6)}, ${gmapPoint.lng.toFixed(6)}`;
  }

  function setGmapPoint(lat, lng, recenter) {
    if (typeof L === "undefined" || !mapGmap) return;
    gmapPoint = { lat: +lat, lng: +lng };
    if (!gmapMarker) {
      gmapMarker = L.marker([lat, lng], { icon: stopIcon("+", "lainnya"), draggable: true }).addTo(mapGmap);
      gmapMarker.on("dragend", () => {
        const pos = gmapMarker.getLatLng();
        gmapPoint = { lat: pos.lat, lng: pos.lng };
        updateGmapStatus();
      });
    } else {
      gmapMarker.setLatLng([lat, lng]);
    }
    if (recenter) mapGmap.setView([lat, lng], 14);
    updateGmapStatus();
  }

  function openGmapDialog() {
    $("#gmapInput").value = "";
    $("#gmapName").value = "";
    $("#gmapAddress").value = "";
    $("#gmapDur").value = "45";
    $("#gmapHours").value = "";
    $("#gmapTicket").value = "";
    $("#gmapFood").value = "";
    $("#gmapStatus").textContent = "";
    $("#gmapResults").hidden = true;
    $("#gmapResults").innerHTML = "";
    $("#gmapCat").innerHTML = Object.entries(CATS).map(([key, c]) => `<option value="${key}">${c.label}</option>`).join("");
    $("#gmapCat").value = "lainnya";
    gmapPoint = null;

    $("#gmapDialog").showModal();
    $("#gmapDialog .dialog-card").focus({ preventScroll: true });

    requestAnimationFrame(() => {
      if (typeof L === "undefined") return;
      if (!mapGmap) {
        mapGmap = makeMap($("#mapGmap"), 12);
        mapGmap.on("click", e => setGmapPoint(e.latlng.lat, e.latlng.lng, false));
      }
      mapGmap.invalidateSize();
      if (gmapMarker) {
        mapGmap.removeLayer(gmapMarker);
        gmapMarker = null;
      }
      const day = state.days[addDay];
      const pts = [state.base, ...day.stops.filter(s => s.id && PLACE_BY_ID[s.id]).map(s => PLACE_BY_ID[s.id])];
      const last = pts[pts.length - 1];
      mapGmap.setView([last.lat, last.lng], 13);
    });
  }

  function normalizeName(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, " dan ")
      .replace(/\s+(?:yogyakarta|jogja|diy|indonesia)\s*$/i, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function nameScore(a, b) {
    const left = [...new Set(normalizeName(a).split(" ").filter(Boolean))];
    const right = [...new Set(normalizeName(b).split(" ").filter(Boolean))];
    if (!left.length || !right.length) return 0;
    const rightSet = new Set(right);
    const common = left.filter(token => rightSet.has(token)).length;
    if (!common) return 0;
    return (2 * common) / (left.length + right.length);
  }

  function findPlaceByName(name) {
    const target = normalizeName(name);
    if (!target) return null;
    let best = null;
    let bestScore = 0;
    PLACES.forEach(p => {
      const candidate = normalizeName(p.name);
      if (!candidate) return;
      if (candidate === target) {
        best = p;
        bestScore = 2;
        return;
      }
      const shorter = Math.min(candidate.length, target.length);
      const longer = Math.max(candidate.length, target.length);
      if ((candidate.includes(target) || target.includes(candidate)) && shorter / longer >= 0.6) {
        if (shorter / longer > bestScore) {
          best = p;
          bestScore = shorter / longer;
        }
        return;
      }
      const score = nameScore(target, candidate);
      if (score > bestScore) {
        best = p;
        bestScore = score;
      }
    });
    return bestScore >= 0.72 ? best : null;
  }

  function findPlaceNear(lat, lng, maxMeters) {
    let best = null;
    let bestDist = Infinity;
    PLACES.forEach(p => {
      const dist = haversine({ lat, lng }, p);
      if (dist < bestDist) {
        bestDist = dist;
        best = p;
      }
    });
    return bestDist <= maxMeters ? { place: best, dist: bestDist } : null;
  }

  function findPlaceMatch(name, coords) {
    const byName = findPlaceByName(name);
    if (byName) return byName;
    if (!coords) return null;
    const lat = Array.isArray(coords) ? coords[0] : coords.lat;
    const lng = Array.isArray(coords) ? coords[1] : coords.lng;
    if (!validCoords(lat, lng)) return null;
    const near = findPlaceNear(lat, lng, 90);
    if (!near) return null;
    const score = name ? nameScore(name, near.place.name) : 0;
    return score >= 0.45 || near.dist <= 30 ? near.place : null;
  }

  function applyGmapMatch(p) {
    setGmapPoint(p.lat, p.lng, true);
    $("#gmapName").value = p.name;
    $("#gmapAddress").value = p.address || "";
    $("#gmapCat").value = p.cat;
    $("#gmapDur").value = p.dur;
    $("#gmapHours").value = p.hours;
    const c = placeCost(p);
    $("#gmapTicket").value = c.ticket[0] === c.ticket[1] ? c.ticket[0] : "";
    $("#gmapFood").value = c.food[0] === c.food[1] ? c.food[0] : "";
  }

  function simplifyPlaceQuery(query) {
    return cleanPlaceName(query)
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .split(/\s*[,·|–—]\s*/)[0]
      .replace(/\s+/g, " ")
      .trim();
  }

  async function searchGmapPlaces(query, status, box) {
    const base = cleanPlaceName(query);
    if (!base) { status.textContent = "Nama tempat kosong."; return; }
    const simplified = simplifyPlaceQuery(base);
    const attempts = [...new Set([base, simplified])].filter(Boolean);
    const lat = gmapPoint ? gmapPoint.lat : state.base.lat;
    const lng = gmapPoint ? gmapPoint.lng : state.base.lng;
    const bbox = [lng - 0.9, lat - 0.9, lng + 0.9, lat + 0.9].map(n => n.toFixed(3)).join(",");
    status.textContent = "Mencari…";
    box.hidden = false;
    box.innerHTML = `<div class="empty">Mencari…</div>`;
    let feats = [];
    for (const q of attempts) {
      try {
        const data = await fetchJSON(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8&lat=${lat}&lon=${lng}&bbox=${bbox}`, 10000);
        feats = data.features || [];
      } catch { feats = []; }
      if (feats.length) break;
    }
    if (!feats.length) {
      box.innerHTML = `<div class="empty">Tidak ditemukan. Klik peta atau isi koordinat manual.</div>`;
      status.textContent = "";
      return;
    }
    box.innerHTML = feats.map((f, i) => {
      const p = f.properties || {};
      const [lng2, lat2] = f.geometry.coordinates;
      const sub = [p.street, p.district, p.city, p.state].filter(Boolean).join(", ");
      return `<button type="button" data-gres="${i}" data-lat="${lat2}" data-lng="${lng2}" data-name="${esc(p.name || base)}" data-address="${esc(sub)}">
        ${esc(p.name || base)}<span class="rsub">${esc(sub || `${lat2.toFixed(5)}, ${lng2.toFixed(5)}`)}</span>
      </button>`;
    }).join("");
    status.textContent = "Pilih hasil, atau klik peta untuk menyesuaikan pin.";
  }

  async function runGmapSearch() {
    const input = $("#gmapInput").value.trim();
    const text = /^(?:www\.|maps\.)?google\.(?:com|co\.id)\//i.test(input)
      || /^(?:maps\.app\.)?goo\.gl\//i.test(input)
      || /^share\.google\//i.test(input)
      || /^g\.co\//i.test(input)
      ? `https://${input}`
      : input;
    const status = $("#gmapStatus");
    const box = $("#gmapResults");
    if (!text) { status.textContent = "Tempel link/koordinat atau ketik nama tempat."; return; }

    const isUrl = /^https?:\/\//i.test(text);
    if (isUrl) {
      $("#gmapName").value = "";
      $("#gmapAddress").value = "";
    }
    const coords = parseCoords(text);
    const parsedName = parseMapsName(text);
    const parsedAddress = parseMapsAddress(text);

    if (!isUrl) {
      const known = findPlaceMatch(text, null);
      if (known) {
        applyGmapMatch(known);
        box.hidden = true;
        status.textContent = `Tempat ada di daftar: ${known.name}`;
        return;
      }
      if (coords) {
        setGmapPoint(coords[0], coords[1], true);
        box.hidden = true;
        status.textContent = `Koordinat terbaca: ${coords[0].toFixed(6)}, ${coords[1].toFixed(6)}`;
        return;
      }
      await searchGmapPlaces(text, status, box);
      return;
    }

    if (coords) {
      const matched = findPlaceMatch(parsedName, coords);
      if (matched) applyGmapMatch(matched);
      else {
        setGmapPoint(coords[0], coords[1], true);
        if (parsedName && !$("#gmapName").value.trim()) $("#gmapName").value = parsedName;
      }
      if (parsedAddress) $("#gmapAddress").value = parsedAddress;
      box.hidden = true;
      status.textContent = `Koordinat terbaca${parsedName ? `: ${parsedName}` : ""} (${coords[0].toFixed(5)}, ${coords[1].toFixed(5)})`;
      return;
    }

    if (parsedName) {
      const matched = findPlaceMatch(parsedName, null);
      if (matched) {
        applyGmapMatch(matched);
        if (parsedAddress) $("#gmapAddress").value = parsedAddress;
        box.hidden = true;
        status.textContent = `Tempat ada di daftar: ${matched.name}`;
        return;
      }
      if (parsedAddress) $("#gmapAddress").value = parsedAddress;
      await searchGmapPlaces(parsedName, status, box);
      return;
    }

    const host = (() => { try { return new URL(text).hostname; } catch { return ""; } })();
    const mapsLike = /(^|\.)google\.com$|(^|\.)google\.co\.id$|(^|\.)goo\.gl$|^share\.google$|(^|\.)g\.co$/i.test(host);
    if (!mapsLike) {
      await searchGmapPlaces(text, status, box);
      return;
    }

    status.textContent = "Membaca link…";
    try {
      const res = await fetch(`/api/resolve?url=${encodeURIComponent(text.replace(/^http:\/\//i, "https://"))}`, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const resolvedCoords = (data.lat != null && data.lng != null) ? [data.lat, data.lng] : parseCoords(data.url || "");
      const resolvedName = cleanPlaceName(data.name || parseMapsName(data.url || "") || "");
      const resolvedAddress = cleanPlaceName(data.address || parseMapsAddress(data.url || "") || "");

      if (resolvedCoords) {
        const matched = findPlaceMatch(resolvedName, resolvedCoords);
        if (matched) applyGmapMatch(matched);
        else {
          setGmapPoint(resolvedCoords[0], resolvedCoords[1], true);
          if (resolvedName && !$("#gmapName").value.trim()) $("#gmapName").value = resolvedName;
        }
        if (resolvedAddress) $("#gmapAddress").value = resolvedAddress;
        box.hidden = true;
        status.textContent = `Link terbaca: ${resolvedName || "lokasi"} (${resolvedCoords[0].toFixed(5)}, ${resolvedCoords[1].toFixed(5)})`;
        return;
      }

      if (resolvedName) {
        if (resolvedAddress) $("#gmapAddress").value = resolvedAddress;
        const known = findPlaceMatch(resolvedName, null);
        if (known) {
          applyGmapMatch(known);
          if (resolvedAddress) $("#gmapAddress").value = resolvedAddress;
          box.hidden = true;
          status.textContent = `Link terbaca: ${known.name}`;
          return;
        }
        await searchGmapPlaces(resolvedName, status, box);
        return;
      }

      status.textContent = "Link terbaca, tapi lokasi tidak ditemukan. Klik peta atau isi koordinat.";
    } catch {
      status.textContent = location.protocol === "file:" || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
        ? "Link pendek butuh /api/resolve (hanya jalan di Vercel). Buka link, lalu salin URL panjang atau koordinat."
        : "Link belum bisa dibaca. Coba salin URL panjang atau koordinat dari Google Maps.";
    }
  }

  function saveGmapPlace() {
    const name = $("#gmapName").value.trim();
    if (!gmapPoint) { toast("Pilih lokasi dulu: klik peta atau tempel koordinat."); return; }
    if (!name) { toast("Isi nama tempatnya dulu."); $("#gmapName").focus(); return; }

    const knownNow = findPlaceMatch(name, gmapPoint);
    if (knownNow) {
      const added = addPlace(knownNow.id, addDay, { silent: true });
      $("#gmapDialog").close();
      $("#addDialog").close();
      render();
      toast(added
        ? `${knownNow.name} ditambahkan ke ${dayChipLabel(state.days[addDay])}.`
        : "Tempat ini sudah ada di hari itu.");
      return;
    }

    const cat = $("#gmapCat").value || "lainnya";
    const dur = Math.max(10, Math.min(300, parseInt($("#gmapDur").value, 10) || 45));
    const hours = $("#gmapHours").value.trim() || "—";
    const address = $("#gmapAddress").value.trim().slice(0, 160);
    const def = COST_DEFAULTS[cat] || COST_DEFAULTS.lainnya;
    const ticketVal = parseFloat($("#gmapTicket").value);
    const foodVal = parseFloat($("#gmapFood").value);
    const cost = {
      ticket: isFinite(ticketVal) ? [ticketVal, ticketVal] : def.ticket,
      food: isFinite(foodVal) ? [foodVal, foodVal] : def.food
    };
    const place = {
      id: "custom-" + Date.now().toString(36),
      name,
      cat,
      area: "Custom",
      lat: gmapPoint.lat,
      lng: gmapPoint.lng,
      dur,
      hours,
      address,
      cost,
      note: "Ditambahkan dari Google Maps.",
      custom: true
    };

    registerCustomPlace(place);
    addPlace(place.id, addDay, { silent: true });
    $("#gmapDialog").close();
    $("#addDialog").close();
    render();
    ensureMatrix();
    toast(`${name} ditambahkan ke ${dayChipLabel(state.days[addDay])}.`);
  }

  /* ---------------- export ---------------- */

  function exportData() {
    const days = state.days.map(day => ({ day, comp: computeDay(day) }));
    const totalDist = days.reduce((sum, d) => sum + d.comp.totalDist, 0);
    const totalDrive = days.reduce((sum, d) => sum + d.comp.totalDrive, 0);
    const ids = new Set();
    state.days.forEach(d => d.stops.forEach(s => { if (!s.break) ids.add(s.id); }));
    const first = state.days[0];
    const last = state.days[state.days.length - 1];
    return {
      days,
      totalDist,
      totalDrive,
      placeCount: ids.size,
      start: parseTime(first.start),
      end: computeDay(last).end,
      firstDay: first,
      lastDay: last
    };
  }

  function pdfSafe(text) {
    return String(text)
      .replace(/[–—]/g, "-")
      .replace(/[±]/g, "~")
      .replace(/[·•]/g, "|")
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/…/g, "...");
  }

  function printRowsFor(comp, day) {
    return comp.items.map(it => {
      if (it.type === "return") {
        return `<tr><td class="time">${fmtTime(it.arrive)}</td><td>Kembali ke titik awal</td><td>—</td><td class="num">${fmtDist(it.dist)} · ${it.drive} mnt</td><td>—</td><td></td></tr>`;
      }
      if (it.type === "break") {
        return `<tr><td class="time">${fmtTime(it.arrive)}–${fmtTime(it.depart)}</td><td>${esc(it.label)}</td><td>${it.depart - it.arrive} mnt</td><td>—</td><td>—</td><td></td></tr>`;
      }
      const p = it.place;
      const legT = transportLegCost(it.dist, day, comp);
      return `<tr>
        <td class="time">${fmtTime(it.arrive)}–${fmtTime(it.depart)}</td>
        <td>${esc(p.name)}${it.stop.opt ? " (opsional)" : ""}${p.approx ? " *" : ""}</td>
        <td>${it.dur} mnt</td>
        <td class="num">${fmtDist(it.dist)} · ${it.drive} mnt</td>
        <td>${esc(costText(p))} · transport ${fmtRange(legT * 0.9, legT * 1.1)}</td>
        <td>${esc(p.area)} · ${esc(p.hours)}${p.address ? `<br>${esc(p.address)}` : ""}</td>
      </tr>`;
    }).join("");
  }

  function buildPrintHTML() {
    const data = exportData();
    const firstLabel = dayLabel(data.firstDay);
    const lastLabel = dayLabel(data.lastDay);
    const days = data.days.map(({ day, comp }) => {
      const n = day.stops.filter(s => !s.break).length;
      const dc = dayCosts(day);
      return `<section class="print-day">
        <h2>${esc(dayLabel(day))}</h2>
        <p class="print-meta">${n} tempat · titik awal ${esc(dayStartPoint(day).name)} · mulai ${fmtTime(parseTime(day.start))} · selesai ${fmtTime(comp.end)} · ${fmtDist(comp.totalDist)} · ${fmtDur(comp.totalDrive)} berkendara</p>
        <p class="print-daycost">Biaya: tiket ${fmtRange(dc.ticket[0], dc.ticket[1])} · F&B ${fmtRange(dc.food[0], dc.food[1])} · transport ${fmtRange(dc.transport[0], dc.transport[1])} · total ${fmtRange(dc.total[0], dc.total[1])}/orang</p>
        <table class="print-table">
          <thead><tr><th>Jam</th><th>Tempat</th><th>Durasi</th><th>Jarak</th><th>Biaya</th><th>Catatan</th></tr></thead>
          <tbody>${printRowsFor(comp, day) || `<tr><td colspan="6">Belum ada tempat.</td></tr>`}</tbody>
        </table>
      </section>`;
    }).join("");

    const hasApprox = data.days.some(({ comp }) => comp.items.some(it => it.type === "place" && it.place.approx));
    return `<header class="print-head">
      <h1>Jogja, 23–28 Desember 2026</h1>
      <p class="print-sub">
        Titik awal utama: ${esc(state.base.name)} · ${data.placeCount} tempat · ${fmtDist(data.totalDist)} · ${fmtDur(data.totalDrive)} berkendara<br>
        Mulai ${esc(firstLabel)} pukul ${fmtTime(data.start)} · selesai ${esc(lastLabel)} pukul ${fmtTime(data.end)}<br>
        Estimasi per orang: ${esc(costSummaryText())}
      </p>
      ${hasApprox ? '<p class="print-legend">* Lokasi perkiraan: koordinat belum terverifikasi. Cek/geser pin di aplikasi sebelum berangkat.</p>' : ""}
    </header>
    ${days}
    <p class="print-foot">Jarak dan waktu tempuh adalah estimasi rute jalan (OSRM + buffer 10%); jam buka dapat berubah.</p>`;
  }

  function renderPrintArea() {
    $("#printArea").innerHTML = buildPrintHTML();
  }

  function printPlan() {
    renderPrintArea();
    $("#exportDialog").close();
    setTimeout(() => window.print(), 120);
  }

  let pdfLibsPromise = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.crossOrigin = "anonymous";
      s.onload = resolve;
      s.onerror = () => reject(new Error(`Gagal memuat ${src}`));
      document.head.append(s);
    });
  }

  function ensurePdfLibs() {
    if (window.jspdf?.jsPDF && window.jspdf.jsPDF.API?.autoTable) return Promise.resolve();
    if (!pdfLibsPromise) {
      pdfLibsPromise = loadScript("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js")
        .then(() => loadScript("https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js"))
        .then(() => {
          if (!window.jspdf?.jsPDF || !window.jspdf.jsPDF.API?.autoTable) throw new Error("Pustaka PDF tidak lengkap");
        });
    }
    return pdfLibsPromise;
  }

  async function downloadPDF() {
    try {
      if (!window.jspdf?.jsPDF || !window.jspdf.jsPDF.API?.autoTable) {
        toast("Menyiapkan PDF…");
        await ensurePdfLibs();
      }
    } catch (err) {
      console.error(err);
      pdfLibsPromise = null;
      toast("Gagal memuat pustaka PDF. Membuka dialog cetak.");
      printPlan();
      return;
    }

    const Ctor = window.jspdf.jsPDF;
    try {
      const data = exportData();
      const hasApprox = data.days.some(({ comp }) => comp.items.some(it => it.type === "place" && it.place.approx));
      const doc = new Ctor({ unit: "mm", format: "a4", compress: false });
      const M = 14;
      let y = 20;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.setTextColor(34, 29, 23);
      doc.text("Jogja, 23-28 Desember 2026", M, y);

      y += 6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.8);
      doc.setTextColor(110, 100, 88);
      doc.text(pdfSafe(`Titik awal utama: ${state.base.name}  |  ${data.placeCount} tempat  |  ${fmtDist(data.totalDist)}  |  ${fmtDur(data.totalDrive)} berkendara`), M, y);
      y += 4.4;
      doc.text(pdfSafe(`Mulai ${dayLabel(data.firstDay)} pukul ${fmtTime(data.start)}  |  selesai ${dayLabel(data.lastDay)} pukul ${fmtTime(data.end)}`), M, y);
      y += 4.4;
      const costLine = doc.splitTextToSize(pdfSafe(`Estimasi per orang: ${costSummaryText()}`), 210 - 2 * M);
      doc.text(costLine, M, y);
      y += costLine.length * 4;
      y += 1;
      doc.setDrawColor(220, 210, 195);
      doc.setLineWidth(0.3);
      doc.line(M, y, 210 - M, y);
      y += 8;

      if (hasApprox) {
        doc.setFontSize(7.6);
        doc.setTextColor(140, 110, 70);
        doc.text(pdfSafe("* Lokasi perkiraan: koordinat belum terverifikasi. Cek/geser pin di aplikasi sebelum berangkat."), M, y - 3);
        y += 4;
      }

      data.days.forEach(({ day, comp }) => {
        if (y > 244) { doc.addPage(); y = 20; }
        const n = day.stops.filter(s => !s.break).length;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.setTextColor(34, 29, 23);
        doc.text(pdfSafe(dayLabel(day)), M, y);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.2);
        doc.setTextColor(115, 105, 92);
        doc.text(pdfSafe(`${n} tempat  |  awal ${dayStartPoint(day).name}  |  mulai ${fmtTime(parseTime(day.start))}  |  selesai ${fmtTime(comp.end)}  |  ${fmtDist(comp.totalDist)}  |  ${fmtDur(comp.totalDrive)} berkendara`), M, y + 4.3);
        const dc = dayCosts(day);
        doc.setFontSize(7.3);
        doc.setTextColor(140, 110, 70);
        doc.text(pdfSafe(`Biaya: tiket ${fmtRange(dc.ticket[0], dc.ticket[1])} | F&B ${fmtRange(dc.food[0], dc.food[1])} | transport ${fmtRange(dc.transport[0], dc.transport[1])} | total ${fmtRange(dc.total[0], dc.total[1])}/orang`), M, y + 8.2);
        y += 12;

        const rows = comp.items.map(it => {
          if (it.type === "return") {
            return [fmtTime(it.arrive), "Kembali ke titik awal", "-", `${fmtDist(it.dist)} | ${it.drive} mnt`, "-", ""];
          }
          if (it.type === "break") {
            return [`${fmtTime(it.arrive)}-${fmtTime(it.depart)}`, pdfSafe(it.label), `${it.depart - it.arrive} mnt`, "-", "-", ""];
          }
          const p = it.place;
          const name = pdfSafe(p.name) + (it.stop.opt ? " (opsional)" : "") + (p.approx ? " *" : "");
          const legT = transportLegCost(it.dist, day, comp);
          return [
            `${fmtTime(it.arrive)}-${fmtTime(it.depart)}`,
            name,
            `${it.dur} mnt`,
            `${fmtDist(it.dist)} | ${it.drive} mnt`,
            pdfSafe(`${costText(p)} | transport ${fmtRange(legT * 0.9, legT * 1.1)}`),
            pdfSafe(`${p.area} | ${p.hours}${p.address ? ` | ${p.address}` : ""}`)
          ];
        });

        if (!rows.length) {
          doc.setFontSize(8.5);
          doc.setTextColor(110, 100, 88);
          doc.text("Belum ada tempat.", M, y + 4);
          y += 10;
          return;
        }

        doc.autoTable({
          startY: y,
          head: [["Jam", "Tempat", "Durasi", "Jarak", "Biaya", "Catatan"]],
          body: rows,
          theme: "plain",
          margin: { left: M, right: M, bottom: 20 },
          styles: {
            font: "helvetica",
            fontSize: 8,
            cellPadding: 1.5,
            textColor: [45, 40, 33],
            lineColor: [228, 218, 203],
            lineWidth: 0.15,
            valign: "top",
            overflow: "linebreak"
          },
          headStyles: { fillColor: [180, 82, 44], textColor: 255, fontStyle: "bold", fontSize: 7.4, cellPadding: 1.8 },
          alternateRowStyles: { fillColor: [251, 247, 240] },
          columnStyles: {
            0: { cellWidth: 21 },
            1: { cellWidth: 43 },
            2: { cellWidth: 13 },
            3: { cellWidth: 24 },
            4: { cellWidth: 32 },
            5: { cellWidth: "auto" }
          }
        });
        y = doc.lastAutoTable.finalY + 8;
      });

      if (y > 268) { doc.addPage(); y = 20; }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.4);
      doc.setTextColor(130, 120, 105);
      doc.text("Jarak dan waktu tempuh adalah estimasi rute jalan (OSRM + buffer 10%); jam buka dapat berubah.", M, y);
      y += 3.4;

      const pages = doc.getNumberOfPages();
      for (let i = 1; i <= pages; i++) {
        doc.setPage(i);
        doc.setFontSize(7.4);
        doc.setTextColor(150, 140, 125);
        doc.text("Jogja | 23-28 Desember 2026", M, 289);
        doc.text(`${i} / ${pages}`, 210 - M, 289, { align: "right" });
      }

      doc.save("jogja-23-28-desember-2026.pdf");
      toast("PDF sedang diunduh.");
    } catch (err) {
      console.error(err);
      toast("Gagal membuat PDF. Membuka dialog cetak.");
      printPlan();
    }
  }

  function openExport() {
    const data = exportData();
    $("#exportSummary").innerHTML = `
      <div><b>${data.placeCount}</b>tempat</div>
      <div><b>${data.days.length}</b>hari</div>
      <div><b>${fmtDist(data.totalDist)}</b>total jarak</div>
      <div><b>${fmtDur(data.totalDrive)}</b>berkendara</div>
      <div><b>${fmtTime(data.start)}</b>mulai ${dayChipLabel(data.firstDay)}</div>
      <div><b>${fmtTime(data.end)}</b>selesai ${dayChipLabel(data.lastDay)}</div>`;
    $("#exportDialog").showModal();
    $("#exportDialog .dialog-card").focus({ preventScroll: true });
  }

  function bindEvents() {
    document.querySelectorAll(".tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        document.querySelectorAll(".tab").forEach(b => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        $("#panel-plan").hidden = activeTab !== "plan";
        $("#panel-explore").hidden = activeTab !== "explore";
        if (activeTab === "plan") {
          renderPlan();
          if (mapPlan) setTimeout(() => mapPlan.invalidateSize(), 30);
        } else {
          renderExplore();
          if (mapExplore) setTimeout(() => mapExplore.invalidateSize(), 30);
        }
      });
    });

    $("#baseBtn").addEventListener("click", () => openBaseDialog());
    $("#closeBase").addEventListener("click", () => $("#baseDialog").close());
    $("#cancelBase").addEventListener("click", () => $("#baseDialog").close());
    $("#saveBase").addEventListener("click", saveBase);
    $("#resetDayStart").addEventListener("click", resetDayStart);

    $("#geoBtn").addEventListener("click", () => {
      if (!navigator.geolocation) { toast("Perangkat tidak mendukung lokasi."); return; }
      navigator.geolocation.getCurrentPosition(
        pos => setDraft(pos.coords.latitude, pos.coords.longitude, true),
        () => toast("Lokasi tidak bisa diambil. Isi manual atau klik peta."),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });

    $("#baseSearch").addEventListener("input", () => {
      clearTimeout(baseSearchTimer);
      baseSearchTimer = setTimeout(runBaseSearch, 380);
    });

    $("#baseResults").addEventListener("click", e => {
      const btn = e.target.closest("button[data-lat]");
      if (!btn) return;
      const name = btn.dataset.name || "Titik awal";
      $("#baseNameInput").value = name;
      setDraft(+btn.dataset.lat, +btn.dataset.lng, true);
      $("#baseResults").hidden = true;
      $("#baseSearch").value = name;
    });

    $("#baseLat").addEventListener("change", () => {
      const lat = parseFloat($("#baseLat").value);
      const lng = parseFloat($("#baseLng").value);
      if (isFinite(lat) && isFinite(lng)) setDraft(lat, lng, true);
    });
    $("#baseLng").addEventListener("change", () => {
      const lat = parseFloat($("#baseLat").value);
      const lng = parseFloat($("#baseLng").value);
      if (isFinite(lat) && isFinite(lng)) setDraft(lat, lng, true);
    });

    $("#dayChips").addEventListener("click", e => {
      const btn = e.target.closest("[data-day]");
      if (!btn) return;
      activeDay = +btn.dataset.day;
      renderPlan();
    });

    $("#dayHeader").addEventListener("change", e => {
      const day = state.days[activeDay];
      if (e.target.id === "startTime") {
        day.start = e.target.value || "09:00";
      } else if (e.target.id === "endTime") {
        if (e.target.value) shiftDayToEnd(day, parseTime(e.target.value));
      } else if (e.target.id === "returnToggle") {
        day.returnToBase = e.target.checked;
      } else {
        return;
      }
      persist();
      renderPlan();
    });

    $("#dayHeader").addEventListener("click", e => {
      if (e.target.closest("#addPlaceBtn")) { openAddDialog(); return; }
      if (e.target.closest("#dayStartBtn")) { openBaseDialog(activeDay); return; }
      if (e.target.closest("#resetDayStartInline")) {
        delete state.days[activeDay].startPoint;
        persist();
        renderPlan();
        toast("Titik awal hari kembali ke titik awal utama.");
        return;
      }
      if (e.target.closest("#optimizeBtn")) optimizeDay(state.days[activeDay]);
    });

    $("#planBody").addEventListener("click", e => {
      if (e.target.closest("[data-use-motor]")) {
        state.transportMode = "rental_motor";
        persist();
        renderPlan();
        toast("Mode transport: sewa motor Booyah.");
        return;
      }
      if (e.target.closest("[data-add-day]")) { openAddDialog(); return; }

      if (e.target.closest("#resetBtn")) {
        if (confirm("Kembalikan rencana ke susunan awal? Perubahan urutan dan tempat akan hilang.")) {
          state = clone(DEFAULT_STATE);
          activeDay = 0;
          persist();
          matrix = null;
          matrixSig = "";
          renderPlan();
          ensureMatrix();
          toast("Rencana dikembalikan ke susunan awal.");
        }
        return;
      }

      const stopCard = e.target.closest(".stop");
      if (stopCard && !e.target.closest("button, a, input, select, textarea, label")) {
        const url = stopCard.dataset.maps;
        if (url) { window.open(url, "_blank", "noopener,noreferrer"); return; }
      }

      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const card = btn.closest(".stop");
      if (!card) return;
      const i = +card.dataset.i;
      const day = state.days[activeDay];
      const stop = day.stops[i];
      if (!stop) return;

      switch (btn.dataset.act) {
        case "up":
          if (i > 0) { [day.stops[i - 1], day.stops[i]] = [day.stops[i], day.stops[i - 1]]; }
          break;
        case "down":
          if (i < day.stops.length - 1) { [day.stops[i + 1], day.stops[i]] = [day.stops[i], day.stops[i + 1]]; }
          break;
        case "del": {
          const removed = day.stops[i];
          const removedName = removed.break ? removed.label : (PLACE_BY_ID[removed.id]?.name || "Destinasi");
          day.stops.splice(i, 1);
          persist();
          renderPlan();
          toast(`${removedName} dihapus dari hari ini.`, {
            label: "Urungkan",
            fn: () => {
              day.stops.splice(Math.min(i, day.stops.length), 0, removed);
              persist();
              renderPlan();
            }
          });
          return;
        }
        case "minus":
          stop.dur = Math.max(10, (stop.dur ?? PLACE_BY_ID[stop.id]?.dur ?? 30) - 10);
          break;
        case "plus":
          stop.dur = Math.min(300, (stop.dur ?? PLACE_BY_ID[stop.id]?.dur ?? 30) + 10);
          break;
        default:
          return;
      }
      persist();
      renderPlan();
    });

    $("#planBody").addEventListener("change", e => {
      if (e.target.id === "transportMode") {
        state.transportMode = e.target.value;
      } else if (e.target.id === "travelers") {
        state.travelers = Math.min(8, Math.max(1, parseInt(e.target.value, 10) || 2));
      } else if (e.target.id === "motorRental") {
        state.motorRental = e.target.value;
      } else {
        return;
      }
      persist();
      renderPlan();
    });

    $("#measureToggle").addEventListener("click", e => {
      const btn = e.target.closest("[data-measure]");
      if (!btn) return;
      measureMode = btn.dataset.measure;
      renderExplore();
    });

    $("#measureToggle").addEventListener("change", e => {
      if (e.target.id !== "exploreDay") return;
      activeDay = Math.min(state.days.length - 1, Math.max(0, parseInt(e.target.value, 10) || 0));
      renderExplore();
    });

    $("#placeSearch").addEventListener("input", e => {
      filter.q = e.target.value;
      renderExplore();
    });

    $("#catFilters").addEventListener("click", e => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      filter.cat = btn.dataset.cat;
      renderExplore();
    });

    $("#exploreGrid").addEventListener("change", e => {
      if (!e.target.matches("[data-dayselect]")) return;
      const card = e.target.closest(".place");
      if (!card) return;
      const days = (card.dataset.days || "").split(",").filter(Boolean).map(Number);
      const has = days.includes(parseInt(e.target.value, 10));
      const btn = card.querySelector("[data-add]");
      if (btn) {
        btn.disabled = has;
        btn.textContent = has ? "Sudah ada" : "Tambah";
      }
    });

    $("#exploreGrid").addEventListener("click", e => {
      const placeCard = e.target.closest(".place");
      if (placeCard && !e.target.closest("button, a, input, select, textarea, label")) {
        const url = placeCard.dataset.maps;
        if (url) { window.open(url, "_blank", "noopener,noreferrer"); return; }
      }

      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      const card = btn.closest(".place");
      const select = card?.querySelector("[data-dayselect]");
      addPlace(btn.dataset.add, select ? +select.value : activeDay);
    });

    $("#baseDialog").addEventListener("close", () => {
      clearTimeout(baseSearchTimer);
      baseEditDay = null;
    });

    $("#addSearch").addEventListener("input", e => {
      addFilter.q = e.target.value;
      renderAddList();
    });

    $("#addDay").addEventListener("change", e => {
      addDay = Math.min(state.days.length - 1, Math.max(0, parseInt(e.target.value, 10) || 0));
      $("#addTitle").textContent = dayLabel(state.days[addDay]);
      renderAddList();
    });

    $("#addCats").addEventListener("click", e => {
      const btn = e.target.closest("[data-add-cat]");
      if (!btn) return;
      addFilter.cat = btn.dataset.addCat;
      renderAddList();
    });

    $("#addList").addEventListener("click", e => {
      const btn = e.target.closest("[data-add-id]");
      if (!btn) return;
      if (addPlace(btn.dataset.addId, addDay, { silent: true })) renderAddList();
    });

    $("#closeAdd").addEventListener("click", () => $("#addDialog").close());
    $("#doneAdd").addEventListener("click", () => $("#addDialog").close());

    $("#fromGmaps").addEventListener("click", openGmapDialog);
    $("#gmapFind").addEventListener("click", runGmapSearch);
    $("#gmapInput").addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); runGmapSearch(); }
    });
    $("#gmapResults").addEventListener("click", e => {
      const btn = e.target.closest("[data-gres]");
      if (!btn) return;
      setGmapPoint(+btn.dataset.lat, +btn.dataset.lng, true);
      $("#gmapName").value = btn.dataset.name;
      if (!$("#gmapAddress").value.trim()) $("#gmapAddress").value = btn.dataset.address || "";
      $("#gmapResults").hidden = true;
      $("#gmapStatus").textContent = "Lokasi dipilih. Sesuaikan pin bila perlu.";
    });
    $("#closeGmap").addEventListener("click", () => $("#gmapDialog").close());
    $("#cancelGmap").addEventListener("click", () => $("#gmapDialog").close());
    $("#saveGmap").addEventListener("click", saveGmapPlace);

    $("#exportBtn").addEventListener("click", openExport);
    $("#closeExport").addEventListener("click", () => $("#exportDialog").close());
    $("#cancelExport").addEventListener("click", () => $("#exportDialog").close());

    $("#exportDialog").addEventListener("click", e => {
      const btn = e.target.closest("[data-export]");
      if (!btn) return;
      if (btn.dataset.export === "pdf") {
        $("#exportDialog").close();
        downloadPDF();
      } else if (btn.dataset.export === "print") {
        printPlan();
      }
    });
  }

  /* ---------------- boot ---------------- */

  function renderOverview() {
    const data = exportData();
    const first = state.days[0];
    const last = state.days[state.days.length - 1];
    $("#ovStart").textContent = `${dayChipLabel(first)} · ${fmtTime(parseTime(first.start))}`;
    $("#ovEnd").textContent = `${dayChipLabel(last)} · ${fmtTime(data.end)}`;
    $("#ovDist").textContent = fmtDist(data.totalDist);
    $("#ovDrive").textContent = fmtDur(data.totalDrive);
    $("#tripMeta").textContent = `${state.days.length - 1} malam · ${data.placeCount} tempat`;
  }

  function render() {
    $("#baseName").textContent = state.base.name;
    if (activeTab === "plan") renderPlan();
    else {
      renderOverview();
      renderExplore();
    }
  }

  render();
  bindEvents();
  setStatus("approx");
  scheduleMatrix();
  initSync();
})();