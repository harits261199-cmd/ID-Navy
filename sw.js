// ID NAVY service worker (paket iPhone Mandiri) · versi dec9da367436
const V = 'idnavy-dec9da367436', BASE = new URL('./', self.registration.scope).pathname, SHELL = [BASE, BASE + 'manifest.webmanifest', BASE + 'icon-180.png', BASE + 'icon-512.png', BASE + 'zxing_reader.wasm'];
self.addEventListener('install', e => { e.waitUntil((async () => {
  const c = await caches.open(V);
  await c.add(new Request(BASE, { cache: 'reload' }));                                                             // wajib: bila gagal, pemasangan batal dan versi lama tetap dipakai
  await Promise.all(SHELL.slice(1).map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));         // pelengkap: tidak boleh menggagalkan pemasangan
  await self.skipWaiting();
})()); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('idnavy-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || u.pathname === BASE + 'sw.js') return;
  if (r.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await Promise.race([fetch(r), new Promise((_, rej) => setTimeout(() => rej(new Error('lambat')), 4000))]);
        if (res && res.ok) { const c = await caches.open(V); c.put(BASE, res.clone()); }
        return res;
      } catch (_) { const c = await caches.open(V); return (await c.match(BASE)) || Response.error(); }
    })());
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
