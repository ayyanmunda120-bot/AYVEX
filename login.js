
import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    updateProfile,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// ================= ELEMENTS =================

const form = document.getElementById("auth-form");
const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");

const nameBox = document.getElementById("name-box");
const confirmBox = document.getElementById("confirm-box");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");

const submitBtn = document.getElementById("submit-btn");
const message = document.getElementById("message");

const title = document.getElementById("form-title");
const description = document.getElementById("form-description");
const forgotBtn = document.getElementById("forgot-btn");

const googleBtn = document.getElementById("google-btn");
const facebookBtn = document.getElementById("facebook-btn");

let signupMode = false;
let authCheckComplete = false;
let redirecting = false;

// ================= RETURN URL =================

function getReturnUrl() {
    const params = new URLSearchParams(window.location.search);
    const returnTo = params.get("returnTo");

    if (!returnTo) return "index.html";

    try {
        const url = new URL(returnTo, document.baseURI);

        // Same website only
        if (url.origin === window.location.origin) {
            return url.href;
        }
    } catch (error) {
        console.error("Invalid return URL:", error);
    }

    return new URL("index.html", document.baseURI).href;
}

function redirectAfterLogin() {
    if (redirecting) return;

    redirecting = true;
    window.location.replace(getReturnUrl());
}

// ================= MESSAGE =================

function showMessage(text, error = false) {
    if (!message) return;

    message.textContent = text;
    message.style.color = error ? "#d12b2b" : "#a17b42";
}

// ================= LOGIN / SIGNUP MODE =================

function setMode(signup) {
    signupMode = signup;

    loginTab?.classList.toggle("active", !signup);
    signupTab?.classList.toggle("active", signup);

    if (nameBox) nameBox.style.display = signup ? "block" : "none";
    if (confirmBox) confirmBox.style.display = signup ? "block" : "none";

    if (nameInput) nameInput.required = signup;
    if (confirmInput) confirmInput.required = signup;

    if (forgotBtn) forgotBtn.style.display = signup ? "none" : "inline";

    if (title) title.textContent = signup ? "Create Account" : "Welcome Back";

    if (description) {
        description.textContent = signup
            ? "Create your AYVEX account."
            : "Login to your AYVEX account.";
    }

    if (submitBtn) {
        submitBtn.textContent = signup
            ? "Create My Account"
            : "Login to Account";
    }

    showMessage("");
}

loginTab?.addEventListener("click", () => setMode(false));
signupTab?.addEventListener("click", () => setMode(true));

// ================= FIREBASE ERRORS =================

function getErrorMessage(error) {
    const errors = {
        "auth/email-already-in-use": "This email already has an account. Please login.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/weak-password": "Password must contain at least 6 characters.",
        "auth/invalid-credential": "Email or password is incorrect.",
        "auth/user-disabled": "This account has been disabled.",
        "auth/popup-closed-by-user": "Google login popup was closed.",
        "auth/popup-blocked": "Your browser blocked the popup.",
        "auth/unauthorized-domain": "This website domain is not authorized in Firebase.",
        "auth/operation-not-allowed": "This login method is not enabled in Firebase."
    };

    return errors[error.code] || error.message || "Something went wrong. Please try again.";
}

// ================= AUTH STATE =================

const authReady = new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        unsubscribe();

        authCheckComplete = true;
        resolve(user);

        if (user) {
            redirectAfterLogin();
        }
    });
});

// ================= EMAIL SIGNUP / LOGIN =================

form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!authCheckComplete || redirecting) {
        showMessage("Please wait...");
        return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const fullName = nameInput.value.trim();

    if (signupMode && !fullName) {
        showMessage("Please enter your full name.", true);
        return;
    }

    if (signupMode && password !== confirmInput.value) {
        showMessage("Passwords do not match.", true);
        return;
    }

    submitBtn.disabled = true;
    showMessage(signupMode ? "Creating your account..." : "Logging in...");

    try {
        if (signupMode) {
            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(result.user, {
                displayName: fullName
            });
        } else {
            await signInWithEmailAndPassword(auth, email, password);
        }

        showMessage("Success! Redirecting...");
        redirectAfterLogin();

    } catch (error) {
        showMessage(getErrorMessage(error), true);
        submitBtn.disabled = false;
    }
});

// ================= GOOGLE LOGIN =================

googleBtn?.addEventListener("click", async () => {
    if (!authCheckComplete || redirecting) {
        showMessage("Please wait...");
        return;
    }

    googleBtn.disabled = true;
    showMessage("Connecting to Google...");

    try {
        const provider = new GoogleAuthProvider();

        provider.setCustomParameters({
            prompt: "select_account"
        });

        await signInWithPopup(auth, provider);

        showMessage("Google login successful. Redirecting...");
        redirectAfterLogin();

    } catch (error) {
        showMessage(getErrorMessage(error), true);
        googleBtn.disabled = false;
    }
});

// ================= FACEBOOK =================

if (facebookBtn) {
    facebookBtn.style.display = "none";
}

// ================= FORGOT PASSWORD =================

forgotBtn?.addEventListener("click", async () => {
    const email = emailInput.value.trim();

    if (!email) {
        showMessage("Enter your email address first.", true);
        emailInput.focus();
        return;
    }

    try {
        await sendPasswordResetEmail(auth, email);
        showMessage("Password reset email sent. Check your inbox.");
    } catch (error) {
        showMessage(getErrorMessage(error), true);
    }
});

// ================= INITIALIZATION =================

setMode(false);
await authReady;
