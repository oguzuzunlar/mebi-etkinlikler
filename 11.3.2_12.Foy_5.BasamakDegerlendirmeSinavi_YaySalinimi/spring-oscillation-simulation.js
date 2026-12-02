(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');
  let t = 0, frame = null;
  const PREVIEW_MAX_T = 2.5; // 0 -> 2.5 sn short preview

  function heightAt(sec) {
    return 60 + 20 * Math.sin(Math.PI * sec / 6);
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

  function render(sec) {
    t = Math.max(0, Math.min(PREVIEW_MAX_T, sec));
    const hVal = heightAt(t);
    status.textContent = t >= PREVIEW_MAX_T
      ? 'Kısa önizleme (0–2,5 sn) tamamlandı. 12 saniyelik tam salınımı matematiksel modelle inceleyiniz.'
      : 't = ' + t.toFixed(1).replace('.', ',') + ' sn — kütlenin yerden yüksekliği: ' + hVal.toFixed(1).replace('.', ',') + ' cm (yukarı çıkıyor).';
    canvas.setAttribute('aria-label', 'Düşey yay-kütle salınım düzeneği. ' + status.textContent);
    if (!ctx) return;

    const w = canvas.clientWidth || 640, h = canvas.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const dark = document.documentElement.dataset.theme === 'dark';
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, dark ? '#081326' : '#0f2342');
    bg.addColorStop(1, dark ? '#111c36' : '#1b2b52');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Layout: left ruler + spring rig, right mini live trace
    const ceilingY = 56;
    const floorY = h - 34;
    // Map heights 25..95 cm -> floorY..ceilingY+20
    const yOf = cm => floorY - ((cm - 25) / 70) * (floorY - (ceilingY + 18));
    const springX = w * 0.31;
    const massY = yOf(hVal);

    // Reference lines (80, 60, 40 cm)
    const refs = [
      { cm: 80, label: 'En üst: 80 cm', color: '#7dd3fc' },
      { cm: 60, label: 'Denge: 60 cm', color: '#fde68a' },
      { cm: 40, label: 'En alt: 40 cm', color: '#fca5a5' }
    ];
    refs.forEach(r => {
      const ry = yOf(r.cm);
      ctx.save();
      ctx.strokeStyle = r.color + '77';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(64, ry); ctx.lineTo(w - 18, ry); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '700 11px Arial, sans-serif';
      ctx.fillStyle = r.color;
      ctx.textAlign = 'right';
      ctx.fillText(r.label, w - 20, ry - 5);
      ctx.restore();
    });

    // Left vertical ruler
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(62, ceilingY); ctx.lineTo(62, floorY); ctx.stroke();
    ctx.font = '700 10.5px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'right';
    for (let cm = 30; cm <= 90; cm += 10) {
      const cy = yOf(cm);
      ctx.beginPath(); ctx.moveTo(54, cy); ctx.lineTo(62, cy); ctx.stroke();
      ctx.fillText(cm + ' cm', 50, cy + 3.5);
    }

    // Ceiling beam & floor
    ctx.fillStyle = '#475569';
    ctx.fillRect(springX - 66, ceilingY - 12, 132, 12);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(springX - 66, ceilingY); ctx.lineTo(springX + 66, ceilingY); ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.strokeStyle = '#94a3b8';
    ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(w, floorY); ctx.stroke();
    ctx.font = '700 11px Arial, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    ctx.fillText('Zemin (Referans Düzlemi)', w * 0.52, floorY + 20);

    // Coiled metallic spring from ceilingY to massY - 22
    const topEnd = ceilingY + 12;
    const botEnd = massY - 22;
    const coils = 11;
    ctx.save();
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(springX, ceilingY);
    ctx.lineTo(springX, topEnd);
    for (let i = 0; i < coils; i++) {
      const y1 = topEnd + ((i + 0.25) / coils) * (botEnd - topEnd);
      const y2 = topEnd + ((i + 0.75) / coils) * (botEnd - topEnd);
      ctx.lineTo(springX + 16, y1);
      ctx.lineTo(springX - 16, y2);
    }
    ctx.lineTo(springX, botEnd);
    ctx.lineTo(springX, massY - 16);
    ctx.stroke();
    ctx.restore();

    // Suspended mass block
    ctx.save();
    rounded(springX - 24, massY - 16, 48, 32, 7);
    const mg = ctx.createLinearGradient(springX - 24, massY - 16, springX + 24, massY + 16);
    mg.addColorStop(0, '#38bdf8');
    mg.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = mg;
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 12px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m', springX, massY);
    ctx.restore();

    // Right side live preview graph (t in [0, 3])
    const gx0 = w * 0.50, gx1 = w - 26;
    ctx.strokeStyle = '#64748b88';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(gx0, yOf(88)); ctx.lineTo(gx0, yOf(32)); ctx.stroke();
    ctx.beginPath();
    for (let s = 0; s <= t; s += 0.04) {
      const px = gx0 + (s / 3.0) * (gx1 - gx0);
      const py = yOf(heightAt(s));
      if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Current dot & dashed connector from mass to curve
    const curX = gx0 + (t / 3.0) * (gx1 - gx0);
    ctx.save();
    ctx.strokeStyle = '#fbbf2488';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(springX + 24, massY); ctx.lineTo(curX, massY); ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.arc(curX, massY, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();

    badge('t = ' + t.toFixed(1).replace('.', ',') + ' sn', 110, 24, '#38bdf8', w);
    badge('Yükseklik: ' + hVal.toFixed(1).replace('.', ',') + ' cm', 265, 24, '#fbbf24', w);
    badge('Periyot: 12 sn', w - 82, 24, '#a78bfa', w);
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
      render(initial + (now - start) * PREVIEW_MAX_T / 4800);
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
