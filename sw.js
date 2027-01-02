const C='daraja-v399';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./fonts/sch-ar.woff2','./fonts/inter-lat.woff2','./fonts/inter-latx.woff2','./fonts/inter-cyr.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
const AC='daraja-audio-1',DL='daraja-quran-dl',RD='daraja-rq-dl';
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==AC&&x!==DL&&x!==RD).map(x=>caches.delete(x)))));self.clients.claim()});
/* audio: cache-first (files never change) and answer Range requests with 206, which Safari needs for media */
async function audioResp(req){
  const c=await caches.open(AC),url=req.url.split('#')[0].split('?')[0];
  let r=await c.match(url);
  if(!r){r=await fetch(url,{credentials:'same-origin'});if(!r.ok)return r;await c.put(url,r.clone())}
  const rg=req.headers.get('range');if(!rg)return r;
  const buf=await r.arrayBuffer(),n=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(rg);
  let a=0,b=n-1;if(m){if(m[1]===''&&m[2]!==''){a=Math.max(0,n-(+m[2]))}else{a=+m[1]||0;if(m[2]!=='')b=Math.min(+m[2],n-1)}}
  if(a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
  return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':url.endsWith('.m4a')?'audio/mp4':'audio/mpeg','Content-Range':`bytes ${a}-${b}/${n}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
}
/* downloaded Quran surahs: served from the Cache API with Range support (Safari needs 206 for media) */
async function dlResp(req){
  const u=new URL(req.url);u.search='';const url=u.href,c=await caches.open(DL),r=await c.match(url);
  if(!r)return fetch(url,{mode:'cors'});
  const b=await r.blob(),n=b.size,rg=req.headers.get('range');
  if(!rg)return new Response(b,{status:200,headers:{'Content-Type':'audio/mpeg','Content-Length':String(n),'Accept-Ranges':'bytes'}});
  const m=/bytes=(\d*)-(\d*)/.exec(rg);let a=0,e=n-1;if(m){if(m[1]===''&&m[2]!==''){a=Math.max(0,n-(+m[2]))}else{a=+m[1]||0;if(m[2]!=='')e=Math.min(+m[2],n-1)}}
  if(a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
  return new Response(b.slice(a,e+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${a}-${e}/${n}`,'Content-Length':String(e-a+1),'Accept-Ranges':'bytes'}});
}
/* ruqyah: downloaded records come from their own cache (with Range), the rest goes straight to the network */
async function rqResp(req){
  const u=new URL(req.url);u.search='';const r=await (await caches.open(RD)).match(u.href);
  if(!r)return fetch(req);
  if(!u.pathname.endsWith('.m4a'))return r;
  const b=await r.blob(),n=b.size,rg=req.headers.get('range');
  if(!rg)return new Response(b,{status:200,headers:{'Content-Type':'audio/mp4','Content-Length':String(n),'Accept-Ranges':'bytes'}});
  const m=/bytes=(\d*)-(\d*)/.exec(rg);let a=0,e=n-1;if(m){if(m[1]===''&&m[2]!==''){a=Math.max(0,n-(+m[2]))}else{a=+m[1]||0;if(m[2]!=='')e=Math.min(+m[2],n-1)}}
  if(a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
  return new Response(b.slice(a,e+1),{status:206,headers:{'Content-Type':'audio/mp4','Content-Range':`bytes ${a}-${e}/${n}`,'Content-Length':String(e-a+1),'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  {const U=new URL(e.request.url);if(U.hostname==='cdn.mp3quran.net'&&U.searchParams.has('dl')){e.respondWith(dlResp(e.request).catch(()=>{U.search='';return fetch(U.href,{mode:'cors'})}));return}}
  const same=new URL(e.request.url).origin===location.origin;
  if(!same)return;
  if(/^\/(tr-[a-z]+|ilm(-[a-z]+)?)\//.test(new URL(e.request.url).pathname))return;
  if(/^\/ruqya\//.test(new URL(e.request.url).pathname)){e.respondWith(rqResp(e.request).catch(()=>fetch(e.request)));return}
  if(/\/((?:audio|an99|abc)\/[^/]+\.mp3|(?:snd|fo)\/[^/]+\.m4a)$/.test(new URL(e.request.url).pathname)){e.respondWith(audioResp(e.request).catch(()=>fetch(e.request)));return}
  e.respondWith((same?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{
    if(new URL(e.request.url).origin===location.origin&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
  /* an alarm to-do (d.al): stays on screen, vibrates long, rings again on each repeat, with «Сделано» and «Через 10 мин» */
  const acts=d.al&&d.ok?[{action:'tdok',title:d.ok},{action:'tdsn',title:d.sn}]:d.tick&&d.act?[{action:'tick',title:d.act}]:[];
  e.waitUntil(self.registration.showNotification(d.title||'DARAJA',{body:d.body||'',tag:d.tag||undefined,renotify:!!(d.tick||d.al),requireInteraction:!!d.al,vibrate:d.al?[600,200,600,200,600,700,600,200,600,200,600]:undefined,icon:'icon-192.png',badge:'icon-192.png',actions:acts,data:{url:d.url||'./',tick:d.tick||'',d:d.d||'',td:d.td||''}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const nd=e.notification.data||{};let x=new URL(nd.url||'./',self.registration.scope);if(x.origin!==location.origin)x=new URL('./',self.registration.scope);
  if(e.action==='tick'&&nd.tick){x.searchParams.set('tick',nd.tick);x.searchParams.set('d',nd.d)}
  if((e.action==='tdok'||e.action==='tdsn')&&nd.td){x.search='';x.searchParams.set(e.action,nd.td);x.searchParams.set('d',nd.d)}
  const u=x.href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c)return c.focus().then(w=>(w||c).navigate?(w||c).navigate(u):null).catch(()=>null)}
    return clients.openWindow(u);
  }));
});
