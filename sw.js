// v7: multi-page site. Network-first for pages, each page cached under its own URL.
const CACHE_NAME = 'sbh-site-v13';
const APP_SHELL = [
  '/', '/about/', '/contact/', '/research-use/', '/terms/', '/privacy/', '/shipping/', '/returns-refunds/', '/communications/', '/quality-safety/',
  '/site.css', '/site.js', '/manifest.webmanifest',
  '/favicon.ico', '/assets/hugs-icon.svg', '/assets/hugs-apple-touch-icon.png',
  '/assets/hugs-icon-192.png', '/assets/hugs-icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(r => r || caches.match('/')))
  );
});
