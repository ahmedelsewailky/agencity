/**
 * Scroll indicator
 * Shows page scroll progress as a bar height and swaps the label between
 * "Scroll down" and "Back to top" near the bottom of the page.
 * Clicking it scrolls down one screen, or back to the top when near the end.
 * Safe to run on pages without the indicator elements.
 */
function initScrollIndicator() {
  const scrollIndicator = document.getElementById("scrollIndicator");
  const progressBar = document.getElementById("scrollProgressBar");
  const scrollText = document.getElementById("scrollText");

  // Required elements are missing (e.g. another page of the template).
  if (!scrollIndicator || !progressBar || !scrollText) return;

  const END_THRESHOLD = 95; // % of scroll after which the button goes back to top
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduceMotion ? "auto" : "smooth";

  let isNearEnd = false;
  let ticking = false;

  /** Returns the current scroll progress as a percentage (0-100). */
  const getScrollPercent = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const docHeight = doc.scrollHeight - doc.clientHeight;
    if (docHeight <= 0) return 0;
    return Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
  };

  /** Updates the progress bar and label based on the current scroll position. */
  const update = () => {
    const percent = getScrollPercent();
    progressBar.style.height = percent + "%";

    const nearEnd = percent >= END_THRESHOLD;
    if (nearEnd !== isNearEnd) {
      isNearEnd = nearEnd;
      scrollText.textContent = nearEnd ? "Back to top" : "Scroll down";
    }
    ticking = false;
  };

  /** Throttles updates to one per animation frame. */
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  scrollIndicator.addEventListener("click", () => {
    if (getScrollPercent() >= END_THRESHOLD) {
      window.scrollTo({ top: 0, behavior });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior });
    }
  });

  update(); // Set the correct initial state on load.
}

document.addEventListener("DOMContentLoaded", initScrollIndicator);