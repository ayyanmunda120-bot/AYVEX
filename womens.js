// =====================================
// AYVEX WOMEN'S WATCHES JAVASCRIPT
// =====================================


// ================= PRODUCT SEARCH =================

const womensSearchInput = document.getElementById("search-input");
const womensSearchButton = document.getElementById("search-submit");

function searchWomensWatches() {

    if (!womensSearchInput) return;

    const searchValue = womensSearchInput.value
        .toLowerCase()
        .trim();

    const watchCards = document.querySelectorAll(
        ".womens-watches-grid .trending-card"
    );

    watchCards.forEach(card => {

        const productName = card.innerText.toLowerCase();

        card.style.display = productName.includes(searchValue)
            ? ""
            : "none";

    });

}


// ================= SEARCH BUTTON =================

womensSearchButton?.addEventListener("click", function(event) {

    event.preventDefault();
    searchWomensWatches();

});


// ================= LIVE SEARCH =================

womensSearchInput?.addEventListener("input", searchWomensWatches);


// ================= ENTER KEY SEARCH =================

womensSearchInput?.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();
        searchWomensWatches();

    }

});


// ================= PRODUCT BUTTON CHECK =================

document.querySelectorAll(
    ".womens-watches-grid .trending-card"
).forEach(card => {

    const cartButton = card.querySelector(".trending-cart-btn");
    const buyButton = card.querySelector(".trending-buy-btn");

    if (!cartButton || !buyButton) {
        console.warn("Product buttons missing:", card);
    }

});


// IMPORTANT:
// Mobile navbar is handled by shared script.js.
// Add to Cart and Buy Now are also handled by shared script.js.
// No duplicate listeners are added here.