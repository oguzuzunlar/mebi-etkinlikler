(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');
  let t = 0, frame = null;
  const PREVIEW_MAX_T = 3.0; // 00:00 -> 03:00 (3 m -> 7 m) short preview

  function depthAt(hour) {
    return 7 - 4 * Math.cos(Math.PI * hour / 6);
  }
  function fmtHour(h) {
    const hh = Math.floor(h + 1e-6);
    const mm = Math.round((h - hh) * 60);
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }
  function rounded(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function badge(text, x, y, stroke, w) {
    ctx.font = '700 12.5px Arial, sans-serif';
    const bw = Math.max(44, ctx.measureText(text).width + 20), bh = 26;
    const bx = Math.max(bw / 2 + 8, Math.min(w - bw / 2 - 8, x));
    ctx.save();
    rounded(bx - bw / 2, y - bh / 2, bw, bh, 8);
    ctx.fillStyle = '#0f223d';
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#f8fbff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx, y + 0.5);
    ctx.restore();
  }

  function render(hour) {
    t = Math.max(0, Math.min(PREVIEW_MAX_T, hour));
    const d = depthAt(t);
    status.textContent = t >= PREVIEW_MAX_T
      ? 'Kısa önizleme (00:00–03:00) tamamlandı. 24 saatlik tüm gelgit döngüsünü matematiksel modelle inceleyiniz.'
      : 'Saat ' + fmtHour(t) + ' — anlık su derinliği: ' + d.toFixed(1).replace('.', ',') + ' m (su yükseliyor).';
    canvas.setAttribute('aria-label', 'Liman girişi kesit görünümü. ' + status.textContent);
    if (!ctx) return;

    const w = canvas.clientWidth || 640, h = canvas.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dark = document.documentElement.dataset.theme === 'dark';
    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, dark ? '#081529' : '#0f2747');
    sky.addColorStop(0.55, dark ? '#112a4a' : '#1b3f6e');
    sky.addColorStop(1, '#0b1d33');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Coordinate mapping: seabed at bottomY, 12 m at topY
    const bottomY = h - 42;
    const topY = 58;
    const pxPerM = (bottomY - topY) / 12;
    const yOf = m => bottomY - m * pxPerM;
    const waterY = yOf(d);

    // Reference dashed lines (3 m min, 7 m midline, 11 m max)
    const refs = [
      { m: 11, label: 'En yüksek: 11 m', color: '#7dd3fc' },
      { m: 7,  label: 'Ortalama: 7 m',   color: '#fde68a' },
      { m: 3,  label: 'En düşük: 3 m',   color: '#fca5a5' }
    ];
    refs.forEach(r => {
      const ry = yOf(r.m);
      ctx.save();
      ctx.strokeStyle = r.color + '88';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(76, ry); ctx.lineTo(w - 18, ry); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '700 11.5px Arial, sans-serif';
      ctx.fillStyle = r.color;
      ctx.textAlign = 'right';
      ctx.fillText(r.label, w - 22, ry - 5);
      ctx.restore();
    });

    // Animated water body
    const wg = ctx.createLinearGradient(0, waterY, 0, bottomY);
    wg.addColorStop(0, 'rgba(56, 189, 248, 0.72)');
    wg.addColorStop(0.45, 'rgba(14, 116, 144, 0.82)');
    wg.addColorStop(1, 'rgba(12, 45, 72, 0.96)');
    ctx.beginPath();
    ctx.moveTo(76, bottomY);
    ctx.lineTo(76, waterY);
    for (let x = 76; x <= w - 12; x += 8) {
      const wave = Math.sin((x * 0.045) + t * 5.2) * 3.2;
      ctx.lineTo(x, waterY + wave);
    }
    ctx.lineTo(w - 12, bottomY);
    ctx.closePath();
    ctx.fillStyle = wg;
    ctx.fill();

    // Water surface highlight
    ctx.strokeStyle = '#bae6fd';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let x = 76; x <= w - 12; x += 8) {
      const wave = Math.sin((x * 0.045) + t * 5.2) * 3.2;
      if (x === 76) ctx.moveTo(x, waterY + wave);
      else ctx.lineTo(x, waterY + wave);
    }
    ctx.stroke();

    // Floating cargo ship silhouette
    const sx = w * 0.50;
    const bob = Math.sin(t * 4.0) * 2.2;
    const sy = waterY + bob;
    ctx.save();
    ctx.translate(sx, sy);
    // Hull
    ctx.beginPath();
    ctx.moveTo(-62, -12); ctx.lineTo(66, -12);
    ctx.lineTo(52, 14); ctx.lineTo(-48, 14); ctx.closePath();
    ctx.fillStyle = '#b91c1c'; ctx.fill();
    ctx.strokeStyle = '#fecaca'; ctx.lineWidth = 1.4; ctx.stroke();
    // Deck & bridge
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(-46, -24, 34, 12);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(-4, -26, 26, 14);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(24, -26, 26, 14);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-38, -36, 18, 12);
    ctx.restore();

    // Seabed
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, bottomY, w, h - bottomY);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, bottomY); ctx.lineTo(w, bottomY); ctx.stroke();
    ctx.font = '700 11.5px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    ctx.fillText('Deniz Tabanı (0 m)', w * 0.54, bottomY + 24);

    // Left pier & depth ruler
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, topY - 12, 76, bottomY - topY + 12);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(76, topY - 12); ctx.lineTo(76, bottomY); ctx.stroke();

    ctx.font = '700 11px Arial, sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.textAlign = 'right';
    for (let m = 0; m <= 12; m += 2) {
      const my = yOf(m);
      ctx.beginPath(); ctx.moveTo(64, my); ctx.lineTo(76, my); ctx.stroke();
      ctx.fillText(m + ' m', 58, my + 4);
    }

    // Current depth pointer & badges
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(78, waterY); ctx.lineTo(88, waterY - 5); ctx.lineTo(88, waterY + 5); ctx.closePath();
    ctx.fill();

    badge('Saat: ' + fmtHour(t), 132, 26, '#38bdf8', w);
    badge('Derinlik: ' + d.toFixed(1).replace('.', ',') + ' m', 278, 26, '#fbbf24', w);
    badge('Periyot: 12 saat', w - 92, 26, '#a78bfa', w);
  }

  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    play.textContent = t >= PREVIEW_MAX_T ? 'Önizlemeyi tekrarla' : 'Kısa önizlemeyi oynat';
  }
  play.addEventListener('click', () => {
    if (frame !== null) { pause(); return; }
    if (t >= PREVIEW_MAX_T) render(0);
    const initial = t;
    let start;
    play.textContent = 'Duraklat';
    const tick = now => {
      if (start === undefined) start = now;
      render(initial + (now - start) * PREVIEW_MAX_T / 5200);
      if (t >= PREVIEW_MAX_T) pause();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
  reset.addEventListener('click', () => { pause(); render(0); });
  new ResizeObserver(() => render(t)).observe(canvas);
  new MutationObserver(() => render(t)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.getElementById('examForm').addEventListener('submit', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  render(0);
})();
