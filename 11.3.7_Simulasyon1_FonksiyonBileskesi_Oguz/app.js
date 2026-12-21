(function () {
  "use strict";

  const mathSqrt = inner =>
    `<math><msqrt><mrow>${inner}</mrow></msqrt></math>`;

  const fmt = n => {
    if (!Number.isFinite(n)) return "—";
    const r = Math.round(n * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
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

  // ── 5 Keşif Modu ───────────────────────────────────────────────
  const MODES = [
    {
      id: "order",
      title: "1. Bileşke Sırası ve Değişme Özelliği",
      rule: "(f ∘ g)(x) = f(g(x)) ve (g ∘ f)(x) = g(f(x))",
      desc: "Aynı f ve g fonksiyonlarında işlem sırası değiştiğinde eğrilerin ve sayısal çıktıların nasıl değiştiğini gözlemleyiniz.",
      cam: { cx: 0.5, cy: 1.5, scale: 36 }
    },
    {
      id: "domain",
      title: "2. Tanım Kümesi Köprüsü",
      rule: "x ∈ [r, r + s²] ⇒ f(x) ≤ s",
      desc: "İç fonksiyonun çıktısı dış fonksiyonun tanım kümesine girdiğinde bileşke eğrisinin hangi kapalı aralıkta oluştuğunu inceleyiniz.",
      cam: { cx: 11.5, cy: 8.5, scale: 20 }
    },
    {
      id: "mono",
      title: "3. Artanlık ve Azalanlık Kuralı",
      rule: "g ∘ f eğimi = a · c",
      desc: "f ve g doğrularının eğim işaretlerini değiştirerek aynı yönlü ve zıt yönlü bileşkelerin davranışını karşılaştırınız.",
      cam: { cx: 0.5, cy: 2.0, scale: 36 }
    },
    {
      id: "parity",
      title: "4. Teklik, Çiftlik ve Bire Birlik",
      rule: "(g ∘ f)(−x₀) ile (g ∘ f)(x₀) karşılaştırması",
      desc: "Farklı f ve g fonksiyonları seçerek simetrik noktaların ve bire birlik özelliğinin bileşkede nasıl korunduğunu sınayınız.",
      cam: { cx: 0, cy: 2.0, scale: 36 }
    },
    {
      id: "context",
      title: "5. İndirim ve Kupon Sırası",
      rule: "Fark = (r / 100) · k TL",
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
    // Kamera
    cx: 0.5,
    cy: 1.5,
    scale: 36,
    scaleX: 1,
    // Mod 1: order
    ordA: 1, ordB: -3, ordP: 1, ordD: -1, ordX0: 0,
    // Mod 2: domain
    domR: 5, domS: 4, domX0: 9,
    // Mod 3: mono
    monoA: -2, monoB: 2, monoC: -1, monoD: 3, monoX2: 2,
    // Mod 4: parity
    parF: "sq", parG: "lin", parX0: 1.5,
    // Mod 5: context
    ctxR: 20, ctxK: 200, ctxX0: 1000
  };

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

  // ── Canvas Motoru (4 Eksen Oku + Chevron Eğri Okları + Çakışma Önleyici Etiket) ─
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

  function drawSmartDotLabels(W, H, map, items, surfaceCol) {
    const screenPts = items
      .map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }))
      .filter(p => p.px >= -10 && p.px <= W + 10 && p.py >= -10 && p.py <= H + 10);

    screenPts.forEach(p => {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.strokeStyle = surfaceCol;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.px, p.py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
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
      let chosen = null;
      let bestScore = Infinity;
      let foundZero = false;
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

  function resetCamera(modeId) {
    const m = MODES.find(x => x.id === modeId) || MODES[0];
    st.cx = m.cam.cx;
    st.cy = m.cam.cy;
    st.scale = m.cam.scale;
    st.scaleX = modeId === "domain" ? 1.0 : modeId === "context" ? 1.0 : 1.0;
  }

  // ── Grafik & HUD Çizimi ────────────────────────────────────────
  function draw() {
    const rect = canvasWrap.getBoundingClientRect();
    const W = Math.max(260, Math.floor(rect.width));
    const H = Math.max(230, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const col = getColors();
    const map = makeMap(W, H);

    const isCtx = st.mode === "context";
    drawAxes(W, H, map, col, isCtx ? "x (TL)" : "x", isCtx ? "y (TL)" : "y");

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

    if (st.mode === "order") {
      const a = st.ordA, b = st.ordB, p = st.ordP, d = st.ordD, x0 = st.ordX0;
      const f = x => a * x + b;
      const g = x => (x + p) * (x + p) + d;
      const fg = x => f(g(x));
      const gf = x => g(f(x));

      lhsRule.innerHTML = `(f ∘ g)(x) = ${coefStr(a)}((x${signedConst(p)})<sup>2</sup>${signedConst(d)})${signedConst(b)}`;
      rhsRule.innerHTML = `(g ∘ f)(x) = (${coefStr(a)}x${signedConst(b + p)})<sup>2</sup>${signedConst(d)}`;
      note.innerHTML = `f(x) = ${coefStr(a)}x${signedConst(b)} ve g(x) = (x${signedConst(p)})<sup>2</sup>${signedConst(d)}`;
      legLhs.textContent = "(f ∘ g)(x)";
      legRhs.textContent = "(g ∘ f)(x)";
      legRhsWrap.hidden = false;
      legAux.textContent = "f(x) ve g(x)";
      legAuxWrap.hidden = !st.showAux;
      legPt.textContent = `x₀ = ${fmt(x0)}`;

      if (st.showAux) {
        drawCurve(W, H, map, f, null, null, col.aux, 1.8, [5, 4], true, true, 0.7);
        drawCurve(W, H, map, g, null, null, col.aux, 1.8, [2, 3], true, true, 0.7);
      }
      if (st.showLhs) drawCurve(W, H, map, fg, null, null, col.lhs, 3, null, true, true);
      if (st.showRhs) drawCurve(W, H, map, gf, null, null, col.rhs, 3, null, true, true);

      const px = map.w2x(x0);
      ctx.save(); ctx.strokeStyle = col.aux; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();

      const yFg = fg(x0), yGf = gf(x0);
      const eq = Math.abs(yFg - yGf) < 1e-6;
      const dots = eq
        ? [{ wx: x0, wy: yFg, color: col.pt, label: fmtPair("P = Q", x0, yFg), prefAng: -Math.PI / 4 }]
        : [
            ...(st.showLhs ? [{ wx: x0, wy: yFg, color: col.lhs, label: fmtPair("P", x0, yFg), prefAng: yFg >= yGf ? -2.1 : 2.1 }] : []),
            ...(st.showRhs ? [{ wx: x0, wy: yGf, color: col.rhs, label: fmtPair("Q", x0, yGf), prefAng: yGf > yFg ? -0.9 : 0.9 }] : [])
          ];
      drawSmartDotLabels(W, H, map, dots, col.surface);

      hud.innerHTML = eq
        ? `x₀ = ${fmt(x0)} için <strong>(f ∘ g)(${fmt(x0)}) = (g ∘ f)(${fmt(x0)}) = ${fmt(yFg)}</strong> (iki eğri bu noktada kesişir; ancak fonksiyonlar farklı olabilir).`
        : `x₀ = ${fmt(x0)} için <strong>(f ∘ g)(${fmt(x0)}) = ${fmt(yFg)}</strong> iken <strong>(g ∘ f)(${fmt(x0)}) = ${fmt(yGf)}</strong> elde edilir.`;
      sum.innerHTML = `<strong>Zincir:</strong> f ∘ g: ${fmt(x0)} → g(${fmt(x0)}) = ${fmt(g(x0))} → f(${fmt(g(x0))}) = <strong>${fmt(yFg)}</strong> &nbsp;|&nbsp; g ∘ f: ${fmt(x0)} → f(${fmt(x0)}) = ${fmt(f(x0))} → g(${fmt(f(x0))}) = <strong>${fmt(yGf)}</strong>`;
      return;
    }

    if (st.mode === "domain") {
      const r = st.domR, s = st.domS, x0 = st.domX0;
      const xMax = r + s * s;
      const yMax = 3 * s + 5;
      const f = x => (x >= r ? Math.sqrt(x - r) : NaN);
      const gf = x => (x >= r && x <= xMax ? 3 * Math.sqrt(x - r) + 5 : NaN);

      lhsRule.innerHTML = `g ∘ f: [${fmt(r)}, ${fmt(xMax)}] → ℝ`;
      rhsRule.innerHTML = `(g ∘ f)(x) = 3 · ${mathSqrt(`<mi>x</mi>${r === 0 ? "" : `<mo>−</mo><mn>${r}</mn>`}`)} + 5`;
      note.innerHTML = `f: [${r}, ∞) → ℝ ve g: (−∞, ${s}] → ℝ tanımlı; f(x) ≤ ${s} ⇒ x ≤ ${xMax}`;
      legLhs.textContent = "(g ∘ f)(x)";
      legRhs.textContent = `f(x) = √(x − ${r})`;
      legRhsWrap.hidden = false;
      legAux.textContent = `g sınırı (y = ${s})`;
      legAuxWrap.hidden = false;
      legPt.textContent = `x₀ = ${fmt(x0)}`;

      const xr = map.w2x(r), xm = map.w2x(xMax);
      ctx.save();
      ctx.fillStyle = col.domBand;
      ctx.fillRect(xr, 8, xm - xr, H - 16);
      ctx.strokeStyle = col.pt; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(xr, 8); ctx.lineTo(xr, H - 8); ctx.moveTo(xm, 8); ctx.lineTo(xm, H - 8); ctx.stroke();
      ctx.restore();

      const ys = map.w2y(s);
      ctx.save(); ctx.strokeStyle = col.aux; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(8, ys); ctx.lineTo(W - 8, ys); ctx.stroke(); ctx.restore();

      const px = map.w2x(x0);
      const inDom = x0 >= r && x0 <= xMax;
      ctx.save(); ctx.strokeStyle = inDom ? col.pt : col.err; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();

      if (st.showRhs) drawCurve(W, H, map, f, r, null, col.rhs, 2.8, null, false, true);
      if (st.showLhs) drawCurve(W, H, map, gf, r, xMax, col.lhs, 3.2, null, false, false);

      const dots = [
        { wx: r, wy: 0, color: col.rhs, label: fmtPair("", r, 0), prefAng: 2.35 },
        { wx: r, wy: 5, color: col.lhs, label: fmtPair("", r, 5), prefAng: -2.35 },
        { wx: xMax, wy: yMax, color: col.lhs, label: fmtPair("", xMax, yMax), prefAng: 2.7 }
      ];
      if (inDom) {
        dots.push({ wx: x0, wy: gf(x0), color: col.pt, label: fmtPair("P", x0, gf(x0)), prefAng: -0.9 });
      } else if (x0 > xMax) {
        dots.push({ wx: x0, wy: f(x0), color: col.err, label: fmtPair("f", x0, f(x0)), prefAng: -2.2 });
      }
      drawSmartDotLabels(W, H, map, dots, col.surface);

      if (x0 < r) {
        hud.innerHTML = `x₀ = ${fmt(x0)} için karekökün içi negatiftir; <strong>f(${fmt(x0)}) ve (g ∘ f)(${fmt(x0)}) tanımsızdır.</strong>`;
      } else if (x0 <= xMax) {
        hud.innerHTML = `✓ x₀ = ${fmt(x0)} → f(${fmt(x0)}) = ${fmt(f(x0))} ≤ ${s} olduğundan <strong>(g ∘ f)(${fmt(x0)}) = ${fmt(gf(x0))}</strong> tanımlıdır.`;
      } else {
        hud.innerHTML = `x₀ = ${fmt(x0)} → f(${fmt(x0)}) = ${fmt(f(x0))} &gt; ${s} olduğundan çıktı <strong>g'nin tanım kümesi dışındadır.</strong>`;
      }
      sum.innerHTML = `<strong>Tanım Kümesi:</strong> [${fmt(r)}, ${fmt(xMax)}] &nbsp;|&nbsp; <strong>Görüntü Kümesi:</strong> [5, ${fmt(yMax)}]`;
      return;
    }

    if (st.mode === "mono") {
      const a = st.monoA, b = st.monoB, c = st.monoC, d = st.monoD, x2 = st.monoX2, x1 = -1;
      const f = x => a * x + b;
      const g = x => c * x + d;
      const gf = x => g(f(x));
      const slope = a * c, cst = c * b + d;

      lhsRule.innerHTML = `(g ∘ f)(x) = ${fmt(slope)}x${signedConst(cst)}`;
      rhsRule.innerHTML = `Eğim çarpımı: a · c = ${fmt(slope)}`;
      note.innerHTML = `f(x) = ${coefStr(a)}x${signedConst(b)} (${a > 0 ? "artan" : "azalan"}) · g(x) = ${coefStr(c)}x${signedConst(d)} (${c > 0 ? "artan" : "azalan"})`;
      legLhs.textContent = "(g ∘ f)(x)";
      legRhs.textContent = "f(x) (kesikli)";
      legRhsWrap.hidden = !st.showAux;
      legAux.textContent = "g(x) (kesikli)";
      legAuxWrap.hidden = !st.showAux;
      legPt.textContent = `x₁ = −1, x₂ = ${fmt(x2)}`;

      if (st.showAux) {
        drawCurve(W, H, map, f, null, null, col.rhs, 1.8, [5, 4], true, true, 0.72);
        drawCurve(W, H, map, g, null, null, col.aux, 1.8, [2, 3], true, true, 0.72);
      }
      if (st.showLhs) drawCurve(W, H, map, gf, null, null, col.lhs, 3.2, null, true, true);

      drawSmartDotLabels(W, H, map, [
        { wx: x1, wy: gf(x1), color: col.pt, label: fmtPair("P₁", x1, gf(x1)), prefAng: 2.3 },
        { wx: x2, wy: gf(x2), color: col.rhs, label: fmtPair("P₂", x2, gf(x2)), prefAng: -0.6 }
      ], col.surface);

      const s1 = a > 0 ? "&lt;" : "&gt;";
      const s2 = slope > 0 ? "&lt;" : "&gt;";
      hud.innerHTML = `−1 &lt; ${fmt(x2)} ⇒ f(−1) = ${fmt(f(x1))} ${s1} f(${fmt(x2)}) = ${fmt(f(x2))} ⇒ <strong>(g ∘ f)(−1) = ${fmt(gf(x1))} ${s2} (g ∘ f)(${fmt(x2)}) = ${fmt(gf(x2))}</strong>`;
      sum.innerHTML = `<strong>Sonuç:</strong> f ${a > 0 ? "artan" : "azalan"}, g ${c > 0 ? "artan" : "azalan"} olduğundan <strong>g ∘ f ${slope > 0 ? "artan" : "azalan"}</strong> fonksiyondur.`;
      return;
    }

    if (st.mode === "parity") {
      const fObj = PARITY_F.find(o => o.id === st.parF) || PARITY_F[0];
      const gObj = PARITY_G.find(o => o.id === st.parG) || PARITY_G[0];
      const gf = x => gObj.fn(fObj.fn(x));
      const x0 = st.parX0;
      const par = composeParity(fObj, gObj);
      const bij = fObj.oneToOne && gObj.oneToOne;

      lhsRule.innerHTML = `f(x) = ${fObj.label} (${parityLabel(fObj.parity)})`;
      rhsRule.innerHTML = `g(x) = ${gObj.label} (${parityLabel(gObj.parity)})`;
      note.innerHTML = `Bileşke: ${par} · ${bij ? "Bire bir" : "Bire bir değil"}`;
      legLhs.textContent = "(g ∘ f)(x)";
      legRhsWrap.hidden = true;
      legAuxWrap.hidden = true;
      legPt.textContent = `P(${fmt(x0)}) ve P′(−${fmt(x0)})`;

      if (st.showLhs) drawCurve(W, H, map, gf, null, null, col.lhs, 3.1, null, true, true);
      const px1 = map.w2x(x0), px2 = map.w2x(-x0);
      ctx.save(); ctx.strokeStyle = col.aux; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(px1, 8); ctx.lineTo(px1, H - 8); ctx.moveTo(px2, 8); ctx.lineTo(px2, H - 8); ctx.stroke(); ctx.restore();

      const yPos = gf(x0), yNeg = gf(-x0);
      drawSmartDotLabels(W, H, map, [
        { wx: x0, wy: yPos, color: col.pt, label: fmtPair("P", x0, yPos), prefAng: -0.6 },
        { wx: -x0, wy: yNeg, color: col.rhs, label: fmtPair("P′", -x0, yNeg), prefAng: -2.5 }
      ], col.surface);

      hud.innerHTML = `(g ∘ f)(−${fmt(x0)}) = <strong>${fmt(yNeg)}</strong> ve (g ∘ f)(${fmt(x0)}) = <strong>${fmt(yPos)}</strong>`;
      sum.innerHTML = `<strong>Teklik / Çiftlik:</strong> ${par} &nbsp;|&nbsp; <strong>Bire Birlik:</strong> ${bij ? "Bire bir (f ve g'nin ikisi de bire bir)" : "Bire bir değil"}`;
      return;
    }

    if (st.mode === "context") {
      const r = st.ctxR, k = st.ctxK, x0 = st.ctxX0;
      const mult = 1 - r / 100;
      const gf = x => mult * x - k;
      const fg = x => mult * (x - k);
      const zGf = k / mult;
      const diff = (r / 100) * k;

      lhsRule.innerHTML = `Önce %${r}: (g ∘ f)(x) = ${fmt(mult)}x − ${k}`;
      rhsRule.innerHTML = `Önce ${k} TL: (f ∘ g)(x) = ${fmt(mult)}(x − ${k})`;
      note.innerHTML = `İki doğru paraleldir; aralarındaki sabit fark ${fmt(diff)} TL'dir.`;
      legLhs.textContent = "Önce % indirim (g ∘ f)";
      legRhs.textContent = "Önce kupon (f ∘ g)";
      legRhsWrap.hidden = false;
      legAuxWrap.hidden = true;
      legPt.textContent = `Etiket: ${x0} TL`;

      if (st.showLhs) drawCurve(W, H, map, gf, zGf, null, col.lhs, 3, null, false, true);
      if (st.showRhs) drawCurve(W, H, map, fg, k, null, col.rhs, 3, null, false, true);

      const px = map.w2x(x0);
      ctx.save(); ctx.strokeStyle = col.aux; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();

      drawSmartDotLabels(W, H, map, [
        { wx: zGf, wy: 0, color: col.lhs, label: `${fmt(zGf)} TL`, prefAng: 1.4 },
        { wx: k, wy: 0, color: col.rhs, label: `${fmt(k)} TL`, prefAng: 2.3 },
        { wx: x0, wy: gf(x0), color: col.lhs, label: `${fmt(gf(x0))} TL`, prefAng: 0.7 },
        { wx: x0, wy: fg(x0), color: col.rhs, label: `${fmt(fg(x0))} TL`, prefAng: -2.4 }
      ], col.surface);

      hud.innerHTML = `Etiket <strong>${x0} TL</strong> için: Önce %${r} indirim → <strong>${fmt(gf(x0))} TL</strong> · Önce ${k} TL kupon → <strong>${fmt(fg(x0))} TL</strong>`;
      sum.innerHTML = `<strong>Ekonomik Sıra:</strong> Önce %${r} indirim sonra ${k} TL kupon (<strong>g ∘ f</strong>) her zaman <strong>${fmt(diff)} TL</strong> daha düşüktür.`;
    }
  }

  // ── Sol Panel Kontrolleri + (i) Bilgi Butonları ────────────────
  function makeSlider(id, label, tip, min, max, step, val, valText, onInput) {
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
        { id: "ordA", lbl: "a (f eğimi)", tip: "f(x) = ax + b doğrusunun eğimini ve yönünü değiştirir.", min: 0, max: 3, step: 1, val: A_VALS.indexOf(st.ordA), txt: fmt(st.ordA), set: v => { st.ordA = A_VALS[v]; } },
        { id: "ordB", lbl: "b (f sabiti)", tip: "f(x) doğrusunu düşey eksende kaydırır; g ∘ f için yatay kaymaya dönüşür.", min: -4, max: 4, step: 1, val: st.ordB, txt: fmt(st.ordB), set: v => { st.ordB = v; } },
        { id: "ordP", lbl: "p (g kayması)", tip: "g(x) parabolünün tepe noktasını yatay eksende kaydırır.", min: -3, max: 3, step: 1, val: st.ordP, txt: fmt(st.ordP), set: v => { st.ordP = v; } },
        { id: "ordD", lbl: "d (g sabiti)", tip: "g(x) parabolünü düşey eksende yukarı veya aşağı kaydırır.", min: -3, max: 3, step: 1, val: st.ordD, txt: fmt(st.ordD), set: v => { st.ordD = v; } },
        { id: "ordX0", lbl: "x₀ (giriş)", tip: "Her iki bileşkede aynı anda karşılaştırılan giriş değerini seçer.", min: -3, max: 3, step: 0.5, val: st.ordX0, txt: fmt(st.ordX0), set: v => { st.ordX0 = v; } }
      );
    } else if (st.mode === "domain") {
      specs.push(
        { id: "domR", lbl: "r (f sınırı)", tip: "f(x) karekök fonksiyonunun başladığı alt sınırı değiştirir.", min: 0, max: 8, step: 1, val: st.domR, txt: fmt(st.domR), set: v => { st.domR = v; } },
        { id: "domS", lbl: "s (g sınırı)", tip: "g fonksiyonunun kabul ettiği en büyük f(x) çıktısını belirler.", min: 1, max: 5, step: 1, val: st.domS, txt: fmt(st.domS), set: v => { st.domS = v; } },
        { id: "domX0", lbl: "x₀ (sınama)", tip: "Tanım kümesi içinde veya dışında kalan değerleri anlık olarak sınar.", min: 0, max: 28, step: 1, val: st.domX0, txt: fmt(st.domX0), set: v => { st.domX0 = v; } }
      );
    } else if (st.mode === "mono") {
      specs.push(
        { id: "monoA", lbl: "a (f eğimi)", tip: "f fonksiyonunun artan (a > 0) veya azalan (a < 0) olduğunu belirler.", min: 0, max: 5, step: 1, val: MONO_VALS.indexOf(st.monoA), txt: fmt(st.monoA), set: v => { st.monoA = MONO_VALS[v]; } },
        { id: "monoB", lbl: "b (f sabiti)", tip: "f doğrusunu düşeyde kaydırır; yön işaretini değiştirmez.", min: -3, max: 3, step: 1, val: st.monoB, txt: fmt(st.monoB), set: v => { st.monoB = v; } },
        { id: "monoC", lbl: "c (g eğimi)", tip: "g fonksiyonunun artan (c > 0) veya azalan (c < 0) olduğunu belirler.", min: 0, max: 5, step: 1, val: MONO_VALS.indexOf(st.monoC), txt: fmt(st.monoC), set: v => { st.monoC = MONO_VALS[v]; } },
        { id: "monoD", lbl: "d (g sabiti)", tip: "g doğrusunu düşeyde kaydırır; yön işaretini değiştirmez.", min: -3, max: 3, step: 1, val: st.monoD, txt: fmt(st.monoD), set: v => { st.monoD = v; } },
        { id: "monoX2", lbl: "x₂ (x₁ = −1)", tip: "x₁ = −1 noktasından büyük bir karşılaştırma noktası seçer.", min: 0, max: 3, step: 0.5, val: st.monoX2, txt: fmt(st.monoX2), set: v => { st.monoX2 = v; } }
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
        { id: "parX0", lbl: "x₀ (simetri)", tip: "Simetrik −x₀ ve +x₀ girişlerindeki bileşke değerlerini karşılaştırır.", min: 0.5, max: 3, step: 0.5, val: st.parX0, txt: fmt(st.parX0), set: v => { st.parX0 = v; } }
      );
    } else if (st.mode === "context") {
      specs.push(
        { id: "ctxR", lbl: "İndirim (%)", tip: "Yüzde indirim oranını değiştirir; sıra farkını da etkiler.", min: 10, max: 50, step: 5, val: st.ctxR, txt: `%${st.ctxR}`, set: v => { st.ctxR = v; } },
        { id: "ctxK", lbl: "Kupon (TL)", tip: "Sabit indirim kuponu tutarını değiştirir.", min: 50, max: 400, step: 50, val: st.ctxK, txt: `${st.ctxK} TL`, set: v => { st.ctxK = v; } },
        { id: "ctxX0", lbl: "Etiket (TL)", tip: "Ürünün başlangıç fiyatını seçerek iki ödeme tutarını karşılaştırır.", min: 400, max: 2000, step: 100, val: st.ctxX0, txt: `${st.ctxX0} TL`, set: v => { st.ctxX0 = v; } }
      );
    }

    h += specs.map(sp => makeSlider(sp.id, sp.lbl, sp.tip, sp.min, sp.max, sp.step, sp.val, sp.txt)).join("");

    // Katman Görünürlüğü
    h += `
      <div class="layer-card">
        <div class="layer-title">Grafik Katmanları</div>
        <div class="layer-checks">
          <label class="layer-chk"><input type="checkbox" id="chkLhs"${st.showLhs ? " checked" : ""}>Ana eğri</label>
          ${st.mode !== "parity" ? `<label class="layer-chk"><input type="checkbox" id="chkRhs"${st.showRhs ? " checked" : ""}>İkinci eğri</label>` : ""}
          ${st.mode === "order" || st.mode === "mono" ? `<label class="layer-chk"><input type="checkbox" id="chkAux"${st.showAux ? " checked" : ""}>f ve g eğrileri</label>` : ""}
        </div>
      </div>
    `;

    strip.innerHTML = h;

    specs.forEach(sp => {
      const inp = document.getElementById(`sl_${sp.id}`);
      const pill = document.getElementById(`vp_${sp.id}`);
      if (inp) {
        inp.oninput = e => {
          sp.set(Number(e.target.value));
          if (pill) {
            pill.textContent = sp.id === "ordA" ? fmt(st.ordA)
              : sp.id === "monoA" ? fmt(st.monoA)
              : sp.id === "monoC" ? fmt(st.monoC)
              : sp.id === "ctxR" ? `%${st.ctxR}`
              : sp.id === "ctxK" ? `${st.ctxK} TL`
              : sp.id === "ctxX0" ? `${st.ctxX0} TL`
              : fmt(Number(e.target.value));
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
    if (cL) cL.onchange = e => { st.showLhs = e.target.checked; draw(); };
    if (cR) cR.onchange = e => { st.showRhs = e.target.checked; draw(); };
    if (cA) cA.onchange = e => { st.showAux = e.target.checked; draw(); };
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

  // ── Başlangıç Değerlerine Al ───────────────────────────────────
  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    if (st.mode === "order") { st.ordA = 1; st.ordB = -3; st.ordP = 1; st.ordD = -1; st.ordX0 = 0; }
    if (st.mode === "domain") { st.domR = 5; st.domS = 4; st.domX0 = 9; }
    if (st.mode === "mono") { st.monoA = -2; st.monoB = 2; st.monoC = -1; st.monoD = 3; st.monoX2 = 2; }
    if (st.mode === "parity") { st.parF = "sq"; st.parG = "lin"; st.parX0 = 1.5; }
    if (st.mode === "context") { st.ctxR = 20; st.ctxK = 200; st.ctxX0 = 1000; }
    st.showLhs = true; st.showRhs = true; st.showAux = false;
    resetCamera(st.mode);
    renderControls();
    draw();
  };

  // ── Pan, Zoom, Dokunma Kilidi ve Klavye ────────────────────────
  let dragging = false, lastPx = 0, lastPy = 0;
  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && !st.touchUnlocked) return;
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
  const endPan = () => { dragging = false; };
  canvas.addEventListener("pointerup", endPan);
  canvas.addEventListener("pointercancel", endPan);
  canvas.addEventListener("lostpointercapture", endPan);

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

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const jump = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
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

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderControls();
  renderModeList();
  updateDoneBtn();
  draw();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
