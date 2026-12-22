const C='safesphere-v3',F=['./','index.html','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(n=>{const x=n.clone();if(n.ok)caches.open(C).then(c=>c.put(r,x));return n}).catch(()=>caches.match(r,{ignoreSearch:true})))});
