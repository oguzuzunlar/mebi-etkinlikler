(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');

  const OFFSHORE_D = 12;       // O(0,0) -> y=-12 kıyı uzaklığı (m)
  const COAST_HALF = 24;       // A(-24,-12) -> B(24,-12) kıyı şeridi (48 m)
  const PERIOD = 24;           // 24 sn periyot (π radyan)
  const PREVIEW_START_T = 0.6; // Kısa önizleme başlangıcı (sn)
  const PREVIEW_MAX_T = 5.2;   // Kısa önizleme bitişi (sn) — kritik soru anlarını ifşa etmez

  let t = PREVIEW_START_T;
  let playing = false;
  let playStartMs = null;
  let playInitialT = PREVIEW_START_T;
  let rafId = null;
  const tau = Math.PI * 2;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ambientStartMs = performance.now();

  function model(time) {
    const theta = (Math.PI * time) / PERIOD; // +x ekseninden negatif (saat) yönde açı
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const x = sinT > 1e-6 ? OFFSHORE_D * (cosT / sinT) : null;
    const hit = x !== null && Math.abs(x) <= COAST_HALF + 1e-8;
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
    const bw = Math.max(26, ctx.measureText(text).width + 14);
    const bh = 22;
    const cx = Math.max(bw / 2 + 6, Math.min(w - bw / 2 - 6, x));
    ctx.save();
    rounded(cx - bw / 2, y - bh / 2, bw, bh, 7);
    ctx.fillStyle = bgColor;
    ctx.fill();
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.25;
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
    ctx.lineTo(x - size * 0.72 * ux - size * 0.56 * uy, y - size * 0.72 * uy + size * 0.56 * ux);
    ctx.lineTo(x - size * 0.72 * ux + size * 0.56 * uy, y - size * 0.72 * uy - size * 0.56 * ux);
    ctx.closePath();
    ctx.fill();
  }

  function drawSeaBackdrop(w, h, y12, leftX, rightX, phase, dark) {
    // Deniz yüzeyi (y=-12 üstü — kuş bakışı)
    const sea = ctx.createLinearGradient(0, 0, 0, y12);
    if (dark) {
      sea.addColorStop(0, '#061529');
      sea.addColorStop(0.7, '#0a223d');
      sea.addColorStop(1, '#103152');
    } else {
      sea.addColorStop(0, '#e3f3ff');
      sea.addColorStop(0.75, '#eef8ff');
      sea.addColorStop(1, '#d9effe');
    }
    ctx.fillStyle = sea;
    ctx.fillRect(0, 0, w, y12);

    // Kıyı / kumsal (y=-12 altı — kuş bakışı)
    const sand = ctx.createLinearGradient(0, y12, 0, h);
    if (dark) {
      sand.addColorStop(0, '#1f2937');
      sand.addColorStop(0.3, '#17202b');
      sand.addColorStop(1, '#101822');
    } else {
      sand.addColorStop(0, '#f7ecd5');
      sand.addColorStop(0.35, '#faf2e1');
      sand.addColorStop(1, '#fdf8ee');
    }
    ctx.fillStyle = sand;
    ctx.fillRect(0, y12, w, h - y12);

    // Kıyı köpük şeridi
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(186, 230, 253, 0.14)' : 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(0, y12 - 3, w, 4);
    ctx.restore();

    // Hafif hareket eden deniz dalga çizgileri
    ctx.save();
    ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.16)' : 'rgba(9, 93, 169, 0.13)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      const wy = 28 + i * ((y12 - 44) / 6);
      const wx = ((i * 117 + phase * (10 + (i % 3) * 4)) % (w + 60)) - 30;
      ctx.beginPath();
      ctx.moveTo(wx - 16, wy);
      ctx.quadraticCurveTo(wx - 8, wy - 3, wx, wy);
      ctx.quadraticCurveTo(wx + 8, wy + 3, wx + 16, wy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBoat(x, y, phase, dark) {
    ctx.save();
    ctx.translate(x, y);

    // Tekne arkasında hafif V köpük izi (kuş bakışı)
    const wakeColor = dark ? 'rgba(125, 211, 252, 0.25)' : 'rgba(9, 93, 169, 0.18)';
    line(-14, 0, -40, -7, wakeColor, 1.3);
    line(-14, 0, -40, 7, wakeColor, 1.3);

    // Tekne gövdesi (kuş bakışı sağa doğru ilerleyen küçük gezi teknesi)
    ctx.fillStyle = dark ? '#e2e8f0' : '#ffffff';
    ctx.strokeStyle = dark ? '#38bdf8' : '#095da9';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.quadraticCurveTo(7, -6.5, -13, -5.2);
    ctx.lineTo(-14, 5.2);
    ctx.quadraticCurveTo(7, 6.5, 15, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Güverte / kabin
    ctx.fillStyle = dark ? '#38bdf8' : '#095da9';
    rounded(-7, -2.6, 11, 5.2, 2);
    ctx.fill();

    // Küçük seyir ışığı
    const blink = 0.55 + 0.45 * Math.sin(phase * 4);
    ctx.fillStyle = `rgba(245, 158, 11, ${blink.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(10, 0, 1.6, 0, tau);
    ctx.fill();

    ctx.restore();
  }

  function render(time, nowMs = performance.now()) {
    t = Math.max(PREVIEW_START_T, Math.min(PREVIEW_MAX_T, time));
    const state = model(t);

    if (t >= PREVIEW_MAX_T) {
      status.textContent = 'Kısa başlangıç önizlemesi tamamlandı. Tarama döngüsünün tamamını matematiksel modelle inceleyiniz.';
    } else if (state.hit) {
      status.textContent = 'Fener ışığı y=−12 doğrusu üzerindeki kıyı şeridiyle P(x,−12) noktasında kesişiyor.';
    } else {
      status.textContent = 'Fener ışığı +x ekseninden negatif yönde dönerek kıyı şeridinin B(24,−12) ucuna yaklaşıyor.';
    }

    canvas.setAttribute(
      'aria-label',
      'Üstten görünümle dik koordinat düzleminde orijindeki deniz feneri ve y=−12 doğrusundaki kıyı şeridi modeli. ' + status.textContent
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

    const pal = dark ? {
      gridMinor: 'rgba(148, 197, 235, 0.08)',
      gridMajor: 'rgba(148, 197, 235, 0.18)',
      axis: '#cbd5e1',
      axisLabel: '#f1f5f9',
      tickText: '#94a3b8',
      coastLine: 'rgba(148, 163, 184, 0.55)',
      coastBody: '#334155',
      coastBorder: '#38bdf8',
      beam: '#fbbf24',
      beamGlow: 'rgba(251, 191, 36, 0.22)',
      arc: '#fbbf24',
      pointP: '#fbbf24',
      pointEnd: '#34d399',
      midPoint: '#60a5fa',
      pillBg: 'rgba(15, 39, 64, 0.94)',
      pillText: '#f1f7ff',
      projLine: 'rgba(251, 191, 36, 0.45)',
      bgStroke: '#091829'
    } : {
      gridMinor: 'rgba(9, 93, 169, 0.075)',
      gridMajor: 'rgba(9, 93, 169, 0.16)',
      axis: '#1e293b',
      axisLabel: '#0f172a',
      tickText: '#334155',
      coastLine: 'rgba(71, 85, 105, 0.48)',
      coastBody: '#b45309',
      coastBorder: '#095da9',
      beam: '#d97706',
      beamGlow: 'rgba(245, 158, 11, 0.24)',
      arc: '#d97706',
      pointP: '#d9264b',
      pointEnd: '#087b57',
      midPoint: '#095da9',
      pillBg: 'rgba(255, 255, 255, 0.94)',
      pillText: '#0f172a',
      projLine: 'rgba(217, 38, 75, 0.42)',
      bgStroke: '#ffffff'
    };

    const scale = Math.min((w - 56) / 56, (h - 72) / 30);
    const ox = w / 2;
    const oy = h * 0.32;
    const toX = x => ox + x * scale;
    const toY = y => oy - y * scale;
    const y12 = toY(-OFFSHORE_D);
    const leftX = toX(-COAST_HALF);
    const rightX = toX(COAST_HALF);

    const elapsedSec = reducedMotion ? 5.0 : (nowMs - ambientStartMs) / 1000;

    // 1) Deniz ve kıyı şeridi arka planı
    drawSeaBackdrop(w, h, y12, leftX, rightX, elapsedSec, dark);

    // 2) Koordinat ızgarası
    const minX = Math.floor(-ox / scale / 4) * 4;
    const maxX = Math.ceil((w - ox) / scale / 4) * 4;
    const minY = Math.floor(-(h - oy) / scale / 4) * 4;
    const maxY = Math.ceil(oy / scale / 4) * 4;

    for (let gx = minX; gx <= maxX; gx += 4) {
      const px = toX(gx);
      const major = gx % 12 === 0;
      line(px, 14, px, h - 14, major ? pal.gridMajor : pal.gridMinor, major ? 1.1 : 0.8);
    }
    for (let gy = minY; gy <= maxY; gy += 4) {
      const py = toY(gy);
      const major = gy % 12 === 0;
      line(14, py, w - 14, py, major ? pal.gridMajor : pal.gridMinor, major ? 1.1 : 0.8);
    }

    // 3) Denizde yavaşça ilerleyen küçük tekne (sınav zamanından bağımsız)
    const boatCycle = 28;
    const boatFrac = (elapsedSec % boatCycle) / boatCycle;
    const boatX = -40 + boatFrac * (w + 80);
    const boatY = Math.max(28, oy - 5.2 * scale + Math.sin(elapsedSec * 0.9) * 2.5);
    drawBoat(boatX, boatY, elapsedSec, dark);

    // 4) Dört ucu oklu x ve y eksenleri
    line(18, oy, w - 18, oy, pal.axis, 1.85);
    drawArrowHead(w - 16, oy, 1, 0, 6.5, pal.axis);
    drawArrowHead(16, oy, -1, 0, 6.5, pal.axis);

    line(ox, 18, ox, h - 18, pal.axis, 1.85);
    drawArrowHead(ox, 16, 0, -1, 6.5, pal.axis);
    drawArrowHead(ox, h - 16, 0, 1, 6.5, pal.axis);

    // Eksen isimleri (x, y) ve orijinde O
    ctx.save();
    ctx.font = '700 14px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.axisLabel;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('x', w - 14, oy - 8);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('y', ox + 9, 13);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText('O', ox - 12, oy - 8);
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
    line(ox - 4, y12, ox + 4, y12, pal.axis, 1.3);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('−12', ox - 9, y12 - 11);
    ctx.restore();

    // 5) y=-12 doğrusu uzantısı ve etiketi
    line(22, y12, w - 22, y12, pal.coastLine, 1.2, [5, 5]);
    ctx.save();
    ctx.font = '700 11.5px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.tickText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('y=−12', 20, y12 - 7);
    ctx.restore();

    // Diklik işareti M(0,-12) köşesinde
    const rSize = 11;
    line(ox + rSize, y12 - rSize, ox + rSize, y12, pal.axis, 1.2);
    line(ox, y12 - rSize, ox + rSize, y12 - rSize, pal.axis, 1.2);
    ctx.fillStyle = pal.axis;
    ctx.beginPath();
    ctx.arc(ox + rSize / 2, y12 - rSize / 2, 1.4, 0, tau);
    ctx.fill();

    // 6) 48 m düz kıyı şeridi: A(-24,-12) ile B(24,-12) arası
    rounded(leftX, y12 - 4, rightX - leftX, 8, 3);
    ctx.fillStyle = dark ? '#1e3a5f' : '#dbeafe';
    ctx.fill();
    ctx.strokeStyle = pal.coastBorder;
    ctx.lineWidth = 2;
    ctx.stroke();

    // A(-24,-12), M(0,-12) ve B(24,-12) noktaları
    for (const pt of [
      { x: leftX, color: pal.pointEnd },
      { x: ox, color: pal.midPoint },
      { x: rightX, color: pal.pointEnd }
    ]) {
      ctx.fillStyle = pt.color;
      ctx.strokeStyle = pal.bgStroke;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pt.x, y12, 4.6, 0, tau);
      ctx.fill();
      ctx.stroke();
    }

    // 7) Negatif yönlü açı yayı θ
    const arcR = Math.max(28, Math.min(46, 3.6 * scale));
    ctx.save();
    ctx.strokeStyle = pal.arc;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(ox, oy, arcR, 0, state.theta, false);
    ctx.stroke();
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

    // 8) Deniz feneri ışığı O(0,0) -> P(x,-12)
    let endX, endY;
    if (state.hit) {
      endX = toX(state.x);
      endY = y12;
    } else {
      const tRight = state.dx > 1e-6 ? (w - 16 - ox) / state.dx : Infinity;
      const tCoast = state.dy > 1e-6 ? (y12 - oy) / state.dy : Infinity;
      const dist = Math.min(tRight, tCoast);
      endX = ox + dist * state.dx;
      endY = oy + dist * state.dy;
    }

    line(ox, oy, endX, endY, pal.beamGlow, 11);
    line(ox, oy, endX, endY, pal.beam, 2.5);

    const segLen = Math.hypot(endX - ox, endY - oy);
    if (segLen > 48) {
      const ux = (endX - ox) / segLen;
      const uy = (endY - oy) / segLen;
      drawArrowHead(ox + segLen * 0.56 * ux, oy + segLen * 0.56 * uy, ux, uy, 6, pal.beam);
    }

    // Kıyı şeridiyle kesişen P(x,-12) noktası ve x-eksenine dik izdüşümü
    if (state.hit) {
      line(endX, oy, endX, y12, pal.projLine, 1.3, [4, 4]);
      ctx.fillStyle = pal.pointP;
      ctx.strokeStyle = pal.bgStroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(endX, y12, 5.8, 0, tau);
      ctx.fill();
      ctx.stroke();

      const pLabelY = y12 + 34;
      line(endX, y12 + 6, endX, pLabelY - 12, pal.pointP, 1.2);
      pill('P(x,−12)', endX, pLabelY, pal.pointP, pal.pillBg, pal.pillText, w);
    }

    // 9) Orijindeki deniz feneri (üstten görünüm)
    const g = ctx.createRadialGradient(ox, oy, 2, ox, oy, 18);
    g.addColorStop(0, 'rgba(251, 191, 36, 0.65)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, 18, 0, tau);
    ctx.fill();

    ctx.fillStyle = dark ? '#f8fafc' : '#ffffff';
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(ox, oy, 8.5, 0, tau);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(ox, oy, 3.8, 0, tau);
    ctx.fill();

    // A, M, B ve kıyı uzunluğu etiketleri (sıkı koordinat biçimi)
    pill('A(−24,−12)', leftX + 34, y12 + 34, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('M(0,−12)', ox, y12 + 34, pal.midPoint, pal.pillBg, pal.pillText, w);
    pill('B(24,−12)', rightX - 34, y12 + 65, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('Kıyı şeridi: 48 m', leftX + 68, y12 + 65, pal.coastBorder, pal.pillBg, pal.pillText, w);
  }

  function loop(now) {
    if (document.hidden) { rafId = null; return; }
    if (playing) {
      if (playStartMs === null) playStartMs = now;
      const nextT = playInitialT + ((now - playStartMs) * (PREVIEW_MAX_T - PREVIEW_START_T)) / 5200;
      if (nextT >= PREVIEW_MAX_T) {
        t = PREVIEW_MAX_T;
        playing = false;
        playStartMs = null;
        play.textContent = 'Önizlemeyi tekrarla';
      } else {
        t = nextT;
      }
    }
    render(t, now);
    if (playing || !reducedMotion) rafId = requestAnimationFrame(loop);
    else rafId = null;
  }

  function ensureLoop() {
    if (rafId === null && !document.hidden) rafId = requestAnimationFrame(loop);
  }

  function pause() {
    playing = false;
    playStartMs = null;
    play.textContent = t >= PREVIEW_MAX_T ? 'Önizlemeyi tekrarla' : 'Kısa önizlemeyi oynat';
    if (reducedMotion && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
      render(t);
    }
  }

  play.addEventListener('click', () => {
    if (playing) { pause(); return; }
    if (t >= PREVIEW_MAX_T) t = PREVIEW_START_T;
    playInitialT = t;
    playStartMs = null;
    playing = true;
    play.textContent = 'Duraklat';
    ensureLoop();
  });

  reset.addEventListener('click', () => {
    playing = false;
    playStartMs = null;
    t = PREVIEW_START_T;
    play.textContent = 'Kısa önizlemeyi oynat';
    render(t);
  });

  window.__redrawHarborMap = () => render(t);
  new ResizeObserver(() => render(t)).observe(canvas);
  new MutationObserver(() => render(t)).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
  document.getElementById('examForm').addEventListener('submit', pause);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    } else {
      ensureLoop();
    }
  });

  render(PREVIEW_START_T);
  if (!reducedMotion) ensureLoop();
})();
