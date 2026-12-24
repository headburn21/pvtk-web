const C='pvtk-web-s1';
const A=["./", "./index.html", "./style.css", "./game.js", "./assets/data/world_data.json", "./assets/tiles/106.png", "./assets/tiles/162.png", "./assets/tiles/249.png", "./assets/tiles/444.png", "./assets/tiles/496.png", "./assets/tiles/497.png", "./assets/tiles/691.png", "./assets/tiles/709.png", "./assets/tiles/803.png", "./assets/tiles/928.png", "./assets/tiles/996.png", "./assets/tiles/997.png", "./assets/tiles/1146.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A).catch(()=>{})));self.skipWaiting();});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>r)));});
