
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";


// ================= AYVEX AUTH GUARD =================

// Firebase login status check
let currentUser = null;
let authLoaded = false;

let resolveAuth;

const authReady = new Promise(resolve => {
    resolveAuth = resolve;
});


// ================= CHECK LOGIN STATUS =================

onAuthStateChanged(auth, user => {

    currentUser = user;
    authLoaded = true;

    resolveAuth(user);

});


// ================= LOGIN REDIRECT =================

function redirectToLogin(targetURL) {

    const loginURL = new URL("login.html", window.location.href);

    loginURL.searchParams.set("returnTo", targetURL);

    window.location.href = loginURL.href;

}


// ================= PROTECTED ACTION =================

window.ayvexHandleProtectedAction = async function(targetURL) {

    // Wait until Firebase checks login status
    await authReady;

    // Prevent external website redirects
    const safeURL = new URL(targetURL, window.location.href);

    if (safeURL.origin !== window.location.origin) {
        console.error("AYVEX: Invalid redirect URL.");
        return;
    }

    if (currentUser) {

        // Logged-in user continues directly
        window.location.href = safeURL.href;

    } else {

        // Guest must login first
        redirectToLogin(safeURL.href);

    }

};


// ================= PROTECT ORDER PAGE =================

async function protectOrderPage() {

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (currentPage !== "order.html") return;

    await authReady;

    if (!currentUser) {

        const returnURL =
            window.location.pathname +
            window.location.search +
            window.location.hash;

        redirectToLogin(returnURL);

    }

}


// ================= START PROTECTION =================

protectOrderPage();


// ================= GLOBAL AUTH STATUS =================

window.ayvexAuthReady = authReady;

window.ayvexGetCurrentUser = async function() {

    await authReady;

    return currentUser;

};

console.log("AYVEX Authentication Guard Loaded");
