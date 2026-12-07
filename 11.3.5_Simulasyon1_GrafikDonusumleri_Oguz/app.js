(function () {
  "use strict";

  const st = {
    sound: true,
    theme: "light",
    a: 2,
    k: 1,
    m: 1,
    r: -2,
    s: 1,
    qVals: ["", "", ""],
    qState: ["", "", ""],
    started: false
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
      g.gain.setValueAtTime(0.055, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.12));
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + (d || 0.12));
    } catch (e) {}
  }
  const okSfx = () => { beep(523, 0.1, "triangle"); setTimeout(() => beep(659, 0.14, "triangle"), 80); };
  const errSfx = () => beep(220, 0.16, "sawtooth");
  const clkSfx = () => beep(420, 0.05, "sine");

  const svg = document.getElementById("svg");
  const formulaLive = document.getElementById("formulaLive");
  const ctrlStrip = document.getElementById("ctrlStrip");
  const transformDesc = document.getElementById("transformDesc");
  const taskHost = document.getElementById("taskHost");
  const introModal = document.getElementById("introModal");
  const doneModal = document.getElementById("doneModal");

  function typeset(el) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  function fmt(n) {
    if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n)).replace("-", "−");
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

  // Kitap diline birebir uygun sözel dönüşüm açıklaması (1135.pdf s. 288-291, 301)
  function buildTransformSummary() {
    const parts = [];
    if (st.r !== 0) {
      const dir = st.r > 0 ? "negatif" : "pozitif";
      parts.push(`x ekseni boyunca ${dir} yönde ${Math.abs(st.r)} birim öteleme`);
    }
    if (st.m < 0) {
      parts.push("y eksenine göre yansıma");
    }
    if (Math.abs(st.m) > 1) {
      parts.push(`${Math.abs(st.m)} kat yatay sıkıştırma`);
    }
    if (st.k < 0) {
      parts.push("x eksenine göre yansıma");
    }
    if (Math.abs(st.k) > 1) {
      parts.push(`${Math.abs(st.k)} kat dikey gerilme`);
    }
    if (st.s !== 0) {
      const dirY = st.s > 0 ? "pozitif" : "negatif";
      parts.push(`y ekseni boyunca ${dirY} yönde ${Math.abs(st.s)} birim öteleme`);
    }
    const baseTxt = st.a === 0.5 ? "1/2" : String(st.a);
    if (parts.length === 0) {
      return `<strong>Uygulanan Dönüşüm:</strong> g(x) fonksiyonu, f(x) = log<sub>${baseTxt}</sub>(x) logaritmik referans fonksiyonunun kendisidir (dönüşüm uygulanmamıştır).`;
    }
    return `<strong>Uygulanan Dönüşümler (f → g):</strong> ${parts.join(" · ")}.`;
  }

  // Adaptif örnekleme ile düşey yaklaşım doğrusuna yakın bölgede kesilme olmadan eğri üretimi
  function sampleLogCurve(fnY, boundaryX, dir, xMin, xMax, yMin, yMax, px, py) {
    const xs = [];
    // Sınıra çok yakın logaritmik adımlar (eğri alt/üst sınıra tam ulaşsın)
    for (let e = -4; e <= 0; e += 0.08) {
      const x = boundaryX + dir * Math.pow(10, e);
      if (x >= xMin && x <= xMax) xs.push(x);
    }
    // Geri kalan aralıkta düzgün adımlar
    const span = xMax - xMin;
    for (let i = 0; i <= 240; i++) {
      const x = xMin + (i / 240) * span;
      if ((dir > 0 && x > boundaryX + 1e-4) || (dir < 0 && x < boundaryX - 1e-4)) {
        xs.push(x);
      }
    }
    xs.sort((u, v) => u - v);

    let d = "";
    let prevIn = false;
    let labelPt = null;
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      const y = fnY(x);
      if (!Number.isFinite(y)) { prevIn = false; continue; }
      const inBox = y >= yMin - 0.15 && y <= yMax + 0.15;
      if (inBox) {
        const cy = Math.max(yMin, Math.min(yMax, y));
        d += (prevIn ? " L " : "M ") + px(x).toFixed(1) + " " + py(cy).toFixed(1);
        prevIn = true;
        if (x > xMin + 0.8 && x < xMax - 1.2 && cy > yMin + 0.8 && cy < yMax - 0.8) {
          labelPt = { x: px(x), y: py(cy) };
        }
      } else {
        prevIn = false;
      }
    }
    return { d, labelPt };
  }

  function draw() {
    const cs = getComputedStyle(document.documentElement);
    const col = {
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      ref: cs.getPropertyValue("--col-ref").trim() || "#285CD1",
      tr: cs.getPropertyValue("--col-tr").trim() || "#EA580C",
      asym: cs.getPropertyValue("--col-asym").trim() || "#BE123C",
      zero: cs.getPropertyValue("--col-zero").trim() || "#096D60",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#596786",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };

    const xMin = -6, xMax = 8, yMin = -5, yMax = 6;
    const padL = 44, padR = 28, padT = 24, padB = 30, W = 640, H = 420;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

    let out = `<defs>
      <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M1 1.5L8.5 5L1 8.5z" fill="${col.axis}"/>
      </marker>
    </defs>`;

    for (let gx = -5; gx <= 7; gx++) {
      out += `<line x1="${px(gx)}" y1="${padT}" x2="${px(gx)}" y2="${H - padB}" stroke="${col.grid}" stroke-width="1"/>`;
    }
    for (let gy = -4; gy <= 5; gy++) {
      out += `<line x1="${padL}" y1="${py(gy)}" x2="${W - padR}" y2="${py(gy)}" stroke="${col.grid}" stroke-width="1"/>`;
    }

    const ox = px(0), oy = py(0);
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${col.axis}" stroke-width="2" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${col.axis}" stroke-width="2" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<text x="${W - padR + 10}" y="${oy + 5}" fill="${col.axis}" font-size="14" font-weight="800">x</text>`;
    out += `<text x="${ox + 8}" y="${padT + 4}" fill="${col.axis}" font-size="14" font-weight="800">y</text>`;
    out += `<text x="${ox - 15}" y="${oy + 16}" fill="${col.axis}" font-size="13.5" font-weight="800">O</text>`;

    for (let gx = -4; gx <= 6; gx += 2) {
      if (gx === 0) continue;
      out += `<line x1="${px(gx)}" y1="${oy - 4}" x2="${px(gx)}" y2="${oy + 4}" stroke="${col.axis}" stroke-width="1.4"/>`;
      out += `<text x="${px(gx)}" y="${oy + 17}" text-anchor="middle" fill="${col.muted}" font-size="11.5" font-weight="700">${fmt(gx)}</text>`;
    }
    for (let gy = -4; gy <= 4; gy += 2) {
      if (gy === 0) continue;
      out += `<line x1="${ox - 4}" y1="${py(gy)}" x2="${ox + 4}" y2="${py(gy)}" stroke="${col.axis}" stroke-width="1.4"/>`;
      out += `<text x="${ox - 8}" y="${py(gy) + 4}" text-anchor="end" fill="${col.muted}" font-size="11.5" font-weight="700">${fmt(gy)}</text>`;
    }

    // Düşey yaklaşım / tanım sınırı doğrusu x = -r / m
    const asymX = -st.r / st.m;
    const asymLabel = fmtFrac(-st.r, st.m);
    if (asymX >= xMin && asymX <= xMax) {
      const ax = px(asymX);
      out += `<line x1="${ax}" y1="${padT}" x2="${ax}" y2="${H - padB}" stroke="${col.asym}" stroke-width="2" stroke-dasharray="6 4"/>`;
      const tx = ax > W - 110 ? ax - 64 : ax + 6;
      out += `<text x="${tx}" y="${padT + 15}" fill="${col.asym}" font-size="12" font-weight="800">x = ${asymLabel}</text>`;
    }

    // Referans f(x) = log_a(x) ve dönüştürülmüş g(x) = k*log_a(mx + r) + s
    const refCurve = sampleLogCurve(
      x => Math.log(x) / Math.log(st.a),
      0, 1, xMin, xMax, yMin, yMax, px, py
    );
    const trCurve = sampleLogCurve(
      x => st.k * (Math.log(st.m * x + st.r) / Math.log(st.a)) + st.s,
      asymX, st.m > 0 ? 1 : -1, xMin, xMax, yMin, yMax, px, py
    );

    out += `<path d="${refCurve.d}" fill="none" stroke="${col.ref}" stroke-width="2.4" stroke-dasharray="6 5"/>`;
    out += `<path d="${trCurve.d}" fill="none" stroke="${col.tr}" stroke-width="3.2"/>`;

    // Eğri etiketleri: y = f(x) ve y = g(x)
    if (refCurve.labelPt) {
      out += `<text x="${Math.min(W - 88, refCurve.labelPt.x + 6).toFixed(1)}" y="${Math.max(padT + 18, refCurve.labelPt.y - 8).toFixed(1)}" fill="${col.ref}" font-size="13" font-weight="800">y = f(x)</text>`;
    }
    if (trCurve.labelPt) {
      out += `<text x="${Math.min(W - 88, Math.max(padL + 6, trCurve.labelPt.x - 10)).toFixed(1)}" y="${Math.min(H - padB - 10, trCurve.labelPt.y + 18).toFixed(1)}" fill="${col.tr}" font-size="13.5" font-weight="800">y = g(x)</text>`;
    }

    // Fonksiyonun sıfırı (x0, 0) noktası
    const zeroX = (Math.pow(st.a, -st.s / st.k) - st.r) / st.m;
    if (Number.isFinite(zeroX) && zeroX >= xMin + 0.1 && zeroX <= xMax - 0.1) {
      const zx = px(zeroX);
      out += `<circle cx="${zx.toFixed(1)}" cy="${oy.toFixed(1)}" r="5.5" fill="${col.zero}" stroke="${col.surface}" stroke-width="2"><title>Sıfır: (${fmt(zeroX)}, 0)</title></circle>`;
    }

    svg.innerHTML = out;

    // Canlı cebirsel temsil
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
        <div class="ctrl-top"><span class="ctrl-label">Taban (a)</span><span class="ctrl-sub">a &gt; 0, a ≠ 1</span></div>
        <div class="chip-row">
          <button type="button" class="chip-btn ${st.a === 2 ? "active" : ""}" data-a="2">2</button>
          <button type="button" class="chip-btn ${st.a === 0.5 ? "active" : ""}" data-a="0.5">1/2</button>
        </div>
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">Dikey Çarpan (k)</span><span class="ctrl-sub">k ≠ 0</span></div>
        <div class="chip-row">
          ${[-2, -1, 1, 2].map(v => `<button type="button" class="chip-btn ${st.k === v ? "active" : ""}" data-k="${v}">${fmt(v)}</button>`).join("")}
        </div>
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">Yatay Çarpan (m)</span><span class="ctrl-sub">m ≠ 0</span></div>
        <div class="chip-row">
          ${[-2, -1, 1, 2].map(v => `<button type="button" class="chip-btn ${st.m === v ? "active" : ""}" data-m="${v}">${fmt(v)}</button>`).join("")}
        </div>
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">Yatay Kaydırma (r)</span><span class="ctrl-val">${fmt(st.r)}</span></div>
        <input type="range" id="rr" min="-4" max="4" step="1" value="${st.r}" aria-label="r parametresi">
      </div>
      <div class="ctrl-card">
        <div class="ctrl-top"><span class="ctrl-label">Dikey Öteleme (s)</span><span class="ctrl-val">${fmt(st.s)}</span></div>
        <input type="range" id="rs" min="-3" max="3" step="1" value="${st.s}" aria-label="s parametresi">
      </div>
    `;

    ctrlStrip.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { clkSfx(); st.a = Number(b.dataset.a); draw(); renderPanel(); });
    ctrlStrip.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { clkSfx(); st.k = Number(b.dataset.k); draw(); renderPanel(); });
    ctrlStrip.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { clkSfx(); st.m = Number(b.dataset.m); draw(); renderPanel(); });
    document.getElementById("rr").oninput = e => { st.r = Number(e.target.value); draw(); renderPanel(); };
    document.getElementById("rs").oninput = e => { st.s = Number(e.target.value); draw(); renderPanel(); };
  }

  function renderPanel() {
    // g'(x) = k*m / ((mx+r)*ln(a)); mx+r > 0 oldugundan a>1 => sign(k*m), 0<a<1 => -sign(k*m)
    const inc = st.a > 1 ? (st.k * st.m > 0) : (st.k * st.m < 0);
    const boundStr = fmtFrac(-st.r, st.m);
    const domainStr = st.m > 0 ? `(${boundStr}, ∞)` : `(−∞, ${boundStr})`;
    const zeroX = (Math.pow(st.a, -st.s / st.k) - st.r) / st.m;

    taskHost.innerHTML = `
      <h2 class="section-head">Canlı Nitel Özellikler</h2>
      <div class="metric-grid" style="margin-top:10px;margin-bottom:14px;">
        <div class="metric-box"><div class="metric-k">En Geniş Tanım Kümesi</div><div class="metric-v">${domainStr}</div></div>
        <div class="metric-box"><div class="metric-k">Görüntü Kümesi</div><div class="metric-v">ℝ</div></div>
        <div class="metric-box"><div class="metric-k">Artanlık-Azalanlık</div><div class="metric-v">${inc ? "Artan" : "Azalan"}</div></div>
        <div class="metric-box"><div class="metric-k">Fonksiyonun Sıfırı</div><div class="metric-v">x = ${fmt(zeroX)}</div></div>
        <div class="metric-box"><div class="metric-k">Bire Birlik / Örtenlik</div><div class="metric-v">Bire bir ve örten</div></div>
        <div class="metric-box"><div class="metric-k">Teklik-Çiftlik</div><div class="metric-v">Ne tek ne çift</div></div>
      </div>

      <h2 class="section-head">Sayısal Doğrulama</h2>
      <div class="num-q-list" style="margin-top:10px;">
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
      <div id="fb" style="margin-top:10px;" role="status" aria-live="polite"></div>
    `;
    typeset(taskHost);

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
          document.getElementById("fb").innerHTML = `<div class="feedback-box err">Parametreleri ilgili fonksiyon kuralına göre ayarlayıp grafikten yeniden kontrol ediniz.</div>`;
        }
      };
      taskHost.querySelector(`[data-chk="${i}"]`).onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter") check(); };
    });
  }

  function toggleTheme() {
    st.theme = st.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const icon = st.theme === "light" ? "🌙" : "☀️";
    document.getElementById("btnTheme").textContent = icon;
    document.getElementById("btnModalTheme").textContent = icon;
    draw();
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
  };
  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    st.a = 2; st.k = 1; st.m = 1; st.r = -2; st.s = 1;
    draw();
    renderPanel();
  };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const okCnt = st.qState.filter(x => x === "ok").length;
    document.getElementById("doneText").textContent = `3 sayısal doğrulamadan ${okCnt} tanesini doğru tamamladınız.`;
    doneModal.hidden = false;
    document.getElementById("btnCloseDone").focus();
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => {
    clkSfx();
    doneModal.hidden = true;
  };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!doneModal.hidden) doneModal.hidden = true;
      else if (!introModal.hidden && st.started) introModal.hidden = true;
    }
  });

  draw();
  renderPanel();
  document.getElementById("btnStart").focus();
})();
