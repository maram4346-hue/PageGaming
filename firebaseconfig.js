// firebase.js
// استخدم كـ <script type="module" src="firebase.js"></script> ثم importe في بقية السكربتات
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "REPLACE_APIKEY",
  authDomain: "REPLACE_AUTHDOMAIN",
  projectId: "REPLACE_PROJECTID",
  storageBucket: "REPLACE_STORAGEBUCKET",
  messagingSenderId: "REPLACE_MSGID",
  appId: "REPLACE_APPID"
};

// Initialize
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

// Export for other modules
export { app, db, storage, auth };