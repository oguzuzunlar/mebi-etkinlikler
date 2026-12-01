(function () {
  "use strict";
  const st = {
    step: 0, sound: true, theme: "day",
    scale: "ph", k: 4,
    qVals: ["", "", ""], qState: ["", "", ""],
    decOk: false,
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

  const SC = {
    ph: { name: "pH", min: 1, max: 14, out: k => k + " pH", tex: k => `\\(\\mathrm{pH} = -\\mathrm{log}_{10}(10^{-${k}}) = ${k}\\)` },
    db: { name: "Desibel", min: 1, max: 12, out: k => (k * 10) + " dB", tex: k => `\\(\\mathrm{L} = 10 \\cdot \\mathrm{log}_{10}(10^{${k}}) = ${k * 10}\\ \\mathrm{dB}\\)` },
    ri: { name: "Richter", min: 1, max: 9, out: "M = " + 0, tex: k => `\\(\\mathrm{M} = \\mathrm{log}_{10}(10^{${k}}) = ${k}\\)` }
  };

  const QS = [
    { label: "Derişim \\(10^{-4}\\) ise pH =", ans: 4 },
    { label: "Yoğunluk \\(10^{6}\\) ise L (dB) =", ans: 60 },
    { label: "Deprem 5'ten 7'ye çıkarsa genlik kaç kat olur?", ans: 100 }
  ];

  function drawScene() {
    const n = st.theme === "night";
    const c = {
      card: n ? "#122e31" : "#ffffff", grid: n ? "#22464a" : "#d8ece6",
      p1: n ? "#34d399" : "#059669", p2: n ? "#38bdf8" : "#0284c7",
      amb: n ? "#fbbf24" : "#d97706", rose: n ? "#fb7185" : "#e11d48",
      ink: n ? "#ebfff9" : "#0f2922", muted: n ? "#9fd1c7" : "#3c5f56"
    };

    let out = "";
    if (st.step === 0) {
      const s = SC[st.scale];
      const k = Math.max(s.min, Math.min(s.max, st.k));
      st.k = k;
      const pct = (k - s.min) / (s.max - s.min);
      const valText = st.scale === "ri" ? "M = " + k : s.out(k);
      out += `<rect x="26" y="26" width="588" height="82" rx="16" fill="${c.card}" stroke="${c.p1}" stroke-width="2"/>`;
      out += `<text x="46" y="58" fill="${c.p1}" font-size="16" font-weight="900">${s.name} Ölçeği</text>`;
      out += `<text x="46" y="84" fill="${c.muted}" font-size="13.5" font-weight="800">Kuvvet adımı 1 artınca girdi 10 kat değişir</text>`;
      out += `<rect x="462" y="42" width="134" height="48" rx="12" fill="${c.p1}"/>`;
      out += `<text x="529" y="72" text-anchor="middle" fill="#fff" font-size="18" font-weight="900">${valText}</text>`;

      out += `<rect x="34" y="168" width="572" height="32" rx="16" fill="${c.grid}"/>`;
      const w = Math.max(24, pct * 572);
      out += `<rect x="34" y="168" width="${w}" height="32" rx="16" fill="${c.p1}"/>`;
      out += `<circle cx="${34 + w}" cy="184" r="12" fill="${c.amb}" stroke="#fff" stroke-width="2.5"/>`;

      for (let i = s.min; i <= s.max; i++) {
        const x = 34 + ((i - s.min) / (s.max - s.min)) * 572;
        out += `<line x1="${x}" y1="206" x2="${x}" y2="214" stroke="${c.ink}" stroke-width="1.5"/>`;
        if (s.max - s.min <= 9 || i % 2 === 1 || i === s.max) {
          out += `<text x="${x}" y="232" text-anchor="middle" fill="${c.muted}" font-size="12" font-weight="800">${st.scale === "db" ? i * 10 : i}</text>`;
        }
      }

      out += `<rect x="26" y="274" width="588" height="106" rx="14" fill="${c.card}" stroke="${c.grid}" stroke-width="1.6"/>`;
      out += `<text x="320" y="314" text-anchor="middle" fill="${c.p2}" font-size="15" font-weight="900">10 kat çarpımsal değişim  →  Sabit toplamsal adım</text>`;
      out += `<text x="320" y="348" text-anchor="middle" fill="${c.ink}" font-size="14" font-weight="800">pH: +1 birim   |   Desibel: +10 dB   |   Richter: +1 birim</text>`;

      formulaLive.innerHTML = s.tex(k);
      typeset(formulaLive);

      ctrlStrip.innerHTML = `
        <div class="ctrl-group">
          <button type="button" class="chip-btn ${st.scale === "ph" ? "active" : ""}" data-sc="ph">pH</button>
          <button type="button" class="chip-btn ${st.scale === "db" ? "active" : ""}" data-sc="db">Desibel</button>
          <button type="button" class="chip-btn ${st.scale === "ri" ? "active" : ""}" data-sc="ri">Richter</button>
        </div>
        <div class="ctrl-group">
          <span class="ctrl-label">Adım:</span>
          <input type="range" id="kRange" min="${s.min}" max="${s.max}" step="1" value="${k}">
          <span class="ctrl-val">${k}</span>
        </div>
      `;
      document.querySelectorAll("[data-sc]").forEach(b => b.onclick = () => {
        clkSfx(); st.scale = b.dataset.sc; st.k = Math.min(SC[st.scale].max, Math.max(SC[st.scale].min, 4)); drawScene();
      });
      document.getElementById("kRange").oninput = e => { st.k = Number(e.target.value); drawScene(); };
    } else {
      const vals = [1, 10, 1000, 100000, 10000000];
      const lbls = ["1", "10", "10³", "10⁵", "10⁷"];
      out += `<rect x="24" y="28" width="592" height="164" rx="14" fill="${c.card}" stroke="${c.rose}" stroke-width="1.6"/>`;
      out += `<text x="42" y="58" fill="${c.rose}" font-size="14.5" font-weight="900">Doğrusal Cetvel: Değerler sol uca sıkışır</text>`;
      out += `<line x1="56" y1="126" x2="584" y2="126" stroke="${c.ink}" stroke-width="2.4"/>`;
      vals.forEach((v, i) => {
        const x = 56 + (v / 10000000) * 528;
        out += `<circle cx="${x}" cy="126" r="6.5" fill="${c.rose}"/>`;
        if (i === 4) out += `<text x="${x - 6}" y="154" text-anchor="end" fill="${c.ink}" font-size="12.5" font-weight="800">10⁷</text>`;
      });
      out += `<text x="64" y="102" fill="${c.muted}" font-size="12" font-weight="800">1, 10, 10³, 10⁵ üst üste biner</text>`;

      out += `<rect x="24" y="216" width="592" height="170" rx="14" fill="${c.card}" stroke="${c.p1}" stroke-width="1.8"/>`;
      out += `<text x="42" y="246" fill="${c.p1}" font-size="14.5" font-weight="900">Logaritmik Cetvel: Her mertebe net ayrılır</text>`;
      out += `<line x1="56" y1="316" x2="584" y2="316" stroke="${c.ink}" stroke-width="2.4"/>`;
      vals.forEach((v, i) => {
        const lv = Math.log10(v);
        const x = 56 + (lv / 7) * 528;
        out += `<circle cx="${x}" cy="316" r="7" fill="${c.p1}" stroke="#fff" stroke-width="2"/>`;
        out += `<text x="${x}" y="294" text-anchor="middle" fill="${c.ink}" font-size="12.5" font-weight="800">${lbls[i]}</text>`;
        out += `<text x="${x}" y="346" text-anchor="middle" fill="${c.p2}" font-size="12" font-weight="800">log = ${lv}</text>`;
      });

      formulaLive.innerHTML = `\\(\\mathrm{log}_{10}(10^{7}) = 7\\)`;
      typeset(formulaLive);
      ctrlStrip.innerHTML = `<span class="ctrl-label">Geniş aralıklı verilerde iki cetveli karşılaştırıp sağdan doğru seçimi yapınız.</span>`;
    }
    svg.innerHTML = out;
  }

  function renderTask() {
    if (st.step === 0) {
      taskHost.innerHTML = `
        <h2 class="task-title">1. Ölçek Değerlerini Hesapla</h2>
        <p class="task-desc">Üstteki sürgüden yararlanıp sayısal sonuçları giriniz.</p>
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
        <div id="fb1"></div>
      `;
      typeset(taskHost);
      QS.forEach((q, i) => {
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
            document.getElementById("fb1").innerHTML = `<div class="feedback-box err">Soldaki ölçek göstergesinden kontrol edip tekrar deneyiniz.</div>`;
          }
        };
        document.querySelector(`[data-chk="${i}"]`).onclick = check;
        inp.onkeydown = e => { if (e.key === "Enter") check(); };
      });
    } else {
      const opts = [
        { text: "Milyon kat değişen ses ve deprem verilerinde logaritmik cetvel daha kullanışlıdır.", ok: true },
        { text: "Milyon kat değişen verilerde doğrusal cetvel her basamağı ayrı gösterir.", ok: false }
      ];
      taskHost.innerHTML = `
        <h2 class="task-title">2. Hangi Cetvel Daha Kullanışlı?</h2>
        <p class="task-desc">İki cetveli inceleyip doğru yargıyı seçiniz.</p>
        <div class="opt-list">
          ${opts.map((o, i) => `<button type="button" class="opt-btn ${st.decOk && o.ok ? "correct" : ""}" data-o="${i}">${o.text}</button>`).join("")}
        </div>
        <div id="fb2">${st.decOk ? `<div class="feedback-box ok">Doğru karar. Logaritmik cetvel çok geniş aralıklı verileri okunaklı kılar.</div>` : ""}</div>
      `;
      document.querySelectorAll("[data-o]").forEach(btn => {
        btn.onclick = () => {
          const o = opts[Number(btn.dataset.o)];
          if (o.ok) { okSfx(); st.decOk = true; st.done[1] = true; renderAll(); }
          else { errSfx(); btn.classList.add("wrong"); }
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
