// Tiene l'app in cache per funzionare anche senza internet. Non vede né salva le credenziali.
const CACHE = "cassaforte-v26";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icona-192.png", "./icona-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // Prima la rete (per ricevere gli aggiornamenti), altrimenti la copia salvata
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
