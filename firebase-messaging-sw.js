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
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title || 'طلب جديد!';
  const notificationOptions = {
    body: payload.notification.body || 'وصل طلب جديد إلى مطعم السلطان.',
    icon: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png'
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
