// Offline-first: the app always opens from the saved copy and refreshes it in the background when online.
const CACHE='italiano-v2',FILES=['./','index.html','index.js','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'index.html':r;
  const update=fetch(r).then(res=>{if(res.ok)return caches.open(CACHE).then(c=>c.put(key,res.clone())).then(()=>res);return res}).catch(()=>null);
  e.waitUntil(update);
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>hit||update.then(res=>res||new Response('Offline',{status:503}))));
});
