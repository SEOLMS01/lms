// ===== SEO LMS 設定 / Settings =====
// Firebase の設定値をここに貼り付けます。空のままだと「お試しモード」（この端末だけに記録）で動きます。
// Paste your Firebase web config here. If left empty, the site runs in demo mode (progress saved on this device only).
window.SEO_LMS_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  // 管理者は Firestore のルール（firestore.rules）で指定します。ここには書かなくて大丈夫です。
  // Admins are set in the Firestore rules, so no e-mail needs to be written here.
  adminEmails: []
};
