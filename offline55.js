const page=new URL('./demo55.html',self.location).href,cacheName='shape-evolution-demo55-v1';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);await c.add(new Request(page,{cache:'reload'}));await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';
 if(e.request.method!=='GET'||u.href!==page)return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  try{const r=await fetch(e.request);if(r.ok){await c.put(page,r.clone()).catch(()=>{});return r}return await c.match(page)||r}
  catch{return await c.match(page)||Response.error()}
 })())
})
