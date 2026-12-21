(function () {
  "use strict";

  const mathFrac = (n, d) =>
    `<math><mfrac linethickness="1.6px"><mrow>${n}</mrow><mrow>${d}</mrow></mfrac></math>`;
  const mathSqrt = innerHtml =>
    `<math><msqrt><mrow>${innerHtml}</mrow></msqrt></math>`;

  const fmtNum = v => {
    if (!Number.isFinite(v)) return "—";
    const r = Math.round(v * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
  };

  // ── Aşama 1: Gerçek Yaşam Zincir Modelleri ─────────────────────
  const SCENARIOS = {
    balloon: {
      label: "Süre (t)", unit: "dk.", min: 0, max: 20, step: 1, def: 5,
      leg: "Hacim: (g ∘ f)(t) (m³)",
      formula: "(g ∘ f)(t) = 7 · (4t + 280) = 28t + 1960",
      inName: "Süre", midName: "Sıcaklık (f)", outName: "Hacim (g)",
      midUnit: "Kelvin", outUnit: "m³",
      midFn: t => 4 * t + 280,
      outFn: T => 7 * T,
      yMin: 1900, yMax: 2600,
      xTitle: "t (dk.)", yTitle: "Hacim (m³)",
      msg: (t, m, o) => `t = ${fmtNum(t)} dk. için balon içindeki gazın sıcaklığı ${fmtNum(m)} Kelvin ve hacmi ${fmtNum(o)} m³ olur.`
    },
    price: {
      label: "Etiket Fiyatı (x)", unit: "TL", min: 100, max: 1000, step: 50, def: 500,
      leg: "Net Fiyat: (V ∘ P)(x) (TL)",
      formula: "(V ∘ P)(x) = 1,1 · (0,72x) = 0,792x",
      inName: "Etiket Fiyatı", midName: "Satış Fiyatı (P)", outName: "Net Fiyat (V)",
      midUnit: "TL", outUnit: "TL",
      midFn: x => 0.72 * x,
      outFn: P => 1.1 * P,
      yMin: 0, yMax: 900,
      xTitle: "x (TL)", yTitle: "Net Fiyat (TL)",
      msg: (x, m, o) => `Etiket fiyatı ${fmtNum(x)} TL olan ürünün indirimli satış fiyatı ${fmtNum(m)} TL ve KDV dâhil net fiyatı ${fmtNum(o)} TL olur.`
    },
    steps: {
      label: "Adım Sayısı (x)", unit: "bin adım", min: 1, max: 10, step: 1, def: 4,
      leg: "Yakılan Kalori: (f ∘ g)(x)",
      formula: "(f ∘ g)(x) = 50 · (0,5x) = 25x",
      inName: "Adım", midName: "Mesafe (g)", outName: "Kalori (f)",
      midUnit: "km", outUnit: "kalori",
      midFn: x => 0.5 * x,
      outFn: d => 50 * d,
      yMin: 0, yMax: 280,
      xTitle: "x (bin adım)", yTitle: "Kalori",
      msg: (x, m, o) => `${fmtNum(x)} bin adım için yürünen mesafe ${fmtNum(m)} km ve yakılan kalori miktarı ${fmtNum(o)} kalori olur.`
    }
  };

  // ── Aşama 2: Soru 1 ve Soru 2 Verileri ─────────────────────────
  const Q1_STEPS = [
    { id: "s1", title: "1. Adım: t = 4 saat sonra sızıntının yarıçap uzunluğu r(4) kaç metredir?", correct: "20 m", opts: ["10 m", "20 m", "40 m"] },
    { id: "s2", title: "2. Adım: t = 4 saat sonra sızıntının kapladığı alan A(r(4)) kaç m² olur?", correct: "400π m²", opts: ["40π m²", "200π m²", "400π m²"] },
    { id: "s3", title: "3. Adım: Alanın zamana bağlı bileşke cebirsel temsili (A ∘ r)(t) hangisidir?", correct: "100πt", opts: ["10πt", "100πt", "100πt²"] }
  ];

  const Q2_STEPS = [
    { id: "s1", title: "1. Adım: 6 kez bileşke — (f ∘ f ∘ f ∘ f ∘ f ∘ f)(5) değeri kaçtır?", correct: "5", opts: ["2", "5", mathFrac("<mn>11</mn>", "<mn>3</mn>")] },
    { id: "s2", title: "2. Adım: 7 kez bileşke — (f ∘ f ∘ f ∘ f ∘ f ∘ f ∘ f)(5) değeri kaçtır?", correct: "11/3", opts: ["5", "3", mathFrac("<mn>11</mn>", "<mn>3</mn>")] }
  ];
  const Q2_OPT_KEYS = { s1: ["2", "5", "11/3"], s2: ["5", "3", "11/3"] };

  // ── Aşama 3: Soru 3 ve Soru 4 Verileri ─────────────────────────
  const Q3_OPTIONS = [
    { id: "o1", label: "Yorum doğrudur; indirim oranları ardışık uygulandığında doğrudan toplanır ve P(x) = 0,70x olur." },
    { id: "o2", label: "Yorum yanlıştır; ikinci indirim 0,9x tutarına uygulandığı için P(x) = 0,8 · (0,9x) = 0,72x olur ve toplam indirim %28'dir." },
    { id: "o3", label: "Yorum doğrudur; iki farklı indirimde oranların çarpımı yerine toplamı kullanılır." },
    { id: "o4", label: "Yorum yanlıştır; ardışık indirimler sonunda ürünün fiyatı P(x) = 0,78x olur." }
  ];

  const Q4_OPTIONS = [
    { id: "o1", label: "1" },
    { id: "o2", label: "2" },
    { id: "o3", label: "3" },
    { id: "o4", label: "4" }
  ];

  const STAGE_SLIDES = {
    1: [{ cardId: "cardQ1", key: "q1", label: "Soru 1" }, { cardId: "cardQ2", key: "q2", label: "Soru 2" }],
    2: [{ cardId: "cardQ3", key: "q3", label: "Soru 3" }, { cardId: "cardQ4", key: "q4", label: "Soru 4" }]
  };

  const st = {
    stage: 0, stage1Slide: 0, stage2Slide: 0, theme: "light", sound: true, started: false,
    scenKey: "balloon", inVal: 5, explored: new Set(["balloon"]),
    q1Sel: { s1: null, s2: null, s3: null }, q1Checked: false, q1Correct: false,
    q2Sel: { s1: null, s2: null }, q2Checked: false,
    q3Sel: null, q4Sel: null, q4Correct: false,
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
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#FDF8F5",
      grid: cs.getPropertyValue("--col-grid").trim() || "#EAD9D0",
      axis: cs.getPropertyValue("--col-axis").trim() || "#2F1A12",
      f: cs.getPropertyValue("--col-f").trim() || "#0E7490",
      g: cs.getPropertyValue("--col-g").trim() || "#C2410C",
      comp: cs.getPropertyValue("--col-comp").trim() || "#0F766E",
      sym: cs.getPropertyValue("--col-sym").trim() || "#7C3AED",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#6F5145",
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

  function drawHead(ctx, x, y, ang, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
    ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
  }

  function redrawActive() {
    if (st.stage === 0) drawDiscover();
    if (st.stage === 1 && st.stage1Slide === 0) drawQ1Circle();
    if (st.stage === 2 && st.stage2Slide === 1) drawQ4Graph();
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
      if (idx === 0) btn.classList.toggle("done", st.explored.size >= 2);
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

  // ── Aşama 1: Gerçek Yaşam Modelleme ────────────────────────────
  function renderDiscover() {
    const sc = SCENARIOS[st.scenKey];
    st.explored.add(st.scenKey);

    document.querySelectorAll("#scenGroup .pill-btn").forEach(b => {
      const a = b.dataset.scen === st.scenKey; b.classList.toggle("active", a); b.setAttribute("aria-pressed", String(a));
    });
    const sl = document.getElementById("inSlider");
    sl.min = String(sc.min); sl.max = String(sc.max); sl.step = String(sc.step); sl.value = String(st.inVal);
    document.getElementById("inLabel").textContent = sc.label;
    document.getElementById("inValPill").textContent = `${fmtNum(st.inVal)} ${sc.unit}`;
    document.getElementById("scenFormulaNote").textContent = sc.formula;
    document.getElementById("legComp").textContent = sc.leg;

    const mid = sc.midFn(st.inVal);
    const out = sc.outFn(mid);
    document.getElementById("chainStrip").innerHTML = `
      <div class="chain-node"><span class="chain-k">${sc.inName}</span><span class="chain-v">${fmtNum(st.inVal)} ${sc.unit}</span></div>
      <span class="chain-arrow" aria-hidden="true">→</span>
      <div class="chain-node mid"><span class="chain-k">${sc.midName}</span><span class="chain-v">${fmtNum(mid)} ${sc.midUnit}</span></div>
      <span class="chain-arrow" aria-hidden="true">→</span>
      <div class="chain-node out"><span class="chain-k">${sc.outName}</span><span class="chain-v">${fmtNum(out)} ${sc.outUnit}</span></div>
    `;
    document.getElementById("discStatus").textContent = sc.msg(st.inVal, mid, out);
    drawDiscover();
    updateStageNav();
  }

  function drawDiscover() {
    const setup = setupCanvas(document.getElementById("discCanvas"), document.getElementById("discCanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    const sc = SCENARIOS[st.scenKey];
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);

    const gx0 = 60, gx1 = W - 26, gy0 = 28, gy1 = H - 38;
    const mapX = x => gx0 + ((x - sc.min) / (sc.max - sc.min)) * (gx1 - gx0);
    const mapY = y => gy1 - ((y - sc.yMin) / (sc.yMax - sc.yMin)) * (gy1 - gy0);

    ctx.strokeStyle = col.grid; ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const y = sc.yMin + (i / 4) * (sc.yMax - sc.yMin);
      ctx.beginPath(); ctx.moveTo(gx0, mapY(y)); ctx.lineTo(gx1, mapY(y)); ctx.stroke();
    }
    ctx.strokeStyle = col.axis; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1); ctx.stroke();
    drawHead(ctx, gx0, gy0, -Math.PI / 2, col.axis);
    drawHead(ctx, gx1, gy1, 0, col.axis);

    ctx.fillStyle = col.muted; ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const y = sc.yMin + (i / 4) * (sc.yMax - sc.yMin);
      ctx.fillText(fmtNum(y), gx0 - 7, mapY(y) + 4);
    }
    ctx.textAlign = "center";
    ctx.fillText(fmtNum(sc.min), gx0, gy1 + 15);
    ctx.fillText(fmtNum((sc.min + sc.max) / 2), (gx0 + gx1) / 2, gy1 + 15);
    ctx.fillText(fmtNum(sc.max), gx1, gy1 + 15);
    ctx.fillStyle = col.axis; ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(sc.xTitle, (gx0 + gx1) / 2, H - 8);
    ctx.textAlign = "left"; ctx.fillText(sc.yTitle, gx0 + 8, gy0 + 8);

    const yStart = sc.outFn(sc.midFn(sc.min));
    const yEnd = sc.outFn(sc.midFn(sc.max));
    ctx.strokeStyle = col.comp; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(mapX(sc.min), mapY(yStart)); ctx.lineTo(mapX(sc.max), mapY(yEnd)); ctx.stroke();

    const curY = sc.outFn(sc.midFn(st.inVal));
    const px = mapX(st.inVal), py = mapY(curY);
    ctx.save(); ctx.strokeStyle = col.g; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(px, gy1); ctx.lineTo(px, py); ctx.lineTo(gx0, py); ctx.stroke();
    ctx.restore();

    ctx.fillStyle = col.g; ctx.strokeStyle = col.surface; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const lbl = `${fmtNum(curY)} ${sc.outUnit}`;
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(lbl).width + 12;
    const bx = Math.max(gx0 + 6, Math.min(W - tw - 8, px - tw / 2));
    const by = Math.max(gy0 + 8, py - 30);
    ctx.fillStyle = col.g; ctx.beginPath(); ctx.roundRect(bx, by, tw, 20, 5); ctx.fill();
    ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.fillText(lbl, bx + tw / 2, by + 14);
  }

  document.querySelectorAll("#scenGroup .pill-btn").forEach(b => {
    b.onclick = () => { clkSfx(); st.scenKey = b.dataset.scen; st.inVal = SCENARIOS[st.scenKey].def; renderDiscover(); };
  });
  document.getElementById("inSlider").addEventListener("input", e => { st.inVal = Number(e.target.value); renderDiscover(); });

  // ── Aşama 2: Soru 1 (Petrol Sızıntısı) ─────────────────────────
  function renderQ1() {
    const host = document.getElementById("q1Steps");
    host.innerHTML = Q1_STEPS.map(s => {
      const p = st.q1Sel[s.id];
      const cls = st.q1Checked ? (p === s.correct ? "ok" : "err") : "";
      const opts = s.opts.map(v => `<button type="button" class="opt-btn ${p === v ? "selected" : ""}" data-q1s="${s.id}" data-q1v="${v}" aria-pressed="${p === v}">${v}</button>`).join("");
      return `<div class="step-row ${cls}"><div class="step-title">${s.title}</div><div class="step-pills">${opts}</div></div>`;
    }).join("");
    host.querySelectorAll("[data-q1s]").forEach(btn => {
      btn.onclick = () => {
        clkSfx(); st.q1Sel[btn.dataset.q1s] = btn.dataset.q1v; st.q1Checked = false; st.q1Correct = false;
        st.solvedQs.delete("q1"); st.checkedErrQs.delete("q1");
        document.getElementById("cardQ1").className = "q-card";
        document.getElementById("q1LegArea").textContent = "t = 4 sa. alanı — kontrol sonrası";
        document.getElementById("q1LegSwatch").classList.remove("ok");
        showFeedback("fbQ1", "", ""); renderQ1(); updateStageNav();
      };
    });
    drawQ1Circle();
  }

  function drawQ1Circle() {
    const setup = setupCanvas(document.getElementById("q1Canvas"), document.getElementById("q1CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2 - 4, maxR = Math.min(W, H) * 0.36;

    // t = 1 saat halkası
    ctx.save(); ctx.strokeStyle = col.f; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy, maxR * 0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = col.f; ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "center";
    ctx.fillText("t = 1 sa. (r = 10 m)", cx, cy + maxR * 0.5 + 16);

    // t = 4 saat halkası
    ctx.save();
    ctx.fillStyle = st.q1Correct ? "rgba(194,65,12,0.16)" : "rgba(14,116,144,0.08)";
    ctx.strokeStyle = st.q1Correct ? col.g : col.f; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy, maxR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.fillStyle = col.axis;
    ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = st.q1Correct ? col.g : col.f; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + maxR, cy); ctx.stroke();

    ctx.fillStyle = st.q1Correct ? col.g : col.axis;
    ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(st.q1Correct ? "r = 20 m · Alan = 400π m²" : "t = 4 sa. (yarıçap ve alan?)", cx, cy - maxR - 10);
  }

  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx(); st.q1Sel = { s1: null, s2: null, s3: null }; st.q1Checked = false; st.q1Correct = false;
    st.solvedQs.delete("q1"); st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card";
    document.getElementById("q1LegArea").textContent = "t = 4 sa. alanı — kontrol sonrası";
    document.getElementById("q1LegSwatch").classList.remove("ok");
    showFeedback("fbQ1", "", ""); renderQ1(); updateStageNav();
  };
  document.getElementById("btnCheckQ1").onclick = () => {
    if (Q1_STEPS.some(s => !st.q1Sel[s.id])) { errSfx(); showFeedback("fbQ1", "warn", "Lütfen üç adımın tamamında bir seçim yapınız."); return; }
    st.q1Checked = true;
    const okCount = Q1_STEPS.filter(s => st.q1Sel[s.id] === s.correct).length;
    if (okCount === 3) {
      okSfx(); st.q1Correct = true; st.solvedQs.add("q1"); st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card ok";
      document.getElementById("q1LegArea").textContent = "t = 4 sa.: r = 20 m, 400π m²";
      document.getElementById("q1LegSwatch").classList.add("ok");
      showFeedback("fbQ1", "ok", `✓ Doğru. <span class="math-nowrap">r(4) = 10${mathSqrt("<mn>4</mn>")} = 20 m</span>, <span class="math-nowrap">A(20) = π · 20<sup>2</sup> = 400π m<sup>2</sup></span> ve bileşke cebirsel temsil <span class="math-nowrap">(A ∘ r)(t) = π · (10${mathSqrt("<mi>t</mi>")})<sup>2</sup> = 100πt</span> olur.`);
    } else {
      errSfx(); st.q1Correct = false; st.solvedQs.delete("q1"); st.checkedErrQs.add("q1");
      document.getElementById("cardQ1").className = "q-card err";
      document.getElementById("q1LegArea").textContent = "t = 4 sa. alanı — kontrol sonrası";
      document.getElementById("q1LegSwatch").classList.remove("ok");
      showFeedback("fbQ1", "err", `✕ 3 adımdan ${okCount} tanesi doğrudur. <span class="math-nowrap">(10${mathSqrt("<mi>t</mi>")})<sup>2</sup></span> işleminde hem 10 sayısının hem <span class="math-nowrap">${mathSqrt("<mi>t</mi>")}</span> ifadesinin karesini almayı unutmayınız.`);
    }
    renderQ1(); updateStageNav();
  };

  // ── Aşama 2: Soru 2 (Ters Fonksiyonla Tekrarlı Bileşke) ────────
  function renderQ2() {
    const host = document.getElementById("q2Steps");
    host.innerHTML = Q2_STEPS.map(s => {
      const keys = Q2_OPT_KEYS[s.id];
      const p = st.q2Sel[s.id];
      const cls = st.q2Checked ? (p === s.correct ? "ok" : "err") : "";
      const opts = s.opts.map((label, i) => `<button type="button" class="opt-btn ${p === keys[i] ? "selected" : ""}" data-q2s="${s.id}" data-q2v="${keys[i]}" aria-pressed="${p === keys[i]}">${label}</button>`).join("");
      return `<div class="step-row ${cls}"><div class="step-title">${s.title}</div><div class="step-pills">${opts}</div></div>`;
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
    clkSfx(); st.q2Sel = { s1: null, s2: null }; st.q2Checked = false;
    st.solvedQs.delete("q2"); st.checkedErrQs.delete("q2");
    document.getElementById("cardQ2").className = "q-card"; showFeedback("fbQ2", "", ""); renderQ2(); updateStageNav();
  };
  document.getElementById("btnCheckQ2").onclick = () => {
    if (!st.q2Sel.s1 || !st.q2Sel.s2) { errSfx(); showFeedback("fbQ2", "warn", "Lütfen her iki adımda da bir değer seçiniz."); return; }
    st.q2Checked = true;
    const okCount = Q2_STEPS.filter(s => st.q2Sel[s.id] === s.correct).length;
    if (okCount === 2) {
      okSfx(); st.solvedQs.add("q2"); st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card ok";
      showFeedback("fbQ2", "ok", `✓ Doğru. f = f⁻¹ olduğundan 6 kez bileşke doğrusal referans fonksiyona eşittir ve x = 5 için 5 değerini alır; 7 kez bileşke f(5) = ${mathFrac("<mn>11</mn>", "<mn>3</mn>")} olur.`);
    } else {
      errSfx(); st.solvedQs.delete("q2"); st.checkedErrQs.add("q2");
      document.getElementById("cardQ2").className = "q-card err";
      showFeedback("fbQ2", "err", `✕ 2 adımdan ${okCount} tanesi doğrudur. Çift sayıda tekrar (f ∘ f)(x) = x sonucunu, tek sayıda tekrar ise f(x) sonucunu verir.`);
    }
    renderQ2(); updateStageNav();
  };

  // ── Aşama 3: Soru 3 ve Soru 4 ──────────────────────────────────
  function drawQ4Graph() {
    const setup = setupCanvas(document.getElementById("q4Canvas"), document.getElementById("q4CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getColors();
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);

    const xMinW = -2.5, xMaxW = 6.5, yMinW = -0.5, yMaxW = 6;
    const sx = W / (xMaxW - xMinW), sy = H / (yMaxW - yMinW);
    const w2x = x => (x - xMinW) * sx, w2y = y => H - (y - yMinW) * sy;

    ctx.strokeStyle = col.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = -2; x <= 6; x++) { const px = Math.round(w2x(x)) + 0.5; ctx.moveTo(px, 0); ctx.lineTo(px, H); }
    for (let y = 0; y <= 5; y++) { const py = Math.round(w2y(y)) + 0.5; ctx.moveTo(0, py); ctx.lineTo(W, py); }
    ctx.stroke();

    const ox = w2x(0), oy = w2y(0);
    ctx.strokeStyle = col.axis; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(8, oy); ctx.lineTo(W - 8, oy); ctx.moveTo(ox, H - 8); ctx.lineTo(ox, 8); ctx.stroke();
    drawHead(ctx, W - 8, oy, 0, col.axis); drawHead(ctx, 8, oy, Math.PI, col.axis);
    drawHead(ctx, ox, 8, -Math.PI / 2, col.axis); drawHead(ctx, ox, H - 8, Math.PI / 2, col.axis);

    ctx.fillStyle = col.axis; ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("x", W - 18, oy - 8); ctx.fillText("y", ox + 8, 18);
    ctx.fillStyle = col.muted; ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "center";
    for (let x = -2; x <= 6; x++) { if (x !== 0) ctx.fillText(String(x).replace("-", "−"), w2x(x), oy + 14); }
    ctx.textAlign = "right";
    for (let y = 1; y <= 5; y++) ctx.fillText(String(y), ox - 6, w2y(y) + 4);
    ctx.fillText("O", ox - 6, oy + 14);

    // f(x) = 0.5x + 1 (iki uçta açık ok)
    const drawSegLine = (fn, x1, x2, color) => {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(w2x(x1), w2y(fn(x1))); ctx.lineTo(w2x(x2), w2y(fn(x2))); ctx.stroke();
      const ang1 = Math.atan2(w2y(fn(x1)) - w2y(fn(x1 + 0.3)), w2x(x1) - w2x(x1 + 0.3));
      const ang2 = Math.atan2(w2y(fn(x2)) - w2y(fn(x2 - 0.3)), w2x(x2) - w2x(x2 - 0.3));
      const chev = (px, py, a) => {
        ctx.beginPath(); ctx.moveTo(px - 8 * Math.cos(a - 0.48), py - 8 * Math.sin(a - 0.48));
        ctx.lineTo(px, py); ctx.lineTo(px - 8 * Math.cos(a + 0.48), py - 8 * Math.sin(a + 0.48)); ctx.stroke();
      };
      chev(w2x(x1), w2y(fn(x1)), ang1); chev(w2x(x2), w2y(fn(x2)), ang2); ctx.restore();
    };
    drawSegLine(x => 0.5 * x + 1, -2.2, 6.2, col.f);
    drawSegLine(x => -0.5 * x + 5, -1.2, 6.2, col.g);

    if (st.q4Correct) {
      ctx.save(); ctx.strokeStyle = col.sym; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(w2x(0), w2y(4)); ctx.lineTo(w2x(2), w2y(4)); ctx.lineTo(w2x(2), w2y(2)); ctx.lineTo(w2x(0), w2y(2));
      ctx.stroke(); ctx.restore();
    }

    const dot = (x, y, c, lbl, dx, dy) => {
      const px = w2x(x), py = w2y(y);
      ctx.save(); ctx.fillStyle = c; ctx.strokeStyle = col.surface; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = "800 11px 'Segoe UI', system-ui, sans-serif";
      const tw = ctx.measureText(lbl).width + 8;
      ctx.beginPath(); ctx.roundRect(px + dx, py + dy, tw, 18, 4); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.fillText(lbl, px + dx + tw / 2, py + dy + 13);
      ctx.restore();
    };
    dot(2, 4, col.g, "(2, 4)", 8, -22);
    dot(2, 2, col.f, "(2, 2)", 8, 6);
  }

  const STAGE3 = [
    {
      key: "q3", sel: "q3Sel", opts: Q3_OPTIONS, host: "q3Options", correct: "o2",
      card: "cardQ3", fb: "fbQ3", check: "btnCheckQ3", reset: "btnResetQ3",
      okTxt: "✓ Doğru. İlk %10 indirimden sonra satış fiyatı 0,9x olur; ikinci %20 indirim bu tutara uygulandığında P(x) = 0,8 · (0,9x) = 0,72x elde edilir ve toplam indirim %28 olur.",
      errTxt: "✕ Seçiminiz yanlıştır. İkinci indirim etiket fiyatına değil, ilk indirimden sonraki fiyata uygulanır; iki indirim çarpanını birlikte değerlendirip yanıtınızı yeniden deneyiniz."
    },
    {
      key: "q4", sel: "q4Sel", opts: Q4_OPTIONS, host: "q4Options", correct: "o2",
      card: "cardQ4", fb: "fbQ4", check: "btnCheckQ4", reset: "btnResetQ4",
      okTxt: "✓ Doğru. g fonksiyonunun grafiğinde (2, 4) noktası bulunduğundan g⁻¹(4) = 2 olur; f fonksiyonunun grafiğinde (2, 2) noktası bulunduğundan f(2) = 2 elde edilir. Dolayısıyla (f ∘ g⁻¹)(4) = 2 bulunur.",
      errTxt: "✕ Seçiminiz yanlıştır. Önce g fonksiyonunun grafiğinde y = 4 değerine karşılık gelen x değerini bulunuz, ardından f fonksiyonunun grafiğinde bu x değerinin görüntüsünü okuyup yeniden deneyiniz."
    }
  ];

  function renderStage3() {
    STAGE3.forEach(it => {
      const host = document.getElementById(it.host);
      host.innerHTML = it.opts.map(o => `<button type="button" class="opt-btn ${st[it.sel] === o.id ? "selected" : ""}" data-opt="${o.id}" aria-pressed="${st[it.sel] === o.id}">${o.label}</button>`).join("");
      host.querySelectorAll("[data-opt]").forEach(b => {
        b.onclick = () => {
          clkSfx(); st[it.sel] = b.dataset.opt; st.solvedQs.delete(it.key); st.checkedErrQs.delete(it.key);
          if (it.key === "q4") { st.q4Correct = false; document.getElementById("q4LegPath").textContent = "Ters okuma yolu — kontrol sonrası"; }
          document.getElementById(it.card).className = "q-card"; showFeedback(it.fb, "", ""); renderStage3(); updateStageNav();
        };
      });
    });
    if (st.stage === 2 && st.stage2Slide === 1) drawQ4Graph();
  }
  STAGE3.forEach(it => {
    document.getElementById(it.reset).onclick = () => {
      clkSfx(); st[it.sel] = null; st.solvedQs.delete(it.key); st.checkedErrQs.delete(it.key);
      if (it.key === "q4") { st.q4Correct = false; document.getElementById("q4LegPath").textContent = "Ters okuma yolu — kontrol sonrası"; }
      document.getElementById(it.card).className = "q-card"; showFeedback(it.fb, "", ""); renderStage3(); updateStageNav();
    };
    document.getElementById(it.check).onclick = () => {
      if (!st[it.sel]) { errSfx(); showFeedback(it.fb, "warn", "Lütfen bir seçenek işaretleyiniz."); return; }
      const ok = st[it.sel] === it.correct;
      document.getElementById(it.card).className = `q-card ${ok ? "ok" : "err"}`;
      showFeedback(it.fb, ok ? "ok" : "err", ok ? it.okTxt : it.errTxt);
      if (it.key === "q4") {
        st.q4Correct = ok;
        document.getElementById("q4LegPath").textContent = ok ? "y = 4 → g⁻¹(4) = 2 → f(2) = 2 yolu" : "Ters okuma yolu — kontrol sonrası";
      }
      if (ok) { okSfx(); st.solvedQs.add(it.key); st.checkedErrQs.delete(it.key); }
      else { errSfx(); st.solvedQs.delete(it.key); st.checkedErrQs.add(it.key); }
      renderStage3(); updateStageNav();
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
    ["discCanvasWrap", "q1CanvasWrap", "q4CanvasWrap"].forEach(id => { const el = document.getElementById(id); if (el) ro.observe(el); });
  }
  window.addEventListener("resize", redrawActive);

  applyTheme("light", false);
  renderDiscover();
  renderQ1();
  renderQ2();
  renderStage3();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
