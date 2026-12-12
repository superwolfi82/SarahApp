// Service worker: makes the Spielgarten work offline after the first visit.
// Keep VERSION in sync with js/version.js and PRECACHE complete (both checked by tests/unit.test.mjs).
const VERSION = '0.6.0';
const CACHE = `spielgarten-${VERSION}`;

const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/icon.svg',
  'css/style.css',
  'js/app.js',
  'js/context.js',
  'js/games.js',
  'js/i18n.js',
  'js/lib/choice.js',
  'js/sound.js',
  'js/speech.js',
  'js/store.js',
  'js/util.js',
  'js/version.js',
  'games/animals/game.js',
  'games/colors/game.js',
  'games/counting/game.js',
  'games/feelings/game.js',
  'games/math/game.js',
  'games/memory/game.js',
  'games/puzzle/game.js',
  'games/puzzle/scenes.js',
  'games/patterns/game.js',
  'games/weather/game.js',
  'games/breathe/game.js',
  'games/teeth/game.js',
  'games/orchestra/game.js',
  'games/robot/game.js',
  'games/routines/game.js',
  'games/shapes/game.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

// Remove caches of older versions.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('spielgarten-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Stale-while-revalidate: answer from the cache at once (fast, works offline),
// and refresh the cached copy in the background when online.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(request, { ignoreSearch: true });
    const fresh = fetch(request)
      .then((res) => {
        if (res.ok) cache.put(request, res.clone());
        return res;
      })
      .catch(() => cached || (request.mode === 'navigate' ? cache.match('index.html') : Response.error()));
    if (cached) event.waitUntil(fresh.then(() => {}, () => {}));
    return cached || fresh;
  }));
});
