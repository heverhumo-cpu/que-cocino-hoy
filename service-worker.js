const CACHE_NAME = "que-cocino-hoy-v44";
const APP_SHELL = ["./","./index.html","./css/styles.css","./js/app.js","./js/locale.js","./js/recipe-matching.js","./js/kitchen-lab.js","./js/baby-food.js","./data/recipes.js","./data/recipes-expanded.js","./data/recipe-photos.js","./manifest.json","./assets/icon.svg","./assets/food-ingredients-recipes.webp","./assets/food-world-recipes.webp","./assets/infant-choking-first-aid.svg"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const photoHost = ["images.pexels.com","images.unsplash.com","cdn.pixabay.com"].includes(url.hostname);
  if (url.origin !== self.location.origin) {
    if (!photoHost || !/\\.(?:jpe?g|png|webp)$/i.test(url.pathname)) return;
    event.respondWith(caches.open(CACHE_NAME).then(async cache => {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok || response.type === "opaque") await cache.put(event.request, response.clone());
      return response;
    }).catch(async () => (await caches.match(event.request)) || Response.error()));
    return;
  }

  const refreshOnVisit = event.request.mode === "navigate" || /\\.(js|css|json)$/.test(url.pathname);
  if (refreshOnVisit) {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request).then(cached => cached || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match("./index.html")))
  );
});
