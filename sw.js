// Service worker do Saúde e Rotina: recebe os lembretes (push) e abre o app ao tocar.
const CACHE = 'sr-2.19';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './manifest.json', './icon.svg']).catch(() => {}))); });
// Modo sem internet: arquivos do próprio app vêm da rede quando há conexão e do cache quando não há.
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== self.location.origin && !/cdn\.jsdelivr\.net|unpkg\.com/.test(u.host))) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((k) => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))));
});
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Saúde e Rotina', { body: d.body || '', tag: d.tag || 'lembrete', icon: 'img/icon-192.png', badge: 'img/icon-64.png', actions: d.actions || [], data: { url: d.url || './', acoes: d.acoes || {} } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const base = (e.notification.data && e.notification.data.url) || './';
  const acoes = (e.notification.data && e.notification.data.acoes) || {};
  const alvo = e.action === 'beber' ? './?beber=250' : acoes[e.action] || base;
  const url = new URL(alvo, self.registration.scope).href;
  if (e.action) { e.waitUntil(self.clients.openWindow(url)); return; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if (c.url.startsWith(self.registration.scope)) { c.focus(); return; }
    return self.clients.openWindow(url);
  }));
});
