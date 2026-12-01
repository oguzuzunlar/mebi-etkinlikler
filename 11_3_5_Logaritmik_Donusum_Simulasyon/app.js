"use strict";
/* Logaritmik Dönüşüm ve Doğrulama Stüdyosu (MAT.11.3.5)
   3 Mod: Dönüşüm & Nitel Özellikler + Grafiksel Doğrulama + Gerçek Yaşam Sıvı Derinliği Modeli */

(function () {
  var audioCtx = null;
  var soundOn = true;

  function playSfx(kind) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime;
      function note(f1, f2, dur, type, vol, delay) {
        var o = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        o.type = type || "sine";
        o.frequency.setValueAtTime(f1, now + delay);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, now + delay + dur);
        g.gain.setValueAtTime(0.0001, now + delay);
        g.gain.exponentialRampToValueAtTime(vol || 0.06, now + delay + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + delay);
        o.stop(now + delay + dur + 0.02);
      }
      if (kind === "tick") note(620, 660, 0.04, "sine", 0.03, 0);
      else if (kind === "click") note(520, 680, 0.07, "triangle", 0.055, 0);
      else if (kind === "ok") {
        note(523.25, 523.25, 0.11, "triangle", 0.07, 0);
        note(659.25, 659.25, 0.12, "triangle", 0.07, 0.09);
        note(783.99, 1046.5, 0.22, "triangle", 0.075, 0.19);
      }
    } catch (e) {}
  }

  function typeset(node) {
    if (!node || !window.MathJax || typeof window.MathJax.typesetPromise !== "function") return;
    try {
      if (typeof window.MathJax.typesetClear === "function") window.MathJax.typesetClear([node]);
      window.MathJax.typesetPromise([node]).catch(function () {});
    } catch (e) {}
  }

  function fmt(n) {
    if (Math.abs(n) < 1e-9) return "0";
    var r = Math.round(n * 100) / 100;
    return String(r).replace(".", ",").replace("-", "−");
  }

  var BASES = [
    { val: 1 / 3, label: "1/3", tex: "\\frac{1}{3}" },
    { val: 0.5, label: "1/2", tex: "\\frac{1}{2}" },
    { val: 2, label: "2", tex: "2" },
    { val: Math.E, label: "e", tex: "\\mathrm{e}" },
    { val: 3, label: "3", tex: "3" },
    { val: 5, label: "5", tex: "5" },
    { val: 10, label: "10", tex: "10" }
  ];

  var PRESETS = [
    { name: "\\(\\log_{2}\\mathrm{x}\\)", bIdx: 2, k: 1, m: 1, r: 0, s: 0 },
    { name: "\\(\\log_{\\frac{1}{3}}\\mathrm{x}\\)", bIdx: 0, k: 1, m: 1, r: 0, s: 0 },
    { name: "\\(4\\log_{2}(\\mathrm{x}-1)\\)", bIdx: 2, k: 4, m: 1, r: -1, s: 0 },
    { name: "\\(-\\log_{\\frac{1}{2}}(\\mathrm{x}-1)\\)", bIdx: 1, k: -1, m: 1, r: -1, s: 0 },
    { name: "\\(\\ln\\mathrm{x}-2\\)", bIdx: 3, k: 1, m: 1, r: 0, s: -2 },
    { name: "\\(\\log_{2}(3\\mathrm{x}-6)\\)", bIdx: 2, k: 1, m: 3, r: -6, s: 0 }
  ];

  var state = {
    mode: "transform", // "transform" | "verify" | "model"
    bIdx: 2, k: 1, m: 1, r: 0, s: 0,
    verifyCase: 0, va: 2, vb: 3,
    modelH: 15,
    completed: false
  };

  var el = {
    controls: document.getElementById("controlsPane"),
    stage: document.getElementById("stagePane"),
    inspect: document.getElementById("inspectPane"),
    tabs: document.getElementById("modeTabs"),
    statusMsg: document.getElementById("statusMsg"),
    completeBtn: document.getElementById("completeBtn"),
    soundBtn: document.getElementById("soundBtn"),
    themeBtn: document.getElementById("themeBtn"),
    fsBtn: document.getElementById("fsBtn"),
    helpBtn: document.getElementById("helpBtn"),
    introModal: document.getElementById("introModal"),
    introTitle: document.getElementById("introTitle"),
    mThemeBtn: document.getElementById("mThemeBtn"),
    mFsBtn: document.getElementById("mFsBtn"),
    startBtn: document.getElementById("startBtn")
  };

  function buildGraphSvg(opts) {
    var W = 560, H = 370, xMin = opts.xMin || -5, xMax = opts.xMax || 10, yMin = opts.yMin || -5, yMax = opts.yMax || 6;
    var pad = 36;
    var sx = function (x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); };
    var sy = function (y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); };
    var night = document.documentElement.getAttribute("data-theme") === "night";
    var gridCol = night ? "rgba(148,163,184,0.16)" : "rgba(15,30,54,0.10)";
    var axisCol = night ? "#94a3b8" : "#334155";

    var out = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (opts.aria || "Logaritmik fonksiyon grafiği") + '">';
    out += '<defs><marker id="axisArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="' + axisCol + '"/></marker>';
    out += '<linearGradient id="mainCurve" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0d9488"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs>';

    // Tanımsız bölge gölgesi
    if (typeof opts.boundaryX === "number" && opts.boundaryX >= xMin && opts.boundaryX <= xMax) {
      var bx = sx(opts.boundaryX);
      var shadeCol = night ? "rgba(244,63,94,0.10)" : "rgba(244,63,94,0.07)";
      if (opts.domainRight) {
        out += '<rect x="' + pad + '" y="' + pad + '" width="' + Math.max(0, bx - pad).toFixed(1) + '" height="' + (H - 2 * pad) + '" fill="' + shadeCol + '"/>';
      } else {
        out += '<rect x="' + bx.toFixed(1) + '" y="' + pad + '" width="' + Math.max(0, W - pad - bx).toFixed(1) + '" height="' + (H - 2 * pad) + '" fill="' + shadeCol + '"/>';
      }
      out += '<line x1="' + bx.toFixed(1) + '" y1="' + pad + '" x2="' + bx.toFixed(1) + '" y2="' + (H - pad) + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 4"/>';
      out += '<text x="' + (bx + 6).toFixed(1) + '" y="' + (pad + 14) + '" fill="#e11d48" font-size="11" font-weight="800">x = ' + fmt(opts.boundaryX) + "</text>";
    }

    // Izgara
    for (var gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      out += '<line x1="' + sx(gx).toFixed(1) + '" y1="' + pad + '" x2="' + sx(gx).toFixed(1) + '" y2="' + (H - pad) + '" stroke="' + gridCol + '" stroke-width="1"/>';
    }
    for (var gy = Math.ceil(yMin); gy <= Math.floor(yMax); gy++) {
      out += '<line x1="' + pad + '" y1="' + sy(gy).toFixed(1) + '" x2="' + (W - pad) + '" y2="' + sy(gy).toFixed(1) + '" stroke="' + gridCol + '" stroke-width="1"/>';
    }

    // Eksenler (her iki uçta MEB standart okları + orijinde O etiketi)
    out += '<line x1="' + (pad - 8) + '" y1="' + sy(0).toFixed(1) + '" x2="' + (W - pad + 8) + '" y2="' + sy(0).toFixed(1) + '" stroke="' + axisCol + '" stroke-width="1.8" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>';
    out += '<line x1="' + sx(0).toFixed(1) + '" y1="' + (H - pad + 8) + '" x2="' + sx(0).toFixed(1) + '" y2="' + (pad - 8) + '" stroke="' + axisCol + '" stroke-width="1.8" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>';
    out += '<text x="' + (W - pad + 15) + '" y="' + (sy(0) + 4).toFixed(1) + '" fill="' + axisCol + '" font-size="13" font-weight="800">x</text>';
    out += '<text x="' + (sx(0) + 9).toFixed(1) + '" y="' + (pad - 10) + '" fill="' + axisCol + '" font-size="13" font-weight="800">y</text>';
    out += '<text x="' + (sx(0) - 13).toFixed(1) + '" y="' + (sy(0) + 15).toFixed(1) + '" fill="' + axisCol + '" font-size="12" font-weight="800">O</text>';

    for (var tx = Math.ceil(xMin); tx <= Math.floor(xMax); tx += 2) {
      if (tx === 0) continue;
      var txLbl = tx < 0 ? "−" + Math.abs(tx) : String(tx);
      out += '<text x="' + sx(tx).toFixed(1) + '" y="' + (sy(0) + 15).toFixed(1) + '" fill="' + axisCol + '" font-size="10.5" text-anchor="middle">' + txLbl + "</text>";
    }
    for (var ty = Math.ceil(yMin); ty <= Math.floor(yMax); ty += 2) {
      if (ty === 0) continue;
      var tyLbl = ty < 0 ? "−" + Math.abs(ty) : String(ty);
      out += '<text x="' + (sx(0) - 11).toFixed(1) + '" y="' + (sy(ty) + 3.5).toFixed(1) + '" fill="' + axisCol + '" font-size="10.5" text-anchor="end">' + tyLbl + "</text>";
    }

    if (opts.showMirror) {
      var m1 = Math.max(xMin, yMin), m2 = Math.min(xMax, yMax);
      out += '<line x1="' + sx(m1).toFixed(1) + '" y1="' + sy(m1).toFixed(1) + '" x2="' + sx(m2).toFixed(1) + '" y2="' + sy(m2).toFixed(1) + '" stroke="#d97706" stroke-width="1.8" stroke-dasharray="6 5"/>';
    }

    function plot(fn, stroke, w, dash) {
      var pts = [];
      for (var i = 0; i <= 320; i++) {
        var x = xMin + (i / 320) * (xMax - xMin);
        var y = fn(x);
        if (!Number.isFinite(y) || y < yMin - 1 || y > yMax + 1) {
          if (pts.length > 1) out += '<polyline fill="none" stroke="' + stroke + '" stroke-width="' + w + '" ' + (dash ? 'stroke-dasharray="' + dash + '"' : "") + ' points="' + pts.join(" ") + '"/>';
          pts = [];
        } else {
          pts.push(sx(x).toFixed(1) + "," + sy(y).toFixed(1));
        }
      }
      if (pts.length > 1) out += '<polyline fill="none" stroke="' + stroke + '" stroke-width="' + w + '" ' + (dash ? 'stroke-dasharray="' + dash + '"' : "") + ' points="' + pts.join(" ") + '"/>';
    }

    if (opts.refFn) plot(opts.refFn, night ? "#64748b" : "#94a3b8", 2.2, "6 5");
    if (opts.mainFn) plot(opts.mainFn, "url(#mainCurve)", 3.4, "");
    if (opts.overlayFn) plot(opts.overlayFn, "#f59e0b", 2.5, "7 5");

    if (typeof opts.zeroX === "number" && opts.zeroX >= xMin && opts.zeroX <= xMax) {
      out += '<circle cx="' + sx(opts.zeroX).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="6" fill="#0d9488" stroke="#ffffff" stroke-width="2"/>';
    }

    out += "</svg>";
    return out;
  }

  function buildFormulaTex() {
    var base = BASES[state.bIdx];
    var kStr = state.k === 1 ? "" : state.k === -1 ? "-" : state.k + " \\cdot ";
    var logName = base.val === Math.E ? "\\ln" : base.val === 10 ? "\\log" : "\\log_{" + base.tex + "}";
    var mx = state.m === 1 ? "\\mathrm{x}" : state.m === -1 ? "-\\mathrm{x}" : state.m + "\\mathrm{x}";
    var rStr = state.r === 0 ? "" : state.r > 0 ? " + " + state.r : " - " + Math.abs(state.r);
    var inner = (state.m !== 1 || state.r !== 0) ? "(" + mx + rStr + ")" : "\\mathrm{x}";
    var sStr = state.s === 0 ? "" : state.s > 0 ? " + " + state.s : " - " + Math.abs(state.s);
    return "\\mathrm{g}(\\mathrm{x}) = " + kStr + logName + inner + sStr;
  }

  // ==================== MOD 1: DÖNÜŞÜM VE NİTEL ÖZELLİKLER ====================
  function renderTransform() {
    var base = BASES[state.bIdx];
    var a = base.val, k = state.k, m = state.m, r = state.r, s = state.s;
    var bound = -r / m;
    var domainRight = m > 0;
    var zeroX = (Math.pow(a, -s / k) - r) / m;
    var baseInc = a > 1;
    var isIncreasing = (baseInc && k * m > 0) || (!baseInc && k * m < 0);

    el.controls.innerHTML =
      '<h2 class="pane-title">Parametreler</h2>' +
      '<div class="slider-group"><div class="slider-head"><span>Taban \\(\\mathrm{a}\\)</span><span class="slider-val">' + base.label + '</span></div>' +
      '<input type="range" id="slBase" min="0" max="' + (BASES.length - 1) + '" step="1" value="' + state.bIdx + '"></div>' +
      '<div class="slider-group"><div class="slider-head"><span>Dikey katsayı \\(\\mathrm{k}\\)</span><span class="slider-val">' + fmt(k) + '</span></div>' +
      '<input type="range" id="slK" min="-4" max="4" step="1" value="' + k + '"></div>' +
      '<div class="slider-group"><div class="slider-head"><span>Yatay katsayı \\(\\mathrm{m}\\)</span><span class="slider-val">' + fmt(m) + '</span></div>' +
      '<input type="range" id="slM" min="-3" max="3" step="1" value="' + m + '"></div>' +
      '<div class="slider-group"><div class="slider-head"><span>Yatay öteleme \\(\\mathrm{r}\\)</span><span class="slider-val">' + fmt(r) + '</span></div>' +
      '<input type="range" id="slR" min="-6" max="6" step="1" value="' + r + '"></div>' +
      '<div class="slider-group"><div class="slider-head"><span>Dikey öteleme \\(\\mathrm{s}\\)</span><span class="slider-val">' + fmt(s) + '</span></div>' +
      '<input type="range" id="slS" min="-5" max="5" step="1" value="' + s + '"></div>' +
      '<h2 class="pane-title">Ders Kitabı Örnekleri</h2>' +
      '<div class="preset-grid">' +
      PRESETS.map(function (p, i) {
        return '<button type="button" class="chip-btn" data-pre="' + i + '">' + p.name + "</button>";
      }).join("") +
      "</div>";

    el.stage.innerHTML =
      '<div class="formula-banner">\\(' + buildFormulaTex() + '\\)</div>' +
      '<div class="svg-box">' + buildGraphSvg({
        refFn: function (x) { return x > 0 ? Math.log(x) / Math.log(a) : NaN; },
        mainFn: function (x) { var u = m * x + r; return u > 1e-6 ? k * (Math.log(u) / Math.log(a)) + s : NaN; },
        boundaryX: bound,
        domainRight: domainRight,
        zeroX: zeroX,
        aria: "Logaritmik referans ve türetilmiş fonksiyon grafiği"
      }) + "</div>" +
      '<div class="status-msg">Kesikli gri eğri referans \\(\\log_{' + base.tex + '}\\mathrm{x}\\), kırmızı kesikli doğru tanım sınırı \\(\\mathrm{x} = ' + fmt(bound) + '\\) doğrusudur.</div>';

    var domTex = domainRight ? "\\((" + fmt(bound) + ", \\infty)\\)" : "\\((-\\infty, " + fmt(bound) + ")\\)";
    var posInt = isIncreasing
      ? (domainRight ? "\\((" + fmt(zeroX) + ", \\infty)\\)" : "\\((" + fmt(zeroX) + ", " + fmt(bound) + ")\\)")
      : (domainRight ? "\\((" + fmt(bound) + ", " + fmt(zeroX) + ")\\)" : "\\((-\\infty, " + fmt(zeroX) + ")\\)");

    el.inspect.innerHTML =
      '<h2 class="pane-title">Nitel Özellikler</h2>' +
      '<div class="prop-list">' +
      '<div class="prop-item"><strong>Tanım ve Görüntü Kümesi</strong>Tanım: ' + domTex + " · Görüntü: \\(\\mathbb{R}\\)</div>" +
      '<div class="prop-item"><strong>Fonksiyonun Sıfırı</strong>\\(\\mathrm{x} = ' + fmt(zeroX) + '\\)</div>' +
      '<div class="prop-item"><strong>Artanlık ve Azalanlık</strong>' + (isIncreasing ? "Tanım kümesinde daima artandır." : "Tanım kümesinde daima azalandır.") + "</div>" +
      '<div class="prop-item"><strong>Pozitif Olduğu Aralık</strong>' + posInt + "</div>" +
      '<div class="prop-item"><strong>Bire Birlik, Örtenlik ve Maks–Min</strong>Bire bir ve örtendir; \\(\\mathbb{R}\\) üzerinde maksimum veya minimum noktası yoktur. Tek ya da çift değildir.</div>' +
      "</div>";

    function bindSlider(id, prop, skipZero) {
      document.getElementById(id).oninput = function (ev) {
        var v = Number(ev.target.value);
        if (skipZero && v === 0) v = state[prop] > 0 ? -1 : 1;
        state[prop] = v;
        playSfx("tick");
        render();
      };
    }
    bindSlider("slBase", "bIdx", false);
    bindSlider("slK", "k", true);
    bindSlider("slM", "m", true);
    bindSlider("slR", "r", false);
    bindSlider("slS", "s", false);

    el.controls.querySelectorAll("[data-pre]").forEach(function (btn) {
      btn.onclick = function () {
        var p = PRESETS[Number(btn.dataset.pre)];
        state.bIdx = p.bIdx; state.k = p.k; state.m = p.m; state.r = p.r; state.s = p.s;
        playSfx("click");
        render();
      };
    });
  }

  // ==================== MOD 2: GRAFİKSEL DOĞRULAMA ====================
  function renderVerify() {
    var vc = state.verifyCase;
    var a = state.va, b = state.vb;
    var f1, f2, f1Tex, f2Tex, mirror = false;

    if (vc === 0) {
      f1 = function (x) { return x > 0 ? Math.log(Math.pow(x, b)) / Math.log(a) : NaN; };
      f2 = function (x) { return x > 0 ? b * (Math.log(x) / Math.log(a)) : NaN; };
      f1Tex = "\\mathrm{f}(\\mathrm{x}) = \\log_{" + a + "}(\\mathrm{x}^{" + b + "})";
      f2Tex = "\\mathrm{g}(\\mathrm{x}) = " + b + " \\cdot \\log_{" + a + "}\\mathrm{x}";
    } else if (vc === 1) {
      f1 = function (x) { return x > 0 ? Math.log(Math.pow(x, b)) / Math.log(Math.pow(2, a)) : NaN; };
      f2 = function (x) { return x > 0 ? (b / a) * Math.log2(x) : NaN; };
      f1Tex = "\\mathrm{h}(\\mathrm{x}) = \\log_{2^{" + a + "}}(\\mathrm{x}^{" + b + "})";
      f2Tex = "\\mathrm{g}(\\mathrm{x}) = \\dfrac{" + b + "}{" + a + "} \\cdot \\log_{2}\\mathrm{x}";
    } else {
      f1 = function (x) { var u = a * x + b; return u > 0 ? Math.log2(u) : NaN; };
      f2 = function (x) { return (Math.pow(2, x) - b) / a; };
      f1Tex = "\\mathrm{g}(\\mathrm{x}) = \\log_{2}(" + a + "\\mathrm{x} + " + b + ")";
      f2Tex = "\\mathrm{g}^{-1}(\\mathrm{x}) = \\dfrac{2^{\\mathrm{x}} - " + b + "}{" + a + "}";
      mirror = true;
    }

    el.controls.innerHTML =
      '<h2 class="pane-title">Doğrulama Seçimi</h2>' +
      '<div class="prop-list">' +
      [
        "Kuvvet Özelliği: \\(\\log_{\\mathrm{a}}(\\mathrm{x}^{\\mathrm{b}}) = \\mathrm{b}\\log_{\\mathrm{a}}\\mathrm{x}\\)",
        "Taban Kuvveti: \\(\\log_{2^{\\mathrm{a}}}(\\mathrm{x}^{\\mathrm{b}}) = \\frac{\\mathrm{b}}{\\mathrm{a}}\\log_{2}\\mathrm{x}\\)",
        "Ters Simetri: \\(\\log_{2}(\\mathrm{m}\\mathrm{x}+\\mathrm{n})\\) ve Tersi"
      ].map(function (t, i) {
        return '<button type="button" class="chip-btn ' + (vc === i ? "active" : "") + '" data-vc="' + i + '">' + t + "</button>";
      }).join("") +
      "</div>" +
      '<div class="slider-group"><div class="slider-head"><span>' + (vc === 2 ? "Parametre \\(\\mathrm{m}\\)" : "Parametre \\(\\mathrm{a}\\)") + '</span><span class="slider-val">' + a + '</span></div>' +
      '<input type="range" id="slVA" min="2" max="6" step="1" value="' + a + '"></div>' +
      '<div class="slider-group"><div class="slider-head"><span>' + (vc === 2 ? "Parametre \\(\\mathrm{n}\\)" : "Parametre \\(\\mathrm{b}\\)") + '</span><span class="slider-val">' + b + '</span></div>' +
      '<input type="range" id="slVB" min="-4" max="4" step="1" value="' + b + '"></div>';

    el.stage.innerHTML =
      '<div class="formula-banner">\\(' + f1Tex + '\\) &nbsp; | &nbsp; \\(' + f2Tex + '\\)</div>' +
      '<div class="svg-box">' + buildGraphSvg({
        mainFn: f1,
        overlayFn: f2,
        showMirror: mirror,
        aria: "Grafiksel doğrulama eğrileri"
      }) + "</div>";

    var testXs = [1, 2, 4, 8];
    var rows = testXs.map(function (x) {
      var y1 = f1(x), y2 = f2(x);
      return "<tr><td>" + x + "</td><td>" + (Number.isFinite(y1) ? fmt(y1) : "—") + "</td><td>" + (Number.isFinite(y2) ? fmt(y2) : "—") + "</td></tr>";
    }).join("");

    el.inspect.innerHTML =
      '<h2 class="pane-title">Sayısal Karşılaştırma</h2>' +
      '<table class="data-table"><thead><tr><th>\\(\\mathrm{x}\\)</th><th>1. Eğri</th><th>2. Eğri</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      '<div class="prop-item"><strong>Doğrulama Gözlemi</strong>' +
      (mirror
        ? "Sürgüler değiştikçe iki eğrinin \\(\\mathrm{y} = \\mathrm{x}\\) doğrusuna göre tam simetrik kaldığını gözlemleyiniz."
        : "Sürgüler değiştikçe mavi-mor eğri ile turuncu kesikli eğrinin tüm \\(\\mathrm{x} > 0\\) değerleri için birebir çakıştığını gözlemleyiniz.") +
      "</div>";

    el.controls.querySelectorAll("[data-vc]").forEach(function (btn) {
      btn.onclick = function () { state.verifyCase = Number(btn.dataset.vc); playSfx("click"); render(); };
    });
    document.getElementById("slVA").oninput = function (e) { state.va = Number(e.target.value); playSfx("tick"); render(); };
    document.getElementById("slVB").oninput = function (e) { state.vb = Number(e.target.value); playSfx("tick"); render(); };
  }

  // ==================== MOD 3: GERÇEK YAŞAM SIVI DERİNLİĞİ MODELİ ====================
  function renderModel() {
    var h = state.modelH;
    var kDepth = Math.log2(h + 1);
    var tankTop = 120, tankH = 210, sphereY = tankTop + (kDepth / 10) * tankH;
    var dropY = Math.max(24, tankTop - 20 - (h / 63) * 76);

    el.controls.innerHTML =
      '<h2 class="pane-title">Sıvıya Bırakılan Küre</h2>' +
      '<div class="prop-item"><strong>Model Kuralı</strong>\\(\\mathrm{k}(\\mathrm{h}) = \\log_{2}(\\mathrm{h} + 1)\\)<br>10 birim derinliğinde sıvı dolu kaba \\(\\mathrm{h}\\) birim yükseklikten bırakılan kürenin ineceği derinlik \\(\\mathrm{k}\\) birimdir.</div>' +
      '<div class="slider-group"><div class="slider-head"><span>Bırakma yüksekliği \\(\\mathrm{h}\\)</span><span class="slider-val">' + h + ' birim</span></div>' +
      '<input type="range" id="slH" min="0" max="63" step="1" value="' + h + '"></div>' +
      '<div class="preset-grid">' +
      [0, 3, 7, 15, 31, 63].map(function (v) {
        return '<button type="button" class="chip-btn ' + (h === v ? "active" : "") + '" data-mh="' + v + '">h = ' + v + "</button>";
      }).join("") +
      "</div>";

    var tankSvg =
      '<svg viewBox="0 0 420 350" role="img" aria-label="Sıvı tankı ve küresel cisim derinlik simülasyonu">' +
      '<defs><linearGradient id="liqGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.72"/><stop offset="100%" stop-color="#0369a1" stop-opacity="0.92"/></linearGradient></defs>' +
      '<rect x="115" y="' + tankTop + '" width="190" height="' + tankH + '" rx="10" fill="url(#liqGrad)" stroke="#0284c7" stroke-width="3"/>' +
      '<line x1="210" y1="' + dropY.toFixed(1) + '" x2="210" y2="' + sphereY.toFixed(1) + '" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<circle cx="210" cy="' + dropY.toFixed(1) + '" r="10" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<circle cx="210" cy="' + sphereY.toFixed(1) + '" r="13" fill="#e11d48" stroke="#ffffff" stroke-width="2.5"/>' +
      '<text x="234" y="' + ((dropY + tankTop) / 2).toFixed(1) + '" fill="#d97706" font-size="13" font-weight="800">h = ' + h + ' br</text>' +
      '<text x="234" y="' + ((tankTop + sphereY) / 2 + 6).toFixed(1) + '" fill="#ffffff" font-size="13" font-weight="800">k = ' + fmt(kDepth) + ' br</text>' +
      '<text x="315" y="' + (tankTop + 5) + '" fill="#0284c7" font-size="11" font-weight="800">Sıvı yüzeyi</text>' +
      "</svg>";

    var exactDepth = Math.abs(kDepth - Math.round(kDepth)) < 1e-9;
    el.stage.innerHTML =
      '<div class="formula-banner">\\(\\mathrm{k}(' + h + ') = \\log_{2}(' + (h + 1) + ') ' + (exactDepth ? '=' : '\\approx') + ' ' + fmt(kDepth) + '\\) birim</div>' +
      '<div class="svg-box">' + tankSvg + "</div>";

    el.inspect.innerHTML =
      '<h2 class="pane-title">Model Değerlendirmesi</h2>' +
      '<div class="prop-list">' +
      '<div class="prop-item"><strong>Tanım ve Değer Aralığı</strong>\\(\\mathrm{h} \\in [0, 63]\\) iken derinlik \\(\\mathrm{k} \\in [0, 6]\\) aralığında kalır.</div>' +
      '<div class="prop-item"><strong>Neden Logaritmik?</strong>Bırakma yüksekliği 15 birimden 63 birime çıktığında derinlik yalnızca 4 birimden 6 birime artar; artış hızı giderek yavaşlar.</div>' +
      '<div class="prop-item"><strong>Ters Soru</strong>5 birim derinliğe inmek için \\(\\log_{2}(\\mathrm{h}_{1} + 1) = 5\\) eşitliğinden \\(\\mathrm{h}_{1} = 31\\) birim gerekir.</div>' +
      "</div>";

    document.getElementById("slH").oninput = function (e) { state.modelH = Number(e.target.value); playSfx("tick"); render(); };
    el.controls.querySelectorAll("[data-mh]").forEach(function (btn) {
      btn.onclick = function () { state.modelH = Number(btn.dataset.mh); playSfx("click"); render(); };
    });
  }

  function render() {
    el.tabs.querySelectorAll(".tab-btn").forEach(function (b) {
      var act = b.dataset.mode === state.mode;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    if (state.mode === "transform") renderTransform();
    else if (state.mode === "verify") renderVerify();
    else renderModel();
    typeset(el.controls);
    typeset(el.stage);
    typeset(el.inspect);
  }

  el.tabs.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.onclick = function () { state.mode = btn.dataset.mode; playSfx("click"); render(); };
  });

  el.completeBtn.onclick = function () {
    state.completed = true;
    el.statusMsg.textContent = "Gözleminiz tamamlandı ve öğrenme iziniz kaydedildi.";
    playSfx("ok");
    sinyalYolla();
  };

  function toggleTheme() {
    var night = document.documentElement.getAttribute("data-theme") !== "night";
    document.documentElement.setAttribute("data-theme", night ? "night" : "day");
    el.themeBtn.textContent = el.mThemeBtn.textContent = night ? "☀" : "🌙";
    el.themeBtn.setAttribute("aria-pressed", String(night));
    playSfx("click");
    render();
  }
  function toggleFs() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }
  el.themeBtn.onclick = el.mThemeBtn.onclick = toggleTheme;
  el.fsBtn.onclick = el.mFsBtn.onclick = toggleFs;
  el.soundBtn.onclick = function () {
    soundOn = !soundOn;
    el.soundBtn.textContent = soundOn ? "🔊" : "🔇";
    el.soundBtn.setAttribute("aria-pressed", String(soundOn));
    if (soundOn) playSfx("click");
  };
  el.helpBtn.onclick = function () {
    el.introModal.hidden = false;
    el.startBtn.textContent = "Simülasyona Dön";
    typeset(el.introModal);
    el.introTitle.focus();
  };
  el.startBtn.onclick = function () {
    el.introModal.hidden = true;
    playSfx("click");
  };

  render();
  typeset(el.introModal);
  el.introTitle.focus();
})();
