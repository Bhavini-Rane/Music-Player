// Service Worker for MoonWave Music Player
const CACHE_NAME = 'moonwave-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/home.html',
  '/favorites.html',
  '/artists.html',
  '/aboutus.html',
  '/styles.css',
  '/script.js',
  '/images/song1.jpg',
  '/images/song2.jpg',
  '/images/song3.jpeg',
  '/images/song4.jpeg',
  '/images/song5.jpeg',
  '/images/song6.jpeg',
  '/images/song7.jpeg',
  '/images/song8.jpeg',
  '/images/moon.jpg',
  '/images/anime-night-sky-illustration (1).jpg',
  '/images/beautiful-shot-rocky-mountains-with-starry-night-sky-background.jpg',
  '/images/japan-background-digital-art.jpg',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
