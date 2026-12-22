// Keeps the whole app on the device so it opens with no internet. Change V when any file changes.
const V='saint-preach-4',FILES=['./','app.css','app.js','manifest.webmanifest','saint-180.png','saint-512.png','lexend.woff2','grotesk.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('saint-preach-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
