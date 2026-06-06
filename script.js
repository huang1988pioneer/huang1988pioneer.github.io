const heroImage = document.querySelector(".hero-image");

heroImage.addEventListener(
  "error",
  () => {
    const fallback = heroImage.dataset.fallback;
    if (heroImage.src.endsWith(fallback)) return;
    heroImage.src = fallback;
  },
  { once: true },
);

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
