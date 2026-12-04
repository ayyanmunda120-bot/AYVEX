
// =====================================
// GET PRODUCT DETAILS FROM URL
// =====================================

const params = new URLSearchParams(window.location.search);

const productName = params.get("product") || "AYVEX Luxury Watch";
const productPrice = Number(params.get("price")) || 0;
const productImage = params.get("image") || "images/order-watch.jpg";

const formattedPrice = "Rs. " + productPrice.toLocaleString("en-PK");

document.getElementById("product-name").textContent = productName;
document.getElementById("product-price").textContent = formattedPrice;
document.getElementById("total-price").textContent = formattedPrice;

document.getElementById("product-image").src = productImage;


// =====================================
// ORDER FORM
// =====================================

const orderForm = document.getElementById("order-form");

const formSection = document.getElementById("order-form-section");
const successSection = document.getElementById("success-section");

let confirmedOrder = null;

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const customerName = document.getElementById("customer-name").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const province = document.getElementById("province").value;
    const city = document.getElementById("city").value.trim();
    const area = document.getElementById("area").value.trim();
    const address = document.getElementById("address").value.trim();
    const postal = document.getElementById("postal-code").value.trim();
    const payment = document.getElementById("payment-method").value;

    if (!customerName || !customerPhone || !province || !city || !area || !address) {
        alert("Please complete all required fields.");
        return;
    }

    // Save confirmed order details
    confirmedOrder = {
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
        date: new Date().toLocaleString()
    };

    // Fill receipt
    document.getElementById("receipt-date").textContent = confirmedOrder.date;

    document.getElementById("receipt-product-name").textContent = productName;
    document.getElementById("receipt-product-price").textContent = formattedPrice;
    document.getElementById("receipt-image").src = productImage;

    document.getElementById("receipt-name").textContent = customerName;
    document.getElementById("receipt-phone").textContent = customerPhone;
    document.getElementById("receipt-province").textContent = province;
    document.getElementById("receipt-city").textContent = city;
    document.getElementById("receipt-area").textContent = area;
    document.getElementById("receipt-address").textContent = address;
    document.getElementById("receipt-postal").textContent = postal || "Not provided";
    document.getElementById("receipt-payment").textContent = payment;
    document.getElementById("receipt-total").textContent = formattedPrice;

    // Show confirmation screen
    formSection.hidden = true;
    successSection.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// WHATSAPP ORDER BUTTON
// =====================================

document.getElementById("whatsapp-btn").addEventListener("click", function () {

    if (!confirmedOrder) {
        alert("Please confirm your order first.");
        return;
    }

    const order = confirmedOrder;

    const message = `
*AYVEX - NEW ORDER*

*ORDER CONFIRMED*

Product: ${order.productName}
Price: ${"Rs. " + order.productPrice.toLocaleString("en-PK")}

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

    // Replace with your own WhatsApp number.
    // Use country code without + or spaces.
    const whatsappNumber = "+923278220925";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


// =====================================
// PRODUCT IMAGE FALLBACK
// =====================================

document.getElementById("product-image").addEventListener("error", function () {
    this.src = "https://placehold.co/500x500/f2f2f2/333333?text=AYVEX+WATCH";
});

document.getElementById("receipt-image").addEventListener("error", function () {
    this.src = "https://placehold.co/500x500/f2f2f2/333333?text=AYVEX+WATCH";
});
