/* BLOOM service worker: keeps the app files so Bloom opens without internet.
   It only works when the page is served over http(s) (for example GitHub Pages or Live Server),
   not when index.html is opened straight from a folder.
   When you change any file, change VERSION so phones fetch the new files. */
const VERSION = 'bloom-v3';
const FILES = ['./', 'index.html', 'css/styles.css', 'manifest.webmanifest', 'icon.svg',
  'js/app.js', 'js/pieces.js', 'js/contact.js', 'js/staff.js', 'js/guide.js', 'js/languages.js',
  'js/access.js', 'js/config.js', 'js/data.js', 'js/backup.js', 'data/services.json', 'data/stations.json', 'data/employers.json', 'js/safety.js', 'js/evidence-guide.js', 'js/proof.js', 'js/accessibility.js', 'js/offline.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => hit);
    return hit || net;
  }));
});
