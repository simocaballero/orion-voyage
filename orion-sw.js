// Only handle static resources in this GitHub Pages project.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope) ||
      req.headers.has('range') || req.cache === 'only-if-cached' || req.cache === 'no-store') return;
  if (['document','script','style'].includes(req.destination)) {
    event.respondWith(fetch(req, {cache:'no-store'}).then(response => {
      if (!response.ok || response.redirected) return response;
      const headers = new Headers(response.headers);
      headers.set('Cache-Control','no-store');
      return new Response(response.body, {status:response.status,statusText:response.statusText,headers});
    }).catch(() => fetch(req)));
    return;
  }
  event.respondWith(fetch(req, {cache:'no-cache'}).catch(() => fetch(req)));
});
