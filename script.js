/*
  YUSTA MAKEOVER — configuration
  Add your WhatsApp number below in international format, digits only.
  Example India: 919876543210 (91 + 10-digit mobile number)
*/
const BUSINESS_WHATSAPP_NUMBER = "919989634265";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
const dateInput = document.getElementById("bookingDate");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
dateInput.min = localToday;

function selectService(service) {
  const checkbox = [...document.querySelectorAll('input[name="services"]')].find(input => input.value === service);
  if (checkbox) {
    checkbox.checked = true;
    checkbox.closest("label").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}
document.querySelectorAll(".choose-service").forEach(button => {
  button.addEventListener("click", () => {
    selectService(button.dataset.service);
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

const whatsappLink = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}`;
document.getElementById("floatingWhatsapp").href = whatsappLink;

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const services = data.getAll("services");
  const message = document.getElementById("formMessage");

  if (!services.length) {
    message.textContent = "Please select at least one service.";
    document.getElementById("serviceOptions").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  if (BUSINESS_WHATSAPP_NUMBER.includes("X") || BUSINESS_WHATSAPP_NUMBER.length < 10) {
    message.textContent = "Please add the business WhatsApp number in script.js before accepting bookings.";
    return;
  }

  const details = [
    "✨ *New Appointment Request — Yusta Makeover*",
    "",
    `*Name:* ${data.get("name")}`,
    `*Phone:* ${data.get("phone")}`,
    `*Preferred date:* ${data.get("date")}`,
    `*Preferred time:* ${data.get("time")}`,
    `*Services:* ${services.join(", ")}`,
    `*Special request:* ${data.get("notes") || "None"}`,
    "",
    "Please confirm availability and share the service prices and payment details."
  ].join("\n");

  const url = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`;
  window.open(url, "_blank", "noopener,noreferrer");

  // Clear entered fields immediately and reload page right after opening WhatsApp
  form.reset();
  message.textContent = "Your WhatsApp message is ready. Refreshing page...";
  setTimeout(() => {
    window.location.reload();
  }, 1500);
});


// Premium motion: reveal content as it enters the viewport.
const revealTargets = document.querySelectorAll(
  ".intro-kicker, .intro-grid, .section-heading, .service-card, .quote-band, .gallery-grid img, .booking-intro, .booking-form"
);
revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  if (element.classList.contains("service-card")) {
    element.style.transitionDelay = `${(index % 3) * 90}ms`;
  }
});
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(element => revealObserver.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("is-visible"));
}

// Thin progress line at the top shows how far visitors have explored.
const progressBar = document.getElementById("scrollProgress");
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

// Subtle hero background movement on desktop; disabled on touch/reduced-motion devices.
const heroSection = document.querySelector(".hero");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (heroSection && !reduceMotion && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("scroll", () => {
    const offset = Math.min(window.scrollY * 0.16, 100);
    heroSection.style.backgroundPosition = `center calc(38% + ${offset}px)`;
  }, { passive: true });
}
