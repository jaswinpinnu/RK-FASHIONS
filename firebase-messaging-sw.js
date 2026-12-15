
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyB8DEKkWogIUKDv_dJTEeR6ZUKe2rOwlgY",
  authDomain: "rk-fashions-18d21.firebaseapp.com",
  projectId: "rk-fashions-18d21",
  storageBucket: "rk-fashions-18d21.firebasestorage.app",
  messagingSenderId: "185010961230",
  appId: "1:185010961230:web:dceb7e1bdc88e95ab27c1f",
  measurementId: "G-W2DW9CN6YF"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  if (payload.notification) return;

  return self.registration.showNotification(
    payload.data?.title || "RK FASHIONS",
    {
      body: payload.data?.body || "You have a new update!",
      icon: "/rk-fashions/icon-192.png"
    }
  );
});
