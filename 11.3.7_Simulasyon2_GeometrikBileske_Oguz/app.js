(function () {
  "use strict";

  const mathSqrt = inner => `<math><msqrt><mrow>${inner}</mrow></msqrt></math>`;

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

  const MODES = [
    {
      id: "bounce",
      title: "1. y = x Sekme Işınıyla Grafik Çizimi",
      rule: "x₀ → u → (u, u) → v → (x₀, v)",
      desc: "x₀ noktasını sürgüyle hareket ettirerek veya Oynat butonuyla tarayarak ışının y = x doğrusundan sekip bileşke eğrisini nasıl oluşturduğunu gözlemleyiniz."
    },
    {
      id: "lines",
      title: "2. Üç Paralel Sayı Doğrusu Köprüsü",
      rule: "A(x) → B(f(x)) → C(g(f(x)))",
      desc: "Ara değerin dış fonksiyonun tanım kümesine girip girmediğini üç paralel sayı doğrusu üzerinde eşleme oklarıyla inceleyiniz."
    }
  ];

  const BOUNCE_PAIRS = {
    p1: {
      name: "f(x) = x − 2, g(x) = 0,5x² − 1",
      fLbl: "f(x) = x − 2",
      gLbl: "g(x) = 0,5x² − 1",
      f: x => x - 2,
      g: x => 0.5 * x * x - 1,
      fDom: [null, null],
      gDom: [null, null],
      fArrows: [true, true],
      gArrows: [true, true],
      min: -3, max: 4, step: 0.1, defX: 1,
      cx: 0.5, cy: 1.0, scale: 42
    },
    p2: {
      name: "f(x) = 2x − 1, g(x) = 0,5x + 2",
      fLbl: "f(x) = 2x − 1",
      gLbl: "g(x) = 0,5x + 2",
      f: x => 2 * x - 1,
      g: x => 0.5 * x + 2,
      fDom: [null, null],
      gDom: [null, null],
      fArrows: [true, true],
      gArrows: [true, true],
      min: -3, max: 3, step: 0.1, defX: 1,
      cx: 0.5, cy: 1.5, scale: 42
    },
    p3: {
      name: "f(x) = √(x + 2), g(x) = x − 1",
      fLbl: `f(x) = ${mathSqrt("<mi>x</mi><mo>+</mo><mn>2</mn>")}`,
      gLbl: "g(x) = x − 1",
      f: x => (x >= -2 ? Math.sqrt(x + 2) : NaN),
      g: x => x - 1,
      fDom: [-2, null],
      gDom: [null, null],
      fArrows: [false, true],
      gArrows: [true, true],
      min: -2, max: 5, step: 0.1, defX: 2,
      cx: 1.2, cy: 1.2, scale: 42
    }
  };

  const LINE_SCENARIOS = {
    l1: {
      title: `f(x) = ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")}, g(x) = 3x + 5`,
      fLbl: "f(x) = √(x − 5) [x ≥ 5]",
      gLbl: "g(x) = 3x + 5 [x ≤ 4]",
      fDom: [5, 24],
      gDom: [-1, 4],
      aRange: [0, 24],
      bRange: [-1, 6],
      cRange: [0, 22],
      f: x => (x >= 5 ? Math.sqrt(x - 5) : NaN),
      g: u => (u <= 4 + 1e-9 ? 3 * u + 5 : NaN),
      min: 0, max: 24, step: 1, defX: 9,
      whyFailF: "x < 5 olduğundan karekökün içi negatif olur.",
      whyFailG: "f(x) > 4 olduğundan ara çıktı g fonksiyonunun tanım kümesi dışındadır."
    },
    l2: {
      title: `f(x) = x<sup>2</sup> − 2, g(x) = ${mathSqrt("<mi>x</mi>")}`,
      fLbl: "f(x) = x² − 2 [ℝ]",
      gLbl: "g(x) = √x [x ≥ 0]",
      fDom: [-3, 3],
      gDom: [0, 7],
      aRange: [-3, 3],
      bRange: [-3, 7],
      cRange: [0, 4],
      f: x => x * x - 2,
      g: u => (u >= -1e-9 ? Math.sqrt(Math.max(0, u)) : NaN),
      min: -3, max: 3, step: 0.5, defX: 2,
      whyFailF: "f tanımsız.",
      whyFailG: "f(x) < 0 olduğundan karekökün içi negatif olur; g(f(x)) tanımsızdır."
    },
    l3: {
      title: "f(x) = 2x − 1, g(x) = x + 3",
      fLbl: "f(x) = 2x − 1 [ℝ]",
      gLbl: "g(x) = x + 3 [ℝ]",
      fDom: [-4, 4],
      gDom: [-9, 7],
      aRange: [-4, 4],
      bRange: [-9, 7],
      cRange: [-6, 10],
      f: x => 2 * x - 1,
      g: u => u + 3,
      min: -4, max: 4, step: 0.5, defX: 1,
      whyFailF: "f tanımsız.",
      whyFailG: "g tanımsız."
    }
  };

  const st = {
    mode: "bounce",
    openAcc: "bounce",
    explored: new Set(["bounce"]),
    theme: "light",
    sound: true,
    hideLeft: false,
    hideRight: false,
    started: false,
    touchUnlocked: false,
    openTips: new Set(),
    // Mod 1: bounce
    pairKey: "p1",
    order: "gof", // "gof" => f then g, "fog" => g then f
    bx0: 1,
    leaveTrail: true,
    showFullComp: false,
    trail: [],
    playing: false,
    cx: 0.5, cy: 1.0, scale: 42,
    // Mod 2: lines
    lineKey: "l1",
    lx0: 9
  };

  let playTimer = null;

  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine"; o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.08));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.08));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const clkSfx = () => beep(420, 0.04, "sine");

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
      ray: cs.getPropertyValue("--col-ray").trim() || "#0D9488",
      err: cs.getPropertyValue("--col-err").trim() || "#BE123C",
      domBand: cs.getPropertyValue("--col-dom-band").trim() || "rgba(9, 109, 96, 0.16)",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#526180",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function makeMap(W, H) {
    return {
      w2x: x => W / 2 + (x - st.cx) * st.scale,
      w2y: y => H / 2 - (y - st.cy) * st.scale,
      x2w: px => st.cx + (px - W / 2) / st.scale,
      y2w: py => st.cy - (py - H / 2) / st.scale
    };
  }

  function filledHead(x, y, ang, color, size) {
    size = size || 7.5;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang - 0.42), y - size * Math.sin(ang - 0.42));
    ctx.lineTo(x - size * Math.cos(ang + 0.42), y - size * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
  }

  function drawChevronArrow(x, y, ang, color, size, lw) {
    const spread = 0.48;
    ctx.save(); ctx.setLineDash([]); ctx.strokeStyle = color; ctx.lineWidth = lw;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - size * Math.cos(ang - spread), y - size * Math.sin(ang - spread));
    ctx.lineTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang + spread), y - size * Math.sin(ang + spread));
    ctx.stroke(); ctx.restore();
  }

  function clipSegToBox(x0, y0, x1, y1, minX, minY, maxX, maxY) {
    const dx = x1 - x0, dy = y1 - y0;
    let t0 = 0, t1 = 1;
    const p = [-dx, dx, -dy, dy], q = [x0 - minX, maxX - x0, y0 - minY, maxY - y0];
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

  function drawCurve(W, H, map, fn, domMin, domMax, color, lw, dash, aStart, aEnd, alpha) {
    const xStart = Number.isFinite(domMin) ? domMin : map.x2w(0) - 0.5;
    const xEnd = Number.isFinite(domMax) ? domMax : map.x2w(W) + 0.5;
    if (xEnd <= xStart) return;
    const pts = [];
    for (let i = 0; i <= 380; i++) {
      const x = xStart + (i / 380) * (xEnd - xStart);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) >= 1e6) { pts.push(null); continue; }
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
        cur = [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }]; chains.push(cur);
      } else cur.push({ x: seg.x1, y: seg.y1 });
    }
    ctx.save();
    if (Number.isFinite(alpha)) ctx.globalAlpha = alpha;
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    for (const ch of chains) {
      if (ch.length < 2) continue;
      ctx.beginPath(); ctx.moveTo(ch[0].x, ch[0].y);
      for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y);
      ctx.stroke();
    }
    ctx.restore();
    for (const ch of chains) {
      let tot = 0;
      for (let i = 1; i < ch.length; i++) tot += Math.hypot(ch[i].x - ch[i - 1].x, ch[i].y - ch[i - 1].y);
      if (tot < 18) continue;
      if (aStart) {
        let ref = ch[ch.length - 1];
        for (let i = 1; i < ch.length; i++) if (Math.hypot(ch[i].x - ch[0].x, ch[i].y - ch[0].y) >= 8) { ref = ch[i]; break; }
        drawChevronArrow(ch[0].x, ch[0].y, Math.atan2(ch[0].y - ref.y, ch[0].x - ref.x), color, 8.5, Math.max(2, lw * 0.85));
      }
      if (aEnd) {
        const last = ch[ch.length - 1];
        let ref = ch[0];
        for (let i = ch.length - 2; i >= 0; i--) if (Math.hypot(last.x - ch[i].x, last.y - ch[i].y) >= 8) { ref = ch[i]; break; }
        drawChevronArrow(last.x, last.y, Math.atan2(last.y - ref.y, last.x - ref.x), color, 8.5, Math.max(2, lw * 0.85));
      }
    }
  }

  function drawSmartDotLabels(W, H, map, items, surfaceCol) {
    const screenPts = items
      .map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }))
      .filter(p => p.px >= -10 && p.px <= W + 10 && p.py >= -10 && p.py <= H + 10);
    screenPts.forEach(p => {
      ctx.save(); ctx.fillStyle = p.color; ctx.strokeStyle = surfaceCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.px, p.py, p.r || 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    });
    const placed = [];
    const radii = [24, 38, 54, 72, 92];
    const angOffsets = [0, 0.5, -0.5, 1.0, -1.0, 1.5, -1.5, 2.0, -2.0, 2.5, -2.5, Math.PI];
    const bh = 20;
    ctx.save(); ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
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
          let ov = 0;
          for (const b of placed) {
            ov += Math.max(0, Math.min(bx + tw + 5, b.x + b.w) - Math.max(bx - 5, b.x)) * Math.max(0, Math.min(by + bh + 5, b.y + b.h) - Math.max(by - 5, b.y));
          }
          for (const d of screenPts) if (d.px >= bx - 8 && d.px <= bx + tw + 8 && d.py >= by - 8 && d.py <= by + bh + 8) ov += 400;
          if (ov === 0) { chosen = { x: bx, y: by, w: tw, h: bh }; foundZero = true; break; }
          if (ov + r * 0.25 < bestScore) { bestScore = ov + r * 0.25; chosen = { x: bx, y: by, w: tw, h: bh }; }
        }
        if (foundZero) break;
      }
      if (!chosen) return;
      placed.push(chosen);
      const nx = Math.max(chosen.x, Math.min(p.px, chosen.x + chosen.w));
      const ny = Math.max(chosen.y, Math.min(p.py, chosen.y + chosen.h));
      if (Math.hypot(nx - p.px, ny - p.py) > 8) {
        ctx.save(); ctx.strokeStyle = p.color; ctx.globalAlpha = 0.7; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  function recordTrail() {
    if (!st.leaveTrail) return;
    const p = BOUNCE_PAIRS[st.pairKey];
    const inner = st.order === "gof" ? p.f : p.g;
    const outer = st.order === "gof" ? p.g : p.f;
    const u = inner(st.bx0);
    const v = Number.isFinite(u) ? outer(u) : NaN;
    if (!Number.isFinite(v)) return;
    if (!st.trail.some(pt => Math.abs(pt.x - st.bx0) < 0.05)) {
      st.trail.push({ x: st.bx0, y: v });
      if (st.trail.length > 90) st.trail.shift();
    }
  }

  function drawBounce(W, H, col) {
    const map = makeMap(W, H);
    const p = BOUNCE_PAIRS[st.pairKey];
    const isGof = st.order === "gof";
    const inner = isGof ? p.f : p.g;
    const outer = isGof ? p.g : p.f;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);

    // Izgara
    const xMin = map.x2w(0), xMax = map.x2w(W), yMin = map.y2w(H), yMax = map.y2w(0);
    ctx.strokeStyle = col.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = Math.floor(xMin); x <= Math.ceil(xMax); x++) { const px = Math.round(map.w2x(x)) + 0.5; ctx.moveTo(px, 0); ctx.lineTo(px, H); }
    for (let y = Math.floor(yMin); y <= Math.ceil(yMax); y++) { const py = Math.round(map.w2y(y)) + 0.5; ctx.moveTo(0, py); ctx.lineTo(W, py); }
    ctx.stroke();

    // 4 yönlü eksen okları
    const axX = map.w2x(0), axY = map.w2y(0);
    ctx.strokeStyle = col.axis; ctx.lineWidth = 2; ctx.beginPath();
    if (axY >= 8 && axY <= H - 8) { ctx.moveTo(8, axY); ctx.lineTo(W - 8, axY); }
    if (axX >= 8 && axX <= W - 8) { ctx.moveTo(axX, H - 8); ctx.lineTo(axX, 8); }
    ctx.stroke();
    if (axY >= 8 && axY <= H - 8) { filledHead(W - 8, axY, 0, col.axis); filledHead(8, axY, Math.PI, col.axis); }
    if (axX >= 8 && axX <= W - 8) { filledHead(axX, 8, -Math.PI / 2, col.axis); filledHead(axX, H - 8, Math.PI / 2, col.axis); }

    ctx.fillStyle = col.axis; ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
    if (axY >= 8 && axY <= H - 8) ctx.fillText("x", W - 22, axY - 10);
    if (axX >= 8 && axX <= W - 8) ctx.fillText("y", axX + 10, 20);
    ctx.fillStyle = col.muted; ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "center";
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) { if (x !== 0 && map.w2x(x) > 22 && map.w2x(x) < W - 22) ctx.fillText(fmt(x), map.w2x(x), axY + 15); }
    ctx.textAlign = "right";
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) { if (y !== 0 && map.w2y(y) > 20 && map.w2y(y) < H - 18) ctx.fillText(fmt(y), axX - 7, map.w2y(y) + 4); }
    ctx.fillText("O", axX - 6, axY + 15); ctx.textAlign = "left";

    // y = x aynası
    drawCurve(W, H, map, x => x, null, null, col.aux, 2, [6, 5], true, true);

    // f ve g eğrileri
    drawCurve(W, H, map, p.f, p.fDom[0], p.fDom[1], col.lhs, 2.7, null, p.fArrows[0], p.fArrows[1]);
    drawCurve(W, H, map, p.g, p.gDom[0], p.gDom[1], col.rhs, 2.7, null, p.gArrows[0], p.gArrows[1]);

    // Tam bileşke eğrisi (isteğe bağlı)
    if (st.showFullComp) {
      drawCurve(W, H, map, x => { const u = inner(x); return Number.isFinite(u) ? outer(u) : NaN; },
        isGof ? p.fDom[0] : p.gDom[0], null, col.ray, 3, [8, 4], isGof ? p.fArrows[0] : p.gArrows[0], true);
    }

    // Biriken iz noktaları
    st.trail.forEach(pt => {
      const px = map.w2x(pt.x), py = map.w2y(pt.y);
      ctx.save(); ctx.fillStyle = col.ray; ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    });

    // Sekme ışını: (x0,0) -> (x0,u) -> (u,u) -> (u,v) -> (x0,v)
    const x0 = st.bx0;
    const u = inner(x0);
    const v = Number.isFinite(u) ? outer(u) : NaN;
    const dots = [];

    if (p.fDom[0] !== null) {
      dots.push({ wx: p.fDom[0], wy: p.f(p.fDom[0]), color: col.lhs, label: fmtPair("", p.fDom[0], p.f(p.fDom[0])), prefAng: 2.4 });
    }

    if (Number.isFinite(u) && Number.isFinite(v)) {
      const segs = [
        [x0, 0, x0, u],
        [x0, u, u, u],
        [u, u, u, v],
        [u, v, x0, v]
      ];
      ctx.save(); ctx.strokeStyle = col.ray; ctx.lineWidth = 2.2;
      segs.forEach(([sx, sy, ex, ey]) => {
        const px0 = map.w2x(sx), py0 = map.w2y(sy), px1 = map.w2x(ex), py1 = map.w2y(ey);
        const len = Math.hypot(px1 - px0, py1 - py0);
        if (len < 2) return;
        ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(px1, py1); ctx.stroke();
        if (len > 16) filledHead((px0 + px1) / 2, (py0 + py1) / 2, Math.atan2(py1 - py0, px1 - px0), col.ray, 6.2);
      });
      ctx.restore();

      dots.push(
        { wx: x0, wy: u, color: isGof ? col.lhs : col.rhs, label: "", r: 4.5 },
        { wx: u, wy: u, color: col.aux, label: fmtPair("S", u, u), r: 4.8, prefAng: -2.2 },
        { wx: u, wy: v, color: isGof ? col.rhs : col.lhs, label: "", r: 4.5 },
        { wx: x0, wy: v, color: col.pt, label: fmtPair("P", x0, v), r: 6.2, prefAng: -0.7 }
      );
    }
    drawSmartDotLabels(W, H, map, dots, col.surface);

    // Üst ve alt metinler
    const compLbl = isGof ? "g ∘ f" : "f ∘ g";
    const inLbl = isGof ? "f" : "g";
    const outLbl = isGof ? "g" : "f";
    document.getElementById("stageLhsRule").innerHTML = `Sıra: ${compLbl}(x) = ${outLbl}(${inLbl}(x))`;
    document.getElementById("stageRhsRule").innerHTML = p.name;
    document.getElementById("stageNote").textContent = "Mor kesikli doğru y = x aynasıdır; ara çıktıyı yeni girdiye dönüştürür.";
    document.getElementById("floatLegend").innerHTML = `
      <span class="leg-item"><span class="leg-line lhs"></span><span>${p.fLbl}</span></span>
      <span class="leg-item"><span class="leg-line rhs"></span><span>${p.gLbl}</span></span>
      <span class="leg-item"><span class="leg-line aux"></span><span>y = x</span></span>
      <span class="leg-item"><span class="leg-line ray"></span><span>Sekme ışını ve iz</span></span>
    `;
    const hud = document.getElementById("overlayHud");
    if (Number.isFinite(u) && Number.isFinite(v)) {
      hud.className = "overlay-hud ok";
      hud.innerHTML = `<strong>${compLbl}(${fmt(x0)}) = ${fmt(v)}</strong> &nbsp;·&nbsp; Adımlar: (${fmt(x0)}, 0) → (${fmt(x0)}; ${fmt(u)}) → <strong>S(${fmt(u)}; ${fmt(u)})</strong> → <strong>P(${fmt(x0)}; ${fmt(v)})</strong>`;
    } else {
      hud.className = "overlay-hud err";
      hud.innerHTML = `x₀ = ${fmt(x0)} için bileşke tanımsızdır.`;
    }
    document.getElementById("propSummary").innerHTML = `<strong>İz sayısı:</strong> ${st.trail.length} nokta &nbsp;|&nbsp; <strong>Aktif nokta:</strong> x₀ = ${fmt(x0)}, ${inLbl}(${fmt(x0)}) = ${fmt(u)}, ${outLbl}(${fmt(u)}) = <strong>${fmt(v)}</strong>`;
  }

  function drawLines(W, H, col) {
    const sc = LINE_SCENARIOS[st.lineKey];
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);

    const padL = 78, padR = 40;
    const x1 = padL, x2 = W - padR;
    const ys = [H * 0.24, H * 0.54, H * 0.84];
    const ranges = [sc.aRange, sc.bRange, sc.cRange];
    const labels = ["A: x", "B: f(x)", "C: g(f(x))"];
    const doms = [sc.fDom, sc.gDom, null];

    const mapLine = (idx, val) => {
      const [lo, hi] = ranges[idx];
      return x1 + ((val - lo) / (hi - lo)) * (x2 - x1);
    };

    // Her sayı doğrusunu çiz (iki ucunda dolu ok!)
    ys.forEach((y, idx) => {
      // Tanım kümesi bandı
      if (doms[idx]) {
        const d0 = Math.max(x1, mapLine(idx, doms[idx][0]));
        const d1 = Math.min(x2, mapLine(idx, doms[idx][1]));
        ctx.save(); ctx.fillStyle = col.domBand;
        ctx.beginPath(); ctx.roundRect(d0, y - 10, Math.max(4, d1 - d0), 20, 6); ctx.fill();
        ctx.strokeStyle = col.pt; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
      }
      ctx.strokeStyle = col.axis; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(x1 - 12, y); ctx.lineTo(x2 + 12, y); ctx.stroke();
      filledHead(x2 + 14, y, 0, col.axis, 7);
      filledHead(x1 - 14, y, Math.PI, col.axis, 7);

      ctx.fillStyle = col.axis; ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "right"; ctx.fillText(labels[idx], x1 - 22, y + 4);

      const [lo, hi] = ranges[idx];
      const step = hi - lo <= 8 ? 1 : hi - lo <= 16 ? 2 : 4;
      ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif"; ctx.fillStyle = col.muted; ctx.textAlign = "center";
      for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
        const px = mapLine(idx, v);
        ctx.strokeStyle = col.axis; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(px, y - 5); ctx.lineTo(px, y + 5); ctx.stroke();
        ctx.fillText(fmt(v), px, y + 20);
      }
    });
    ctx.textAlign = "left";

    // Eşleme okları
    const x0 = st.lx0;
    const u = sc.f(x0);
    const v = Number.isFinite(u) ? sc.g(u) : NaN;
    const pxA = mapLine(0, x0);

    const drawCurvedArrow = (sx, sy, ex, ey, color, dashed, ok) => {
      const mx = (sx + ex) / 2, my = (sy + ey) / 2;
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 3;
      if (dashed) ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
      ctx.restore();
      if (ok) {
        filledHead(ex, ey, Math.atan2(ey - my, ex - mx), color, 8.5);
      } else {
        // Kesilmiş yol için kırmızı X işareti
        ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 3.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(ex - 7, ey - 7); ctx.lineTo(ex + 7, ey + 7);
        ctx.moveTo(ex + 7, ey - 7); ctx.lineTo(ex - 7, ey + 7); ctx.stroke(); ctx.restore();
      }
    };

    // A noktası
    ctx.fillStyle = col.lhs; ctx.beginPath(); ctx.arc(pxA, ys[0], 6.5, 0, Math.PI * 2); ctx.fill();

    const hud = document.getElementById("overlayHud");
    if (!Number.isFinite(u)) {
      drawCurvedArrow(pxA, ys[0] + 7, pxA, (ys[0] + ys[1]) / 2 + 8, col.err, true, false);
      hud.className = "overlay-hud err";
      hud.innerHTML = `✗ <strong>x₀ = ${fmt(x0)}</strong> noktasında bağlantı kesildi: ${sc.whyFailF}`;
    } else {
      const pxB = Math.max(x1, Math.min(x2, mapLine(1, u)));
      drawCurvedArrow(pxA, ys[0] + 7, pxB, ys[1] - 7, col.lhs, false, true);
      ctx.fillStyle = Number.isFinite(v) ? col.pt : col.err;
      ctx.beginPath(); ctx.arc(pxB, ys[1], 6.5, 0, Math.PI * 2); ctx.fill();

      if (!Number.isFinite(v)) {
        drawCurvedArrow(pxB, ys[1] + 7, pxB, (ys[1] + ys[2]) / 2 + 8, col.err, true, false);
        hud.className = "overlay-hud err";
        hud.innerHTML = `✗ <strong>x₀ = ${fmt(x0)} → f(${fmt(x0)}) = ${fmt(u)}</strong>; ancak 2. adımda bağlantı kesildi: ${sc.whyFailG}`;
      } else {
        const pxC = Math.max(x1, Math.min(x2, mapLine(2, v)));
        drawCurvedArrow(pxB, ys[1] + 7, pxC, ys[2] - 7, col.pt, false, true);
        ctx.fillStyle = col.pt; ctx.beginPath(); ctx.arc(pxC, ys[2], 7, 0, Math.PI * 2); ctx.fill();
        hud.className = "overlay-hud ok";
        hud.innerHTML = `✓ Tam köprü kuruldu: <strong>x₀ = ${fmt(x0)} → f(${fmt(x0)}) = ${fmt(u)} → (g ∘ f)(${fmt(x0)}) = ${fmt(v)}</strong>`;
      }
    }

    document.getElementById("stageLhsRule").innerHTML = sc.title;
    document.getElementById("stageRhsRule").textContent = "A → B → C Köprüsü";
    document.getElementById("stageNote").textContent = "Yeşil bantlar ilgili fonksiyonun izin verdiği tanım kümesini gösterir.";
    document.getElementById("floatLegend").innerHTML = `
      <span class="leg-item"><span class="leg-line lhs"></span><span>1. adım (f)</span></span>
      <span class="leg-item"><span class="leg-line ray"></span><span>2. adım (g)</span></span>
      <span class="leg-item"><span class="leg-dot"></span><span>Tanım kümesi bandı</span></span>
    `;
    document.getElementById("propSummary").innerHTML = `<strong>${sc.fLbl}</strong> &nbsp;|&nbsp; <strong>${sc.gLbl}</strong>`;
  }

  function draw() {
    const rect = canvasWrap.getBoundingClientRect();
    const W = Math.max(260, Math.floor(rect.width));
    const H = Math.max(240, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const col = getColors();

    const isLines = st.mode === "lines";
    document.getElementById("zoomBox").hidden = isLines;
    canvas.style.cursor = isLines ? "default" : "grab";

    if (st.mode === "bounce") drawBounce(W, H, col);
    else drawLines(W, H, col);
  }

  function makeSlider(id, label, tip, min, max, step, val, valText) {
    const open = st.openTips.has(id);
    return `
      <div class="ctrl-card">
        <div class="slider-head">
          <div class="slider-label-wrap">
            <label for="sl_${id}">${label}</label>
            <button type="button" class="info-i-btn${open ? " active" : ""}" data-tip="${id}" aria-expanded="${open}" aria-label="${label} açıklaması">i</button>
          </div>
          <span class="val-pill" id="vp_${id}">${valText}</span>
        </div>
        <input type="range" class="range-input" id="sl_${id}" min="${min}" max="${max}" step="${step}" value="${val}">
        <div class="slider-tip" id="tip_${id}"${open ? "" : " hidden"}>${tip}</div>
      </div>
    `;
  }

  function renderControls() {
    const strip = document.getElementById("ctrlStrip");
    if (st.mode === "bounce") {
      const p = BOUNCE_PAIRS[st.pairKey];
      strip.innerHTML = `
        <div class="ctrl-card">
          <div class="ctrl-title">Bileşke Sırası</div>
          <div class="pick-row">
            <button type="button" class="pick-btn${st.order === "gof" ? " active" : ""}" data-ord="gof">g ∘ f (önce f)</button>
            <button type="button" class="pick-btn${st.order === "fog" ? " active" : ""}" data-ord="fog">f ∘ g (önce g)</button>
          </div>
        </div>
        <div class="ctrl-card">
          <div class="ctrl-title">Fonksiyon Çifti</div>
          <div class="pick-stack">
            ${Object.entries(BOUNCE_PAIRS).map(([k, v]) => `<button type="button" class="pick-btn${st.pairKey === k ? " active" : ""}" data-pair="${k}">${v.name}</button>`).join("")}
          </div>
        </div>
        ${makeSlider("bx0", "Giriş Değeri (x₀)", "Sürgüyü hareket ettirdikçe ışın y = x doğrusundan sekerek yeni bileşke noktasını işaretler.", p.min, p.max, p.step, st.bx0, fmt(st.bx0))}
        <div class="ctrl-card">
          <div class="ctrl-title">İz ve Tarama</div>
          <label class="layer-chk"><input type="checkbox" id="chkTrail"${st.leaveTrail ? " checked" : ""}>İz bırak</label>
          <label class="layer-chk"><input type="checkbox" id="chkFull"${st.showFullComp ? " checked" : ""}>Tam bileşke eğrisini göster</label>
          <div class="btn-row">
            <button type="button" class="btn-primary" id="btnPlay">${st.playing ? "Durdur" : "Oynat"}</button>
            <button type="button" class="btn-secondary" id="btnClearTrail">İzi Temizle</button>
          </div>
        </div>
      `;
      strip.querySelectorAll("[data-ord]").forEach(b => b.onclick = () => {
        clkSfx(); stopPlay(); st.order = b.dataset.ord; st.trail = []; recordTrail(); renderControls(); draw();
      });
      strip.querySelectorAll("[data-pair]").forEach(b => b.onclick = () => {
        clkSfx(); stopPlay(); st.pairKey = b.dataset.pair;
        const np = BOUNCE_PAIRS[st.pairKey];
        st.bx0 = np.defX; st.cx = np.cx; st.cy = np.cy; st.scale = np.scale; st.trail = [];
        recordTrail(); renderControls(); draw();
      });
      document.getElementById("sl_bx0").oninput = e => {
        st.bx0 = Number(e.target.value);
        document.getElementById("vp_bx0").textContent = fmt(st.bx0);
        recordTrail(); draw();
      };
      document.getElementById("chkTrail").onchange = e => { st.leaveTrail = e.target.checked; if (st.leaveTrail) recordTrail(); draw(); };
      document.getElementById("chkFull").onchange = e => { st.showFullComp = e.target.checked; draw(); };
      document.getElementById("btnClearTrail").onclick = () => { clkSfx(); st.trail = []; draw(); };
      document.getElementById("btnPlay").onclick = () => { clkSfx(); if (st.playing) stopPlay(); else startPlay(); };
    } else {
      const sc = LINE_SCENARIOS[st.lineKey];
      strip.innerHTML = `
        <div class="ctrl-card">
          <div class="ctrl-title">Köprü Senaryosu</div>
          <div class="pick-stack">
            ${Object.entries(LINE_SCENARIOS).map(([k, v]) => `<button type="button" class="pick-btn${st.lineKey === k ? " active" : ""}" data-line="${k}">${v.title}</button>`).join("")}
          </div>
        </div>
        ${makeSlider("lx0", "Giriş Değeri (x₀)", "İlk sayı doğrusundaki girişi değiştirerek ara çıktının g tanım kümesine girip girmediğini gözlemleyiniz.", sc.min, sc.max, sc.step, st.lx0, fmt(st.lx0))}
      `;
      strip.querySelectorAll("[data-line]").forEach(b => b.onclick = () => {
        clkSfx(); st.lineKey = b.dataset.line; st.lx0 = LINE_SCENARIOS[st.lineKey].defX; renderControls(); draw();
      });
      document.getElementById("sl_lx0").oninput = e => {
        st.lx0 = Number(e.target.value);
        document.getElementById("vp_lx0").textContent = fmt(st.lx0);
        draw();
      };
    }

    strip.querySelectorAll("[data-tip]").forEach(btn => {
      btn.onclick = () => {
        clkSfx(); const id = btn.dataset.tip; const box = document.getElementById(`tip_${id}`);
        if (st.openTips.has(id)) { st.openTips.delete(id); btn.classList.remove("active"); btn.setAttribute("aria-expanded", "false"); if (box) box.hidden = true; }
        else { st.openTips.add(id); btn.classList.add("active"); btn.setAttribute("aria-expanded", "true"); if (box) box.hidden = false; }
      };
    });
  }

  function startPlay() {
    if (st.mode !== "bounce") return;
    st.playing = true;
    const p = BOUNCE_PAIRS[st.pairKey];
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduced ? 0.5 : 0.15;
    const bp = document.getElementById("btnPlay");
    if (bp) bp.textContent = "Durdur";
    playTimer = setInterval(() => {
      st.bx0 = Math.round((st.bx0 + step) * 100) / 100;
      if (st.bx0 > p.max) st.bx0 = p.min;
      const sl = document.getElementById("sl_bx0");
      const vp = document.getElementById("vp_bx0");
      if (sl) sl.value = String(st.bx0);
      if (vp) vp.textContent = fmt(st.bx0);
      recordTrail(); draw();
    }, reduced ? 420 : 110);
  }

  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    st.playing = false;
    const bp = document.getElementById("btnPlay");
    if (bp) bp.textContent = "Oynat";
  }

  function renderModeList() {
    const list = document.getElementById("modeList");
    list.innerHTML = MODES.map(m => {
      const open = st.openAcc === m.id, active = st.mode === m.id, seen = st.explored.has(m.id);
      return `
        <div class="acc-card${active ? " active" : ""}">
          <button type="button" class="acc-head" data-acc="${m.id}" aria-expanded="${open}">
            <span>${m.title}</span><span class="acc-badge">${seen ? "✓" : ""}</span>
          </button>
          <div class="acc-body"${open ? "" : " hidden"}>
            <div class="acc-rule">${m.rule}</div>
            <p>${m.desc}</p>
            <button type="button" class="${active ? "btn-secondary" : "btn-primary"}" data-go="${m.id}">${active ? "Aktif Mod" : "Ekranda Göster"}</button>
          </div>
        </div>
      `;
    }).join("");
    list.querySelectorAll("[data-acc]").forEach(b => b.onclick = () => { clkSfx(); st.openAcc = st.openAcc === b.dataset.acc ? null : b.dataset.acc; renderModeList(); });
    list.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
      clkSfx(); stopPlay(); st.mode = b.dataset.go; st.openAcc = b.dataset.go; st.explored.add(b.dataset.go);
      updateDoneBtn(); renderControls(); renderModeList(); draw();
    });
  }

  function updateDoneBtn() {
    document.getElementById("btnDone").textContent = `Simülasyonu Tamamla (${st.explored.size} / ${MODES.length})`;
  }

  document.getElementById("btnReset").onclick = () => {
    clkSfx(); stopPlay();
    if (st.mode === "bounce") {
      st.pairKey = "p1"; st.order = "gof"; st.bx0 = 1; st.leaveTrail = true; st.showFullComp = false; st.trail = [];
      st.cx = 0.5; st.cy = 1.0; st.scale = 42; recordTrail();
    } else {
      st.lineKey = "l1"; st.lx0 = 9;
    }
    renderControls(); draw();
  };

  let dragging = false, lastPx = 0, lastPy = 0;
  canvas.addEventListener("pointerdown", e => {
    if (st.mode !== "bounce") return;
    if (e.pointerType === "touch" && !st.touchUnlocked) return;
    dragging = true; lastPx = e.clientX; lastPy = e.clientY;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) { }
  });
  canvas.addEventListener("pointermove", e => {
    if (!dragging || st.mode !== "bounce") return;
    st.cx -= (e.clientX - lastPx) / st.scale; st.cy += (e.clientY - lastPy) / st.scale;
    lastPx = e.clientX; lastPy = e.clientY; draw();
  });
  const endPan = () => { dragging = false; };
  canvas.addEventListener("pointerup", endPan);
  canvas.addEventListener("pointercancel", endPan);
  canvas.addEventListener("lostpointercapture", endPan);

  canvas.addEventListener("keydown", e => {
    if (st.mode !== "bounce") return;
    const step = 36 / st.scale;
    if (e.key === "ArrowLeft") { st.cx -= step; draw(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { st.cx += step; draw(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { st.cy += step; draw(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { st.cy -= step; draw(); e.preventDefault(); }
    else if (e.key === "+" || e.key === "=") { st.scale *= 1.2; draw(); e.preventDefault(); }
    else if (e.key === "-" || e.key === "−") { st.scale = Math.max(16, st.scale / 1.2); draw(); e.preventDefault(); }
    else if (e.key === "0") { const p = BOUNCE_PAIRS[st.pairKey]; st.cx = p.cx; st.cy = p.cy; st.scale = p.scale; draw(); e.preventDefault(); }
  });

  document.getElementById("btnZoomIn").onclick = () => { clkSfx(); st.scale *= 1.22; draw(); };
  document.getElementById("btnZoomOut").onclick = () => { clkSfx(); st.scale = Math.max(16, st.scale / 1.22); draw(); };
  document.getElementById("btnZoomReset").onclick = () => { clkSfx(); const p = BOUNCE_PAIRS[st.pairKey]; st.cx = p.cx; st.cy = p.cy; st.scale = p.scale; draw(); };

  const btnTouchPan = document.getElementById("btnTouchPan");
  btnTouchPan.onclick = () => {
    clkSfx(); st.touchUnlocked = !st.touchUnlocked;
    btnTouchPan.classList.toggle("unlocked", st.touchUnlocked); canvas.classList.toggle("unlocked", st.touchUnlocked);
    btnTouchPan.setAttribute("aria-label", st.touchUnlocked ? "Grafiği kilitle" : "Grafiğin kilidini aç");
  };

  const root = document.getElementById("workspaceRoot");
  document.getElementById("btnHideLeft").onclick = () => { st.hideLeft = true; root.classList.add("hide-left"); requestAnimationFrame(draw); };
  document.getElementById("btnShowLeft").onclick = () => { st.hideLeft = false; root.classList.remove("hide-left"); requestAnimationFrame(draw); };
  document.getElementById("btnHideRight").onclick = () => { st.hideRight = true; root.classList.add("hide-right"); requestAnimationFrame(draw); };
  document.getElementById("btnShowRight").onclick = () => { st.hideRight = false; root.classList.remove("hide-right"); requestAnimationFrame(draw); };

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const jump = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); };
  document.getElementById("btnJumpModes").onclick = () => jump("rightPanel");
  document.getElementById("btnJumpSliders").onclick = () => jump("leftPanel");
  document.getElementById("btnBackToGraph").onclick = () => jump("centerStage");

  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme"), document.getElementById("btnModalTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;
  function applyTheme(t, redraw) {
    st.theme = t === "dark" ? "dark" : "light"; document.documentElement.setAttribute("data-theme", st.theme);
    const d = st.theme === "dark";
    themeBtns.forEach(b => { b.innerHTML = d ? sunSvg : moonSvg; b.setAttribute("aria-label", d ? "Gündüz moduna geç" : "Gece moduna geç"); b.setAttribute("aria-pressed", String(d)); });
    if (redraw) draw();
  }
  if (darkMql) {
    const onCh = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onCh);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onCh);
  }
  themeBtns.forEach(b => b.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light", true); });
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null, lastTrigger = null;
  const getFocusable = m => Array.from(m.querySelectorAll('button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  const openModal = (m, f, tr) => { lastTrigger = tr || null; activeModal = m; m.hidden = false; if (f && f.focus) f.focus(); };
  const closeModal = (m, fb) => { m.hidden = true; const t = fb || lastTrigger; if (activeModal === m) { activeModal = null; lastTrigger = null; } if (t && t.focus) t.focus(); };

  document.getElementById("btnHelp").onclick = () => { clkSfx(); openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp")); };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });
  document.getElementById("btnStart").onclick = () => { clkSfx(); st.started = true; closeModal(introModal, canvas); requestAnimationFrame(draw); };
  document.getElementById("btnDone").onclick = () => {
    okSfx(); stopPlay();
    document.getElementById("doneText").textContent = st.explored.size === MODES.length
      ? `${MODES.length} görselleştirme modunun tamamını incelediniz. Tebrikler!`
      : `${MODES.length} moddan ${st.explored.size} tanesi incelendi. Dilerseniz pencereyi kapatıp diğer modu da inceleyebilirsiniz.`;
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
      if (e.shiftKey) { if (!activeModal.contains(cur) || cur === first || (cur && cur.getAttribute("tabindex") === "-1")) { e.preventDefault(); last.focus(); } }
      else { if (!activeModal.contains(cur) || cur === last) { e.preventDefault(); first.focus(); } }
      return;
    }
    if (e.key === "Escape") {
      if (!helpModal.hidden) closeModal(helpModal);
      else if (!doneModal.hidden) closeModal(doneModal);
      else if (!introModal.hidden && st.started) closeModal(introModal, canvas);
    }
  });

  if (typeof ResizeObserver !== "undefined") new ResizeObserver(draw).observe(canvasWrap);
  window.addEventListener("resize", draw);

  recordTrail();
  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderControls();
  renderModeList();
  updateDoneBtn();
  draw();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
