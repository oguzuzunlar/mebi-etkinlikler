(function () {
  "use strict";

  const fmtNum = v => {
    if (!Number.isFinite(v)) return "—";
    const r = Math.round(v * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
  };

  const fmtPair = (name, xVal, yVal) => {
    const sx = fmtNum(xVal), sy = fmtNum(yVal);
    const sep = (sx.includes(",") || sy.includes(",")) ? "; " : ", ";
    return `${name}(${sx}${sep}${sy})`;
  };

  const mathSqrt = innerHtml => `<math><msqrt><mrow>${innerHtml}</mrow></msqrt></math>`;

  // ── Aşama 1: İki Aşamalı Bileşke Süreci Verileri ───────────────
  const PAIRS = {
    p1: {
      defX: 9, min: 0, max: 26, step: 1,
      view: [-2, 23, -2, 19],
      gofView: [-2, 23, -2, 19],
      fogView: [-3, 12, -3, 19],
      f: { name: "f", html: mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>"), domText: "[5, ∞)", domMin: 5, domMax: Infinity, inDom: x => x >= 5, fn: x => (x >= 5 ? Math.sqrt(x - 5) : NaN), finiteStart: true, finiteEnd: false },
      g: { name: "g", html: "3x + 5", domText: "(−∞, 4]", domMin: -Infinity, domMax: 4, inDom: x => x <= 4, fn: x => (x <= 4 ? 3 * x + 5 : NaN), finiteStart: false, finiteEnd: true },
      gofFormulaHtml: `<span class="math-nowrap">(g ∘ f)(x) = 3${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5</span>, tanım kümesi: <span class="math-nowrap">[5, 21]</span>`,
      fogFormulaHtml: `<span class="math-nowrap">(f ∘ g)(x) = ${mathSqrt("<mn>3</mn><mi>x</mi>")}</span>, tanım kümesi: <span class="math-nowrap">[0, 4]</span>`,
      gofBounds: [5, 21, true, true],
      fogBounds: [0, 4, true, true],
      tagsGof: { inner: [17, 2.2], outer: [0.8, 13.5], comp: [15.2, 16.5] },
      tagsFog: { inner: [0.4, 12.2], outer: [9.2, 3.6], comp: [2.0, 4.9] }
    },
    p2: {
      defX: 3, min: -2, max: 9, step: 1,
      view: [-2, 9, -1, 7],
      gofView: [-2, 9, -1, 7],
      fogView: [-2, 9, -1, 7],
      f: { name: "r", html: "x + 1", domText: "[0, ∞)", domMin: 0, domMax: Infinity, inDom: x => x >= 0, fn: x => (x >= 0 ? x + 1 : NaN), finiteStart: true, finiteEnd: false },
      g: { name: "h", html: mathSqrt("<mi>x</mi>"), domText: "[0, ∞)", domMin: 0, domMax: Infinity, inDom: x => x >= 0, fn: x => (x >= 0 ? Math.sqrt(x) : NaN), finiteStart: true, finiteEnd: false },
      gofFormulaHtml: `<span class="math-nowrap">(h ∘ r)(x) = ${mathSqrt("<mi>x</mi><mo>+</mo><mn>1</mn>")}</span>, tanım kümesi: <span class="math-nowrap">[0, ∞)</span>`,
      fogFormulaHtml: `<span class="math-nowrap">(r ∘ h)(x) = ${mathSqrt("<mi>x</mi>")} + 1</span>, tanım kümesi: <span class="math-nowrap">[0, ∞)</span>`,
      gofBounds: [0, 9.5, true, false],
      fogBounds: [0, 9.5, true, false],
      tagsGof: { inner: [4.2, 6.2], outer: [7.4, 1.9], comp: [6.0, 3.6] },
      tagsFog: { inner: [7.4, 1.9], outer: [4.2, 6.2], comp: [6.3, 4.35] }
    },
    p3: {
      defX: 2, min: -3, max: 5, step: 1,
      view: [-4, 6, -5, 13],
      gofView: [-4, 6, -5, 13],
      fogView: [-4, 6, -5, 13],
      f: { name: "f", html: "2x − 3", domText: "ℝ", domMin: -Infinity, domMax: Infinity, inDom: () => true, fn: x => 2 * x - 3, finiteStart: false, finiteEnd: false },
      g: { name: "g", html: "x<sup>2</sup> + 1", domText: "ℝ", domMin: -Infinity, domMax: Infinity, inDom: () => true, fn: x => x * x + 1, finiteStart: false, finiteEnd: false },
      gofFormulaHtml: `<span class="math-nowrap">(g ∘ f)(x) = (2x − 3)<sup>2</sup> + 1 = 4x<sup>2</sup> − 12x + 10</span>, tanım kümesi: ℝ`,
      fogFormulaHtml: `<span class="math-nowrap">(f ∘ g)(x) = 2(x<sup>2</sup> + 1) − 3 = 2x<sup>2</sup> − 1</span>, tanım kümesi: ℝ`,
      gofBounds: [-4.5, 6.5, false, false],
      fogBounds: [-4.5, 6.5, false, false],
      tagsGof: { inner: [4.7, 5.1], outer: [-3.1, 10.6], comp: [0.3, 11.4] },
      tagsFog: { inner: [-3.1, 10.6], outer: [4.7, 5.1], comp: [3.2, 9.6] }
    }
  };

  // ── Aşama 2: Soru 1 ve Soru 2 Verileri ─────────────────────────
  const T_F = { 1: 3, 2: 5, 3: 7, 4: 9, 5: 10 };
  const T_G = { 3: 5, 5: 1, 7: 4, 9: 3, 11: 2 };
  const Q1_ROWS = [
    { x: 1, correct: "5", mid: 3 },
    { x: 2, correct: "1", mid: 5 },
    { x: 4, correct: "3", mid: 9 },
    { x: 5, correct: "Tanımsız", mid: 10 }
  ];
  const Q1_CHOICES = ["1", "3", "5", "Tanımsız"];

  const Q2_STEPS = [
    { id: "s1", title: "1. Adım: (g ∘ f)(2) değeri kaçtır?", correct: "2", opts: ["2", "3", "4", "6"] },
    { id: "s2", title: "2. Adım: (f ∘ g)(4) değeri kaçtır?", correct: "4", opts: ["2", "3", "4", "6"] }
  ];

  // ── Aşama 3: Soru 3 ve Soru 4 Verileri ─────────────────────────
  const Q3_OPTIONS = [
    { id: "o1", label: `<span class="math-nowrap">(f ∘ g)(x) = 2x<sup>2</sup> − 1</span> ve <span class="math-nowrap">(g ∘ f)(x) = 4x<sup>2</sup> − 12x + 10</span>` },
    { id: "o2", label: `<span class="math-nowrap">(f ∘ g)(x) = 2x<sup>2</sup> − 2</span> ve <span class="math-nowrap">(g ∘ f)(x) = 4x<sup>2</sup> − 12x + 10</span>` },
    { id: "o3", label: `<span class="math-nowrap">(f ∘ g)(x) = 4x<sup>2</sup> − 12x + 10</span> ve <span class="math-nowrap">(g ∘ f)(x) = 2x<sup>2</sup> − 1</span>` },
    { id: "o4", label: `<span class="math-nowrap">(f ∘ g)(x) = 2x<sup>2</sup> − 1</span> ve <span class="math-nowrap">(g ∘ f)(x) = 4x<sup>2</sup> − 8</span>` }
  ];

  const Q4_OPTIONS = [
    { id: "o1", label: "Yorum doğrudur; g fonksiyonu doğrusal olduğundan f fonksiyonunun tüm çıktıları kabul edilir." },
    { id: "o2", label: "Yorum yanlıştır; f(x) ≤ 3 koşulu x ≤ 11 gerektirdiğinden g ∘ f fonksiyonunun tanım kümesi [2, 11] aralığıdır." },
    { id: "o3", label: "Yorum doğrudur; bileşke fonksiyonun tanım kümesi her zaman f fonksiyonunun tanım kümesine eşittir." },
    { id: "o4", label: "Yorum yanlıştır; g ∘ f fonksiyonunun tanım kümesi g fonksiyonunun tanım kümesi olan (−∞, 3] aralığıdır." }
  ];

  const STAGE_SLIDES = {
    1: [
      { cardId: "cardQ1", key: "q1", label: "Soru 1" },
      { cardId: "cardQ2", key: "q2", label: "Soru 2" }
    ],
    2: [
      { cardId: "cardQ3", key: "q3", label: "Soru 3" },
      { cardId: "cardQ4", key: "q4", label: "Soru 4" }
    ]
  };

  const st = {
    stage: 0,
    stage1Slide: 0,
    stage2Slide: 0,
    theme: "light",
    sound: true,
    started: false,
    pairKey: "p1",
    order: "gof",
    x0: 9,
    explored: new Set(["p1:gof"]),
    q1Sel: { 1: null, 2: null, 4: null, 5: null },
    q1Checked: false,
    q2Sel: { s1: null, s2: null },
    q2Checked: false,
    q2Correct: false,
    q3Sel: null,
    q4Sel: null,
    solvedQs: new Set(),
    checkedErrQs: new Set()
  };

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
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.09));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.09));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const errSfx = () => beep(220, 0.14, "sawtooth");
  const clkSfx = () => beep(420, 0.04, "sine");

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showFeedback(id, cls, html) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!html) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.className = `item-feedback ${cls}`;
    el.innerHTML = html;
  }

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F9F7",
      grid: cs.getPropertyValue("--col-grid").trim() || "#D5E6E2",
      axis: cs.getPropertyValue("--col-axis").trim() || "#102A27",
      f: cs.getPropertyValue("--col-f").trim() || "#1D4ED8",
      g: cs.getPropertyValue("--col-g").trim() || "#D97706",
      comp: cs.getPropertyValue("--col-comp").trim() || "#0F766E",
      ok: cs.getPropertyValue("--col-ok").trim() || "#059669",
      err: cs.getPropertyValue("--col-err").trim() || "#BE123C",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#456460",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function setupCanvas(canvas, wrap) {
    if (!canvas || !wrap || wrap.offsetParent === null) return null;
    const rect = wrap.getBoundingClientRect();
    const W = Math.max(240, Math.floor(rect.width));
    const H = Math.max(210, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W, H };
  }

  function makeMapper(W, H, xMinW, xMaxW, yMinW, yMaxW) {
    const padL = 34, padR = 22, padT = 20, padB = 28;
    const sx = (W - padL - padR) / (xMaxW - xMinW);
    const sy = (H - padT - padB) / (yMaxW - yMinW);
    return {
      w2x: x => padL + (x - xMinW) * sx,
      w2y: y => H - padB - (y - yMinW) * sy,
      x2w: px => xMinW + (px - padL) / sx,
      y2w: py => yMinW + (H - padB - py) / sy
    };
  }

  function niceStep(span) {
    if (span > 20) return 5;
    if (span > 11) return 2;
    return 1;
  }

  function drawCoordBase(ctx, W, H, map, col) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = map.x2w(0), xMax = map.x2w(W);
    const yMin = map.y2w(H), yMax = map.y2w(0);
    const xs = niceStep(xMax - xMin);
    const ys = niceStep(yMax - yMin);

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.ceil(xMin / xs) * xs; x <= xMax; x += xs) {
      const px = Math.round(map.w2x(x)) + 0.5;
      ctx.moveTo(px, 0); ctx.lineTo(px, H);
    }
    for (let y = Math.ceil(yMin / ys) * ys; y <= yMax; y += ys) {
      const py = Math.round(map.w2y(y)) + 0.5;
      ctx.moveTo(0, py); ctx.lineTo(W, py);
    }
    ctx.stroke();

    const ox = Math.max(20, Math.min(W - 20, map.w2x(0)));
    const oy = Math.max(20, Math.min(H - 20, map.w2y(0)));
    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(8, oy); ctx.lineTo(W - 8, oy);
    ctx.moveTo(ox, H - 8); ctx.lineTo(ox, 8);
    ctx.stroke();

    const head = (x, y, ang) => {
      ctx.fillStyle = col.axis;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
      ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill();
    };
    head(W - 8, oy, 0); head(8, oy, Math.PI);
    head(ox, 8, -Math.PI / 2); head(ox, H - 8, Math.PI / 2);

    ctx.fillStyle = col.axis;
    ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("x", W - 20, oy - 9);
    ctx.fillText("y", ox + 9, 19);

    ctx.fillStyle = col.muted;
    ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    for (let x = Math.ceil(xMin / xs) * xs; x <= xMax; x += xs) {
      if (Math.abs(x) < 1e-6) continue;
      const px = map.w2x(x);
      if (px > 20 && px < W - 20) ctx.fillText(fmtNum(x), px, oy + 14);
    }
    ctx.textAlign = "right";
    for (let y = Math.ceil(yMin / ys) * ys; y <= yMax; y += ys) {
      if (Math.abs(y) < 1e-6) continue;
      const py = map.w2y(y);
      if (py > 20 && py < H - 18) ctx.fillText(fmtNum(y), ox - 7, py + 4);
    }
    ctx.fillText("O", ox - 6, oy + 14);
    ctx.textAlign = "left";
  }

  function drawChevronArrow(ctx, x, y, ang, color, size, lw) {
    ctx.save();
    ctx.setLineDash([]);
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - size * Math.cos(ang - 0.48), y - size * Math.sin(ang - 0.48));
    ctx.lineTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang + 0.48), y - size * Math.sin(ang + 0.48));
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

  function drawCurve(ctx, W, H, map, fn, domMin, domMax, finiteStart, finiteEnd, color, lw, dash, surfaceCol) {
    const xL = Math.max(domMin, map.x2w(0) - 0.3);
    const xR = Math.min(domMax, map.x2w(W) + 0.3);
    if (xR <= xL) return;

    const samples = 260;
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const x = xL + (i / samples) * (xR - xL);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) > 1e5) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y), wx: x, wy: y });
    }

    const chains = [];
    let cur = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (!a || !b) { cur = null; continue; }
      const seg = clipSegToBox(a.x, a.y, b.x, b.y, 8, 8, W - 8, H - 8);
      if (!seg) { cur = null; continue; }
      if (!cur || Math.hypot(cur[cur.length - 1].x - seg.x0, cur[cur.length - 1].y - seg.y0) > 2) {
        cur = [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }];
        chains.push(cur);
      } else {
        cur.push({ x: seg.x1, y: seg.y1 });
      }
    }

    ctx.save();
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

    const arrStart = !finiteStart;
    const arrEnd = !finiteEnd;

    if (chains.length > 0) {
      const firstCh = chains[0];
      const lastCh = chains[chains.length - 1];
      if (arrStart && firstCh.length >= 2) {
        const ref = firstCh[Math.min(4, firstCh.length - 1)];
        drawChevronArrow(ctx, firstCh[0].x, firstCh[0].y, Math.atan2(firstCh[0].y - ref.y, firstCh[0].x - ref.x), color, 8.5, Math.max(2, lw * 0.8));
      }
      if (arrEnd && lastCh.length >= 2) {
        const end = lastCh[lastCh.length - 1];
        const ref = lastCh[Math.max(0, lastCh.length - 5)];
        drawChevronArrow(ctx, end.x, end.y, Math.atan2(end.y - ref.y, end.x - ref.x), color, 8.5, Math.max(2, lw * 0.8));
      }
    }

    if (finiteStart && Number.isFinite(domMin)) {
      const fy = fn(domMin);
      if (Number.isFinite(fy)) {
        const px = map.w2x(domMin), py = map.w2y(fy);
        if (px >= 6 && px <= W - 6 && py >= 6 && py <= H - 6) {
          ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = surfaceCol; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        }
      }
    }
    if (finiteEnd && Number.isFinite(domMax)) {
      const fy = fn(domMax);
      if (Number.isFinite(fy)) {
        const px = map.w2x(domMax), py = map.w2y(fy);
        if (px >= 6 && px <= W - 6 && py >= 6 && py <= H - 6) {
          ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = surfaceCol; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        }
      }
    }
  }

  function drawCurveTag(ctx, W, H, map, wx, wy, label, color, surfaceCol) {
    const px = map.w2x(wx), py = map.w2y(wy);
    ctx.save();
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(label).width + 10;
    const bh = 19;
    const bx = Math.max(6, Math.min(W - tw - 6, px - tw / 2));
    const by = Math.max(6, Math.min(H - bh - 6, py - bh / 2));
    ctx.fillStyle = surfaceCol;
    ctx.globalAlpha = 0.92;
    ctx.beginPath(); ctx.roundRect(bx, by, tw, bh, 5); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = color; ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.fillText(label, bx + tw / 2, by + 13.5);
    ctx.restore();
  }

  function drawSmartDotLabels(ctx, W, H, map, items, surfaceCol) {
    const screenPts = items
      .map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }))
      .filter(p => p.px >= -8 && p.px <= W + 8 && p.py >= -8 && p.py <= H + 8);

    screenPts.forEach(p => {
      ctx.save();
      ctx.fillStyle = p.color; ctx.strokeStyle = surfaceCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.px, p.py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    });

    const placed = [];
    const radii = [24, 38, 54, 72];
    const offs = [0, 0.55, -0.55, 1.1, -1.1, 1.7, -1.7, Math.PI];
    const bh = 20;

    ctx.save();
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    screenPts.forEach(p => {
      if (!p.label) return;
      const tw = ctx.measureText(p.label).width + 10;
      const prefAng = Number.isFinite(p.prefAng) ? p.prefAng : -Math.PI / 4;
      let chosen = null, bestScore = Infinity, foundZero = false;
      for (const r of radii) {
        for (const off of offs) {
          const ang = prefAng + off;
          const bx = Math.max(6, Math.min(W - tw - 6, p.px + Math.cos(ang) * r - tw / 2));
          const by = Math.max(6, Math.min(H - bh - 6, p.py + Math.sin(ang) * r - bh / 2));
          let ov = 0;
          for (const b of placed) {
            ov += Math.max(0, Math.min(bx + tw + 4, b.x + b.w) - Math.max(bx - 4, b.x))
              * Math.max(0, Math.min(by + bh + 4, b.y + b.h) - Math.max(by - 4, b.y));
          }
          for (const d of screenPts) {
            if (d.px >= bx - 8 && d.px <= bx + tw + 8 && d.py >= by - 8 && d.py <= by + bh + 8) ov += 400;
          }
          if (ov === 0) { chosen = { x: bx, y: by, w: tw, h: bh }; foundZero = true; break; }
          if (ov + r * 0.2 < bestScore) { bestScore = ov + r * 0.2; chosen = { x: bx, y: by, w: tw, h: bh }; }
        }
        if (foundZero) break;
      }
      if (!chosen) return;
      placed.push(chosen);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  // ── Aşama ve Slayt Gezinmesi ───────────────────────────────────
  function redrawActive() {
    if (st.stage === 0) drawDiscover();
    if (st.stage === 1 && st.stage1Slide === 0) drawQ1Bridge();
    if (st.stage === 1 && st.stage1Slide === 1) drawQ2Graph();
  }

  function updateSlides(redraw) {
    STAGE_SLIDES[1].forEach((s, i) => {
      const c = document.getElementById(s.cardId); if (c) c.hidden = i !== st.stage1Slide;
    });
    document.getElementById("stage1Counter").textContent = `${st.stage1Slide + 1} / 2`;
    document.getElementById("btnStage1Prev").textContent = st.stage1Slide === 0 ? "← 1. Aşamaya Dön" : "← Önceki Soru";
    document.getElementById("btnStage1Next").textContent = st.stage1Slide === 1 ? "3. Aşamaya Geç →" : "Sonraki Soru →";

    STAGE_SLIDES[2].forEach((s, i) => {
      const c = document.getElementById(s.cardId); if (c) c.hidden = i !== st.stage2Slide;
    });
    document.getElementById("stage2Counter").textContent = `${st.stage2Slide + 1} / 2`;
    document.getElementById("btnStage2Prev").textContent = st.stage2Slide === 0 ? "← 2. Aşamaya Dön" : "← Önceki Soru";
    const isLast = st.stage2Slide === 1;
    document.getElementById("btnStage2Next").hidden = isLast;
    document.getElementById("btnDone").className = isLast ? "btn-primary" : "btn-secondary";

    document.querySelectorAll(".q-slide-pill[data-stage-slide]").forEach(btn => {
      const [sIdx, iIdx] = btn.dataset.stageSlide.split(":").map(Number);
      const meta = STAGE_SLIDES[sIdx][iIdx];
      const active = (sIdx === 1 ? st.stage1Slide : st.stage2Slide) === iIdx;
      const done = st.solvedQs.has(meta.key);
      const err = !done && st.checkedErrQs.has(meta.key);
      btn.classList.toggle("active", active);
      btn.classList.toggle("done", done);
      btn.classList.toggle("err", err);
      btn.textContent = done ? `✓ ${meta.label}` : meta.label;
      if (active) btn.setAttribute("aria-current", "step"); else btn.removeAttribute("aria-current");
    });
    if (redraw) requestAnimationFrame(redrawActive);
  }

  function updateStageNav() {
    document.querySelectorAll(".stage-tab").forEach(btn => {
      const idx = Number(btn.dataset.stage);
      btn.classList.toggle("active", idx === st.stage);
      if (idx === 0) btn.classList.toggle("done", st.explored.size >= 2);
      if (idx === 1) btn.classList.toggle("done", st.solvedQs.has("q1") && st.solvedQs.has("q2"));
      if (idx === 2) btn.classList.toggle("done", st.solvedQs.has("q3") && st.solvedQs.has("q4"));
      if (idx === st.stage) btn.setAttribute("aria-current", "step"); else btn.removeAttribute("aria-current");
    });
    for (let i = 0; i < 3; i++) {
      const p = document.getElementById(`stagePanel_${i}`); if (p) p.hidden = i !== st.stage;
    }
    updateSlides(false);
    requestAnimationFrame(redrawActive);
  }

  function goToStage(idx) {
    clkSfx(); st.stage = idx; updateStageNav();
    const t = document.getElementById(`stageTitle_${idx}`);
    if (t) t.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
  }
  function goToSlide(sIdx, iIdx) {
    clkSfx();
    if (sIdx === 1) st.stage1Slide = iIdx;
    if (sIdx === 2) st.stage2Slide = iIdx;
    updateSlides(true);
  }

  // ── Aşama 1: Keşfet ────────────────────────────────────────────
  function renderDiscover() {
    const p = PAIRS[st.pairKey];
    const isGof = st.order === "gof";
    const inner = isGof ? p.f : p.g;
    const outer = isGof ? p.g : p.f;
    st.explored.add(`${st.pairKey}:${st.order}`);

    document.querySelectorAll("#pairGroup .pill-btn").forEach(b => {
      const a = b.dataset.pair === st.pairKey;
      b.classList.toggle("active", a); b.setAttribute("aria-pressed", String(a));
    });
    document.querySelectorAll("#orderGroup .pill-btn").forEach(b => {
      const a = b.dataset.order === st.order;
      b.classList.toggle("active", a); b.setAttribute("aria-pressed", String(a));
    });
    document.getElementById("orderFormulaNote").innerHTML = isGof ? p.gofFormulaHtml : p.fogFormulaHtml;

    const sl = document.getElementById("xSlider");
    sl.min = String(p.min); sl.max = String(p.max); sl.step = String(p.step); sl.value = String(st.x0);
    document.getElementById("xValPill").textContent = fmtNum(st.x0);

    document.getElementById("legInner").innerHTML = `<span class="math-nowrap">${inner.name}(x) = ${inner.html}</span>`;
    document.getElementById("legOuter").innerHTML = `<span class="math-nowrap">${outer.name}(x) = ${outer.html}</span>`;
    document.getElementById("legComp").innerHTML = `<span class="math-nowrap">(${outer.name} ∘ ${inner.name})(x)</span>`;

    const in1 = inner.inDom(st.x0);
    const u = in1 ? inner.fn(st.x0) : NaN;
    const in2 = in1 && Number.isFinite(u) && outer.inDom(u);
    const v = in2 ? outer.fn(u) : NaN;

    const strip = document.getElementById("pipelineStrip");
    strip.innerHTML = `
      <div class="pipe-node ${in1 ? "ok" : "err"}"><span class="pipe-k">Giriş</span><span class="pipe-v">x = ${fmtNum(st.x0)}</span></div>
      <span class="pipe-arrow" aria-hidden="true">→</span>
      <div class="pipe-node ${in1 ? "ok" : "err"}"><span class="pipe-k">${inner.name} (${inner.domText})</span><span class="pipe-v">${in1 ? `${inner.name}(${fmtNum(st.x0)}) = ${fmtNum(u)}` : "Tanım dışı"}</span></div>
      <span class="pipe-arrow" aria-hidden="true">→</span>
      <div class="pipe-node gate ${in2 ? "ok" : "err"}"><span class="pipe-k">${outer.name} Tanım Kümesi</span><span class="pipe-v">${!in1 ? "Görüntü yok" : (in2 ? `<span class="math-nowrap">${fmtNum(u)} ∈ ${outer.domText}</span>` : `<span class="math-nowrap">${fmtNum(u)} ∉ ${outer.domText}</span>`)}</span></div>
      <span class="pipe-arrow" aria-hidden="true">→</span>
      <div class="pipe-node ${in2 ? "ok" : "err"}"><span class="pipe-k">Bileşke Çıktı</span><span class="pipe-v">${in2 ? fmtNum(v) : "Tanımsız"}</span></div>
    `;

    const ban = document.getElementById("discStatus");
    if (!in1) {
      ban.className = "status-banner err";
      ban.innerHTML = `✕ <strong>Giriş değeri ${inner.name} fonksiyonunun tanım kümesinde değildir.</strong> <span class="math-nowrap">x = ${fmtNum(st.x0)}</span> sayısı <span class="math-nowrap">${inner.domText}</span> aralığında yer almadığından <span class="math-nowrap">(${outer.name} ∘ ${inner.name})(${fmtNum(st.x0)})</span> değeri tanımsızdır.`;
    } else if (!in2) {
      ban.className = "status-banner warn";
      ban.innerHTML = `! <strong>${inner.name} fonksiyonunun görüntüsü ${outer.name} fonksiyonunun tanım kümesinde değildir.</strong> <span class="math-nowrap">${inner.name}(${fmtNum(st.x0)}) = ${fmtNum(u)}</span> değeri <span class="math-nowrap">${outer.domText}</span> aralığında olmadığından <span class="math-nowrap">(${outer.name} ∘ ${inner.name})(${fmtNum(st.x0)})</span> değeri tanımsızdır.`;
    } else {
      ban.className = "status-banner ok";
      ban.innerHTML = `✓ <strong>Seçilen giriş değeri iki kademeden de geçer.</strong> <span class="math-nowrap">${inner.name}(${fmtNum(st.x0)}) = ${fmtNum(u)}</span> ve <span class="math-nowrap">${outer.name}(${fmtNum(u)}) = ${fmtNum(v)}</span> olduğundan <span class="math-nowrap">(${outer.name} ∘ ${inner.name})(${fmtNum(st.x0)}) = ${fmtNum(v)}</span> elde edilir.`;
    }
    drawDiscover();
    updateStageNav();
  }

  function drawDiscover() {
    const setup = setupCanvas(document.getElementById("discCanvas"), document.getElementById("discCanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    const p = PAIRS[st.pairKey];
    const isGof = st.order === "gof";
    const inner = isGof ? p.f : p.g;
    const outer = isGof ? p.g : p.f;
    const bounds = isGof ? p.gofBounds : p.fogBounds;
    const vw = isGof ? (p.gofView || p.view) : (p.fogView || p.view);
    const tags = isGof ? p.tagsGof : p.tagsFog;

    const map = makeMapper(W, H, vw[0], vw[1], vw[2], vw[3]);
    drawCoordBase(ctx, W, H, map, col);

    drawCurve(ctx, W, H, map, inner.fn, inner.domMin, inner.domMax, inner.finiteStart, inner.finiteEnd, col.f, 2.2, [6, 4], col.surface);
    drawCurve(ctx, W, H, map, outer.fn, outer.domMin, outer.domMax, outer.finiteStart, outer.finiteEnd, col.g, 2.2, [6, 4], col.surface);
    drawCurve(ctx, W, H, map, x => {
      if (!inner.inDom(x)) return NaN;
      const u = inner.fn(x);
      return Number.isFinite(u) && outer.inDom(u) ? outer.fn(u) : NaN;
    }, bounds[0], bounds[1], bounds[2], bounds[3], col.comp, 3.2, null, col.surface);

    if (tags) {
      drawCurveTag(ctx, W, H, map, tags.inner[0], tags.inner[1], inner.name, col.f, col.surface);
      drawCurveTag(ctx, W, H, map, tags.outer[0], tags.outer[1], outer.name, col.g, col.surface);
      drawCurveTag(ctx, W, H, map, tags.comp[0], tags.comp[1], `${outer.name} ∘ ${inner.name}`, col.comp, col.surface);
    }

    const dots = [];
    let dotVisible = false;
    if (inner.inDom(st.x0)) {
      const u = inner.fn(st.x0);
      if (Number.isFinite(u) && outer.inDom(u)) {
        const v = outer.fn(u);
        const px = map.w2x(st.x0), py = map.w2y(v);
        if (px >= 0 && px <= W && py >= 0 && py <= H) {
          dotVisible = true;
          dots.push({ wx: st.x0, wy: v, color: col.comp, label: fmtPair("", st.x0, v), prefAng: -Math.PI * 0.65 });
        }
      }
    }
    const legDotEl = document.getElementById("legDot");
    if (legDotEl) legDotEl.textContent = dotVisible ? "Seçili giriş noktası" : "Seçili giriş noktası (tanım/görünüm dışı)";
    if (dots.length) drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
  }

  document.querySelectorAll("#pairGroup .pill-btn").forEach(b => {
    b.onclick = () => {
      clkSfx(); st.pairKey = b.dataset.pair; st.x0 = PAIRS[st.pairKey].defX; renderDiscover();
    };
  });
  document.querySelectorAll("#orderGroup .pill-btn").forEach(b => {
    b.onclick = () => { clkSfx(); st.order = b.dataset.order; renderDiscover(); };
  });
  document.getElementById("xSlider").addEventListener("input", e => {
    st.x0 = Number(e.target.value); renderDiscover();
  });

  // ── Aşama 2: Soru 1 (Tablo + Eşleme Şeması) ────────────────────
  function renderQ1() {
    const host = document.getElementById("q1Rows");
    host.innerHTML = Q1_ROWS.map(row => {
      const picked = st.q1Sel[row.x];
      const cls = st.q1Checked ? (picked === row.correct ? "ok" : "err") : "";
      const btns = Q1_CHOICES.map(ch =>
        `<button type="button" class="opt-btn ${picked === ch ? "selected" : ""}" data-q1x="${row.x}" data-q1v="${ch}" aria-pressed="${picked === ch}">${ch}</button>`
      ).join("");
      return `<div class="step-row ${cls}"><div class="step-title">x = ${row.x} için (g ∘ f)(${row.x})</div><div class="step-pills">${btns}</div></div>`;
    }).join("");
    host.querySelectorAll("[data-q1x]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.q1Sel[Number(btn.dataset.q1x)] = btn.dataset.q1v;
        st.q1Checked = false;
        st.solvedQs.delete("q1"); st.checkedErrQs.delete("q1");
        document.getElementById("cardQ1").className = "q-card";
        document.getElementById("q1LegOk").textContent = "Tanımlı eşleme — kontrol sonrası";
        document.getElementById("q1LegErr").textContent = "Tanım dışı — kontrol sonrası";
        showFeedback("fbQ1", "", "");
        renderQ1(); updateStageNav();
      };
    });
    drawQ1Bridge();
  }

  function drawQ1Bridge() {
    const setup = setupCanvas(document.getElementById("q1Canvas"), document.getElementById("q1CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);

    const colsX = [W * 0.18, W * 0.5, W * 0.82];
    const titles = ["x (f tanım kümesi)", "f(x) (görüntü)", "g(f(x))"];
    ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    titles.forEach((t, i) => {
      ctx.fillStyle = i === 0 ? col.f : (i === 1 ? col.g : col.comp);
      ctx.fillText(t, colsX[i], 28);
    });

    const rowYs = Q1_ROWS.map((_, idx) => 68 + idx * ((H - 96) / 3));
    Q1_ROWS.forEach((r, i) => {
      const y = rowYs[i];
      const okDef = r.correct !== "Tanımsız";
      const lineCol = st.q1Checked ? (okDef ? col.comp : col.err) : col.grid;

      // Sol ok: x -> f(x)
      ctx.save(); ctx.strokeStyle = col.f; ctx.lineWidth = st.q1Checked ? 2.4 : 1.5;
      ctx.beginPath(); ctx.moveTo(colsX[0] + 20, y); ctx.lineTo(colsX[1] - 24, y); ctx.stroke();
      ctx.restore();

      // Sağ ok: f(x) -> g(f(x))
      ctx.save(); ctx.strokeStyle = lineCol; ctx.lineWidth = st.q1Checked ? 2.4 : 1.4;
      if (!okDef && st.q1Checked) ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(colsX[1] + 24, y); ctx.lineTo(colsX[2] - 28, y); ctx.stroke();
      ctx.restore();

      const drawPill = (px, py, txt, bdCol) => {
        ctx.save(); ctx.fillStyle = col.surface; ctx.strokeStyle = bdCol; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(px - 26, py - 14, 52, 28, 14); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col.axis; ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center"; ctx.fillText(txt, px, py + 4); ctx.restore();
      };
      drawPill(colsX[0], y, String(r.x), col.f);
      drawPill(colsX[1], y, String(r.mid), st.q1Checked ? (okDef ? col.g : col.err) : col.g);
      const outTxt = st.q1Checked ? (okDef ? r.correct : "×") : "?";
      drawPill(colsX[2], y, outTxt, st.q1Checked ? (okDef ? col.comp : col.err) : col.grid);
    });
  }

  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx(); st.q1Sel = { 1: null, 2: null, 4: null, 5: null }; st.q1Checked = false;
    st.solvedQs.delete("q1"); st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card";
    document.getElementById("q1LegOk").textContent = "Tanımlı eşleme — kontrol sonrası";
    document.getElementById("q1LegErr").textContent = "Tanım dışı — kontrol sonrası";
    showFeedback("fbQ1", "", ""); renderQ1(); updateStageNav();
  };
  document.getElementById("btnCheckQ1").onclick = () => {
    const missing = Q1_ROWS.filter(r => !st.q1Sel[r.x]).length;
    if (missing > 0) { errSfx(); showFeedback("fbQ1", "warn", "Lütfen dört x değeri için de bir seçim yapınız."); return; }
    st.q1Checked = true;
    document.getElementById("q1LegOk").textContent = "Tanımlı eşleme";
    document.getElementById("q1LegErr").textContent = "Tanım dışı";
    const okCount = Q1_ROWS.filter(r => st.q1Sel[r.x] === r.correct).length;
    if (okCount === 4) {
      okSfx(); st.solvedQs.add("q1"); st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card ok";
      showFeedback("fbQ1", "ok", "✓ Doğru. x = 1, 2 ve 4 değerleri iki tablodan da geçerek sırasıyla 5, 1 ve 3 sonuçlarını verir; f(5) = 10 değeri g tablosunda yer almadığından (g ∘ f)(5) tanımsızdır.");
    } else {
      errSfx(); st.solvedQs.delete("q1"); st.checkedErrQs.add("q1");
      document.getElementById("cardQ1").className = "q-card err";
      showFeedback("fbQ1", "err", `✕ 4 seçimden ${okCount} tanesi doğrudur. Kırmızı işaretli satırlarda f(x) görüntüsünün g tablosunda yer alıp almadığını yeniden kontrol ediniz.`);
    }
    renderQ1(); updateStageNav();
  };

  // ── Aşama 2: Soru 2 (Grafikten Bileşke Okuma) ──────────────────
  function renderQ2() {
    const host = document.getElementById("q2Steps");
    host.innerHTML = Q2_STEPS.map(s => {
      const picked = st.q2Sel[s.id];
      const cls = st.q2Checked ? (picked === s.correct ? "ok" : "err") : "";
      const btns = s.opts.map(v =>
        `<button type="button" class="opt-btn ${picked === v ? "selected" : ""}" data-q2s="${s.id}" data-q2v="${v}" aria-pressed="${picked === v}">${v}</button>`
      ).join("");
      return `<div class="step-row ${cls}"><div class="step-title">${s.title}</div><div class="step-pills">${btns}</div></div>`;
    }).join("");
    host.querySelectorAll("[data-q2s]").forEach(btn => {
      btn.onclick = () => {
        clkSfx(); st.q2Sel[btn.dataset.q2s] = btn.dataset.q2v;
        st.q2Checked = false; st.q2Correct = false;
        st.solvedQs.delete("q2"); st.checkedErrQs.delete("q2");
        document.getElementById("cardQ2").className = "q-card";
        document.getElementById("q2LegPath").textContent = "İzleme yolu — kontrol sonrası";
        showFeedback("fbQ2", "", ""); renderQ2(); updateStageNav();
      };
    });
    drawQ2Graph();
  }

  function drawQ2Graph() {
    const setup = setupCanvas(document.getElementById("q2Canvas"), document.getElementById("q2CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    const map = makeMapper(W, H, -1, 7, -1, 7);
    drawCoordBase(ctx, W, H, map, col);
    drawCurve(ctx, W, H, map, x => x + 2, -2, 8, false, false, col.f, 2.8, null, col.surface);
    drawCurve(ctx, W, H, map, x => 4 - 0.5 * x, -2, 8, false, false, col.g, 2.8, null, col.surface);

    const dots = [
      { wx: 2, wy: 4, color: col.f, label: "(2, 4)", prefAng: -Math.PI * 0.75 },
      { wx: 4, wy: 2, color: col.g, label: "(4, 2)", prefAng: Math.PI * 0.25 },
      { wx: 2, wy: 3, color: col.g, label: "(2, 3)", prefAng: -Math.PI * 0.15 },
      { wx: 0, wy: 2, color: col.f, label: "(0, 2)", prefAng: -Math.PI * 0.7 }
    ];
    if (st.q2Correct) {
      ctx.save(); ctx.strokeStyle = col.g; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(map.w2x(2), map.w2y(0)); ctx.lineTo(map.w2x(2), map.w2y(4));
      ctx.lineTo(map.w2x(4), map.w2y(4)); ctx.lineTo(map.w2x(4), map.w2y(2));
      ctx.stroke(); ctx.restore();
    }
    drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
  }

  document.getElementById("btnResetQ2").onclick = () => {
    clkSfx(); st.q2Sel = { s1: null, s2: null }; st.q2Checked = false; st.q2Correct = false;
    st.solvedQs.delete("q2"); st.checkedErrQs.delete("q2");
    document.getElementById("cardQ2").className = "q-card";
    document.getElementById("q2LegPath").textContent = "İzleme yolu — kontrol sonrası";
    showFeedback("fbQ2", "", ""); renderQ2(); updateStageNav();
  };
  document.getElementById("btnCheckQ2").onclick = () => {
    if (!st.q2Sel.s1 || !st.q2Sel.s2) { errSfx(); showFeedback("fbQ2", "warn", "Lütfen her iki adımda da bir değer seçiniz."); return; }
    st.q2Checked = true;
    const okCount = Q2_STEPS.filter(s => st.q2Sel[s.id] === s.correct).length;
    if (okCount === 2) {
      okSfx(); st.q2Correct = true; st.solvedQs.add("q2"); st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card ok";
      document.getElementById("q2LegPath").textContent = "2 → f(2)=4 → g(4)=2 izleme yolu";
      showFeedback("fbQ2", "ok", "✓ Doğru. f(2) = 4 ve g(4) = 2 olduğundan (g ∘ f)(2) = 2; g(4) = 2 ve f(2) = 4 olduğundan (f ∘ g)(4) = 4 elde edilir.");
    } else {
      errSfx(); st.q2Correct = false; st.solvedQs.delete("q2"); st.checkedErrQs.add("q2");
      document.getElementById("cardQ2").className = "q-card err";
      showFeedback("fbQ2", "err", `✕ 2 adımdan ${okCount} tanesi doğrudur. Kırmızı işaretli adımlarda önce ilk uygulanan fonksiyonun y değerini, sonra ikinci uygulanan fonksiyonun grafiğindeki karşılığını okuyunuz.`);
    }
    renderQ2(); updateStageNav();
  };

  // ── Aşama 3: Soru 3 ve Soru 4 ──────────────────────────────────
  const STAGE3 = [
    {
      key: "q3", sel: "q3Sel", opts: Q3_OPTIONS, host: "q3Options", correct: "o1",
      card: "cardQ3", fb: "fbQ3", check: "btnCheckQ3", reset: "btnResetQ3",
      okTxt: "✓ Doğru. f(g(x)) = 2(x² + 1) − 3 = 2x² − 1 ve g(f(x)) = (2x − 3)² + 1 = 4x² − 12x + 10 elde edilir. İki bileşke fonksiyon birbirine eşit değildir.",
      errTxt: "✕ Seçiminiz yanlıştır. (f ∘ g)(x) için f fonksiyonunda x yerine g(x) yazınız; (g ∘ f)(x) için ise (2x − 3)² tam kare açılımındaki ortanca terimi kontrol edip yeniden deneyiniz."
    },
    {
      key: "q4", sel: "q4Sel", opts: Q4_OPTIONS, host: "q4Options", correct: "o2",
      card: "cardQ4", fb: "fbQ4", check: "btnCheckQ4", reset: "btnResetQ4",
      okTxt: `✓ Doğru. <span class="math-nowrap">x ≥ 2</span> ve <span class="math-nowrap">${mathSqrt("<mi>x</mi><mo>−</mo><mn>2</mn>")} ≤ 3</span> eşitsizlikleri birlikte çözüldüğünde <span class="math-nowrap">x − 2 ≤ 9 ⇒ x ≤ 11</span> elde edilir; dolayısıyla <span class="math-nowrap">g ∘ f</span> fonksiyonunun tanım kümesi <span class="math-nowrap">[2, 11]</span> aralığıdır.`,
      errTxt: `✕ Seçiminiz yanlıştır. Öğrencinin yorumu yanlıştır; f(x) görüntüsünün g fonksiyonunun tanım kümesi olan <span class="math-nowrap">(−∞, 3]</span> aralığında kalması için <span class="math-nowrap">${mathSqrt("<mi>x</mi><mo>−</mo><mn>2</mn>")} ≤ 3</span> eşitsizliğini çözüp yanıtınızı yeniden değerlendiriniz.`
    }
  ];

  function renderStage3() {
    STAGE3.forEach(it => {
      const host = document.getElementById(it.host);
      host.innerHTML = it.opts.map(o =>
        `<button type="button" class="opt-btn ${st[it.sel] === o.id ? "selected" : ""}" data-opt="${o.id}" aria-pressed="${st[it.sel] === o.id}">${o.label}</button>`
      ).join("");
      host.querySelectorAll("[data-opt]").forEach(b => {
        b.onclick = () => {
          clkSfx(); st[it.sel] = b.dataset.opt;
          st.solvedQs.delete(it.key); st.checkedErrQs.delete(it.key);
          document.getElementById(it.card).className = "q-card";
          showFeedback(it.fb, "", ""); renderStage3(); updateStageNav();
        };
      });
    });
  }

  STAGE3.forEach(it => {
    document.getElementById(it.reset).onclick = () => {
      clkSfx(); st[it.sel] = null; st.solvedQs.delete(it.key); st.checkedErrQs.delete(it.key);
      document.getElementById(it.card).className = "q-card";
      showFeedback(it.fb, "", ""); renderStage3(); updateStageNav();
    };
    document.getElementById(it.check).onclick = () => {
      if (!st[it.sel]) { errSfx(); showFeedback(it.fb, "warn", "Lütfen bir seçenek işaretleyiniz."); return; }
      const ok = st[it.sel] === it.correct;
      document.getElementById(it.card).className = `q-card ${ok ? "ok" : "err"}`;
      showFeedback(it.fb, ok ? "ok" : "err", ok ? it.okTxt : it.errTxt);
      if (ok) { okSfx(); st.solvedQs.add(it.key); st.checkedErrQs.delete(it.key); }
      else { errSfx(); st.solvedQs.delete(it.key); st.checkedErrQs.add(it.key); }
      updateStageNav();
    };
  });

  // ── İpucu Butonları ────────────────────────────────────────────
  document.querySelectorAll(".hint-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      const box = document.getElementById(btn.dataset.hint);
      if (!box) return;
      const open = box.hidden; box.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "İpucunu Gizle" : "İpucu Göster";
    };
  });

  // ── Gezinme, Tema, Ses ve Modal Odak Tuzağı ────────────────────
  document.querySelectorAll(".stage-tab").forEach(b => { b.onclick = () => goToStage(Number(b.dataset.stage)); });
  document.querySelectorAll("[data-goto]").forEach(b => { b.onclick = () => goToStage(Number(b.dataset.goto)); });
  document.querySelectorAll(".q-slide-pill[data-stage-slide]").forEach(b => {
    b.onclick = () => { const [s, i] = b.dataset.stageSlide.split(":").map(Number); goToSlide(s, i); };
  });
  document.getElementById("btnStage1Prev").onclick = () => { if (st.stage1Slide > 0) goToSlide(1, 0); else goToStage(0); };
  document.getElementById("btnStage1Next").onclick = () => { if (st.stage1Slide === 0) goToSlide(1, 1); else goToStage(2); };
  document.getElementById("btnStage2Prev").onclick = () => { if (st.stage2Slide > 0) goToSlide(2, 0); else goToStage(1); };
  document.getElementById("btnStage2Next").onclick = () => { if (st.stage2Slide === 0) goToSlide(2, 1); };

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
    if (redraw) redrawActive();
  }
  if (darkMql) {
    const fn = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", fn);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(fn);
  }
  themeBtns.forEach(b => { b.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light", true); }; });
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null, lastTrigger = null;

  const getFocusable = m => Array.from(m.querySelectorAll('button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  function openModal(m, focusEl, trig) { lastTrigger = trig || null; activeModal = m; m.hidden = false; if (focusEl && focusEl.focus) focusEl.focus(); }
  function closeModal(m, fb) { m.hidden = true; const t = fb || lastTrigger; if (activeModal === m) { activeModal = null; lastTrigger = null; } if (t && t.focus) t.focus(); }

  document.getElementById("btnHelp").onclick = () => { clkSfx(); openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp")); };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  document.getElementById("btnStart").onclick = () => { clkSfx(); st.started = true; closeModal(introModal, document.querySelector(".stage-tab")); requestAnimationFrame(drawDiscover); };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const solved = st.solvedQs.size;
    document.getElementById("doneText").textContent = solved === 4
      ? "4 sorunun tamamını doğru tamamladınız. Tebrikler!"
      : `4 sorudan ${solved} tanesini doğru tamamladınız. Dilerseniz pencereyi kapatıp kalan soruları da inceleyebilirsiniz.`;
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
      else if (!introModal.hidden && st.started) closeModal(introModal, document.querySelector(".stage-tab"));
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(redrawActive);
    ["discCanvasWrap", "q1CanvasWrap", "q2CanvasWrap"].forEach(id => { const el = document.getElementById(id); if (el) ro.observe(el); });
  }
  window.addEventListener("resize", redrawActive);

  applyTheme("light", false);
  renderDiscover();
  renderQ1();
  renderQ2();
  renderStage3();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
