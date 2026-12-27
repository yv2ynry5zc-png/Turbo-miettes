/* Hors connexion : on prend toujours la version en ligne, et la copie gardée si le réseau manque. */
const C = 'turbo-miettes', F = ['./', 'icone.png', 'logo.webp'];
for (let i = 0; i < 6; i++) F.push(`v${i}.webp`);
for (let i = 0; i < 12; i++) F.push(`hd${i}.webp`);
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)).catch(() => {}); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || Response.error())));
});
