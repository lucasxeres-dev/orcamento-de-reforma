/* Guarda o programa no aparelho: com internet traz a versão nova, sem internet abre a guardada. */
const C = 'orcreforma-13fca7f084', ARQ = ['app.html', 'manifest.webmanifest', 'icone-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('orcreforma-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !ARQ.some(a => u.pathname.endsWith('/' + a))) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(u.pathname, c)); } return r; })
    .catch(() => caches.match(u.pathname, {ignoreSearch: true}).then(r => r || caches.match('app.html'))));
});
