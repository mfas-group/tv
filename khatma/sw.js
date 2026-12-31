/* Keeps the khatma page itself on the device: the net first, the saved copy without it. The recitations live in their own cache, filled by the page. */
const V='khatma-1',F=['khatma.html','app.webmanifest','t92.json','t112.json','t118.json','t10918.json','../quran.json','../quran.ttf','../a400.woff2','../a600.woff2','../l.woff2','../l6.woff2','../12009023.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.get('range'))return;
e.respondWith(fetch(r).then(x=>{if(x.ok&&F.some(f=>new URL(f,location).pathname===new URL(r.url).pathname)){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r.url.split('#')[0],y)))}return x},()=>caches.open(V).then(c=>c.match(r.url.split('#')[0],{ignoreSearch:true})).then(x=>x||Response.error())))});
