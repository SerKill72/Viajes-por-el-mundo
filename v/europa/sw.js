const C='mv-europa-v1795748302781';
const FOTOS=[];const FC='mv-europa-fotos',TC='mv-europa-tiles',P='mv-europa';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','leaflet/leaflet.css','leaflet/leaflet.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>caches.open(FC)).then(c=>Promise.all(FOTOS.map(u=>c.match(u).then(h=>h||c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&(k.startsWith(P+'-v')||/^china2027-\d+$/.test(k)&&P==='china2027')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);const tile=/autonavi\.com$|tile\.openstreetmap\.org$/.test(u.hostname);const wimg=u.hostname==='upload.wikimedia.org';
 if(wimg){e.respondWith(caches.open(FC).then(c=>c.match(r.url).then(hit=>hit||fetch(r.url,{mode:'no-cors'}).then(res=>{c.put(r.url,res.clone());return res;}))));return;}
 if(tile){e.respondWith(caches.open(TC).then(c=>c.match(r.url).then(hit=>hit||fetch(r.url,{mode:'no-cors'}).then(res=>{c.put(r.url,res.clone());return res;}))));return;}
 if(u.origin!==location.origin&&!font)return;
 if(P==='china2027'&&u.pathname.startsWith(new URL('v/',self.registration.scope).pathname))return;
 if(u.pathname.includes('/fotos/')){e.respondWith(caches.open(FC).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res;}))));return;}
 // Red primero para la página (así toma las actualizaciones), caché si no hay conexión.
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(!res.ok)return caches.match('index.html').then(h=>h||res);const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res;}).catch(()=>caches.match('index.html')));return;}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res;})));
});
