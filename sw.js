// Simpan berkas supaya bisa dimainkan tanpa internet. Jaringan selalu didahulukan, jadi versi lama tidak tersangkut.
const CACHE = 'bolong-tengah-v1.1.0';
const FILES = ['./', './index.html', './manifest.webmanifest', './css/style.css', './vendor/three-donat.min.js', './fonts/lilita.woff2', './fonts/baloo-500.woff2', './fonts/baloo-700.woff2', './fonts/baloo-800.woff2',
  ...['main', 'alat', 'analytics', 'audio', 'bahan', 'cerita', 'data', 'hari', 'ikon', 'ikuti', 'inti', 'kartu', 'keadaan', 'modus', 'musim', 'musim-layar', 'racik', 'simpan', 'suara-peta', 'traktir', 'ujian', 'ujian-layar', 'tiga/bentuk', 'tiga/cahaya', 'tiga/donat', 'tiga/layar', 'tiga/lukis', 'tiga/juru', 'tiga/juru-kerja', 'tiga/lapis', 'tiga/orang', 'tiga/panggung', 'tiga/tempat'].map(f => `./js/${f}.js`),
  './audio/efek.mp3', ...['beranda', 'subuh', 'pasar', 'malam', 'tegang', 'dunia'].map(f => `./audio/m-${f}.mp3`), './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(q => q.startsWith('bolong-tengah-') && q !== CACHE).map(q => caches.delete(q)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok && r.status === 200) { const s = r.clone(); caches.open(CACHE).then(c => c.put(e.request, s)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
