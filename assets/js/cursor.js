/**
 * Custom cursor
 * A small dot that follows the mouse with a smooth easing effect.
 * - Runs only on devices with a real mouse (hover + fine pointer).
 * - Skipped for users who prefer reduced motion.
 * - Gets the `is-hover` class while the pointer is over a <p> element.
 * - The render loop pauses when the dot has caught up with the mouse
 *   or when the tab is hidden, so it does not waste CPU.
 * Safe to run on pages without a `.cursor-dot` element.
 */
function initCustomCursor() {
  const dot = document.querySelector(".cursor-dot");
  if (!dot) return;

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduceMotion) return;

  const SPEED = 0.18;     // Easing factor: higher = snappier, lower = smoother.
  const STOP_DELTA = 0.1; // Distance (px) under which the loop is considered settled.
  const HOVER_SELECTOR = "p, h2, h3";

  let mouseX = 0;
  let mouseY = 0;
  let x = 0;
  let y = 0;
  let isFirstMove = true;
  let rafId = null;

  /** Moves the dot one easing step toward the mouse, and keeps looping until it settles. */
  const render = () => {
    x += (mouseX - x) * SPEED;
    y += (mouseY - y) * SPEED;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    const settled =
      Math.abs(mouseX - x) < STOP_DELTA && Math.abs(mouseY - y) < STOP_DELTA;

    rafId = settled ? null : requestAnimationFrame(render);
  };

  /** Starts the render loop if it is not already running. */
  const startLoop = () => {
    if (rafId === null) rafId = requestAnimationFrame(render);
  };

  /** Tracks the mouse position and shows the dot. */
  const onMouseMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // On the first move, jump straight to the mouse so the dot
    // does not fly in from the top-left corner (0, 0).
    if (isFirstMove) {
      x = mouseX;
      y = mouseY;
      isFirstMove = false;
    }

    dot.classList.add("is-visible");
    startLoop();
  };

  /** Toggles the hover style when the pointer is over a matching element. */
  const onMouseOver = (e) => {
    const target = e.target instanceof Element ? e.target : null;
    dot.classList.toggle("is-hover", !!(target && target.closest(HOVER_SELECTOR)));
  };

  const show = () => dot.classList.add("is-visible");
  const hide = () => dot.classList.remove("is-visible");

  window.addEventListener("mousemove", onMouseMove, { passive: true });
  document.addEventListener("mouseover", onMouseOver, { passive: true });
  document.documentElement.addEventListener("mouseleave", hide);
  document.documentElement.addEventListener("mouseenter", show);

  // Stop the loop while the tab is hidden, resume when it comes back.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      startLoop();
    }
  });
}

document.addEventListener("DOMContentLoaded", initCustomCursor);