const C='elamantaulut-1',F=['./','manifest.json','icon-192.png',...[0,1,2,3,4,5].map(i=>`kuva${i}.jpg`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('elamantaulut-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>{const c=await caches.open(C);return await c.match(e.request)||(e.request.mode==='navigate'?await c.match('./'):null)||Response.error()}))});
