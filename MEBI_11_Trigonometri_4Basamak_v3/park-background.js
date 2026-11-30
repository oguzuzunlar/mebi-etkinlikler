(() => {
  'use strict';
  const canvas = document.getElementById('parkBackground');
  const ctx = canvas?.getContext('2d');
  if (!ctx) return;
  const root = document.documentElement;
  const intro = document.getElementById('intro');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 4700;
  const tau = 2 * Math.PI;
  let width = 0, height = 0, progress = 0, startedAt = null, frame = 0;

  function wheel(x, y, r, angle, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    for (const ratio of [1, .87]) {
      ctx.beginPath(); ctx.arc(x, y, r * ratio, 0, tau); ctx.stroke();
    }
    for (let i = 0; i < 12; i++) {
      const a = angle + i * tau / 12;
      const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke();
      // Gondolas stay upright as the decorative wheel turns.
      ctx.beginPath(); ctx.roundRect(px - 6, py + 1, 12, 9, 3); ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(x - r * .48, y + r * 1.25); ctx.lineTo(x, y);
    ctx.lineTo(x + r * .48, y + r * 1.25); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 4, 0, tau); ctx.stroke();
  }

  function cloud(x, y, size, color) {
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size);
    ctx.strokeStyle = color; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-33, 12);
    ctx.bezierCurveTo(-50, 12, -48, -10, -29, -9);
    ctx.bezierCurveTo(-27, -32, 5, -36, 15, -14);
    ctx.bezierCurveTo(39, -20, 48, 11, 28, 12);
    ctx.closePath(); ctx.stroke(); ctx.restore();
  }

  function draw() {
    const dark = root.dataset.theme === 'dark';
    const line = dark ? '#7fc5ed35' : '#2378ac32';
    const soft = dark ? '#8ec7eb28' : '#227ba927';
    const margin = Math.max(0, (width - 1380) / 2);
    const radius = Math.min(145, width * .17, height * .19);
    ctx.clearRect(0, 0, width, height);
    wheel(margin > 45 ? margin * .45 : -radius * .45,
      height * .38, radius, -.8 - progress * .85, line);
    if (width >= 780) {
      wheel(width - (margin > 45 ? margin * .45 : 8), height * .82,
        radius * .8, .4 - progress * .7, soft);
      cloud(width * .18 + progress * 20, height * .15, .85, soft);
      cloud(width * .85 - progress * 16, height * .34, 1.05, soft);
    }
  }

  function resize() {
    width = window.innerWidth; height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0); draw();
  }
  function animate(now) {
    frame = 0;
    progress = Math.min(1, (now - startedAt) / duration);
    draw();
    if (progress < 1 && !document.hidden && !reduced.matches) frame = requestAnimationFrame(animate);
  }
  function start() {
    if (startedAt !== null || reduced.matches) return;
    startedAt = performance.now();
    if (!document.hidden) frame = requestAnimationFrame(animate);
  }
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else if (startedAt !== null && progress < 1 && !reduced.matches && !frame) frame = requestAnimationFrame(animate);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { cancelAnimationFrame(frame); frame = 0; progress = 1; draw(); }
    else start();
  });
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  resize();
  if (intro?.open) intro.addEventListener('close', start, { once: true });
  else start();
})();
