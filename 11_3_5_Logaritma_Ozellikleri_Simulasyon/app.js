(function () {
  "use strict";

  const state = {
    mode: 0,
    sound: true,
    theme: "day",
    // Mod 1: Çarpım, Bölüm ve Kuvvet
    m1Rule: "mul", // mul, div, pow
    m1Base: 2,
    m1Param: 2, // u veya n
    m1X: 4,
    m1QuizOk: false,
    // Mod 2: Taban Değiştirme ve Simetri
    m2Base: 4,
    m2X: 4,
    m2ShowSym: true,
    m2QuizOk: false,
    // Mod 3: Hata Ayıklama ve Akustik Karar
    m3Case: 0,
    m3Fixed: [false, false, false],
    m3Fb: ["", "", ""],
    m3Machines: 4,
    m3Decided: false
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
  const playOk = () => { playTone(523.25, 0.11, "triangle"); setTimeout(() => playTone(659.25, 0.15, "triangle"), 85); };
  const playErr = () => playTone(230, 0.18, "sawtooth");
  const playClick = () => playTone(430, 0.06, "sine");

  function logBase(a, x) {
    return Math.log(x) / Math.log(a);
  }

  function isExactNum(v) {
    return Math.abs(v - Math.round(v * 2) / 2) < 1e-6;
  }

  function fmtVal(v, dec) {
    const fixed = Number(v).toFixed(dec === undefined ? 2 : dec).replace(/\.?0+$/, "");
    return fixed.replace("-", "−").replace(".", ",");
  }

  function baseTex(a) {
    if (Math.abs(a - 0.5) < 1e-6) return "\\tfrac{1}{2}";
    if (Math.abs(a - 0.25) < 1e-6) return "\\tfrac{1}{4}";
    if (Math.abs(a - 1 / 3) < 1e-6) return "\\tfrac{1}{3}";
    return String(a);
  }

  function typeset(el) {
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  const els = {
    svg: document.getElementById("simSvg"),
    modeBadge: document.getElementById("modeBadge"),
    formulaLive: document.getElementById("formulaLive"),
    controlStrip: document.getElementById("controlStrip"),
    panelHost: document.getElementById("panelHost"),
    btnResetMode: document.getElementById("btnResetMode"),
    btnComplete: document.getElementById("btnComplete"),
    btnSound: document.getElementById("btnSound"),
    btnTheme: document.getElementById("btnTheme"),
    btnFullscreen: document.getElementById("btnFullscreen"),
    btnHelp: document.getElementById("btnHelp"),
    helpModal: document.getElementById("helpModal"),
    btnCloseHelp: document.getElementById("btnCloseHelp"),
    doneModal: document.getElementById("doneModal"),
    doneLead: document.getElementById("doneLead"),
    doneList: document.getElementById("doneList"),
    btnCloseDone: document.getElementById("btnCloseDone")
  };

  function getColors() {
    const night = state.theme === "night";
    return {
      grid: night ? "#28315c" : "#dfe3f5",
      axis: night ? "#a8b4e8" : "#2b3261",
      ref: night ? "#818cf8" : "#4338ca",
      trans: night ? "#fb923c" : "#ea580c",
      sym: night ? "#c084fc" : "#7c3aed",
      ok: night ? "#4ade80" : "#059669",
      rose: night ? "#fb7185" : "#e11d48",
      ink: night ? "#eef2ff" : "#161b3a",
      muted: night ? "#aeb8e0" : "#4b5278",
      card: night ? "#1b2247" : "#ffffff"
    };
  }

  function drawAxes(cfg, c) {
    const { xMin, xMax, yMin, yMax, padL, padR, padT, padB, W, H, xStep, yStep, xLabel, yLabel } = cfg;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

    let out = `<defs>
      <marker id="axisArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="${c.axis}"></path>
      </marker>
    </defs>`;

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

    // Çift yönlü eksen okları
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>`;

    // Eksen isimleri ve orijin O
    out += `<text x="${W - padR + 12}" y="${oy + 5}" fill="${c.axis}" font-size="14" font-weight="800">${xLabel || "x"}</text>`;
    out += `<text x="${ox + 10}" y="${padT + 4}" fill="${c.axis}" font-size="14" font-weight="800">${yLabel || "y"}</text>`;
    out += `<text x="${ox - 15}" y="${oy + 17}" fill="${c.axis}" font-size="14" font-weight="900">O</text>`;

    for (let gx = Math.ceil(xMin / xStep) * xStep; gx <= xMax + 1e-9; gx += xStep) {
      if (Math.abs(gx) < 1e-9 || gx <= xMin + 0.05 || gx >= xMax - 0.05) continue;
      const rx = px(gx);
      out += `<line x1="${rx}" y1="${oy - 4}" x2="${rx}" y2="${oy + 4}" stroke="${c.axis}" stroke-width="1.5"/>`;
      const lbl = gx < 0 ? "−" + Math.abs(gx) : String(gx);
      out += `<text x="${rx}" y="${oy + 18}" text-anchor="middle" fill="${c.muted}" font-size="12" font-weight="700">${lbl}</text>`;
    }
    for (let gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax + 1e-9; gy += yStep) {
      if (Math.abs(gy) < 1e-9 || gy <= yMin + 0.05 || gy >= yMax - 0.05) continue;
      const ry = py(gy);
      out += `<line x1="${ox - 4}" y1="${ry}" x2="${ox + 4}" y2="${ry}" stroke="${c.axis}" stroke-width="1.5"/>`;
      const lbl = gy < 0 ? "−" + Math.abs(gy) : String(gy);
      out += `<text x="${ox - 9}" y="${ry + 4}" text-anchor="end" fill="${c.muted}" font-size="12" font-weight="700">${lbl}</text>`;
    }

    return { out, px, py };
  }

  function samplePath(fn, xStart, xEnd, yMin, yMax, px, py) {
    let d = "";
    const N = 260;
    for (let i = 0; i <= N; i++) {
      const x = xStart + (i / N) * (xEnd - xStart);
      if (x <= 0.02) continue;
      const y = fn(x);
      if (!Number.isFinite(y) || y < yMin - 0.3 || y > yMax + 0.3) continue;
      d += (d ? " L " : "M ") + px(x).toFixed(1) + " " + py(y).toFixed(1);
    }
    return d;
  }

  /* ===================== MOD 1: ÇARPIM, BÖLÜM VE KUVVET ===================== */
  function renderMode1() {
    const c = getColors();
    const a = state.m1Base;
    const p = state.m1Param;
    const x0 = state.m1X;
    const rule = state.m1Rule;

    const cfg = { xMin: -1, xMax: 10, yMin: -5, yMax: 6, padL: 48, padR: 34, padT: 24, padB: 32, W: 640, H: 420, xStep: 1, yStep: 1, xLabel: "x", yLabel: "y" };
    const { out: baseSvg, px, py } = drawAxes(cfg, c);
    let svg = baseSvg;

    const fRef = x => logBase(a, x);
    const fTrans = x => {
      if (rule === "mul") return logBase(a, p * x);
      if (rule === "div") return logBase(a, x / p);
      return logBase(a, Math.pow(x, p));
    };

    svg += `<path d="${samplePath(fRef, 0.04, 10, -5, 6, px, py)}" fill="none" stroke="${c.ref}" stroke-width="2.6" stroke-dasharray="7 5"/>`;
    svg += `<path d="${samplePath(fTrans, 0.04, 10, -5, 6, px, py)}" fill="none" stroke="${c.trans}" stroke-width="3.2" stroke-linecap="round"/>`;

    const yRef = fRef(x0);
    const yTr = fTrans(x0);
    const sx = px(x0);
    const syRef = py(yRef);
    const syTr = py(yTr);

    // Düşey dönüşüm fark çizgisi
    svg += `<line x1="${sx}" y1="${syRef}" x2="${sx}" y2="${syTr}" stroke="${c.ok}" stroke-width="3"/>`;
    svg += `<circle cx="${sx}" cy="${syRef}" r="5.5" fill="${c.ref}" stroke="#ffffff" stroke-width="2"/>`;
    svg += `<circle cx="${sx}" cy="${syTr}" r="6" fill="${c.trans}" stroke="#ffffff" stroke-width="2"/>`;

    // Lejant
    svg += `<rect x="430" y="16" width="194" height="54" rx="10" fill="${c.card}" stroke="${c.grid}" stroke-width="1.4"/>`;
    svg += `<line x1="442" y1="34" x2="468" y2="34" stroke="${c.ref}" stroke-width="2.6" stroke-dasharray="6 4"/>`;
    svg += `<text x="476" y="38" fill="${c.ink}" font-size="12" font-weight="800">Referans f(x)</text>`;
    svg += `<line x1="442" y1="54" x2="468" y2="54" stroke="${c.trans}" stroke-width="3.2"/>`;
    svg += `<text x="476" y="58" fill="${c.ink}" font-size="12" font-weight="800">Dönüştürülen g(x)</text>`;

    els.svg.innerHTML = svg;

    const bt = baseTex(a);
    if (rule === "mul") {
      els.formulaLive.innerHTML = `\\(\\mathrm{log}_{${bt}}(${p} \\cdot \\mathrm{x}) = \\mathrm{log}_{${bt}}(\\mathrm{x}) + \\mathrm{log}_{${bt}}(${p})\\)`;
    } else if (rule === "div") {
      els.formulaLive.innerHTML = `\\(\\mathrm{log}_{${bt}}(\\tfrac{\\mathrm{x}}{${p}}) = \\mathrm{log}_{${bt}}(\\mathrm{x}) - \\mathrm{log}_{${bt}}(${p})\\)`;
    } else {
      els.formulaLive.innerHTML = `\\(\\mathrm{log}_{${bt}}(\\mathrm{x}^{${p}}) = ${p} \\cdot \\mathrm{log}_{${bt}}(\\mathrm{x})\\)`;
    }
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        <button type="button" class="chip-btn ${rule === "mul" ? "active" : ""}" data-rule="mul">Çarpım</button>
        <button type="button" class="chip-btn ${rule === "div" ? "active" : ""}" data-rule="div">Bölüm</button>
        <button type="button" class="chip-btn ${rule === "pow" ? "active" : ""}" data-rule="pow">Kuvvet</button>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Taban a:</span>
        ${[{ v: 2, t: "2" }, { v: 3, t: "3" }, { v: 0.5, t: "1/2" }].map(b => `<button type="button" class="chip-btn ${Math.abs(a - b.v) < 1e-6 ? "active" : ""}" data-base="${b.v}">${b.t}</button>`).join("")}
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">${rule === "pow" ? "Üs n:" : "Katsayı u:"}</span>
        <input type="range" id="m1ParamRange" min="${rule === "pow" ? 2 : 2}" max="4" step="1" value="${p}">
        <span class="ctrl-val">${p}</span>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Nokta x₀:</span>
        <input type="range" id="m1XRange" min="1" max="8" step="1" value="${x0}">
        <span class="ctrl-val">${x0}</span>
      </div>
    `;

    document.querySelectorAll("[data-rule]").forEach(b => {
      b.onclick = () => { playClick(); state.m1Rule = b.dataset.rule; renderMode1(); };
    });
    document.querySelectorAll("[data-base]").forEach(b => {
      b.onclick = () => { playClick(); state.m1Base = Number(b.dataset.base); renderMode1(); };
    });
    document.getElementById("m1ParamRange").oninput = e => { state.m1Param = Number(e.target.value); renderMode1(); };
    document.getElementById("m1XRange").oninput = e => { state.m1X = Number(e.target.value); renderMode1(); };

    const eq1 = isExactNum(yRef) ? "=" : "≈";
    const eq2 = isExactNum(yTr) ? "=" : "≈";
    const trapLeft = logBase(a, x0 + p);
    const trapRight = logBase(a, x0) + logBase(a, p);
    const eqTL = isExactNum(trapLeft) ? "=" : "≈";
    const eqTR = isExactNum(trapRight) ? "=" : "≈";

    const trapSame = Math.abs(trapLeft - trapRight) < 1e-6;
    const trapMsg = trapSame
      ? `Özel Durum: x₀ = ${x0} ve u = ${p} için ${x0} + ${p} = ${x0} · ${p} olduğundan iki değer tesadüfen çakışır. Sürgüyü farklı bir noktaya kaydırarak eşit olmadıklarını görünüz.`
      : `Karşı-Örnek Kontrolü: log(${x0} + ${p}) ${eqTL} ${fmtVal(trapLeft)}, ancak log(${x0}) + log(${p}) ${eqTR} ${fmtVal(trapRight)}. Toplamın logaritması, logaritmalar toplamına eşit değildir.`;

    const opts = [
      { id: "a", text: "Çarpım ve bölüm kuralları grafiği düşeyde sabit bir değer kadar öteler; kuvvet kuralı ise ordinatları n katına ölçekler.", ok: true },
      { id: "b", text: "İçerideki çarpım katsayısı grafiği her zaman yatayda sağa öteler.", ok: false },
      { id: "c", text: "Toplamın logaritması her zaman logaritmaların toplamına eşittir.", ok: false }
    ];

    els.panelHost.innerHTML = `
      <h2 class="task-title">İşlem Özelliklerinin Grafiksel Karşılığı</h2>
      <p class="task-desc">Kesikli referans eğri ile dönüştürülmüş eğri arasındaki yeşil düşey segmentin uzunluğunu farklı noktalarda karşılaştırınız.</p>
      <div class="metric-grid">
        <div class="metric-box">
          <div class="metric-k">Referans f(${x0})</div>
          <div class="metric-v">f(${x0}) ${eq1} ${fmtVal(yRef)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-k">Dönüştürülen g(${x0})</div>
          <div class="metric-v">g(${x0}) ${eq2} ${fmtVal(yTr)}</div>
        </div>
      </div>
      <div class="trap-card">
        ${trapMsg}
      </div>
      <div class="opt-list" id="m1Opts">
        ${opts.map(o => `<button type="button" class="opt-btn ${state.m1QuizOk && o.ok ? "correct" : ""}" data-id="${o.id}">${o.text}</button>`).join("")}
      </div>
      <div id="m1Fb">${state.m1QuizOk ? `<div class="feedback-box ok">Doğru analiz. Çarpım ve bölüm kuralları düşey öteleme, kuvvet kuralı ise düşey ölçekleme üretir.</div>` : ""}</div>
    `;

    document.querySelectorAll("#m1Opts .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const chosen = opts.find(o => o.id === btn.dataset.id);
        const fb = document.getElementById("m1Fb");
        if (chosen.ok) {
          playOk();
          state.m1QuizOk = true;
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-box ok">Doğru analiz. Çarpım ve bölüm kuralları düşey öteleme, kuvvet kuralı ise düşey ölçekleme üretir.</div>`;
        } else {
          playErr();
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-box err">Yeşil düşey çubuğu ve yukarıdaki karşı-örnek kutusunu inceleyip tekrar deneyiniz.</div>`;
        }
      };
    });
  }

  /* ===================== MOD 2: TABAN DEĞİŞTİRME VE SİMETRİ ===================== */
  function renderMode2() {
    const c = getColors();
    const b = state.m2Base;
    const x0 = state.m2X;
    const cfg = { xMin: -1, xMax: 10, yMin: -4, yMax: 5, padL: 48, padR: 34, padT: 24, padB: 32, W: 640, H: 420, xStep: 1, yStep: 1, xLabel: "x", yLabel: "y" };
    const { out: baseSvg, px, py } = drawAxes(cfg, c);
    let svg = baseSvg;

    const f2 = x => logBase(2, x);
    const fb = x => logBase(b, x);
    const fsym = x => logBase(1 / b, x);

    svg += `<path d="${samplePath(f2, 0.04, 10, -4, 5, px, py)}" fill="none" stroke="${c.ref}" stroke-width="2.6" stroke-dasharray="7 5"/>`;
    svg += `<path d="${samplePath(fb, 0.04, 10, -4, 5, px, py)}" fill="none" stroke="${c.trans}" stroke-width="3.2"/>`;
    if (state.m2ShowSym) {
      svg += `<path d="${samplePath(fsym, 0.04, 10, -4, 5, px, py)}" fill="none" stroke="${c.sym}" stroke-width="2.8"/>`;
    }

    // Ortak nokta (1, 0)
    svg += `<circle cx="${px(1)}" cy="${py(0)}" r="6" fill="${c.ok}" stroke="#ffffff" stroke-width="2"/>`;
    svg += `<text x="${px(1) + 10}" y="${py(0) - 9}" fill="${c.ok}" font-size="12.5" font-weight="900">(1, 0)</text>`;

    // x0 noktasında oran ve simetri
    const y2 = f2(x0);
    const yb = fb(x0);
    const ysym = fsym(x0);
    svg += `<line x1="${px(x0)}" y1="${py(yb)}" x2="${px(x0)}" y2="${py(state.m2ShowSym ? ysym : y2)}" stroke="${c.ok}" stroke-width="2.2" stroke-dasharray="4 3"/>`;
    svg += `<circle cx="${px(x0)}" cy="${py(y2)}" r="5" fill="${c.ref}"/>`;
    svg += `<circle cx="${px(x0)}" cy="${py(yb)}" r="5.5" fill="${c.trans}"/>`;
    if (state.m2ShowSym) {
      svg += `<circle cx="${px(x0)}" cy="${py(ysym)}" r="5.5" fill="${c.sym}"/>`;
    }

    // Lejant
    svg += `<rect x="424" y="16" width="200" height="72" rx="10" fill="${c.card}" stroke="${c.grid}" stroke-width="1.4"/>`;
    svg += `<line x1="436" y1="34" x2="460" y2="34" stroke="${c.ref}" stroke-width="2.6" stroke-dasharray="6 4"/>`;
    svg += `<text x="468" y="38" fill="${c.ink}" font-size="12" font-weight="800">log₂(x)</text>`;
    svg += `<line x1="436" y1="53" x2="460" y2="53" stroke="${c.trans}" stroke-width="3.2"/>`;
    svg += `<text x="468" y="57" fill="${c.ink}" font-size="12" font-weight="800">log_b(x)</text>`;
    svg += `<line x1="436" y1="72" x2="460" y2="72" stroke="${c.sym}" stroke-width="2.8"/>`;
    svg += `<text x="468" y="76" fill="${c.ink}" font-size="12" font-weight="800">log_(1/b)(x) simetriği</text>`;

    els.svg.innerHTML = svg;

    const factor = 1 / logBase(2, b);
    const eqF = isExactNum(factor) ? "=" : "≈";
    els.formulaLive.innerHTML = `\\(\\mathrm{log}_{${baseTex(b)}}(\\mathrm{x}) = \\frac{\\mathrm{log}_{2}(\\mathrm{x})}{\\mathrm{log}_{2}(${baseTex(b)})} ${eqF} ${fmtVal(factor)} \\cdot \\mathrm{log}_{2}(\\mathrm{x})\\)`;
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        <span class="ctrl-label">Taban b:</span>
        ${[{ v: 3, t: "3" }, { v: 4, t: "4" }, { v: 8, t: "8" }, { v: 0.5, t: "1/2" }, { v: 0.25, t: "1/4" }].map(item =>
          `<button type="button" class="chip-btn ${Math.abs(b - item.v) < 1e-6 ? "active" : ""}" data-m2b="${item.v}">${item.t}</button>`
        ).join("")}
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Nokta x₀:</span>
        <input type="range" id="m2XRange" min="2" max="8" step="1" value="${x0}">
        <span class="ctrl-val">${x0}</span>
        <button type="button" class="chip-btn ${state.m2ShowSym ? "active" : ""}" id="btnToggleSym">1/b Simetriği</button>
      </div>
    `;

    document.querySelectorAll("[data-m2b]").forEach(btn => {
      btn.onclick = () => { playClick(); state.m2Base = Number(btn.dataset.m2b); renderMode2(); };
    });
    document.getElementById("m2XRange").oninput = e => { state.m2X = Number(e.target.value); renderMode2(); };
    document.getElementById("btnToggleSym").onclick = () => { playClick(); state.m2ShowSym = !state.m2ShowSym; renderMode2(); };

    const opts = [
      { id: "a", text: "b ve 1/b tabanlı logaritma eğrileri x eksenine göre simetriktir ve tüm referans eğriler (1, 0) noktasından geçer.", ok: true },
      { id: "b", text: "Taban büyüdükçe eğri x > 1 bölgesinde x ekseninden daha hızla uzaklaşır.", ok: false },
      { id: "c", text: "Taban değiştirme oranı her x değeri için farklı bir sayı verir.", ok: false }
    ];

    els.panelHost.innerHTML = `
      <h2 class="task-title">Taban Değiştirme ve Aile Simetrisi</h2>
      <p class="task-desc">Farklı taban değerlerini seçerek taban değiştirme katsayısının her pozitif x noktasında sabit kaldığını gözlemleyiniz.</p>
      <div class="metric-grid">
        <div class="metric-box">
          <div class="metric-k">Oran log_b(${x0}) / log₂(${x0})</div>
          <div class="metric-v">${eqF} ${fmtVal(factor)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-k">Simetri Kontrolü</div>
          <div class="metric-v">log_(1/b)(${x0}) = −log_b(${x0})</div>
        </div>
      </div>
      <div class="info-banner">Taban b > 1 iken fonksiyon artan, 0 < b < 1 iken azalandır. Tüm referans eğriler x = 1 noktasında ekseni keser.</div>
      <div class="opt-list" id="m2Opts">
        ${opts.map(o => `<button type="button" class="opt-btn ${state.m2QuizOk && o.ok ? "correct" : ""}" data-id="${o.id}">${o.text}</button>`).join("")}
      </div>
      <div id="m2Fb">${state.m2QuizOk ? `<div class="feedback-box ok">Doğru tespit. Taban değiştirme eğriyi sabit bir katsayıyla ölçekler; b ve 1/b eğrileri x eksenine göre simetriktir.</div>` : ""}</div>
    `;

    document.querySelectorAll("#m2Opts .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const chosen = opts.find(o => o.id === btn.dataset.id);
        const fb = document.getElementById("m2Fb");
        if (chosen.ok) {
          playOk();
          state.m2QuizOk = true;
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-box ok">Doğru tespit. Taban değiştirme eğriyi sabit bir katsayıyla ölçekler; b ve 1/b eğrileri x eksenine göre simetriktir.</div>`;
        } else {
          playErr();
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-box err">Grafikteki turuncu ve mor eğrilerin x eksenine göre konumunu ve (1, 0) ortak noktasını inceleyiniz.</div>`;
        }
      };
    });
  }

  /* ===================== MOD 3: HATA AYIKLAMA VE AKUSTİK KARAR ===================== */
  const CASES = [
    {
      title: "Çözüm 1 — Tanım Kümesi İhlali",
      steps: [
        "Adım 1: log₂(x − 3) = 2 eşitliğini üstel biçime çevirelim.",
        "Adım 2: x − 3 = 2² = 4 olduğundan x = 7 bulunur.",
        "Adım 3: x = 1 değeri de log₂(1 − 3) = log₂(−2) üzerinden ikinci köktür."
      ],
      wrongIdx: 2,
      explain: "Adım 3 hatalıdır. Logaritmanın içi negatif olamaz; x − 3 > 0 koşulu gereği x = 1 çözüm kümesine alınamaz."
    },
    {
      title: "Çözüm 2 — Toplam Kuralı Tuzağı",
      steps: [
        "Adım 1: log₃(9 + 27) ifadesini hesaplamak istiyoruz.",
        "Adım 2: log₃(9 + 27) = log₃(9) + log₃(27) = 2 + 3 = 5 yazılır.",
        "Adım 3: Doğru yol önce parantez içini toplayıp log₃(36) değerini bulmaktır."
      ],
      wrongIdx: 1,
      explain: "Adım 2 hatalıdır. Çarpım kuralı log₃(9 · 27) = log₃(9) + log₃(27) için geçerlidir; toplam içeri dağılmaz."
    },
    {
      title: "Çözüm 3 — Azalan Tabanda Eşitsizlik Yönü",
      steps: [
        "Adım 1: log_(1/2)(x) > log_(1/2)(4) eşitsizliği verilmiştir.",
        "Adım 2: Taban 0 < 1/2 < 1 olduğu için fonksiyon azalandır.",
        "Adım 3: O hâlde eşitsizlik yön değiştirmeden x > 4 olarak çözülür."
      ],
      wrongIdx: 2,
      explain: "Adım 3 hatalıdır. Taban 0 ile 1 arasında olduğundan fonksiyon azalandır; eşitsizlik yön değiştirir ve 0 < x < 4 olur."
    }
  ];

  function renderMode3() {
    const c = getColors();
    const N = state.m3Machines;
    const level = 60 + 10 * Math.log10(N);
    const isExact = Math.abs(Math.log10(N) - Math.round(Math.log10(N))) < 1e-6;
    const eqSign = isExact ? "=" : "≈";

    const cfg = { xMin: -4, xMax: 68, yMin: 50, yMax: 85, padL: 54, padR: 34, padT: 26, padB: 34, W: 640, H: 420, xStep: 10, yStep: 5, xLabel: "N", yLabel: "L" };
    // Özel eksen: N = 0 ve L = 55 tabanlı akustik grafik (çift yönlü oklar ve O orijinle)
    const { out: baseSvg, px, py } = drawAxes({ xMin: -6, xMax: 68, yMin: -10, yMax: 90, padL: 52, padR: 34, padT: 26, padB: 34, W: 640, H: 420, xStep: 10, yStep: 15, xLabel: "N", yLabel: "dB" }, c);
    let svg = baseSvg;

    // L(N) = 60 + 10 log10(N) eğrisi
    let d = "";
    for (let i = 1; i <= 200; i++) {
      const nVal = 1 + (i / 200) * 63;
      const yVal = 60 + 10 * Math.log10(nVal);
      d += (d ? " L " : "M ") + px(nVal).toFixed(1) + " " + py(yVal).toFixed(1);
    }
    svg += `<path d="${d}" fill="none" stroke="${c.trans}" stroke-width="3.2" stroke-linecap="round"/>`;

    // Güvenli sınır çizgisi 75 dB
    svg += `<line x1="${px(0)}" y1="${py(75)}" x2="${px(66)}" y2="${py(75)}" stroke="${c.rose}" stroke-width="2" stroke-dasharray="6 4"/>`;
    svg += `<text x="${px(43)}" y="${py(75) + 16}" fill="${c.rose}" font-size="12" font-weight="900">Yalıtım Eşiği: 75 dB</text>`;

    // Seçili makine noktası
    const cx = px(N);
    const cy = py(level);
    svg += `<line x1="${cx}" y1="${py(0)}" x2="${cx}" y2="${cy}" stroke="${c.ok}" stroke-width="2" stroke-dasharray="5 4"/>`;
    svg += `<line x1="${px(0)}" y1="${cy}" x2="${cx}" y2="${cy}" stroke="${c.ok}" stroke-width="2" stroke-dasharray="5 4"/>`;
    svg += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${level > 75 ? c.rose : c.ok}" stroke="#ffffff" stroke-width="2"/>`;
    svg += `<rect x="${Math.min(cx + 10, 420)}" y="${Math.max(cy - 34, 24)}" width="196" height="28" rx="8" fill="${c.card}" stroke="${level > 75 ? c.rose : c.ok}" stroke-width="1.5"/>`;
    svg += `<text x="${Math.min(cx + 18, 428)}" y="${Math.max(cy - 16, 42)}" fill="${c.ink}" font-size="12" font-weight="800">N = ${N}  →  L ${eqSign} ${fmtVal(level)} dB</text>`;

    els.svg.innerHTML = svg;
    els.formulaLive.innerHTML = `\\(\\mathrm{L}(${N}) = 60 + 10 \\cdot \\mathrm{log}_{10}(${N}) ${eqSign} ${fmtVal(level)}\\ \\mathrm{dB}\\)`;
    typeset(els.formulaLive);

    els.controlStrip.innerHTML = `
      <div class="ctrl-group">
        ${CASES.map((cs, i) => `<button type="button" class="chip-btn ${state.m3Case === i ? "active" : ""}" data-cs="${i}">Hata ${i + 1} ${state.m3Fixed[i] ? "✓" : ""}</button>`).join("")}
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Atölyedeki Makine Sayısı N:</span>
        <input type="range" id="m3NRange" min="1" max="64" step="1" value="${N}">
        <span class="ctrl-val">${N}</span>
      </div>
    `;

    document.querySelectorAll("[data-cs]").forEach(btn => {
      btn.onclick = () => { playClick(); state.m3Case = Number(btn.dataset.cs); renderMode3(); };
    });
    document.getElementById("m3NRange").oninput = e => { state.m3Machines = Number(e.target.value); renderMode3(); };

    const cur = CASES[state.m3Case];
    els.panelHost.innerHTML = `
      <h2 class="task-title">A. ${cur.title} — Hatalı Adımı Bul</h2>
      <div class="opt-list" id="m3Steps">
        ${cur.steps.map((st, idx) => `<button type="button" class="opt-btn ${state.m3Fixed[state.m3Case] && idx === cur.wrongIdx ? "correct" : ""}" data-st="${idx}">${st}</button>`).join("")}
      </div>
      <div id="m3StepFb">${state.m3Fb[state.m3Case]}</div>

      <h2 class="task-title" style="margin-top:6px;">B. Akustik Yalıtım Kararı</h2>
      <p class="task-desc">Makine sayısı her iki katına çıktığında ses düzeyi yaklaşık 3,01 dB artar. 75 dB eşiğini aşmamak için en fazla kaç özdeş makine yalıtımsız çalıştırılabilir?</p>
      <div class="opt-list" id="m3Dec">
        <button type="button" class="opt-btn ${state.m3Decided ? "correct" : ""}" data-dec="ok">En fazla 31 makine; çünkü 10 · log₁₀(31) ≈ 14,91 dB olup toplam 74,91 dB ile 75 dB eşiğinin altında kalır.</button>
        <button type="button" class="opt-btn" data-dec="no">En fazla 15 makine; çünkü her makine sesi doğrusal olarak 1 dB artırır.</button>
      </div>
      <div id="m3DecFb">${state.m3Decided ? `<div class="feedback-box ok">Doğru mühendislik kararı. N = 31 için L(31) ≈ 74,91 dB < 75 dB, N = 32 için L(32) ≈ 75,05 dB > 75 dB olur.</div>` : ""}</div>
    `;

    document.querySelectorAll("#m3Steps .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const chosen = Number(btn.dataset.st);
        if (chosen === cur.wrongIdx) {
          playOk();
          state.m3Fixed[state.m3Case] = true;
          state.m3Fb[state.m3Case] = `<div class="feedback-box ok">${cur.explain}</div>`;
          renderMode3();
        } else {
          playErr();
          btn.classList.add("wrong");
          document.getElementById("m3StepFb").innerHTML = `<div class="feedback-box err">Bu adım matematiksel olarak geçerlidir; hatanın yapıldığı diğer adımı inceleyiniz.</div>`;
        }
      };
    });

    document.querySelectorAll("#m3Dec .opt-btn").forEach(btn => {
      btn.onclick = () => {
        const fb = document.getElementById("m3DecFb");
        if (btn.dataset.dec === "ok") {
          playOk();
          state.m3Decided = true;
          btn.classList.add("correct");
          fb.innerHTML = `<div class="feedback-box ok">Doğru mühendislik kararı. N = 31 için L(31) ≈ 74,91 dB < 75 dB, N = 32 için L(32) ≈ 75,05 dB > 75 dB olur.</div>`;
        } else {
          playErr();
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="feedback-box err">Sürgüyü N = 31 ve N = 32 değerlerine getirip 75 dB çizgisiyle karşılaştırınız.</div>`;
        }
      };
    });
  }

  /* ===================== GENEL KONTROL ===================== */
  function renderMode() {
    els.modeBadge.textContent = `Mod ${state.mode + 1} / 3`;
    document.querySelectorAll(".mode-btn").forEach((b, i) => b.classList.toggle("active", i === state.mode));
    if (state.mode === 0) renderMode1();
    else if (state.mode === 1) renderMode2();
    else renderMode3();
  }

  document.querySelectorAll(".mode-btn").forEach(b => {
    b.onclick = () => {
      playClick();
      state.mode = Number(b.dataset.mode);
      renderMode();
    };
  });

  els.btnResetMode.onclick = () => {
    playClick();
    if (state.mode === 0) { state.m1Rule = "mul"; state.m1Base = 2; state.m1Param = 2; state.m1X = 4; }
    else if (state.mode === 1) { state.m2Base = 4; state.m2X = 4; state.m2ShowSym = true; }
    else { state.m3Machines = 4; }
    renderMode();
  };

  els.btnComplete.onclick = () => {
    playOk();
    const fixedCnt = state.m3Fixed.filter(Boolean).length;
    els.doneLead.textContent = "Logaritma özellikleri ve grafiksel doğrulama çalışmanızın özeti aşağıdadır:";
    els.doneList.innerHTML = [
      `Mod 1 — Çarpım, Bölüm ve Kuvvet Doğrulaması: ${state.m1QuizOk ? "Tamamlandı" : "İncelendi"}`,
      `Mod 2 — Taban Değiştirme ve Simetri Analizi: ${state.m2QuizOk ? "Tamamlandı" : "İncelendi"}`,
      `Mod 3 — Hata Ayıklama: ${fixedCnt} / 3 çözüm ayıklandı`,
      `Mod 3 — Akustik Yalıtım Kararı: ${state.m3Decided ? "Doğrulandı" : "İncelendi"}`
    ].map(t => `<div class="summary-row">${t}</div>`).join("");
    els.doneModal.hidden = false;
    document.getElementById("doneTitle").focus();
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
    renderMode();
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

  els.btnCloseHelp.onclick = () => { playClick(); els.helpModal.hidden = true; };
  els.btnCloseDone.onclick = () => { playClick(); els.doneModal.hidden = true; };

  renderMode();
})();
