/* Keeps the whole screen on the TV so it runs with no internet, and swaps in a new version when one is found. */
var V='tv-a678b6f9',H={"12491438.jpg": "047b82d85d", "12491438.mp4": "d266c6e458", "13044077.jpg": "5734b312d9", "13044077.mp4": "5bf39a6e3f", "1474751.jpg": "78bd3949ff", "1474751.mp4": "6e0a887c1b", "15494310.jpg": "75fa948ba9", "15494310.mp4": "5590486783", "16473467.jpg": "06b10bf782", "16473467.mp4": "3cc2fd5e7f", "18675776.jpg": "3b0e0084ef", "18675776.mp4": "cf834b7544", "19177707.jpg": "9bd3fee4b4", "19177707.mp4": "994481a56c", "19321396.jpg": "c3844d6859", "19321396.mp4": "4ce9c40929", "19348572.jpg": "a40d423ab5", "19348572.mp4": "189186e47a", "20486048.jpg": "40f38b4e55", "20486048.mp4": "1a046f8352", "20508053.jpg": "6e9bebb6bd", "20508053.mp4": "45260477d9", "a300.woff2": "b2d4866825", "a400.woff2": "a9cefdcae5", "a600.woff2": "9e5c019d8d", "after-adhan.mp3": "0500043385", "ch-1.jpg": "9247e40b9c", "ch-2.jpg": "e96be754fa", "ch-3.jpg": "c2b19909fc", "ch-4.jpg": "2bf2a39543", "ch-5.jpg": "5a9fd2f118", "ch-6.jpg": "774da69842", "fajr-makkah-ali-mulla.mp3": "2b7ce2bb56", "family.json": "87869efa9d", "index.html": "cf3d87cb05", "l.woff2": "653bfd524a", "l3.woff2": "9d21350e3a", "l6.woff2": "ee160f53bf", "madinah-numan.mp3": "6dae236fb6", "madinah-surayhi.mp3": "6c69db9f50", "makkah-ahmad-khoja.mp3": "337735c7bd", "makkah-ali-mulla.mp3": "6545211d9d", "makkah-farouq-hadrawi.mp3": "2f2f1cd5ca", "makkah-nayef.mp3": "9ed880ca89", "quran.json": "d59fee543c", "quran.ttf": "0fb648fa93", "syria-1.mp3": "688c59e2ba", "syria-umayyad-minshawi.mp3": "31d8cdec09", "th-1.jpg": "d46ba10644", "th-2.jpg": "2b15f21027", "th-3.jpg": "e992a449df", "turkey-hicaz.mp3": "95429d6a90", "turkey-rast.mp3": "93ea7f3760"};
function key(n){return new URL(n+'?'+H[n],location.href).href}
/* only changed files are downloaded: the rest is copied from the version already on the TV */
function old(n){return caches.match(key(n)).then(function(r){return r||(/^(\d+\.(mp4|jpg)|ch-.*|.*\.mp3|(a\d+|l6?)\.woff2)$/.test(n)?caches.match(new URL(n,location.href).href):null)})}
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(Object.keys(H).map(function(n){return old(n).then(function(r){
return r||fetch(key(n),{cache:'no-store'}).then(function(x){if(!x.ok)throw new Error(n);return x})}).then(function(r){return c.put(key(n),r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x.indexOf('tv-')===0}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
var u=new URL(e.request.url);
if(u.origin!==location.origin||e.request.method!=='GET'||/\/log$/.test(u.pathname))return;
var n=u.pathname.split('/').pop()||'index.html';if(!H[n])return;
e.respondWith(caches.open(V).then(function(c){return c.match(key(n)).then(function(r){
if(!r)return fetch(e.request);
var g=/^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range')||'');if(!g)return r;
/* video and sound ask for pieces of the file */
return r.blob().then(function(b){var s=+g[1],t=g[2]?Math.min(+g[2],b.size-1):b.size-1;
return new Response(b.slice(s,t+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'','Content-Length':String(t-s+1),'Accept-Ranges':'bytes','Content-Range':'bytes '+s+'-'+t+'/'+b.size}})})})}))});
