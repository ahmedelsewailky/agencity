(() => {
  const dot = document.querySelector(".cursor-dot");
  if (!dot || !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
    return;

  let mouseX = 0,
    mouseY = 0;
  let x = 0,
    y = 0;
  const speed = 0.18;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.classList.add("is-visible");
  });

  document.addEventListener("mouseleave", () =>
    dot.classList.remove("is-visible"),
  );
  document.addEventListener("mouseenter", () =>
    dot.classList.add("is-visible"),
  );

  document.addEventListener("mouseover", (e) => {
    dot.classList.toggle(
      "is-hover",
      !!e.target.closest('button, [role="button"], p'),
    );
  });

  const render = () => {
    x += (mouseX - x) * speed;
    y += (mouseY - y) * speed;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    requestAnimationFrame(render);
  };
  render();
})();
