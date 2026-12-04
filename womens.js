
// =====================================
// AYVEX MEN'S WATCHES JAVASCRIPT
// =====================================


// ================= PRODUCT SEARCH =================

const mensSearchInput = document.getElementById("search-input");
const mensSearchButton = document.getElementById("search-submit");

function searchMensWatches() {

    const searchValue = mensSearchInput.value
        .toLowerCase()
        .trim();

    const watchCards = document.querySelectorAll(
        ".mens-watches-grid .trending-card"
    );

    watchCards.forEach(card => {

        const productName = card.innerText.toLowerCase();

        if (productName.includes(searchValue)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

}


// SEARCH BUTTON

mensSearchButton?.addEventListener("click", function(event) {

    event.preventDefault();
    searchMensWatches();

});


// LIVE SEARCH

mensSearchInput?.addEventListener("input", searchMensWatches);


// ENTER KEY SEARCH

mensSearchInput?.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        searchMensWatches();
    }

});


// ================= MOBILE NAVBAR =================

const mensMenuBtn = document.getElementById("menu-btn");
const mensMainNav = document.getElementById("main-nav");

if (mensMenuBtn && mensMainNav) {

    mensMenuBtn.addEventListener("click", function() {

        const opened = mensMainNav.classList.toggle("show");

        mensMenuBtn.setAttribute(
            "aria-expanded",
            String(opened)
        );

    });

}


// ================= PRODUCT CARD CHECK =================

document.querySelectorAll(
    ".mens-watches-grid .trending-card"
).forEach(card => {

    const cartButton = card.querySelector(".trending-cart-btn");
    const buyButton = card.querySelector(".trending-buy-btn");

    if (!cartButton || !buyButton) {
        console.warn("Product buttons missing:", card);
    }

});


// IMPORTANT:
// Add to Cart and Buy Now are already handled
// by your shared script.js.
// Do not add duplicate click listeners here.
