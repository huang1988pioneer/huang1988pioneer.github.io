const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const rail = document.querySelector(".rail");
const toast = document.querySelector(".toast");
const navItems = [...document.querySelectorAll(".nav-item")];

const savedTheme = localStorage.getItem("feng-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("feng-theme", nextTheme);
  showToast(nextTheme === "dark" ? "已切換深色模式" : "已切換淺色模式");
});

menuToggle.addEventListener("click", () => {
  rail.classList.toggle("open");
});

document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});

document.querySelector(".voice-button").addEventListener("click", () => {
  showToast("語音入口已開啟，這裡可接 Web Speech API 或後端服務。");
});

const sections = navItems
  .map((item) => document.getElementById(item.dataset.section))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((item) => {
        item.classList.toggle("active", item.dataset.section === entry.target.id);
      });
    });
  },
  { rootMargin: "-38% 0px -55% 0px", threshold: 0.01 },
);

sections.forEach((section) => observer.observe(section));

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    rail.classList.remove("open");
  });
});
