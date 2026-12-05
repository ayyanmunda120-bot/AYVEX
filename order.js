
// =====================================
// AYVEX ORDER / CHECKOUT JAVASCRIPT
// =====================================


// =====================================
// 1. GET PRODUCT DETAILS FROM URL
// =====================================

const params = new URLSearchParams(window.location.search);

const productName = params.get("product") || "AYVEX Luxury Watch";

const productPrice = Math.max(
    0,
    Number(params.get("price")) || 0
);

const productId = params.get("id") || "";

const imageParam = params.get("image") || "images/order-watch.jpg";

const productImage = new URL(
    imageParam,
    window.location.href
).href;

const formattedPrice =
    "Rs. " + productPrice.toLocaleString("en-PK");


// =====================================
// 2. PAGE ELEMENTS
// =====================================

const productNameElement = document.getElementById("product-name");
const productPriceElement = document.getElementById("product-price");
const totalPriceElement = document.getElementById("total-price");
const productImageElement = document.getElementById("product-image");

const orderForm = document.getElementById("order-form");

const formSection = document.getElementById("order-form-section");
const successSection = document.getElementById("success-section");

const whatsappButton = document.getElementById("whatsapp-btn");


// =====================================
// 3. DISPLAY PRODUCT DETAILS
// =====================================

if (productNameElement) {
    productNameElement.textContent = productName;
}

if (productPriceElement) {
    productPriceElement.textContent = formattedPrice;
}

if (totalPriceElement) {
    totalPriceElement.textContent = formattedPrice;
}

if (productImageElement) {
    productImageElement.src = productImage;
}


// =====================================
// 4. ORDER INFORMATION
// =====================================

let confirmedOrder = null;


// =====================================
// 5. ORDER FORM SUBMISSION
// =====================================

orderForm?.addEventListener("submit", function (event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customer-name")?.value.trim() || "";

    const customerPhone =
        document.getElementById("customer-phone")?.value.trim() || "";

    const province =
        document.getElementById("province")?.value || "";

    const city =
        document.getElementById("city")?.value.trim() || "";

    const area =
        document.getElementById("area")?.value.trim() || "";

    const address =
        document.getElementById("address")?.value.trim() || "";

    const postal =
        document.getElementById("postal-code")?.value.trim() || "";

    const payment =
        document.getElementById("payment-method")?.value || "";

    // Validate required fields
    if (
        !customerName ||
        !customerPhone ||
        !province ||
        !city ||
        !area ||
        !address ||
        !payment
    ) {

        alert("Please complete all required fields.");
        return;

    }

    if (productPrice <= 0) {

        alert("Product price is missing. Please select the product again.");
        return;

    }


    // =====================================
    // SAVE ORDER DETAILS
    // =====================================

    confirmedOrder = {

        productId,
        productName,
        productPrice,
        productImage,

        customerName,
        customerPhone,
        province,
        city,
        area,
        address,
        postal,
        payment,

        date: new Date().toLocaleString("en-PK")

    };


    // =====================================
    // FILL ORDER RECEIPT
    // =====================================

    const receiptFields = {

        "receipt-date": confirmedOrder.date,

        "receipt-product-name": productName,
        "receipt-product-price": formattedPrice,

        "receipt-name": customerName,
        "receipt-phone": customerPhone,
        "receipt-province": province,
        "receipt-city": city,
        "receipt-area": area,
        "receipt-address": address,

        "receipt-postal": postal || "Not provided",

        "receipt-payment": payment,
        "receipt-total": formattedPrice

    };

    Object.entries(receiptFields).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }

    });


    // Receipt image
    const receiptImage = document.getElementById("receipt-image");

    if (receiptImage) {
        receiptImage.src = productImage;
    }


    // =====================================
    // SHOW SUCCESS SECTION
    // =====================================

    if (formSection) {
        formSection.hidden = true;
    }

    if (successSection) {
        successSection.hidden = false;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// 6. WHATSAPP ORDER
// =====================================

whatsappButton?.addEventListener("click", function () {

    if (!confirmedOrder) {

        alert("Please confirm your order first.");
        return;

    }

    const order = confirmedOrder;


    // =====================================
    // WHATSAPP MESSAGE
    // =====================================

    const message = `
*AYVEX - NEW ORDER*

*ORDER DETAILS*

Product: ${order.productName}
Product ID: ${order.productId || "Not provided"}
Price: Rs. ${order.productPrice.toLocaleString("en-PK")}

*CUSTOMER DETAILS*

Name: ${order.customerName}
Phone: ${order.customerPhone}

Province: ${order.province}
City: ${order.city}
Area: ${order.area}

Address: ${order.address}
Postal Code: ${order.postal || "Not provided"}

Payment Method: ${order.payment}

Order Date: ${order.date}

*Thank you for choosing AYVEX.*
Luxury Style. Timeless Elegance.
    `;


    // =====================================
    // WHATSAPP NUMBER
    // =====================================

    // Country code + number, without plus sign
    const whatsappNumber = "923278220925";

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


// =====================================
// 7. PRODUCT IMAGE FALLBACK
// =====================================

function setupImageFallback(imageId) {

    const image = document.getElementById(imageId);

    if (!image) return;

    image.addEventListener("error", function () {

        this.onerror = null;

        this.src =
            "https://placehold.co/500x500/f2f2f2/333333?text=AYVEX+WATCH";

    });

}

setupImageFallback("product-image");
setupImageFallback("receipt-image");


// =====================================
// 8. CONSOLE MESSAGE
// =====================================

console.log("AYVEX Checkout System Loaded");
