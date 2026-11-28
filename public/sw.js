
const CACHE_NAME = "livemap-v1";

// Install হলে Service Worker প্রস্তুত হবে
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

// পুরোনো Cache মুছে নতুন version চালু করবে
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );

  self.clients.claim();
});

// Network থেকে page load করার চেষ্টা করবে
self.addEventListener("fetch", (event) => {
  // শুধু GET request handle করবে
  if (event.request.method !== "GET") return;

  // Firebase/API request cache করবে না
  if (
    event.request.url.includes("firestore.googleapis.com") ||
    event.request.url.includes("firebase")
  ) {
    return;
  }

  // Navigation request সবসময় Network-first
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => {
        return caches.match("/offline.html");
      })
    );
  }
});
