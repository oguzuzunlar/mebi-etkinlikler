(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');

  const TOWER_H = 12;          // Kule yüksekliği (m)
  const RUNWAY_HALF = 24;      // Pist [-24, 24] m (toplam 48 m)
  const PERIOD = 24;           // Tarama periyodu (sn)
  const PREVIEW_START_T = 0.6; // Kısa önizleme başlangıç anı (sn)
  const PREVIEW_MAX_T = 5.2;   // Kısa önizleme bitiş anı (sn) — Q1(44), Q2(8;16), Q3(6;18) anlarını ifşa etmez

  let t = PREVIEW_START_T;
  let frame = null;
  const tau = Math.PI * 2;

  function model(time) {
    const theta = (Math.PI * time) / PERIOD; // doğu yatayından aşağı alçalma açısı
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const x = sinT > 1e-6 ? TOWER_H * (cosT / sinT) : null;
    const hit = x !== null && Math.abs(x) <= RUNWAY_HALF + 1e-8;
    return { theta, dx: cosT, dy: sinT, x, hit };
  }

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

  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  function badge(text, x, y, color, w) {
    ctx.font = '700 12.5px Inter, Arial, sans-serif';
    const bw = Math.max(30, ctx.measureText(text).width + 20);
    const bh = 25;
    const cx = Math.max(bw / 2 + 8, Math.min(w - bw / 2 - 8, x));
    ctx.save();
    ctx.shadowColor = '#0008';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 2;
    const g = ctx.createLinearGradient(0, y - bh / 2, 0, y + bh / 2);
    g.addColorStop(0, '#223a5c');
    g.addColorStop(1, '#0f2038');
    rounded(cx - bw / 2, y - bh / 2, bw, bh, 8);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.fillStyle = '#f5faff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y + 0.5);
    ctx.restore();
  }

  function drawDrone(cx, cy, dark) {
    ctx.save();
    const bodyColor = dark ? '#cbd5e1' : '#e2e8f0';
    // İHA silüeti (dekoratif, ölçeğe bağlam katar)
    line(cx - 22, cy, cx + 22, cy, '#94a3b8', 2.2);
    ctx.fillStyle = bodyColor;
    rounded(cx - 10, cy - 4, 20, 8, 4);
    ctx.fill();
    // Rotorlar
    line(cx - 28, cy - 5, cx - 14, cy - 5, '#58d7ff', 2);
    line(cx + 14, cy - 5, cx + 28, cy - 5, '#58d7ff', 2);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, cy + 4.5, 2.2, 0, tau);
    ctx.fill();
    ctx.restore();
  }

  function render(time) {
    t = Math.max(PREVIEW_START_T, Math.min(PREVIEW_MAX_T, time));
    const state = model(t);

    if (t >= PREVIEW_MAX_T) {
      status.textContent = 'Kısa başlangıç önizlemesi tamamlandı. Tarama döngüsünün tamamını matematiksel modelle inceleyiniz.';
    } else if (state.hit) {
      status.textContent = 'Optik tarama ışını pistin doğu (pozitif) bölümü üzerinde ilerliyor (iz: P).';
    } else {
      status.textContent = 'Optik tarama ışını doğu yönünden aşağıya doğru taranarak pist sınırına yaklaşıyor.';
    }

    canvas.setAttribute(
      'aria-label',
      'İHA pisti ve 12 metre yüksekliğindeki optik izleme kulesinin yandan görünümü. ' + status.textContent
    );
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
    const scaleX = (w - 56) / (RUNWAY_HALF * 2);
    const scaleY = Math.min(scaleX * 1.15, (h * 0.44) / TOWER_H);
    const ox = w / 2;
    const groundY = h * 0.72;
    const ky = groundY - TOWER_H * scaleY;
    const leftX = ox - RUNWAY_HALF * scaleX;
    const rightX = ox + RUNWAY_HALF * scaleX;

    // Gökyüzü arka planı
    const sky = ctx.createLinearGradient(0, 0, 0, groundY);
    if (dark) {
      sky.addColorStop(0, '#061124');
      sky.addColorStop(0.65, '#0c213d');
      sky.addColorStop(1, '#132f50');
    } else {
      sky.addColorStop(0, '#0f2847');
      sky.addColorStop(0.65, '#193b63');
      sky.addColorStop(1, '#26527f');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, groundY);

    // Zemin arka planı
    const ground = ctx.createLinearGradient(0, groundY, 0, h);
    ground.addColorStop(0, dark ? '#0b1826' : '#12263c');
    ground.addColorStop(1, dark ? '#060d16' : '#0b1929');
    ctx.fillStyle = ground;
    ctx.fillRect(0, groundY, w, h - groundY);

    // Arka plan yıldız/atmosfer noktaları
    ctx.fillStyle = '#cfe6ff';
    for (let i = 0; i < 24; i++) {
      ctx.globalAlpha = 0.08 + (i % 4) * 0.04;
      ctx.beginPath();
      ctx.arc(18 + ((i * 149) % Math.max(1, w - 36)), 20 + ((i * 47) % Math.max(1, groundY - 60)), i % 5 === 0 ? 1.5 : 0.8, 0, tau);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Dekoratif İHA (batı üstte sabit süzülür)
    drawDrone(leftX + (ox - leftX) * 0.34, ky - 14, dark);

    // Pist yüzeyi [-24, 24]
    glow(ox, groundY + 6, (rightX - leftX) * 0.52, '#38bdf822');
    const runwayGrad = ctx.createLinearGradient(0, groundY, 0, groundY + 22);
    runwayGrad.addColorStop(0, '#475f7d');
    runwayGrad.addColorStop(0.25, '#2b3e57');
    runwayGrad.addColorStop(1, '#162436');
    rounded(leftX, groundY, rightX - leftX, 22, 4);
    ctx.fillStyle = runwayGrad;
    ctx.fill();
    line(leftX, groundY, rightX, groundY, '#b8d7ff', 2.4);

    // Pist merkez çizgileri
    for (let i = 1; i < 12; i++) {
      const mx = leftX + (i * (rightX - leftX)) / 12;
      line(mx - 6, groundY + 11, mx + 6, groundY + 11, '#e2f1ff55', 1.6);
    }

    // Pist sınır direkleri (-24 m ve +24 m)
    for (const sx of [leftX, rightX]) {
      glow(sx, groundY, 12, '#34d39955');
      line(sx, groundY - 7, sx, groundY + 6, '#a7f3d0', 3);
    }

    // Yön etiketleri (Batı - / Doğu +)
    ctx.save();
    ctx.font = '700 11.5px Inter, Arial, sans-serif';
    ctx.fillStyle = '#bae6fd';
    ctx.textAlign = 'left';
    ctx.fillText('← Batı (−)', leftX, groundY - 13);
    ctx.textAlign = 'right';
    ctx.fillText('Doğu (+) →', rightX, groundY - 13);
    ctx.restore();

    // Optik izleme kulesi (O'dan K'ye, 12 m kafes yapı)
    const halfBase = 10;
    const halfTop = 5;
    line(ox - halfBase, groundY, ox - halfTop, ky, '#93c5fd', 2);
    line(ox + halfBase, groundY, ox + halfTop, ky, '#93c5fd', 2);
    const levels = 4;
    for (let i = 0; i < levels; i++) {
      const y1 = groundY - (i * (groundY - ky)) / levels;
      const y2 = groundY - ((i + 1) * (groundY - ky)) / levels;
      const w1 = halfBase + ((halfTop - halfBase) * i) / levels;
      const w2 = halfBase + ((halfTop - halfBase) * (i + 1)) / levels;
      line(ox - w1, y1, ox + w2, y2, '#60a5fa66', 1.1);
      line(ox + w1, y1, ox - w2, y2, '#60a5fa66', 1.1);
      line(ox - w2, y2, ox + w2, y2, '#93c5fd88', 1.1);
    }
    // Diklik işareti (KO ⊥ pist)
    const rSize = 13;
    ctx.fillStyle = '#d8f7ff1e';
    ctx.fillRect(ox + halfBase, groundY - rSize, rSize, rSize);
    line(ox + halfBase + rSize, groundY - rSize, ox + halfBase + rSize, groundY, '#dbe9ffcc', 1.3);
    line(ox + halfBase, groundY - rSize, ox + halfBase + rSize, groundY - rSize, '#dbe9ffcc', 1.3);
    ctx.fillStyle = '#e7f7ff';
    ctx.beginPath();
    ctx.arc(ox + halfBase + rSize / 2, groundY - rSize / 2, 1.6, 0, tau);
    ctx.fill();

    // Yükseklik ölçü çizgisi (12 m)
    const dimX = ox - 36;
    line(dimX, ky, dimX, groundY, '#b3c8e788', 1.1, [3, 4]);
    line(dimX - 5, ky, dimX + 5, ky, '#b3c8e7', 1.2);
    line(dimX - 5, groundY, dimX + 5, groundY, '#b3c8e7', 1.2);
    badge('12 m', dimX - 30, (ky + groundY) / 2, '#7597cb', w);

    // Doğu yatay referans ışını (θ = 0 yönü)
    const refLen = Math.min(115, rightX - ox - 10);
    line(ox, ky, ox + refLen, ky, '#fde68acc', 1.8, [6, 4]);
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.moveTo(ox + refLen + 6, ky);
    ctx.lineTo(ox + refLen - 3, ky - 4);
    ctx.lineTo(ox + refLen - 3, ky + 4);
    ctx.closePath();
    ctx.fill();

    // Açı yayı (θ)
    const arcR = 38;
    ctx.save();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, ky, arcR, 0, state.theta, false);
    ctx.stroke();
    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 13px Inter, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const midA = Math.max(0.14, state.theta / 2);
    ctx.fillText('θ', ox + (arcR + 12) * Math.cos(midA), ky + (arcR + 12) * Math.sin(midA));
    ctx.restore();

    // Optik tarama ışını (K'den piste)
    const beamColor = '#38e8ff';
    let endX, endY;
    if (state.hit) {
      endX = ox + state.x * scaleX;
      endY = groundY;
    } else {
      // Kule tepesinden pist yüzeyine veya sağ kenara kadar çiz
      const tRight = state.dx > 1e-6 ? (w - 10 - ox) / state.dx : Infinity;
      const tGround = state.dy > 1e-6 ? (groundY - ky) / state.dy : Infinity;
      const dist = Math.min(tRight, tGround);
      endX = ox + dist * state.dx;
      endY = ky + dist * state.dy;
    }

    ctx.save();
    ctx.shadowColor = beamColor;
    ctx.shadowBlur = 16;
    ctx.globalAlpha = 0.2;
    line(ox, ky, endX, endY, beamColor, 10);
    ctx.globalAlpha = 1;
    line(ox, ky, endX, endY, beamColor, 2.5);
    ctx.restore();

    // Işın üzerindeki yön oku
    const segLen = Math.hypot(endX - ox, endY - ky);
    if (segLen > 45) {
      const ux = (endX - ox) / segLen;
      const uy = (endY - ky) / segLen;
      const ax = ox + segLen * 0.58 * ux;
      const ay = ky + segLen * 0.58 * uy;
      ctx.fillStyle = beamColor;
      ctx.beginPath();
      ctx.moveTo(ax + 7 * ux, ay + 7 * uy);
      ctx.lineTo(ax - 5 * ux - 4 * uy, ay - 5 * uy + 4 * ux);
      ctx.lineTo(ax - 5 * ux + 4 * uy, ay - 5 * uy - 4 * ux);
      ctx.closePath();
      ctx.fill();
    }

    // Pist üzerindeki optik iz P
    if (state.hit) {
      glow(endX, groundY, 24, '#38e8ff66');
      ctx.fillStyle = beamColor;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(endX, groundY, 6, 0, tau);
      ctx.fill();
      ctx.stroke();

      const pLabelX = Math.max(26, Math.min(w - 26, endX));
      const pLabelY = groundY + 48;
      line(endX, groundY + 8, pLabelX, pLabelY - 14, '#38e8ffb0', 1.2);
      badge('P', pLabelX, pLabelY, beamColor, w);
    }

    // K kamera başlığı
    glow(ox, ky, 26, '#58d7ff44');
    ctx.beginPath();
    ctx.arc(ox, ky, 11, 0, tau);
    ctx.fillStyle = '#102542';
    ctx.fill();
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ox, ky, 4.5, 0, tau);
    ctx.fillStyle = '#e0f2fe';
    ctx.fill();

    // K ve O etiketleri
    line(ox - 10, ky - 8, ox - 24, ky - 22, '#a1bcdd99', 1);
    badge('K', ox - 36, ky - 28, '#93c5fd', w);

    line(ox, groundY + 22, ox, groundY + 35, '#a1bcdd99', 1);
    badge('O', ox, groundY + 48, '#93c5fd', w);

    // Pist uzunluk ve sınır rozetleri
    badge('−24 m', leftX + 24, groundY + 48, '#34d399', w);
    badge('+24 m', rightX - 24, groundY + 48, '#34d399', w);
    badge('Pist uzunluğu: 48 m', ox, groundY + 82, '#60a5fa', w);
  }

  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    play.textContent = t >= PREVIEW_MAX_T ? 'Önizlemeyi tekrarla' : 'Kısa önizlemeyi oynat';
  }

  play.addEventListener('click', () => {
    if (frame !== null) { pause(); return; }
    if (t >= PREVIEW_MAX_T) render(PREVIEW_START_T);
    const initial = t;
    let start;
    play.textContent = 'Duraklat';
    const tick = now => {
      if (start === undefined) start = now;
      const nextT = initial + ((now - start) * (PREVIEW_MAX_T - PREVIEW_START_T)) / 5200;
      render(nextT);
      if (t >= PREVIEW_MAX_T) pause();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });

  reset.addEventListener('click', () => { pause(); render(PREVIEW_START_T); });

  window.__redrawHarborMap = () => render(t);
  new ResizeObserver(() => render(t)).observe(canvas);
  new MutationObserver(() => render(t)).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
  document.getElementById('examForm').addEventListener('submit', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  render(PREVIEW_START_T);
})();
