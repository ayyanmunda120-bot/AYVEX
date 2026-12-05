
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBKS_f3eIW3N2fbpBAWXm4y6oQ6essP9F4",
    authDomain: "ayvex-439e8.firebaseapp.com",
    projectId: "ayvex-439e8",
    storageBucket: "ayvex-439e8.firebasestorage.app",
    messagingSenderId: "27106901930",
    appId: "1:27106901930:web:af2efac69e04f49556b5d3",
    measurementId: "G-5R83RZCEM4"
};

// Firebase initialize
const app = getApps().length
    ? getApp()
    : initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

export default app;
const SITE_BASE = "/AYVEX/";