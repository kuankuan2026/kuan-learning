const SHELL='kana-shell-v2.0.0', STROKES='kana-strokes-v2';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll(['./','./index.html','./manifest.webmanifest','./icon.svg'].map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kana-shell-')&&k!==SHELL)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url),scope=new URL(self.registration.scope);
 if(r.mode==='navigate'&&u.origin===scope.origin&&u.pathname.startsWith(scope.pathname)){
  e.respondWith((async()=>{const c=await caches.open(SHELL);try{const v=await fetch(r,{cache:'no-store'});if(v.ok)await c.put('./index.html',v.clone());return v}catch{const v=await c.match('./index.html');return v||Response.error()}})());return;
 }
 if(u.origin===scope.origin&&u.pathname.startsWith(scope.pathname)&&['manifest.webmanifest','icon.svg','index.html'].some(f=>u.pathname===scope.pathname+f)){
  e.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(r)||fetch(r)})());return;
 }
 if((u.hostname==='raw.githubusercontent.com'&&u.pathname.startsWith('/KanjiVG/kanjivg/'))||(u.hostname==='cdn.jsdelivr.net'&&u.pathname.startsWith('/gh/KanjiVG/kanjivg@'))){
  e.respondWith((async()=>{const c=await caches.open(STROKES);const hit=await c.match(r);if(hit)return hit;const v=await fetch(r);if(v.ok)await c.put(r,v.clone());return v})());
 }
});