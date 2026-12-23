const CACHE_NAME = 'toca-boca-rana-offline-v1';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './art/logo-banner.png',
  './art/app-icon.png',
  './photos/faces/rana_animated_face.webp',
  './photos/faces/rana_face_18.png',
  './photos/faces/baba_face.png',
  ...Array.from({ length: 17 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return `./photos/faces/rana_face_${n}.png`;
  }),
  ...Array.from({ length: 17 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return `./photos/gallery/rana_${n}.jpg`;
  }),
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
