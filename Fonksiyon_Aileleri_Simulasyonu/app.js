(function () {
  "use strict";

  // Sayı biçimlendirme yardımcıları (Türkçe virgül gösterimi)
  function fmt(num, digits = 2) {
    const val = Math.abs(num) < 1e-9 ? 0 : num;
    return val.toFixed(digits).replace(".", ",");
  }

  function fmtSigned(num, digits = 2) {
    const val = Math.abs(num) < 1e-9 ? 0 : num;
    if (val > 0) return "+" + fmt(val, digits);
    if (val < 0) return "−" + fmt(Math.abs(val), digits);
    return fmt(0, digits);
  }

  function fmtMinusTerm(val, digits = 1) {
    if (Math.abs(val) < 1e-9) return "";
    if (val > 0) return " − " + fmt(val, digits);
    return " + " + fmt(Math.abs(val), digits);
  }

  function fmtPlusTerm(val, digits = 1) {
    if (Math.abs(val) < 1e-9) return "";
    if (val > 0) return " + " + fmt(val, digits);
    return " − " + fmt(Math.abs(val), digits);
  }

  function getPalette() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      dark,
      bg: dark ? "#141f35" : "#f8fafc",
      surface: dark ? "#1a2640" : "#ffffff",
      grid: dark ? "rgba(148,163,184,0.16)" : "rgba(15,23,42,0.08)",
      axis: dark ? "#94a3b8" : "#334155",
      text: dark ? "#f1f5f9" : "#0f172a",
      muted: dark ? "#cbd5e1" : "#475569",
      linear: dark ? "#38bdf8" : "#0284c7",
      linearSoft: dark ? "rgba(56,189,248,0.22)" : "rgba(2,132,199,0.14)",
      quadratic: dark ? "#fb923c" : "#ea580c",
      quadraticSoft: dark ? "rgba(251,146,60,0.22)" : "rgba(234,88,12,0.14)",
      trig: dark ? "#a78bfa" : "#7c3aed",
      trigSoft: dark ? "rgba(167,139,250,0.24)" : "rgba(124,58,237,0.15)",
      ground: dark ? "#334155" : "#cbd5e1",
      skyTop: dark ? "#0f172a" : "#e0f2fe",
      skyBot: dark ? "#1e293b" : "#f8fafc"
    };
  }

  // Tema yönetimi
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  try {
    const saved = localStorage.getItem("func_families_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
      themeIcon.textContent = saved === "dark" ? "☀️" : "🌙";
    }
  } catch (e) {}

  themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem("func_families_theme", next); } catch (e) {}
    renderActiveSim();
  });

  // Uygulama durumu
  const state = {
    activeTab: "sim",
    simMode: "linear",
    playing: false,
    t: 0,
    tMaxSingle: 8,
    lastFrameTs: 0,
    rafId: null,
    linear: { a: 1.2, b: 1.0 },
    quadratic: { a: -0.45, h: 4.0, k: 7.5 },
    trig: { A: 2.5, omega: 1.0, d: 3.5 },
    compare: {
      showLinear: true,
      showQuadratic: true,
      showTrig: true,
      t: 4.0,
      tMax: 12,
      playing: false
    },
    tableMode: "linear",
    tableLinear: { a: 2.0, b: 1.0 },
    tableQuadratic: { a: 1.0, h: 0.0, k: 1.0 },
    tableTrig: { A: 3.0, omega: 1.57, d: 3.0 },
    scenarioFilter: "all",
    selectedScenarioId: null,
    quizIndex: 0,
    quizAnswers: new Array(8).fill(null)
  };

  // Sekme geçişleri
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabId) {
    state.activeTab = tabId;
    if (tabId !== "sim") {
      state.playing = false;
      state.compare.playing = false;
      updatePlayButtons();
    }
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    tabPanels.forEach((p) => {
      p.classList.toggle("active", p.id === "panel-" + tabId);
    });
    if (tabId === "sim") {
      requestAnimationFrame(() => renderActiveSim());
    } else if (tabId === "table") {
      renderTableTab();
    } else if (tabId === "scenarios") {
      renderScenarios();
    } else if (tabId === "quiz") {
      renderQuiz();
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // High-DPI canvas boyutlandırma
  function prepCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  // Dinamik SVG lejand çizimi
  function legendLineHTML(color, dash, label) {
    const dashAttr = dash ? ` stroke-dasharray="${dash}"` : "";
    return `
      <span class="legend-item">
        <svg class="legend-marker" viewBox="0 0 28 12" aria-hidden="true">
          <line x1="1" y1="6" x2="27" y2="6" stroke="${color}" stroke-width="3" stroke-linecap="round"${dashAttr}/>
        </svg>
        <span>${label}</span>
      </span>`;
  }

  function legendDotHTML(color, label) {
    return `
      <span class="legend-item">
        <svg class="legend-marker" viewBox="0 0 18 12" aria-hidden="true">
          <circle cx="9" cy="6" r="4.5" fill="${color}"/>
        </svg>
        <span>${label}</span>
      </span>`;
  }

  // Matematiksel değerlendirme
  function evalLinear(t, p = state.linear) {
    return p.a * t + p.b;
  }

  function evalQuadratic(t, p = state.quadratic) {
    return p.a * (t - p.h) * (t - p.h) + p.k;
  }

  function evalTrig(t, p = state.trig) {
    return p.A * Math.sin(p.omega * t) + p.d;
  }

  function eqTextLinear(p) {
    return `f(t) = ${fmt(p.a, 1)}·t${fmtPlusTerm(p.b, 1)}`;
  }

  function eqTextQuadratic(p) {
    const inside = Math.abs(p.h) < 1e-9 ? "t²" : `(t${fmtMinusTerm(p.h, 2)})²`;
    return `g(t) = ${fmt(p.a, 2)}·${inside}${fmtPlusTerm(p.k, 1)}`;
  }

  function eqTextTrig(p) {
    return `h(t) = ${fmt(p.A, 2)}·sin(${fmt(p.omega, 1)}·t)${fmtPlusTerm(p.d, 2)}`;
  }

  // Mod butonları
  const modeButtons = document.querySelectorAll(".mode-btn");
  const singleSimView = document.getElementById("singleSimView");
  const compareSimView = document.getElementById("compareSimView");

  function setSimMode(mode, preserveTime = false) {
    state.simMode = mode;
    state.playing = false;
    state.compare.playing = false;
    if (!preserveTime) state.t = 0;
    modeButtons.forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    const isCompare = mode === "compare";
    singleSimView.classList.toggle("hidden", isCompare);
    compareSimView.classList.toggle("hidden", !isCompare);
    updatePlayButtons();
    if (!isCompare) {
      buildSingleSliders();
      updateSingleMeta();
    }
    requestAnimationFrame(() => renderActiveSim());
  }

  modeButtons.forEach((b) => {
    b.addEventListener("click", () => setSimMode(b.dataset.mode));
  });

  // Tekli simülasyon sürgüleri
  const singleSlidersEl = document.getElementById("singleSliders");

  function buildSingleSliders() {
    const mode = state.simMode;
    let html = "";
    if (mode === "linear") {
      html = `
        <div class="slider-item">
          <div class="slider-head">
            <label for="slLinA">Eğim / hız sürgüsü (a)</label>
            <span class="slider-val linear" id="slLinAVal">${fmt(state.linear.a, 1)}</span>
          </div>
          <input class="linear" type="range" id="slLinA" min="-2" max="2" step="0.1" value="${state.linear.a}" aria-label="Doğrusal fonksiyon a sürgüsü">
          <span class="slider-desc">Koşul: a ∈ ℝ ve a ≠ 0 (1 sn'deki değişim miktarı)</span>
        </div>
        <div class="slider-item">
          <div class="slider-head">
            <label for="slLinB">Başlangıç konumu sürgüsü (b)</label>
            <span class="slider-val linear" id="slLinBVal">${fmt(state.linear.b, 1)}</span>
          </div>
          <input class="linear" type="range" id="slLinB" min="-2" max="6" step="0.5" value="${state.linear.b}" aria-label="Doğrusal fonksiyon b sürgüsü">
          <span class="slider-desc">t = 0 anındaki f(0) başlangıç değeridir</span>
        </div>`;
      singleSlidersEl.innerHTML = html;

      document.getElementById("slLinA").addEventListener("input", (e) => {
        let v = parseFloat(e.target.value);
        if (Math.abs(v) < 0.05) {
          v = state.linear.a >= 0 ? -0.1 : 0.1;
          e.target.value = String(v);
        }
        state.linear.a = v;
        document.getElementById("slLinAVal").textContent = fmt(v, 1);
        updateSingleMeta();
        renderActiveSim();
      });
      document.getElementById("slLinB").addEventListener("input", (e) => {
        state.linear.b = parseFloat(e.target.value);
        document.getElementById("slLinBVal").textContent = fmt(state.linear.b, 1);
        updateSingleMeta();
        renderActiveSim();
      });
    } else if (mode === "quadratic") {
      html = `
        <div class="slider-item">
          <div class="slider-head">
            <label for="slQuadA">Baş katsayı sürgüsü (a)</label>
            <span class="slider-val quadratic" id="slQuadAVal">${fmt(state.quadratic.a, 2)}</span>
          </div>
          <input class="quadratic" type="range" id="slQuadA" min="-1.0" max="1.0" step="0.05" value="${state.quadratic.a}" aria-label="Karesel fonksiyon a sürgüsü">
          <span class="slider-desc">a &lt; 0: eğik atış · a &gt; 0: vadi/köprü kemeri (a ≠ 0)</span>
        </div>
        <div class="slider-item">
          <div class="slider-head">
            <label for="slQuadH">Tepe noktası zamanı (h)</label>
            <span class="slider-val quadratic" id="slQuadHVal">${fmt(state.quadratic.h, 2)}</span>
          </div>
          <input class="quadratic" type="range" id="slQuadH" min="0" max="6.5" step="0.25" value="${state.quadratic.h}" aria-label="Karesel fonksiyon h sürgüsü">
          <span class="slider-desc">Simetri ekseni t = h doğrusu olur</span>
        </div>
        <div class="slider-item">
          <div class="slider-head">
            <label for="slQuadK">Tepe noktası değeri (k)</label>
            <span class="slider-val quadratic" id="slQuadKVal">${fmt(state.quadratic.k, 1)}</span>
          </div>
          <input class="quadratic" type="range" id="slQuadK" min="0.5" max="9" step="0.5" value="${state.quadratic.k}" aria-label="Karesel fonksiyon k sürgüsü">
          <span class="slider-desc">a &lt; 0 ise en büyük, a &gt; 0 ise en küçük değerdir</span>
        </div>`;
      singleSlidersEl.innerHTML = html;

      document.getElementById("slQuadA").addEventListener("input", (e) => {
        let v = parseFloat(e.target.value);
        if (Math.abs(v) < 0.04) {
          v = state.quadratic.a >= 0 ? -0.05 : 0.05;
          e.target.value = String(v);
        }
        state.quadratic.a = v;
        document.getElementById("slQuadAVal").textContent = fmt(v, 2);
        updateSingleMeta();
        renderActiveSim();
      });
      document.getElementById("slQuadH").addEventListener("input", (e) => {
        state.quadratic.h = parseFloat(e.target.value);
        document.getElementById("slQuadHVal").textContent = fmt(state.quadratic.h, 2);
        updateSingleMeta();
        renderActiveSim();
      });
      document.getElementById("slQuadK").addEventListener("input", (e) => {
        state.quadratic.k = parseFloat(e.target.value);
        document.getElementById("slQuadKVal").textContent = fmt(state.quadratic.k, 1);
        updateSingleMeta();
        renderActiveSim();
      });
    } else if (mode === "trig") {
      html = `
        <div class="slider-item">
          <div class="slider-head">
            <label for="slTrigA">Genlik / yarıçap sürgüsü (A)</label>
            <span class="slider-val trig" id="slTrigAVal">${fmt(state.trig.A, 2)}</span>
          </div>
          <input class="trig" type="range" id="slTrigA" min="0.5" max="3.5" step="0.25" value="${state.trig.A}" aria-label="Trigonometrik fonksiyon A sürgüsü">
          <span class="slider-desc">Koşul: A ≠ 0 (dönme dolap yarıçapı)</span>
        </div>
        <div class="slider-item">
          <div class="slider-head">
            <label for="slTrigW">Açısal hız sürgüsü (ω)</label>
            <span class="slider-val trig" id="slTrigWVal">${fmt(state.trig.omega, 1)}</span>
          </div>
          <input class="trig" type="range" id="slTrigW" min="0.4" max="2.5" step="0.1" value="${state.trig.omega}" aria-label="Trigonometrik fonksiyon omega sürgüsü">
          <span class="slider-desc">Koşul: ω &gt; 0 · Periyot T = 2π / ω</span>
        </div>
        <div class="slider-item">
          <div class="slider-head">
            <label for="slTrigD">Merkez yüksekliği sürgüsü (d)</label>
            <span class="slider-val trig" id="slTrigDVal">${fmt(state.trig.d, 2)}</span>
          </div>
          <input class="trig" type="range" id="slTrigD" min="1.5" max="6" step="0.25" value="${state.trig.d}" aria-label="Trigonometrik fonksiyon d sürgüsü">
          <span class="slider-desc">Grafiğin etrafında salındığı y = d doğrusu</span>
        </div>`;
      singleSlidersEl.innerHTML = html;

      document.getElementById("slTrigA").addEventListener("input", (e) => {
        state.trig.A = parseFloat(e.target.value);
        document.getElementById("slTrigAVal").textContent = fmt(state.trig.A, 2);
        updateSingleMeta();
        renderActiveSim();
      });
      document.getElementById("slTrigW").addEventListener("input", (e) => {
        state.trig.omega = parseFloat(e.target.value);
        document.getElementById("slTrigWVal").textContent = fmt(state.trig.omega, 1);
        updateSingleMeta();
        renderActiveSim();
      });
      document.getElementById("slTrigD").addEventListener("input", (e) => {
        state.trig.d = parseFloat(e.target.value);
        document.getElementById("slTrigDVal").textContent = fmt(state.trig.d, 2);
        updateSingleMeta();
        renderActiveSim();
      });
    }
  }

  function updateSingleMeta() {
    const mode = state.simMode;
    const tag = document.getElementById("simFamilyTag");
    const eq = document.getElementById("simEquation");
    const cond = document.getElementById("simCondition");
    const sceneTitle = document.getElementById("sceneTitle");
    const sceneHint = document.getElementById("sceneHint");
    const graphTitle = document.getElementById("graphTitle");
    const propList = document.getElementById("propList");
    const insight = document.getElementById("simInsight");
    const outLabel = document.getElementById("metricOutputLabel");
    const extraLabel = document.getElementById("metricExtraLabel");

    if (mode === "linear") {
      tag.className = "family-tag linear";
      tag.textContent = "9. Sınıf · Doğrusal Fonksiyon";
      eq.textContent = eqTextLinear(state.linear);
      cond.textContent = "Cebirsel temsil koşulu: a, b ∈ ℝ ve a ≠ 0";
      sceneTitle.textContent = "Fiziksel Hareket: Sabit Hızlı Tren";
      sceneHint.textContent = state.linear.a > 0 ? "Eşit saniyelerde sağa doğru eşit yer değiştirme" : "Eşit saniyelerde sola doğru eşit yer değiştirme";
      graphTitle.textContent = "Eş Zamanlı Konum-Zaman Grafiği";
      outLabel.textContent = "Konum f(t)";
      extraLabel.textContent = "Sabit Hız (a)";
      propList.innerHTML = `
        <div class="prop-row"><dt>Tanım Kümesi</dt><dd>ℝ (bu simülasyonda zaman aralığı [0, 8] olarak gösterilir).</dd></div>
        <div class="prop-row"><dt>Görüntü Kümesi</dt><dd>ℝ kümesine eşittir; çift yönlü olarak sınırsızdır.</dd></div>
        <div class="prop-row"><dt>Bire Birlik ve Örtenlik</dt><dd>a ≠ 0 koşulu sağlandığı için seçilen doğrusal fonksiyon bire birdir ve örtendir.</dd></div>
        <div class="prop-row"><dt>Değişim Davranışı</dt><dd>Ardışık 1. farklar sabittir (Δy = ${fmt(state.linear.a, 1)}); fonksiyonun grafiği bir doğru biçimindedir.</dd></div>`;
      insight.className = "insight-callout linear";
      insight.textContent = `Trenin hızı her saniye ${fmt(Math.abs(state.linear.a), 1)} birim olduğu için eşit zaman aralıklarında eşit mesafe kat edilir. Bu nedenle ardışık birinci farklar birbirine eşittir.`;
    } else if (mode === "quadratic") {
      const a = state.quadratic.a;
      const isDown = a < 0;
      tag.className = "family-tag quadratic";
      tag.textContent = "10. Sınıf · Karesel Fonksiyon";
      eq.textContent = eqTextQuadratic(state.quadratic);
      cond.textContent = "Cebirsel temsil koşulu: a, h, k ∈ ℝ ve a ≠ 0";
      sceneTitle.textContent = isDown ? "Fiziksel Hareket: Eğik Atış Yörüngesi" : "Fiziksel Model: Asma Köprü / Vadi Hattı";
      sceneHint.textContent = isDown ? "Tepe noktasında yön değişimi gerçekleşir" : "En alçak noktada (T) yön değişimi gerçekleşir";
      graphTitle.textContent = "Eş Zamanlı Parabolik Grafik";
      outLabel.textContent = "Yükseklik g(t)";
      extraLabel.textContent = "Tepe Noktası T(h, k)";
      const rangeText = isDown ? `(−∞, ${fmt(state.quadratic.k, 1)}] aralığına eşittir (üstten sınırlıdır).` : `[${fmt(state.quadratic.k, 1)}, ∞) aralığına eşittir (alttan sınırlıdır).`;
      propList.innerHTML = `
        <div class="prop-row"><dt>Tanım Kümesi</dt><dd>ℝ (bu simülasyonda zaman aralığı [0, 8] olarak gösterilir).</dd></div>
        <div class="prop-row"><dt>Görüntü Kümesi</dt><dd>${rangeText}</dd></div>
        <div class="prop-row"><dt>Bire Birlik ve Örtenlik</dt><dd>Seçilen karesel fonksiyon t = ${fmt(state.quadratic.h, 2)} simetri eksenine göre eşit değerler aldığından bire bir değildir ve ℝ kümesine göre örten değildir.</dd></div>
        <div class="prop-row"><dt>Değişim Davranışı</dt><dd>Ardışık 2. farklar sabittir (Δ²y = 2a = ${fmt(2 * a, 2)}); fonksiyonun grafiği bir parabol biçimindedir.</dd></div>`;
      insight.className = "insight-callout quadratic";
      insight.textContent = isDown
        ? `Cisim t = ${fmt(state.quadratic.h, 2)} anına kadar yavaşlayarak yükselir, T(${fmt(state.quadratic.h, 2)}; ${fmt(state.quadratic.k, 1)}) tepe noktasında en yüksek değere ulaşır ve ardından hızlanarak alçalır.`
        : `Eğri t = ${fmt(state.quadratic.h, 2)} anına kadar alçalır, T(${fmt(state.quadratic.h, 2)}; ${fmt(state.quadratic.k, 1)}) noktasında en küçük değerini alır ve sonrasında hızlanarak yükselir.`;
    } else if (mode === "trig") {
      const { A, omega, d } = state.trig;
      const T = (2 * Math.PI) / omega;
      tag.className = "family-tag trig";
      tag.textContent = "11. Sınıf · Trigonometrik Fonksiyon";
      eq.textContent = eqTextTrig(state.trig);
      cond.textContent = "Cebirsel temsil koşulu: A, d ∈ ℝ, A ≠ 0 ve ω ∈ ℝ⁺";
      sceneTitle.textContent = "Fiziksel Hareket: Dönme Dolap (8 Kabin)";
      sceneHint.textContent = "Kabin yüksekliği kesikli yatay çizgiyle grafiğe aktarılır";
      graphTitle.textContent = "Eş Zamanlı Sinüs Dalgası Grafiği";
      outLabel.textContent = "Yükseklik h(t)";
      extraLabel.textContent = "Periyot (T = 2π/ω)";
      propList.innerHTML = `
        <div class="prop-row"><dt>Tanım Kümesi</dt><dd>ℝ (bu simülasyonda zaman aralığı [0, 8] olarak gösterilir).</dd></div>
        <div class="prop-row"><dt>Görüntü Kümesi</dt><dd>[${fmt(d - Math.abs(A), 2)}, ${fmt(d + Math.abs(A), 2)}] aralığına eşittir (çift yönlü sınırlıdır).</dd></div>
        <div class="prop-row"><dt>Bire Birlik ve Örtenlik</dt><dd>Seçilen trigonometrik fonksiyon periyodik olarak aynı değerleri tekrarladığından bire bir değildir ve sınırlı görüntü kümesi nedeniyle ℝ kümesine göre örten değildir.</dd></div>
        <div class="prop-row"><dt>Değişim Davranışı</dt><dd>Sabit 1. veya 2. fark yoktur; fonksiyon T ≈ ${fmt(T, 2)} sn periyodu ile düzenli olarak kendini tekrarlar.</dd></div>`;
      insight.className = "insight-callout trig";
      insight.textContent = `Dönme dolap her ${fmt(T, 2)} saniyede bir tam tur atar. Kabinin yüksekliği hiçbir zaman ${fmt(d - Math.abs(A), 2)} değerinin altına inmez ve ${fmt(d + Math.abs(A), 2)} değerinin üstüne çıkmaz.`;
    }
    updateSingleReadouts();
  }

  function updateSingleReadouts() {
    const t = state.t;
    document.getElementById("timeSliderVal").textContent = fmt(t, 2);
    document.getElementById("timeSlider").value = String(t);
    document.getElementById("metricTime").textContent = fmt(t, 2) + " sn";
    if (state.simMode === "linear") {
      document.getElementById("metricOutput").textContent = fmt(evalLinear(t), 2) + " m";
      document.getElementById("metricExtra").textContent = fmt(state.linear.a, 2) + " m/sn";
    } else if (state.simMode === "quadratic") {
      document.getElementById("metricOutput").textContent = fmt(evalQuadratic(t), 2) + " m";
      document.getElementById("metricExtra").textContent = `(${fmt(state.quadratic.h, 1)}; ${fmt(state.quadratic.k, 1)})`;
    } else if (state.simMode === "trig") {
      const T = (2 * Math.PI) / state.trig.omega;
      document.getElementById("metricOutput").textContent = fmt(evalTrig(t), 2) + " m";
      document.getElementById("metricExtra").textContent = fmt(T, 2) + " sn";
    }
  }

  // Yardımcı: Ok çizimi
  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.5) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 3) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const head = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Ortak y-aralığı hesaplama (dönme dolap ile sinüs grafiğini piksel hizalamak için)
  function getTrigYBounds() {
    const { A, d } = state.trig;
    const yMin = Math.min(0, d - Math.abs(A) - 0.8);
    const yMax = Math.max(8, d + Math.abs(A) + 0.8);
    return { yMin, yMax };
  }

  function getQuadYBounds() {
    let yMin = 0;
    let yMax = 10;
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * 8;
      const y = evalQuadratic(t);
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
    const pad = Math.max(1, (yMax - yMin) * 0.1);
    return { yMin: Math.max(-10, Math.floor(yMin - pad * 0.4)), yMax: Math.min(20, Math.ceil(yMax + pad * 0.4)) };
  }

  function getLinearYBounds() {
    const y0 = evalLinear(0);
    const y8 = evalLinear(8);
    const lo = Math.min(-2, y0, y8);
    const hi = Math.max(10, y0, y8);
    return { yMin: Math.floor(lo - 1), yMax: Math.ceil(hi + 1) };
  }

  // Çizim 1: Fiziksel sahne canvas
  function drawScene() {
    const canvas = document.getElementById("sceneCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    ctx.clearRect(0, 0, w, h);

    // Arka plan gökyüzü geçişi
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, p.skyTop);
    sky.addColorStop(1, p.skyBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    if (state.simMode === "linear") {
      drawTrainScene(ctx, w, h, p);
    } else if (state.simMode === "quadratic") {
      drawProjectileScene(ctx, w, h, p);
    } else if (state.simMode === "trig") {
      drawFerrisScene(ctx, w, h, p);
    }
  }

  function drawTrainScene(ctx, w, h, p) {
    const padL = 38;
    const padR = 30;
    const { yMin, yMax } = getLinearYBounds();
    const toX = (pos) => padL + ((pos - yMin) / (yMax - yMin)) * (w - padL - padR);
    const trackY = h * 0.66;

    // Uzak tepeler
    ctx.fillStyle = p.dark ? "rgba(51,65,85,0.45)" : "rgba(186,230,253,0.6)";
    ctx.beginPath();
    ctx.moveTo(0, trackY);
    ctx.quadraticCurveTo(w * 0.25, trackY - 72, w * 0.55, trackY - 22);
    ctx.quadraticCurveTo(w * 0.8, trackY - 64, w, trackY - 12);
    ctx.lineTo(w, trackY);
    ctx.closePath();
    ctx.fill();

    // Ray tabanı ve işaretler
    ctx.fillStyle = p.ground;
    ctx.fillRect(0, trackY, w, h - trackY);
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(padL - 10, trackY);
    ctx.lineTo(w - padR + 10, trackY);
    ctx.stroke();

    // Cetvel ticks
    const step = (yMax - yMin) > 16 ? 4 : 2;
    ctx.font = "600 11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    for (let m = Math.ceil(yMin / step) * step; m <= Math.floor(yMax / step) * step; m += step) {
      const tx = toX(m);
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(tx, trackY - 5);
      ctx.lineTo(tx, trackY + 8);
      ctx.stroke();
      ctx.fillStyle = p.text;
      ctx.fillText(String(m), tx, trackY + 23);
    }
    ctx.fillStyle = p.muted;
    ctx.textAlign = "right";
    ctx.fillText("Konum ekseni (m)", w - 16, trackY + 42);

    // 1 saniyelik eşit stroboskopik izler
    const maxSec = Math.floor(state.t);
    for (let s = 0; s <= maxSec; s++) {
      const pos = evalLinear(s);
      const tx = toX(pos);
      if (tx < padL - 20 || tx > w - padR + 20) continue;
      ctx.fillStyle = s === 0 ? p.axis : p.linearSoft;
      ctx.strokeStyle = p.linear;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(tx, trackY - 12, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.font = "600 10px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`t=${s}`, tx, trackY - 22);
    }

    // Tren gövdesi
    const curPos = evalLinear(state.t);
    const trainX = Math.max(24, Math.min(w - 24, toX(curPos)));
    const tw = 56;
    const th = 26;
    const topY = trackY - 10 - th;

    // Gölge
    ctx.fillStyle = "rgba(15,23,42,0.18)";
    ctx.beginPath();
    ctx.ellipse(trainX, trackY + 1, 26, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Vagon
    ctx.fillStyle = p.linear;
    ctx.beginPath();
    ctx.roundRect(trainX - tw / 2, topY, tw, th, 7);
    ctx.fill();

    // Pencereler
    ctx.fillStyle = p.dark ? "#0f172a" : "#e0f2fe";
    ctx.fillRect(trainX - 20, topY + 6, 12, 10);
    ctx.fillRect(trainX - 4, topY + 6, 12, 10);
    ctx.fillRect(trainX + 12, topY + 6, 10, 10);

    // Tekerlekler
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(trainX - 16, trackY - 6, 6, 0, Math.PI * 2);
    ctx.arc(trainX + 16, trackY - 6, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.arc(trainX - 16, trackY - 6, 2.3, 0, Math.PI * 2);
    ctx.arc(trainX + 16, trackY - 6, 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Hız vektörü oku
    const vecLen = Math.max(-72, Math.min(72, state.linear.a * 32));
    drawArrow(ctx, trainX, topY - 16, trainX + vecLen, topY - 16, p.linear, 2.8);
    ctx.fillStyle = p.linear;
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`v = ${fmt(state.linear.a, 1)} m/sn`, trainX + vecLen * 0.5, topY - 24);

    // Üst bilgi kutusu
    ctx.fillStyle = p.text;
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Eşit aralıklı izler: Δy = a (sabit hız)", 14, 22);
  }

  function drawProjectileScene(ctx, w, h, p) {
    const padL = 42;
    const padR = 26;
    const padT = 30;
    const padB = 38;
    const { yMin, yMax } = getQuadYBounds();
    const toX = (t) => padL + (t / 8) * (w - padL - padR);
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * (h - padT - padB);

    // Zemin çizgisi (y = 0 görünüyorsa)
    if (yMin <= 0 && yMax >= 0) {
      const zy = toY(0);
      ctx.fillStyle = p.ground;
      ctx.fillRect(0, zy, w, h - zy);
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(padL - 8, zy);
      ctx.lineTo(w - padR + 8, zy);
      ctx.stroke();
    }

    // Simetri ekseni t = h
    const hx = toX(state.quadratic.h);
    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = p.muted;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx, padT);
    ctx.lineTo(hx, h - padB);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = p.muted;
    ctx.font = "600 11px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Simetri ekseni t = ${fmt(state.quadratic.h, 1)}`, hx, padT - 10);

    // Soluk tüm yörünge
    ctx.save();
    ctx.strokeStyle = p.quadraticSoft;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const tt = (i / 100) * 8;
      const xx = toX(tt);
      const yy = toY(evalQuadratic(tt));
      if (i === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();

    // Kat edilen yörünge
    ctx.strokeStyle = p.quadratic;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const steps = Math.max(1, Math.floor((state.t / 8) * 100));
    for (let i = 0; i <= steps; i++) {
      const tt = (i / steps) * state.t;
      const xx = toX(tt);
      const yy = toY(evalQuadratic(tt));
      if (i === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();

    // Stroboskopik 1 sn noktaları
    for (let s = 0; s <= Math.floor(state.t); s++) {
      const xx = toX(s);
      const yy = toY(evalQuadratic(s));
      ctx.fillStyle = p.quadraticSoft;
      ctx.strokeStyle = p.quadratic;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(xx, yy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Tepe noktası işareti
    const ky = toY(state.quadratic.k);
    ctx.fillStyle = p.text;
    ctx.beginPath();
    ctx.arc(hx, ky, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`T(${fmt(state.quadratic.h, 1)}; ${fmt(state.quadratic.k, 1)})`, Math.min(w - 92, hx + 8), Math.max(46, ky - 8));

    // Top ve dikey hız vektörü
    const bx = toX(state.t);
    const by = toY(evalQuadratic(state.t));
    const vy = 2 * state.quadratic.a * (state.t - state.quadratic.h);
    const vyPx = Math.max(-52, Math.min(52, -vy * 14));
    if (Math.abs(vyPx) > 4) {
      drawArrow(ctx, bx, by, bx, by + vyPx, p.quadratic, 2.4);
    }

    ctx.fillStyle = p.quadratic;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Başlık notu
    ctx.fillStyle = p.text;
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(state.quadratic.a < 0 ? "Parabolik eğik atış: yavaşlar → tepe → hızlanır" : "Parabolik vadi: alçalır → dip → yükselir", 14, h - 12);
  }

  function drawFerrisScene(ctx, w, h, p) {
    const padT = 26;
    const padB = 38;
    const { yMin, yMax } = getTrigYBounds();
    const toY = (val) => h - padB - ((val - yMin) / (yMax - yMin)) * (h - padT - padB);

    const { A, omega, d } = state.trig;
    const cy = toY(d);
    const rPx = Math.abs(toY(d + A) - cy);
    const cx = Math.min(w * 0.48, Math.max(rPx + 42, w * 0.44));

    // Zemin çizgisi
    if (yMin <= 0 && yMax >= 0) {
      const zy = toY(0);
      ctx.fillStyle = p.ground;
      ctx.fillRect(0, zy, w, h - zy);
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, zy);
      ctx.lineTo(w, zy);
      ctx.stroke();
    }

    // Merkez yatay doğrusu y = d
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = p.muted;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(16, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = p.muted;
    ctx.font = "600 11px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`y = ${fmt(d, 1)}`, 14, cy - 6);

    // Destek ayakları
    const baseY = yMin <= 0 ? toY(0) : h - padB;
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - rPx * 0.62, baseY);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + rPx * 0.62, baseY);
    ctx.stroke();

    // Çember gövdesi
    ctx.strokeStyle = p.trig;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = p.trigSoft;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, rPx * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    // 8 kabin + parmaklıklar
    const baseAngle = omega * state.t;
    const cabinCount = 8;
    let activeX = cx;
    let activeY = cy;

    for (let i = 0; i < cabinCount; i++) {
      const ang = baseAngle + (i * Math.PI * 2) / cabinCount;
      const kx = cx + rPx * Math.cos(ang);
      const ky = cy - rPx * Math.sin(ang);

      ctx.strokeStyle = i === 0 ? p.trig : p.muted;
      ctx.lineWidth = i === 0 ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(kx, ky);
      ctx.stroke();

      if (i === 0) {
        activeX = kx;
        activeY = ky;
      } else {
        ctx.fillStyle = p.surface;
        ctx.strokeStyle = p.axis;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(kx - 7, ky - 5, 14, 12, 3);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Merkez aks
    ctx.fillStyle = p.text;
    ctx.beginPath();
    ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Aktif kabin yüksekliğinden grafiğe kesikli yatay aktarım çizgisi
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = p.trig;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(activeX, activeY);
    ctx.lineTo(w, activeY);
    ctx.stroke();
    ctx.restore();

    // Aktif kabin (vurgulu)
    ctx.fillStyle = p.trig;
    ctx.beginPath();
    ctx.roundRect(activeX - 10, activeY - 8, 20, 16, 5);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sağ kenar küçük yükseklik işareti
    ctx.fillStyle = p.trig;
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(`h = ${fmt(evalTrig(state.t), 2)} m`, w - 8, Math.max(18, activeY - 8));

    // Alt periyot bilgisi
    const T = (2 * Math.PI) / omega;
    ctx.fillStyle = p.text;
    ctx.font = "700 12px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`1 tam tur süresi (periyot): T ≈ ${fmt(T, 2)} sn`, 14, h - 12);
  }

  // Çizim 2: Eş zamanlı koordinat grafiği
  function drawGraph() {
    const canvas = document.getElementById("graphCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 44;
    const padR = 20;
    const padT = 26;
    const padB = 38;
    const mode = state.simMode;

    const bounds = mode === "linear" ? getLinearYBounds() : mode === "quadratic" ? getQuadYBounds() : getTrigYBounds();
    const { yMin, yMax } = bounds;

    const toX = (t) => padL + (t / 8) * (w - padL - padR);
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * (h - padT - padB);

    // Izgara
    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    for (let tx = 0; tx <= 8; tx++) {
      const gx = toX(tx);
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, h - padB);
      ctx.stroke();
    }

    const ySpan = yMax - yMin;
    const yStep = ySpan > 16 ? 4 : ySpan > 8 ? 2 : 1;
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= Math.floor(yMax / yStep) * yStep; y += yStep) {
      const gy = toY(y);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.font = "600 11px Segoe UI, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(String(y), padL - 7, gy + 4);
    }

    // Eksenler
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB + 4);
    ctx.stroke();

    const yAxisZero = yMin <= 0 && yMax >= 0 ? toY(0) : h - padB;
    ctx.beginPath();
    ctx.moveTo(padL - 4, yAxisZero);
    ctx.lineTo(w - padR + 4, yAxisZero);
    ctx.stroke();

    // X etiketleri
    ctx.fillStyle = p.muted;
    ctx.textAlign = "center";
    for (let tx = 0; tx <= 8; tx++) {
      ctx.fillText(String(tx), toX(tx), h - padB + 17);
    }
    ctx.fillText("t (sn)", w - 26, h - 8);

    const fn = mode === "linear" ? evalLinear : mode === "quadratic" ? evalQuadratic : evalTrig;
    const color = mode === "linear" ? p.linear : mode === "quadratic" ? p.quadratic : p.trig;
    const soft = mode === "linear" ? p.linearSoft : mode === "quadratic" ? p.quadraticSoft : p.trigSoft;
    const dash = mode === "quadratic" ? [9, 5] : mode === "trig" ? [11, 4, 2, 4] : [];

    // Trigonometrik modda sınırlılık bandı ve y = d ekseni
    if (mode === "trig") {
      const topB = toY(state.trig.d + Math.abs(state.trig.A));
      const botB = toY(state.trig.d - Math.abs(state.trig.A));
      ctx.fillStyle = p.trigSoft;
      ctx.fillRect(padL, topB, w - padL - padR, botB - topB);

      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1.2;
      const dy = toY(state.trig.d);
      ctx.beginPath();
      ctx.moveTo(padL, dy);
      ctx.lineTo(w - padR, dy);
      ctx.stroke();
      ctx.restore();
    }

    // Tüm fonksiyon eğrisi (soluk rehber)
    ctx.save();
    ctx.strokeStyle = soft;
    ctx.lineWidth = 2.4;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const tt = (i / 160) * 8;
      const xx = toX(tt);
      const yy = toY(fn(tt));
      if (i === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();

    // Çizilmiş aktif eğri (0..t)
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.2;
    ctx.setLineDash(dash);
    ctx.beginPath();
    const steps = Math.max(2, Math.floor((state.t / 8) * 160));
    for (let i = 0; i <= steps; i++) {
      const tt = (i / steps) * state.t;
      const xx = toX(tt);
      const yy = toY(fn(tt));
      if (i === 0) ctx.moveTo(xx, yy);
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();

    // Karesel modda simetri ekseni
    if (mode === "quadratic") {
      const hx = toX(state.quadratic.h);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(hx, padT);
      ctx.lineTo(hx, h - padB);
      ctx.stroke();
      ctx.restore();
    }

    // 1 sn aralık noktaları
    for (let s = 0; s <= Math.floor(state.t); s++) {
      const xx = toX(s);
      const yy = toY(fn(s));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(xx, yy, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Aktif nokta + projeksiyon çizgisi
    const px = toX(state.t);
    const py = toY(fn(state.t));

    if (mode === "trig") {
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = p.trig;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(px, py, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = p.text;
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = px > w - 110 ? "right" : "left";
    ctx.fillText(`(${fmt(state.t, 1)}; ${fmt(fn(state.t), 2)})`, px > w - 110 ? px - 10 : px + 10, Math.max(20, py - 10));

    // Dinamik tekli lejand
    const legendEl = document.getElementById("singleLegend");
    if (mode === "linear") {
      legendEl.innerHTML = legendLineHTML(p.linear, "", eqTextLinear(state.linear)) + legendDotHTML(p.linear, "1 sn aralıklı değer noktaları");
    } else if (mode === "quadratic") {
      legendEl.innerHTML = legendLineHTML(p.quadratic, "9 5", eqTextQuadratic(state.quadratic)) + legendLineHTML(p.muted, "4 4", `Simetri ekseni t = ${fmt(state.quadratic.h, 1)}`) + legendDotHTML(p.quadratic, "1 sn aralıklı değer noktaları");
    } else {
      legendEl.innerHTML = legendLineHTML(p.trig, "11 4 2 4", eqTextTrig(state.trig)) + legendLineHTML(p.muted, "5 5", `Denge doğrusu y = ${fmt(state.trig.d, 1)}`) + legendDotHTML(p.trig, "1 sn aralıklı değer noktaları");
    }
  }

  // Çizim 3: 3'lü karşılaştırma grafiği
  function drawCompare() {
    const canvas = document.getElementById("compareCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    const cmp = state.compare;
    const tMax = cmp.tMax;
    const tCur = Math.min(cmp.t, tMax);

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const linFn = (t) => 0.6 * t + 1;
    const quadFn = (t) => 0.15 * t * t + 0.5;
    const trigFn = (t) => 2 * Math.sin(1.2 * t) + 3;

    let yMax = 7;
    if (cmp.showQuadratic) yMax = Math.max(yMax, quadFn(tMax) * 1.06);
    if (cmp.showLinear) yMax = Math.max(yMax, linFn(tMax) * 1.15);
    if (cmp.showTrig) yMax = Math.max(yMax, 6.2);
    yMax = Math.ceil(yMax);
    const yMin = 0;

    const padL = 50;
    const padR = 24;
    const padT = 26;
    const padB = 42;
    const toX = (t) => padL + (t / tMax) * (w - padL - padR);
    const toY = (y) => h - padB - ((y - yMin) / (yMax - yMin)) * (h - padT - padB);

    // Izgara
    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    const xStep = tMax > 14 ? 3 : 2;
    for (let tx = 0; tx <= tMax; tx += xStep) {
      const gx = toX(tx);
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, h - padB);
      ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.font = "600 11px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(tx), gx, h - padB + 18);
    }

    const yStep = yMax > 60 ? 15 : yMax > 30 ? 10 : yMax > 14 ? 5 : 2;
    for (let y = 0; y <= yMax; y += yStep) {
      const gy = toY(y);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.textAlign = "right";
      ctx.fillText(String(y), padL - 8, gy + 4);
    }

    // Eksenler
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.lineTo(w - padR + 4, h - padB);
    ctx.stroke();
    ctx.fillStyle = p.muted;
    ctx.textAlign = "center";
    ctx.fillText("Zaman (t)", w - 34, h - 8);

    // Trig bandı yalnız seçiliyse çizilir
    if (cmp.showTrig) {
      ctx.fillStyle = p.trigSoft;
      const topB = toY(5);
      const botB = toY(1);
      ctx.fillRect(padL, topB, w - padL - padR, botB - topB);
    }

    // Dikey incelenen an çizgisi
    const vx = toX(tCur);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = p.muted;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(vx, padT);
    ctx.lineTo(vx, h - padB);
    ctx.stroke();
    ctx.restore();

    function plotCurve(fn, color, dash) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const tt = (i / 220) * tMax;
        const xx = toX(tt);
        const yy = toY(fn(tt));
        if (i === 0) ctx.moveTo(xx, yy);
        else ctx.lineTo(xx, yy);
      }
      ctx.stroke();
      ctx.restore();

      const cy = toY(fn(tCur));
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(vx, cy, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    const legendParts = [];
    const readouts = [];

    if (cmp.showLinear) {
      plotCurve(linFn, p.linear, []);
      legendParts.push(legendLineHTML(p.linear, "", "Doğrusal: f(t) = 0,6t + 1"));
      readouts.push(`<div class="cmp-stat linear"><span>Doğrusal f(${fmt(tCur, 1)})</span><strong>${fmt(linFn(tCur), 2)}</strong></div>`);
    }
    if (cmp.showQuadratic) {
      plotCurve(quadFn, p.quadratic, [9, 5]);
      legendParts.push(legendLineHTML(p.quadratic, "9 5", "Karesel: g(t) = 0,15t² + 0,5"));
      readouts.push(`<div class="cmp-stat quadratic"><span>Karesel g(${fmt(tCur, 1)})</span><strong>${fmt(quadFn(tCur), 2)}</strong></div>`);
    }
    if (cmp.showTrig) {
      plotCurve(trigFn, p.trig, [11, 4, 2, 4]);
      legendParts.push(legendLineHTML(p.trig, "11 4 2 4", "Trigonometrik: h(t) = 2sin(1,2t) + 3"));
      readouts.push(`<div class="cmp-stat trig"><span>Trigonometrik h(${fmt(tCur, 1)})</span><strong>${fmt(trigFn(tCur), 2)}</strong></div>`);
    }

    // Kesişim işareti (ikisi de açıksa)
    if (cmp.showLinear && cmp.showQuadratic && tMax >= 4.71) {
      const ix = toX(4.712);
      const iy = toY(linFn(4.712));
      ctx.fillStyle = p.text;
      ctx.beginPath();
      ctx.arc(ix, iy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      const label = "t ≈ 4,71 (geçiş)";
      ctx.font = "700 10.5px Segoe UI, sans-serif";
      const tw = ctx.measureText(label).width;
      const lx = Math.max(padL + 4, Math.min(w - padR - tw - 10, ix - tw / 2));
      const ly = Math.max(padT + 8, iy - 28);
      ctx.fillStyle = p.surface;
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(lx - 5, ly - 10, tw + 10, 17, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = p.text;
      ctx.textAlign = "left";
      ctx.fillText(label, lx, ly + 2);
    }

    document.getElementById("compareLegend").innerHTML = legendParts.length
      ? legendParts.join("")
      : `<span>Grafikte görüntülenecek en az bir fonksiyon seçiniz.</span>`;

    document.getElementById("compareReadouts").innerHTML = readouts.join("");
  }

  function renderActiveSim() {
    if (state.activeTab !== "sim") return;
    if (state.simMode === "compare") {
      drawCompare();
    } else {
      drawScene();
      drawGraph();
    }
  }

  // Oynat / duraklat / sıfırla kontrolleri
  function updatePlayButtons() {
    document.getElementById("playPauseIcon").textContent = state.playing ? "⏸" : "▶";
    document.getElementById("playPauseText").textContent = state.playing ? "Duraklat" : "Oynat";
    document.getElementById("cmpPlayIcon").textContent = state.compare.playing ? "⏸" : "▶";
    document.getElementById("cmpPlayText").textContent = state.compare.playing ? "Duraklat" : "Oynat";
  }

  function tick(ts) {
    if (!state.lastFrameTs) state.lastFrameTs = ts;
    const dt = Math.min(0.05, (ts - state.lastFrameTs) / 1000);
    state.lastFrameTs = ts;

    if (state.playing && state.simMode !== "compare") {
      state.t += dt * 1.35;
      if (state.t > state.tMaxSingle) state.t = 0;
      updateSingleReadouts();
      renderActiveSim();
    } else if (state.compare.playing && state.simMode === "compare") {
      state.compare.t += dt * 2.0;
      if (state.compare.t > state.compare.tMax) state.compare.t = 0;
      document.getElementById("cmpTimeSlider").value = String(state.compare.t);
      document.getElementById("cmpTimeVal").textContent = fmt(state.compare.t, 2);
      renderActiveSim();
    }

    if (state.playing || state.compare.playing) {
      state.rafId = requestAnimationFrame(tick);
    } else {
      state.rafId = null;
      state.lastFrameTs = 0;
    }
  }

  function ensureLoop() {
    if (!state.rafId) {
      state.lastFrameTs = 0;
      state.rafId = requestAnimationFrame(tick);
    }
  }

  document.getElementById("playPauseBtn").addEventListener("click", () => {
    state.playing = !state.playing;
    updatePlayButtons();
    if (state.playing) ensureLoop();
  });

  document.getElementById("resetSimBtn").addEventListener("click", () => {
    state.playing = false;
    state.t = 0;
    updatePlayButtons();
    updateSingleReadouts();
    renderActiveSim();
  });

  document.getElementById("timeSlider").addEventListener("input", (e) => {
    state.playing = false;
    state.t = parseFloat(e.target.value);
    updatePlayButtons();
    updateSingleReadouts();
    renderActiveSim();
  });

  // Compare kontrolleri
  ["chkLinear", "chkQuadratic", "chkTrig"].forEach((id) => {
    document.getElementById(id).addEventListener("change", (e) => {
      if (id === "chkLinear") state.compare.showLinear = e.target.checked;
      if (id === "chkQuadratic") state.compare.showQuadratic = e.target.checked;
      if (id === "chkTrig") state.compare.showTrig = e.target.checked;
      drawCompare();
    });
  });

  document.getElementById("cmpPlayBtn").addEventListener("click", () => {
    state.compare.playing = !state.compare.playing;
    updatePlayButtons();
    if (state.compare.playing) ensureLoop();
  });

  document.getElementById("cmpResetBtn").addEventListener("click", () => {
    state.compare.playing = false;
    state.compare.t = 0;
    document.getElementById("cmpTimeSlider").value = "0";
    document.getElementById("cmpTimeVal").textContent = fmt(0, 2);
    updatePlayButtons();
    drawCompare();
  });

  document.getElementById("cmpTimeSlider").addEventListener("input", (e) => {
    state.compare.playing = false;
    state.compare.t = parseFloat(e.target.value);
    document.getElementById("cmpTimeVal").textContent = fmt(state.compare.t, 2);
    updatePlayButtons();
    drawCompare();
  });

  document.getElementById("cmpTMaxSlider").addEventListener("input", (e) => {
    const newMax = parseInt(e.target.value, 10);
    state.compare.tMax = newMax;
    document.getElementById("cmpTMaxVal").textContent = String(newMax);
    const tSl = document.getElementById("cmpTimeSlider");
    tSl.max = String(newMax);
    if (state.compare.t > newMax) {
      state.compare.t = newMax;
      tSl.value = String(newMax);
      document.getElementById("cmpTimeVal").textContent = fmt(newMax, 2);
    }
    drawCompare();
  });

  // =========================================================================
  // SEKME 2: DEĞİŞİM TABLOSU (FARK ANALİZİ)
  // =========================================================================
  const tblModeBtns = document.querySelectorAll(".tbl-mode-btn");
  tblModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tableMode = btn.dataset.tmode;
      tblModeBtns.forEach((b) => b.classList.toggle("active", b.dataset.tmode === state.tableMode));
      renderTableTab();
    });
  });

  function renderTableTab() {
    const mode = state.tableMode;
    const ctrlArea = document.getElementById("tableControlsArea");
    const wrap = document.getElementById("diffTableWrap");
    const insight = document.getElementById("diffTableInsight");

    if (mode === "linear") {
      ctrlArea.classList.remove("hidden");
      ctrlArea.innerHTML = `
        <div class="slider-item">
          <div class="slider-head"><label for="tLinA">a sürgüsü (eğim)</label><span class="slider-val linear" id="tLinAVal">${fmt(state.tableLinear.a, 1)}</span></div>
          <input class="linear" type="range" id="tLinA" min="-3" max="5" step="0.5" value="${state.tableLinear.a}" aria-label="Tablo doğrusal a sürgüsü">
        </div>
        <div class="slider-item">
          <div class="slider-head"><label for="tLinB">b sürgüsü (başlangıç)</label><span class="slider-val linear" id="tLinBVal">${fmt(state.tableLinear.b, 1)}</span></div>
          <input class="linear" type="range" id="tLinB" min="-4" max="6" step="1" value="${state.tableLinear.b}" aria-label="Tablo doğrusal b sürgüsü">
        </div>`;
      document.getElementById("tLinA").addEventListener("input", (e) => {
        let v = parseFloat(e.target.value);
        if (Math.abs(v) < 0.1) { v = state.tableLinear.a >= 0 ? -0.5 : 0.5; e.target.value = String(v); }
        state.tableLinear.a = v;
        renderDiffTableOnly();
      });
      document.getElementById("tLinB").addEventListener("input", (e) => {
        state.tableLinear.b = parseFloat(e.target.value);
        renderDiffTableOnly();
      });
    } else if (mode === "quadratic") {
      ctrlArea.classList.remove("hidden");
      ctrlArea.innerHTML = `
        <div class="slider-item">
          <div class="slider-head"><label for="tQuadA">a sürgüsü (baş katsayı)</label><span class="slider-val quadratic" id="tQuadAVal">${fmt(state.tableQuadratic.a, 1)}</span></div>
          <input class="quadratic" type="range" id="tQuadA" min="-2" max="2" step="0.5" value="${state.tableQuadratic.a}" aria-label="Tablo karesel a sürgüsü">
        </div>
        <div class="slider-item">
          <div class="slider-head"><label for="tQuadK">k sürgüsü (tepe değeri)</label><span class="slider-val quadratic" id="tQuadKVal">${fmt(state.tableQuadratic.k, 1)}</span></div>
          <input class="quadratic" type="range" id="tQuadK" min="-3" max="6" step="1" value="${state.tableQuadratic.k}" aria-label="Tablo karesel k sürgüsü">
        </div>`;
      document.getElementById("tQuadA").addEventListener("input", (e) => {
        let v = parseFloat(e.target.value);
        if (Math.abs(v) < 0.1) { v = state.tableQuadratic.a >= 0 ? -0.5 : 0.5; e.target.value = String(v); }
        state.tableQuadratic.a = v;
        renderDiffTableOnly();
      });
      document.getElementById("tQuadK").addEventListener("input", (e) => {
        state.tableQuadratic.k = parseFloat(e.target.value);
        renderDiffTableOnly();
      });
    } else if (mode === "trig") {
      ctrlArea.classList.remove("hidden");
      ctrlArea.innerHTML = `
        <div class="slider-item">
          <div class="slider-head"><label for="tTrigA">A sürgüsü (genlik)</label><span class="slider-val trig" id="tTrigAVal">${fmt(state.tableTrig.A, 1)}</span></div>
          <input class="trig" type="range" id="tTrigA" min="1" max="4" step="0.5" value="${state.tableTrig.A}" aria-label="Tablo trigonometrik A sürgüsü">
        </div>
        <div class="slider-item">
          <div class="slider-head"><label for="tTrigD">d sürgüsü (denge değeri)</label><span class="slider-val trig" id="tTrigDVal">${fmt(state.tableTrig.d, 1)}</span></div>
          <input class="trig" type="range" id="tTrigD" min="0" max="6" step="1" value="${state.tableTrig.d}" aria-label="Tablo trigonometrik d sürgüsü">
        </div>`;
      document.getElementById("tTrigA").addEventListener("input", (e) => {
        state.tableTrig.A = parseFloat(e.target.value);
        renderDiffTableOnly();
      });
      document.getElementById("tTrigD").addEventListener("input", (e) => {
        state.tableTrig.d = parseFloat(e.target.value);
        renderDiffTableOnly();
      });
    } else {
      ctrlArea.classList.add("hidden");
    }

    renderDiffTableOnly();
  }

  function renderDiffTableOnly() {
    const mode = state.tableMode;
    const wrap = document.getElementById("diffTableWrap");
    const insight = document.getElementById("diffTableInsight");
    const xs = [0, 1, 2, 3, 4, 5, 6];

    if (mode === "linear") {
      const p = state.tableLinear;
      const valEl = document.getElementById("tLinAVal");
      if (valEl) valEl.textContent = fmt(p.a, 1);
      const valB = document.getElementById("tLinBVal");
      if (valB) valB.textContent = fmt(p.b, 1);

      const ys = xs.map((x) => p.a * x + p.b);
      let rows = "";
      for (let i = 0; i < xs.length; i++) {
        const d1 = i > 0 ? fmtSigned(ys[i] - ys[i - 1], 1) : "—";
        const d2 = i > 1 ? fmtSigned((ys[i] - ys[i - 1]) - (ys[i - 1] - ys[i - 2]), 1) : "—";
        rows += `<tr><td>${xs[i]}</td><td>${fmt(ys[i], 1)}</td><td class="${i > 0 ? "hl-linear" : ""}">${d1}</td><td>${d2}</td></tr>`;
      }
      wrap.innerHTML = `<table class="data-table"><thead><tr><th>x</th><th>y = f(x) = ${fmt(p.a, 1)}·x${fmtPlusTerm(p.b, 1)}</th><th class="col-linear">1. Fark (Δy) — SABİT</th><th>2. Fark (Δ²y)</th></tr></thead><tbody>${rows}</tbody></table>`;
      insight.className = "insight-callout linear";
      insight.textContent = `Doğrusal fonksiyonlarda x değeri her 1 birim arttığında y değeri sabit olarak ${fmtSigned(p.a, 1)} kadar değişir. İkinci farklar her adımda 0 değerine eşittir.`;
    } else if (mode === "quadratic") {
      const p = state.tableQuadratic;
      const valA = document.getElementById("tQuadAVal");
      if (valA) valA.textContent = fmt(p.a, 1);
      const valK = document.getElementById("tQuadKVal");
      if (valK) valK.textContent = fmt(p.k, 1);

      const ys = xs.map((x) => p.a * x * x + p.k);
      let rows = "";
      for (let i = 0; i < xs.length; i++) {
        const d1 = i > 0 ? fmtSigned(ys[i] - ys[i - 1], 1) : "—";
        const d2 = i > 1 ? fmtSigned((ys[i] - ys[i - 1]) - (ys[i - 1] - ys[i - 2]), 1) : "—";
        rows += `<tr><td>${xs[i]}</td><td>${fmt(ys[i], 1)}</td><td>${d1}</td><td class="${i > 1 ? "hl-quadratic" : ""}">${d2}</td></tr>`;
      }
      wrap.innerHTML = `<table class="data-table"><thead><tr><th>x</th><th>y = g(x) = ${fmt(p.a, 1)}·x²${fmtPlusTerm(p.k, 1)}</th><th>1. Fark (Δy)</th><th class="col-quadratic">2. Fark (Δ²y) — SABİT</th></tr></thead><tbody>${rows}</tbody></table>`;
      insight.className = "insight-callout quadratic";
      insight.textContent = `Karesel fonksiyonlarda birinci farklar sabit değildir; ancak ardışık ikinci farklar her adımda 2a = ${fmtSigned(2 * p.a, 1)} değerine eşittir.`;
    } else if (mode === "trig") {
      const p = state.tableTrig;
      const valA = document.getElementById("tTrigAVal");
      if (valA) valA.textContent = fmt(p.A, 1);
      const valD = document.getElementById("tTrigDVal");
      if (valD) valD.textContent = fmt(p.d, 1);

      const ys = xs.map((x) => p.A * Math.sin((Math.PI / 2) * x) + p.d);
      let rows = "";
      for (let i = 0; i < xs.length; i++) {
        const d1 = i > 0 ? fmtSigned(ys[i] - ys[i - 1], 1) : "—";
        const d2 = i > 1 ? fmtSigned((ys[i] - ys[i - 1]) - (ys[i - 1] - ys[i - 2]), 1) : "—";
        const badge = i >= 4 ? `<span class="repeat-badge">tekrar</span>` : "";
        rows += `<tr><td>${xs[i]}</td><td class="hl-trig">${fmt(ys[i], 1)}${badge}</td><td>${d1}</td><td>${d2}</td></tr>`;
      }
      wrap.innerHTML = `<table class="data-table"><thead><tr><th>x</th><th class="col-trig">y = h(x) = ${fmt(p.A, 1)}·sin(πx/2)${fmtPlusTerm(p.d, 1)}</th><th>1. Fark (Δy)</th><th>2. Fark (Δ²y)</th></tr></thead><tbody>${rows}</tbody></table>`;
      insight.className = "insight-callout trig";
      insight.textContent = `Trigonometrik fonksiyonlarda sabit 1. veya 2. fark yoktur. Değerler [${fmt(p.d - Math.abs(p.A), 1)}, ${fmt(p.d + Math.abs(p.A), 1)}] aralığında sınırlıdır ve T = 4 birimlik periyotla düzenli olarak tekrarlanır.`;
    } else {
      const linY = xs.map((x) => 2 * x + 1);
      const quadY = xs.map((x) => x * x + 1);
      const trigY = xs.map((x) => 3 * Math.sin((Math.PI / 2) * x) + 3);
      let rows = "";
      for (let i = 0; i < xs.length; i++) {
        const ld1 = i > 0 ? fmtSigned(linY[i] - linY[i - 1], 0) : "—";
        const qd1 = i > 0 ? fmtSigned(quadY[i] - quadY[i - 1], 0) : "—";
        const qd2 = i > 1 ? fmtSigned((quadY[i] - quadY[i - 1]) - (quadY[i - 1] - quadY[i - 2]), 0) : "—";
        const td1 = i > 0 ? fmtSigned(trigY[i] - trigY[i - 1], 0) : "—";
        rows += `<tr>
          <td>${xs[i]}</td>
          <td>${linY[i]}</td><td class="${i > 0 ? "hl-linear" : ""}">${ld1}</td>
          <td>${quadY[i]}</td><td>${qd1}</td><td class="${i > 1 ? "hl-quadratic" : ""}">${qd2}</td>
          <td class="hl-trig">${Math.round(trigY[i])}</td><td>${td1}</td>
        </tr>`;
      }
      wrap.innerHTML = `<table class="data-table"><thead>
        <tr>
          <th rowspan="2">x</th>
          <th colspan="2" class="col-linear">Doğrusal: 2x + 1</th>
          <th colspan="3" class="col-quadratic">Karesel: x² + 1</th>
          <th colspan="2" class="col-trig">Trigonometrik: 3sin(πx/2) + 3</th>
        </tr>
        <tr>
          <th>f(x)</th><th class="col-linear">Δy</th>
          <th>g(x)</th><th>Δy</th><th class="col-quadratic">Δ²y</th>
          <th class="col-trig">h(x)</th><th>Δy</th>
        </tr>
      </thead><tbody>${rows}</tbody></table>`;
      insight.className = "insight-callout";
      insight.textContent = "Aynı x değerlerinde doğrusal fonksiyonun birinci farkı (+2) sabittir, karesel fonksiyonun ikinci farkı (+2) sabittir, trigonometrik fonksiyon ise 0 ile 6 arasında düzenli olarak tekrar eden değerler alır.";
    }
  }

  // =========================================================================
  // SEKME 3: NEREDE İŞE YARAR? (9 SENARYO)
  // =========================================================================
  const SCENARIOS = [
    {
      id: "lin-taxi",
      family: "linear",
      badge: "Doğrusal · 9. Sınıf",
      title: "Taksimetre ve Sabit Tarife",
      eq: "U(x) = 30·x + 40",
      desc: "Açılış ücreti üzerine her kilometrede sabit birim ücret eklenir.",
      why: "Alınan her 1 km yol ücreti her zaman aynı miktarda artırır. Bu nedenle ardışık birinci farklar sabittir ve grafik bir doğru biçimindedir.",
      presetNote: "Simülasyonda ölçeklenmiş olarak a = 0,8 ve b = 2,0 değerleri ile açılır.",
      preset: { mode: "linear", values: { a: 0.8, b: 2.0 } }
    },
    {
      id: "lin-rad",
      family: "linear",
      badge: "Doğrusal · 9. Sınıf",
      title: "Derece–Radyan Dönüşümü",
      eq: "R(D) = (π / 180)·D",
      desc: "Trigonometride açı ölçü birimleri arasındaki doğrusal geçiş ilişkisidir.",
      why: "Açı ölçüsü iki katına çıktığında radyan karşılığı da iki katına çıkar. Sabit değişim oranlı ve başlangıç noktasından geçen bir doğru grafiği elde edilir.",
      presetNote: "Simülasyonda ölçeklenmiş olarak a = 0,5 ve b = 0,0 değerleri ile açılır.",
      preset: { mode: "linear", values: { a: 0.5, b: 0.0 } }
    },
    {
      id: "lin-tank",
      family: "linear",
      badge: "Doğrusal · 9. Sınıf",
      title: "Sabit Debili Su Deposu",
      eq: "V(t) = 1,5·t + 2",
      desc: "Musluktan dakikada eşit miktarda su aktığında depodaki hacim artışıdır.",
      why: "Her eşit zaman aralığında depoya eklenen su miktarı değişmez. Sabit hızlı değişimi en yalın biçimde doğrusal fonksiyon temsil eder.",
      presetNote: "Simülasyonda doğrudan a = 1,5 ve b = 2,0 değerleri ile açılır.",
      preset: { mode: "linear", values: { a: 1.5, b: 2.0 } }
    },
    {
      id: "quad-ball",
      family: "quadratic",
      badge: "Karesel · 10. Sınıf",
      title: "Eğik Atış / Basketbol Şutu",
      eq: "g(t) = −0,45·(t − 4)² + 7,5",
      desc: "Hava direncinin ihmal edildiği ortamda fırlatılan topun yüksekliğidir.",
      why: "Sabit yer çekimi ivmesi nedeniyle cismin düşey hızı doğrusal değişir; konumu ise zamana bağlı karesel bir parabol oluşturur ve tek bir tepe noktası içerir.",
      presetNote: "Simülasyonda doğrudan a = −0,45, h = 4,0 ve k = 7,5 değerleri ile açılır.",
      preset: { mode: "quadratic", values: { a: -0.45, h: 4.0, k: 7.5 } }
    },
    {
      id: "quad-bridge",
      family: "quadratic",
      badge: "Karesel · 10. Sınıf",
      title: "Asma Köprü Kemeri",
      eq: "g(x) = 0,25·(x − 4)² + 1,5",
      desc: "İki kule arasına düzgün yük dağılımıyla gerilen ana taşıyıcı kablonun eğrisidir.",
      why: "Simetri eksenine göre eşit uzaklıktaki noktalar eşit yükseklikte yer alır ve kablo ortada tek bir en küçük değer (minimum) alır.",
      presetNote: "Simülasyonda a = 0,25, h = 4,0 ve k = 1,5 değerleri ile açılır.",
      preset: { mode: "quadratic", values: { a: 0.25, h: 4.0, k: 1.5 } }
    },
    {
      id: "quad-brake",
      family: "quadratic",
      badge: "Karesel · 10. Sınıf",
      title: "Fren Mesafesi ve En Büyük Alan",
      eq: "d(v) = 0,05·v²",
      desc: "Sabit frenleme ivmesinde araç hızı arttıkça durma mesafesinin hızlı büyümesidir.",
      why: "Hız iki katına çıktığında durma mesafesi dört katına çıkar; ardışık ikinci farklar sabit olduğu için karesel model kullanılır.",
      presetNote: "Simülasyonda ölçeklenmiş olarak a = 0,2, h = 0,0 ve k = 0,5 değerleri ile açılır.",
      preset: { mode: "quadratic", values: { a: 0.2, h: 0.0, k: 0.5 } }
    },
    {
      id: "trig-wheel",
      family: "trig",
      badge: "Trigonometrik · 11. Sınıf",
      title: "Dönme Dolap Yüksekliği",
      eq: "h(t) = 2,5·sin(1,0·t) + 3,5",
      desc: "Sabit açısal hızla dönen kabinin zamana bağlı yerden yüksekliğidir.",
      why: "Kabin her tam turda aynı yükseklikten tekrar geçer; yükseklik alt ve üst sınır arasında düzenli ve periyodik olarak değişir.",
      presetNote: "Simülasyonda doğrudan A = 2,5, ω = 1,0 ve d = 3,5 değerleri ile açılır.",
      preset: { mode: "trig", values: { A: 2.5, omega: 1.0, d: 3.5 } }
    },
    {
      id: "trig-tide",
      family: "trig",
      badge: "Trigonometrik · 11. Sınıf",
      title: "Liman Gelgit ve Mevsimsel Sıcaklık",
      eq: "h(t) = 1,75·sin(0,5·t) + 3,25",
      desc: "Deniz seviyesinin ve yıllık ortalama sıcaklığın düzenli döngüsel değişimidir.",
      why: "Doğadaki bu döngüler sonsuza kadar artmaz veya azalmaz; belirli bir alt ve üst değer bandı içinde uzun periyotla tekrar eder.",
      presetNote: "Simülasyonda A = 1,75, ω = 0,5 ve d = 3,25 değerleri ile açılır.",
      preset: { mode: "trig", values: { A: 1.75, omega: 0.5, d: 3.25 } }
    },
    {
      id: "trig-wave",
      family: "trig",
      badge: "Trigonometrik · 11. Sınıf",
      title: "Ses Dalgası ve Alternatif Akım (AC)",
      eq: "h(t) = 2,0·sin(2,2·t) + 3,0",
      desc: "Elektrik geriliminin ve saf ses titreşimlerinin hızlı salınımlı modelidir.",
      why: "Yüksek açısal hız (ω) kısa periyot üretir; alternatif akım ve ses dalgaları düzenli artı-eksi salınım yaptığı için trigonometrik fonksiyonla modellenir.",
      presetNote: "Simülasyonda A = 2,0, ω = 2,2 ve d = 3,0 değerleri ile açılır.",
      preset: { mode: "trig", values: { A: 2.0, omega: 2.2, d: 3.0 } }
    }
  ];

  function miniSVG(family, variant = 0) {
    const p = getPalette();
    let color = p.linear;
    let pathD = "M10 66 L170 16";
    let dash = "";
    if (family === "linear") {
      color = p.linear;
      pathD = variant === 1 ? "M10 72 L170 12" : "M10 60 L170 18";
    } else if (family === "quadratic") {
      color = p.quadratic;
      dash = ` stroke-dasharray="7 4"`;
      pathD = variant === 1 ? "M10 18 Q90 88 170 18" : variant === 2 ? "M10 68 Q90 68 170 10" : "M10 70 Q90 2 170 70";
    } else {
      color = p.trig;
      dash = ` stroke-dasharray="9 3 2 3"`;
      pathD = variant === 2
        ? "M10 42 C24 8, 38 8, 52 42 S80 76, 94 42 S122 8, 136 42 S160 76, 170 42"
        : "M10 42 C34 8, 56 8, 80 42 S126 76, 150 42 T170 28";
    }
    return `<svg viewBox="0 0 180 82" class="scenario-mini-svg" aria-hidden="true">
      <line x1="8" y1="42" x2="174" y2="42" stroke="${p.grid}" stroke-width="1.2"/>
      <line x1="12" y1="8" x2="12" y2="76" stroke="${p.grid}" stroke-width="1.2"/>
      <path d="${pathD}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"${dash}/>
    </svg>`;
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.scenarioFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === state.scenarioFilter));
      renderScenarios();
    });
  });

  function renderScenarios() {
    const grid = document.getElementById("scenarioGrid");
    const detailPanel = document.getElementById("scenarioDetailPanel");
    const filtered = state.scenarioFilter === "all"
      ? SCENARIOS
      : SCENARIOS.filter((s) => s.family === state.scenarioFilter);

    grid.innerHTML = filtered.map((s) => {
      const variant = s.id === "quad-bridge" ? 1 : s.id === "quad-brake" ? 2 : s.id === "lin-rad" ? 1 : s.id === "trig-wave" ? 2 : 0;
      const sel = state.selectedScenarioId === s.id ? " selected" : "";
      return `
        <button class="scenario-card ${s.family}${sel}" type="button" data-sid="${s.id}">
          <span class="family-tag ${s.family}">${s.badge}</span>
          <h3>${s.title}</h3>
          ${miniSVG(s.family, variant)}
          <div class="scenario-eq">${s.eq}</div>
          <p class="scenario-desc">${s.desc}</p>
        </button>`;
    }).join("");

    grid.querySelectorAll(".scenario-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedScenarioId = card.dataset.sid;
        renderScenarios();
        detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    const active = SCENARIOS.find((s) => s.id === state.selectedScenarioId);
    if (!active) {
      detailPanel.classList.add("hidden");
      return;
    }

    const variant = active.id === "quad-bridge" ? 1 : active.id === "quad-brake" ? 2 : active.id === "lin-rad" ? 1 : active.id === "trig-wave" ? 2 : 0;
    detailPanel.className = `scenario-detail ${active.family}`;
    detailPanel.innerHTML = `
      <div>
        <span class="family-tag ${active.family}">${active.badge}</span>
        <h3>${active.title}</h3>
        <div class="math-expr" style="font-size:1.25rem;margin:4px 0 8px;">${active.eq}</div>
        <p style="margin:0 0 6px;font-size:0.9rem;"><strong>Neden bu fonksiyon ailesi?</strong> ${active.why}</p>
        <p style="margin:0;font-size:0.8rem;color:var(--text-muted);">${active.presetNote}</p>
        <div class="detail-actions">
          <button type="button" class="primary-btn" id="openScenarioSimBtn">Simülasyonda Aç</button>
          <button type="button" class="secondary-btn" id="closeScenarioDetailBtn">Ayrıntıyı Kapat</button>
        </div>
      </div>
      <div>${miniSVG(active.family, variant)}</div>`;

    document.getElementById("closeScenarioDetailBtn").addEventListener("click", () => {
      state.selectedScenarioId = null;
      renderScenarios();
    });

    document.getElementById("openScenarioSimBtn").addEventListener("click", () => {
      const pr = active.preset;
      if (pr.mode === "linear") Object.assign(state.linear, pr.values);
      if (pr.mode === "quadratic") Object.assign(state.quadratic, pr.values);
      if (pr.mode === "trig") Object.assign(state.trig, pr.values);
      switchTab("sim");
      setSimMode(pr.mode, false);
      state.playing = true;
      updatePlayButtons();
      ensureLoop();
    });
  }

  // =========================================================================
  // SEKME 4: HANGİ FONKSİYON? (8 SORULUK KARAR ETKİNLİĞİ)
  // =========================================================================
  const QUIZ_QUESTIONS = [
    {
      type: "Sayı Tablosu",
      prompt: "Bu ekrandaki tabloda x değeri her 1 birim arttığında y değerinin nasıl değiştiğini inceleyiniz. Bu ilişkiyi hangi fonksiyon ailesi temsil eder?",
      table: { x: [0, 1, 2, 3, 4], y: [4, 7, 10, 13, 16] },
      answer: "linear",
      explanation: "Ardışık birinci farklar (7−4=3, 10−7=3, 13−10=3, 16−13=3) birbirine eşittir. Değişim hızı sabit olduğundan bu tabloyu f(x) = 3x + 4 cebirsel temsiline sahip doğrusal fonksiyon ifade eder."
    },
    {
      type: "Gerçek Yaşam Senaryosu",
      prompt: "Sabit açısal hızla dönen bir dönme dolaptaki kabinin yerden yüksekliği zamana bağlı olarak hangi fonksiyon ailesi ile modellenir?",
      table: null,
      answer: "trig",
      explanation: "Kabin yüksekliği alt ve üst sınır arasında kalır ve her tam tur süresinde aynı değerleri düzenli olarak tekrarlar. Bu nedenle periyodik davranış gösteren trigonometrik fonksiyon seçilmelidir."
    },
    {
      type: "Sayı Tablosu",
      prompt: "Bu ekrandaki değer tablosunu inceleyerek ardışık farkları hesaplayınız. Bu veriler hangi fonksiyon ailesine aittir?",
      table: { x: [1, 2, 3, 4, 5], y: [1, 4, 9, 16, 25] },
      answer: "quadratic",
      explanation: "Birinci farklar 3, 5, 7, 9 biçiminde artmaktadır; ancak ardışık ikinci farklar her adımda +2 olarak sabittir. Bu nedenle tabloyu g(x) = x² cebirsel temsiline sahip karesel fonksiyon ifade eder."
    },
    {
      type: "Gerçek Yaşam Senaryosu",
      prompt: "Başlangıçta 20 litre su bulunan bir depoya musluktan her dakika 5 litre su akmaktadır. Depodaki su hacminin zamana bağlı değişimi hangi fonksiyon ailesiyle modellenir?",
      table: null,
      answer: "linear",
      explanation: "Her 1 dakikalık zaman diliminde depoya eklenen su miktarı sabit (+5 L) kalır. Sabit değişim oranına sahip bu durumu V(t) = 5t + 20 doğrusal fonksiyonu temsil eder."
    },
    {
      type: "Sayı Tablosu",
      prompt: "Bu ekrandaki tabloda yer alan y değerlerinin değişim örüntüsüne bakınız. Bu ilişkiyi hangi fonksiyon ailesi temsil eder?",
      table: { x: [0, 1, 2, 3, 4, 5], y: [2, 5, 2, "−1", 2, 5] },
      answer: "trig",
      explanation: "Değerler −1 ile 5 arasında sınırlı kalarak T = 4 birimlik aralıkta düzenli olarak tekrar etmektedir. Bu sınırlı ve periyodik örüntü trigonometrik fonksiyon ailesine aittir."
    },
    {
      type: "Gerçek Yaşam Senaryosu",
      prompt: "Hava direncinin ihmal edildiği ortamda yukarı doğru eğik olarak atılan bir topun yüksekliğinin zamana bağlı değişimi hangi fonksiyon ailesiyle modellenir?",
      table: null,
      answer: "quadratic",
      explanation: "Top yavaşlayarak yükselir, tek bir tepe noktasında en büyük yüksekliğe ulaşır ve hızlanarak alçalır. Bu simetrik parabolik yörünge karesel fonksiyon ailesi ile modellenir."
    },
    {
      type: "Gerçek Yaşam Senaryosu",
      prompt: "Bir limandaki su derinliğinin yaklaşık 12 saatlik döngülerle 2 m ile 6 m arasında düzenli olarak yükselip alçalması hangi fonksiyon ailesiyle modellenir?",
      table: null,
      answer: "trig",
      explanation: "Su derinliği sınırlı bir aralıkta ([2, 6]) sabit bir periyotla düzenli salınım yaptığı için bu gerçek yaşam olayı trigonometrik fonksiyon ailesi ile temsil edilir."
    },
    {
      type: "Gerçek Yaşam Senaryosu",
      prompt: "Sabit frenleme ivmesiyle hareket eden bir otomobilin hızına bağlı durma mesafesi hızın karesiyle orantılı olarak artmaktadır. Bu ilişki hangi fonksiyon ailesine aittir?",
      table: null,
      answer: "quadratic",
      explanation: "Hız iki katına çıktığında durma mesafesi dört katına çıkar ve ardışık ikinci farklar sabit olur. Bu nedenle bu fiziksel ilişki karesel fonksiyon ailesi ile modellenir."
    }
  ];

  const FAMILY_NAMES = {
    linear: "Doğrusal Fonksiyon",
    quadratic: "Karesel Fonksiyon",
    trig: "Trigonometrik Fonksiyon"
  };

  function renderQuiz() {
    const body = document.getElementById("quizBody");
    const progText = document.getElementById("quizProgressText");
    const scoreText = document.getElementById("quizScoreText");
    const bar = document.getElementById("quizProgressBar");
    const prevBtn = document.getElementById("quizPrevBtn");
    const nextBtn = document.getElementById("quizNextBtn");
    const nav = document.getElementById("quizNav");

    const correctCount = QUIZ_QUESTIONS.reduce((acc, q, i) => acc + (state.quizAnswers[i] === q.answer ? 1 : 0), 0);
    scoreText.textContent = `Doğru: ${correctCount}`;

    if (state.quizIndex >= QUIZ_QUESTIONS.length) {
      progText.textContent = "Tamamlandı";
      bar.style.width = "100%";
      nav.classList.add("hidden");
      const dots = QUIZ_QUESTIONS.map((q, i) => {
        const ok = state.quizAnswers[i] === q.answer;
        return `<span class="rev-badge ${ok ? "ok" : "bad"}" title="Soru ${i + 1}">${i + 1}</span>`;
      }).join("");
      body.innerHTML = `
        <div class="quiz-summary">
          <span class="quiz-type-badge">Değerlendirme Özeti</span>
          <div class="quiz-summary-score">${correctCount} / ${QUIZ_QUESTIONS.length}</div>
          <p style="margin:0;color:var(--text-muted);">Bu etkinlikte ${QUIZ_QUESTIONS.length} sorudan ${correctCount} tanesini doğru yanıtladınız.</p>
          <div class="review-dots">${dots}</div>
          <div class="summary-kavram">
            <h3>Kavram Özeti</h3>
            <ul>
              <li><strong>Doğrusal Fonksiyon</strong> (<em>f(x) = a·x + b, a, b ∈ ℝ, a ≠ 0</em>): Ardışık birinci farklar sabittir; fonksiyonun grafiği bir doğru biçimindedir.</li>
              <li><strong>Karesel Fonksiyon</strong> (<em>g(x) = a·(x − h)² + k, a, h, k ∈ ℝ, a ≠ 0</em>): Ardışık ikinci farklar sabittir; fonksiyon tek yönlü sınırlı değer alır ve grafiği parabol biçimindedir.</li>
              <li><strong>Trigonometrik Fonksiyon</strong> (<em>h(x) = A·sin(ω·x) + d, A, d ∈ ℝ, A ≠ 0, ω ∈ ℝ⁺</em>): Değerler [d − |A|, d + |A|] aralığında sınırlıdır ve T = 2π / ω periyodu ile düzenli olarak tekrarlanır.</li>
            </ul>
          </div>
          <div style="margin-top:16px;">
            <button type="button" class="primary-btn" id="restartQuizBtn">Etkinliği Yeniden Başlat</button>
          </div>
        </div>`;
      document.getElementById("restartQuizBtn").addEventListener("click", () => {
        state.quizIndex = 0;
        state.quizAnswers = new Array(QUIZ_QUESTIONS.length).fill(null);
        renderQuiz();
      });
      return;
    }

    nav.classList.remove("hidden");
    const q = QUIZ_QUESTIONS[state.quizIndex];
    const picked = state.quizAnswers[state.quizIndex];
    progText.textContent = `Soru ${state.quizIndex + 1} / ${QUIZ_QUESTIONS.length}`;
    bar.style.width = `${((state.quizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`;

    let tableHTML = "";
    if (q.table) {
      const ths = q.table.x.map((v) => `<td>${v}</td>`).join("");
      const tds = q.table.y.map((v) => `<td>${v}</td>`).join("");
      tableHTML = `<div class="table-scroll"><table class="data-table quiz-mini-table"><tbody><tr><th>x</th>${ths}</tr><tr><th>y</th>${tds}</tr></tbody></table></div>`;
    }

    const optsHTML = ["linear", "quadratic", "trig"].map((fam) => {
      let cls = `quiz-opt-btn ${fam}`;
      if (picked !== null) {
        if (fam === q.answer) cls += " correct";
        else if (fam === picked) cls += " wrong";
      }
      return `<button type="button" class="${cls}" data-opt="${fam}" ${picked !== null ? "disabled" : ""}>
        <span class="dot ${fam}"></span>
        <span>${FAMILY_NAMES[fam]}</span>
      </button>`;
    }).join("");

    let feedbackHTML = "";
    if (picked !== null) {
      const ok = picked === q.answer;
      const svgVariant = (state.quizIndex === 2 || state.quizIndex === 7) ? 2 : 0;
      feedbackHTML = `
        <div class="quiz-feedback ${ok ? "correct" : "wrong"}" role="status">
          <div>
            <strong>${ok ? "Doğru yanıt verdiniz." : `Yanlış yanıt verdiniz. Doğru cevap: ${FAMILY_NAMES[q.answer]}.`}</strong>
            <p>${q.explanation}</p>
          </div>
          <div class="quiz-svg-box">${miniSVG(q.answer, svgVariant)}</div>
        </div>`;
    }

    body.innerHTML = `
      <div class="quiz-prompt-card">
        <span class="quiz-type-badge">${q.type}</span>
        <p class="quiz-question-text">${q.prompt}</p>
        ${tableHTML}
      </div>
      <div class="quiz-options">${optsHTML}</div>
      ${feedbackHTML}`;

    body.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswers[state.quizIndex] !== null) return;
        state.quizAnswers[state.quizIndex] = btn.dataset.opt;
        renderQuiz();
      });
    });

    prevBtn.disabled = state.quizIndex === 0;
    nextBtn.textContent = state.quizIndex === QUIZ_QUESTIONS.length - 1 ? "Sonucu Gör →" : "Sonraki Soru →";
  }

  document.getElementById("quizPrevBtn").addEventListener("click", () => {
    if (state.quizIndex > 0) {
      state.quizIndex--;
      renderQuiz();
    }
  });

  document.getElementById("quizNextBtn").addEventListener("click", () => {
    if (state.quizIndex < QUIZ_QUESTIONS.length) {
      state.quizIndex++;
      renderQuiz();
    }
  });

  // Yeniden boyutlandırma dinleyicisi
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderActiveSim(), 80);
  });

  // İlk yükleme
  buildSingleSliders();
  updateSingleMeta();
  renderActiveSim();
})();
