(function () {
  "use strict";
  const st = {
    sound: true, theme: "day",
    rule: "mul", // mul, div, pow, sym
    p: 2, x0: 4,
    qVals: ["", "", "", ""], qState: ["", "", "", ""]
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
  const formulaLive = document.getElementById("formulaLive");
  const ctrlStrip = document.getElementById("ctrlStrip");
  const taskHost = document.getElementById("taskHost");

  function typeset(el) {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetClear && window.MathJax.typesetClear([el]);
      window.MathJax.typesetPromise([el]).catch(() => {});
    }
  }
  function fmt(v) { return Number(v).toFixed(2).replace(/\.?0+$/, "").replace("-", "−").replace(".", ","); }

  const QS = [
    { label: "\\(\\mathrm{log}_{2}(4 \\cdot 8) =\\)", ans: 5 },
    { label: "\\(\\mathrm{log}_{2}(\\tfrac{16}{2}) =\\)", ans: 3 },
    { label: "\\(\\mathrm{log}_{2}(4^{3}) =\\)", ans: 6 },
    { label: "\\(\\mathrm{log}_{1/2}(8) =\\)", ans: -3 }
  ];

  function draw() {
    const n = st.theme === "night";
    const c = {
      grid: n ? "#28315c" : "#dfe3f5", axis: n ? "#a8b4e8" : "#2b3261",
      ref: n ? "#818cf8" : "#4338ca", tr: n ? "#fb923c" : "#ea580c",
      ok: n ? "#4ade80" : "#059669", ink: n ? "#eef2ff" : "#161b3a",
      muted: n ? "#aeb8e0" : "#4b5278"
    };
    const xMin = -1, xMax = 10, yMin = -5, yMax = 6, padL = 44, padR = 30, padT = 24, padB = 30, W = 640, H = 420;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
    let out = `<defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5L8.5 5L1 8.5z" fill="${c.axis}"/></marker></defs>`;
    for (let gx = 0; gx <= 9; gx++) out += `<line x1="${px(gx)}" y1="${padT}" x2="${px(gx)}" y2="${H - padB}" stroke="${c.grid}" stroke-width="1"/>`;
    for (let gy = -4; gy <= 5; gy++) out += `<line x1="${padL}" y1="${py(gy)}" x2="${W - padR}" y2="${py(gy)}" stroke="${c.grid}" stroke-width="1"/>`;

    const ox = px(0), oy = py(0);
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<text x="${W - padR + 10}" y="${oy + 5}" fill="${c.axis}" font-size="14" font-weight="800">x</text>`;
    out += `<text x="${ox + 9}" y="${padT + 4}" fill="${c.axis}" font-size="14" font-weight="800">y</text>`;
    out += `<text x="${ox - 14}" y="${oy + 16}" fill="${c.axis}" font-size="14" font-weight="900">O</text>`;

    for (let gx = 1; gx <= 9; gx++) {
      out += `<line x1="${px(gx)}" y1="${oy - 4}" x2="${px(gx)}" y2="${oy + 4}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${px(gx)}" y="${oy + 17}" text-anchor="middle" fill="${c.muted}" font-size="11.5" font-weight="700">${gx}</text>`;
    }
    for (let gy = -4; gy <= 5; gy++) {
      if (gy === 0) continue;
      out += `<line x1="${ox - 4}" y1="${py(gy)}" x2="${ox + 4}" y2="${py(gy)}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${ox - 8}" y="${py(gy) + 4}" text-anchor="end" fill="${c.muted}" font-size="11.5" font-weight="700">${gy < 0 ? "−" + Math.abs(gy) : gy}</text>`;
    }

    const fRef = x => Math.log2(x);
    const fTr = x => {
      if (st.rule === "mul") return Math.log2(st.p * x);
      if (st.rule === "div") return Math.log2(x / st.p);
      if (st.rule === "pow") return Math.log2(Math.pow(x, st.p));
      return -Math.log2(x);
    };

    let d1 = "", d2 = "";
    for (let i = 1; i <= 240; i++) {
      const x = 0.04 + (i / 240) * 9.8;
      const y1 = fRef(x), y2 = fTr(x);
      if (y1 >= yMin && y1 <= yMax) d1 += (d1 ? " L " : "M ") + px(x).toFixed(1) + " " + py(y1).toFixed(1);
      if (y2 >= yMin && y2 <= yMax) d2 += (d2 ? " L " : "M ") + px(x).toFixed(1) + " " + py(y2).toFixed(1);
    }
    out += `<path d="${d1}" fill="none" stroke="${c.ref}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
    out += `<path d="${d2}" fill="none" stroke="${c.tr}" stroke-width="3.2"/>`;

    const y1 = fRef(st.x0), y2 = fTr(st.x0);
    out += `<line x1="${px(st.x0)}" y1="${py(y1)}" x2="${px(st.x0)}" y2="${py(y2)}" stroke="${c.ok}" stroke-width="3"/>`;
    out += `<circle cx="${px(st.x0)}" cy="${py(y1)}" r="5.5" fill="${c.ref}" stroke="#fff" stroke-width="2"/>`;
    out += `<circle cx="${px(st.x0)}" cy="${py(y2)}" r="6" fill="${c.tr}" stroke="#fff" stroke-width="2"/>`;
    svg.innerHTML = out;

    if (st.rule === "mul") formulaLive.innerHTML = `\\(\\mathrm{log}_{2}(${st.p}\\mathrm{x}) = \\mathrm{log}_{2}(\\mathrm{x}) + \\mathrm{log}_{2}(${st.p})\\)`;
    else if (st.rule === "div") formulaLive.innerHTML = `\\(\\mathrm{log}_{2}(\\tfrac{\\mathrm{x}}{${st.p}}) = \\mathrm{log}_{2}(\\mathrm{x}) - \\mathrm{log}_{2}(${st.p})\\)`;
    else if (st.rule === "pow") formulaLive.innerHTML = `\\(\\mathrm{log}_{2}(\\mathrm{x}^{${st.p}}) = ${st.p} \\cdot \\mathrm{log}_{2}(\\mathrm{x})\\)`;
    else formulaLive.innerHTML = `\\(\\mathrm{log}_{1/2}(\\mathrm{x}) = -\\mathrm{log}_{2}(\\mathrm{x})\\)`;
    typeset(formulaLive);

    ctrlStrip.innerHTML = `
      <div class="ctrl-group">
        <button type="button" class="chip-btn ${st.rule === "mul" ? "active" : ""}" data-r="mul">Çarpım</button>
        <button type="button" class="chip-btn ${st.rule === "div" ? "active" : ""}" data-r="div">Bölüm</button>
        <button type="button" class="chip-btn ${st.rule === "pow" ? "active" : ""}" data-r="pow">Kuvvet</button>
        <button type="button" class="chip-btn ${st.rule === "sym" ? "active" : ""}" data-r="sym">1/2 Simetriği</button>
      </div>
      ${st.rule !== "sym" ? `<div class="ctrl-group"><span class="ctrl-label">${st.rule === "pow" ? "n:" : "u:"}</span><input type="range" id="rp" min="2" max="4" step="1" value="${st.p}"><span class="ctrl-val">${st.p}</span></div>` : ""}
      <div class="ctrl-group"><span class="ctrl-label">x₀:</span><input type="range" id="rx" min="1" max="8" step="1" value="${st.x0}"><span class="ctrl-val">${st.x0}</span></div>
    `;
    document.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { clkSfx(); st.rule = b.dataset.r; draw(); renderPanel(); });
    const rp = document.getElementById("rp");
    if (rp) rp.oninput = e => { st.p = Number(e.target.value); draw(); renderPanel(); };
    document.getElementById("rx").oninput = e => { st.x0 = Number(e.target.value); draw(); renderPanel(); };
  }

  function renderPanel() {
    const f1 = Math.log2(st.x0);
    const f2 = st.rule === "mul" ? Math.log2(st.p * st.x0) : st.rule === "div" ? Math.log2(st.x0 / st.p) : st.rule === "pow" ? Math.log2(Math.pow(st.x0, st.p)) : -Math.log2(st.x0);
    const eq1 = Math.abs(f1 - Math.round(f1 * 2) / 2) < 1e-6 ? "=" : "≈";
    const eq2 = Math.abs(f2 - Math.round(f2 * 2) / 2) < 1e-6 ? "=" : "≈";

    taskHost.innerHTML = `
      <h2 class="task-title">Canlı Karşılaştırma</h2>
      <div class="metric-grid">
        <div class="metric-box"><div class="metric-k">Referans f(${st.x0})</div><div class="metric-v">${eq1} ${fmt(f1)}</div></div>
        <div class="metric-box"><div class="metric-k">Dönüştürülen g(${st.x0})</div><div class="metric-v">${eq2} ${fmt(f2)}</div></div>
      </div>
      <h2 class="task-title" style="margin-top:4px;">Sayısal Özellik Uygulaması</h2>
      <div class="num-q-list">
        ${QS.map((q, i) => `
          <div class="num-row ${st.qState[i]}" id="row${i}">
            <span class="num-prompt">${q.label}</span>
            <div class="num-input-wrap">
              <input type="text" inputmode="decimal" class="num-input" id="inp${i}" value="${st.qVals[i]}" aria-label="Cevap ${i + 1}" placeholder="?">
              <button type="button" class="check-mini" data-chk="${i}">Kontrol</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div id="fb"></div>
    `;
    typeset(taskHost);
    QS.forEach((q, i) => {
      const inp = document.getElementById("inp" + i);
      const check = () => {
        st.qVals[i] = inp.value.trim();
        const num = Number(st.qVals[i].replace("−", "-").replace(",", "."));
        if (st.qVals[i] !== "" && Number.isFinite(num) && Math.abs(num - q.ans) < 1e-6) {
          okSfx(); st.qState[i] = "ok"; renderPanel();
        } else {
          errSfx(); st.qState[i] = "err";
          document.getElementById("row" + i).className = "num-row err";
          document.getElementById("fb").innerHTML = `<div class="feedback-box err">İlgili kuralı üstteki formülden kontrol edip tekrar deneyiniz.</div>`;
        }
      };
      document.querySelector(`[data-chk="${i}"]`).onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter") check(); };
    });
  }

  document.getElementById("btnReset").onclick = () => { clkSfx(); st.rule = "mul"; st.p = 2; st.x0 = 4; draw(); renderPanel(); };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const okCnt = st.qState.filter(x => x === "ok").length;
    document.getElementById("doneText").textContent = `4 sayısal doğrulamadan ${okCnt} tanesini tamamladınız.`;
    document.getElementById("doneModal").hidden = false;
    document.getElementById("doneTitle").focus();
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); document.getElementById("doneModal").hidden = true; };
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };
  document.getElementById("btnTheme").onclick = e => { st.theme = st.theme === "day" ? "night" : "day"; document.documentElement.setAttribute("data-theme", st.theme); e.target.textContent = st.theme === "day" ? "🌙" : "☀"; draw(); };
  document.getElementById("btnFs").onclick = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); else document.exitFullscreen && document.exitFullscreen(); };

  draw();
  renderPanel();
})();
