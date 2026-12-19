const V='dairy-lite-v1',A=['./','index.html','css/styles.css','js/app.js','js/db.js','js/rate.js','js/util.js','js/ledger.js','js/views/entry.js','js/views/customers.js','js/views/payments.js','js/views/bills.js','js/views/settings.js','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
