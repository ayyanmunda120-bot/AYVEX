
import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";


// ================= AYVEX PROFILE ELEMENTS =================

const accountBtn = document.getElementById("account-btn");
const accountMenu = document.getElementById("account-menu");

const accountAvatar = document.getElementById("account-avatar");
const defaultIcon = document.getElementById("account-default-icon");

const accountName = document.getElementById("account-user-name");
const accountEmail = document.getElementById("account-user-email");

const logoutBtn = document.getElementById("logout-btn");


// ================= PROFILE DROPDOWN =================

function openProfileMenu() {

    if (!accountMenu) return;

    accountMenu.hidden = false;
    accountMenu.classList.add("active");

}

function closeProfileMenu() {

    if (!accountMenu) return;

    accountMenu.hidden = true;
    accountMenu.classList.remove("active");

}


// ================= DEFAULT AVATAR =================

function showDefaultAvatar(user) {

    if (accountAvatar) {
        accountAvatar.style.display = "none";
        accountAvatar.removeAttribute("src");
    }

    if (defaultIcon) {
        defaultIcon.style.display = "flex";
    }

    if (accountName) {

        const name = user.displayName ||
            user.email?.split("@")[0] ||
            "AYVEX Customer";

        accountName.textContent = name;

    }

}


// ================= SHOW USER PROFILE =================

function showUserProfile(user) {

    if (!user) return;

    if (accountName) {

        accountName.textContent =
            user.displayName ||
            user.email?.split("@")[0] ||
            "AYVEX Customer";

    }

    if (accountEmail) {
        accountEmail.textContent = user.email || "";
    }

    if (user.photoURL && accountAvatar) {

        accountAvatar.src = user.photoURL;
        accountAvatar.alt = "User Profile";

        accountAvatar.style.display = "block";

        if (defaultIcon) {
            defaultIcon.style.display = "none";
        }

        accountAvatar.onerror = () => {
            showDefaultAvatar(user);
        };

    } else {

        showDefaultAvatar(user);

    }

}


// ================= LOGIN STATUS =================

onAuthStateChanged(auth, user => {

    if (user) {

        // Logged-in user
        showUserProfile(user);

        if (accountBtn) {
            accountBtn.setAttribute("aria-label", "Open account menu");
        }

    } else {

        // Guest user
        closeProfileMenu();

        if (accountAvatar) {
            accountAvatar.style.display = "none";
            accountAvatar.removeAttribute("src");
        }

        if (defaultIcon) {
            defaultIcon.style.display = "flex";
        }

        if (accountName) {
            accountName.textContent = "My Account";
        }

        if (accountEmail) {
            accountEmail.textContent = "";
        }

    }

});


// ================= ACCOUNT BUTTON =================

accountBtn?.addEventListener("click", async event => {

    const user = auth.currentUser;

    if (user) {

        event.preventDefault();

        if (accountMenu?.hidden) {
            openProfileMenu();
        } else {
            closeProfileMenu();
        }

    }

});


// ================= CLOSE MENU OUTSIDE CLICK =================

document.addEventListener("click", event => {

    if (
        accountMenu &&
        !event.target.closest("#account-area")
    ) {

        closeProfileMenu();

    }

});


// ================= LOGOUT =================

logoutBtn?.addEventListener("click", async () => {

    try {

        await signOut(auth);

        window.location.href = "index.html";

    } catch (error) {

        console.error("AYVEX Logout Error:", error);

        alert("Logout failed. Please try again.");

    }

});

console.log("AYVEX Profile System Loaded");
