(() => {
  'use strict';
  const canvas = document.getElementById('spotCanvas');
  const ctx = canvas.getContext('2d');
  const play = document.getElementById('spotPlay');
  const reset = document.getElementById('spotReset');
  const status = document.getElementById('spotStatus');

  const TOWER_H = 12;          // O(0,0) -> y = -12
  const RUNWAY_HALF = 24;      // A(-24,-12) -> B(24,-12)
  const PERIOD = 24;           // 24 sn periyot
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
    const bw = Math.max(26, ctx.measureText(text).width + 15);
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

  function drawAirfieldBackdrop(w, h, oy, y12, leftX, rightX, dark) {
    // Gökyüzü geçişi (y = -12 üstü)
    const sky = ctx.createLinearGradient(0, 0, 0, y12);
    if (dark) {
      sky.addColorStop(0, '#071424');
      sky.addColorStop(0.7, '#0c2036');
      sky.addColorStop(1, '#122c47');
    } else {
      sky.addColorStop(0, '#edf6ff');
      sky.addColorStop(0.72, '#f6fbff');
      sky.addColorStop(1, '#e6f2fc');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, y12);

    // Zemin / pist çevresi (y = -12 altı)
    const ground = ctx.createLinearGradient(0, y12, 0, h);
    if (dark) {
      ground.addColorStop(0, '#0e2230');
      ground.addColorStop(1, '#081521');
    } else {
      ground.addColorStop(0, '#e8f3ec');
      ground.addColorStop(1, '#f3f8f5');
    }
    ctx.fillStyle = ground;
    ctx.fillRect(0, y12, w, h - y12);

    // Uzak hangar ve ufuk silüeti (çok hafif, koordinat çizgilerini bozmaz)
    ctx.save();
    ctx.fillStyle = dark ? 'rgba(148, 197, 235, 0.08)' : 'rgba(15, 76, 129, 0.07)';
    // Sol hangar
    const hx = leftX + 12;
    ctx.beginPath();
    ctx.moveTo(hx, y12);
    ctx.lineTo(hx, y12 - 18);
    ctx.quadraticCurveTo(hx + 34, y12 - 30, hx + 68, y12 - 18);
    ctx.lineTo(hx + 68, y12);
    ctx.closePath();
    ctx.fill();
    // Sağ küçük radar kubbesi
    const rx = rightX - 42;
    ctx.fillRect(rx - 7, y12 - 14, 14, 14);
    ctx.beginPath();
    ctx.arc(rx, y12 - 16, 9, Math.PI, 0);
    ctx.fill();
    ctx.restore();
  }

  function drawCruisingUAV(x, y, phase, dark) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(0.06); // İleri uçuşta hafif öne eğim

    const body = dark ? '#e2e8f0' : '#1e293b';
    const arm = dark ? '#94a3b8' : '#334155';
    const skid = dark ? '#64748b' : '#475569';
    const rotorBlur = dark ? 'rgba(56, 232, 255, 0.55)' : 'rgba(9, 93, 169, 0.45)';

    // İniş kızakları (iki bacak + yatay kızak)
    line(-7, 3, -10, 10, skid, 1.5);
    line(7, 3, 10, 10, skid, 1.5);
    line(-14, 10, 14, 10, skid, 1.8);

    // Dron kolları (sol ve sağ uzanan kollar + motor yuvaları)
    line(-20, -2, 20, -2, arm, 2.4);
    line(-12, -2, -12, -6, arm, 2);
    line(12, -2, 12, -6, arm, 2);
    line(-20, -2, -20, -6.5, arm, 2.2);
    line(20, -2, 20, -6.5, arm, 2.2);

    // Merkez gövde
    ctx.fillStyle = body;
    rounded(-10, -5, 20, 8, 3.5);
    ctx.fill();

    // Alt kamera gimbalı
    ctx.fillStyle = dark ? '#38bdf8' : '#095da9';
    ctx.beginPath();
    ctx.arc(3, 5.5, 2.6, 0, tau);
    ctx.fill();

    // Dönen yatay pervaneler (4 rotor görünümü)
    const spinA = 5.5 + Math.abs(Math.sin(phase * 24)) * 4.5;
    const spinB = 5.5 + Math.abs(Math.cos(phase * 24)) * 4.5;
    for (const r of [
      { rx: -20, ry: -7, rad: spinA },
      { rx: -12, ry: -6.5, rad: spinB * 0.72 },
      { rx: 12, ry: -6.5, rad: spinB * 0.72 },
      { rx: 20, ry: -7, rad: spinA }
    ]) {
      line(r.rx - r.rad, r.ry, r.rx + r.rad, r.ry, rotorBlur, 2);
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(r.rx, r.ry, 1.4, 0, tau);
      ctx.fill();
    }

    // Seyir LED'leri (arka kırmızı, ön yeşil)
    const blink = 0.5 + 0.5 * Math.sin(phase * 6);
    ctx.fillStyle = `rgba(239, 68, 68, ${blink.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(-20, -0.5, 1.8, 0, tau);
    ctx.fill();
    ctx.fillStyle = `rgba(16, 185, 129, ${(1 - blink * 0.4).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(20, -0.5, 1.8, 0, tau);
    ctx.fill();

    ctx.restore();
  }

  function render(time, nowMs = performance.now()) {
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
      'Dik koordinat düzleminde O(0, 0) orijinindeki kamera başlığı ve y = −12 doğrusundaki A(−24, −12) ile B(24, −12) arası pist modeli. ' + status.textContent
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
      tower: '#60a5fa',
      towerFill: 'rgba(56, 189, 248, 0.14)',
      runwayLine: 'rgba(148, 163, 184, 0.6)',
      runwayBody: '#1e344d',
      runwayBorder: '#38bdf8',
      runwayDash: 'rgba(226, 232, 240, 0.65)',
      beam: '#38e8ff',
      beamGlow: 'rgba(56, 232, 255, 0.22)',
      arc: '#fbbf24',
      pointP: '#38e8ff',
      pointEnd: '#34d399',
      pillBg: 'rgba(15, 39, 64, 0.94)',
      pillText: '#f1f7ff',
      projLine: 'rgba(56, 232, 255, 0.45)',
      bgStroke: '#091829'
    } : {
      gridMinor: 'rgba(9, 93, 169, 0.075)',
      gridMajor: 'rgba(9, 93, 169, 0.16)',
      axis: '#1e293b',
      axisLabel: '#0f172a',
      tickText: '#334155',
      tower: '#1d4ed8',
      towerFill: 'rgba(37, 99, 235, 0.09)',
      runwayLine: 'rgba(71, 85, 105, 0.5)',
      runwayBody: '#334155',
      runwayBorder: '#095da9',
      runwayDash: 'rgba(248, 250, 252, 0.85)',
      beam: '#d9264b',
      beamGlow: 'rgba(217, 38, 75, 0.16)',
      arc: '#d97706',
      pointP: '#d9264b',
      pointEnd: '#087b57',
      pillBg: 'rgba(255, 255, 255, 0.94)',
      pillText: '#0f172a',
      projLine: 'rgba(217, 38, 75, 0.45)',
      bgStroke: '#ffffff'
    };

    // 1:1 gerçek geometrik ölçek (açılar bozulmaz)
    const scale = Math.min((w - 56) / 56, (h - 72) / 30);
    const ox = w / 2;
    const oy = h * 0.32; // O(0, 0) orijin konumu
    const toX = x => ox + x * scale;
    const toY = y => oy - y * scale;
    const y12 = toY(-TOWER_H);
    const leftX = toX(-RUNWAY_HALF);
    const rightX = toX(RUNWAY_HALF);

    // 1) Pist ve gökyüzü arka planı
    drawAirfieldBackdrop(w, h, oy, y12, leftX, rightX, dark);

    // 2) Koordinat ızgarası (4 birim ara çizgi, 12 birim ana çizgi)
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

    // 3) Sürekli yavaş hareket eden dekoratif İHA (sınav süresinden bağımsız)
    const elapsedSec = reducedMotion ? 4.5 : (nowMs - ambientStartMs) / 1000;
    const uavCycle = 24; // 24 saniyede ekranı boydan boya sakinçe geçer
    const uavFrac = (elapsedSec % uavCycle) / uavCycle;
    const uavX = -45 + uavFrac * (w + 90);
    const uavY = Math.max(26, oy - 5.4 * scale + Math.sin(elapsedSec * 1.1) * 3.5);
    drawCruisingUAV(uavX, uavY, elapsedSec, dark);

    // 4) Ders kitabı standardı: DÖRT UCU OKLU x ve y eksenleri
    line(18, oy, w - 18, oy, pal.axis, 1.85);
    drawArrowHead(w - 16, oy, 1, 0, 6.5, pal.axis);   // +x oku
    drawArrowHead(16, oy, -1, 0, 6.5, pal.axis);      // −x oku

    line(ox, 18, ox, h - 18, pal.axis, 1.85);
    drawArrowHead(ox, 16, 0, -1, 6.5, pal.axis);      // +y oku
    drawArrowHead(ox, h - 16, 0, 1, 6.5, pal.axis);   // −y oku

    // Eksen isimleri (x, y) ve orijinde O etiketi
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
    ctx.fillText('O', ox - 7, oy - 6);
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

    // 5) y = -12 doğrusunun uzantısı ve etiketi
    line(22, y12, w - 22, y12, pal.runwayLine, 1.2, [5, 5]);
    ctx.save();
    ctx.font = '700 11.5px Inter, Arial, sans-serif';
    ctx.fillStyle = pal.tickText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('y = −12', 20, y12 - 7);
    ctx.restore();

    // 6) Kule kafes yapısı: M(0, -12) ile O(0, 0) arası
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

    // Diklik işareti M(0, -12) köşesinde
    const rSize = 11;
    line(ox + rSize, y12 - rSize, ox + rSize, y12, pal.axis, 1.2);
    line(ox, y12 - rSize, ox + rSize, y12 - rSize, pal.axis, 1.2);
    ctx.fillStyle = pal.axis;
    ctx.beginPath();
    ctx.arc(ox + rSize / 2, y12 - rSize / 2, 1.4, 0, tau);
    ctx.fill();

    // 7) Gerçekçi asfalt pist şeridi: A(-24, -12) ile B(24, -12) arası
    rounded(leftX, y12 - 6, rightX - leftX, 12, 3);
    ctx.fillStyle = pal.runwayBody;
    ctx.fill();
    ctx.strokeStyle = pal.runwayBorder;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Pist başı/sonu eşik çizgileri (piano keys)
    for (const edgeX of [leftX + 4, rightX - 11]) {
      for (let k = -3; k <= 3; k += 3) {
        line(edgeX, y12 + k, edgeX + 7, y12 + k, pal.runwayDash, 1.2);
      }
    }
    // Pist orta kesikli çizgisi
    line(leftX + 18, y12, rightX - 18, y12, pal.runwayDash, 1.4, [9, 7]);

    // Pist kenar ışıkları
    for (let lx = -20; lx <= 20; lx += 8) {
      if (lx === 0) continue;
      ctx.fillStyle = dark ? 'rgba(251, 191, 36, 0.7)' : 'rgba(217, 119, 6, 0.75)';
      ctx.beginPath();
      ctx.arc(toX(lx), y12 - 6.5, 1.5, 0, tau);
      ctx.fill();
    }

    // A(-24, -12), M(0, -12) ve B(24, -12) noktaları
    for (const pt of [
      { x: leftX, color: pal.pointEnd },
      { x: ox, color: pal.tower },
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

    // 8) Negatif yönlü açı yayı θ (orijinde +x ekseninden saat yönünde)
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

    // 9) Optik tarama ışını O(0,0) -> P(x, -12)
    let endX, endY;
    if (state.hit) {
      endX = toX(state.x);
      endY = y12;
    } else {
      const tRight = state.dx > 1e-6 ? (w - 16 - ox) / state.dx : Infinity;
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
      ctx.strokeStyle = pal.bgStroke;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(endX, y12, 5.8, 0, tau);
      ctx.fill();
      ctx.stroke();

      const pLabelY = y12 + 34;
      line(endX, y12 + 7, endX, pLabelY - 12, pal.beam, 1.2);
      pill('P(x, −12)', endX, pLabelY, pal.beam, pal.pillBg, pal.pillText, w);
    }

    // Orijin noktası O(0, 0) — kamera başlığı
    ctx.fillStyle = pal.tower;
    ctx.strokeStyle = pal.bgStroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 5.4, 0, tau);
    ctx.fill();
    ctx.stroke();

    // A, M, B ve pist bilgisi etiketleri
    pill('A(−24, −12)', leftX + 34, y12 + 34, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('M(0, −12)', ox, y12 + 34, pal.tower, pal.pillBg, pal.pillText, w);
    pill('B(24, −12)', rightX - 34, y12 + 65, pal.pointEnd, pal.pillBg, pal.pillText, w);
    pill('Pist uzunluğu: 48 m', leftX + 76, y12 + 65, pal.runwayBorder, pal.pillBg, pal.pillText, w);
  }

  function loop(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }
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
    if (playing || !reducedMotion) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (rafId === null && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    }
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
