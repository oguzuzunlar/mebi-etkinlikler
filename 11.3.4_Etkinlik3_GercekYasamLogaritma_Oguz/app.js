(function () {
  "use strict";

  const mathFrac = (n, d) =>
    `<math><mfrac linethickness="1.6px"><mrow>${n}</mrow><mrow>${d}</mrow></mfrac></math>`;

  const supMinus = n => `10<sup>${n < 0 ? "−" + Math.abs(n) : n}</sup>`;

  // ── Aşama 1: Gerçek Yaşam Ölçek Tanımları ──────────────────────
  const SCALES = {
    ph: {
      min: 1, max: 13, def: 6,
      labelHtml: "Hidrojen İyonu Üssü (10<sup>−n</sup>)",
      noteHtml: "1 litre çözeltideki artı yüklü hidrojen iyonlarının mol sayısı olan [H<sup>+</sup>] değeri, n değerinin 1 artması veya azalmasıyla 10 kat değişir.",
      legMainHtml: "pH = −log<sub>10</sub>[H<sup>+</sup>]",
      legStepHtml: "10 kat → 1 pH adımı",
      fmtPill: v => `n = ${v}`,
      describe(v) {
        const cls = v < 7 ? "Asit" : (v === 7 ? "Nötr" : "Baz");
        const ex = v <= 1 ? "güçlü asidik çözelti düzeyi"
          : v <= 3 ? "limon / sirke düzeyi"
          : v <= 6 ? "yağmur suyu / süt düzeyi"
          : v === 7 ? "saf su"
          : v <= 10 ? "deniz suyu / sabunlu su düzeyi"
          : "güçlü bazik çözelti düzeyi";
        return {
          physHtml: `[H<sup>+</sup>] = 10<sup>−${v}</sup> mol/L`,
          logHtml: `pH = −log<sub>10</sub>(10<sup>−${v}</sup>) = <strong>${v}</strong>`,
          realHtml: `${cls} (${ex})`,
          bannerCls: v === 7 ? "ok" : "info",
          bannerHtml: `✓ <strong>[H<sup>+</sup>] = 10<sup>−${v}</sup> mol/L</strong> için <strong>pH = ${v}</strong> olur ve bu madde <strong>${cls.toLowerCase()}</strong> sınıfındadır. [H<sup>+</sup>] değerinin 10 kat azalması pH değerini 1 birim artırır.`,
          gaugeMin: 0, gaugeMax: 14, gaugeVal: v, gaugeLabel: `pH = ${v}`,
          xTitle: "n (10⁻ⁿ üssü)", yTitle: "pH",
          yMin: 0, yMax: 14, yTicks: [0, 7, 14],
          evalY: x => x
        };
      }
    },
    db: {
      min: -12, max: 0, def: -5,
      labelHtml: "Ses Şiddeti Üssü (10<sup>k</sup> watt/m<sup>2</sup>)",
      noteHtml: "k değerini 1 artırmak ses şiddetini 10 kat artırır; ses düzeyi 10 dB yükselir.",
      legMainHtml: `L = 10 · log<sub>10</sub>(${mathFrac("<mi>I</mi>", "<msup><mn>10</mn><mn>−12</mn></msup>")})`,
      legStepHtml: "10 kat → +10 dB",
      fmtPill: v => `k = ${v < 0 ? "−" + Math.abs(v) : v}`,
      describe(v) {
        const L = 10 * (v + 12);
        const ex = L <= 10 ? "işitme eşiği düzeyi"
          : L <= 40 ? "sessiz kütüphane düzeyi"
          : L <= 60 ? "normal konuşma düzeyi"
          : L <= 80 ? "kapalı spor salonu / trafik düzeyi"
          : L <= 100 ? "gürültülü iş makinesi düzeyi"
          : "kulak sağlığı açısından riskli düzey";
        return {
          physHtml: `I = ${supMinus(v)} watt/m<sup>2</sup>`,
          logHtml: `L = 10 · log<sub>10</sub>(10<sup>${v + 12}</sup>) = <strong>${L} dB</strong>`,
          realHtml: `${ex} (${L} dB)`,
          bannerCls: L >= 100 ? "info" : "ok",
          bannerHtml: `✓ <strong>I = ${supMinus(v)} watt/m<sup>2</sup></strong> için ses düzeyi <strong>L = ${L} dB</strong> olur. Ses şiddetinin 10 katına çıkması ses düzeyini 10 dB artırır.`,
          gaugeMin: 0, gaugeMax: 120, gaugeVal: L, gaugeLabel: `${L} dB`,
          xTitle: "k (I = 10ᵏ)", yTitle: "L (dB)",
          yMin: 0, yMax: 120, yTicks: [0, 40, 80, 120],
          evalY: x => 10 * (x + 12)
        };
      }
    },
    richter: {
      min: 2, max: 8, def: 5,
      labelHtml: "Maksimum Genlik Üssü (10<sup>m</sup> mikron)",
      noteHtml: "m değerini 1 artırmak maksimum genliği 10 kat artırır (1 mm = 10³ mikron).",
      legMainHtml: "R = log<sub>10</sub>d",
      legStepHtml: "10 kat → +1 büyüklük",
      fmtPill: v => `m = ${v}`,
      describe(v) {
        const mm = v - 3;
        const mmText = mm >= 0 ? `10<sup>${mm}</sup> mm` : `10<sup>−${Math.abs(mm)}</sup> mm`;
        const ex = v <= 3 ? "çok hafif / çoğunlukla hissedilmez"
          : v === 4 ? "hafif deprem"
          : v === 5 ? "orta büyüklükte deprem"
          : v === 6 ? "kuvvetli deprem"
          : "büyük / yıkıcı deprem";
        return {
          physHtml: `d = 10<sup>${v}</sup> mikron (${mmText})`,
          logHtml: `R = log<sub>10</sub>(10<sup>${v}</sup>) = <strong>${v}</strong>`,
          realHtml: `${ex}`,
          bannerCls: v >= 7 ? "info" : "ok",
          bannerHtml: `✓ <strong>d = 10<sup>${v}</sup> mikron</strong> için depremin Richter ölçeğine göre büyüklüğü <strong>R = ${v}</strong> olur. Maksimum genlik 10 katına çıktığında Richter ölçeğine göre büyüklük 1 birim artar.`,
          gaugeMin: 1, gaugeMax: 9, gaugeVal: v, gaugeLabel: `R = ${v}`,
          xTitle: "m (d = 10ᵐ)", yTitle: "R",
          yMin: 1, yMax: 9, yTicks: [2, 5, 8],
          evalY: x => x
        };
      }
    }
  };

  // ── Aşama 2: Soru Verileri ─────────────────────────────────────
  const Q1_ROWS = [
    {
      id: "solA",
      title: "Çözelti A: [H<sup>+</sup>] = 10<sup>−4</sup> mol/L",
      phOpts: ["4", "6", "10"],
      correctPh: "4",
      typeOpts: ["Asit", "Nötr", "Baz"],
      correctType: "Asit"
    },
    {
      id: "solB",
      title: "Çözelti B: [H<sup>+</sup>] = 10<sup>−9</sup> mol/L",
      phOpts: ["5", "7", "9"],
      correctPh: "9",
      typeOpts: ["Asit", "Nötr", "Baz"],
      correctType: "Baz"
    }
  ];

  const Q2_STEPS = [
    {
      id: "s1",
      title: "1. Adım: L = 80 dB için spor salonundaki ses şiddeti I kaç watt/m<sup>2</sup> olur?",
      correct: "a1",
      options: [
        { id: "a1", label: "10<sup>−4</sup> watt/m<sup>2</sup>" },
        { id: "a2", label: "10<sup>−8</sup> watt/m<sup>2</sup>" },
        { id: "a3", label: "10<sup>−20</sup> watt/m<sup>2</sup>" }
      ]
    },
    {
      id: "s2",
      title: "2. Adım: 80 dB'lik ses şiddeti, 40 dB'lik ses şiddetinin kaç katıdır?",
      correct: "b3",
      options: [
        { id: "b1", label: "2 katı" },
        { id: "b2", label: "40 katı" },
        { id: "b3", label: "10<sup>4</sup> (10 000) katı" }
      ]
    }
  ];

  // ── Aşama 3: Soru Verileri ─────────────────────────────────────
  const Q3_OPTIONS = [
    { id: "o1", label: "4" },
    { id: "o2", label: "7" },
    { id: "o3", label: "10" },
    { id: "o4", label: "12" }
  ];

  const Q4_OPTIONS = [
    { id: "o1", label: `t = log<sub>0,6</sub>(${mathFrac("<mi>M</mi>", "<mn>1000</mn>")}) ve 3 saat` },
    { id: "o2", label: `t = log<sub>0,6</sub>(${mathFrac("<mn>1000</mn>", "<mi>M</mi>")}) ve 3 saat` },
    { id: "o3", label: `t = log<sub>0,6</sub>(${mathFrac("<mi>M</mi>", "<mn>1000</mn>")}) ve 4 saat` },
    { id: "o4", label: `t = log<sub>10</sub>(${mathFrac("<mi>M</mi>", "<mn>1000</mn>")}) ve 2 saat` }
  ];

  const Q5_OPTIONS = [
    { id: "o1", label: "Yorum doğrudur; Richter ölçeği doğrusal olduğu için 2 birim artış 2 kat genlik demektir." },
    { id: "o2", label: "Yorum yanlıştır; R = log₁₀d olduğundan 2 birimlik büyüklük farkı maksimum genliğin 10² = 100 katına çıkması demektir." },
    { id: "o3", label: "Yorum doğrudur; 6 ve 4 arasındaki oran 1,5 olduğundan genlik yaklaşık 2 kat artmıştır." },
    { id: "o4", label: "Yorum yanlıştır; 2 birimlik büyüklük farkı maksimum genliğin 20 katına çıkması demektir." }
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
    discScale: "ph",
    discVal: 6,
    exploredScales: new Set(["ph"]),
    q1Sel: { solA: { ph: null, type: null }, solB: { ph: null, type: null } },
    q1Checked: false,
    q2Sel: { s1: null, s2: null },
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
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF",
      acid: cs.getPropertyValue("--col-acid").trim() || "#DC2626",
      neut: cs.getPropertyValue("--col-neut").trim() || "#16A34A",
      base: cs.getPropertyValue("--col-base").trim() || "#2563EB"
    };
  }

  function setupCanvas(canvas, wrap) {
    if (!canvas || !wrap || wrap.offsetParent === null) return null;
    const rect = wrap.getBoundingClientRect();
    const W = Math.max(240, Math.floor(rect.width));
    const H = Math.max(190, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W, H };
  }

  function drawAxisHead(ctx, x, y, ang, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
    ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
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

  function drawPhBar(ctx, x, y, w, h, col) {
    const grad = ctx.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, col.acid);
    grad.addColorStop(0.47, "#F59E0B");
    grad.addColorStop(0.5, col.neut);
    grad.addColorStop(0.53, "#06B6D4");
    grad.addColorStop(1, col.base);
    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillStyle = col.muted;
    ctx.textAlign = "center";
    for (let v = 0; v <= 14; v += 2) {
      const px = x + (v / 14) * w;
      ctx.beginPath(); ctx.moveTo(px, y + h); ctx.lineTo(px, y + h + 5); ctx.stroke();
      ctx.fillText(String(v), px, y + h + 18);
    }
    const p7 = x + 0.5 * w;
    ctx.fillStyle = col.axis;
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("7 (Nötr)", p7, y - 8);
    ctx.restore();
  }

  function drawPin(ctx, px, barY, barH, color, label, above, W) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(px - 3, barY - 4, 6, barH + 8, 3);
    ctx.fill(); ctx.stroke();
    ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
    const tw = ctx.measureText(label).width + 12;
    const bx = Math.max(8, Math.min(W - tw - 8, px - tw / 2));
    const by = above ? barY - 34 : barY + barH + 26;
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(bx, by, tw, 22, 6); ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.fillText(label, bx + tw / 2, by + 15);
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
      if (idx === 0) btn.classList.toggle("done", st.exploredScales.size >= 3);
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
    const sc = SCALES[st.discScale];
    st.exploredScales.add(st.discScale);
    const d = sc.describe(st.discVal);

    document.querySelectorAll("#scaleGroup .pill-btn").forEach(btn => {
      const active = btn.dataset.scale === st.discScale;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const rng = document.getElementById("expRange");
    rng.min = String(sc.min);
    rng.max = String(sc.max);
    rng.value = String(st.discVal);

    document.getElementById("expLabel").innerHTML = sc.labelHtml;
    document.getElementById("expVal").textContent = sc.fmtPill(st.discVal);
    document.getElementById("expNote").innerHTML = sc.noteHtml;
    document.getElementById("discLegMain").innerHTML = sc.legMainHtml;
    document.getElementById("discLegStep").textContent = sc.legStepHtml;

    document.getElementById("scaleTableBody").innerHTML = `
      <tr><th>Fiziksel Büyüklük</th><td>${d.physHtml}</td></tr>
      <tr><th>Logaritmik Değer</th><td>${d.logHtml}</td></tr>
      <tr><th>Yaşam Karşılığı</th><td>${d.realHtml}</td></tr>
    `;

    const banner = document.getElementById("discoverStatus");
    banner.className = `status-banner ${d.bannerCls}`;
    banner.innerHTML = d.bannerHtml;

    drawDiscover();
    updateStageNav();
  }

  function drawDiscover() {
    const setup = setupCanvas(document.getElementById("discoverCanvas"), document.getElementById("discoverCanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    const sc = SCALES[st.discScale];
    const d = sc.describe(st.discVal);

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    // Üst Bölüm: Yatay Ölçek Göstergesi
    const padX = 36;
    const barW = W - padX * 2;
    const barY = 58;
    const barH = 22;

    if (st.discScale === "ph") {
      drawPhBar(ctx, padX, barY, barW, barH, col);
      const px = padX + ((d.gaugeVal - d.gaugeMin) / (d.gaugeMax - d.gaugeMin)) * barW;
      drawPin(ctx, px, barY, barH, col.inv, d.gaugeLabel, true, W);
    } else {
      const grad = ctx.createLinearGradient(padX, barY, padX + barW, barY);
      grad.addColorStop(0, col.range);
      grad.addColorStop(0.55, "#F59E0B");
      grad.addColorStop(1, col.acid);
      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.roundRect(padX, barY, barW, barH, 8); ctx.fill();
      ctx.strokeStyle = col.axis;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const step = st.discScale === "db" ? 20 : 1;
      ctx.fillStyle = col.muted;
      ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      for (let v = d.gaugeMin; v <= d.gaugeMax; v += step) {
        const px = padX + ((v - d.gaugeMin) / (d.gaugeMax - d.gaugeMin)) * barW;
        ctx.beginPath(); ctx.moveTo(px, barY + barH); ctx.lineTo(px, barY + barH + 5); ctx.stroke();
        ctx.fillText(String(v), px, barY + barH + 18);
      }
      ctx.restore();
      const px = padX + ((d.gaugeVal - d.gaugeMin) / (d.gaugeMax - d.gaugeMin)) * barW;
      drawPin(ctx, px, barY, barH, col.inv, d.gaugeLabel, true, W);
    }

    // Alt Bölüm: Üs (10^k) ile Logaritmik Değer Arasındaki Doğrusal İlişki
    const gx0 = 56;
    const gx1 = W - 26;
    const gy0 = 136;
    const gy1 = H - 40;
    const gw = gx1 - gx0;
    const gh = gy1 - gy0;
    const mapX = x => gx0 + ((x - sc.min) / (sc.max - sc.min)) * gw;
    const mapY = y => gy1 - ((y - d.yMin) / (d.yMax - d.yMin)) * gh;

    // Izgara ve eksenler
    ctx.save();
    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    for (const yt of d.yTicks) {
      const py = mapY(yt);
      ctx.beginPath(); ctx.moveTo(gx0, py); ctx.lineTo(gx1, py); ctx.stroke();
    }
    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1);
    ctx.stroke();
    drawAxisHead(ctx, gx0, gy0, -Math.PI / 2, col.axis);
    drawAxisHead(ctx, gx1, gy1, 0, col.axis);

    // Y etiketleri
    ctx.fillStyle = col.muted;
    ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "right";
    for (const yt of d.yTicks) {
      ctx.fillText(String(yt), gx0 - 8, mapY(yt) + 4);
    }
    ctx.textAlign = "left";
    ctx.fillStyle = col.axis;
    ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(d.yTitle, gx0 + 6, gy0 - 8);
    ctx.textAlign = "center";
    ctx.fillText(d.xTitle, (gx0 + gx1) / 2, H - 10);

    // X etiketleri
    ctx.fillStyle = col.muted;
    ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
    const xStep = sc.max - sc.min > 8 ? 2 : 1;
    for (let xv = sc.min; xv <= sc.max; xv += xStep) {
      ctx.fillText(String(xv).replace("-", "−"), mapX(xv), gy1 + 16);
    }

    // Doğrusal ilişki çizgisi
    ctx.strokeStyle = col.exp;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mapX(sc.min), mapY(d.evalY(sc.min)));
    ctx.lineTo(mapX(sc.max), mapY(d.evalY(sc.max)));
    ctx.stroke();

    // +1 adım basamağı vurgusu
    const baseStepX = Math.min(sc.max - 1, st.discVal);
    const sx1 = mapX(baseStepX), sy1 = mapY(d.evalY(baseStepX));
    const sx2 = mapX(baseStepX + 1), sy2 = mapY(d.evalY(baseStepX + 1));
    ctx.strokeStyle = col.inv;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(sx1, sy1); ctx.lineTo(sx2, sy1); ctx.lineTo(sx2, sy2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Tüm tam sayı noktaları
    for (let xv = sc.min; xv <= sc.max; xv++) {
      const px = mapX(xv), py = mapY(d.evalY(xv));
      ctx.fillStyle = xv === st.discVal ? col.inv : col.exp;
      ctx.strokeStyle = col.surface;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, xv === st.discVal ? 6.5 : 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  document.querySelectorAll("#scaleGroup .pill-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      st.discScale = btn.dataset.scale;
      st.discVal = SCALES[st.discScale].def;
      renderDiscover();
    };
  });
  document.getElementById("expRange").addEventListener("input", e => {
    st.discVal = Number(e.target.value);
    renderDiscover();
  });

  // ── Aşama 2: Soru 1 (pH Skalası) ───────────────────────────────
  function renderQ1() {
    const host = document.getElementById("q1Rows");
    host.innerHTML = Q1_ROWS.map(row => {
      const sel = st.q1Sel[row.id];
      const okPh = sel.ph === row.correctPh;
      const okType = sel.type === row.correctType;
      const cls = st.q1Checked ? (okPh && okType ? "ok" : "err") : "";
      const phBtns = row.phOpts.map(v => `
        <button type="button" class="opt-btn ${sel.ph === v ? "selected" : ""}" data-q1-row="${row.id}" data-q1-kind="ph" data-q1-val="${v}" aria-pressed="${sel.ph === v}">${v}</button>
      `).join("");
      const typeBtns = row.typeOpts.map(v => `
        <button type="button" class="opt-btn ${sel.type === v ? "selected" : ""}" data-q1-row="${row.id}" data-q1-kind="type" data-q1-val="${v}" aria-pressed="${sel.type === v}">${v}</button>
      `).join("");
      return `
        <div class="step-row ${cls}">
          <div class="step-title">${row.title}</div>
          <div class="step-sub-label">pH değeri:</div>
          <div class="step-pills">${phBtns}</div>
          <div class="step-sub-label">Madde türü:</div>
          <div class="step-pills">${typeBtns}</div>
        </div>
      `;
    }).join("");
    host.querySelectorAll("[data-q1-row]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.q1Sel[btn.dataset.q1Row][btn.dataset.q1Kind] = btn.dataset.q1Val;
        st.q1Checked = false;
        st.solvedQs.delete("q1");
        st.checkedErrQs.delete("q1");
        document.getElementById("cardQ1").className = "q-card";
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
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const padX = 28;
    const barW = W - padX * 2;
    const barY = Math.round(H * 0.44);
    const barH = 26;
    drawPhBar(ctx, padX, barY, barW, barH, col);

    if (st.q1Checked) {
      const aPh = Number(st.q1Sel.solA.ph);
      const bPh = Number(st.q1Sel.solB.ph);
      const aOk = st.q1Sel.solA.ph === "4" && st.q1Sel.solA.type === "Asit";
      const bOk = st.q1Sel.solB.ph === "9" && st.q1Sel.solB.type === "Baz";
      if (Number.isFinite(aPh)) {
        drawPin(ctx, padX + (aPh / 14) * barW, barY, barH, aOk ? col.range : col.uncov, `A: pH ${aPh}`, true, W);
      }
      if (Number.isFinite(bPh)) {
        drawPin(ctx, padX + (bPh / 14) * barW, barY, barH, bOk ? col.range : col.uncov, `B: pH ${bPh}`, false, W);
      }
    } else {
      ctx.fillStyle = col.muted;
      ctx.font = "700 12.5px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Kontrol sonrasında seçtiğiniz pH değerleri burada işaretlenir.", W / 2, H - 24);
    }
  }

  document.getElementById("btnResetQ1").onclick = () => {
    clkSfx();
    st.q1Sel = { solA: { ph: null, type: null }, solB: { ph: null, type: null } };
    st.q1Checked = false;
    st.solvedQs.delete("q1");
    st.checkedErrQs.delete("q1");
    document.getElementById("cardQ1").className = "q-card";
    showFeedback("fbQ1", "", "");
    renderQ1();
    updateStageNav();
  };

  document.getElementById("btnCheckQ1").onclick = () => {
    const missing = Q1_ROWS.filter(r => !st.q1Sel[r.id].ph || !st.q1Sel[r.id].type).length;
    if (missing > 0) {
      errSfx();
      showFeedback("fbQ1", "warn", "Lütfen her iki çözelti için hem pH değerini hem madde türünü seçiniz.");
      return;
    }
    st.q1Checked = true;
    const allOk = Q1_ROWS.every(r => st.q1Sel[r.id].ph === r.correctPh && st.q1Sel[r.id].type === r.correctType);
    if (allOk) {
      okSfx();
      st.solvedQs.add("q1");
      st.checkedErrQs.delete("q1");
      document.getElementById("cardQ1").className = "q-card ok";
      showFeedback("fbQ1", "ok", "✓ Doğru. 10⁻⁴ mol/L için pH = 4 (Asit), 10⁻⁹ mol/L için pH = 9 (Baz) bulunur.");
    } else {
      errSfx();
      st.solvedQs.delete("q1");
      st.checkedErrQs.add("q1");
      document.getElementById("cardQ1").className = "q-card err";
      showFeedback("fbQ1", "err", "✕ pH = −log₁₀(10⁻ⁿ) = n eşitliğini ve 0–7 arası asit, 7–14 arası baz sınıflandırmasını dikkate alarak seçimlerinizi kontrol edip yeniden deneyiniz.");
    }
    renderQ1();
    updateStageNav();
  };

  // ── Aşama 2: Soru 2 (Desibel) ──────────────────────────────────
  function renderQ2() {
    const host = document.getElementById("q2Steps");
    host.innerHTML = Q2_STEPS.map(step => {
      const picked = st.q2Sel[step.id];
      const cls = st.q2Checked ? (picked === step.correct ? "ok" : "err") : "";
      const opts = step.options.map(o => `
        <button type="button" class="opt-btn ${picked === o.id ? "selected" : ""}" data-q2-step="${step.id}" data-q2-opt="${o.id}" aria-pressed="${picked === o.id}">${o.label}</button>
      `).join("");
      return `
        <div class="step-row ${cls}">
          <div class="step-title">${step.title}</div>
          <div class="step-pills">${opts}</div>
        </div>
      `;
    }).join("");
    host.querySelectorAll("[data-q2-step]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.q2Sel[btn.dataset.q2Step] = btn.dataset.q2Opt;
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
    drawQ2();
  }

  function drawQ2() {
    const setup = setupCanvas(document.getElementById("q2Canvas"), document.getElementById("q2CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const padX = 28;
    const barW = W - padX * 2;
    const barY = Math.round(H * 0.44);
    const barH = 26;
    const grad = ctx.createLinearGradient(padX, barY, padX + barW, barY);
    grad.addColorStop(0, col.range);
    grad.addColorStop(0.55, "#F59E0B");
    grad.addColorStop(1, col.acid);
    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(padX, barY, barW, barH, 8); ctx.fill();
    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = col.muted;
    ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    for (let v = 0; v <= 120; v += 20) {
      const px = padX + (v / 120) * barW;
      ctx.beginPath(); ctx.moveTo(px, barY + barH); ctx.lineTo(px, barY + barH + 5); ctx.stroke();
      ctx.fillText(String(v), px, barY + barH + 18);
    }
    ctx.restore();

    const p40 = padX + (40 / 120) * barW;
    const p80 = padX + (80 / 120) * barW;
    drawPin(ctx, p40, barY, barH, col.exp, st.q2Correct ? "40 dB (10⁻⁸)" : "40 dB", true, W);
    drawPin(ctx, p80, barY, barH, col.inv, st.q2Correct ? "80 dB (10⁻⁴)" : "80 dB", true, W);

    if (st.q2Correct) {
      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 2.5;
      const ay = barY + barH + 34;
      ctx.beginPath(); ctx.moveTo(p40, ay); ctx.lineTo(p80, ay); ctx.stroke();
      ctx.fillStyle = col.sym;
      ctx.beginPath(); ctx.moveTo(p80, ay); ctx.lineTo(p80 - 8, ay - 5); ctx.lineTo(p80 - 8, ay + 5); ctx.closePath(); ctx.fill();
      ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("+40 dB  →  ×10⁴ kat", (p40 + p80) / 2, ay + 20);
      ctx.restore();
    }
  }

  document.getElementById("btnResetQ2").onclick = () => {
    clkSfx();
    st.q2Sel = { s1: null, s2: null };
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
    const missing = Q2_STEPS.filter(s => !st.q2Sel[s.id]).length;
    if (missing > 0) {
      errSfx();
      showFeedback("fbQ2", "warn", `Lütfen her iki adımda da bir seçenek işaretleyiniz (${2 - missing} / 2 seçildi).`);
      return;
    }
    st.q2Checked = true;
    const okCount = Q2_STEPS.filter(s => st.q2Sel[s.id] === s.correct).length;
    if (okCount === 2) {
      okSfx();
      st.q2Correct = true;
      st.solvedQs.add("q2");
      st.checkedErrQs.delete("q2");
      document.getElementById("cardQ2").className = "q-card ok";
      showFeedback("fbQ2", "ok", `✓ Doğru. 80 dB için 10⁸ = ${mathFrac("<mi>I</mi>", "<msup><mn>10</mn><mn>−12</mn></msup>")} ⇒ I = 10⁻⁴ watt/m² ve 40 dB için I = 10⁻⁸ watt/m² bulunur. Oranları ${mathFrac("<msup><mn>10</mn><mn>−4</mn></msup>", "<msup><mn>10</mn><mn>−8</mn></msup>")} = 10⁴ (10 000) kat olur.`);
    } else {
      errSfx();
      st.q2Correct = false;
      st.solvedQs.delete("q2");
      st.checkedErrQs.add("q2");
      document.getElementById("cardQ2").className = "q-card err";
      showFeedback("fbQ2", "err", `${okCount} / 2 adım doğru. log<sub>10</sub>(${mathFrac("<mi>I</mi>", "<msup><mn>10</mn><mn>−12</mn></msup>")}) = 8 ve log<sub>10</sub>(${mathFrac("<mi>I</mi>", "<msup><mn>10</mn><mn>−12</mn></msup>")}) = 4 eşitliklerini üstel biçime çevirerek yanıtınızı yeniden kontrol ediniz.`);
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
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const padX = 28;
    const barW = W - padX * 2;
    const barY = Math.round(H * 0.42);
    const barH = 26;
    const grad = ctx.createLinearGradient(padX, barY, padX + barW, barY);
    grad.addColorStop(0, col.range);
    grad.addColorStop(0.5, "#F59E0B");
    grad.addColorStop(1, col.acid);
    ctx.save();
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.roundRect(padX, barY, barW, barH, 8); ctx.fill();
    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = col.muted;
    ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    for (let v = 1; v <= 9; v++) {
      const px = padX + ((v - 1) / 8) * barW;
      ctx.beginPath(); ctx.moveTo(px, barY + barH); ctx.lineTo(px, barY + barH + 5); ctx.stroke();
      ctx.fillText(String(v), px, barY + barH + 18);
    }

    // Birim hatırlatma kutusu
    ctx.fillStyle = col.surface;
    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1.5;
    const boxW = Math.min(260, W - 32);
    const boxX = (W - boxW) / 2;
    const boxY = H - 58;
    ctx.beginPath(); ctx.roundRect(boxX, boxY, boxW, 38, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = col.axis;
    ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("1 mm = 10³ mikron  ·  d = 10⁴ mm", W / 2, boxY + 23);
    ctx.restore();

    if (st.solvedQs.has("q3")) {
      const px7 = padX + ((7 - 1) / 8) * barW;
      drawPin(ctx, px7, barY, barH, col.range, "R = 7 (10⁷ mikron)", true, W);
    }
  }

  function drawQ4() {
    const setup = setupCanvas(document.getElementById("q4Canvas"), document.getElementById("q4CanvasWrap"));
    if (!setup) return;
    const { ctx, W, H } = setup;
    const col = getThemeColors();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const gx0 = 56, gx1 = W - 22, gy0 = 26, gy1 = H - 36;
    const mapX = t => gx0 + (t / 5) * (gx1 - gx0);
    const mapY = m => gy1 - (m / 1100) * (gy1 - gy0);

    ctx.save();
    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    for (let m = 200; m <= 1000; m += 200) {
      const py = mapY(m);
      ctx.beginPath(); ctx.moveTo(gx0, py); ctx.lineTo(gx1, py); ctx.stroke();
    }
    for (let t = 1; t <= 5; t++) {
      const px = mapX(t);
      ctx.beginPath(); ctx.moveTo(px, gy0); ctx.lineTo(px, gy1); ctx.stroke();
    }

    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1);
    ctx.stroke();
    drawAxisHead(ctx, gx0, gy0, -Math.PI / 2, col.axis);
    drawAxisHead(ctx, gx1, gy1, 0, col.axis);

    ctx.fillStyle = col.muted;
    ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "right";
    for (let m = 0; m <= 1000; m += 200) ctx.fillText(String(m), gx0 - 6, mapY(m) + 4);
    ctx.textAlign = "center";
    for (let t = 0; t <= 5; t++) ctx.fillText(String(t), mapX(t), gy1 + 15);
    ctx.fillStyle = col.axis;
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("t (saat)", (gx0 + gx1) / 2, H - 6);
    ctx.textAlign = "left";
    ctx.fillText("M (mg)", gx0 + 6, gy0 + 10);

    // M = 216 mg kesikli doğrusu
    const y216 = mapY(216);
    ctx.strokeStyle = col.sym;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(gx0, y216); ctx.lineTo(gx1, y216); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = col.sym;
    ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("216 mg", gx1 - 4, y216 - 6);

    // M(t) = 1000 * (0.6)^t eğrisi
    ctx.strokeStyle = col.exp;
    ctx.lineWidth = 3;
    ctx.beginPath();
    let prevX = mapX(0), prevY = mapY(1000), endX = prevX, endY = prevY;
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * 5;
      const m = 1000 * Math.pow(0.6, t);
      const px = mapX(t), py = mapY(m);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      if (i === 116) { prevX = px; prevY = py; }
      if (i === 120) { endX = px; endY = py; }
    }
    ctx.stroke();
    drawChevronArrow(ctx, endX, endY, Math.atan2(endY - prevY, endX - prevX), col.exp, 8.5, 2.5);

    // (0, 1000) başlangıç noktası
    ctx.fillStyle = col.exp;
    ctx.strokeStyle = col.surface;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(mapX(0), mapY(1000), 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Doğru cevap sonrası (3, 216) noktasını işaretle
    if (st.solvedQs.has("q4")) {
      const px3 = mapX(3);
      ctx.strokeStyle = col.range;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px3, gy1); ctx.lineTo(px3, y216); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = col.range;
      ctx.beginPath(); ctx.arc(px3, y216, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("(3, 216)", px3, y216 - 10);
    }
    ctx.restore();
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
      key: "q3", selProp: "q3Sel", correct: "o2", card: "cardQ3", fb: "fbQ3",
      checkBtn: "btnCheckQ3", resetBtn: "btnResetQ3",
      okTxt: "✓ Doğru. d = 10⁴ mm = 10⁴ · 10³ = 10⁷ mikron olur. Buradan R = log₁₀(10⁷) = 7 elde edilir.",
      errTxt: "✕ Birim dönüşümünü unutmayınız: 10⁴ mm = 10⁷ mikron olduğundan R = log₁₀(10⁷) = 7 bulunur."
    },
    {
      key: "q4", selProp: "q4Sel", correct: "o1", card: "cardQ4", fb: "fbQ4",
      checkBtn: "btnCheckQ4", resetBtn: "btnResetQ4",
      okTxt: `✓ Doğru. ${mathFrac("<mi>M</mi>", "<mn>1000</mn>")} = (0,6)ᵗ ⇒ t = log<sub>0,6</sub>(${mathFrac("<mi>M</mi>", "<mn>1000</mn>")}) olur. M = 216 için 0,216 = (0,6)³ olduğundan t = 3 saat bulunur.`,
      errTxt: `✕ ${mathFrac("<mi>M</mi>", "<mn>1000</mn>")} = (0,6)ᵗ eşitliğini logaritma biçimine çevirdiğinizde t = log<sub>0,6</sub>(${mathFrac("<mi>M</mi>", "<mn>1000</mn>")}) elde edilir; (0,6)³ = 0,216 olduğundan süre 3 saattir.`
    },
    {
      key: "q5", selProp: "q5Sel", correct: "o2", card: "cardQ5", fb: "fbQ5",
      checkBtn: "btnCheckQ5", resetBtn: "btnResetQ5",
      okTxt: `✓ Doğru. R = log₁₀d olduğundan d₁ = 10⁴ ve d₂ = 10⁶ mikron olur; oranları ${mathFrac("<msup><mn>10</mn><mn>6</mn></msup>", "<msup><mn>10</mn><mn>4</mn></msup>")} = 10² = 100 katıdır.`,
      errTxt: "✕ Richter ölçeği 10 tabanlı logaritmik bir ölçektir. 6 − 4 = 2 birimlik fark, ikinci depremin maksimum genliğinin ilk depremin maksimum genliğinin 10² = 100 katı olduğunu gösterir."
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
