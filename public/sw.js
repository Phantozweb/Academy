
self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'Focuslinks Academy 🎓';
  const options = {
    body: data.body || 'New update from the Academy!',
    icon: data.icon || 'https://picsum.photos/seed/focus-logo/256/256',
    badge: data.badge || 'https://picsum.photos/seed/focus-badge/128/128',
    image: data.image || 'https://raw.githubusercontent.com/Phantozweb/focuslinks-assets/main/webinars/Beyond%20the%20Phoropter%3A%20Redefining%20the%20Role%20of%20the%20Modern%20Optometrist/Slideppt/1.png',
    data: data.data || { url: '/' },
    vibrate: [200, 100, 200],
    actions: [
      { action: 'open', title: '🚀 Open Academy' },
      { action: 'support', title: '💬 Contact Support' }
    ]
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  if (event.action === 'support') {
    event.waitUntil(
      clients.openWindow('mailto:academy@focuslinks.in')
    );
  } else {
    // Default or 'open' action
    const urlToOpen = event.notification.data.url || '/';
    event.waitUntil(
      clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
        for (let i = 0; i < clientList.length; i++) {
          const client = clientList[i];
          if (client.url === urlToOpen && 'focus' in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(urlToOpen);
        }
      })
    );
  }
});
