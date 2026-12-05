
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// =====================================
// AYVEX AUTHENTICATION GUARD
// =====================================

let currentUser = null;
let authChecked = false;
let resolveAuth;

const authReady = new Promise(resolve => {
    resolveAuth = resolve;
});

// =====================================
// WEBSITE BASE URL
// =====================================

const SITE_BASE = "/AYVEX/";

function getSiteURL(fileName) {
    return new URL(SITE_BASE + fileName, window.location.origin);
}

// =====================================
// CHECK FIREBASE LOGIN STATUS
// =====================================

onAuthStateChanged(auth, user => {

    currentUser = user;

    if (!authChecked) {
        authChecked = true;
        resolveAuth(user);
    }

});

// =====================================
// SAFE REDIRECT URL
// =====================================

function getSafeURL(targetURL) {

    try {
        const url = new URL(targetURL, window.location.origin);

        if (url.origin !== window.location.origin) {
            return null;
        }

        if (!url.pathname.startsWith(SITE_BASE)) {
            return null;
        }

        return url.href;

    } catch (error) {
        console.error("AYVEX: Invalid URL", error);
        return null;
    }
}

// =====================================
// REDIRECT TO LOGIN
// =====================================

function redirectToLogin(targetURL) {

    const safeURL = getSafeURL(targetURL);

    if (!safeURL) {
        console.error("AYVEX: Unsafe return URL blocked.");
        return;
    }

    const loginURL = getSiteURL("login.html");

    loginURL.searchParams.set("returnTo", safeURL);

    window.location.replace(loginURL.href);
}

// =====================================
// BUY NOW PROTECTION
// =====================================

window.ayvexHandleProtectedAction = async function(targetURL) {

    await authReady;

    const checkoutURL = getSafeURL(targetURL);

    if (!checkoutURL) {
        console.error("AYVEX: Invalid checkout URL.");
        return;
    }

    if (currentUser) {

        // Already logged in: direct checkout
        window.location.assign(checkoutURL);

    } else {

        // Guest: login/signup first
        redirectToLogin(checkoutURL);

    }
};

// =====================================
// PROTECT ORDER PAGE
// =====================================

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

// =====================================
// GLOBAL AUTH FUNCTIONS
// =====================================

window.ayvexAuthReady = authReady;

window.ayvexGetCurrentUser = async function() {
    await authReady;
    return currentUser;
};

// =====================================
// START
// =====================================

protectOrderPage();

console.log("AYVEX Authentication Guard Ready");
