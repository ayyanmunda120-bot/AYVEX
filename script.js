
// =============================================
// AYVEX COMPLETE WEBSITE JAVASCRIPT
// Original Features + Bug Fixes
// =============================================


// ================= WEBSITE PATH =================

const SITE_BASE = "/AYVEX/";

function getSiteURL(page) {
    return new URL(page, window.location.origin + SITE_BASE).href;
}


// ================= MOBILE NAVBAR =================

const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');

if (menuBtn && mainNav) {

    menuBtn.addEventListener('click', () => {

        const opened = mainNav.classList.toggle('show');

        menuBtn.setAttribute('aria-expanded', String(opened));
        menuBtn.setAttribute('aria-label', opened ? 'Close menu' : 'Open menu');

        menuBtn.innerHTML = opened
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-list"></i>';

    });

    mainNav.querySelectorAll('.nav-link').forEach(link => {

        link.addEventListener('click', () => {

            mainNav.classList.remove('show');

            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Open menu');

            menuBtn.innerHTML = '<i class="bi bi-list"></i>';

        });

    });

}


// ================= SEARCH =================

const searchBtn = document.getElementById('search-btn');
const searchBox = document.getElementById('search-box');
const searchInput = document.getElementById('search-input');
const searchSubmit = document.getElementById('search-submit');

searchBtn?.addEventListener('click', () => {

    searchBox?.classList.toggle('show');

    if (searchBox?.classList.contains('show')) {
        searchInput?.focus();
    }

});

function submitAyvexSearch() {

    const term = searchInput?.value.trim();

    if (term) {

        window.location.href =
            getSiteURL('index.html') + '?search=' + encodeURIComponent(term);

    } else {

        searchInput?.focus();

    }

}

searchSubmit?.addEventListener('click', submitAyvexSearch);

searchInput?.addEventListener('keydown', event => {

    if (event.key === 'Enter') {
        event.preventDefault();
        submitAyvexSearch();
    }

});


// ================= IMAGE SLIDER =================

const slides = [...document.querySelectorAll('.watch-slide')];
const dots = [...document.querySelectorAll('.slider-dots .dot')];

const nextButton = document.getElementById('next');
const prevButton = document.getElementById('prev');

let currentSlide = 0;
let sliderTimer;

function showSlide(index) {

    if (!slides.length) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });

}

function startSlider() {

    clearInterval(sliderTimer);

    if (slides.length > 1) {

        sliderTimer = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);

    }

}

nextButton?.addEventListener('click', () => {

    showSlide(currentSlide + 1);
    startSlider();

});

prevButton?.addEventListener('click', () => {

    showSlide(currentSlide - 1);
    startSlider();

});

dots.forEach((dot, i) => {

    dot.addEventListener('click', () => {

        showSlide(i);
        startSlider();

    });

});

if (slides.length) {

    showSlide(0);
    startSlider();

}


// ================= SHOPPING BAG SIDEBAR =================

const bagButton = document.querySelector('.bag-icon');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartButton = document.getElementById('close-cart');

function openCart() {

    cartSidebar?.classList.add('active');
    cartOverlay?.classList.add('active');

    document.body.style.overflow = 'hidden';

}

function closeCart() {

    cartSidebar?.classList.remove('active');
    cartOverlay?.classList.remove('active');

    document.body.style.overflow = '';

}

bagButton?.addEventListener('click', () => {

    renderAyvexCart();
    openCart();

});

closeCartButton?.addEventListener('click', closeCart);
cartOverlay?.addEventListener('click', closeCart);


// ================= CART ELEMENTS =================

const cartItems = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');
const checkoutBtn = document.getElementById('checkout-btn');


// ================= GET CART =================

function getAyvexCart() {

    try {

        const savedCart = JSON.parse(
            localStorage.getItem('ayvexCart')
        );

        return Array.isArray(savedCart) ? savedCart : [];

    } catch {

        return [];

    }

}


// ================= SAVE CART =================

