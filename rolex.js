/* =================================
   ROLEX PRODUCTS - 17 WATCHES
================================= */

const rolexProducts = [

    {
        id: 301,
        number: "01",
        name: "Rolex Land-Dweller",
        category: "men",
        price: 20000,
        image: "Land-Dweller p 1.jfif"
    },

    {
        id: 302,
        number: "02",
        name: "Rolex Submariner",
        category: "men",
        price: 15000,
        image: "Ro p2"
    },

    {
        id: 303,
        number: "03",
        name: "Day-Date 40",
        category: "men",
        price: 37000,
        image: "Ro 2 p 3"
    },

    {
        id: 304,
        number: "04",
        name: "Sky-Dweller",
        category: "men",
        price: 2000,
        image: "ro 3 p 4"
    },

    {
        id: 305,
        number: "05",
        name: "Datejust 41",
        category: "men",
        price: 45000,
        image: "Ro 5 p 4"
    },

    {
        id: 306,
        number: "06",
        name: "Lady-Datejust",
        category: "women",
        price: 40000,
        image: "w2 p2 "
    },

    {
        id: 307,
        number: "07",
        name: "Lady-Datejust",
        category: "women",
        price: 7800,
        image: "w1 p1"
    },

    {
        id: 308,
        number: "08",
        name: "Lady-Datejust",
        category: "women",
        price: 10000,
        image: "Lady-Datejust w3 p3"
    },

    {
        id: 309,
        number: "09",
        name: "Oyster Perpetual",
        category: "women",
        price: 22000,
        image: "Oyster Perpetual 31 w4 p4"
    },

    {
        id: 310,
        number: "10",
        name: "Day-Date 36",
        category: "women",
        price: 34000,
        image: "Day-Date 36 w5 p5"
    },

    {
        id: 311,
        number: "11",
        name: "Yacht-Master",
        category: "men",
        price: 44000,
        image: "Yacht-Master 40 p 4"
    },

    {
        id: 312,
        number: "12",
        name: "Submariner Date",
        category: "men",
        price: 55000,
        image: "Submariner Date 6712"
    },

    {
        id: 313,
        number: "13",
        name: "Sky-Dweller",
        category: "men",
        price: 12200,
        image: "Sky-Dweller w2 43"
    },

    {
        id: 315,
        number: "15",
        name: "1980",
        category: "men",
        price: 5000,
        image: "1908 b1g1"
    },

    {
        id: 316,
        number: "16",
        name: "Datejust",
        category: "women",
        price: 15000,
        image: "Datejust 31 h1f1"
    },

    {
        id: 319,
        number: "19",
        name: "Day-Date 36",
        category: "women",
        price: 0,
        image: "Day-Date 36 hjyy"
    },

    {
        id: 320,
        number: "20",
        name: "Day-Date 36",
        category: "women",
        price: 0,
        image: "Day-Date 36  jk1`213"
    }

];


/* =================================
   ELEMENTS
================================= */

const rolexGrid = document.getElementById("rolex-products-grid");

const rolexResultCount = document.getElementById("rolex-result-count");

const rolexNoResults = document.getElementById("rolex-no-results");

const rolexSort = document.getElementById("rolex-sort");

const rolexSearchInput = document.getElementById("search-input");

let currentCategory = "all";

let currentSearch = "";


/* =================================
   RENDER PRODUCTS
================================= */

function displayRolexProducts() {

    if (!rolexGrid) {
        console.error("Rolex products grid not found!");
        return;
    }

    let filteredProducts = [...rolexProducts];


    // MEN / WOMEN FILTER

    if (currentCategory !== "all") {

        filteredProducts = filteredProducts.filter(product =>
            product.category === currentCategory
        );

    }


    // SEARCH FILTER

    if (currentSearch.trim() !== "") {

        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(currentSearch.toLowerCase())
        );

    }


    // PRICE SORTING

    if (rolexSort?.value === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    if (rolexSort?.value === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }


    // CLEAR OLD PRODUCTS

    rolexGrid.innerHTML = "";


    // RESULT COUNT

    if (rolexResultCount) {

        rolexResultCount.textContent =
            `Showing ${filteredProducts.length} Rolex watches`;

    }


    // NO RESULTS

    if (rolexNoResults) {

        rolexNoResults.style.display =
            filteredProducts.length === 0 ? "block" : "none";

    }


    // PRODUCT CARDS

    filteredProducts.forEach(product => {

        const priceText = product.price > 0
            ? `Rs. ${product.price.toLocaleString("en-PK")}`
            : "Price on request";


        rolexGrid.innerHTML += `

            <div class="rolex-product-card">

                <div class="rolex-product-image">

                    <span class="rolex-product-number">
                        ${product.number}
                    </span>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="this.onerror=null; this.src='https://placehold.co/500x500/f5f5f5/333?text=Rolex+Watch'"
                    >

                </div>


                <div class="rolex-product-info">

                    <span>ROLEX COLLECTION</span>

                    <h3>${product.name}</h3>

                    <p>${product.category.toUpperCase()} COLLECTION</p>

                    <div class="rolex-product-price">
                        ${priceText}
                    </div>


                    <div class="rolex-product-actions">

                        <button
                            type="button"
                            class="rolex-add-cart"
                            data-product-id="${product.id}">
                            Add to Cart
                        </button>

                        <button
                            type="button"
                            class="rolex-buy-now"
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

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function (event) {

        event.preventDefault();

        document.querySelectorAll(".filter-btn").forEach(btn => {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        currentCategory = this.dataset.category || "all";

        displayRolexProducts();

    });

});


/* =================================
   PRICE SORT
================================= */

rolexSort?.addEventListener("change", displayRolexProducts);


/* =================================
   NAVBAR SEARCH
================================= */

rolexSearchInput?.addEventListener("input", function () {

    currentSearch = this.value;

    displayRolexProducts();

});


/* =================================
   SEARCH BUTTON
================================= */

document.addEventListener("click", function (event) {

    if (event.target.closest("#search-submit")) {

        event.preventDefault();

        currentSearch = rolexSearchInput?.value || "";

        displayRolexProducts();

    }

}, true);


/* =================================
   SEARCH ENTER KEY
================================= */

document.addEventListener("keydown", function (event) {

    if (
        event.target.id === "search-input" &&
        event.key === "Enter"
    ) {

        event.preventDefault();

        currentSearch = rolexSearchInput?.value || "";

        displayRolexProducts();

    }

}, true);


/* =================================
   ADD TO CART
================================= */

if (rolexGrid) {

    rolexGrid.addEventListener("click", function (event) {

        const cartButton = event.target.closest(".rolex-add-cart");

        if (!cartButton) return;

        event.preventDefault();

        const productId = Number(cartButton.dataset.productId);

        const product = rolexProducts.find(item =>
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

if (rolexGrid) {

    rolexGrid.addEventListener("click", function (event) {

        const buyButton = event.target.closest(".rolex-buy-now");

        if (!buyButton) return;

        event.preventDefault();

        const productId = Number(buyButton.dataset.productId);

        const product = rolexProducts.find(item =>
            item.id === productId
        );

        if (!product) return;


        // SELECTED PRODUCT DETAILS

        const params = new URLSearchParams();

        params.set("product", product.name);

        params.set("price", product.price);

        params.set("image", product.image);


        // CHECKOUT URL

        const checkoutURL =
            "order.html?" + params.toString();


        // LOGIN PROTECTION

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

displayRolexProducts();