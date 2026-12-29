// Liefert die App aus dem Cache. Neue Versionen legt erst die Seite selbst hier ab, wenn man zustimmt.
// Der Cachename bleibt deshalb immer gleich.
const C='training-app',F=['./','index.html','manifest.webmanifest?3','icon3-180.png','icon3-192.png','icon3-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{if(!await c.match('./'))await c.addAll(F.map(f=>new Request(f,{cache:'reload'})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(c=>c[0]?c[0].focus():self.clients.openWindow('./')))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.startsWith('https://api.github.com')||r.url.includes('version.txt')||r.url.includes('index.html?v='))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:r.mode==='navigate'});if(hit)return hit;
  const n=await fetch(r);if(n.ok||n.type==='opaque')e.waitUntil(c.put(r,n.clone()));return n}))});
