/* =========================================================
   ROMMEL VILLANUEVA AGODONG
   PORTFOLIO JAVASCRIPT
========================================================= */


/* ================= ELEMENTS ================= */

const header = document.getElementById("header");

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("section[id]");

const revealElements = document.querySelectorAll(".reveal");

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


/* ================= MOBILE MENU ================= */

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("open");

});


/* CLOSE MENU WHEN LINK IS CLICKED */

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("open");

    });

});


/* ================= HEADER ================= */

function updateHeader() {

    if (window.scrollY > 20) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

updateHeader();

window.addEventListener("scroll", updateHeader);


/* ================= ACTIVE NAVIGATION ================= */

const sectionObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (!entry.isIntersecting) {
                return;
            }

            navLinks.forEach(function (link) {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {

                    link.classList.add("active");

                }

            });

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach(function (section) {

    sectionObserver.observe(section);

});


/* ================= SCROLL REVEAL ================= */

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* ================= CONTACT FORM ================= */

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (!name || !email || !message) {

        formMessage.textContent =
            "Please complete all fields.";

        return;

    }


    /*
        This form uses mailto.

        It does not pretend that a message was
        successfully sent to a server.

        Instead, it opens the visitor's
        email application.
    */

    const subject =
        encodeURIComponent(
            "Portfolio Message from " + name
        );


    const body =
        encodeURIComponent(
            "Name: " +
            name +
            "\nEmail: " +
            email +
            "\n\nMessage:\n" +
            message
        );


    formMessage.textContent =
        "Opening your email application...";


    window.location.href =
        "mailto:rommel.agodung@gmail.com" +
        "?subject=" +
        subject +
        "&body=" +
        body;

});
