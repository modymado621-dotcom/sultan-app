/* firebase-messaging-sw.js — ضع هذا الملف بنفس مجلد index.html على GitHub */
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDjKdlb9TlBD58oH62xx2h2WLuby6HHHY4",
  authDomain: "sultan-restaurant-5e458.firebaseapp.com",
  projectId: "sultan-restaurant-5e458",
  storageBucket: "sultan-restaurant-5e458.firebasestorage.app",
  messagingSenderId: "1062226362154",
  appId: "1:1062226362154:web:d62956d9a086afc78fa853"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[SW] background message', payload);

  const data = payload.data || {};
  const title =
    (payload.notification && payload.notification.title) ||
    data.title ||
    'طلب جديد — مطعم السلطان';

  const body =
    (payload.notification && payload.notification.body) ||
    data.body ||
    'وصل طلب جديد إلى مطعم السلطان';

  const options = {
    body,
    icon: data.icon || 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png',
    badge: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png',
    tag: 'sultan-new-order',
    renotify: true,
    requireInteraction: true,
    silent: false,
    vibrate: [200, 100, 200, 100, 400],
    data: {
      url: data.url || './',
      orderId: data.orderId || ''
    },
    dir: 'rtl',
    lang: 'ar'
  };

  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.focus();
          if (client.navigate) client.navigate(target);
          return;
        }
      }
      if (clients.openWindow) return clients.openWindow(target);
    })
  );
});
