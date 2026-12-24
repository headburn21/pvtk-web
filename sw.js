self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  const isStaticAsset = url.pathname.includes('/assets/') && !url.pathname.endsWith('patch_manifest.json');
  if (isStaticAsset) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
  } else {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
  }
});
