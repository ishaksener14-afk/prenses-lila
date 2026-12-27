// Çevrimdışı oynama: ilk açılışta tüm dosyalar önbelleğe alınır
const AD = 'lila-62a57d9407' // derlemede değişir: yeni sürüm tablete kendiliğinden iner
self.addEventListener('install', (e) => e.waitUntil(fetch('./dosyalar.json', { cache: 'no-cache' }).then((r) => r.json()).then((l) => caches.open(AD).then((c) => c.addAll(['./', ...l].map((u) => new Request(u, { cache: 'no-cache' }))))).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== AD).map((x) => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(e.request))) })
