// ===============================
// EmailJS Contact Form
// ===============================
// Steps:
// 1) Create EmailJS account
// 2) Create Email Service + Template
// 3) Replace SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY
// 4) Ensure template variables match payload keys used below

const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

function setNotice(type, msg) {
  const notice = document.getElementById("formNotice");
  if (!notice) return;
  notice.className = `notice ${type}`;
  notice.textContent = msg;
  notice.style.display = "block";
}

function hideNotice() {
  const notice = document.getElementById("formNotice");
  if (!notice) return;
  notice.style.display = "none";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const btn = document.getElementById("submitBtn");

  if (!form) return;

  hideNotice();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value;
    const budget = form.budget.value;
    const message = form.message.value.trim();

    // Honeypot anti-spam
    const honey = form.company.value.trim();
    if (honey) return;

    if (!fullName || !email || !service || !message) {
      setNotice("error", "Please fill in your name, email, service, and message.");
      return;
    }
    if (!validateEmail(email)) {
      setNotice("error", "Please enter a valid email address.");
      return;
    }

    // Disable button + show loading
    btn.disabled = true;
    btn.textContent = "Sending...";

    try {
      // emailjs is loaded from CDN in contact.html
      emailjs.init(EMAILJS_PUBLIC_KEY);

      const payload = {
        full_name: fullName,
        reply_to: email,
        phone: phone || "N/A",
        service: service,
        budget: budget || "Not specified",
        message: message,
        source_page: "Contact Page",
        timestamp: new Date().toISOString()
      };

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, payload);

      setNotice("success", "Message sent successfully. We’ll get back to you shortly.");
      form.reset();
    } catch (err) {
      console.error(err);
      setNotice("error", "Something went wrong. Please try again or use WhatsApp to reach us.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send Message";
    }
  });
});
