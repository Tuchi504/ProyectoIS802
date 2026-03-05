//Service Worker ejemplo de MDN
// The version of the cache.
const VERSION = "v1";

// The name of the cache
const CACHE_NAME = `siviso-${VERSION}`;

// The static resources that the app needs to function.
const APP_STATIC_RESOURCES = [
  "/",
  "/index.html",
  "/assets/css/bootstrap/bootstrap-icons.css",
  "/assets/css/bootstrap/bootstrap.min.css",
  "/assets/css/bootstrap/report-form/report-form.css",
  "/assets/fonts/bootstrap-icons.woff",
  "/assets/fonts/bootstrap-icons.woff2",
  "/assets/img/siviso512-512.png",
  "/assets/js/bootstrap/bootstrap.bundle.min.js",
  "/assets/module/report-form/ActionReport.js",
  "/assets/module/report-form/main-report.js",
  "/assets/module/report-form/report-form.js",
  "/assets/module/report-form/ValidatorReport.js",
];

// On install, cache the static resources
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      cache.addAll(APP_STATIC_RESOURCES);
    })(),
  );
});

// delete old caches on activate
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
          return undefined;
        }),
      );
      await clients.claim();
    })(),
  );
});

// On fetch, intercept server requests
// and respond with cached responses instead of going to network
self.addEventListener("fetch", (event) => {
  // As a single page app, direct app to always go to cached home page.
  if (event.request.mode === "navigate") {
    event.respondWith(caches.match("/"));
    return;
  }

  // For all other requests, go to the cache first, and then the network.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(event.request.url);
      if (cachedResponse) {
        // Return the cached response if it's available.
        return cachedResponse;
      }
      // If resource isn't in the cache, return a 404.
      return new Response(null, { status: 404 });
    })(),
  );
});