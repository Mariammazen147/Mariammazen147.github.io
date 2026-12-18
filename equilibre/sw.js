// Lets the Équilibre phone page show system notifications (Android Chrome needs a service worker for them).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.includes('/equilibre/')) return c.focus();
    return self.clients.openWindow('./');
  }));
});
