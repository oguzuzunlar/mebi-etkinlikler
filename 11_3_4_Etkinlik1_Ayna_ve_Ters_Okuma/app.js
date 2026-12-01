(function () {
  "use strict";
  const st = {
    step: 0, sound: true, theme: "day",
    base: 2, xVal: 2, showMirror: true,
    qVals: ["", "", ""], qState: ["", "", ""],
    step2Done: [false, false],
    done: [false, false]
  };

  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine"; o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.06, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.12));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.12));
    } catch (e) {}
  }
  const okSfx = () => { beep(523, 0.1, "triangle"); setTimeout(() => beep(659, 0.14, "triangle"), 80); };
  const errSfx = () => beep(220, 0.16, "sawtooth");
  const clkSfx = () => beep(420, 0.05, "sine");

  const svg = document.getElementById("svg");
  const badge = document.getElementById("badge");
  const formulaLive = document.getElementById("formulaLive");
  const ctrlStrip = document.getElementById("ctrlStrip");
  const taskHost = document.getElementById("taskHost");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  function typeset(el) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }

  function colors() {
    const n = st.theme === "night";
    return {
      grid: n ? "#223554" : "#dce6f7", axis: n ? "#93b5e8" : "#1d3557",
      exp: n ? "#38bdf8" : "#2563eb", log: n ? "#2dd4bf" : "#0d9488",
      mir: n ? "#fbbf24" : "#d97706", ink: n ? "#eef5ff" : "#0f1f38",
      muted: n ? "#a6bddb" : "#455c7a", card: n ? "#172744" : "#ffffff"
    };
  }

  function drawScene() {
    const c = colors();
    const xMin = -3, xMax = 9, yMin = -3, yMax = 9, padL = 44, padR = 30, padT = 24, padB = 30, W = 640, H = 420;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
    let out = `<defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5L8.5 5L1 8.5z" fill="${c.axis}"/></marker></defs>`;
    for (let g = -2; g <= 8; g++) {
      out += `<line x1="${px(g)}" y1="${padT}" x2="${px(g)}" y2="${H - padB}" stroke="${c.grid}" stroke-width="1"/>`;
      out += `<line x1="${padL}" y1="${py(g)}" x2="${W - padR}" y2="${py(g)}" stroke="${c.grid}" stroke-width="1"/>`;
    }
    const ox = px(0), oy = py(0);
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<text x="${W - padR + 10}" y="${oy + 5}" fill="${c.axis}" font-size="14" font-weight="800">x</text>`;
    out += `<text x="${ox + 9}" y="${padT + 4}" fill="${c.axis}" font-size="14" font-weight="800">y</text>`;
    out += `<text x="${ox - 14}" y="${oy + 16}" fill="${c.axis}" font-size="14" font-weight="900">O</text>`;
    for (let g = -2; g <= 8; g++) {
      if (g === 0) continue;
      const lbl = g < 0 ? "−" + Math.abs(g) : String(g);
      out += `<line x1="${px(g)}" y1="${oy - 4}" x2="${px(g)}" y2="${oy + 4}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${px(g)}" y="${oy + 17}" text-anchor="middle" fill="${c.muted}" font-size="11.5" font-weight="700">${lbl}</text>`;
      out += `<line x1="${ox - 4}" y1="${py(g)}" x2="${ox + 4}" y2="${py(g)}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${ox - 8}" y="${py(g) + 4}" text-anchor="end" fill="${c.muted}" font-size="11.5" font-weight="700">${lbl}</text>`;
    }

    // y = x aynası
    if (st.showMirror) {
      out += `<line x1="${px(-2.6)}" y1="${py(-2.6)}" x2="${px(8.6)}" y2="${py(8.6)}" stroke="${c.mir}" stroke-width="2" stroke-dasharray="6 5"/>`;
      out += `<text x="${px(7.6)}" y="${py(8.1)}" fill="${c.mir}" font-size="12.5" font-weight="900">y = x</text>`;
    }

    const a = st.base;
    let dExp = "", dLog = "";
    for (let i = 0; i <= 220; i++) {
      const x = -2.8 + (i / 220) * 11.6;
      const ye = Math.pow(a, x);
      if (ye >= yMin && ye <= yMax) dExp += (dExp ? " L " : "M ") + px(x).toFixed(1) + " " + py(ye).toFixed(1);
      if (x > 0.04) {
        const yl = Math.log(x) / Math.log(a);
        if (yl >= yMin && yl <= yMax) dLog += (dLog ? " L " : "M ") + px(x).toFixed(1) + " " + py(yl).toFixed(1);
      }
    }
    out += `<path d="${dExp}" fill="none" stroke="${c.exp}" stroke-width="3"/>`;
    out += `<path d="${dLog}" fill="none" stroke="${c.log}" stroke-width="3"/>`;

    // Nokta P(x, a^x) ve simetriği P'(a^x, x)
    const x0 = st.xVal;
    const y0 = Math.pow(a, x0);
    if (y0 <= 8.8) {
      out += `<line x1="${px(x0)}" y1="${py(y0)}" x2="${px(y0)}" y2="${py(x0)}" stroke="${c.mir}" stroke-width="2" stroke-dasharray="4 4"/>`;
      out += `<circle cx="${px(x0)}" cy="${py(y0)}" r="6" fill="${c.exp}" stroke="#fff" stroke-width="2"/>`;
      out += `<circle cx="${px(y0)}" cy="${py(x0)}" r="6" fill="${c.log}" stroke="#fff" stroke-width="2"/>`;
      const yStr = Number.isInteger(y0) ? String(y0) : y0.toFixed(1).replace(".", ",");
      out += `<text x="${px(x0) - 8}" y="${py(y0) - 10}" text-anchor="end" fill="${c.exp}" font-size="12.5" font-weight="900">(${x0}, ${yStr})</text>`;
      out += `<text x="${px(y0) + 9}" y="${py(x0) + 4}" fill="${c.log}" font-size="12.5" font-weight="900">(${yStr}, ${x0})</text>`;
    }

    svg.innerHTML = out;
    formulaLive.innerHTML = `\\(\\mathrm{f}(\\mathrm{x}) = ${a}^{\\mathrm{x}} \\iff \\mathrm{f}^{-1}(\\mathrm{x}) = \\mathrm{log}_{${a}}(\\mathrm{x})\\)`;
    typeset(formulaLive);

    ctrlStrip.innerHTML = `
      <div class="ctrl-group">
        <span class="ctrl-label">Taban a:</span>
        <button type="button" class="chip-btn ${a === 2 ? "active" : ""}" data-b="2">2</button>
        <button type="button" class="chip-btn ${a === 3 ? "active" : ""}" data-b="3">3</button>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">Nokta x:</span>
        <input type="range" id="xRange" min="0" max="${a === 2 ? 3 : 2}" step="1" value="${Math.min(st.xVal, a === 2 ? 3 : 2)}">
        <span class="ctrl-val">${st.xVal}</span>
      </div>
      <button type="button" class="chip-btn ${st.showMirror ? "active" : ""}" id="btnMir">y = x Aynası</button>
    `;
    document.querySelectorAll("[data-b]").forEach(b => b.onclick = () => {
      clkSfx(); st.base = Number(b.dataset.b); st.xVal = Math.min(st.xVal, st.base === 2 ? 3 : 2); drawScene();
    });
    document.getElementById("xRange").oninput = e => { st.xVal = Number(e.target.value); drawScene(); };
    document.getElementById("btnMir").onclick = () => { clkSfx(); st.showMirror = !st.showMirror; drawScene(); };
  }

  const NUM_QS = [
    { tex: "\\(\\mathrm{log}_{2}(8) = \\)", ans: 3 },
    { tex: "\\(\\mathrm{log}_{3}(9) = \\)", ans: 2 },
    { tex: "\\(\\mathrm{log}_{2}(1) = \\)", ans: 0 }
  ];

  function renderTask() {
    if (st.step === 0) {
      taskHost.innerHTML = `
        <h2 class="task-title">1. Yansıyan Noktadan Sayısal Değer Oku</h2>
        <p class="task-desc">Grafikte simetri noktasını inceleyiniz ve aşağıdaki sayısal değerleri klavyeden giriniz.</p>
        <div class="num-q-list">
          ${NUM_QS.map((q, i) => `
            <div class="num-row ${st.qState[i]}" id="row${i}">
              <span class="num-prompt">${q.tex}</span>
              <div class="num-input-wrap">
                <input type="text" inputmode="decimal" class="num-input" id="inp${i}" value="${st.qVals[i]}" aria-label="Sayısal cevap ${i + 1}" placeholder="?">
                <button type="button" class="check-mini" data-chk="${i}">Kontrol</button>
              </div>
            </div>
          `).join("")}
        </div>
        <div id="fb1"></div>
      `;
      typeset(taskHost);
      NUM_QS.forEach((q, i) => {
        const inp = document.getElementById("inp" + i);
        const check = () => {
          st.qVals[i] = inp.value.trim();
          const num = Number(st.qVals[i].replace(",", "."));
          if (st.qVals[i] !== "" && Number.isFinite(num) && Math.abs(num - q.ans) < 1e-6) {
            okSfx(); st.qState[i] = "ok";
            if (st.qState.every(s => s === "ok")) st.done[0] = true;
            renderAll();
          } else {
            errSfx(); st.qState[i] = "err";
            document.getElementById("row" + i).className = "num-row err";
            document.getElementById("fb1").innerHTML = `<div class="feedback-box err">Grafikte taban ve yansıyan noktanın ikinci bileşenini kontrol ediniz.</div>`;
          }
        };
        document.querySelector(`[data-chk="${i}"]`).onclick = check;
        inp.onkeydown = e => { if (e.key === "Enter") check(); };
      });
    } else {
      const qs = [
        { q: "\\(\\mathrm{log}_{2}(\\mathrm{x})\\) fonksiyonunun tanım kümesi hangisidir?", opts: ["\\(\\mathbb{R}^{+}\\)", "\\(\\mathbb{R}\\)"], ok: 0 },
        { q: "\\(\\mathrm{log}_{2}(\\mathrm{x})\\) fonksiyonunun görüntü kümesi hangisidir?", opts: ["\\(\\mathbb{R}^{+}\\)", "\\(\\mathbb{R}\\)"], ok: 1 }
      ];
      taskHost.innerHTML = `
        <h2 class="task-title">2. Tanım ve Görüntü Kümesi</h2>
        <p class="task-desc">Aynadan yansıyınca eksenler yer değiştirir. Doğru kümeleri seçiniz.</p>
        ${qs.map((item, qi) => `
          <div class="opt-list">
            <div class="ctrl-label">${item.q}</div>
            ${item.opts.map((o, oi) => `<button type="button" class="opt-btn ${st.step2Done[qi] && oi === item.ok ? "correct" : ""}" data-q="${qi}" data-o="${oi}">${o}</button>`).join("")}
          </div>
        `).join("")}
        <div id="fb2">${st.done[1] ? `<div class="feedback-box ok">Doğru. Üstel fonksiyonun tanım ve görüntü kümeleri logaritmada yer değiştirir.</div>` : ""}</div>
      `;
      typeset(taskHost);
      document.querySelectorAll("[data-q]").forEach(btn => {
        btn.onclick = () => {
          const qi = Number(btn.dataset.q), oi = Number(btn.dataset.o);
          if (oi === qs[qi].ok) {
            okSfx(); st.step2Done[qi] = true;
            if (st.step2Done.every(Boolean)) st.done[1] = true;
            renderAll();
          } else {
            errSfx(); btn.classList.add("wrong");
          }
        };
      });
    }
  }

  function renderAll() {
    badge.textContent = `Adım ${st.step + 1} / 2`;
    document.querySelectorAll(".step-pill").forEach((p, i) => {
      p.classList.toggle("active", i === st.step);
      p.classList.toggle("done", st.done[i]);
    });
    btnPrev.disabled = st.step === 0;
    btnNext.textContent = st.step === 1 ? "Etkinliği Tamamla ✓" : "Sonraki Adım →";
    drawScene();
    renderTask();
  }

  document.querySelectorAll(".step-pill").forEach(p => p.onclick = () => { clkSfx(); st.step = Number(p.dataset.step); renderAll(); });
  btnPrev.onclick = () => { if (st.step > 0) { clkSfx(); st.step--; renderAll(); } };
  btnNext.onclick = () => {
    clkSfx();
    if (st.step < 1) { st.step++; renderAll(); }
    else {
      okSfx();
      document.getElementById("doneText").textContent = `2 adımdan ${st.done.filter(Boolean).length} tanesini tamamladınız.`;
      document.getElementById("doneModal").hidden = false;
      document.getElementById("doneTitle").focus();
    }
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); document.getElementById("doneModal").hidden = true; };
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };
  document.getElementById("btnTheme").onclick = e => { st.theme = st.theme === "day" ? "night" : "day"; document.documentElement.setAttribute("data-theme", st.theme); e.target.textContent = st.theme === "day" ? "🌙" : "☀"; drawScene(); };
  document.getElementById("btnFs").onclick = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen && document.exitFullscreen(); };

  renderAll();
})();
