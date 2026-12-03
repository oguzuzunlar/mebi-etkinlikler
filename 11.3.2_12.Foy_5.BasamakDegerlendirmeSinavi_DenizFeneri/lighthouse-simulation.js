(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');

  const OFFSHORE_D = 12;          // O(0,0) -> y=-12 kıyı uzaklığı (m)
  const COAST_HALF = 24;          // A(-24,-12) -> B(24,-12) kıyı şeridi (48 m)
  const VISUAL_CYCLE_MS = 11000;  // Temsili tarama hızı (gerçek 24 sn ile eşleşmez -> kronometre ipucu vermez)

  const tau = Math.PI * 2;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let phase = 0.09; // [0, 1) arası normalize döngü konumu (θ = phase * π)
  let playing = !reducedMotion;
  let lastFrameMs = null;
  let rafId = null;
  const ambientStartMs = performance.now();

  // Sabit deterministik kum ve bitki dokusu (titreşimsiz)
  const sandDots = Array.from({ length: 140 }, (_, i) => ({
    u: ((i * 73 + 17) % 1000) / 1000,
    v: ((i * 197 + 41) % 1000) / 1000,
    r: 0.7 + (i % 3) * 0.45,
    a: 0.14 + (i % 4) * 0.05
  }));
  const coastalTrees = [
    { x: -27.5, y: -18.2, r: 9.5 },
    { x: -25.2, y: -19.4, r: 7.5 },
    { x: -16.8, y: -20.5, r: 8.5 },
    { x: 15.5, y: -20.2, r: 8.2 },
    { x: 25.8, y: -18.8, r: 9.0 },
    { x: 27.6, y: -20.0, r: 7.2 }
  ];

  function model(p) {
    const theta = Math.max(0.004, Math.min(Math.PI - 0.004, p * Math.PI));
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const x = OFFSHORE_D * (cosT / sinT);
    const hit = Math.abs(x) <= COAST_HALF + 1e-8;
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

  function drawRealisticSeaAndLand(w, h, ox, oy, y12, scale, toX, toY, sec, dark) {
    // 1) Derinlik geçişli deniz yüzeyi (açık deniz -> turkuaz sığ kıyı)
    const sea = ctx.createLinearGradient(0, 0, 0, y12);
    if (dark) {
      sea.addColorStop(0, '#041224');
      sea.addColorStop(0.45, '#082340');
      sea.addColorStop(0.82, '#0c3b5e');
      sea.addColorStop(1, '#125478');
    } else {
      sea.addColorStop(0, '#1e6fa8');
      sea.addColorStop(0.42, '#2d8ac4');
      sea.addColorStop(0.80, '#58b4de');
      sea.addColorStop(0.95, '#89d4ec');
      sea.addColorStop(1, '#b8e8f5');
    }
    ctx.fillStyle = sea;
    ctx.fillRect(0, 0, w, y12);

    // Deniz yüzeyi güneş/ay parıltısı ve yumuşak su dalgası bantları
    ctx.save();
    for (let row = 0; row < 7; row++) {
      const baseY = 18 + row * ((y12 - 34) / 7);
      const drift = sec * (8 + (row % 3) * 4);
      ctx.strokeStyle = dark
        ? `rgba(147, 215, 255, ${0.06 + (row / 7) * 0.08})`
        : `rgba(255, 255, 255, ${0.14 + (row / 7) * 0.16})`;
      ctx.lineWidth = row > 4 ? 1.5 : 1.1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 18) {
        const dy = Math.sin((x + drift) * 0.045 + row * 1.7) * 2.2;
        if (x === 0) ctx.moveTo(x, baseY + dy);
        else ctx.lineTo(x, baseY + dy);
      }
      ctx.stroke();
    }

    // Kıyıya yaklaşan yumuşak beyaz dalga köpüğü (y = -12 kenarında)
    const surfOffset = Math.sin(sec * 1.8) * 2.2;
    ctx.fillStyle = dark ? 'rgba(186, 230, 253, 0.22)' : 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    ctx.moveTo(0, y12);
    for (let x = 0; x <= w; x += 16) {
      const waveY = y12 - 4.5 + surfOffset + Math.sin(x * 0.055 + sec * 1.4) * 1.8;
      ctx.lineTo(x, waveY);
    }
    ctx.lineTo(w, y12 + 1);
    ctx.closePath();
    ctx.fill();

    // İkinci ince köpük şeridi
    ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.24)' : 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const waveY = y12 - 11 + Math.sin(x * 0.048 - sec * 1.2) * 2.0;
      if (x === 0) ctx.moveTo(x, waveY);
      else ctx.lineTo(x, waveY);
    }
    ctx.stroke();
    ctx.restore();

    // 2) Gerçekçi katmanlı kara / sahil (ıslak kum -> kuru altın kum -> kıyı yeşilliği)
    const landH = h - y12;
    const land = ctx.createLinearGradient(0, y12, 0, h);
    if (dark) {
      land.addColorStop(0, '#3a342a');      // ıslak kum
      land.addColorStop(0.10, '#4a4133');   // kıyı kumu
      land.addColorStop(0.55, '#3b372e');   // iç kum
      land.addColorStop(0.68, '#1e3226');   // kıyı yeşilliği
      land.addColorStop(1, '#15251c');
    } else {
      land.addColorStop(0, '#c8ae7d');      // ıslak kum bandı
      land.addColorStop(0.09, '#e7d2a7');   // altın kumsal
      land.addColorStop(0.56, '#f1e1bc');   // kuru kumsal
      land.addColorStop(0.68, '#b9d5a7');   // kıyı çimi / bitki örtüsü
      land.addColorStop(1, '#9fc48b');
    }
    ctx.fillStyle = land;
    ctx.fillRect(0, y12, w, landH);

    // Kumsal ile yeşillik arası yumuşak kıvrımlı geçiş
    const grassY = y12 + landH * 0.62;
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(24, 46, 33, 0.65)' : 'rgba(147, 190, 125, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, grassY);
    for (let x = 0; x <= w; x += 24) {
      const gy = grassY + Math.sin(x * 0.025 + 1.1) * 5 + Math.cos(x * 0.06) * 2.5;
      ctx.lineTo(x, gy);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // İnce kum tanecikleri (kumsal bölgesinde)
    for (const d of sandDots) {
      const sx = d.u * w;
      const sy = y12 + 4 + d.v * (landH * 0.55);
      ctx.fillStyle = dark
        ? `rgba(214, 195, 160, ${(d.a * 0.45).toFixed(2)})`
        : `rgba(146, 114, 66, ${(d.a * 0.65).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, d.r, 0, tau);
      ctx.fill();
    }

    // Üstten görünüm kıyı ağaç/çalı taçları (etiketlerle çakışmayan köşelerde)
    for (const tr of coastalTrees) {
      const tx = toX(tr.x);
      const ty = toY(tr.y);
      if (tx < 8 || tx > w - 8 || ty > h - 6) continue;
      ctx.fillStyle = dark ? 'rgba(22, 65, 42, 0.72)' : 'rgba(65, 128, 72, 0.48)';
      ctx.beginPath();
      ctx.arc(tx, ty, tr.r, 0, tau);
      ctx.fill();
      ctx.fillStyle = dark ? 'rgba(46, 112, 74, 0.65)' : 'rgba(104, 168, 96, 0.45)';
      ctx.beginPath();
      ctx.arc(tx - 2, ty - 2, tr.r * 0.62, 0, tau);
      ctx.fill();
    }

    // Deniz feneri altındaki kayalık/beton platform ve etrafındaki su halkaları
    const rPulse = (sec * 11) % 24;
    ctx.strokeStyle = dark
      ? `rgba(186, 230, 253, ${(0.28 * (1 - rPulse / 24)).toFixed(2)})`
      : `rgba(255, 255, 255, ${(0.55 * (1 - rPulse / 24)).toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(ox, oy, 11 + rPulse, 0, tau);
    ctx.stroke();

    // Kayalık adacık / beton taban
    ctx.fillStyle = dark ? '#334155' : '#cbd5e1';
    ctx.strokeStyle = dark ? '#64748b' : '#64748b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(ox, oy, 12.5, 0, tau);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function render(p, nowMs = performance.now()) {
    const state = model(p);

    if (state.hit) {
      status.textContent = 'Simülasyon temsili hızda oynatılmaktadır. Fener ışığı, y=−12 doğrusu üzerindeki kıyı şeridiyle P(x,−12) noktasında kesişiyor.';
    } else {
      status.textContent = 'Simülasyon temsili hızda oynatılmaktadır. Fener ışığı, kıyı şeridi dışındaki açık deniz yönünde dönüyor.';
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
      gridMinor: 'rgba(226, 240, 255, 0.08)',
      gridMajor: 'rgba(226, 240, 255, 0.20)',
      axis: '#f1f5f9',
      axisLabel: '#ffffff',
      tickBg: 'rgba(6, 21, 41, 0.72)',
      tickText: '#e2e8f0',
      coastLine: 'rgba(241, 245, 249, 0.55)',
      coastBorder: '#38bdf8',
      beam: '#fde047',
      beamGlow: 'rgba(253, 224, 71, 0.28)',
      arc: '#fde047',
      pointP: '#f43f5e',
      pointEnd: '#34d399',
      midPoint: '#60a5fa',
      pillBg: 'rgba(10, 28, 48, 0.92)',
      pillText: '#f8fafc',
      projLine: 'rgba(253, 224, 71, 0.55)',
      bgStroke: '#091829'
    } : {
      gridMinor: 'rgba(15, 23, 42, 0.09)',
      gridMajor: 'rgba(15, 23, 42, 0.20)',
      axis: '#0f172a',
      axisLabel: '#0f172a',
      tickBg: 'rgba(255, 255, 255, 0.80)',
      tickText: '#0f172a',
      coastLine: 'rgba(15, 23, 42, 0.45)',
      coastBorder: '#095da9',
      beam: '#f59e0b',
      beamGlow: 'rgba(253, 224, 71, 0.42)',
      arc: '#fef08a',
      arcText: '#ffffff',
      pointP: '#dc2626',
      pointEnd: '#047857',
      midPoint: '#095da9',
      pillBg: 'rgba(255, 255, 255, 0.94)',
      pillText: '#0f172a',
      projLine: 'rgba(220, 38, 38, 0.55)',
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

    const sec = reducedMotion ? 2.0 : (nowMs - ambientStartMs) / 1000;

    // 1) Gerçekçi deniz ve kıyı/kumsal arka planı (araç/tekne yok)
    drawRealisticSeaAndLand(w, h, ox, oy, y12, scale, toX, toY, sec, dark);

    // 2) Ders kitabı koordinat ızgarası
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

    // 3) Dört ucu oklu x ve y eksenleri
    line(18, oy, w - 18, oy, pal.axis, 1.9);
    drawArrowHead(w - 16, oy, 1, 0, 6.5, pal.axis);
    drawArrowHead(16, oy, -1, 0, 6.5, pal.axis);

    line(ox, 18, ox, h - 18, pal.axis, 1.9);
    drawArrowHead(ox, 16, 0, -1, 6.5, pal.axis);
    drawArrowHead(ox, h - 16, 0, 1, 6.5, pal.axis);

    // Eksen isimleri (x, y) ve orijinde O (okunaklı yarı saydam zeminli)
    function miniTag(txt, tx, ty, align = 'center') {
      ctx.save();
      ctx.font = '700 12px Inter, Arial, sans-serif';
      const tw = ctx.measureText(txt).width + 8;
      const th = 17;
      let bx = tx - tw / 2;
      if (align === 'right') bx = tx - tw;
      if (align === 'left') bx = tx;
      rounded(bx, ty - th / 2, tw, th, 4);
      ctx.fillStyle = pal.tickBg;
      ctx.fill();
      ctx.fillStyle = pal.tickText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, bx + tw / 2, ty + 0.5);
      ctx.restore();
    }

    miniTag('x', w - 14, oy - 14, 'right');
    miniTag('y', ox + 10, 22, 'left');
    miniTag('O', ox - 15, oy - 16, 'right');

    for (const tx of [-24, -12, 12, 24]) {
      const px = toX(tx);
      line(px, oy - 4, px, oy + 4, pal.axis, 1.4);
      miniTag(tx < 0 ? '−' + Math.abs(tx) : String(tx), px, oy - 14, 'center');
    }
    line(ox - 4, y12, ox + 4, y12, pal.axis, 1.4);
    miniTag('−12', ox - 10, y12 - 14, 'right');

    // 4) y=-12 doğrusu uzantısı ve etiketi
    line(22, y12, w - 22, y12, pal.coastLine, 1.25, [5, 5]);
    miniTag('y=−12', 18, y12 - 14, 'left');

    // Diklik işareti M(0,-12) köşesinde
    const rSize = 11;
    line(ox + rSize, y12 - rSize, ox + rSize, y12, pal.axis, 1.3);
    line(ox, y12 - rSize, ox + rSize, y12 - rSize, pal.axis, 1.3);
    ctx.fillStyle = pal.axis;
    ctx.beginPath();
    ctx.arc(ox + rSize / 2, y12 - rSize / 2, 1.4, 0, tau);
    ctx.fill();

    // 5) 48 m düz kıyı şeridi vurgusu: A(-24,-12) -> B(24,-12)
    line(leftX, y12, rightX, y12, pal.coastBorder, 4);

    for (const pt of [
      { x: leftX, color: pal.pointEnd },
      { x: ox, color: pal.midPoint },
      { x: rightX, color: pal.pointEnd }
    ]) {
      ctx.fillStyle = pt.color;
      ctx.strokeStyle = pal.bgStroke;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(pt.x, y12, 4.8, 0, tau);
      ctx.fill();
      ctx.stroke();
    }

    // 6) Negatif yönlü açı yayı θ
    const arcR = Math.max(28, Math.min(44, 3.6 * scale));
    ctx.save();
    ctx.strokeStyle = pal.arc;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(ox, oy, arcR, 0, state.theta, false);
    ctx.stroke();
    if (state.theta > 0.14) {
      const tipX = ox + arcR * Math.cos(state.theta);
      const tipY = oy + arcR * Math.sin(state.theta);
      drawArrowHead(tipX, tipY, -Math.sin(state.theta), Math.cos(state.theta), 5, pal.arc);
    }
    const midA = Math.max(0.16, state.theta / 2);
    miniTag('θ', ox + (arcR + 13) * Math.cos(midA), oy + (arcR + 13) * Math.sin(midA), 'center');
    ctx.restore();

    // 7) Fener ışığı huzmesi + merkez ışın O(0,0) -> P(x,-12)
    let endX, endY;
    if (state.hit) {
      endX = toX(state.x);
      endY = y12;
    } else {
      const tRight = state.dx > 1e-6 ? (w - 14 - ox) / state.dx : Infinity;
      const tLeft = state.dx < -1e-6 ? (14 - ox) / state.dx : Infinity;
      const tCoast = state.dy > 1e-6 ? (y12 - oy) / state.dy : Infinity;
      const dist = Math.min(tRight, tLeft, tCoast);
      endX = ox + dist * state.dx;
      endY = oy + dist * state.dy;
    }

    // Yumuşak fener koni parıltısı
    const segLen = Math.hypot(endX - ox, endY - oy);
    if (segLen > 12) {
      const ux = (endX - ox) / segLen;
      const uy = (endY - oy) / segLen;
      const spread = Math.min(20, segLen * 0.11);
      const coneGrad = ctx.createLinearGradient(ox, oy, endX, endY);
      coneGrad.addColorStop(0, dark ? 'rgba(253, 224, 71, 0.36)' : 'rgba(254, 240, 138, 0.55)');
      coneGrad.addColorStop(1, dark ? 'rgba(253, 224, 71, 0.05)' : 'rgba(254, 240, 138, 0.10)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(endX - uy * spread, endY + ux * spread);
      ctx.lineTo(endX + uy * spread, endY - ux * spread);
      ctx.closePath();
      ctx.fill();
    }

    line(ox, oy, endX, endY, pal.beamGlow, 7);
    line(ox, oy, endX, endY, pal.beam, 2.5);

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

      const pLabelY = y12 + 64;
      line(endX, y12 + 6, endX, pLabelY - 12, pal.pointP, 1.2);
      pill('P(x,−12)', endX, pLabelY, pal.pointP, pal.pillBg, pal.pillText, w);
    }

    // 8) Orijindeki deniz feneri kulesi (üstten görünüm)
    const g = ctx.createRadialGradient(ox, oy, 2, ox, oy, 18);
    g.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(ox, oy, 18, 0, tau);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(ox, oy, 8.2, 0, tau);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(ox, oy, 3.8, 0, tau);
    ctx.fill();

    // A, M, B noktaları aynı hizada doğrudan kendi noktalarının altında
    pill('A(−24,−12)', leftX + 26, y12 + 32, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('M(0,−12)', ox, y12 + 32, pal.midPoint, pal.pillBg, pal.pillText, w);
    pill('B(24,−12)', rightX - 26, y12 + 32, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('Kıyı şeridi: 48 m', ox, Math.min(h - 18, y12 + 94), pal.coastBorder, pal.pillBg, pal.pillText, w);
  }

  function loop(now) {
    if (document.hidden) { rafId = null; lastFrameMs = null; return; }
    if (lastFrameMs === null) lastFrameMs = now;
    const dt = Math.min(100, now - lastFrameMs);
    lastFrameMs = now;

    if (playing) {
      phase = (phase + dt / VISUAL_CYCLE_MS) % 1;
    }
    render(phase, now);

    if (playing || !reducedMotion) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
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
    phase = 0.09;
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
    } else {
      ensureLoop();
    }
  });

  updatePlayButton();
  render(phase);
  if (!reducedMotion) ensureLoop();
})();
