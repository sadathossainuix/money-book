// Offline support: keeps the app's own files on the phone so it opens without internet.
// Your entries are kept offline by Firebase itself and sync when you are back online.
// When you upload a new version of the app, change this number so phones pick it up.
const VERSION = 'money-book-v2';
const FILES = ['./', './index.html', './firebase-config.js', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// App files: show the saved copy at once, and fetch a fresh copy in the background.
// Google sign-in and the database are never cached here.
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  const ownFile = url.origin === location.origin;
  const sdk = url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/');
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (req.method !== 'GET' || !(ownFile || sdk || font)) return;
  e.respondWith(
    caches.open(VERSION).then(async cache => {
      const saved = await cache.match(req, { ignoreSearch: ownFile });
      const fresh = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => saved);
      return saved || fresh;
    })
  );
});
