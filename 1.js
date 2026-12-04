
document.addEventListener("DOMContentLoaded", function () {

    // ================= BOOK OPEN / CLOSE =================

    const book = document.getElementById("book");
    const bookHint = document.getElementById("book-hint");

    book.addEventListener("click", function () {

        book.classList.toggle("open");

        if (book.classList.contains("open")) {
            bookHint.innerHTML = "Click the book cover area to close";
        } else {
            bookHint.innerHTML = "Click the warranty book to open";
        }

    });


    // ================= CLAIM FORM OPEN =================

    const modal = document.getElementById("form-modal");
    const openForm = document.getElementById("open-form");
    const closeForm = document.getElementById("close-form");

    openForm.addEventListener("click", function () {

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

    });


    function closeModal() {

        modal.classList.remove("active");
        document.body.style.overflow = "";

    }

    closeForm.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {

        if (e.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {
            closeModal();
        }

    });


    // ================= PURCHASE DATE =================

    const dateInput = document.getElementById("purchase-date");

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.max = localToday;


    // ================= FORM SUBMISSION =================

    const form = document.getElementById("warranty-form");
    const errorBox = document.getElementById("form-error");

    const formContent = document.getElementById("form-content");
    const receipt = document.getElementById("receipt");

    const receiptDetails = document.getElementById("receipt-details");

    let whatsappMessage = "";


    form.addEventListener("submit", function (e) {

        e.preventDefault();

        errorBox.textContent = "";

        const data = new FormData(form);

        const name = data.get("name").trim();
        const email = data.get("email").trim();
        const phone = data.get("phone").trim();
        const brand = data.get("brand");
        const model = data.get("model").trim();
        const price = Number(data.get("price"));
        const date = data.get("date");
        const shipping = data.get("shipping").trim();
        const claimType = data.get("claimType");
        const issue = data.get("issue").trim();

        const card = data.get("card");
        const watch = data.get("watch");


        // PRICE

        if (price <= 5000) {

            errorBox.textContent =
                "Warranty is available only for watches priced above Rs. 5,000.";

            return;
        }


        // BRAND

        if (brand === "Local Brand") {

            errorBox.textContent =
                "Local brands are not included in AYVEX warranty eligibility.";

            return;
        }


        // PURCHASE DATE

        const purchase = new Date(date + "T00:00:00");
        const minimumDate = new Date("2026-01-01T00:00:00");
        const currentDate = new Date();

        if (
            purchase < minimumDate ||
            purchase > currentDate
        ) {

            errorBox.textContent =
                "Purchase date must be from 2026 onwards and cannot be a future date.";

            return;
        }


        // SHIPPING ID

        if (shipping.length < 3) {

            errorBox.textContent =
                "A valid Shipping ID is required.";

            return;
        }


        // IMAGES

        if (!card || !watch || card.size === 0 || watch.size === 0) {

            errorBox.textContent =
                "Please upload both warranty card and watch pictures.";

            return;
        }

        if (
            !card.type.startsWith("image/") ||
            !watch.type.startsWith("image/")
        ) {

            errorBox.textContent =
                "Please upload valid image files.";

            return;
        }


        // PHONE

        if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {

            errorBox.textContent =
                "Please enter a valid phone number.";

            return;
        }


        // GENERATE RECEIPT

        const claimID = "AYV-" + Date.now().toString().slice(-9);

        const details = [
            ["Claim ID", claimID],
            ["Customer Name", name],
            ["Email", email],
            ["Phone", phone],
            ["Watch Brand", brand],
            ["Watch Model", model],
            ["Watch Price", "Rs. " + price.toLocaleString("en-PK")],
            ["Purchase Date", date],
            ["Shipping ID", shipping],
            ["Claim Type", claimType],
            ["Issue", issue]
        ];


        receiptDetails.innerHTML = details.map(function (item) {

            return `
                <div class="receipt-row">
                    <span>${escapeHTML(item[0])}</span>
                    <strong>${escapeHTML(item[1])}</strong>
                </div>
            `;

        }).join("");


        // WHATSAPP MESSAGE

        whatsappMessage =
            "AYVEX WARRANTY CLAIM\n\n" +
            "Claim ID: " + claimID + "\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "Brand: " + brand + "\n" +
            "Watch Model: " + model + "\n" +
            "Price: Rs. " + price + "\n" +
            "Purchase Date: " + date + "\n" +
            "Shipping ID: " + shipping + "\n" +
            "Claim Type: " + claimType + "\n" +
            "Issue: " + issue;


        // SHOW RECEIPT

        formContent.style.display = "none";
        receipt.classList.add("show");

        document.querySelector(".form-container").scrollTop = 0;

    });


    // ================= SAFE TEXT =================

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (char) {

            const map = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return map[char];

        });

    }


    // ================= WHATSAPP =================

    document.getElementById("whatsapp-btn")
        .addEventListener("click", function () {

            // Replace with your real WhatsApp number.
            // Example Pakistan format: 923001234567

            const whatsappNumber = "923XXXXXXXXX";

            const link =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(whatsappMessage);

            window.open(link, "_blank");

        });


    // ================= PRINT RECEIPT =================

    document.getElementById("print-btn")
        .addEventListener("click", function () {

            window.print();

        });

});
