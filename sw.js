const CACHE='turnierstudio-v8.1.0:'+self.registration.scope;
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('turnierstudio-')&&k.endsWith(':'+self.registration.scope)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope)||u.pathname.includes('/api/'))return;
 if(!self.registration.scope.endsWith('/spielbetrieb/')&&u.pathname.startsWith(new URL('spielbetrieb/',self.registration.scope).pathname))return;
 if(e.request.mode==='navigate'){e.respondWith((async()=>{try{let r=await fetch(e.request);if(r.ok)return r;return await (await caches.open(CACHE)).match('./index.html')||r}catch{return await (await caches.open(CACHE)).match('./index.html')||Response.error()}})());return}
 e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)));
});
