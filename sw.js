const CACHE = "mumma-aayu-v1";
const ASSETS = ["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.url.includes("open-meteo.com")) return;
  e.respondWith(caches.match(e.request).then(h => h || fetch(e.request)));
});
