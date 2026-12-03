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

  function drawTower(cx, baseY, height, color, label, wavePhase, dark) {
    const topY = baseY - height;
    const halfBase = 16;
    const halfTop = 4;

    // Kafes kule
    line(cx - halfBase, baseY, cx - halfTop, topY, color, 2);
    line(cx + halfBase, baseY, cx + halfTop, topY, color, 2);
    const segs = 4;
    for (let i = 0; i < segs; i++) {
      const y1 = baseY - (i * height) / segs;
      const y2 = baseY - ((i + 1) * height) / segs;
      const w1 = halfBase + ((halfTop - halfBase) * i) / segs;
      const w2 = halfBase + ((halfTop - halfBase) * (i + 1)) / segs;
      line(cx - w1, y1, cx + w2, y2, color, 1.1);
      line(cx + w1, y1, cx - w2, y2, color, 1.1);
      line(cx - w2, y2, cx + w2, y2, color, 1.2);
    }
    // Anten ucu
    line(cx, topY, cx, topY - 12, color, 2.2);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, topY - 13, 3.6, 0, tau);
    ctx.fill();

    // Yayılan radyo dalgaları (sol ve sağ yaylar)
    for (let k = 0; k < 3; k++) {
      const p = (wavePhase + k / 3) % 1;
      const r = 10 + p * 36;
      const alpha = (1 - p) * (dark ? 0.65 : 0.55);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, topY - 13, r, -0.75, 0.75);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, topY - 13, r, Math.PI - 0.75, Math.PI + 0.75);
      ctx.stroke();
      ctx.restore();
    }

    // İstasyon etiketi
    ctx.save();
    ctx.font = '700 12.5px Inter, Arial, sans-serif';
    ctx.fillStyle = dark ? '#f1f5f9' : '#0f172a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, cx, baseY + 6);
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

    // Arka plan
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, pal.bgTop);
    bg.addColorStop(1, pal.bgBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Üst bölüm: A ve B radyo istasyonu kuleleri
    const towerBaseY = h * 0.34;
    line(22, towerBaseY, w - 22, towerBaseY, pal.panelBorder, 1.5);
    drawTower(w * 0.28, towerBaseY, h * 0.21, pal.aCol, 'A İstasyonu · f(t)', (p * 2) % 1, dark);
    drawTower(w * 0.72, towerBaseY, h * 0.21, pal.bCol, 'B İstasyonu · g(t)', p % 1, dark);

    // Alt bölüm: Canlı çift dalga frekans monitörü (zaman etiketsiz — ipucu vermez)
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

    const toY = hz => plotB - ((hz - 100) / 200) * plotH; // 100 Hz .. 300 Hz

    // Yatay referans çizgileri (120, 200, 280 Hz)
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

    // Düşey eksen (Frekans) ve yatay zaman ekseni (sayısal t değeri gösterilmez)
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

    // Kayan dalga penceresi (24 sn'lik döngü sürekli akar, ipucu için belirli kökler işaretlenmez)
    const tShift = p * 24;
    const samples = 180;

    // A istasyonu: f(t) = 200 + 80 cos(πt/6) (düz çizgi)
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

    // B istasyonu: g(t) = 200 + 80 sin(πt/12) (kesikli çizgi)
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

    // Sol kenardaki anlık sinyal göstergesi noktaları
    const yA0 = toY(fVal(tShift));
    const yB0 = toY(gVal(tShift));
    ctx.fillStyle = pal.aCol;
    ctx.beginPath();
    ctx.arc(plotL, yA0, 4.5, 0, tau);
    ctx.fill();
    ctx.fillStyle = pal.bCol;
    ctx.beginPath();
    ctx.arc(plotL, yB0, 4.5, 0, tau);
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
