
(function () {

/* =================================
   TISSOT PRODUCTS
================================= */

const tissotProducts = [

    { id: 601, number: "01", name: "Tissot PRX Powermatic 80", category: "men", price: 55500, image: "Citizen 123" },
    { id: 602, number: "02", name: "Emporio Armani", category: "men", price: 57000, image: " Emporio Armani ghhhhh" },
    { id: 603, number: "03", name: "Emporio Armani", category: "women", price: 480000, image: "Emporio Armani kj7888" },
    { id: 604, number: "04", name: "Tissot", category: "men", price: 88000, image: "Tissot hhhhhh" },
    { id: 605, number: "05", name: "Casio", category: "men", price: 26100, image: "Casio hhhhhhh" },
    { id: 606, number: "06", name: "Gucci", category: "women", price: 1375000, image: "Gucci hhhjjjjjuuuuuuuuuu jjkkk" },
    { id: 607, number: "07", name: "Armani Exchange", category: "men", price: 37000, image: "Armani Exchange hhhhhh" },
    { id: 608, number: "08", name: "Gucci", category: "men", price: 192000, image: "Gucci hhhhh66666" },
    { id: 609, number: "09", name: "Casio", category: "women", price: 66000, image: "Casio666666666" },
    { id: 610, number: "10", name: "Emporio Armani", category: "men", price: 60000, image: " Emporio Armani hhhhh7777" },
    { id: 611, number: "11", name: "Citizen", category: "women", price: 44500, image: "Citizen  jjjjjjjj" },
    { id: 612, number: "12", name: "Emporio Armani", category: "men", price: 192000, image: "Emporio Armani jjjj788889999" },
    { id: 613, number: "13", name: "Emporio Armani", category: "men", price: 22000, image: "Emporio Armani katyy67777" },
    { id: 614, number: "14", name: "Burberry", category: "women", price: 88000, image: "Burberry hjj788888" },
    { id: 615, number: "15", name: "Casio", category: "men", price: 39500, image: "Casio  j899999" }

];


/* =================================
   ELEMENTS
================================= */

const tissotGrid = document.getElementById("tissot-products-grid");
const tissotResultCount = document.getElementById("tissot-result-count");
const tissotNoResults = document.getElementById("tissot-no-results");
const tissotSort = document.getElementById("tissot-sort");
const tissotSearchInput = document.getElementById("search-input");

let currentCategory = "all";
let currentSearch = "";


/* =================================
   DISPLAY PRODUCTS
================================= */

function displayTissotProducts() {

    if (!tissotGrid) return;

    let filteredProducts = [...tissotProducts];

    if (currentCategory !== "all") {

        filteredProducts = filteredProducts.filter(product =>
            product.category === currentCategory
        );

    }

    if (currentSearch.trim() !== "") {

        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(currentSearch.toLowerCase())
        );

    }

    if (tissotSort?.value === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (tissotSort?.value === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    tissotGrid.innerHTML = "";

    if (tissotResultCount) {
        tissotResultCount.textContent =
            `Showing ${filteredProducts.length} Tissot watches`;
    }

    if (tissotNoResults) {
        tissotNoResults.style.display =
            filteredProducts.length === 0 ? "block" : "none";
    }

    filteredProducts.forEach(product => {

        const priceText = product.price > 0
            ? `Rs. ${product.price.toLocaleString("en-PK")}`
            : "Price on request";

        tissotGrid.innerHTML += `

            <div class="tissot-product-card">

                <div class="tissot-product-image">

                    <span class="tissot-product-number">
                        ${product.number}
                    </span>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/500x500/f5f5f5/333?text=Tissot+Watch'"
                    >

                </div>

                <div class="tissot-product-info">

                    <span>TISSOT COLLECTION</span>

                    <h3>${product.name}</h3>

                    <p>${product.category.toUpperCase()} COLLECTION</p>

                    <div class="tissot-product-price">
                        ${priceText}
                    </div>

                    <div class="tissot-product-actions">

                        <button
                            class="tissot-add-cart"
                            data-product-id="${product.id}">
                            Add to Cart
                        </button>

                        <button
                            class="tissot-buy-now"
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

document.querySelectorAll(".tissot-filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".tissot-filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category || "all";

        displayTissotProducts();

    });

});


/* =================================
   SORT
================================= */

tissotSort?.addEventListener("change", displayTissotProducts);


/* =================================
   NAVBAR SEARCH
================================= */

if (tissotSearchInput) {

    tissotSearchInput.addEventListener("input", function () {

        currentSearch = this.value;

        displayTissotProducts();

    });

}


/* =================================
   SEARCH BUTTON
================================= */

document.addEventListener("click", function (event) {

    if (event.target.closest("#search-submit")) {

        event.preventDefault();
        event.stopImmediatePropagation();

        currentSearch = tissotSearchInput?.value || "";

        displayTissotProducts();

        document.querySelector(".tissot-products-section")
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
        event.stopImmediatePropagation();

        currentSearch = tissotSearchInput?.value || "";

        displayTissotProducts();

        document.querySelector(".tissot-products-section")
            ?.scrollIntoView({ behavior: "smooth" });

    }

}, true);


/* =================================
   ADD TO CART
================================= */

if (tissotGrid) {

    tissotGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".tissot-add-cart");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        const product = tissotProducts.find(item =>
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

if (tissotGrid) {

    tissotGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".tissot-buy-now");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        const product = tissotProducts.find(item =>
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
   FIRST LOAD
================================= */

displayTissotProducts();

})();
