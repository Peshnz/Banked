/* Banked service worker: always tries the network first so every open gets the newest version,
   falls back to the saved copy when offline. Workout data is in localStorage, which this never touches. */
const APP_VERSION='2026.12.02.013124';
const CACHE='banked-'+APP_VERSION;
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('banked-')&&k!==CACHE&&!k.startsWith('banked-fonts')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.open('banked-fonts').then(async c=>{const hit=await c.match(req); const net=fetch(req).then(r=>{if(r.ok||r.type==='opaque') c.put(req,r.clone()); return r;}).catch(()=>hit); return hit||net;}));
    return;
  }
  if(url.origin!==location.origin) return;
  if(url.pathname.endsWith('/version.json')) return; // always live
  e.respondWith((async()=>{
    try{
      const r=await fetch(req,{cache:'no-store'});
      if(r.ok){const c=await caches.open(CACHE); c.put(req.mode==='navigate'?'index.html':req,r.clone());}
      return r;
    }catch(err){
      const c=await caches.open(CACHE);
      return (await c.match(req.mode==='navigate'?'index.html':req,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error();
    }
  })());
});
