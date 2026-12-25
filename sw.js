/* MUSA — offline shell cache. Only static same-origin assets are cached. */
const CACHE = "musa-v5";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "src/css/app.css",
  "src/js/main.js",
  "src/js/data.js",
  "src/js/store.js",
  "src/js/dom.js",
  "src/js/views.js",
  "src/js/actions.js",
  "src/js/pin.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/nise.jpg"
];

const STATIC_EXTENSIONS = /\.(?:html|css|js|mjs|json|png|jpe?g|webp|svg|woff2?)$/i;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.credentials === "include") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.search || !STATIC_EXTENSIONS.test(url.pathname)) return;
  if (url.pathname.startsWith("/api/")) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        const cacheControl = response.headers.get("Cache-Control") || "";
        const isStaticAsset = response.ok
          && response.type === "basic"
          && !response.headers.has("Set-Cookie")
          && !/no-store|private/i.test(cacheControl);

        if (isStaticAsset) {
          const copy = response.clone();
          return caches.open(CACHE)
            .then((cache) => cache.put(request, copy))
            .then(() => response);
        }
        return response;
      }).catch(() => {
        if (request.mode === "navigate") return caches.match("index.html");
        throw new Error("Offline resource unavailable");
      });
    })
  );
});
