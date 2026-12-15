(function () {
  "use strict";

  const st = {
    aMode: "2", a: 2,
    k: 2, m: 1, r: 0, s: 0,
    x0: 2, showArrows: true,
    step: 4, // 0..4
    cx: 2, cy: 0.5, scale: 46,
    theme: "light", sound: true,
    hideLeft: false, hideRight: false,
    visitedSteps: new Set([4]),
    playing: false, playTimer: null
  };

  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const canvasStage = document.getElementById("canvasStage");

  let W = 640, H = 420;
  let audioCtx = null;
  function beep(freq = 520, dur = 0.05) {
    if (!st.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = freq; g.gain.value = 0.04;
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  const fmt = v => {
    const r = Math.round(v * 100) / 100;
    return String(r).replace(".", ",").replace("-", "−");
  };
  const fmtPair = (a, b) => {
    const sa = typeof a === "string" ? a : fmt(a);
    const sb = typeof b === "string" ? b : fmt(b);
    return `(${sa}${sa.includes(",") || sb.includes(",") ? "; " : ", "}${sb})`;
  };

  function evalStep(x, stepIdx) {
    const logA = v => (v > 1e-6 ? Math.log(v) / Math.log(st.a) : NaN);
    if (stepIdx === 0) return logA(x);
    if (stepIdx === 1) return logA(x + st.r);
    if (stepIdx === 2) return logA(st.m * x + st.r);
    if (stepIdx === 3) return st.k * logA(st.m * x + st.r);
    return st.k * logA(st.m * x + st.r) + st.s;
  }

  function asymForStep(stepIdx) {
    if (stepIdx === 0) return { x: 0, dir: 1 };
    if (stepIdx === 1) return { x: -st.r, dir: 1 };
    return { x: -st.r / st.m, dir: st.m > 0 ? 1 : -1 };
  }

  function w2sX(wx) { return W / 2 + (wx - st.cx) * st.scale; }
  function w2sY(wy) { return H / 2 - (wy - st.cy) * st.scale; }
  function s2wX(sx) { return st.cx + (sx - W / 2) / st.scale; }
  function s2wY(sy) { return st.cy - (sy - H / 2) / st.scale; }

  function resizeCanvas() {
    const rect = canvasStage.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGraph();
  }

  let activePills = [];
  function drawPill(sx, sy, text, bg, fg) {
    ctx.save();
    ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
    const padX = 7;
    const bw = ctx.measureText(text).width + padX * 2;
    const bh = 21;
    const clampX = x => Math.max(8, Math.min(W - bw - 8, x));
    const clampY = y => Math.max(8, Math.min(H - bh - 8, y));
    const hits = (x, y) => {
      if (x < (W < 480 ? W - 20 : 340) && y < (W < 480 ? 74 : 42)) return true;
      return activePills.some(b => x < b.x + b.w + 5 && x + bw + 5 > b.x && y < b.y + b.h + 5 && y + bh + 5 > b.y);
    };
    const cands = [[sx, sy], [sx, sy - 26], [sx, sy + 26], [sx - bw - 12, sy], [sx + bw + 12, sy]];
    let bx = clampX(sx), by = clampY(sy);
    for (const [cx, cy] of cands) {
      const tx = clampX(cx), ty = clampY(cy);
      if (!hits(tx, ty)) { bx = tx; by = ty; break; }
    }
    activePills.push({ x: bx, y: by, w: bw, h: bh });
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
    ctx.fillStyle = fg;
    ctx.fillText(text, bx + padX, by + 14.5);
    ctx.restore();
  }

  function drawArrow(x1, y1, x2, y2, color, lw = 2.2) {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 6) return;
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    const hs = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hs * Math.cos(ang - 0.42), y2 - hs * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - hs * Math.cos(ang + 0.42), y2 - hs * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawCurve(stepIdx, color, lw, dash) {
    const { x: ax, dir } = asymForStep(stepIdx);
    const xMin = s2wX(0), xMax = s2wX(W);
    const yMin = s2wY(H), yMax = s2wY(0);
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    let started = false;
    const N = 360;
    for (let i = 0; i <= N; i++) {
      const wx = xMin + (i / N) * (xMax - xMin);
      if ((dir > 0 && wx <= ax + 1e-4) || (dir < 0 && wx >= ax - 1e-4)) { started = false; continue; }
      const wy = evalStep(wx, stepIdx);
      if (!Number.isFinite(wy) || wy < yMin - 12 || wy > yMax + 12) { started = false; continue; }
      const sx = w2sX(wx), sy = w2sY(wy);
      if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawGraph() {
    activePills = [];
    const cs = getComputedStyle(document.documentElement);
    const col = {
      bg: cs.getPropertyValue("--ms-preview-bg").trim(),
      grid: cs.getPropertyValue("--col-grid").trim(),
      axis: cs.getPropertyValue("--col-axis").trim(),
      ref: cs.getPropertyValue("--col-ref").trim(),
      prev: cs.getPropertyValue("--col-prev").trim(),
      tr: cs.getPropertyValue("--col-tr").trim(),
      asym: cs.getPropertyValue("--col-asym").trim(),
      ok: cs.getPropertyValue("--col-ok").trim(),
      muted: cs.getPropertyValue("--ms-text-muted").trim()
    };

    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = s2wX(0), xMax = s2wX(W), yMin = s2wY(H), yMax = s2wY(0);
    const step = st.scale < 28 ? 2 : 1;

    // Grid
    ctx.strokeStyle = col.grid; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
      const sx = w2sX(x); ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
      const sy = w2sY(y); ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    // Axes
    const ox = w2sX(0), oy = w2sY(0);
    if (oy >= -10 && oy <= H + 10) {
      drawArrow(10, oy, W - 10, oy, col.axis, 1.8);
      ctx.fillStyle = col.axis; ctx.font = "800 13px 'Segoe UI', sans-serif";
      ctx.fillText("x", W - 20, oy - 9);
    }
    if (ox >= -10 && ox <= W + 10) {
      drawArrow(ox, H - 10, ox, 10, col.axis, 1.8);
      ctx.fillStyle = col.axis; ctx.font = "800 13px 'Segoe UI', sans-serif";
      ctx.fillText("y", ox + 9, 20);
    }

    ctx.fillStyle = col.muted; ctx.font = "700 11px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    const lblY = Math.max(16, Math.min(H - 10, oy + 15));
    for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      const sx = w2sX(x); if (sx > 22 && sx < W - 22) ctx.fillText(fmt(x), sx, lblY);
    }
    ctx.textAlign = "right";
    const lblX = Math.max(26, Math.min(W - 8, ox - 7));
    for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      const sy = w2sY(y); if (sy > 20 && sy < H - 16) ctx.fillText(fmt(y), lblX, sy + 4);
    }
    ctx.textAlign = "left";

    // Asymptote for active step
    const { x: asymX } = asymForStep(st.step);
    const asx = w2sX(asymX);
    if (asx >= -4 && asx <= W + 4) {
      ctx.save();
      ctx.strokeStyle = col.asym; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(asx, 0); ctx.lineTo(asx, H); ctx.stroke();
      ctx.restore();
      drawPill(asx + 8, W < 480 ? 80 : 48, `x = ${fmt(asymX)}`, col.asym, "#ffffff");
    }

    // Curves: reference, previous step (if step >= 2), active step
    drawCurve(0, col.ref, 2.2, [7, 5]);
    if (st.step >= 2) drawCurve(st.step - 1, col.prev, 2.0, [3, 4]);
    if (st.step >= 1) drawCurve(st.step, col.tr, 3.1, null);

    // Point tracking + Stretch/Compression visual arrows
    if (st.showArrows) {
      const y0 = Math.log(st.x0) / Math.log(st.a);
      const pts = [
        { x: st.x0, y: y0 },
        { x: st.x0 - st.r, y: y0 },
        { x: (st.x0 - st.r) / st.m, y: y0 },
        { x: (st.x0 - st.r) / st.m, y: st.k * y0 },
        { x: (st.x0 - st.r) / st.m, y: st.k * y0 + st.s }
      ];

      const p0 = pts[0], pPrev = pts[Math.max(0, st.step - 1)], pCur = pts[st.step];
      const drawDot = (pt, c, r = 5.5) => {
        ctx.save(); ctx.fillStyle = c; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(w2sX(pt.x), w2sY(pt.y), r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      };

      const samePt = st.step >= 1 && Math.hypot(pCur.x - p0.x, pCur.y - p0.y) < 1e-4;
      if (st.step === 0) {
        drawDot(p0, col.ref, 5.5);
        drawPill(w2sX(p0.x) + 8, w2sY(p0.y) - 24, `A${fmtPair(p0.x, p0.y)}`, col.ref, "#ffffff");
      } else if (samePt) {
        drawDot(pCur, col.tr, 6);
        drawPill(w2sX(pCur.x) + 8, w2sY(pCur.y) - 24, `A = B ${fmtPair(pCur.x, pCur.y)}`, col.tr, "#ffffff");
      } else {
        drawDot(p0, col.ref, 5.5);
        drawPill(w2sX(p0.x) + 8, w2sY(p0.y) - 24, `A${fmtPair(p0.x, p0.y)}`, col.ref, "#ffffff");
        if (st.step >= 2 && Math.hypot(pPrev.x - p0.x, pPrev.y - p0.y) > 1e-4) {
          drawDot(pPrev, col.prev, 4.5);
          drawArrow(w2sX(pPrev.x), w2sY(pPrev.y), w2sX(pCur.x), w2sY(pCur.y), col.ok, 2.5);
        } else {
          drawArrow(w2sX(p0.x), w2sY(p0.y), w2sX(pCur.x), w2sY(pCur.y), col.ok, 2.5);
        }
        drawDot(pCur, col.tr, 6);
        drawPill(w2sX(pCur.x) + 8, w2sY(pCur.y) + 8, `B${fmtPair(pCur.x, pCur.y)}`, col.tr, "#ffffff");
      }
    }
  }

  function updateText() {
    const aLbl = st.aMode === "e" ? "e" : st.aMode === "0.5" ? "1/2" : fmt(st.a);
    const logH = st.aMode === "e" ? "ln" : st.aMode === "10" ? "log" : `log<sub>${aLbl}</sub>`;
    document.getElementById("stageRefRule").innerHTML = `Referans: f(x) = ${logH}(x)`;

    const fmtCoef = (v, withDot) => {
      if (v === 1) return "";
      if (v === -1) return "−";
      if (v === 0.5) return withDot ? "(1/2) · " : "(1/2)";
      if (v === -0.5) return withDot ? "−(1/2) · " : "−(1/2)";
      return withDot ? `${fmt(v)} · ` : fmt(v);
    };

    const kPart = fmtCoef(st.k, true);
    const mPart = fmtCoef(st.m, false) + "x";
    const xrPart = st.r === 0 ? "x" : st.r > 0 ? `x + ${fmt(st.r)}` : `x − ${fmt(Math.abs(st.r))}`;
    const rPart = st.r === 0 ? mPart : st.r > 0 ? `${mPart} + ${fmt(st.r)}` : `${mPart} − ${fmt(Math.abs(st.r))}`;
    const sPart = st.s === 0 ? "" : st.s > 0 ? ` + ${fmt(st.s)}` : ` − ${fmt(Math.abs(st.s))}`;
    document.getElementById("formulaLive").innerHTML = `g(x) = ${kPart}${logH}(${rPart})${sPart}`;

    document.getElementById("valA").textContent = aLbl;
    document.getElementById("valK").textContent = st.k === 0.5 ? "1/2" : st.k === -0.5 ? "−1/2" : fmt(st.k);
    document.getElementById("valM").textContent = st.m === 0.5 ? "1/2" : st.m === -0.5 ? "−1/2" : fmt(st.m);
    document.getElementById("valR").textContent = fmt(st.r);
    document.getElementById("valS").textContent = fmt(st.s);
    document.getElementById("valX0").textContent = fmt(st.x0);

    const step2Parts = [];
    if (st.m < 0) step2Parts.push("y eksenine göre yansıma");
    if (Math.abs(st.m) > 1) step2Parts.push(`${fmt(Math.abs(st.m))} kat yatay sıkıştırma`);
    else if (Math.abs(st.m) < 1) step2Parts.push(`${fmt(1 / Math.abs(st.m))} kat yatay gerilme`);
    const step2Desc = step2Parts.length ? step2Parts.join(" ve ") : "Değişim yok";

    const step3Parts = [];
    if (st.k < 0) step3Parts.push("x eksenine göre yansıma");
    if (Math.abs(st.k) > 1) step3Parts.push(`${fmt(Math.abs(st.k))} kat dikey gerilme`);
    else if (Math.abs(st.k) < 1) step3Parts.push(`${fmt(1 / Math.abs(st.k))} kat dikey sıkıştırma`);
    const step3Desc = step3Parts.length ? step3Parts.join(" ve ") : "Değişim yok";

    const msgs = [
      `<strong>1. Adım:</strong> Logaritmik referans fonksiyon f(x) = ${logH}(x) grafiği.`,
      `<strong>2. Adım:</strong> b(x) = ${logH}(${xrPart}), ${st.r === 0 ? "x ekseni boyunca öteleme yok" : `x ekseni boyunca ${st.r > 0 ? "negatif" : "pozitif"} yönde ${fmt(Math.abs(st.r))} birim öteleme`}.`,
      `<strong>3. Adım:</strong> c(x) = ${logH}(${rPart}), ${step2Desc.toLowerCase()}.`,
      `<strong>4. Adım:</strong> d(x) = ${kPart}${logH}(${rPart}), ${step3Desc.toLowerCase()}.`,
      `<strong>5. Adım:</strong> g(x) = ${kPart}${logH}(${rPart})${sPart}, ${st.s === 0 ? "y ekseni boyunca öteleme yok" : `y ekseni boyunca ${st.s > 0 ? "pozitif" : "negatif"} yönde ${fmt(Math.abs(st.s))} birim öteleme`}.`
    ];
    document.getElementById("stepSummary").innerHTML = msgs[st.step];

    document.querySelectorAll(".step-pill").forEach(b => b.classList.toggle("active", Number(b.dataset.step) === st.step));
    document.querySelectorAll("#baseChips .chip-btn").forEach(b => b.classList.toggle("active", b.dataset.a === st.aMode));

    st.visitedSteps.add(st.step);
    renderInfoPanel(logH, xrPart, rPart, kPart, sPart, step2Desc, step3Desc);
  }

  function renderInfoPanel(logH, xrPart, rPart, kPart, sPart, step2Desc, step3Desc) {
    const host = document.getElementById("infoPanel");
    if (!host) return;

    const stepRules = [
      `f(x) = ${logH}(x)`,
      `b(x) = ${logH}(${xrPart})`,
      `c(x) = ${logH}(${rPart})`,
      `d(x) = ${kPart}${logH}(${rPart})`,
      `g(x) = ${kPart}${logH}(${rPart})${sPart}`
    ];
    const stepNames = [
      "1. Adım: Logaritmik Referans Fonksiyon",
      "2. Adım: x Ekseni Boyunca Öteleme",
      "3. Adım: Yatay Sıkıştırma ve Gerilme",
      "4. Adım: Dikey Gerilme ve Sıkıştırma",
      "5. Adım: y Ekseni Boyunca Öteleme"
    ];

    const y0 = Math.log(st.x0) / Math.log(st.a);
    const pts = [
      { x: st.x0, y: y0 },
      { x: st.x0 - st.r, y: y0 },
      { x: (st.x0 - st.r) / st.m, y: y0 },
      { x: (st.x0 - st.r) / st.m, y: st.k * y0 },
      { x: (st.x0 - st.r) / st.m, y: st.k * y0 + st.s }
    ];
    const curPt = pts[st.step];
    const { x: asymX, dir } = asymForStep(st.step);
    const domainStr = dir > 0 ? fmtPair(asymX, "∞") : fmtPair("−∞", asymX);
    const sideStr = dir > 0 ? `x = ${fmt(asymX)} doğrusunun sağında` : `x = ${fmt(asymX)} doğrusunun solunda`;
    const rDesc = st.r === 0 ? "Değişim yok" : `x ekseni boyunca ${st.r > 0 ? "negatif" : "pozitif"} yönde ${fmt(Math.abs(st.r))} birim öteleme`;
    const sDesc = st.s === 0 ? "Değişim yok" : `y ekseni boyunca ${st.s > 0 ? "pozitif" : "negatif"} yönde ${fmt(Math.abs(st.s))} birim öteleme`;

    host.innerHTML = `
      <div class="info-card highlight">
        <div class="info-head"><span>${stepNames[st.step]}</span></div>
        <div class="info-val">${stepRules[st.step]}</div>
      </div>

      <div class="info-card">
        <div class="info-head"><span>Sürgülerin Grafik Üzerindeki Etkisi</span></div>
        <div class="info-row"><span>r sürgüsü</span><strong>${rDesc}</strong></div>
        <div class="info-row"><span>m sürgüsü</span><strong>${step2Desc}</strong></div>
        <div class="info-row"><span>k sürgüsü</span><strong>${step3Desc}</strong></div>
        <div class="info-row"><span>s sürgüsü</span><strong>${sDesc}</strong></div>
      </div>

      <div class="info-card">
        <div class="info-head"><span>Seçilen Noktanın Dönüşümü</span></div>
        <div class="info-row"><span>Referans nokta A</span><strong>${fmtPair(pts[0].x, pts[0].y)}</strong></div>
        <div class="info-row"><span>Dönüşen nokta B</span><strong>${fmtPair(curPt.x, curPt.y)}</strong></div>
        <div class="info-sub">Bağımsız değişken x yatay dönüşümlerle, fonksiyon değeri y ise k ile çarpma ve s ekleme ile değişir.</div>
      </div>

      <div class="info-card">
        <div class="info-head"><span>Tanım Kümesi</span></div>
        <div class="info-row"><span>Tanımlı bölge</span><strong>${sideStr}</strong></div>
        <div class="info-row"><span>Tanım kümesi</span><strong>${domainStr}</strong></div>
      </div>
    `;

    updateDoneBtn();
  }

  function updateDoneBtn() {
    const n = st.visitedSteps.size;
    document.getElementById("doneCount").textContent = String(n);
    const btn = document.getElementById("btnDone");
    const all = n >= 5;
    btn.disabled = !all;
    btn.textContent = all ? "Simülasyonu Tamamla ✓" : `Simülasyonu Tamamla (${n} / 5)`;
  }

  function syncAll() { updateText(); drawGraph(); }

  // Controls
  document.querySelectorAll("#baseChips .chip-btn").forEach(b => {
    b.onclick = () => {
      beep(); st.aMode = b.dataset.a;
      st.a = st.aMode === "e" ? Math.E : Number(st.aMode);
      syncAll();
    };
  });

  const bindRange = (id, key, skipZero = false) => {
    const el = document.getElementById(id);
    el.oninput = e => {
      let v = Number(e.target.value);
      if (skipZero && Math.abs(v) < 1e-6) { v = st[key] > 0 ? -Number(el.step) : Number(el.step); el.value = String(v); }
      st[key] = v;
      syncAll();
    };
  };
  bindRange("rk", "k", true);
  bindRange("rm", "m", true);
  bindRange("rr", "r", false);
  bindRange("rs", "s", false);
  bindRange("rx0", "x0", false);

  document.getElementById("chkArrows").onchange = e => { st.showArrows = e.target.checked; drawGraph(); };

  document.querySelectorAll(".step-pill").forEach(b => {
    b.onclick = () => {
      stopPlay(); beep();
      st.step = Number(b.dataset.step);
      syncAll();
    };
  });

  function stopPlay() {
    st.playing = false;
    if (st.playTimer) { clearInterval(st.playTimer); st.playTimer = null; }
    document.getElementById("btnPlaySteps").textContent = "▶ Oynat";
  }

  document.getElementById("btnPlaySteps").onclick = () => {
    if (st.playing) { stopPlay(); return; }
    st.playing = true;
    document.getElementById("btnPlaySteps").textContent = "⏸ Durdur";
    st.step = 0; syncAll();
    st.playTimer = setInterval(() => {
      st.step++;
      if (st.step > 4) { stopPlay(); st.step = 4; }
      syncAll();
    }, 1150);
  };

  document.getElementById("btnReset").onclick = () => {
    stopPlay(); beep();
    st.aMode = "2"; st.a = 2; st.k = 2; st.m = 1; st.r = 0; st.s = 0; st.x0 = 2; st.step = 4;
    document.getElementById("rk").value = "2";
    document.getElementById("rm").value = "1";
    document.getElementById("rr").value = "0";
    document.getElementById("rs").value = "0";
    document.getElementById("rx0").value = "2";
    syncAll();
  };

  // Pan & Zoom
  let dragging = false, lx = 0, ly = 0;
  canvas.addEventListener("pointerdown", e => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    st.cx -= (e.clientX - lx) / st.scale;
    st.cy += (e.clientY - ly) / st.scale;
    lx = e.clientX; ly = e.clientY;
    drawGraph();
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    const f = e.deltaY < 0 ? 1.14 : 1 / 1.14;
    st.scale = Math.max(18, Math.min(150, st.scale * f));
    drawGraph();
  }, { passive: false });

  document.getElementById("btnZoomIn").onclick = () => { st.scale = Math.min(150, st.scale * 1.25); drawGraph(); };
  document.getElementById("btnZoomOut").onclick = () => { st.scale = Math.max(18, st.scale / 1.25); drawGraph(); };
  document.getElementById("btnZoomReset").onclick = () => { st.cx = 2; st.cy = 0.5; st.scale = 46; drawGraph(); };

  // Panel toggles & mobile jumps
  const setHidden = (side, v) => {
    if (side === "left") { st.hideLeft = v; document.body.classList.toggle("hide-left", v); }
    else { st.hideRight = v; document.body.classList.toggle("hide-right", v); }
    requestAnimationFrame(resizeCanvas);
  };
  document.getElementById("btnHideLeft").onclick = () => setHidden("left", true);
  document.getElementById("btnShowLeft").onclick = () => setHidden("left", false);
  document.getElementById("btnHideRight").onclick = () => setHidden("right", true);
  document.getElementById("btnShowRight").onclick = () => setHidden("right", false);

  const jump = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  document.getElementById("btnJumpTasks").onclick = () => jump("rightPanel");
  document.getElementById("btnJumpSliders").onclick = () => jump("leftPanel");
  document.getElementById("btnBackToGraph").onclick = () => jump("centerStage");

  // Theme, Sound, Fullscreen, Modals
  const toggleTheme = () => {
    st.theme = st.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const ic = st.theme === "light" ? "🌙" : "☀️";
    document.getElementById("btnTheme").textContent = ic;
    document.getElementById("btnModalTheme").textContent = ic;
    drawGraph();
  };
  document.getElementById("btnTheme").onclick = toggleTheme;
  document.getElementById("btnModalTheme").onclick = toggleTheme;
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };
  document.getElementById("btnFs").onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    else document.exitFullscreen && document.exitFullscreen();
  };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");

  document.getElementById("btnStart").onclick = () => { beep(); introModal.hidden = true; requestAnimationFrame(resizeCanvas); };
  document.getElementById("btnHelp").onclick = () => { beep(); helpModal.hidden = false; };
  document.getElementById("btnCloseHelp").onclick = () => { helpModal.hidden = true; };
  document.getElementById("btnCloseHelpX").onclick = () => { helpModal.hidden = true; };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) helpModal.hidden = true; });

  document.getElementById("btnDone").onclick = () => {
    if (st.visitedSteps.size < 5) return;
    beep(820, 0.12);
    document.getElementById("doneText").textContent = "Tüm dönüşüm adımlarını grafik üzerinde incelediniz. Simülasyon başarıyla tamamlandı!";
    doneModal.hidden = false;
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { doneModal.hidden = true; };

  if (typeof ResizeObserver !== "undefined") new ResizeObserver(resizeCanvas).observe(canvasStage);
  window.addEventListener("resize", resizeCanvas);

  syncAll();
  resizeCanvas();
})();
