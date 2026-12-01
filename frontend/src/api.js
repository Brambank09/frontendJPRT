const API = import.meta.env.VITE_API_URL || "/api";
let csrfToken = "";

export const DEFAULT_SITE_SETTINGS = {
  liveSeason: "LIVE SEASON 2026",
  raceWins: "70+",
  podiums: "143",
  driversCount: "6",
  championships: "12",
  homeNewsIds: "",
  homeGalleryIds: "",
  homeDriverIds: "",
  homeNewsConfigured: false,
  homeGalleryConfigured: false,
  homeDriversConfigured: false,
};

function readCookie(name) {
  const row = document.cookie.split(";").map(v => v.trim()).find(v => v.startsWith(`${name}=`));
  return row ? decodeURIComponent(row.substring(name.length + 1)) : "";
}

export async function refreshCsrf() {
  const response = await fetch(`${API}/auth/csrf`, { credentials: "include", cache: "no-store" });
  if (!response.ok) throw new Error("Unable to initialize security token.");
  const data = await response.json();
  csrfToken = data.token || readCookie("XSRF-TOKEN");
  return csrfToken;
}

export async function loginAdmin(username, password) {
  if (!csrfToken) await refreshCsrf();
  const response = await fetch(`${API}/auth/login`, {
    method: "POST", credentials: "include",
    headers: { "Content-Type": "application/json", "X-XSRF-TOKEN": csrfToken },
    body: JSON.stringify({ username, password })
  });
  if (response.status === 403) { csrfToken = ""; throw new Error("Token keamanan kedaluwarsa. Muat ulang halaman dan coba lagi."); }
  if (response.status === 429) throw new Error("Terlalu banyak percobaan login. Coba lagi dalam 15 menit.");
  if (!response.ok) throw new Error("Username atau password salah.");
  csrfToken = "";
  await refreshCsrf();
  return true;
}

export async function logoutAdmin() {
  if (!csrfToken) await refreshCsrf();
  const response = await fetch(`${API}/auth/logout`, { method: "POST", credentials: "include", headers: { "X-XSRF-TOKEN": csrfToken } });
  csrfToken = "";
  if (!response.ok) throw new Error("Logout gagal.");
}

export async function checkAdminSession() {
  const response = await fetch(`${API}/auth/status`, { credentials: "include", cache: "no-store" });
  if (!response.ok) return false;
  return (await response.json()).authenticated === true;
}

export async function api(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    if (!csrfToken) await refreshCsrf();
    headers["X-XSRF-TOKEN"] = csrfToken;
  }
  const res = await fetch(`${API}${path}`, { ...options, method, headers, credentials: "include" });
  if (res.status === 401 || res.status === 403) throw new Error("Sesi admin berakhir atau akses ditolak. Silakan login kembali.");
  if (!res.ok) {
    let message = `API ${res.status}`;
    try { const body = await res.json(); message = body.message || message; } catch { /* response bukan JSON */ }
    throw new Error(message);
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function submitRecruitment(payload) {
  if (!csrfToken) await refreshCsrf();
  let res = await fetch(`${API}/recruitments`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", "X-XSRF-TOKEN": csrfToken },
    body: JSON.stringify(payload),
  });
  if (res.status === 403) {
    csrfToken = "";
    await refreshCsrf();
    res = await fetch(`${API}/recruitments`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", "X-XSRF-TOKEN": csrfToken },
      body: JSON.stringify(payload),
    });
  }
  if (!res.ok) {
    let message = "Failed to submit application. Please try again.";
    try {
      const body = await res.json();
      message = body.message || message;
    } catch { /* non-JSON error */ }
    throw new Error(message);
  }
  return res.json();
}

export async function fetchSiteSettings() {
  const data = await api("/settings");
  return { ...DEFAULT_SITE_SETTINGS, ...(data || {}) };
}

export const toUi = {
  news: x => ({ ...x, image: x.imageUrl || (x.hasMedia ? `/api/media/news/${x.id}` : ""), author: x.author || "Team Media" }),
  gallery: x => ({ ...x, src: x.imageUrl || (x.hasMedia ? `/api/media/gallery/${x.id}` : ""), mediaKind: (x.mediaKind || "IMAGE").toUpperCase() }),
  drivers: x => ({
    ...x,
    image: x.imageUrl || (x.hasMedia ? `/api/media/drivers/${x.id}` : ""),
    carImage: x.carImageUrl || (x.hasCarMedia ? `/api/media/driver-car/${x.id}` : ""),
    joined: x.joinedYear,
  }),
  results: x => ({ ...x, pos: x.position, drivers: (x.drivers || "").split(",").map(s => s.trim()).filter(Boolean) }),
  upcoming: x => ({ ...x, drivers: (x.drivers || "").split(",").map(s => s.trim()).filter(Boolean) }),
};

export const fromUi = {
  news: x => ({ title: x.title, category: x.category, imageUrl: x.image || x.imageUrl, date: x.date, excerpt: (x.excerpt || x.body || "").slice(0, 220), body: x.body }),
  gallery: x => ({ imageUrl: x.src || x.imageUrl, mediaKind: (x.mediaKind || "IMAGE").toUpperCase(), caption: x.caption, event: x.event }),
  drivers: x => ({
    name: x.name,
    nickname: x.nickname,
    number: x.number,
    role: x.role,
    country: x.country,
    joinedYear: x.joined ?? x.joinedYear,
    wins: +x.wins,
    podiums: +x.podiums,
    poles: +x.poles,
    imageUrl: x.image && !String(x.image).startsWith("/api/media/drivers/") ? x.image : null,
    carImageUrl: x.carImage && !String(x.carImage).startsWith("/api/media/driver-car/") ? x.carImage : null,
    bio: x.bio,
  }),
  results: x => ({ date: x.date, event: x.event, track: x.track, drivers: Array.isArray(x.drivers) ? x.drivers.join(", ") : x.drivers, car: x.car, position: x.pos || x.position, laps: +x.laps }),
  upcoming: x => ({ date: x.date, event: x.event, track: x.track, series: x.series, drivers: Array.isArray(x.drivers) ? x.drivers.join(", ") : x.drivers }),
};

export async function publicList(key) {
  const rows = await api(`/${key}`);
  return rows.map(toUi[key]);
}

export function sortDriversByNumber(list = []) {
  const parseCarNum = (raw) => {
    const cleaned = String(raw ?? "").trim().replace(/^#/, "");
    if (/^\d+$/.test(cleaned)) return Number.parseInt(cleaned, 10);
    return Number.POSITIVE_INFINITY;
  };
  return [...list].sort((a, b) => {
    const na = parseCarNum(a.number);
    const nb = parseCarNum(b.number);
    if (na !== nb) return na - nb;
    const cmp = String(a.number ?? "").localeCompare(String(b.number ?? ""), undefined, { numeric: true });
    if (cmp !== 0) return cmp;
    return Number(a.id || 0) - Number(b.id || 0);
  });
}
