const C='bsm-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add('/offline')));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
// Data kendaraan tidak pernah di-cache; hanya halaman offline.
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('/offline')))});
