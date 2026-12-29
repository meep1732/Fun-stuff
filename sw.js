const C='calm-flight-one';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(a=>a.addAll(['./','index.html']))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
