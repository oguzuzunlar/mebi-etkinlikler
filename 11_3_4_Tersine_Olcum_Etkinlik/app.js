(function () {
  "use strict";

  const state = {
    step: 0,
    sound: true,
    theme: "day",
    // Aşama 1: Tersine Okuma
    s1Model: "growth", // growth: y = 2^x, decay: y = (1/2)^x
    s1TargetY: 8,
    s1Answered: false,
    s1Correct: false,
    // Aşama 2: 4 Bilimsel Ölçek
    s2Scale: "ph", // ph, db, richter, drug
    s2Exp: 3, // pH: 10^-exp, db: 10^exp, richter: 10^exp, drug: (1/2)^exp
    s2Visited: { ph: true, db: false, richter: false, drug: false },
    s2Answered: false,
    s2Correct: false,
    // Aşama 3: Hata Ayıklama
    s3Index: 0,
    s3Done: [false, false, false],
    s3Feedback: ["", "", ""],
    s3Ok: [false, false, false],
    // Aşama 4: Önerme Eşleştirme
    s4SelectedLeft: null,
    s4Matched: {},
    s4Feedback: "",
    // Aşama 5: Kullanışlılık Kararı
    s5Answered: false,
    s5Correct: false,
    s5Note: "",
    completedSteps: [false, false, false, false, false]
  };

  let audioCtx = null;
  function playTone(freq, dur, type) {
    if (!state.sound) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (dur || 0.14));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.14));
    } catch (e) { /* sessiz geç */ }
  }

  function playOk() {
    playTone(523.25, 0.11, "triangle");
    setTimeout(() => playTone(659.25, 0.15, "triangle"), 85);
  }
  function playErr() {
    playTone(230, 0.18, "sawtooth");
  }
  function playClick() {
    playTone(420, 0.06, "sine");
  }

  function fmtTr(n, dec) {
    const fixed = Number(n).toFixed(dec === undefined ? 2 : dec).replace(/\.?0+$/, "");
    return fixed.replace("-", "−").replace(".", ",");
  }

  function typeset(el) {
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  const els = {
    svg: document.getElementById("mainSvg"),
    stageBadge: document.getElementById("stageBadge"),
    formulaLive: document.getElementById("formulaLive"),
    controlStrip: document.getElementById("controlStrip"),
    taskHost: document.getElementById("taskHost"),
    traceChips: document.getElementById("traceChips"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),
    stepper: document.getElementById("stepper"),
    btnSound: document.getElementById("btnSound"),
    btnTheme: document.getElementById("btnTheme"),
    btnFullscreen: document.getElementById("btnFullscreen"),
    btnHelp: document.getElementById("btnHelp"),
    helpModal: document.getElementById("helpModal"),
    btnCloseHelp: document.getElementById("btnCloseHelp"),
    summaryModal: document.getElementById("summaryModal"),
    summaryLead: document.getElementById("summaryLead"),
    summaryList: document.getElementById("summaryList"),
    btnRestart: document.getElementById("btnRestart"),
    btnCloseSummary: document.getElementById("btnCloseSummary")
  };

  function getThemeColors() {
    const night = state.theme === "night";
    return {
      grid: night ? "#1f4247" : "#d9ece6",
      axis: night ? "#8ecbc0" : "#1e4b43",
      curve1: night ? "#34d399" : "#059669",
      curve2: night ? "#38bdf8" : "#0284c7",
      amber: night ? "#fbbf24" : "#d97706",
      rose: night ? "#fb7185" : "#e11d48",
      ink: night ? "#ebfff9" : "#0f2922",
      muted: night ? "#9fd1c7" : "#3c5f56",
      card: night ? "#122e31" : "#ffffff"
    };
  }

  function buildCoordDefs(c) {
    return `<defs>
      <marker id="axisArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="${c.axis}"></path>
      </marker>
    </defs>`;
  }

  function drawAxes(cfg, c) {
    const { xMin, xMax, yMin, yMax, padL, padR, padT, padB, W, H, xStep, yStep, xLabel, yLabel } = cfg;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
    let out = buildCoordDefs(c);

    for (let gx = Math.ceil(xMin / xStep) * xStep; gx <= xMax + 1e-9; gx += xStep) {
      const rx = px(gx);
      out += `<line x1="${rx}" y1="${padT}" x2="${rx}" y2="${H - padB}" stroke="${c.grid}" stroke-width="1"/>`;
    }
    for (let gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax + 1e-9; gy += yStep) {
      const ry = py(gy);
      out += `<line x1="${padL}" y1="${ry}" x2="${W - padR}" y2="${ry}" stroke="${c.grid}" stroke-width="1"/>`;
    }

    const ox = px(0);
    const oy = py(0);

    // Çift yönlü oklar
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>`;

    // Eksen isimleri ve orijin O
    out += `<text x="${W - padR + 12}" y="${oy + 5}" fill="${c.axis}" font-size="14" font-weight="800">${xLabel || "x"}</text>`;
    out += `<text x="${ox + 10}" y="${padT + 4}" fill="${c.axis}" font-size="14" font-weight="800">${yLabel || "y"}</text>`;
    out += `<text x="${ox - 15}" y="${oy + 17}" fill="${c.axis}" font-size="14" font-weight="900">O</text>`;

    // İşaretçiler (gerçek eksi işareti)
    for (let gx = Math.ceil(xMin / xStep) * xStep; gx <= xMax + 1e-9; gx += xStep) {
      if (Math.abs(gx) < 1e-9) continue;
      if (gx <= xMin + 0.05 || gx >= xMax - 0.05) continue;
      const rx = px(gx);
      out += `<line x1="${rx}" y1="${oy - 4}" x2="${rx}" y2="${oy + 4}" stroke="${c.axis}" stroke-width="1.5"/>`;
      const lbl = gx < 0 ? "−" + Math.abs(gx) : String(gx);
      out += `<text x="${rx}" y="${oy + 18}" text-anchor="middle" fill="${c.muted}" font-size="12" font-weight="700">${lbl}</text>`;
    }
    for (let gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax + 1e-9; gy += yStep) {
      if (Math.abs(gy) < 1e-9) continue;
      if (gy <= yMin + 0.05 || gy >= yMax - 0.05) continue;
      const ry = py(gy);
      out += `<line x1="${ox - 4}" y1="${ry}" x2="${ox + 4}" y2="${ry}" stroke="${c.axis}" stroke-width="1.5"/>`;
      const lbl = gy < 0 ? "−" + Math.abs(gy) : String(gy);
      out += `<text x="${ox - 9}" y="${ry + 4}" text-anchor="end" fill="${c.muted}" font-size="12" font-weight="700">${lbl}</text>`;
    }

    return { out, px, py };
  }

  /* ===================== AŞAMA 1: TERSİNE OKUMA ===================== */
  function renderStage1Visual() {
    const c = getThemeColors();
    const isGrowth = state.s1Model === "growth";
    const cfg = isGrowth
      ? { xMin: -1.5, xMax: 5.5, yMin: -2, yMax: 18, padL: 52, padR: 34, padT: 26, padB: 36, W: 640, H: 420, xStep: 1, yStep: 2, xLabel: "x", yLabel: "y" }
      : { xMin: -1.5, xMax: 5.5, yMin: -2, yMax: 18, padL: 52, padR: 34, padT: 26, padB: 36, W: 640, H: 420, xStep: 1, yStep: 2, xLabel: "x", yLabel: "y" };
    const { out: baseSvg, px, py } = drawAxes(cfg, c);
    let svg = baseSvg;

    // Eğri: büyüme y = 2^x, bozunma y = 16 * (1/2)^x
    let d = "";
    for (let i = 0; i <= 220; i++) {
      const x = cfg.xMin + (i / 220) * (cfg.xMax - cfg.xMin);
      const y = isGrowth ? Math.pow(2, x) : 16 * Math.pow(0.5, x);
      if (y > cfg.yMax + 0.4 || y < cfg.yMin) continue;
      d += (d ? " L " : "M ") + px(x).toFixed(1) + " " + py(y).toFixed(1);
    }
    svg += `<path d="${d}" fill="none" stroke="${c.curve1}" stroke-width="3.2" stroke-linecap="round"/>`;

    // Hedef y değerinden tersine x bulma
    const targetY = state.s1TargetY;
    const foundX = isGrowth ? Math.log2(targetY) : Math.log2(16 / targetY);
    const isExact = Math.abs(foundX - Math.round(foundX)) < 1e-6;
    const eqSign = isExact ? "=" : "≈";

    const tx = px(foundX);
    const ty = py(targetY);
    const ox = px(0);
    const oy = py(0);

    // Yatay ışın (y'den eğriye) ve düşey iniş (eğriden x'e)
    svg += `<line x1="${ox}" y1="${ty}" x2="${tx}" y2="${ty}" stroke="${c.amber}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    svg += `<line x1="${tx}" y1="${ty}" x2="${tx}" y2="${oy}" stroke="${c.curve2}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    svg += `<circle cx="${ox}" cy="${ty}" r="5.5" fill="${c.amber}"/>`;
    svg += `<circle cx="${tx}" cy="${ty}" r="6.5" fill="${c.curve1}" stroke="#ffffff" stroke-width="2"/>`;
    svg += `<circle cx="${tx}" cy="${oy}" r="6" fill="${c.curve2}"/>`;

    svg += `<rect x="${Math.min(tx + 10, 445)}" y="${Math.max(ty - 34, 24)}" width="178" height="28" rx="8" fill="${c.card}" stroke="${c.curve2}" stroke-width="1.5"/>`;
    svg += `<text x="${Math.min(tx + 18, 453)}" y="${Math.max(ty - 16, 42)}" fill="${c.ink}" font-size="12.5" font-weight="800">y = ${targetY}  →  x ${eqSign} ${fmtTr(foundX, 2)}</text>`;

    els.svg.innerHTML = svg;

    if (isGrowth) {
      els.formulaLive.innerHTML = `\\(\\mathrm{y} = 2^{\\mathrm{x}} \\iff \\mathrm{x} = \\mathrm{log}_{2}(${targetY}) ${eqSign} ${fmtTr(foundX, 2)}\\)`;
    } else {
      els.formulaLive.innerHTML = `\\(\\mathrm{y} = 16 \\cdot (\\tfrac{1}{2})^{\\mathrm{x}} \\iff \\mathrm{x} = \\mathrm{log}_{2}(\\tfrac{16}{${targetY}}) ${eqSign} ${fmtTr(foundX, 2)}\\)`;
    }
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        <button type="button" class="chip-btn ${isGrowth ? "active" : ""}" id="btnS1Growth">Bakteri Üremesi: y = 2ˣ</button>
        <button type="button" class="chip-btn ${!isGrowth ? "active" : ""}" id="btnS1Decay">Karbon-14 Bozunması</button>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Hedef Miktar y:</span>
        <input type="range" id="s1Range" min="1" max="16" step="1" value="${targetY}">
        <span class="ctrl-val">${targetY}</span>
      </div>
    `;

    document.getElementById("btnS1Growth").onclick = () => {
      playClick();
      state.s1Model = "growth";
      renderStage1Visual();
    };
    document.getElementById("btnS1Decay").onclick = () => {
      playClick();
      state.s1Model = "decay";
      renderStage1Visual();
    };
    document.getElementById("s1Range").oninput = e => {
      state.s1TargetY = Number(e.target.value);
      renderStage1Visual();
    };
  }

  function renderStage1Task() {
    const opts = [
      { id: "a", text: "Üstel fonksiyonda bilinen çıktı değerinden girdi olan zamanı doğrudan bulmak için ters işlem olan logaritmik fonksiyona ihtiyaç duyulur.", ok: true },
      { id: "b", text: "Üstel fonksiyonun değeri her zaman negatif olabileceği için logaritma yalnız negatif çıktıları ölçer.", ok: false },
      { id: "c", text: "Miktar her adımda sabit bir sayı kadar arttığı için zaman basit bir çıkarma işlemiyle bulunur.", ok: false }
    ];
    els.taskHost.innerHTML = `
      <h2 class="task-title">1. Hedef Miktardan Zamanı Tersine Okuma</h2>
      <p class="task-desc">Üstel bir modelde süre verildiğinde miktarı hesaplamak kolaydır. Peki laboratuvarda elimizde yalnızca ölçülen miktar varsa geçen süreyi nasıl buluruz?</p>
      <div class="info-banner">Sürgü ile farklı hedef miktarları seçiniz. Yatay kesikli çizginin eğriyi tek noktada kestiğine ve oradan tek bir zaman değerine indiğine dikkat ediniz.</div>
      <div class="opt-list" id="s1Opts">
        ${opts.map(o => `<button type="button" class="opt-btn ${state.s1Answered && o.ok ? "correct" : ""}" data-id="${o.id}">${o.text}</button>`).join("")}
      </div>
      <div id="s1Fb">${state.s1Answered ? `<div class="feedback-box ok">Doğru çıkarım. Üstel fonksiyon bire bir olduğu için her pozitif hedef miktarı tek bir zaman değerine karşılık gelir; bu ters eşlemeyi logaritmik fonksiyon verir.</div>` : ""}</div>
    `;
    document.querySelectorAll("#s1Opts .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const chosen = opts.find(o => o.id === btn.dataset.id);
        const fb = document.getElementById("s1Fb");
        if (chosen.ok) {
          playOk();
          state.s1Answered = true;
          state.s1Correct = true;
          state.completedSteps[0] = true;
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-box ok">Doğru çıkarım. Üstel fonksiyon bire bir olduğu için her pozitif hedef miktarı tek bir zaman değerine karşılık gelir; bu ters eşlemeyi logaritmik fonksiyon verir.</div>`;
          updateChrome();
        } else {
          playErr();
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-box err">Grafiği tekrar inceleyiniz. Üstel eğri daima pozitif değerler alır ve her adımda sabit bir katla çarpılır; bu yüzden ters işlem logaritmadır.</div>`;
        }
      };
    });
  }

  /* ===================== AŞAMA 2: DÖRT BİLİMSEL ÖLÇEK ===================== */
  const SCALES = {
    ph: {
      name: "pH Ölçeği",
      formula: k => `\\(\\mathrm{pH} = -\\mathrm{log}_{10}(10^{-${k}}) = ${k}\\)`,
      inputLabel: k => `H⁺ Derişimi = 10⁻${toSup(k)} mol/L`,
      outputVal: k => k,
      unit: "pH",
      min: 1, max: 14,
      rows: [
        ["10⁻¹", "1", "Güçlü asit"],
        ["10⁻³", "3", "Sirke / Limon"],
        ["10⁻⁷", "7", "Saf su — nötr"],
        ["10⁻¹⁰", "10", "Bazik çözelti"]
      ],
      note: "Derişim 10 kat azaldığında pH değeri her seferinde tam 1 birim artar."
    },
    db: {
      name: "Ses Şiddeti",
      formula: k => `\\(\\mathrm{L} = 10 \\cdot \\mathrm{log}_{10}(10^{${k}}) = ${k * 10}\\ \\mathrm{dB}\\)`,
      inputLabel: k => `Yoğunluk Oranı I/I₀ = 10${toSup(k)}`,
      outputVal: k => k * 10,
      unit: "dB",
      min: 1, max: 12,
      rows: [
        ["10²", "20 dB", "Fısıltı"],
        ["10⁶", "60 dB", "Normal konuşma"],
        ["10⁸", "80 dB", "Yoğun trafik"],
        ["10¹¹", "110 dB", "Konser hoparlörü"]
      ],
      note: "Ses yoğunluğu 10 kat arttığında ses düzeyi her seferinde tam 10 dB artar."
    },
    richter: {
      name: "Deprem Ölçeği",
      formula: k => `\\(\\mathrm{M} = \\mathrm{log}_{10}(10^{${k}}) = ${k}\\)`,
      inputLabel: k => `Genlik Oranı A/A₀ = 10${toSup(k)}`,
      outputVal: k => k,
      unit: "M",
      min: 1, max: 9,
      rows: [
        ["10³", "3", "Hafif sarsıntı"],
        ["10⁵", "5", "Orta şiddetli"],
        ["10⁶", "6", "10 kat büyük genlik"],
        ["10⁷", "7", "100 kat büyük genlik"]
      ],
      note: "Deprem büyüklüğü 1 birim arttığında sismograf genliği 10 katına çıkar."
    },
    drug: {
      name: "İlaç Yarılanma",
      formula: k => `\\(\\mathrm{t} = 4 \\cdot \\mathrm{log}_{1/2}((\\tfrac{1}{2})^{${k}}) = ${k * 4}\\ \\mathrm{saat}\\)`,
      inputLabel: k => `Kalan Doz Oranı = 1 / ${Math.pow(2, k)}`,
      outputVal: k => k * 4,
      unit: "saat",
      min: 1, max: 6,
      rows: [
        ["1/2", "4 saat", "1 yarılanma"],
        ["1/4", "8 saat", "2 yarılanma"],
        ["1/8", "12 saat", "3 yarılanma"],
        ["1/16", "16 saat", "4 yarılanma"]
      ],
      note: "Kandaki ilaç miktarı her yarıya indiğinde geçen süre sabit 4 saat artar."
    }
  };

  function toSup(n) {
    const map = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
    return String(n).split("").map(ch => map[ch] || ch).join("");
  }

  function renderStage2Visual() {
    const c = getThemeColors();
    const sc = SCALES[state.s2Scale];
    const k = Math.max(sc.min, Math.min(sc.max, state.s2Exp));
    state.s2Exp = k;
    const val = sc.outputVal(k);
    const pct = (k - sc.min) / (sc.max - sc.min);

    let svg = "";
    // Üst bilgi başlığı
    svg += `<rect x="24" y="20" width="592" height="58" rx="14" fill="${c.card}" stroke="${c.curve1}" stroke-width="1.8"/>`;
    svg += `<text x="42" y="45" fill="${c.curve1}" font-size="14" font-weight="900">${sc.name}</text>`;
    svg += `<text x="42" y="66" fill="${c.ink}" font-size="13" font-weight="700">${sc.inputLabel(k)}</text>`;
    svg += `<rect x="465" y="30" width="136" height="38" rx="10" fill="${c.curve1}"/>`;
    svg += `<text x="533" y="54" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="900">${val} ${sc.unit}</text>`;

    // Canlı ölçek çubuğu
    svg += `<text x="30" y="114" fill="${c.muted}" font-size="13" font-weight="800">Logaritmik Ölçek Göstergesi — Eşit Aralıklı Adımlar</text>`;
    svg += `<rect x="30" y="128" width="580" height="30" rx="15" fill="${c.grid}"/>`;
    const barW = Math.max(24, pct * 580);
    svg += `<rect x="30" y="128" width="${barW}" height="30" rx="15" fill="${c.curve1}"/>`;
    svg += `<circle cx="${30 + barW}" cy="143" r="11" fill="${c.amber}" stroke="#ffffff" stroke-width="2.5"/>`;

    // İşaret noktaları
    const steps = sc.max - sc.min;
    for (let i = sc.min; i <= sc.max; i++) {
      const tx = 30 + ((i - sc.min) / steps) * 580;
      svg += `<line x1="${tx}" y1="162" x2="${tx}" y2="170" stroke="${c.axis}" stroke-width="1.5"/>`;
      if (steps <= 9 || i % 2 === 1 || i === sc.max) {
        svg += `<text x="${tx}" y="186" text-anchor="middle" fill="${c.muted}" font-size="11.5" font-weight="700">${sc.outputVal(i)}</text>`;
      }
    }

    // Alt kısım: Çarpımsal büyüme → Toplamsal adım şeması
    svg += `<rect x="24" y="212" width="592" height="184" rx="14" fill="${c.card}" stroke="${c.grid}" stroke-width="1.6"/>`;
    svg += `<text x="42" y="240" fill="${c.curve2}" font-size="13.5" font-weight="900">Çarpımsal Girdi  →  Toplamsal Logaritma Çıktısı</text>`;

    const baseFactor = state.s2Scale === "drug" ? "× 1/2" : state.s2Scale === "ph" ? "× 10⁻¹" : "× 10";
    const stepAdd = state.s2Scale === "db" ? "+10 dB" : state.s2Scale === "drug" ? "+4 saat" : "+1 birim";

    for (let idx = 0; idx < 4; idx++) {
      const xBox = 44 + idx * 142;
      const active = idx === Math.min(3, Math.floor(pct * 3.5));
      svg += `<rect x="${xBox}" y="262" width="118" height="44" rx="10" fill="${active ? c.curve2 : c.grid}" opacity="${active ? "0.95" : "0.55"}"/>`;
      svg += `<text x="${xBox + 59}" y="289" text-anchor="middle" fill="${active ? "#ffffff" : c.ink}" font-size="13" font-weight="800">${sc.rows[idx][0]}</text>`;
      svg += `<rect x="${xBox}" y="334" width="118" height="40" rx="10" fill="${active ? c.curve1 : c.grid}" opacity="${active ? "0.95" : "0.55"}"/>`;
      svg += `<text x="${xBox + 59}" y="359" text-anchor="middle" fill="${active ? "#ffffff" : c.ink}" font-size="13" font-weight="800">${sc.rows[idx][1]}</text>`;
      svg += `<line x1="${xBox + 59}" y1="308" x2="${xBox + 59}" y2="331" stroke="${c.amber}" stroke-width="2"/>`;
      if (idx < 3) {
        svg += `<text x="${xBox + 130}" y="287" text-anchor="middle" fill="${c.amber}" font-size="11" font-weight="900">${baseFactor}</text>`;
        svg += `<text x="${xBox + 130}" y="357" text-anchor="middle" fill="${c.curve1}" font-size="11" font-weight="900">${stepAdd}</text>`;
      }
    }

    els.svg.innerHTML = svg;
    els.formulaLive.innerHTML = sc.formula(k);
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        ${Object.keys(SCALES).map(key => `<button type="button" class="chip-btn ${state.s2Scale === key ? "active" : ""}" data-sc="${key}">${SCALES[key].name}</button>`).join("")}
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Kuvvet Adımı:</span>
        <input type="range" id="s2Range" min="${sc.min}" max="${sc.max}" step="1" value="${k}">
        <span class="ctrl-val">${k}</span>
      </div>
    `;

    document.querySelectorAll("[data-sc]").forEach(btn => {
      btn.onclick = () => {
        playClick();
        state.s2Scale = btn.dataset.sc;
        state.s2Visited[state.s2Scale] = true;
        state.s2Exp = Math.min(SCALES[state.s2Scale].max, Math.max(SCALES[state.s2Scale].min, 3));
        renderStage2Visual();
        renderStage2Task();
      };
    });
    document.getElementById("s2Range").oninput = e => {
      state.s2Exp = Number(e.target.value);
      renderStage2Visual();
    };
  }

  function renderStage2Task() {
    const sc = SCALES[state.s2Scale];
    const visitedCount = Object.values(state.s2Visited).filter(Boolean).length;
    const opts = [
      { id: "a", text: "Girdi sabit bir katla çarpıldığında logaritmik çıktı her seferinde sabit bir miktar artar veya azalır.", ok: true },
      { id: "b", text: "Girdi 10 katına çıktığında logaritmik çıktı da 10 katına çıkar.", ok: false },
      { id: "c", text: "Logaritmik ölçek yalnızca 1 ile 10 arasındaki küçük sayılar için tanımlıdır.", ok: false }
    ];

    els.taskHost.innerHTML = `
      <h2 class="task-title">2. Dört Ölçekte Ortak Örüntüyü Genelle</h2>
      <p class="task-desc">Üstteki ölçek düğmelerinden en az üç farklı bilimsel bağlamı inceleyiniz. İncelenen ölçek sayısı: <strong>${visitedCount} / 4</strong>.</p>
      <div class="info-banner">${sc.note}</div>
      <table class="mini-table">
        <thead><tr><th>Üstel Girdi</th><th>Logaritmik Çıktı</th><th>Gözlem</th></tr></thead>
        <tbody>
          ${sc.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
        </tbody>
      </table>
      <div class="opt-list" id="s2Opts">
        ${opts.map(o => `<button type="button" class="opt-btn ${state.s2Answered && o.ok ? "correct" : ""}" data-id="${o.id}">${o.text}</button>`).join("")}
      </div>
      <div id="s2Fb">${state.s2Answered ? `<div class="feedback-box ok">Genellemeniz doğrulandı. Tüm bu ölçeklerde çarpımsal büyüme veya yarılanma, logaritmik fonksiyonda eşit aralıklı toplamsal adımlara dönüşür.</div>` : ""}</div>
    `;

    document.querySelectorAll("#s2Opts .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const chosen = opts.find(o => o.id === btn.dataset.id);
        const fb = document.getElementById("s2Fb");
        if (chosen.ok) {
          playOk();
          state.s2Answered = true;
          state.s2Correct = true;
          state.completedSteps[1] = true;
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-box ok">Genellemeniz doğrulandı. Tüm bu ölçeklerde çarpımsal büyüme veya yarılanma, logaritmik fonksiyonda eşit aralıklı toplamsal adımlara dönüşür.</div>`;
          updateChrome();
        } else {
          playErr();
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-box err">Tablodaki ardışık satırları karşılaştırınız. Girdi 10 kat değişirken çıktı 10 kat değil, sabit bir adım kadar değişir.</div>`;
        }
      };
    });
  }

  /* ===================== AŞAMA 3: HATA AYIKLAMA VE KARŞI-ÖRNEK ===================== */
  const CLAIMS = [
    {
      title: "İddia 1 — Deprem Genliği Karşılaştırması",
      quote: "Richter ölçeğinde büyüklüğü 7 olan bir deprem, büyüklüğü 5 olan depremden 2 kat daha büyük genliğe sahiptir.",
      isTrue: false,
      formula: "\\(\\mathrm{M}_{2} - \\mathrm{M}_{1} = 7 - 5 = 2 \\implies \\frac{\\mathrm{A}_{2}}{\\mathrm{A}_{1}} = 10^{2} = 100\\)",
      okMsg: "Doğru yakaladınız. Ölçek logaritmik olduğu için 2 birimlik fark 2 kat değil, 10² = 100 kat daha büyük genlik anlamına gelir.",
      errMsg: "Tekrar düşününüz. Deprem ölçeği 10 tabanlı logaritmadır; 2 birimlik artış genliği 10² = 100 kat büyütür.",
      barA: 10, barB: 100, lblA: "M = 5  (10⁵)", lblB: "M = 7  (10⁷ = 100 kat)"
    },
    {
      title: "İddia 2 — pH ve Asitlik Oranı",
      quote: "pH değeri 3 olan çözeltinin hidrojen iyonu derişimi, pH değeri 5 olan çözeltininkinin 100 katıdır.",
      isTrue: true,
      formula: "\\(\\frac{10^{-3}}{10^{-5}} = 10^{2} = 100\\)",
      okMsg: "Doğru değerlendirme. pH değerinin 2 birim küçülmesi derişimin 10² = 100 kat artması demektir.",
      errMsg: "Üstel ifadeyi kontrol ediniz: 10⁻³ sayısı 10⁻⁵ sayısının tam 100 katıdır; dolayısıyla iddia doğrudur.",
      barA: 100, barB: 10, lblA: "pH = 3  (10⁻³)", lblB: "pH = 5  (10⁻⁵)"
    },
    {
      title: "İddia 3 — Logaritmanın Tanım Kümesi",
      quote: "Üstel fonksiyon sıfır ve negatif değerler de alabildiği için log₂(0) ve log₂(−4) değerleri gerçek sayıdır.",
      isTrue: false,
      formula: "\\(2^{\\mathrm{x}} > 0 \\implies \\mathrm{log}_{2}(\\mathrm{x})\\ \\text{yalnız}\\ \\mathrm{x} > 0\\ \\text{için tanımlıdır}\\)",
      okMsg: "Doğru tespit. 2ˣ ifadesi her gerçek x için daima pozitiftir. Hiçbir gerçek x değeri 2ˣ = 0 veya 2ˣ = −4 yapamaz; bu nedenle logaritma yalnızca pozitif gerçek sayılarda tanımlıdır.",
      errMsg: "Karşı-örnek kontrolü yapınız: 2ˣ = 0 eşitliğini sağlayan bir gerçek sayı var mıdır? Yoktur, çünkü üstel fonksiyonun görüntü kümesi pozitif gerçek sayılardır.",
      barA: 0, barB: 100, lblA: "x ≤ 0  (Tanımsız)", lblB: "x > 0  (Tanımlı Bölge)"
    }
  ];

  function renderStage3Visual() {
    const c = getThemeColors();
    const cl = CLAIMS[state.s3Index];
    let svg = "";

    svg += `<rect x="24" y="24" width="592" height="84" rx="14" fill="${c.card}" stroke="${c.amber}" stroke-width="1.8"/>`;
    svg += `<text x="42" y="50" fill="${c.amber}" font-size="14" font-weight="900">${cl.title}</text>`;
    svg += `<text x="42" y="76" fill="${c.ink}" font-size="13" font-weight="700">Sınama Paneli: Karşı-örnek ve oran görselleştirmesi</text>`;

    // Görsel karşılaştırma çubukları
    const y1 = 155, y2 = 245;
    svg += `<text x="42" y="${y1 - 10}" fill="${c.ink}" font-size="13.5" font-weight="800">${cl.lblA}</text>`;
    svg += `<rect x="42" y="${y1}" width="540" height="34" rx="10" fill="${c.grid}"/>`;
    if (cl.barA > 0) {
      svg += `<rect x="42" y="${y1}" width="${(cl.barA / 100) * 540}" height="34" rx="10" fill="${c.curve2}"/>`;
    } else {
      svg += `<text x="312" y="${y1 + 22}" text-anchor="middle" fill="${c.rose}" font-size="13" font-weight="900">Gerçek sayı değeri yoktur</text>`;
    }

    svg += `<text x="42" y="${y2 - 10}" fill="${c.ink}" font-size="13.5" font-weight="800">${cl.lblB}</text>`;
    svg += `<rect x="42" y="${y2}" width="540" height="34" rx="10" fill="${c.grid}"/>`;
    svg += `<rect x="42" y="${y2}" width="${(cl.barB / 100) * 540}" height="34" rx="10" fill="${c.curve1}"/>`;

    // Durum göstergesi
    const solvedCount = state.s3Ok.filter(Boolean).length;
    svg += `<rect x="24" y="324" width="592" height="66" rx="14" fill="${c.card}" stroke="${c.curve1}" stroke-width="1.5"/>`;
    svg += `<text x="42" y="352" fill="${c.curve1}" font-size="14" font-weight="900">Doğrulama İlerlemesi: ${solvedCount} / 3 iddia incelendi</text>`;
    svg += `<text x="42" y="375" fill="${c.muted}" font-size="12.5" font-weight="700">Her iddiayı üstel ters ilişkiyle sınayıp doğru veya yanlış kararını veriniz.</text>`;

    els.svg.innerHTML = svg;
    els.formulaLive.innerHTML = cl.formula;
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        ${CLAIMS.map((item, idx) => `<button type="button" class="chip-btn ${state.s3Index === idx ? "active" : ""}" data-cl="${idx}">İddia ${idx + 1} ${state.s3Ok[idx] ? "✓" : ""}</button>`).join("")}
      </div>
    `;
    document.querySelectorAll("[data-cl]").forEach(btn => {
      btn.onclick = () => {
        playClick();
        state.s3Index = Number(btn.dataset.cl);
        renderStage3Visual();
        renderStage3Task();
      };
    });
  }

  function renderStage3Task() {
    const idx = state.s3Index;
    const cl = CLAIMS[idx];
    els.taskHost.innerHTML = `
      <h2 class="task-title">3. Genellemeni Sına ve Hatalı İddiayı Ayıkla</h2>
      <p class="task-desc">Aşağıdaki ifadeyi logaritmik ölçek ve tanım kümesi özelliklerine göre değerlendiriniz.</p>
      <div class="claim-card">
        <div class="claim-quote">“${cl.quote}”</div>
        <div class="claim-actions">
          <button type="button" class="btn-secondary" id="btnClaimTrue">Bu İddia Doğrudur</button>
          <button type="button" class="btn-secondary" id="btnClaimFalse">Bu İddia Hatalıdır</button>
        </div>
      </div>
      <div id="s3Fb">${state.s3Feedback[idx]}</div>
    `;

    const handle = userSaysTrue => {
      if (userSaysTrue === cl.isTrue) {
        playOk();
        state.s3Done[idx] = true;
        state.s3Ok[idx] = true;
        state.s3Feedback[idx] = `<div class="feedback-box ok">${cl.okMsg}</div>`;
        if (state.s3Ok.every(Boolean)) state.completedSteps[2] = true;
        renderStage3Visual();
        renderStage3Task();
        updateChrome();
      } else {
        playErr();
        state.s3Feedback[idx] = `<div class="feedback-box err">${cl.errMsg}</div>`;
        document.getElementById("s3Fb").innerHTML = state.s3Feedback[idx];
      }
    };

    document.getElementById("btnClaimTrue").onclick = () => handle(true);
    document.getElementById("btnClaimFalse").onclick = () => handle(false);
  }

  /* ===================== AŞAMA 4: ÖNERME EŞLEŞTİRME ===================== */
  const PAIRS = [
    { id: "p1", exp: "\\(10^{3} = 1000\\)", log: "\\(\\mathrm{log}_{10}(1000) = 3\\)", text: "10³ = 1000 ↔ log₁₀(1000) = 3" },
    { id: "p2", exp: "\\(2^{5} = 32\\)", log: "\\(\\mathrm{log}_{2}(32) = 5\\)", text: "2⁵ = 32 ↔ log₂(32) = 5" },
    { id: "p3", exp: "\\((\\tfrac{1}{2})^{4} = \\tfrac{1}{16}\\)", log: "\\(\\mathrm{log}_{1/2}(\\tfrac{1}{16}) = 4\\)", text: "(1/2)⁴ = 1/16 ↔ log_(1/2)(1/16) = 4" },
    { id: "p4", exp: "\\(3^{0} = 1\\)", log: "\\(\\mathrm{log}_{3}(1) = 0\\)", text: "3⁰ = 1 ↔ log₃(1) = 0" }
  ];
  const RIGHT_ORDER = ["p3", "p1", "p4", "p2"];

  function renderStage4Visual() {
    const c = getThemeColors();
    const matchedCount = Object.keys(state.s4Matched).length;

    let svg = "";
    svg += `<rect x="24" y="24" width="592" height="106" rx="16" fill="${c.card}" stroke="${c.curve1}" stroke-width="1.8"/>`;
    svg += `<text x="320" y="56" text-anchor="middle" fill="${c.curve1}" font-size="16" font-weight="900">Üstel Fonksiyon ↔ Logaritmik Ters Fonksiyon</text>`;
    svg += `<text x="320" y="86" text-anchor="middle" fill="${c.ink}" font-size="15" font-weight="800">a > 0 ,  a ≠ 1  ve  y > 0  için:    y = aˣ   ⟺   x = logₐ(y)</text>`;
    svg += `<text x="320" y="112" text-anchor="middle" fill="${c.muted}" font-size="12.5" font-weight="700">Üstel ifadedeki taban korunur; sonuç logaritmanın girdisi, üs ise çıktısı olur.</text>`;

    // Eşleşen kartların canlı görsel panosu
    PAIRS.forEach((p, i) => {
      const y = 152 + i * 62;
      const done = Boolean(state.s4Matched[p.id]);
      svg += `<rect x="40" y="${y}" width="560" height="48" rx="12" fill="${done ? c.curve1 : c.card}" opacity="${done ? "0.18" : "1"}" stroke="${done ? c.curve1 : c.grid}" stroke-width="1.6"/>`;
      svg += `<text x="64" y="${y + 29}" fill="${done ? c.curve1 : c.muted}" font-size="14" font-weight="800">${done ? "✓  " + p.text : "Eşleştirme " + (i + 1) + " bekleniyor..."}</text>`;
    });

    els.svg.innerHTML = svg;
    els.formulaLive.innerHTML = `\\(\\mathrm{Eşleşen:}\\ ${matchedCount} / 4\\)`;
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        <span class="ctrl-label">Kural: Önce soldan bir üstel eşitlik, sonra sağdan eşdeğer logaritmik önermeyi seçiniz.</span>
      </div>
    `;
  }

  function renderStage4Task() {
    els.taskHost.innerHTML = `
      <h2 class="task-title">4. Üstel ve Logaritmik Önermeleri Eşleştir</h2>
      <p class="task-desc">Her üstel önermenin ters logaritmik karşılığını eşleştirerek genel kuralı pekiştiriniz.</p>
      <div class="match-grid">
        <div class="match-col">
          <div class="match-col-title">Üstel Önerme</div>
          ${PAIRS.map(p => {
            const matched = Boolean(state.s4Matched[p.id]);
            const sel = state.s4SelectedLeft === p.id;
            return `<button type="button" class="match-item ${matched ? "matched" : sel ? "selected" : ""}" data-left="${p.id}" ${matched ? "disabled" : ""}>${p.exp}</button>`;
          }).join("")}
        </div>
        <div class="match-col">
          <div class="match-col-title">Logaritmik Önerme</div>
          ${RIGHT_ORDER.map(id => {
            const p = PAIRS.find(x => x.id === id);
            const matched = Boolean(state.s4Matched[p.id]);
            return `<button type="button" class="match-item ${matched ? "matched" : ""}" data-right="${p.id}" ${matched ? "disabled" : ""}>${p.log}</button>`;
          }).join("")}
        </div>
      </div>
      <div id="s4Fb">${state.s4Feedback}</div>
    `;
    typeset(els.taskHost);

    document.querySelectorAll("[data-left]").forEach(btn => {
      btn.onclick = () => {
        playClick();
        state.s4SelectedLeft = btn.dataset.left;
        renderStage4Task();
      };
    });

    document.querySelectorAll("[data-right]").forEach(btn => {
      btn.onclick = () => {
        if (!state.s4SelectedLeft) {
          state.s4Feedback = `<div class="feedback-box info">Önce sol sütundan bir üstel eşitlik seçiniz.</div>`;
          renderStage4Task();
          return;
        }
        if (btn.dataset.right === state.s4SelectedLeft) {
          playOk();
          state.s4Matched[state.s4SelectedLeft] = true;
          state.s4SelectedLeft = null;
          state.s4Feedback = `<div class="feedback-box ok">Doğru eşleştirme. Taban korundu, sonuç ile üs yer değiştirdi.</div>`;
          if (Object.keys(state.s4Matched).length === PAIRS.length) {
            state.completedSteps[3] = true;
            state.s4Feedback = `<div class="feedback-box ok">Tüm önermeler eşleşti. Logaritmik fonksiyonun üstel fonksiyonun tersi olduğunu tüm örneklerde doğruladınız.</div>`;
          }
          renderStage4Visual();
          renderStage4Task();
          updateChrome();
        } else {
          playErr();
          state.s4Feedback = `<div class="feedback-box err">Bu çift eşleşmiyor. Tabanın aynı kalmasına ve üssün logaritma sonucuna dönüşmesine dikkat ediniz.</div>`;
          renderStage4Task();
        }
      };
    });
  }

  /* ===================== AŞAMA 5: KULLANIŞLILIK KARARI ===================== */
  function renderStage5Visual() {
    const c = getThemeColors();
    const vals = [1, 10, 1000, 100000, 10000000];
    const labels = ["1", "10", "10³", "10⁵", "10⁷"];

    let svg = "";
    // Üst: Doğrusal cetvel
    svg += `<rect x="24" y="24" width="592" height="172" rx="14" fill="${c.card}" stroke="${c.rose}" stroke-width="1.6"/>`;
    svg += `<text x="42" y="52" fill="${c.rose}" font-size="14" font-weight="900">Doğrusal Cetvel: 1 ile 10⁷ arasındaki veriler tek uca sıkışır</text>`;
    svg += `<line x1="56" y1="126" x2="584" y2="126" stroke="${c.axis}" stroke-width="2.4"/>`;
    vals.forEach((v, i) => {
      const x = 56 + (v / 10000000) * 528;
      svg += `<circle cx="${x}" cy="126" r="6.5" fill="${c.rose}"/>`;
      if (i === 0) {
        svg += `<text x="${x + 4}" y="102" fill="${c.ink}" font-size="11.5" font-weight="800">1, 10, 10³, 10⁵ üst üste biner</text>`;
      } else if (i === 4) {
        svg += `<text x="${x - 6}" y="156" text-anchor="end" fill="${c.ink}" font-size="12" font-weight="800">10⁷</text>`;
      }
    });

    // Alt: Logaritmik cetvel
    svg += `<rect x="24" y="218" width="592" height="176" rx="14" fill="${c.card}" stroke="${c.curve1}" stroke-width="1.8"/>`;
    svg += `<text x="42" y="246" fill="${c.curve1}" font-size="14" font-weight="900">Logaritmik Cetvel: log₁₀(x) tüm mertebeleri okunaklı ayırır</text>`;
    svg += `<line x1="56" y1="322" x2="584" y2="322" stroke="${c.axis}" stroke-width="2.4"/>`;
    vals.forEach((v, i) => {
      const lv = Math.log10(v);
      const x = 56 + (lv / 7) * 528;
      svg += `<circle cx="${x}" cy="322" r="7" fill="${c.curve1}" stroke="#ffffff" stroke-width="2"/>`;
      svg += `<text x="${x}" y="300" text-anchor="middle" fill="${c.ink}" font-size="12.5" font-weight="800">${labels[i]}</text>`;
      svg += `<text x="${x}" y="352" text-anchor="middle" fill="${c.curve2}" font-size="12" font-weight="800">log = ${lv}</text>`;
    });

    els.svg.innerHTML = svg;
    els.formulaLive.innerHTML = `\\(\\mathrm{log}_{10}(10^{7}) - \\mathrm{log}_{10}(1) = 7\\)`;
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        <span class="ctrl-label">Karşılaştırma: Çok geniş aralıklı bilimsel verilerde logaritmik ölçek her basamağı görünür kılar.</span>
      </div>
    `;
  }

  function renderStage5Task() {
    const opts = [
      { id: "a", text: "Veriler 10 kat, 1000 kat, milyon kat gibi çok geniş aralıklara yayıldığında logaritmik ölçek; dar ve eşit aralıklı günlük ölçümlerde doğrusal ölçek daha kullanışlıdır.", ok: true },
      { id: "b", text: "Logaritmik ölçek her türlü günlük ölçümde doğrusal cetvelin yerini tamamen almalıdır.", ok: false },
      { id: "c", text: "Doğrusal cetvel milyon kat değişen deprem ve ses verilerini ayırt etmek için daha uygundur.", ok: false }
    ];

    els.taskHost.innerHTML = `
      <h2 class="task-title">5. Gerçek Yaşamda Kullanışlılık Kararı</h2>
      <p class="task-desc">Sol taraftaki doğrusal ve logaritmik cetvelleri karşılaştırarak hangi durumda hangi ölçeğin daha kullanışlı olduğuna karar veriniz.</p>
      <div class="opt-list" id="s5Opts">
        ${opts.map(o => `<button type="button" class="opt-btn ${state.s5Answered && o.ok ? "correct" : ""}" data-id="${o.id}">${o.text}</button>`).join("")}
      </div>
      <div id="s5Fb">${state.s5Answered ? `<div class="feedback-box ok">Yerinde karar. Logaritmik fonksiyon çok büyük ve çok küçük katları kompakt bir eksende karşılaştırmak için eşsiz bir araçtır.</div>` : ""}</div>
      <label class="ctrl-label" for="reflectInput">Kısa yansıtma notunuz:</label>
      <textarea class="reflect-input" id="reflectInput" placeholder="Bugün logaritmik ölçekle ilgili aklınızda kalan en önemli fikir nedir?">${state.s5Note}</textarea>
    `;

    document.getElementById("reflectInput").oninput = e => {
      state.s5Note = e.target.value;
    };

    document.querySelectorAll("#s5Opts .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const chosen = opts.find(o => o.id === btn.dataset.id);
        const fb = document.getElementById("s5Fb");
        if (chosen.ok) {
          playOk();
          state.s5Answered = true;
          state.s5Correct = true;
          state.completedSteps[4] = true;
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-box ok">Yerinde karar. Logaritmik fonksiyon çok büyük ve çok küçük katları kompakt bir eksende karşılaştırmak için eşsiz bir araçtır.</div>`;
          updateChrome();
        } else {
          playErr();
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-box err">Üstteki doğrusal cetvelde 1, 10, 10³ ve 10⁵ değerlerinin nasıl üst üste bindiğini inceleyip tekrar seçiniz.</div>`;
        }
      };
    });
  }

  /* ===================== GENEL YÖNETİM ===================== */
  const TRACE_LABELS = [
    "1. Tersine Okuma",
    "2. Örüntü Genelleme",
    "3. Hata Ayıklama",
    "4. Önerme Eşleştirme",
    "5. Kullanışlılık Kararı"
  ];

  function updateChrome() {
    els.stageBadge.textContent = `Aşama ${state.step + 1} / 5`;
    document.querySelectorAll(".step-pill").forEach((pill, i) => {
      pill.classList.toggle("active", i === state.step);
      pill.classList.toggle("done", state.completedSteps[i]);
    });
    els.traceChips.innerHTML = TRACE_LABELS.map((lbl, i) =>
      `<span class="trace-chip ${state.completedSteps[i] ? "" : "pending"}">${state.completedSteps[i] ? "✓ " : ""}${lbl}</span>`
    ).join("");
    els.btnPrev.disabled = state.step === 0;
    els.btnNext.textContent = state.step === 4 ? "Etkinliği Tamamla ✓" : "Sonraki Aşama →";
  }

  function renderStep() {
    updateChrome();
    if (state.step === 0) { renderStage1Visual(); renderStage1Task(); }
    else if (state.step === 1) { renderStage2Visual(); renderStage2Task(); }
    else if (state.step === 2) { renderStage3Visual(); renderStage3Task(); }
    else if (state.step === 3) { renderStage4Visual(); renderStage4Task(); }
    else { renderStage5Visual(); renderStage5Task(); }
  }

  function openSummary() {
    const doneCount = state.completedSteps.filter(Boolean).length;
    els.summaryLead.textContent = `5 keşif aşamasından ${doneCount} tanesini tamamladınız. Öğrenme iziniz aşağıda özetlenmiştir:`;
    els.summaryList.innerHTML = [
      `1. Tersine Okuma: ${state.completedSteps[0] ? "Tamamlandı" : "İncelenmedi"}`,
      `2. Dört Bilimsel Ölçek: ${state.completedSteps[1] ? "Tamamlandı" : "İncelenmedi"}`,
      `3. Hata Ayıklama: ${state.s3Ok.filter(Boolean).length} / 3 iddia doğrulandı`,
      `4. Önerme Eşleştirme: ${Object.keys(state.s4Matched).length} / 4 çift eşleştirildi`,
      `5. Kullanışlılık Kararı: ${state.completedSteps[4] ? "Tamamlandı" : "İncelenmedi"}`
    ].map(t => `<div class="summary-row">${t}</div>`).join("");
    els.summaryModal.hidden = false;
    document.getElementById("summaryTitle").focus();
  }

  document.querySelectorAll(".step-pill").forEach(pill => {
    pill.onclick = () => {
      playClick();
      state.step = Number(pill.dataset.step);
      renderStep();
    };
  });

  els.btnPrev.onclick = () => {
    if (state.step > 0) {
      playClick();
      state.step--;
      renderStep();
    }
  };

  els.btnNext.onclick = () => {
    playClick();
    if (state.step < 4) {
      state.step++;
      renderStep();
    } else {
      playOk();
      openSummary();
    }
    if (typeof sinyalYolla === "function") {
      sinyalYolla();
    }
  };

  els.btnSound.onclick = () => {
    state.sound = !state.sound;
    els.btnSound.textContent = state.sound ? "🔊" : "🔇";
    if (state.sound) playClick();
  };

  els.btnTheme.onclick = () => {
    state.theme = state.theme === "day" ? "night" : "day";
    document.documentElement.setAttribute("data-theme", state.theme);
    els.btnTheme.textContent = state.theme === "day" ? "🌙" : "☀";
    playClick();
    renderStep();
  };

  els.btnFullscreen.onclick = () => {
    playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen && document.exitFullscreen();
    }
  };

  els.btnHelp.onclick = () => {
    playClick();
    els.helpModal.hidden = false;
    document.getElementById("helpTitle").focus();
  };

  els.btnCloseHelp.onclick = () => {
    playClick();
    els.helpModal.hidden = true;
  };

  els.btnCloseSummary.onclick = () => {
    playClick();
    els.summaryModal.hidden = true;
  };

  els.btnRestart.onclick = () => {
    playClick();
    state.step = 0;
    els.summaryModal.hidden = true;
    renderStep();
  };

  renderStep();
})();
