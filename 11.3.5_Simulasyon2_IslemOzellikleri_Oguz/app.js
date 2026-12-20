(function () {
  "use strict";

  const MODE_DEFAULTS = {
    prod: { aMode: "2", a: 2, b: 4, c: 2, m: 2, n: 3, x0: 2, cx: 4, cy: 1.5, scale: 42 },
    quot: { aMode: "2", a: 2, b: 2, c: 2, m: 2, n: 3, x0: 8, cx: 4.5, cy: 0.5, scale: 42 },
    pow: { aMode: "2", a: 2, b: 3, c: 2, m: 2, n: 3, x0: 4, cx: 3.5, cy: 2.5, scale: 40 },
    basepow: { aMode: "2", a: 2, b: 3, c: 2, m: 2, n: 3, x0: 4, cx: 3.5, cy: 1.5, scale: 42 },
    changebase: { aMode: "4", a: 4, b: 4, cMode: "2", c: 2, m: 2, n: 3, x0: 8, cx: 5, cy: 0.8, scale: 42 },
    explog: { aMode: "2", a: 2, b: 4, c: 2, m: 2, n: 3, x0: 4, cx: 3.5, cy: 2.5, scale: 42 }
  };

  const st = {
    sound: true,
    theme: "light",
    hideLeft: false,
    hideRight: false,
    started: false,
    mode: "prod",
    openAccordion: "prod",
    exploredModes: new Set(["prod"]),
    aMode: "2",
    a: 2,
    b: 4,
    cMode: "2",
    c: 2,
    m: 2,
    n: 3,
    x0: 2,
    showLhs: true,
    showRhs: true,
    showRef: true,
    // Kamera
    cx: 4,
    cy: 1.5,
    scale: 42,
    hoverWorldX: null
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
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.11));
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + (d || 0.11));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.1, "triangle"); setTimeout(() => beep(659, 0.14, "triangle"), 80); };
  const clkSfx = () => beep(420, 0.045, "sine");

  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const canvasStage = document.getElementById("canvasStage");
  const canvasWrap = document.getElementById("canvasWrap") || canvasStage;
  const stageLhsRule = document.getElementById("stageLhsRule");
  const stageRhsRule = document.getElementById("stageRhsRule");
  const stagePropNote = document.getElementById("stagePropNote");
  const ctrlStrip = document.getElementById("ctrlStrip");
  const propSummary = document.getElementById("propSummary");
  const taskHost = document.getElementById("taskHost");
  const overlayHud = document.getElementById("overlayHud");
  const introModal = document.getElementById("introModal");
  const doneModal = document.getElementById("doneModal");
  const legLhs = document.getElementById("legLhs");
  const legRhs = document.getElementById("legRhs");
  const legRef = document.getElementById("legRef");

  function fmt(n) {
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n) < 1e-9) return "0";
    if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n)).replace("-", "−");
    return n.toFixed(2).replace(/\.?0+$/, "").replace(".", ",").replace("-", "−");
  }

  function fmtCompact(n) {
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n) < 1e-9) return "0";
    if (Math.abs(n) >= 10000 || (Math.abs(n) > 0 && Math.abs(n) < 0.01)) {
      const exp = Math.floor(Math.log10(Math.abs(n)));
      const mant = n / Math.pow(10, exp);
      const supMap = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
      const expStr = String(exp).split("").map(ch => supMap[ch] || ch).join("");
      return `${fmt(Number(mant.toFixed(2)))}×10${expStr}`;
    }
    return fmt(n);
  }

  function fmtPair(a, b) {
    const sa = typeof a === "string" ? a : fmt(a);
    const sb = typeof b === "string" ? b : fmt(b);
    return `(${sa}${sa.includes(",") || sb.includes(",") ? "; " : ", "}${sb})`;
  }

  function fmtFrac(num, den) {
    if (Math.abs(den - Math.round(den)) > 1e-6 || Math.abs(num - Math.round(num)) > 1e-6) {
      num = Math.round(num * 2);
      den = Math.round(den * 2);
    }
    if (den < 0) { num = -num; den = -den; }
    const gcd = (u, v) => (v === 0 ? Math.abs(u) : gcd(v, u % v));
    const g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return fmt(num);
    return `${num < 0 ? "−" : ""}${Math.abs(num)}/${den}`;
  }

  function baseLabel(modeVal, numVal) {
    if (modeVal === "e") return "e";
    if (modeVal === "0.5") return "1/2";
    return fmt(numVal);
  }

  function logHeadHtml(modeVal, numVal) {
    if (modeVal === "e") return "ln";
    if (modeVal === "10") return "log";
    return `log<sub>${baseLabel(modeVal, numVal)}</sub>`;
  }

  function logPlainTerm(modeVal, numVal, argText, isCompound) {
    const head = logHeadHtml(modeVal, numVal);
    if (isCompound) return `${head}(${argText})`;
    return modeVal === "e" || modeVal === "10" ? `${head} ${argText}` : `${head}${argText}`;
  }

  function mathFrac(numHtml, denHtml) {
    return `<math><mfrac linethickness="1.6px"><mrow>${numHtml}</mrow><mrow>${denHtml}</mrow></mfrac></math>`;
  }

  function logMathMl(modeVal, numVal, argMl) {
    if (modeVal === "e") return `<mrow><mi>ln</mi><mspace width="0.16em"/>${argMl}</mrow>`;
    if (modeVal === "10") return `<mrow><mi>log</mi><mspace width="0.16em"/>${argMl}</mrow>`;
    return `<mrow><msub><mi>log</mi><mn>${baseLabel(modeVal, numVal)}</mn></msub>${argMl}</mrow>`;
  }

  function logOf(base, x) {
    return Math.log(x) / Math.log(base);
  }

  function safePowVal(base, exp) {
    const raw = Math.pow(base, exp);
    return Number.isFinite(raw) ? fmtCompact(raw) : "çok büyük/küçük";
  }

  // ── 6 İşlem Özelliği Tanımı (MEB 11. Sınıf Ders Kitabı s. 282–287) ──
  const PROP_DEFS = [
    {
      id: "prod",
      k: "Çarpımın Logaritması",
      shortRule: "logₐ(b·x)",
      formulaHtml: "log<sub>a</sub>(b · x) = log<sub>a</sub>b + log<sub>a</sub>x",
      desc: "Aynı tabanlı çarpımın logaritması, çarpanların ayrı ayrı logaritmalarının toplamına eşittir.",
      noteHtml: "Grafikte log<sub>a</sub>(b · x) fonksiyonunun grafiği, y = log<sub>a</sub>x referans fonksiyonun grafiğinin y ekseni boyunca <strong>log<sub>a</sub>b</strong> birim ötelenmiş hâlidir.",
      openText: "Grafikte Göster",
      activeText: "Grafikte Gösteriliyor"
    },
    {
      id: "quot",
      k: "Bölümün Logaritması",
      shortRule: "logₐ(x/b)",
      formulaHtml: `log<sub>a</sub>${mathFrac("<mi>x</mi>", "<mi>b</mi>")} = log<sub>a</sub>x − log<sub>a</sub>b`,
      desc: "Aynı tabanlı bölümün logaritması, bölünenin logaritmasından bölenin logaritmasının farkına eşittir.",
      noteHtml: `Grafikte log<sub>a</sub>(${mathFrac("<mi>x</mi>", "<mi>b</mi>")}) fonksiyonunun grafiği, y = log<sub>a</sub>x referans fonksiyonun grafiğinin y ekseni boyunca <strong>−log<sub>a</sub>b</strong> birim ötelenmiş hâlidir.`,
      openText: "Grafikte Göster",
      activeText: "Grafikte Gösteriliyor"
    },
    {
      id: "pow",
      k: "Kuvvetin Logaritması",
      shortRule: "logₐ(xᵇ)",
      formulaHtml: "log<sub>a</sub>(x<sup>b</sup>) = b · log<sub>a</sub>x",
      desc: "Pozitif bir x sayısının kuvvetinin logaritması, kuvvet ile sayının logaritmasının çarpımına eşittir.",
      noteHtml: "b = 0 seçildiğinde her iki ifade de <strong>y = 0</strong> sabit doğrusuna dönüşür; b &lt; 0 iken x eksenine göre yansıma gözlenir.",
      openText: "Grafikte Göster",
      activeText: "Grafikte Gösteriliyor"
    },
    {
      id: "basepow",
      k: "Taban ve Sayının Kuvveti",
      shortRule: "logₐᵐ(xⁿ)",
      formulaHtml: `log<sub>a<sup>m</sup></sub>(x<sup>n</sup>) = ${mathFrac("<mi>n</mi>", "<mi>m</mi>")} · log<sub>a</sub>x`,
      desc: "Tabanın ve sayının kuvvetleri oranlanarak logaritmanın önüne katsayı olarak alınır (m ≠ 0).",
      noteHtml: `Özel durum (n = 1): log<sub>a<sup>m</sup></sub>x = ${mathFrac("<mn>1</mn>", "<mi>m</mi>")} · log<sub>a</sub>x olur.`,
      openText: "Grafikte Göster",
      activeText: "Grafikte Gösteriliyor"
    },
    {
      id: "changebase",
      k: "Taban Değiştirme",
      shortRule: "log_c x / log_c a",
      formulaHtml: `log<sub>a</sub>x = ${mathFrac("<msub><mi>log</mi><mi>c</mi></msub><mi>x</mi>", "<msub><mi>log</mi><mi>c</mi></msub><mi>a</mi>")}`,
      desc: "Logaritma ifadesi pozitif ve 1'den farklı herhangi bir c tabanında iki logaritmanın bölümü olarak yazılabilir.",
      noteHtml: `c sürgüsünü değiştirdikçe pay ve payda değişir, oranları sabit kalır. Ayrıca log<sub>a</sub>b = ${mathFrac("<mn>1</mn>", "<msub><mi>log</mi><mi>b</mi></msub><mi>a</mi>")} ve log<sub>a</sub>b · log<sub>b</sub>c = log<sub>a</sub>c eşitlikleri geçerlidir.`,
      openText: "Grafikte Göster",
      activeText: "Grafikte Gösteriliyor"
    },
    {
      id: "explog",
      k: "Üstel–Logaritma İlişkisi",
      shortRule: "a^(logₐx) = x",
      formulaHtml: "a<sup>log<sub>a</sub>x</sup> = x &nbsp;(x &gt; 0)",
      desc: "Üstel ve logaritmik fonksiyonlar birbirinin tersi olduğundan bileşkeleri birim fonksiyonu verir.",
      noteHtml: "Temel eşitlikler: <strong>log<sub>a</sub>1 = 0</strong>, <strong>log<sub>a</sub>a = 1</strong> ve <strong>a<sup>log<sub>b</sub>c</sup> = c<sup>log<sub>b</sub>a</sup></strong>.",
      openText: "Grafikte Göster",
      activeText: "Grafikte Gösteriliyor"
    }
  ];

  // Her mod için sol (f) ve sağ (g) fonksiyonların güvenli değerlendirilmesi
  function evalRef(x) {
    if (x <= 0) return NaN;
    return logOf(st.a, x);
  }

  function evalLhs(x) {
    if (x <= 0) return NaN;
    if (st.mode === "prod") return logOf(st.a, st.b * x);
    if (st.mode === "quot") return logOf(st.a, x / st.b);
    if (st.mode === "pow") return st.b * logOf(st.a, x); // log_a(x^b), büyük b için taşmasız
    if (st.mode === "basepow") return (st.n / st.m) * logOf(st.a, x); // log_{a^m}(x^n), taşmasız
    if (st.mode === "changebase") return logOf(st.a, x);
    if (st.mode === "explog") return Math.pow(st.a, logOf(st.a, x));
    return NaN;
  }

  function evalRhs(x) {
    if (x <= 0) return NaN;
    if (st.mode === "prod") return logOf(st.a, st.b) + logOf(st.a, x);
    if (st.mode === "quot") return logOf(st.a, x) - logOf(st.a, st.b);
    if (st.mode === "pow") return st.b * logOf(st.a, x);
    if (st.mode === "basepow") return (st.n / st.m) * logOf(st.a, x);
    if (st.mode === "changebase") return logOf(st.c, x) / logOf(st.c, st.a);
    if (st.mode === "explog") return x;
    return NaN;
  }

  function getRuleTexts() {
    const aL = baseLabel(st.aMode, st.a);
    const cL = baseLabel(st.cMode, st.c);
    const bStr = fmt(st.b);
    const mStr = fmt(st.m);
    const nStr = fmt(st.n);

    if (st.mode === "prod") {
      const fArg = `${bStr} · x`;
      const lhs = `f(x) = ${logPlainTerm(st.aMode, st.a, fArg, true)}`;
      const rhs = `g(x) = ${logPlainTerm(st.aMode, st.a, bStr, false)} + ${logPlainTerm(st.aMode, st.a, "x", false)}`;
      const note = `Özellik: log<sub>a</sub>(b · x) = log<sub>a</sub>b + log<sub>a</sub>x (a &gt; 0, a ≠ 1, b &gt; 0, x &gt; 0)`;
      const shift = logOf(st.a, st.b);
      const dir = Math.abs(shift) < 1e-6 ? "değişim yok (b = 1)" : `y ekseni boyunca ${shift > 0 ? "pozitif" : "negatif"} yönde ${fmt(Math.abs(shift))} birim öteleme`;
      const summary = `<strong>Gözlem:</strong> b = ${bStr} iken ${logPlainTerm(st.aMode, st.a, "b", false)} = ${fmt(shift)} olur. f ve g fonksiyonlarının grafikleri x &gt; 0 için çakışır; y = ${logPlainTerm(st.aMode, st.a, "x", false)} referans fonksiyonunun grafiğine göre ${dir} oluşur.`;
      return { lhs, rhs, note, summary };
    }
    if (st.mode === "quot") {
      const lhs = `f(x) = ${logHeadHtml(st.aMode, st.a)}${mathFrac("<mi>x</mi>", `<mn>${bStr}</mn>`)}`;
      const rhs = `g(x) = ${logPlainTerm(st.aMode, st.a, "x", false)} − ${logPlainTerm(st.aMode, st.a, bStr, false)}`;
      const note = `Özellik: log<sub>a</sub>(${mathFrac("<mi>x</mi>", "<mi>b</mi>")}) = log<sub>a</sub>x − log<sub>a</sub>b (a &gt; 0, a ≠ 1, b &gt; 0, x &gt; 0)`;
      const shift = -logOf(st.a, st.b);
      const dir = Math.abs(shift) < 1e-6 ? "değişim yok (b = 1)" : `y ekseni boyunca ${shift > 0 ? "pozitif" : "negatif"} yönde ${fmt(Math.abs(shift))} birim öteleme`;
      const summary = `<strong>Gözlem:</strong> b = ${bStr} iken −${logPlainTerm(st.aMode, st.a, "b", false)} = ${fmt(shift)} olur. f ve g fonksiyonlarının grafikleri x &gt; 0 için çakışır; referans fonksiyonun grafiğine göre ${dir} oluşur.`;
      return { lhs, rhs, note, summary };
    }
    if (st.mode === "pow") {
      const bCoef = st.b === 1 ? "" : st.b === -1 ? "−" : `${bStr} · `;
      const lhs = `f(x) = ${logPlainTerm(st.aMode, st.a, `x<sup>${bStr}</sup>`, true)}`;
      const rhs = `g(x) = ${bCoef}${logPlainTerm(st.aMode, st.a, "x", false)}`;
      const note = `Özellik: log<sub>a</sub>(x<sup>b</sup>) = b · log<sub>a</sub>x (a &gt; 0, a ≠ 1, b ∈ ℝ, x &gt; 0)`;
      const eff = st.b === 0
        ? "b = 0 olduğundan her iki ifade de y = 0 doğrusuyla çakışır."
        : st.b === 1
          ? "b = 1 olduğundan f ve g referans fonksiyonun kendisidir."
          : `b = ${bStr} katsayısı referans fonksiyonun grafiğine ${Math.abs(st.b) > 1 ? `${fmt(Math.abs(st.b))} kat dikey gerilme` : Math.abs(st.b) < 1 ? `${fmt(1 / Math.abs(st.b))} kat dikey sıkıştırma` : "ölçek değişimi olmadan"}${st.b < 0 ? " ve x eksenine göre yansıma" : ""} uygular.`;
      const summary = `<strong>Gözlem:</strong> f ve g fonksiyonlarının grafikleri tüm x &gt; 0 için çakışır; ${eff}`;
      return { lhs, rhs, note, summary };
    }
    if (st.mode === "basepow") {
      const amVal = Math.pow(st.a, st.m);
      const fracTxt = fmtFrac(st.n, st.m);
      const fracMl = fracTxt.includes("/")
        ? mathFrac(`<mn>${fracTxt.split("/")[0]}</mn>`, `<mn>${fracTxt.split("/")[1]}</mn>`)
        : fracTxt;
      const lhs = `f(x) = log<sub>${aL}<sup>${mStr}</sup></sub>(x<sup>${nStr}</sup>)`;
      const rhs = `g(x) = ${mathFrac(`<mn>${nStr}</mn>`, `<mn>${mStr}</mn>`)} · ${logPlainTerm(st.aMode, st.a, "x", false)}`;
      const note = `Özellik: log<sub>a<sup>m</sup></sub>(x<sup>n</sup>) = ${mathFrac("<mi>n</mi>", "<mi>m</mi>")} · log<sub>a</sub>x (a &gt; 0, a ≠ 1, m ≠ 0, x &gt; 0)`;
      const summary = `<strong>Gözlem:</strong> Taban a<sup>m</sup> = ${fmtCompact(amVal)} ve katsayı ${mathFrac("<mi>n</mi>", "<mi>m</mi>")} = ${fracMl} (${fmt(st.n / st.m)}) olur. f ve g fonksiyonlarının grafikleri tüm x &gt; 0 için çakışır.`;
      return { lhs, rhs, note, summary };
    }
    if (st.mode === "changebase") {
      const lhs = `f(x) = ${logPlainTerm(st.aMode, st.a, "x", false)}`;
      const rhs = `g(x) = ${mathFrac(logMathMl(st.cMode, st.c, "<mi>x</mi>"), logMathMl(st.cMode, st.c, `<mn>${aL}</mn>`))}`;
      const note = `Özellik: log<sub>a</sub>x = ${mathFrac("<msub><mi>log</mi><mi>c</mi></msub><mi>x</mi>", "<msub><mi>log</mi><mi>c</mi></msub><mi>a</mi>")} (a, c &gt; 0, a ≠ 1, c ≠ 1, x &gt; 0)`;
      const summary = `<strong>Gözlem:</strong> c = ${cL} tabanı değiştiğinde pay ve payda birlikte değişir; oranları her x &gt; 0 için sabit kalarak f(x) = ${logPlainTerm(st.aMode, st.a, "x", false)} fonksiyonunun grafiğiyle çakışır.`;
      return { lhs, rhs, note, summary };
    }
    // explog
    const lhs = `f(x) = ${aL}<sup>${logPlainTerm(st.aMode, st.a, "x", false)}</sup>`;
    const rhs = `g(x) = x`;
    const note = `Özellik: a<sup>log<sub>a</sub>x</sup> = x (a &gt; 0, a ≠ 1, x &gt; 0)`;
    const summary = `<strong>Gözlem:</strong> a = ${aL} değeri değişse bile x &gt; 0 için üstel ve logaritmik fonksiyonlar birbirinin tersi olduğundan bileşkeleri birim fonksiyonu verir; f ve g fonksiyonlarının grafikleri y = x ışını üzerinde çakışır. Referans fonksiyonun grafiğinde log<sub>a</sub>1 = 0 ve log<sub>a</sub>a = 1 noktaları sabittir.`;
    return { lhs, rhs, note, summary };
  }

  // ── Yüksek-DPI Canvas Grafik Motoru ────────────────────────────
  let W = 640, H = 420;
  function resizeCanvas() {
    const rect = canvasWrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(240, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGraph();
  }

  const w2sX = x => W / 2 + (x - st.cx) * st.scale;
  const w2sY = y => H / 2 - (y - st.cy) * st.scale;
  const s2wX = sx => st.cx + (sx - W / 2) / st.scale;
  const s2wY = sy => st.cy - (sy - H / 2) / st.scale;

  function niceStep(scale) {
    const targetPx = 68;
    const raw = targetPx / scale;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / pow;
    if (norm < 1.5) return 1 * pow;
    if (norm < 3.5) return 2 * pow;
    if (norm < 7.5) return 5 * pow;
    return 10 * pow;
  }

  function drawArrow(x1, y1, x2, y2, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.42), y2 - hl * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.42), y2 - hl * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCurvePath(evalFn, color, lw, dashed) {
    const xMin = s2wX(0), xMax = s2wX(W);
    const yMin = s2wY(H) - 4, yMax = s2wY(0) + 4;
    const xs = [];
    for (let e = -4.5; e <= 0.2; e += 0.06) {
      const x = Math.pow(10, e);
      if (x <= xMax + 1) xs.push(x);
    }
    const steps = Math.max(240, Math.min(480, Math.floor(W * 0.7)));
    for (let i = 0; i <= steps; i++) {
      const x = Math.max(1e-5, xMin) + (i / steps) * Math.max(0, xMax - Math.max(1e-5, xMin));
      if (x > 1e-5) xs.push(x);
    }
    xs.sort((u, v) => u - v);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (dashed) ctx.setLineDash(dashed);

    ctx.beginPath();
    let started = false;
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      const y = evalFn(x);
      if (!Number.isFinite(y) || y < yMin - 30 || y > yMax + 30) {
        started = false;
        continue;
      }
      const sx = w2sX(x), sy = w2sY(y);
      if (!started) { ctx.moveTo(sx, sy); started = true; }
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();
  }

  let activePillBoxes = [];
  function drawPillTag(sx, sy, text, bg, fg) {
    ctx.save();
    ctx.font = "700 13px 'Segoe UI', system-ui, sans-serif";
    const padX = 8;
    const bw = ctx.measureText(text).width + padX * 2;
    const bh = 25;
    const clampX = x => Math.max(8, Math.min(W - bw - 8, x));
    const clampY = y => Math.max(8, Math.min(H - bh - 8, y));

    const collides = (x, y) => {
      if (window.innerWidth > 768) {
        const legW = W < 520 ? W - 20 : 410;
        const legH = W < 520 ? 84 : 46;
        if (x < legW && y < legH) return true;
      }
      for (const b of activePillBoxes) {
        if (x < b.x + b.w + 6 && x + bw + 6 > b.x && y < b.y + b.h + 6 && y + bh + 6 > b.y) return true;
      }
      return false;
    };

    const candidates = [
      [sx, sy],
      [sx, sy - 30],
      [sx, sy + 30],
      [sx - bw - 14, sy],
      [sx + bw + 14, sy],
      [sx - bw - 14, sy - 26],
      [sx - bw - 14, sy + 26],
      [sx, sy - 58],
      [sx, sy + 58]
    ];

    let bx = clampX(sx), by = clampY(sy);
    for (const [cx, cy] of candidates) {
      const tx = clampX(cx), ty = clampY(cy);
      if (!collides(tx, ty)) { bx = tx; by = ty; break; }
    }

    activePillBoxes.push({ x: bx, y: by, w: bw, h: bh });
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 6);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.fillText(text, bx + padX, by + 17);
    ctx.restore();
  }

  function drawGraph() {
    activePillBoxes = [];
    const cs = getComputedStyle(document.documentElement);
    const col = {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      subgrid: cs.getPropertyValue("--col-subgrid").trim() || "#EBF0FA",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      lhs: cs.getPropertyValue("--col-lhs").trim() || "#285CD1",
      rhs: cs.getPropertyValue("--col-rhs").trim() || "#EA580C",
      refAux: cs.getPropertyValue("--col-ref-aux").trim() || "#7C3AED",
      pt: cs.getPropertyValue("--col-pt").trim() || "#096D60",
      asym: cs.getPropertyValue("--col-asym").trim() || "#BE123C",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#596786",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF",
      dark: st.theme === "dark"
    };

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = s2wX(0), xMax = s2wX(W);
    const yMin = s2wY(H), yMax = s2wY(0);
    const ox = w2sX(0), oy = w2sY(0);

    // x <= 0 tanımsız bölge hafif tarama
    if (ox > 0) {
      ctx.save();
      const uw = Math.min(W, ox);
      ctx.fillStyle = col.dark ? "rgba(251, 113, 133, 0.05)" : "rgba(190, 18, 60, 0.035)";
      ctx.fillRect(0, 0, uw, H);
      ctx.restore();
    }

    // Dinamik ızgara
    const step = niceStep(st.scale);
    const subStep = step / 2;

    ctx.strokeStyle = col.subgrid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin / subStep) * subStep; x <= xMax; x += subStep) {
      const sx = Math.round(w2sX(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / subStep) * subStep; y <= yMax; y += subStep) {
      const sy = Math.round(w2sY(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
      const sx = Math.round(w2sX(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
      const sy = Math.round(w2sY(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    // Eksenler
    if (oy >= -20 && oy <= H + 20) {
      drawArrow(12, oy, W - 12, oy, col.axis, 2);
      drawArrow(W - 12, oy, 12, oy, col.axis, 2);
      ctx.fillStyle = col.axis;
      ctx.font = "800 15px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("x", W - 22, oy - 10);
    }
    if (ox >= -20 && ox <= W + 20) {
      drawArrow(ox, H - 12, ox, 12, col.axis, 2);
      drawArrow(ox, 12, ox, H - 12, col.axis, 2);
      ctx.fillStyle = col.axis;
      ctx.font = "800 15px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("y", ox + 10, 22);
    }

    // Eksen sayıları
    ctx.fillStyle = col.muted;
    ctx.font = "700 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    const labelY = Math.max(16, Math.min(H - 12, oy + 17));
    for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      const sx = w2sX(x);
      if (sx > 24 && sx < W - 24) ctx.fillText(fmt(x), sx, labelY);
    }
    ctx.textAlign = "right";
    const labelX = Math.max(30, Math.min(W - 10, ox - 8));
    for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      const sy = w2sY(y);
      if (sy > 20 && sy < H - 18) ctx.fillText(fmt(y), labelX, sy + 4);
    }
    if (ox > 18 && ox < W - 18 && oy > 18 && oy < H - 18) {
      ctx.fillText("O", ox - 7, oy + 16);
    }
    ctx.textAlign = "left";

    // x = 0 sınır vurgusu (x > 0)
    if (ox >= 0 && ox <= W) {
      ctx.save();
      ctx.strokeStyle = col.asym;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox, H);
      ctx.stroke();
      ctx.restore();
    }

    // Eğriler: Referans → Sol Taraf f(x) kalın düz mavi → Sağ Taraf g(x) kesikli turuncu
    if (st.showRef && st.mode !== "changebase") {
      drawCurvePath(evalRef, col.refAux, 2.2, [5, 5]);
    }
    if (st.showLhs) {
      drawCurvePath(evalLhs, col.lhs, 5, null);
    }
    if (st.showRhs) {
      drawCurvePath(evalRhs, col.rhs, 3.2, [10, 8]);
    }

    // Özel noktalar: explog modunda log_a(1)=0 ve log_a(a)=1
    if (st.mode === "explog" && st.showRef) {
      const p1x = w2sX(1), p1y = w2sY(0);
      const pax = w2sX(st.a), pay = w2sY(1);
      if (p1x > 10 && p1x < W - 10 && p1y > 10 && p1y < H - 10) {
        ctx.save();
        ctx.fillStyle = col.refAux;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p1x, p1y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        drawPillTag(p1x - 10, p1y + 10, "(1, 0)", col.refAux, "#ffffff");
      }
      if (pax > 10 && pax < W - 10 && pay > 10 && pay < H - 10 && Math.abs(st.a - 1) > 0.1) {
        ctx.save();
        ctx.fillStyle = col.refAux;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(pax, pay, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        drawPillTag(pax + 8, pay + 8, `(${fmt(st.a)}, 1)`, col.refAux, "#ffffff");
      }
    }

    // Seçilen x₀ noktasının kılavuz çizgileri, geçiş oku ve etiketi
    const x0 = st.x0;
    const yLhs = evalLhs(x0);
    const yRef = evalRef(x0);
    if (Number.isFinite(yLhs)) {
      const sx0 = w2sX(x0);
      const sy0 = w2sY(yLhs);

      // Dikey ve yatay kılavuz
      ctx.save();
      ctx.strokeStyle = col.pt;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      if (oy >= -5 && oy <= H + 5) {
        ctx.moveTo(sx0, oy);
        ctx.lineTo(sx0, sy0);
      }
      if (ox >= -5 && ox <= W + 5) {
        ctx.moveTo(sx0, sy0);
        ctx.lineTo(ox, sy0);
      }
      ctx.stroke();
      ctx.restore();

      // Referans noktasından f(x₀) noktasına geçiş/öteleme oku
      if (st.showRef && st.mode !== "changebase" && Number.isFinite(yRef) && Math.abs(yLhs - yRef) > 0.08) {
        const syRef = w2sY(yRef);
        drawArrow(sx0, syRef, sx0, sy0, col.refAux, 2.4);
        ctx.save();
        ctx.fillStyle = col.refAux;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx0, syRef, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        drawPillTag(sx0 + 10, syRef - 12, `R${fmtPair(x0, yRef)}`, col.refAux, "#ffffff");
      }

      // Ana nokta P(x₀, y₀)
      if (sx0 >= -10 && sx0 <= W + 10 && sy0 >= -10 && sy0 <= H + 10) {
        ctx.save();
        ctx.fillStyle = col.pt;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(sx0, sy0, 7.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        drawPillTag(sx0 + 10, sy0 - 28, `P${fmtPair(x0, yLhs)}`, col.pt, "#ffffff");
      }
    }

    // Fare üzerinde canlı koordinat
    if (st.hoverWorldX !== null && st.hoverWorldX > 0 && !isDragging) {
      const hy = evalLhs(st.hoverWorldX);
      if (Number.isFinite(hy)) {
        const hsx = w2sX(st.hoverWorldX), hsy = w2sY(hy);
        if (hsy >= 0 && hsy <= H) {
          ctx.save();
          ctx.fillStyle = col.axis;
          ctx.strokeStyle = col.surface;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(hsx, hsy, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
          drawPillTag(hsx + 10, hsy - 26, fmtPair(st.hoverWorldX, hy), col.axis, col.surface);
        }
      }
    }
  }

  // ── Grafik Altı Canlı Karşılaştırma ve Katman Anahtarları HUD ───
  let hudMounted = false;
  function mountHudOnce() {
    if (hudMounted) return;
    hudMounted = true;
    overlayHud.innerHTML = `
      <div class="hud-top">
        <span class="hud-title" id="hudTitle">Sayısal Doğrulama (x₀)</span>
        <span class="hud-eq-badge" id="hudEqBadge">f(x₀) = g(x₀) · Grafikler çakışır</span>
      </div>
      <div class="hud-eq-grid">
        <div class="hud-eq-pill lhs" id="hudLhsCalc"></div>
        <div class="hud-eq-pill rhs" id="hudRhsCalc"></div>
      </div>
      <div class="hud-toggles" role="group" aria-label="Grafik eğri katmanları">
        <label class="hud-chk"><input type="checkbox" id="chkLhs" checked><span>f(x) (mavi)</span></label>
        <label class="hud-chk"><input type="checkbox" id="chkRhs" checked><span>g(x) (turuncu)</span></label>
        <label class="hud-chk" id="wrapChkRef"><input type="checkbox" id="chkRef" checked><span id="lblChkRef">Referans</span></label>
      </div>
    `;
    document.getElementById("chkLhs").onchange = e => { clkSfx(); st.showLhs = e.target.checked; drawGraph(); };
    document.getElementById("chkRhs").onchange = e => { clkSfx(); st.showRhs = e.target.checked; drawGraph(); };
    document.getElementById("chkRef").onchange = e => { clkSfx(); st.showRef = e.target.checked; drawGraph(); };
  }

  function renderOverlayHud() {
    mountHudOnce();
    const x0 = st.x0;
    const x0Str = fmt(x0);
    const bStr = fmt(st.b);
    const aL = baseLabel(st.aMode, st.a);
    const cL = baseLabel(st.cMode, st.c);
    const yL = evalLhs(x0);
    const yR = evalRhs(x0);
    const lhsH = logHeadHtml(st.aMode, st.a);

    let lhsCalc = "";
    let rhsCalc = "";
    if (st.mode === "prod") {
      lhsCalc = `${lhsH}(${bStr} · ${x0Str}) = ${lhsH}(${fmtCompact(st.b * x0)}) = <strong>${fmt(yL)}</strong>`;
      rhsCalc = `${lhsH} ${bStr} + ${lhsH} ${x0Str} = ${fmt(logOf(st.a, st.b))} + ${fmt(logOf(st.a, x0))} = <strong>${fmt(yR)}</strong>`;
    } else if (st.mode === "quot") {
      lhsCalc = `${lhsH}(${mathFrac(`<mn>${x0Str}</mn>`, `<mn>${bStr}</mn>`)}) = ${lhsH}(${fmtCompact(x0 / st.b)}) = <strong>${fmt(yL)}</strong>`;
      rhsCalc = `${lhsH} ${x0Str} − ${lhsH} ${bStr} = ${fmt(logOf(st.a, x0))} − ${fmt(logOf(st.a, st.b))} = <strong>${fmt(yR)}</strong>`;
    } else if (st.mode === "pow") {
      lhsCalc = `${lhsH}(${x0Str}<sup>${bStr}</sup>) = ${lhsH}(${safePowVal(x0, st.b)}) = <strong>${fmt(yL)}</strong>`;
      rhsCalc = `${bStr} · ${lhsH} ${x0Str} = ${bStr} · ${fmt(logOf(st.a, x0))} = <strong>${fmt(yR)}</strong>`;
    } else if (st.mode === "basepow") {
      lhsCalc = `log<sub>${fmtCompact(Math.pow(st.a, st.m))}</sub>(${safePowVal(x0, st.n)}) = <strong>${fmt(yL)}</strong>`;
      rhsCalc = `${mathFrac(`<mn>${fmt(st.n)}</mn>`, `<mn>${fmt(st.m)}</mn>`)} · ${lhsH} ${x0Str} = ${fmt(st.n / st.m)} · ${fmt(logOf(st.a, x0))} = <strong>${fmt(yR)}</strong>`;
    } else if (st.mode === "changebase") {
      lhsCalc = `${lhsH} ${x0Str} = <strong>${fmt(yL)}</strong>`;
      rhsCalc = `${mathFrac(logMathMl(st.cMode, st.c, `<mn>${x0Str}</mn>`), logMathMl(st.cMode, st.c, `<mn>${aL}</mn>`))} = ${mathFrac(`<mn>${fmt(logOf(st.c, x0))}</mn>`, `<mn>${fmt(logOf(st.c, st.a))}</mn>`)} = <strong>${fmt(yR)}</strong>`;
    } else {
      lhsCalc = `${aL}<sup>${lhsH} ${x0Str}</sup> = ${aL}<sup>${fmt(logOf(st.a, x0))}</sup> = <strong>${fmt(yL)}</strong>`;
      rhsCalc = `g(${x0Str}) = <strong>${fmt(yR)}</strong>`;
    }

    document.getElementById("hudTitle").textContent = `x₀ = ${x0Str} için Sayısal Karşılaştırma`;
    document.getElementById("hudLhsCalc").innerHTML = lhsCalc;
    document.getElementById("hudRhsCalc").innerHTML = rhsCalc;
    const eq = Math.abs(yL - yR) < 1e-6;
    document.getElementById("hudEqBadge").textContent = eq ? "f(x₀) = g(x₀) · Grafikler çakışır" : "Yaklaşık eşit";

    const wrapRef = document.getElementById("wrapChkRef");
    wrapRef.hidden = st.mode === "changebase";
    document.getElementById("lblChkRef").innerHTML = `Referans (${logPlainTerm(st.aMode, st.a, "x", false)})`;
    document.getElementById("chkLhs").checked = st.showLhs;
    document.getElementById("chkRhs").checked = st.showRhs;
    document.getElementById("chkRef").checked = st.showRef;
  }

  // ── Sol Sütun Kontrolleri (Moda Özel Sürgüler + Turuncu SVG Bilgi İkonu) ──
  const infoIconSvg = `<svg class="ctrl-info-svg" viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><circle cx="10" cy="5.4" r="1.8" fill="currentColor"/><rect x="8.5" y="8.8" width="3" height="6.8" rx="1.5" fill="currentColor"/></svg>`;

  function buildTicksHtml(min, max, tickStep, majorList, labelSet, zeroVal) {
    const items = [];
    const span = max - min;
    const count = Math.round(span / tickStep);
    for (let i = 0; i <= count; i++) {
      const val = Number((min + i * tickStep).toFixed(4));
      const pct = ((val - min) / span) * 100;
      const isZero = zeroVal !== null && Math.abs(val - zeroVal) < 1e-6;
      const isMajor = isZero || majorList.some(mv => Math.abs(mv - val) < 1e-6);
      const hasLabel = labelSet.some(lv => Math.abs(lv - val) < 1e-6);
      const cls = isZero ? "slider-tick major zero" : isMajor ? "slider-tick major" : "slider-tick";
      const lblText = hasLabel ? (Math.abs(val - 0.5) < 1e-6 && min > 0 ? "0,5" : fmt(val)) : "";
      items.push(`<span class="${cls}" style="left:${pct.toFixed(3)}%"><span class="tick-mark"></span>${lblText ? `<span class="tick-lbl">${lblText}</span>` : ""}</span>`);
    }
    return `<div class="slider-ticks" aria-hidden="true">${items.join("")}</div>`;
  }

  function sliderCardHtml(id, label, valId, min, max, step, val, ticksHtml, infoItems, chipsHtml) {
    const lis = infoItems.map(t => `<li>${t}</li>`).join("");
    return `
      <div class="ctrl-card">
        <div class="ctrl-top">
          <span class="ctrl-label-wrap">
            <span class="ctrl-label">${label}</span>
            <button type="button" class="ctrl-info-btn" data-ctrl-info="${id}" aria-expanded="false" aria-controls="ctrlInfo_${id}" aria-label="${label} açıklaması">${infoIconSvg}</button>
          </span>
          <span class="ctrl-val" id="${valId}"></span>
        </div>
        <div class="ctrl-sub" id="ctrlInfo_${id}" hidden>
          <ul class="ctrl-sub-list">${lis}</ul>
        </div>
        <div class="slider-wrap">
          <input type="range" id="r_${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${label}">
          ${ticksHtml}
        </div>
        ${chipsHtml || ""}
      </div>
    `;
  }

  let mountedMode = null;
  function mountControlsForMode() {
    if (mountedMode === st.mode) return;
    mountedMode = st.mode;

    const aTicks = buildTicksHtml(0.25, 10, 0.25, [0.5, 1, 2, 4, 6, 8, 10], [0.5, 2, 4, 6, 8, 10], null);
    const posTicks = buildTicksHtml(0.25, 10, 0.25, [0.5, 1, 2, 4, 6, 8, 10], [0.5, 2, 4, 6, 8, 10], null);
    const bPowTicks = buildTicksHtml(-5, 5, 0.5, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], [-5, -2.5, 0, 2.5, 5], 0);
    const mTicks = buildTicksHtml(-4, 4, 0.5, [-4, -3, -2, -1, 0, 1, 2, 3, 4], [-4, -2, 0, 2, 4], 0);
    const xTicks = buildTicksHtml(0.25, 12, 0.25, [1, 2, 4, 6, 8, 10, 12], [1, 4, 8, 12], null);

    const aChips = st.mode === "changebase"
      ? `<div class="chip-row"><button type="button" class="chip-btn" data-a="0.5">1/2</button><button type="button" class="chip-btn" data-a="2">2</button><button type="button" class="chip-btn" data-a="4">4</button><button type="button" class="chip-btn" data-a="e">e (ln)</button><button type="button" class="chip-btn" data-a="10">10</button></div>`
      : `<div class="chip-row"><button type="button" class="chip-btn" data-a="0.5">1/2</button><button type="button" class="chip-btn" data-a="2">2</button><button type="button" class="chip-btn" data-a="e">e (ln)</button><button type="button" class="chip-btn" data-a="10">10</button></div>`;

    const cChips = `<div class="chip-row"><button type="button" class="chip-btn" data-c="0.5">1/2</button><button type="button" class="chip-btn" data-c="2">2</button><button type="button" class="chip-btn" data-c="e">e (ln)</button><button type="button" class="chip-btn" data-c="10">10</button></div>`;

    let html = sliderCardHtml(
      "a", "a sürgüsü (Taban)", "valA", 0.25, 10, 0.25, st.aMode === "e" ? 2.75 : st.a, aTicks,
      [
        `<span class="math-nowrap">a &gt; 1</span>: Artan logaritma fonksiyonu`,
        `<span class="math-nowrap">0 &lt; a &lt; 1</span>: Azalan logaritma fonksiyonu`,
        `Koşul: <span class="math-nowrap">a &gt; 0, a ≠ 1</span>`
      ],
      aChips
    );

    if (st.mode === "prod") {
      html += sliderCardHtml("b", "b sürgüsü (Çarpan)", "valB", 0.25, 10, 0.25, st.b, posTicks, [
        `y ekseni boyunca <span class="math-nowrap">log<sub>a</sub>b</span> birim öteleme oluşturur`,
        `<span class="math-nowrap">b = 1</span>: Grafik değişmez (<span class="math-nowrap">log<sub>a</sub>1 = 0</span>)`,
        `Koşul: <span class="math-nowrap">b &gt; 0</span>`
      ]);
    } else if (st.mode === "quot") {
      html += sliderCardHtml("b", "b sürgüsü (Bölen)", "valB", 0.25, 10, 0.25, st.b, posTicks, [
        `y ekseni boyunca <span class="math-nowrap">−log<sub>a</sub>b</span> birim öteleme oluşturur`,
        `<span class="math-nowrap">b = 1</span>: Grafik değişmez (<span class="math-nowrap">log<sub>a</sub>1 = 0</span>)`,
        `Koşul: <span class="math-nowrap">b &gt; 0</span>`
      ]);
    } else if (st.mode === "pow") {
      html += sliderCardHtml("b", "b sürgüsü (Üs)", "valB", -5, 5, 0.5, st.b, bPowTicks, [
        `<span class="math-nowrap">|b| &gt; 1</span>: Dikey gerilme`,
        `<span class="math-nowrap">0 &lt; |b| &lt; 1</span>: Dikey sıkıştırma`,
        `<span class="math-nowrap">b = 0</span>: <span class="math-nowrap">y = 0</span> doğrusu`,
        `<span class="math-nowrap">b &lt; 0</span>: x eksenine göre yansıma`
      ]);
    } else if (st.mode === "basepow") {
      html += sliderCardHtml("m", "m sürgüsü (Taban üssü)", "valM", -4, 4, 0.5, st.m, mTicks, [
        `Taban <span class="math-nowrap">a<sup>m</sup></span> olarak değişir`,
        `Katsayı ${mathFrac("<mi>n</mi>", "<mi>m</mi>")} olur`,
        `Koşul: <span class="math-nowrap">m ≠ 0</span>`
      ]);
      html += sliderCardHtml("n", "n sürgüsü (Sayı üssü)", "valN", -5, 5, 0.5, st.n, bPowTicks, [
        `Sayı <span class="math-nowrap">x<sup>n</sup></span> olarak değişir`,
        `<span class="math-nowrap">n = 0</span> iken <span class="math-nowrap">y = 0</span> doğrusu`,
        `Koşul: <span class="math-nowrap">n ∈ ℝ</span>`
      ]);
    } else if (st.mode === "changebase") {
      html += sliderCardHtml("c", "c sürgüsü (Yeni taban)", "valC", 0.25, 10, 0.25, st.cMode === "e" ? 2.75 : st.c, aTicks, [
        `Pay ve payda <span class="math-nowrap">c</span> tabanına geçer`,
        `Bölümün değeri <span class="math-nowrap">c</span> ile değişmez`,
        `Koşul: <span class="math-nowrap">c &gt; 0, c ≠ 1</span>`
      ], cChips);
    }

    html += sliderCardHtml("x0", "x₀ sürgüsü (İnceleme noktası)", "valX0", 0.25, 12, 0.25, st.x0, xTicks, [
      `Seçilen <span class="math-nowrap">x₀ &gt; 0</span> için değerler karşılaştırılır`,
      `Grafikte <span class="math-nowrap">P(x₀, y₀)</span> noktası izlenir`
    ]);

    ctrlStrip.innerHTML = html;

    // Bilgi düğmeleri
    ctrlStrip.querySelectorAll("[data-ctrl-info]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const infoEl = document.getElementById(`ctrlInfo_${btn.dataset.ctrlInfo}`);
        if (!infoEl) return;
        const willOpen = infoEl.hidden;
        infoEl.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
        btn.classList.toggle("active", willOpen);
      };
    });

    const ra = document.getElementById("r_a");
    if (ra) ra.oninput = e => {
      let v = Number(e.target.value);
      if (Math.abs(v - 1) < 1e-6) { v = st.a > 1 ? 0.75 : 1.25; ra.value = String(v); }
      st.a = v;
      st.aMode = Math.abs(v - 0.5) < 1e-6 ? "0.5" : Math.abs(v - 2) < 1e-6 ? "2" : Math.abs(v - 4) < 1e-6 ? "4" : Math.abs(v - 10) < 1e-6 ? "10" : "custom";
      syncAll();
    };
    ctrlStrip.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      clkSfx();
      st.aMode = b.dataset.a;
      st.a = st.aMode === "e" ? Math.E : Number(st.aMode);
      if (ra) ra.value = st.aMode === "e" ? "2.75" : String(st.a);
      syncAll();
    });

    const rc = document.getElementById("r_c");
    if (rc) rc.oninput = e => {
      let v = Number(e.target.value);
      if (Math.abs(v - 1) < 1e-6) { v = st.c > 1 ? 0.75 : 1.25; rc.value = String(v); }
      st.c = v;
      st.cMode = Math.abs(v - 0.5) < 1e-6 ? "0.5" : Math.abs(v - 2) < 1e-6 ? "2" : Math.abs(v - 10) < 1e-6 ? "10" : "custom";
      syncAll();
    };
    ctrlStrip.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
      clkSfx();
      st.cMode = b.dataset.c;
      st.c = st.cMode === "e" ? Math.E : Number(st.cMode);
      if (rc) rc.value = st.cMode === "e" ? "2.75" : String(st.c);
      syncAll();
    });

    const rb = document.getElementById("r_b");
    if (rb) rb.oninput = e => { st.b = Number(e.target.value); syncAll(); };

    const rm = document.getElementById("r_m");
    if (rm) rm.oninput = e => {
      let v = Number(e.target.value);
      if (Math.abs(v) < 1e-6) { v = st.m > 0 ? -0.5 : 0.5; rm.value = String(v); }
      st.m = v;
      syncAll();
    };

    const rn = document.getElementById("r_n");
    if (rn) rn.oninput = e => { st.n = Number(e.target.value); syncAll(); };

    const rx0 = document.getElementById("r_x0");
    if (rx0) rx0.oninput = e => { st.x0 = Number(e.target.value); syncAll(); };
  }

  function renderControls() {
    mountControlsForMode();

    const rules = getRuleTexts();
    stageLhsRule.innerHTML = rules.lhs;
    stageRhsRule.innerHTML = rules.rhs;
    stagePropNote.innerHTML = rules.note;
    propSummary.innerHTML = rules.summary;
    legLhs.innerHTML = rules.lhs;
    legRhs.innerHTML = rules.rhs;
    legRef.innerHTML = `y = ${logPlainTerm(st.aMode, st.a, "x", false)}`;

    const setVal = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const syncR = (id, v) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = String(v); };

    setVal("valA", baseLabel(st.aMode, st.a));
    syncR("r_a", st.aMode === "e" ? 2.75 : st.a);
    setVal("valB", fmt(st.b));
    syncR("r_b", st.b);
    setVal("valC", baseLabel(st.cMode, st.c));
    syncR("r_c", st.cMode === "e" ? 2.75 : st.c);
    setVal("valM", fmt(st.m));
    syncR("r_m", st.m);
    setVal("valN", fmt(st.n));
    syncR("r_n", st.n);
    setVal("valX0", fmt(st.x0));
    syncR("r_x0", st.x0);

    ctrlStrip.querySelectorAll("[data-a]").forEach(b => b.classList.toggle("active", b.dataset.a === st.aMode));
    ctrlStrip.querySelectorAll("[data-c]").forEach(b => b.classList.toggle("active", b.dataset.c === st.cMode));
  }

  // ── Sağ Sütun: 6 İşlem Özelliği Akordiyon Kartları ──────────────
  let panelMounted = false;
  function mountPanelOnce() {
    if (panelMounted) return;
    panelMounted = true;

    taskHost.innerHTML = `
      <div class="section-head">
        <span>İşlem Özellikleri</span>
        <button type="button" class="panel-icon-btn" id="btnHideRight" title="İşlem özellikleri panelini gizle" aria-label="İşlem özellikleri panelini gizle">▶</button>
      </div>
      <div class="acc-list" id="accList">
        ${PROP_DEFS.map(p => `
          <div class="acc-item" data-acc-item="${p.id}">
            <button type="button" class="acc-head" data-acc-head="${p.id}" aria-expanded="false" aria-controls="accBody_${p.id}">
              <span class="acc-title-wrap">
                <span class="acc-active-dot" aria-hidden="true"></span>
                <span class="prop-k" id="propK_${p.id}">${p.k}</span>
              </span>
              <span class="acc-right">
                <span class="acc-chevron" aria-hidden="true">▾</span>
              </span>
            </button>
            <div class="acc-body" id="accBody_${p.id}">
              <div class="prop-formula">${p.formulaHtml}</div>
              <div class="prop-desc">${p.desc}</div>
              <div class="prop-note">${p.noteHtml}</div>
              <button type="button" class="acc-action-btn" data-prop-action="${p.id}" aria-pressed="false" id="propAct_${p.id}">${p.openText}</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="transform-box" id="exploredStatus" style="margin-top:4px;">
        <strong>İnceleme Durumu:</strong> <span id="exploredCount">1</span> / ${PROP_DEFS.length} işlem özelliği grafik üzerinde incelendi.
      </div>
    `;

    const hideRightBtn = document.getElementById("btnHideRight");
    if (hideRightBtn) hideRightBtn.onclick = () => setPanelHidden("right", true);

    taskHost.querySelectorAll("[data-acc-head]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const pid = btn.dataset.accHead;
        st.openAccordion = st.openAccordion === pid ? null : pid;
        renderPanel();
      };
    });

    taskHost.querySelectorAll("[data-prop-action]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        switchMode(btn.dataset.propAction);
      };
    });
  }

  function switchMode(modeId) {
    const def = MODE_DEFAULTS[modeId];
    if (!def) return;
    st.mode = modeId;
    st.openAccordion = modeId;
    st.exploredModes.add(modeId);
    st.aMode = def.aMode;
    st.a = def.a;
    st.b = def.b;
    if (def.cMode) st.cMode = def.cMode;
    st.c = def.c;
    st.m = def.m;
    st.n = def.n;
    st.x0 = def.x0;
    st.cx = def.cx;
    st.cy = def.cy;
    st.scale = def.scale;
    st.showLhs = true;
    st.showRhs = true;
    st.showRef = true;
    mountedMode = null;
    syncAll();
  }

  function renderPanel() {
    mountPanelOnce();
    const exploredCount = st.exploredModes.size;
    const total = PROP_DEFS.length;
    document.getElementById("exploredCount").textContent = String(exploredCount);

    const btnDoneEl = document.getElementById("btnDone");
    if (btnDoneEl) {
      const allDone = exploredCount >= total;
      btnDoneEl.disabled = false;
      btnDoneEl.textContent = allDone
        ? "Simülasyonu Tamamla ✓"
        : `Simülasyonu Tamamla (${exploredCount} / ${total})`;
    }

    for (const p of PROP_DEFS) {
      const item = taskHost.querySelector(`[data-acc-item="${p.id}"]`);
      const head = taskHost.querySelector(`[data-acc-head="${p.id}"]`);
      const actEl = document.getElementById(`propAct_${p.id}`);
      const isAccOpen = st.openAccordion === p.id;
      const isGraphOpen = st.mode === p.id;
      const doneMark = st.exploredModes.has(p.id) && !isGraphOpen ? " ✓" : "";
      if (item) {
        item.classList.toggle("open", isAccOpen);
        item.classList.toggle("graph-active", isGraphOpen);
      }
      if (head) head.setAttribute("aria-expanded", String(isAccOpen));
      const kEl = document.getElementById(`propK_${p.id}`);
      if (kEl) kEl.textContent = `${p.k}${doneMark}`;
      if (actEl) {
        actEl.textContent = isGraphOpen ? p.activeText : p.openText;
        actEl.setAttribute("aria-pressed", String(isGraphOpen));
      }
    }
  }

  function syncAll() {
    renderControls();
    renderPanel();
    renderOverlayHud();
    drawGraph();
  }

  // ── Fare / Dokunmatik & Klavye Pan / Zoom ───────────────────────
  let isDragging = false;
  let lastX = 0, lastY = 0;

  canvas.addEventListener("pointerdown", e => {
    isDragging = true;
    canvas.classList.add("dragging");
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", e => {
    const rect = canvas.getBoundingClientRect();
    if (isDragging) {
      st.cx -= (e.clientX - lastX) / st.scale;
      st.cy += (e.clientY - lastY) / st.scale;
      lastX = e.clientX;
      lastY = e.clientY;
      drawGraph();
      return;
    }
    st.hoverWorldX = s2wX(e.clientX - rect.left);
    drawGraph();
  });

  const endDrag = () => {
    isDragging = false;
    canvas.classList.remove("dragging");
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("pointerleave", () => {
    st.hoverWorldX = null;
    if (!isDragging) drawGraph();
  });

  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const wxBefore = s2wX(sx), wyBefore = s2wY(sy);
    const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
    st.scale = Math.max(16, Math.min(180, st.scale * factor));
    st.cx = wxBefore - (sx - W / 2) / st.scale;
    st.cy = wyBefore + (sy - H / 2) / st.scale;
    drawGraph();
  }, { passive: false });

  document.getElementById("btnZoomIn").onclick = () => { clkSfx(); st.scale = Math.min(180, st.scale * 1.25); drawGraph(); };
  document.getElementById("btnZoomOut").onclick = () => { clkSfx(); st.scale = Math.max(16, st.scale / 1.25); drawGraph(); };
  document.getElementById("btnZoomReset").onclick = () => {
    clkSfx();
    const def = MODE_DEFAULTS[st.mode];
    st.cx = def.cx; st.cy = def.cy; st.scale = def.scale;
    drawGraph();
  };

  canvas.addEventListener("keydown", e => {
    const panStep = 36 / st.scale;
    if (e.key === "ArrowLeft") { e.preventDefault(); st.cx -= panStep; drawGraph(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); st.cx += panStep; drawGraph(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); st.cy += panStep; drawGraph(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); st.cy -= panStep; drawGraph(); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); st.scale = Math.min(180, st.scale * 1.25); drawGraph(); }
    else if (e.key === "-") { e.preventDefault(); st.scale = Math.max(16, st.scale / 1.25); drawGraph(); }
    else if (e.key === "0") {
      e.preventDefault();
      const def = MODE_DEFAULTS[st.mode];
      st.cx = def.cx; st.cy = def.cy; st.scale = def.scale;
      drawGraph();
    }
  });

  // ── Panel Gizleme ───────────────────────────────────────────────
  function setPanelHidden(side, hidden) {
    clkSfx();
    if (side === "left") {
      st.hideLeft = hidden;
      document.body.classList.toggle("hide-left", st.hideLeft);
    } else {
      st.hideRight = hidden;
      document.body.classList.toggle("hide-right", st.hideRight);
    }
    requestAnimationFrame(resizeCanvas);
  }
  document.getElementById("btnHideLeft").onclick = () => setPanelHidden("left", true);
  document.getElementById("btnShowLeft").onclick = () => setPanelHidden("left", false);
  document.getElementById("btnShowRight").onclick = () => setPanelHidden("right", false);

  // ── Tema (Sistem Otomatik + Çift Tema Düğmesi) ─────────────────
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
    if (shouldDraw) drawGraph();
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

  // ── Modal Odak Tuzağı ve Odak Dönüşü ───────────────────────────
  const helpModal = document.getElementById("helpModal");
  let activeModal = null;
  let lastModalTrigger = null;

  function getModalFocusable(modalEl) {
    if (!modalEl) return [];
    const selector = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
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
  const btnCloseHelp = document.getElementById("btnCloseHelp");
  if (btnCloseHelp) btnCloseHelp.onclick = () => { clkSfx(); closeModal(helpModal); };
  if (helpModal) helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  document.getElementById("btnStart").onclick = () => {
    clkSfx();
    st.started = true;
    closeModal(introModal, document.getElementById("r_a"));
    requestAnimationFrame(resizeCanvas);
  };
  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    switchMode(st.mode);
  };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const exploredCount = st.exploredModes.size;
    const doneMsg = exploredCount >= PROP_DEFS.length
      ? `${PROP_DEFS.length} işlem özelliğinin tamamını grafik üzerinde incelediniz. Simülasyon başarıyla tamamlandı.`
      : `${exploredCount} / ${PROP_DEFS.length} işlem özelliğini grafik üzerinde incelediniz. Dilerseniz pencereyi kapatarak kalan özellikleri de inceleyebilirsiniz.`;
    document.getElementById("doneText").textContent = doneMsg;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  if (doneModal) doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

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
      if (helpModal && !helpModal.hidden) closeModal(helpModal);
      else if (doneModal && !doneModal.hidden) closeModal(doneModal);
      else if (introModal && !introModal.hidden && st.started) closeModal(introModal, document.getElementById("r_a"));
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resizeCanvas()).observe(canvasWrap);
  }
  window.addEventListener("resize", resizeCanvas);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  syncAll();
  resizeCanvas();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
