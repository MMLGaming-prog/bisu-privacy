// Bisu veebiversiooni teavitused (vt src/lib/webpush.web.ts). Lehti ega faile see vahemällu ei pane.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const root = self.registration.scope; // …/bisu-privacy/app/

self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch { /* tühi teavitus */ }
  e.waitUntil(self.registration.showNotification(m.title || 'Bisu', {
    body: m.body || '', icon: m.icon || root + 'icon-192.png', badge: root + 'icon-192.png', data: { route: m.route || '/' },
    tag: m.kind === 'invite' ? 'bisu-invite' : undefined, renotify: m.kind === 'invite' ? true : undefined,
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const route = (e.notification.data && e.notification.data.route) || '/';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const c = all.find((x) => x.url.startsWith(root));
    if (c) { await c.focus().catch(() => {}); c.postMessage({ type: 'bisu-route', route }); return; }
    await self.clients.openWindow(root + '?go=' + encodeURIComponent(route));
  })());
});
