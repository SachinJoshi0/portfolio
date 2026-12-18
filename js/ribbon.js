// Lightweight decorative ribbon streaks. No canvas library required.
(() => {
  const hero = document.querySelector(".hero");
  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = document.createElement("canvas");
  canvas.className = "ribbon-canvas";
  Object.assign(canvas.style, { position:"absolute", inset:"0", width:"100%", height:"100%", pointerEvents:"none", zIndex:"1", opacity:".48" });
  hero.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let w, h, dpr;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); w = hero.clientWidth; h = hero.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  resize(); addEventListener("resize", resize);
  let t = 0;
  const draw = () => {
    ctx.clearRect(0,0,w,h); t += .004;
    for (let n=0;n<3;n++) {
      ctx.beginPath();
      for (let x=0;x<=w;x+=8) {
        const y = h*.52 + Math.sin(x*.006 + t + n*1.4)* (55+n*24) + Math.sin(x*.002-t)*30 + n*23;
        x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.strokeStyle = n===1 ? "rgba(255,107,53,.22)" : "rgba(210,220,230,.08)";
      ctx.lineWidth = n===1 ? 1.2 : .8; ctx.stroke();
    }
    requestAnimationFrame(draw);
  };
  draw();
})();