(function () {
  "use strict";
  const st = {
    sound: true, theme: "day",
    a: 2, k: 1, r: -2, s: 1,
    qVals: ["", "", ""], qState: ["", "", ""]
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
  function fmt(n) { return String(n).replace("-", "−"); }

  const QS = [
    { label: "\\(\\mathrm{log}_{2}(\\mathrm{x} - 3)\\) için tanım sınırı \\(\\mathrm{x} >\\)", ans: 3 },
    { label: "\\(\\mathrm{log}_{2}(\\mathrm{x} - 2) + 1\\) için \\(\\mathrm{g}(4) =\\)", ans: 2 },
    { label: "\\(\\mathrm{log}_{2}(\\mathrm{x} + 1)\\) fonksiyonunun sıfırı \\(\\mathrm{x} =\\)", ans: 0 }
  ];

  function draw() {
    const n = st.theme === "night";
    const c = {
      grid: n ? "#223b57" : "#dce8f5", axis: n ? "#9bc1e8" : "#1d3a5c",
      ref: n ? "#60a5fa" : "#2563eb", tr: n ? "#fb923c" : "#ea580c",
      asym: n ? "#fb7185" : "#e11d48", ink: n ? "#eef6ff" : "#0f2138",
      muted: n ? "#a3c0df" : "#425c78", card: n ? "#162b47" : "#ffffff"
    };
    const xMin = -5, xMax = 9, yMin = -5, yMax = 6, padL = 44, padR = 30, padT = 24, padB = 30, W = 640, H = 420;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
    let out = `<defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5L8.5 5L1 8.5z" fill="${c.axis}"/></marker></defs>`;
    for (let gx = -4; gx <= 8; gx++) out += `<line x1="${px(gx)}" y1="${padT}" x2="${px(gx)}" y2="${H - padB}" stroke="${c.grid}" stroke-width="1"/>`;
    for (let gy = -4; gy <= 5; gy++) out += `<line x1="${padL}" y1="${py(gy)}" x2="${W - padR}" y2="${py(gy)}" stroke="${c.grid}" stroke-width="1"/>`;

    const ox = px(0), oy = py(0);
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<text x="${W - padR + 10}" y="${oy + 5}" fill="${c.axis}" font-size="14" font-weight="800">x</text>`;
    out += `<text x="${ox + 9}" y="${padT + 4}" fill="${c.axis}" font-size="14" font-weight="800">y</text>`;
    out += `<text x="${ox - 14}" y="${oy + 16}" fill="${c.axis}" font-size="14" font-weight="900">O</text>`;

    for (let gx = -4; gx <= 8; gx += 2) {
      if (gx === 0) continue;
      out += `<line x1="${px(gx)}" y1="${oy - 4}" x2="${px(gx)}" y2="${oy + 4}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${px(gx)}" y="${oy + 17}" text-anchor="middle" fill="${c.muted}" font-size="11.5" font-weight="700">${fmt(gx)}</text>`;
    }
    for (let gy = -4; gy <= 5; gy += 1) {
      if (gy === 0 || gy % 2 !== 0) continue;
      out += `<line x1="${ox - 4}" y1="${py(gy)}" x2="${ox + 4}" y2="${py(gy)}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${ox - 8}" y="${py(gy) + 4}" text-anchor="end" fill="${c.muted}" font-size="11.5" font-weight="700">${fmt(gy)}</text>`;
    }

    const asymX = -st.r;
    if (asymX >= xMin && asymX <= xMax) {
      out += `<line x1="${px(asymX)}" y1="${padT}" x2="${px(asymX)}" y2="${H - padB}" stroke="${c.asym}" stroke-width="2" stroke-dasharray="6 4"/>`;
      out += `<text x="${px(asymX) + 6}" y="${padT + 16}" fill="${c.asym}" font-size="12" font-weight="900">x = ${fmt(asymX)}</text>`;
    }

    let dRef = "", dTr = "";
    for (let i = 0; i <= 260; i++) {
      const x = xMin + (i / 260) * (xMax - xMin);
      if (x > 0.04) {
        const yr = Math.log(x) / Math.log(st.a);
        if (yr >= yMin && yr <= yMax) dRef += (dRef ? " L " : "M ") + px(x).toFixed(1) + " " + py(yr).toFixed(1);
      }
      const arg = x + st.r;
      if (arg > 0.04) {
        const yt = st.k * (Math.log(arg) / Math.log(st.a)) + st.s;
        if (yt >= yMin && yt <= yMax) dTr += (dTr ? " L " : "M ") + px(x).toFixed(1) + " " + py(yt).toFixed(1);
      }
    }
    out += `<path d="${dRef}" fill="none" stroke="${c.ref}" stroke-width="2.4" stroke-dasharray="6 5"/>`;
    out += `<path d="${dTr}" fill="none" stroke="${c.tr}" stroke-width="3.2"/>`;

    svg.innerHTML = out;

    const aTex = st.a === 0.5 ? "\\tfrac{1}{2}" : String(st.a);
    const kTex = st.k === 1 ? "" : st.k === -1 ? "-" : `${st.k} \\cdot `;
    const rTex = st.r === 0 ? "\\mathrm{x}" : st.r > 0 ? `\\mathrm{x} + ${st.r}` : `\\mathrm{x} - ${Math.abs(st.r)}`;
    const sTex = st.s === 0 ? "" : st.s > 0 ? ` + ${st.s}` : ` - ${Math.abs(st.s)}`;
    formulaLive.innerHTML = `\\(\\mathrm{g}(\\mathrm{x}) = ${kTex}\\mathrm{log}_{${aTex}}(${rTex})${sTex}\\)`;
    typeset(formulaLive);

    ctrlStrip.innerHTML = `
      <div class="ctrl-group">
        <span class="ctrl-label">a:</span>
        <button type="button" class="chip-btn ${st.a === 2 ? "active" : ""}" data-a="2">2</button>
        <button type="button" class="chip-btn ${st.a === 0.5 ? "active" : ""}" data-a="0.5">1/2</button>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">k:</span>
        <input type="range" id="rk" min="-2" max="2" step="1" value="${st.k}">
        <span class="ctrl-val">${fmt(st.k)}</span>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">r:</span>
        <input type="range" id="rr" min="-4" max="3" step="1" value="${st.r}">
        <span class="ctrl-val">${fmt(st.r)}</span>
      </div>
      <div class="ctrl-group">
        <span class="ctrl-label">s:</span>
        <input type="range" id="rs" min="-3" max="3" step="1" value="${st.s}">
        <span class="ctrl-val">${fmt(st.s)}</span>
      </div>
    `;
    document.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { clkSfx(); st.a = Number(b.dataset.a); draw(); renderPanel(); });
    document.getElementById("rk").oninput = e => { const v = Number(e.target.value); st.k = v === 0 ? (st.k > 0 ? -1 : 1) : v; draw(); renderPanel(); };
    document.getElementById("rr").oninput = e => { st.r = Number(e.target.value); draw(); renderPanel(); };
    document.getElementById("rs").oninput = e => { st.s = Number(e.target.value); draw(); renderPanel(); };
  }

  function renderPanel() {
    const inc = (st.a > 1 && st.k > 0) || (st.a < 1 && st.k < 0);
    taskHost.innerHTML = `
      <h2 class="task-title">Canlı Nitel Özellikler</h2>
      <div class="metric-grid">
        <div class="metric-box"><div class="metric-k">Tanım Kümesi</div><div class="metric-v">(${fmt(-st.r)}, ∞)</div></div>
        <div class="metric-box"><div class="metric-k">Monotonluk</div><div class="metric-v">${inc ? "Artan" : "Azalan"}</div></div>
      </div>
      <h2 class="task-title" style="margin-top:4px;">Sayısal Doğrulama</h2>
      <div class="num-q-list">
        ${QS.map((q, i) => `
          <div class="num-row ${st.qState[i]}" id="row${i}">
            <span class="num-prompt">${q.label}</span>
            <div class="num-input-wrap">
              <input type="text" inputmode="decimal" class="num-input" id="inp${i}" value="${st.qVals[i]}" aria-label="Sayısal cevap ${i + 1}" placeholder="?">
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
          document.getElementById("fb").innerHTML = `<div class="feedback-box err">Sürgüleri ilgili fonksiyon değerlerine ayarlayıp grafikten doğrulayınız.</div>`;
        }
      };
      document.querySelector(`[data-chk="${i}"]`).onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter") check(); };
    });
  }

  document.getElementById("btnReset").onclick = () => { clkSfx(); st.a = 2; st.k = 1; st.r = -2; st.s = 1; draw(); renderPanel(); };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const okCnt = st.qState.filter(x => x === "ok").length;
    document.getElementById("doneText").textContent = `3 sayısal doğrulamadan ${okCnt} tanesini tamamladınız.`;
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
