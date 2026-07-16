const CACHE = 'tjk-hijaiyah-doa-v2';
const CORE = ['./','./index.html','./manifest.json',
  './icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).catch(()=>{}))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    try { const u = new URL(req.url);
      if (u.origin === self.location.origin && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c=>c.put(req, copy)); }
    } catch(_){}
    return res;
  }).catch(()=> caches.match('./index.html'))));
});
