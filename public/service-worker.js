const CACHE_NAME = 'credential-wallet-v1';
const API_CACHE = 'api-credentials-v1';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key !== API_CACHE)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method === 'GET' && request.url.includes('/api/credentials')) {
    event.respondWith(networkFirstForApi(request));
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  );
});

async function networkFirstForApi(request) {
  try {
    const response = await fetch(request);

    if (response.ok) {
      const cache = await caches.open(API_CACHE);
      cache.put(request, response.clone());
    }

    return response;
  } catch (_) {
    const cached = await caches.match(request);

    if (cached) {
      return cached;
    }

    return new Response(JSON.stringify({ credentials: [] }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
