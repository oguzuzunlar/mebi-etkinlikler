(function () {
  "use strict";

  const F_LIB = {
    lin2: { name: "2x", fn: x => 2 * x },
    negx: { name: "−x", fn: x => -x },
    quad1: { name: "x² − 1", fn: x => x * x - 1 },
    quad2: { name: "−x² + 3", fn: x => -x * x + 3 }
  };

  const G_LIB = {
    half: { name: "0,5x", fn: x => 0.5 * x },
    neghalf: { name: "−0,5x", fn: x => -0.5 * x },
    halfsq: { name: "0,5x²", fn: x => 0.5 * x * x },
    plus1: { name: "x + 1", fn: x => x + 1 }
  };

  // Doğrulanmış 16 bileşke kombinasyonu
  const COMBO_META = {
    "lin2:half":     { expr: "(g ∘ f)(x) = x", mono: "Artan", parity: "Tek", inj: "Bire bir", ext: "Yok", note: "İki artan tek fonksiyonun bileşkesi artan ve tektir." },
    "lin2:neghalf":  { expr: "(g ∘ f)(x) = −x", mono: "Azalan", parity: "Tek", inj: "Bire bir", ext: "Yok", note: "Artan f fonksiyonu ile azalan g fonksiyonunun bileşkesi olan g ∘ f fonksiyonu azalan olur." },
    "lin2:halfsq":   { expr: "(g ∘ f)(x) = 2x²", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (0)", note: "f tek, g çift olduğundan g ∘ f çift olur." },
    "lin2:plus1":    { expr: "(g ∘ f)(x) = 2x + 1", mono: "Artan", parity: "Ne tek ne çift", inj: "Bire bir", ext: "Yok", note: "İki artan bire bir fonksiyonun bileşkesi artan ve bire birdir." },

    "negx:half":     { expr: "(g ∘ f)(x) = −0,5x", mono: "Azalan", parity: "Tek", inj: "Bire bir", ext: "Yok", note: "Azalan f fonksiyonu ile artan g fonksiyonunun bileşkesi olan g ∘ f fonksiyonu azalan olur." },
    "negx:neghalf":  { expr: "(g ∘ f)(x) = 0,5x", mono: "Artan", parity: "Tek", inj: "Bire bir", ext: "Yok", note: "İki azalan fonksiyonun bileşkesi artan olur." },
    "negx:halfsq":   { expr: "(g ∘ f)(x) = 0,5x²", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (0)", note: "f tek, g çift olduğundan g ∘ f çift olur." },
    "negx:plus1":    { expr: "(g ∘ f)(x) = −x + 1", mono: "Azalan", parity: "Ne tek ne çift", inj: "Bire bir", ext: "Yok", note: "Azalan f fonksiyonu ile artan g fonksiyonunun bileşkesi olan g ∘ f fonksiyonu azalan olur." },

    "quad1:half":    { expr: "(g ∘ f)(x) = 0,5x² − 0,5", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (−0,5)", note: "f çift olduğu için g ∘ f çift olur; g artan olduğundan minimum korunur." },
    "quad1:neghalf": { expr: "(g ∘ f)(x) = −0,5x² + 0,5", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Maksimumu var (0,5)", note: "f çift olduğu için g ∘ f çift olur; g azalan olduğundan minimum maksimuma dönüşür." },
    "quad1:halfsq":  { expr: "(g ∘ f)(x) = 0,5(x² − 1)²", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (0)", note: "f çift olduğu için g ∘ f fonksiyonu da çift olur; g ∘ f fonksiyonu x = ±1 noktalarında 0 değerini alır." },
    "quad1:plus1":   { expr: "(g ∘ f)(x) = x²", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (0)", note: "g ne tek ne çift olsa da f çift olduğu için g ∘ f çift olur." },

    "quad2:half":    { expr: "(g ∘ f)(x) = −0,5x² + 1,5", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Maksimumu var (1,5)", note: "f çift olduğu için g ∘ f çift olur; g artan olduğundan maksimum korunur." },
    "quad2:neghalf": { expr: "(g ∘ f)(x) = 0,5x² − 1,5", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (−1,5)", note: "g azalan olduğu için f fonksiyonunun maksimumu minimuma dönüşür." },
    "quad2:halfsq":  { expr: "(g ∘ f)(x) = 0,5(−x² + 3)²", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Minimumu var (0)", note: `f çift olduğu için g ∘ f fonksiyonu da çift olur; g ∘ f fonksiyonu <span class="math-nowrap">x = ±<math><msqrt><mn>3</mn></msqrt></math></span> noktalarında 0 değerini alır.` },
    "quad2:plus1":   { expr: "(g ∘ f)(x) = −x² + 4", mono: "Aralığa göre artan / azalan", parity: "Çift", inj: "Bire bir değil", ext: "Maksimumu var (4)", note: "g ne tek ne çift olsa da f çift olduğu için g ∘ f çift olur." }
  };

  // ── Aşama 2: Soru 1 ve Soru 2 Verileri ─────────────────────────
  const Q1_ROWS = [
    { id: "r1", title: "1. f azalan ve g azalan ise g ∘ f fonksiyonunun artanlık-azalanlık durumu nedir?", correct: "Artan", opts: ["Artan", "Azalan", "Belirlenemez"] },
    { id: "r2", title: "2. f çift ve g ne tek ne çift ise g ∘ f fonksiyonunun teklik-çiftlik durumu nedir?", correct: "Çift", opts: ["Tek", "Çift", "Ne tek ne çift"] },
    { id: "r3", title: "3. f tek ve g çift ise g ∘ f fonksiyonunun teklik-çiftlik durumu nedir?", correct: "Çift", opts: ["Tek", "Çift", "Ne tek ne çift"] },
    { id: "r4", title: "4. f fonksiyonunun maksimumu var ve g azalan ise g ∘ f fonksiyonunun maksimum-minimum durumu nedir?", correct: "Minimumu var", opts: ["Maksimumu var", "Minimumu var", "Maksimum ve minimumu yok"] }
  ];

  const Q2_STEPS = [
    {
      id: "s1",
      title: "1. Adım: f fonksiyonu gerçek sayılarda azalan olduğu için:",
      correct: "s1a",
      options: [
        { id: "s1a", label: "∀x<sub>1</sub>, x<sub>2</sub> ∈ ℝ için x<sub>1</sub> &lt; x<sub>2</sub> ⇒ f(x<sub>1</sub>) &gt; f(x<sub>2</sub>) olur." },
        { id: "s1b", label: "∀x<sub>1</sub>, x<sub>2</sub> ∈ ℝ için x<sub>1</sub> &lt; x<sub>2</sub> ⇒ f(x<sub>1</sub>) &lt; f(x<sub>2</sub>) olur." }
      ]
    },
    {
      id: "s2",
      title: "2. Adım: g fonksiyonu gerçek sayılarda artan olduğu için:",
      correct: "s2b",
      options: [
        { id: "s2a", label: "∀x<sub>3</sub>, x<sub>4</sub> ∈ ℝ için x<sub>3</sub> &lt; x<sub>4</sub> ⇒ g(x<sub>3</sub>) &gt; g(x<sub>4</sub>) olur." },
        { id: "s2b", label: "∀x<sub>3</sub>, x<sub>4</sub> ∈ ℝ için x<sub>3</sub> &lt; x<sub>4</sub> ⇒ g(x<sub>3</sub>) &lt; g(x<sub>4</sub>) olur." }
      ]
    },
    {
      id: "s3",
      title: "3. Adım: g artan ve f(x<sub>1</sub>) &gt; f(x<sub>2</sub>) olduğundan:",
      correct: "s3b",
      options: [
        { id: "s3a", label: "g(f(x<sub>1</sub>)) &lt; g(f(x<sub>2</sub>)) elde edilir ve g ∘ f artan olur." },
        { id: "s3b", label: "g(f(x<sub>1</sub>)) &gt; g(f(x<sub>2</sub>)) elde edilir; dolayısıyla x<sub>1</sub> &lt; x<sub>2</sub> iken (g ∘ f)(x<sub>1</sub>) &gt; (g ∘ f)(x<sub>2</sub>) olduğundan g ∘ f azalan olur." }
      ]
    }
  ];

  // ── Aşama 3: Soru 3 ve Soru 4 Verileri ─────────────────────────
  const Q3_OPTIONS = [
    { id: "o1", label: "h fonksiyonu (−∞, 2] aralığında azalan, [2, ∞) aralığında artandır." },
    { id: "o2", label: "h fonksiyonunun minimum değeri −1 olup bu değeri x = 2 noktasında alır." },
    { id: "o3", label: "h fonksiyonunun sıfırları x = 1 ve x = 3 noktalarıdır." },
    { id: "o4", label: "h fonksiyonunun grafiği y eksenine göre simetrik olduğundan h çift fonksiyondur." }
  ];

  const Q4_OPTIONS = [
    { id: "o1", label: "Yorum doğrudur; dıştaki g fonksiyonu bire bir değilse bileşke fonksiyon da bire bir olamaz." },
    { id: "o2", label: "Yorum yanlıştır; f fonksiyonunun görüntü kümesi, g fonksiyonunun bire bir olduğu bir alt kümede kalırsa g ∘ f fonksiyonu bire bir olabilir." },
    { id: "o3", label: "Yorum doğrudur; bir bileşke fonksiyonun bire bir olması için f fonksiyonunun bire bir olması gerekmez." },
    { id: "o4", label: "Yorum yanlıştır; yalnız f fonksiyonunun bire bir olması tüm gerçek sayılarda g ∘ f fonksiyonunu bire bir yapar." }
  ];

  const STAGE_SLIDES = {
    1: [{ cardId: "cardQ1", key: "q1", label: "Soru 1" }, { cardId: "cardQ2", key: "q2", label: "Soru 2" }],
    2: [{ cardId: "cardQ3", key: "q3", label: "Soru 3" }, { cardId: "cardQ4", key: "q4", label: "Soru 4" }]
  };

  const st = {
    stage: 0, stage1Slide: 0, stage2Slide: 0, theme: "light", sound: true, started: false,
    fKey: "lin2", gKey: "half", explored: new Set(["lin2:half"]),
    q1Sel: { r1: null, r2: null, r3: null, r4: null }, q1Checked: false,
    q2Sel: { s1: null, s2: null, s3: null }, q2Checked: false,
    q3Sel: null, q4Sel: null,
    solvedQs: new Set(), checkedErrQs: new Set()
  };

  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine"; o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.09));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.09));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const errSfx = () => beep(220, 0.14, "sawtooth");
  const clkSfx = () => beep(420, 0.04, "sine");

  function showFeedback(id, cls, html) {
    const el = document.getElementById(id); if (!el) return;
    if (!html) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false; el.className = `item-feedback ${cls}`; el.innerHTML = html;
  }

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F7F6FC",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DDD9F0",
      axis: cs.getPropertyValue("--col-axis").trim() || "#1B1842",
      f: cs.getPropertyValue("--col-f").trim() || "#2563EB",
      g: cs.getPropertyValue("--col-g").trim() || "#059669",
      comp: cs.getPropertyValue("--col-comp").trim() || "#E11D48",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#55527A",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function setupCanvas(canvas, wrap) {
    if (!canvas || !wrap || wrap.offsetParent === null) return null;
    const rect = wrap.getBoundingClientRect();
    const W = Math.max(240, Math.floor(rect.width)), H = Math.max(210, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W, H };
  }

  function makeMapper(W, H, xMinW, xMaxW, yMinW, yMaxW) {
    const sx = W / (xMaxW - xMinW), sy = H / (yMaxW - yMinW);
    return {
      w2x: x => (x - xMinW) * sx,
      w2y: y => H - (y - yMinW) * sy,
      x2w: px => xMinW + px / sx,
      y2w: py => yMinW + (H - py) / sy
    };
  }

  function drawCoordBase(ctx, W, H, map, col) {
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);
    const xMin = map.x2w(0), xMax = map.x2w(W), yMin = map.y2w(H), yMax = map.y2w(0);
    ctx.strokeStyle = col.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) { const px = Math.round(map.w2x(x)) + 0.5; ctx.moveTo(px, 0); ctx.lineTo(px, H); }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) { const py = Math.round(map.w2y(y)) + 0.5; ctx.moveTo(0, py); ctx.lineTo(W, py); }
    ctx.stroke();

    const ox = map.w2x(0), oy = map.w2y(0);
    ctx.strokeStyle = col.axis; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(8, oy); ctx.lineTo(W - 8, oy);
    ctx.moveTo(ox, H - 8); ctx.lineTo(ox, 8);
    ctx.stroke();

    const head = (x, y, ang) => {
      ctx.fillStyle = col.axis; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
      ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill();
    };
    head(W - 8, oy, 0); head(8, oy, Math.PI); head(ox, 8, -Math.PI / 2); head(ox, H - 8, Math.PI / 2);

    ctx.fillStyle = col.axis; ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("x", W - 20, oy - 9); ctx.fillText("y", ox + 9, 19);
    ctx.fillStyle = col.muted; ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "center";
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      if (x === 0) continue; const px = map.w2x(x);
      if (px > 18 && px < W - 18) ctx.fillText(String(x).replace("-", "−"), px, oy + 14);
    }
    ctx.textAlign = "right";
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      if (y === 0) continue; const py = map.w2y(y);
      if (py > 18 && py < H - 16) ctx.fillText(String(y).replace("-", "−"), ox - 6, py + 4);
    }
    ctx.fillText("O", ox - 6, oy + 14); ctx.textAlign = "left";
  }

  function drawChevron(ctx, x, y, ang, color, size, lw) {
    ctx.save(); ctx.setLineDash([]); ctx.strokeStyle = color; ctx.lineWidth = lw;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - size * Math.cos(ang - 0.48), y - size * Math.sin(ang - 0.48));
    ctx.lineTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang + 0.48), y - size * Math.sin(ang + 0.48));
    ctx.stroke(); ctx.restore();
  }

  function clipSeg(x0, y0, x1, y1, minX, minY, maxX, maxY) {
    const dx = x1 - x0, dy = y1 - y0; let t0 = 0, t1 = 1;
    const p = [-dx, dx, -dy, dy], q = [x0 - minX, maxX - x0, y0 - minY, maxY - y0];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; }
      else { const t = q[i] / p[i]; if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; } }
    }
    return { x0: x0 + t0 * dx, y0: y0 + t0 * dy, x1: x0 + t1 * dx, y1: y0 + t1 * dy };
  }

  function drawCurveInf(ctx, W, H, map, fn, color, lw, dash) {
    const xL = map.x2w(0) - 0.4, xR = map.x2w(W) + 0.4;
    const pts = [];
    for (let i = 0; i <= 260; i++) {
      const x = xL + (i / 260) * (xR - xL), y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) > 1e5) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    const chains = []; let cur = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1]; if (!a || !b) { cur = null; continue; }
      const seg = clipSeg(a.x, a.y, b.x, b.y, 8, 8, W - 8, H - 8);
      if (!seg) { cur = null; continue; }
      if (!cur || Math.hypot(cur[cur.length - 1].x - seg.x0, cur[cur.length - 1].y - seg.y0) > 2) {
        cur = [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }]; chains.push(cur);
      } else cur.push({ x: seg.x1, y: seg.y1 });
    }
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash);
    for (const ch of chains) {
      if (ch.length < 2) continue;
      ctx.beginPath(); ctx.moveTo(ch[0].x, ch[0].y);
      for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y);
      ctx.stroke();
    }
    ctx.restore();
    if (chains.length > 0) {
      const fCh = chains[0], lCh = chains[chains.length - 1];
      if (fCh.length >= 2) {
        const ref = fCh[Math.min(4, fCh.length - 1)];
        drawChevron(ctx, fCh[0].x, fCh[0].y, Math.atan2(fCh[0].y - ref.y, fCh[0].x - ref.x), color, 8.5, Math.max(2, lw * 0.8));
      }
      if (lCh.length >= 2) {
        const end = lCh[lCh.length - 1], ref = lCh[Math.max(0, lCh.length - 5)];
        drawChevron(ctx, end.x, end.y, Math.atan2(end.y - ref.y, end.x - ref.x), color, 8.5, Math.max(2, lw * 0.8));
      }
    }
  }

  function drawSmartDots(ctx, W, H, map, items, surfaceCol) {
    const pts = items.map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }));
    pts.forEach(p => {
      ctx.save(); ctx.fillStyle = p.color; ctx.strokeStyle = surfaceCol; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(p.px, p.py, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
    });
    const placed = []; const bh = 20;
    ctx.save(); ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    pts.forEach(p => {
      const tw = ctx.measureText(p.label).width + 10;
      let chosen = null, best = Infinity, foundZero = false;
      for (const r of [24, 38, 54]) {
        for (const off of [0, 0.6, -0.6, 1.2, -1.2, Math.PI]) {
          const ang = (p.prefAng || -Math.PI / 4) + off;
          const bx = Math.max(6, Math.min(W - tw - 6, p.px + Math.cos(ang) * r - tw / 2));
          const by = Math.max(6, Math.min(H - bh - 6, p.py + Math.sin(ang) * r - bh / 2));
          let ov = 0;
          for (const b of placed) ov += Math.max(0, Math.min(bx + tw + 4, b.x + b.w) - Math.max(bx - 4, b.x)) * Math.max(0, Math.min(by + bh + 4, b.y + b.h) - Math.max(by - 4, b.y));
          for (const d of pts) if (d.px >= bx - 8 && d.px <= bx + tw + 8 && d.py >= by - 8 && d.py <= by + bh + 8) ov += 400;
          if (ov === 0) { chosen = { x: bx, y: by, w: tw, h: bh }; foundZero = true; break; }
          if (ov + r * 0.2 < best) { best = ov + r * 0.2; chosen = { x: bx, y: by, w: tw, h: bh }; }
        }
        if (foundZero) break;
      }
      if (!chosen) return;
      placed.push(chosen);
      ctx.fillStyle = p.color; ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  function redrawActive() {
    if (st.stage === 0) drawDiscover();
    if (st.stage === 2 && st.stage2Slide === 0) drawQ3();
  }

  function updateSlides(redraw) {
    STAGE_SLIDES[1].forEach((s, i) => { const c = document.getElementById(s.cardId); if (c) c.hidden = i !== st.stage1Slide; });
    document.getElementById("stage1Counter").textContent = `${st.stage1Slide + 1} / 2`;
    document.getElementById("btnStage1Prev").textContent = st.stage1Slide === 0 ? "← 1. Aşamaya Dön" : "← Önceki Soru";
    document.getElementById("btnStage1Next").textContent = st.stage1Slide === 1 ? "3. Aşamaya Geç →" : "Sonraki Soru →";

    STAGE_SLIDES[2].forEach((s, i) => { const c = document.getElementById(s.cardId); if (c) c.hidden = i !== st.stage2Slide; });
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
      btn.classList.toggle("active", active); btn.classList.toggle("done", done); btn.classList.toggle("err", err);
      btn.textContent = done ? `✓ ${meta.label}` : meta.label;
      if (active) btn.setAttribute("aria-current", "step"); else btn.removeAttribute("aria-current");
    });
    if (redraw) requestAnimationFrame(redrawActive);
  }

  function updateStageNav() {
    document.querySelectorAll(".stage-tab").forEach(btn => {
      const idx = Number(btn.dataset.stage);
      btn.classList.toggle("active", idx === st.stage);
      if (idx === 0) btn.classList.toggle("done", st.explored.size >= 3);
      if (idx === 1) btn.classList.toggle("done", st.solvedQs.has("q1") && st.solvedQs.has("q2"));
      if (idx === 2) btn.classList.toggle("done", st.solvedQs.has("q3") && st.solvedQs.has("q4"));
      if (idx === st.stage) btn.setAttribute("aria-current", "step"); else btn.removeAttribute("aria-current");
    });
    for (let i = 0; i < 3; i++) { const p = document.getElementById(`stagePanel_${i}`); if (p) p.hidden = i !== st.stage; }
    updateSlides(false);
    requestAnimationFrame(redrawActive);
  }

  function goToStage(idx) { clkSfx(); st.stage = idx; updateStageNav(); }
  function goToSlide(sIdx, iIdx) { clkSfx(); if (sIdx === 1) st.stage1Slide = iIdx; if (sIdx === 2) st.stage2Slide = iIdx; updateSlides(true); }

  function renderDiscover() {
    const fObj = F_LIB[st.fKey], gObj = G_LIB[st.gKey];
    const meta = COMBO_META[`${st.fKey}:${st.gKey}`];
    st.explored.add(`${st.fKey}:${st.gKey}`);

    document.querySelectorAll("#innerGroup .pill-btn").forEach(b => {
      const a = b.dataset.f === st.fKey; b.classList.toggle("active", a); b.setAttribute("aria-pressed", String(a));
    });
    document.querySelectorAll("#outerGroup .pill-btn").forEach(b => {
      const a = b.dataset.g === st.gKey; b.classList.toggle("active", a); b.setAttribute("aria-pressed", String(a));
    });
    document.getElementById("legF").textContent = `f(x) = ${fObj.name}`;
    document.getElementById("legG").textContent = `g(x) = ${gObj.name}`;
    document.getElementById("compFormulaBox").textContent = meta.expr;
    document.getElementById("compSummaryNote").innerHTML = meta.note;
    document.getElementById("propGrid").innerHTML = `
      <div class="prop-badge"><span class="prop-k">Artanlık – Azalanlık</span><span class="prop-v">${meta.mono}</span></div>
      <div class="prop-badge"><span class="prop-k">Teklik – Çiftlik</span><span class="prop-v">${meta.parity}</span></div>
      <div class="prop-badge"><span class="prop-k">Bire Birlik</span><span class="prop-v">${meta.inj}</span></div>
      <div class="prop-badge"><span class="prop-k">Maksimum – Minimum</span><span class="prop-v">${meta.ext}</span></div>
    `;
    drawDiscover();
    updateStageNav();
  }

  function drawCurveTag(ctx, W, H, map, wx, wy, label, color, surfaceCol, placed) {
    const px = map.w2x(wx), py = map.w2y(wy);
    ctx.save();
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(label).width + 10, bh = 19;
    let bx = Math.max(8, Math.min(W - tw - 8, px - tw / 2));
    let by = Math.max(8, Math.min(H - bh - 8, py - bh / 2));
    if (placed) {
      const offs = [0, -24, 24, -44, 44];
      for (const dy of offs) {
        const ty = Math.max(8, Math.min(H - bh - 8, py - bh / 2 + dy));
        const hit = placed.some(b => !(bx + tw + 4 < b.x || bx > b.x + b.w + 4 || ty + bh + 4 < b.y || ty > b.y + b.h + 4));
        if (!hit) { by = ty; break; }
      }
      placed.push({ x: bx, y: by, w: tw, h: bh });
    }
    ctx.fillStyle = surfaceCol; ctx.globalAlpha = 0.92;
    ctx.beginPath(); ctx.roundRect(bx, by, tw, bh, 5); ctx.fill();
    ctx.globalAlpha = 1; ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = color; ctx.textAlign = "center"; ctx.fillText(label, bx + tw / 2, by + 13.5);
    ctx.restore();
  }

  function findTagAnchor(fn, preferredXs) {
    for (const x of preferredXs) {
      const y = fn(x);
      if (Number.isFinite(y) && y >= -4.2 && y <= 5.2) return [x, y];
    }
    for (let x = -3.2; x <= 3.2; x += 0.2) {
      const y = fn(x);
      if (Number.isFinite(y) && y >= -4.2 && y <= 5.2) return [x, y];
    }
    return null;
  }

  function drawDiscover() {
    const setup = setupCanvas(document.getElementById("discCanvas"), document.getElementById("discCanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    const fObj = F_LIB[st.fKey], gObj = G_LIB[st.gKey];
    const compFn = x => gObj.fn(fObj.fn(x));
    const map = makeMapper(W, H, -4, 4, -5, 6);
    drawCoordBase(ctx, W, H, map, col);
    drawCurveInf(ctx, W, H, map, fObj.fn, col.f, 2, null);
    drawCurveInf(ctx, W, H, map, gObj.fn, col.g, 2, [5, 4]);
    drawCurveInf(ctx, W, H, map, compFn, col.comp, 3.2, null);

    const placed = [];
    const af = findTagAnchor(fObj.fn, [-2.2, -1.6, 1.4, 2.2]);
    const ag = findTagAnchor(gObj.fn, [2.8, 2.2, -2.8, 1.5]);
    const acp = findTagAnchor(compFn, [1.2, -1.2, 0.8, 2.0, -2.0]);
    if (af) drawCurveTag(ctx, W, H, map, af[0], af[1], "f", col.f, col.surface, placed);
    if (ag) drawCurveTag(ctx, W, H, map, ag[0], ag[1], "g", col.g, col.surface, placed);
    if (acp) drawCurveTag(ctx, W, H, map, acp[0], acp[1], "g ∘ f", col.comp, col.surface, placed);
  }

  document.querySelectorAll("#innerGroup .pill-btn").forEach(b => { b.onclick = () => { clkSfx(); st.fKey = b.dataset.f; renderDiscover(); }; });
  document.querySelectorAll("#outerGroup .pill-btn").forEach(b => { b.onclick = () => { clkSfx(); st.gKey = b.dataset.g; renderDiscover(); }; });

  // ── Aşama 2: Soru 1 ────────────────────────────────────────────
  function renderQ1() {
    const host = document.getElementById("q1Rows");
    host.innerHTML = Q1_ROWS.map(r => {
      const p = st.q1Sel[r.id];
      const cls = st.q1Checked ? (p === r.correct ? "ok" : "err") : "";
      const opts = r.opts.map(v => `<button type="button" class="opt-btn ${p === v ? "selected" : ""}" data-q1r="${r.id}" data-q1v="${v}" aria-pressed="${p === v}">${v}</button>`).join("");
      return `<div class="step-row ${cls}"><div class="step-title">${r.title}</div><div class="step-pills">${opts}</div></div>`;
    }).join("");
    host.querySelectorAll("[data-q1r]").forEach(btn => {
      btn.onclick = () => {
        clkSfx(); st.q1Sel[btn.dataset.q1r] = btn.dataset.q1v; st.q1Checked = false;
        st.solvedQs.delete("q1"); st.checkedErrQs.delete("q1");
        document.getElementById("cardQ1").className = "q-card";
        showFeedback("fbQ1", "", ""); renderQ1(); updateStageNav();
      };
    });
  }
  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx(); st.q1Sel = { r1: null, r2: null, r3: null, r4: null }; st.q1Checked = false;
    st.solvedQs.delete("q1"); st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card"; showFeedback("fbQ1", "", ""); renderQ1(); updateStageNav();
  };
  document.getElementById("btnCheckQ1").onclick = () => {
    if (Q1_ROWS.some(r => !st.q1Sel[r.id])) { errSfx(); showFeedback("fbQ1", "warn", "Lütfen dört satırın tamamında bir seçim yapınız."); return; }
    st.q1Checked = true;
    const okCount = Q1_ROWS.filter(r => st.q1Sel[r.id] === r.correct).length;
    if (okCount === 4) {
      okSfx(); st.solvedQs.add("q1"); st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card ok";
      showFeedback("fbQ1", "ok", "✓ Doğru. İki azalan fonksiyonun bileşkesi artandır; f çift ise g ∘ f çifttir; f tek ve g çift ise g ∘ f çifttir; maksimumu olan f fonksiyonu ile azalan g fonksiyonunun bileşkesi olan g ∘ f fonksiyonunun minimumu vardır.");
    } else {
      errSfx(); st.solvedQs.delete("q1"); st.checkedErrQs.add("q1");
      document.getElementById("cardQ1").className = "q-card err";
      showFeedback("fbQ1", "err", `✕ 4 satırdan ${okCount} tanesi doğrudur. Kırmızı işaretli satırlarda f(−x) ve eşitsizlik yönü etkisini yeniden değerlendiriniz.`);
    }
    renderQ1(); updateStageNav();
  };

  // ── Aşama 2: Soru 2 ────────────────────────────────────────────
  function renderQ2() {
    const host = document.getElementById("q2Steps");
    host.innerHTML = Q2_STEPS.map(s => {
      const p = st.q2Sel[s.id];
      const cls = st.q2Checked ? (p === s.correct ? "ok" : "err") : "";
      const opts = s.options.map(o => `<button type="button" class="opt-btn ${p === o.id ? "selected" : ""}" data-q2s="${s.id}" data-q2v="${o.id}" aria-pressed="${p === o.id}">${o.label}</button>`).join("");
      return `<div class="step-row ${cls}"><div class="step-title">${s.title}</div><div class="step-pills stack">${opts}</div></div>`;
    }).join("");
    host.querySelectorAll("[data-q2s]").forEach(btn => {
      btn.onclick = () => {
        clkSfx(); st.q2Sel[btn.dataset.q2s] = btn.dataset.q2v; st.q2Checked = false;
        st.solvedQs.delete("q2"); st.checkedErrQs.delete("q2");
        document.getElementById("cardQ2").className = "q-card"; showFeedback("fbQ2", "", ""); renderQ2(); updateStageNav();
      };
    });
  }
  document.getElementById("btnResetQ2").onclick = () => {
    clkSfx(); st.q2Sel = { s1: null, s2: null, s3: null }; st.q2Checked = false;
    st.solvedQs.delete("q2"); st.checkedErrQs.delete("q2");
    document.getElementById("cardQ2").className = "q-card"; showFeedback("fbQ2", "", ""); renderQ2(); updateStageNav();
  };
  document.getElementById("btnCheckQ2").onclick = () => {
    if (Q2_STEPS.some(s => !st.q2Sel[s.id])) { errSfx(); showFeedback("fbQ2", "warn", "Lütfen üç ispat adımının tamamında bir ifade seçiniz."); return; }
    st.q2Checked = true;
    const okCount = Q2_STEPS.filter(s => st.q2Sel[s.id] === s.correct).length;
    if (okCount === 3) {
      okSfx(); st.solvedQs.add("q2"); st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card ok";
      showFeedback("fbQ2", "ok", "✓ Doğru. f fonksiyonu azalan olduğundan f uygulandığında eşitsizlik yön değiştirir; g fonksiyonu artan olduğundan g uygulandığında eşitsizliğin yönü korunur; sonuçta x₁ < x₂ iken (g ∘ f)(x₁) > (g ∘ f)(x₂) elde edildiğinden g ∘ f azalan bir fonksiyondur.");
    } else {
      errSfx(); st.solvedQs.delete("q2"); st.checkedErrQs.add("q2");
      document.getElementById("cardQ2").className = "q-card err";
      showFeedback("fbQ2", "err", `✕ 3 adımdan ${okCount} tanesi doğrudur. Kırmızı işaretli adımlarda artanlık ve azalanlık tanımlarındaki eşitsizlik yönlerini kontrol ediniz.`);
    }
    renderQ2(); updateStageNav();
  };

  // ── Aşama 3: Soru 3 ve Soru 4 ──────────────────────────────────
  function drawQ3() {
    const setup = setupCanvas(document.getElementById("q3Canvas"), document.getElementById("q3CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    const map = makeMapper(W, H, -1.5, 5.5, -2.5, 5);
    drawCoordBase(ctx, W, H, map, col);
    drawCurveInf(ctx, W, H, map, x => (x - 2) * (x - 2) - 1, col.comp, 3, null);
    drawSmartDots(ctx, W, H, map, [
      { wx: 1, wy: 0, color: col.f, label: "(1, 0)", prefAng: -Math.PI * 0.78 },
      { wx: 2, wy: -1, color: col.comp, label: "(2, −1)", prefAng: Math.PI * 0.5 },
      { wx: 3, wy: 0, color: col.f, label: "(3, 0)", prefAng: -Math.PI * 0.22 }
    ], col.surface);
  }

  const STAGE3 = [
    {
      key: "q3", sel: "q3Sel", opts: Q3_OPTIONS, host: "q3Options", correct: "o4",
      card: "cardQ3", fb: "fbQ3", check: "btnCheckQ3", reset: "btnResetQ3",
      okTxt: "✓ Doğru. h(x) = (x − 2)² − 1 fonksiyonunun grafiği x = 2 doğrusuna göre simetriktir; h(−1) = 8 iken h(1) = 0 olduğundan h çift fonksiyon değildir.",
      errTxt: "✕ Seçiminiz yanlıştır. h fonksiyonunun grafiği olan parabolün simetri eksenini ve h(−1) ile h(1) değerlerini inceleyerek yanıtınızı yeniden değerlendiriniz."
    },
    {
      key: "q4", sel: "q4Sel", opts: Q4_OPTIONS, host: "q4Options", correct: "o2",
      card: "cardQ4", fb: "fbQ4", check: "btnCheckQ4", reset: "btnResetQ4",
      okTxt: "✓ Doğru. f: [1, 3] → [1, 3], f(x) = x ve g: ℝ → ℝ, g(x) = x² örneğinde g bire bir değildir; ancak f fonksiyonunun görüntü kümesi [1, 3] üzerinde g bire bir olduğundan g ∘ f fonksiyonu bire birdir.",
      errTxt: "✕ Öğrencinin yorumu yanlıştır. f fonksiyonunun görüntü kümesi g fonksiyonunun bire bir olduğu bir aralıkta kalıyorsa g ∘ f bileşke fonksiyonu bire bir olabilir."
    }
  ];

  function renderStage3() {
    STAGE3.forEach(it => {
      const host = document.getElementById(it.host);
      host.innerHTML = it.opts.map(o => `<button type="button" class="opt-btn ${st[it.sel] === o.id ? "selected" : ""}" data-opt="${o.id}" aria-pressed="${st[it.sel] === o.id}">${o.label}</button>`).join("");
      host.querySelectorAll("[data-opt]").forEach(b => {
        b.onclick = () => {
          clkSfx(); st[it.sel] = b.dataset.opt; st.solvedQs.delete(it.key); st.checkedErrQs.delete(it.key);
          document.getElementById(it.card).className = "q-card"; showFeedback(it.fb, "", ""); renderStage3(); updateStageNav();
        };
      });
    });
    if (st.stage === 2 && st.stage2Slide === 0) drawQ3();
  }
  STAGE3.forEach(it => {
    document.getElementById(it.reset).onclick = () => {
      clkSfx(); st[it.sel] = null; st.solvedQs.delete(it.key); st.checkedErrQs.delete(it.key);
      document.getElementById(it.card).className = "q-card"; showFeedback(it.fb, "", ""); renderStage3(); updateStageNav();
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
      clkSfx(); const box = document.getElementById(btn.dataset.hint); if (!box) return;
      const open = box.hidden; box.hidden = !open; btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "İpucunu Gizle" : "İpucu Göster";
    };
  });

  // ── Gezinme, Tema, Ses ve Modal ────────────────────────────────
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
    st.theme = t === "dark" ? "dark" : "light"; document.documentElement.setAttribute("data-theme", st.theme);
    const d = st.theme === "dark";
    themeBtns.forEach(b => { b.innerHTML = d ? sunSvg : moonSvg; b.setAttribute("aria-label", d ? "Gündüz moduna geç" : "Gece moduna geç"); b.setAttribute("aria-pressed", String(d)); });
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
      const f = getFocusable(activeModal); if (!f.length) { e.preventDefault(); return; }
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
    ["discCanvasWrap", "q3CanvasWrap"].forEach(id => { const el = document.getElementById(id); if (el) ro.observe(el); });
  }
  window.addEventListener("resize", redrawActive);

  applyTheme("light", false);
  renderDiscover();
  renderQ1();
  renderQ2();
  renderStage3();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
