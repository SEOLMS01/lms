// ===== SEO LMS 設定 / Settings =====
// Firebase の設定値をここに貼り付けます。空のままだと「お試しモード」（この端末だけに記録）で動きます。
// Paste your Firebase web config here. If left empty, the site runs in demo mode (progress saved on this device only).
window.SEO_LMS_CONFIG = {
  firebase: {
    apiKey: "AIzaSyCLo3wFu2aGXVLjokwx2manc9xxSKwGUxo",
    authDomain: "seo-lms.firebaseapp.com",
    projectId: "seo-lms",
    storageBucket: "seo-lms.firebasestorage.app",
    messagingSenderId: "865791771367",
    appId: "1:865791771367:web:7c1918d1dafb15453e5842"
  },
  // 管理者は Firestore のルール（firestore.rules）で指定します。ここには書かなくて大丈夫です。
  // Admins are set in the Firestore rules, so no e-mail needs to be written here.
  adminEmails: []
};
