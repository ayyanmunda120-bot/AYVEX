// =====================================
// AYVEX MEN'S WATCHES JAVASCRIPT
// =====================================


// ================= PRODUCT SEARCH =================

const mensSearchInput = document.getElementById("search-input");
const mensSearchButton = document.getElementById("search-submit");

function searchMensWatches() {

    if (!mensSearchInput) return;

    const searchValue = mensSearchInput.value
        .toLowerCase()
        .trim();

    const watchCards = document.querySelectorAll(
        ".mens-watches-grid .trending-card"
    );

    watchCards.forEach(card => {

        const productName = card.innerText.toLowerCase();

        card.style.display = productName.includes(searchValue)
            ? ""
            : "none";

    });

}


// ================= SEARCH BUTTON =================

mensSearchButton?.addEventListener("click", function(event) {

    event.preventDefault();
    searchMensWatches();

});


// ================= LIVE SEARCH =================

mensSearchInput?.addEventListener("input", searchMensWatches);


// ================= ENTER KEY SEARCH =================

mensSearchInput?.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();
        searchMensWatches();

    }

});


// ================= PRODUCT BUTTON CHECK =================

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
// Mobile navbar is handled by shared script.js.
// Add to Cart and Buy Now are also handled by shared script.js.
// No duplicate listeners are added here.