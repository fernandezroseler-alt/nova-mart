const CACHE_NAME = "nova-mart-v1";

const urlsToCache = [
  "index.html",
  "novamart.css",
  "image/bag.jpeg",
  "image/shirt.jpeg"
];

// INSTALL
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// FETCH
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});