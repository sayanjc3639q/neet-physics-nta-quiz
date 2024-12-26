// Reads Firebase credentials from js/env.js (window.__ENV__).
// Falls back to localStorage demo mode if placeholder credentials are left unchanged.
const envCfg = window.__ENV__ || {};

const FIREBASE_CONFIG = {
  apiKey: envCfg.FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: envCfg.FIREBASE_AUTH_DOMAIN || "YOUR_PROJECT.firebaseapp.com",
  databaseURL: envCfg.DATABASE_URL || "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: envCfg.FIREBASE_PROJECT_ID || "YOUR_PROJECT",
  storageBucket: envCfg.FIREBASE_STORAGE_BUCKET || "",
  appId: envCfg.FIREBASE_APP_ID || ""
};

let rtdb = null;

if (typeof firebase !== "undefined" && FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY") {
  firebase.initializeApp(FIREBASE_CONFIG);
  rtdb = firebase.database();
}
