(function () {
  "use strict";
  const st = {
    step: 0, sound: true, theme: "day",
    qVals: ["", "", "", ""], qState: ["", "", "", ""],
    cState: ["", "", "", ""], cMsg: "",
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

  const QS = [
    { exp: "2⁵ = 32", tex: "\\(\\mathrm{log}_{2}(32) = \\)", ans: 5 },
    { exp: "10³ = 1000", tex: "\\(\\mathrm{log}_{10}(1000) = \\)", ans: 3 },
    { exp: "(1/2)³ = 1/8", tex: "\\(\\mathrm{log}_{1/2}(\\tfrac{1}{8}) = \\)", ans: 3 },
    { exp: "5⁻² = 1/25", tex: "\\(\\mathrm{log}_{5}(\\tfrac{1}{25}) = \\)", ans: -2 }
  ];

  const CARDS = [
    { tex: "\\(\\mathrm{log}_{3}(27)\\)", valid: true, why: "Taban 3 > 0, 3 ≠ 1 ve girdi 27 > 0 olduğu için tanımlıdır." },
    { tex: "\\(\\mathrm{log}_{2}(-4)\\)", valid: false, why: "Logaritmanın girdisi pozitif olmalıdır; −4 ≤ 0 olduğu için tanımsızdır." },
    { tex: "\\(\\mathrm{log}_{1}(9)\\)", valid: false, why: "Taban 1 olamaz; 1ˣ her zaman 1 verir." },
    { tex: "\\(\\mathrm{log}_{2}(0)\\)", valid: false, why: "Hiçbir gerçek üs için 2ˣ = 0 olmaz; tanımsızdır." }
  ];

  function drawScene() {
    const n = st.theme === "night";
    const c = {
      card: n ? "#251a45" : "#ffffff", border: n ? "#433273" : "#d8cef0",
      p1: n ? "#a78bfa" : "#6d28d9", p2: n ? "#f472b6" : "#db2777",
      ok: n ? "#4ade80" : "#047857", ink: n ? "#f5f0ff" : "#22163b", muted: n ? "#c2b2e0" : "#5a4b78"
    };

    let out = "";
    out += `<rect x="26" y="24" width="588" height="104" rx="16" fill="${c.card}" stroke="${c.p1}" stroke-width="2"/>`;
    out += `<text x="320" y="58" text-anchor="middle" fill="${c.p1}" font-size="16" font-weight="900">Üstel  ⟺  Logaritmik Dönüşüm Kuralı</text>`;
    out += `<text x="320" y="92" text-anchor="middle" fill="${c.ink}" font-size="18" font-weight="900">aˣ = y    ⟺    logₐ(y) = x</text>`;
    out += `<text x="320" y="116" text-anchor="middle" fill="${c.muted}" font-size="12.5" font-weight="800">Koşullar:  a > 0 ,   a ≠ 1   ve   y > 0</text>`;

    if (st.step === 0) {
      QS.forEach((q, i) => {
        const y = 152 + i * 60;
        const ok = st.qState[i] === "ok";
        out += `<rect x="44" y="${y}" width="552" height="46" rx="12" fill="${c.card}" stroke="${ok ? c.ok : c.border}" stroke-width="1.8"/>`;
        out += `<text x="66" y="${y + 28}" fill="${c.p1}" font-size="15" font-weight="800">${q.exp}</text>`;
        out += `<text x="320" y="${y + 28}" text-anchor="middle" fill="${c.p2}" font-size="15" font-weight="900">⟺</text>`;
        out += `<text x="572" y="${y + 28}" text-anchor="end" fill="${ok ? c.ok : c.muted}" font-size="15" font-weight="900">${ok ? "✓  Sonuç = " + (q.ans < 0 ? "−" + Math.abs(q.ans) : q.ans) : "Sayısal cevap bekleniyor"}</text>`;
      });
    } else {
      CARDS.forEach((cd, i) => {
        const y = 152 + i * 60;
        const ok = st.cState[i] === "ok";
        out += `<rect x="44" y="${y}" width="552" height="46" rx="12" fill="${c.card}" stroke="${ok ? c.ok : c.border}" stroke-width="1.8"/>`;
        out += `<text x="66" y="${y + 28}" fill="${ok ? c.ok : c.muted}" font-size="14" font-weight="800">${ok ? "✓  " + cd.why : "Kart " + (i + 1) + " — Taban ve girdi koşulunu kontrol ediniz."}</text>`;
      });
    }
    svg.innerHTML = out;
    formulaLive.innerHTML = `\\(\\mathrm{a} > 0,\\ \\mathrm{a} \\neq 1,\\ \\mathrm{y} > 0\\)`;
    typeset(formulaLive);
    ctrlStrip.innerHTML = `<span class="ctrl-label">${st.step === 0 ? "Sayısal değeri klavyeden yazıp Enter tuşuna basabilirsiniz." : "Her ifade için Tanımlı veya Tanımsız seçiniz."}</span>`;
  }

  function renderTask() {
    if (st.step === 0) {
      taskHost.innerHTML = `
        <h2 class="task-title">1. Logaritmik Değerleri Hesapla</h2>
        <p class="task-desc">Üstel karşılıkları kullanarak sayısal değerleri yazınız.</p>
        <div class="num-q-list">
          ${QS.map((q, i) => `
            <div class="num-row ${st.qState[i]}" id="row${i}">
              <span class="num-prompt">${q.tex}</span>
              <div class="num-input-wrap">
                <input type="text" inputmode="decimal" class="num-input" id="inp${i}" value="${st.qVals[i]}" aria-label="Cevap ${i + 1}" placeholder="?">
                <button type="button" class="check-mini" data-chk="${i}">Kontrol</button>
              </div>
            </div>
          `).join("")}
        </div>
        <div id="fb1"></div>
      `;
      typeset(taskHost);
      QS.forEach((q, i) => {
        const inp = document.getElementById("inp" + i);
        const check = () => {
          st.qVals[i] = inp.value.trim();
          const num = Number(st.qVals[i].replace("−", "-").replace(",", "."));
          if (st.qVals[i] !== "" && Number.isFinite(num) && Math.abs(num - q.ans) < 1e-6) {
            okSfx(); st.qState[i] = "ok";
            if (st.qState.every(s => s === "ok")) st.done[0] = true;
            renderAll();
          } else {
            errSfx(); st.qState[i] = "err";
            document.getElementById("row" + i).className = "num-row err";
            document.getElementById("fb1").innerHTML = `<div class="feedback-box err">Soldaki üstel eşitlikteki üssü tekrar kontrol ediniz.</div>`;
          }
        };
        document.querySelector(`[data-chk="${i}"]`).onclick = check;
        inp.onkeydown = e => { if (e.key === "Enter") check(); };
      });
    } else {
      taskHost.innerHTML = `
        <h2 class="task-title">2. Tanım Koşullarını Sına</h2>
        <p class="task-desc">Aşağıdaki ifadelerin gerçek sayı olup olmadığını seçiniz.</p>
        <div class="num-q-list">
          ${CARDS.map((cd, i) => `
            <div class="card-check ${st.cState[i]}">
              <span class="num-prompt">${cd.tex}</span>
              <div class="mini-btns">
                <button type="button" class="chip-btn" data-ci="${i}" data-v="1">Tanımlı</button>
                <button type="button" class="chip-btn" data-ci="${i}" data-v="0">Tanımsız</button>
              </div>
            </div>
          `).join("")}
        </div>
        <div id="fb2">${st.cMsg}</div>
      `;
      typeset(taskHost);
      document.querySelectorAll("[data-ci]").forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.ci), pick = btn.dataset.v === "1";
          if (pick === CARDS[i].valid) {
            okSfx(); st.cState[i] = "ok";
            st.cMsg = `<div class="feedback-box ok">${CARDS[i].why}</div>`;
            if (st.cState.every(s => s === "ok")) st.done[1] = true;
            renderAll();
          } else {
            errSfx(); st.cState[i] = "err";
            st.cMsg = `<div class="feedback-box err">Koşulu hatırlayınız: taban pozitif ve 1'den farklı, girdi pozitif olmalıdır.</div>`;
            renderAll();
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
