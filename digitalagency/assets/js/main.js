const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");

if (toggle) {
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });
}

const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
const options = { placement: "top" };
tooltipElements.forEach((el) => {
  new bootstrap.Tooltip(el, options);
});
