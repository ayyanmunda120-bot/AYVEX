
/* ===================================
   AYVEX CONTACT PAGE JAVASCRIPT
=================================== */


/* 1. WEBSITE STATISTICS

   Backend API required:
   GET /api/stats

   Expected response:
   {
       visitors: 100,
       happyCustomers: 50,
       happyReviews: 35,
       deliveredOrders: 40
   }

   Example above is only API structure,
   NOT actual AYVEX data.
*/

async function loadStatistics() {

    const note = document.getElementById("statsNote");

    try {

        const response = await fetch("/api/stats");

        if (!response.ok) {
            throw new Error("Statistics not available");
        }

        const data = await response.json();

        const fields = [
            "visitors",
            "happyCustomers",
            "happyReviews",
            "deliveredOrders"
        ];

        fields.forEach(field => {
            if (!Number.isSafeInteger(data[field]) || data[field] < 0) {
                throw new Error("Invalid statistics data");
            }
        });

        document.getElementById("visitorCount").textContent =
            data.visitors.toLocaleString();

        document.getElementById("happyCustomers").textContent =
            data.happyCustomers.toLocaleString();

        document.getElementById("happyReviews").textContent =
            data.happyReviews.toLocaleString();

        document.getElementById("deliveredOrders").textContent =
            data.deliveredOrders.toLocaleString();

        note.textContent = "Live statistics loaded.";

    } catch (error) {

        note.textContent =
            "Real statistics are not connected yet. No fake numbers are displayed.";

    }

}

loadStatistics();


/* 2. CUSTOMER REVIEWS

   Backend API required:
   GET /api/reviews

   Only verified reviews should be returned.
*/

async function loadReviews() {

    const container = document.getElementById("reviewsGrid");

    try {

        const response = await fetch("/api/reviews");

        if (!response.ok) {
            throw new Error("Reviews unavailable");
        }

        const reviews = await response.json();

        if (!Array.isArray(reviews) || reviews.length === 0) {
            throw new Error("No reviews available");
        }

        container.innerHTML = "";

        reviews.forEach(review => {

            if (
                typeof review.name !== "string" ||
                typeof review.message !== "string" ||
                !Number.isInteger(review.rating) ||
                review.rating < 1 ||
                review.rating > 5
            ) {
                return;
            }

            const card = document.createElement("div");
            card.className = "review-card";

            const stars = document.createElement("div");
            stars.className = "review-stars";
            stars.textContent = "★".repeat(review.rating);

            const title = document.createElement("h3");
            title.textContent = review.name;

            const message = document.createElement("p");
            message.textContent = review.message;

            const verified = document.createElement("small");
            verified.textContent = "Verified Customer";

            card.append(stars, title, message, verified);
            container.appendChild(card);

        });

        if (!container.children.length) {
            throw new Error("No valid reviews available");
        }

    } catch (error) {

        container.innerHTML = "";

        const empty = document.createElement("p");
        empty.className = "empty-reviews";
        empty.textContent =
            "No verified customer reviews are available yet.";

        container.appendChild(empty);

    }

}

loadReviews();


/* 3. CONTACT FORM

   This validates the form only.
   To deliver messages, connect a backend
   or a trusted email service.
*/

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const status = document.getElementById("contactFormStatus");

    const formData = {

        name: document.getElementById("fullName").value.trim(),

        email: document.getElementById("contactFormEmail").value.trim(),

        subject: document.getElementById("contactSubject").value.trim(),

        message: document.getElementById("contactMessage").value.trim()

    };

    if (
        !formData.name ||
        !formData.email ||
        !formData.subject ||
        !formData.message
    ) {

        status.textContent = "Please fill in all required fields.";
        return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {

        status.textContent = "Please enter a valid email address.";
        return;

    }

    status.textContent =
        "Your form is valid, but message delivery has not been connected yet.";

});


/* 4. CONTACT DETAILS

   Add your real details here.
*/

const AYVEX_EMAIL = "";
const AYVEX_PHONE = "";
const AYVEX_WHATSAPP = "";


if (AYVEX_EMAIL) {

    const email = document.getElementById("contactEmail");

    email.textContent = AYVEX_EMAIL;
    email.innerHTML = "";

    const emailLink = document.createElement("a");
    emailLink.href = "mailto:" + AYVEX_EMAIL;
    emailLink.textContent = AYVEX_EMAIL;

    email.appendChild(emailLink);

}


if (AYVEX_PHONE) {

    const phone = document.getElementById("contactPhone");

    phone.textContent = AYVEX_PHONE;

}


if (/^92\d{10}$/.test(AYVEX_WHATSAPP)) {

    const whatsapp = document.getElementById("contactWhatsapp");

    whatsapp.href = "https://wa.me/" + AYVEX_WHATSAPP;
    whatsapp.target = "_blank";

} else {

    document.getElementById("contactWhatsapp").addEventListener(
        "click",
        function(event) {
            event.preventDefault();
            alert("Add your real WhatsApp number in contact.js first.");
        }
    );

}
