//import dependencies
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

//declare firebase configuration
const firebaseConfig = {
  // Paste the configuration from YOUR Firebase web app here.
  apiKey: "AIzaSyD1nOC4BN5X3xPJU-gCHcURqvWBvC240vU",
  authDomain: "cloudproject2-8cf6b.firebaseapp.com",
  databaseURL: "https://cloudproject2-8cf6b-default-rtdb.firebaseio.com",
  projectId: "cloudproject2-8cf6b",
  storageBucket: "cloudproject2-8cf6b.firebasestorage.app",
  messagingSenderId: "4673065884",
  appId: "1:4673065884:web:6e4996276f399c0539ee59",
};

//initialize firebase application using the configuration
const app = initializeApp(firebaseConfig);

//initialize and export firebase realtime database
export const db = getDatabase(app);

//initialize and export firebase authentication
export const auth = getAuth(app);
