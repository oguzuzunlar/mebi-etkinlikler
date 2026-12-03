(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');

  const tau = Math.PI * 2;
  const VISUAL_CYCLE_MS = 10000; // Temsili hız (kronometre ipucu vermez)
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let phase = 0;
  let playing = !reducedMotion;
  let lastFrameMs = null;
  let rafId = null;

  function fVal(t) { return 200 + 80 * Math.cos((Math.PI * t) / 6); }
  function gVal(t) { return 200 + 80 * Math.sin((Math.PI * t) / 12); }

  function line(x1, y1, x2, y2, color, width = 2, dash = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function rounded(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawArrowHead(x, y, ux, uy, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + size * ux, y + size * uy);
    ctx.lineTo(x - size * 0.72 * ux - size * 0.56 * uy, y - size * 0.72 * uy + size * 0.56 * ux);
    ctx.lineTo(x - size * 0.72 * ux + size * 0.56 * uy, y - size * 0.72 * uy - size * 0.56 * ux);
    ctx.closePath();
    ctx.fill();
  }

  function drawTurbineUnit(cx, cy, radius, angle, vibPulse, color, label, dark) {
    // Titreşim sensörü halkaları
    for (let k = 0; k < 2; k++) {
      const rp = (vibPulse + k * 0.5) % 1;
      const rr = radius + 6 + rp * 18;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.globalAlpha = (1 - rp) * (dark ? 0.5 : 0.42);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, tau);
      ctx.stroke();
      ctx.restore();
    }

    // Dış gövde muhafazası
    ctx.save();
    ctx.fillStyle = dark ? '#0f2740' : '#ffffff';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, tau);
    ctx.fill();
    ctx.stroke();

    // Dönen türbin kanatları (6 kanatlı endüstriyel rotor)
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    for (let b = 0; b < 6; b++) {
      ctx.rotate(tau / 6);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -3);
      ctx.quadraticCurveTo(radius * 0.55, -7, radius - 2, -1);
      ctx.quadraticCurveTo(radius * 0.55, 3.5, 0, 3);
      ctx.closePath();
      ctx.fill();
    }

    // Merkez mil
    ctx.fillStyle = dark ? '#e2e8f0' : '#1e293b';
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, tau);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, 2.8, 0, tau);
    ctx.fill();
    ctx.restore();

    // Alt sensör kaidesi
    ctx.fillStyle = dark ? '#334155' : '#94a3b8';
    rounded(cx - 22, cy + radius + 6, 44, 7, 3);
    ctx.fill();

    // Türbin etiketi
    ctx.save();
    ctx.font = '700 12.5px Inter, Arial, sans-serif';
    ctx.fillStyle = dark ? '#f1f5f9' : '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, cx, cy + radius + 16);
    ctx.restore();
  }

  function render(p) {
    if (!ctx) return;
    const w = canvas.clientWidth || 640;
    const h = canvas.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dark = document.documentElement.dataset.theme === 'dark';
    const pal = dark ? {
      bgTop: '#071424',
      bgBot: '#0d2238',
      panelBg: 'rgba(12, 30, 49, 0.85)',
      panelBorder: '#2a5678',
      grid: 'rgba(148, 197, 235, 0.13)',
      axis: '#cbd5e1',
      text: '#f1f7ff',
      muted: '#94a3b8',
      aCol: '#fbbf24',
      bCol: '#38bdf8'
    } : {
      bgTop: '#f1f8ff',
      bgBot: '#e5f2fd',
      panelBg: '#ffffff',
      panelBorder: '#8bcbe8',
      grid: 'rgba(9, 93, 169, 0.11)',
      axis: '#1e293b',
      text: '#0f172a',
      muted: '#475569',
      aCol: '#d97706',
      bCol: '#0284c7'
    };

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.bgTop);
    bg.addColorStop(1, pal.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Üst bölüm: A ve B türbin rotorları
    const rotorR = Math.min(34, h * 0.092);
    const rotorY = h * 0.19;
    drawTurbineUnit(w * 0.28, rotorY, rotorR, p * tau * 4, (p * 2) % 1, pal.aCol, 'A Türbini · f(t)', dark);
    drawTurbineUnit(w * 0.72, rotorY, rotorR, p * tau * 2, p % 1, pal.bCol, 'B Türbini · g(t)', dark);

    // Alt bölüm: Canlı çift dalga titreşim frekansı monitörü (zaman etiketsiz — ipucu vermez)
    const boxX = 20;
    const boxY = h * 0.43;
    const boxW = w - 40;
    const boxH = h * 0.52;
    rounded(boxX, boxY, boxW, boxH, 12);
    ctx.fillStyle = pal.panelBg;
    ctx.fill();
    ctx.strokeStyle = pal.panelBorder;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    const plotL = boxX + 54;
    const plotR = boxX + boxW - 22;
    const plotT = boxY + 24;
    const plotB = boxY + boxH - 26;
    const plotW = plotR - plotL;
    const plotH = plotB - plotT;

    const toY = hz => plotB - ((hz - 100) / 200) * plotH;

    for (const hz of [120, 200, 280]) {
      const yy = toY(hz);
      line(plotL, yy, plotR, yy, pal.grid, hz === 200 ? 1.4 : 1, hz === 200 ? [5, 4] : []);
      ctx.save();
      ctx.font = '700 11.5px Inter, Arial, sans-serif';
      ctx.fillStyle = pal.muted;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(hz + ' Hz', plotL - 8, yy);
      ctx.restore();
    }

    line(plotL, plotB + 6, plotL, plotT - 10, pal.axis, 1.7);
    drawArrowHead(plotL, plotT - 10, 0, -1, 5.5, pal.axis);
    line(plotL - 4, plotB, plotR + 8, plotB, pal.axis, 1.7);
    drawArrowHead(plotR + 8, plotB, 1, 0, 5.5, pal.axis);

    ctx.save();
    ctx.font = '700 11.5px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.text;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText('t (saniye)', plotR + 6, plotB + 6);
    ctx.restore();

    const tShift = p * 24;
    const samples = 180;

    ctx.save();
    ctx.strokeStyle = pal.aCol;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = plotL + u * plotW;
      const y = toY(fVal(u * 24 + tShift));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = pal.bCol;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      const x = plotL + u * plotW;
      const y = toY(gVal(u * 24 + tShift));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    ctx.fillStyle = pal.aCol;
    ctx.beginPath();
    ctx.arc(plotL, toY(fVal(tShift)), 4.5, 0, tau);
    ctx.fill();
    ctx.fillStyle = pal.bCol;
    ctx.beginPath();
    ctx.arc(plotL, toY(gVal(tShift)), 4.5, 0, tau);
    ctx.fill();
  }

  function loop(now) {
    if (document.hidden) { rafId = null; lastFrameMs = null; return; }
    if (lastFrameMs === null) lastFrameMs = now;
    const dt = Math.min(100, now - lastFrameMs);
    lastFrameMs = now;

    if (playing) phase = (phase + dt / VISUAL_CYCLE_MS) % 1;
    render(phase);

    if (playing) rafId = requestAnimationFrame(loop);
    else rafId = null;
  }

  function ensureLoop() {
    if (rafId === null && !document.hidden) {
      lastFrameMs = null;
      rafId = requestAnimationFrame(loop);
    }
  }

  function updatePlayButton() {
    play.textContent = playing ? 'Duraklat' : 'Oynat';
  }

  play.addEventListener('click', () => {
    playing = !playing;
    updatePlayButton();
    if (playing) ensureLoop();
    else render(phase);
  });

  reset.addEventListener('click', () => {
    phase = 0;
    render(phase);
  });

  window.__redrawHarborMap = () => render(phase);
  new ResizeObserver(() => render(phase)).observe(canvas);
  new MutationObserver(() => render(phase)).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
  document.getElementById('examForm').addEventListener('submit', () => {
    playing = false;
    updatePlayButton();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      lastFrameMs = null;
    } else if (playing) {
      ensureLoop();
    }
  });

  updatePlayButton();
  render(phase);
  if (playing) ensureLoop();
})();
