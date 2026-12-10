/* Service worker Moriah Gift — rend le site installable (PWA).
 * Volontairement minimal : aucune mise en cache des pages ni des assets Next.js
 * (le site reste toujours à jour). Seule une page "hors connexion" est gardée
 * pour le cas où l'application installée est ouverte sans réseau. */
const CACHE = "moriah-offline-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([OFFLINE_URL, "/icons/icon-192.png"])));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(fetch(event.request).catch(() => caches.match(OFFLINE_URL)));
});
