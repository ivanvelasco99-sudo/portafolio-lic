const CONFIG = {
    whatsappNumber: "5229429498398",
    whatsappMessage: "Hola Erika, me gistaria solicitar orientacion juridica",
};

document.addEventListener("DOMContentLoad", () => {
    const waUrl = `https://wa-me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
    document.querySelectorAll("[data-whatsapp]").forEach((link) => {
        link.setAttribute("href", waUrl);
    });



const menuToggle = document.getElementById(menuToggle);
const navLinks = document.getElementById(navLinks);

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelector("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

const faqTriggers = document.querySelectorAll(".faq-item__triger");

faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const panel = trigger.nextElementSibling;

        faqTriggers.forEach((other) => {
            if (other !== trigger) {
                other.setAttribute("aria-expanded", "false");
                other.nextElementSibling.hidden = true;
            }
        });
        trigger.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
    });
});
});
