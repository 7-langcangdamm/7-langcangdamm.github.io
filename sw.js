// Minimaler Service Worker: nötig, damit Android die Seite als App installiert.
// Speichert nichts – Wyvern Central kommt immer frisch von claude.ai.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
