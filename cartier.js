(function () {

/* =================================
   CARTIER PRODUCTS - 15 WATCHES
================================= */

const cartierProducts = [

    { id: 501, number: "01", name: "Roadster watch", category: "men", price: 10500, image: " Roadster watch 12i1j1A" },
    { id: 502, number: "02", name: "Roadster", category: "men", price: 51000, image: "Roadster watch  yqhq12" },
    { id: 503, number: "03", name: "Panthère de Cartier watch", category: "women", price: 113500, image: "Panthère de Cartier watch   jh888" },
    { id: 504, number: "04", name: "Tank Française watch", category: "women", price: 35700, image: "Tank Française watch jh9999" },
    { id: 505, number: "05", name: "Tank Louis Cartier watch", category: "men", price: 21200, image: "Tank Louis Cartier watch ka123" },
    { id: 506, number: "06", name: "Tortue Watch", category: "men", price: 21400, image: "Tortue Watch  h1j1" },
    { id: 507, number: "07", name: "Tank Américaine watch", category: "women", price: 18900, image: "Tank Américaine watch hjj77777" },
    { id: 508, number: "08", name: "Tortue watch", category: "men", price: 10500, image: "Tortue watch  hy1255" },
    { id: 509, number: "09", name: "Cartier Baignoire", category: "women", price: 32300, image: "aymbo 12gh" },
    { id: 510, number: "10", name: "Tortue watch", category: "men", price: 26800, image: "Tortue watch ka89" },
    { id: 511, number: "11", name: "Tank Française watch", category: "women", price: 200000, image: "Tank Française watch   jhhh78888" },
    { id: 512, number: "12", name: "Ballon Bleu de Cartier watch", category: "women", price: 257000, image: "Ballon Bleu de Cartier watch   hjjj78181" },
    { id: 513, number: "13", name: "Santos-Dumont watch", category: "men", price: 7350, image: "Santos-Dumont watch jh6777" },
    { id: 514, number: "14", name: "Tank Américaine watch", category: "women", price: 5700, image: "hdhgdegdge" },
    { id: 515, number: "15", name: "Santos-Dumont watch", category: "men", price: 49300, image: "Santos-Dumont watch hg1222" }

];


/* =================================
   ELEMENTS
================================= */

const cartierGrid = document.getElementById("cartier-products-grid");
const cartierResultCount = document.getElementById("cartier-result-count");
const cartierNoResults = document.getElementById("cartier-no-results");

const cartierSort = document.getElementById("cartier-sort");
const cartierSearchInput = document.getElementById("search-input");

let currentCategory = "all";
let currentSearch = "";


/* =================================
   DISPLAY PRODUCTS
================================= */

function displayCartierProducts() {

    if (!cartierGrid) return;

    let filteredProducts = [...cartierProducts];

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

    if (cartierSort?.value === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    if (cartierSort?.value === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    cartierGrid.innerHTML = "";

    if (cartierResultCount) {

        cartierResultCount.textContent =
            `Showing ${filteredProducts.length} Cartier watches`;

    }

    if (cartierNoResults) {

        cartierNoResults.style.display =
            filteredProducts.length === 0 ? "block" : "none";

    }

    filteredProducts.forEach(product => {

        const priceText = product.price > 0
            ? `Rs. ${product.price.toLocaleString("en-PK")}`
            : "Price on request";

        cartierGrid.innerHTML += `

            <div class="cartier-product-card">

                <div class="cartier-product-image">

                    <span class="cartier-product-number">
                        ${product.number}
                    </span>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/500x500/f5f5f5/333?text=Cartier+Watch'"
                    >

                </div>

                <div class="cartier-product-info">

                    <span>CARTIER COLLECTION</span>

                    <h3>${product.name}</h3>

                    <p>${product.category.toUpperCase()} COLLECTION</p>

                    <div class="cartier-product-price">
                        ${priceText}
                    </div>

                    <div class="cartier-product-actions">

                        <button
                            class="cartier-add-cart"
                            data-product-id="${product.id}">
                            Add to Cart
                        </button>

                        <button
                            class="cartier-buy-now"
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
   MEN / WOMEN FILTER
================================= */

document.querySelectorAll(".cartier-filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".cartier-filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category || "all";

        displayCartierProducts();

    });

});


/* =================================
   SORT
================================= */

cartierSort?.addEventListener("change", displayCartierProducts);


/* =================================
   SEARCH INPUT
================================= */

if (cartierSearchInput) {

    cartierSearchInput.addEventListener("input", function () {

        currentSearch = this.value;

        displayCartierProducts();

    });

}


/* =================================
   SEARCH BUTTON
================================= */

document.addEventListener("click", function (event) {

    if (event.target.closest("#search-submit")) {

        event.preventDefault();

        currentSearch = cartierSearchInput?.value || "";

        displayCartierProducts();

        document.querySelector(".cartier-products-section")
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

        currentSearch = cartierSearchInput?.value || "";

        displayCartierProducts();

        document.querySelector(".cartier-products-section")
            ?.scrollIntoView({ behavior: "smooth" });

    }

}, true);


/* =================================
   ADD TO CART
================================= */

if (cartierGrid) {

    cartierGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".cartier-add-cart");

        if (!button) return;

        event.preventDefault();

        const productId = Number(button.dataset.productId);

        const product = cartierProducts.find(item =>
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

if (cartierGrid) {

    cartierGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".cartier-buy-now");

        if (!button) return;

        event.preventDefault();

        const productId = Number(button.dataset.productId);

        const product = cartierProducts.find(item =>
            item.id === productId
        );

        if (!product) return;

        const params = new URLSearchParams();

        params.set("product", product.name);
        params.set("price", product.price);
        params.set("image", product.image);

        const checkoutURL =
            "order.html?" + params.toString();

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

displayCartierProducts();

})();