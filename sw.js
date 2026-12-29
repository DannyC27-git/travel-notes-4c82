const root=self.registration.scope,cacheName='travel-guide-v2'
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(cacheName);await c.add(new Request(root,{cache:'reload'}));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(e.request.url.split(/[?#]/)[0]))return
 e.respondWith((async()=>{let c=await caches.open(cacheName);try{const r=await fetch(e.request,{cache:'no-cache'});if(!r.ok)throw Error();await c.put(root,r.clone());return r}catch{return (await c.match(root))||Response.error()}})())
})
