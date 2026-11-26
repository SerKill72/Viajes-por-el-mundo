const C='china2027-1795736455178';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','leaflet/leaflet.css','leaflet/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='china2027-tiles').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);const tile=/autonavi\.com$|tile\.openstreetmap\.org$/.test(u.hostname);
 if(tile){e.respondWith(caches.open('china2027-tiles').then(c=>c.match(r.url).then(hit=>hit||fetch(r.url,{mode:'no-cors'}).then(res=>{c.put(r.url,res.clone());return res;}))));return;}
 if(u.origin!==location.origin&&!font)return;
 // Red primero para la página (así toma las actualizaciones), caché si no hay conexión.
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));return;}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res;})));
});
