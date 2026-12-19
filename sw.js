/* Physicstos offline service worker. Core files are cached on install; lesson audio is cached when played or when the reader saves the whole book. */
const VER='pt-v3';const CORE='pt-core-'+VER, MEDIA='pt-media';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const list=await (await fetch('offline-files.json',{cache:'no-store'})).json();const c=await caches.open(CORE);for(let i=0;i<list.core.length;i+=20)await c.addAll(list.core.slice(i,i+20));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('pt-core-')&&k!==CORE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const isMedia=u.pathname.includes('/media/');const hit=await caches.match(e.request,{ignoreSearch:true});if(hit)return hit;
  try{const r=await fetch(e.request);if(r.ok&&r.status===200){const c=await caches.open(isMedia?MEDIA:CORE);c.put(e.request,r.clone())}return r}
  catch(err){if(e.request.mode==='navigate'){const idx=await caches.match('index.html');if(idx)return idx}return new Response('',{status:504,statusText:'offline'})}})())});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='save-all'){e.waitUntil((async()=>{const list=await (await fetch('offline-files.json')).json();const c=await caches.open(MEDIA);const all=list.media;let done=0;for(const f of all){if(!(await c.match(f))){try{const r=await fetch(f);if(r.ok)await c.put(f,r)}catch(_){}}done++;if(done%5===0||done===all.length){for(const cl of await self.clients.matchAll())cl.postMessage({type:'save-progress',done,total:all.length})}}})())}});
