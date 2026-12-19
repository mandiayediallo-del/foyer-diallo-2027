/* Service hors ligne de l'appli Foyer Diallo.
   L'appli elle-même est gardée dans le téléphone pour s'ouvrir sans réseau.
   Les échanges avec la feuille Google ne sont jamais gardés ici : c'est l'appli qui gère sa file d'attente. */
const CACHE = 'foyer-diallo-2027-1';
const COQUE = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone-512.png', './icone-180.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(COQUE.map((u) => c.add(u)))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.map((n) => (n !== CACHE ? caches.delete(n) : null)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.hostname.endsWith('google.com') || u.hostname.endsWith('googleusercontent.com')) return; // la feuille : toujours en direct
  // le reste : le réseau d'abord pour avoir la dernière version, la copie du téléphone en secours
  e.respondWith(fetch(q).then((r) => { if (r.ok || r.type === 'opaque') { const copie = r.clone(); caches.open(CACHE).then((c) => c.put(q, copie)).catch(() => {}); } return r; })
    .catch(() => caches.match(q).then((r) => r || (q.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
