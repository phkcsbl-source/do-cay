// Đổi số phiên bản mỗi khi sửa index.html để điện thoại nhận bản mới.
// Riêng lo.json: có mạng thì lấy bản mới, mất mạng thì dùng bản đã lưu, nên đổi lô không cần đổi phiên bản.
const KHO = 'do-cay-20';
const TEP = ['./', 'index.html', 'lo.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP.map(t => new Request(t, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('do-cay-') && k !== KHO).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('/lo.json')) {
    e.respondWith(caches.open(KHO).then(c => fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (!r.ok) throw new Error('lo.json ' + r.status);
      return c.put(e.request, r.clone()).then(() => r);
    }).catch(() => c.match(e.request).then(r => r || Response.error()))));
    return;
  }
  e.respondWith(caches.open(KHO).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
