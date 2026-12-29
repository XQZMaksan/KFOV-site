importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyC_ErcMTC6Cshy_Cs3qsILqBa4vjeRtT44",
  authDomain: "kfov-filter.firebaseapp.com",
  projectId: "kfov-filter",
  storageBucket: "kfov-filter.firebasestorage.app",
  messagingSenderId: "703851134381",
  appId: "1:703851134381:web:59303d69e58e5eca4ef524"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Фоновое сообщение:', payload);
  const title = payload.notification?.title || 'КФОВ';
  const options = {
    body: payload.notification?.body || 'Сообщение',
    icon: '/icon.png'
  };
  self.registration.showNotification(title, options);
});