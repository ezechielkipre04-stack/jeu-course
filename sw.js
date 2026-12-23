const CACHE='circuit-sprint-pwa-v2';
const ENGINE='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(SHELL);
  try{const engine=await fetch(ENGINE,{mode:'cors'});if(engine.ok)await cache.put(ENGINE,engine)}catch(e){}
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('circuit-sprint-pwa-')&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(req.mode==='navigate'&&url.origin===self.location.origin){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match('./index.html')||fetch(req)})());return;
 }
 if(url.origin!==self.location.origin&&req.url!==ENGINE)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),hit=await cache.match(req);if(hit)return hit;
  const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response;
 })());
});
