/* Service Worker – macht den Lebenslauf-Generator offline nutzbar.
   HTML: erst Netzwerk (damit Updates sofort ankommen), sonst Cache.
   Alles andere: erst Cache, dann Netzwerk. Zum Erzwingen eines Updates VERSION erhöhen. */
const VERSION = "lebenslauf-de-v36";
const SHELL = ["./", "index.html", "din5008.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];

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
          const page = new URL(req.url).pathname.split("/").pop() || "index.html";
          caches.open(VERSION).then(async c => {
            await c.put(page, copy);
            if (page === "index.html") await c.put("./", copy.clone());
          });
        }
        return res;
      }).catch(() => {
        const page = new URL(req.url).pathname.split("/").pop() || "index.html";
        return caches.match(req, { ignoreSearch: true }).then(r => r || caches.match(page) || caches.match("index.html") || caches.match("./"));
      })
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
