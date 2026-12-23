(function () {
  "use strict";

  const M_SAMPLES = 128;
  const TWO_PI = Math.PI * 2;

  function fmt(num, digits = 2) {
    const val = Math.abs(num) < 1e-9 ? 0 : num;
    return val.toFixed(digits).replace(".", ",");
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
      muted: dark ? "#94a3b8" : "#64748b",
      linear: dark ? "#38bdf8" : "#0284c7",
      linearSoft: dark ? "rgba(56,189,248,0.22)" : "rgba(2,132,199,0.16)",
      quadratic: dark ? "#fb923c" : "#ea580c",
      quadraticSoft: dark ? "rgba(251,146,60,0.22)" : "rgba(234,88,12,0.16)",
      trig: dark ? "#a78bfa" : "#7c3aed",
      trigSoft: dark ? "rgba(167,139,250,0.28)" : "rgba(124,58,237,0.18)"
    };
  }

  function legendLineHTML(color, dash, label) {
    const dashAttr = dash ? ` stroke-dasharray="${dash}"` : "";
    return `<span class="legend-item"><svg class="legend-marker" viewBox="0 0 26 12" aria-hidden="true"><line x1="1" y1="6" x2="25" y2="6" stroke="${color}" stroke-width="2.8" stroke-linecap="round"${dashAttr}/></svg><span>${label}</span></span>`;
  }

  function legendCircleHTML(color, label) {
    return `<span class="legend-item"><svg class="legend-marker" viewBox="0 0 18 12" aria-hidden="true"><circle cx="9" cy="6" r="4.5" fill="none" stroke="${color}" stroke-width="1.8" opacity="0.7"/></svg><span>${label}</span></span>`;
  }

  // Tema
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  try {
    const saved = localStorage.getItem("fourier_lab_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
      themeIcon.textContent = saved === "dark" ? "☀️" : "🌙";
    }
  } catch (e) {}

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem("fourier_lab_theme", next); } catch (e) {}
    renderActiveTab();
  });

  // Durum
  const state = {
    activeTab: "epicycle",
    shape: "seljuk",
    sortMode: "amp",
    epiN: 12,
    epiSpeed: 1.0,
    epiPlaying: true,
    epiT: 0,
    showRef: true,
    showCircles: true,
    targetPts: [],
    allCoeffs: [],
    sortedCoeffs: [],
    trace: [],
    isDrawing: false,
    drawActive: false,
    rawDrawPts: [],
    waveType: "square",
    waveN: 5,
    waveT: 1.6,
    wavePlaying: true,
    waveShowIdeal: true,
    waveShowHarmonics: false,
    lastTs: 0,
    rafId: null
  };

  // Şekil üretme ve yay uzunluğuna göre yeniden örnekleme
  function resampleClosed(pts, count = M_SAMPLES) {
    if (pts.length < 3) return [];
    const closed = pts.slice();
    const first = closed[0];
    const last = closed[closed.length - 1];
    if (Math.hypot(first.x - last.x, first.y - last.y) > 1e-4) {
      closed.push({ x: first.x, y: first.y });
    }
    const cumLen = [0];
    for (let i = 1; i < closed.length; i++) {
      cumLen.push(cumLen[i - 1] + Math.hypot(closed[i].x - closed[i - 1].x, closed[i].y - closed[i - 1].y));
    }
    const total = cumLen[cumLen.length - 1];
    if (total < 1e-6) return [];

    const out = [];
    let seg = 1;
    for (let m = 0; m < count; m++) {
      const targetDist = (m / count) * total;
      while (seg < cumLen.length - 1 && cumLen[seg] < targetDist) seg++;
      const d0 = cumLen[seg - 1];
      const d1 = cumLen[seg];
      const frac = d1 - d0 > 1e-9 ? (targetDist - d0) / (d1 - d0) : 0;
      const p0 = closed[seg - 1];
      const p1 = closed[seg];
      out.push({ x: p0.x + (p1.x - p0.x) * frac, y: p0.y + (p1.y - p0.y) * frac });
    }
    return normalizePts(out);
  }

  function normalizePts(pts) {
    let sx = 0, sy = 0;
    pts.forEach((p) => { sx += p.x; sy += p.y; });
    const cx = sx / pts.length;
    const cy = sy / pts.length;
    let maxR = 0;
    const centered = pts.map((p) => {
      const x = p.x - cx;
      const y = p.y - cy;
      const r = Math.hypot(x, y);
      if (r > maxR) maxR = r;
      return { x, y };
    });
    const scale = maxR > 1e-6 ? 0.85 / maxR : 1;
    return centered.map((p) => ({ x: p.x * scale, y: p.y * scale }));
  }

  function buildPreset(name) {
    const verts = [];
    if (name === "seljuk") {
      for (let i = 0; i < 16; i++) {
        const ang = (i * Math.PI) / 8 + Math.PI / 2;
        const r = i % 2 === 0 ? 1.0 : 0.46;
        verts.push({ x: r * Math.cos(ang), y: r * Math.sin(ang) });
      }
      return resampleClosed(verts);
    }
    if (name === "star5") {
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 + Math.PI / 2;
        const r = i % 2 === 0 ? 1.0 : 0.42;
        verts.push({ x: r * Math.cos(ang), y: r * Math.sin(ang) });
      }
      return resampleClosed(verts);
    }
    if (name === "heart") {
      const pts = [];
      for (let i = 0; i < 160; i++) {
        const u = (i / 160) * TWO_PI;
        const x = 16 * Math.pow(Math.sin(u), 3);
        const y = 13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u);
        pts.push({ x, y });
      }
      return resampleClosed(pts);
    }
    if (name === "square") {
      return resampleClosed([
        { x: -1, y: -1 }, { x: 1, y: -1 }, { x: 1, y: 1 }, { x: -1, y: 1 }
      ]);
    }
    // triangle
    for (let i = 0; i < 3; i++) {
      const ang = (i * TWO_PI) / 3 + Math.PI / 2;
      verts.push({ x: Math.cos(ang), y: Math.sin(ang) });
    }
    return resampleClosed(verts);
  }

  // Gerçek zamanlı karmaşık DFT (M = 128)
  function computeDFT(pts) {
    const N = pts.length;
    const coeffs = [];
    for (let k = 0; k < N; k++) {
      let re = 0, im = 0;
      for (let n = 0; n < N; n++) {
        const phi = (TWO_PI * k * n) / N;
        const c = Math.cos(phi);
        const s = Math.sin(phi);
        re += pts[n].x * c + pts[n].y * s;
        im += pts[n].y * c - pts[n].x * s;
      }
      re /= N;
      im /= N;
      const freq = k <= N / 2 ? k : k - N;
      coeffs.push({ freq, re, im, amp: Math.hypot(re, im), phase: Math.atan2(im, re) });
    }
    return coeffs;
  }

  function applySort() {
    const arr = state.allCoeffs.slice();
    if (state.sortMode === "amp") {
      arr.sort((a, b) => b.amp - a.amp);
    } else {
      arr.sort((a, b) => Math.abs(a.freq) - Math.abs(b.freq) || b.freq - a.freq);
    }
    state.sortedCoeffs = arr;
  }

  function loadShapePoints(pts, titleText) {
    state.targetPts = pts;
    state.allCoeffs = computeDFT(pts);
    applySort();
    state.epiT = 0;
    state.trace = [];
    state.drawActive = false;
    document.getElementById("epiCanvasTitle").textContent = titleText;
    updateEpiAnalysis();
    drawEpicycle();
  }

  const SHAPE_TITLES = {
    seljuk: "Dönen Çember Zinciri: Selçuklu Yıldızı",
    star5: "Dönen Çember Zinciri: 5-Köşeli Yıldız",
    heart: "Dönen Çember Zinciri: Kalp Eğrisi",
    square: "Dönen Çember Zinciri: Kare",
    triangle: "Dönen Çember Zinciri: Eşkenar Üçgen",
    draw: "Dönen Çember Zinciri: Serbest Çizim"
  };

  function selectShape(shapeKey) {
    state.shape = shapeKey;
    document.querySelectorAll(".shape-btn").forEach((b) => b.classList.toggle("active", b.dataset.shape === shapeKey));
    const wrap = document.getElementById("epicycleCanvas").parentElement;
    const newDrawBtn = document.getElementById("newDrawBtn");

    if (shapeKey === "draw") {
      state.drawActive = true;
      state.epiPlaying = false;
      state.rawDrawPts = [];
      state.trace = [];
      wrap.classList.add("drawing");
      newDrawBtn.classList.remove("hidden");
      document.getElementById("epiCanvasTitle").textContent = SHAPE_TITLES.draw;
      document.getElementById("epiCanvasHint").textContent = "Çizim alanına basılı tutarak kapalı bir şekil çiziniz; bıraktığınızda dönen çemberler hesaplanır.";
      updatePlayBtnEpi();
      drawEpicycle();
      return;
    }

    wrap.classList.remove("drawing");
    newDrawBtn.classList.add("hidden");
    document.getElementById("epiCanvasHint").textContent = "Uç uca eklenen N dönen çemberin son ucu hedef şeklin sınır eğrisini çizer.";
    state.epiPlaying = true;
    updatePlayBtnEpi();
    loadShapePoints(buildPreset(shapeKey), SHAPE_TITLES[shapeKey]);
    ensureLoop();
  }

  document.querySelectorAll(".shape-btn").forEach((b) => b.addEventListener("click", () => selectShape(b.dataset.shape)));

  document.getElementById("newDrawBtn").addEventListener("click", () => {
    state.drawActive = true;
    state.epiPlaying = false;
    state.rawDrawPts = [];
    state.trace = [];
    document.getElementById("epicycleCanvas").parentElement.classList.add("drawing");
    document.getElementById("epiCanvasHint").textContent = "Yeni bir kapalı şekil çiziniz; bıraktığınızda dönen çemberler yeniden hesaplanır.";
    updatePlayBtnEpi();
    drawEpicycle();
  });

  // Nicel analiz (Parseval enerjisi ve RMS hata)
  function updateEpiAnalysis() {
    if (!state.sortedCoeffs.length || !state.targetPts.length) return;
    const N = Math.min(state.epiN, state.sortedCoeffs.length);
    const totalEnergy = state.allCoeffs.reduce((acc, c) => acc + c.amp * c.amp, 0);
    let keptEnergy = 0;
    for (let i = 0; i < N; i++) keptEnergy += state.sortedCoeffs[i].amp * state.sortedCoeffs[i].amp;
    const energyPct = totalEnergy > 1e-12 ? (keptEnergy / totalEnergy) * 100 : 100;

    // RMS hata (M=128 noktada gerçek Öklid uzaklığı)
    let sqErrSum = 0;
    const M = state.targetPts.length;
    for (let m = 0; m < M; m++) {
      const t = (m / M) * TWO_PI;
      let rx = 0, ry = 0;
      for (let i = 0; i < N; i++) {
        const c = state.sortedCoeffs[i];
        const ang = c.freq * t + c.phase;
        rx += c.amp * Math.cos(ang);
        ry += c.amp * Math.sin(ang);
      }
      const dx = rx - state.targetPts[m].x;
      const dy = ry - state.targetPts[m].y;
      sqErrSum += dx * dx + dy * dy;
    }
    const rms = Math.sqrt(sqErrSum / M);

    document.getElementById("epiMetricN").textContent = `${N} / 64`;
    document.getElementById("epiMetricEnergy").textContent = `%${fmt(energyPct, 1)}`;
    document.getElementById("epiMetricRms").textContent = fmt(rms, 3);

    // İlk 6 baskın çember tablosu
    const topRows = state.sortedCoeffs.slice(0, 6).map((c, idx) => {
      const deg = Math.round((c.phase * 180) / Math.PI);
      return `<tr><td>${idx + 1}</td><td><strong>${c.freq >= 0 ? "+" : "−"}${Math.abs(c.freq)}</strong></td><td>${fmt(c.amp, 3)}</td><td>${deg}°</td></tr>`;
    }).join("");
    document.getElementById("epiTopTableBody").innerHTML = topRows;

    const sortText = state.sortMode === "amp" ? "genliğe göre" : "frekansa göre";
    const insight = document.getElementById("epiInsight");
    if (N <= 5) {
      insight.textContent = `${N} çember ile (${sortText} seçim) şeklin enerjisinin %${fmt(energyPct, 1)} kadarı korunmaktadır; keskin köşeler henüz yuvarlak görünür.`;
    } else if (energyPct >= 99.0) {
      insight.textContent = `${N} çember ile (${sortText} seçim) enerjinin %${fmt(energyPct, 1)} kadarı korunur ve ortalama hata ${fmt(rms, 3)} düzeyindedir.`;
    } else {
      insight.textContent = `${N} çember ile (${sortText} seçim) enerjinin %${fmt(energyPct, 1)} kadarı korunmaktadır. Çember sayısı sürgüsünü artırarak köşe ayrıntılarındaki iyileşmeyi gözlemleyiniz.`;
    }
  }

  // High-DPI canvas hazırlama
  function prepCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(240, Math.floor(rect.width));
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

  // Çizim 1: 2B Episikl Canvas
  function drawEpicycle() {
    const canvas = document.getElementById("epicycleCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) * 0.42;

    // Eksenler
    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    // Serbest çizim modu (çizerken)
    if (state.drawActive) {
      if (state.rawDrawPts.length > 1) {
        ctx.strokeStyle = p.quadratic;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        state.rawDrawPts.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        });
        ctx.stroke();
      } else {
        ctx.fillStyle = p.muted;
        ctx.font = "700 13px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Buraya basılı tutarak tek hamlede kapalı bir şekil çiziniz", cx, cy);
      }
      document.getElementById("epiLegend").innerHTML = legendLineHTML(p.quadratic, "", "Serbest çizim yolu");
      return;
    }

    // Referans hedef şekil
    if (state.showRef && state.targetPts.length > 2) {
      ctx.save();
      ctx.strokeStyle = p.muted;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      state.targetPts.forEach((pt, i) => {
        const sx = cx + pt.x * scale;
        const sy = cy - pt.y * scale;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    // Dönen çember zinciri
    const N = Math.min(state.epiN, state.sortedCoeffs.length);
    let x = 0, y = 0;
    for (let i = 0; i < N; i++) {
      const c = state.sortedCoeffs[i];
      const prevX = cx + x * scale;
      const prevY = cy - y * scale;
      const ang = c.freq * state.epiT + c.phase;
      x += c.amp * Math.cos(ang);
      y += c.amp * Math.sin(ang);
      const nextX = cx + x * scale;
      const nextY = cy - y * scale;
      const radPx = c.amp * scale;

      if (state.showCircles && radPx > 1.5) {
        ctx.strokeStyle = p.linear;
        ctx.globalAlpha = i === 0 ? 0.35 : 0.22;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(prevX, prevY, radPx, 0, TWO_PI);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.strokeStyle = p.linear;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = i < 3 ? 2.1 : 1.4;
      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(nextX, nextY);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Çizilen Fourier izi
    if (state.trace.length > 1) {
      ctx.strokeStyle = p.trig;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      state.trace.forEach((pt, idx) => {
        const sx = cx + pt.x * scale;
        const sy = cy - pt.y * scale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
    }

    // Son uç (kalem noktası)
    const tipX = cx + x * scale;
    const tipY = cy - y * scale;
    ctx.fillStyle = p.trig;
    ctx.beginPath();
    ctx.arc(tipX, tipY, 5.5, 0, TWO_PI);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dinamik lejand
    const leg = [
      legendLineHTML(p.trig, "", "Çizilen Fourier izi"),
      legendLineHTML(p.linear, "", "Dönen vektör zinciri")
    ];
    if (state.showCircles) leg.push(legendCircleHTML(p.linear, "Çember halkaları"));
    if (state.showRef) leg.push(legendLineHTML(p.muted, "6 5", "Hedef şekil (referans)"));
    document.getElementById("epiLegend").innerHTML = leg.join("");
  }

  // Serbest çizim olayları
  const epiCanvas = document.getElementById("epicycleCanvas");
  epiCanvas.addEventListener("pointerdown", (e) => {
    if (!state.drawActive) return;
    epiCanvas.setPointerCapture(e.pointerId);
    const rect = epiCanvas.getBoundingClientRect();
    state.isDrawing = true;
    state.rawDrawPts = [{ sx: e.clientX - rect.left, sy: e.clientY - rect.top }];
    drawEpicycle();
  });

  epiCanvas.addEventListener("pointermove", (e) => {
    if (!state.isDrawing || !state.drawActive) return;
    const rect = epiCanvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const last = state.rawDrawPts[state.rawDrawPts.length - 1];
    if (!last || Math.hypot(sx - last.sx, sy - last.sy) >= 4) {
      state.rawDrawPts.push({ sx, sy });
      drawEpicycle();
    }
  });

  function finishFreehand() {
    if (!state.isDrawing) return;
    state.isDrawing = false;
    if (state.rawDrawPts.length < 6) {
      state.rawDrawPts = [];
      drawEpicycle();
      return;
    }
    const rect = epiCanvas.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const mathPts = state.rawDrawPts.map((pt) => ({ x: pt.sx - cx, y: -(pt.sy - cy) }));
    const resampled = resampleClosed(mathPts, M_SAMPLES);
    if (resampled.length >= 16) {
      epiCanvas.parentElement.classList.remove("drawing");
      document.getElementById("epiCanvasHint").textContent = "Çizdiğiniz şekil 128 noktada örneklendi ve dönen çemberlere ayrıştırıldı.";
      state.epiPlaying = true;
      updatePlayBtnEpi();
      loadShapePoints(resampled, SHAPE_TITLES.draw);
      ensureLoop();
    }
  }

  epiCanvas.addEventListener("pointerup", finishFreehand);
  epiCanvas.addEventListener("pointercancel", finishFreehand);

  // Epi kontrolleri
  function updatePlayBtnEpi() {
    document.getElementById("epiPlayIcon").textContent = state.epiPlaying ? "⏸" : "▶";
    document.getElementById("epiPlayText").textContent = state.epiPlaying ? "Duraklat" : "Oynat";
  }

  document.getElementById("epiPlayBtn").addEventListener("click", () => {
    if (state.drawActive) return;
    state.epiPlaying = !state.epiPlaying;
    updatePlayBtnEpi();
    if (state.epiPlaying) ensureLoop();
  });

  document.getElementById("epiResetBtn").addEventListener("click", () => {
    state.epiT = 0;
    state.trace = [];
    drawEpicycle();
  });

  document.getElementById("epiNSlider").addEventListener("input", (e) => {
    state.epiN = parseInt(e.target.value, 10);
    document.getElementById("epiNVal").textContent = String(state.epiN);
    state.trace = [];
    state.epiT = 0;
    updateEpiAnalysis();
    drawEpicycle();
  });

  document.getElementById("epiSpeedSlider").addEventListener("input", (e) => {
    state.epiSpeed = parseFloat(e.target.value);
    document.getElementById("epiSpeedVal").textContent = fmt(state.epiSpeed, 1) + "x";
  });

  document.querySelectorAll(".sort-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state.sortMode = b.dataset.sort;
      document.querySelectorAll(".sort-btn").forEach((x) => x.classList.toggle("active", x.dataset.sort === state.sortMode));
      applySort();
      state.trace = [];
      state.epiT = 0;
      updateEpiAnalysis();
      drawEpicycle();
    });
  });

  document.getElementById("chkRefShape").addEventListener("change", (e) => { state.showRef = e.target.checked; drawEpicycle(); });
  document.getElementById("chkShowCircles").addEventListener("change", (e) => { state.showCircles = e.target.checked; drawEpicycle(); });

  // =========================================================================
  // SEKME 2: 1B DALGA SENTEZİ (KARE / TESTERE / ÜÇGEN)
  // =========================================================================
  function waveTerms(type, N) {
    const terms = [];
    for (let m = 1; m <= N; m++) {
      if (type === "square") {
        const k = 2 * m - 1;
        terms.push({ k, r: 4 / (Math.PI * k), sign: 1 });
      } else if (type === "sawtooth") {
        const sign = m % 2 === 1 ? 1 : -1;
        terms.push({ k: m, r: (2 / (Math.PI * m)) * sign, sign });
      } else {
        const k = 2 * m - 1;
        const sign = m % 2 === 1 ? 1 : -1;
        terms.push({ k, r: (8 / (Math.PI * Math.PI * k * k)) * sign, sign });
      }
    }
    return terms;
  }

  function evalWave(terms, t) {
    let y = 0;
    for (let i = 0; i < terms.length; i++) y += terms[i].r * Math.sin(terms[i].k * t);
    return y;
  }

  function evalIdealWave(type, t) {
    const u = ((t % TWO_PI) + TWO_PI) % TWO_PI;
    if (type === "square") return u < Math.PI ? 1 : -1;
    if (type === "sawtooth") {
      if (u <= Math.PI) return u / Math.PI;
      return (u - TWO_PI) / Math.PI;
    }
    // triangle
    if (u < Math.PI / 2) return (2 * u) / Math.PI;
    if (u < (3 * Math.PI) / 2) return 2 - (2 * u) / Math.PI;
    return -4 + (2 * u) / Math.PI;
  }

  const WAVE_TITLES = {
    square: "Eş Zamanlı Dalga Grafiği: Kare Dalga",
    sawtooth: "Eş Zamanlı Dalga Grafiği: Testere Dişi Dalga",
    triangle: "Eş Zamanlı Dalga Grafiği: Üçgen Dalga"
  };

  function updateWaveMeta() {
    document.getElementById("waveGraphTitle").textContent = WAVE_TITLES[state.waveType];
    document.getElementById("waveNVal").textContent = `${state.waveN} terim`;
    const eqBox = document.getElementById("waveEquationBox");
    const insight = document.getElementById("waveInsight");

    const shown = Math.min(state.waveN, 4);
    if (state.waveType === "square") {
      const parts = [];
      for (let m = 1; m <= shown; m++) {
        const k = 2 * m - 1;
        parts.push(k === 1 ? "sin(t)" : `(1/${k})·sin(${k}t)`);
      }
      if (state.waveN > 4) parts.push("...");
      eqBox.textContent = `y(t) ≈ (4/π) · [ ${parts.join(" + ")} ]`;
      insight.textContent = "Kare dalga yalnızca tek katlı (1, 3, 5, ...) sinüs bileşenlerinden oluşur. Köşe sıçramalarında terim sayısı artırıldığında yaklaşık %9 oranında Gibbs aşması gözlenir.";
    } else if (state.waveType === "sawtooth") {
      const parts = [];
      for (let m = 1; m <= shown; m++) {
        const sign = m === 1 ? "" : (m % 2 === 1 ? " + " : " − ");
        parts.push(m === 1 ? "sin(t)" : `${sign}(1/${m})·sin(${m}t)`);
      }
      if (state.waveN > 4) parts.push(" + ...");
      eqBox.textContent = `y(t) ≈ (2/π) · [ ${parts.join("")} ]`;
      insight.textContent = "Testere dişi dalga tüm tam sayı (1, 2, 3, ...) sinüs bileşenlerini ardışık işaretlerle kullanır; her periyot sonundaki sıçramada Gibbs salınımı görülür.";
    } else {
      const parts = [];
      for (let m = 1; m <= shown; m++) {
        const k = 2 * m - 1;
        const sign = m === 1 ? "" : (m % 2 === 1 ? " + " : " − ");
        parts.push(k === 1 ? "sin(t)" : `${sign}(1/${k * k})·sin(${k}t)`);
      }
      if (state.waveN > 4) parts.push(" + ...");
      eqBox.textContent = `y(t) ≈ (8/π²) · [ ${parts.join("")} ]`;
      insight.textContent = "Üçgen dalgada katsayılar 1/k² hızıyla küçüldüğü için yalnızca 3–5 çemberle bile hedef dalgaya çok hızlı ve sıçramasız yakınsama elde edilir.";
    }
  }

  function drawWaveDual() {
    const cCan = document.getElementById("waveCirclesCanvas");
    const gCan = document.getElementById("waveGraphCanvas");
    const cObj = prepCanvas(cCan);
    const gObj = prepCanvas(gCan);
    const p = getPalette();

    const yMin = -1.65, yMax = 1.65, padT = 26, padB = 34;
    const toYC = (val) => cObj.h - padB - ((val - yMin) / (yMax - yMin)) * (cObj.h - padT - padB);
    const toYG = (val) => gObj.h - padB - ((val - yMin) / (yMax - yMin)) * (gObj.h - padT - padB);
    const unitPx = (cObj.h - padT - padB) / (yMax - yMin);

    const terms = waveTerms(state.waveType, state.waveN);

    // Dönen çemberler tuvali
    const cc = cObj.ctx;
    cc.clearRect(0, 0, cObj.w, cObj.h);
    cc.fillStyle = p.bg;
    cc.fillRect(0, 0, cObj.w, cObj.h);

    const cx = cObj.w * 0.46;
    const cy = toYC(0);

    cc.strokeStyle = p.grid;
    cc.lineWidth = 1;
    cc.beginPath();
    cc.moveTo(0, cy);
    cc.lineTo(cObj.w, cy);
    cc.moveTo(cx, padT);
    cc.lineTo(cx, cObj.h - padB);
    cc.stroke();

    let x = 0, y = 0;
    for (let i = 0; i < terms.length; i++) {
      const tr = terms[i];
      const px = cx + x * unitPx;
      const py = cy - y * unitPx;
      const radPx = Math.abs(tr.r) * unitPx;

      cc.strokeStyle = p.linear;
      cc.globalAlpha = i === 0 ? 0.5 : 0.28;
      cc.lineWidth = 1.5;
      cc.beginPath();
      cc.arc(px, py, radPx, 0, TWO_PI);
      cc.stroke();
      cc.globalAlpha = 1;

      x += tr.r * Math.cos(tr.k * state.waveT);
      y += tr.r * Math.sin(tr.k * state.waveT);
      const nx = cx + x * unitPx;
      const ny = cy - y * unitPx;

      cc.strokeStyle = i % 2 === 0 ? p.linear : p.quadratic;
      cc.lineWidth = i < 2 ? 2.4 : 1.6;
      cc.beginPath();
      cc.moveTo(px, py);
      cc.lineTo(nx, ny);
      cc.stroke();
    }

    const tipX = cx + x * unitPx;
    const tipY = toYC(y);

    // Yatay aktarım çizgisi (piksel hizalı)
    cc.save();
    cc.setLineDash([6, 4]);
    cc.strokeStyle = p.trig;
    cc.lineWidth = 2;
    cc.beginPath();
    cc.moveTo(tipX, tipY);
    cc.lineTo(cObj.w, tipY);
    cc.stroke();
    cc.restore();

    cc.fillStyle = p.trig;
    cc.beginPath();
    cc.arc(tipX, tipY, 5.5, 0, TWO_PI);
    cc.fill();
    cc.strokeStyle = "#ffffff";
    cc.lineWidth = 1.8;
    ctxStroke(cc);

    // Dalga grafiği tuvali
    const gc = gObj.ctx;
    const gw = gObj.w, gh = gObj.h;
    gc.clearRect(0, 0, gw, gh);
    gc.fillStyle = p.bg;
    gc.fillRect(0, 0, gw, gh);

    const padL = 36, padR = 16;
    const toXG = (t) => padL + (t / (4 * Math.PI)) * (gw - padL - padR);

    gc.strokeStyle = p.grid;
    gc.lineWidth = 1;
    const tTicks = [
      { v: 0, l: "0" }, { v: Math.PI, l: "π" }, { v: 2 * Math.PI, l: "2π" },
      { v: 3 * Math.PI, l: "3π" }, { v: 4 * Math.PI, l: "4π" }
    ];
    tTicks.forEach((tk) => {
      const gx = toXG(tk.v);
      gc.beginPath();
      gc.moveTo(gx, padT);
      gc.lineTo(gx, gh - padB);
      gc.stroke();
      gc.fillStyle = p.muted;
      gc.font = "600 10.5px Segoe UI, sans-serif";
      gc.textAlign = "center";
      gc.fillText(tk.l, gx, gh - 12);
    });

    [-1, 0, 1].forEach((yv) => {
      const gy = toYG(yv);
      gc.beginPath();
      gc.moveTo(padL, gy);
      gc.lineTo(gw - padR, gy);
      gc.stroke();
      gc.fillStyle = p.muted;
      gc.textAlign = "right";
      gc.fillText(String(yv), padL - 7, gy + 4);
    });

    // Eksen çizgisi
    gc.strokeStyle = p.axis;
    gc.lineWidth = 1.5;
    gc.beginPath();
    gc.moveTo(padL, toYG(0));
    gc.lineTo(gw - padR, toYG(0));
    gc.moveTo(padL, padT);
    gc.lineTo(padL, gh - padB);
    gc.stroke();

    // Tekil sinüs bileşenleri (ilk 5 harmonik)
    if (state.waveShowHarmonics) {
      const hCount = Math.min(terms.length, 5);
      for (let i = 0; i < hCount; i++) {
        const tr = terms[i];
        gc.save();
        gc.strokeStyle = i % 2 === 0 ? p.linear : p.quadratic;
        gc.globalAlpha = 0.35;
        gc.lineWidth = 1.4;
        gc.beginPath();
        for (let s = 0; s <= 180; s++) {
          const tt = (s / 180) * 4 * Math.PI;
          const xx = toXG(tt);
          const yy = toYG(tr.r * Math.sin(tr.k * tt));
          if (s === 0) gc.moveTo(xx, yy);
          else gc.lineTo(xx, yy);
        }
        gc.stroke();
        gc.restore();
      }
    }

    // Hedef ideal dalga
    if (state.waveShowIdeal) {
      gc.save();
      gc.strokeStyle = p.muted;
      gc.globalAlpha = 0.6;
      gc.lineWidth = 2;
      gc.setLineDash([6, 5]);
      gc.beginPath();
      for (let s = 0; s <= 320; s++) {
        const tt = (s / 320) * 4 * Math.PI;
        const xx = toXG(tt);
        const yy = toYG(evalIdealWave(state.waveType, tt));
        if (s === 0) gc.moveTo(xx, yy);
        else gc.lineTo(xx, yy);
      }
      gc.stroke();
      gc.restore();
    }

    // Fourier toplam eğrisi
    gc.strokeStyle = p.trig;
    gc.lineWidth = 2.8;
    gc.beginPath();
    for (let s = 0; s <= 300; s++) {
      const tt = (s / 300) * 4 * Math.PI;
      const xx = toXG(tt);
      const yy = toYG(evalWave(terms, tt));
      if (s === 0) gc.moveTo(xx, yy);
      else gc.lineTo(xx, yy);
    }
    gc.stroke();

    // Aktif nokta ve soldan gelen yatay projeksiyon
    const tMod = ((state.waveT % (4 * Math.PI)) + 4 * Math.PI) % (4 * Math.PI);
    const px = toXG(tMod);
    const py = toYG(y);

    gc.save();
    gc.setLineDash([6, 4]);
    gc.strokeStyle = p.trig;
    gc.lineWidth = 2;
    gc.beginPath();
    gc.moveTo(0, py);
    gc.lineTo(px, py);
    gc.stroke();
    gc.restore();

    gc.fillStyle = p.trig;
    gc.beginPath();
    gc.arc(px, py, 6, 0, TWO_PI);
    gc.fill();
    gc.strokeStyle = "#ffffff";
    gc.lineWidth = 2;
    gc.stroke();

    // Dinamik lejand
    const leg = [legendLineHTML(p.trig, "", `Fourier toplamı (N = ${state.waveN})`)];
    if (state.waveShowIdeal) leg.push(legendLineHTML(p.muted, "6 5", "Hedef ideal dalga"));
    if (state.waveShowHarmonics) leg.push(legendLineHTML(p.linear, "", "Tekil sinüs bileşenleri (ilk 5, mavi/turuncu)"));
    document.getElementById("waveLegend").innerHTML = leg.join("");
  }

  function ctxStroke(ctx) { ctx.stroke(); }

  document.querySelectorAll(".wave-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state.waveType = b.dataset.wave;
      document.querySelectorAll(".wave-btn").forEach((x) => x.classList.toggle("active", x.dataset.wave === state.waveType));
      updateWaveMeta();
      drawWaveDual();
    });
  });

  document.getElementById("waveNSlider").addEventListener("input", (e) => {
    state.waveN = parseInt(e.target.value, 10);
    updateWaveMeta();
    drawWaveDual();
  });

  document.getElementById("chkIdealWave").addEventListener("change", (e) => { state.waveShowIdeal = e.target.checked; drawWaveDual(); });
  document.getElementById("chkHarmonics").addEventListener("change", (e) => { state.waveShowHarmonics = e.target.checked; drawWaveDual(); });

  function updatePlayBtnWave() {
    document.getElementById("wavePlayIcon").textContent = state.wavePlaying ? "⏸" : "▶";
    document.getElementById("wavePlayText").textContent = state.wavePlaying ? "Duraklat" : "Oynat";
  }

  document.getElementById("wavePlayBtn").addEventListener("click", () => {
    state.wavePlaying = !state.wavePlaying;
    updatePlayBtnWave();
    if (state.wavePlaying) ensureLoop();
  });

  document.getElementById("waveResetBtn").addEventListener("click", () => {
    state.waveT = 0;
    drawWaveDual();
  });

  // Sekme yönetimi
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "panel-" + tabId));
    requestAnimationFrame(() => {
      renderActiveTab();
      ensureLoop();
    });
  }

  document.querySelectorAll(".tab-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

  function renderActiveTab() {
    if (state.activeTab === "epicycle") {
      drawEpicycle();
    } else if (state.activeTab === "wave") {
      updateWaveMeta();
      drawWaveDual();
    }
  }

  // Ana animasyon döngüsü
  function tick(ts) {
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(0.05, (ts - state.lastTs) / 1000);
    state.lastTs = ts;

    let keepGoing = false;

    if (state.activeTab === "epicycle" && state.epiPlaying && !state.drawActive && state.sortedCoeffs.length) {
      keepGoing = true;
      state.epiT += dt * 0.72 * state.epiSpeed;
      if (state.epiT >= TWO_PI) {
        state.epiT %= TWO_PI;
        state.trace = [];
      }
      const N = Math.min(state.epiN, state.sortedCoeffs.length);
      let x = 0, y = 0;
      for (let i = 0; i < N; i++) {
        const c = state.sortedCoeffs[i];
        const ang = c.freq * state.epiT + c.phase;
        x += c.amp * Math.cos(ang);
        y += c.amp * Math.sin(ang);
      }
      state.trace.push({ x, y });
      if (state.trace.length > 700) state.trace.shift();
      drawEpicycle();
    } else if (state.activeTab === "wave" && state.wavePlaying) {
      keepGoing = true;
      state.waveT = (state.waveT + dt * 1.1) % (4 * Math.PI);
      drawWaveDual();
    }

    if (keepGoing) {
      state.rafId = requestAnimationFrame(tick);
    } else {
      state.rafId = null;
      state.lastTs = 0;
    }
  }

  function ensureLoop() {
    if (!state.rafId) {
      state.lastTs = 0;
      state.rafId = requestAnimationFrame(tick);
    }
  }

  // Yeniden boyutlandırma
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderActiveTab(), 80);
  });

  // Başlangıç yüklemesi
  loadShapePoints(buildPreset("seljuk"), SHAPE_TITLES.seljuk);
  updateWaveMeta();
  ensureLoop();
})();
