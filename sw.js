const CACHE='learn-to-play-v2';
const CORE=['./','index.html','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
const put=(req,r)=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r};
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  // pages: network first so updates show up straight away, cache when offline
  if(req.mode==='navigate'||req.destination==='document'){e.respondWith(fetch(req).then(r=>put(req,r)).catch(()=>caches.match(req).then(h=>h||caches.match('./'))));return}
  // everything else (sounds, icons, fonts): cache first
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>put(req,r))));
});
