
// ==========================================
// AYVEX - ALL PRODUCTS
// ==========================================

const products = [

    { id: 1, name: "Royal Black", category: "men", description: "Classic black luxury watch", price: 18500, image: "Polaris Date" },

    { id: 2, name: "Rose Elegance", category: "men", description: "Elegant rose gold design", price: 14500, image: "https://images.hbjo-online.com/webp/images/all/tudor-m2840d1a0-0001.jpg" },

    { id: 3, name: "Junior Star", category: "kids", description: "Stylish everyday kids watch", price: 4500, image: "https://img.drz.lazcdn.com/collect/sg/p/82b9a744cb1daa6ecacd7d605d24568d.jpg_200x200q80.avif" },

    { id: 4, name: "Silver Crown", category: "men", description: "Premium Golden finish", price: 22000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIWW0OnoN4rOWlEhR8MSmZ_YKSR81p0kdsO2jJOIIyyw&s=10" },

    { id: 5, name: "Golden Charm", category: "women", description: "Beautiful golden finish", price: 16500, image: "https://th.bing.com/th/id/OIF.4jRO9SUfQoJIx86kPrTrZA?w=292&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 6, name: "Little Explorer", category: "kids", description: "Comfortable kids watch", price: 3800, image: "https://img.drz.lazcdn.com/static/pk/p/c8240b5df77c9e19e0550e3d0bfef72b.jpg_200x200q80.avif" },

    { id: 7, name: "Midnight Steel", category: "men", description: "Modern stainless steel", price: 19500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB2WXMkC_6v7B5LW-MnhAc--VyCzMtuys01Z81oSUTog&s=10" },

    { id: 8, name: "Pearl Rose", category: "women", description: "Elegant pearl dial", price: 17500, image: "https://th.bing.com/th?id=OIF.ercR8%2bHO2Y14V5qDQk4YiA&w=129&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 9, name: "Blue Racer", category: "kids", description: "Sporty blue kids watch", price: 4200, image: "https://img.drz.lazcdn.com/g/kf/Seeee3bfb66b94c549410a5f82908b30ch.jpg_200x200q80.avif" },

    { id: 10, name: "Executive Gold", category: "men", description: "Premium gold-tone watch", price: 28500, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvicowO-ct0EWUt5sRGhHhZvC8fa49veTv1hSSvyCtjg&s=10" },

    { id: 11, name: "Crystal Lady", category: "women", description: "Refined crystal details", price: 19000, image: "https://th.bing.com/th/id/OIP.mRKgPB8D8enUhdqk9bpzOwHaHa?w=205&h=204&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 12, name: "Ben 10", category: "kids", description: "Simple classic design", price: 3500, image: "https://img.drz.lazcdn.com/g/kf/Sa36fbf68917c4477a4e8c980ec886246b.jpg_200x200q80.avif" },

    { id: 13, name: "Urban Black", category: "men", description: "Contemporary black dial", price: 16000, image: "urban black 1890" },

    { id: 14, name: "Luna Silver", category: "women", description: "Minimal silver elegance", price: 13500, image: "https://th.bing.com/th/id/OIP.lfNtvfLgFHyJXoA_p2Uk8AHaOB?w=132&h=194&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 15, name: "Titanium Edge", category: "men", description: "Strong modern appearance", price: 31000, image: "Titan Watch" },

    { id: 16, name: "Diamond Touch", category: "women", description: "Luxury-inspired dial", price: 24500, image: "https://th.bing.com/th/id/OIP.GhfnCt2_V8DPgwGEerDJ0AHaJ4?w=146&h=194&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 17, name: "Sport Junior", category: "kids", description: "Sporty everyday style", price: 4900, image: "https://img.drz.lazcdn.com/static/pk/p/11055f9a5bc2249fd2c1edf6b4649413.jpg_200x200q80.avif" },

    { id: 18, name: "Heritage Brown", category: "men", description: "Classic brown strap", price: 17500, image: "Heritage Brown" },

    { id: 19, name: "Rose Petal", category: "women", description: "Soft rose gold finish", price: 15500, image: "https://th.bing.com/th?id=OIF.5LMNJtq0G2%2bEsC07MnJ7PQ&w=219&h=218&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 20, name: "Royal Chrono", category: "men", description: "Chronograph-inspired style", price: 27000, image: "Royal Chrono" },

    { id: 21, name: "Golden Pearl", category: "women", description: "Elegant golden bracelet", price: 21000, image: "https://th.bing.com/th/id/OIF.sdlNgSdKKZuxpVY6GeHX5A?w=176&h=180&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 22, name: "Adventure Kid", category: "kids", description: "Fun colourful design", price: 3900, image: "https://img.drz.lazcdn.com/static/pk/p/7421461180a9782dd3cc1d8d55058f41.png_200x200q80.avif" },

    { id: 23, name: "Classic Silver", category: "men", description: "Timeless silver design", price: 20000, image: "Classic Silver" },

    { id: 24, name: "Elegant White", category: "women", description: "Clean white dial", price: 14500, image: "https://th.bing.com/th?q=Women%27s+Casual+Watches&w=120&h=120&c=1&rs=1&qlt=70&r=0&o=7&cb=1&pid=InlineBlock&rm=3&mkt=en-WW&cc=PK&setlang=en&adlt=moderate&t=1&mw=247" },

    { id: 25, name: "Black Panther", category: "men", description: "Bold black luxury design", price: 29500, image: "Classic Silver 8999" },

    { id: 26, name: "Velvet Gold", category: "women", description: "Premium gold-tone finish", price: 23000, image: "https://th.bing.com/th/id/OIP.IjEA6fNl-PG9w2OvdLE-JwHaHa?w=200&h=200&c=7&r=0&o=7&pid=1.7&rm=3" },

    { id: 27, name: "Junior Digital", category: "kids", description: "Digital display kids watch", price: 5200, image: "https://img.drz.lazcdn.com/g/kf/Sa36fbf68917c4477a4e8c980ec886246b.jpg_200x200q80.avif" },

    { id: 28, name: "Aura Watch", category: "men", description: "Blue dial luxury style", price: 25000, image: "AURA WATCH" },

    { id: 29, name: "Classic Rose", category: "women", description: "Classic rose gold design", price: 18000, image: "https://tse2.mm.bing.net/th/id/OIP.88GXQHu4AOn9NbMP-U0uXQHaFo?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },

    { id: 30, name: "Royal Sport", category: "men", description: "Sporty premium watch", price: 22500, image: "zumanic" }

];


// ==========================================
// ELEMENTS
// ==========================================

const grid = document.getElementById("products-grid");
const count = document.getElementById("products-count");
const sortSelect = document.getElementById("price-sort");
const categoryButtons = document.querySelectorAll(".category-btn");

// Unique names to avoid conflict with script.js
const productsSearchInput = document.getElementById("search-input");
const productsSearchSubmit = document.getElementById("search-submit");

let currentCategory = "all";
let currentSearch = "";


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function renderProducts() {

    if (!grid) {
        console.error("Products grid not found!");
        return;
    }

    let visibleProducts = [...products];

    // CATEGORY FILTER
    if (currentCategory !== "all") {

        visibleProducts = visibleProducts.filter(
            product => product.category === currentCategory
        );

    }

    // SEARCH FILTER
    if (currentSearch.trim() !== "") {

        const searchText = currentSearch.toLowerCase().trim();

        visibleProducts = visibleProducts.filter(product => {

            const name = product.name.toLowerCase();
            const category = product.category.toLowerCase();
            const description = product.description.toLowerCase();
            const price = String(product.price);

            return (
                name.includes(searchText) ||
                category.includes(searchText) ||
                description.includes(searchText) ||
                price.includes(searchText)
            );

        });

    }

    // PRICE LOW TO HIGH
    if (sortSelect?.value === "low") {

        visibleProducts.sort((a, b) => a.price - b.price);

    }

    // PRICE HIGH TO LOW
    if (sortSelect?.value === "high") {

        visibleProducts.sort((a, b) => b.price - a.price);

    }

    // CLEAR PRODUCTS
    grid.innerHTML = "";

    // NO PRODUCTS FOUND
    if (visibleProducts.length === 0) {

        grid.innerHTML = `
            <div class="no-products">
                <h3>No Watches Found</h3>
                <p>Try searching with another product name.</p>
            </div>
        `;

    } else {

        visibleProducts.forEach(product => {

            const card = document.createElement("div");
            card.className = "product-card";

            card.innerHTML = `
                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="this.onerror=null; this.src='https://placehold.co/500x500/f5f5f5/222?text=AYVEX+WATCH';"
                    >
                </div>

                <span class="product-category">${product.category}</span>

                <h3 class="product-name">${product.name}</h3>

                <p class="product-description">${product.description}</p>

                <p class="product-price">
                    Rs. ${product.price.toLocaleString("en-PK")}
                </p>

                <div class="product-actions">

                    <button class="add-cart-btn" data-add="${product.id}">
                        ADD TO CART
                    </button>

                    <button class="buy-now-btn" data-buy="${product.id}">
                        BUY NOW
                    </button>

                </div>
            `;

            grid.appendChild(card);

        });

    }

    // PRODUCT COUNT
    if (count) {

        count.textContent = `Showing ${visibleProducts.length} watches`;

    }

}


// ==========================================
// CATEGORY FILTER
// ==========================================

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory = this.dataset.category || "all";

        renderProducts();

    });

});


// ==========================================
// PRICE SORT
// ==========================================

sortSelect?.addEventListener("change", renderProducts);


// ==========================================
// SEARCH AS YOU TYPE
// ==========================================

productsSearchInput?.addEventListener("input", function () {

    currentSearch = this.value;

    renderProducts();

});


// ==========================================
// SEARCH BUTTON
// ==========================================

productsSearchSubmit?.addEventListener("click", function () {

    if (!productsSearchInput) return;

    currentSearch = productsSearchInput.value;

    renderProducts();

});


// ==========================================
// SEARCH WITH ENTER
// ==========================================

productsSearchInput?.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        currentSearch = this.value;

        renderProducts();

    }

});


// ==========================================
// ADD TO CART + BUY NOW
// ==========================================

if (grid) {

    grid.addEventListener("click", function (event) {

        const addButton = event.target.closest("[data-add]");
        const buyButton = event.target.closest("[data-buy]");

        // ADD TO CART
        if (addButton) {

            const product = products.find(
                item => item.id === Number(addButton.dataset.add)
            );

            if (product) {

                addProductToCart(product);

            }

            return;

        }

        // BUY NOW
        if (buyButton) {

            const product = products.find(
                item => item.id === Number(buyButton.dataset.buy)
            );

            if (product) {

                const checkoutURL = new URL(
                    "order.html",
                    window.location.href
                );

                checkoutURL.searchParams.set("product", product.name);
                checkoutURL.searchParams.set("price", product.price);
                checkoutURL.searchParams.set("image", product.image);

                const targetURL =
                    checkoutURL.pathname + checkoutURL.search;

                // FIREBASE LOGIN PROTECTION
                if (
                    typeof window.ayvexHandleProtectedAction === "function"
                ) {

                    window.ayvexHandleProtectedAction(targetURL);

                } else {

                    window.location.href =
                        `login.html?returnTo=${encodeURIComponent(targetURL)}`;

                }

            }

        }

    });

}


// ==========================================
// ADD TO CART
// ==========================================

function addProductToCart(product) {

    let cart = [];

    try {

        cart = JSON.parse(localStorage.getItem("ayvexCart")) || [];

    } catch (error) {

        cart = [];

    }

    const existingProduct = cart.find(
        item => Number(item.id) === Number(product.id)
    );

    if (existingProduct) {

        existingProduct.quantity =
            (Number(existingProduct.quantity) || 1) + 1;

        existingProduct.image = product.image;
        existingProduct.price = product.price;
        existingProduct.name = product.name;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1

        });

    }

    localStorage.setItem("ayvexCart", JSON.stringify(cart));

    updateBagCount();

    document.querySelector(".bag-icon")?.click();

}


// ==========================================
// UPDATE BAG COUNT
// ==========================================

function updateBagCount() {

    let cart = [];

    try {

        cart = JSON.parse(localStorage.getItem("ayvexCart")) || [];

    } catch (error) {

        cart = [];

    }

    const total = cart.reduce(

        (sum, item) => sum + (Number(item.quantity) || 1),

        0

    );

    document.querySelectorAll(".bag-count").forEach(element => {

        element.textContent = total;

    });

}


// ==========================================
// INITIAL DISPLAY
// ==========================================

renderProducts();

updateBagCount();
