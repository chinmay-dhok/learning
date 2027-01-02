// Zero-Trust network-only Service Worker for learning.chinmaydhok.com
// Enables PWA installation without caching private Cloudflare Access or learner responses.

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).catch(() => {
      if (event.request.mode === "navigate") {
        return new Response(
          "<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1,viewport-fit=cover'><title>Offline — CyberSkills</title><style>body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0b0d;color:#f2f3f5;min-height:100dvh;display:grid;place-items:center;margin:0;padding:24px;text-align:center}p{color:#a3a9b2;margin-top:8px}</style></head><body><div><h1>You are offline</h1><p>Reconnect to open CyberSkills Learning Cloud behind Google SSO.</p></div></body></html>",
          {
            status: 503,
            headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
          }
        );
      }
      return Response.error();
    })
  );
});
