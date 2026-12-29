/* Arcade Local — Service Worker (funcionamento offline).
   IMPORTANTE: aumente CACHE_VERSION a cada atualização de arquivos, senão o navegador
   continua servindo a versão antiga do cache. */
const CACHE_VERSION = "arcade-local-v199-resultado-fullscreen";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/style.css",
  "./js/storage.js", "./js/physics.js", "./js/games.js", "./js/games2.js", "./js/games3.js", "./js/games4.js", "./js/games5.js", "./js/games6.js", "./js/games7.js", "./js/games6b.js", "./js/games8.js", "./js/games9.js", "./js/games10.js", "./js/dic.js","js/games11.js", "./js/games12.js", "./js/games13.js", "./js/app.js", "./js/pwa.js",
  "./assets/icon.svg", "./assets/icon-192.png", "./assets/icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Cache primeiro; se não houver, busca na rede e guarda. Offline: devolve o index.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.open(CACHE_VERSION).then(c => c.match(e.request)).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => e.request.mode === "navigate" ? caches.match("./index.html") : Response.error()))
  );
});
