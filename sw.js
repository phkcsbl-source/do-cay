// Đổi số phiên bản mỗi khi sửa index.html để điện thoại nhận bản mới.
const KHO = 'do-cay-2';
const TEP = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('do-cay-') && k !== KHO).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(KHO).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
