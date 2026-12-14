/* Increment VERSION for every release, including changes to question data. */
const VERSION = '0.9.6c';
const PREFIX = 'shokaku-quiz-' + self.registration.scope + '-';
const CACHE = PREFIX + VERSION;
const FILES = [
  'index.html', 'style.css', 'app.js', 'data/matsuri.js', 'data/news.js', 'data/yoji.js', 'yoji-engine.js', 'data/kanyou.js', 'kanyou-engine.js',
  'manifest.json', 'pwa.js', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];
const urls = new Set(FILES.map(file => new URL(file, self.registration.scope).href));
const index = new URL('index.html', self.registration.scope).href;
const root = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...urls].map(url => new Request(url, {cache:'reload'})));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const key = url.origin + url.pathname;
  const target = event.request.mode === 'navigate' && (key === root || key === index) ? index : key;
  if (!urls.has(target)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(target)) || fetch(event.request);
  })());
});
