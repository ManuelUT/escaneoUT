const CACHE_NAME = 'ximbal-v7-offline';

// Recursos base de la aplicación
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './jsQR.min.js',
  './manifest.json',
  './icons/logo.png',
  './qr/1.png',
  './qr/2.png',
  './qr/3.png',
  './qr/4.png',
  './qr/5.png',
  './qr/6.png',
  './qr/7.png',
  './qr/8.png'
];

// Archivos principales que conviene refrescar cuando sí hay internet
const NETWORK_FIRST_PATHS = ['/', '/index.html', '/style.css', '/app.js', '/manifest.json'];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {
        return Promise.allSettled(
          ASSETS_TO_CACHE.map((url) =>
            cache.add(url).catch(() => {
              console.warn('SW: No se pudo cachear:', url);
            })
          )
        );
      });
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const esArchivoPrincipal =
    event.request.mode === 'navigate' ||
    NETWORK_FIRST_PATHS.some((ruta) => url.pathname.endsWith(ruta));

  if (esArchivoPrincipal) {
    // Network-First: si hay internet actualiza la app; si no, responde al instante desde caché
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(event.request, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (event.request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return new Response('', { status: 408, statusText: 'Offline' });
          });
        })
    );
    return;
  }

  // Cache-First para imágenes QR, logo y jsQR.min.js
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone);
            });
          }
          return response;
        })
        .catch(() => new Response('', { status: 408, statusText: 'Offline' }));
    })
  );
});