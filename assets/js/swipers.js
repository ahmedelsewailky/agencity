/**
 * Swiper sliders
 * Initializes every slider on the page from a single config list.
 * Each slider is skipped silently if Swiper is not loaded or its container
 * does not exist (e.g. another page of the template).
 */
function initSwipers() {
  if (typeof Swiper === "undefined") return;

  /** Options shared by all sliders. */
  const baseOptions = {
    grabCursor: true,
    speed: 600,
  };

  /**
   * Creates a slider only if its container exists.
   * Navigation buttons are wired only when they exist too, so Swiper
   * never receives a selector that matches nothing.
   *
   * @param {string} selector - CSS selector of the slider container.
   * @param {{next: string, prev: string}} nav - Selectors of the arrow buttons.
   * @param {object} options - Slider specific options.
   * @returns {Swiper|null} The slider instance, or null if skipped.
   */
  const createSwiper = (selector, nav, options = {}) => {
    const container = document.querySelector(selector);
    if (!container) return null;

    const config = { ...baseOptions, ...options };

    if (document.querySelector(nav.next) && document.querySelector(nav.prev)) {
      config.navigation = { nextEl: nav.next, prevEl: nav.prev };
    }

    return new Swiper(container, config);
  };

  // Services: peek of the next slide, 2.5 slides on desktop.
  createSwiper(
    ".services-grid-wrapper",
    { next: ".services-next", prev: ".services-prev" },
    {
      slidesPerView: 1.15,
      spaceBetween: 32,
      breakpoints: {
        768: { slidesPerView: 2.2, spaceBetween: 20 },
        1200: { slidesPerView: 2.5, spaceBetween: 18 },
      },
    }
  );

  // Projects: one stacked "cards" slide at a time.
  createSwiper(
    ".projects-grid-wrapper",
    { next: ".project-next", prev: ".project-prev" },
    {
      slidesPerView: 1,
      effect: "cards",
    }
  );

  // Testimonials: one slide at a time.
  createSwiper(
    ".testimonial-grid-wrapper",
    { next: ".testimonial-next", prev: ".testimonial-prev" },
    {
      slidesPerView: 1,
      spaceBetween: 32,
    }
  );

  // Insights: 1 slide on tablet, 3 on desktop.
  createSwiper(
    ".insights-grid-wrapper",
    { next: ".insights-next", prev: ".insights-prev" },
    {
      slidesPerView: 1,
      spaceBetween: 32,
      breakpoints: {
        1200: { slidesPerView: 3 },
      },
    }
  );
}

document.addEventListener("DOMContentLoaded", initSwipers);