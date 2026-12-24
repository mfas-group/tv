/* Keeps the whole screen on the TV so it runs with no internet, and swaps in a new version when one is found. */
var V='tv-e84f43ad',CORE=["./", "12491438.jpg", "12491438.mp4", "13044077.jpg", "13044077.mp4", "1474751.jpg", "1474751.mp4", "15494310.jpg", "15494310.mp4", "16473467.jpg", "16473467.mp4", "18675776.jpg", "18675776.mp4", "19177707.jpg", "19177707.mp4", "19321396.jpg", "19321396.mp4", "19348572.jpg", "19348572.mp4", "20486048.jpg", "20486048.mp4", "20508053.jpg", "20508053.mp4", "a300.woff2", "a400.woff2", "a600.woff2", "ch-1.jpg", "ch-2.jpg", "ch-3.jpg", "ch-4.jpg", "ch-5.jpg", "fajr-makkah-ali-mulla.mp3", "family.json", "l.woff2", "l3.woff2", "l6.woff2", "madinah-numan.mp3", "madinah-surayhi.mp3", "makkah-ahmad-khoja.mp3", "makkah-ali-mulla.mp3", "makkah-farouq-hadrawi.mp3", "makkah-nayef.mp3", "syria-1.mp3", "syria-umayyad-minshawi.mp3", "th-1.jpg", "th-2.jpg", "th-3.jpg", "turkey-hicaz.mp3", "turkey-rast.mp3"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x.indexOf('tv-')===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
var u=new URL(e.request.url);
if(u.origin!==location.origin||e.request.method!=='GET'||/\/log$/.test(u.pathname))return;
if(e.request.mode==='navigate')u.search='';
e.respondWith(caches.open(V).then(function(c){return c.match(u.href).then(function(r){
if(!r)return fetch(e.request);
var g=/^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range')||'');if(!g)return r;
/* video and sound ask for pieces of the file */
return r.blob().then(function(b){var s=+g[1],t=g[2]?Math.min(+g[2],b.size-1):b.size-1;
return new Response(b.slice(s,t+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'','Content-Length':String(t-s+1),'Accept-Ranges':'bytes','Content-Range':'bytes '+s+'-'+t+'/'+b.size}})})})}))});
