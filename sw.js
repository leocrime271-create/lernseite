/* Lernseite Service Worker: macht die Seite offline-fähig (z. B. im Bus ohne Netz).
   Strategie: sofort aus dem Cache antworten, im Hintergrund die neue Version holen.
   Neue Dateien (z. B. neue Themen) unten bei DATEIEN eintragen und CACHE-Nummer erhöhen. */
const CACHE = 'lernseite-v6';
const DATEIEN = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/app.js',
  './js/quiz.js',
  './js/editor.js',
  './js/chemie-daten.js',
  './js/chemie-bilder.js',
  './themen/nt-materie-1.js',
  './themen/nt-materie-2.js',
  './themen/nt-materie-3.js',
  './themen/nt-materie-fragen.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const frisch = fetch(req)
    .then((res) => {
      if (!res || !res.ok) return res;
      const kopie = res.clone();
      return caches.open(CACHE).then((c) => c.put(req, kopie)).then(() => res);
    })
    .catch(() => null);
  e.waitUntil(frisch.then(() => undefined));
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) =>
      cached || frisch.then((res) => res || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
    )
  );
});
