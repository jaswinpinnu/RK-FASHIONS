
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js");

// New Firebase configuration
firebase.initializeApp({
  apiKey: "AIzaSyB8DEKkWogIUKDv_dJTEeR6ZUKe2rOwlgY",
  authDomain: "rk-fashions-18d21.firebaseapp.com",
  projectId: "rk-fashions-18d21",
  storageBucket: "rk-fashions-18d21.firebasestorage.app",
  messagingSenderId: "185010961230",
  appId: "1:185010961230:web:dceb7e1bdc88e95ab27c1f",
  measurementId: "G-W2DW9CN6YF"
});

// Initialize Firebase Messaging
const messaging = firebase.messaging();

// Handle background notifications
messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);

  // Firebase automatically displays notification messages
  // Prevent duplicate notifications
  if (payload.notification) return;

  const notificationTitle =
    payload.data?.title || "RK FASHIONS";

  const notificationOptions = {
    body: payload.data?.body || "You have a new update!",
    icon: "./icon-192.png",
    badge: "./icon-192.png"
  };

  return self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});
