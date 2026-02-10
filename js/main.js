// ===============================
// ValidPoint Solutions - Main JS
// - Mobile nav toggle
// - Active link highlight
// - Scroll reveal animations
// - WhatsApp link helper
// ===============================

// Replace with your WhatsApp number (countrycode + number, no +)
// Example Nigeria: 2348012345678
const WHATSAPP_NUMBER = "2348012345678";

function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll("[data-nav]");
  links.forEach(a => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });
}

function initMobileMenu() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", menu.classList.contains("open") ? "true" : "false");
  });

  // close on link click
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => menu.classList.remove("open"));
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => io.observe(el));
}

function initWhatsAppButtons() {
  const buttons = document.querySelectorAll("[data-whatsapp]");
  buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const message = btn.getAttribute("data-message") || "Hi ValidPoint Solutions, I’d like to request a quote.";
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  initMobileMenu();
  initReveal();
  initWhatsAppButtons();
});
