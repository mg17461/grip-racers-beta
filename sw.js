// Provide a small offline launch screen. Game assets and account data use the
// normal network path, so installing never preloads a race or retains scores.
const app = new URL(self.registration.scope);
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.mode !== 'navigate' || request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== app.origin || url.search ||
      (url.pathname !== app.pathname && url.pathname !== app.pathname + 'index.html')) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#07101b"><title>Grip Racers · Offline</title><style>html{color-scheme:dark;background:#07101b;color:#e6f8ff;font:18px system-ui}body{margin:0;min-height:100svh;display:grid;place-content:center;padding-inline:24px}h1{margin:0}a{color:#6af4f5}</style><main><h1>Grip Racers is offline</h1><p>Connect to the internet to load the game.</p><a href="./">Try again</a></main></html>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  )));
});
