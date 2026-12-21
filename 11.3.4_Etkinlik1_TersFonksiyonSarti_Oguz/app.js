(function () {
  "use strict";

  const mathFrac = (n, d) =>
    `<math><mfrac linethickness="1.6px"><mrow>${n}</mrow><mrow>${d}</mrow></mfrac></math>`;

  // ── Aşama 1: Keşfet Laboratuvarı Verileri ──────────────────────
  const DISC_FNS = {
    g: {
      labelHtml: "g(x) = 2<sup>x</sup>",
      evalFn: x => Math.pow(2, x),
      invFn: y => (y > 0 ? Math.log2(y) : NaN),
      low: 0,
      rangeText: "(0, ∞) = ℝ⁺",
      rows: [
        { x: -1, y: 0.5, pair: "(−1, 1/2)", invPair: "(1/2, −1)", pairHtml: `(−1, ${mathFrac("<mn>1</mn>", "<mn>2</mn>")})`, invPairHtml: `(${mathFrac("<mn>1</mn>", "<mn>2</mn>")}, −1)` },
        { x: 0, y: 1, pair: "(0, 1)", invPair: "(1, 0)" },
        { x: 1, y: 2, pair: "(1, 2)", invPair: "(2, 1)" },
        { x: 2, y: 4, pair: "(2, 4)", invPair: "(4, 2)" }
      ]
    },
    h: {
      labelHtml: "h(x) = 5<sup>x</sup> + 1",
      evalFn: x => Math.pow(5, x) + 1,
      invFn: y => (y > 1 ? Math.log(y - 1) / Math.log(5) : NaN),
      low: 1,
      rangeText: "(1, ∞)",
      rows: [
        { x: -1, y: 1.2, pair: "(−1; 1,2)", invPair: "(1,2; −1)" },
        { x: 0, y: 2, pair: "(0, 2)", invPair: "(2, 0)" },
        { x: 1, y: 6, pair: "(1, 6)", invPair: "(6, 1)" },
        { x: 2, y: 26, pair: "(2, 26)", invPair: "(26, 2)" }
      ]
    },
    p: {
      labelHtml: "p(x) = 3 · 2<sup>x</sup> − 1",
      evalFn: x => 3 * Math.pow(2, x) - 1,
      invFn: y => (y > -1 ? Math.log2((y + 1) / 3) : NaN),
      low: -1,
      rangeText: "(−1, ∞)",
      rows: [
        { x: -1, y: 0.5, pair: "(−1; 0,5)", invPair: "(0,5; −1)" },
        { x: 0, y: 2, pair: "(0, 2)", invPair: "(2, 0)" },
        { x: 1, y: 5, pair: "(1, 5)", invPair: "(5, 1)" },
        { x: 2, y: 11, pair: "(2, 11)", invPair: "(11, 2)" }
      ]
    }
  };

  const CODOMAINS = {
    R: { label: "ℝ", low: -Infinity },
    Rpos: { label: "ℝ⁺ = (0, ∞)", low: 0 },
    gt1: { label: "(1, ∞)", low: 1 },
    gtNeg1: { label: "(−1, ∞)", low: -1 }
  };

  // ── Soru Verileri ──────────────────────────────────────────────
  const Q1_TARGETS = [
    { x: 1, y: 0 },
    { x: 2, y: 1 },
    { x: 4, y: 2 }
  ];

  const Q2_OPTIONS = [
    { id: "R", label: "ℝ" },
    { id: "Rpos", label: "ℝ<sup>+</sup>" },
    { id: "gt1", label: "(1, ∞)" },
    { id: "ge1", label: "[1, ∞)" }
  ];

  const Q3_OPTIONS = [
    { id: "o1", label: "Her iki fonksiyonun da tersi fonksiyondur." },
    { id: "o2", label: "Yalnız f fonksiyonunun tersi fonksiyondur." },
    { id: "o3", label: "Yalnız g fonksiyonunun tersi fonksiyondur." },
    { id: "o4", label: "İki fonksiyonun da tersi fonksiyon değildir." }
  ];

  const Q4_OPTIONS = [
    { id: "o1", label: "(−∞, 2)" },
    { id: "o2", label: "(2, ∞)" },
    { id: "o3", label: "(−∞, 2]" },
    { id: "o4", label: "ℝ<sup>+</sup>" }
  ];

  const Q5_OPTIONS = [
    { id: "o1", label: "Yorum doğrudur; üstel fonksiyonun tersi yalnız pozitif sayılarda tanımlı olabilir." },
    { id: "o2", label: "Yorum yanlıştır; p fonksiyonunun görüntü kümesi (−1, ∞) olduğundan bire bir ve örtendir, tersi fonksiyondur." },
    { id: "o3", label: "Yorum doğrudur; (−1, ∞) aralığındaki negatif değerlere karşılık gelen bir x değeri yoktur." },
    { id: "o4", label: "Yorum yanlıştır; tüm üstel fonksiyonların değer kümesi ℝ alındığında tersleri fonksiyondur." }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    stage: 0,
    stage1Slide: 0,
    stage2Slide: 0,
    theme: "light",
    sound: true,
    started: false,
    discFn: "g",
    discCod: "R",
    discRowIdx: 1, // varsayılan (0, 1) ↔ (1, 0)
    discoveredExact: new Set(),
    q1Pts: [], // [{x, y}]
    q1Checked: false,
    q1Correct: false,
    q2Sel: null,
    q2Checked: false,
    q2Correct: false,
    q3Sel: null,
    q4Sel: null,
    q5Sel: null,
    solvedQs: new Set(), // "q1".."q5"
    checkedErrQs: new Set() // "q1".."q5"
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
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF",
      dark: st.theme === "dark"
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

  function drawCurveYofX(ctx, W, H, map, fn, color, lw) {
    const xMin = map.x2w(0) - 0.5, xMax = map.x2w(W) + 0.5;
    const pts = [];
    for (let i = 0; i <= 400; i++) {
      const x = xMin + (i / 400) * (xMax - xMin);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) >= 1e6) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, null, true, true);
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

  function drawDotLabel(ctx, W, H, map, wx, wy, color, label, dx, dy, surfaceCol) {
    const px = map.w2x(wx), py = map.w2y(wy);
    if (px < -10 || px > W + 10 || py < -10 || py > H + 10) return;
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = surfaceCol;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (label) {
      const m = String(label).match(/^([^/]*?)(\d+)\/(\d+)(.*)$/);
      if (m) {
        const [, pre, num, den, suf] = m;
        const mainFont = "800 12px 'Segoe UI', system-ui, sans-serif";
        const fracFont = "800 9.5px 'Segoe UI', system-ui, sans-serif";
        ctx.font = mainFont;
        const preW = ctx.measureText(pre).width;
        const sufW = ctx.measureText(suf).width;
        ctx.font = fracFont;
        const fracW = Math.max(ctx.measureText(num).width, ctx.measureText(den).width) + 3;
        const tw = preW + fracW + sufW + 12;
        const bh = 28;
        const bx = Math.max(6, Math.min(W - tw - 6, px + dx));
        const by = Math.max(6, Math.min(H - bh - 4, py + dy));
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.roundRect(bx, by, tw, bh, 6); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.textAlign = "left";
        ctx.font = mainFont;
        const midY = by + bh / 2;
        ctx.fillText(pre, bx + 6, midY + 4);
        const fx = bx + 6 + preW;
        ctx.fillText(suf, fx + fracW, midY + 4);
        ctx.font = fracFont;
        ctx.textAlign = "center";
        const fcx = fx + fracW / 2;
        ctx.fillText(num, fcx, midY - 3.5);
        ctx.fillRect(fx + 1, midY - 0.7, fracW - 2, 1.4);
        ctx.fillText(den, fcx, midY + 10);
      } else {
        ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
        const tw = ctx.measureText(label).width + 10;
        const bx = Math.max(6, Math.min(W - tw - 6, px + dx));
        const by = Math.max(6, Math.min(H - 22, py + dy));
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.roundRect(bx, by, tw, 20, 5); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(label, bx + 5, by + 14);
      }
    }
    ctx.restore();
  }

  function drawBandOnY(ctx, W, H, map, lowVal, highVal, fillColor, borderColor, ox) {
    const yTop = highVal === Infinity ? 0 : Math.max(0, Math.min(H, map.w2y(highVal)));
    const yBot = lowVal === -Infinity ? H : Math.max(0, Math.min(H, map.w2y(lowVal)));
    if (yBot <= yTop) return;
    ctx.save();
    ctx.fillStyle = fillColor;
    ctx.fillRect(0, yTop, W, yBot - yTop);
    // y ekseni üzerinde kalın vurgu çubuğu
    ctx.fillStyle = borderColor;
    ctx.fillRect(ox - 4, yTop, 8, yBot - yTop);
    ctx.restore();
  }

  // ── Aşama ve Slayt Navigasyonu ─────────────────────────────────
  function redrawActiveCanvases() {
    if (st.stage === 0) drawDiscover();
    if (st.stage === 1 && st.stage1Slide === 0) drawQ1();
    if (st.stage === 1 && st.stage1Slide === 1) drawQ2();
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
      if (idx === 0) btn.classList.toggle("done", st.discoveredExact.size >= 3);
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
    const fn = DISC_FNS[st.discFn];
    const cod = CODOMAINS[st.discCod];

    document.querySelectorAll("#fnGroup .pill-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.fn === st.discFn);
      b.setAttribute("aria-pressed", String(b.dataset.fn === st.discFn));
    });
    document.querySelectorAll("#codomainGroup .pill-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.cod === st.discCod);
      b.setAttribute("aria-pressed", String(b.dataset.cod === st.discCod));
    });
    document.getElementById("discLegFn").innerHTML = fn.labelHtml;

    const tbody = document.getElementById("discoverTableBody");
    tbody.innerHTML = fn.rows.map((r, i) => `
      <tr class="${i === st.discRowIdx ? "active" : ""}" data-row="${i}" tabindex="0">
        <td>${r.pairHtml || r.pair}</td>
        <td>${r.invPairHtml || r.invPair}</td>
      </tr>
    `).join("");
    tbody.querySelectorAll("tr").forEach(tr => {
      const selectRow = () => { clkSfx(); st.discRowIdx = Number(tr.dataset.row); renderDiscover(); };
      tr.onclick = selectRow;
      tr.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectRow(); } };
    });

    const banner = document.getElementById("discoverStatus");
    if (cod.low === fn.low) {
      st.discoveredExact.add(st.discFn);
      banner.className = "status-banner ok";
      banner.innerHTML = `✓ <strong>Seçilen üstel fonksiyon bire bir ve örtendir; bu nedenle tersi fonksiyondur.</strong> Fonksiyonun görüntü kümesi <strong>${fn.rangeText}</strong> ile seçilen değer kümesi <strong>${cod.label}</strong> birbirine eşittir.`;
    } else if (cod.low < fn.low) {
      banner.className = "status-banner err";
      const lowTxt = cod.low === -Infinity ? "−∞" : String(cod.low).replace("-", "−");
      const fnLowTxt = String(fn.low).replace("-", "−");
      banner.innerHTML = `✕ <strong>Seçilen üstel fonksiyon örten değildir; bu nedenle tersi fonksiyon değildir.</strong> Fonksiyonun görüntü kümesi <strong>${fn.rangeText}</strong> iken değer kümesindeki <strong>(${lowTxt}, ${fnLowTxt}]</strong> aralığındaki elemanlar eşleşmeden kalır.`;
    } else {
      banner.className = "status-banner warn";
      banner.innerHTML = `! <strong>Seçilen aralık bu fonksiyon için geçerli bir değer kümesi değildir.</strong> Bu aralık, fonksiyonun <strong>${fn.rangeText}</strong> görüntü kümesindeki tüm değerleri kapsamaz.`;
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

    const fn = DISC_FNS[st.discFn];
    const cod = CODOMAINS[st.discCod];
    const ox = map.w2x(0);

    // Görüntü kümesi (yeşil) ve açıkta kalan bölge (kırmızı)
    drawBandOnY(ctx, W, H, map, fn.low, Infinity,
      col.dark ? "rgba(52,211,153,0.10)" : "rgba(9,109,96,0.08)", col.range, ox);
    if (cod.low < fn.low) {
      drawBandOnY(ctx, W, H, map, cod.low, fn.low,
        col.dark ? "rgba(251,113,133,0.18)" : "rgba(190,18,60,0.13)", col.uncov, ox);
    }

    // y = x doğrusu
    drawClippedPolylineWithArrows(
      ctx,
      [{ x: map.w2x(-100), y: map.w2y(-100) }, { x: map.w2x(100), y: map.w2y(100) }],
      W, H, col.sym, 2, [7, 5], true, true
    );

    // Fonksiyon (mavi) ve fonksiyonun tersi (turuncu)
    drawCurveYofX(ctx, W, H, map, fn.evalFn, col.exp, 3);
    drawCurveXofY(ctx, W, H, map, fn.evalFn, col.inv, 2.8, null);

    // Seçili tablo satırındaki nokta çifti
    const row = fn.rows[st.discRowIdx];
    if (row) {
      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(map.w2x(row.x), map.w2y(row.y));
      ctx.lineTo(map.w2x(row.y), map.w2y(row.x));
      ctx.stroke();
      ctx.restore();
      drawDotLabel(ctx, W, H, map, row.x, row.y, col.exp, row.pair, -48, -26, col.surface);
      drawDotLabel(ctx, W, H, map, row.y, row.x, col.inv, row.invPair, 8, 8, col.surface);
    }
  }

  document.querySelectorAll("#fnGroup .pill-btn").forEach(b => {
    b.onclick = () => { clkSfx(); st.discFn = b.dataset.fn; renderDiscover(); };
  });
  document.querySelectorAll("#codomainGroup .pill-btn").forEach(b => {
    b.onclick = () => { clkSfx(); st.discCod = b.dataset.cod; renderDiscover(); };
  });

  // ── Aşama 2: Soru 1 (Etkileşimli Nokta İşaretleme) ─────────────
  const q1Canvas = document.getElementById("q1Canvas");
  const q1Wrap = document.getElementById("q1CanvasWrap");
  let q1LastMap = null;

  function drawQ1() {
    const q1Leg = document.getElementById("q1LegInv");
    if (q1Leg) q1Leg.innerHTML = st.q1Correct
      ? "Ters fonksiyon g<sup>−1</sup>(x) = log<sub>2</sub>x"
      : "Ters fonksiyon g<sup>−1</sup> — kontrol sonrası";
    const setup = setupCanvas(q1Canvas, q1Wrap);
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -2.5, 5.5, -2.5, 5.5);
    q1LastMap = map;
    drawCoordBase(ctx, W, H, map, col);

    // y = x doğrusu
    drawClippedPolylineWithArrows(
      ctx,
      [{ x: map.w2x(-100), y: map.w2y(-100) }, { x: map.w2x(100), y: map.w2y(100) }],
      W, H, col.sym, 2, [7, 5], true, true
    );

    // g(x) = 2^x
    drawCurveYofX(ctx, W, H, map, x => Math.pow(2, x), col.exp, 3);

    // Doğru cevap verildiğinde log2(x) eğrisini ve simetri çizgilerini göster
    if (st.q1Correct) {
      drawCurveXofY(ctx, W, H, map, y => Math.pow(2, y), col.inv, 3, null);
      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      for (const [gx, gy] of [[0, 1], [1, 2], [2, 4]]) {
        ctx.beginPath();
        ctx.moveTo(map.w2x(gx), map.w2y(gy));
        ctx.lineTo(map.w2x(gy), map.w2y(gx));
        ctx.stroke();
      }
      ctx.restore();
    }

    // Verilen noktalar A, B, C
    drawDotLabel(ctx, W, H, map, 0, 1, col.exp, "A(0, 1)", -58, -14, col.surface);
    drawDotLabel(ctx, W, H, map, 1, 2, col.exp, "B(1, 2)", -56, -24, col.surface);
    drawDotLabel(ctx, W, H, map, 2, 4, col.exp, "C(2, 4)", -56, -24, col.surface);

    // Öğrencinin işaretlediği noktalar
    st.q1Pts.forEach(pt => {
      const isMatch = Q1_TARGETS.some(t => t.x === pt.x && t.y === pt.y);
      const color = st.q1Checked ? (isMatch ? col.range : col.uncov) : col.inv;
      drawDotLabel(ctx, W, H, map, pt.x, pt.y, color, `(${pt.x}, ${pt.y})`, 8, 8, col.surface);
    });
  }

  function renderQ1Chips() {
    document.getElementById("q1PtCount").textContent = String(st.q1Pts.length);
    const list = document.getElementById("q1ChipList");
    if (st.q1Pts.length === 0) {
      list.innerHTML = `<span style="font-size:13.5px;color:var(--ms-text-muted);">Henüz nokta işaretlenmedi.</span>`;
    } else {
      list.innerHTML = st.q1Pts.map((pt, i) => `
        <span class="pt-chip">(${pt.x}, ${pt.y}) <button type="button" data-rm-pt="${i}" aria-label="(${pt.x}, ${pt.y}) noktasını kaldır">✕</button></span>
      `).join("");
      list.querySelectorAll("[data-rm-pt]").forEach(b => {
        b.onclick = () => {
          clkSfx();
          st.q1Pts.splice(Number(b.dataset.rmPt), 1);
          st.q1Checked = false;
          st.q1Correct = false;
          st.solvedQs.delete("q1");
          st.checkedErrQs.delete("q1");
          showFeedback("fbQ1", "", "");
          document.getElementById("cardQ1").className = "q-card";
          renderQ1Chips();
          drawQ1();
          updateStageNav();
        };
      });
    }
  }

  function toggleQ1Point(x, y) {
    const idx = st.q1Pts.findIndex(p => p.x === x && p.y === y);
    if (idx >= 0) {
      st.q1Pts.splice(idx, 1);
    } else {
      if (st.q1Pts.length >= 3) {
        errSfx();
        showFeedback("fbQ1", "warn", "En fazla 3 nokta işaretleyebilirsiniz. Yeni bir nokta eklemek için önce işaretlediğiniz noktalardan birini kaldırınız.");
        return;
      }
      st.q1Pts.push({ x, y });
    }
    st.q1Checked = false;
    st.q1Correct = false;
    st.solvedQs.delete("q1");
    st.checkedErrQs.delete("q1");
    showFeedback("fbQ1", "", "");
    document.getElementById("cardQ1").className = "q-card";
    renderQ1Chips();
    drawQ1();
    updateStageNav();
  }

  q1Canvas.addEventListener("pointerdown", e => {
    if (!q1LastMap) return;
    const rect = q1Canvas.getBoundingClientRect();
    const wx = Math.round(q1LastMap.x2w(e.clientX - rect.left));
    const wy = Math.round(q1LastMap.y2w(e.clientY - rect.top));
    if (wx < -2 || wx > 5 || wy < -2 || wy > 5) return;
    clkSfx();
    toggleQ1Point(wx, wy);
  });

  document.getElementById("btnAddPt").onclick = () => {
    clkSfx();
    const x = Number(document.getElementById("selPtX").value);
    const y = Number(document.getElementById("selPtY").value);
    if (st.q1Pts.some(p => p.x === x && p.y === y)) return;
    toggleQ1Point(x, y);
  };

  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx();
    st.q1Pts = [];
    st.q1Checked = false;
    st.q1Correct = false;
    st.solvedQs.delete("q1");
    st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card";
    showFeedback("fbQ1", "", "");
    renderQ1Chips();
    drawQ1();
    updateStageNav();
  };

  document.getElementById("btnCheckQ1").onclick = () => {
    if (st.q1Pts.length < 3) {
      errSfx();
      showFeedback("fbQ1", "warn", `Lütfen 3 simetrik nokta işaretleyiniz (${st.q1Pts.length} / 3 işaretlendi).`);
      return;
    }
    st.q1Checked = true;
    const hits = Q1_TARGETS.filter(t => st.q1Pts.some(p => p.x === t.x && p.y === t.y)).length;
    if (hits === 3) {
      okSfx();
      st.q1Correct = true;
      st.solvedQs.add("q1");
      st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card ok";
      showFeedback("fbQ1", "ok", "✓ Doğru. (1, 0), (2, 1) ve (4, 2) noktaları işaretlendi; bu noktalardan geçen g⁻¹(x) = log₂x grafiği çizildi.");
    } else {
      errSfx();
      st.q1Correct = false;
      st.solvedQs.delete("q1");
      st.checkedErrQs.add("q1");
      document.getElementById("cardQ1").className = "q-card err";
      showFeedback("fbQ1", "err", `${hits} / 3 nokta doğru. Her (x, y) noktası için (y, x) simetriğini işaretleyiniz.`);
    }
    drawQ1();
    updateStageNav();
  };

  // ── Aşama 2: Soru 2 (Canlı Grafik Destekli Değer Kümesi) ───────
  function drawQ2() {
    const setup = setupCanvas(document.getElementById("q2Canvas"), document.getElementById("q2CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -3, 3, -1.5, 6);
    drawCoordBase(ctx, W, H, map, col);
    const ox = map.w2x(0);

    drawBandOnY(ctx, W, H, map, 1, Infinity,
      col.dark ? "rgba(52,211,153,0.12)" : "rgba(9,109,96,0.09)", col.range, ox);

    if (st.q2Sel === "R") {
      drawBandOnY(ctx, W, H, map, -Infinity, 1,
        col.dark ? "rgba(251,113,133,0.20)" : "rgba(190,18,60,0.14)", col.uncov, ox);
    } else if (st.q2Sel === "Rpos") {
      drawBandOnY(ctx, W, H, map, 0, 1,
        col.dark ? "rgba(251,113,133,0.22)" : "rgba(190,18,60,0.16)", col.uncov, ox);
    } else if (st.q2Sel === "ge1") {
      // y = 1 çizgisi kırmızı vurgulu (1 değeri görüntüde yok)
      const y1 = map.w2y(1);
      ctx.save();
      ctx.strokeStyle = col.uncov;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y1); ctx.stroke();
      ctx.restore();
    }

    // y = 1 doğrusu
    const y1 = map.w2y(1);
    ctx.save();
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y1); ctx.stroke();
    ctx.restore();

    drawCurveYofX(ctx, W, H, map, x => Math.pow(5, x) + 1, col.exp, 3);
  }

  function renderQ2() {
    const host = document.getElementById("q2Options");
    host.innerHTML = Q2_OPTIONS.map(o => `
      <button type="button" class="opt-btn ${st.q2Sel === o.id ? "selected" : ""}" data-q2="${o.id}" aria-pressed="${st.q2Sel === o.id}">${o.label}</button>
    `).join("");
    host.querySelectorAll("[data-q2]").forEach(b => {
      b.onclick = () => {
        clkSfx();
        st.q2Sel = b.dataset.q2;
        st.q2Checked = false;
        st.q2Correct = false;
        st.solvedQs.delete("q2");
        st.checkedErrQs.delete("q2");
        showFeedback("fbQ2", "", "");
        document.getElementById("cardQ2").className = "q-card";
        renderQ2();
        updateStageNav();
      };
    });
    drawQ2();
  }

  document.getElementById("btnResetQ2").onclick = () => {
    clkSfx();
    st.q2Sel = null;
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
    if (!st.q2Sel) {
      errSfx();
      showFeedback("fbQ2", "warn", "Lütfen bir değer kümesi seçiniz.");
      return;
    }
    st.q2Checked = true;
    if (st.q2Sel === "gt1") {
      okSfx();
      st.q2Correct = true;
      st.solvedQs.add("q2");
      st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card ok";
      showFeedback("fbQ2", "ok", "✓ Doğru. Her x ∈ ℝ için 5ˣ &gt; 0 olduğundan k(x) &gt; 1 elde edilir; 1 sayısı görüntü kümesine dâhil değildir. Fonksiyonun görüntü kümesi (1, ∞) olduğu için A = (1, ∞) olmalıdır.");
    } else {
      errSfx();
      st.q2Correct = false;
      st.solvedQs.delete("q2");
      st.checkedErrQs.add("q2");
      document.getElementById("cardQ2").className = "q-card err";
      const extra = st.q2Sel === "ge1" ? "k(x) = 1 eşitliğini sağlayan bir x gerçek sayısı olmadığından 1 sayısı görüntü kümesine dâhil edilemez." : "Grafikte kırmızı bölgedeki değerler eşleşmeden kaldığından fonksiyon örten olmaz.";
      showFeedback("fbQ2", "err", `✕ ${extra} Doğru seçenek (1, ∞) aralığıdır.`);
    }
    updateStageNav();
  };

  // ── Aşama 3: Soru 3–5 ──────────────────────────────────────────
  function drawQ4() {
    const setup = setupCanvas(document.getElementById("q4Canvas"), document.getElementById("q4CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const map = makeMapper(W, H, -3, 4, -4, 4);
    drawCoordBase(ctx, W, H, map, col);

    const y2 = map.w2y(2);
    ctx.save();
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(0, y2); ctx.lineTo(W, y2); ctx.stroke();
    ctx.restore();

    drawCurveYofX(ctx, W, H, map, x => -Math.pow(1 / 3, x) + 2, col.exp, 3);
    drawDotLabel(ctx, W, H, map, 0, 1, col.exp, "(0, 1)", 8, 8, col.surface);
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
      okTxt: "✓ Doğru. f fonksiyonu ℝ değer kümesinde örten değildir; g fonksiyonu ise ℝ⁺ değer kümesinde bire bir ve örten olduğundan g fonksiyonunun tersi fonksiyondur.",
      errTxt: "✕ Her x ∈ ℝ için 3ˣ &gt; 0 olduğundan her iki fonksiyonun da görüntü kümesi ℝ⁺ olur. Yalnız değer kümesi ℝ⁺ olan g fonksiyonu örtendir ve g fonksiyonunun tersi fonksiyondur."
    },
    {
      key: "q4", selProp: "q4Sel", correct: "o1", card: "cardQ4", fb: "fbQ4",
      checkBtn: "btnCheckQ4", resetBtn: "btnResetQ4",
      okTxt: `✓ Doğru. Her x ∈ ℝ için −(${mathFrac("<mn>1</mn>", "<mn>3</mn>")})ˣ &lt; 0 olduğundan n(x) &lt; 2 olur; n fonksiyonunun görüntü kümesi (−∞, 2) aralığıdır.`,
      errTxt: `✕ n fonksiyonunun grafiği y = 2 doğrusunun altında yer alır ve n fonksiyonu 2 değerini almaz. Fonksiyonun örten olması için A = (−∞, 2) olmalıdır.`
    },
    {
      key: "q5", selProp: "q5Sel", correct: "o2", card: "cardQ5", fb: "fbQ5",
      checkBtn: "btnCheckQ5", resetBtn: "btnResetQ5",
      okTxt: "✓ Doğru. Her x ∈ ℝ için 3 · 2ˣ − 1 &gt; −1 olduğundan p fonksiyonunun görüntü kümesi, değer kümesi olan (−1, ∞) kümesine eşittir; p fonksiyonu bire bir ve örten olduğu için bu fonksiyonun tersi fonksiyondur.",
      errTxt: "✕ Değer kümesinde negatif sayıların bulunması, p fonksiyonunun tersinin fonksiyon olmasına engel değildir. p fonksiyonunun görüntü kümesi olan (−1, ∞), değer kümesine eşit olduğundan öğrencinin yorumu yanlıştır."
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
    ["discoverCanvasWrap", "q1CanvasWrap", "q2CanvasWrap", "q4CanvasWrap"].forEach(id => {
      const el = document.getElementById(id);
      if (el) ro.observe(el);
    });
  }
  window.addEventListener("resize", redrawActiveCanvases);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderDiscover();
  renderQ1Chips();
  renderQ2();
  renderStage2();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
