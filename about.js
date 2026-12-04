
// ================= ABOUT PAGE SCROLL ANIMATION =================

const aboutElements = document.querySelectorAll(
    ".who-section, .promise-card, .mission-card, .value-item, .about-final"
);

const aboutObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("about-visible");

            aboutObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

aboutElements.forEach((element) => {

    element.classList.add("about-hidden");

    aboutObserver.observe(element);

});
