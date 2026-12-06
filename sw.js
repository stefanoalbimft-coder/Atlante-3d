const CACHE='atlante-realistic-v50-fix1:'+self.registration.scope;
const HOME=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||req.mode!=='navigate'||!u.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try {const response=await fetch(req,{cache:'no-store'});
   if(response.ok&&(u.pathname===new URL(HOME).pathname||u.pathname===new URL(self.registration.scope).pathname))await cache.put(HOME,response.clone());
   return response;
  }catch(error){const fallback=await cache.match(HOME);if(fallback)return fallback;throw error;}
 })());
});
