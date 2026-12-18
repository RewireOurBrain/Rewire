// Rewire offline cache. Network first for the page so updates arrive; cache first for the rest.
const C = 'rewire-6754d6bc';
const FILES = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "fonts/fonts.css", "fonts/BowlbyOne-400.woff2", "fonts/DMMono-400.woff2", "fonts/DMMono-500.woff2", "fonts/InstrumentSans-400.woff2", "fonts/InstrumentSans-500.woff2", "fonts/InstrumentSans-600.woff2", "fonts/InstrumentSans-700.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put('index.html', cp)); return res; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(r).then(m => m || fetch(r)));
});
