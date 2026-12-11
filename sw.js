const C='daraja-v67';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./fonts/sch-ar.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const same=new URL(e.request.url).origin===location.origin;
  if(!same)return;
  e.respondWith((same?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{
    if(new URL(e.request.url).origin===location.origin&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'DARAJA',{body:d.body||'',tag:d.tag||undefined,renotify:!!d.tick,icon:'icon-192.png',badge:'icon-192.png',actions:d.tick&&d.act?[{action:'tick',title:d.act}]:[],data:{url:d.url||'./',tick:d.tick||'',d:d.d||''}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const nd=e.notification.data||{},x=new URL(nd.url||'./',self.registration.scope);
  if(e.action==='tick'&&nd.tick){x.searchParams.set('tick',nd.tick);x.searchParams.set('d',nd.d)}
  const u=x.href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c)return c.focus().then(w=>(w||c).navigate?(w||c).navigate(u):null).catch(()=>null)}
    return clients.openWindow(u);
  }));
});
