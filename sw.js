// İsteğe bağlı: Müzik Kutum bir web adresine yüklendiğinde internetsiz de açılmasını sağlar.
const CACHE = 'muzik-kutum';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  // Önce internet (güncel sürüm), olmazsa kayıtlı kopya
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }).then(hit => hit || Response.error()))
  );
});