function saveAyvexCart(cart) {

    localStorage.setItem('ayvexCart', JSON.stringify(cart));

    renderAyvexCart();

}


// ================= UPDATE BAG COUNT =================

function updateBagCount() {

    const cart = getAyvexCart();

    const total = cart.reduce((sum, item) => {
        return sum + (Number(item.quantity) || 1);
    }, 0);

    document.querySelectorAll('.bag-count').forEach(element => {
        element.textContent = total;
    });

}


// ================= ADD PRODUCT TO CART =================

function addProductToCart(product) {

    const cart = getAyvexCart();

    const existingProduct = cart.find(item => {
        return String(item.id) === String(product.id);
    });

    if (existingProduct) {

        existingProduct.name = product.name;
        existingProduct.price = Number(product.price);
        existingProduct.image = product.image;

        existingProduct.quantity =
            (Number(existingProduct.quantity) || 1) + 1;

    } else {

        cart.push({
            id: String(product.id),
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });

    }

    saveAyvexCart(cart);
    openCart();

}


// ================= DISPLAY CART ITEMS =================

function renderAyvexCart() {

    if (!cartItems) {
        updateBagCount();
        return;
    }

    const cart = getAyvexCart();

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping bag is empty.
            </p>
        `;

        if (cartSubtotal) {
            cartSubtotal.textContent = 'Rs. 0';
        }

        updateBagCount();
        return;

    }

    let subtotal = 0;

    cartItems.innerHTML = cart.map(item => {

        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;

        subtotal += price * quantity;

        return `

            <div class="cart-product" data-id="${item.id}">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.onerror=null; this.src='https://placehold.co/100x100/f5f5f5/222?text=AYVEX';"
                >

                <div class="cart-product-info">

                    <h4>${item.name}</h4>

                    <p>
                        Rs. ${price.toLocaleString('en-PK')}
                    </p>

                    <div class="cart-quantity">

                        <button
                            type="button"
                            class="quantity-minus"
                            data-id="${item.id}">
                            −
                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            class="quantity-plus"
                            data-id="${item.id}">
                            +
                        </button>

                    </div>

                </div>

                <button
                    type="button"
                    class="remove-cart-item"
                    data-remove="${item.id}"
                    aria-label="Remove product">

                    <i class="bi bi-trash"></i>

                </button>

            </div>

        `;

    }).join('');

    if (cartSubtotal) {

        cartSubtotal.textContent =
            'Rs. ' + subtotal.toLocaleString('en-PK');

    }

    updateBagCount();

}


// ================= QUANTITY AND REMOVE =================

cartItems?.addEventListener('click', event => {

    const minus = event.target.closest('.quantity-minus');
    const plus = event.target.closest('.quantity-plus');
    const remove = event.target.closest('.remove-cart-item');

    const id = minus?.dataset.id ||
               plus?.dataset.id ||
               remove?.dataset.remove;

    if (!id) return;

    let cart = getAyvexCart();

    const product = cart.find(item => {
        return String(item.id) === String(id);
    });

    if (remove) {

        cart = cart.filter(item => {
            return String(item.id) !== String(id);
        });

    } else if (product && minus) {

        product.quantity = (Number(product.quantity) || 1) - 1;

        if (product.quantity <= 0) {

            cart = cart.filter(item => {
                return String(item.id) !== String(id);
            });

        }

    } else if (product && plus) {

        product.quantity = (Number(product.quantity) || 1) + 1;

    }

    saveAyvexCart(cart);

});


// ================= PROTECTED ACTION =================

async function openProtectedAction(targetURL) {

    const safeURL = new URL(targetURL, window.location.href);

    if (safeURL.origin !== window.location.origin) {
        console.error('AYVEX: Invalid redirect URL.');
        return;
    }

    if (window.ayvexAuthReady) {
        await window.ayvexAuthReady;
    }

    if (typeof window.ayvexHandleProtectedAction === 'function') {

        window.ayvexHandleProtectedAction(safeURL.href);

    } else {

        const loginURL = new URL('login.html', window.location.origin + SITE_BASE);

        loginURL.searchParams.set('returnTo', safeURL.href);

        window.location.href = loginURL.href;

    }

}


// ================= CHECKOUT =================

checkoutBtn?.addEventListener('click', () => {

    const cart = getAyvexCart();

    if (cart.length === 0) {
        alert('Your shopping bag is empty.');
        return;
    }

    // Current order page supports one product
    const product = cart[0];

    const checkoutURL = new URL(
        'order.html',
        window.location.origin + SITE_BASE
    );

    checkoutURL.searchParams.set('product', product.name);
    checkoutURL.searchParams.set('price', product.price);
    checkoutURL.searchParams.set('image', product.image);
    checkoutURL.searchParams.set('id', product.id);

    openProtectedAction(checkoutURL.href);

});


// ================= PRODUCT INFORMATION READER =================

function getProductInformation(button) {

    const card = button.closest('.trending-card');

    if (!card) return null;

    const cartButton = card.querySelector('.trending-cart-btn');

    const imageElement = card.querySelector('.trending-image img');

    const headings = card.querySelectorAll('.trending-info h3');

    // Product name
    const name =
        button.dataset.name ||
        headings[0]?.textContent.trim() ||
        cartButton?.dataset.name ||
        '';

    // Product price
    let priceText =
        button.dataset.price ||
        headings[1]?.textContent ||
        cartButton?.dataset.price ||
        '';

    if (Number(String(priceText).replace(/[^\d]/g, '')) <= 0) {
        priceText = headings[1]?.textContent || '';
    }

    const price = Number(
        String(priceText).replace(/[^\d]/g, '')
    );

    // Product image
    const image =
        imageElement?.currentSrc ||
        imageElement?.src ||
        button.dataset.image ||
        cartButton?.dataset.image ||
        '';

    // Buy Now can use sibling Add to Cart ID
    const id =
        button.dataset.id ||
        cartButton?.dataset.id ||
        card.dataset.id ||
        '';

    if (
        !id ||
        !name ||
        !image ||
        !Number.isFinite(price) ||
        price <= 0
    ) {

        console.error('Product information missing:', {
            id,
            name,
            price,
            image
        });

        alert('Product information is incomplete. Please check this product.');
        return null;

    }

    return {
        id: String(id),
        name: name.trim(),
        price,
        image
    };

}


// ================= ADD TO CART BUTTONS =================

document.querySelectorAll('.trending-cart-btn').forEach(button => {

    button.addEventListener('click', function(event) {

        event.preventDefault();

        const product = getProductInformation(this);

        if (!product) return;

        addProductToCart(product);

    });

});


// ================= BUY NOW BUTTONS =================

document.querySelectorAll('.trending-buy-btn').forEach(button => {

    button.addEventListener('click', async function(event) {

        event.preventDefault();

        const product = getProductInformation(this);

        if (!product) return;

        const checkoutURL = new URL(
            'order.html',
            window.location.origin + SITE_BASE
        );

        checkoutURL.searchParams.set('product', product.name);
        checkoutURL.searchParams.set('price', product.price);
        checkoutURL.searchParams.set('image', product.image);
        checkoutURL.searchParams.set('id', product.id);

        await openProtectedAction(checkoutURL.href);

    });

});


// ================= INITIAL CART DISPLAY =================

renderAyvexCart();
updateBagCount();


// ================= ESCAPE KEY =================

document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

        closeCart();

        searchBox?.classList.remove('show');
        mainNav?.classList.remove('show');

        if (menuBtn) {

            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Open menu');

            menuBtn.innerHTML = '<i class="bi bi-list"></i>';

        }

    }

});


// ================= SERVICE WORKER =================

if ('serviceWorker' in navigator) {

    window.addEventListener('load', () => {

        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('AYVEX App Ready'))
            .catch(error => console.log('Service Worker Error:', error));

    });

}
