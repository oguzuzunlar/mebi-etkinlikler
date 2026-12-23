(function () {
  "use strict";

  const DEG = Math.PI / 180;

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

  function normDeg(d) {
    let r = d % 360;
    if (r < 0) r += 360;
    return r;
  }

  const RAD_MAP = {
    0: "0", 30: "π/6", 45: "π/4", 60: "π/3", 90: "π/2",
    120: "2π/3", 135: "3π/4", 150: "5π/6", 180: "π",
    210: "7π/6", 225: "5π/4", 240: "4π/3", 270: "3π/2",
    300: "5π/3", 315: "7π/4", 330: "11π/6", 360: "2π"
  };

  function radLabel(deg) {
    const d = Math.round(normDeg(deg));
    if (RAD_MAP[d] !== undefined) return RAD_MAP[d] + " rad";
    return fmt((deg * Math.PI) / 180, 2) + " rad";
  }

  function exactCosText(deg) {
    const d = Math.round(normDeg(deg));
    const map = { 0: "1", 45: "√2/2", 90: "0", 135: "−√2/2", 180: "−1", 225: "−√2/2", 270: "0", 315: "√2/2", 360: "1" };
    return map[d] || fmt(Math.cos(deg * DEG), 2);
  }

  function exactSinText(deg) {
    const d = Math.round(normDeg(deg));
    const map = { 0: "0", 45: "√2/2", 90: "1", 135: "√2/2", 180: "0", 225: "−√2/2", 270: "−1", 315: "−√2/2", 360: "0" };
    return map[d] || fmt(Math.sin(deg * DEG), 2);
  }

  function quadrantInfo(deg) {
    const d = Math.round(normDeg(deg));
    if (d === 0 || d === 360) return "Pozitif x ekseni: cos(θ) = 1 olduğundan x artar; sin(θ) = 0 olduğundan y değişmez.";
    if (d === 90) return "Pozitif y ekseni: cos(θ) = 0 olduğundan x değişmez; sin(θ) = 1 olduğundan y artar.";
    if (d === 180) return "Negatif x ekseni: cos(θ) = −1 olduğundan x azalır; sin(θ) = 0 olduğundan y değişmez.";
    if (d === 270) return "Negatif y ekseni: cos(θ) = 0 olduğundan x değişmez; sin(θ) = −1 olduğundan y azalır.";
    if (d > 0 && d < 90) return "I. Bölge: cos(θ) > 0 olduğundan x artar; sin(θ) > 0 olduğundan y artar.";
    if (d > 90 && d < 180) return "II. Bölge: cos(θ) < 0 olduğundan x azalır; sin(θ) > 0 olduğundan y artar.";
    if (d > 180 && d < 270) return "III. Bölge: cos(θ) < 0 olduğundan x azalır; sin(θ) < 0 olduğundan y azalır.";
    return "IV. Bölge: cos(θ) > 0 olduğundan x artar; sin(θ) < 0 olduğundan y azalır.";
  }

  function quadrantShort(deg) {
    const d = Math.round(normDeg(deg));
    if (d === 0) return "+x ekseni (+, 0)";
    if (d === 90) return "+y ekseni (0, +)";
    if (d === 180) return "−x ekseni (−, 0)";
    if (d === 270) return "−y ekseni (0, −)";
    if (d < 90) return "I. Bölge (+, +)";
    if (d < 180) return "II. Bölge (−, +)";
    if (d < 270) return "III. Bölge (−, −)";
    return "IV. Bölge (+, −)";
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
      quadratic: dark ? "#fb923c" : "#ea580c",
      trig: dark ? "#a78bfa" : "#7c3aed",
      trigSoft: dark ? "rgba(167,139,250,0.24)" : "rgba(124,58,237,0.15)",
      danger: dark ? "#f87171" : "#dc2626",
      dangerSoft: dark ? "rgba(248,113,113,0.22)" : "rgba(220,38,38,0.14)",
      star: dark ? "#fbbf24" : "#d97706"
    };
  }

  // Tema
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  try {
    const saved = localStorage.getItem("game_trig_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
      themeIcon.textContent = saved === "dark" ? "☀️" : "🌙";
    }
  } catch (e) {}

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem("game_trig_theme", next); } catch (e) {}
    renderAllVisible();
  });

  // Durum
  const state = {
    activeTab: "play",
    controlMode: "8way",
    normalize: true,
    cruise: false,
    speed: 5.0,
    angleDeg: 45,
    x: 0,
    y: 0,
    moving: false,
    isDiagRaw: false,
    activeDx: 0,
    activeDy: 0,
    trail: [{ x: 0, y: 0 }],
    star: { x: 4, y: 4 },
    starsCollected: 0,
    pulse: 0,
    keys: new Set(),
    padDir: null,
    lastTs: 0,
    rafId: null,
    graph: { showCos: true, showSin: true, angleDeg: 45, speed: 5.0 },
    quizIndex: 0,
    quizAnswers: new Array(6).fill(null)
  };

  // Sekme yönetimi
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabId) {
    state.activeTab = tabId;
    if (tabId !== "play") {
      state.keys.clear();
      state.padDir = null;
      state.moving = false;
    }
    tabBtns.forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    tabPanels.forEach((p) => p.classList.toggle("active", p.id === "panel-" + tabId));
    requestAnimationFrame(() => renderAllVisible());
  }

  tabBtns.forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

  function renderAllVisible() {
    if (state.activeTab === "play") {
      drawArena();
      drawUnitCircle();
      updatePlayUI();
    } else if (state.activeTab === "graph") {
      drawWaveGraph();
      renderCompass();
      renderDirectionTable();
    } else {
      renderQuiz();
    }
  }

  // Canvas yardımcıları
  function prepCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 2.6, dash = []) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 4) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.setLineDash(dash);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const head = 8.5;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function legendLineHTML(color, dash, label) {
    const dashAttr = dash ? ` stroke-dasharray="${dash}"` : "";
    return `<span class="legend-item"><svg class="legend-marker" viewBox="0 0 28 12" aria-hidden="true"><line x1="1" y1="6" x2="27" y2="6" stroke="${color}" stroke-width="3" stroke-linecap="round"${dashAttr}/></svg><span>${label}</span></span>`;
  }

  // Geçerli hız bileşenlerini hesapla
  function getVelocityComponents() {
    const rad = state.angleDeg * DEG;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const isDiagonal = Math.abs(Math.abs(c) - Math.SQRT1_2) < 0.08 && Math.abs(Math.abs(s) - Math.SQRT1_2) < 0.08;
    const rawDiagActive = state.controlMode === "8way" && !state.normalize && isDiagonal;
    if (rawDiagActive) {
      const sx = c >= 0 ? 1 : -1;
      const sy = s >= 0 ? 1 : -1;
      return { vx: sx * state.speed, vy: sy * state.speed, mag: state.speed * Math.SQRT2, cosVal: c, sinVal: s, rawDiagActive: true, rawX: sx, rawY: sy };
    }
    return { vx: state.speed * c, vy: state.speed * s, mag: state.speed, cosVal: c, sinVal: s, rawDiagActive: false, rawX: c, rawY: s };
  }

  // Yıldız üretme (farklı bölgede temiz tam koordinat)
  const STAR_SPOTS = [
    { x: 4, y: 4 }, { x: -5, y: 3 }, { x: -4, y: -4 }, { x: 6, y: -3 },
    { x: 0, y: 5 }, { x: -7, y: 0 }, { x: 7, y: 2 }, { x: -3, y: 4 },
    { x: 3, y: -5 }, { x: 0, y: -4 }, { x: 5, y: 0 }, { x: -6, y: -2 }
  ];
  let spotIdx = 0;

  function spawnNextStar() {
    for (let i = 1; i <= STAR_SPOTS.length; i++) {
      const cand = STAR_SPOTS[(spotIdx + i) % STAR_SPOTS.length];
      if (Math.hypot(cand.x - state.x, cand.y - state.y) > 2.2) {
        spotIdx = (spotIdx + i) % STAR_SPOTS.length;
        state.star = { x: cand.x, y: cand.y };
        return;
      }
    }
  }

  // Çizim 1: Oyun Alanı
  function drawArena() {
    const canvas = document.getElementById("arenaCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const xMin = -10, xMax = 10, yMin = -7, yMax = 7;
    const toX = (x) => ((x - xMin) / (xMax - xMin)) * w;
    const toY = (y) => h - ((y - yMin) / (yMax - yMin)) * h;
    const scaleX = w / (xMax - xMin);
    const scaleY = h / (yMax - yMin);

    // Izgara
    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    for (let gx = -9; gx <= 9; gx++) {
      ctx.beginPath();
      ctx.moveTo(toX(gx), 0);
      ctx.lineTo(toX(gx), h);
      ctx.stroke();
    }
    for (let gy = -6; gy <= 6; gy++) {
      ctx.beginPath();
      ctx.moveTo(0, toY(gy));
      ctx.lineTo(w, toY(gy));
      ctx.stroke();
    }

    // Eksenler
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(w, toY(0));
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), h);
    ctx.stroke();

    ctx.fillStyle = p.muted;
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("+x", w - 8, toY(0) - 6);
    ctx.textAlign = "left";
    ctx.fillText("+y", toX(0) + 6, 14);
    ctx.fillText("O(0,0)", toX(0) + 5, toY(0) + 14);

    // İz
    if (state.trail.length > 1) {
      ctx.strokeStyle = p.trigSoft;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      state.trail.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(toX(pt.x), toY(pt.y));
        else ctx.lineTo(toX(pt.x), toY(pt.y));
      });
      ctx.stroke();
    }

    // Hedef yıldız + toplama halkası
    const sx = toX(state.star.x);
    const sy = toY(state.star.y);
    if (state.pulse > 0) {
      ctx.save();
      ctx.strokeStyle = p.star;
      ctx.globalAlpha = state.pulse;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, sy, 12 + (1 - state.pulse) * 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.fillStyle = p.star;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 12 : 5.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = sx + Math.cos(a) * r;
      const py = sy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = p.muted;
    ctx.font = "700 10.5px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`(${state.star.x}; ${state.star.y})`, sx, sy + 23);

    // Gemi ve bileşen vektörleri
    const px = toX(state.x);
    const py = toY(state.y);
    const vel = getVelocityComponents();
    const vecUnit = 0.42; // 1 birim/sn -> 0.42 arena birimi ok uzunluğu
    const vxEnd = px + vel.vx * vecUnit * scaleX;
    const vyEnd = py - vel.vy * vecUnit * scaleY;

    // Yatay ve düşey bileşen okları
    if (Math.abs(vel.vx) > 0.05) {
      drawArrow(ctx, px, py, vxEnd, py, p.linear, 2.6);
    }
    if (Math.abs(vel.vy) > 0.05) {
      drawArrow(ctx, vxEnd, py, vxEnd, vyEnd, p.quadratic, 2.4, [6, 4]);
    }

    // Bileşke hız vektörü
    const resColor = vel.rawDiagActive ? p.danger : p.trig;
    drawArrow(ctx, px, py, vxEnd, vyEnd, resColor, 3.0, vel.rawDiagActive ? [7, 4] : []);

    // Bileşke etiketi
    ctx.fillStyle = resColor;
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = vxEnd >= px ? "left" : "right";
    ctx.fillText(
      vel.rawDiagActive ? `|v| = ${fmt(vel.mag, 2)} (v√2!)` : `|v| = ${fmt(vel.mag, 1)}`,
      vxEnd + (vxEnd >= px ? 6 : -6),
      vyEnd + (vyEnd <= py ? -6 : 14)
    );

    // Uzay aracı gövdesi
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-state.angleDeg * DEG);
    ctx.fillStyle = vel.rawDiagActive ? p.danger : p.trig;
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-10, -9.5);
    ctx.lineTo(-5.5, 0);
    ctx.lineTo(-10, 9.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();

    // Dinamik arena lejandı
    const leg = [];
    leg.push(legendLineHTML(p.linear, "", "Yatay bileşen (vₓ)"));
    leg.push(legendLineHTML(p.quadratic, "6 4", "Düşey bileşen (vᵧ)"));
    if (vel.rawDiagActive) {
      leg.push(legendLineHTML(p.danger, "7 4", "Ham çapraz hız (v√2)"));
    } else {
      leg.push(legendLineHTML(p.trig, "", "Normalleştirilmiş hız (v)"));
    }
    document.getElementById("arenaLegend").innerHTML = leg.join("");
  }

  // Çizim 2: Birim Çember ve Dik Üçgen
  function drawUnitCircle() {
    const canvas = document.getElementById("unitCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = h * 0.52;
    const r = Math.min(w, h) * 0.31;

    // Bölge etiketleri (dış köşelerde çakışmasız)
    ctx.fillStyle = p.muted;
    ctx.globalAlpha = 0.62;
    ctx.font = "800 11.5px Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("I. Bölge (+, +)", w - 16, 22);
    ctx.textAlign = "left";
    ctx.fillText("II. Bölge (−, +)", 16, 22);
    ctx.fillText("III. Bölge (−, −)", 16, h - 14);
    ctx.textAlign = "right";
    ctx.fillText("IV. Bölge (+, −)", w - 16, h - 14);
    ctx.globalAlpha = 1;

    // Eksenler
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - r * 1.48, cy);
    ctx.lineTo(cx + r * 1.48, cy);
    ctx.moveTo(cx, cy - r * 1.38);
    ctx.lineTo(cx, cy + r * 1.38);
    ctx.stroke();

    ctx.fillStyle = p.muted;
    ctx.font = "700 11px Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText("cos(θ)", cx + r * 1.48, cy - 7);
    ctx.textAlign = "left";
    ctx.fillText("sin(θ)", cx + 8, cy - r * 1.28);

    // Birim çember
    ctx.strokeStyle = p.trig;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Çember sınır değerleri
    ctx.fillStyle = p.muted;
    ctx.font = "600 10px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("1", cx + r + 10, cy + 13);
    ctx.fillText("−1", cx - r - 12, cy + 13);
    ctx.fillText("1", cx - 10, cy - r - 5);
    ctx.fillText("−1", cx - 12, cy + r + 14);

    const vel = getVelocityComponents();
    const rad = state.angleDeg * DEG;
    const px = cx + vel.cosVal * r;
    const py = cy - vel.sinVal * r;

    // Açı yayı
    if (normDeg(state.angleDeg) > 0.5) {
      ctx.strokeStyle = p.trig;
      ctx.fillStyle = p.trigSoft;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r * 0.28, 0, -rad, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Dik üçgen taraması
    ctx.fillStyle = p.trigSoft;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.lineTo(px, py);
    ctx.closePath();
    ctx.fill();

    // Yatay cos(θ) kenarı
    ctx.strokeStyle = p.linear;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.stroke();

    // Düşey sin(θ) kenarı
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = p.quadratic;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, cy);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.restore();

    // Birim yarıçap vektörü
    drawArrow(ctx, cx, cy, px, py, p.trig, 2.8);

    // Normalleştirilmemiş çapraz vektör (çember dışı kırmızı nokta)
    if (vel.rawDiagActive) {
      const rx = cx + vel.rawX * r;
      const ry = cy - vel.rawY * r;
      drawArrow(ctx, cx, cy, rx, ry, p.danger, 2.6, [6, 4]);
      ctx.fillStyle = p.danger;
      ctx.beginPath();
      ctx.arc(rx, ry, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = "800 10.5px Segoe UI, sans-serif";
      ctx.textAlign = vel.rawX >= 0 ? "left" : "right";
      ctx.fillText(`(${vel.rawX > 0 ? "+1" : "−1"}; ${vel.rawY > 0 ? "+1" : "−1"}) → √2 ≈ 1,41`, rx + (vel.rawX >= 0 ? 8 : -8), ry + (vel.rawY >= 0 ? -8 : 14));
    }

    // Birim çember üzerindeki nokta
    ctx.fillStyle = p.trig;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Etiket kutusu
    const coordText = `P(${fmt(vel.cosVal, 2)}; ${fmt(vel.sinVal, 2)})`;
    ctx.font = "700 11px Segoe UI, sans-serif";
    const tw = ctx.measureText(coordText).width;
    const lx = vel.cosVal >= 0 ? Math.min(w - tw - 14, px + 8) : Math.max(10, px - tw - 14);
    const ly = vel.sinVal >= 0 ? Math.max(20, py - 16) : Math.min(h - 14, py + 22);
    ctx.fillStyle = p.surface;
    ctx.strokeStyle = p.trig;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(lx - 5, ly - 11, tw + 10, 18, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.text;
    ctx.textAlign = "left";
    ctx.fillText(coordText, lx, ly + 2);

    // Dinamik lejand
    const uLeg = [
      legendLineHTML(p.linear, "", "cos(θ) yatay bileşeni"),
      legendLineHTML(p.quadratic, "6 4", "sin(θ) düşey bileşeni"),
      legendLineHTML(p.trig, "", "Birim yarıçap (r = 1)")
    ];
    if (vel.rawDiagActive) {
      uLeg.push(legendLineHTML(p.danger, "6 4", "Ham vektör (çember dışı, √2)"));
    }
    document.getElementById("unitLegend").innerHTML = uLeg.join("");
  }

  // UI güncellemeleri
  function updatePlayUI() {
    const vel = getVelocityComponents();
    const d = Math.round(normDeg(state.angleDeg));
    document.getElementById("speedSliderVal").textContent = fmt(state.speed, 1) + " birim/sn";
    document.getElementById("angleSliderVal").textContent = `${d}°`;
    document.getElementById("angleSlider").value = String(d);
    document.getElementById("readAngle").textContent = `${d}° (${radLabel(d)})`;
    document.getElementById("readPos").textContent = `(${fmt(state.x, 2)}; ${fmt(state.y, 2)})`;
    document.getElementById("starScoreVal").textContent = String(state.starsCollected);

    const pct = Math.round((vel.mag / state.speed) * 100);
    document.getElementById("readSpeed").textContent = `${fmt(vel.mag, 2)} (%${pct})`;
    document.getElementById("speedMeterChip").classList.toggle("warn", vel.rawDiagActive);

    if (vel.rawDiagActive) {
      document.getElementById("eqVx").innerHTML = `v<sub>x</sub> = ${vel.rawX > 0 ? "+" : "−"}${fmt(state.speed, 1)} (normalleştirme kapalı)`;
      document.getElementById("eqVy").innerHTML = `v<sub>y</sub> = ${vel.rawY > 0 ? "+" : "−"}${fmt(state.speed, 1)} (normalleştirme kapalı)`;
      document.getElementById("eqIdentity").textContent = `(${vel.rawX > 0 ? "+1" : "−1"})² + (${vel.rawY > 0 ? "+1" : "−1"})² = 2,00 → √2 ≈ 1,41 kat hız`;
      document.getElementById("identityRow").className = "live-eq-row danger";
      const qc = document.getElementById("quadrantCallout");
      qc.className = "insight-callout danger";
      qc.textContent = "Çapraz hız hatası etkin: Normalleştirme kapatıldığı için araç çapraz yönde birim çemberin dışına taşar ve yaklaşık %41 daha hızlı hareket eder.";
    } else {
      document.getElementById("eqVx").innerHTML = `v<sub>x</sub> = ${fmt(state.speed, 1)} · cos(${d}°) = ${fmt(state.speed, 1)} · ${fmt(vel.cosVal, 2)} = ${fmtSigned(vel.vx, 2)} birim/sn`;
      document.getElementById("eqVy").innerHTML = `v<sub>y</sub> = ${fmt(state.speed, 1)} · sin(${d}°) = ${fmt(state.speed, 1)} · ${fmt(vel.sinVal, 2)} = ${fmtSigned(vel.vy, 2)} birim/sn`;
      const c2 = vel.cosVal * vel.cosVal;
      const s2 = vel.sinVal * vel.sinVal;
      document.getElementById("eqIdentity").textContent = `cos²(${d}°) + sin²(${d}°) = ${fmt(c2, 2)} + ${fmt(s2, 2)} = 1,00`;
      document.getElementById("identityRow").className = "live-eq-row trig";
      const qc = document.getElementById("quadrantCallout");
      qc.className = "insight-callout trig";
      qc.textContent = quadrantInfo(d);
    }

    // Etkin tuş metni
    const activeNames = [];
    if (state.keys.has("ArrowRight") || state.keys.has("KeyD")) activeNames.push("→");
    if (state.keys.has("ArrowLeft") || state.keys.has("KeyA")) activeNames.push("←");
    if (state.keys.has("ArrowUp") || state.keys.has("KeyW")) activeNames.push("↑");
    if (state.keys.has("ArrowDown") || state.keys.has("KeyS")) activeNames.push("↓");
    if (state.padDir !== null && activeNames.length === 0) activeNames.push(`${state.padDir}°`);
    document.getElementById("activeKeysLabel").textContent = activeNames.length
      ? `Etkin yön girişi: ${activeNames.join(" + ")} · Açı θ = ${d}°`
      : "Etkin yön tuşu yok · Seçili yön açısı gösterilir.";

    // D-pad vurguları
    document.querySelectorAll(".dpad-btn[data-dir]").forEach((btn) => {
      const dir = parseInt(btn.dataset.dir, 10);
      btn.classList.toggle("active", state.controlMode === "8way" && Math.round(normDeg(state.angleDeg)) === dir && (state.moving || state.cruise));
    });
  }

  // Klavye ve Kumanda Olayları
  const CONTROL_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD"]);

  window.addEventListener("keydown", (e) => {
    if (state.activeTab !== "play") return;
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    if (CONTROL_KEYS.has(e.code)) {
      e.preventDefault();
      state.keys.add(e.code);
      ensureLoop();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (CONTROL_KEYS.has(e.code)) {
      state.keys.delete(e.code);
    }
  });

  window.addEventListener("blur", () => state.keys.clear());

  // Ekran yön butonları
  document.querySelectorAll(".dpad-btn[data-dir]").forEach((btn) => {
    const dir = parseInt(btn.dataset.dir, 10);
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      state.angleDeg = dir;
      state.padDir = dir;
      state.moving = true;
      ensureLoop();
      updatePlayUI();
      drawArena();
      drawUnitCircle();
    });
    const endPress = () => {
      if (!state.cruise) state.padDir = null;
    };
    btn.addEventListener("pointerup", endPress);
    btn.addEventListener("pointerleave", endPress);
    btn.addEventListener("pointercancel", endPress);
  });

  document.getElementById("dpadStopBtn").addEventListener("click", () => {
    state.padDir = null;
    state.moving = false;
    state.cruise = false;
    document.getElementById("cruiseToggle").checked = false;
    updatePlayUI();
  });

  document.getElementById("cruiseToggle").addEventListener("change", (e) => {
    state.cruise = e.target.checked;
    if (state.cruise) {
      state.moving = true;
      ensureLoop();
    } else {
      state.padDir = null;
    }
  });

  // Mod butonları
  const normToggleBtn = document.getElementById("normToggleBtn");
  const normToggleLabel = document.getElementById("normToggleLabel");

  function setControlMode(mode) {
    state.controlMode = mode;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.cmode === mode));
    const isSteer = mode === "steer";
    normToggleBtn.disabled = isSteer;
    if (isSteer) {
      normToggleBtn.classList.remove("off");
      normToggleLabel.textContent = "Trigonometrik Normalleştirme: AÇIK (360°)";
      document.getElementById("arenaHint").textContent = "← / → tuşlarıyla gemiyi döndürünüz, ↑ tuşuyla ileri ve ↓ tuşuyla geri hareket ettiriniz.";
    } else {
      normToggleBtn.classList.toggle("off", !state.normalize);
      normToggleLabel.textContent = state.normalize
        ? "Trigonometrik Normalleştirme: AÇIK"
        : "Normalleştirme KAPALI — Ham (±v, ±v)";
      document.getElementById("arenaHint").textContent = "Klavyeden ok tuşlarını (veya W, A, S, D tuşlarını) basılı tutarak altın yıldızı toplayınız.";
    }
    renderAllVisible();
  }

  document.querySelectorAll(".mode-btn").forEach((b) => b.addEventListener("click", () => setControlMode(b.dataset.cmode)));

  normToggleBtn.addEventListener("click", () => {
    if (state.controlMode === "steer") return;
    state.normalize = !state.normalize;
    normToggleBtn.setAttribute("aria-pressed", String(state.normalize));
    normToggleBtn.classList.toggle("off", !state.normalize);
    normToggleLabel.textContent = state.normalize
      ? "Trigonometrik Normalleştirme: AÇIK"
      : "Normalleştirme KAPALI — Ham (±v, ±v)";
    renderAllVisible();
  });

  document.getElementById("speedSlider").addEventListener("input", (e) => {
    state.speed = parseFloat(e.target.value);
    renderAllVisible();
  });

  document.getElementById("angleSlider").addEventListener("input", (e) => {
    state.angleDeg = parseFloat(e.target.value);
    if (state.padDir !== null) state.padDir = state.angleDeg;
    renderAllVisible();
  });

  document.getElementById("centerShipBtn").addEventListener("click", () => {
    state.x = 0;
    state.y = 0;
    state.trail = [{ x: 0, y: 0 }];
    renderAllVisible();
  });

  document.getElementById("clearTrailBtn").addEventListener("click", () => {
    state.trail = [{ x: state.x, y: state.y }];
    drawArena();
  });

  // Ana animasyon döngüsü
  function stepGame(ts) {
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(0.05, (ts - state.lastTs) / 1000);
    state.lastTs = ts;

    let isMovingNow = false;
    let dx = 0, dy = 0;
    const right = state.keys.has("ArrowRight") || state.keys.has("KeyD");
    const left = state.keys.has("ArrowLeft") || state.keys.has("KeyA");
    const up = state.keys.has("ArrowUp") || state.keys.has("KeyW");
    const down = state.keys.has("ArrowDown") || state.keys.has("KeyS");

    if (state.controlMode === "8way") {
      if (right) dx += 1;
      if (left) dx -= 1;
      if (up) dy += 1;
      if (down) dy -= 1;
      if (dx !== 0 || dy !== 0) {
        state.angleDeg = normDeg((Math.atan2(dy, dx) * 180) / Math.PI);
        isMovingNow = true;
      } else if (state.padDir !== null || state.cruise) {
        isMovingNow = true;
      }
    } else {
      if (left) state.angleDeg = normDeg(state.angleDeg + 135 * dt);
      if (right) state.angleDeg = normDeg(state.angleDeg - 135 * dt);
      if (up || state.cruise) {
        isMovingNow = true;
        dy = 1;
      } else if (down) {
        isMovingNow = true;
        dy = -1;
      } else if (state.padDir !== null) {
        isMovingNow = true;
        dy = 1;
      }
    }

    state.moving = isMovingNow;

    if (isMovingNow) {
      const vel = getVelocityComponents();
      const sign = state.controlMode === "steer" && dy < 0 ? -1 : 1;
      state.x += vel.vx * sign * dt;
      state.y += vel.vy * sign * dt;
      state.x = Math.max(-9.2, Math.min(9.2, state.x));
      state.y = Math.max(-6.2, Math.min(6.2, state.y));
      const last = state.trail[state.trail.length - 1];
      if (!last || Math.hypot(state.x - last.x, state.y - last.y) > 0.16) {
        state.trail.push({ x: state.x, y: state.y });
        if (state.trail.length > 140) state.trail.shift();
      }
    }

    if (Math.hypot(state.x - state.star.x, state.y - state.star.y) < 0.95) {
      state.starsCollected++;
      state.pulse = 1;
      spawnNextStar();
    }

    if (state.pulse > 0) {
      state.pulse = Math.max(0, state.pulse - dt * 1.9);
    }

    if (state.activeTab === "play") {
      drawArena();
      drawUnitCircle();
      updatePlayUI();
    }

    if (state.keys.size > 0 || state.padDir !== null || state.cruise || state.pulse > 0) {
      state.rafId = requestAnimationFrame(stepGame);
    } else {
      state.rafId = null;
      state.lastTs = 0;
    }
  }

  function ensureLoop() {
    if (!state.rafId) {
      state.lastTs = 0;
      state.rafId = requestAnimationFrame(stepGame);
    }
  }

  // =========================================================================
  // SEKME 2: AÇI–BİLEŞEN GRAFİĞİ VE YÖN TABLOSU
  // =========================================================================
  const DIR_ROWS = [
    { keys: "→", deg: 0, rad: "0" },
    { keys: "→ + ↑", deg: 45, rad: "π/4" },
    { keys: "↑", deg: 90, rad: "π/2" },
    { keys: "← + ↑", deg: 135, rad: "3π/4" },
    { keys: "←", deg: 180, rad: "π" },
    { keys: "← + ↓", deg: 225, rad: "5π/4" },
    { keys: "↓", deg: 270, rad: "3π/2" },
    { keys: "→ + ↓", deg: 315, rad: "7π/4" }
  ];

  function drawWaveGraph() {
    const canvas = document.getElementById("waveCanvas");
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    const g = state.graph;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 44, padR = 22, padT = 24, padB = 42;
    const toX = (deg) => padL + (deg / 360) * (w - padL - padR);
    const toY = (val) => h - padB - ((val + 1.25) / 2.5) * (h - padT - padB);

    // Izgara
    ctx.strokeStyle = p.grid;
    ctx.lineWidth = 1;
    for (let deg = 0; deg <= 360; deg += 45) {
      const gx = toX(deg);
      ctx.beginPath();
      ctx.moveTo(gx, padT);
      ctx.lineTo(gx, h - padB);
      ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.font = "600 10.5px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${deg}°`, gx, h - padB + 15);
      ctx.fillText(RAD_MAP[deg] || "", gx, h - padB + 29);
    }

    [-1, -0.5, 0, 0.5, 1].forEach((yv) => {
      const gy = toY(yv);
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      ctx.fillStyle = p.muted;
      ctx.textAlign = "right";
      ctx.fillText(fmt(yv, 1), padL - 7, gy + 4);
    });

    // Eksenler
    ctx.strokeStyle = p.axis;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(padL, toY(0));
    ctx.lineTo(w - padR, toY(0));
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, h - padB);
    ctx.stroke();

    // Seçili açı çizgisi
    const ax = toX(g.angleDeg);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = p.trig;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ax, padT);
    ctx.lineTo(ax, h - padB);
    ctx.stroke();
    ctx.restore();

    const legend = [];
    if (g.showCos) {
      ctx.strokeStyle = p.linear;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let d = 0; d <= 360; d += 2) {
        const x = toX(d);
        const y = toY(Math.cos(d * DEG));
        if (d === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const cy = toY(Math.cos(g.angleDeg * DEG));
      ctx.fillStyle = p.linear;
      ctx.beginPath();
      ctx.arc(ax, cy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
      legend.push(legendLineHTML(p.linear, "", "f(θ) = cos(θ) — yatay bileşen"));
    }

    if (g.showSin) {
      ctx.save();
      ctx.strokeStyle = p.quadratic;
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 5]);
      ctx.beginPath();
      for (let d = 0; d <= 360; d += 2) {
        const x = toX(d);
        const y = toY(Math.sin(d * DEG));
        if (d === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
      const sy = toY(Math.sin(g.angleDeg * DEG));
      ctx.fillStyle = p.quadratic;
      ctx.beginPath();
      ctx.arc(ax, sy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
      legend.push(legendLineHTML(p.quadratic, "8 5", "g(θ) = sin(θ) — düşey bileşen"));
    }

    document.getElementById("waveLegend").innerHTML = legend.length
      ? legend.join("")
      : "<span>Grafikte görüntülenecek en az bir fonksiyon seçiniz.</span>";
  }

  function renderCompass() {
    const g = state.graph;
    const p = getPalette();
    const rad = g.angleDeg * DEG;
    const cx = 64, cy = 64, r = 42;
    const px = cx + Math.cos(rad) * r;
    const py = cy - Math.sin(rad) * r;

    document.getElementById("graphCompassSvg").innerHTML = `
      <svg viewBox="0 0 128 128" width="128" height="128" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.grid}" stroke-width="2"/>
        <line x1="12" y1="${cy}" x2="116" y2="${cy}" stroke="${p.axis}" stroke-width="1"/>
        <line x1="${cx}" y1="12" x2="${cx}" y2="116" stroke="${p.axis}" stroke-width="1"/>
        <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${p.linear}" stroke-width="3"/>
        <line x1="${px.toFixed(1)}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.quadratic}" stroke-width="2.6" stroke-dasharray="4 3"/>
        <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.trig}" stroke-width="3"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="${p.trig}" stroke="#fff" stroke-width="1.6"/>
      </svg>`;

    const c = Math.cos(rad);
    const s = Math.sin(rad);
    document.getElementById("waveAngleVal").textContent = `${g.angleDeg}° (${radLabel(g.angleDeg).replace(" rad", "")})`;
    document.getElementById("waveSpeedVal").textContent = `${fmt(g.speed, 1)} birim/sn`;
    document.getElementById("graphCompassVals").innerHTML = `
      <div style="color:${p.linear}">vₓ = ${fmtSigned(g.speed * c, 2)}</div>
      <div style="color:${p.quadratic}">vᵧ = ${fmtSigned(g.speed * s, 2)}</div>
      <div style="color:${p.muted};font-weight:600;margin-top:3px;">${quadrantShort(g.angleDeg)}</div>`;
  }

  function renderDirectionTable() {
    const tbody = document.getElementById("directionTableBody");
    const v = state.graph.speed;
    tbody.innerHTML = DIR_ROWS.map((row) => {
      const c = Math.cos(row.deg * DEG);
      const s = Math.sin(row.deg * DEG);
      const sel = Math.round(normDeg(state.graph.angleDeg)) === row.deg ? "selected" : "";
      return `<tr data-deg="${row.deg}" class="${sel}">
        <td><span class="key-badge">${row.keys}</span></td>
        <td><strong>${row.deg}°</strong> <small>(${row.rad})</small></td>
        <td>${exactCosText(row.deg)} <small>(≈ ${fmt(c, 2)})</small></td>
        <td>${exactSinText(row.deg)} <small>(≈ ${fmt(s, 2)})</small></td>
        <td><strong>${fmtSigned(v * c, 2)}</strong></td>
        <td><strong>${fmtSigned(v * s, 2)}</strong></td>
        <td>${quadrantShort(row.deg)}</td>
      </tr>`;
    }).join("");

    tbody.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        const deg = parseInt(tr.dataset.deg, 10);
        state.graph.angleDeg = deg;
        document.getElementById("waveAngleSlider").value = String(deg);
        drawWaveGraph();
        renderCompass();
        renderDirectionTable();
      });
    });
  }

  document.getElementById("chkCos").addEventListener("change", (e) => { state.graph.showCos = e.target.checked; drawWaveGraph(); });
  document.getElementById("chkSin").addEventListener("change", (e) => { state.graph.showSin = e.target.checked; drawWaveGraph(); });
  document.getElementById("waveAngleSlider").addEventListener("input", (e) => {
    state.graph.angleDeg = parseInt(e.target.value, 10);
    drawWaveGraph();
    renderCompass();
    renderDirectionTable();
  });
  document.getElementById("waveSpeedSlider").addEventListener("input", (e) => {
    state.graph.speed = parseFloat(e.target.value);
    renderCompass();
    renderDirectionTable();
  });

  // =========================================================================
  // SEKME 3: GÖREV: YÖN VE BİLEŞEN TESTİ (6 SORU)
  // =========================================================================
  const QUIZ = [
    {
      badge: "Yön Açısı",
      prompt: "Bir oyunda oyuncu yalnızca ↑ (yukarı) ok tuşuna bastığında karakterin yön açısı 90° olur. Sabit v hızı için (vₓ, vᵧ) hız bileşenleri aşağıdakilerden hangisine eşittir?",
      options: ["(v, 0)", "(0, v)", "(−v, 0)", "(v√2/2, v√2/2)"],
      answer: 1,
      deg: 90,
      explanation: "90° açısı için cos(90°) = 0 ve sin(90°) = 1 değerleri elde edilir. Bu nedenle yatay hız vₓ = v·0 = 0 ve düşey hız vᵧ = v·1 = +v olur."
    },
    {
      badge: "Çapraz Hız Hatası",
      prompt: "→ ve ↑ tuşlarına birlikte basıldığında normalleştirme yapılmadan doğrudan (+v, +v) hızı uygulanırsa karakterin toplam hız büyüklüğü kaç olur?",
      options: ["v", "2v", "v√2 (≈ 1,41·v)", "v / 2"],
      answer: 2,
      deg: 45,
      rawDiag: true,
      explanation: "Pisagor bağıntısı gereği toplam hız büyüklüğü √(v² + v²) = √(2v²) = v√2 olur. Karakter çapraz yönde yaklaşık %41 daha hızlı hareket eder."
    },
    {
      badge: "Bölge ve İşaret",
      prompt: "Bir karakter ← ve ↓ tuşlarına aynı anda basarak III. bölgede (225°) ilerlediğinde cos(225°) ve sin(225°) işaretleri nasıl olur?",
      options: ["cos(225°) > 0 ve sin(225°) > 0", "cos(225°) < 0 ve sin(225°) > 0", "cos(225°) > 0 ve sin(225°) < 0", "cos(225°) < 0 ve sin(225°) < 0"],
      answer: 3,
      deg: 225,
      explanation: "III. bölgedeki her açı için hem x hem y koordinatı negatiftir; bu nedenle cos(225°) < 0 ve sin(225°) < 0 olduğundan karakterin konumu her iki eksende azalır."
    },
    {
      badge: "Bileşen Hesabı",
      prompt: "Sabit v = 10 birim/sn hızla θ = 60° yönünde ilerleyen bir uzay gemisinin yatay hız bileşeni vₓ kaç birim/sn olur? (cos 60° = 0,5)",
      options: ["5 birim/sn", "10 birim/sn", "8,66 birim/sn", "0 birim/sn"],
      answer: 0,
      deg: 60,
      explanation: "Yatay hız bileşeni vₓ = v·cos(θ) eşitliğiyle hesaplanır. Bu durumda vₓ = 10 · cos(60°) = 10 · 0,5 = 5 birim/sn elde edilir."
    },
    {
      badge: "Eksen Üzerinde Hareket",
      prompt: "Oyuncu yalnızca ← (sol) ok tuşuna bastığında yön açısı 180° olur. Bu anda hız bileşenleri (vₓ, vᵧ) hangi değerleri alır?",
      options: ["(v, 0)", "(0, −v)", "(−v, 0)", "(−v, −v)"],
      answer: 2,
      deg: 180,
      explanation: "180° açısı negatif x ekseni üzerindedir; cos(180°) = −1 ve sin(180°) = 0 olduğundan hız bileşenleri vₓ = −v ve vᵧ = 0 değerlerini alır."
    },
    {
      badge: "Temel Özdeşlik",
      prompt: "Karakter hangi θ yön açısında ilerlerse ilerlesin toplam hız büyüklüğünün v olarak sabit kalmasını sağlayan temel trigonometrik özdeşlik hangisidir?",
      options: ["cos(θ) + sin(θ) = 1", "cos²(θ) + sin²(θ) = 1", "cos(θ) − sin(θ) = 0", "cos²(θ) − sin²(θ) = 1"],
      answer: 1,
      deg: 35,
      explanation: "√((v·cos θ)² + (v·sin θ)²) = v·√(cos²θ + sin²θ) eşitliğinde hızın her açıda v olarak kalması için cos²(θ) + sin²(θ) = 1 özdeşliği kullanılır."
    }
  ];

  function quizMiniCircle(deg, rawDiag) {
    const p = getPalette();
    const cx = 66, cy = 66, r = 42;
    const rad = deg * DEG;
    const px = cx + Math.cos(rad) * r;
    const py = cy - Math.sin(rad) * r;
    let extra = "";
    if (rawDiag) {
      const rx = cx + r;
      const ry = cy - r;
      extra = `<line x1="${cx}" y1="${cy}" x2="${rx}" y2="${ry}" stroke="${p.danger}" stroke-width="2.2" stroke-dasharray="4 3"/>
               <circle cx="${rx}" cy="${ry}" r="4.5" fill="${p.danger}"/>`;
    }
    return `<svg viewBox="0 0 132 132" width="132" height="132" aria-hidden="true">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.grid}" stroke-width="2"/>
      <line x1="12" y1="${cy}" x2="120" y2="${cy}" stroke="${p.axis}" stroke-width="1"/>
      <line x1="${cx}" y1="12" x2="${cx}" y2="120" stroke="${p.axis}" stroke-width="1"/>
      <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${cy}" stroke="${p.linear}" stroke-width="2.8"/>
      <line x1="${px.toFixed(1)}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.quadratic}" stroke-width="2.4" stroke-dasharray="4 3"/>
      <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${p.trig}" stroke-width="2.8"/>
      ${extra}
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.8" fill="${p.trig}" stroke="#fff" stroke-width="1.5"/>
      <text x="${cx}" y="126" text-anchor="middle" fill="${p.muted}" font-size="10" font-weight="700">θ = ${deg}°</text>
    </svg>`;
  }

  function renderQuiz() {
    const body = document.getElementById("quizBody");
    const prog = document.getElementById("quizProgressText");
    const scoreEl = document.getElementById("quizScoreText");
    const bar = document.getElementById("quizProgressBar");
    const nav = document.getElementById("quizNav");
    const prevBtn = document.getElementById("quizPrevBtn");
    const nextBtn = document.getElementById("quizNextBtn");

    const okCount = QUIZ.reduce((a, q, i) => a + (state.quizAnswers[i] === q.answer ? 1 : 0), 0);
    scoreEl.textContent = `Doğru: ${okCount}`;

    if (state.quizIndex >= QUIZ.length) {
      prog.textContent = "Tamamlandı";
      bar.style.width = "100%";
      nav.classList.add("hidden");
      const dots = QUIZ.map((q, i) => `<span class="rev-badge ${state.quizAnswers[i] === q.answer ? "ok" : "bad"}">${i + 1}</span>`).join("");
      body.innerHTML = `
        <div class="quiz-summary">
          <span class="quiz-type-badge">Değerlendirme Özeti</span>
          <div class="quiz-summary-score">${okCount} / ${QUIZ.length}</div>
          <p style="margin:0;color:var(--text-muted);">Bu görevde ${QUIZ.length} sorudan ${okCount} tanesini doğru yanıtladınız.</p>
          <div class="review-dots">${dots}</div>
          <div class="summary-kavram">
            <h3>Kavram Özeti</h3>
            <ul class="kavram-list">
              <li>Her <em>θ ∈ ℝ</em> yön açısı için yatay ve düşey birim bileşenler <em>(cos θ, sin θ)</em> değerlerine eşittir.</li>
              <li>Sabit <em>v ∈ ℝ⁺</em> hızıyla hareket için <em>v<sub>x</sub> = v·cos(θ)</em> ve <em>v<sub>y</sub> = v·sin(θ)</em> eşitlikleri kullanılır.</li>
              <li>Çapraz yönde sabit hız büyüklüğü <em>cos²(θ) + sin²(θ) = 1</em> özdeşliği ile korunur; normalleştirme yapılmadığında hız <em>v√2</em> değerine çıkar.</li>
            </ul>
          </div>
          <div style="margin-top:16px;">
            <button type="button" class="primary-btn" id="restartQuizBtn">Testi Yeniden Başlat</button>
          </div>
        </div>`;
      document.getElementById("restartQuizBtn").addEventListener("click", () => {
        state.quizIndex = 0;
        state.quizAnswers = new Array(QUIZ.length).fill(null);
        renderQuiz();
      });
      return;
    }

    nav.classList.remove("hidden");
    const q = QUIZ[state.quizIndex];
    const picked = state.quizAnswers[state.quizIndex];
    prog.textContent = `Soru ${state.quizIndex + 1} / ${QUIZ.length}`;
    bar.style.width = `${((state.quizIndex + 1) / QUIZ.length) * 100}%`;

    const opts = q.options.map((label, idx) => {
      let cls = "quiz-opt-btn";
      if (picked !== null) {
        if (idx === q.answer) cls += " correct";
        else if (idx === picked) cls += " wrong";
      }
      return `<button type="button" class="${cls}" data-idx="${idx}" ${picked !== null ? "disabled" : ""}>${label}</button>`;
    }).join("");

    let fb = "";
    if (picked !== null) {
      const ok = picked === q.answer;
      fb = `<div class="quiz-feedback ${ok ? "correct" : "wrong"}" role="status">
        <div>
          <strong>${ok ? "Doğru yanıt verdiniz." : `Yanlış yanıt verdiniz. Doğru seçenek: ${q.options[q.answer]}.`}</strong>
          <p>${q.explanation}</p>
        </div>
        <div class="quiz-svg-box">${quizMiniCircle(q.deg, q.rawDiag)}</div>
      </div>`;
    }

    body.innerHTML = `
      <div class="quiz-prompt-card">
        <span class="quiz-type-badge">${q.badge}</span>
        <p class="quiz-question-text">${q.prompt}</p>
      </div>
      <div class="quiz-options">${opts}</div>
      ${fb}`;

    body.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quizAnswers[state.quizIndex] !== null) return;
        state.quizAnswers[state.quizIndex] = parseInt(btn.dataset.idx, 10);
        renderQuiz();
      });
    });

    prevBtn.disabled = state.quizIndex === 0;
    nextBtn.textContent = state.quizIndex === QUIZ.length - 1 ? "Sonucu Gör →" : "Sonraki Soru →";
  }

  document.getElementById("quizPrevBtn").addEventListener("click", () => {
    if (state.quizIndex > 0) { state.quizIndex--; renderQuiz(); }
  });
  document.getElementById("quizNextBtn").addEventListener("click", () => {
    if (state.quizIndex < QUIZ.length) { state.quizIndex++; renderQuiz(); }
  });

  // Yeniden boyutlandırma
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => renderAllVisible(), 80);
  });

  // İlk çizim
  renderAllVisible();
})();
