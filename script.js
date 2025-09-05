// ===========================

// JavaScript (script.js)

// ===========================

// Toggle mobile menu

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

// Contact form (demo only)

const form = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  formMessage.textContent = "✅ Thank you! Your message has been sent.";

  form.reset();

});