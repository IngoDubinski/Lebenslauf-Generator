/* Service Worker – macht den Lebenslauf-Generator offline nutzbar.
   HTML: erst Netzwerk (damit Updates sofort ankommen), sonst Cache.
   Alles andere: erst Cache, dann Netzwerk. Zum Erzwingen eines Updates VERSION erhöhen. */
const VERSION = "lebenslauf-de-v27";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(SHELL.filter(path => path !== "./" && path !== "index.html"));
    // HTML gezielt am Browser- und Proxy-Cache vorbei laden.
    const response = await fetch(new Request("./index.html?build=" + VERSION, { cache: "no-store" }));
    if (!response.ok) throw new Error("Die aktuelle Startseite konnte nicht geladen werden.");
    await cache.put("index.html", response.clone());
    await cache.put("./", response.clone());
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(new Request(req, { cache: "no-store" })).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(async c => {
            await c.put("index.html", copy);
            await c.put("./", copy.clone());
          });
        }
        return res;
      }).catch(() => caches.match("index.html").then(r => r || caches.match("./")))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
