// ===== 1. Dynamic greeting based on the visitor's local time =====
(function greet() {
  const hour = new Date().getHours();
  let text = "Good evening, welcome!";
  if (hour < 12) text = "Good morning, welcome!";
  else if (hour < 18) text = "Good afternoon, welcome!";
  document.getElementById("greeting").textContent = text;
  document.getElementById("year").textContent = new Date().getFullYear();
})();

// ===== 2. Dark / light theme toggle (remembered with localStorage) =====
const themeBtn = document.getElementById("themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

let savedTheme = "light";
try { savedTheme = localStorage.getItem("theme") || "light"; } catch (e) { /* storage unavailable */ }
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
});

// ===== 3. Mobile navigation menu =====
const menuBtn = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
// Close the menu after choosing a link
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// ===== 4. Project filtering =====
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");

filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projects.forEach((p) => {
      p.hidden = !(filter === "all" || p.dataset.category === filter);
    });
  })
);

// ===== 5. Project details modal =====
const details = {
  hospital: {
    title: "Hospital Management System",
    body: "A software application designed to manage hospital activities, including patient registration, appointments, medical records, billing, and staff information. It makes hospital services more efficient and organized. Technology used: SQL."
  },
  portfolio: {
    title: "Personal Portfolio Website",
    body: "A responsive personal website built for the Internet Programming I course. It uses semantic HTML5, CSS3 (variables, grid, flexbox, media queries) and JavaScript for the theme switch, mobile menu, project filter, modal and form validation."
  }
};

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
let lastFocused = null;

function openModal(key) {
  lastFocused = document.activeElement;
  modalTitle.textContent = details[key].title;
  modalBody.textContent = details[key].body;
  modal.hidden = false;
  document.getElementById("modalClose").focus();
}
function closeModal() {
  modal.hidden = true;
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll("[data-modal]").forEach((btn) =>
  btn.addEventListener("click", () => openModal(btn.dataset.modal))
);
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// ===== 6. Contact form validation =====
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

function showError(input, message) {
  document.getElementById(input.id + "Error").textContent = message;
  input.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(input) {
  const value = input.value.trim();
  let message = "";
  if (!value) {
    message = "This field is required.";
  } else if (input.id === "name" && value.length < 2) {
    message = "Please enter at least 2 characters.";
  } else if (input.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    message = "Please enter a valid email address.";
  } else if (input.id === "message" && value.length < 10) {
    message = "Message must be at least 10 characters.";
  }
  showError(input, message);
  return message === "";
}

const fields = form.querySelectorAll("input, textarea");
fields.forEach((f) => f.addEventListener("blur", () => validateField(f)));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  success.hidden = true;
  let ok = true;
  fields.forEach((f) => { if (!validateField(f)) ok = false; });
  if (ok) {
    // No backend: this is a client-side demo, so we just confirm and reset.
    const name = document.getElementById("name").value.trim();
    success.textContent = "Thank you, " + name + "! Your message is valid and ready to send.";
    success.hidden = false;
    form.reset();
  }
});
