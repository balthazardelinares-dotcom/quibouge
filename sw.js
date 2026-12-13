// Qui Bouge : toujours la dernière version du site (réseau d'abord, copie seulement hors ligne)
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const page=r.mode==="navigate"||/\.(html|json|webmanifest)$/.test(u.pathname)||u.pathname.endsWith("/");
  if(!page)return;
  e.respondWith(fetch(u.href,{cache:"no-store",credentials:"same-origin"}).then(res=>{if(res.ok){const c=res.clone();caches.open("qb").then(k=>k.put(r,c)).catch(()=>{})}return res}).catch(()=>caches.match(r).then(m=>m||Response.error())));
});
