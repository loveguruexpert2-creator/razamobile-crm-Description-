
const CACHE_NAME = 'razamobile-crm-v2';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const req = event.request;

  if (req.method !== 'GET' || req.mode !== 'navigate') return;

  event.respondWith(
    fetch(req).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(req, copy);
        });
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(req);
      if (cached) return cached;

      const fallback = new URL('./index.html', self.registration.scope);
      return (await caches.match(fallback)) ||
        new Response('CRM offline hai. Internet connect karke dobara kholen.', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
    })
  );
});
