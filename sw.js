/* CodeXdecodE — fonctionnement hors ligne.
   HTML : réseau d'abord (pour les mises à jour), cache en secours.
   Polices / images / statique : cache d'abord. */
const V = "cxd-1";
const CORE = ["/", "/fonts/fonts.css", "/img/og.jpg", "/img/icon-192.png",
  "/choix.html", "/reveil.html", "/machine.html", "/projets.html"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const isStatic = /\.(woff2|png|jpg|svg|webmanifest|css|js)$/.test(url.pathname);
  if (isStatic) {
    // cache d'abord
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => r)));
  } else {
    // HTML : réseau d'abord
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("/"))));
  }
});
