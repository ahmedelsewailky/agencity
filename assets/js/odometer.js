/**
 * Odometer counters
 * Starts the odometer animation on every `.odometer` element once it is
 * at least 40% visible, by swapping its initial value (0) with `data-count`.
 * Runs only once per element. Falls back to showing the final value
 * immediately if IntersectionObserver is unsupported.
 */
function initOdometerCounters() {
  const counters = document.querySelectorAll(".odometer");
  if (!counters.length) return;

  /** Sets the final value; Odometer animates the change automatically. */
  const setFinalValue = (el) => {
    const value = el.dataset.count;
    if (value === undefined || value === "") return;
    el.innerHTML = value;
  };

  // Old browsers: skip the animation and show the final numbers.
  if (!("IntersectionObserver" in window)) {
    counters.forEach(setFinalValue);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        setFinalValue(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", initOdometerCounters);