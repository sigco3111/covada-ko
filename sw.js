// juego sin conexión: primero la red, y si no hay, lo guardado
const V='covada-ko-3',F=['./','index.html','manifest.webmanifest','src/estil.css','fonts/covada-ko.woff',...'mons.gen world.gen korean-glyphs gfx data audio build maps land plants habitat core world battle menu escenas quests tactil main'.split(' ').map(f=>'src/'+f+'.js'),'icons/icona-180.png','icons/icona-192.png','icons/icona-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('covada-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(q=>q.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
