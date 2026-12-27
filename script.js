document.getElementById('year').textContent = new Date().getFullYear();

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Soft rising sparkles (Home page only)
(() => {
  const c = document.getElementById('sparks');
  if (!c) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ctx = c.getContext('2d');
  let w, h, dots = [];
  const cssVar = (n, f) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;
  const palette = () => [cssVar('--accent', '#e8336d'), cssVar('--spark', '#ff8f4d')];
  // mostly pink, some bright orange
  const pick = () => (Math.random() < .6 ? 0 : 1);
  const make = (fromBottom) => ({
    x: Math.random() * w, y: fromBottom ? h + 10 : Math.random() * h,
    r: Math.random() * 2 + 1, v: Math.random() * .25 + .1,
    d: Math.random() * Math.PI * 2, a: Math.random() * .35 + .35, c: pick()
  });
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const pal = palette();
    dots.forEach((p) => {
      ctx.fillStyle = pal[p.c];
      ctx.globalAlpha = p.a * Math.min(1, Math.max(.25, p.y / (h * .3)));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    });
  };
  const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; if (still) draw(); };
  resize(); addEventListener('resize', resize);
  dots = Array.from({ length: 28 }, () => make(false));
  if (still) { draw(); return; } // Reduce Motion: a few still sparkles
  (function tick() {
    dots.forEach((p, i) => {
      p.y -= p.v; p.d += .01; p.x += Math.sin(p.d) * .25;
      if (p.y < -10) dots[i] = make(true);
    });
    draw();
    requestAnimationFrame(tick);
  })();
})();
