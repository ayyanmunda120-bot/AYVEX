
// =====================================
// MOBILE NAVBAR
// =====================================

const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");

menuBtn?.addEventListener("click", function () {

    mainNav?.classList.toggle("show");

    const isOpen = mainNav?.classList.contains("show");

    menuBtn.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
    );

    menuBtn.innerHTML = isOpen
        ? '<i class="bi bi-x-lg"></i>'
        : '<i class="bi bi-list"></i>';

});


// =====================================
// NAVBAR SEARCH
// =====================================

const searchBtn = document.getElementById("search-btn");
const searchBox = document.getElementById("search-box");
const searchInput = document.getElementById("search-input");
const searchSubmit = document.getElementById("search-submit");

searchBtn?.addEventListener("click", function () {

    searchBox?.classList.toggle("active");

    searchInput?.focus();

});

function searchWebsite() {

    const value = searchInput?.value.trim();

    if (value) {

        window.location.href =
            "index.html?search=" + encodeURIComponent(value);

    }

}

searchSubmit?.addEventListener("click", searchWebsite);

searchInput?.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchWebsite();
    }

});


// =====================================
// FAQ ACCORDION
// =====================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function () {

        const isOpen = item.classList.contains("open");

        faqItems.forEach(function (otherItem) {

            otherItem.classList.remove("open");

        });

        if (!isOpen) {

            item.classList.add("open");

        }

    });

});


// =====================================
// FAQ CATEGORY FILTER
// =====================================

const categoryButtons =
    document.querySelectorAll(".category-card");

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        categoryButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.category;

        faqItems.forEach(function (item) {

            const itemCategory = item.dataset.category;

            if (
                category === "all" ||
                category === itemCategory
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

            item.classList.remove("open");

        });

        checkNoResults();

    });

});


// =====================================
// FAQ SEARCH
// =====================================

const faqSearch = document.getElementById("faq-search");
const faqSearchBtn = document.getElementById("faq-search-btn");
const noResults = document.getElementById("no-results");

function searchFAQs() {

    const searchValue =
        faqSearch.value.toLowerCase().trim();

    categoryButtons.forEach(function (btn) {

        btn.classList.remove("active");

    });

    document
        .querySelector('[data-category="all"]')
        ?.classList.add("active");

    faqItems.forEach(function (item) {

        const question =
            item.querySelector(".faq-question")
            .innerText.toLowerCase();

        const answer =
            item.querySelector(".faq-answer")
            .innerText.toLowerCase();

        const match =
            question.includes(searchValue) ||
            answer.includes(searchValue);

        item.style.display = match ? "block" : "none";

        item.classList.remove("open");

    });

    checkNoResults();

}

function checkNoResults() {

    const visibleItems = [...faqItems].filter(function (item) {

        return item.style.display !== "none";

    });

    noResults.style.display =
        visibleItems.length === 0 ? "block" : "none";

}

faqSearchBtn?.addEventListener("click", searchFAQs);

faqSearch?.addEventListener("input", searchFAQs);


// =====================================
// SHOPPING BAG
// =====================================

const bagButton = document.querySelector(".bag-icon");

const cartSidebar =
    document.getElementById("cart-sidebar");

const cartOverlay =
    document.getElementById("cart-overlay");

const closeCartButton =
    document.getElementById("close-cart");


function openCart() {

    renderCart();

    cartSidebar?.classList.add("active");

    cartOverlay?.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeCart() {

    cartSidebar?.classList.remove("active");

    cartOverlay?.classList.remove("active");

    document.body.style.overflow = "";

}


bagButton?.addEventListener("click", openCart);

closeCartButton?.addEventListener("click", closeCart);

cartOverlay?.addEventListener("click", closeCart);


// =====================================
// CART LOCAL STORAGE
// =====================================

function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem("ayvexCart")
        ) || [];

    } catch (error) {

        return [];

    }

}


// =====================================
// UPDATE BAG COUNT
// =====================================

function updateBagCount() {

    const bagCount =
        document.querySelector(".bag-count");

    const cart = getCart();

    const total = cart.reduce(function (sum, item) {

        return sum + Number(item.quantity || 1);

    }, 0);

    if (bagCount) {

        bagCount.textContent = total;

    }

}


// =====================================
// DISPLAY CART PRODUCTS
// =====================================

function renderCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartSubtotal =
        document.getElementById("cart-subtotal");

    if (!cartItems || !cartSubtotal) return;

    const cart = getCart();

    let subtotal = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your shopping bag is empty.</p>';

        cartSubtotal.textContent = "Rs. 0";

        updateBagCount();

        return;

    }


    cart.forEach(function (item, index) {

        const price = Number(item.price) || 0;

        const quantity = Number(item.quantity) || 1;

        subtotal += price * quantity;


        const product = document.createElement("div");

        product.className = "cart-product";


        const name = document.createElement("h4");

        name.textContent =
            item.name || "AYVEX Product";


        const priceText = document.createElement("p");

        priceText.textContent =
            "Rs. " + price.toLocaleString("en-PK");


        const quantityText = document.createElement("p");

        quantityText.textContent =
            "Quantity: " + quantity;


        const removeButton =
            document.createElement("button");

        removeButton.textContent = "Remove";


        removeButton.addEventListener("click", function () {

            removeCartItem(index);

        });


        product.appendChild(name);

        product.appendChild(priceText);

        product.appendChild(quantityText);

        product.appendChild(removeButton);

        cartItems.appendChild(product);

    });


    cartSubtotal.textContent =
        "Rs. " + subtotal.toLocaleString("en-PK");

    updateBagCount();

}


// =====================================
// REMOVE CART ITEM
// =====================================

function removeCartItem(index) {

    const cart = getCart();

    cart.splice(index, 1);

    localStorage.setItem(
        "ayvexCart",
        JSON.stringify(cart)
    );

    renderCart();

}


// =====================================
// SYNC CART BETWEEN PAGES
// =====================================

updateBagCount();

window.addEventListener("storage", function () {

    updateBagCount();

    if (cartSidebar?.classList.contains("active")) {

        renderCart();

    }

});


// =====================================
// CHECKOUT
// =====================================

const checkoutButton =
    document.getElementById("checkout-btn");

checkoutButton?.addEventListener("click", function () {

    const cart = getCart();

    if (cart.length === 0) {

        alert("Your shopping bag is empty.");

        return;

    }

    window.location.href = "checkout.html";

});


// =====================================
// ESCAPE KEY
// =====================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeCart();

        searchBox?.classList.remove("active");

        mainNav?.classList.remove("show");

    }

});
