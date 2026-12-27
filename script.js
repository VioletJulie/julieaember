document.getElementById('year').textContent = new Date().getFullYear();

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Rising embers
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.getElementById('sparks');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w, h, dots = [];
  const cssVar = (n, f) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;
  const palette = () => [cssVar('--accent', '#e8336d'), cssVar('--gold', '#d9a53a')];
  const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
  // mostly pink, a little gold
  const pick = () => (Math.random() < .7 ? 0 : 1);
  const make = (fromBottom) => ({
    x: Math.random() * w, y: fromBottom ? h + 10 : Math.random() * h,
    r: Math.random() * 1.8 + .6, v: Math.random() * .2 + .08,
    d: Math.random() * Math.PI * 2, a: Math.random() * .25 + .1, c: pick()
  });
  resize(); addEventListener('resize', resize);
  dots = Array.from({ length: 18 }, () => make(false));
  (function tick() {
    ctx.clearRect(0, 0, w, h);
    const pal = palette();
    dots.forEach((p, i) => {
      p.y -= p.v; p.d += .01; p.x += Math.sin(p.d) * .25;
      if (p.y < -10) dots[i] = make(true);
      ctx.fillStyle = pal[p.c];
      ctx.globalAlpha = p.a * Math.min(1, p.y / (h * .4));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    });
    requestAnimationFrame(tick);
  })();
})();
