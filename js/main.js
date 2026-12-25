// Configuración centralizada: cambia solo el número aquí cuando esté listo
const CONFIG = {
  whatsappNumber: "5210000000000", // formato internacional sin + ni espacios
  whatsappMessage:
    "Hola Erika, me gustaría solicitar orientación jurídica.",
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Actualizar enlaces de WhatsApp desde CONFIG
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(
    CONFIG.whatsappMessage
  )}`;
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.setAttribute("href", waUrl);
  });

  // 2. Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Acordeón de Preguntas Frecuentes (FAQ)
  const faqTriggers = document.querySelectorAll(".faq-item__trigger");

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;

      // Cierra los demás para mantener la lectura ordenada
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