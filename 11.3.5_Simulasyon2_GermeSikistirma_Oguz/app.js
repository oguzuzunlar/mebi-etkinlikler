(function () {
  "use strict";

  const st = {
    aMode: "2", a: 2,
    k: 1, m: 1, r: 0, s: 0,
    x0: 2, showArrows: true,
    step: 0, // 0..4
    cx: 2, cy: 0.5, scale: 46,
    theme: "light", sound: true,
    hideLeft: false, hideRight: false,
    visitedSteps: new Set([0]),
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
  const coordinateFormat = new Intl.NumberFormat("tr-TR", {
    useGrouping: false, maximumFractionDigits: 2
  });
  const coordinate = v => Math.abs(v) < 0.005 ? "0" : coordinateFormat.format(v).replace("-", "−");
  const fmtPair = (a, b) => {
    const sa = typeof a === "string" ? a : fmt(a);
    const sb = typeof b === "string" ? b : fmt(b);
    return `(${sa}${sa.includes(",") || sb.includes(",") ? "; " : ", "}${sb})`;
  };

  // Sürgü değerleri 1/4'ün katlarıdır. Aralık uçlarını yuvarlamadan sadeleştir.
  function ratio(num, den = 1) {
    let n = Math.round(4 * num), d = Math.round(4 * den);
    if (d < 0) { n = -n; d = -d; }
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    n /= a;
    d /= a;
    return d === 1 ? fmt(n) : fmt(n) + "/" + d;
  }

  // Grafik, nokta dönüşümü, asimptot ve bilgi paneli aynı parametreleri kullanır.
  function model(step) {
    const m = step >= 1 ? st.m : 1;
    const r = step >= 2 ? st.r : 0;
    const k = step >= 3 ? st.k : 1;
    const s = step >= 4 ? st.s : 0;
    const logBase = Math.log(st.a);
    const boundary = -r / m;
    const point = {
      x: (st.x0 - r) / m,
      y: k * Math.log(st.x0) / logBase + s
    };
    // Yalnızca nokta etiketlerini yuvarla. Tanım kümesinin uçları tam değerlerini korur.
    const approximate = [point.x, point.y].some(v => Math.abs(v - Math.round(v * 100) / 100) > 1e-10);
    const pair = fmtPair(coordinate(point.x), coordinate(point.y));
    return {
      m, r, k, s, boundary, limit: ratio(-r, m), point,
      label: (approximate ? "≈ " : "") + pair,
      // x = (a^((y-s)/k) - r)/m. Yakın asimptotlarda da dikey aralığı koru.
      xAt: y => boundary + Math.exp((y - s) * logBase / k) / m,
      rising: m * k * logBase > 0
    };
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
      if (Math.abs(y + bh / 2 - w2sY(0)) < 16) return true;
      if (y < 26 && x < w2sX(0) + 22 && x + bw > w2sX(0) - 6) return true;
      if (x + bw > W - 50 && y + bh > H - 130) return true;
      return activePills.some(b => x < b.x + b.w + 5 && x + bw + 5 > b.x && y < b.y + b.h + 5 && y + bh + 5 > b.y);
    };
    const cands = [0,-26,26,-52,52,-78,78].flatMap(dy =>
      [[sx, sy + dy], [sx - bw - 16, sy + dy], [sx + bw + 12, sy + dy]]);
    let bx = clampX(sx), by = clampY(sy);
    for (const [cx, cy] of cands) {
      const tx = clampX(cx), ty = clampY(cy);
      if (!hits(tx, ty)) { bx = tx; by = ty; break; }
    }
    activePills.push({ x: bx, y: by, w: bw, h: bh });
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
    ctx.fillStyle = st.theme === "dark" ? "#101621" : fg;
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

  function drawCurve(graph, color, lw, dash) {
    const { boundary, m, rising } = graph;
    if (m > 0 ? boundary >= s2wX(W) : boundary <= s2wX(0)) return;
    // Asimptottan dışa doğru ilerle. Böylece uzak uçta üstel taşmayı önle.
    const fromBottom = rising === (m > 0);
    const edge = m > 0 ? W + 3 : -3;
    let drawing = false;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (let i = -2; i <= Math.ceil(H) + 2; i++) {
      const sy = fromBottom ? H - i : i;
      const sx = w2sX(graph.xAt(s2wY(sy)));
      const outside = m > 0 ? sx >= edge : sx <= edge;
      if (outside && !drawing) break;
      if (drawing) ctx.lineTo(outside ? edge : sx, sy);
      else ctx.moveTo(sx, sy);
      drawing = true;
      if (outside) break;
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

    const ref = model(0), current = model(st.step);
    const previous = model(Math.max(0, st.step - 1));
    const asx = w2sX(current.boundary);
    if (asx >= 0 && asx <= W) {
      ctx.save();
      ctx.strokeStyle = col.asym; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(asx, 0); ctx.lineTo(asx, H); ctx.stroke();
      ctx.restore();
    }

    if (!st.step) drawCurve(ref, col.ref, 2.6, [7, 5]);
    else {
      drawCurve(ref, col.ref, 2.2, [7, 5]);
      if (st.step >= 2) drawCurve(previous, col.prev, 2, [3, 4]);
      drawCurve(current, col.tr, 3.1);
    }
    const tag = byId("boundaryTag");
    tag.hidden = asx < 0 || asx > W;
    if (!tag.hidden) {
      const width = tag.offsetWidth, height = tag.offsetHeight;
      const x = asx + width + 14 <= W ? asx + 8 : asx - width - 8;
      const y = Math.abs(oy - 32 - height / 2) < height / 2 + 10 ? 66 : 32;
      tag.style.transform = "translate(" + x + "px," + y + "px)";
      activePills.push({x, y, w: width, h: height});
    }
    if (!st.showArrows) return;

    const p0 = ref.point, pPrev = previous.point, pCur = current.point;
    const same = (a,b) => Math.hypot(a.x - b.x, a.y - b.y) < 1e-10;
    const dot = (pt, color, radius, label, offset) => {
      const x = w2sX(pt.x), y = w2sY(pt.y);
      if (x < 0 || x > W || y < 0 || y > H) return;
      ctx.save(); ctx.fillStyle = color; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      if (label) drawPill(x + 8, y + offset, label, color, "#ffffff");
    };
    if (st.step > 0 && !same(pCur, pPrev)) {
      const x = w2sX(pCur.x), y = w2sY(pCur.y);
      const dx = x - w2sX(pPrev.x), dy = y - w2sY(pPrev.y);
      const inset = Math.min(0.4, 7 / Math.hypot(dx, dy));
      drawArrow(x - dx, y - dy, x - dx * inset, y - dy * inset, col.ok, 2.5);
      if (!same(pPrev, p0)) dot(pPrev, col.prev, 4.5);
    }
    if (st.step === 0) dot(p0, col.ref, 5.5, "A " + ref.label, -25);
    else if (same(pCur,p0)) dot(pCur, col.tr, 6, "A = B " + current.label, -25);
    else {
      dot(p0, col.ref, 5.5, "A " + ref.label, -25);
      dot(pCur, col.tr, 6, "B " + current.label, 8);
    }
  }



  const byId = id => document.getElementById(id);
  // Çevrimdışı SVG parçalarını bir kez üret. Sürüklerken aynı kesri tekrar dizme.
  const mathCache = new Map();
  let mathReady = false;
  function math(tex, plain) {
    if (!mathReady) return plain;
    if (!mathCache.has(tex)) {
      const result = window.MathJax.tex2svg(tex, {display: false});
      const svg = result.querySelector("svg");
      svg.setAttribute("aria-hidden", "true");
      mathCache.set(tex, '<span class="math" role="img" aria-label="' + plain + '">' + svg.outerHTML + '</span>');
    }
    return mathCache.get(tex);
  }
  function fractionTex(value) {
    return value.replaceAll("−", "-").replace(/(\d+)\/(\d+)/g, "\\frac{$1}{$2}");
  }
  function fraction(value) {
    return value.includes("/") ? math(fractionTex(value), value) : value;
  }
  function pointRule(step) {
    const y = ["y", "y", "y", "ky", "ky + s"][step];
    const numerator = step === 1 ? "x" : "x - r";
    const plain = step === 1 ? "x/m" : "(x − r)/m";
    return math("A(x,y)\\to B\\left(\\frac{" + numerator + "}{m}," + y + "\\right)",
      "A(x, y) → B(" + plain + ", " + y + ")");
  }
  function initFractions() {
    mathReady = true;
    for (const el of document.querySelectorAll("[data-fraction]")) {
      el.innerHTML = fraction(el.dataset.fraction);
    }
    byId("shiftFraction").innerHTML = math("-\\frac{r}{m}", "−r/m");
    syncAll();
  }


  function scaleText(value, horizontal) {
    const parts = [];
    const n = Math.abs(value);
    if (n !== 1) {
      const stretch = horizontal ? n < 1 : n > 1;
      const factor = n < 1 ? ratio(1, n) : fmt(n);
      parts.push(fraction(factor) + " kat " + (horizontal ? "yatay " : "dikey ") +
        (stretch ? "gerilme" : "sıkıştırma"));
    }
    if (value < 0) parts.push((horizontal ? "y" : "x") + " eksenine göre yansıma");
    return parts.join(" ve ") || "Değişim yok";
  }
  function shiftText(value, axis, distance) {
    if (value === 0) return "Öteleme yok";
    return axis + " ekseni boyunca " + (value > 0 ? "pozitif" : "negatif") +
      " yönde " + fraction(distance) + " birim öteleme";
  }
  function updateText() {
    const aLbl = st.aMode === "0.5" ? "1/2" : st.aMode;
    const log = st.aMode === "e" ? "ln" : st.aMode === "10" ? "log" :
      aLbl.includes("/") ? math("\\log_{" + fractionTex(aLbl) + "}", "log" + aLbl) : "log<sub>" + aLbl + "</sub>";
    const coef = (n, dot = "") => {
      if (Math.abs(n) === 1) return n < 0 ? "−" : "";
      const v = Math.abs(n) === 0.5 ? fraction("1/2") : fmt(Math.abs(n));
      return (n < 0 ? "−" : "") + v + dot;
    };
    const term = n => n === 0 ? "" : (n < 0 ? " − " : " + ") + fmt(Math.abs(n));
    const mx = coef(st.m) + "x", inner = mx + term(st.r);
    const vertical = coef(st.k, " · ") + log + "(" + inner + ")";
    const rules = [
      "f(x) = " + log + "(x)",
      "b(x) = " + log + "(" + mx + ")",
      "c(x) = " + log + "(" + inner + ")",
      "d(x) = " + vertical,
      "g(x) = " + vertical + term(st.s)
    ];
    const names = ["Logaritmik referans fonksiyon", "Yatay dönüşüm", "x ekseni boyunca öteleme",
      "Dikey dönüşüm", "y ekseni boyunca öteleme"];
    const effects = [
      "Referans fonksiyonun grafiğini inceleyiniz",
      scaleText(st.m, true),
      shiftText(-st.r / st.m, "x", ratio(Math.abs(st.r), Math.abs(st.m))),
      scaleText(st.k, false),
      shiftText(st.s, "y", fmt(Math.abs(st.s)))
    ];
    const step = st.step, current = model(step);
    const ref = model(0);
    byId("stageRefRule").innerHTML = "Referans fonksiyon " + rules[0];
    byId("formulaLive").innerHTML = "Hedef fonksiyon " + rules[4];
    byId("valA").innerHTML = fraction(aLbl);
    for (const [key,v] of Object.entries({K:st.k,M:st.m,R:st.r,S:st.s,X0:st.x0})) {
      byId("val"+key).innerHTML = key !== "X0" && Math.abs(v) === 0.5 ? fraction(ratio(v)) : fmt(v);
    }
    const equation = "x = " + fraction(current.limit);
    byId("boundaryLegend").innerHTML = equation;
    byId("boundaryTag").innerHTML = equation;
    byId("prevLegend").hidden = step < 2;
    byId("activeLegend").hidden = step === 0;
    byId("stepSummary").innerHTML = "<strong>" + (step+1) + ". adım</strong> · " + effects[step] + ".";
    document.querySelectorAll(".step-pill, #baseChips .chip-btn").forEach(b => {
      const selected = b.dataset.a ? b.dataset.a === st.aMode : Number(b.dataset.step) === step;
      b.classList.toggle("active", selected);
      b.setAttribute("aria-pressed", String(selected));
    });

    const positive = current.m > 0;
    const bound = fractionTex(current.limit);
    const plainDomain = positive ? fmtPair(current.limit, "∞") : fmtPair("−∞", current.limit);
    const domain = current.limit.includes("/") ? math(positive ?
      "\\left(" + bound + ",\\infty\\right)" : "\\left(-\\infty," + bound + "\\right)", plainDomain) : plainDomain;
    const condition = step === 0 ? "x" : step === 1 ? mx : inner;
    const row = (name,value) => '<div class="info-row"><span>'+name+'</span><strong>'+value+'</strong></div>';
    const changes = effects.slice(1,step+1).map((e,i) => row(["m","r","k","s"][i],e)).join("");
    byId("infoPanel").innerHTML = `
      <div class="info-card highlight">
        <div class="info-head">${step+1}. adım · ${names[step]}</div>
        <div class="info-val">${rules[step]}</div>
      </div>
      <div class="info-card">
        <div class="info-head">Tanım kümesi</div>
        ${row("Tanım koşulu", condition + " &gt; 0")}
        ${row("Tanım kümesi", domain)}
        <div class="info-sub">Grafik ${equation} doğrusunun ${positive ? "sağında" : "solunda"} yer alır.</div>
      </div>
      <div class="info-card">
        <div class="info-head">${step ? "Seçilen noktanın dönüşümü" : "Seçilen nokta"}</div>
        ${row("Referans noktası A",ref.label)}
        ${step ? row("A noktasının görüntüsü B",current.label) : ""}
        ${step ? '<div class="info-val">' + pointRule(step) + '</div>' : ""}
      </div>
      <div class="info-card">
        <div class="info-head">${step ? "Bu adıma kadar uygulanan işlemler" : "Parametre koşulları"}</div>
        ${changes || '<div class="info-val">a &gt; 0, a ≠ 1, k ≠ 0, m ≠ 0</div>'}
      </div>`;
    st.visitedSteps.add(step);
    const n = st.visitedSteps.size;
    byId("doneCount").textContent = String(n);
    byId("btnDone").disabled = n < 5;
    byId("btnDone").textContent = n === 5 ? "Simülasyonu Tamamla ✓" : "Simülasyonu Tamamla";
  }



  function syncAll() { updateText(); drawGraph(); }

  // Controls
  document.querySelectorAll("#baseChips .chip-btn").forEach(b => {
    b.onclick = () => {
      beep(); st.aMode = b.dataset.a;
      st.a = st.aMode === "e" ? Math.E : st.aMode === "1/3" ? 1 / 3 : Number(st.aMode);
      syncAll();
    };
  });

  const bindRange = (id, key, skipZero = false) => {
    const el = document.getElementById(id);
    el.oninput = e => {
      let v = Number(e.target.value);
      if (skipZero && Math.abs(v) < 1e-6) { v = st[key] > 0 ? -Number(el.step) : Number(el.step); el.value = String(v); }
      if (key !== "x0") {
        stopPlay();
        // Bir sonraki işlemin sürgüsüne dokunulduğunda etkisini hemen göster.
        st.step = Math.max(st.step, {m:1, r:2, k:3, s:4}[key]);
      }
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
    }, 2400);
  };

  document.getElementById("btnReset").onclick = () => {
    stopPlay(); beep();
    st.aMode = "2"; st.a = 2; st.k = 1; st.m = 1; st.r = 0; st.s = 0; st.x0 = 2; st.step = 0;
    st.cx = 2; st.cy = 0.5; st.scale = 46;
    st.showArrows = true;
    byId("chkArrows").checked = true;
    document.getElementById("rk").value = "1";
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
    document.getElementById("doneText").textContent = "Referans grafiği ve dört dönüşüm adımını incelediniz.";
    doneModal.hidden = false;
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { doneModal.hidden = true; };

  if (typeof ResizeObserver !== "undefined") new ResizeObserver(resizeCanvas).observe(canvasStage);
  window.addEventListener("resize", resizeCanvas);

  syncAll();
  resizeCanvas();
  if (window.MathJax?.startup?.promise) window.MathJax.startup.promise.then(initFractions);
})();
