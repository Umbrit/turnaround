/* Turnaround's service worker: the game plays offline, and a new version arrives the next time it opens online.
   scripts/build-web.js fills in the cache name (version + content hash) and the files to keep. */
const CACHE = 'turnaround-' + '__CACHE__';
const PRECACHE = ['__PRECACHE__'];
const PAGE = new URL('./', self.registration.scope).href;
const WAIT = 3500; /* ms to wait for the network before opening the saved copy */

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(PRECACHE.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('turnaround-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* the page: the network's copy when it answers in time (so updates show straight away), else the saved one */
async function page(req) {
  const cache = await caches.open(CACHE);
  const net = fetch(req).then(res => {
    if (res.ok && new URL(res.url || req.url).pathname === new URL(PAGE).pathname) cache.put(PAGE, res.clone());
    return res;
  });
  const timer = new Promise(r => setTimeout(() => r(null), WAIT));
  try {
    const first = await Promise.race([net, timer]);
    if (first) return first;
  } catch (err) { /* offline */ }
  const saved = await cache.match(PAGE);
  if (saved) { net.catch(() => {}); return saved; }
  return net;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') { e.respondWith(page(req)); return; }
  /* the app download and the version note always come from the network */
  if (/\.(apk)$/.test(url.pathname) || url.pathname.endsWith('/version.json')) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
