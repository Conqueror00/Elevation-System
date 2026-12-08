const CACHE_NAME = "elevation-system-v2";

const ASSETS = [
  "index.html",
  "Daily Quest.html",
  "Main quest.html",
  "abs.html",
  "backday.html",
  "chestday.html",
  "legs.html",
  "shoulder.html",
  "stamina.html",
  "triceps.html",
  "css/system1.css",
  "css/main quest.css",
  "all workout/Database.js",
  "img/logo-192.png",
  "img/logo-512.png",
  "img/logo.png",
  "img/shadow-avatar.png",
  "img/chest day.png",
  "img/back.png",
  "img/shoulder.png",
  "img/legs.png",
  "img/abs.png",
  "img/b&abs.png",
  "img/strength.png",
  "img/stamina.png",
  "manifest.json"
];

// Install: cache everything
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate: delete old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: serve from cache, fall back to network
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
