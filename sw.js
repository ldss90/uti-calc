const C="uti-96ca54800b",F=["./", "index.html", "infusoes.html", "eletrolitos.html", "app.css?v=96ca54800b", "app.js?v=96ca54800b", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function guardar(r,res){if(res&&res.ok||res&&res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  const rede=fetch(r).then(res=>guardar(r,res));
  const limite=new Promise(ok=>setTimeout(ok,3000));
  e.respondWith(Promise.race([rede,limite.then(()=>caches.match(r,{ignoreSearch:true}))]).then(x=>x||rede).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
 }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>guardar(r,res))));
 }});
