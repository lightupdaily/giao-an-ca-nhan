// Bản 026dc11b4c: đổi nội dung là đổi tên kho, máy người dùng tự nhận bản mới ở lần mở sau.
const KHO='giao-an-026dc11b4c',TEP=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','newsreader-i-la.woff2','newsreader-i-lx.woff2','newsreader-i-vi.woff2','newsreader-n-la.woff2','newsreader-n-lx.woff2','newsreader-n-vi.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==KHO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(KHO).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
