self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // Lässt alle Anfragen normal durchlaufen, damit Inserate & Fotos immer aktuell bleiben
});
