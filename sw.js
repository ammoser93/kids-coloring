const CACHE_NAME = 'sparkle-color-v10';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/app.js',
  './js/canvasEngine.js',
  './js/celebration.js',
  './js/colorByNumber.js',
  './js/pages.js',
  './js/pages/themes.js',
  './js/pages/fairytale.js',
  './js/pages/gabby.js',
  './js/pages/pawPatrol.js',
  './js/pages/dannyGo.js',
  './js/pages/princesses.js',
  './js/pages/bluey.js',
  './js/pages/animals.js',
  './js/palette.js',
  './js/sound.js',
  './js/storage.js',
  './js/version.js',
  './js/games/index.js',
  './js/games/artPuzzle.js',
  './js/games/blockDrop.js',
  './js/games/bubblePop.js',
  './js/games/castleISpy.js',
  './js/games/castleMaze.js',
  './js/games/connectFour.js',
  './js/games/cupcakeMaker.js',
  './js/games/dressUp.js',
  './js/games/flappyUnicorn.js',
  './js/games/lilyHop.js',
  './js/games/magicPiano.js',
  './js/games/memoryMatch.js',
  './js/games/peekabooPop.js',
  './js/games/princessJump.js',
  './js/games/rainbowSnake.js',
  './js/games/shapeSorter.js',
  './js/games/ticTacToe.js',
  './js/games/touchInput.js',
  './js/games/xylophone.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Network-first strategy: always pulls latest updates when online, falls back to cache when offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
