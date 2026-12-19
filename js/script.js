// Mobile navigation menu
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Light/dark theme. The preference is stored only in this browser.
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("ben-portfolio-theme");
if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
  themeToggle.textContent = "☀";
  themeToggle.setAttribute("aria-label", "Switch to light theme");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  if (isDark) {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("ben-portfolio-theme", "dark");
    themeToggle.textContent = "☀";
    themeToggle.setAttribute("aria-label", "Switch to light theme");
  } else {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("ben-portfolio-theme", "light");
    themeToggle.textContent = "☾";
    themeToggle.setAttribute("aria-label", "Switch to dark theme");
  }
});

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach((card) => {
      card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
    });
  });
});

// Front-end contact form validation. This does not transmit the message.
const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    feedback.textContent = "Please correct the highlighted fields.";
    return;
  }
  feedback.textContent = "The form is valid. This demo does not send or store your message.";
  contactForm.reset();
});

// Current year in the footer
document.querySelector("#current-year").textContent = new Date().getFullYear();
