/**
 * Theme toggle
 * Switches between "light" and "dark" via the `data-theme` attribute on <html>
 * and persists the choice in localStorage. Safe to run on pages without a toggle.
 */
function initThemeToggle() {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;

    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      // Storage unavailable (private mode / blocked): ignore, theme still applies for this session.
    }
  });
}

/**
 * Bootstrap tooltips
 * Initializes a tooltip on every element with data-bs-toggle="tooltip".
 * Skips silently if Bootstrap is not loaded or no elements exist.
 */
function initTooltips() {
  if (typeof bootstrap === "undefined" || !bootstrap.Tooltip) return;

  const options = { placement: "top" };
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => {
    bootstrap.Tooltip.getOrCreateInstance(el, options);
  });
}

/**
 * Smooth scrolling (Lenis)
 * Enables smooth wheel scrolling, respects reduced-motion preferences,
 * and pauses scrolling while the video modal is open.
 * Skips silently if Lenis is not loaded.
 */
function initSmoothScroll() {
  if (typeof Lenis === "undefined") return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  const lenis = new Lenis({
    duration: 1.8,
    smoothWheel: true,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  const modal = document.getElementById("videoModal");
  if (modal) {
    modal.addEventListener("show.bs.modal", () => lenis.stop());
    modal.addEventListener("hidden.bs.modal", () => lenis.start());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initTooltips();
  initSmoothScroll();
});