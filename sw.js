// BoardScan service worker — makes the app installable and lets it open offline.
// The app page is fetched fresh when online (so updates appear straight away) and
// falls back to the cached copy when offline. API calls are never cached.
const CACHE = 'boardscan-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; // proxy/API & external links: straight to network
  e.respondWith(
    // 'no-cache' asks GitHub Pages whether the file changed (cheap when it hasn't), instead of
    // trusting the browser's copy for up to 10 minutes — so a new version shows on the next open.
    fetch(req.url, {cache:'no-cache', credentials:'same-origin'}).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
