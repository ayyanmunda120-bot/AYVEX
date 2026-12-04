
document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("repair-modal");
    const openButton = document.getElementById("open-repair-form");
    const closeButton = document.getElementById("close-repair");

    const form = document.getElementById("repair-form");
    const errorBox = document.getElementById("repair-error");

    const formContent = document.getElementById("repair-form-content");
    const receipt = document.getElementById("repair-receipt");
    const receiptDetails = document.getElementById("repair-receipt-details");

    let whatsappMessage = "";

    // OPEN FORM

    openButton.addEventListener("click", function () {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    });

    // CLOSE FORM

    function closeModal() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
    }

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
    });


    // PURCHASE DATE

    const dateInput = document.getElementById("repair-date");

    const today = new Date();

    dateInput.max = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];


    // FORM SUBMIT

    form.addEventListener("submit", function (e) {

        e.preventDefault();
        errorBox.textContent = "";

        const data = new FormData(form);

        const name = data.get("name").trim();
        const email = data.get("email").trim();
        const phone = data.get("phone").trim();
        const city = data.get("city").trim();
        const address = data.get("address").trim();
        const shipping = data.get("shipping").trim();
        const brand = data.get("brand").trim();
        const model = data.get("model").trim();
        const amount = Number(data.get("watchAmount"));
        const purchaseDate = data.get("purchaseDate");
        const issue = data.get("issue");
        const details = data.get("details").trim();

        const card = data.get("card");
        const watch = data.get("watchPicture");


        // VALIDATION

        if (shipping.length < 3) {
            errorBox.textContent = "Please enter a valid Shipping ID.";
            return;
        }

        if (amount <= 0 || !Number.isFinite(amount)) {
            errorBox.textContent = "Please enter a valid watch purchase amount.";
            return;
        }

        if (!purchaseDate || new Date(purchaseDate + "T00:00:00") > new Date()) {
            errorBox.textContent = "Please enter a valid purchase date.";
            return;
        }

        if (!card || !watch || card.size === 0 || watch.size === 0) {
            errorBox.textContent = "Please upload both warranty card and watch pictures.";
            return;
        }

        if (!card.type.startsWith("image/") || !watch.type.startsWith("image/")) {
            errorBox.textContent = "Only image files are accepted.";
            return;
        }

        if (!data.get("terms")) {
            errorBox.textContent = "Please accept the repairing terms.";
            return;
        }


        // REQUEST ID

        const requestID = "AYV-REP-" + Date.now().toString().slice(-8);


        // RECEIPT DETAILS

        const rows = [
            ["Repair Request ID", requestID],
            ["Customer Name", name],
            ["Email", email],
            ["Phone", phone],
            ["City", city],
            ["Address", address],
            ["Shipping ID", shipping],
            ["Watch Brand", brand],
            ["Watch Model", model],
            ["Watch Purchase Amount", "Rs. " + amount.toLocaleString("en-PK")],
            ["Purchase Date", purchaseDate],
            ["Repair Issue", issue],
            ["Additional Details", details],
            ["Request Status", "Awaiting Inspection & Quote"],
            ["Advance Payment", "50% of approved repair charges"]
        ];

        receiptDetails.innerHTML = rows.map(function (row) {

            return `
                <div class="receipt-row">
                    <span>${escapeHTML(row[0])}</span>
                    <strong>${escapeHTML(row[1])}</strong>
                </div>
            `;

        }).join("");


        // WHATSAPP MESSAGE

        whatsappMessage =
            "AYVEX WATCH REPAIR REQUEST\n\n" +
            "Request ID: " + requestID + "\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Phone: " + phone + "\n" +
            "City: " + city + "\n" +
            "Address: " + address + "\n" +
            "Shipping ID: " + shipping + "\n" +
            "Brand: " + brand + "\n" +
            "Model: " + model + "\n" +
            "Watch Purchase Amount: Rs. " + amount + "\n" +
            "Purchase Date: " + purchaseDate + "\n" +
            "Issue: " + issue + "\n" +
            "Details: " + details + "\n\n" +
            "Please review my AYVEX watch repair request.";


        // SHOW RECEIPT

        formContent.style.display = "none";
        receipt.classList.add("show");

        document.querySelector(".modal-box").scrollTop = 0;

    });


    // SAFE TEXT

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (char) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];

        });

    }


    // WHATSAPP

    document.getElementById("repair-whatsapp").addEventListener("click", function () {

        // Apna real WhatsApp number yahan likhna.
        // Example Pakistan: 923001234567

        const whatsappNumber = "923XXXXXXXXX";

        const url =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(url, "_blank");

    });


    // PRINT

    document.getElementById("repair-print").addEventListener("click", function () {
        window.print();
    });

});
