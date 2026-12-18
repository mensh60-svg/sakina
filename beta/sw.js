// يحفظ ملفات التطبيق ليعمل بدون إنترنت (عدا البث ومعلومة اليوم)
const C='sakina-beta-v12';
const FILES=['./','index.html','hls.min.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='sakina-quran-2').map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('daily.json')||u.pathname.endsWith('.mp4'))return;
  const key=u.origin+u.pathname;
  if(/\/(mushaf\.json|kfgqpc-hafs-v2\.ttf)$/.test(u.pathname)){e.respondWith(caches.open('sakina-quran-2').then(c=>c.match(key).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&r.status===200)c.put(key,r.clone());return r}))));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp))}return r}).catch(()=>caches.match(key)));
});
