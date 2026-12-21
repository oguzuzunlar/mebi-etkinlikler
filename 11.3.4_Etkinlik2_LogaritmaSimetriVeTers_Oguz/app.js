(function () {
  "use strict";

  const mathFrac = (n, d) =>
    `<math><mfrac linethickness="1.6px"><mrow>${n}</mrow><mrow>${d}</mrow></mfrac></math>`;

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

  // ── Aşama 1: Keşfet Laboratuvarı Verileri ──────────────────────
  const BASES = {
    third: {
      a: 1 / 3,
      region: "dec",
      expHtml: `g(x) = (${mathFrac("<mn>1</mn>", "<mn>3</mn>")})<sup>x</sup>`,
      logHtml: `f(x) = log<sub>${mathFrac("<mn>1</mn>", "<mn>3</mn>")}</sub>x`,
      shortExp: `(${mathFrac("<mn>1</mn>", "<mn>3</mn>")})<sup>x</sup>`,
      shortLog: `log<sub>${mathFrac("<mn>1</mn>", "<mn>3</mn>")}</sub>x`,
      isNat: false,
      trend: "Azalan"
    },
    half: {
      a: 0.5,
      region: "dec",
      expHtml: `g(x) = (${mathFrac("<mn>1</mn>", "<mn>2</mn>")})<sup>x</sup>`,
      logHtml: `f(x) = log<sub>${mathFrac("<mn>1</mn>", "<mn>2</mn>")}</sub>x`,
      shortExp: `(${mathFrac("<mn>1</mn>", "<mn>2</mn>")})<sup>x</sup>`,
      shortLog: `log<sub>${mathFrac("<mn>1</mn>", "<mn>2</mn>")}</sub>x`,
      isNat: false,
      trend: "Azalan"
    },
    two: {
      a: 2,
      region: "inc",
      expHtml: "g(x) = 2<sup>x</sup>",
      logHtml: "f(x) = log<sub>2</sub>x",
      shortExp: "2ˣ",
      shortLog: "log₂x",
      isNat: false,
      trend: "Artan"
    },
    e: {
      a: Math.E,
      region: "inc",
      expHtml: "g(x) = e<sup>x</sup>",
      logHtml: "f(x) = ln x",
      shortExp: "eˣ",
      shortLog: "ln x",
      isNat: true,
      trend: "Artan"
    },
    three: {
      a: 3,
      region: "inc",
      expHtml: "g(x) = 3<sup>x</sup>",
      logHtml: "f(x) = log<sub>3</sub>x",
      shortExp: "3ˣ",
      shortLog: "log₃x",
      isNat: false,
      trend: "Artan"
    }
  };

  // ── Aşama 2: Soru 1 (Adım Adım Ters Kurma) ────────────────────
  const Q1_STEPS = [
    {
      id: "s1",
      title: "1. Adım: y = 3 · 2<sup>x</sup> − 1 eşitliğinde 2<sup>x</sup> ifadesini yalnız bırakınız.",
      correct: "s1a",
      options: [
        { id: "s1a", label: `2<sup>x</sup> = ${mathFrac("<mi>y</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")}` },
        { id: "s1b", label: `2<sup>x</sup> = ${mathFrac("<mi>y</mi><mo>−</mo><mn>1</mn>", "<mn>3</mn>")}` },
        { id: "s1c", label: "2<sup>x</sup> = 3y + 1" }
      ]
    },
    {
      id: "s2",
      title: "2. Adım: a<sup>c</sup> = b ⇔ c = log<sub>a</sub>b dönüşümünü uygulayınız.",
      correct: "s2b",
      options: [
        { id: "s2a", label: `x = log<sub>3</sub>(${mathFrac("<mi>y</mi><mo>+</mo><mn>1</mn>", "<mn>2</mn>")})` },
        { id: "s2b", label: `x = log<sub>2</sub>(${mathFrac("<mi>y</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")})` },
        { id: "s2c", label: "x = log<sub>2</sub>(3y + 1)" }
      ]
    },
    {
      id: "s3",
      stack: true,
      title: "3. Adım: Tanım ve görüntü kümesiyle p<sup>−1</sup> fonksiyonunu yazınız.",
      correct: "s3c",
      options: [
        { id: "s3a", label: `p<sup>−1</sup>: ℝ → (−1, ∞), p<sup>−1</sup>(x) = log<sub>2</sub>(${mathFrac("<mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")})` },
        { id: "s3b", label: `p<sup>−1</sup>: (−1, ∞) → ℝ, p<sup>−1</sup>(x) = log<sub>2</sub>(${mathFrac("<mi>x</mi><mo>−</mo><mn>1</mn>", "<mn>3</mn>")})` },
        { id: "s3c", label: `p<sup>−1</sup>: (−1, ∞) → ℝ, p<sup>−1</sup>(x) = log<sub>2</sub>(${mathFrac("<mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")})` }
      ]
    }
  ];

  // ── Aşama 2: Soru 2 (Tıkla-Eşleştir) ───────────────────────────
  const Q2_SLOTS = [
    {
      id: "g",
      labelHtml: "g: ℝ → (1, ∞), g(x) = e<sup>x</sup> + 1",
      shortHtml: "g(x) = e<sup>x</sup> + 1",
      correct: "inv_g",
      evalExp: x => Math.exp(x) + 1
    },
    {
      id: "m",
      labelHtml: "m: ℝ → ℝ<sup>+</sup>, m(x) = 2<sup>x + 1</sup>",
      shortHtml: "m(x) = 2<sup>x + 1</sup>",
      correct: "inv_m",
      evalExp: x => Math.pow(2, x + 1)
    },
    {
      id: "n",
      labelHtml: `n: ℝ → ℝ<sup>+</sup>, n(x) = 5 · (${mathFrac("<mn>1</mn>", "<mn>3</mn>")})<sup>x</sup>`,
      shortHtml: `n(x) = 5 · (${mathFrac("<mn>1</mn>", "<mn>3</mn>")})<sup>x</sup>`,
      correct: "inv_n",
      evalExp: x => 5 * Math.pow(1 / 3, x)
    }
  ];

  // Kartlarda fonksiyon harfi (g⁻¹, m⁻¹, n⁻¹) verilmez — sıra da karışık tutulur
  const Q2_BANK = [
    {
      id: "inv_m",
      labelHtml: "ℝ<sup>+</sup> → ℝ, log<sub>2</sub>x − 1",
      evalInv: x => (x > 0 ? Math.log2(x) - 1 : NaN),
      evalXofY: y => Math.pow(2, y + 1)
    },
    {
      id: "inv_d",
      labelHtml: "(−1, ∞) → ℝ, log<sub>2</sub>(x + 1)",
      evalInv: x => (x > -1 ? Math.log2(x + 1) : NaN),
      evalXofY: y => Math.pow(2, y) - 1
    },
    {
      id: "inv_n",
      labelHtml: `ℝ<sup>+</sup> → ℝ, log<sub>${mathFrac("<mn>1</mn>", "<mn>3</mn>")}</sub>(${mathFrac("<mi>x</mi>", "<mn>5</mn>")})`,
      evalInv: x => (x > 0 ? Math.log(x / 5) / Math.log(1 / 3) : NaN),
      evalXofY: y => 5 * Math.pow(1 / 3, y)
    },
    {
      id: "inv_g",
      labelHtml: "(1, ∞) → ℝ, ln(x − 1)",
      evalInv: x => (x > 1 ? Math.log(x - 1) : NaN),
      evalXofY: y => Math.exp(y) + 1
    }
  ];

  // ── Aşama 3: Soru 3–5 Seçenekleri ──────────────────────────────
  const Q3_OPTIONS = [
    { id: "o1", label: "f fonksiyonu doğal logaritmik referans fonksiyondur." },
    { id: "o2", label: "g fonksiyonu (0, ∞) aralığında azalandır." },
    { id: "o3", label: "f ve g fonksiyonlarının grafikleri y = x doğrusuna göre birbirinin simetriğidir." },
    { id: "o4", label: "f(x) = ln x fonksiyonu (0, ∞) aralığında artandır." }
  ];

  const Q4_OPTIONS = [
    { id: "o1", label: "h: (1, ∞) → ℝ, h(x) = log<sub>3</sub>(x − 1)" },
    { id: "o2", label: "h: (−1, ∞) → ℝ, h(x) = log<sub>3</sub>(x + 1)" },
    { id: "o3", label: "h: (1, ∞) → ℝ, h(x) = log<sub>3</sub>x − 1" },
    { id: "o4", label: "h: ℝ → (1, ∞), h(x) = log<sub>3</sub>(x − 1)" }
  ];

  const Q5_OPTIONS = [
    { id: "o1", label: `Hata 2. adımda yapılmıştır; doğru cebirsel temsil f<sup>−1</sup>(x) = ${mathFrac("<msub><mi>log</mi><mn>2</mn></msub><mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>4</mn>")} olur.` },
    { id: "o2", label: `Hata 3. adımda yapılmıştır; doğru cebirsel temsil f<sup>−1</sup>(x) = ${mathFrac("<msub><mi>log</mi><mn>2</mn></msub><mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>4</mn>")} olur.` },
    { id: "o3", label: `Hata 4. adımda yapılmıştır; doğru cebirsel temsil f<sup>−1</sup>(x) = 4 · (log<sub>2</sub>x − 1) olur.` },
    { id: "o4", label: `Çözümde hata yoktur; f<sup>−1</sup>(x) = ${mathFrac("<msub><mi>log</mi><mn>2</mn></msub><mi>x</mi><mo>−</mo><mn>1</mn>", "<mn>4</mn>")} cebirsel temsili doğrudur.` }
  ];

  const STAGE_SLIDES = {
    1: [
      { cardId: "cardQ1", key: "q1", label: "Soru 1" },
      { cardId: "cardQ2", key: "q2", label: "Soru 2" }
    ],
    2: [
      { cardId: "cardQ3", key: "q3", label: "Soru 3" },
      { cardId: "cardQ4", key: "q4", label: "Soru 4" },
      { cardId: "cardQ5", key: "q5", label: "Soru 5" }
    ]
  };

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    stage: 0,
    stage1Slide: 0,
    stage2Slide: 0,
    theme: "light",
    sound: true,
    started: false,
    discBase: "two",
    x0: 1,
    exploredRegions: new Set(["inc"]),
    q1Sel: { s1: null, s2: null, s3: null },
    q1Checked: false,
    q1Correct: false,
    q2ActiveSlot: "g",
    q2Pairs: { g: null, m: null, n: null },
    q2Checked: false,
    q2Correct: false,
    q3Sel: null,
    q4Sel: null,
    q5Sel: null,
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
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + (d || 0.09));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const errSfx = () => beep(220, 0.14, "sawtooth");
  const clkSfx = () => beep(420, 0.04, "sine");

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function showFeedback(id, cls, html) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!html) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.className = `item-feedback ${cls}`;
    el.innerHTML = html;
  }

  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      exp: cs.getPropertyValue("--col-exp").trim() || "#285CD1",
      inv: cs.getPropertyValue("--col-inv").trim() || "#EA580C",
      sym: cs.getPropertyValue("--col-sym").trim() || "#7C3AED",
      range: cs.getPropertyValue("--col-range").trim() || "#096D60",
      uncov: cs.getPropertyValue("--col-uncov").trim() || "#BE123C",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#526180",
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
    const sx = W / (xMaxW - xMinW);
    const sy = H / (yMaxW - yMinW);
    const scale = Math.min(sx, sy);
    const cx = (xMinW + xMaxW) / 2;
    const cy = (yMinW + yMaxW) / 2;
    return {
      scale,
      w2x: x => W / 2 + (x - cx) * scale,
      w2y: y => H / 2 - (y - cy) * scale,
      x2w: px => cx + (px - W / 2) / scale,
      y2w: py => cy - (py - H / 2) / scale
    };
  }

  function drawCoordBase(ctx, W, H, map, col) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = map.x2w(0), xMax = map.x2w(W);
    const yMin = map.y2w(H), yMax = map.y2w(0);

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin); x <= Math.ceil(xMax); x++) {
      const sx = Math.round(map.w2x(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin); y <= Math.ceil(yMax); y++) {
      const sy = Math.round(map.w2y(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    const ox = map.w2x(0), oy = map.w2y(0);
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
      ctx.closePath();
      ctx.fill();
    };
    head(W - 8, oy, 0);
    head(8, oy, Math.PI);
    head(ox, 8, -Math.PI / 2);
    head(ox, H - 8, Math.PI / 2);

    ctx.fillStyle = col.axis;
    ctx.font = "800 13.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("x", W - 22, oy - 10);
    ctx.fillText("y", ox + 10, 20);

    ctx.fillStyle = col.muted;
    ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      if (x === 0) continue;
      const sx = map.w2x(x);
      if (sx > 22 && sx < W - 22) ctx.fillText(String(x).replace("-", "−"), sx, oy + 15);
    }
    ctx.textAlign = "right";
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      if (y === 0) continue;
      const sy = map.w2y(y);
      if (sy > 22 && sy < H - 20) ctx.fillText(String(y).replace("-", "−"), ox - 7, sy + 4);
    }
    ctx.fillText("O", ox - 6, oy + 15);
    ctx.textAlign = "left";
  }

  function drawChevronArrow(ctx, x, y, ang, color, size, lw) {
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
      if (p[i] === 0) {
        if (q[i] < 0) return null;
      } else {
        const t = q[i] / p[i];
        if (p[i] < 0) {
          if (t > t1) return null;
          if (t > t0) t0 = t;
        } else {
          if (t < t0) return null;
          if (t < t1) t1 = t;
        }
      }
    }
    return { x0: x0 + t0 * dx, y0: y0 + t0 * dy, x1: x0 + t1 * dx, y1: y0 + t1 * dy };
  }

  function drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, arrowStart, arrowEnd) {
    const minX = 7, minY = 7, maxX = W - 7, maxY = H - 7;
    const chains = [];
    let cur = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (!a || !b) { cur = null; continue; }
      const seg = clipSegToBox(a.x, a.y, b.x, b.y, minX, minY, maxX, maxY);
      if (!seg) { cur = null; continue; }
      if (!cur || Math.hypot(cur[cur.length - 1].x - seg.x0, cur[cur.length - 1].y - seg.y0) > 1.5) {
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
      ctx.beginPath();
      ctx.moveTo(ch[0].x, ch[0].y);
      for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y);
      ctx.stroke();
    }
    ctx.restore();

    const arrowSize = 8.5;
    const arrowLw = Math.max(2, lw * 0.85);
    for (const ch of chains) {
      let totalLen = 0;
      for (let i = 1; i < ch.length; i++) totalLen += Math.hypot(ch[i].x - ch[i - 1].x, ch[i].y - ch[i - 1].y);
      if (totalLen < 18) continue;
      if (arrowStart) {
        let ref = ch[ch.length - 1];
        for (let i = 1; i < ch.length; i++) {
          if (Math.hypot(ch[i].x - ch[0].x, ch[i].y - ch[0].y) >= 8) { ref = ch[i]; break; }
        }
        drawChevronArrow(ctx, ch[0].x, ch[0].y, Math.atan2(ch[0].y - ref.y, ch[0].x - ref.x), color, arrowSize, arrowLw);
      }
      if (arrowEnd) {
        const last = ch[ch.length - 1];
        let ref = ch[0];
        for (let i = ch.length - 2; i >= 0; i--) {
          if (Math.hypot(last.x - ch[i].x, last.y - ch[i].y) >= 8) { ref = ch[i]; break; }
        }
        drawChevronArrow(ctx, last.x, last.y, Math.atan2(last.y - ref.y, last.x - ref.x), color, arrowSize, arrowLw);
      }
    }
  }

  function drawLineYeqX(ctx, W, H, map, col) {
    drawClippedPolylineWithArrows(
      ctx,
      [{ x: map.w2x(-100), y: map.w2y(-100) }, { x: map.w2x(100), y: map.w2y(100) }],
      W, H, col.sym, 2, [7, 5], true, true
    );
  }

  function drawCurveYofX(ctx, W, H, map, fn, color, lw, dash) {
    const xMin = map.x2w(0) - 0.5, xMax = map.x2w(W) + 0.5;
    const pts = [];
    for (let i = 0; i <= 400; i++) {
      const x = xMin + (i / 400) * (xMax - xMin);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) >= 1e6) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, true, true);
  }

  function drawCurveXofY(ctx, W, H, map, fnYtoX, color, lw, dash) {
    const yMin = map.y2w(H) - 0.5, yMax = map.y2w(0) + 0.5;
    const pts = [];
    for (let i = 0; i <= 400; i++) {
      const y = yMin + (i / 400) * (yMax - yMin);
      const x = fnYtoX(y);
      if (!Number.isFinite(x) || Math.abs(x) >= 1e6) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, true, true);
  }

  function drawSmartDotLabels(ctx, W, H, map, items, surfaceCol) {
    const screenPts = items
      .map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }))
      .filter(p => p.px >= -10 && p.px <= W + 10 && p.py >= -10 && p.py <= H + 10);

    // Önce noktaları çiz (etiketler noktaların üstünde kalsın, noktaları örtmesin)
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
            if (d.px >= bx - 9 && d.px <= bx + tw + 9 && d.py >= by - 9 && d.py <= by + bh + 9) {
              overlap += 400;
            }
          }
          if (overlap === 0) {
            chosen = { x: bx, y: by, w: tw, h: bh };
            foundZero = true;
            break;
          }
          const score = overlap + r * 0.25;
          if (score < bestScore) {
            bestScore = score;
            chosen = { x: bx, y: by, w: tw, h: bh };
          }
        }
        if (foundZero) break;
      }

      if (!chosen) return;
      placed.push(chosen);

      // Etiket noktadan uzaklaştıysa ince kılavuz çizgisi çiz
      const nx = Math.max(chosen.x, Math.min(p.px, chosen.x + chosen.w));
      const ny = Math.max(chosen.y, Math.min(p.py, chosen.y + chosen.h));
      if (Math.hypot(nx - p.px, ny - p.py) > 8) {
        ctx.save();
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(nx, ny); ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  function drawDotLabel(ctx, W, H, map, wx, wy, color, label, dx, dy, surfaceCol) {
    const px = map.w2x(wx), py = map.w2y(wy);
    if (px < -10 || px > W + 10 || py < -10 || py > H + 10) return;
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = surfaceCol;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(px, py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (label) {
      ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
      const tw = ctx.measureText(label).width + 10;
      const bx = Math.max(6, Math.min(W - tw - 6, px + dx));
      const by = Math.max(6, Math.min(H - 22, py + dy));
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.roundRect(bx, by, tw, 20, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(label, bx + 5, by + 14);
    }
    ctx.restore();
  }

  // ── Aşama ve Slayt Navigasyonu ─────────────────────────────────
  function redrawActiveCanvases() {
    if (st.stage === 0) drawDiscover();
    if (st.stage === 1 && st.stage1Slide === 0) drawQ1();
    if (st.stage === 1 && st.stage1Slide === 1) drawQ2();
    if (st.stage === 2 && st.stage2Slide === 0) drawQ3();
    if (st.stage === 2 && st.stage2Slide === 1) drawQ4();
  }

  function updateSlides(redraw) {
    STAGE_SLIDES[1].forEach((s, i) => {
      const card = document.getElementById(s.cardId);
      if (card) card.hidden = i !== st.stage1Slide;
    });
    const c1 = document.getElementById("stage1Counter");
    if (c1) c1.textContent = `${st.stage1Slide + 1} / ${STAGE_SLIDES[1].length}`;
    const b1Prev = document.getElementById("btnStage1Prev");
    if (b1Prev) b1Prev.textContent = st.stage1Slide === 0 ? "← 1. Aşamaya Dön" : "← Önceki Soru";
    const b1Next = document.getElementById("btnStage1Next");
    if (b1Next) b1Next.textContent = st.stage1Slide === STAGE_SLIDES[1].length - 1 ? "3. Aşamaya Geç →" : "Sonraki Soru →";

    STAGE_SLIDES[2].forEach((s, i) => {
      const card = document.getElementById(s.cardId);
      if (card) card.hidden = i !== st.stage2Slide;
    });
    const c2 = document.getElementById("stage2Counter");
    if (c2) c2.textContent = `${st.stage2Slide + 1} / ${STAGE_SLIDES[2].length}`;
    const b2Prev = document.getElementById("btnStage2Prev");
    if (b2Prev) b2Prev.textContent = st.stage2Slide === 0 ? "← 2. Aşamaya Dön" : "← Önceki Soru";
    const isLastS2 = st.stage2Slide === STAGE_SLIDES[2].length - 1;
    const b2Next = document.getElementById("btnStage2Next");
    if (b2Next) b2Next.hidden = isLastS2;
    const btnDoneEl = document.getElementById("btnDone");
    if (btnDoneEl) btnDoneEl.className = isLastS2 ? "btn-primary" : "btn-secondary";

    document.querySelectorAll(".q-slide-pill[data-stage-slide]").forEach(btn => {
      const [stageStr, slideStr] = btn.dataset.stageSlide.split(":");
      const sIdx = Number(stageStr);
      const iIdx = Number(slideStr);
      const meta = STAGE_SLIDES[sIdx] && STAGE_SLIDES[sIdx][iIdx];
      if (!meta) return;
      const isActive = (sIdx === 1 ? st.stage1Slide : st.stage2Slide) === iIdx;
      const isDone = st.solvedQs.has(meta.key);
      const isErr = !isDone && st.checkedErrQs.has(meta.key);
      btn.classList.toggle("active", isActive);
      btn.classList.toggle("done", isDone);
      btn.classList.toggle("err", isErr);
      btn.textContent = isDone ? `✓ ${meta.label}` : meta.label;
      if (isActive) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });

    if (redraw) requestAnimationFrame(redrawActiveCanvases);
  }

  function goToSlide(stageIdx, slideIdx) {
    const list = STAGE_SLIDES[stageIdx];
    if (!list || slideIdx < 0 || slideIdx >= list.length) return;
    clkSfx();
    if (stageIdx === 1) st.stage1Slide = slideIdx;
    if (stageIdx === 2) st.stage2Slide = slideIdx;
    updateSlides(true);
    const bar = document.querySelector(`#stagePanel_${stageIdx} .q-slide-bar`);
    if (bar) bar.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
  }

  function updateStageNav() {
    document.querySelectorAll(".stage-tab").forEach(btn => {
      const idx = Number(btn.dataset.stage);
      btn.classList.toggle("active", idx === st.stage);
      if (idx === 0) btn.classList.toggle("done", st.exploredRegions.has("inc") && st.exploredRegions.has("dec"));
      if (idx === 1) btn.classList.toggle("done", st.solvedQs.has("q1") && st.solvedQs.has("q2"));
      if (idx === 2) btn.classList.toggle("done", st.solvedQs.has("q3") && st.solvedQs.has("q4") && st.solvedQs.has("q5"));
      if (idx === st.stage) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    for (let i = 0; i < 3; i++) {
      const p = document.getElementById(`stagePanel_${i}`);
      if (p) p.hidden = i !== st.stage;
    }
    updateSlides(false);
    requestAnimationFrame(redrawActiveCanvases);
  }

  function goToStage(idx) {
    clkSfx();
    st.stage = idx;
    updateStageNav();
    const t = document.getElementById(`stageTitle_${idx}`);
    if (t) t.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
  }

  // ── Aşama 1: Keşfet Laboratuvarı ───────────────────────────────
  function renderDiscover() {
    const b = BASES[st.discBase];
    st.exploredRegions.add(b.region);

    document.querySelectorAll("#baseGroup .pill-btn").forEach(btn => {
      const active = btn.dataset.base === st.discBase;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.getElementById("x0Val").textContent = fmtNum(st.x0);
    document.getElementById("discLegExp").innerHTML = b.expHtml;
    document.getElementById("discLegLog").innerHTML = b.logHtml;

    const y0 = Math.pow(b.a, st.x0);
    document.getElementById("discCompareBody").innerHTML = `
      <tr>
        <td class="fn-exp">${b.shortExp}</td>
        <td>ℝ → ℝ<sup>+</sup></td>
        <td>${fmtPair("P", st.x0, y0)}</td>
        <td>${b.trend}</td>
      </tr>
      <tr>
        <td class="fn-inv">${b.shortLog}</td>
        <td>ℝ<sup>+</sup> → ℝ</td>
        <td>${fmtPair("P′", y0, st.x0)}</td>
        <td>${b.trend}</td>
      </tr>
    `;

    const banner = document.getElementById("discoverStatus");
    if (b.a > 1) {
      banner.className = "status-banner ok";
      const natNote = b.isNat ? " a = e olduğundan f(x) = ln x doğal logaritmik referans fonksiyondur." : "";
      banner.innerHTML = `✓ <strong>a &gt; 1:</strong> ${b.expHtml} artan üstel referans fonksiyondur; tersi olan ${b.logHtml} ise artan logaritmik referans fonksiyondur.${natNote} Bu iki fonksiyonun grafikleri <span class="math-nowrap">y = x</span> doğrusuna göre simetriktir.`;
    } else {
      banner.className = "status-banner info";
      banner.innerHTML = `✓ <strong>0 &lt; a &lt; 1:</strong> ${b.expHtml} azalan üstel referans fonksiyondur; tersi olan ${b.logHtml} ise azalan logaritmik referans fonksiyondur. Bu iki fonksiyonun grafikleri <span class="math-nowrap">y = x</span> doğrusuna göre simetriktir.`;
    }

    drawDiscover();
    updateStageNav();
  }

  function drawDiscover() {
    const setup = setupCanvas(document.getElementById("discoverCanvas"), document.getElementById("discoverCanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -3.5, 6.5, -3.5, 6.5);
    drawCoordBase(ctx, W, H, map, col);
    drawLineYeqX(ctx, W, H, map, col);

    const b = BASES[st.discBase];

    drawCurveYofX(ctx, W, H, map, x => Math.pow(b.a, x), col.exp, 3);
    drawCurveXofY(ctx, W, H, map, y => Math.pow(b.a, y), col.inv, 3, null);

    // İnceleme noktası P(x0, y0) ve simetriği P'(y0, x0)
    const x0 = st.x0;
    const y0 = Math.pow(b.a, x0);
    const sameAsAxisPts = Math.abs(x0) <= 0.01 && Math.abs(y0 - 1) <= 0.01;
    const labelItems = sameAsAxisPts
      ? [
          { wx: 0, wy: 1, color: col.exp, label: "P(0, 1)", prefAng: -Math.PI * 0.8 },
          { wx: 1, wy: 0, color: col.inv, label: "P′(1, 0)", prefAng: Math.PI * 0.35 }
        ]
      : [
          { wx: 0, wy: 1, color: col.exp, label: "(0, 1)", prefAng: -Math.PI * 0.88 },
          { wx: 1, wy: 0, color: col.inv, label: "(1, 0)", prefAng: Math.PI * 0.45 },
          { wx: x0, wy: y0, color: col.exp, label: fmtPair("P", x0, y0), prefAng: y0 >= x0 ? -Math.PI * 0.72 : -Math.PI * 0.1 },
          { wx: y0, wy: x0, color: col.inv, label: fmtPair("P′", y0, x0), prefAng: x0 >= y0 ? -Math.PI * 0.32 : Math.PI * 0.25 }
        ];

    ctx.save();
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(map.w2x(x0), map.w2y(y0));
    ctx.lineTo(map.w2x(y0), map.w2y(x0));
    ctx.stroke();
    ctx.restore();

    drawSmartDotLabels(ctx, W, H, map, labelItems, col.surface);
  }

  document.querySelectorAll("#baseGroup .pill-btn").forEach(btn => {
    btn.onclick = () => { clkSfx(); st.discBase = btn.dataset.base; renderDiscover(); };
  });
  document.getElementById("x0Range").addEventListener("input", e => {
    st.x0 = Number(e.target.value);
    renderDiscover();
  });

  // ── Aşama 2: Soru 1 (Adım Adım Ters Fonksiyon Kurma) ────────────
  function renderQ1() {
    const host = document.getElementById("q1Steps");
    host.innerHTML = Q1_STEPS.map(step => {
      const picked = st.q1Sel[step.id];
      const cls = st.q1Checked ? (picked === step.correct ? "ok" : "err") : "";
      const opts = step.options.map(o => `
        <button type="button" class="opt-btn ${picked === o.id ? "selected" : ""}" data-step="${step.id}" data-opt="${o.id}" aria-pressed="${picked === o.id}">${o.label}</button>
      `).join("");
      return `
        <div class="step-row ${cls}">
          <div class="step-title">${step.title}</div>
          <div class="step-pills ${step.stack ? "stack" : ""}">${opts}</div>
        </div>
      `;
    }).join("");
    host.querySelectorAll("[data-step]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.q1Sel[btn.dataset.step] = btn.dataset.opt;
        st.q1Checked = false;
        st.q1Correct = false;
        st.solvedQs.delete("q1");
        st.checkedErrQs.delete("q1");
        document.getElementById("cardQ1").className = "q-card";
        document.getElementById("q1LegInv").innerHTML = "p<sup>−1</sup>(x) — kontrol sonrası";
        showFeedback("fbQ1", "", "");
        renderQ1();
        updateStageNav();
      };
    });
    drawQ1();
  }

  function drawQ1() {
    const setup = setupCanvas(document.getElementById("q1Canvas"), document.getElementById("q1CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -3, 6.5, -3, 6.5);
    drawCoordBase(ctx, W, H, map, col);
    drawLineYeqX(ctx, W, H, map, col);

    // y = -1 doğrusu
    const yNeg1 = map.w2y(-1);
    ctx.save();
    ctx.strokeStyle = col.muted;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(0, yNeg1); ctx.lineTo(W, yNeg1); ctx.stroke();
    ctx.restore();

    drawCurveYofX(ctx, W, H, map, x => 3 * Math.pow(2, x) - 1, col.exp, 3);
    const q1Pts = [
      { wx: 0, wy: 2, color: col.exp, label: "(0, 2)", prefAng: -Math.PI * 0.85 },
      { wx: 1, wy: 5, color: col.exp, label: "(1, 5)", prefAng: -Math.PI * 0.85 }
    ];

    if (st.q1Correct) {
      const xNeg1 = map.w2x(-1);
      ctx.save();
      ctx.strokeStyle = col.inv;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(xNeg1, 0); ctx.lineTo(xNeg1, H); ctx.stroke();
      ctx.restore();

      drawCurveXofY(ctx, W, H, map, y => 3 * Math.pow(2, y) - 1, col.inv, 3, null);

      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      for (const [px, py] of [[0, 2], [1, 5]]) {
        ctx.beginPath();
        ctx.moveTo(map.w2x(px), map.w2y(py));
        ctx.lineTo(map.w2x(py), map.w2y(px));
        ctx.stroke();
      }
      ctx.restore();

      q1Pts.push(
        { wx: 2, wy: 0, color: col.inv, label: "(2, 0)", prefAng: Math.PI * 0.3 },
        { wx: 5, wy: 1, color: col.inv, label: "(5, 1)", prefAng: Math.PI * 0.35 }
      );
    }
    drawSmartDotLabels(ctx, W, H, map, q1Pts, col.surface);
  }

  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx();
    st.q1Sel = { s1: null, s2: null, s3: null };
    st.q1Checked = false;
    st.q1Correct = false;
    st.solvedQs.delete("q1");
    st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card";
    document.getElementById("q1LegInv").innerHTML = "p<sup>−1</sup>(x) — kontrol sonrası";
    showFeedback("fbQ1", "", "");
    renderQ1();
    updateStageNav();
  };

  document.getElementById("btnCheckQ1").onclick = () => {
    const missing = Q1_STEPS.filter(s => !st.q1Sel[s.id]).length;
    if (missing > 0) {
      errSfx();
      showFeedback("fbQ1", "warn", `Lütfen üç adımın tamamında bir ifade seçiniz (${3 - missing} / 3 seçildi).`);
      return;
    }
    st.q1Checked = true;
    const okCount = Q1_STEPS.filter(s => st.q1Sel[s.id] === s.correct).length;
    if (okCount === 3) {
      okSfx();
      st.q1Correct = true;
      st.solvedQs.add("q1");
      st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card ok";
      document.getElementById("q1LegInv").innerHTML = `p<sup>−1</sup>(x) = log<sub>2</sub>(${mathFrac("<mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")})`;
      showFeedback("fbQ1", "ok", `✓ Doğru. p<sup>−1</sup>: (−1, ∞) → ℝ, p<sup>−1</sup>(x) = log<sub>2</sub>(${mathFrac("<mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")}) elde edildi ve bu fonksiyonun grafiği, p fonksiyonunun grafiğine y = x doğrusuna göre simetrik olarak çizildi.`);
    } else {
      errSfx();
      st.q1Correct = false;
      st.solvedQs.delete("q1");
      st.checkedErrQs.add("q1");
      document.getElementById("cardQ1").className = "q-card err";
      showFeedback("fbQ1", "err", `${okCount} / 3 adım doğru. Kırmızı işaretli adımlarda işaret değişimini, logaritmanın tabanını ve tanım-görüntü kümesi sırasını yeniden inceleyiniz.`);
    }
    renderQ1();
    updateStageNav();
  };

  // ── Aşama 2: Soru 2 (Tıkla-Eşleştir) ───────────────────────────
  function renderQ2() {
    const slotHost = document.getElementById("q2Slots");
    slotHost.innerHTML = Q2_SLOTS.map(slot => {
      const assignedId = st.q2Pairs[slot.id];
      const assignedCard = Q2_BANK.find(b => b.id === assignedId);
      const isActive = st.q2ActiveSlot === slot.id;
      const statusCls = st.q2Checked ? (assignedId === slot.correct ? "ok" : "err") : "";
      const rightHtml = assignedCard
        ? `<span class="match-assigned"><span>${assignedCard.labelHtml}</span> <button type="button" class="match-rm" data-rm-slot="${slot.id}" aria-label="Eşleştirmeyi kaldır">✕</button></span>`
        : `<span class="match-assigned empty">Kart seçiniz</span>`;
      return `
        <div class="match-slot ${isActive ? "active" : ""} ${statusCls}" data-slot="${slot.id}" tabindex="0" role="button" aria-pressed="${isActive}">
          <span class="match-fn">${slot.labelHtml}</span>
          ${rightHtml}
        </div>
      `;
    }).join("");

    slotHost.querySelectorAll("[data-slot]").forEach(el => {
      const pick = () => { clkSfx(); st.q2ActiveSlot = el.dataset.slot; renderQ2(); };
      el.onclick = e => { if (e.target.closest("[data-rm-slot]")) return; pick(); };
      el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } };
    });

    slotHost.querySelectorAll("[data-rm-slot]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        clkSfx();
        st.q2Pairs[btn.dataset.rmSlot] = null;
        st.q2ActiveSlot = btn.dataset.rmSlot;
        st.q2Checked = false;
        st.q2Correct = false;
        st.solvedQs.delete("q2");
        st.checkedErrQs.delete("q2");
        document.getElementById("cardQ2").className = "q-card";
        showFeedback("fbQ2", "", "");
        renderQ2();
        updateStageNav();
      };
    });

    const usedIds = new Set(Object.values(st.q2Pairs).filter(Boolean));
    const bankHost = document.getElementById("q2Bank");
    bankHost.innerHTML = Q2_BANK.map(card => `
      <button type="button" class="bank-card ${usedIds.has(card.id) ? "used" : ""}" data-card="${card.id}">${card.labelHtml}</button>
    `).join("");

    bankHost.querySelectorAll("[data-card]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const cid = btn.dataset.card;
        // Kart başka satırda kullanılıyorsa oradan kaldır
        Object.keys(st.q2Pairs).forEach(k => { if (st.q2Pairs[k] === cid) st.q2Pairs[k] = null; });
        st.q2Pairs[st.q2ActiveSlot] = cid;
        // Bir sonraki boş satıra otomatik odaklan
        const nextEmpty = Q2_SLOTS.find(s => !st.q2Pairs[s.id]);
        if (nextEmpty) st.q2ActiveSlot = nextEmpty.id;
        st.q2Checked = false;
        st.q2Correct = false;
        st.solvedQs.delete("q2");
        st.checkedErrQs.delete("q2");
        document.getElementById("cardQ2").className = "q-card";
        showFeedback("fbQ2", "", "");
        renderQ2();
        updateStageNav();
      };
    });

    const activeSlot = Q2_SLOTS.find(s => s.id === st.q2ActiveSlot) || Q2_SLOTS[0];
    document.getElementById("q2LegFn").innerHTML = activeSlot.shortHtml;
    const assignedAfter = st.q2Checked ? Q2_BANK.find(b => b.id === st.q2Pairs[activeSlot.id]) : null;
    const isWrongAfter = Boolean(assignedAfter && st.q2Pairs[activeSlot.id] !== activeSlot.correct);
    const q2LegLine = document.getElementById("q2LegInvLine");
    if (q2LegLine) q2LegLine.className = isWrongAfter ? "leg-line err" : "leg-line inv";
    document.getElementById("q2LegInv").innerHTML = assignedAfter
      ? `Eşleştirilen: ${assignedAfter.labelHtml}`
      : "Eşleştirilen ters fonksiyon — kontrol sonrası";
    drawQ2();
  }

  function drawQ2() {
    const setup = setupCanvas(document.getElementById("q2Canvas"), document.getElementById("q2CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -3, 6.5, -3, 6.5);
    drawCoordBase(ctx, W, H, map, col);
    drawLineYeqX(ctx, W, H, map, col);

    const activeSlot = Q2_SLOTS.find(s => s.id === st.q2ActiveSlot) || Q2_SLOTS[0];
    drawCurveYofX(ctx, W, H, map, activeSlot.evalExp, col.exp, 3);

    // Yalnız kontrol sonrası eşleştirilen ters grafiği çiz
    if (st.q2Checked) {
      const assignedId = st.q2Pairs[activeSlot.id];
      const assigned = Q2_BANK.find(b => b.id === assignedId);
      if (assigned) {
        const isMatch = assignedId === activeSlot.correct;
        drawCurveXofY(ctx, W, H, map, assigned.evalXofY, isMatch ? col.inv : col.uncov, 2.8, isMatch ? null : [6, 4]);
      }
    }
  }

  document.getElementById("btnResetQ2").onclick = () => {
    clkSfx();
    st.q2Pairs = { g: null, m: null, n: null };
    st.q2ActiveSlot = "g";
    st.q2Checked = false;
    st.q2Correct = false;
    st.solvedQs.delete("q2");
    st.checkedErrQs.delete("q2");
    document.getElementById("cardQ2").className = "q-card";
    showFeedback("fbQ2", "", "");
    renderQ2();
    updateStageNav();
  };

  document.getElementById("btnCheckQ2").onclick = () => {
    const filled = Q2_SLOTS.filter(s => Boolean(st.q2Pairs[s.id])).length;
    if (filled < 3) {
      errSfx();
      showFeedback("fbQ2", "warn", `Lütfen üç fonksiyonun tamamını bir kartla eşleştiriniz (${filled} / 3 eşleştirildi).`);
      return;
    }
    st.q2Checked = true;
    const okCount = Q2_SLOTS.filter(s => st.q2Pairs[s.id] === s.correct).length;
    if (okCount === 3) {
      okSfx();
      st.q2Correct = true;
      st.solvedQs.add("q2");
      st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card ok";
      showFeedback("fbQ2", "ok", "✓ Doğru. Üç üstel fonksiyon da tersleriyle doğru eşleştirildi. Satırlara tıklayarak grafiklerin y = x doğrusuna göre simetrisini inceleyebilirsiniz.");
    } else {
      errSfx();
      st.q2Correct = false;
      st.solvedQs.delete("q2");
      st.checkedErrQs.add("q2");
      document.getElementById("cardQ2").className = "q-card err";
      showFeedback("fbQ2", "err", `${okCount} / 3 eşleştirme doğru. Kırmızı işaretli satırlara tıklayıp grafikteki y = x simetrisini inceleyerek eşleştirmeyi düzeltiniz.`);
    }
    renderQ2();
    updateStageNav();
  };

  // ── Aşama 3: Grafikler ve Seçenekler (Soru 3–5) ────────────────
  function drawQ3() {
    const setup = setupCanvas(document.getElementById("q3Canvas"), document.getElementById("q3CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -1, 8.5, -3.5, 3.5);
    drawCoordBase(ctx, W, H, map, col);

    drawCurveXofY(ctx, W, H, map, y => Math.exp(y), col.exp, 3, null);
    drawCurveXofY(ctx, W, H, map, y => Math.pow(0.5, y), col.inv, 3, null);
    drawSmartDotLabels(ctx, W, H, map, [{ wx: 1, wy: 0, color: col.sym, label: "(1, 0)", prefAng: Math.PI * 0.35 }], col.surface);
  }

  function drawQ4() {
    const setup = setupCanvas(document.getElementById("q4Canvas"), document.getElementById("q4CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -2.5, 6, -2.5, 6);
    drawCoordBase(ctx, W, H, map, col);
    drawLineYeqX(ctx, W, H, map, col);

    const x1 = map.w2x(1);
    const y1 = map.w2y(1);
    ctx.save();
    ctx.strokeStyle = col.muted;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, 0); ctx.lineTo(x1, H);
    ctx.moveTo(0, y1); ctx.lineTo(W, y1);
    ctx.stroke();
    ctx.restore();

    drawCurveYofX(ctx, W, H, map, x => Math.pow(3, x) + 1, col.exp, 3);
    drawCurveXofY(ctx, W, H, map, y => Math.pow(3, y) + 1, col.inv, 3, null);

    drawSmartDotLabels(ctx, W, H, map, [
      { wx: 0, wy: 2, color: col.exp, label: "(0, 2)", prefAng: -Math.PI * 0.85 },
      { wx: 1, wy: 4, color: col.exp, label: "(1, 4)", prefAng: -Math.PI * 0.85 },
      { wx: 2, wy: 0, color: col.inv, label: "(2, 0)", prefAng: Math.PI * 0.3 },
      { wx: 4, wy: 1, color: col.inv, label: "(4, 1)", prefAng: Math.PI * 0.3 }
    ], col.surface);
  }

  function renderSimpleOptions(hostId, options, selected, onPick) {
    const host = document.getElementById(hostId);
    host.innerHTML = options.map(o => `
      <button type="button" class="opt-btn ${selected === o.id ? "selected" : ""}" data-opt="${o.id}" aria-pressed="${selected === o.id}">${o.label}</button>
    `).join("");
    host.querySelectorAll("[data-opt]").forEach(b => {
      b.onclick = () => { clkSfx(); onPick(b.dataset.opt); };
    });
  }

  const STAGE3_ITEMS = [
    {
      key: "q3", selProp: "q3Sel", correct: "o3", card: "cardQ3", fb: "fbQ3",
      checkBtn: "btnCheckQ3", resetBtn: "btnResetQ3",
      okTxt: "✓ Doğru. f(x) = ln x fonksiyonunun tersi f⁻¹(x) = eˣ fonksiyonu olduğundan f ve g fonksiyonları birbirinin tersi değildir; bu nedenle f ve g fonksiyonlarının grafikleri y = x doğrusuna göre simetrik olmaz.",
      errTxt: `✕ Tabanı e &gt; 1 olduğu için f fonksiyonu artan, tabanı ${mathFrac("<mn>1</mn>", "<mn>2</mn>")} ∈ (0, 1) olduğu için g fonksiyonu azalandır; ancak f ve g fonksiyonları birbirinin tersi olmadıklarından bu iki fonksiyonun grafikleri y = x doğrusuna göre simetrik değildir.`
    },
    {
      key: "q4", selProp: "q4Sel", correct: "o1", card: "cardQ4", fb: "fbQ4",
      checkBtn: "btnCheckQ4", resetBtn: "btnResetQ4",
      okTxt: "✓ Doğru. y = 3ˣ + 1 ⇒ y − 1 = 3ˣ ⇒ x = log₃(y − 1) elde edilir. Tanım ve görüntü kümeleri yer değiştirdiğinden h: (1, ∞) → ℝ, h(x) = log₃(x − 1) olur.",
      errTxt: "✕ f fonksiyonunun görüntü kümesi (1, ∞) olduğundan h fonksiyonunun tanım kümesi (1, ∞) olmalıdır. y = 3ˣ + 1 denkleminde 3ˣ ifadesi yalnız bırakılırsa 3ˣ = y − 1 ⇒ h(x) = log₃(x − 1) elde edilir."
    },
    {
      key: "q5", selProp: "q5Sel", correct: "o2", card: "cardQ5", fb: "fbQ5",
      checkBtn: "btnCheckQ5", resetBtn: "btnResetQ5",
      okTxt: `✓ Doğru. log₂y = 4x − 1 eşitliğinin iki tarafına 1 eklendiğinde 4x = log₂y + 1 olur; buradan f<sup>−1</sup>(x) = ${mathFrac("<msub><mi>log</mi><mn>2</mn></msub><mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>4</mn>")} bulunur.`,
      errTxt: `✕ İlk hata 3. adımdadır: log₂y = 4x − 1 eşitliğinde 4x terimini yalnız bırakmak için eşitliğin her iki tarafına 1 eklenmelidir. Doğru cebirsel temsil f<sup>−1</sup>(x) = ${mathFrac("<msub><mi>log</mi><mn>2</mn></msub><mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>4</mn>")} olur.`
    }
  ];

  function renderStage2() {
    renderSimpleOptions("q3Options", Q3_OPTIONS, st.q3Sel, v => {
      st.q3Sel = v;
      st.solvedQs.delete("q3"); st.checkedErrQs.delete("q3");
      document.getElementById("cardQ3").className = "q-card";
      showFeedback("fbQ3", "", "");
      renderStage2();
      updateStageNav();
    });
    renderSimpleOptions("q4Options", Q4_OPTIONS, st.q4Sel, v => {
      st.q4Sel = v;
      st.solvedQs.delete("q4"); st.checkedErrQs.delete("q4");
      document.getElementById("cardQ4").className = "q-card";
      showFeedback("fbQ4", "", "");
      renderStage2();
      updateStageNav();
    });
    renderSimpleOptions("q5Options", Q5_OPTIONS, st.q5Sel, v => {
      st.q5Sel = v;
      st.solvedQs.delete("q5"); st.checkedErrQs.delete("q5");
      document.getElementById("cardQ5").className = "q-card";
      showFeedback("fbQ5", "", "");
      renderStage2();
      updateStageNav();
    });
    if (st.stage === 2 && st.stage2Slide === 0) drawQ3();
    if (st.stage === 2 && st.stage2Slide === 1) drawQ4();
  }

  STAGE3_ITEMS.forEach(item => {
    document.getElementById(item.checkBtn).onclick = () => {
      const val = st[item.selProp];
      if (!val) {
        errSfx();
        showFeedback(item.fb, "warn", "Lütfen bir seçenek işaretleyiniz.");
        return;
      }
      const isOk = val === item.correct;
      document.getElementById(item.card).className = `q-card ${isOk ? "ok" : "err"}`;
      showFeedback(item.fb, isOk ? "ok" : "err", isOk ? item.okTxt : item.errTxt);
      if (isOk) {
        okSfx();
        st.solvedQs.add(item.key);
        st.checkedErrQs.delete(item.key);
      } else {
        errSfx();
        st.solvedQs.delete(item.key);
        st.checkedErrQs.add(item.key);
      }
      updateStageNav();
    };

    document.getElementById(item.resetBtn).onclick = () => {
      clkSfx();
      st[item.selProp] = null;
      st.solvedQs.delete(item.key);
      st.checkedErrQs.delete(item.key);
      document.getElementById(item.card).className = "q-card";
      showFeedback(item.fb, "", "");
      renderStage2();
      updateStageNav();
    };
  });

  // ── İpucu Butonları ────────────────────────────────────────────
  document.querySelectorAll(".hint-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      const box = document.getElementById(btn.dataset.hint);
      if (!box) return;
      const open = box.hidden;
      box.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "İpucunu Gizle" : "İpucu Göster";
    };
  });

  // ── Gezinme, Tema, Ses ve Modal Odak Tuzağı ────────────────────
  document.querySelectorAll(".stage-tab").forEach(b => {
    b.onclick = () => goToStage(Number(b.dataset.stage));
  });
  document.querySelectorAll("[data-goto]").forEach(b => {
    b.onclick = () => goToStage(Number(b.dataset.goto));
  });
  document.querySelectorAll(".q-slide-pill[data-stage-slide]").forEach(b => {
    b.onclick = () => {
      const [s, i] = b.dataset.stageSlide.split(":").map(Number);
      goToSlide(s, i);
    };
  });
  document.getElementById("btnStage1Prev").onclick = () => {
    if (st.stage1Slide > 0) goToSlide(1, st.stage1Slide - 1);
    else goToStage(0);
  };
  document.getElementById("btnStage1Next").onclick = () => {
    if (st.stage1Slide < STAGE_SLIDES[1].length - 1) goToSlide(1, st.stage1Slide + 1);
    else goToStage(2);
  };
  document.getElementById("btnStage2Prev").onclick = () => {
    if (st.stage2Slide > 0) goToSlide(2, st.stage2Slide - 1);
    else goToStage(1);
  };
  document.getElementById("btnStage2Next").onclick = () => {
    if (st.stage2Slide < STAGE_SLIDES[2].length - 1) goToSlide(2, st.stage2Slide + 1);
  };

  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme"), document.getElementById("btnModalTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme, redraw) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtns.forEach(btn => {
      btn.innerHTML = isDark ? sunIconSvg : moonIconSvg;
      btn.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
      btn.setAttribute("aria-pressed", String(isDark));
    });
    if (redraw) redrawActiveCanvases();
  }
  if (darkMql) {
    const onChange = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onChange);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onChange);
  }
  themeBtns.forEach(btn => {
    btn.onclick = () => {
      userThemeOverride = true;
      clkSfx();
      applyTheme(st.theme === "light" ? "dark" : "light", true);
    };
  });

  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null;
  let lastTrigger = null;

  function getFocusable(modal) {
    return Array.from(modal.querySelectorAll('button:not([disabled]), [href], select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  }

  function openModal(modal, focusEl, triggerEl) {
    lastTrigger = triggerEl || null;
    activeModal = modal;
    modal.hidden = false;
    if (focusEl && focusEl.focus) focusEl.focus();
  }

  function closeModal(modal, fallbackEl) {
    modal.hidden = true;
    const target = fallbackEl || lastTrigger;
    if (activeModal === modal) { activeModal = null; lastTrigger = null; }
    if (target && target.focus) target.focus();
  }

  document.getElementById("btnHelp").onclick = () => {
    clkSfx();
    openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp"));
  };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  document.getElementById("btnStart").onclick = () => {
    clkSfx();
    st.started = true;
    closeModal(introModal, document.querySelector(".stage-tab"));
    requestAnimationFrame(drawDiscover);
  };

  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const solved = st.solvedQs.size;
    document.getElementById("doneText").textContent = solved === 5
      ? "5 sorunun tamamını doğru tamamladınız. Tebrikler!"
      : `5 sorudan ${solved} tanesini doğru tamamladınız. Dilerseniz pencereyi kapatıp kalan soruları da inceleyebilirsiniz.`;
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
      else if (!introModal.hidden && st.started) closeModal(introModal, document.querySelector(".stage-tab"));
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(redrawActiveCanvases);
    ["discoverCanvasWrap", "q1CanvasWrap", "q2CanvasWrap", "q3CanvasWrap", "q4CanvasWrap"].forEach(id => {
      const el = document.getElementById(id);
      if (el) ro.observe(el);
    });
  }
  window.addEventListener("resize", redrawActiveCanvases);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderDiscover();
  renderQ1();
  renderQ2();
  renderStage2();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
