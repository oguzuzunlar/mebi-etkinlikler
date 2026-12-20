(function () {
  "use strict";

  const mathFrac = (numMl, denMl) =>
    `<math><mfrac linethickness="1.6px"><mrow>${numMl}</mrow><mrow>${denMl}</mrow></mfrac></math>`;

  // ── Adım 1: Tersinin Fonksiyon Olma Şartı (s. 268–271) ─────────
  const TF_ITEMS = [
    {
      id: "tf1",
      expr: "g: ℝ → ℝ, g(x) = 2<sup>x</sup>",
      answer: false,
      okMsg: "✓ Doğru. g fonksiyonunun görüntü kümesi ℝ⁺ olduğundan değer kümesi ℝ içinde örten değildir; tersi fonksiyon değildir.",
      errMsg: "✕ g(x) = 2ˣ daima pozitif değerler alır. Görüntü kümesi ℝ⁺ olduğu için değer kümesi ℝ içinde örten değildir; tersi fonksiyon değildir."
    },
    {
      id: "tf2",
      expr: "h: ℝ → ℝ<sup>+</sup>, h(x) = 3<sup>x</sup>",
      answer: true,
      okMsg: "✓ Doğru. h fonksiyonu bire bir ve örten olduğundan tersi h⁻¹: ℝ⁺ → ℝ, h⁻¹(x) = log₃x fonksiyonudur.",
      errMsg: "✕ h fonksiyonunun görüntü kümesi değer kümesi olan ℝ⁺ ile aynıdır. Bire bir ve örten olduğundan tersi fonksiyondur."
    },
    {
      id: "tf3",
      expr: "k: ℝ → ℝ<sup>+</sup>, k(x) = 5<sup>x</sup> + 1",
      answer: false,
      okMsg: "✓ Doğru. k(x) &gt; 1 olduğundan görüntü kümesi (1, ∞) olur; değer kümesi ℝ⁺ içinde örten değildir.",
      errMsg: "✕ 5ˣ &gt; 0 olduğundan 5ˣ + 1 &gt; 1 olur. Görüntü kümesi (1, ∞), değer kümesi ℝ⁺ içinde örten değildir; tersi fonksiyon değildir."
    },
    {
      id: "tf4",
      expr: "p: ℝ → (−1, ∞), p(x) = 3 · 2<sup>x</sup> − 1",
      answer: true,
      okMsg: "✓ Doğru. p(x) &gt; −1 olduğundan görüntü kümesi (−1, ∞) ile değer kümesi aynıdır; bire bir ve örten olduğundan tersi fonksiyondur.",
      errMsg: "✕ 3 · 2ˣ &gt; 0 olduğundan p(x) &gt; −1 olur. Görüntü kümesi değer kümesine eşit, bire bir ve örten olduğundan tersi fonksiyondur."
    }
  ];

  // ── Adım 2: Üstel–Logaritmik Ters Eşleştirme (s. 271, 273–274) ─
  const MATCH_LEFT = [
    { id: "m1", label: "f: ℝ → ℝ<sup>+</sup>, f(x) = e<sup>x</sup>" },
    { id: "m2", label: "g: ℝ → (2, ∞), g(x) = 5<sup>x</sup> + 2" },
    { id: "m3", label: "h: ℝ → (−1, ∞), h(x) = 3 · 2<sup>x</sup> − 1" },
    { id: "m4", label: "k: ℝ → ℝ<sup>+</sup>, k(x) = 2<sup>4x − 1</sup>" }
  ];

  // Sağ sütun bilinçli olarak karışık sırada
  const MATCH_RIGHT = [
    { id: "r_m3", pairId: "m3", label: `h<sup>−1</sup>: (−1, ∞) → ℝ, h<sup>−1</sup>(x) = log<sub>2</sub>(${mathFrac("<mi>x</mi><mo>+</mo><mn>1</mn>", "<mn>3</mn>")})` },
    { id: "r_m1", pairId: "m1", label: "f<sup>−1</sup>: ℝ<sup>+</sup> → ℝ, f<sup>−1</sup>(x) = ln x" },
    { id: "r_m4", pairId: "m4", label: `k<sup>−1</sup>: ℝ<sup>+</sup> → ℝ, k<sup>−1</sup>(x) = ${mathFrac("<mn>1</mn><mo>+</mo><msub><mi>log</mi><mn>2</mn></msub><mi>x</mi>", "<mn>4</mn>")}` },
    { id: "r_m2", pairId: "m2", label: "g<sup>−1</sup>: (2, ∞) → ℝ, g<sup>−1</sup>(x) = log<sub>5</sub>(x − 2)" }
  ];

  const MATCH_EXPLAIN = {
    m1: "e tabanlı üstel referans fonksiyonun tersi doğal logaritmik referans fonksiyon ln x olur.",
    m2: "y = 5ˣ + 2 eşitliğinden 5ˣ = y − 2 ve x = log₅(y − 2) elde edilir.",
    m3: "y = 3 · 2ˣ − 1 eşitliğinden 2ˣ = (y + 1)/3 ve h⁻¹(x) = log₂((x + 1)/3) elde edilir.",
    m4: "y = 2⁴ˣ⁻¹ eşitliğinden log₂y = 4x − 1 ve k⁻¹(x) = (1 + log₂x)/4 elde edilir."
  };

  // ── Adım 3: y = x Simetrisi ve Artanlık-Azalanlık (s. 272, 277) ─
  const SYM_QUESTIONS = [
    {
      id: "sq1",
      stem: "g(x) = a<sup>x</sup> ve f(x) = log<sub>a</sub>x fonksiyonlarının grafikleri hangi doğruya göre simetriktir?",
      row: true,
      options: [
        { id: "o1", label: "x ekseni" },
        { id: "o2", label: "y = x doğrusu" },
        { id: "o3", label: "y ekseni" }
      ],
      answer: "o2",
      okMsg: "✓ Doğru. Bir fonksiyon ile tersinin grafikleri y = x doğrusuna göre simetriktir.",
      errMsg: "✕ (x, y) ile (y, x) noktaları yer değiştirdiğinden grafikler y = x doğrusuna göre simetriktir."
    },
    {
      id: "sq2",
      stem: "g(x) = 2<sup>x</sup> fonksiyonunun grafiği üzerindeki (1, 2) noktasının f(x) = log<sub>2</sub>x fonksiyonunun grafiğindeki simetriği hangisidir?",
      row: true,
      options: [
        { id: "o1", label: "(−1, 2)" },
        { id: "o2", label: "(1, −2)" },
        { id: "o3", label: "(2, 1)" }
      ],
      answer: "o3",
      okMsg: "✓ Doğru. y = x doğrusuna göre simetride (1, 2) noktası (2, 1) noktasına taşınır (log₂2 = 1).",
      errMsg: "✕ y = x doğrusuna göre simetride apsis ve ordinat yer değiştirir; doğru nokta (2, 1) olur."
    },
    {
      id: "sq3",
      stem: "0 &lt; a &lt; 1 iken f: ℝ<sup>+</sup> → ℝ, f(x) = log<sub>a</sub>x fonksiyonu için aşağıdakilerden hangisi doğrudur?",
      row: false,
      options: [
        { id: "o1", label: "ℝ<sup>+</sup> üzerinde artan fonksiyondur." },
        { id: "o2", label: "ℝ<sup>+</sup> üzerinde azalan fonksiyondur." },
        { id: "o3", label: "ℝ üzerinde azalan fonksiyondur." }
      ],
      answer: "o2",
      okMsg: "✓ Doğru. Taban 0 &lt; a &lt; 1 olduğunda logaritmik referans fonksiyon tanım kümesi ℝ⁺ üzerinde azalandır.",
      errMsg: "✕ Logaritmik fonksiyonun tanım kümesi ℝ⁺ olduğundan ve 0 &lt; a &lt; 1 için x arttıkça y azaldığından ℝ⁺ üzerinde azalan fonksiyondur."
    }
  ];

  // ── Adım 4: Gerçek Yaşam Uygulamaları (s. 274–275) ─────────────
  const REAL_QUESTIONS = [
    {
      id: "rq1",
      context: "pH değeri 0 ile 7 arasında olan maddeler asit, 7 ile 14 arasında olan maddeler bazdır. pH değeri ve [H<sup>+</sup>] değeri arasındaki bağıntı <strong>pH = −log<sub>10</sub>[H<sup>+</sup>]</strong> şeklindedir.",
      stem: "Buna göre [H<sup>+</sup>] değeri 10<sup>−6</sup> mol/L olan bir maddenin pH değeri ve asit-baz durumu hangisidir?",
      row: true,
      options: [
        { id: "o1", label: "pH = 6, asit" },
        { id: "o2", label: "pH = 6, baz" },
        { id: "o3", label: "pH = 8, baz" },
        { id: "o4", label: "pH = −6, asit" }
      ],
      answer: "o1",
      okMsg: "✓ Doğru. pH = −log₁₀(10⁻⁶) = −(−6) = 6 bulunur; 0 &lt; 6 &lt; 7 olduğundan madde asittir.",
      errMsg: "✕ pH = −log₁₀(10⁻⁶) = 6 olur. 0 ile 7 arasındaki değerler asit olduğundan doğru yanıt pH = 6, asittir."
    },
    {
      id: "rq2",
      context: "R, Richter ölçeğine göre depremin büyüklüğü ve d, mikron cinsinden maksimum genlik olmak üzere <strong>R = log<sub>10</sub>d</strong> eşitliği vardır. (1 mm = 10<sup>3</sup> mikron)",
      stem: "Buna göre maksimum genliği 10<sup>5</sup> mm olarak ölçülen bir depremin Richter ölçeğine göre büyüklüğü kaçtır?",
      row: true,
      options: [
        { id: "o1", label: "5" },
        { id: "o2", label: "6" },
        { id: "o3", label: "8" },
        { id: "o4", label: "15" }
      ],
      answer: "o3",
      okMsg: "✓ Doğru. 10⁵ mm = 10⁵ · 10³ = 10⁸ mikron olduğundan R = log₁₀(10⁸) = 8 bulunur.",
      errMsg: "✕ Önce birimi mikrona çeviriniz: 10⁵ mm = 10⁸ mikron. Buradan R = log₁₀(10⁸) = 8 elde edilir."
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    step: 0,
    theme: "light",
    sound: true,
    started: false,
    symBase: 2, // 2 | 0.5
    tfSel: {},
    tfChecked: false,
    matchSelLeft: null,
    matchPairs: {}, // leftId -> rightId
    matchChecked: false,
    symSel: {},
    symChecked: false,
    realSel: {},
    realChecked: false,
    completedSteps: new Set()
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

  function setStepFeedback(elId, cls, text) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!text) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.className = `step-feedback ${cls}`;
    el.textContent = text;
  }

  function updateStepNav() {
    document.querySelectorAll(".step-tab").forEach(btn => {
      const idx = Number(btn.dataset.step);
      const isActive = idx === st.step;
      btn.classList.toggle("active", isActive);
      btn.classList.toggle("done", st.completedSteps.has(idx));
      if (isActive) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });
    for (let i = 0; i < 4; i++) {
      const panel = document.getElementById(`stepPanel_${i}`);
      if (panel) panel.hidden = i !== st.step;
    }
    if (st.step === 2) requestAnimationFrame(resizeSymCanvas);
  }

  function goToStep(idx) {
    if (idx < 0 || idx > 3) return;
    clkSfx();
    st.step = idx;
    updateStepNav();
    const titleEl = document.getElementById(`stepTitle_${idx}`);
    if (titleEl) titleEl.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // ── Adım 1 Render & Kontrol ────────────────────────────────────
  function renderStep0() {
    const host = document.getElementById("tfGrid");
    host.innerHTML = TF_ITEMS.map(item => {
      const sel = st.tfSel[item.id];
      const isOk = st.tfChecked && sel === item.answer;
      const isErr = st.tfChecked && sel !== undefined && sel !== item.answer;
      const cardCls = isOk ? "tf-card ok" : isErr ? "tf-card err" : "tf-card";
      return `
        <div class="${cardCls}">
          <div class="tf-expr">${item.expr}</div>
          <div class="tf-actions">
            <button type="button" class="choice-btn ${sel === true ? "selected" : ""}" data-tf="${item.id}" data-val="true" aria-pressed="${sel === true}">Tersi fonksiyondur</button>
            <button type="button" class="choice-btn ${sel === false ? "selected" : ""}" data-tf="${item.id}" data-val="false" aria-pressed="${sel === false}">Tersi fonksiyon değildir</button>
          </div>
          ${st.tfChecked && sel !== undefined ? `<div class="item-feedback ${isOk ? "ok" : "err"}">${isOk ? item.okMsg : item.errMsg}</div>` : ""}
        </div>
      `;
    }).join("");

    host.querySelectorAll("[data-tf]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.tfSel[btn.dataset.tf] = btn.dataset.val === "true";
        st.tfChecked = false;
        setStepFeedback("fbStep0", "", "");
        renderStep0();
      };
    });
  }

  document.getElementById("btnCheck0").onclick = () => {
    const answered = TF_ITEMS.filter(it => st.tfSel[it.id] !== undefined).length;
    if (answered < TF_ITEMS.length) {
      errSfx();
      setStepFeedback("fbStep0", "warn", `Lütfen tüm ifadeler için seçim yapınız (${answered} / ${TF_ITEMS.length} seçildi).`);
      return;
    }
    st.tfChecked = true;
    const correct = TF_ITEMS.filter(it => st.tfSel[it.id] === it.answer).length;
    if (correct === TF_ITEMS.length) {
      okSfx();
      st.completedSteps.add(0);
      setStepFeedback("fbStep0", "ok", `✓ Tüm ifadeleri (${correct} / ${TF_ITEMS.length}) doğru belirlediniz.`);
    } else {
      errSfx();
      st.completedSteps.delete(0);
      setStepFeedback("fbStep0", "err", `${correct} / ${TF_ITEMS.length} ifade doğru. Açıklamaları inceleyerek yeniden deneyebilirsiniz.`);
    }
    renderStep0();
    updateStepNav();
  };

  document.getElementById("btnReset0").onclick = () => {
    clkSfx();
    st.tfSel = {};
    st.tfChecked = false;
    st.completedSteps.delete(0);
    setStepFeedback("fbStep0", "", "");
    renderStep0();
    updateStepNav();
  };

  // ── Adım 2 Render & Kontrol ────────────────────────────────────
  function pairIndexOfLeft(leftId) {
    const order = MATCH_LEFT.map(it => it.id);
    return order.indexOf(leftId) + 1;
  }

  function findLeftByRight(rightId) {
    for (const [lId, rId] of Object.entries(st.matchPairs)) {
      if (rId === rightId) return lId;
    }
    return null;
  }

  function renderStep1() {
    const leftHost = document.getElementById("matchLeft");
    const rightHost = document.getElementById("matchRight");
    const fbList = document.getElementById("matchFbList");

    leftHost.innerHTML = MATCH_LEFT.map(item => {
      const pIdx = pairIndexOfLeft(item.id);
      const pairedRightId = st.matchPairs[item.id];
      const rightObj = pairedRightId ? MATCH_RIGHT.find(r => r.id === pairedRightId) : null;
      const isOk = st.matchChecked && rightObj && rightObj.pairId === item.id;
      const isErr = st.matchChecked && rightObj && rightObj.pairId !== item.id;
      const cls = [
        "match-item",
        st.matchSelLeft === item.id ? "active" : "",
        pairedRightId ? "paired" : "",
        isOk ? "ok" : isErr ? "err" : ""
      ].filter(Boolean).join(" ");
      return `
        <button type="button" class="${cls}" data-ml="${item.id}" aria-pressed="${st.matchSelLeft === item.id}">
          <span>${item.label}</span>
          <span class="match-badge ${pairedRightId ? `pair-${pIdx}` : ""}" aria-hidden="true">${pairedRightId ? pIdx : "—"}</span>
        </button>
      `;
    }).join("");

    rightHost.innerHTML = MATCH_RIGHT.map(item => {
      const linkedLeft = findLeftByRight(item.id);
      const pIdx = linkedLeft ? pairIndexOfLeft(linkedLeft) : 0;
      const isOk = st.matchChecked && linkedLeft && item.pairId === linkedLeft;
      const isErr = st.matchChecked && linkedLeft && item.pairId !== linkedLeft;
      const cls = [
        "match-item",
        linkedLeft ? "paired" : "",
        isOk ? "ok" : isErr ? "err" : ""
      ].filter(Boolean).join(" ");
      return `
        <button type="button" class="${cls}" data-mr="${item.id}">
          <span>${item.label}</span>
          <span class="match-badge ${linkedLeft ? `pair-${pIdx}` : ""}" aria-hidden="true">${linkedLeft ? pIdx : "—"}</span>
        </button>
      `;
    }).join("");

    leftHost.querySelectorAll("[data-ml]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const id = btn.dataset.ml;
        st.matchSelLeft = st.matchSelLeft === id ? null : id;
        renderStep1();
      };
    });

    rightHost.querySelectorAll("[data-mr]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const rId = btn.dataset.mr;
        if (!st.matchSelLeft) {
          // Zaten eşliyse eşleşmeyi kaldır
          const owner = findLeftByRight(rId);
          if (owner) {
            delete st.matchPairs[owner];
            st.matchChecked = false;
            setStepFeedback("fbStep1", "", "");
            renderStep1();
          }
          return;
        }
        const prevOwner = findLeftByRight(rId);
        if (prevOwner) delete st.matchPairs[prevOwner];
        st.matchPairs[st.matchSelLeft] = rId;
        st.matchSelLeft = null;
        st.matchChecked = false;
        setStepFeedback("fbStep1", "", "");
        renderStep1();
      };
    });

    if (st.matchChecked) {
      fbList.innerHTML = MATCH_LEFT.map((lItem, i) => {
        const rId = st.matchPairs[lItem.id];
        const rObj = MATCH_RIGHT.find(r => r.id === rId);
        const ok = rObj && rObj.pairId === lItem.id;
        return `<div class="item-feedback ${ok ? "ok" : "err"}">${ok ? "✓" : "✕"} ${i + 1}. eşleşme: ${MATCH_EXPLAIN[lItem.id]}</div>`;
      }).join("");
    } else {
      fbList.innerHTML = "";
    }
  }

  document.getElementById("btnCheck1").onclick = () => {
    const count = Object.keys(st.matchPairs).length;
    if (count < MATCH_LEFT.length) {
      errSfx();
      setStepFeedback("fbStep1", "warn", `Lütfen tüm fonksiyonları eşleştiriniz (${count} / ${MATCH_LEFT.length} eşleşti).`);
      return;
    }
    st.matchChecked = true;
    const correct = MATCH_LEFT.filter(l => {
      const rObj = MATCH_RIGHT.find(r => r.id === st.matchPairs[l.id]);
      return rObj && rObj.pairId === l.id;
    }).length;
    if (correct === MATCH_LEFT.length) {
      okSfx();
      st.completedSteps.add(1);
      setStepFeedback("fbStep1", "ok", `✓ Tüm eşleştirmeler (${correct} / ${MATCH_LEFT.length}) doğru.`);
    } else {
      errSfx();
      st.completedSteps.delete(1);
      setStepFeedback("fbStep1", "err", `${correct} / ${MATCH_LEFT.length} eşleştirme doğru. Açıklamaları inceleyip yeniden deneyebilirsiniz.`);
    }
    renderStep1();
    updateStepNav();
  };

  document.getElementById("btnReset1").onclick = () => {
    clkSfx();
    st.matchSelLeft = null;
    st.matchPairs = {};
    st.matchChecked = false;
    st.completedSteps.delete(1);
    setStepFeedback("fbStep1", "", "");
    renderStep1();
    updateStepNav();
  };

  // ── Adım 3: Canvas Grafik ve 3 Karar Maddesi ───────────────────
  const symCanvas = document.getElementById("symCanvas");
  const symWrap = document.getElementById("symCanvasWrap");
  const sctx = symCanvas.getContext("2d");

  function resizeSymCanvas() {
    if (!symWrap || symWrap.offsetParent === null) return;
    const rect = symWrap.getBoundingClientRect();
    const W = Math.max(240, Math.floor(rect.width));
    const H = Math.max(220, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    symCanvas.width = Math.floor(W * dpr);
    symCanvas.height = Math.floor(H * dpr);
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSymGraph(W, H);
  }

  function drawSymGraph(W, H) {
    const cs = getComputedStyle(document.documentElement);
    const col = {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      exp: cs.getPropertyValue("--col-exp").trim() || "#285CD1",
      log: cs.getPropertyValue("--col-log").trim() || "#EA580C",
      sym: cs.getPropertyValue("--col-sym").trim() || "#7C3AED",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#526180",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };

    sctx.clearRect(0, 0, W, H);
    sctx.fillStyle = col.bg;
    sctx.fillRect(0, 0, W, H);

    const scale = Math.min(W, H) / 8.8;
    const cx = 0.6, cy = 0.6;
    const w2x = x => W / 2 + (x - cx) * scale;
    const w2y = y => H / 2 - (y - cy) * scale;
    const x2w = sx => cx + (sx - W / 2) / scale;
    const y2w = sy => cy - (sy - H / 2) / scale;

    const xMin = x2w(0), xMax = x2w(W);
    const yMin = y2w(H), yMax = y2w(0);

    // Izgara
    sctx.strokeStyle = col.grid;
    sctx.lineWidth = 1;
    sctx.beginPath();
    for (let x = Math.floor(xMin); x <= Math.ceil(xMax); x++) {
      const sx = Math.round(w2x(x)) + 0.5;
      sctx.moveTo(sx, 0); sctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin); y <= Math.ceil(yMax); y++) {
      const sy = Math.round(w2y(y)) + 0.5;
      sctx.moveTo(0, sy); sctx.lineTo(W, sy);
    }
    sctx.stroke();

    // Eksenler
    const ox = w2x(0), oy = w2y(0);
    sctx.strokeStyle = col.axis;
    sctx.lineWidth = 2;
    sctx.beginPath();
    sctx.moveTo(10, oy); sctx.lineTo(W - 10, oy);
    sctx.moveTo(ox, H - 10); sctx.lineTo(ox, 10);
    sctx.stroke();

    // Ok uçları
    const arrowHead = (x, y, ang) => {
      sctx.fillStyle = col.axis;
      sctx.beginPath();
      sctx.moveTo(x, y);
      sctx.lineTo(x - 8 * Math.cos(ang - 0.42), y - 8 * Math.sin(ang - 0.42));
      sctx.lineTo(x - 8 * Math.cos(ang + 0.42), y - 8 * Math.sin(ang + 0.42));
      sctx.closePath();
      sctx.fill();
    };
    arrowHead(W - 10, oy, 0);
    arrowHead(ox, 10, -Math.PI / 2);

    sctx.fillStyle = col.axis;
    sctx.font = "800 14px 'Segoe UI', system-ui, sans-serif";
    sctx.fillText("x", W - 22, oy - 9);
    sctx.fillText("y", ox + 9, 22);

    sctx.fillStyle = col.muted;
    sctx.font = "700 12px 'Segoe UI', system-ui, sans-serif";
    sctx.textAlign = "center";
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      if (x === 0) continue;
      const sx = w2x(x);
      if (sx > 18 && sx < W - 22) sctx.fillText(String(x).replace("-", "−"), sx, oy + 16);
    }
    sctx.textAlign = "right";
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      if (y === 0) continue;
      const sy = w2y(y);
      if (sy > 20 && sy < H - 14) sctx.fillText(String(y).replace("-", "−"), ox - 8, sy + 4);
    }
    sctx.fillText("O", ox - 7, oy + 15);
    sctx.textAlign = "left";

    // y = x simetri doğrusu
    const dMin = Math.min(xMin, yMin) - 1;
    const dMax = Math.max(xMax, yMax) + 1;
    sctx.save();
    sctx.strokeStyle = col.sym;
    sctx.lineWidth = 2;
    sctx.setLineDash([7, 5]);
    sctx.beginPath();
    sctx.moveTo(w2x(dMin), w2y(dMin));
    sctx.lineTo(w2x(dMax), w2y(dMax));
    sctx.stroke();
    sctx.restore();

    const a = st.symBase;
    // g(x) = a^x
    sctx.save();
    sctx.strokeStyle = col.exp;
    sctx.lineWidth = 3;
    sctx.beginPath();
    let started = false;
    for (let i = 0; i <= 260; i++) {
      const x = xMin + (i / 260) * (xMax - xMin);
      const y = Math.pow(a, x);
      if (!Number.isFinite(y) || y < yMin - 2 || y > yMax + 2) { started = false; continue; }
      const sx = w2x(x), sy = w2y(y);
      if (!started) { sctx.moveTo(sx, sy); started = true; }
      else sctx.lineTo(sx, sy);
    }
    sctx.stroke();
    sctx.restore();

    // f(x) = log_a(x)
    sctx.save();
    sctx.strokeStyle = col.log;
    sctx.lineWidth = 3;
    sctx.beginPath();
    started = false;
    const logBase = Math.log(a);
    for (let i = 0; i <= 260; i++) {
      const y = yMin + (i / 260) * (yMax - yMin);
      const x = Math.exp(y * logBase);
      if (!Number.isFinite(x) || x < 0 || x > xMax + 2) { started = false; continue; }
      const sx = w2x(x), sy = w2y(y);
      if (!started) { sctx.moveTo(sx, sy); started = true; }
      else sctx.lineTo(sx, sy);
    }
    sctx.stroke();
    sctx.restore();

    // Simetrik nokta çiftleri
    const drawDot = (wx, wy, color, label, dx, dy) => {
      const sx = w2x(wx), sy = w2y(wy);
      sctx.save();
      sctx.fillStyle = color;
      sctx.strokeStyle = col.surface;
      sctx.lineWidth = 2;
      sctx.beginPath(); sctx.arc(sx, sy, 5.5, 0, Math.PI * 2); sctx.fill(); sctx.stroke();
      sctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
      const tw = sctx.measureText(label).width + 10;
      const bx = Math.max(6, Math.min(W - tw - 6, sx + dx));
      const by = Math.max(6, Math.min(H - 22, sy + dy));
      sctx.fillStyle = color;
      sctx.beginPath(); sctx.roundRect(bx, by, tw, 20, 5); sctx.fill();
      sctx.fillStyle = "#FFFFFF";
      sctx.fillText(label, bx + 5, by + 14);
      sctx.restore();
    };

    const p2x = a === 2 ? 1 : -1;
    const p2y = 2;
    sctx.save();
    sctx.strokeStyle = col.sym;
    sctx.lineWidth = 1.4;
    sctx.setLineDash([4, 4]);
    sctx.beginPath();
    sctx.moveTo(w2x(p2x), w2y(p2y));
    sctx.lineTo(w2x(p2y), w2y(p2x));
    sctx.stroke();
    sctx.restore();

    drawDot(0, 1, col.exp, "(0, 1)", -46, -24);
    drawDot(1, 0, col.log, "(1, 0)", 6, 10);
    drawDot(p2x, p2y, col.exp, a === 2 ? "(1, 2)" : "(−1, 2)", a === 2 ? -48 : -54, -24);
    drawDot(p2y, p2x, col.log, a === 2 ? "(2, 1)" : "(2, −1)", 8, a === 2 ? -10 : 6);
  }

  function renderQuestionList(hostId, items, selMap, isChecked, onSelect) {
    const host = document.getElementById(hostId);
    host.innerHTML = items.map(q => {
      const sel = selMap[q.id];
      const isOk = isChecked && sel === q.answer;
      const isErr = isChecked && sel !== undefined && sel !== q.answer;
      const cardCls = isOk ? "q-card ok" : isErr ? "q-card err" : "q-card";
      return `
        <div class="${cardCls}">
          ${q.context ? `<p class="q-context">${q.context}</p>` : ""}
          <p class="q-stem">${q.stem}</p>
          <div class="q-options ${q.row ? "row" : ""}">
            ${q.options.map(opt => `
              <button type="button" class="opt-btn ${sel === opt.id ? "selected" : ""}" data-q="${q.id}" data-opt="${opt.id}" aria-pressed="${sel === opt.id}">${opt.label}</button>
            `).join("")}
          </div>
          ${isChecked && sel !== undefined ? `<div class="item-feedback ${isOk ? "ok" : "err"}">${isOk ? q.okMsg : q.errMsg}</div>` : ""}
        </div>
      `;
    }).join("");

    host.querySelectorAll("[data-q]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        onSelect(btn.dataset.q, btn.dataset.opt);
      };
    });
  }

  function renderStep2() {
    const is2 = st.symBase === 2;
    const b2 = document.getElementById("btnBase2");
    const bh = document.getElementById("btnBaseHalf");
    b2.classList.toggle("selected", is2);
    bh.classList.toggle("selected", !is2);
    b2.setAttribute("aria-pressed", String(is2));
    bh.setAttribute("aria-pressed", String(!is2));
    document.getElementById("legExp").innerHTML = is2 ? `g(x) = 2<sup>x</sup>` : `g(x) = (${mathFrac("<mn>1</mn>", "<mn>2</mn>")})<sup>x</sup>`;
    document.getElementById("legLog").innerHTML = is2 ? `f(x) = log<sub>2</sub>x` : `f(x) = log<sub>${mathFrac("<mn>1</mn>", "<mn>2</mn>")}</sub>x`;

    renderQuestionList("symQuestions", SYM_QUESTIONS, st.symSel, st.symChecked, (qId, oId) => {
      st.symSel[qId] = oId;
      st.symChecked = false;
      setStepFeedback("fbStep2", "", "");
      renderStep2();
    });
    resizeSymCanvas();
  }

  document.getElementById("btnBase2").onclick = () => { clkSfx(); st.symBase = 2; renderStep2(); };
  document.getElementById("btnBaseHalf").onclick = () => { clkSfx(); st.symBase = 0.5; renderStep2(); };

  document.getElementById("btnCheck2").onclick = () => {
    const answered = SYM_QUESTIONS.filter(q => st.symSel[q.id] !== undefined).length;
    if (answered < SYM_QUESTIONS.length) {
      errSfx();
      setStepFeedback("fbStep2", "warn", `Lütfen tüm soruları cevaplayınız (${answered} / ${SYM_QUESTIONS.length} cevaplandı).`);
      return;
    }
    st.symChecked = true;
    const correct = SYM_QUESTIONS.filter(q => st.symSel[q.id] === q.answer).length;
    if (correct === SYM_QUESTIONS.length) {
      okSfx();
      st.completedSteps.add(2);
      setStepFeedback("fbStep2", "ok", `✓ Tüm soruları (${correct} / ${SYM_QUESTIONS.length}) doğru cevapladınız.`);
    } else {
      errSfx();
      st.completedSteps.delete(2);
      setStepFeedback("fbStep2", "err", `${correct} / ${SYM_QUESTIONS.length} soru doğru. Grafikleri inceleyip yeniden deneyebilirsiniz.`);
    }
    renderStep2();
    updateStepNav();
  };

  document.getElementById("btnReset2").onclick = () => {
    clkSfx();
    st.symSel = {};
    st.symChecked = false;
    st.completedSteps.delete(2);
    setStepFeedback("fbStep2", "", "");
    renderStep2();
    updateStepNav();
  };

  // ── Adım 4 Render & Kontrol ────────────────────────────────────
  function renderStep3() {
    renderQuestionList("realQuestions", REAL_QUESTIONS, st.realSel, st.realChecked, (qId, oId) => {
      st.realSel[qId] = oId;
      st.realChecked = false;
      setStepFeedback("fbStep3", "", "");
      renderStep3();
    });
  }

  document.getElementById("btnCheck3").onclick = () => {
    const answered = REAL_QUESTIONS.filter(q => st.realSel[q.id] !== undefined).length;
    if (answered < REAL_QUESTIONS.length) {
      errSfx();
      setStepFeedback("fbStep3", "warn", `Lütfen tüm soruları cevaplayınız (${answered} / ${REAL_QUESTIONS.length} cevaplandı).`);
      return;
    }
    st.realChecked = true;
    const correct = REAL_QUESTIONS.filter(q => st.realSel[q.id] === q.answer).length;
    if (correct === REAL_QUESTIONS.length) {
      okSfx();
      st.completedSteps.add(3);
      setStepFeedback("fbStep3", "ok", `✓ Tüm soruları (${correct} / ${REAL_QUESTIONS.length}) doğru cevapladınız.`);
    } else {
      errSfx();
      st.completedSteps.delete(3);
      setStepFeedback("fbStep3", "err", `${correct} / ${REAL_QUESTIONS.length} soru doğru. Açıklamaları inceleyip yeniden deneyebilirsiniz.`);
    }
    renderStep3();
    updateStepNav();
  };

  document.getElementById("btnReset3").onclick = () => {
    clkSfx();
    st.realSel = {};
    st.realChecked = false;
    st.completedSteps.delete(3);
    setStepFeedback("fbStep3", "", "");
    renderStep3();
    updateStepNav();
  };

  // ── Gezinme, Tema, Ses ve Modal Odak Tuzağı ────────────────────
  document.querySelectorAll(".step-tab").forEach(btn => {
    btn.onclick = () => goToStep(Number(btn.dataset.step));
  });
  document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.onclick = () => goToStep(Number(btn.dataset.goto));
  });

  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [
    document.getElementById("btnTheme"),
    document.getElementById("btnModalTheme")
  ].filter(Boolean);
  let userThemeOverride = false;
  const moonIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme, shouldDraw) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtns.forEach(btn => {
      btn.innerHTML = isDark ? sunIconSvg : moonIconSvg;
      btn.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
      btn.setAttribute("aria-pressed", String(isDark));
    });
    if (shouldDraw && st.step === 2) resizeSymCanvas();
  }
  if (darkMql) {
    const onThemeChange = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onThemeChange);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onThemeChange);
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
  let lastModalTrigger = null;

  function getModalFocusable(modalEl) {
    if (!modalEl) return [];
    const selector = 'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(modalEl.querySelectorAll(selector)).filter(el => el.offsetParent !== null);
  }

  function openModal(modalEl, focusTarget, triggerEl) {
    if (!modalEl) return;
    lastModalTrigger = triggerEl || null;
    activeModal = modalEl;
    modalEl.hidden = false;
    if (focusTarget && typeof focusTarget.focus === "function") focusTarget.focus();
  }

  function closeModal(modalEl, fallbackFocusEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    const returnTarget = fallbackFocusEl || lastModalTrigger;
    if (activeModal === modalEl) {
      activeModal = null;
      lastModalTrigger = null;
    }
    if (returnTarget && typeof returnTarget.focus === "function") returnTarget.focus();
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
    closeModal(introModal, document.querySelector(".step-tab"));
  };

  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const doneCount = st.completedSteps.size;
    const msg = doneCount === 4
      ? "4 adımın tamamını doğru biçimde tamamladınız. Tebrikler!"
      : `4 adımdan ${doneCount} tanesi eksiksiz tamamlandı. Dilerseniz pencereyi kapatıp diğer adımları da gözden geçirebilirsiniz.`;
    document.getElementById("doneText").textContent = msg;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

  document.addEventListener("keydown", e => {
    if (e.key === "Tab" && activeModal && !activeModal.hidden) {
      const focusables = getModalFocusable(activeModal);
      if (focusables.length === 0) { e.preventDefault(); return; }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      if (e.shiftKey) {
        if (!activeModal.contains(current) || current === first || (current && current.getAttribute("tabindex") === "-1")) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!activeModal.contains(current) || current === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (e.key === "Escape") {
      if (!helpModal.hidden) closeModal(helpModal);
      else if (!doneModal.hidden) closeModal(doneModal);
      else if (!introModal.hidden && st.started) closeModal(introModal, document.querySelector(".step-tab"));
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resizeSymCanvas()).observe(symWrap);
  }
  window.addEventListener("resize", () => { if (st.step === 2) resizeSymCanvas(); });

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderStep0();
  renderStep1();
  renderStep2();
  renderStep3();
  updateStepNav();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
