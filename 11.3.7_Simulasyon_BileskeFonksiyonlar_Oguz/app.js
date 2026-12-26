(function () {
  "use strict";

  // ── 4 Fonksiyon Çifti Ailesi ───────────────────────────────────
  const NZ_VALS = [-3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3];

  const FAMILIES = {
    quadLin: {
      id: "quadLin",
      label: "Karesel + Doğrusal",
      general: "f(x) = (x − a)² + b, g(x) = cx + d (a, b, d ∈ ℝ, c ∈ ℝ\\{0})",
      defaults: { a: 1, b: -2, c: -1, d: 2 },
      presets: [{ label: "Çift İç Fonksiyon: a = 0", vals: { a: 0, b: -1, c: -1, d: 3 } }],
      sliders: {
        a: { min: -4, max: 4, step: 0.5, info: "Parabolün tepe noktasının apsisini değiştirir; a = 0 iken f çift fonksiyon olur." },
        b: { min: -4, max: 4, step: 0.5, info: "Parabolün tepe noktasının ordinatını (dikey ötelemesini) değiştirir." },
        c: { vals: NZ_VALS, info: "g fonksiyonunun eğimidir. Negatif olduğunda uç değerin türünü tersine çevirir (c ≠ 0)." },
        d: { min: -4, max: 4, step: 0.5, info: "g doğrusunun y eksenini kestiği noktayı değiştirir." }
      }
    },
    linear: {
      id: "linear",
      label: "Doğrusal + Doğrusal",
      general: "f(x) = ax + b, g(x) = cx + d (a, c ∈ ℝ\\{0}, b, d ∈ ℝ)",
      defaults: { a: 2, b: -2, c: -1, d: 3 },
      presets: [{ label: "Ters Çifti Dene: g = f⁻¹", vals: { a: 2, b: -2, c: 0.5, d: 1 } }],
      sliders: {
        a: { vals: NZ_VALS, info: "f doğrusal fonksiyonunun eğimidir (a ≠ 0)." },
        b: { min: -4, max: 4, step: 0.5, info: "f doğrusunun y eksenini kestiği noktayı değiştirir." },
        c: { vals: NZ_VALS, info: "g doğrusal fonksiyonunun eğimidir (c ≠ 0)." },
        d: { min: -4, max: 4, step: 0.5, info: "g doğrusunun y eksenini kestiği noktayı değiştirir." }
      }
    },
    sqrtLin: {
      id: "sqrtLin",
      label: "Köklü + Kısıtlı Doğrusal",
      general: "f: [a, ∞) → ℝ, f(x) = √(x − a) · g: (−∞, b] → ℝ, g(x) = cx + d (c ∈ ℝ\\{0})",
      defaults: { a: 1, b: 2, c: 2, d: 1 },
      presets: [{ label: "Boş Tanım Kümesi: b = −0,5", vals: { a: 1, b: -0.5, c: 2, d: 1 } }],
      sliders: {
        a: { min: -3, max: 4, step: 0.5, info: "f fonksiyonunun tanım kümesi [a, ∞) aralığının başlangıç noktasıdır." },
        b: { min: -1, max: 4, step: 0.5, info: "g fonksiyonunun tanım sınırıdır. b < 0 olduğunda bileşkenin tanım kümesi boş küme olur." },
        c: { vals: NZ_VALS, info: "g fonksiyonunun eğimidir (c ≠ 0)." },
        d: { min: -4, max: 4, step: 0.5, info: "g doğrusunun y eksenini kestiği noktayı değiştirir." }
      }
    },
    linQuad: {
      id: "linQuad",
      label: "Doğrusal + Karesel",
      general: "f(x) = ax + b, g(x) = cx² + d (a, c ∈ ℝ\\{0}, b, d ∈ ℝ)",
      defaults: { a: 1, b: 1, c: 1, d: -2 },
      presets: [{ label: "b = 0 (f Tek Fonksiyon)", vals: { a: 1, b: 0, c: 1, d: -2 } }],
      sliders: {
        a: { vals: NZ_VALS, info: "f doğrusal fonksiyonunun eğimidir (a ≠ 0)." },
        b: { min: -4, max: 4, step: 0.5, info: "f doğrusunun dikey ötelemesidir; b = 0 iken f tek fonksiyon olur." },
        c: { vals: NZ_VALS, info: "g parabolünün başkatsayısıdır; işaret kolların yönünü belirler (c ≠ 0)." },
        d: { min: -4, max: 4, step: 0.5, info: "g parabolünün tepe noktasının ordinatını değiştirir." }
      }
    }
  };

  const PROP_DEFS = [
    { id: "trace", k: "Geometrik Bileşke İzleme", desc: "y = x yansıma çizgisi üzerinden x₀ → f(x₀) → g(f(x₀)) iki aşamalı geçişini gösterir.", openText: "İzleme Kılavuzunu Aç", closeText: "İzleme Kılavuzunu Kapat" },
    { id: "order", k: "İşlem Sırası: g ∘ f ve f ∘ g", desc: "İki farklı işlem sırasının grafiklerini aynı koordinat düzleminde karşılaştırır.", openText: "f ∘ g Grafiğini Karşılaştır", closeText: "Karşılaştırmayı Kapat" },
    { id: "domain", k: "Tanım ve Görüntü Kümesi", desc: "Tanımlı x aralığını ve seçilen noktanın eksen izdüşümlerini gösterir.", openText: "Tanım Bölgesini Göster", closeText: "Tanım Bölgesini Kapat" },
    { id: "mono", k: "Artanlık–Azalanlık ve Uç Değer", desc: "x₁ ve x₂ noktalarındaki değişimi ve varsa maksimum/minimum noktasını vurgular.", openText: "Değişim Yönünü İncele", closeText: "Değişim Gösterimini Kapat" },
    { id: "zero", k: "Sıfırları ve İşaret Bölgeleri", desc: "Fonksiyonun x eksenini kestiği noktaları ve pozitif/negatif bölgeleri gösterir.", openText: "Sıfırları ve İşaretleri Göster", closeText: "İşaret Gösterimini Kapat" },
    { id: "bijective", k: "Bire Birlik (Yatay Doğru Testi)", desc: "Hareketli y = c doğrusunun (g ∘ f) grafiğiyle kesişim sayısını inceler.", openText: "Yatay Doğru Testini Aç", closeText: "Yatay Doğru Testini Kapat" },
    { id: "parity", k: "Teklik–Çiftlik ve Simetri", desc: "y = (g ∘ f)(−x) eğrisi ile simetrik noktaları karşılaştırarak simetriyi gösterir.", openText: "Simetri İncelemesini Aç", closeText: "Simetri Gösterimini Kapat" }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    sound: true,
    theme: "light",
    hideLeft: false,
    propsOpen: false,
    fam: "quadLin",
    a: 1, b: -2, c: -1, d: 2,
    cx: 0.5, cy: 1, scale: 46,
    activeProp: null,
    openAccordion: null,
    traceX: 2,
    orderX: 1,
    domX: 2,
    monoX1: -1,
    monoDx: 1.5,
    hlineY: 2,
    parityX: 1.5,
    mobileSlider: "a",
    mobileTransformOpen: false,
    exploredProps: new Set()
  };

  function nearestIdx(arr, val) {
    let best = 0, bestD = Infinity;
    for (let i = 0; i < arr.length; i++) {
      const d = Math.abs(arr[i] - val);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }

  // ── Ses ────────────────────────────────────────────────────────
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
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (d || 0.09));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const clkSfx = () => beep(420, 0.04, "sine");

  // ── Biçimlendirme ──────────────────────────────────────────────
  function fmt(n) {
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n) < 1e-9) return "0";
    if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n)).replace("-", "−");
    return n.toFixed(2).replace(/\.?0+$/, "").replace(".", ",").replace("-", "−");
  }

  function fmtSignedTerm(val, isFirst) {
    if (Math.abs(val) < 1e-9) return isFirst ? "0" : "";
    const absStr = fmt(Math.abs(val));
    if (isFirst) return val < 0 ? `−${absStr}` : absStr;
    return val < 0 ? ` − ${absStr}` : ` + ${absStr}`;
  }

  function fmtCoef(val, varStr, isFirst) {
    if (Math.abs(val) < 1e-9) return "";
    const sign = val < 0 ? (isFirst ? "−" : " − ") : (isFirst ? "" : " + ");
    const mag = Math.abs(val);
    const num = Math.abs(mag - 1) < 1e-9 ? "" : fmt(mag);
    return `${sign}${num}${varStr}`;
  }

  function fmtPoly2(A, B, C) {
    const parts = [];
    const t2 = fmtCoef(A, "x²", parts.length === 0);
    if (t2) parts.push(t2);
    const t1 = fmtCoef(B, "x", parts.length === 0);
    if (t1) parts.push(t1);
    if (Math.abs(C) > 1e-9 || parts.length === 0) parts.push(fmtSignedTerm(C, parts.length === 0));
    return parts.join("");
  }

  function fmtLin(m, n) {
    const parts = [];
    const t1 = fmtCoef(m, "x", true);
    if (t1) parts.push(t1);
    if (Math.abs(n) > 1e-9 || parts.length === 0) parts.push(fmtSignedTerm(n, parts.length === 0));
    return parts.join("");
  }

  function fmtShiftSq(h) {
    if (Math.abs(h) < 1e-9) return "x²";
    const op = h > 0 ? "−" : "+";
    return `(x ${op} ${fmt(Math.abs(h))})²`;
  }

  function fmtShiftSqrt(h) {
    if (Math.abs(h) < 1e-9) return "√x";
    const op = h > 0 ? "−" : "+";
    return `√(x ${op} ${fmt(Math.abs(h))})`;
  }

  // ── Matematiksel Değerlendirme ─────────────────────────────────
  function evalF(x) {
    const { a, b, fam } = st;
    if (fam === "quadLin") return (x - a) * (x - a) + b;
    if (fam === "linear") return a * x + b;
    if (fam === "sqrtLin") return x < a - 1e-9 ? NaN : Math.sqrt(Math.max(0, x - a));
    return a * x + b;
  }

  function evalG(x) {
    const { b, c, d, fam } = st;
    if (fam === "quadLin") return c * x + d;
    if (fam === "linear") return c * x + d;
    if (fam === "sqrtLin") return x > b + 1e-9 ? NaN : c * x + d;
    return c * x * x + d;
  }

  function evalComp(x) {
    const fx = evalF(x);
    if (!Number.isFinite(fx)) return NaN;
    return evalG(fx);
  }

  function evalFog(x) {
    const gx = evalG(x);
    if (!Number.isFinite(gx)) return NaN;
    return evalF(gx);
  }

  function getCompDomain() {
    if (st.fam !== "sqrtLin") return { type: "all", text: "ℝ" };
    if (st.b < -1e-9) return { type: "empty", text: "∅ (boş küme)" };
    const max = st.a + st.b * st.b;
    return { type: "interval", min: st.a, max, text: `[${fmt(st.a)}, ${fmt(max)}]` };
  }

  function getCompRange() {
    const dom = getCompDomain();
    if (dom.type === "empty") return { text: "∅" };
    const { a, b, c, d, fam } = st;
    if (fam === "quadLin") {
      const v = c * b + d;
      return c > 0 ? { text: `[${fmt(v)}, ∞)` } : { text: `(−∞, ${fmt(v)}]` };
    }
    if (fam === "linear") return { text: "ℝ" };
    if (fam === "sqrtLin") {
      const y0 = d, y1 = c * b + d;
      const lo = Math.min(y0, y1), hi = Math.max(y0, y1);
      return { text: `[${fmt(lo)}, ${fmt(hi)}]` };
    }
    return c > 0 ? { text: `[${fmt(d)}, ∞)` } : { text: `(−∞, ${fmt(d)}]` };
  }

  function getCompExtremum() {
    const dom = getCompDomain();
    if (dom.type === "empty") return null;
    const { a, b, c, d, fam } = st;
    if (fam === "quadLin") return { kind: c > 0 ? "Minimum" : "Maksimum", x: a, y: c * b + d };
    if (fam === "linQuad") return { kind: c > 0 ? "Minimum" : "Maksimum", x: -b / a, y: d };
    if (fam === "sqrtLin") {
      const y0 = d, y1 = c * b + d;
      return c > 0
        ? { kind: "Minimum", x: dom.min, y: y0, other: { kind: "Maksimum", x: dom.max, y: y1 } }
        : { kind: "Maksimum", x: dom.min, y: y0, other: { kind: "Minimum", x: dom.max, y: y1 } };
    }
    return null;
  }

  function getCompZeros() {
    const dom = getCompDomain();
    if (dom.type === "empty") return [];
    const { a, b, c, d, fam } = st;
    if (fam === "quadLin") {
      const rhs = -(b + d / c);
      if (rhs < -1e-9) return [];
      if (Math.abs(rhs) < 1e-9) return [a];
      const s = Math.sqrt(rhs);
      return [a - s, a + s].sort((u, v) => u - v);
    }
    if (fam === "linear") return [-(c * b + d) / (c * a)];
    if (fam === "sqrtLin") {
      const u = -d / c;
      if (u < -1e-9 || u > b + 1e-9) return [];
      return [a + u * u];
    }
    // linQuad: c*(ax+b)^2 + d = 0
    const rhs = -d / c;
    if (rhs < -1e-9) return [];
    if (Math.abs(rhs) < 1e-9) return [-b / a];
    const s = Math.sqrt(rhs);
    return [(-b - s) / a, (-b + s) / a].sort((u, v) => u - v);
  }

  function isCompBijective() {
    const dom = getCompDomain();
    if (dom.type === "empty") return { ok: false, text: "Tanımsız (∅)" };
    if (st.fam === "linear" || st.fam === "sqrtLin") return { ok: true, text: "Bire bir" };
    return { ok: false, text: "Bire bir değil" };
  }

  function getCompParity() {
    const dom = getCompDomain();
    if (dom.type === "empty") return "Tanımsız";
    const { a, b, c, d, fam } = st;
    if (fam === "quadLin") return Math.abs(a) < 1e-9 ? "Çift fonksiyon" : "Ne tek ne çift";
    if (fam === "linear") {
      const n = c * b + d;
      return Math.abs(n) < 1e-9 ? "Tek fonksiyon" : "Ne tek ne çift";
    }
    if (fam === "linQuad") return Math.abs(b) < 1e-9 ? "Çift fonksiyon" : "Ne tek ne çift";
    return "Ne tek ne çift";
  }

  function getMonoSummary() {
    const dom = getCompDomain();
    if (dom.type === "empty") return "Tanımsız (∅)";
    const { a, c, fam } = st;
    if (fam === "linear") return c * a > 0 ? "ℝ üzerinde artan" : "ℝ üzerinde azalan";
    if (fam === "sqrtLin") return c > 0 ? `${dom.text} üzerinde artan` : `${dom.text} üzerinde azalan`;
    if (fam === "quadLin") {
      return c > 0
        ? `(−∞, ${fmt(a)}] azalan · [${fmt(a)}, ∞) artan`
        : `(−∞, ${fmt(a)}] artan · [${fmt(a)}, ∞) azalan`;
    }
    const vx = -st.b / a;
    return c > 0
      ? `(−∞, ${fmt(vx)}] azalan · [${fmt(vx)}, ∞) artan`
      : `(−∞, ${fmt(vx)}] artan · [${fmt(vx)}, ∞) azalan`;
  }

  function areCompositionsEqual() {
    if (st.fam === "sqrtLin") return false;
    const tests = [-2, -0.5, 0.5, 1.5, 3];
    return tests.every(x => {
      const v1 = evalComp(x), v2 = evalFog(x);
      return Number.isFinite(v1) && Number.isFinite(v2) && Math.abs(v1 - v2) < 1e-6;
    });
  }

  function getAlgebraStrings() {
    const { a, b, c, d, fam } = st;
    if (fam === "quadLin") {
      const fStr = `${fmtShiftSq(a)}${Math.abs(b) > 1e-9 ? fmtSignedTerm(b, false) : ""}`;
      const gStr = fmtLin(c, d);
      const gofStr = fmtPoly2(c, -2 * c * a, c * a * a + c * b + d);
      const fogStr = fmtPoly2(c * c, 2 * c * (d - a), (d - a) * (d - a) + b);
      return { fStr, gStr, gofStr, fogStr };
    }
    if (fam === "linear") {
      const fStr = fmtLin(a, b);
      const gStr = fmtLin(c, d);
      const gofStr = fmtLin(c * a, c * b + d);
      const fogStr = fmtLin(a * c, a * d + b);
      return { fStr, gStr, gofStr, fogStr };
    }
    if (fam === "sqrtLin") {
      const fStr = fmtShiftSqrt(a);
      const gStr = fmtLin(c, d);
      const cTerm = Math.abs(c - 1) < 1e-9 ? "" : (Math.abs(c + 1) < 1e-9 ? "−" : fmt(c));
      const gofStr = `${cTerm}${fStr}${Math.abs(d) > 1e-9 ? fmtSignedTerm(d, false) : ""}`;
      const inner = fmtLin(c, d - a);
      const fogStr = `√(${inner})`;
      return { fStr, gStr, gofStr, fogStr };
    }
    const fStr = fmtLin(a, b);
    const gStr = fmtPoly2(c, 0, d);
    const gofStr = fmtPoly2(c * a * a, 2 * c * a * b, c * b * b + d);
    const fogStr = fmtPoly2(a * c, 0, a * d + b);
    return { fStr, gStr, gofStr, fogStr };
  }

  function buildObservationText() {
    const dom = getCompDomain();
    const { fam } = st;
    if (fam === "sqrtLin" && dom.type === "empty") {
      return `<strong>Canlı Gözlem:</strong> g fonksiyonunun tanım sınırı b = ${fmt(st.b)} &lt; 0 olduğu için f fonksiyonunun görüntü kümesindeki [0, ∞) elemanlarından hiçbiri (−∞, ${fmt(st.b)}] aralığında yer almaz; dolayısıyla g ∘ f fonksiyonunun tanım kümesi boş kümedir (∅).`;
    }
    if (fam === "linear" && Math.abs(st.c * st.a - 1) < 1e-6 && Math.abs(st.c * st.b + st.d) < 1e-6) {
      return `<strong>Canlı Gözlem:</strong> g fonksiyonu f fonksiyonunun tersine eşittir (g = f⁻¹); bu nedenle (g ∘ f)(x) = (f ∘ g)(x) = x olup sonuç doğrusal referans fonksiyona eşittir.`;
    }
    const eq = areCompositionsEqual();
    const eqTxt = eq ? "g ∘ f ve f ∘ g fonksiyonları birbirine eşittir." : "g ∘ f ve f ∘ g fonksiyonları birbirine eşit değildir.";
    return `<strong>Canlı Gözlem:</strong> Tanım kümesi <strong>${dom.text}</strong>, görüntü kümesi <strong>${getCompRange().text}</strong>. ${getMonoSummary()}. ${eqTxt}`;
  }

  // ── Canvas Grafik Motoru ───────────────────────────────────────
  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const canvasWrap = document.getElementById("canvasWrap");
  let W = 640, H = 420;

  function resizeCanvas() {
    const rect = canvasWrap.getBoundingClientRect();
    W = Math.max(260, Math.floor(rect.width));
    H = Math.max(210, Math.floor(rect.height));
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
    const raw = 66 / scale;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / pow;
    if (norm < 1.5) return 1 * pow;
    if (norm < 3.5) return 2 * pow;
    if (norm < 7.5) return 5 * pow;
    return 10 * pow;
  }

  function plotCurve(fn, color, lw, dash, xLo, xHi) {
    const startX = Math.max(s2wX(0) - 0.5, xLo === undefined ? -1e6 : xLo);
    const endX = Math.min(s2wX(W) + 0.5, xHi === undefined ? 1e6 : xHi);
    if (endX <= startX) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    let penDown = false;
    const step = (endX - startX) / Math.min(480, Math.max(160, W));
    for (let x = startX; x <= endX + step * 0.5; x += step) {
      const cx = Math.min(x, endX);
      const y = fn(cx);
      if (!Number.isFinite(y) || Math.abs(y) > 500) { penDown = false; continue; }
      const sx = w2sX(cx), sy = w2sY(y);
      if (!penDown) { ctx.moveTo(sx, sy); penDown = true; }
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawDot(x, y, color, r, surf) {
    const sx = w2sX(x), sy = w2sY(y);
    if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) return;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(sx, sy, r || 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = surf;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  function drawLabel(text, sx, sy, bg, fg) {
    ctx.save();
    ctx.font = "700 11.5px Segoe UI, system-ui, sans-serif";
    const padX = 5, h = 19, tw = ctx.measureText(text).width + padX * 2;
    const lx = Math.max(4, Math.min(W - tw - 4, sx));
    const ly = Math.max(4, Math.min(H - h - 4, sy));
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(lx, ly, tw, h, 5);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, lx + padX, ly + h / 2 + 0.5);
    ctx.restore();
  }

  function drawGraph() {
    ctx.clearRect(0, 0, W, H);
    const cs = getComputedStyle(document.documentElement);
    const cGrid = cs.getPropertyValue("--col-grid").trim() || "#DCE4F4";
    const cAxis = cs.getPropertyValue("--col-axis").trim() || "#142448";
    const cF = cs.getPropertyValue("--col-f").trim() || "#2563EB";
    const cG = cs.getPropertyValue("--col-g").trim() || "#D97706";
    const cComp = cs.getPropertyValue("--col-comp").trim() || "#0D9488";
    const cFog = cs.getPropertyValue("--col-fog").trim() || "#7C3AED";
    const cRay = cs.getPropertyValue("--col-ray").trim() || "#7C3AED";
    const cLim = cs.getPropertyValue("--col-limit").trim() || "#BE123C";
    const cZero = cs.getPropertyValue("--col-zero").trim() || "#096D60";
    const cBand = cs.getPropertyValue("--col-band").trim() || "rgba(13,148,136,0.15)";
    const cPos = cs.getPropertyValue("--col-pos").trim() || "rgba(13,148,136,0.24)";
    const cNeg = cs.getPropertyValue("--col-neg").trim() || "rgba(190,18,60,0.22)";
    const cSurf = cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF";

    // Grid
    const step = niceStep(st.scale);
    const xStart = Math.floor(s2wX(0) / step) * step;
    const xEnd = Math.ceil(s2wX(W) / step) * step;
    const yStart = Math.floor(s2wY(H) / step) * step;
    const yEnd = Math.ceil(s2wY(0) / step) * step;

    ctx.strokeStyle = cGrid;
    ctx.lineWidth = 1;
    for (let x = xStart; x <= xEnd + 1e-6; x += step) {
      const sx = w2sX(x);
      ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, H); ctx.stroke();
    }
    for (let y = yStart; y <= yEnd + 1e-6; y += step) {
      const sy = w2sY(y);
      ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(W, sy); ctx.stroke();
    }

    // Active Layer Background Bands
    const dom = getCompDomain();
    if (st.activeProp === "domain") {
      if (dom.type === "all") {
        ctx.fillStyle = cBand;
        ctx.fillRect(0, 0, W, H);
      } else if (dom.type === "interval") {
        ctx.fillStyle = cBand;
        ctx.fillRect(w2sX(dom.min), 0, w2sX(dom.max) - w2sX(dom.min), H);
      }
    }

    if (st.activeProp === "zero" && dom.type !== "empty") {
      const y0 = w2sY(0);
      const xLo = Math.max(s2wX(0), dom.type === "interval" ? dom.min : -1e5);
      const xHi = Math.min(s2wX(W), dom.type === "interval" ? dom.max : 1e5);
      if (xHi > xLo) {
        for (let px = Math.floor(w2sX(xLo)); px <= Math.ceil(w2sX(xHi)); px += 3) {
          const val = evalComp(s2wX(px));
          if (!Number.isFinite(val)) continue;
          ctx.fillStyle = val >= 0 ? cPos : cNeg;
          ctx.fillRect(px, y0 - 6, 3, 12);
        }
      }
    }

    // Axes
    const ox = w2sX(0), oy = w2sY(0);
    ctx.strokeStyle = cAxis;
    ctx.lineWidth = 1.6;
    if (oy >= 0 && oy <= H) { ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.stroke(); }
    if (ox >= 0 && ox <= W) { ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke(); }

    // Ticks & Labels
    ctx.fillStyle = cAxis;
    ctx.font = "700 11px Segoe UI, system-ui, sans-serif";
    ctx.textAlign = "center";
    const lxY = Math.max(12, Math.min(H - 6, oy + 14));
    for (let x = xStart; x <= xEnd + 1e-6; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      ctx.fillText(fmt(x), w2sX(x), lxY);
    }
    ctx.textAlign = "right";
    const lyX = Math.max(26, Math.min(W - 6, ox - 6));
    for (let y = yStart; y <= yEnd + 1e-6; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      ctx.fillText(fmt(y), lyX, w2sY(y) + 4);
    }

    // sqrtLin g domain boundary y = b
    if (st.fam === "sqrtLin") {
      ctx.save();
      ctx.strokeStyle = cLim;
      ctx.lineWidth = 1.9;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(0, w2sY(st.b));
      ctx.lineTo(W, w2sY(st.b));
      ctx.stroke();
      ctx.restore();
    }

    // Core Curves: f, g, (g ∘ f)
    plotCurve(evalF, cF, 2, [6, 5], st.fam === "sqrtLin" ? st.a : undefined, undefined);
    plotCurve(evalG, cG, 2, [6, 5], undefined, st.fam === "sqrtLin" ? st.b : undefined);
    if (dom.type === "interval") {
      plotCurve(evalComp, cComp, 3.2, null, dom.min, dom.max);
      drawDot(dom.min, evalComp(dom.min), cComp, 4.8, cSurf);
      drawDot(dom.max, evalComp(dom.max), cComp, 4.8, cSurf);
    } else if (dom.type === "all") {
      plotCurve(evalComp, cComp, 3.2, null);
    }

    // ── Layer Overlays ──────────────────────────────────────────
    if (st.activeProp === "trace") {
      plotCurve(x => x, cRay, 1.5, [4, 4]);
      const x0 = st.traceX;
      const fx = evalF(x0);
      const gfx = evalComp(x0);
      if (Number.isFinite(fx)) {
        ctx.save();
        ctx.strokeStyle = cRay;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(w2sX(x0), w2sY(0));
        ctx.lineTo(w2sX(x0), w2sY(fx));
        if (Number.isFinite(gfx)) {
          ctx.lineTo(w2sX(fx), w2sY(fx));
          ctx.lineTo(w2sX(fx), w2sY(gfx));
          ctx.lineTo(w2sX(x0), w2sY(gfx));
        }
        ctx.stroke();
        ctx.restore();
        drawDot(x0, fx, cF, 5, cSurf);
        if (Number.isFinite(gfx)) {
          drawDot(fx, gfx, cG, 5, cSurf);
          drawDot(x0, gfx, cComp, 6, cSurf);
          drawLabel(`(${fmt(x0)}, ${fmt(gfx)})`, w2sX(x0) + 8, w2sY(gfx) - 24, cSurf, cComp);
        } else {
          drawDot(fx, fx, cLim, 5.5, cSurf);
          drawLabel(`f(${fmt(x0)})=${fmt(fx)} tanımlı değil`, w2sX(fx) + 8, w2sY(fx) - 22, cSurf, cLim);
        }
      } else {
        drawDot(x0, 0, cLim, 5.5, cSurf);
      }
    }

    if (st.activeProp === "order") {
      plotCurve(evalFog, cFog, 2.8, [8, 6]);
      const x0 = st.orderX;
      const v1 = evalComp(x0), v2 = evalFog(x0);
      if (Number.isFinite(v1)) {
        drawDot(x0, v1, cComp, 5.6, cSurf);
        drawLabel(`(g∘f)(${fmt(x0)})=${fmt(v1)}`, w2sX(x0) + 8, w2sY(v1) - 20, cSurf, cComp);
      }
      if (Number.isFinite(v2)) {
        drawDot(x0, v2, cFog, 5.6, cSurf);
        drawLabel(`(f∘g)(${fmt(x0)})=${fmt(v2)}`, w2sX(x0) + 8, w2sY(v2) + 8, cSurf, cFog);
      }
    }

    if (st.activeProp === "domain") {
      const y = evalComp(st.domX);
      if (Number.isFinite(y)) {
        ctx.save();
        ctx.strokeStyle = cComp;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(w2sX(st.domX), w2sY(0));
        ctx.lineTo(w2sX(st.domX), w2sY(y));
        ctx.lineTo(w2sX(0), w2sY(y));
        ctx.stroke();
        ctx.restore();
        drawDot(st.domX, y, cComp, 5.8, cSurf);
        drawDot(st.domX, 0, cF, 4.4, cSurf);
        drawDot(0, y, cG, 4.4, cSurf);
      }
    }

    if (st.activeProp === "mono") {
      const x1 = st.monoX1, x2 = st.monoX1 + st.monoDx;
      const y1 = evalComp(x1), y2 = evalComp(x2);
      if (Number.isFinite(y1) && Number.isFinite(y2)) {
        ctx.save();
        ctx.strokeStyle = cRay;
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(w2sX(x1), w2sY(y1));
        ctx.lineTo(w2sX(x2), w2sY(y1));
        ctx.lineTo(w2sX(x2), w2sY(y2));
        ctx.stroke();
        ctx.restore();
        drawDot(x1, y1, cF, 5.4, cSurf);
        drawDot(x2, y2, cG, 5.4, cSurf);
      }
      const ext = getCompExtremum();
      if (ext) {
        drawDot(ext.x, ext.y, cComp, 6.2, cSurf);
        drawLabel(`${ext.kind}: (${fmt(ext.x)}, ${fmt(ext.y)})`, w2sX(ext.x) + 8, w2sY(ext.y) - 24, cSurf, cComp);
      }
    }

    if (st.activeProp === "zero") {
      getCompZeros().forEach(zx => {
        drawDot(zx, 0, cZero, 6, cSurf);
        drawLabel(`(${fmt(zx)}, 0)`, w2sX(zx) - 20, w2sY(0) + 12, cSurf, cZero);
      });
    }

    if (st.activeProp === "bijective") {
      const cy = st.hlineY;
      ctx.save();
      ctx.strokeStyle = cRay;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(0, w2sY(cy));
      ctx.lineTo(W, w2sY(cy));
      ctx.stroke();
      ctx.restore();
      const hits = findHorizIntersections(cy);
      hits.forEach(hx => {
        drawDot(hx, cy, cRay, 5.8, cSurf);
        drawLabel(`(${fmt(hx)}, ${fmt(cy)})`, w2sX(hx) + 7, w2sY(cy) - 22, cSurf, cRay);
      });
    }

    if (st.activeProp === "parity") {
      const dom2 = getCompDomain();
      if (dom2.type === "all") plotCurve(x => evalComp(-x), cRay, 2.2, [6, 5]);
      else if (dom2.type === "interval") plotCurve(x => evalComp(-x), cRay, 2.2, [6, 5], -dom2.max, -dom2.min);
      const a = st.parityX;
      const yp = evalComp(a), yn = evalComp(-a);
      if (Number.isFinite(yp) && Number.isFinite(yn)) {
        ctx.save();
        ctx.strokeStyle = cAxis;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(w2sX(-a), w2sY(yn));
        ctx.lineTo(w2sX(a), w2sY(yp));
        ctx.stroke();
        ctx.restore();
      }
      if (Number.isFinite(yp)) drawDot(a, yp, cF, 5.6, cSurf);
      if (Number.isFinite(yn)) drawDot(-a, yn, cG, 5.6, cSurf);
    }
  }

  function findHorizIntersections(yVal) {
    const dom = getCompDomain();
    if (dom.type === "empty") return [];
    const { a, b, c, d, fam } = st;
    if (fam === "quadLin") {
      const rhs = (yVal - d) / c - b;
      if (rhs < -1e-9) return [];
      if (Math.abs(rhs) < 1e-9) return [a];
      const s = Math.sqrt(rhs);
      return [a - s, a + s];
    }
    if (fam === "linear") return [(yVal - d) / c / a - b / a];
    if (fam === "sqrtLin") {
      const u = (yVal - d) / c;
      if (u < -1e-9 || u > b + 1e-9) return [];
      return [a + u * u];
    }
    const rhs = (yVal - d) / c;
    if (rhs < -1e-9) return [];
    if (Math.abs(rhs) < 1e-9) return [-b / a];
    const s = Math.sqrt(rhs);
    return [(-b - s) / a, (-b + s) / a];
  }

  // ── Overlay HUD ve Lejand Senkronizasyonu ──────────────────────
  const overlayHud = document.getElementById("overlayHud");

  function updateLegendVisibility() {
    const show = (id, cond) => { const el = document.getElementById(id); if (el) el.hidden = !cond; };
    show("legLimit", st.fam === "sqrtLin");
    show("legTrace", st.activeProp === "trace");
    show("legFog", st.activeProp === "order");
    show("legZero", st.activeProp === "zero");
    show("legBijective", st.activeProp === "bijective");
    show("legParity", st.activeProp === "parity");
  }

  function renderHud(forceRebuild) {
    if (!st.activeProp) {
      overlayHud.hidden = true;
      return;
    }
    overlayHud.hidden = false;
    const p = st.activeProp;

    if (forceRebuild || overlayHud.dataset.prop !== p) {
      overlayHud.dataset.prop = p;
      let ctrlHtml = "";
      let title = "";
      if (p === "trace") {
        title = "Geometrik Bileşke İzleme";
        ctrlHtml = `<div class="hud-ctrl"><label>x₀: <input type="range" id="hudTraceX" min="-3" max="5" step="0.5" value="${st.traceX}"></label><span id="hudReadout"></span></div>`;
      } else if (p === "order") {
        title = "İşlem Sırası: g ∘ f ve f ∘ g";
        ctrlHtml = `<div class="hud-ctrl"><label>x₀: <input type="range" id="hudOrderX" min="-3" max="5" step="0.5" value="${st.orderX}"></label><span id="hudReadout"></span></div>`;
      } else if (p === "domain") {
        title = "Tanım ve Görüntü Kümesi";
        ctrlHtml = `<div class="hud-ctrl"><label>x₀: <input type="range" id="hudDomX" min="-3" max="6" step="0.5" value="${st.domX}"></label><span id="hudReadout"></span></div>`;
      } else if (p === "mono") {
        title = "Artanlık–Azalanlık ve Uç Değer";
        ctrlHtml = `<div class="hud-ctrl"><label>x₁: <input type="range" id="hudMonoX1" min="-3" max="3" step="0.5" value="${st.monoX1}"></label><label>Δx: <input type="range" id="hudMonoDx" min="0.5" max="3" step="0.5" value="${st.monoDx}"></label></div><div id="hudReadout"></div>`;
      } else if (p === "zero") {
        title = "Sıfırları ve İşaret Bölgeleri";
        ctrlHtml = `<div id="hudReadout"></div>`;
      } else if (p === "bijective") {
        title = "Bire Birlik (Yatay Doğru Testi)";
        ctrlHtml = `<div class="hud-ctrl"><label>c: <input type="range" id="hudHline" min="-5" max="6" step="0.5" value="${st.hlineY}"></label><span id="hudReadout"></span></div>`;
      } else if (p === "parity") {
        title = "Teklik–Çiftlik ve Simetri";
        ctrlHtml = `<div class="hud-ctrl"><label>x₀: <input type="range" id="hudParX" min="0.5" max="3" step="0.5" value="${st.parityX}"></label><span id="hudReadout"></span></div>`;
      }
      overlayHud.innerHTML = `<div class="hud-top"><span class="hud-title">${title}</span><button type="button" class="hud-close" id="btnHudClose">Kapat</button></div>${ctrlHtml}`;
      document.getElementById("btnHudClose").onclick = () => { clkSfx(); st.activeProp = null; syncAll(); };

      const bind = (id, key) => {
        const el = document.getElementById(id);
        if (el) el.oninput = e => { st[key] = Number(e.target.value); syncAll(); };
      };
      bind("hudTraceX", "traceX");
      bind("hudOrderX", "orderX");
      bind("hudDomX", "domX");
      bind("hudMonoX1", "monoX1");
      bind("hudMonoDx", "monoDx");
      bind("hudHline", "hlineY");
      bind("hudParX", "parityX");
    }

    const ro = document.getElementById("hudReadout");
    if (!ro) return;
    if (p === "trace") {
      const fx = evalF(st.traceX), gfx = evalComp(st.traceX);
      if (!Number.isFinite(fx)) ro.textContent = `x₀ = ${fmt(st.traceX)} değeri f fonksiyonunun tanım kümesinde değildir.`;
      else if (!Number.isFinite(gfx)) ro.textContent = `f(${fmt(st.traceX)}) = ${fmt(fx)} değeri g fonksiyonunun tanım kümesinde değildir.`;
      else ro.textContent = `${fmt(st.traceX)} → f → ${fmt(fx)} → g → ${fmt(gfx)}`;
    } else if (p === "order") {
      const v1 = evalComp(st.orderX), v2 = evalFog(st.orderX);
      const eq = areCompositionsEqual();
      ro.textContent = `(g∘f)(${fmt(st.orderX)}) = ${fmt(v1)}, (f∘g)(${fmt(st.orderX)}) = ${fmt(v2)} · ${eq ? "İki fonksiyon birbirine eşittir." : "İki fonksiyon birbirine eşit değildir."}`;
    } else if (p === "domain") {
      const dom = getCompDomain();
      const y = evalComp(st.domX);
      ro.textContent = dom.type === "empty"
        ? "Tanım kümesi boş kümedir (∅)."
        : `Tanım: ${dom.text} · Görüntü: ${getCompRange().text} · (g∘f)(${fmt(st.domX)}) = ${fmt(y)}`;
    } else if (p === "mono") {
      const x1 = st.monoX1, x2 = x1 + st.monoDx;
      const y1 = evalComp(x1), y2 = evalComp(x2);
      if (!Number.isFinite(y1) || !Number.isFinite(y2)) ro.textContent = "Seçilen noktalardan en az biri tanım kümesi dışındadır.";
      else {
        const dir = y2 > y1 + 1e-6 ? "artmıştır (artan)" : (y2 < y1 - 1e-6 ? "azalmıştır (azalan)" : "değişmemiştir");
        ro.textContent = `x: ${fmt(x1)} → ${fmt(x2)} iken (g∘f): ${fmt(y1)} → ${fmt(y2)} (${dir}).`;
      }
    } else if (p === "zero") {
      const zs = getCompZeros();
      ro.textContent = zs.length === 0
        ? "Bu bileşke fonksiyonun gerçek sıfırı yoktur."
        : `Sıfırları: ${zs.map(z => `x = ${fmt(z)}`).join(", ")}. Yeşil şerit pozitif, kırmızı şerit negatif bölgeyi gösterir.`;
    } else if (p === "bijective") {
      const hits = findHorizIntersections(st.hlineY);
      const bij = isCompBijective();
      ro.textContent = `y = ${fmt(st.hlineY)} doğrusu grafiği ${hits.length} noktada kesmektedir · ${bij.text}.`;
    } else if (p === "parity") {
      const yp = evalComp(st.parityX), yn = evalComp(-st.parityX);
      ro.textContent = `(g∘f)(${fmt(st.parityX)}) = ${fmt(yp)}, (g∘f)(−${fmt(st.parityX)}) = ${fmt(yn)} · ${getCompParity()}.`;
    }
  }

  // ── Sol Panel: Aileler ve Sürgüler ─────────────────────────────
  function buildSliderTicks(def) {
    if (def.vals) {
      const vals = def.vals;
      const last = vals.length - 1;
      return `<div class="slider-ticks" aria-hidden="true">${vals.map((v, i) => {
        const isMajor = Number.isInteger(v);
        const showLbl = [-3, -2, -1, 1, 2, 3].includes(v);
        return `<span class="slider-tick${isMajor ? " major" : ""}" style="left:${((i / last) * 100).toFixed(2)}%"><span class="tick-mark"></span>${showLbl ? `<span class="tick-lbl">${fmt(v)}</span>` : ""}</span>`;
      }).join("")}</div>`;
    }
    const { min, max, step } = def;
    const count = Math.round((max - min) / step);
    const items = [];
    for (let i = 0; i <= count; i++) {
      const v = Number((min + i * step).toFixed(3));
      const pct = ((v - min) / (max - min)) * 100;
      const isZero = Math.abs(v) < 1e-6;
      const isMajor = Number.isInteger(v);
      items.push(`<span class="slider-tick${isMajor ? " major" : ""}${isZero ? " zero" : ""}" style="left:${pct.toFixed(2)}%"><span class="tick-mark"></span>${isMajor ? `<span class="tick-lbl">${fmt(v)}</span>` : ""}</span>`);
    }
    return `<div class="slider-ticks" aria-hidden="true">${items.join("")}</div>`;
  }

  function mountFamilyControls() {
    const fam = FAMILIES[st.fam];
    const presetRow = document.getElementById("presetRow");
    presetRow.innerHTML = fam.presets.map((pr, i) => `<button type="button" class="preset-btn" data-pr="${i}">${pr.label}</button>`).join("");
    presetRow.querySelectorAll("[data-pr]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        Object.assign(st, fam.presets[Number(btn.dataset.pr)].vals);
        if (st.fam === "linear") st.activeProp = "order";
        if (st.fam === "sqrtLin") st.activeProp = "domain";
        if (st.fam === "quadLin") st.activeProp = "parity";
        if (st.fam === "linQuad") st.activeProp = "parity";
        st.exploredProps.add(st.activeProp);
        mountFamilyControls();
        syncAll(true);
      };
    });

    const infoSvg = `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><circle cx="10" cy="5.4" r="1.8" fill="currentColor"/><rect x="8.5" y="8.8" width="3" height="6.8" rx="1.5" fill="currentColor"/></svg>`;
    const strip = document.getElementById("ctrlStrip");
    strip.innerHTML = ["a", "b", "c", "d"].map(k => {
      const def = fam.sliders[k];
      const inputAttrs = def.vals
        ? `min="0" max="${def.vals.length - 1}" step="1" value="${nearestIdx(def.vals, st[k])}"`
        : `min="${def.min}" max="${def.max}" step="${def.step}" value="${st[k]}"`;
      return `
        <div class="ctrl-card${st.mobileSlider === k ? " mobile-active" : ""}" data-ctrl-card="${k}">
          <div class="ctrl-top">
            <span class="ctrl-label-wrap">
              <span class="ctrl-label">${k} sürgüsü</span>
              <button type="button" class="ctrl-info-btn" data-cinfo="${k}" aria-expanded="false" aria-controls="cinfo_${k}" aria-label="${k} sürgüsü açıklaması">${infoSvg}</button>
            </span>
            <span class="ctrl-val" id="val_${k}">${fmt(st[k])}</span>
          </div>
          <div class="ctrl-sub" id="cinfo_${k}" hidden>${def.info}</div>
          <div class="slider-wrap">
            <input type="range" id="sl_${k}" ${inputAttrs} aria-label="${k} sürgüsü">
            ${buildSliderTicks(def)}
          </div>
        </div>
      `;
    }).join("");

    strip.querySelectorAll("[data-cinfo]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const el = document.getElementById(`cinfo_${btn.dataset.cinfo}`);
        const open = el.hidden;
        el.hidden = !open;
        btn.setAttribute("aria-expanded", String(open));
        btn.classList.toggle("active", open);
      };
    });

    ["a", "b", "c", "d"].forEach(k => {
      const sl = document.getElementById(`sl_${k}`);
      const def = fam.sliders[k];
      sl.oninput = e => {
        st[k] = def.vals ? def.vals[Number(e.target.value)] : Number(e.target.value);
        syncAll();
      };
    });

    document.querySelectorAll(".fam-btn").forEach(btn => {
      const act = btn.dataset.fam === st.fam;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-pressed", String(act));
    });
  }

  // ── Sağ Açılır-Kapanır Nitel Özellikler Menüsü ─────────────────
  let drawerMounted = false;
  function mountDrawerOnce() {
    if (drawerMounted) return;
    drawerMounted = true;
    const host = document.getElementById("taskHost");
    host.innerHTML = `
      <div class="section-head">
        <span>Nitel Özellikler</span>
        <button type="button" class="panel-icon-btn" id="btnCloseDrawer" aria-label="Menüyü kapat">✕</button>
      </div>
      <div class="acc-list">
        ${PROP_DEFS.map(p => `
          <div class="acc-item" id="acc_${p.id}">
            <button type="button" class="acc-head" data-acc="${p.id}" aria-expanded="false">
              <span class="acc-title-wrap"><span class="acc-active-dot" aria-hidden="true"></span><span class="prop-k">${p.k}</span></span>
              <span class="acc-right"><span class="prop-v" id="pv_${p.id}"></span><span class="acc-chevron" aria-hidden="true">▾</span></span>
            </button>
            <div class="acc-body">
              <p class="prop-desc">${p.desc}</p>
              <button type="button" class="acc-action-btn" data-toggle-prop="${p.id}">${p.openText}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("btnCloseDrawer").onclick = () => { clkSfx(); setPropsOpen(false); };
    host.querySelectorAll("[data-acc]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const id = btn.dataset.acc;
        st.openAccordion = st.openAccordion === id ? null : id;
        updateDrawerUI();
      };
    });
    host.querySelectorAll("[data-toggle-prop]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const id = btn.dataset.toggleProp;
        if (st.activeProp === id) {
          st.activeProp = null;
        } else {
          st.activeProp = id;
          st.exploredProps.add(id);
          setPropsOpen(false);
        }
        syncAll(true);
      };
    });
  }

  function updateDrawerUI() {
    mountDrawerOnce();
    const count = st.exploredProps.size;
    document.getElementById("propsMenuLabel").textContent = `Nitel Özellikler (${count} / ${PROP_DEFS.length})`;
    document.getElementById("btnDone").textContent = `Simülasyonu Tamamla (${count} / ${PROP_DEFS.length})`;
    document.getElementById("btnPropsMenu").classList.toggle("has-active-prop", !!st.activeProp);

    const setT = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    const dom = getCompDomain();
    setT("pv_trace", `x₀ = ${fmt(st.traceX)}`);
    setT("pv_order", areCompositionsEqual() ? "Eşit" : "Farklı");
    setT("pv_domain", dom.text);
    setT("pv_mono", getMonoSummary());
    const zs = getCompZeros();
    setT("pv_zero", zs.length === 0 ? "Yok" : zs.map(z => fmt(z)).join(", "));
    setT("pv_bijective", isCompBijective().text);
    setT("pv_parity", getCompParity());

    PROP_DEFS.forEach(p => {
      const item = document.getElementById(`acc_${p.id}`);
      const head = item.querySelector("[data-acc]");
      const actBtn = item.querySelector("[data-toggle-prop]");
      const isOpen = st.openAccordion === p.id;
      const isAct = st.activeProp === p.id;
      item.classList.toggle("open", isOpen);
      item.classList.toggle("graph-active", isAct);
      head.setAttribute("aria-expanded", String(isOpen));
      actBtn.textContent = isAct ? p.closeText : p.openText;
    });
  }

  function setPropsOpen(open) {
    st.propsOpen = !!open;
    document.body.classList.toggle("props-open", st.propsOpen);
    document.getElementById("rightPanel").setAttribute("aria-hidden", String(!st.propsOpen));
    document.getElementById("drawerBackdrop").hidden = !st.propsOpen;
    document.getElementById("btnPropsMenu").setAttribute("aria-expanded", String(st.propsOpen));
  }

  // ── Tüm Arayüzü Güncelle ───────────────────────────────────────
  function syncAll(forceHud) {
    const fam = FAMILIES[st.fam];
    const alg = getAlgebraStrings();
    document.getElementById("stageRefRule").textContent = `f(x) = ${alg.fStr}  ·  g(x) = ${alg.gStr}`;
    document.getElementById("formulaLive").textContent = `(g ∘ f)(x) = ${alg.gofStr}`;
    document.getElementById("domainNote").textContent = `Genel: ${fam.general}`;
    document.getElementById("transformDesc").innerHTML = buildObservationText();

    ["a", "b", "c", "d"].forEach(k => {
      const valTxt = fmt(st[k]);
      const vEl = document.getElementById(`val_${k}`);
      if (vEl) vEl.textContent = valTxt;
      const mvEl = document.getElementById(`mVal${k.toUpperCase()}`);
      if (mvEl) mvEl.textContent = valTxt;
      const sl = document.getElementById(`sl_${k}`);
      if (sl && document.activeElement !== sl) {
        const def = fam.sliders[k];
        sl.value = String(def.vals ? nearestIdx(def.vals, st[k]) : st[k]);
      }
    });

    updateLegendVisibility();
    updateDrawerUI();
    renderHud(!!forceHud);
    drawGraph();
  }

  // ── Aile Değiştirme ve Sıfırlama ───────────────────────────────
  document.querySelectorAll(".fam-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      st.fam = btn.dataset.fam;
      Object.assign(st, FAMILIES[st.fam].defaults);
      if (st.fam === "sqrtLin") { st.cx = 2.5; st.cy = 2; st.scale = 52; st.domX = 2; st.traceX = 2; }
      else { st.cx = 0.5; st.cy = 1; st.scale = 46; }
      mountFamilyControls();
      syncAll(true);
    };
  });

  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    Object.assign(st, FAMILIES[st.fam].defaults);
    st.cx = st.fam === "sqrtLin" ? 2.5 : 0.5;
    st.cy = st.fam === "sqrtLin" ? 2 : 1;
    st.scale = st.fam === "sqrtLin" ? 52 : 46;
    mountFamilyControls();
    syncAll(true);
  };

  // Mobil sürgü sekmeleri
  document.querySelectorAll("[data-ms]").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      st.mobileSlider = btn.dataset.ms;
      document.querySelectorAll("[data-ms]").forEach(b => {
        const act = b.dataset.ms === st.mobileSlider;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", String(act));
      });
      document.querySelectorAll("[data-ctrl-card]").forEach(c => {
        c.classList.toggle("mobile-active", c.dataset.ctrlCard === st.mobileSlider);
      });
    };
  });

  // Mobil canlı gözlem açılır başlığı
  document.getElementById("btnTransformToggle").onclick = () => {
    clkSfx();
    st.mobileTransformOpen = !st.mobileTransformOpen;
    document.getElementById("transformWrap").classList.toggle("open", st.mobileTransformOpen);
    document.getElementById("btnTransformToggle").setAttribute("aria-expanded", String(st.mobileTransformOpen));
  };

  // Sol panel gizle / göster & çekmece aç / kapat
  document.getElementById("btnHideLeft").onclick = () => {
    clkSfx(); st.hideLeft = true; document.body.classList.add("hide-left"); resizeCanvas();
  };
  document.getElementById("btnShowLeft").onclick = () => {
    clkSfx(); st.hideLeft = false; document.body.classList.remove("hide-left"); resizeCanvas();
  };
  document.getElementById("btnPropsMenu").onclick = () => { clkSfx(); setPropsOpen(!st.propsOpen); };
  document.getElementById("drawerBackdrop").onclick = () => setPropsOpen(false);

  // ── Grafik Sürükleme, Yakınlaştırma ve Dokunmatik Kilit ─────────
  let dragMode = null, dragStartX = 0, dragStartY = 0, startCx = 0, startCy = 0;

  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch" && !canvas.classList.contains("touch-pan")) return;
    canvas.setPointerCapture(e.pointerId);
    const rect = canvas.getBoundingClientRect();
    const py = e.clientY - rect.top;
    if (st.activeProp === "bijective" && Math.abs(py - w2sY(st.hlineY)) < 14) {
      dragMode = "hline";
      canvas.classList.add("dragging-hline");
    } else {
      dragMode = "pan";
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      startCx = st.cx;
      startCy = st.cy;
      canvas.classList.add("dragging");
    }
  });

  canvas.addEventListener("pointermove", e => {
    if (!dragMode) return;
    if (dragMode === "hline") {
      const rect = canvas.getBoundingClientRect();
      const wy = Math.round(s2wY(e.clientY - rect.top) * 2) / 2;
      st.hlineY = Math.max(-6, Math.min(8, wy));
      const hl = document.getElementById("hudHline");
      if (hl) hl.value = String(st.hlineY);
      syncAll();
    } else {
      st.cx = startCx - (e.clientX - dragStartX) / st.scale;
      st.cy = startCy + (e.clientY - dragStartY) / st.scale;
      drawGraph();
    }
  });

  const endDrag = () => {
    dragMode = null;
    canvas.classList.remove("dragging", "dragging-hline");
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    const f = e.deltaY < 0 ? 1.12 : 0.89;
    st.scale = Math.max(18, Math.min(120, st.scale * f));
    drawGraph();
  }, { passive: false });

  canvas.addEventListener("keydown", e => {
    const pan = 0.8;
    if (e.key === "ArrowLeft") { st.cx -= pan; drawGraph(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { st.cx += pan; drawGraph(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { st.cy += pan; drawGraph(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { st.cy -= pan; drawGraph(); e.preventDefault(); }
    else if (e.key === "+" || e.key === "=") { st.scale = Math.min(120, st.scale * 1.18); drawGraph(); e.preventDefault(); }
    else if (e.key === "-") { st.scale = Math.max(18, st.scale * 0.85); drawGraph(); e.preventDefault(); }
    else if (e.key === "0") { st.cx = 0.5; st.cy = 1; st.scale = 46; drawGraph(); e.preventDefault(); }
  });

  document.getElementById("btnTouchPan").onclick = () => {
    clkSfx();
    const on = canvas.classList.toggle("touch-pan");
    const b = document.getElementById("btnTouchPan");
    b.setAttribute("aria-label", on ? "Grafiği kilitle" : "Grafiğin kilidini aç");
    b.setAttribute("title", on ? "Grafiği kilitle" : "Grafiğin kilidini aç");
  };

  document.getElementById("btnZoomIn").onclick = () => { st.scale = Math.min(120, st.scale * 1.2); drawGraph(); };
  document.getElementById("btnZoomOut").onclick = () => { st.scale = Math.max(18, st.scale * 0.82); drawGraph(); };
  document.getElementById("btnZoomReset").onclick = () => {
    st.cx = st.fam === "sqrtLin" ? 2.5 : 0.5;
    st.cy = st.fam === "sqrtLin" ? 2 : 1;
    st.scale = st.fam === "sqrtLin" ? 52 : 46;
    drawGraph();
  };

  // ── Tema, Ses ve Modallar ──────────────────────────────────────
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme"), document.getElementById("btnModalTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtns.forEach(b => {
      b.innerHTML = isDark ? sunSvg : moonSvg;
      b.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
      b.setAttribute("aria-pressed", String(isDark));
    });
    drawGraph();
  }
  themeBtns.forEach(b => { b.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light"); }; });
  if (darkMql && typeof darkMql.addEventListener === "function") {
    darkMql.addEventListener("change", e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light"); });
  }
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");

  document.getElementById("btnStart").onclick = () => { clkSfx(); introModal.hidden = true; resizeCanvas(); };
  document.getElementById("btnHelp").onclick = () => { clkSfx(); helpModal.hidden = false; };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); helpModal.hidden = true; };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) helpModal.hidden = true; });

  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const count = st.exploredProps.size;
    document.getElementById("doneText").textContent = count === PROP_DEFS.length
      ? `${PROP_DEFS.length} nitel özellik katmanının tamamını incelediniz.`
      : `${PROP_DEFS.length} nitel özellik katmanından ${count} tanesini incelediniz. Dilerseniz pencereyi kapatıp kalan katmanları da keşfedebilirsiniz.`;
    setPropsOpen(false);
    doneModal.hidden = false;
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); doneModal.hidden = true; };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) doneModal.hidden = true; });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!helpModal.hidden) helpModal.hidden = true;
      else if (!doneModal.hidden) doneModal.hidden = true;
      else if (st.propsOpen) setPropsOpen(false);
    }
  });

  window.addEventListener("resize", resizeCanvas);
  if (window.ResizeObserver) new ResizeObserver(resizeCanvas).observe(canvasWrap);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light");
  mountFamilyControls();
  syncAll();
  resizeCanvas();
})();
