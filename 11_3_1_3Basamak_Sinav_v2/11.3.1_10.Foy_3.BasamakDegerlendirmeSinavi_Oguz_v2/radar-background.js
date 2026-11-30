(() => {
  const canvas = document.getElementById('radarBackground');
  const context = canvas?.getContext('2d');
  if (!context) return;

  const root = document.documentElement;
  const intro = document.getElementById('intro');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 4700;
  const tau = Math.PI * 2;
  const aircraftOutline = [
    [0, -13], [2, -9], [3, -2], [13, 5], [13, 8], [3, 4],
    [2, 8], [6, 11], [6, 13], [0, 11], [-6, 13], [-6, 11],
    [-2, 8], [-3, 4], [-13, 8], [-13, 5], [-3, -2], [-2, -9]
  ];

  let width = 0;
  let height = 0;
  let startedAt;
  let progress = 0;
  let frame = 0;

  function radar(x, y, radius, angle, colors) {
    context.strokeStyle = colors.ring;
    context.lineWidth = 1;
    for (const scale of [.39, .69, 1]) {
      context.beginPath();
      context.arc(x, y, radius * scale, 0, tau);
      context.stroke();
    }

    const sweepWidth = Math.PI * .63;
    const slices = 18;
    context.fillStyle = colors.sweep;
    for (let i = 0; i < slices; i++) {
      const start = angle - sweepWidth * (i + 1) / slices;
      const end = angle - sweepWidth * i / slices;
      context.globalAlpha = (1 - i / slices) * .20;
      context.beginPath();
      context.moveTo(x, y);
      context.arc(x, y, radius, start, end);
      context.fill();
    }
    context.globalAlpha = 1;

    context.strokeStyle = colors.beam;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + radius * Math.cos(angle), y + radius * Math.sin(angle));
    context.stroke();
  }

  function aircraft(start, end, fraction, size, colors) {
    const x = start[0] + (end[0] - start[0]) * fraction;
    const y = start[1] + (end[1] - start[1]) * fraction;
    const heading = Math.atan2(end[1] - start[1], end[0] - start[0]) + Math.PI / 2;

    context.save();
    context.translate(x, y);
    context.rotate(heading);
    context.scale(size, size);
    context.strokeStyle = colors.trail;
    context.setLineDash([3, 5]);
    context.beginPath();
    context.moveTo(0, 17);
    context.lineTo(0, 84);
    context.stroke();

    context.fillStyle = colors.plane;
    context.beginPath();
    aircraftOutline.forEach(([pointX, pointY], index) => {
      if (index === 0) context.moveTo(pointX, pointY);
      else context.lineTo(pointX, pointY);
    });
    context.closePath();
    context.fill();
    context.restore();
  }

  function draw() {
    const dark = root.dataset.theme === 'dark';
    const colors = dark
      ? { ring: '#75c8ff38', beam: '#46dfdb73', sweep: '#31c6c8', plane: '#8dbbd3a8', trail: '#8dbbd359' }
      : { ring: '#1e76a34d', beam: '#11888d66', sweep: '#24b0ad', plane: '#3172969e', trail: '#31729659' };
    const margin = Math.max(0, (width - 1380) / 2);
    const radius = Math.min(155, width * .15, height * .20);

    context.clearRect(0, 0, width, height);
    radar(margin > 45 ? margin * .45 : 7, height * .28, radius, -1.8 + progress * 2.4, colors);
    radar(width - (margin > 45 ? margin * .40 : 35), height * .83, radius * 1.09,
      .65 + progress * 1.8, colors);

    // Küçük ekranlarda arka planı sade tut; matematik çizimi ayrı kalır.
    if (width < 780) return;

    if (margin > 65) {
      aircraft([margin * .82, height * .93], [margin * .29, height * .39], progress, 1.08, colors);
      aircraft([width - margin * .62, height * .15], [width - margin * .29, height * .74],
        progress, 1.03, colors);
    } else {
      aircraft([width * .67, height * .94], [width * .93, height * .72], progress, .92, colors);
      aircraft([width * .94, height * .96], [width * .74, height * .79], progress, .72, colors);
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    draw();
  }

  function animate(now) {
    progress = Math.min(1, (now - startedAt) / duration);
    draw();
    if (progress < 1) frame = requestAnimationFrame(animate);
  }

  function start() {
    if (startedAt !== undefined || reducedMotion.matches) return;
    startedAt = performance.now();
    frame = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      cancelAnimationFrame(frame);
      progress = 1;
      draw();
    }
  });
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  resize();
  if (intro?.open) intro.addEventListener('close', start, { once: true });
  else start();
})();
