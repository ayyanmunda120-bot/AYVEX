(function () {

/* =================================
   OMEGA PRODUCTS - 15 WATCHES
================================= */

const omegaProducts = [

    { id: 406, number: "06", name: "Constellation", category: "men", price: 22000, image: "Constellation hjjj" },
    { id: 407, number: "07", name: "De Ville", category: "women", price: 8000, image: " De Ville  h1j1" },
    { id: 408, number: "08", name: "Speedmaster", category: "men", price: 33000, image: "Speedmaster G1 K1" },
    { id: 409, number: "09", name: "Constellation", category: "women", price: 4000, image: "Constellation k1g1" },
    { id: 410, number: "10", name: "Seamaster Planet Ocean 600M", category: "men", price: 41000, image: "Seamaster Planet Ocean 600M  h1g1" },
    { id: 411, number: "11", name: "Seamaster Diver 300M", category: "men", price: 17000, image: "Seamaster Diver 300M " },
    { id: 412, number: "12", name: "Constellation", category: "women", price: 32000, image: "Constellation j1g1" },
    { id: 413, number: "13", name: "Omega Planet Ocean 600M", category: "men", price: 30000, image: "Seamaster Railmaster k233" },
    { id: 414, number: "14", name: "Omega Constellation Quartz", category: "women", price: 19000, image: "Constellation kaqw" },
    { id: 415, number: "15", name: "Omega Speedmaster 38", category: "women", price: 6500, image: "Speedmaster 38 jk12333" },
    { id: 416, number: "16", name: "Speedmaster Pilot", category: "men", price: 21000, image: "Speedmaster Pilot hj122" },
    { id: 417, number: "17", name: "Seamaster Diver 300M", category: "men", price: 11000, image: "Seamaster Diver 300M jh566" },
    { id: 418, number: "18", name: "Omega Constellation Small", category: "women", price: 7000, image: "Constellation  k1j1111" },
    { id: 419, number: "19", name: "Aqua Terra 150M", category: "women", price: 3600, image: "Constellation  kyyyy h1 g1" },
    { id: 420, number: "20", name: "Seamaster Ploproof 1200M", category: "men", price: 0, image: "Seamaster Ploproof 1200M 2gh78" }

];


/* =================================
   ELEMENTS
================================= */

const omegaGrid = document.getElementById("omega-products-grid");
const omegaResultCount = document.getElementById("omega-result-count");
const omegaNoResults = document.getElementById("omega-no-results");

const omegaSort = document.getElementById("omega-sort");
const omegaSearchInput = document.getElementById("search-input");

let currentCategory = "all";
let currentSearch = "";


/* =================================
   RENDER PRODUCTS
================================= */

function displayOmegaProducts() {

    if (!omegaGrid) return;

    let filteredProducts = [...omegaProducts];

    if (currentCategory !== "all") {

        filteredProducts = filteredProducts.filter(product =>
            product.category === currentCategory
        );

    }

    if (currentSearch.trim() !== "") {

        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(currentSearch.trim().toLowerCase())
        );

    }

    if (omegaSort?.value === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    if (omegaSort?.value === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    omegaGrid.innerHTML = "";

    if (omegaResultCount) {
        omegaResultCount.textContent =
            `Showing ${filteredProducts.length} Omega watches`;
    }

    if (omegaNoResults) {
        omegaNoResults.style.display =
            filteredProducts.length === 0 ? "block" : "none";
    }

    filteredProducts.forEach(product => {

        const priceText = product.price > 0
            ? `Rs. ${product.price.toLocaleString("en-PK")}`
            : "Price on request";

        omegaGrid.innerHTML += `

            <div class="omega-product-card">

                <div class="omega-product-image">

                    <span class="omega-product-number">
                        ${product.number}
                    </span>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/500x500/f5f5f5/333?text=Omega+Watch'"
                    >

                </div>

                <div class="omega-product-info">

                    <span>OMEGA COLLECTION</span>

                    <h3>${product.name}</h3>

                    <p>${product.category.toUpperCase()} COLLECTION</p>

                    <div class="omega-product-price">
                        ${priceText}
                    </div>

                    <div class="omega-product-actions">

                        <button
                            class="omega-add-cart"
                            data-product-id="${product.id}">
                            Add to Cart
                        </button>

                        <button
                            class="omega-buy-now"
                            data-product-id="${product.id}">
                            Buy Now
                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


/* =================================
   CATEGORY FILTER
================================= */

document.querySelectorAll(".omega-filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".omega-filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category || "all";

        displayOmegaProducts();

    });

});


/* =================================
   PRICE SORT
================================= */

omegaSort?.addEventListener("change", displayOmegaProducts);


/* =================================
   NAVBAR SEARCH
================================= */

if (omegaSearchInput) {

    omegaSearchInput.addEventListener("input", function () {

        currentSearch = this.value;

        displayOmegaProducts();

    });

}


/* =================================
   SEARCH BUTTON
================================= */

document.addEventListener("click", function (event) {

    if (event.target.closest("#search-submit")) {

        event.preventDefault();

        currentSearch = omegaSearchInput?.value || "";

        displayOmegaProducts();

        document.querySelector(".omega-products-section")
            ?.scrollIntoView({ behavior: "smooth" });

    }

}, true);


/* =================================
   SEARCH ENTER
================================= */

document.addEventListener("keydown", function (event) {

    if (
        event.target.id === "search-input" &&
        event.key === "Enter"
    ) {

        event.preventDefault();

        currentSearch = omegaSearchInput?.value || "";

        displayOmegaProducts();

        document.querySelector(".omega-products-section")
            ?.scrollIntoView({ behavior: "smooth" });

    }

}, true);


/* =================================
   ADD TO CART
================================= */

if (omegaGrid) {

    omegaGrid.addEventListener("click", function (event) {

        const cartButton = event.target.closest(".omega-add-cart");

        if (!cartButton) return;

        event.preventDefault();

        const productId = Number(cartButton.dataset.productId);

        const product = omegaProducts.find(item =>
            item.id === productId
        );

        if (!product) return;

        if (typeof window.addProductToCart === "function") {

            window.addProductToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });

        } else {

            alert("Cart system was not found. Please check script.js");

        }

    });

}


/* =================================
   BUY NOW - LOGIN PROTECTION
================================= */

if (omegaGrid) {

    omegaGrid.addEventListener("click", function (event) {

        const buyButton = event.target.closest(".omega-buy-now");

        if (!buyButton) return;

        event.preventDefault();

        const productId = Number(buyButton.dataset.productId);

        const product = omegaProducts.find(item =>
            item.id === productId
        );

        if (!product) return;

        const params = new URLSearchParams();

        params.set("product", product.name);
        params.set("price", product.price);
        params.set("image", product.image);

        const checkoutURL =
            "order.html?" + params.toString();

        /*
           LOGGED-IN USER:
           Directly opens order.html

           GUEST USER:
           Opens login.html and preserves
           the selected product checkout URL.
        */

        if (
            typeof window.ayvexHandleProtectedAction === "function"
        ) {

            window.ayvexHandleProtectedAction(checkoutURL);

        } else {

            window.location.href =
                "login.html?returnTo=" +
                encodeURIComponent(checkoutURL);

        }

    });

}


/* =================================
   FIRST PAGE LOAD
================================= */

displayOmegaProducts();

})();