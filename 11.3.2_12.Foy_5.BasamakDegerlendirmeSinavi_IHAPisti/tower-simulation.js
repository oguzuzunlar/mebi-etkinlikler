(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');

  const TOWER_H = 12;          // K(0,0) -> y = -12
  const RUNWAY_HALF = 24;      // A(-24,-12) -> B(24,-12)
  const PERIOD = 24;           // 24 sn periyot
  const PREVIEW_START_T = 0.6; // Kısa önizleme başlangıcı (sn)
  const PREVIEW_MAX_T = 5.2;   // Kısa önizleme bitişi (sn) — kritik soru anlarını ifşa etmez

  let t = PREVIEW_START_T;
  let frame = null;
  const tau = Math.PI * 2;

  function model(time) {
    const theta = (Math.PI * time) / PERIOD; // +x ekseninden negatif (saat) yönde açı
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

  function pill(text, x, y, borderColor, bgColor, textColor, w) {
    ctx.font = '700 12px Inter, Arial, sans-serif';
    const bw = Math.max(28, ctx.measureText(text).width + 16);
    const bh = 23;
    const cx = Math.max(bw / 2 + 6, Math.min(w - bw / 2 - 6, x));
    ctx.save();
    rounded(cx - bw / 2, y - bh / 2, bw, bh, 7);
    ctx.fillStyle = bgColor;
    ctx.fill();
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, y + 0.5);
    ctx.restore();
  }

  function drawArrowHead(x, y, ux, uy, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + size * ux, y + size * uy);
    ctx.lineTo(x - size * 0.7 * ux - size * 0.55 * uy, y - size * 0.7 * uy + size * 0.55 * ux);
    ctx.lineTo(x - size * 0.7 * ux + size * 0.55 * uy, y - size * 0.7 * uy - size * 0.55 * ux);
    ctx.closePath();
    ctx.fill();
  }

  function render(time) {
    t = Math.max(PREVIEW_START_T, Math.min(PREVIEW_MAX_T, time));
    const state = model(t);

    if (t >= PREVIEW_MAX_T) {
      status.textContent = 'Kısa başlangıç önizlemesi tamamlandı. Tarama döngüsünün tamamını matematiksel modelle inceleyiniz.';
    } else if (state.hit) {
      status.textContent = 'Optik tarama ışını y = −12 doğrusu üzerindeki pistte ilerliyor (iz: P).';
    } else {
      status.textContent = 'Optik tarama ışını +x ekseninden negatif yönde dönerek pistin B(24, −12) ucuna yaklaşıyor.';
    }

    canvas.setAttribute(
      'aria-label',
      'Dik koordinat düzleminde K(0, 0) orijinindeki kamera başlığı ve y = −12 doğrusundaki A(−24, −12) ile B(24, −12) arası pist modeli. ' + status.textContent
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

    // Ders kitabı standardı renk paleti (Gündüz: beyaz/açık grid, Gece: koyu teknik plan)
    const pal = dark ? {
      bg: '#091829',
      gridMinor: 'rgba(148, 197, 235, 0.08)',
      gridMajor: 'rgba(148, 197, 235, 0.19)',
      axis: '#cbd5e1',
      axisLabel: '#f1f5f9',
      tickText: '#94a3b8',
      tower: '#60a5fa',
      towerFill: 'rgba(56, 189, 248, 0.14)',
      runwayLine: '#94a3b8',
      runwayBody: '#1e3a5f',
      runwayBorder: '#38bdf8',
      runwayDash: 'rgba(226, 232, 240, 0.5)',
      beam: '#38e8ff',
      beamGlow: 'rgba(56, 232, 255, 0.22)',
      arc: '#fbbf24',
      pointP: '#38e8ff',
      pointEnd: '#34d399',
      pillBg: '#0f2740',
      pillText: '#f1f7ff',
      projLine: 'rgba(56, 232, 255, 0.45)'
    } : {
      bg: '#fafdff',
      gridMinor: 'rgba(9, 93, 169, 0.07)',
      gridMajor: 'rgba(9, 93, 169, 0.16)',
      axis: '#1e293b',
      axisLabel: '#0f172a',
      tickText: '#475569',
      tower: '#1d4ed8',
      towerFill: 'rgba(37, 99, 235, 0.08)',
      runwayLine: '#94a3b8',
      runwayBody: '#dbeafe',
      runwayBorder: '#095da9',
      runwayDash: 'rgba(9, 93, 169, 0.45)',
      beam: '#d9264b',
      beamGlow: 'rgba(217, 38, 75, 0.16)',
      arc: '#d97706',
      pointP: '#d9264b',
      pointEnd: '#087b57',
      pillBg: '#ffffff',
      pillText: '#0f172a',
      projLine: 'rgba(217, 38, 75, 0.45)'
    };

    // Arka plan
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, w, h);

    // 1:1 gerçek geometrik ölçek (açılar bozulmaz)
    const scale = Math.min((w - 56) / 56, (h - 72) / 30);
    const ox = w / 2;
    const oy = h * 0.30; // K(0, 0) orijin konumu
    const toX = x => ox + x * scale;
    const toY = y => oy - y * scale;

    // Koordinat ızgarası (4 birim aralık, 12 birim ana çizgi)
    const minX = Math.floor(-ox / scale / 4) * 4;
    const maxX = Math.ceil((w - ox) / scale / 4) * 4;
    const minY = Math.floor(-(h - oy) / scale / 4) * 4;
    const maxY = Math.ceil(oy / scale / 4) * 4;

    for (let gx = minX; gx <= maxX; gx += 4) {
      const px = toX(gx);
      const major = gx % 12 === 0;
      line(px, 12, px, h - 12, major ? pal.gridMajor : pal.gridMinor, major ? 1.1 : 0.8);
    }
    for (let gy = minY; gy <= maxY; gy += 4) {
      const py = toY(gy);
      const major = gy % 12 === 0;
      line(14, py, w - 14, py, major ? pal.gridMajor : pal.gridMinor, major ? 1.1 : 0.8);
    }

    // x ve y eksenleri
    line(16, oy, w - 16, oy, pal.axis, 1.8);
    drawArrowHead(w - 18, oy, 1, 0, 6.5, pal.axis);
    line(ox, h - 14, ox, 16, pal.axis, 1.8);
    drawArrowHead(ox, 18, 0, -1, 6.5, pal.axis);

    // Eksen isimleri (x, y)
    ctx.save();
    ctx.font = '700 14px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.axisLabel;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('x', w - 14, oy - 7);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('y', ox + 8, 12);
    ctx.restore();

    // Eksen ölçek işaretleri (-24, -12, 12, 24 ve -12)
    ctx.save();
    ctx.font = '600 11.5px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.tickText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (const tx of [-24, -12, 12, 24]) {
      const px = toX(tx);
      line(px, oy - 4, px, oy + 4, pal.axis, 1.3);
      ctx.fillText(tx < 0 ? '−' + Math.abs(tx) : String(tx), px, oy - 7);
    }
    const y12 = toY(-TOWER_H);
    line(ox - 4, y12, ox + 4, y12, pal.axis, 1.3);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('−12', ox - 8, y12 - 10);
    ctx.restore();

    // y = -12 doğrusunun uzantısı (kesikli)
    line(18, y12, w - 18, y12, pal.runwayLine, 1.2, [5, 5]);
    ctx.save();
    ctx.font = '700 11.5px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.tickText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('y = −12', 18, y12 - 5);
    ctx.restore();

    // Kule çizimi: O(0, -12) ile K(0, 0) arası (hafif kafes yapı)
    const halfBase = 8;
    const halfTop = 4;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ox - halfBase, y12);
    ctx.lineTo(ox - halfTop, oy);
    ctx.lineTo(ox + halfTop, oy);
    ctx.lineTo(ox + halfBase, y12);
    ctx.closePath();
    ctx.fillStyle = pal.towerFill;
    ctx.fill();
    line(ox - halfBase, y12, ox - halfTop, oy, pal.tower, 1.6);
    line(ox + halfBase, y12, ox + halfTop, oy, pal.tower, 1.6);
    for (let i = 1; i <= 3; i++) {
      const yy = y12 - (i * (y12 - oy)) / 4;
      const hw = halfBase + ((halfTop - halfBase) * i) / 4;
      line(ox - hw, yy, ox + hw, yy, pal.tower, 1);
    }
    ctx.restore();

    // Diklik işareti O(0, -12) köşesinde
    const rSize = 11;
    line(ox + rSize, y12 - rSize, ox + rSize, y12, pal.axis, 1.2);
    line(ox, y12 - rSize, ox + rSize, y12 - rSize, pal.axis, 1.2);
    ctx.fillStyle = pal.axis;
    ctx.beginPath();
    ctx.arc(ox + rSize / 2, y12 - rSize / 2, 1.4, 0, tau);
    ctx.fill();

    // Pist şeridi: A(-24, -12) ile B(24, -12) arası
    const leftX = toX(-RUNWAY_HALF);
    const rightX = toX(RUNWAY_HALF);
    rounded(leftX, y12 - 5, rightX - leftX, 10, 4);
    ctx.fillStyle = pal.runwayBody;
    ctx.fill();
    ctx.strokeStyle = pal.runwayBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    line(leftX + 10, y12, rightX - 10, y12, pal.runwayDash, 1.4, [8, 6]);

    // A(-24, -12), O(0, -12) ve B(24, -12) noktaları
    for (const pt of [
      { x: leftX, color: pal.pointEnd },
      { x: ox, color: pal.tower },
      { x: rightX, color: pal.pointEnd }
    ]) {
      ctx.fillStyle = pt.color;
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pt.x, y12, 4.6, 0, tau);
      ctx.fill();
      ctx.stroke();
    }

    // Negatif yönlü açı yayı θ (orijinde +x ekseninden saat yönünde)
    const arcR = Math.max(28, Math.min(46, 3.6 * scale));
    ctx.save();
    ctx.strokeStyle = pal.arc;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(ox, oy, arcR, 0, state.theta, false);
    ctx.stroke();
    // Yay ucuna yön oku
    if (state.theta > 0.12) {
      const tipX = ox + arcR * Math.cos(state.theta);
      const tipY = oy + arcR * Math.sin(state.theta);
      drawArrowHead(tipX, tipY, -Math.sin(state.theta), Math.cos(state.theta), 5, pal.arc);
    }
    ctx.fillStyle = pal.arc;
    ctx.font = '700 13.5px Inter, Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const midA = Math.max(0.14, state.theta / 2);
    ctx.fillText('θ', ox + (arcR + 10) * Math.cos(midA), oy + (arcR + 10) * Math.sin(midA));
    ctx.restore();

    // Optik tarama ışını K(0,0) -> P(x, -12)
    let endX, endY;
    if (state.hit) {
      endX = toX(state.x);
      endY = y12;
    } else {
      const tRight = state.dx > 1e-6 ? (w - 14 - ox) / state.dx : Infinity;
      const tGround = state.dy > 1e-6 ? (y12 - oy) / state.dy : Infinity;
      const dist = Math.min(tRight, tGround);
      endX = ox + dist * state.dx;
      endY = oy + dist * state.dy;
    }

    line(ox, oy, endX, endY, pal.beamGlow, 9);
    line(ox, oy, endX, endY, pal.beam, 2.4);

    const segLen = Math.hypot(endX - ox, endY - oy);
    if (segLen > 48) {
      const ux = (endX - ox) / segLen;
      const uy = (endY - oy) / segLen;
      drawArrowHead(ox + segLen * 0.56 * ux, oy + segLen * 0.56 * uy, ux, uy, 6, pal.beam);
    }

    // Pist üzerindeki optik iz P(x, -12) ve x-eksenine dik izdüşümü
    if (state.hit) {
      line(endX, oy, endX, y12, pal.projLine, 1.3, [4, 4]);
      ctx.fillStyle = pal.pointP;
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(endX, y12, 5.8, 0, tau);
      ctx.fill();
      ctx.stroke();

      const pLabelY = y12 + 34;
      line(endX, y12 + 6, endX, pLabelY - 12, pal.beam, 1.2);
      pill('P(x, −12)', endX, pLabelY, pal.beam, pal.pillBg, pal.pillText, w);
    }

    // Orijin noktası K(0, 0)
    ctx.fillStyle = pal.tower;
    ctx.strokeStyle = pal.bg;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 5.5, 0, tau);
    ctx.fill();
    ctx.stroke();
    pill('K(0, 0)', ox - 44, oy - 24, pal.tower, pal.pillBg, pal.pillText, w);

    // A, O, B etiketleri (çakışmayı önleyen temiz yerleşim)
    pill('A(−24, −12)', leftX + 34, y12 + 34, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('O(0, −12)', ox, y12 + 34, pal.tower, pal.pillBg, pal.pillText, w);
    pill('B(24, −12)', rightX - 34, y12 + 66, pal.pointEnd, pal.pillBg, pal.pillText, w);

    // Alt uzunluk bilgisi
    pill('Pist: [−24, 24] (48 m)', leftX + 92, y12 + 66, pal.runwayBorder, pal.pillBg, pal.pillText, w);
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
