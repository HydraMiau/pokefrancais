const CACHE_NAME = "pokefrancais-offline-v1";
const SPRITE_CACHE = "pokefrancais-sprites-v1";
const CORE_FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./pokefrancais_pro.js"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => Promise.allSettled(CORE_FILES.map(u => c.add(u)))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME && k !== SPRITE_CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, cp)); } return res; })
      .catch(() => caches.match(req).then(h => h || caches.match(req, { ignoreSearch: true }) || caches.match("./index.html")))
    );
    return;
  }
  if (url.hostname === "raw.githubusercontent.com") {
    e.respondWith(
      caches.open(SPRITE_CACHE).then(async c => {
        const hit = await c.match(req.url); if (hit) return hit;
        try { const res = await fetch(req.url, { mode: "cors" }); if (res && res.ok) c.put(req.url, res.clone()); return res; }
        catch { return new Response("", { status: 404 }); }
      })
    );
    return;
  }
  if (url.hostname.includes("fonts.googleapis.com") || url.hostname.includes("fonts.gstatic.com")) {
    e.respondWith(
      caches.open(CACHE_NAME).then(async c => {
        const hit = await c.match(req); if (hit) return hit;
        try { const res = await fetch(req); if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone()); return res; }
        catch { return new Response("", { status: 404 }); }
      })
    );
  }
});