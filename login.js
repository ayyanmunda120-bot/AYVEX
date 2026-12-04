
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


// ================= SAFE REDIRECT =================

function getReturnUrl() {

    const params = new URLSearchParams(window.location.search);
    const returnTo = params.get("returnTo");

    if (!returnTo) {
        return "index.html";
    }

    try {

        const url = new URL(returnTo, window.location.origin);

        if (url.origin === window.location.origin) {
            return url.pathname + url.search + url.hash;
        }

    } catch (error) {
        console.error("Invalid return URL:", error);
    }

    return "index.html";
}


function redirectAfterLogin() {
    window.location.replace(getReturnUrl());
}


// ================= SHOW MESSAGE =================

function showMessage(text, error = false) {

    if (!message) return;

    message.textContent = text;
    message.style.color = error ? "#d12b2b" : "#a17b42";

}


// ================= LOGIN / SIGNUP MODE =================

function setMode(signup) {

    signupMode = signup;

    loginTab.classList.toggle("active", !signup);
    signupTab.classList.toggle("active", signup);

    nameBox.style.display = signup ? "block" : "none";
    confirmBox.style.display = signup ? "block" : "none";

    nameInput.required = signup;
    confirmInput.required = signup;

    forgotBtn.style.display = signup ? "none" : "inline";

    title.textContent = signup ? "Create Account" : "Welcome Back";

    description.textContent = signup
        ? "Create your AYVEX account."
        : "Login to your AYVEX account.";

    submitBtn.textContent = signup
        ? "Create My Account"
        : "Login to Account";

    showMessage("");

}


loginTab.addEventListener("click", () => setMode(false));
signupTab.addEventListener("click", () => setMode(true));


// ================= FIREBASE ERRORS =================

function getErrorMessage(error) {

    const errors = {

        "auth/email-already-in-use":
            "This email already has an account. Please login.",

        "auth/invalid-email":
            "Please enter a valid email address.",

        "auth/weak-password":
            "Password must contain at least 6 characters.",

        "auth/invalid-credential":
            "Email or password is incorrect.",

        "auth/user-disabled":
            "This account has been disabled.",

        "auth/popup-closed-by-user":
            "Google login popup was closed.",

        "auth/popup-blocked":
            "Your browser blocked the popup. Allow popups and try again.",

        "auth/unauthorized-domain":
            "This website domain is not authorized in Firebase.",

        "auth/operation-not-allowed":
            "This login method is not enabled in Firebase."

    };

    return errors[error.code] || "Something went wrong. Please try again.";

}


// ================= CHECK EXISTING LOGIN =================

onAuthStateChanged(auth, (user) => {

    if (user && !authCheckComplete) {

        authCheckComplete = true;
        redirectAfterLogin();
        return;

    }

    authCheckComplete = true;

});


// ================= EMAIL SIGNUP / LOGIN =================

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!authCheckComplete) {
        showMessage("Please wait...");
        return;
    }

    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const fullName = nameInput.value.trim();

    if (signupMode && password !== confirmInput.value) {
        showMessage("Passwords do not match.", true);
        return;
    }

    submitBtn.disabled = true;
    showMessage("Please wait...");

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

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        }

        showMessage("Login successful!");

        redirectAfterLogin();

    } catch (error) {

        showMessage(getErrorMessage(error), true);

    } finally {

        submitBtn.disabled = false;

    }

});


// ================= GOOGLE SIGN IN =================

googleBtn.addEventListener("click", async () => {

    if (!authCheckComplete) {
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

        redirectAfterLogin();

    } catch (error) {

        showMessage(getErrorMessage(error), true);

    } finally {

        googleBtn.disabled = false;

    }

});


// ================= FACEBOOK LOGIN =================

if (facebookBtn) {
    facebookBtn.style.display = "none";
}


// ================= FORGOT PASSWORD =================

forgotBtn.addEventListener("click", async () => {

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
