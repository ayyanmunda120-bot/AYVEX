
// ==================================
// AYVEX CONTACT FORM
// ==================================

const contactForm = document.getElementById("contact-form");

contactForm?.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get form values

    const name = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const phone = document.getElementById("contact-phone").value.trim();

    const reason = document.getElementById("contact-reason").value;

    const message = document.getElementById("contact-message").value.trim();


    // Check required information

    if (!name || !email || !reason || !message) {

        alert("Please complete all required fields.");

        return;

    }


    // Create WhatsApp message

    const whatsappMessage =

        `Hello AYVEX!\n\n` +

        `Name: ${name}\n` +

        `Email: ${email}\n` +

        `Phone: ${phone || "Not provided"}\n` +

        `Reason: ${reason}\n\n` +

        `Message:\n${message}`;


    // WhatsApp number

    const whatsappNumber = "923278220925";


    // Create WhatsApp URL

    const whatsappURL =

        "https://wa.me/" +

        whatsappNumber +

        "?text=" +

        encodeURIComponent(whatsappMessage);


    // Open WhatsApp

    window.open(whatsappURL, "_blank");


});


// ==================================
// BUSINESS INQUIRY BUTTON
// ==================================

const businessButton = document.querySelector(".business-btn");

businessButton?.addEventListener("click", function () {

    const reasonSelect = document.getElementById("contact-reason");

    if (reasonSelect) {

        reasonSelect.value = this.dataset.inquiry;

    }

});


// ==================================
// SMOOTH SCROLL
// ==================================

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
