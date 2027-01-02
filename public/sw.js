/* NSS 393 offline-first service worker. Shell-first strategy; never gate app launch on network. */
const CACHE = 'nss393-shell-v1.2.0-2027-01-01';
const PREFIX = 'nss393-';
const CORE_ASSETS = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './logo-hires.png', './logo-hires.webp', './logo-1024.webp', './brand-mark.webp',
  './nss393-seasons.js', './nss393-intro.js', './nss393-anthem.js', './nss393-anthem-words.txt', './nss393-drafts.js', './nss393-backup.js',
  './studio-module.js', './nss393-advanced-addon.js', './nss393-ui.css', './nss393-security.js', './nss393-content.js', './nss393-quiz-more.js', './nss393-stories.js', './nss393-stories-ml.js', './nss393-stories-hi.js', './nss393-quiz-ml.js', './nss393-quiz-hi.js', './nss393-learn.js', './nss393-ui.js',
  './nss393-knowledge-reminders.js', './nss393-date-atlas.js', './nss393-discovery.js', './nss393-editorial.js', './nss393-local-content.js'
];
const toURL = p => new URL(p, self.registration.scope).href;
async function findOldCached(url) {
  const keys = await caches.keys();
  for (const key of keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).reverse()) {
    const old = await caches.open(key); const hit = await old.match(url);
    if (hit) return hit;
  }
  return null;
}
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const asset of CORE_ASSETS) {
      const url = toURL(asset);
      try {
        const response = await fetch(url, {cache:'reload'});
        if (response.ok) await cache.put(url, response.clone());
        else { const old = await findOldCached(url); if (old) await cache.put(url, old); else throw new Error('Required offline asset unavailable: ' + asset); }
      } catch (e) {
        const old = await findOldCached(url);
        if (old) await cache.put(url, old);
        else throw e;
      }
    }
    if (!self.registration.active) await self.skipWaiting();
  })());
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({type:'window'}).then(list => list.length ? list[0].focus() : self.clients.openWindow('./')));
});
self.addEventListener('message', event => { if (event.data?.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const own = await caches.open(CACHE);
    // Keep previous cache until the new shell is confirmed present.
    const shell = await own.match(toURL('./index.html'));
    if (shell) {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url), scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const relative = url.pathname.slice(scope.pathname.length);
  const navigation = req.mode === 'navigate';
  const shell = navigation || relative === '' || relative === 'index.html';
  const staticAsset = /\.(?:js|mjs|css|png|jpe?g|webp|svg|ico|woff2?|ttf|otf|webmanifest)$/i.test(relative) || relative === 'nss393-anthem-words.txt';
  if (!shell && !staticAsset) return;
  const key = toURL(shell ? './index.html' : './' + relative);
  const cachePromise = caches.open(CACHE);
  const networkPromise = cachePromise.then(cache => fetch(req).then(async response => { if (response.ok) await cache.put(key, response.clone()); return response; }).catch(() => null));
  // Extend the fetch event before returning a cached response; launch never waits for network.
  event.waitUntil(networkPromise.then(() => undefined));
  event.respondWith((async () => {
    const cache = await cachePromise;
    const cached = await cache.match(key);
    if (cached) return cached;
    const fresh = await networkPromise;
    if (fresh) return fresh;
    const previous = await findOldCached(key);
    if (previous) return previous;
    if (shell) return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NSS 393</title><body style="font:16px system-ui;padding:24px;background:#071f55;color:white"><h1>NSS Unit 393</h1><p>This device has not cached the app yet. Connect once to install the offline app; after that, it opens without a network connection.</p></body></html>', {headers:{'Content-Type':'text/html; charset=utf-8'},status:200});
    return new Response('', {status:504, statusText:'Offline asset unavailable'});
  })());
});
