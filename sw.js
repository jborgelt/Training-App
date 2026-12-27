const C='training-v3',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Erst Netz (damit Updates ankommen), ohne Netz aus dem Cache
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const own=new URL(e.request.url).origin===location.origin;
 e.respondWith((own?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(r=>{if((r.ok||r.type==='opaque')&&!e.request.url.includes('version.txt')){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
