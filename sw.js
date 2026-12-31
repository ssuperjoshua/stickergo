// StickerGo offline app shell. Only cache the five static program assets.
// User photos, storage data, and external AI sites are never cached by this worker.
const PREFIX = 'stickergo-shell-' + self.registration.scope + '-';
const CACHE = PREFIX + 'v0.11-6499d0dd978c';
const SCOPE = new URL(self.registration.scope);
const asset = name => new URL(name, SCOPE).href;
const HOME = asset('index.html');
const ASSETS = [HOME,asset('manifest.webmanifest'),asset('icon-192.png'),asset('icon-512.png')];

self.addEventListener('install', event => {
  // Atomic app-shell preparation; if any fetch fails the prior version stays active.
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS.map(u => new Request(u,{cache:'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => { if (event.data?.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin) return;
  const isHome = req.mode === 'navigate' && (url.pathname === SCOPE.pathname || url.pathname === new URL(HOME).pathname);
  if (!isHome && !ASSETS.includes(url.href)) return;
  event.respondWith((async()=>{
    const cache = await caches.open(CACHE);
    const hit = await cache.match(isHome ? HOME : url.href);
    return hit || await fetch(req);
  })());
});
