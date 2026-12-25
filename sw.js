// Có mạng thì lấy bản mới nhất, mất mạng thì dùng bản đã lưu.
const C='mam-nho-v10',F=['./','style.css','data.js','sync.js','app.js','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mam-nho-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const h=new URL(e.request.url);
  // Chỉ lưu tệp của app và phông chữ. Dữ liệu đồng bộ không bao giờ vào bộ nhớ đệm.
  if(e.request.method!=='GET'||!(h.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(h.hostname)))return;
  e.respondWith((h.origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
