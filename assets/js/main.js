const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) { }
  });
}

const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
const options = { placement: "top" };
tooltipElements.forEach((el) => {
  new bootstrap.Tooltip(el, options);
});

const servicesSwiper = new Swiper(".services-grid-wrapper", {
  slidesPerView: 1.15,
  spaceBetween: 32,
  grabCursor: true,
  speed: 600,
  breakpoints: {
    768: { slidesPerView: 2.2, spaceBetween: 20 },
    1200: { slidesPerView: 2.5, spaceBetween: 18 },
  },
  navigation: {
    nextEl: ".services-next",
    prevEl: ".services-prev",
  },
});

const projecstSwiper = new Swiper(".projects-grid-wrapper", {
  slidesPerView: 1,
  grabCursor: true,
  speed: 600,
  breakpoints: {
    768: { slidesPerView: 1 },
    1200: { slidesPerView: 1 },
  },
  effect: "cards",
  fadeEffect: {
    crossFade: true,
  },
  navigation: {
    nextEl: ".project-next",
    prevEl: ".project-prev",
  },
});
