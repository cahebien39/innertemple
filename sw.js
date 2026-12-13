// Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
const C="inner-temple-v1",F=["./","index.html","assets/style.css","assets/app.js","manifest.webmanifest","assets/icons/icon-192.png","assets/icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
