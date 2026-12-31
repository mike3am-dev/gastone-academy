const prefix="gastone-academy:"+self.registration.scope+":";
const name=prefix+"1.0.0";
const urls=['./','index.html','app.webmanifest','style.css','academy.js','app.js','assets/180.png','assets/192.png','assets/512.png','assets/riposo.svg','assets/basset.svg','assets/park.svg','assets/gastone.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(urls))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(name).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
});
