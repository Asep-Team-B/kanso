const CACHE_NAME = 'kanso-app-v14'

const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './Main-page.html',
    './Main-page.css',
    './Main-page.js',
    './Reflection-cards.html',
    './Reflection-cards.css',
    './Reflection-cards.js',
    './Journal.html',
    './Journal.css',
    './Journal.js',
    './Tracker.html',
    './Tracker.css',
    './Tracker.js',
    './Game.html',
    './Game.css',
    './Game.js',
    './lang.js',
    './manifest.json',
    './assets/app-icon.png',

    './assets/avatars/avatar1-normal.png',
    './assets/avatars/avatar1-badge.png',
    './assets/avatars/avatar2-normal.png',
    './assets/avatars/avatar2-badge.png',
    './assets/avatars/avatar3-normal.png',
    './assets/avatars/avatar3-badge.png',
    './assets/avatars/avatar4-normal.png',
    './assets/avatars/avatar4-badge.png',

    './assets/badges/energy-drink.png',
    './assets/badges/folder-beepng',
    './assets/badges/folder-ice.png',
    './assets/badges/folder-stars.png',
    './assets/badges/house.png',
    './assets/badges/key.png',
    './assets/badges/open-book.png',
    './assets/badges/pawn.png',
    './assets/badges/sneaker.png',
    './assets/badges/sprot.png',
    './assets/badges/sun.png',
    './assets/badges/wings-blue.png',
    './assets/badges/wings-white.png',
    './assets/badges/yinyang.png',

];

// 1. Install: Save all app files and images to the device
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS_TO_CACHE.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

// 2. Activate: Delete outdated caches when you release a new version
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

// 3. Fetch: Serve saved files offline, or fetch from network if online
self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith(self.location.origin)) return;
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});
