const CACHE_NAME = 'seedmate-1798646696835';
const APP_FILES = ["assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/FontManifest.json","assets/NOTICES","assets/assets/fonts/NotoSerif_SemiCondensed-SemiBold.ttf","assets/assets/fonts/Roboto-Bold.ttf","assets/assets/fonts/Roboto-Medium.ttf","assets/assets/fonts/Roboto-Regular.ttf","assets/assets/fonts/Roboto-SemiBold.ttf","assets/assets/image/demo/tomato_harvest.png","assets/assets/image/demo/tomato_packet_back.png","assets/assets/image/demo/tomato_packet_front.png","assets/assets/image/demo/tomato_seedling.png","assets/fonts/MaterialIcons-Regular.otf","assets/packages/cupertino_icons/assets/CupertinoIcons.ttf","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag","canvaskit/canvaskit.js","canvaskit/canvaskit.wasm","canvaskit/chromium/canvaskit.js","canvaskit/chromium/canvaskit.wasm","favicon.png","flutter.js","flutter_bootstrap.js","icons/Icon-192.png","icons/Icon-512.png","icons/Icon-maskable-192.png","icons/Icon-maskable-512.png","icons_ols/Icon-192.png","icons_ols/Icon-512.png","icons_ols/Icon-maskable-192.png","icons_ols/Icon-maskable-512.png","index.html","main.dart.js","manifest.json","version.json"];

const BASE_URL = self.registration.scope;
const APP_URL = new URL('index.html', BASE_URL).href;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(
        APP_FILES.map(file =>
          new Request(new URL(file, BASE_URL), {
            cache: 'reload'
          })
        )
      )
    )
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter(key =>
            key.startsWith('seedmate-') &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;
  if (!request.url.startsWith(BASE_URL)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      if (request.mode === 'navigate') {
        return await cache.match(APP_URL)
          || await fetch(request);
      }

      const cached = await cache.match(request);

      if (cached) return cached;

      return fetch(request);
    })()
  );
});