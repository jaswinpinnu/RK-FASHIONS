
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.0.0/firebase-messaging-compat.js");

// Old Firebase project configuration
firebase.initializeApp({
  apiKey: "AIzaSyCO9YJ1SoZbmxWtiDhORRFqfNsDW48km6o",
  authDomain: "rkfashions-cf673.firebaseapp.com",
  projectId: "rkfashions-cf673",
  storageBucket: "rkfashions-cf673.firebasestorage.app",
  messagingSenderId: "285126427237",
  appId: "1:285126427237:web:1eeceefbab182c81337c8c"
});

// Initialize Firebase Messaging
const messaging = firebase.messaging();

// Background notifications
messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);

  // Prevent duplicate notifications
  if (payload.notification) return;

  return self.registration.showNotification(
    payload.data?.title || "RK FASHIONS",
    {
      body: payload.data?.body || "You have a new update!",
      icon: "./icon-192.png",
      badge: "./icon-192.png"
    }
  );
});
