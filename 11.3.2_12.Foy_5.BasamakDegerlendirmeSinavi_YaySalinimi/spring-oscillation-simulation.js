(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');

  // Representative continuous oscillation: 1 full visual cycle = 4.8 seconds
  const VISUAL_PERIOD_MS = 4800;
  let phase = 0; // 0..1 continuous cycle
  let frame = null;
  let lastNow = null;

  if (status) {
    status.textContent = 'Simülasyon temsili hızda oynatılmaktadır.';
  }

  function heightAtPhase(p) {
    return 60 + 20 * Math.sin(2 * Math.PI * p);
  }

  function rounded(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }

  function render() {
    if (!ctx) return;

    const w = canvas.clientWidth || 640, h = canvas.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const hVal = heightAtPhase(phase);
    const dark = document.documentElement.dataset.theme === 'dark';

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, dark ? '#081326' : '#0f2342');
    bg.addColorStop(1, dark ? '#111c36' : '#1b2b52');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Layout: left vertical ruler + centered spring-mass rig
    const ceilingY = 38;
    const floorY = h - 36;
    // Map heights 25..95 cm -> floorY..ceilingY+20
    const yOf = cm => floorY - ((cm - 25) / 70) * (floorY - (ceilingY + 20));
    const rulerX = 72;
    const springX = w * 0.53;
    const massY = yOf(hVal);

    // Subtle horizontal grid lines at 30..90 cm
    ctx.save();
    for (let cm = 30; cm <= 90; cm += 10) {
      const cy = yOf(cm);
      ctx.strokeStyle = cm === 60 ? 'rgba(253, 230, 138, 0.52)' : 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = cm === 60 ? 1.4 : 1;
      ctx.setLineDash(cm === 60 ? [6, 5] : []);
      ctx.beginPath();
      ctx.moveTo(rulerX, cy);
      ctx.lineTo(w - 24, cy);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // Equilibrium label only (does not reveal amplitude or period)
    ctx.save();
    ctx.font = '700 11.5px Arial, sans-serif';
    ctx.fillStyle = '#fde68a';
    ctx.textAlign = 'right';
    ctx.fillText('Denge konumu', w - 26, yOf(60) - 7);
    ctx.restore();

    // Left vertical ruler
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(rulerX, ceilingY);
    ctx.lineTo(rulerX, floorY);
    ctx.stroke();

    ctx.font = '700 11px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'right';
    for (let cm = 30; cm <= 90; cm += 10) {
      const cy = yOf(cm);
      ctx.beginPath();
      ctx.moveTo(rulerX - 8, cy);
      ctx.lineTo(rulerX, cy);
      ctx.stroke();
      ctx.fillText(cm + ' cm', rulerX - 13, cy + 4);
    }

    // Ceiling beam
    ctx.fillStyle = '#475569';
    ctx.fillRect(springX - 84, ceilingY - 14, 168, 14);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(springX - 84, ceilingY);
    ctx.lineTo(springX + 84, ceilingY);
    ctx.stroke();

    // Hatch marks on ceiling
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.35)';
    ctx.lineWidth = 1.2;
    for (let hx = springX - 76; hx <= springX + 76; hx += 14) {
      ctx.beginPath();
      ctx.moveTo(hx, ceilingY - 14);
      ctx.lineTo(hx + 8, ceilingY);
      ctx.stroke();
    }

    // Floor
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(w, floorY);
    ctx.stroke();
    ctx.font = '700 11.5px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    ctx.fillText('Zemin', w * 0.53, floorY + 21);

    // Coiled metallic spring from ceilingY to massY - 22
    const topEnd = ceilingY + 14;
    const botEnd = massY - 24;
    const coils = 12;
    ctx.save();
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2.8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(springX, ceilingY);
    ctx.lineTo(springX, topEnd);
    for (let i = 0; i < coils; i++) {
      const y1 = topEnd + ((i + 0.25) / coils) * (botEnd - topEnd);
      const y2 = topEnd + ((i + 0.75) / coils) * (botEnd - topEnd);
      ctx.lineTo(springX + 20, y1);
      ctx.lineTo(springX - 20, y2);
    }
    ctx.lineTo(springX, botEnd);
    ctx.lineTo(springX, massY - 18);
    ctx.stroke();
    ctx.restore();

    // Suspended mass block
    ctx.save();
    rounded(springX - 30, massY - 18, 60, 36, 8);
    const mg = ctx.createLinearGradient(springX - 30, massY - 18, springX + 30, massY + 18);
    mg.addColorStop(0, '#38bdf8');
    mg.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = mg;
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m', springX, massY);
    ctx.restore();

    // Subtle pointer triangle on ruler indicating current height without numeric readout
    ctx.save();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(rulerX + 6, massY);
    ctx.lineTo(springX - 32, massY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(rulerX + 2, massY);
    ctx.lineTo(rulerX + 10, massY - 5);
    ctx.lineTo(rulerX + 10, massY + 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function startLoop() {
    if (frame !== null) return;
    lastNow = null;
    if (play) play.textContent = 'Duraklat';
    const tick = now => {
      if (lastNow === null) lastNow = now;
      const dt = Math.min(80, now - lastNow);
      lastNow = now;
      phase = (phase + dt / VISUAL_PERIOD_MS) % 1;
      render();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastNow = null;
    if (play) play.textContent = 'Oynat';
  }

  if (play) {
    play.addEventListener('click', () => {
      if (frame !== null) pause();
      else startLoop();
    });
  }
  if (reset) {
    reset.addEventListener('click', () => {
      phase = 0;
      render();
    });
  }

  new ResizeObserver(() => render()).observe(canvas);
  new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else startLoop();
  });

  render();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    startLoop();
  }
})();
