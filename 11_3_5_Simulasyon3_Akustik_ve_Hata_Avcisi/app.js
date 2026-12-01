(function () {
  "use strict";
  const st = {
    sound: true, theme: "day",
    N: 10,
    qVals: ["", ""], qState: ["", ""],
    bugIdx: 0, bugFixed: [false, false], bugFb: ["", ""]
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
  function fmt(v) { return Number(v).toFixed(2).replace(/\.?0+$/, "").replace(".", ","); }

  const QS = [
    { label: "N = 10 makine için L (dB) =", ans: 70 },
    { label: "75 dB eşiğini aşmayan en büyük N =", ans: 31 }
  ];

  const BUGS = [
    {
      title: "Hata Avı 1 — Toplam Tuzağı",
      steps: [
        "1) log₃(9 + 27) hesaplanmak isteniyor.",
        "2) log₃(9 + 27) = log₃(9) + log₃(27) = 5 yazılıyor.",
        "3) Önce parantez içi toplanıp log₃(36) alınmalıdır."
      ],
      wrong: 1,
      why: "2. adım hatalıdır: toplamın logaritması, logaritmalar toplamına eşit değildir."
    },
    {
      title: "Hata Avı 2 — Azalan Tabanda Eşitsizlik",
      steps: [
        "1) log_(1/2)(x) > log_(1/2)(4) verilmiştir.",
        "2) Taban 0 < 1/2 < 1 olduğundan fonksiyon azalandır.",
        "3) O hâlde eşitsizlik yön değiştirmeden x > 4 olur."
      ],
      wrong: 2,
      why: "3. adım hatalıdır: azalan fonksiyonda eşitsizlik yön değiştirir, 0 < x < 4 olur."
    }
  ];

  function draw() {
    const n = st.theme === "night";
    const c = {
      grid: n ? "#473024" : "#f0dfd4", axis: n ? "#d6b6a5" : "#4a2c1e",
      curve: n ? "#fbbf24" : "#d97706", rose: n ? "#fb7185" : "#e11d48",
      ok: n ? "#4ade80" : "#059669", ink: n ? "#fff6ed" : "#2b1810",
      muted: n ? "#d6b6a5" : "#6e4f42", card: n ? "#302018" : "#ffffff"
    };
    const xMin = -6, xMax = 68, yMin = -10, yMax = 90, padL = 50, padR = 30, padT = 24, padB = 32, W = 640, H = 420;
    const px = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const py = y => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);
    let out = `<defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1.5L8.5 5L1 8.5z" fill="${c.axis}"/></marker></defs>`;
    for (let gx = 0; gx <= 60; gx += 10) out += `<line x1="${px(gx)}" y1="${padT}" x2="${px(gx)}" y2="${H - padB}" stroke="${c.grid}" stroke-width="1"/>`;
    for (let gy = 0; gy <= 75; gy += 15) out += `<line x1="${padL}" y1="${py(gy)}" x2="${W - padR}" y2="${py(gy)}" stroke="${c.grid}" stroke-width="1"/>`;

    const ox = px(0), oy = py(0);
    out += `<line x1="${padL}" y1="${oy}" x2="${W - padR}" y2="${oy}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<line x1="${ox}" y1="${H - padB}" x2="${ox}" y2="${padT}" stroke="${c.axis}" stroke-width="2.1" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
    out += `<text x="${W - padR + 10}" y="${oy + 5}" fill="${c.axis}" font-size="14" font-weight="800">N</text>`;
    out += `<text x="${ox + 9}" y="${padT + 4}" fill="${c.axis}" font-size="14" font-weight="800">dB</text>`;
    out += `<text x="${ox - 14}" y="${oy + 16}" fill="${c.axis}" font-size="14" font-weight="900">O</text>`;

    for (let gx = 10; gx <= 60; gx += 10) {
      out += `<line x1="${px(gx)}" y1="${oy - 4}" x2="${px(gx)}" y2="${oy + 4}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${px(gx)}" y="${oy + 17}" text-anchor="middle" fill="${c.muted}" font-size="11.5" font-weight="700">${gx}</text>`;
    }
    for (let gy = 15; gy <= 75; gy += 15) {
      out += `<line x1="${ox - 4}" y1="${py(gy)}" x2="${ox + 4}" y2="${py(gy)}" stroke="${c.axis}" stroke-width="1.4"/>`;
      out += `<text x="${ox - 8}" y="${py(gy) + 4}" text-anchor="end" fill="${c.muted}" font-size="11.5" font-weight="700">${gy}</text>`;
    }

    let d = "";
    for (let i = 1; i <= 200; i++) {
      const nv = 1 + (i / 200) * 63;
      const yv = 60 + 10 * Math.log10(nv);
      d += (d ? " L " : "M ") + px(nv).toFixed(1) + " " + py(yv).toFixed(1);
    }
    out += `<path d="${d}" fill="none" stroke="${c.curve}" stroke-width="3.2"/>`;
    out += `<line x1="${px(0)}" y1="${py(75)}" x2="${px(66)}" y2="${py(75)}" stroke="${c.rose}" stroke-width="2" stroke-dasharray="6 4"/>`;
    out += `<text x="${px(42)}" y="${py(75) + 16}" fill="${c.rose}" font-size="12" font-weight="900">Yalıtım Eşiği: 75 dB</text>`;

    const L = 60 + 10 * Math.log10(st.N);
    const exact = Math.abs(Math.log10(st.N) - Math.round(Math.log10(st.N))) < 1e-6;
    const eq = exact ? "=" : "≈";
    const cx = px(st.N), cy = py(L);
    out += `<line x1="${cx}" y1="${oy}" x2="${cx}" y2="${cy}" stroke="${c.ok}" stroke-width="2" stroke-dasharray="5 4"/>`;
    out += `<line x1="${ox}" y1="${cy}" x2="${cx}" y2="${cy}" stroke="${c.ok}" stroke-width="2" stroke-dasharray="5 4"/>`;
    out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${L > 75 ? c.rose : c.ok}" stroke="#fff" stroke-width="2"/>`;
    out += `<rect x="${Math.min(cx + 10, 420)}" y="${Math.max(cy - 34, 24)}" width="192" height="28" rx="8" fill="${c.card}" stroke="${L > 75 ? c.rose : c.ok}" stroke-width="1.5"/>`;
    out += `<text x="${Math.min(cx + 18, 428)}" y="${Math.max(cy - 16, 42)}" fill="${c.ink}" font-size="12" font-weight="800">N = ${st.N}  →  L ${eq} ${fmt(L)} dB</text>`;
    svg.innerHTML = out;

    formulaLive.innerHTML = `\\(\\mathrm{L}(${st.N}) = 60 + 10 \\cdot \\mathrm{log}_{10}(${st.N}) ${eq} ${fmt(L)}\\ \\mathrm{dB}\\)`;
    typeset(formulaLive);

    ctrlStrip.innerHTML = `
      <div class="ctrl-group">
        <span class="ctrl-label">Makine Sayısı N:</span>
        <input type="range" id="rN" min="1" max="64" step="1" value="${st.N}">
        <span class="ctrl-val">${st.N}</span>
      </div>
      <div class="ctrl-group">
        ${BUGS.map((b, i) => `<button type="button" class="chip-btn ${st.bugIdx === i ? "active" : ""}" data-bi="${i}">Hata ${i + 1} ${st.bugFixed[i] ? "✓" : ""}</button>`).join("")}
      </div>
    `;
    document.getElementById("rN").oninput = e => { st.N = Number(e.target.value); draw(); };
    document.querySelectorAll("[data-bi]").forEach(b => b.onclick = () => { clkSfx(); st.bugIdx = Number(b.dataset.bi); draw(); renderPanel(); });
  }

  function renderPanel() {
    const bug = BUGS[st.bugIdx];
    taskHost.innerHTML = `
      <h2 class="task-title">1. Akustik Sayısal Hesap</h2>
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
      <div id="fbNum"></div>

      <h2 class="task-title" style="margin-top:4px;">2. ${bug.title}</h2>
      <div class="opt-list">
        ${bug.steps.map((s, idx) => `<button type="button" class="opt-btn ${st.bugFixed[st.bugIdx] && idx === bug.wrong ? "correct" : ""}" data-st="${idx}">${s}</button>`).join("")}
      </div>
      <div id="fbBug">${st.bugFb[st.bugIdx]}</div>
    `;

    QS.forEach((q, i) => {
      const inp = document.getElementById("inp" + i);
      const check = () => {
        st.qVals[i] = inp.value.trim();
        const num = Number(st.qVals[i].replace(",", "."));
        if (st.qVals[i] !== "" && Number.isFinite(num) && Math.abs(num - q.ans) < 1e-6) {
          okSfx(); st.qState[i] = "ok"; renderPanel();
        } else {
          errSfx(); st.qState[i] = "err";
          document.getElementById("row" + i).className = "num-row err";
          document.getElementById("fbNum").innerHTML = `<div class="feedback-box err">Sürgüyü hareket ettirip 75 dB eşiğine göre kontrol ediniz.</div>`;
        }
      };
      document.querySelector(`[data-chk="${i}"]`).onclick = check;
      inp.onkeydown = e => { if (e.key === "Enter") check(); };
    });

    document.querySelectorAll("[data-st]").forEach(btn => {
      btn.onclick = () => {
        if (Number(btn.dataset.st) === bug.wrong) {
          okSfx(); st.bugFixed[st.bugIdx] = true;
          st.bugFb[st.bugIdx] = `<div class="feedback-box ok">${bug.why}</div>`;
          draw(); renderPanel();
        } else {
          errSfx(); btn.classList.add("wrong");
          document.getElementById("fbBug").innerHTML = `<div class="feedback-box err">Bu adım doğru; hatalı olan diğer adımı seçiniz.</div>`;
        }
      };
    });
  }

  document.getElementById("btnReset").onclick = () => { clkSfx(); st.N = 10; draw(); };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const okNum = st.qState.filter(x => x === "ok").length;
    const okBug = st.bugFixed.filter(Boolean).length;
    document.getElementById("doneText").textContent = `${okNum} / 2 sayısal soru ve ${okBug} / 2 hata avı tamamlandı.`;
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
