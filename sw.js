// Service worker do Saúde e Rotina: recebe os lembretes (push) e abre o app ao tocar.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Saúde e Rotina', { body: d.body || '', tag: d.tag || 'lembrete', icon: 'img/icon-192.png', badge: 'img/icon-64.png', actions: d.actions || [], data: { url: d.url || './' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const base = (e.notification.data && e.notification.data.url) || './';
  const url = new URL(e.action === 'beber' ? './?beber=250' : base, self.registration.scope).href;
  if (e.action === 'beber') { e.waitUntil(self.clients.openWindow(url)); return; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if (c.url.startsWith(self.registration.scope)) { c.focus(); return; }
    return self.clients.openWindow(url);
  }));
});
