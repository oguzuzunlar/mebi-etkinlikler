(function () {
  "use strict";

  const mathFrac = (n, d) =>
    `<math><mfrac linethickness="1.6px"><mrow>${n}</mrow><mrow>${d}</mrow></mfrac></math>`;

  const mathSqrt = inner =>
    `<math><msqrt><mrow>${inner}</mrow></msqrt></math>`;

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
  const PAIRS = {
    p1: {
      fgLeg: "(f ∘ g)(x) = (x + 1)<sup>2</sup> − 4",
      gfLeg: "(g ∘ f)(x) = (x − 2)<sup>2</sup> − 1",
      f: x => x - 3,
      g: x => (x + 1) * (x + 1) - 1,
      fg: x => (x + 1) * (x + 1) - 4,
      gf: x => (x - 2) * (x - 2) - 1,
      min: -3,
      max: 3,
      step: 1,
      defX: 0,
      xMinW: -4.8,
      xMaxW: 5.8,
      yMinW: -5.2,
      yMaxW: 8.6,
      gridStep: 1,
      arrowStart: true,
      arrowEnd: true,
      domStart: null,
      props: [
        ["Tanım kümesi", "Her iki bileşke için ℝ"],
        ["f ∘ g kuralı", "(x + 1)<sup>2</sup> − 4 · Görüntü: [−4, ∞)"],
        ["g ∘ f kuralı", "(x − 2)<sup>2</sup> − 1 · Görüntü: [−1, ∞)"],
        ["Değişme durumu", "f ∘ g ≠ g ∘ f (yalnız x = 1 noktasında 0'a eşittirler)"]
      ]
    },
    p2: {
      fgLeg: "(f ∘ g)(x) = 2x<sup>2</sup> − 1",
      gfLeg: "(g ∘ f)(x) = (2x − 1)<sup>2</sup>",
      f: x => 2 * x - 1,
      g: x => x * x,
      fg: x => 2 * x * x - 1,
      gf: x => (2 * x - 1) * (2 * x - 1),
      min: -2,
      max: 2,
      step: 1,
      defX: 0,
      xMinW: -3.8,
      xMaxW: 3.8,
      yMinW: -2.4,
      yMaxW: 9.8,
      gridStep: 1,
      arrowStart: true,
      arrowEnd: true,
      domStart: null,
      props: [
        ["Tanım kümesi", "Her iki bileşke için ℝ"],
        ["f ∘ g kuralı", "2x<sup>2</sup> − 1 · Görüntü: [−1, ∞)"],
        ["g ∘ f kuralı", "(2x − 1)<sup>2</sup> · Görüntü: [0, ∞)"],
        ["Değişme durumu", "f ∘ g ≠ g ∘ f"]
      ]
    },
    p3: {
      fgLeg: `(f ∘ g)(x) = ${mathSqrt("<mi>x</mi><mo>+</mo><mn>1</mn>")}`,
      gfLeg: `(g ∘ f)(x) = ${mathSqrt("<mi>x</mi>")} + 1`,
      f: x => (x >= 0 ? Math.sqrt(x) : NaN),
      g: x => x + 1,
      fg: x => (x >= 0 ? Math.sqrt(x + 1) : NaN),
      gf: x => (x >= 0 ? Math.sqrt(x) + 1 : NaN),
      min: 0,
      max: 4,
      step: 1,
      defX: 3,
      xMinW: -1.4,
      xMaxW: 6.4,
      yMinW: -0.9,
      yMaxW: 4.5,
      gridStep: 1,
      arrowStart: false,
      arrowEnd: true,
      domStart: 0,
      props: [
        ["Tanım kümesi", "Her iki bileşke için [0, ∞)"],
        ["f ∘ g kuralı", `${mathSqrt("<mi>x</mi><mo>+</mo><mn>1</mn>")} · Görüntü: [1, ∞)`],
        ["g ∘ f kuralı", `${mathSqrt("<mi>x</mi>")} + 1 · Görüntü: [1, ∞)`],
        ["Değişme durumu", "f ∘ g ≠ g ∘ f (yalnız x = 0 başlangıcında 1'e eşittirler)"]
      ]
    }
  };

  // ── Aşama 2: Soru 1 (Değer Tablosu ve 3 Adım) ──────────────────
  const Q1_TBL = {
    x: [1, 2, 3, 4, 5, 6],
    f: [2, 3, 5, 1, 6, 3],
    g: [3, 5, 6, 2, 1, 4]
  };

  const Q1_STEPS = [
    {
      id: "s1",
      title: "1. Adım: (f ∘ g)(2) = f(g(2)) değerini bulunuz.",
      correct: "s1b",
      options: [
        { id: "s1a", label: "5" },
        { id: "s1b", label: "6" },
        { id: "s1c", label: "3" }
      ]
    },
    {
      id: "s2",
      title: "2. Adım: (g ∘ f)(3) = g(f(3)) değerini bulunuz.",
      correct: "s2a",
      options: [
        { id: "s2a", label: "1" },
        { id: "s2b", label: "2" },
        { id: "s2c", label: "6" }
      ]
    },
    {
      id: "s3",
      title: `3. Adım: ${mathFrac("<mo>(</mo><mi>f</mi><mo>∘</mo><mi>g</mi><mo>)</mo><mo>(</mo><mn>2</mn><mo>)</mo><mo>+</mo><mo>(</mo><mi>g</mi><mo>∘</mo><mi>f</mi><mo>)</mo><mo>(</mo><mn>3</mn><mo>)</mo>", "<mo>(</mo><mi>f</mi><mo>∘</mo><mi>f</mi><mo>)</mo><mo>(</mo><mn>1</mn><mo>)</mo><mo>−</mo><mo>(</mo><mi>g</mi><mo>∘</mo><mi>g</mi><mo>)</mo><mo>(</mo><mn>4</mn><mo>)</mo>")} ifadesinin değeri kaçtır?`,
      correct: "s3a",
      options: [
        { id: "s3a", label: `−${mathFrac("<mn>7</mn>", "<mn>2</mn>")}` },
        { id: "s3b", label: mathFrac("<mn>7</mn>", "<mn>2</mn>") },
        { id: "s3c", label: `−${mathFrac("<mn>5</mn>", "<mn>2</mn>")}` }
      ]
    }
  ];

  const Q1_ERR_HINTS = {
    s1: "1. Adımı kontrol ediniz: önce g(2) = 5 bulunur; ardından x = 5 sütunundan f(5) okunmalıdır.",
    s2: "2. Adımı kontrol ediniz: önce f(3) = 5 bulunur; ardından x = 5 sütunundan g(5) okunmalıdır.",
    s3: "3. Adımı kontrol ediniz: pay 6 + 1 = 7, payda ise f(f(1)) − g(g(4)) = f(2) − g(2) = 3 − 5 = −2 olur."
  };

  // ── Aşama 2: Soru 2 (Tanım Kümesi ve Kural) ────────────────────
  const Q2_STEPS = [
    {
      id: "s1",
      title: "1. Adım: x değerinin f fonksiyonunun tanım kümesinde olması için gereken koşul hangisidir?",
      correct: "s1a",
      options: [
        { id: "s1a", label: "x ≥ 5" },
        { id: "s1b", label: "x > 5" },
        { id: "s1c", label: "x ≤ 4" }
      ]
    },
    {
      id: "s2",
      title: `2. Adım: f(x) değerinin g fonksiyonunun tanım kümesine girmesi için ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} ≤ 4 çözüldüğünde hangi koşul elde edilir?`,
      correct: "s2b",
      options: [
        { id: "s2a", label: "x ≤ 9" },
        { id: "s2b", label: "x ≤ 21" },
        { id: "s2c", label: "x ≤ 16" }
      ]
    },
    {
      id: "s3",
      stack: true,
      title: "3. Adım: g ∘ f bileşke fonksiyonunun tanım kümesini ve kuralını seçiniz.",
      correct: "s3a",
      options: [
        { id: "s3a", label: `g ∘ f: [5, 21] → ℝ, (g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5` },
        { id: "s3b", label: `g ∘ f: [5, 16] → ℝ, (g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5` },
        { id: "s3c", label: `g ∘ f: [5, 21] → ℝ, (g ∘ f)(x) = ${mathSqrt("<mn>3</mn><mi>x</mi>")}` }
      ]
    }
  ];

  const Q2_ERR_HINTS = {
    s1: "1. Adımı kontrol ediniz: f'nin tanım kümesi [5, ∞) olduğundan 5 sınırı dâhildir; g'nin sınırı olan 4 doğrudan x'e uygulanmaz.",
    s2: `2. Adımı kontrol ediniz: ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} ≤ 4 eşitsizliğinde her iki tarafın karesi alınınca x − 5 ≤ 16 elde edilir.`,
    s3: "3. Adımı kontrol ediniz: g(f(x)) yazılırken g(x) = 3x + 5 kuralında x yerine f(x) ifadesi konulur ve iki koşul kesiştirilir."
  };

  // ── Aşama 3: Soru 3–5 Seçenekleri ──────────────────────────────
  const Q3_OPTIONS = [
    { id: "o1", label: "x = 1 dışındaki değerlerde çıktılar farklı olduğundan tek ortak nokta fonksiyonların aynı olduğunu kanıtlamaz." },
    { id: "o2", label: "İki bileşke fonksiyon x = 1 noktasında 0 olduğundan her x değeri için aynı sonucu verir." },
    { id: "o3", label: "f ve g gerçek sayılarda tanımlı olduğu için bileşkelerinde değişme özelliği her zaman geçerlidir." },
    { id: "o4", label: "Tek bir karşı örnek genel bir iddiayı çürütmek için yeterli değildir." }
  ];

  const Q3_ERR_MAP = {
    o2: "Sürgüyle seçtiğiniz karşı örnekte iki çıktının farklı olduğunu inceleyiniz. Ortak bir nokta tüm x değerleri için eşitlik anlamına gelmez.",
    o3: "Gerçek sayılarda tanımlı olmak değişme özelliği sağlamaz; sürgüyle x₀ ≠ 1 değerlerini karşılaştırınız.",
    o4: "Matematikte genel bir iddiayı çürütmek için tek bir karşı örnek yeterlidir."
  };

  const Q4_OPTIONS = [
    { id: "o1", label: "−4" },
    { id: "o2", label: "−1" },
    { id: "o3", label: "−2" },
    { id: "o4", label: "4" }
  ];

  const Q4_ERR_MAP = {
    o2: "k = −1 için g(−1) = 2 ve f(2) = 7 olur; hedef sonuç −5'tir.",
    o3: "k = −2 için g(−2) = 1 ve f(1) = 3 olur; hedef sonuç −5'tir.",
    o4: "k = 4 için g(4) = 7 ve f(7) = 27 olur; hedef sonuç −5'tir."
  };

  const Q5_OPTIONS = [
    { id: "o1", label: "Hata 1. adımda yapılmıştır; (f ∘ g)(3) = f(g(3)) yazılmalı ve sonuç 15 olmalıdır." },
    { id: "o2", label: "Hata 2. adımda yapılmıştır; f(3) = 11 alınmalı ve sonuç 122 olmalıdır." },
    { id: "o3", label: "Hata 3. adımda yapılmıştır; g(1) = 0 bulunmalı ve sonuç 0 olmalıdır." },
    { id: "o4", label: "Çözümde hata yoktur; (f ∘ g)(3) = 2 sonucu doğrudur." }
  ];

  const Q5_ERR_MAP = {
    o2: "2. adımda f(3) = 2 · 3 − 5 = 1 hesabı doğrudur; hata bu adımdan önce bileşke sırasının ters yazılmasındadır.",
    o3: "3. adımda g(1) = 1² + 1 = 2 hesabı doğrudur; ancak (f ∘ g)(3) işleminde önce g(3) bulunmalıydı.",
    o4: "(f ∘ g)(3) ifadesi f(g(3)) demektir; öğrenci bunun yerine g(f(3)) hesapladığı için sonuç yanlıştır."
  };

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
    discPair: "p1",
    x0: 0,
    showBaseFns: false,
    q1Col: 2,
    q1Sel: { s1: null, s2: null, s3: null },
    q1Checked: false,
    q1Correct: false,
    q2TestX: 9,
    q2Sel: { s1: null, s2: null, s3: null },
    q2Checked: false,
    q2Correct: false,
    q3X: 1,
    q3Sel: null,
    q4Sel: null,
    q5Sel: null,
    solvedQs: new Set(),
    checkedErrQs: new Set()
  };

  let discMap = null;
  let discDragging = false;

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
      err: cs.getPropertyValue("--ms-error-text").trim() || "#B42332",
      domBand: cs.getPropertyValue("--col-dom-band").trim() || "rgba(9, 109, 96, 0.18)",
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

  function makeMapper(W, H, xMinW, xMaxW, yMinW, yMaxW, lockAspect) {
    const sx = W / (xMaxW - xMinW);
    const sy = H / (yMaxW - yMinW);
    const useX = lockAspect ? Math.min(sx, sy) : sx;
    const useY = lockAspect ? Math.min(sx, sy) : sy;
    const cx = (xMinW + xMaxW) / 2;
    const cy = (yMinW + yMaxW) / 2;
    return {
      w2x: x => W / 2 + (x - cx) * useX,
      w2y: y => H / 2 - (y - cy) * useY,
      x2w: px => cx + (px - W / 2) / useX,
      y2w: py => cy - (py - H / 2) / useY
    };
  }

  function drawCoordBase(ctx, W, H, map, col, gridStepX, gridStepY) {
    const gx = gridStepX || 1;
    const gy = gridStepY || 1;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = map.x2w(0), xMax = map.x2w(W);
    const yMin = map.y2w(H), yMax = map.y2w(0);

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin / gx) * gx; x <= Math.ceil(xMax / gx) * gx; x += gx) {
      const sx = Math.round(map.w2x(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / gy) * gy; y <= Math.ceil(yMax / gy) * gy; y += gy) {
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
    for (let x = Math.ceil(xMin / gx) * gx; x <= Math.floor(xMax / gx) * gx; x += gx) {
      if (Math.abs(x) < 1e-6) continue;
      const sx = map.w2x(x);
      if (sx > 22 && sx < W - 22) ctx.fillText(String(x).replace("-", "−"), sx, oy + 15);
    }
    ctx.textAlign = "right";
    for (let y = Math.ceil(yMin / gy) * gy; y <= Math.floor(yMax / gy) * gy; y += gy) {
      if (Math.abs(y) < 1e-6) continue;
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

  function drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, arrowStart, arrowEnd, alpha) {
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
    if (Number.isFinite(alpha)) ctx.globalAlpha = alpha;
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

  function drawCurveRange(ctx, W, H, map, fn, domMin, domMax, color, lw, dash, arrowStart, arrowEnd, alpha) {
    const xStart = Number.isFinite(domMin) ? domMin : map.x2w(0) - 0.5;
    const xEnd = Number.isFinite(domMax) ? domMax : map.x2w(W) + 0.5;
    if (xEnd <= xStart) return;
    const steps = 400;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = xStart + (i / steps) * (xEnd - xStart);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) >= 1e6) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, arrowStart, arrowEnd, alpha);
  }

  function drawSmartDotLabels(ctx, W, H, map, items, surfaceCol) {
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

  // ── Aşama ve Slayt Navigasyonu ─────────────────────────────────
  function redrawActiveCanvases() {
    if (st.stage === 0) drawDiscover();
    if (st.stage === 1 && st.stage1Slide === 1) drawQ2();
    if (st.stage === 2 && st.stage2Slide === 0) drawQ3();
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
    const b2Next = document.getElementById("btnStage2Next");
    if (b2Next) b2Next.hidden = st.stage2Slide === STAGE_SLIDES[2].length - 1;

    document.querySelectorAll(".q-slide-pill[data-stage-slide]").forEach(btn => {
      const [s, i] = btn.dataset.stageSlide.split(":").map(Number);
      const slide = STAGE_SLIDES[s][i];
      const active = (s === 1 ? st.stage1Slide : st.stage2Slide) === i;
      btn.classList.toggle("active", active);
      btn.classList.toggle("done", st.solvedQs.has(slide.key));
      btn.classList.toggle("err", st.checkedErrQs.has(slide.key) && !st.solvedQs.has(slide.key));
      if (active) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });

    if (redraw) requestAnimationFrame(redrawActiveCanvases);
  }

  function updateStageNav() {
    document.querySelectorAll(".stage-tab").forEach((btn, i) => {
      btn.classList.toggle("active", i === st.stage);
      const done = (i === 1 && st.solvedQs.has("q1") && st.solvedQs.has("q2"))
        || (i === 2 && st.solvedQs.has("q3") && st.solvedQs.has("q4") && st.solvedQs.has("q5"));
      btn.classList.toggle("done", done);
      if (i === st.stage) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    updateSlides(false);
  }

  function goToStage(idx) {
    clkSfx();
    st.stage = idx;
    [0, 1, 2].forEach(i => { document.getElementById(`stagePanel_${i}`).hidden = i !== idx; });
    updateStageNav();
    requestAnimationFrame(redrawActiveCanvases);
  }

  function goToSlide(stageIdx, slideIdx) {
    clkSfx();
    if (stageIdx === 1) st.stage1Slide = slideIdx;
    if (stageIdx === 2) st.stage2Slide = slideIdx;
    updateSlides(true);
  }

  // ── Aşama 1: Keşfet Laboratuvarı ───────────────────────────────
  function renderDiscover() {
    const p = PAIRS[st.discPair];
    document.querySelectorAll("#pairGroup .pill-btn").forEach(btn => {
      const act = btn.dataset.pair === st.discPair;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", String(act));
    });

    const slider = document.getElementById("x0Range");
    slider.min = String(p.min);
    slider.max = String(p.max);
    slider.step = String(p.step);
    slider.value = String(st.x0);
    document.getElementById("x0Val").textContent = fmtNum(st.x0);

    document.getElementById("discLegFg").innerHTML = p.fgLeg;
    document.getElementById("discLegGf").innerHTML = p.gfLeg;

    const legRefWrap = document.getElementById("discLegRefWrap");
    const btnRef = document.getElementById("btnToggleBaseFns");
    if (legRefWrap) legRefWrap.hidden = !st.showBaseFns;
    if (btnRef) {
      btnRef.classList.toggle("active", st.showBaseFns);
      btnRef.setAttribute("aria-pressed", String(st.showBaseFns));
      btnRef.textContent = st.showBaseFns ? "f ve g'yi Gizle" : "f ve g'yi Göster";
    }

    const gx0 = p.g(st.x0);
    const fx0 = p.f(st.x0);
    const fgVal = p.fg(st.x0);
    const gfVal = p.gf(st.x0);

    document.getElementById("discChainBody").innerHTML = `
      <tr>
        <td class="fn-exp">f ∘ g</td>
        <td>${fmtNum(st.x0)}</td>
        <td>g(${fmtNum(st.x0)}) = ${fmtNum(gx0)}</td>
        <td class="fn-exp">${fmtNum(fgVal)}</td>
      </tr>
      <tr>
        <td class="fn-inv">g ∘ f</td>
        <td>${fmtNum(st.x0)}</td>
        <td>f(${fmtNum(st.x0)}) = ${fmtNum(fx0)}</td>
        <td class="fn-inv">${fmtNum(gfVal)}</td>
      </tr>
    `;

    const propsEl = document.getElementById("discPropsList");
    if (propsEl) {
      propsEl.innerHTML = p.props.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("");
    }

    const status = document.getElementById("discoverStatus");
    const same = Math.abs(fgVal - gfVal) < 1e-6;
    if (same) {
      status.className = "status-banner ok";
      status.innerHTML = `✓ <strong>x = ${fmtNum(st.x0)}</strong> noktasında iki bileşke de <strong>${fmtNum(fgVal)}</strong> değerini alır; ancak grafiklerin farklı olması <strong>f ∘ g ≠ g ∘ f</strong> olduğunu gösterir.`;
    } else {
      status.className = "status-banner info";
      status.innerHTML = `<strong>x = ${fmtNum(st.x0)}</strong> için <span class="math-nowrap"><strong>(f ∘ g)(${fmtNum(st.x0)}) = ${fmtNum(fgVal)}</strong></span> iken <span class="math-nowrap"><strong>(g ∘ f)(${fmtNum(st.x0)}) = ${fmtNum(gfVal)}</strong></span> elde edilir. İşlem sırası değiştiğinde sonuç farklıdır.`;
    }

    drawDiscover();
  }

  function drawDiscover() {
    const res = setupCanvas(document.getElementById("discoverCanvas"), document.getElementById("discoverCanvasWrap"));
    if (!res) return;
    const { ctx, W, H } = res;
    const col = getThemeColors();
    const p = PAIRS[st.discPair];
    const map = makeMapper(W, H, p.xMinW, p.xMaxW, p.yMinW, p.yMaxW, st.discPair !== "p2");
    discMap = map;
    drawCoordBase(ctx, W, H, map, col, p.gridStep, p.gridStep);

    // İsteğe bağlı f ve g referans eğrileri (ince kesikli)
    if (st.showBaseFns) {
      drawCurveRange(ctx, W, H, map, p.f, p.domStart, null, col.exp, 1.9, [5, 4], p.arrowStart, p.arrowEnd, 0.55);
      drawCurveRange(ctx, W, H, map, p.g, p.domStart, null, col.inv, 1.9, [5, 4], p.arrowStart, p.arrowEnd, 0.55);
    }

    // Seçili x0 dikey kesikli çizgisi
    const px0 = map.w2x(st.x0);
    ctx.save();
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(px0, 8); ctx.lineTo(px0, H - 8); ctx.stroke();
    ctx.restore();

    drawCurveRange(ctx, W, H, map, p.fg, p.domStart, null, col.exp, 3, null, p.arrowStart, p.arrowEnd);
    drawCurveRange(ctx, W, H, map, p.gf, p.domStart, null, col.inv, 3, null, p.arrowStart, p.arrowEnd);

    const dots = [];
    if (p.domStart !== null && Math.abs(st.x0 - p.domStart) > 1e-6) {
      dots.push({ wx: p.domStart, wy: p.fg(p.domStart), color: col.range, label: fmtPair("", p.domStart, p.fg(p.domStart)), prefAng: 2.3 });
    }

    const fgVal = p.fg(st.x0);
    const gfVal = p.gf(st.x0);
    if (Math.abs(fgVal - gfVal) < 1e-6) {
      dots.push({ wx: st.x0, wy: fgVal, color: col.range, label: fmtPair("P = Q", st.x0, fgVal), prefAng: -Math.PI / 4 });
    } else {
      dots.push({ wx: st.x0, wy: fgVal, color: col.exp, label: fmtPair("P", st.x0, fgVal), prefAng: fgVal >= gfVal ? -Math.PI * 0.65 : Math.PI * 0.65 });
      dots.push({ wx: st.x0, wy: gfVal, color: col.inv, label: fmtPair("Q", st.x0, gfVal), prefAng: gfVal > fgVal ? -Math.PI * 0.35 : Math.PI * 0.35 });
    }

    drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
  }

  document.querySelectorAll("#pairGroup .pill-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      st.discPair = btn.dataset.pair;
      st.x0 = PAIRS[st.discPair].defX;
      renderDiscover();
    };
  });

  document.getElementById("x0Range").oninput = e => {
    st.x0 = Number(e.target.value);
    renderDiscover();
  };

  document.getElementById("btnToggleBaseFns").onclick = () => {
    clkSfx();
    st.showBaseFns = !st.showBaseFns;
    renderDiscover();
  };

  const discCanvas = document.getElementById("discoverCanvas");
  function updateDiscFromPointer(e) {
    if (!discMap) return;
    const rect = discCanvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const p = PAIRS[st.discPair];
    const nextX = Math.max(p.min, Math.min(p.max, Math.round(discMap.x2w(px))));
    if (nextX !== st.x0) {
      st.x0 = nextX;
      renderDiscover();
    }
  }
  discCanvas.addEventListener("pointerdown", e => {
    discDragging = true;
    try { discCanvas.setPointerCapture(e.pointerId); } catch (_) { }
    updateDiscFromPointer(e);
  });
  discCanvas.addEventListener("pointermove", e => {
    if (discDragging) updateDiscFromPointer(e);
  });
  const endDiscDrag = () => { discDragging = false; };
  discCanvas.addEventListener("pointerup", endDiscDrag);
  discCanvas.addEventListener("pointercancel", endDiscDrag);
  discCanvas.addEventListener("lostpointercapture", endDiscDrag);

  // ── Aşama 2: Soru 1 (Etkileşimli Tablo ve 3 Adım) ──────────────
  function renderQ1Table() {
    const head = document.getElementById("q1TblHead");
    const body = document.getElementById("q1TblBody");
    const readout = document.getElementById("q1TblReadout");
    if (!head || !body || !readout) return;

    head.innerHTML = `<th class="row-hdr">x</th>` + Q1_TBL.x.map((xv, i) => {
      const hl = i === st.q1Col;
      return `<th class="col-btn-cell${hl ? " col-hl" : ""}"><button type="button" class="col-pick-btn${hl ? " active" : ""}" data-col="${i}" aria-pressed="${hl}">${xv}</button></th>`;
    }).join("");

    const makeRow = (name, arr, cls) =>
      `<tr><th class="row-hdr ${cls}">${name}</th>` + arr.map((val, i) =>
        `<td class="click-cell${i === st.q1Col ? " col-hl" : ""}" data-col="${i}">${val}</td>`
      ).join("") + `</tr>`;

    body.innerHTML = makeRow("f(x)", Q1_TBL.f, "fn-exp") + makeRow("g(x)", Q1_TBL.g, "fn-inv");

    const xv = Q1_TBL.x[st.q1Col];
    readout.innerHTML = `Seçili sütun: <span class="math-nowrap"><strong>x = ${xv}</strong></span> için <span class="math-nowrap"><strong>f(${xv}) = ${Q1_TBL.f[st.q1Col]}</strong></span> ve <span class="math-nowrap"><strong>g(${xv}) = ${Q1_TBL.g[st.q1Col]}</strong></span>`;

    head.querySelectorAll("[data-col]").forEach(el => {
      el.onclick = () => { clkSfx(); st.q1Col = Number(el.dataset.col); renderQ1Table(); };
    });
    body.querySelectorAll("[data-col]").forEach(el => {
      el.onclick = () => { clkSfx(); st.q1Col = Number(el.dataset.col); renderQ1Table(); };
    });
  }

  function renderStepBuilder(containerId, steps, selObj, isChecked, onSelect) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.innerHTML = steps.map(step => {
      const chosen = selObj[step.id];
      const cls = isChecked ? (chosen === step.correct ? "ok" : "err") : "";
      const optsHtml = step.options.map(o =>
        `<button type="button" class="opt-btn${chosen === o.id ? " selected" : ""}" data-step="${step.id}" data-opt="${o.id}">${o.label}</button>`
      ).join("");
      return `<div class="step-row ${cls}"><div class="step-title">${step.title}</div><div class="step-pills${step.stack ? " stack" : ""}">${optsHtml}</div></div>`;
    }).join("");

    box.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        onSelect(btn.dataset.step, btn.dataset.opt);
      };
    });
  }

  function renderQ1() {
    renderQ1Table();
    renderStepBuilder("q1Steps", Q1_STEPS, st.q1Sel, st.q1Checked, (stepId, optId) => {
      st.q1Sel[stepId] = optId;
      st.q1Checked = false;
      st.q1Correct = false;
      st.solvedQs.delete("q1");
      st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card";
      showFeedback("fbQ1", "", "");
      renderQ1();
      updateStageNav();
    });
  }

  document.getElementById("btnCheckQ1").onclick = () => {
    if (Q1_STEPS.some(s => !st.q1Sel[s.id])) {
      errSfx();
      showFeedback("fbQ1", "warn", "Lütfen kontrol etmeden önce üç adımın tamamında bir seçim yapınız.");
      return;
    }
    st.q1Checked = true;
    const firstWrong = Q1_STEPS.find(s => st.q1Sel[s.id] !== s.correct);
    const allOk = !firstWrong;
    st.q1Correct = allOk;
    document.getElementById("cardQ1").className = `q-card ${allOk ? "ok" : "err"}`;
    if (allOk) {
      okSfx();
      st.solvedQs.add("q1");
      st.checkedErrQs.delete("q1");
      showFeedback("fbQ1", "ok", `Doğru! g(2) = 5 → f(5) = 6, f(3) = 5 → g(5) = 1, f(f(1)) = f(2) = 3 ve g(g(4)) = g(2) = 5 bulunur. Sonuç ${mathFrac("<mn>6</mn><mo>+</mo><mn>1</mn>", "<mn>3</mn><mo>−</mo><mn>5</mn>")} = −${mathFrac("<mn>7</mn>", "<mn>2</mn>")} olur.`);
    } else {
      errSfx();
      st.solvedQs.delete("q1");
      st.checkedErrQs.add("q1");
      showFeedback("fbQ1", "err", Q1_ERR_HINTS[firstWrong.id]);
    }
    renderQ1();
    updateStageNav();
  };

  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx();
    st.q1Sel = { s1: null, s2: null, s3: null };
    st.q1Checked = false;
    st.q1Correct = false;
    st.solvedQs.delete("q1");
    st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card";
    showFeedback("fbQ1", "", "");
    renderQ1();
    updateStageNav();
  };

  // ── Aşama 2: Soru 2 (Sınır Sınama Sürgüsü ve Tanım Kümesi) ─────
  function renderQ2Probe() {
    const valEl = document.getElementById("q2TestVal");
    const slider = document.getElementById("q2TestRange");
    const banner = document.getElementById("q2ProbeStatus");
    if (!valEl || !slider || !banner) return;
    const x = st.q2TestX;
    slider.value = String(x);
    valEl.textContent = fmtNum(x);

    if (x < 5) {
      banner.className = "status-banner err";
      banner.innerHTML = `<strong>x = ${fmtNum(x)}</strong> için karekökün içi negatif olur; <strong>f(${fmtNum(x)}) tanımsızdır.</strong>`;
    } else {
      const fx = Math.sqrt(x - 5);
      if (fx <= 4 + 1e-9) {
        const gfx = 3 * fx + 5;
        banner.className = "status-banner ok";
        banner.innerHTML = `✓ <strong>x = ${fmtNum(x)}</strong> → <span class="math-nowrap"><strong>f(${fmtNum(x)}) = ${fmtNum(fx)} ≤ 4</strong></span> olduğundan <strong>(g ∘ f)(${fmtNum(x)}) = ${fmtNum(gfx)}</strong> tanımlıdır.`;
      } else {
        banner.className = "status-banner warn";
        banner.innerHTML = `<strong>x = ${fmtNum(x)}</strong> → <span class="math-nowrap"><strong>f(${fmtNum(x)}) = ${fmtNum(fx)} &gt; 4</strong></span> olduğundan çıktı <strong>g</strong> fonksiyonunun tanım kümesi dışındadır.`;
      }
    }
  }

  function renderQ2() {
    renderQ2Probe();
    renderStepBuilder("q2Steps", Q2_STEPS, st.q2Sel, st.q2Checked, (stepId, optId) => {
      st.q2Sel[stepId] = optId;
      st.q2Checked = false;
      st.q2Correct = false;
      st.solvedQs.delete("q2");
      st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card";
      showFeedback("fbQ2", "", "");
      renderQ2();
      updateStageNav();
    });
    const leg = document.getElementById("q2LegGf");
    if (leg) leg.innerHTML = st.q2Correct ? `(g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5` : "(g ∘ f)(x) (kontrol sonrası)";
    if (st.stage === 1 && st.stage1Slide === 1) drawQ2();
  }

  function drawQ2() {
    const res = setupCanvas(document.getElementById("q2Canvas"), document.getElementById("q2CanvasWrap"));
    if (!res) return;
    const { ctx, W, H } = res;
    const col = getThemeColors();
    const map = makeMapper(W, H, -1.5, 24.5, -2.5, 20.5, false);
    drawCoordBase(ctx, W, H, map, col, 3, 3);

    // [5, 21] bandı yalnız kontrol doğru geçtikten sonra gösterilir (cevap ifşası yok)
    if (st.q2Correct) {
      const x5 = map.w2x(5), x21 = map.w2x(21);
      ctx.save();
      ctx.fillStyle = col.domBand;
      ctx.fillRect(x5, 8, x21 - x5, H - 16);
      ctx.strokeStyle = col.range;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(x5, 8); ctx.lineTo(x5, H - 8);
      ctx.moveTo(x21, 8); ctx.lineTo(x21, H - 8);
      ctx.stroke();
      ctx.restore();
    }

    // g'nin tanım sınırı: y = 4 yatay kesikli mor doğru
    const y4 = map.w2y(4);
    ctx.save();
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(8, y4); ctx.lineTo(W - 8, y4);
    ctx.stroke();
    ctx.restore();

    // Sınır sınama dikey çizgisi (x = q2TestX)
    const tx = map.w2x(st.q2TestX);
    ctx.save();
    ctx.strokeStyle = st.q2TestX < 5 || st.q2TestX > 21 ? col.err : col.range;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(tx, 8); ctx.lineTo(tx, H - 8);
    ctx.stroke();
    ctx.restore();

    // f(x) = √(x - 5) (x ≥ 5): sol kapalı uç, sağ sonsuza ok
    drawCurveRange(ctx, W, H, map, x => (x >= 5 ? Math.sqrt(x - 5) : NaN), 5, null, col.exp, 3, null, false, true);

    const dots = [
      { wx: 5, wy: 0, color: col.exp, label: fmtPair("", 5, 0), prefAng: 2.35 }
    ];

    if (st.q2TestX >= 5) {
      const ftx = Math.sqrt(st.q2TestX - 5);
      const inG = ftx <= 4 + 1e-9;
      dots.push({
        wx: st.q2TestX,
        wy: ftx,
        color: inG ? col.range : col.err,
        label: fmtPair("f", st.q2TestX, ftx),
        prefAng: inG ? -Math.PI * 0.65 : Math.PI * 0.65
      });
    }

    if (st.q2Correct) {
      // (g∘f)(x) = 3√(x - 5) + 5 yalnız [5, 21] üzerinde kapalı uçlu parça — OK YOK
      drawCurveRange(ctx, W, H, map, x => 3 * Math.sqrt(x - 5) + 5, 5, 21, col.inv, 3.2, null, false, false);
      dots.push(
        { wx: 5, wy: 5, color: col.inv, label: fmtPair("", 5, 5), prefAng: -2.4 },
        { wx: 21, wy: 17, color: col.inv, label: fmtPair("", 21, 17), prefAng: 2.7 }
      );
    }

    drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
  }

  document.getElementById("q2TestRange").oninput = e => {
    st.q2TestX = Number(e.target.value);
    renderQ2Probe();
    drawQ2();
  };

  document.getElementById("btnCheckQ2").onclick = () => {
    if (Q2_STEPS.some(s => !st.q2Sel[s.id])) {
      errSfx();
      showFeedback("fbQ2", "warn", "Lütfen kontrol etmeden önce üç adımın tamamında bir seçim yapınız.");
      return;
    }
    st.q2Checked = true;
    const firstWrong = Q2_STEPS.find(s => st.q2Sel[s.id] !== s.correct);
    const allOk = !firstWrong;
    st.q2Correct = allOk;
    document.getElementById("cardQ2").className = `q-card ${allOk ? "ok" : "err"}`;
    if (allOk) {
      okSfx();
      st.solvedQs.add("q2");
      st.checkedErrQs.delete("q2");
      showFeedback("fbQ2", "ok", `Doğru! x ≥ 5 ve ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} ≤ 4 ⇒ x ≤ 21 koşulları birlikte [5, 21] tanım kümesini verir. Grafikte (g ∘ f)(x) eğrisi (5, 5) ile (21, 17) noktaları arasında kapalı olarak yer alır.`);
    } else {
      errSfx();
      st.solvedQs.delete("q2");
      st.checkedErrQs.add("q2");
      showFeedback("fbQ2", "err", Q2_ERR_HINTS[firstWrong.id]);
    }
    renderQ2();
    updateStageNav();
  };

  document.getElementById("btnResetQ2").onclick = () => {
    clkSfx();
    st.q2Sel = { s1: null, s2: null, s3: null };
    st.q2Checked = false;
    st.q2Correct = false;
    st.q2TestX = 9;
    st.solvedQs.delete("q2");
    st.checkedErrQs.delete("q2");
    document.getElementById("cardQ2").className = "q-card";
    showFeedback("fbQ2", "", "");
    renderQ2();
    updateStageNav();
  };

  // ── Aşama 3: Soru 3 (Karşı Örnek Oluşturma) & Soru 4–5 ─────────
  function renderSimpleOptions(id, opts, selectedId, onPick) {
    const box = document.getElementById(id);
    if (!box) return;
    box.innerHTML = opts.map(o =>
      `<button type="button" class="opt-btn${selectedId === o.id ? " selected" : ""}" data-id="${o.id}">${o.label}</button>`
    ).join("");
    box.querySelectorAll("button").forEach(btn => {
      btn.onclick = () => { clkSfx(); onPick(btn.dataset.id); };
    });
  }

  function renderQ3Probe() {
    const valEl = document.getElementById("q3XVal");
    const slider = document.getElementById("q3XRange");
    const banner = document.getElementById("q3ProbeStatus");
    if (!valEl || !slider || !banner) return;
    const p = PAIRS.p1;
    const x = st.q3X;
    slider.value = String(x);
    valEl.textContent = fmtNum(x);
    const fg = p.fg(x);
    const gf = p.gf(x);

    if (Math.abs(x - 1) < 1e-6) {
      banner.className = "status-banner info";
      banner.innerHTML = `<strong>x<sub>0</sub> = 1</strong> için <span class="math-nowrap"><strong>(f ∘ g)(1) = 0</strong></span> ve <span class="math-nowrap"><strong>(g ∘ f)(1) = 0</strong></span> eşittir. Karşı örnek için farklı bir <strong>x<sub>0</sub></strong> seçiniz.`;
    } else {
      banner.className = "status-banner ok";
      banner.innerHTML = `✓ Karşı örnek hazır: <strong>x<sub>0</sub> = ${fmtNum(x)}</strong> için <span class="math-nowrap"><strong>(f ∘ g)(${fmtNum(x)}) = ${fmtNum(fg)}</strong></span> iken <span class="math-nowrap"><strong>(g ∘ f)(${fmtNum(x)}) = ${fmtNum(gf)}</strong></span> olur.`;
    }
  }

  function drawQ3() {
    const res = setupCanvas(document.getElementById("q3Canvas"), document.getElementById("q3CanvasWrap"));
    if (!res) return;
    const { ctx, W, H } = res;
    const col = getThemeColors();
    const p = PAIRS.p1;
    const map = makeMapper(W, H, -4.5, 5.5, -5.0, 9.2, true);
    drawCoordBase(ctx, W, H, map, col, 1, 2);

    // Dikey x = q3X kesikli çizgisi
    const px = map.w2x(st.q3X);
    ctx.save();
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke();
    ctx.restore();

    // Doğru çözüm sonrasında iki parabol sonsuz uç oklarıyla çizilir
    if (st.solvedQs.has("q3")) {
      drawCurveRange(ctx, W, H, map, p.fg, null, null, col.exp, 2.8, null, true, true);
      drawCurveRange(ctx, W, H, map, p.gf, null, null, col.inv, 2.8, null, true, true);
    }

    const fg = p.fg(st.q3X);
    const gf = p.gf(st.q3X);
    const dots = [];
    if (Math.abs(st.q3X - 1) < 1e-6) {
      dots.push({ wx: 1, wy: 0, color: col.range, label: fmtPair("P = Q", 1, 0), prefAng: -Math.PI / 4 });
    } else {
      dots.push(
        { wx: 1, wy: 0, color: col.range, label: fmtPair("", 1, 0), prefAng: -Math.PI / 2 },
        { wx: st.q3X, wy: fg, color: col.exp, label: fmtPair("P", st.q3X, fg), prefAng: fg >= gf ? -Math.PI * 0.65 : Math.PI * 0.65 },
        { wx: st.q3X, wy: gf, color: col.inv, label: fmtPair("Q", st.q3X, gf), prefAng: gf > fg ? -Math.PI * 0.35 : Math.PI * 0.35 }
      );
    }
    drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
  }

  document.getElementById("q3XRange").oninput = e => {
    st.q3X = Number(e.target.value);
    renderQ3Probe();
    drawQ3();
  };

  function renderStage3() {
    renderQ3Probe();
    renderSimpleOptions("q3Options", Q3_OPTIONS, st.q3Sel, v => {
      st.q3Sel = v;
      st.solvedQs.delete("q3"); st.checkedErrQs.delete("q3");
      document.getElementById("cardQ3").className = "q-card";
      showFeedback("fbQ3", "", "");
      renderStage3();
      updateStageNav();
    });
    renderSimpleOptions("q4Options", Q4_OPTIONS, st.q4Sel, v => {
      st.q4Sel = v;
      st.solvedQs.delete("q4"); st.checkedErrQs.delete("q4");
      document.getElementById("cardQ4").className = "q-card";
      showFeedback("fbQ4", "", "");
      renderStage3();
      updateStageNav();
    });
    renderSimpleOptions("q5Options", Q5_OPTIONS, st.q5Sel, v => {
      st.q5Sel = v;
      st.solvedQs.delete("q5"); st.checkedErrQs.delete("q5");
      document.getElementById("cardQ5").className = "q-card";
      showFeedback("fbQ5", "", "");
      renderStage3();
      updateStageNav();
    });
    if (st.stage === 2 && st.stage2Slide === 0) drawQ3();
  }

  document.getElementById("btnCheckQ3").onclick = () => {
    if (!st.q3Sel) {
      errSfx();
      showFeedback("fbQ3", "warn", "Lütfen bir gerekçe seçiniz.");
      return;
    }
    if (Math.abs(st.q3X - 1) < 1e-6) {
      errSfx();
      showFeedback("fbQ3", "warn", "Şu anda x₀ = 1 noktasındasınız ve iki değer eşit. İddiayı çürütmek için sürgüyle farklı bir x₀ değeri seçip karşı örnek oluşturunuz.");
      return;
    }
    const isOk = st.q3Sel === "o1";
    document.getElementById("cardQ3").className = `q-card ${isOk ? "ok" : "err"}`;
    if (isOk) {
      okSfx();
      st.solvedQs.add("q3");
      st.checkedErrQs.delete("q3");
      const p = PAIRS.p1;
      showFeedback("fbQ3", "ok", `Doğru! Oluşturduğunuz x₀ = ${fmtNum(st.q3X)} karşı örneğinde (f ∘ g)(${fmtNum(st.q3X)}) = ${fmtNum(p.fg(st.q3X))} ve (g ∘ f)(${fmtNum(st.q3X)}) = ${fmtNum(p.gf(st.q3X))} değerleri farklıdır. Grafikte de iki farklı parabol görünmektedir.`);
    } else {
      errSfx();
      st.solvedQs.delete("q3");
      st.checkedErrQs.add("q3");
      showFeedback("fbQ3", "err", Q3_ERR_MAP[st.q3Sel] || "Tekrar deneyiniz.");
    }
    drawQ3();
    updateStageNav();
  };

  document.getElementById("btnResetQ3").onclick = () => {
    clkSfx();
    st.q3Sel = null;
    st.q3X = 1;
    st.solvedQs.delete("q3");
    st.checkedErrQs.delete("q3");
    document.getElementById("cardQ3").className = "q-card";
    showFeedback("fbQ3", "", "");
    renderStage3();
    updateStageNav();
  };

  [
    {
      key: "q4",
      card: "cardQ4",
      fb: "fbQ4",
      selProp: "q4Sel",
      checkBtn: "btnCheckQ4",
      resetBtn: "btnResetQ4",
      correct: "o1",
      okTxt: "Doğru! f(g(k)) = 4(k + 3) − 1 = 4k + 11 = −5 eşitliğinden 4k = −16 ve k = −4 bulunur.",
      errMap: Q4_ERR_MAP
    },
    {
      key: "q5",
      card: "cardQ5",
      fb: "fbQ5",
      selProp: "q5Sel",
      checkBtn: "btnCheckQ5",
      resetBtn: "btnResetQ5",
      correct: "o1",
      okTxt: "Doğru! İlk hata 1. adımdadır: (f ∘ g)(3) = f(g(3)) olmalıdır. g(3) = 3² + 1 = 10 ve f(10) = 2 · 10 − 5 = 15 bulunur.",
      errMap: Q5_ERR_MAP
    }
  ].forEach(item => {
    document.getElementById(item.checkBtn).onclick = () => {
      const val = st[item.selProp];
      if (!val) {
        errSfx();
        showFeedback(item.fb, "warn", "Lütfen bir seçenek işaretleyiniz.");
        return;
      }
      const isOk = val === item.correct;
      document.getElementById(item.card).className = `q-card ${isOk ? "ok" : "err"}`;
      showFeedback(item.fb, isOk ? "ok" : "err", isOk ? item.okTxt : (item.errMap[val] || "Tekrar deneyiniz."));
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
      renderStage3();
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
      : `5 sorudan ${solved} tanesi doğru tamamlandı. Dilerseniz pencereyi kapatıp kalan soruları da inceleyebilirsiniz.`;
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
    ["discoverCanvasWrap", "q2CanvasWrap", "q3CanvasWrap"].forEach(id => {
      const el = document.getElementById(id);
      if (el) ro.observe(el);
    });
  }
  window.addEventListener("resize", redrawActiveCanvases);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderDiscover();
  renderQ1();
  renderQ2();
  renderStage3();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
