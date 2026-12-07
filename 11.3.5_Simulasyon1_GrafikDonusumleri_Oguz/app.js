(function () {
  "use strict";

  const st = {
    sound: true,
    theme: "light",
    hideLeft: false,
    hideRight: false,
    started: false,
    // g(x) = k * log_a(m*x + r) + s
    a: 2,
    k: 1,
    m: 1,
    r: -2,
    s: 1,
    // GeoGebra-benzeri kamera (dünya koordinatları)
    cx: 1.5,
    cy: 0.5,
    scale: 46, // piksel / birim
    // Aktif nitel özellik görselleştirme modu:
    // null | "domain" | "range" | "mono" | "zero" | "bijective" | "parity"
    activeProp: null,
    // Etkileşimli katman parametreleri
    hlineY: 1.5,     // Bire birlik / örtenlik yatay doğru y = c
    monoDx: 2.0,     // Artanlık-azalanlık karşılaştırma aralığı
    monoOffset: 1.0, // Sınır doğrusundan uzaklık
    rangeOffset: 2.0,// Görüntü kümesi izdüşüm noktası
    hoverWorldX: null,
    // Sayısal doğrulama
    qVals: ["", "", ""],
    qState: ["", "", ""]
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
    } catch (e) {}
  }
  const okSfx = () => { beep(523, 0.1, "triangle"); setTimeout(() => beep(659, 0.14, "triangle"), 80); };
  const errSfx = () => beep(220, 0.16, "sawtooth");
  const clkSfx = () => beep(420, 0.045, "sine");

  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const canvasStage = document.getElementById("canvasStage");
  const formulaLive = document.getElementById("formulaLive");
  const ctrlStrip = document.getElementById("ctrlStrip");
  const transformDesc = document.getElementById("transformDesc");
  const taskHost = document.getElementById("taskHost");
  const overlayHud = document.getElementById("overlayHud");
  const introModal = document.getElementById("introModal");
  const doneModal = document.getElementById("doneModal");

  function typeset(el) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  function fmt(n) {
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n)).replace("-", "−");
    return n.toFixed(2).replace(/\.?0+$/, "").replace(".", ",").replace("-", "−");
  }

  function fmtFrac(num, den) {
    if (den < 0) { num = -num; den = -den; }
    const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return fmt(num);
    const sign = num < 0 ? "−" : "";
    return `${sign}${Math.abs(num)}/${den}`;
  }

  const QS = [
    { label: "\\(\\mathrm{f}(\\mathrm{x}) = \\mathrm{log}_{2}(\\mathrm{x} - 3)\\) en geniş tanım kümesi \\((\\mathrm{c}, \\infty)\\) ise \\(\\mathrm{c} =\\)", ans: 3 },
    { label: "\\(\\mathrm{g}(\\mathrm{x}) = \\mathrm{log}_{2}(\\mathrm{x} - 2) + 1\\) için \\(\\mathrm{g}(4) =\\)", ans: 2 },
    { label: "\\(\\mathrm{h}(\\mathrm{x}) = \\mathrm{log}_{2}(\\mathrm{x} + 1)\\) fonksiyonunun sıfırı \\(\\mathrm{x} =\\)", ans: 0 }
  ];

  // Matematiksel değerlendirme
  function evalF(x) {
    if (x <= 0) return NaN;
    return Math.log(x) / Math.log(st.a);
  }

  function evalG(x) {
    const arg = st.m * x + st.r;
    if (arg <= 0) return NaN;
    return st.k * (Math.log(arg) / Math.log(st.a)) + st.s;
  }

  function getAsymX() { return -st.r / st.m; }
  function getZeroX() { return (Math.pow(st.a, -st.s / st.k) - st.r) / st.m; }
  function isIncreasing() { return st.a > 1 ? (st.k * st.m > 0) : (st.k * st.m < 0); }

  function buildTransformSummary() {
    const parts = [];
    if (st.r !== 0) {
      const dir = st.r > 0 ? "negatif" : "pozitif";
      parts.push(`x ekseni boyunca ${dir} yönde ${Math.abs(st.r)} birim öteleme`);
    }
    if (st.m < 0) parts.push("y eksenine göre yansıma");
    if (Math.abs(st.m) > 1) parts.push(`${Math.abs(st.m)} kat yatay sıkıştırma`);
    if (st.k < 0) parts.push("x eksenine göre yansıma");
    if (Math.abs(st.k) > 1) parts.push(`${Math.abs(st.k)} kat dikey gerilme`);
    if (st.s !== 0) {
      const dirY = st.s > 0 ? "pozitif" : "negatif";
      parts.push(`y ekseni boyunca ${dirY} yönde ${Math.abs(st.s)} birim öteleme`);
    }
    const baseTxt = st.a === 0.5 ? "1/2" : String(st.a);
    if (parts.length === 0) {
      return `<strong>Uygulanan Dönüşüm:</strong> g(x), f(x) = log<sub>${baseTxt}</sub>(x) referans fonksiyonunun kendisidir.`;
    }
    return `<strong>Uygulanan Dönüşümler (f → g):</strong> ${parts.join(" · ")}.`;
  }

  // ── GeoGebra-Benzeri Yüksek-DPI Canvas Grafik Motoru ───────────
  let W = 640, H = 420;
  function resizeCanvas() {
    const rect = canvasStage.getBoundingClientRect();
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

  function drawLogPath(evalFn, boundaryX, dir, color, lw, dashed) {
    const xMin = s2wX(0), xMax = s2wX(W);
    const yMin = s2wY(H) - 2, yMax = s2wY(0) + 2;
    const xs = [];
    for (let e = -4.5; e <= 0.2; e += 0.07) {
      const x = boundaryX + dir * Math.pow(10, e);
      if (x >= xMin - 1 && x <= xMax + 1) xs.push(x);
    }
    const steps = Math.max(240, Math.min(480, Math.floor(W * 0.7)));
    for (let i = 0; i <= steps; i++) {
      const x = xMin + (i / steps) * (xMax - xMin);
      if ((dir > 0 && x > boundaryX + 1e-5) || (dir < 0 && x < boundaryX - 1e-5)) {
        xs.push(x);
      }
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
    let labelPt = null;
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      const y = evalFn(x);
      if (!Number.isFinite(y) || y < yMin - 20 || y > yMax + 20) {
        started = false;
        continue;
      }
      const sx = w2sX(x);
      const sy = w2sY(y);
      if (!started) {
        ctx.moveTo(sx, sy);
        started = true;
      } else {
        ctx.lineTo(sx, sy);
      }
      if (sx > 60 && sx < W - 90 && sy > 55 && sy < H - 70) {
        labelPt = { sx, sy };
      }
    }
    ctx.stroke();
    ctx.restore();
    return labelPt;
  }

  function drawPillTag(sx, sy, text, bg, fg) {
    ctx.save();
    ctx.font = "700 12px 'Segoe UI', system-ui, sans-serif";
    const padX = 7;
    const tw = ctx.measureText(text).width;
    const bx = Math.max(8, Math.min(W - tw - padX * 2 - 8, sx));
    const by = Math.max(8, Math.min(H - 26, sy));
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(bx, by, tw + padX * 2, 22, 6);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.fillText(text, bx + padX, by + 15);
    ctx.restore();
  }

  function drawGraph() {
    const cs = getComputedStyle(document.documentElement);
    const col = {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      subgrid: cs.getPropertyValue("--col-subgrid").trim() || "#EBF0FA",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      ref: cs.getPropertyValue("--col-ref").trim() || "#285CD1",
      tr: cs.getPropertyValue("--col-tr").trim() || "#EA580C",
      asym: cs.getPropertyValue("--col-asym").trim() || "#BE123C",
      zero: cs.getPropertyValue("--col-zero").trim() || "#096D60",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#596786",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF",
      ghost1: cs.getPropertyValue("--col-ghost1").trim() || "#7C3AED",
      ghost2: cs.getPropertyValue("--col-ghost2").trim() || "#0891B2",
      dark: st.theme === "dark"
    };

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = s2wX(0), xMax = s2wX(W);
    const yMin = s2wY(H), yMax = s2wY(0);
    const asymX = getAsymX();
    const zeroX = getZeroX();
    const dir = st.m > 0 ? 1 : -1;

    // ── ETKİLEŞİMLİ ARKA PLAN KATMANI: Tanım Kümesi veya İşaret ──
    if (st.activeProp === "domain") {
      const ax = w2sX(asymX);
      // Tanımlı bölge (yeşilimsi yumuşak dolgu)
      ctx.save();
      ctx.fillStyle = col.dark ? "rgba(52, 211, 153, 0.10)" : "rgba(9, 109, 96, 0.08)";
      if (dir > 0) ctx.fillRect(Math.max(0, ax), 0, W - Math.max(0, ax), H);
      else ctx.fillRect(0, 0, Math.min(W, ax), H);

      // Tanımsız bölge (kırmızımsı/gri çapraz tarama)
      const ux0 = dir > 0 ? 0 : Math.max(0, ax);
      const uw = dir > 0 ? Math.min(W, ax) : W - Math.max(0, ax);
      if (uw > 0) {
        ctx.fillStyle = col.dark ? "rgba(251, 113, 133, 0.09)" : "rgba(190, 18, 60, 0.06)";
        ctx.fillRect(ux0, 0, uw, H);
        ctx.strokeStyle = col.dark ? "rgba(251, 113, 133, 0.22)" : "rgba(190, 18, 60, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = -H; k < uw + H; k += 18) {
          ctx.moveTo(ux0 + k, 0);
          ctx.lineTo(ux0 + k - H, H);
        }
        ctx.stroke();
      }
      ctx.restore();
    } else if (st.activeProp === "zero") {
      // Pozitif (y > 0) ve Negatif (y < 0) şeritler tanımlı bölgede
      const oy = w2sY(0);
      const ax = w2sX(asymX);
      const dx0 = dir > 0 ? Math.max(0, ax) : 0;
      const dw = dir > 0 ? W - dx0 : Math.min(W, ax);
      if (dw > 0) {
        ctx.save();
        ctx.fillStyle = col.dark ? "rgba(52, 211, 153, 0.08)" : "rgba(9, 109, 96, 0.06)";
        ctx.fillRect(dx0, 0, dw, Math.max(0, oy));
        ctx.fillStyle = col.dark ? "rgba(251, 113, 133, 0.08)" : "rgba(190, 18, 60, 0.05)";
        ctx.fillRect(dx0, Math.max(0, oy), dw, H - Math.max(0, oy));
        ctx.restore();
      }
    }

    // ── Dinamik GeoGebra Izgarası ───────────────────────────────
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

    // ── Koordinat Eksenleri ─────────────────────────────────────
    const ox = w2sX(0), oy = w2sY(0);
    if (oy >= -20 && oy <= H + 20) {
      drawArrow(12, oy, W - 12, oy, col.axis, 2);
      drawArrow(W - 12, oy, 12, oy, col.axis, 2);
      ctx.fillStyle = col.axis;
      ctx.font = "800 13.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("x", W - 22, oy - 10);
    }
    if (ox >= -20 && ox <= W + 20) {
      drawArrow(ox, H - 12, ox, 12, col.axis, 2);
      drawArrow(ox, 12, ox, H - 12, col.axis, 2);
      ctx.fillStyle = col.axis;
      ctx.font = "800 13.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("y", ox + 10, 22);
    }

    // Eksen sayıları
    ctx.fillStyle = col.muted;
    ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    const labelY = Math.max(16, Math.min(H - 12, oy + 16));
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
      ctx.fillText("O", ox - 7, oy + 15);
    }
    ctx.textAlign = "left";

    // ── Düşey Sınır Doğrusu x = -r/m ────────────────────────────
    const ax = w2sX(asymX);
    if (ax >= -5 && ax <= W + 5) {
      ctx.save();
      ctx.strokeStyle = col.asym;
      ctx.lineWidth = st.activeProp === "domain" ? 3 : 2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(ax, 0);
      ctx.lineTo(ax, H);
      ctx.stroke();
      ctx.restore();
      const asymText = `x = ${fmtFrac(-st.r, st.m)}`;
      drawPillTag(ax > W - 100 ? ax - 76 : ax + 7, 46, asymText, col.asym, "#ffffff");
    }

    // ── Referans f(x) ve Dönüştürülmüş g(x) Eğrileri ────────────
    const refPt = drawLogPath(evalF, 0, 1, col.ref, 2.3, [7, 5]);
    const trPt = drawLogPath(evalG, asymX, dir, col.tr, 3.2, null);

    if (refPt) {
      ctx.fillStyle = col.ref;
      ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("y = f(x)", refPt.sx + 6, refPt.sy - 8);
    }
    if (trPt) {
      ctx.fillStyle = col.tr;
      ctx.font = "800 13.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("y = g(x)", trPt.sx + 6, trPt.sy + 18);
    }

    // ── Fonksiyonun Sıfırı Noktası ──────────────────────────────
    if (Number.isFinite(zeroX)) {
      const zx = w2sX(zeroX);
      if (zx >= -10 && zx <= W + 10 && oy >= -10 && oy <= H + 10) {
        ctx.save();
        ctx.fillStyle = col.zero;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(zx, oy, st.activeProp === "zero" ? 7.5 : 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        if (st.activeProp === "zero") {
          drawPillTag(zx + 8, oy - 28, `Sıfır: (${fmt(zeroX)}, 0)`, col.zero, "#ffffff");
        }
      }
    }

    // ── ÖN PLAN ETKİLEŞİMLİ NİTEL ÖZELLİK KATMANLARI ────────────
    if (st.activeProp === "range") {
      // y ekseni boyunca çift yönlü (-∞, +∞) görüntü kümesi oku + izdüşüm noktası
      const px = asymX + dir * st.rangeOffset;
      const py = evalG(px);
      if (ox >= 10 && ox <= W - 10) {
        drawArrow(ox, H / 2, ox, 26, col.zero, 4);
        drawArrow(ox, H / 2, ox, H - 26, col.zero, 4);
        drawPillTag(ox + 10, 34, "Görüntü Kümesi: ℝ = (−∞, +∞)", col.zero, "#ffffff");
      }
      if (Number.isFinite(py)) {
        const sx = w2sX(px), sy = w2sY(py);
        ctx.save();
        ctx.strokeStyle = col.zero;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(sx, sy); ctx.lineTo(ox, sy);
        ctx.stroke();
        ctx.fillStyle = col.tr;
        ctx.beginPath(); ctx.arc(sx, sy, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = col.zero;
        ctx.beginPath(); ctx.arc(ox, sy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawPillTag(sx + 8, sy - 26, `P(${fmt(px)}, ${fmt(py)})`, col.tr, "#ffffff");
      }
    } else if (st.activeProp === "mono") {
      // İki nokta karşılaştırması: x1 < x2 iken g(x1) ile g(x2)
      const baseX = asymX + dir * st.monoOffset;
      const otherX = asymX + dir * (st.monoOffset + st.monoDx);
      const x1 = Math.min(baseX, otherX);
      const x2 = Math.max(baseX, otherX);
      const y1 = evalG(x1), y2 = evalG(x2);
      if (Number.isFinite(y1) && Number.isFinite(y2)) {
        const s1x = w2sX(x1), s1y = w2sY(y1);
        const s2x = w2sX(x2), s2y = w2sY(y2);
        // Yatay artış oku (Δx > 0) ve dikey değişim oku (Δy)
        drawArrow(s1x, s1y, s2x, s1y, col.ref, 2.6);
        drawArrow(s2x, s1y, s2x, s2y, y2 > y1 ? col.zero : col.asym, 3);
        ctx.save();
        ctx.fillStyle = col.ref;
        ctx.beginPath(); ctx.arc(s1x, s1y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = y2 > y1 ? col.zero : col.asym;
        ctx.beginPath(); ctx.arc(s2x, s2y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawPillTag(s1x - 10, s1y + 10, `A(${fmt(x1)}, ${fmt(y1)})`, col.ref, "#ffffff");
        drawPillTag(s2x + 8, s2y - 24, `B(${fmt(x2)}, ${fmt(y2)})`, y2 > y1 ? col.zero : col.asym, "#ffffff");
      }
    } else if (st.activeProp === "bijective") {
      // Yatay doğru testi y = c (sürüklenebilir!)
      const sy = w2sY(st.hlineY);
      ctx.save();
      ctx.strokeStyle = col.ghost1;
      ctx.lineWidth = 2.6;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(W, sy);
      ctx.stroke();
      ctx.restore();
      const ix = (Math.pow(st.a, (st.hlineY - st.s) / st.k) - st.r) / st.m;
      if (Number.isFinite(ix)) {
        const isx = w2sX(ix);
        ctx.save();
        ctx.fillStyle = col.ghost1;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(isx, sy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        drawPillTag(isx + 10, sy - 28, `Tek kesişim: (${fmt(ix)}, ${fmt(st.hlineY)})`, col.ghost1, "#ffffff");
      }
      drawPillTag(14, sy - 26, `y = ${fmt(st.hlineY)} (sürükleyin)`, col.ghost1, "#ffffff");
    } else if (st.activeProp === "parity") {
      // g(-x) (y eksenine yansıma - çift testi) ve -g(-x) (orijine yansıma - tek testi)
      const ptEven = drawLogPath(x => evalG(-x), -asymX, -dir, col.ghost1, 2.2, [5, 5]);
      const ptOdd = drawLogPath(x => -evalG(-x), -asymX, -dir, col.ghost2, 2.2, [2, 4]);
      if (ptEven) drawPillTag(ptEven.sx, ptEven.sy - 20, "g(−x) [Çift testi]", col.ghost1, "#ffffff");
      if (ptOdd) drawPillTag(ptOdd.sx, ptOdd.sy + 10, "−g(−x) [Tek testi]", col.ghost2, "#ffffff");
    }

    // ── Fare Üzerinde Canlı Koordinat İmleci ───────────────────
    if (st.hoverWorldX !== null && !isDragging) {
      const hy = evalG(st.hoverWorldX);
      if (Number.isFinite(hy)) {
        const hsx = w2sX(st.hoverWorldX), hsy = w2sY(hy);
        if (hsy >= 0 && hsy <= H) {
          ctx.save();
          ctx.fillStyle = col.tr;
          ctx.strokeStyle = col.surface;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(hsx, hsy, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          drawPillTag(hsx + 10, hsy - 26, `(${fmt(st.hoverWorldX)}, ${fmt(hy)})`, col.axis, col.surface);
        }
      }
    }
  }

  // ── Grafik Üstü Etkileşimli HUD Çubuğu ─────────────────────────
  function renderOverlayHud() {
    if (!st.activeProp) {
      overlayHud.hidden = true;
      return;
    }
    overlayHud.hidden = false;
    const boundStr = fmtFrac(-st.r, st.m);
    const dir = st.m > 0 ? 1 : -1;
    const zeroX = getZeroX();
    const inc = isIncreasing();

    let title = "";
    let body = "";
    let ctrlHtml = "";

    if (st.activeProp === "domain") {
      title = "Tanım Kümesi İncelemesi";
      const side = st.m > 0 ? "sağında" : "solunda";
      const ineq = st.m > 0 ? `x > ${boundStr}` : `x < ${boundStr}`;
      body = `Fonksiyonun tanımlı olması için mx + r > 0 (<strong>${ineq}</strong>) olmalıdır. Grafik <strong>x = ${boundStr}</strong> doğrusunun ${side} tanımlıdır.`;
    } else if (st.activeProp === "range") {
      title = "Görüntü Kümesi (ℝ) İncelemesi";
      const px = getAsymX() + dir * st.rangeOffset;
      const py = evalG(px);
      body = `P(${fmt(px)}, ${fmt(py)}) noktasının y eksenindeki görüntüsü <strong>${fmt(py)}</strong> olur. g fonksiyonu tüm gerçek sayı değerlerini alır.`;
      ctrlHtml = `<div class="hud-ctrl"><label>Noktayı kaydır: <input type="range" id="hudRangeSlider" min="0.1" max="6" step="0.1" value="${st.rangeOffset}"></label></div>`;
    } else if (st.activeProp === "mono") {
      title = `Artanlık-Azalanlık İncelemesi (${inc ? "Artan" : "Azalan"})`;
      const baseX = getAsymX() + dir * st.monoOffset;
      const otherX = getAsymX() + dir * (st.monoOffset + st.monoDx);
      const x1 = Math.min(baseX, otherX), x2 = Math.max(baseX, otherX);
      const y1 = evalG(x1), y2 = evalG(x2);
      const cmp = y2 > y1 ? "<" : ">";
      body = `x₁ = ${fmt(x1)} < x₂ = ${fmt(x2)} iken g(x₁) = ${fmt(y1)} <strong>${cmp}</strong> g(x₂) = ${fmt(y2)} olduğundan g fonksiyonu <strong>${inc ? "artan" : "azalan"}</strong>dır.`;
      ctrlHtml = `<div class="hud-ctrl"><label>Başlangıç: <input type="range" id="hudMonoOff" min="0.2" max="4" step="0.2" value="${st.monoOffset}"></label><label>Aralık (Δx): <input type="range" id="hudMonoDx" min="0.5" max="4" step="0.5" value="${st.monoDx}"></label></div>`;
    } else if (st.activeProp === "zero") {
      title = "Fonksiyonun Sıfırı ve İşareti";
      const posRange = inc ? `(${fmt(zeroX)}, ∞)` : (st.m > 0 ? `(${boundStr}, ${fmt(zeroX)})` : `(−∞, ${fmt(zeroX)})`);
      body = `g(x) = 0 eşitliğini sağlayan <strong>x = ${fmt(zeroX)}</strong> değeri fonksiyonun sıfırıdır. Üst bölge pozitif (+), alt bölge negatif (−) değerlidir (pozitif aralık: ${posRange}).`;
    } else if (st.activeProp === "bijective") {
      title = "Bire Birlik ve Örtenlik İncelemesi";
      body = `<strong>y = ${fmt(st.hlineY)}</strong> doğrusunu yukarı-aşağı sürükleyiniz. Her y değeri için tanım kümesinde yalnızca 1 x değeri bulunduğundan g <strong>bire bir ve örten</strong>dir.`;
      ctrlHtml = `<div class="hud-ctrl"><label>y değeri: <input type="range" id="hudHline" min="-4" max="5" step="0.1" value="${st.hlineY}"></label></div>`;
    } else if (st.activeProp === "parity") {
      title = "Teklik-Çiftlik İncelemesi";
      body = `Mor kesikli <strong>g(−x)</strong> (y eksenine göre yansıma) ve camgöbeği <strong>−g(−x)</strong> (orijine göre yansıma) grafikleri g ile çakışmadığından g <strong>tek veya çift fonksiyon değildir</strong>.`;
    }

    overlayHud.innerHTML = `
      <div class="hud-top">
        <span class="hud-title">${title}</span>
        <button type="button" class="hud-close" id="btnCloseHud">Kapat ✕</button>
      </div>
      <div>${body}</div>
      ${ctrlHtml}
    `;

    document.getElementById("btnCloseHud").onclick = () => {
      clkSfx();
      st.activeProp = null;
      renderOverlayHud();
      renderPanel();
      drawGraph();
    };
    const rSl = document.getElementById("hudRangeSlider");
    if (rSl) rSl.oninput = e => { st.rangeOffset = Number(e.target.value); renderOverlayHud(); drawGraph(); };
    const mOff = document.getElementById("hudMonoOff");
    if (mOff) mOff.oninput = e => { st.monoOffset = Number(e.target.value); renderOverlayHud(); drawGraph(); };
    const mDx = document.getElementById("hudMonoDx");
    if (mDx) mDx.oninput = e => { st.monoDx = Number(e.target.value); renderOverlayHud(); drawGraph(); };
    const hl = document.getElementById("hudHline");
    if (hl) hl.oninput = e => { st.hlineY = Number(e.target.value); renderOverlayHud(); drawGraph(); };
  }

  // ── Sol Sütun Kontrolleri ve Canlı Formül ──────────────────────
  function renderControls() {
    const aTex = st.a === 0.5 ? "\\tfrac{1}{2}" : String(st.a);
    const kTex = st.k === 1 ? "" : st.k === -1 ? "-" : `${st.k} \\cdot `;
    const mTex = st.m === 1 ? "\\mathrm{x}" : st.m === -1 ? "-\\mathrm{x}" : `${st.m}\\mathrm{x}`;
    const rTex = st.r === 0 ? mTex : st.r > 0 ? `${mTex} + ${st.r}` : `${mTex} - ${Math.abs(st.r)}`;
    const sTex = st.s === 0 ? "" : st.s > 0 ? ` + ${st.s}` : ` - ${Math.abs(st.s)}`;
    formulaLive.innerHTML = `\\(\\mathrm{g}(\\mathrm{x}) = ${kTex}\\mathrm{log}_{${aTex}}(${rTex})${sTex}\\)`;
    typeset(formulaLive);

    transformDesc.innerHTML = buildTransformSummary();

    ctrlStrip.innerHTML = `
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">a sürgüsü (taban)</span><span class="ctrl-sub">a &gt; 0, a ≠ 1</span></div>
        <div class="chip-row">
          <button type="button" class="chip-btn ${st.a === 2 ? "active" : ""}" data-a="2">2</button>
          <button type="button" class="chip-btn ${st.a === 0.5 ? "active" : ""}" data-a="0.5">1/2</button>
        </div>
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">k sürgüsü (dikey)</span><span class="ctrl-sub">k ≠ 0</span></div>
        <div class="chip-row">
          ${[-2, -1, 1, 2].map(v => `<button type="button" class="chip-btn ${st.k === v ? "active" : ""}" data-k="${v}">${fmt(v)}</button>`).join("")}
        </div>
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">m sürgüsü (yatay)</span><span class="ctrl-sub">m ≠ 0</span></div>
        <div class="chip-row">
          ${[-2, -1, 1, 2].map(v => `<button type="button" class="chip-btn ${st.m === v ? "active" : ""}" data-m="${v}">${fmt(v)}</button>`).join("")}
        </div>
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">r sürgüsü (x öteleme)</span><span class="ctrl-val">${fmt(st.r)}</span></div>
        <input type="range" id="rr" min="-4" max="4" step="1" value="${st.r}" aria-label="r sürgüsü">
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">s sürgüsü (y öteleme)</span><span class="ctrl-val">${fmt(st.s)}</span></div>
        <input type="range" id="rs" min="-3" max="3" step="1" value="${st.s}" aria-label="s sürgüsü">
      </div>
    `;

    ctrlStrip.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { clkSfx(); st.a = Number(b.dataset.a); syncAll(); });
    ctrlStrip.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { clkSfx(); st.k = Number(b.dataset.k); syncAll(); });
    ctrlStrip.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { clkSfx(); st.m = Number(b.dataset.m); syncAll(); });
    document.getElementById("rr").oninput = e => { st.r = Number(e.target.value); syncAll(); };
    document.getElementById("rs").oninput = e => { st.s = Number(e.target.value); syncAll(); };
  }

  // ── Sağ Sütun: Etkileşimli Nitel Özellik Kartları + Doğrulama ──
  function renderPanel() {
    const inc = isIncreasing();
    const boundStr = fmtFrac(-st.r, st.m);
    const domainStr = st.m > 0 ? `(${boundStr}, ∞)` : `(−∞, ${boundStr})`;
    const zeroX = getZeroX();

    const props = [
      { id: "domain", k: "En Geniş Tanım Kümesi", v: domainStr },
      { id: "range", k: "Görüntü Kümesi", v: "ℝ" },
      { id: "mono", k: "Artanlık-Azalanlık", v: inc ? "Artan" : "Azalan" },
      { id: "zero", k: "Sıfırı ve İşareti", v: `x = ${fmt(zeroX)}` },
      { id: "bijective", k: "Bire Birlik / Örtenlik", v: "Bire bir ve örten" },
      { id: "parity", k: "Teklik-Çiftlik", v: "Ne tek ne çift" }
    ];

    taskHost.innerHTML = `
      <div class="section-head">
        <span>Nitel Özellikler</span>
        <button type="button" class="panel-icon-btn" id="btnHideRight" title="Sağ paneli gizle" aria-label="Sağ paneli gizle">▶</button>
      </div>
      <div class="prop-grid">
        ${props.map(p => `
          <button type="button" class="prop-btn ${st.activeProp === p.id ? "active" : ""}" data-prop="${p.id}" aria-pressed="${st.activeProp === p.id}">
            <span class="prop-k"><span>${p.k}</span><span class="prop-tag">${st.activeProp === p.id ? "● Açık" : "Göster"}</span></span>
            <span class="prop-v">${p.v}</span>
          </button>
        `).join("")}
      </div>

      <div class="section-head" style="margin-top:4px;">
        <span>Sayısal Doğrulama</span>
        <span class="section-hint">${st.qState.filter(x => x === "ok").length}/3</span>
      </div>
      <div class="num-q-list">
        ${QS.map((q, i) => `
          <div class="num-row ${st.qState[i]}" id="row${i}">
            <span class="num-prompt">${q.label}</span>
            <div class="num-input-wrap">
              <input type="text" inputmode="decimal" class="num-input" id="inp${i}" value="${st.qVals[i]}" aria-label="Sayısal doğrulama ${i + 1}" placeholder="?">
              <button type="button" class="check-mini" data-chk="${i}">Kontrol</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div id="fb" role="status" aria-live="polite"></div>
    `;
    typeset(taskHost);

    const hideRightBtn = document.getElementById("btnHideRight");
    if (hideRightBtn) hideRightBtn.onclick = () => setPanelHidden("right", true);

    taskHost.querySelectorAll("[data-prop]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const pid = btn.dataset.prop;
        st.activeProp = st.activeProp === pid ? null : pid;
        renderOverlayHud();
        renderPanel();
        drawGraph();
      };
    });

    QS.forEach((q, i) => {
      const inp = document.getElementById("inp" + i);
      const check = () => {
        st.qVals[i] = inp.value.trim();
        const num = Number(st.qVals[i].replace("−", "-").replace(",", "."));
        if (st.qVals[i] !== "" && Number.isFinite(num) && Math.abs(num - q.ans) < 1e-6) {
          okSfx();
          st.qState[i] = "ok";
          renderPanel();
          document.getElementById("fb").innerHTML = `<div class="feedback-box ok">Doğru yanıt! Grafik üzerindeki karşılığını da inceleyebilirsiniz.</div>`;
        } else {
          errSfx();
          st.qState[i] = "err";
          document.getElementById("row" + i).className = "num-row err";
          document.getElementById("fb").innerHTML = `<div class="feedback-box err">Sol sütundaki sürgüleri ilgili fonksiyon değerlerine ayarlayıp grafikten yeniden kontrol ediniz.</div>`;
        }
      };
      taskHost.querySelector(`[data-chk="${i}"]`).onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter") check(); };
    });
  }

  function syncAll() {
    renderControls();
    renderPanel();
    renderOverlayHud();
    drawGraph();
  }

  // ── Fare / Dokunmatik Pan, Zoom ve Yatay Doğru Sürükleme ───────
  let isDragging = false;
  let dragMode = "pan"; // "pan" | "hline"
  let lastX = 0, lastY = 0;

  canvas.addEventListener("pointerdown", e => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (st.activeProp === "bijective" && Math.abs(sy - w2sY(st.hlineY)) < 16) {
      dragMode = "hline";
      canvas.classList.add("dragging-hline");
    } else {
      dragMode = "pan";
      canvas.classList.add("dragging");
    }
    isDragging = true;
    lastX = sx;
    lastY = sy;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", e => {
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (isDragging) {
      if (dragMode === "hline") {
        st.hlineY = Math.max(-6, Math.min(6, Math.round(s2wY(sy) * 10) / 10));
        renderOverlayHud();
        drawGraph();
      } else {
        st.cx -= (sx - lastX) / st.scale;
        st.cy += (sy - lastY) / st.scale;
        lastX = sx;
        lastY = sy;
        drawGraph();
      }
      return;
    }
    st.hoverWorldX = s2wX(sx);
    drawGraph();
  });

  const endDrag = () => {
    isDragging = false;
    canvas.classList.remove("dragging", "dragging-hline");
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
  document.getElementById("btnZoomReset").onclick = () => { clkSfx(); st.cx = 1.5; st.cy = 0.5; st.scale = 46; drawGraph(); };

  // ── Sol ve Sağ Panelleri Ayrı Ayrı Gizleme / Gösterme ──────────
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

  function toggleTheme() {
    st.theme = st.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const icon = st.theme === "light" ? "🌙" : "☀️";
    document.getElementById("btnTheme").textContent = icon;
    document.getElementById("btnModalTheme").textContent = icon;
    drawGraph();
  }

  document.getElementById("btnTheme").onclick = toggleTheme;
  document.getElementById("btnModalTheme").onclick = toggleTheme;
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };
  document.getElementById("btnFs").onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    else document.exitFullscreen && document.exitFullscreen();
  };
  document.getElementById("btnHelp").onclick = () => {
    document.getElementById("btnStart").textContent = st.started ? "Devam Et" : "Başla";
    introModal.hidden = false;
    document.getElementById("btnStart").focus();
  };
  document.getElementById("btnStart").onclick = () => {
    clkSfx();
    st.started = true;
    introModal.hidden = true;
    requestAnimationFrame(resizeCanvas);
  };
  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    st.a = 2; st.k = 1; st.m = 1; st.r = -2; st.s = 1;
    st.cx = 1.5; st.cy = 0.5; st.scale = 46;
    syncAll();
  };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const okCnt = st.qState.filter(x => x === "ok").length;
    document.getElementById("doneText").textContent = `3 sayısal doğrulamadan ${okCnt} tanesini doğru tamamladınız.`;
    doneModal.hidden = false;
    document.getElementById("btnCloseDone").focus();
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); doneModal.hidden = true; };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!doneModal.hidden) doneModal.hidden = true;
      else if (!introModal.hidden && st.started) introModal.hidden = true;
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resizeCanvas()).observe(canvasStage);
  }
  window.addEventListener("resize", resizeCanvas);

  syncAll();
  resizeCanvas();
  document.getElementById("btnStart").focus();
})();
