(function () {
  "use strict";

  const mathSqrt = inner =>
    `<math><msqrt><mrow>${inner}</mrow></msqrt></math>`;

  const fmt = n => {
    if (!Number.isFinite(n)) return "—";
    const r = Math.round(n * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
  };

  const fmtSigned = n => {
    if (!Number.isFinite(n)) return "—";
    const r = Math.round(n * 100) / 100;
    if (r > 0) return `+${fmt(r)}`;
    return fmt(r);
  };

  const fmtPair = (name, x, y) => {
    const sx = fmt(x), sy = fmt(y);
    const sep = (sx.includes(",") || sy.includes(",")) ? "; " : ", ";
    return `${name}(${sx}${sep}${sy})`;
  };

  const signedConst = c => {
    if (Math.abs(c) < 1e-9) return "";
    return c > 0 ? ` + ${fmt(c)}` : ` − ${fmt(Math.abs(c))}`;
  };

  const coefStr = a => (a === 1 ? "" : a === -1 ? "−" : `${fmt(a)}`);

  const snapClamp = (val, min, max, step) => {
    const snapped = Math.round(val / step) * step;
    const clamped = Math.max(min, Math.min(max, snapped));
    return Math.round(clamped * 1000) / 1000;
  };

  // ── 5 Keşif Modu ───────────────────────────────────────────────
  const MODES = [
    {
      id: "order",
      title: "1. Bileşke Sırası ve Değişme Özelliği",
      rule: "(f ∘ g)(x) = f(g(x)) ve (g ∘ f)(x) = g(f(x))",
      goal: "<strong>Amaç:</strong> Önce f sonra g (veya önce g sonra f) uygulanarak değer tablosundan noktaların nasıl oluştuğunu, ardından grafiği ve cebirsel temsili adım adım gözlemleyiniz.",
      desc: "Seçilen f ve g fonksiyonlarında işlem sırası değiştiğinde değer tablosunun, noktaların ve grafiğin nasıl değiştiğini gözlemleyiniz.",
      cam: { cx: 0.2, cy: 2.5, scale: 34 }
    },
    {
      id: "domain",
      title: "2. Tanım Kümesi Köprüsü",
      rule: "x ∈ [r, r + s²] ⇒ f(x) ≤ s",
      goal: "<strong>Amaç:</strong> g ∘ f fonksiyonunun hangi aralıkta tanımlı olduğunu keşfediniz. r, s ve x<sub>0</sub> sürgülerini değiştirerek f(x<sub>0</sub>) görüntüsünün y = s sınırını aşıp aşmadığını izleyiniz.",
      desc: "f fonksiyonunun görüntüsü g fonksiyonunun tanım kümesinde yer aldığında bileşke eğrisinin hangi kapalı aralıkta oluştuğunu inceleyiniz.",
      cam: { cx: 11.5, cy: 8.5, scale: 20 }
    },
    {
      id: "mono",
      title: "3. Artanlık ve Azalanlık İlişkisi",
      rule: "g ∘ f eğimi = a · c",
      goal: "<strong>Amaç:</strong> İki doğrunun eğim işaretleri birleştiğinde g ∘ f fonksiyonunun yönünü inceleyiniz. a, c, x<sub>1</sub> ve x<sub>2</sub> sürgüleriyle yön üçgenindeki değişimi gözlemleyiniz.",
      desc: "f ve g doğrularının eğim işaretlerini değiştirerek aynı yönlü ve zıt yönlü bileşkelerin davranışını karşılaştırınız.",
      cam: { cx: 0.5, cy: 2.0, scale: 36 }
    },
    {
      id: "parity",
      title: "4. Teklik, Çiftlik ve Bire Birlik",
      rule: "(g ∘ f)(−x₀) ile (g ∘ f)(x₀) karşılaştırması",
      goal: "<strong>Amaç:</strong> Simetrik girişlerin ve yatay doğru testinin bileşkede ne gösterdiğini sınayınız. f ve g seçimleriyle birlikte <strong>Yatay doğru testi</strong> aracını kullanınız.",
      desc: "Farklı f ve g fonksiyonları seçerek simetrik noktaların ve bire birlik özelliğinin bileşkede nasıl davrandığını sınayınız.",
      cam: { cx: 0, cy: 2.0, scale: 36 }
    },
    {
      id: "context",
      title: "5. İndirim ve Kupon Sırası",
      rule: "Fark = (r / 100) · k TL",
      goal: "<strong>Amaç:</strong> Yüzde indirim ile sabit kuponun uygulanma sırası değiştiğinde oluşan sabit fiyat farkını görünüz. Sürgüleri hareket ettirerek iki doğru arasındaki farkı inceleyiniz.",
      desc: "Yüzde indirim ve sabit kuponun uygulanma sırasını değiştirerek ödeme tutarları arasındaki sabit farkı inceleyiniz.",
      cam: { cx: 950, cy: 650, scale: 0.25 }
    }
  ];

  const A_VALS = [-2, -1, 1, 2];
  const MONO_VALS = [-3, -2, -1, 1, 2, 3];

  const PARITY_F = [
    { id: "id", label: "x", parity: "odd", oneToOne: true, fn: x => x },
    { id: "sq", label: "x²", parity: "even", oneToOne: false, fn: x => x * x },
    { id: "cu", label: "x³", parity: "odd", oneToOne: true, fn: x => x * x * x },
    { id: "sh", label: "x + 1", parity: "none", oneToOne: true, fn: x => x + 1 }
  ];

  const PARITY_G = [
    { id: "lin", label: "2x", parity: "odd", oneToOne: true, fn: x => 2 * x },
    { id: "sq1", label: "x² − 1", parity: "even", oneToOne: false, fn: x => x * x - 1 },
    { id: "cu", label: "x³", parity: "odd", oneToOne: true, fn: x => x * x * x },
    { id: "sh2", label: "x + 2", parity: "none", oneToOne: true, fn: x => x + 2 }
  ];

  function composeParity(f, g) {
    if (f.parity === "even") return "Çift";
    if (f.parity === "odd" && g.parity === "even") return "Çift";
    if (f.parity === "odd" && g.parity === "odd") return "Tek";
    return "Ne tek ne çift";
  }

  function parityLabel(p) {
    return p === "even" ? "Çift" : p === "odd" ? "Tek" : "Ne tek ne çift";
  }

  const ORD_XS = [-2, -1, 0, 1, 2];

  function fmtLinear(a, b) {
    return `${coefStr(a)}x${signedConst(b)}`;
  }

  function fmtQuadG(p, d) {
    const base = Math.abs(p) < 1e-9 ? "x<sup>2</sup>" : `(x${signedConst(p)})<sup>2</sup>`;
    return `${base}${signedConst(d)}`;
  }

  function fmtPoly(A, B, C) {
    const parts = [];
    if (Math.abs(A) > 1e-9) parts.push(`${coefStr(A)}x<sup>2</sup>`);
    if (Math.abs(B) > 1e-9) {
      if (!parts.length) parts.push(`${coefStr(B)}x`);
      else parts.push(B > 0 ? `+ ${coefStr(B)}x` : `− ${coefStr(Math.abs(B))}x`);
    }
    if (Math.abs(C) > 1e-9 || !parts.length) {
      if (!parts.length) parts.push(fmt(C));
      else parts.push(C > 0 ? `+ ${fmt(C)}` : `− ${fmt(Math.abs(C))}`);
    }
    return parts.join(" ");
  }

  function fmtGofAlg(a, b, p, d) {
    const k = b + p;
    const innerTxt = fmtLinear(a, k);
    const sub = Math.abs(k) < 1e-9 && a === 1
      ? `x<sup>2</sup>${signedConst(d)}`
      : `(${innerTxt})<sup>2</sup>${signedConst(d)}`;
    const simp = fmtPoly(a * a, 2 * a * k, k * k + d);
    return `<span class="math-nowrap">(g ∘ f)(x) = g(f(x))</span> = <span class="math-nowrap">${sub}</span> = <span class="math-nowrap">${simp}</span>`;
  }

  function fmtFogAlg(a, b, p, d) {
    const gTxt = fmtQuadG(p, d);
    const sub = `${coefStr(a)}(${gTxt})${signedConst(b)}`;
    const simp = fmtPoly(a, 2 * a * p, a * (p * p + d) + b);
    return `<span class="math-nowrap">(f ∘ g)(x) = f(g(x))</span> = <span class="math-nowrap">${sub}</span> = <span class="math-nowrap">${simp}</span>`;
  }

  // ── Durum ──────────────────────────────────────────────────────
  const st = {
    mode: "order",
    openAcc: "order",
    explored: new Set(["order"]),
    theme: "light",
    sound: true,
    hideLeft: false,
    hideRight: false,
    started: false,
    touchUnlocked: false,
    openTips: new Set(),
    showLhs: true,
    showRhs: true,
    showAux: false,
    showDomBridge: true,
    showHTest: false,
    showCtxGap: true,
    playing: false,
    // Kamera
    cx: 0.2,
    cy: 2.5,
    scale: 34,
    scaleX: 1,
    // Mod 1: order (değer tablosundan grafiğe)
    ordA: 1, ordB: -1, ordP: 0, ordD: -1,
    ordOrder: "gof",
    ordRevealed: new Set([-2]),
    ordActiveX: -2,
    ordShowCurve: false,
    ordCompareBoth: false,
    // Mod 2: domain
    domR: 5, domS: 4, domX0: 9,
    // Mod 3: mono
    monoA: -2, monoB: 2, monoC: -1, monoD: 3, monoX1: -1, monoX2: 2,
    // Mod 4: parity
    parF: "sq", parG: "lin", parX0: 1.5, parYTest: 2,
    // Mod 5: context
    ctxR: 20, ctxK: 200, ctxX0: 1000
  };

  // Animasyon
  let playRaf = null;
  let playTimer = null;
  let playDir = 1;
  let lastFrameTs = 0;

  // ── Ses ────────────────────────────────────────────────────────
  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (C) ac = new C();
      }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine";
      o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.08));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (d || 0.08));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const clkSfx = () => beep(420, 0.04, "sine");

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Canvas Motoru ──────────────────────────────────────────────
  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const canvasWrap = document.getElementById("canvasWrap");

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      lhs: cs.getPropertyValue("--col-lhs").trim() || "#285CD1",
      rhs: cs.getPropertyValue("--col-rhs").trim() || "#EA580C",
      aux: cs.getPropertyValue("--col-aux").trim() || "#7C3AED",
      pt: cs.getPropertyValue("--col-pt").trim() || "#096D60",
      err: cs.getPropertyValue("--ms-error-text").trim() || "#B42332",
      domBand: cs.getPropertyValue("--col-dom-band").trim() || "rgba(9, 109, 96, 0.16)",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#526180",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function makeMap(W, H) {
    const sx = st.scale * st.scaleX;
    const sy = st.scale;
    return {
      sx, sy,
      w2x: x => W / 2 + (x - st.cx) * sx,
      w2y: y => H / 2 - (y - st.cy) * sy,
      x2w: px => st.cx + (px - W / 2) / sx,
      y2w: py => st.cy - (py - H / 2) / sy
    };
  }

  function niceStep(pxPerUnit) {
    const target = 56 / Math.max(pxPerUnit, 1e-6);
    const pow = Math.pow(10, Math.floor(Math.log10(target)));
    const r = target / pow;
    if (r <= 1.5) return pow;
    if (r <= 3.5) return 2 * pow;
    if (r <= 7.5) return 5 * pow;
    return 10 * pow;
  }

  function drawAxes(W, H, map, col, xLbl, yLbl) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = map.x2w(0), xMax = map.x2w(W);
    const yMin = map.y2w(H), yMax = map.y2w(0);
    const gx = niceStep(map.sx);
    const gy = niceStep(map.sy);

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin / gx) * gx; x <= Math.ceil(xMax / gx) * gx; x += gx) {
      const px = Math.round(map.w2x(x)) + 0.5;
      ctx.moveTo(px, 0); ctx.lineTo(px, H);
    }
    for (let y = Math.floor(yMin / gy) * gy; y <= Math.ceil(yMax / gy) * gy; y += gy) {
      const py = Math.round(map.w2y(y)) + 0.5;
      ctx.moveTo(0, py); ctx.lineTo(W, py);
    }
    ctx.stroke();

    const axX = map.w2x(0), axY = map.w2y(0);
    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (axY >= 8 && axY <= H - 8) { ctx.moveTo(8, axY); ctx.lineTo(W - 8, axY); }
    if (axX >= 8 && axX <= W - 8) { ctx.moveTo(axX, H - 8); ctx.lineTo(axX, 8); }
    ctx.stroke();

    const head = (x, y, ang) => {
      ctx.fillStyle = col.axis;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
      ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill();
    };
    if (axY >= 8 && axY <= H - 8) { head(W - 8, axY, 0); head(8, axY, Math.PI); }
    if (axX >= 8 && axX <= W - 8) { head(axX, 8, -Math.PI / 2); head(axX, H - 8, Math.PI / 2); }

    ctx.fillStyle = col.axis;
    ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
    if (axY >= 8 && axY <= H - 8) ctx.fillText(xLbl || "x", W - (xLbl ? 48 : 22), axY - 10);
    if (axX >= 8 && axX <= W - 8) ctx.fillText(yLbl || "y", axX + 10, 20);

    ctx.fillStyle = col.muted;
    ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    const ty = axY >= 8 && axY <= H - 22 ? axY + 15 : H - 8;
    for (let x = Math.ceil(xMin / gx) * gx; x <= Math.floor(xMax / gx) * gx; x += gx) {
      if (Math.abs(x) < gx * 1e-4) continue;
      const px = map.w2x(x);
      if (px > 26 && px < W - 26) ctx.fillText(fmt(x), px, ty);
    }
    ctx.textAlign = "right";
    const tx = axX >= 32 && axX <= W - 12 ? axX - 7 : 42;
    for (let y = Math.ceil(yMin / gy) * gy; y <= Math.floor(yMax / gy) * gy; y += gy) {
      if (Math.abs(y) < gy * 1e-4) continue;
      const py = map.w2y(y);
      if (py > 22 && py < H - 20) ctx.fillText(fmt(y), tx, py + 4);
    }
    if (axX >= 20 && axX <= W - 20 && axY >= 20 && axY <= H - 20) ctx.fillText("O", axX - 6, axY + 15);
    ctx.textAlign = "left";
  }

  function drawChevronArrow(x, y, ang, color, size, lw) {
    const spread = 0.48;
    ctx.save();
    ctx.setLineDash([]);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - size * Math.cos(ang - spread), y - size * Math.sin(ang - spread));
    ctx.lineTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang + spread), y - size * Math.sin(ang + spread));
    ctx.stroke();
    ctx.restore();
  }

  function drawSmallHead(x, y, ang, color, sz) {
    const s = sz || 6.5;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - s * Math.cos(ang - 0.45), y - s * Math.sin(ang - 0.45));
    ctx.lineTo(x - s * Math.cos(ang + 0.45), y - s * Math.sin(ang + 0.45));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function clipSegToBox(x0, y0, x1, y1, minX, minY, maxX, maxY) {
    const dx = x1 - x0, dy = y1 - y0;
    let t0 = 0, t1 = 1;
    const p = [-dx, dx, -dy, dy];
    const q = [x0 - minX, maxX - x0, y0 - minY, maxY - y0];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; }
      else {
        const t = q[i] / p[i];
        if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
        else { if (t < t0) return null; if (t < t1) t1 = t; }
      }
    }
    return { x0: x0 + t0 * dx, y0: y0 + t0 * dy, x1: x0 + t1 * dx, y1: y0 + t1 * dy };
  }

  function drawCurve(W, H, map, fn, domMin, domMax, color, lw, dash, arrowStart, arrowEnd, alpha) {
    const xStart = Number.isFinite(domMin) ? domMin : map.x2w(0) - (W / map.sx) * 0.05;
    const xEnd = Number.isFinite(domMax) ? domMax : map.x2w(W) + (W / map.sx) * 0.05;
    if (xEnd <= xStart) return;
    const pts = [];
    for (let i = 0; i <= 380; i++) {
      const x = xStart + (i / 380) * (xEnd - xStart);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) >= 1e7) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    const minX = 7, minY = 7, maxX = W - 7, maxY = H - 7;
    const chains = [];
    let cur = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (!a || !b) { cur = null; continue; }
      const seg = clipSegToBox(a.x, a.y, b.x, b.y, minX, minY, maxX, maxY);
      if (!seg) { cur = null; continue; }
      if (!cur || Math.hypot(cur[cur.length - 1].x - seg.x0, cur[cur.length - 1].y - seg.y0) > 1.8) {
        cur = [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }];
        chains.push(cur);
      } else {
        cur.push({ x: seg.x1, y: seg.y1 });
      }
    }
    ctx.save();
    if (Number.isFinite(alpha)) ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    for (const ch of chains) {
      if (ch.length < 2) continue;
      ctx.beginPath(); ctx.moveTo(ch[0].x, ch[0].y);
      for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y);
      ctx.stroke();
    }
    ctx.restore();

    const arrowSize = 8.5, arrowLw = Math.max(2, lw * 0.85);
    for (const ch of chains) {
      let total = 0;
      for (let i = 1; i < ch.length; i++) total += Math.hypot(ch[i].x - ch[i - 1].x, ch[i].y - ch[i - 1].y);
      if (total < 18) continue;
      if (arrowStart) {
        let ref = ch[ch.length - 1];
        for (let i = 1; i < ch.length; i++) { if (Math.hypot(ch[i].x - ch[0].x, ch[i].y - ch[0].y) >= 8) { ref = ch[i]; break; } }
        drawChevronArrow(ch[0].x, ch[0].y, Math.atan2(ch[0].y - ref.y, ch[0].x - ref.x), color, arrowSize, arrowLw);
      }
      if (arrowEnd) {
        const last = ch[ch.length - 1];
        let ref = ch[0];
        for (let i = ch.length - 2; i >= 0; i--) { if (Math.hypot(last.x - ch[i].x, last.y - ch[i].y) >= 8) { ref = ch[i]; break; } }
        drawChevronArrow(last.x, last.y, Math.atan2(last.y - ref.y, last.x - ref.x), color, arrowSize, arrowLw);
      }
    }
  }

  function drawCurveTag(W, H, map, wx, wy, label, color, surfaceCol, placed) {
    const px = map.w2x(wx), py = map.w2y(wy);
    ctx.save();
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(label).width + 10, bh = 19;
    const bx = Math.max(8, Math.min(W - tw - 8, px - tw / 2));
    let by = Math.max(8, Math.min(H - bh - 8, py - bh / 2));
    if (placed) {
      for (const dy of [0, -24, 24, -44, 44]) {
        const ty = Math.max(8, Math.min(H - bh - 8, py - bh / 2 + dy));
        const hit = placed.some(b => !(bx + tw + 4 < b.x || bx > b.x + b.w + 4 || ty + bh + 4 < b.y || ty > b.y + b.h + 4));
        if (!hit) { by = ty; break; }
      }
      placed.push({ x: bx, y: by, w: tw, h: bh });
    }
    ctx.fillStyle = surfaceCol;
    ctx.globalAlpha = 0.94;
    ctx.beginPath(); ctx.roundRect(bx, by, tw, bh, 5); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.fillText(label, bx + tw / 2, by + 13.5);
    ctx.restore();
  }

  function findVisibleAnchor(W, H, map, fn, preferredXs, minX, maxX) {
    const xL = Number.isFinite(minX) ? Math.max(minX, map.x2w(24)) : map.x2w(24);
    const xR = Number.isFinite(maxX) ? Math.min(maxX, map.x2w(W - 50)) : map.x2w(W - 50);
    const yLo = map.y2w(H - 28), yHi = map.y2w(28);
    for (const x of preferredXs) {
      if (x < xL || x > xR) continue;
      const y = fn(x);
      if (Number.isFinite(y) && y >= yLo && y <= yHi) return [x, y];
    }
    if (xR > xL) {
      for (let i = 1; i <= 18; i++) {
        const x = xL + (i / 19) * (xR - xL);
        const y = fn(x);
        if (Number.isFinite(y) && y >= yLo && y <= yHi) return [x, y];
      }
    }
    return null;
  }

  function drawSmartDotLabels(W, H, map, items, surfaceCol) {
    const screenPts = items
      .map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }))
      .filter(p => p.px >= -10 && p.px <= W + 10 && p.py >= -10 && p.py <= H + 10);

    screenPts.forEach(p => {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.strokeStyle = surfaceCol;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.px, p.py, p.radius || 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    });

    const placed = [];
    const radii = [24, 38, 54, 70, 88, 108];
    const angOffsets = [0, 0.5, -0.5, 1.0, -1.0, 1.5, -1.5, 2.0, -2.0, 2.5, -2.5, Math.PI];
    const bh = 20;

    ctx.save();
    ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
    screenPts.forEach(p => {
      if (!p.label) return;
      const tw = ctx.measureText(p.label).width + 10;
      const prefAng = Number.isFinite(p.prefAng) ? p.prefAng : -Math.PI / 4;
      let chosen = null, bestScore = Infinity, foundZero = false;
      for (const r of radii) {
        for (const off of angOffsets) {
          const ang = prefAng + off;
          const bx = Math.max(8, Math.min(W - tw - 8, p.px + Math.cos(ang) * r - tw / 2));
          const by = Math.max(8, Math.min(H - bh - 8, p.py + Math.sin(ang) * r - bh / 2));
          let overlap = 0;
          for (const b of placed) {
            const ox = Math.max(0, Math.min(bx + tw + 6, b.x + b.w) - Math.max(bx - 6, b.x));
            const oy = Math.max(0, Math.min(by + bh + 6, b.y + b.h) - Math.max(by - 6, b.y));
            overlap += ox * oy;
          }
          for (const d of screenPts) {
            if (d.px >= bx - 9 && d.px <= bx + tw + 9 && d.py >= by - 9 && d.py <= by + bh + 9) overlap += 400;
          }
          if (overlap === 0) { chosen = { x: bx, y: by, w: tw, h: bh }; foundZero = true; break; }
          const score = overlap + r * 0.25;
          if (score < bestScore) { bestScore = score; chosen = { x: bx, y: by, w: tw, h: bh }; }
        }
        if (foundZero) break;
      }
      if (!chosen) return;
      placed.push(chosen);
      const nx = Math.max(chosen.x, Math.min(p.px, chosen.x + chosen.w));
      const ny = Math.max(chosen.y, Math.min(p.py, chosen.y + chosen.h));
      if (Math.hypot(nx - p.px, ny - p.py) > 8) {
        ctx.save(); ctx.strokeStyle = p.color; ctx.globalAlpha = 0.75; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  function drawDiffBracket(xPx, y1Px, y2Px, color, label, surfaceCol) {
    if (Math.abs(y2Px - y1Px) < 10) return;
    const bx = xPx + 14;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xPx + 4, y1Px); ctx.lineTo(bx, y1Px);
    ctx.moveTo(xPx + 4, y2Px); ctx.lineTo(bx, y2Px);
    ctx.moveTo(bx, y1Px); ctx.lineTo(bx, y2Px);
    ctx.stroke();
    const topY = Math.min(y1Px, y2Px), botY = Math.max(y1Px, y2Px);
    if (botY - topY > 22) {
      drawSmallHead(bx, topY, -Math.PI / 2, color, 5.5);
      drawSmallHead(bx, botY, Math.PI / 2, color, 5.5);
    }
    const midY = (topY + botY) / 2;
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(label).width + 10, bh = 19;
    const tx = bx + 6, ty = midY - bh / 2;
    ctx.fillStyle = surfaceCol;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(tx, ty, tw, bh, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.fillText(label, tx + 5, ty + 13.5);
    ctx.restore();
  }

  function findHorizontalRoots(fn, yTarget, xMin, xMax) {
    const g = x => fn(x) - yTarget;
    const N = 280;
    const roots = [];
    let px = xMin, py = g(px);
    for (let i = 1; i <= N; i++) {
      const cx = xMin + (i / N) * (xMax - xMin);
      const cy = g(cx);
      if (Number.isFinite(py) && Number.isFinite(cy)) {
        if (Math.abs(cy) < 1e-4) {
          roots.push(cx);
        } else if ((py < 0 && cy > 0) || (py > 0 && cy < 0)) {
          let lo = px, hi = cx, flo = py;
          for (let k = 0; k < 22; k++) {
            const mid = (lo + hi) / 2;
            const fm = g(mid);
            if (!Number.isFinite(fm)) break;
            if ((flo <= 0 && fm <= 0) || (flo >= 0 && fm >= 0)) { lo = mid; flo = fm; }
            else { hi = mid; }
          }
          roots.push((lo + hi) / 2);
        }
      }
      px = cx; py = cy;
    }
    // Deduplicate nearby roots
    const uniq = [];
    roots.sort((a, b) => a - b);
    for (const r of roots) {
      if (!uniq.length || Math.abs(r - uniq[uniq.length - 1]) > 0.03) uniq.push(r);
    }
    return uniq;
  }

  function syncSliderUI(id, val, textVal) {
    const sl = document.getElementById(`sl_${id}`);
    const vp = document.getElementById(`vp_${id}`);
    if (sl) sl.value = String(val);
    if (vp) vp.textContent = textVal;
  }

  function resetCamera(modeId) {
    const m = MODES.find(x => x.id === modeId) || MODES[0];
    st.cx = m.cam.cx;
    st.cy = m.cam.cy;
    st.scale = m.cam.scale;
    st.scaleX = 1.0;
  }

  function updateToolbar() {
    const btnPlay = document.getElementById("btnPlay");
    if (btnPlay) {
      btnPlay.classList.toggle("active", st.playing);
      btnPlay.setAttribute("aria-pressed", String(st.playing));
      btnPlay.textContent = st.playing ? "⏸ Durdur" : "▶ Oynat";
    }
    const btnTool = document.getElementById("btnModeTool");
    if (!btnTool) return;
    if (st.mode === "order" || st.mode === "mono") {
      btnTool.textContent = "f ve g eğrileri";
      btnTool.classList.toggle("active", st.showAux);
      btnTool.setAttribute("aria-pressed", String(st.showAux));
    } else if (st.mode === "domain") {
      btnTool.textContent = "Adım köprüsü";
      btnTool.classList.toggle("active", st.showDomBridge);
      btnTool.setAttribute("aria-pressed", String(st.showDomBridge));
    } else if (st.mode === "parity") {
      btnTool.textContent = "Yatay doğru testi";
      btnTool.classList.toggle("active", st.showHTest);
      btnTool.setAttribute("aria-pressed", String(st.showHTest));
    } else if (st.mode === "context") {
      btnTool.textContent = "Fark çizgisi";
      btnTool.classList.toggle("active", st.showCtxGap);
      btnTool.setAttribute("aria-pressed", String(st.showCtxGap));
    }
  }

  function renderOrderTable() {
    const panel = document.getElementById("orderTablePanel");
    if (!panel) return;
    panel.hidden = st.mode !== "order";
    if (st.mode !== "order") return;

    const a = st.ordA, b = st.ordB, p = st.ordP, d = st.ordD;
    const f = x => a * x + b;
    const g = x => (x + p) * (x + p) + d;
    const isGof = st.ordOrder === "gof";

    const btnGof = document.getElementById("btnOrdGof");
    const btnFog = document.getElementById("btnOrdFog");
    if (btnGof) { btnGof.classList.toggle("active", isGof); btnGof.setAttribute("aria-pressed", String(isGof)); }
    if (btnFog) { btnFog.classList.toggle("active", !isGof); btnFog.setAttribute("aria-pressed", String(!isGof)); }

    document.getElementById("ordTableHead").innerHTML = isGof
      ? "<tr><th>x</th><th>f(x)</th><th>g(f(x))</th></tr>"
      : "<tr><th>x</th><th>g(x)</th><th>f(g(x))</th></tr>";

    const tbody = document.getElementById("ordTableBody");
    tbody.innerHTML = ORD_XS.map(x => {
      const rev = st.ordRevealed.has(x);
      const cur = rev && st.ordActiveX === x;
      const mid = isGof ? f(x) : g(x);
      const out = isGof ? g(mid) : f(mid);
      const cls = `${rev ? "revealed" : "pending"}${!isGof ? " fog-row" : ""}${cur ? " current" : ""}`;
      return `<tr class="${cls}" data-ox="${x}" tabindex="0" role="button" aria-label="x = ${fmt(x)} satırını ${rev ? "seç" : "hesapla"}">
        <td>${fmt(x)}</td>
        <td class="val-cell">${rev ? fmt(mid) : "?"}</td>
        <td class="val-cell out-cell">${rev ? fmt(out) : "?"}</td>
      </tr>`;
    }).join("");

    tbody.querySelectorAll("tr[data-ox]").forEach(tr => {
      const pick = () => {
        stopPlay();
        clkSfx();
        const xv = Number(tr.dataset.ox);
        st.ordRevealed.add(xv);
        st.ordActiveX = xv;
        renderOrderTable();
        draw();
      };
      tr.onclick = pick;
      tr.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } };
    });

    const allRev = ORD_XS.every(x => st.ordRevealed.has(x));
    const btnStep = document.getElementById("btnOrdStep");
    if (btnStep) {
      btnStep.textContent = !allRev
        ? "Sonraki Noktayı Hesapla →"
        : (!st.ordShowCurve ? "Grafiği ve Cebirsel Temsili Göster ✓" : (isGof ? "Diğer Sıraya Geç (f ∘ g)" : "Diğer Sıraya Geç (g ∘ f)"));
    }
    const btnCurve = document.getElementById("btnOrdCurve");
    if (btnCurve) {
      btnCurve.textContent = st.ordShowCurve ? "Grafiği ve Cebirsel Temsili Gizle" : "Grafiği ve Cebirsel Temsili Göster";
    }
    const algBox = document.getElementById("ordAlgBox");
    if (algBox) {
      algBox.classList.toggle("shown", st.ordShowCurve);
      algBox.innerHTML = st.ordShowCurve
        ? `<strong>Cebirsel Temsil:</strong><br>${isGof ? fmtGofAlg(a, b, p, d) : fmtFogAlg(a, b, p, d)}`
        : "Noktaları işaretledikten sonra cebirsel temsili ve grafiği görüntüleyebilirsiniz.";
    }
  }

  // ── Grafik & HUD Çizimi ────────────────────────────────────────
  function draw() {
    const tablePanel = document.getElementById("orderTablePanel");
    if (tablePanel) tablePanel.hidden = st.mode !== "order";
    if (st.mode === "order") renderOrderTable();

    const rect = canvasWrap.getBoundingClientRect();
    const W = Math.max(260, Math.floor(rect.width));
    const H = Math.max(230, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const col = getColors();
    const map = makeMap(W, H);
    const modeObj = MODES.find(m => m.id === st.mode) || MODES[0];

    const isCtx = st.mode === "context";
    drawAxes(W, H, map, col, isCtx ? "x (TL)" : "x", isCtx ? "y (TL)" : "y");

    document.getElementById("stageGoal").innerHTML = modeObj.goal;
    const lhsRule = document.getElementById("stageLhsRule");
    const rhsRule = document.getElementById("stageRhsRule");
    const note = document.getElementById("stagePropNote");
    const hud = document.getElementById("overlayHud");
    const sum = document.getElementById("propSummary");
    const legLhs = document.getElementById("legLhs");
    const legRhs = document.getElementById("legRhs");
    const legRhsWrap = document.getElementById("legRhsWrap");
    const legAux = document.getElementById("legAux");
    const legAuxWrap = document.getElementById("legAuxWrap");
    const legPt = document.getElementById("legPt");
    updateToolbar();

    const axY = Math.max(26, Math.min(H - 26, map.w2y(0)));

    if (st.mode === "order") {
      const a = st.ordA, b = st.ordB, p = st.ordP, d = st.ordD;
      const f = x => a * x + b;
      const g = x => (x + p) * (x + p) + d;
      const gf = x => g(f(x));
      const fg = x => f(g(x));
      const isGof = st.ordOrder === "gof";
      const activeFn = isGof ? gf : fg;
      const otherFn = isGof ? fg : gf;
      const activeCol = isGof ? col.lhs : col.rhs;
      const otherCol = isGof ? col.rhs : col.lhs;
      const activeName = isGof ? "g ∘ f" : "f ∘ g";
      const otherName = isGof ? "f ∘ g" : "g ∘ f";

      lhsRule.innerHTML = `<span class="math-nowrap">f(x) = ${fmtLinear(a, b)}</span>`;
      rhsRule.innerHTML = `<span class="math-nowrap">g(x) = ${fmtQuadG(p, d)}</span>`;
      note.innerHTML = st.ordShowCurve
        ? (isGof ? fmtGofAlg(a, b, p, d) : fmtFogAlg(a, b, p, d))
        : "Değer tablosundaki satırlara tıklayarak önce noktaları grafikte işaretleyiniz.";

      legLhs.textContent = isGof ? "(g ∘ f)(x)" : "(f ∘ g)(x)";
      const legLhsLine = legLhs.previousElementSibling;
      if (legLhsLine) legLhsLine.style.background = activeCol;
      legRhs.textContent = isGof ? "(f ∘ g)(x)" : "(g ∘ f)(x)";
      const legRhsLine = legRhs.previousElementSibling;
      if (legRhsLine) legRhsLine.style.background = otherCol;
      legRhsWrap.hidden = !(st.ordShowCurve && st.ordCompareBoth);
      legAux.textContent = "f(x) ve g(x)";
      legAuxWrap.hidden = !st.showAux;
      legPt.textContent = `${st.ordRevealed.size} / ${ORD_XS.length} nokta`;

      if (st.showAux) {
        drawCurve(W, H, map, f, null, null, col.aux, 1.8, [5, 4], true, true, 0.72);
        drawCurve(W, H, map, g, null, null, col.aux, 1.8, [2, 3], true, true, 0.72);
      }
      if (st.ordShowCurve && st.ordCompareBoth) {
        drawCurve(W, H, map, otherFn, null, null, otherCol, 2.5, [6, 4], true, true, 0.85);
      }
      if (st.ordShowCurve && st.showLhs) {
        drawCurve(W, H, map, activeFn, null, null, activeCol, 3.2, null, true, true);
      }

      const placedTags = [];
      if (st.showAux) {
        const af = findVisibleAnchor(W, H, map, f, [-2.2, 2.2, 0.5], null, null);
        const ag = findVisibleAnchor(W, H, map, g, [-2.6, 1.8, 2.4], null, null);
        if (af) drawCurveTag(W, H, map, af[0], af[1], "f", col.aux, col.surface, placedTags);
        if (ag) drawCurveTag(W, H, map, ag[0], ag[1], "g", col.aux, col.surface, placedTags);
      }
      if (st.ordShowCurve && st.showLhs) {
        const aa = findVisibleAnchor(W, H, map, activeFn, [2.2, -1.8, 1.2], null, null);
        if (aa) drawCurveTag(W, H, map, aa[0], aa[1], activeName, activeCol, col.surface, placedTags);
      }
      if (st.ordShowCurve && st.ordCompareBoth) {
        const ao = findVisibleAnchor(W, H, map, otherFn, [-2.4, 2.6, 1.4], null, null);
        if (ao) drawCurveTag(W, H, map, ao[0], ao[1], otherName, otherCol, col.surface, placedTags);
      }

      if (st.ordActiveX !== null && st.ordRevealed.has(st.ordActiveX)) {
        const axP = map.w2x(st.ordActiveX);
        const ayP = map.w2y(activeFn(st.ordActiveX));
        ctx.save(); ctx.strokeStyle = activeCol; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(axP, axY); ctx.lineTo(axP, ayP); ctx.stroke(); ctx.restore();
      }

      const dots = ORD_XS.filter(x => st.ordRevealed.has(x)).map((x, idx) => {
        const y = activeFn(x);
        const isCur = st.ordActiveX === x;
        return {
          wx: x,
          wy: y,
          color: isCur ? col.pt : activeCol,
          radius: isCur ? 7 : 5.5,
          label: fmtPair("", x, y),
          prefAng: idx % 2 === 0 ? -Math.PI * 0.72 : -Math.PI * 0.28
        };
      });
      if (dots.length) drawSmartDotLabels(W, H, map, dots, col.surface);

      if (st.ordActiveX !== null && st.ordRevealed.has(st.ordActiveX)) {
        const xv = st.ordActiveX;
        const mid = isGof ? f(xv) : g(xv);
        const out = isGof ? g(mid) : f(mid);
        const step1 = isGof ? `f(${fmt(xv)}) = ${fmt(mid)}` : `g(${fmt(xv)}) = ${fmt(mid)}`;
        const step2 = isGof ? `g(${fmt(mid)}) = ${fmt(out)}` : `f(${fmt(mid)}) = ${fmt(out)}`;
        hud.innerHTML = `<span class="math-nowrap">x = ${fmt(xv)}</span> için önce <span class="math-nowrap"><strong>${step1}</strong></span>, sonra <span class="math-nowrap"><strong>${step2}</strong></span> hesaplanır ve <span class="math-nowrap"><strong>${fmtPair("", xv, out)}</strong></span> noktası grafikte işaretlenir.`;
        sum.innerHTML = `
          <div class="flow-strip">
            <span class="flow-pill">x = ${fmt(xv)}</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill ${isGof ? "lhs" : "rhs"}">${step1}</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill ${isGof ? "lhs" : "rhs"}">${step2}</span>
            <span class="flow-sep">⇒</span>
            <span class="flow-pill ok">Nokta: ${fmtPair("", xv, out)}</span>
            ${st.ordShowCurve ? `<span class="flow-pill aux">(${activeName})(x) çizildi</span>` : ""}
          </div>`;
      } else {
        hud.innerHTML = "Başlamak için değer tablosundaki bir satıra veya <strong>Sonraki Noktayı Hesapla</strong> butonuna tıklayınız.";
        sum.innerHTML = `
          <div class="flow-strip">
            <span class="flow-pill">1. Değerleri hesapla</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill">2. Noktaları grafikte işaretle</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill ok">3. Grafiği ve cebirsel temsili gör</span>
          </div>`;
      }
      return;
    }

    if (st.mode === "domain") {
      const r = st.domR, s = st.domS, x0 = st.domX0;
      const xMax = r + s * s;
      const yMax = 3 * s + 5;
      const f = x => (x >= r ? Math.sqrt(x - r) : NaN);
      const gf = x => (x >= r && x <= xMax ? 3 * Math.sqrt(x - r) + 5 : NaN);

      lhsRule.innerHTML = `<span class="math-nowrap">g ∘ f: [${fmt(r)}, ${fmt(xMax)}] → ℝ</span>`;
      rhsRule.innerHTML = `<span class="math-nowrap">(g ∘ f)(x) = 3 · ${mathSqrt(`<mi>x</mi>${r === 0 ? "" : `<mo>−</mo><mn>${r}</mn>`}`)} + 5</span>`;
      note.innerHTML = `<span class="math-nowrap">f: [${r}, ∞) → ℝ</span> ve <span class="math-nowrap">g: (−∞, ${s}] → ℝ</span> tanımlı; <span class="math-nowrap">f(x) ≤ ${s} ⇒ x ≤ ${xMax}</span>`;
      legLhs.textContent = "(g ∘ f)(x)";
      legRhs.innerHTML = `<span class="math-nowrap">f(x) = ${mathSqrt(`<mi>x</mi><mo>−</mo><mn>${r}</mn>`)}</span>`;
      legRhsWrap.hidden = false;
      legAux.textContent = `y = ${s} doğrusu`;
      legAuxWrap.hidden = false;
      legPt.textContent = `x₀ = ${fmt(x0)}`;

      const xr = map.w2x(r), xm = map.w2x(xMax);
      ctx.save();
      ctx.fillStyle = col.domBand;
      ctx.fillRect(xr, 8, xm - xr, H - 16);
      ctx.strokeStyle = col.pt; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(xr, 8); ctx.lineTo(xr, H - 8); ctx.moveTo(xm, 8); ctx.lineTo(xm, H - 8); ctx.stroke();
      ctx.restore();

      const ys = map.w2y(s);
      ctx.save(); ctx.strokeStyle = col.aux; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(8, ys); ctx.lineTo(W - 8, ys); ctx.stroke(); ctx.restore();

      const px = map.w2x(x0);
      const inDom = x0 >= r && x0 <= xMax;
      ctx.save(); ctx.strokeStyle = inDom ? col.pt : col.err; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();

      if (st.showRhs) drawCurve(W, H, map, f, r, null, col.rhs, 2.8, null, false, true);
      if (st.showLhs) drawCurve(W, H, map, gf, r, xMax, col.lhs, 3.2, null, false, false);

      // Canlı adım köprüsü: x₀ -> f(x₀) -> (g∘f)(x₀)
      if (st.showDomBridge && x0 >= r) {
        const yF = f(x0);
        const pyF = map.w2y(yF);
        ctx.save();
        ctx.strokeStyle = inDom ? col.rhs : col.err;
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(px, axY); ctx.lineTo(px, pyF); ctx.stroke();
        drawSmallHead(px, pyF, pyF < axY ? -Math.PI / 2 : Math.PI / 2, inDom ? col.rhs : col.err, 6.5);
        if (inDom && st.showLhs) {
          const yGf = gf(x0), pyGf = map.w2y(yGf);
          ctx.strokeStyle = col.lhs;
          ctx.setLineDash([3, 3]);
          ctx.beginPath(); ctx.moveTo(px, pyF); ctx.lineTo(px, pyGf); ctx.stroke();
          ctx.setLineDash([]);
          drawSmallHead(px, pyGf, -Math.PI / 2, col.lhs, 6.5);
        }
        ctx.restore();
      }

      const placedTags = [];
      if (st.showRhs) {
        const af = findVisibleAnchor(W, H, map, f, [r + 12, r + 6, r + 18], r, null);
        if (af) drawCurveTag(W, H, map, af[0], af[1], "f", col.rhs, col.surface, placedTags);
      }
      if (st.showLhs) {
        const agf = findVisibleAnchor(W, H, map, gf, [r + (xMax - r) * 0.65, r + 4], r, xMax);
        if (agf) drawCurveTag(W, H, map, agf[0], agf[1], "g ∘ f", col.lhs, col.surface, placedTags);
      }

      const dots = [
        { wx: r, wy: 0, color: col.rhs, label: fmtPair("", r, 0), prefAng: 2.35 },
        { wx: r, wy: 5, color: col.lhs, label: fmtPair("", r, 5), prefAng: -2.35 },
        { wx: xMax, wy: yMax, color: col.lhs, label: fmtPair("", xMax, yMax), prefAng: 2.7 }
      ];
      if (inDom) {
        dots.push({ wx: x0, wy: gf(x0), color: col.pt, label: fmtPair("P", x0, gf(x0)), prefAng: -0.9 });
        if (st.showDomBridge) dots.push({ wx: x0, wy: f(x0), color: col.rhs, label: `f(${fmt(x0)}) = ${fmt(f(x0))}`, prefAng: 0.55 });
      } else if (x0 > xMax) {
        dots.push({ wx: x0, wy: f(x0), color: col.err, label: `f(${fmt(x0)}) = ${fmt(f(x0))} > ${s}`, prefAng: -2.2 });
      }
      drawSmartDotLabels(W, H, map, dots, col.surface);

      if (x0 < r) {
        hud.innerHTML = `<span class="math-nowrap">x₀ = ${fmt(x0)} &lt; ${fmt(r)}</span> olduğu için karekökün içi negatiftir; <strong>f(${fmt(x0)}) ve (g ∘ f)(${fmt(x0)}) tanımsızdır.</strong>`;
        sum.innerHTML = `
          <div class="flow-strip">
            <span class="flow-pill err">x₀ = ${fmt(x0)} ∉ [${fmt(r)}, ∞)</span>
            <span class="flow-sep">⇒</span>
            <span class="flow-pill err">f(${fmt(x0)}) tanımsız</span>
            <span class="flow-pill lhs">Tanım Kümesi: [${fmt(r)}, ${fmt(xMax)}]</span>
          </div>`;
      } else if (x0 <= xMax) {
        hud.innerHTML = `✓ <span class="math-nowrap">x₀ = ${fmt(x0)}</span> için <span class="math-nowrap">f(${fmt(x0)}) = ${fmt(f(x0))} ≤ ${s}</span> olduğundan <span class="math-nowrap"><strong>(g ∘ f)(${fmt(x0)}) = ${fmt(gf(x0))}</strong></span> tanımlıdır.`;
        sum.innerHTML = `
          <div class="flow-strip">
            <span class="flow-pill ok">x₀ = ${fmt(x0)} ∈ [${fmt(r)}, ∞)</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill ok">f(${fmt(x0)}) = ${fmt(f(x0))} ≤ ${s}</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill lhs">(g ∘ f)(${fmt(x0)}) = ${fmt(gf(x0))}</span>
            <span class="flow-pill aux">Görüntü Kümesi: [5, ${fmt(yMax)}]</span>
          </div>`;
      } else {
        hud.innerHTML = `<span class="math-nowrap">x₀ = ${fmt(x0)}</span> için <span class="math-nowrap">f(${fmt(x0)}) = ${fmt(f(x0))} &gt; ${s}</span> olduğundan bu görüntü <strong>g fonksiyonunun tanım kümesinde değildir.</strong>`;
        sum.innerHTML = `
          <div class="flow-strip">
            <span class="flow-pill ok">x₀ = ${fmt(x0)} ∈ [${fmt(r)}, ∞)</span>
            <span class="flow-sep">→</span>
            <span class="flow-pill err">f(${fmt(x0)}) = ${fmt(f(x0))} ∉ (−∞, ${s}]</span>
            <span class="flow-sep">⇒</span>
            <span class="flow-pill err">(g ∘ f)(${fmt(x0)}) tanımsız</span>
          </div>`;
      }
      return;
    }

    if (st.mode === "mono") {
      const a = st.monoA, b = st.monoB, c = st.monoC, d = st.monoD;
      const x1 = st.monoX1, x2 = st.monoX2;
      const f = x => a * x + b;
      const g = x => c * x + d;
      const gf = x => g(f(x));
      const slope = a * c, cst = c * b + d;

      lhsRule.innerHTML = `<span class="math-nowrap">(g ∘ f)(x) = ${fmt(slope)}x${signedConst(cst)}</span>`;
      rhsRule.innerHTML = `<span class="math-nowrap">Eğim çarpımı: a · c = ${fmt(slope)}</span>`;
      note.innerHTML = `<span class="math-nowrap">f(x) = ${coefStr(a)}x${signedConst(b)}</span> (${a > 0 ? "artan" : "azalan"}) · <span class="math-nowrap">g(x) = ${coefStr(c)}x${signedConst(d)}</span> (${c > 0 ? "artan" : "azalan"})`;
      legLhs.textContent = "(g ∘ f)(x)";
      legRhs.textContent = "f(x) (kesikli)";
      legRhsWrap.hidden = !st.showAux;
      legAux.textContent = "g(x) (kesikli)";
      legAuxWrap.hidden = !st.showAux;
      legPt.textContent = `x₁ = ${fmt(x1)}, x₂ = ${fmt(x2)}`;

      if (st.showAux) {
        drawCurve(W, H, map, f, null, null, col.rhs, 1.8, [5, 4], true, true, 0.72);
        drawCurve(W, H, map, g, null, null, col.aux, 1.8, [2, 3], true, true, 0.72);
      }
      if (st.showLhs) drawCurve(W, H, map, gf, null, null, col.lhs, 3.2, null, true, true);

      const placedTags = [];
      if (st.showAux) {
        const af = findVisibleAnchor(W, H, map, f, [-2.2, 2.2, 0], null, null);
        const ag = findVisibleAnchor(W, H, map, g, [2.2, -2.2, 0], null, null);
        if (af) drawCurveTag(W, H, map, af[0], af[1], "f", col.rhs, col.surface, placedTags);
        if (ag) drawCurveTag(W, H, map, ag[0], ag[1], "g", col.aux, col.surface, placedTags);
      }
      if (st.showLhs) {
        const agf = findVisibleAnchor(W, H, map, gf, [0.5, 1.5, -1.5], null, null);
        if (agf) drawCurveTag(W, H, map, agf[0], agf[1], "g ∘ f", col.lhs, col.surface, placedTags);
      }

      // Yön üçgeni (Δx, Δy)
      const y1 = gf(x1), y2 = gf(x2);
      const dxVal = x2 - x1, dyVal = y2 - y1;
      const p1x = map.w2x(x1), p1y = map.w2y(y1);
      const p2x = map.w2x(x2), p2y = map.w2y(y2);
      const dirCol = dyVal >= 0 ? col.pt : col.err;
      if (st.showLhs) {
        ctx.save();
        ctx.strokeStyle = col.muted; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(p1x, p1y); ctx.lineTo(p2x, p1y); ctx.stroke();
        ctx.setLineDash([]);
        drawSmallHead(p2x, p1y, 0, col.muted, 6);
        ctx.strokeStyle = dirCol; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(p2x, p1y); ctx.lineTo(p2x, p2y); ctx.stroke();
        drawSmallHead(p2x, p2y, dyVal >= 0 ? -Math.PI / 2 : Math.PI / 2, dirCol, 7);

        ctx.font = "800 11px 'Segoe UI', system-ui, sans-serif";
        ctx.fillStyle = col.muted; ctx.textAlign = "center";
        ctx.fillText(`Δx = +${fmt(dxVal)}`, (p1x + p2x) / 2, p1y + (dyVal >= 0 ? 15 : -8));
        ctx.fillStyle = dirCol; ctx.textAlign = "left";
        const dyLbl = `Δy = ${fmtSigned(dyVal)}`;
        const lx = Math.min(W - ctx.measureText(dyLbl).width - 8, p2x + 8);
        ctx.fillText(dyLbl, lx, (p1y + p2y) / 2 + 4);
        ctx.restore();
      }

      drawSmartDotLabels(W, H, map, [
        { wx: x1, wy: y1, color: col.pt, label: fmtPair("P₁", x1, y1), prefAng: 2.3 },
        { wx: x2, wy: y2, color: col.rhs, label: fmtPair("P₂", x2, y2), prefAng: -0.6 }
      ], col.surface);

      const s1 = a > 0 ? "&lt;" : "&gt;";
      const s2 = slope > 0 ? "&lt;" : "&gt;";
      hud.innerHTML = `<span class="math-nowrap">${fmt(x1)} &lt; ${fmt(x2)}</span> ⇒ <span class="math-nowrap">f(${fmt(x1)}) = ${fmt(f(x1))} ${s1} f(${fmt(x2)}) = ${fmt(f(x2))}</span> ⇒ <span class="math-nowrap"><strong>(g ∘ f)(${fmt(x1)}) = ${fmt(y1)} ${s2} (g ∘ f)(${fmt(x2)}) = ${fmt(y2)}</strong></span>`;
      sum.innerHTML = `
        <div class="flow-strip">
          <span class="flow-pill ${a > 0 ? "ok" : "err"}">f: ${a > 0 ? "Artan" : "Azalan"}</span>
          <span class="flow-sep">∘</span>
          <span class="flow-pill ${c > 0 ? "ok" : "err"}">g: ${c > 0 ? "Artan" : "Azalan"}</span>
          <span class="flow-sep">⇒</span>
          <span class="flow-pill ${slope > 0 ? "ok" : "err"}">g ∘ f: ${slope > 0 ? "Artan" : "Azalan"} (a · c = ${fmt(slope)})</span>
        </div>`;
      return;
    }

    if (st.mode === "parity") {
      const fObj = PARITY_F.find(o => o.id === st.parF) || PARITY_F[0];
      const gObj = PARITY_G.find(o => o.id === st.parG) || PARITY_G[0];
      const gf = x => gObj.fn(fObj.fn(x));
      const x0 = st.parX0;
      const par = composeParity(fObj, gObj);
      const bij = fObj.oneToOne && gObj.oneToOne;

      lhsRule.innerHTML = `<span class="math-nowrap">f(x) = ${fObj.label}</span> (${parityLabel(fObj.parity)})`;
      rhsRule.innerHTML = `<span class="math-nowrap">g(x) = ${gObj.label}</span> (${parityLabel(gObj.parity)})`;
      note.innerHTML = `Bileşke fonksiyon: <strong>${par}</strong> · <strong>${bij ? "Bire bir" : "Bire bir değil"}</strong>`;
      legLhs.textContent = "(g ∘ f)(x)";
      legRhsWrap.hidden = true;
      legAux.textContent = st.showHTest ? `Yatay doğru (y = ${fmt(st.parYTest)})` : "Simetri çizgisi";
      legAuxWrap.hidden = !st.showHTest && par === "Ne tek ne çift";
      legPt.textContent = `P(${fmt(x0)}) ve P′(−${fmt(x0)})`;

      if (st.showLhs) drawCurve(W, H, map, gf, null, null, col.lhs, 3.1, null, true, true);

      const px1 = map.w2x(x0), px2 = map.w2x(-x0);
      ctx.save(); ctx.strokeStyle = col.muted; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(px1, 8); ctx.lineTo(px1, H - 8); ctx.moveTo(px2, 8); ctx.lineTo(px2, H - 8); ctx.stroke(); ctx.restore();

      const yPos = gf(x0), yNeg = gf(-x0);
      // Simetri rehber çizgisi
      if (par === "Çift") {
        ctx.save(); ctx.strokeStyle = col.pt; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(px2, map.w2y(yNeg)); ctx.lineTo(px1, map.w2y(yPos)); ctx.stroke(); ctx.restore();
      } else if (par === "Tek") {
        ctx.save(); ctx.strokeStyle = col.pt; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(px2, map.w2y(yNeg)); ctx.lineTo(px1, map.w2y(yPos)); ctx.stroke(); ctx.restore();
      }

      // Sürüklenebilir yatay doğru testi
      let hTestInfo = "";
      if (st.showHTest) {
        const pyT = map.w2y(st.parYTest);
        ctx.save(); ctx.strokeStyle = col.aux; ctx.lineWidth = 2.2; ctx.setLineDash([7, 4]);
        ctx.beginPath(); ctx.moveTo(8, pyT); ctx.lineTo(W - 8, pyT); ctx.stroke(); ctx.restore();

        const roots = findHorizontalRoots(gf, st.parYTest, -10, 10);
        roots.forEach(rx => {
          const rpx = map.w2x(rx);
          if (rpx >= 6 && rpx <= W - 6 && pyT >= 6 && pyT <= H - 6) {
            ctx.save();
            ctx.fillStyle = col.surface; ctx.strokeStyle = col.aux; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(rpx, pyT, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();
          }
        });
        hTestInfo = roots.length >= 2
          ? `<span class="flow-pill err">Yatay doğru: ${roots.length} kesişim → Bire bir değil</span>`
          : `<span class="flow-pill ok">Yatay doğru: ${roots.length} kesişim</span>`;
      }

      const agf = findVisibleAnchor(W, H, map, gf, [0.8, 2.2, -2.2], null, null);
      if (st.showLhs && agf) drawCurveTag(W, H, map, agf[0], agf[1], "g ∘ f", col.lhs, col.surface, []);

      drawSmartDotLabels(W, H, map, [
        { wx: x0, wy: yPos, color: col.pt, label: fmtPair("P", x0, yPos), prefAng: -0.6 },
        { wx: -x0, wy: yNeg, color: col.rhs, label: fmtPair("P′", -x0, yNeg), prefAng: -2.5 }
      ], col.surface);

      const eqTxt = par === "Çift" ? " (y eksenine göre simetrik)" : par === "Tek" ? " (orijine göre simetrik)" : "";
      hud.innerHTML = `<span class="math-nowrap">(g ∘ f)(−${fmt(x0)}) = <strong>${fmt(yNeg)}</strong></span> ve <span class="math-nowrap">(g ∘ f)(${fmt(x0)}) = <strong>${fmt(yPos)}</strong></span>${eqTxt}`;
      sum.innerHTML = `
        <div class="flow-strip">
          <span class="flow-pill ${par === "Çift" ? "ok" : par === "Tek" ? "lhs" : "neutral"}">Teklik / Çiftlik: ${par}</span>
          <span class="flow-pill ${bij ? "ok" : "err"}">Bire Birlik: ${bij ? "Bire bir" : "Bire bir değil"}</span>
          ${hTestInfo}
        </div>`;
      return;
    }

    if (st.mode === "context") {
      const r = st.ctxR, k = st.ctxK, x0 = st.ctxX0;
      const mult = 1 - r / 100;
      const gf = x => mult * x - k;
      const fg = x => mult * (x - k);
      const zGf = k / mult;
      const diff = (r / 100) * k;

      lhsRule.innerHTML = `<span class="math-nowrap">Önce %${r}: (g ∘ f)(x) = ${fmt(mult)}x − ${k}</span>`;
      rhsRule.innerHTML = `<span class="math-nowrap">Önce ${k} TL: (f ∘ g)(x) = ${fmt(mult)}(x − ${k})</span>`;
      note.innerHTML = `İki doğru birbirine paraleldir; aralarındaki sabit fark <strong>${fmt(diff)} TL</strong>'dir.`;
      legLhs.textContent = "Önce % indirim (g ∘ f)";
      legRhs.textContent = "Önce kupon (f ∘ g)";
      legRhsWrap.hidden = false;
      legAuxWrap.hidden = true;
      legPt.textContent = `Etiket Fiyatı: ${x0} TL`;

      if (st.showLhs) drawCurve(W, H, map, gf, zGf, null, col.lhs, 3, null, false, true);
      if (st.showRhs) drawCurve(W, H, map, fg, k, null, col.rhs, 3, null, false, true);

      const placedTags = [];
      if (st.showLhs) {
        const agf = findVisibleAnchor(W, H, map, gf, [1600, 1400, 800], zGf, null);
        if (agf) drawCurveTag(W, H, map, agf[0], agf[1], "g ∘ f", col.lhs, col.surface, placedTags);
      }
      if (st.showRhs) {
        const afg = findVisibleAnchor(W, H, map, fg, [1500, 700, 1200], k, null);
        if (afg) drawCurveTag(W, H, map, afg[0], afg[1], "f ∘ g", col.rhs, col.surface, placedTags);
      }

      const px = map.w2x(x0);
      ctx.save(); ctx.strokeStyle = col.pt; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();

      const yGf = gf(x0), yFg = fg(x0);
      if (st.showCtxGap && st.showLhs && st.showRhs) {
        drawDiffBracket(px, map.w2y(yGf), map.w2y(yFg), col.pt, `Fark = ${fmt(diff)} TL`, col.surface);
      }

      drawSmartDotLabels(W, H, map, [
        { wx: zGf, wy: 0, color: col.lhs, label: `${fmt(zGf)} TL`, prefAng: 1.4 },
        { wx: k, wy: 0, color: col.rhs, label: `${fmt(k)} TL`, prefAng: 2.3 },
        ...(st.showLhs ? [{ wx: x0, wy: yGf, color: col.lhs, label: `${fmt(yGf)} TL`, prefAng: 1.9 }] : []),
        ...(st.showRhs ? [{ wx: x0, wy: yFg, color: col.rhs, label: `${fmt(yFg)} TL`, prefAng: -2.2 }] : [])
      ], col.surface);

      hud.innerHTML = `Etiket fiyatı <strong>${x0} TL</strong> için: Önce %${r} indirim → <strong>${fmt(yGf)} TL</strong> · Önce ${k} TL kupon → <strong>${fmt(yFg)} TL</strong>`;
      sum.innerHTML = `
        <div class="flow-strip">
          <span class="flow-pill lhs">g ∘ f: ${x0} → ${fmt(mult * x0)} → ${fmt(yGf)} TL</span>
          <span class="flow-pill rhs">f ∘ g: ${x0} → ${x0 - k} → ${fmt(yFg)} TL</span>
          <span class="flow-pill ok">Önce %${r} indirim her zaman ${fmt(diff)} TL daha düşüktür</span>
        </div>`;
    }
  }

  // ── Sol Panel Kontrolleri + (i) Bilgi Butonları ────────────────
  function makeSlider(id, label, tip, min, max, step, val, valText) {
    const tipOpen = st.openTips.has(id);
    return `
      <div class="slider-card">
        <div class="slider-head">
          <div class="slider-label-wrap">
            <label for="sl_${id}">${label}</label>
            <button type="button" class="info-i-btn${tipOpen ? " active" : ""}" data-tip="${id}" aria-expanded="${tipOpen}" aria-label="${label} açıklaması">i</button>
          </div>
          <span class="val-pill" id="vp_${id}">${valText}</span>
        </div>
        <input type="range" class="range-input" id="sl_${id}" min="${min}" max="${max}" step="${step}" value="${val}">
        <div class="slider-tip" id="tip_${id}"${tipOpen ? "" : " hidden"}>${tip}</div>
      </div>
    `;
  }

  function renderControls() {
    const strip = document.getElementById("ctrlStrip");
    let h = "";
    const specs = [];

    if (st.mode === "order") {
      specs.push(
        { id: "ordA", lbl: "a", tip: "f(x) = ax + b doğrusunun eğimini ve yönünü değiştirir.", min: 0, max: 3, step: 1, val: A_VALS.indexOf(st.ordA), txt: fmt(st.ordA), set: v => { st.ordA = A_VALS[v]; } },
        { id: "ordB", lbl: "b", tip: "f(x) doğrusunu düşey eksende kaydırır; g ∘ f için yatay kaymaya dönüşür.", min: -4, max: 4, step: 1, val: st.ordB, txt: fmt(st.ordB), set: v => { st.ordB = v; } },
        { id: "ordP", lbl: "p", tip: "g(x) parabolünün tepe noktasını yatay eksende kaydırır.", min: -3, max: 3, step: 1, val: st.ordP, txt: fmt(st.ordP), set: v => { st.ordP = v; } },
        { id: "ordD", lbl: "d", tip: "g(x) parabolünü düşey eksende yukarı veya aşağı kaydırır.", min: -3, max: 3, step: 1, val: st.ordD, txt: fmt(st.ordD), set: v => { st.ordD = v; } }
      );
    } else if (st.mode === "domain") {
      specs.push(
        { id: "domR", lbl: "r", tip: "f(x) karekök fonksiyonunun başladığı alt sınırı değiştirir.", min: 0, max: 8, step: 1, val: st.domR, txt: fmt(st.domR), set: v => { st.domR = v; } },
        { id: "domS", lbl: "s", tip: "g fonksiyonunun kabul ettiği en büyük f(x) görüntüsünü belirler.", min: 1, max: 5, step: 1, val: st.domS, txt: fmt(st.domS), set: v => { st.domS = v; } },
        { id: "domX0", lbl: "x₀", tip: "Tanım kümesi içinde veya dışında kalan değerleri anlık olarak sınar.", min: 0, max: 28, step: 1, val: st.domX0, txt: fmt(st.domX0), set: v => { st.domX0 = v; } }
      );
    } else if (st.mode === "mono") {
      specs.push(
        { id: "monoA", lbl: "a", tip: "f fonksiyonunun artan (a > 0) veya azalan (a < 0) olduğunu belirler.", min: 0, max: 5, step: 1, val: MONO_VALS.indexOf(st.monoA), txt: fmt(st.monoA), set: v => { st.monoA = MONO_VALS[v]; } },
        { id: "monoB", lbl: "b", tip: "f doğrusunu düşeyde kaydırır; yön işaretini değiştirmez.", min: -3, max: 3, step: 1, val: st.monoB, txt: fmt(st.monoB), set: v => { st.monoB = v; } },
        { id: "monoC", lbl: "c", tip: "g fonksiyonunun artan (c > 0) veya azalan (c < 0) olduğunu belirler.", min: 0, max: 5, step: 1, val: MONO_VALS.indexOf(st.monoC), txt: fmt(st.monoC), set: v => { st.monoC = MONO_VALS[v]; } },
        { id: "monoD", lbl: "d", tip: "g doğrusunu düşeyde kaydırır; yön işaretini değiştirmez.", min: -3, max: 3, step: 1, val: st.monoD, txt: fmt(st.monoD), set: v => { st.monoD = v; } },
        { id: "monoX1", lbl: "x₁", tip: "x₂ değerinden küçük olan ilk karşılaştırma noktasını seçer.", min: -3.5, max: 2.5, step: 0.5, val: st.monoX1, txt: fmt(st.monoX1), set: v => { st.monoX1 = Math.min(v, st.monoX2 - 0.5); } },
        { id: "monoX2", lbl: "x₂", tip: "x₁ değerinden büyük olan ikinci karşılaştırma noktasını seçer.", min: -2.5, max: 3.5, step: 0.5, val: st.monoX2, txt: fmt(st.monoX2), set: v => { st.monoX2 = Math.max(v, st.monoX1 + 0.5); } }
      );
    } else if (st.mode === "parity") {
      h += `
        <div class="slider-card">
          <div class="layer-title">f(x) Fonksiyonunu Seçiniz</div>
          <div class="fn-pick-grid" id="pickF">
            ${PARITY_F.map(o => `<button type="button" class="fn-pick-btn${st.parF === o.id ? " active" : ""}" data-pf="${o.id}">${o.label}</button>`).join("")}
          </div>
        </div>
        <div class="slider-card">
          <div class="layer-title">g(x) Fonksiyonunu Seçiniz</div>
          <div class="fn-pick-grid" id="pickG">
            ${PARITY_G.map(o => `<button type="button" class="fn-pick-btn${st.parG === o.id ? " active" : ""}" data-pg="${o.id}">${o.label}</button>`).join("")}
          </div>
        </div>
      `;
      specs.push(
        { id: "parX0", lbl: "x₀", tip: "Simetrik −x₀ ve +x₀ girişlerindeki bileşke değerlerini karşılaştırır.", min: 0.5, max: 3, step: 0.5, val: st.parX0, txt: fmt(st.parX0), set: v => { st.parX0 = v; } }
      );
      if (st.showHTest) {
        specs.push(
          { id: "parYTest", lbl: "y", tip: "Yatay y doğrusunun grafiği kaç noktada kestiğini sınar.", min: -4.5, max: 6.5, step: 0.5, val: st.parYTest, txt: fmt(st.parYTest), set: v => { st.parYTest = v; } }
        );
      }
    } else if (st.mode === "context") {
      specs.push(
        { id: "ctxR", lbl: "İndirim Oranı", tip: "Yüzde indirim oranını değiştirir; sıra farkını da etkiler.", min: 10, max: 50, step: 5, val: st.ctxR, txt: `%${st.ctxR}`, set: v => { st.ctxR = v; } },
        { id: "ctxK", lbl: "Kupon Tutarı", tip: "Sabit indirim kuponu tutarını değiştirir.", min: 50, max: 400, step: 50, val: st.ctxK, txt: `${st.ctxK} TL`, set: v => { st.ctxK = v; } },
        { id: "ctxX0", lbl: "Etiket Fiyatı", tip: "Ürünün başlangıç fiyatını seçerek iki ödeme tutarını karşılaştırır.", min: 400, max: 2000, step: 50, val: st.ctxX0, txt: `${st.ctxX0} TL`, set: v => { st.ctxX0 = v; } }
      );
    }

    h += specs.map(sp => makeSlider(sp.id, sp.lbl, sp.tip, sp.min, sp.max, sp.step, sp.val, sp.txt)).join("");

    // Moda özgü açık katman etiketleri
    const lhsLbl = st.mode === "order" ? (st.ordOrder === "gof" ? "(g ∘ f)(x)" : "(f ∘ g)(x)")
      : st.mode === "context" ? "Önce % indirim (g ∘ f)"
      : "(g ∘ f)(x)";
    const rhsLbl = st.mode === "domain" ? "f(x)"
      : st.mode === "context" ? "Önce kupon (f ∘ g)"
      : "";

    h += `
      <div class="layer-card">
        <div class="layer-title">Grafik Katmanları</div>
        <div class="layer-checks">
          ${st.mode !== "order" ? `<label class="layer-chk"><input type="checkbox" id="chkLhs"${st.showLhs ? " checked" : ""}>${lhsLbl}</label>` : ""}
          ${rhsLbl ? `<label class="layer-chk"><input type="checkbox" id="chkRhs"${st.showRhs ? " checked" : ""}>${rhsLbl}</label>` : ""}
          ${st.mode === "order" ? `<label class="layer-chk"><input type="checkbox" id="chkOrdCmp"${st.ordCompareBoth ? " checked" : ""}>Diğer sırayla karşılaştır</label>` : ""}
          ${st.mode === "order" || st.mode === "mono" ? `<label class="layer-chk"><input type="checkbox" id="chkAux"${st.showAux ? " checked" : ""}>f(x) ve g(x)</label>` : ""}
          ${st.mode === "parity" ? `<label class="layer-chk"><input type="checkbox" id="chkHTest"${st.showHTest ? " checked" : ""}>Yatay doğru testi</label>` : ""}
        </div>
      </div>
    `;

    strip.innerHTML = h;

    specs.forEach(sp => {
      const inp = document.getElementById(`sl_${sp.id}`);
      const pill = document.getElementById(`vp_${sp.id}`);
      if (inp) {
        inp.oninput = e => {
          stopPlay();
          const num = Number(e.target.value);
          sp.set(num);
          if (sp.id === "monoX1") inp.value = String(st.monoX1);
          if (sp.id === "monoX2") inp.value = String(st.monoX2);
          if (pill) {
            pill.textContent = sp.id === "ordA" ? fmt(st.ordA)
              : sp.id === "monoA" ? fmt(st.monoA)
              : sp.id === "monoC" ? fmt(st.monoC)
              : sp.id === "monoX1" ? fmt(st.monoX1)
              : sp.id === "monoX2" ? fmt(st.monoX2)
              : sp.id === "ctxR" ? `%${st.ctxR}`
              : sp.id === "ctxK" ? `${st.ctxK} TL`
              : sp.id === "ctxX0" ? `${st.ctxX0} TL`
              : fmt(num);
          }
          draw();
        };
      }
    });

    strip.querySelectorAll("[data-tip]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const id = btn.dataset.tip;
        const box = document.getElementById(`tip_${id}`);
        if (st.openTips.has(id)) {
          st.openTips.delete(id);
          btn.classList.remove("active");
          btn.setAttribute("aria-expanded", "false");
          if (box) box.hidden = true;
        } else {
          st.openTips.add(id);
          btn.classList.add("active");
          btn.setAttribute("aria-expanded", "true");
          if (box) box.hidden = false;
        }
      };
    });

    strip.querySelectorAll("[data-pf]").forEach(btn => {
      btn.onclick = () => { clkSfx(); st.parF = btn.dataset.pf; renderControls(); draw(); };
    });
    strip.querySelectorAll("[data-pg]").forEach(btn => {
      btn.onclick = () => { clkSfx(); st.parG = btn.dataset.pg; renderControls(); draw(); };
    });

    const cL = document.getElementById("chkLhs");
    const cR = document.getElementById("chkRhs");
    const cA = document.getElementById("chkAux");
    const cH = document.getElementById("chkHTest");
    const cOC = document.getElementById("chkOrdCmp");
    if (cL) cL.onchange = e => { st.showLhs = e.target.checked; draw(); };
    if (cR) cR.onchange = e => { st.showRhs = e.target.checked; draw(); };
    if (cA) cA.onchange = e => { st.showAux = e.target.checked; draw(); };
    if (cH) cH.onchange = e => { st.showHTest = e.target.checked; renderControls(); draw(); };
    if (cOC) cOC.onchange = e => {
      st.ordCompareBoth = e.target.checked;
      if (st.ordCompareBoth) st.ordShowCurve = true;
      draw();
    };
  }

  // ── Sağ Panel: Akordeon Mod Seçici ─────────────────────────────
  function renderModeList() {
    const list = document.getElementById("modeList");
    list.innerHTML = MODES.map(m => {
      const open = st.openAcc === m.id;
      const active = st.mode === m.id;
      const seen = st.explored.has(m.id);
      return `
        <div class="acc-card${active ? " active" : ""}">
          <button type="button" class="acc-head" data-acc="${m.id}" aria-expanded="${open}">
            <span>${m.title}</span>
            <span class="acc-badge">${seen ? "✓" : ""}</span>
          </button>
          <div class="acc-body"${open ? "" : " hidden"}>
            <div class="acc-rule">${m.rule}</div>
            <p>${m.desc}</p>
            <button type="button" class="${active ? "btn-secondary" : "btn-primary"}" data-go="${m.id}">${active ? "Aktif Mod" : "Grafikte Göster"}</button>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-acc]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.openAcc = st.openAcc === btn.dataset.acc ? null : btn.dataset.acc;
        renderModeList();
      };
    });
    list.querySelectorAll("[data-go]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        stopPlay();
        st.mode = btn.dataset.go;
        st.openAcc = btn.dataset.go;
        st.explored.add(btn.dataset.go);
        st.showLhs = true; st.showRhs = true;
        resetCamera(st.mode);
        updateDoneBtn();
        renderControls();
        renderModeList();
        draw();
      };
    });
  }

  function updateDoneBtn() {
    document.getElementById("btnDone").textContent = `Simülasyonu Tamamla (${st.explored.size} / ${MODES.length})`;
  }

  // Mod 1 tablo butonları
  document.getElementById("btnOrdGof").onclick = () => {
    stopPlay(); clkSfx(); st.ordOrder = "gof"; st.ordRevealed = new Set([-2]); st.ordActiveX = -2; st.ordShowCurve = false; draw();
  };
  document.getElementById("btnOrdFog").onclick = () => {
    stopPlay(); clkSfx(); st.ordOrder = "fog"; st.ordRevealed = new Set([-2]); st.ordActiveX = -2; st.ordShowCurve = false; draw();
  };
  document.getElementById("btnOrdStep").onclick = () => {
    stopPlay(); clkSfx();
    const next = ORD_XS.find(x => !st.ordRevealed.has(x));
    if (next !== undefined) {
      st.ordRevealed.add(next); st.ordActiveX = next;
    } else if (!st.ordShowCurve) {
      st.ordShowCurve = true; okSfx();
    } else {
      st.ordOrder = st.ordOrder === "gof" ? "fog" : "gof";
      st.ordRevealed = new Set([-2]); st.ordActiveX = -2; st.ordShowCurve = false;
    }
    draw();
  };
  document.getElementById("btnOrdCurve").onclick = () => {
    stopPlay(); clkSfx(); st.ordShowCurve = !st.ordShowCurve;
    if (st.ordShowCurve) okSfx();
    draw();
  };
  document.getElementById("btnOrdClear").onclick = () => {
    stopPlay(); clkSfx(); st.ordRevealed = new Set(); st.ordActiveX = null; st.ordShowCurve = false; st.ordCompareBoth = false;
    renderControls(); draw();
  };

  // ── Animasyon (Oynat / Durdur) & Mod Aracı ─────────────────────
  function stopPlay() {
    st.playing = false;
    if (playRaf) { cancelAnimationFrame(playRaf); playRaf = null; }
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    updateToolbar();
  }

  function stepSweep(deltaFrac) {
    if (st.mode === "order") {
      const next = ORD_XS.find(x => !st.ordRevealed.has(x));
      if (next !== undefined) { st.ordRevealed.add(next); st.ordActiveX = next; draw(); }
      else if (!st.ordShowCurve) { st.ordShowCurve = true; okSfx(); draw(); stopPlay(); }
      else { stopPlay(); }
      return;
    } else if (st.mode === "domain") {
      st.domX0 += playDir * deltaFrac * 24;
      if (st.domX0 >= 28) { st.domX0 = 28; playDir = -1; }
      if (st.domX0 <= 0) { st.domX0 = 0; playDir = 1; }
      syncSliderUI("domX0", Math.round(st.domX0), fmt(st.domX0));
    } else if (st.mode === "mono") {
      const lo = st.monoX1 + 0.5;
      st.monoX2 += playDir * deltaFrac * (3.5 - lo);
      if (st.monoX2 >= 3.5) { st.monoX2 = 3.5; playDir = -1; }
      if (st.monoX2 <= lo) { st.monoX2 = lo; playDir = 1; }
      syncSliderUI("monoX2", Math.round(st.monoX2 * 2) / 2, fmt(st.monoX2));
    } else if (st.mode === "parity") {
      st.parX0 += playDir * deltaFrac * 2.5;
      if (st.parX0 >= 3) { st.parX0 = 3; playDir = -1; }
      if (st.parX0 <= 0.5) { st.parX0 = 0.5; playDir = 1; }
      syncSliderUI("parX0", Math.round(st.parX0 * 2) / 2, fmt(st.parX0));
    } else if (st.mode === "context") {
      st.ctxX0 += playDir * deltaFrac * 1600;
      if (st.ctxX0 >= 2000) { st.ctxX0 = 2000; playDir = -1; }
      if (st.ctxX0 <= 400) { st.ctxX0 = 400; playDir = 1; }
      const snapped = Math.round(st.ctxX0 / 50) * 50;
      syncSliderUI("ctxX0", snapped, `${snapped} TL`);
    }
    draw();
  }

  document.getElementById("btnPlay").onclick = () => {
    clkSfx();
    if (st.playing) { stopPlay(); return; }
    if (st.mode === "order" && ORD_XS.every(x => st.ordRevealed.has(x)) && st.ordShowCurve) {
      st.ordRevealed = new Set(); st.ordActiveX = null; st.ordShowCurve = false; draw();
    }
    st.playing = true;
    playDir = 1;
    updateToolbar();
    if (st.mode === "order" || prefersReducedMotion()) {
      playTimer = setInterval(() => stepSweep(0.16), st.mode === "order" ? 850 : 700);
    } else {
      lastFrameTs = performance.now();
      const tick = now => {
        if (!st.playing) return;
        const dt = Math.min(0.08, (now - lastFrameTs) / 1000);
        lastFrameTs = now;
        stepSweep(dt * 0.28);
        playRaf = requestAnimationFrame(tick);
      };
      playRaf = requestAnimationFrame(tick);
    }
  };

  document.getElementById("btnModeTool").onclick = () => {
    clkSfx();
    if (st.mode === "order" || st.mode === "mono") {
      st.showAux = !st.showAux;
      const cA = document.getElementById("chkAux"); if (cA) cA.checked = st.showAux;
    } else if (st.mode === "domain") {
      st.showDomBridge = !st.showDomBridge;
    } else if (st.mode === "parity") {
      st.showHTest = !st.showHTest;
      renderControls();
    } else if (st.mode === "context") {
      st.showCtxGap = !st.showCtxGap;
    }
    draw();
  };

  // ── Başlangıç Değerlerine Al ───────────────────────────────────
  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    stopPlay();
    if (st.mode === "order") {
      st.ordA = 1; st.ordB = -1; st.ordP = 0; st.ordD = -1;
      st.ordOrder = "gof"; st.ordRevealed = new Set([-2]); st.ordActiveX = -2;
      st.ordShowCurve = false; st.ordCompareBoth = false;
    }
    if (st.mode === "domain") { st.domR = 5; st.domS = 4; st.domX0 = 9; st.showDomBridge = true; }
    if (st.mode === "mono") { st.monoA = -2; st.monoB = 2; st.monoC = -1; st.monoD = 3; st.monoX1 = -1; st.monoX2 = 2; }
    if (st.mode === "parity") { st.parF = "sq"; st.parG = "lin"; st.parX0 = 1.5; st.parYTest = 2; st.showHTest = false; }
    if (st.mode === "context") { st.ctxR = 20; st.ctxK = 200; st.ctxX0 = 1000; st.showCtxGap = true; }
    st.showLhs = true; st.showRhs = true; st.showAux = false;
    resetCamera(st.mode);
    renderControls();
    draw();
  };

  // ── Grafik Etkileşimi: Tıklama, Kaydırma ve Klavye ─────────────
  function snapPrimaryX(wx) {
    if (st.mode === "order") {
      let best = ORD_XS[0], bestD = Infinity;
      for (const x of ORD_XS) { const d = Math.abs(wx - x); if (d < bestD) { bestD = d; best = x; } }
      st.ordRevealed.add(best); st.ordActiveX = best;
    } else if (st.mode === "domain") {
      st.domX0 = snapClamp(wx, 0, 28, 1); syncSliderUI("domX0", st.domX0, fmt(st.domX0));
    } else if (st.mode === "mono") {
      if (wx < st.monoX2) { st.monoX1 = snapClamp(wx, -3.5, st.monoX2 - 0.5, 0.5); syncSliderUI("monoX1", st.monoX1, fmt(st.monoX1)); }
      else { st.monoX2 = snapClamp(wx, st.monoX1 + 0.5, 3.5, 0.5); syncSliderUI("monoX2", st.monoX2, fmt(st.monoX2)); }
    } else if (st.mode === "parity") {
      st.parX0 = snapClamp(Math.abs(wx), 0.5, 3, 0.5); syncSliderUI("parX0", st.parX0, fmt(st.parX0));
    } else if (st.mode === "context") {
      st.ctxX0 = snapClamp(wx, 400, 2000, 50); syncSliderUI("ctxX0", st.ctxX0, `${st.ctxX0} TL`);
    }
  }

  let dragging = false, lastPx = 0, lastPy = 0, downX = 0, downY = 0;

  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && !st.touchUnlocked) return;
    downX = e.clientX; downY = e.clientY;
    dragging = true; lastPx = e.clientX; lastPy = e.clientY;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { }
  });

  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastPx, dy = e.clientY - lastPy;
    lastPx = e.clientX; lastPy = e.clientY;
    st.cx -= dx / (st.scale * st.scaleX);
    st.cy += dy / st.scale;
    draw();
  });

  const endPan = e => {
    if (dragging && e && Math.hypot(e.clientX - downX, e.clientY - downY) < 5) {
      const rect = canvas.getBoundingClientRect();
      const map = makeMap(rect.width, rect.height);
      stopPlay();
      clkSfx();
      snapPrimaryX(map.x2w(e.clientX - rect.left));
      draw();
    }
    dragging = false;
  };
  canvas.addEventListener("pointerup", endPan);
  canvas.addEventListener("pointercancel", () => { dragging = false; });
  canvas.addEventListener("lostpointercapture", () => { dragging = false; });

  canvas.addEventListener("keydown", e => {
    const step = 36 / st.scale;
    if (e.key === "ArrowLeft") { st.cx -= step; draw(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { st.cx += step; draw(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { st.cy += step; draw(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { st.cy -= step; draw(); e.preventDefault(); }
    else if (e.key === "+" || e.key === "=") { st.scale *= 1.2; draw(); e.preventDefault(); }
    else if (e.key === "-" || e.key === "−") { st.scale = Math.max(0.05, st.scale / 1.2); draw(); e.preventDefault(); }
    else if (e.key === "0") { resetCamera(st.mode); draw(); e.preventDefault(); }
  });

  document.getElementById("btnZoomIn").onclick = () => { clkSfx(); st.scale *= 1.22; draw(); };
  document.getElementById("btnZoomOut").onclick = () => { clkSfx(); st.scale = Math.max(0.05, st.scale / 1.22); draw(); };
  document.getElementById("btnZoomReset").onclick = () => { clkSfx(); resetCamera(st.mode); draw(); };

  const btnTouchPan = document.getElementById("btnTouchPan");
  btnTouchPan.onclick = () => {
    clkSfx();
    st.touchUnlocked = !st.touchUnlocked;
    btnTouchPan.classList.toggle("unlocked", st.touchUnlocked);
    canvas.classList.toggle("unlocked", st.touchUnlocked);
    btnTouchPan.setAttribute("aria-label", st.touchUnlocked ? "Grafiği kilitle" : "Grafiğin kilidini aç");
    btnTouchPan.setAttribute("title", st.touchUnlocked ? "Grafiği kilitle" : "Grafiğin kilidini aç");
  };

  // ── Yan Panel Gizle/Göster ve Mobil Hızlı Geçiş ────────────────
  const root = document.getElementById("workspaceRoot");
  document.getElementById("btnHideLeft").onclick = () => { st.hideLeft = true; root.classList.add("hide-left"); requestAnimationFrame(draw); };
  document.getElementById("btnShowLeft").onclick = () => { st.hideLeft = false; root.classList.remove("hide-left"); requestAnimationFrame(draw); };
  document.getElementById("btnHideRight").onclick = () => { st.hideRight = true; root.classList.add("hide-right"); requestAnimationFrame(draw); };
  document.getElementById("btnShowRight").onclick = () => { st.hideRight = false; root.classList.remove("hide-right"); requestAnimationFrame(draw); };

  const jump = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  };
  document.getElementById("btnJumpModes").onclick = () => jump("rightPanel");
  document.getElementById("btnJumpSliders").onclick = () => jump("leftPanel");
  document.getElementById("btnBackToGraph").onclick = () => jump("centerStage");

  // ── Tema, Ses ve Modal Odak Tuzağı ─────────────────────────────
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme"), document.getElementById("btnModalTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(t, redraw) {
    st.theme = t === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const d = st.theme === "dark";
    themeBtns.forEach(b => {
      b.innerHTML = d ? sunSvg : moonSvg;
      b.setAttribute("aria-label", d ? "Gündüz moduna geç" : "Gece moduna geç");
      b.setAttribute("aria-pressed", String(d));
    });
    if (redraw) draw();
  }
  if (darkMql) {
    const onCh = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onCh);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onCh);
  }
  themeBtns.forEach(b => {
    b.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light", true); };
  });

  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null, lastTrigger = null;

  function getFocusable(modal) {
    return Array.from(modal.querySelectorAll('button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  }
  function openModal(modal, focusEl, trigger) {
    lastTrigger = trigger || null; activeModal = modal; modal.hidden = false;
    if (focusEl && focusEl.focus) focusEl.focus();
  }
  function closeModal(modal, fallback) {
    modal.hidden = true;
    const t = fallback || lastTrigger;
    if (activeModal === modal) { activeModal = null; lastTrigger = null; }
    if (t && t.focus) t.focus();
  }

  document.getElementById("btnHelp").onclick = () => { clkSfx(); openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp")); };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  document.getElementById("btnStart").onclick = () => {
    clkSfx(); st.started = true;
    closeModal(introModal, canvas);
    requestAnimationFrame(draw);
  };

  document.getElementById("btnDone").onclick = () => {
    okSfx();
    stopPlay();
    document.getElementById("doneText").textContent = st.explored.size === MODES.length
      ? `${MODES.length} simülasyon modunun tamamını incelediniz. Tebrikler!`
      : `${MODES.length} moddan ${st.explored.size} tanesi incelendi. Dilerseniz pencereyi kapatıp diğer modları da keşfedebilirsiniz.`;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

  document.addEventListener("keydown", e => {
    if (e.key === "Tab" && activeModal && !activeModal.hidden) {
      const f = getFocusable(activeModal);
      if (!f.length) { e.preventDefault(); return; }
      const first = f[0], last = f[f.length - 1], cur = document.activeElement;
      if (e.shiftKey) {
        if (!activeModal.contains(cur) || cur === first || (cur && cur.getAttribute("tabindex") === "-1")) { e.preventDefault(); last.focus(); }
      } else {
        if (!activeModal.contains(cur) || cur === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.key === "Escape") {
      if (!helpModal.hidden) closeModal(helpModal);
      else if (!doneModal.hidden) closeModal(doneModal);
      else if (!introModal.hidden && st.started) closeModal(introModal, canvas);
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(draw).observe(canvasWrap);
  }
  window.addEventListener("resize", draw);

  applyTheme("light", false);
  renderControls();
  renderModeList();
  updateDoneBtn();
  draw();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
