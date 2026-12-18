(() => {
  if (!window.matchMedia("(pointer:fine)").matches) return;
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  window.addEventListener("pointermove", (event) => {
    x = event.clientX; y = event.clientY;
    dot.style.left = `${x}px`; dot.style.top = `${y}px`;
  });
  const animate = () => {
    rx += (x - rx) * .16; ry += (y - ry) * .16;
    ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
    requestAnimationFrame(animate);
  };
  animate();
  document.querySelectorAll("a,button").forEach((el) => {
    el.addEventListener("pointerenter", () => ring.classList.add("hover"));
    el.addEventListener("pointerleave", () => ring.classList.remove("hover"));
  });
})();