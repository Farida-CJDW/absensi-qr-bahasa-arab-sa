
const CACHE_NAME = "absensi-bahasa-arab-sa-v1";

const APP_URL = "/absensi-qr-bahasa-arab-sa/";

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll([
        APP_URL,
        APP_URL + "manifest.json",
        APP_URL + "icon-192.png",
        APP_URL + "icon-512.png"
      ]);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );

  self.clients.claim();
});

self.addEventListener("fetch", function(event) {
  const request = event.request;
  const url = new URL(request.url);

  // Jangan mengganggu pengiriman data absensi.
  if (request.method !== "GET") return;

  // Jangan mengganggu permintaan ke luar GitHub Pages.
  if (url.origin !== self.location.origin) return;

  // Halaman utama menggunakan jaringan terlebih dahulu.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(function() {
        return caches.match(APP_URL);
      })
    );
  }
});
