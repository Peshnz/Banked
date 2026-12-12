/* LMF Coach: always asks the server for the newest copy (skipping the browser's 10-minute cache), falls back to the last copy when offline. */
const C='lmf-coach-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lmf-coach-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const cp=res.clone(); if(res.ok) caches.open(C).then(c=>c.put(r,cp)); return res;}).catch(()=>caches.match(r)));});
