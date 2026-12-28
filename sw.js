const C='brujula-campo-v9',T='brujula-tiles';
const F=['./','./index.html','./manifest.webmanifest','./icon.svg','./leaflet.js','./leaflet.css','./predios_tabacalera.js','./inegi_zonas.js','./images/layers.png','./images/layers-2x.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n!==T).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.hostname==='server.arcgisonline.com'){
  e.respondWith(caches.open(T).then(c=>c.match(e.request.url).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request.url,res.clone());return res}).catch(()=>new Response('',{status:504})))));
  return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
