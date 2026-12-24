/**
 * Preloader
 * Shows an animated brand name, a percentage counter and a progress bar,
 * then hides the preloader and unlocks the page (removes `is-loading` from <body>).
 * Runs on a fixed duration with cubic easing and has no dependencies.
 * Safe to run on pages without a preloader: it just unlocks the page.
 */
function initPreloader() {
  const preloader = document.getElementById("preloader");

  // No preloader on this page: make sure the page is not left locked.
  if (!preloader) {
    document.body.classList.remove("is-loading");
    return;
  }

  const count = document.getElementById("preloaderCount");
  const bar = document.getElementById("preloaderBar");
  const brandEl = document.getElementById("preloaderBrand");

  const BRAND = "Agencity.";
  const DURATION = 3400; // ms, total time of the progress animation.
  const HIDE_DELAY = 400; // ms, pause at 100% before hiding.

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let rafId = null;
  let finished = false;

  /** Cubic ease-in-out: slow start, fast middle, slow end. */
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /** Builds the brand name as individual animated letters (safe: uses textContent). */
  const buildBrand = () => {
    if (!brandEl) return;
    brandEl.textContent = "";

    [...BRAND].forEach((char, i) => {
      const letter = document.createElement("span");
      letter.className = "preloader-letter";

      const inner = document.createElement("span");
      inner.className = "preloader-letter-inner";
      inner.style.setProperty("--n", i);
      inner.textContent = char;

      letter.appendChild(inner);
      brandEl.appendChild(letter);
    });
  };

  /** Hides the preloader and unlocks the page. Runs only once. */
  const finish = () => {
    if (finished) return;
    finished = true;

    if (rafId !== null) cancelAnimationFrame(rafId);
    preloader.classList.add("is-done");
    document.body.classList.remove("is-loading");
  };

  /** Updates the counter and the progress bar. */
  const render = (value) => {
    if (count) count.textContent = Math.round(value * 100);
    if (bar) bar.style.transform = `scaleX(${value})`;
  };

  buildBrand();

  // Reduced motion: skip the long animation.
  if (reduceMotion) {
    render(1);
    finish();
    return;
  }

  preloader.classList.remove("is-done");

  let start = null;

  const tick = (timestamp) => {
    if (start === null) start = timestamp;

    const progress = Math.min((timestamp - start) / DURATION, 1);
    render(easeInOutCubic(progress));

    if (progress < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      setTimeout(finish, HIDE_DELAY);
    }
  };

  rafId = requestAnimationFrame(tick);

  // Safety net: never leave the page locked if the animation stalls
  // (e.g. the tab was in the background and rAF was paused).
  setTimeout(finish, DURATION + HIDE_DELAY + 3000);
}

document.addEventListener("DOMContentLoaded", initPreloader);