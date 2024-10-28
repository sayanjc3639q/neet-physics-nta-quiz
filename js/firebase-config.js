// Paste your Firebase Realtime Database project config here.
// When left with placeholder values, the app automatically uses localStorage fallback.
const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT"
};

let rtdb = null;

if (typeof firebase !== "undefined" && FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY") {
  firebase.initializeApp(FIREBASE_CONFIG);
  rtdb = firebase.database();
}
