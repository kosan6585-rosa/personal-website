// 1. Name of the Cache
const CACHE_NAME = 'myanmar-unit-v1';

// 2. Files to Cache (Offline Assets)
const ASSETS_TO_CACHE = [
  './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.webmanifest',
    './images/icon-192.png',
    './images/icon-512.png',
    './images/screenshot1.png',
    './images/screenshot2.png'
];

// 3. Install Event: Saves files to the browser for offline use
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('Caching assets...');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// 4. Activate Event: Cleans up old caches if you update the app
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );
});

// 5. Fetch Event: Serves the cached files when there is no internet
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            // Return the cached file, or perform a network fetch if not in cache
            return response || fetch(event.request);
        })
    );
});