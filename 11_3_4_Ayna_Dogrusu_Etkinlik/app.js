"use strict";
/* Ayna Doğrusu — Üstelden Logaritmaya Keşif Atölyesi (MAT.11.3.4)
   5 Aşamalı Bireysel Öğrenme Etkinliği + WebAudio Ses Efektleri + Yerel Dik MathJax + MEBİ Sinyali */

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
        o.type = type || "triangle";
        o.frequency.setValueAtTime(f1, now + delay);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, now + delay + dur);
        g.gain.setValueAtTime(0.0001, now + delay);
        g.gain.exponentialRampToValueAtTime(vol || 0.07, now + delay + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + delay);
        o.stop(now + delay + dur + 0.02);
      }
      if (kind === "click") {
        note(540, 680, 0.07, "sine", 0.05, 0);
      } else if (kind === "reflect") {
        note(523.25, 783.99, 0.14, "triangle", 0.07, 0);
      } else if (kind === "ok") {
        note(523.25, 523.25, 0.11, "triangle", 0.075, 0);
        note(659.25, 659.25, 0.12, "triangle", 0.075, 0.09);
        note(783.99, 1046.5, 0.22, "triangle", 0.08, 0.19);
      } else if (kind === "err") {
        note(240, 175, 0.18, "sawtooth", 0.055, 0);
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

  var state = {
    step: 0,
    done: [false, false, false, false, false],
    // Aşama 1: Nokta aynalama
    s1Base: 2,
    s1Reflected: { 2: [], 3: [], 0.5: [] },
    s1Answer: null,
    s1Fb: null,
    // Aşama 2: Tersi fonksiyon mu?
    s2Case: 0,
    s2Answer: null,
    s2Fb: null,
    // Aşama 3: Ters kural eşleştirme
    s3SelLeft: null,
    s3Matched: {},
    s3Fb: null,
    // Aşama 4: Önerme doğrulama ve hata ayıklama
    s4Answer: null,
    s4Fb: null,
    // Aşama 5: Gerçek yaşam (Karbon-14 & pH) + yansıtıcı kapanış
    s5Lab: "carbon",
    s5Answer: null,
    s5Fb: null,
    s5ReflectChoice: null,
    s5ReflectNote: "",
    s5Completed: false
  };

  var el = {
    visual: document.getElementById("visualPane"),
    task: document.getElementById("taskPane"),
    stepper: document.getElementById("stepper"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    progressText: document.getElementById("progressText"),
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

  // ==================== SVG KOORDİNAT ÇİZİCİ ====================
  function buildCoordSvg(opts) {
    var W = 520, H = 340, xMin = opts.xMin || -4, xMax = opts.xMax || 8, yMin = opts.yMin || -3, yMax = opts.yMax || 7;
    var pad = 34;
    var sx = function (x) { return pad + ((x - xMin) / (xMax - xMin)) * (W - 2 * pad); };
    var sy = function (y) { return H - pad - ((y - yMin) / (yMax - yMin)) * (H - 2 * pad); };

    var night = document.documentElement.getAttribute("data-theme") === "night";
    var gridCol = night ? "rgba(148,163,184,0.16)" : "rgba(15,31,56,0.10)";
    var axisCol = night ? "#94a3b8" : "#334155";
    var mirrorCol = night ? "#fbbf24" : "#d97706";

    var out = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (opts.aria || "Koordinat düzlemi") + '">';
    out += '<defs><marker id="axisArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M1 1.5 L8.5 5 L1 8.5 Z" fill="' + axisCol + '"/></marker>';
    out += '<linearGradient id="expGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#8b5cf6"/></linearGradient>';
    out += '<linearGradient id="logGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs>';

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

    // y = x ayna doğrusu
    if (opts.showMirror !== false) {
      var m1 = Math.max(xMin, yMin), m2 = Math.min(xMax, yMax);
      out += '<line x1="' + sx(m1).toFixed(1) + '" y1="' + sy(m1).toFixed(1) + '" x2="' + sx(m2).toFixed(1) + '" y2="' + sy(m2).toFixed(1) + '" stroke="' + mirrorCol + '" stroke-width="2" stroke-dasharray="6 5"/>';
      out += '<text x="' + (sx(m2) - 34).toFixed(1) + '" y="' + (sy(m2) + 16).toFixed(1) + '" fill="' + mirrorCol + '" font-size="12" font-weight="800">y = x</text>';
    }

    // Fonksiyon eğrileri
    function plotCurve(fn, stroke, dash) {
      var pts = [];
      for (var i = 0; i <= 220; i++) {
        var x = xMin + (i / 220) * (xMax - xMin);
        var y = fn(x);
        if (!Number.isFinite(y) || y < yMin - 1 || y > yMax + 1) {
          if (pts.length > 1) {
            out += '<polyline fill="none" stroke="' + stroke + '" stroke-width="3" ' + (dash ? 'stroke-dasharray="' + dash + '"' : "") + ' points="' + pts.join(" ") + '"/>';
          }
          pts = [];
        } else {
          pts.push(sx(x).toFixed(1) + "," + sy(y).toFixed(1));
        }
      }
      if (pts.length > 1) {
        out += '<polyline fill="none" stroke="' + stroke + '" stroke-width="3" ' + (dash ? 'stroke-dasharray="' + dash + '"' : "") + ' points="' + pts.join(" ") + '"/>';
      }
    }

    if (opts.expFn) plotCurve(opts.expFn, "url(#expGrad)", "");
    if (opts.invFn) plotCurve(opts.invFn, "url(#logGrad)", opts.invDash || "");

    // İşaretli noktalar ve yansıma çizgileri
    (opts.points || []).forEach(function (pt) {
      var px = sx(pt.x), py = sy(pt.y);
      if (pt.reflected) {
        var rx = sx(pt.y), ry = sy(pt.x);
        out += '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + ry.toFixed(1) + '" stroke="' + mirrorCol + '" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.8"/>';
        out += '<circle cx="' + rx.toFixed(1) + '" cy="' + ry.toFixed(1) + '" r="6" fill="#10b981" stroke="#ffffff" stroke-width="2"/>';
      }
      out += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>';
    });

    out += "</svg>";
    return out;
  }

  // ==================== AŞAMA 1: NOKTA AYNALAMA ====================
  function renderStep1() {
    var b = state.s1Base;
    var xs = [-1, 0, 1, 2];
    var refList = state.s1Reflected[b] || [];
    var pts = xs.map(function (x, i) {
      return { idx: i, x: x, y: Math.pow(b, x), reflected: refList.indexOf(i) !== -1 };
    });
    var allRef = refList.length === xs.length;
    var baseTex = b === 0.5 ? "\\left(\\dfrac{1}{2}\\right)^{\\mathrm{x}}" : b + "^{\\mathrm{x}}";
    var logTex = b === 0.5 ? "\\log_{\\frac{1}{2}} \\mathrm{x}" : "\\log_{" + b + "} \\mathrm{x}";

    el.visual.innerHTML =
      '<h2 class="pane-title">1. Nokta Aynalama ve \\(\\mathrm{y} = \\mathrm{x}\\) Simetrisi</h2>' +
      '<p class="pane-desc">Taban seçiniz ve aşağıdaki noktaları \\(\\mathrm{y} = \\mathrm{x}\\) doğrusuna göre yansıtarak ters grafiği oluşturunuz.</p>' +
      '<div class="btn-row">' +
      [2, 3, 0.5].map(function (v) {
        var lbl = v === 0.5 ? "\\(\\mathrm{f}(\\mathrm{x}) = \\left(\\frac{1}{2}\\right)^{\\mathrm{x}}\\)" : "\\(\\mathrm{f}(\\mathrm{x}) = " + v + "^{\\mathrm{x}}\\)";
        return '<button type="button" class="chip-btn ' + (b === v ? "active" : "") + '" data-base="' + v + '">' + lbl + "</button>";
      }).join("") +
      "</div>" +
      '<div class="svg-box">' + buildCoordSvg({
        expFn: function (x) { return Math.pow(b, x); },
        invFn: allRef ? function (x) { return x > 0 ? Math.log(x) / Math.log(b) : NaN; } : null,
        points: pts,
        aria: "Üstel fonksiyon ve y = x doğrusuna göre yansıtılan noktalar"
      }) + "</div>" +
      '<div class="btn-row">' +
      pts.map(function (p) {
        var yStr = p.y === 0.5 ? "1/2" : p.y === 0.25 ? "1/4" : p.y === 1 / 3 ? "1/3" : String(p.y);
        return '<button type="button" class="chip-btn ' + (p.reflected ? "active" : "") + '" data-ref="' + p.idx + '">' +
          (p.reflected ? "✓ " : "⇄ ") + "(" + p.x + ", " + yStr + ")</button>";
      }).join("") +
      "</div>";

    var tableRows = pts.map(function (p) {
      var yStr = p.y === 0.5 ? "\\(\\frac{1}{2}\\)" : p.y === 0.25 ? "\\(\\frac{1}{4}\\)" : p.y === 1 / 3 ? "\\(\\frac{1}{3}\\)" : p.y;
      return '<tr class="' + (p.reflected ? "reflected" : "") + '"><td>' + p.x + "</td><td>" + yStr + '</td><td class="inv-cell">' +
        (p.reflected ? "(" + yStr + ", " + p.x + ")" : "—") + "</td></tr>";
    }).join("");

    el.task.innerHTML =
      '<h2 class="pane-title">Gözlem Tablosu ve Varsayım</h2>' +
      '<table class="data-table"><thead><tr><th>\\(\\mathrm{x}\\)</th><th>\\(\\mathrm{y} = ' + baseTex + '\\)</th><th>Yansıyan Nokta \\((\\mathrm{y}, \\mathrm{x})\\)</th></tr></thead><tbody>' + tableRows + "</tbody></table>" +
      '<p class="q-stem">Tüm noktalar \\(\\mathrm{y} = \\mathrm{x}\\) doğrusuna göre yansıtıldığında oluşan yeni eğri için aşağıdakilerden hangisi doğrudur?</p>' +
      '<div class="options-col">' +
      [
        { k: 0, t: "Elde edilen eğri, \\(\\mathrm{f}(\\mathrm{x}) = " + baseTex + "\\) fonksiyonunun \\(\\mathrm{y} = \\mathrm{x}\\) doğrusuna göre simetriğidir ve \\(\\mathrm{f}^{-1}(\\mathrm{x}) = " + logTex + "\\) ile gösterilir." },
        { k: 1, t: "Elde edilen eğri \\(\\mathrm{x}\\) eksenine göre simetriktir ve tüm gerçek sayılarda tanımlıdır." },
        { k: 2, t: "Üstel fonksiyon \\(\\mathrm{a} > 1\\) için artanken yansıyan eğri azalan olur." }
      ].map(function (o) {
        var cls = "opt-btn" + (state.s1Answer === o.k ? " selected" : "");
        if (state.s1Fb && state.s1Answer === o.k) cls += state.s1Fb.ok ? " correct" : " wrong";
        return '<button type="button" class="' + cls + '" data-s1opt="' + o.k + '">' + o.t + "</button>";
      }).join("") +
      "</div>" +
      '<button type="button" class="nav-btn primary" id="checkS1">Kontrol Ediniz</button>' +
      (state.s1Fb ? '<div class="feedback-box ' + (state.s1Fb.ok ? "ok" : "err") + '">' + state.s1Fb.msg + "</div>" : "");

    el.visual.querySelectorAll("[data-base]").forEach(function (btn) {
      btn.onclick = function () {
        state.s1Base = Number(btn.dataset.base);
        playSfx("click");
        render();
      };
    });
    el.visual.querySelectorAll("[data-ref]").forEach(function (btn) {
      btn.onclick = function () {
        var i = Number(btn.dataset.ref);
        var arr = state.s1Reflected[state.s1Base];
        if (arr.indexOf(i) === -1) arr.push(i);
        playSfx("reflect");
        render();
      };
    });
    el.task.querySelectorAll("[data-s1opt]").forEach(function (btn) {
      btn.onclick = function () {
        state.s1Answer = Number(btn.dataset.s1opt);
        state.s1Fb = null;
        playSfx("click");
        render();
      };
    });
    document.getElementById("checkS1").onclick = function () {
      if (state.s1Reflected[state.s1Base].length < 4) {
        state.s1Fb = { ok: false, msg: "Önce tüm 4 noktayı tıklayarak y = x doğrusuna göre yansıtınız." };
        playSfx("err");
      } else if (state.s1Answer === 0) {
        state.s1Fb = { ok: true, msg: "Doğru! Bağımlı ve bağımsız değişken yer değiştirdiğinde grafik y = x doğrusuna göre simetrik olur ve ters fonksiyon logaritmik fonksiyon olarak elde edilir." };
        state.done[0] = true;
        playSfx("ok");
      } else {
        state.s1Fb = { ok: false, msg: "Noktaların koordinatlarının (x, y) → (y, x) biçiminde yer değiştirdiğini ve y = x doğrusuna göre konumunu yeniden inceleyiniz." };
        playSfx("err");
      }
      render();
    };
  }

  // ==================== AŞAMA 2: TERSİ FONKSİYON MU? ====================
  var S2_CASES = [
    {
      name: "\\(\\mathrm{g}: \\mathbb{R} \\to \\mathbb{R},\\ \\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}}\\)",
      expFn: function (x) { return Math.pow(2, x); },
      invFn: function (x) { return x > 0 ? Math.log2(x) : NaN; },
      note: "Değer kümesi \\(\\mathbb{R}\\) seçildiğinde negatif sayılar açıkta kalır; değişkenler yer değiştirince tanım kümesi \\(\\mathbb{R}\\) olur fakat \\(\\mathrm{x} \\le 0\\) için görüntü yoktur."
    },
    {
      name: "\\(\\mathrm{h}: \\mathbb{R} \\to \\mathbb{R}^{+},\\ \\mathrm{h}(\\mathrm{x}) = 3^{\\mathrm{x}}\\)",
      expFn: function (x) { return Math.pow(3, x); },
      invFn: function (x) { return x > 0 ? Math.log(x) / Math.log(3) : NaN; },
      note: "Değer kümesi \\(\\mathbb{R}^{+}\\) olduğundan \\(\\mathrm{h}\\) hem bire bir hem örtendir; tersi \\(\\mathrm{h}^{-1}: \\mathbb{R}^{+} \\to \\mathbb{R}\\) bir fonksiyondur."
    },
    {
      name: "\\(\\mathrm{p}: \\mathbb{R} \\to (-1, \\infty),\\ \\mathrm{p}(\\mathrm{x}) = 3 \\cdot 2^{\\mathrm{x}} - 1\\)",
      expFn: function (x) { return 3 * Math.pow(2, x) - 1; },
      invFn: function (x) { return x > -1 ? Math.log2((x + 1) / 3) : NaN; },
      note: "Değer kümesi görüntü kümesine eşit \\((-1, \\infty)\\) seçildiğinden \\(\\mathrm{p}\\) bire bir ve örtendir; tersi \\((-1, \\infty) \\to \\mathbb{R}\\) tanımlı fonksiyondur."
    }
  ];

  function renderStep2() {
    var c = S2_CASES[state.s2Case];
    el.visual.innerHTML =
      '<h2 class="pane-title">2. Tersi Ne Zaman Fonksiyondur?</h2>' +
      '<p class="pane-desc">Ders kitabındaki üç farklı tanım ve değer kümesini inceleyerek ters ilişkinin fonksiyon olma koşulunu keşfediniz.</p>' +
      '<div class="btn-row">' +
      S2_CASES.map(function (it, idx) {
        return '<button type="button" class="chip-btn ' + (state.s2Case === idx ? "active" : "") + '" data-s2c="' + idx + '">' + it.name + "</button>";
      }).join("") +
      "</div>" +
      '<div class="svg-box">' + buildCoordSvg({
        expFn: c.expFn,
        invFn: c.invFn,
        aria: "Seçili üstel fonksiyon ve tersinin grafiği"
      }) + "</div>" +
      '<div class="feedback-box info">' + c.note + "</div>";

    el.task.innerHTML =
      '<h2 class="pane-title">Koşul Genellemesi</h2>' +
      '<p class="q-stem">Bir üstel fonksiyonun tersinin de bir fonksiyon olabilmesi için hangi koşul sağlanmalıdır?</p>' +
      '<div class="options-col">' +
      [
        { k: 0, t: "Üstel fonksiyonun değer kümesi daima \\(\\mathbb{R}\\) seçilmelidir." },
        { k: 1, t: "Üstel fonksiyon bire bir ve örten olmalıdır; yani değer kümesi görüntü kümesine eşit seçilmelidir." },
        { k: 2, t: "Yalnız tabanı \\(\\mathrm{a} > 1\\) olan üstel fonksiyonların tersi vardır." }
      ].map(function (o) {
        var cls = "opt-btn" + (state.s2Answer === o.k ? " selected" : "");
        if (state.s2Fb && state.s2Answer === o.k) cls += state.s2Fb.ok ? " correct" : " wrong";
        return '<button type="button" class="' + cls + '" data-s2opt="' + o.k + '">' + o.t + "</button>";
      }).join("") +
      "</div>" +
      '<button type="button" class="nav-btn primary" id="checkS2">Kontrol Ediniz</button>' +
      (state.s2Fb ? '<div class="feedback-box ' + (state.s2Fb.ok ? "ok" : "err") + '">' + state.s2Fb.msg + "</div>" : "");

    el.visual.querySelectorAll("[data-s2c]").forEach(function (btn) {
      btn.onclick = function () {
        state.s2Case = Number(btn.dataset.s2c);
        playSfx("click");
        render();
      };
    });
    el.task.querySelectorAll("[data-s2opt]").forEach(function (btn) {
      btn.onclick = function () {
        state.s2Answer = Number(btn.dataset.s2opt);
        state.s2Fb = null;
        playSfx("click");
        render();
      };
    });
    document.getElementById("checkS2").onclick = function () {
      if (state.s2Answer === 1) {
        state.s2Fb = { ok: true, msg: "Doğru! Üstel fonksiyonlar bire birdir; değer kümesi görüntü kümesine eşit seçilerek örtenlik sağlandığında tersleri de birer logaritmik fonksiyon olur." };
        state.done[1] = true;
        playSfx("ok");
      } else {
        state.s2Fb = { ok: false, msg: "İlk örnekte değer kümesi ℝ seçildiğinde negatif sayıların açıkta kaldığını hatırlayarak yeniden değerlendiriniz." };
        playSfx("err");
      }
      render();
    };
  }

  // ==================== AŞAMA 3: TERS KURAL EŞLEŞTİRME ====================
  var S3_PAIRS = [
    { id: "a", left: "\\(\\mathrm{h}(\\mathrm{x}) = 2 + 5^{\\mathrm{x}}\\)", right: "\\(\\mathrm{h}^{-1}(\\mathrm{x}) = \\log_{5}(\\mathrm{x} - 2)\\)" },
    { id: "b", left: "\\(\\mathrm{g}(\\mathrm{x}) = \\mathrm{e}^{\\mathrm{x}} + 1\\)", right: "\\(\\mathrm{g}^{-1}(\\mathrm{x}) = \\ln(\\mathrm{x} - 1)\\)" },
    { id: "c", left: "\\(\\mathrm{p}(\\mathrm{x}) = 3 \\cdot 2^{\\mathrm{x}} - 1\\)", right: "\\(\\mathrm{p}^{-1}(\\mathrm{x}) = \\log_{2}\\left(\\dfrac{\\mathrm{x} + 1}{3}\\right)\\)" },
    { id: "d", left: "\\(\\mathrm{m}(\\mathrm{x}) = 2^{\\mathrm{x}+1}\\)", right: "\\(\\mathrm{m}^{-1}(\\mathrm{x}) = \\log_{2}\\mathrm{x} - 1\\)" }
  ];
  var S3_RIGHT_ORDER = [2, 0, 3, 1];

  function renderStep3() {
    var matchedCount = Object.keys(state.s3Matched).length;
    el.visual.innerHTML =
      '<h2 class="pane-title">3. Üstel Fonksiyonları Tersleriyle Eşleştiriniz</h2>' +
      '<p class="pane-desc">Soldan bir üstel fonksiyon, sağdan uygun ters fonksiyon kuralını seçerek 4 çifti tamamlayınız.</p>' +
      '<div class="match-grid">' +
      '<div class="match-col"><div class="match-head">Üstel Fonksiyon</div>' +
      S3_PAIRS.map(function (p) {
        var isM = !!state.s3Matched[p.id];
        var cls = "match-card" + (isM ? " matched" : state.s3SelLeft === p.id ? " selected" : "");
        return '<button type="button" class="' + cls + '" data-ml="' + p.id + '" ' + (isM ? "disabled" : "") + ">" + (isM ? "✓ " : "") + p.left + "</button>";
      }).join("") +
      "</div>" +
      '<div class="match-col"><div class="match-head">Ters Fonksiyon</div>' +
      S3_RIGHT_ORDER.map(function (idx) {
        var p = S3_PAIRS[idx];
        var isM = !!state.s3Matched[p.id];
        var cls = "match-card" + (isM ? " matched" : "");
        return '<button type="button" class="' + cls + '" data-mr="' + p.id + '" ' + (isM ? "disabled" : "") + ">" + (isM ? "✓ " : "") + p.right + "</button>";
      }).join("") +
      "</div></div>";

    el.task.innerHTML =
      '<h2 class="pane-title">Cebirsel Dönüşüm İlişkisi</h2>' +
      '<p class="pane-desc">Her üstel fonksiyon \\(\\mathrm{a}^{\\mathrm{c}} = \\mathrm{b} \\iff \\mathrm{c} = \\log_{\\mathrm{a}} \\mathrm{b}\\) dönüşümüyle tersine bağlanır. Ayrıca \\(\\mathrm{e}^{\\mathrm{x}}\\) fonksiyonunun tersi doğal logaritma \\(\\ln \\mathrm{x}\\) olarak gösterilir.</p>' +
      '<div class="feedback-box info">Tamamlanan eşleşme: ' + matchedCount + " / " + S3_PAIRS.length + "</div>" +
      (state.s3Fb ? '<div class="feedback-box ' + (state.s3Fb.ok ? "ok" : "err") + '">' + state.s3Fb.msg + "</div>" : "");

    el.visual.querySelectorAll("[data-ml]").forEach(function (btn) {
      btn.onclick = function () {
        state.s3SelLeft = btn.dataset.ml;
        playSfx("click");
        render();
      };
    });
    el.visual.querySelectorAll("[data-mr]").forEach(function (btn) {
      btn.onclick = function () {
        if (!state.s3SelLeft) {
          state.s3Fb = { ok: false, msg: "Önce sol sütundan bir üstel fonksiyon seçiniz." };
          playSfx("err");
          render();
          return;
        }
        if (state.s3SelLeft === btn.dataset.mr) {
          state.s3Matched[state.s3SelLeft] = true;
          state.s3SelLeft = null;
          var cnt = Object.keys(state.s3Matched).length;
          if (cnt === S3_PAIRS.length) {
            state.done[2] = true;
            state.s3Fb = { ok: true, msg: "Harika! Tüm üstel fonksiyonları doğru ters kurallarıyla eşleştirdiniz." };
            playSfx("ok");
          } else {
            state.s3Fb = { ok: true, msg: "Doğru eşleşme! Kalan çiftleri tamamlayınız." };
            playSfx("reflect");
          }
        } else {
          state.s3Fb = { ok: false, msg: "Eşleşme uyuşmadı. Üstel ifadeyi yalnız bırakıp logaritma tanımını uygulayarak yeniden deneyiniz." };
          playSfx("err");
        }
        render();
      };
    });
  }

  // ==================== AŞAMA 4: ÖNERME DOĞRULAMA VE HATA AYIKLAMA ====================
  function renderStep4() {
    el.visual.innerHTML =
      '<h2 class="pane-title">4. Hata Ayıklama ve Önerme Doğrulama</h2>' +
      '<p class="pane-desc">Aşağıdaki grafikte \\(\\mathrm{f}(\\mathrm{x}) = \\left(\\dfrac{1}{2}\\right)^{\\mathrm{x}}\\) ile tersi \\(\\mathrm{f}^{-1}(\\mathrm{x}) = \\log_{\\frac{1}{2}} \\mathrm{x}\\) birlikte gösterilmiştir.</p>' +
      '<div class="svg-box">' + buildCoordSvg({
        expFn: function (x) { return Math.pow(0.5, x); },
        invFn: function (x) { return x > 0 ? Math.log(x) / Math.log(0.5) : NaN; },
        aria: "Azalan üstel fonksiyon ve azalan ters logaritmik fonksiyon grafiği"
      }) + "</div>";

    el.task.innerHTML =
      '<h2 class="pane-title">Öğrenci İddialarını Değerlendiriniz</h2>' +
      '<p class="q-stem">Aşağıdaki dört önermeden hangisi matematiksel olarak doğrudur?</p>' +
      '<div class="options-col">' +
      [
        { k: 0, t: "\\(\\mathrm{f}(\\mathrm{x}) = \\left(\\dfrac{1}{2}\\right)^{\\mathrm{x}}\\) azalan olduğundan tersi \\(\\mathrm{f}^{-1}(\\mathrm{x}) = \\log_{\\frac{1}{2}} \\mathrm{x}\\) artandır." },
        { k: 1, t: "Bir üstel fonksiyon ile tersinin artanlık ve azalanlık karakteri aynıdır; \\(0 < \\mathrm{a} < 1\\) için her ikisi de azalan, \\(\\mathrm{a} > 1\\) için her ikisi de artandır." },
        { k: 2, t: "\\(\\mathrm{g}: \\mathbb{R} \\to \\mathbb{R},\\ \\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}}\\) fonksiyonunun tersi tüm gerçek sayılarda tanımlı bir fonksiyondur." },
        { k: 3, t: "\\(\\mathrm{f}(\\mathrm{x}) = \\mathrm{e}^{\\mathrm{x}}\\) ile \\(\\mathrm{g}(\\mathrm{x}) = \\log_{\\frac{1}{2}} \\mathrm{x}\\) grafikleri \\(\\mathrm{y} = \\mathrm{x}\\) doğrusuna göre simetriktir." }
      ].map(function (o) {
        var cls = "opt-btn" + (state.s4Answer === o.k ? " selected" : "");
        if (state.s4Fb && state.s4Answer === o.k) cls += state.s4Fb.ok ? " correct" : " wrong";
        return '<button type="button" class="' + cls + '" data-s4opt="' + o.k + '">' + o.t + "</button>";
      }).join("") +
      "</div>" +
      '<button type="button" class="nav-btn primary" id="checkS4">Doğrulayınız</button>' +
      (state.s4Fb ? '<div class="feedback-box ' + (state.s4Fb.ok ? "ok" : "err") + '">' + state.s4Fb.msg + "</div>" : "");

    el.task.querySelectorAll("[data-s4opt]").forEach(function (btn) {
      btn.onclick = function () {
        state.s4Answer = Number(btn.dataset.s4opt);
        state.s4Fb = null;
        playSfx("click");
        render();
      };
    });
    document.getElementById("checkS4").onclick = function () {
      if (state.s4Answer === 1) {
        state.s4Fb = { ok: true, msg: "Doğru! y = x doğrusuna göre simetri artanlık ve azalanlık yönünü korur; bu nedenle üstel fonksiyon ile ters logaritmik fonksiyon aynı artanlık-azalanlık özelliğine sahiptir." };
        state.done[3] = true;
        playSfx("ok");
      } else {
        state.s4Fb = { ok: false, msg: "Grafikte her iki eğrinin de sağa doğru azaldığına ve ters fonksiyonun aynı tabana sahip olması gerektiğine dikkat ederek yeniden inceleyiniz." };
        playSfx("err");
      }
      render();
    };
  }

  // ==================== AŞAMA 5: GERÇEK YAŞAM & YANSITICI KAPANIŞ ====================
  function renderStep5() {
    el.visual.innerHTML =
      '<h2 class="pane-title">5. Gerçek Yaşam Bağlamında Kullanışlılık</h2>' +
      '<p class="pane-desc">Üstel modellerde bilinmeyen süreyi veya çok küçük iyon derişimlerini okumak için ters fonksiyon olan logaritma kullanılır.</p>' +
      '<div class="btn-row">' +
      '<button type="button" class="chip-btn ' + (state.s5Lab === "carbon" ? "active" : "") + '" data-lab="carbon">🦴 Karbon-14 Fosil Yaşı</button>' +
      '<button type="button" class="chip-btn ' + (state.s5Lab === "ph" ? "active" : "") + '" data-lab="ph">🧪 pH Ölçeği</button>' +
      "</div>" +
      (state.s5Lab === "carbon"
        ? '<div class="lab-meter"><strong>Karbon-14 Yarılanma Modeli</strong><p class="pane-desc">\\(\\mathrm{A}(\\mathrm{t}) = \\mathrm{A}_{0} \\cdot 2^{-\\frac{\\mathrm{t}}{5730}}\\) modelinde fosildeki oran \\(\\dfrac{\\mathrm{A}(\\mathrm{t})}{\\mathrm{A}_{0}} = \\dfrac{1}{3}\\) ölçülmüştür. \\(\\log_{2} 3 \\approx 1{,}58\\) olduğuna göre geçen süre \\(\\mathrm{t} = 5730 \\cdot \\log_{2} 3 \\approx 9053\\) yıl olarak bulunur.</p></div>'
        : '<div class="lab-meter"><strong>pH Asitlik Ölçeği</strong><p class="pane-desc">\\(\\mathrm{pH} = -\\log_{10}[\\mathrm{H}^{+}]\\) bağıntısında \\([\\mathrm{H}^{+}] = 10^{-6}\\) mol/L için \\(\\mathrm{pH} = 6\\) olur ve madde asit özellik gösterir.</p><div class="ph-bar"><div class="ph-marker" style="left:43%"></div></div></div>') +
      '<p class="q-stem">Bir çözeltide \\([\\mathrm{H}^{+}] = 10^{-6}\\) mol/L ölçüldüğünde pH değeri ve sınıfı aşağıdakilerden hangisidir?</p>' +
      '<div class="options-col">' +
      [
        { k: 0, t: "pH = 6 ve asit" },
        { k: 1, t: "pH = 6 ve baz" },
        { k: 2, t: "pH = 8 ve baz" }
      ].map(function (o) {
        var cls = "opt-btn" + (state.s5Answer === o.k ? " selected" : "");
        if (state.s5Fb && state.s5Answer === o.k) cls += state.s5Fb.ok ? " correct" : " wrong";
        return '<button type="button" class="' + cls + '" data-s5opt="' + o.k + '">' + o.t + "</button>";
      }).join("") +
      "</div>" +
      (state.s5Fb ? '<div class="feedback-box ' + (state.s5Fb.ok ? "ok" : "err") + '">' + state.s5Fb.msg + "</div>" : "");

    el.task.innerHTML =
      '<h2 class="pane-title">Yansıtıcı Kapanış</h2>' +
      '<p class="q-stem">Gerçek yaşam problemlerinde üstel model yerine tersi olan logaritmik fonksiyona neden ihtiyaç duyulur? Kendi cümlenizle kısaca belirtiniz.</p>' +
      '<textarea id="reflectNote" class="reflect-input" placeholder="Örneğin: Bilinen bir sonuç değerine karşılık geçen süreyi veya çok geniş aralıklı şiddetleri bulmak için...">' + state.s5ReflectNote + "</textarea>" +
      '<button type="button" class="nav-btn primary" id="finishBtn">Etkinliği Tamamla</button>' +
      (state.s5Completed ? '<div class="feedback-box ok">Tebrikler! Ayna Doğrusu keşif etkinliğini tamamladınız. Öğrenme iziniz kaydedildi.</div>' : "");

    el.visual.querySelectorAll("[data-lab]").forEach(function (btn) {
      btn.onclick = function () {
        state.s5Lab = btn.dataset.lab;
        playSfx("click");
        render();
      };
    });
    el.visual.querySelectorAll("[data-s5opt]").forEach(function (btn) {
      btn.onclick = function () {
        state.s5Answer = Number(btn.dataset.s5opt);
        if (state.s5Answer === 0) {
          state.s5Fb = { ok: true, msg: "Doğru! −log₁₀(10⁻⁶) = 6 olduğundan çözelti asittir." };
          playSfx("ok");
        } else {
          state.s5Fb = { ok: false, msg: "pH = −log₁₀(10⁻⁶) değerini ve 0 ile 7 arasının asit olduğunu dikkate alınız." };
          playSfx("err");
        }
        render();
      };
    });
    var noteEl = document.getElementById("reflectNote");
    noteEl.oninput = function () { state.s5ReflectNote = noteEl.value; };
    document.getElementById("finishBtn").onclick = function () {
      state.s5Completed = true;
      state.done[4] = true;
      playSfx("ok");
      render();
      sinyalYolla();
    };
  }

  function render() {
    el.stepper.querySelectorAll(".step-pill").forEach(function (p, i) {
      p.classList.toggle("active", i === state.step);
      p.classList.toggle("done", state.done[i] && i !== state.step);
      p.setAttribute("aria-current", i === state.step ? "step" : "false");
    });
    el.progressText.textContent = "Aşama " + (state.step + 1) + " / 5";
    el.prevBtn.disabled = state.step === 0;
    el.nextBtn.disabled = state.step === 4;

    if (state.step === 0) renderStep1();
    else if (state.step === 1) renderStep2();
    else if (state.step === 2) renderStep3();
    else if (state.step === 3) renderStep4();
    else renderStep5();

    typeset(el.visual);
    typeset(el.task);
  }

  // Kontroller
  el.stepper.querySelectorAll(".step-pill").forEach(function (btn) {
    btn.onclick = function () {
      state.step = Number(btn.dataset.step);
      playSfx("click");
      render();
    };
  });
  el.prevBtn.onclick = function () {
    if (state.step > 0) { state.step--; playSfx("click"); render(); }
  };
  el.nextBtn.onclick = function () {
    if (state.step < 4) { state.step++; playSfx("click"); render(); }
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
    el.startBtn.textContent = "Etkinliğe Dön";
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
