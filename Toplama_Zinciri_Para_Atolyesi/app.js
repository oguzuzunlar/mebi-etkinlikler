(function () {
  "use strict";

  const PAY_PRESETS = [
    { id: "p23", label: "23 TL (4 yuvaya dene)", target: 23, slots: 4, coins: [1, 2, 4, 8], note: "Menzil 32 TL yetiyor ama 4 banknotla 23 TL ödeyebilir misin? Kendin dene!" },
    { id: "p24", label: "24 TL (4 yuvaya dene)", target: 24, slots: 4, coins: [1, 2, 4, 8], note: "24 TL, 23 TL'den büyük ama sadece 3 banknotla (8+8+8) ödenebilir." },
    { id: "p15", label: "15 TL (4 yuvaya dene)", target: 15, slots: 4, coins: [1, 2, 4], note: "1, 2, 4 TL ile 4 yuvaya 15 TL sığar mı? Dene ve gör!" },
    { id: "p27", label: "27 TL (6 yuva — tek sayı)", target: 27, slots: 6, coins: [1, 2, 4], note: "27 tek olduğu için 3 hamlede son katlama yasak, torba 8 yerine 6 yuvaya düştü!" }
  ];

  const MERGE_PRESETS = [
    { id: "m16", label: "16 TL (1,2,3,6 · 2 hamle)", target: 16, moves: 2, start: [1, 2, 3, 6], hint: "İpucu: 16 için 4 parça lazım → son hamle katlama olmalı (8 + 8 = 16). Önce 8 TL üret!" },
    { id: "m24", label: "24 TL (1,2,4,8 · 2 hamle)", target: 24, moves: 2, start: [1, 2, 4, 8], hint: "İpucu: 8 + 8 = 16 yapıp sonra 16 + 8 = 24 ile 2 hamlede ulaşabilirsin." },
    { id: "m15", label: "15 TL (1,2,4 · 3 hamle)", target: 15, moves: 3, start: [1, 2, 4], hint: "İpucu: 2 hamlede imkânsızdı ama 3 hamlede 4+1=5, 5+5=10, 10+5=15 çalışır!" },
    { id: "m27", label: "27 TL (1,2,3 · 4 hamle)", target: 27, moves: 4, start: [1, 2, 3], hint: "İpucu: 3→6→12→24→27 yolunu paraları katlayarak kur!" }
  ];

  const st = {
    mode: "pay",
    sound: true,
    theme: "day",
    // Mod 1: Bozuk Para Masası
    payIdx: 0,
    tray: [],
    // Mod 2: Paraları Birleştir
    mergeIdx: 0,
    items: [], // { val, parts, expr, isNew }
    selected: [], // indices in items (max 2, same index allowed!)
    steps: [],
    movesLeft: 2,
    mergeMsg: ""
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
      g.gain.setValueAtTime(0.055, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.1));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.1));
    } catch (e) {}
  }
  const okSfx = () => { beep(523, 0.1, "triangle"); setTimeout(() => beep(659, 0.15, "triangle"), 85); };
  const errSfx = () => beep(220, 0.16, "sawtooth");
  const clkSfx = () => beep(450, 0.05, "sine");

  function initMerge(idx) {
    st.mergeIdx = idx;
    const p = MERGE_PRESETS[idx];
    st.items = p.start.map(v => ({ val: v, parts: 1, expr: `${v}`, isNew: false }));
    st.selected = [];
    st.steps = [];
    st.movesLeft = p.moves;
    st.mergeMsg = "";
  }

  function minCoinsCount(target, coins) {
    const dp = new Array(target + 1).fill(Infinity);
    dp[0] = 0;
    for (const c of coins) {
      for (let v = c; v <= target; v++) {
        if (dp[v - c] + 1 < dp[v]) dp[v] = dp[v - c] + 1;
      }
    }
    return dp[target];
  }

  const host = document.getElementById("mainHost");

  function renderPayMode() {
    const p = PAY_PRESETS[st.payIdx];
    const sum = st.tray.reduce((a, b) => a + b, 0);
    const maxCoin = Math.max(...p.coins);
    const menzil = maxCoin * p.slots;
    const minNeed = minCoinsCount(p.target, p.coins);
    const pct = Math.min(100, (sum / p.target) * 100);

    let statusCls = "info", statusText = `Kasadan banknotlara tıklayıp ${p.slots} yuvaya yerleştirerek tam ${p.target} TL yapmaya çalışınız.`;
    if (sum === p.target) {
      statusCls = "ok";
      statusText = `TEBRİKLER! ${st.tray.length} banknotla (${st.tray.join(" + ")}) tam ${p.target} TL ödediniz. Torbaya sığdı!`;
    } else if (sum > p.target) {
      statusCls = "err";
      statusText = `${sum} TL hedefi ${sum - p.target} TL aştı! Yuvalardaki bir banknota tıklayarak çıkarabilirsiniz.`;
    } else if (st.tray.length === p.slots) {
      statusCls = "warn";
      statusText = `Tüm ${p.slots} yuva doldu ama toplam ${sum} TL (${p.target - sum} TL eksik). ${minNeed > p.slots ? `Aslında ${p.target} TL için en az ${minNeed} banknot gerekir — ${p.slots} yuvaya sığması imkânsız!` : "Farklı banknot kombinasyonu deneyiniz!"}`;
    }

    host.innerHTML = `
      <section class="card">
        <div class="preset-row">
          ${PAY_PRESETS.map((pr, i) => `<button type="button" class="chip-btn ${i === st.payIdx ? "active" : ""}" data-pi="${i}">${pr.label}</button>`).join("")}
        </div>

        <div class="goal-banner">
          <div>
            <div class="goal-big">Hedef: ${p.target} TL</div>
            <div class="goal-sub">Menzil = ${p.slots} yuva × ${maxCoin} TL = ${menzil} TL</div>
          </div>
          <div class="goal-big">${sum} / ${p.target} TL</div>
        </div>

        <div class="meter-wrap">
          <div class="meter-head"><span>Torbadaki Toplam Tutar</span><span>Kullanılan Yuva: ${st.tray.length} / ${p.slots}</span></div>
          <div class="meter-track"><div class="meter-fill ${sum > p.target ? "over" : ""}" style="width:${pct.toFixed(1)}%"></div></div>
        </div>

        <div class="slot-row">
          ${Array.from({ length: p.slots }, (_, i) => {
            const v = st.tray[i];
            return v !== undefined
              ? `<button type="button" class="pay-slot filled" data-rm="${i}" title="Çıkarmak için tıklayınız"><span class="slot-lbl">Yuva ${i + 1}</span><span class="slot-amt">${v} TL</span></button>`
              : `<div class="pay-slot"><span class="slot-lbl">Yuva ${i + 1}</span><span class="slot-amt">Boş</span></div>`;
          }).join("")}
        </div>

        <div class="status-box ${statusCls}">${statusText}</div>
      </section>

      <aside class="card">
        <h2 style="margin:0;font-size:1.05rem;">Para Kasası (Sınırsız Banknot)</h2>
        <p style="margin:0;font-size:0.88rem;color:var(--muted);">${p.note}</p>
        <div class="bill-tray">
          ${p.coins.map(c => `
            <button type="button" class="money-card" data-add="${c}">
              <span class="money-val">${c} TL</span>
              <span class="money-parts">● 1 başlangıç parası</span>
            </button>
          `).join("")}
        </div>

        <div class="status-box info">
          <strong>Matematiksel Gerçek:</strong> Bu kasayla ${p.target} TL ödemek için en az <strong>${minNeed} banknot</strong> gerekir.
          ${minNeed > p.slots ? `Torbada ${p.slots} yuva olduğu için <strong>sığmaz → dal elenir!</strong>` : `Torbada ${p.slots} yuva olduğu için <strong>sığabilir!</strong>`}
        </div>

        <div class="action-row">
          <button type="button" class="btn-secondary" id="btnClearTray">Torbayı Boşalt</button>
        </div>
      </aside>
    `;

    document.querySelectorAll("[data-pi]").forEach(b => b.onclick = () => {
      clkSfx(); st.payIdx = Number(b.dataset.pi); st.tray = []; render();
    });
    document.querySelectorAll("[data-add]").forEach(b => b.onclick = () => {
      if (st.tray.length >= p.slots) { errSfx(); return; }
      st.tray.push(Number(b.dataset.add));
      const ns = st.tray.reduce((a, x) => a + x, 0);
      if (ns === p.target) okSfx();
      else if (ns > p.target) errSfx();
      else clkSfx();
      render();
    });
    document.querySelectorAll("[data-rm]").forEach(b => b.onclick = () => {
      clkSfx(); st.tray.splice(Number(b.dataset.rm), 1); render();
    });
    document.getElementById("btnClearTray").onclick = () => { clkSfx(); st.tray = []; render(); };
  }

  function renderMergeMode() {
    const p = MERGE_PRESETS[st.mergeIdx];
    const hasWon = st.items.some(it => it.val === p.target);
    const maxVal = Math.max(...st.items.map(it => it.val));
    const menzil = maxVal * Math.pow(2, st.movesLeft);

    let msgCls = "info", msg = st.mergeMsg || "Masadan 2 banknot seçip birleştiriniz. Aynı banknota iki kez tıklayarak KATLAMA yapabilirsiniz!";
    if (hasWon) {
      msgCls = "ok";
      const winItem = st.items.find(it => it.val === p.target);
      msg = `BAŞARDINIZ! ${p.target} TL paketine ulaştınız (${winItem.parts} başlangıç parası birleşti: ${winItem.expr}).`;
    } else if (st.movesLeft === 0) {
      msgCls = "err";
      msg = `Hamle hakkınız bitti! En büyük paket ${maxVal} TL oldu, hedef ${p.target} TL idi. Sıfırlayıp farklı bir ilk hamle deneyiniz.`;
    } else if (menzil < p.target) {
      msgCls = "warn";
      msg = `Menzil uyarısı: Kalan ${st.movesLeft} hamlede en fazla ${menzil} TL'ye çıkılabilir, hedef ${p.target} TL'ye artık ulaşılamaz.`;
    }

    host.innerHTML = `
      <section class="card">
        <div class="preset-row">
          ${MERGE_PRESETS.map((pr, i) => `<button type="button" class="chip-btn ${i === st.mergeIdx ? "active" : ""}" data-mi="${i}">${pr.label}</button>`).join("")}
        </div>

        <div class="goal-banner">
          <div>
            <div class="goal-big">Hedef: ${p.target} TL</div>
            <div class="goal-sub">Güncel Menzil: ${menzil} TL | Kalan Kapasite: ${Math.pow(2, st.movesLeft)} parça</div>
          </div>
          <div class="goal-big">Kalan Hamle: ${st.movesLeft}</div>
        </div>

        <div class="bill-tray">
          ${st.items.map((it, idx) => {
            const countSel = st.selected.filter(x => x === idx).length;
            return `
              <button type="button" class="money-card ${it.isNew ? "new-pack" : ""} ${countSel > 0 ? "selected" : ""}" data-pick="${idx}" ${hasWon || st.movesLeft === 0 ? "disabled" : ""}>
                <span class="money-val">${it.val} TL ${countSel === 2 ? "×2" : countSel === 1 ? "✓" : ""}</span>
                <span class="money-parts">${"●".repeat(Math.min(6, it.parts))} ${it.parts} parça</span>
                ${it.isNew ? `<span class="money-formula">${it.expr}</span>` : ""}
              </button>
            `;
          }).join("")}
        </div>

        <div class="status-box ${msgCls}">${msg}</div>

        <div class="action-row">
          <button type="button" class="btn-primary" id="btnCombine" ${st.selected.length !== 2 || hasWon || st.movesLeft === 0 ? "disabled" : ""}>
            ${st.selected.length === 2 ? `${st.items[st.selected[0]].val} TL + ${st.items[st.selected[1]].val} TL Birleştir${st.selected[0] === st.selected[1] ? " (Katlama!)" : ""}` : "2 Banknot Seçiniz"}
          </button>
          <button type="button" class="btn-secondary" id="btnCancelSel" ${st.selected.length === 0 ? "disabled" : ""}>Seçimi Temizle</button>
          <button type="button" class="btn-secondary" id="btnResetMerge">Baştan Başla</button>
        </div>
      </section>

      <aside class="card">
        <h2 style="margin:0;font-size:1.05rem;">Hamle Geçmişi (Parça Birleşimi)</h2>
        <p style="margin:0;font-size:0.86rem;color:var(--muted);">${p.hint}</p>
        <div class="history-list">
          ${st.steps.length === 0
            ? `<div class="hist-row"><span>Henüz hamle yapılmadı.</span><span>0 / ${p.moves}</span></div>`
            : st.steps.map((s, i) => `<div class="hist-row"><span>${i + 1}. Hamle: ${s.text}</span><span>${s.tag}</span></div>`).join("")}
        </div>
      </aside>
    `;

    document.querySelectorAll("[data-mi]").forEach(b => b.onclick = () => {
      clkSfx(); initMerge(Number(b.dataset.mi)); render();
    });
    document.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => {
      if (st.selected.length >= 2) st.selected = [];
      st.selected.push(Number(b.dataset.pick));
      clkSfx();
      render();
    });
    document.getElementById("btnCancelSel").onclick = () => { clkSfx(); st.selected = []; render(); };
    document.getElementById("btnResetMerge").onclick = () => { clkSfx(); initMerge(st.mergeIdx); render(); };
    document.getElementById("btnCombine").onclick = () => {
      if (st.selected.length !== 2 || st.movesLeft <= 0) return;
      const a = st.items[st.selected[0]], b = st.items[st.selected[1]];
      const nv = a.val + b.val;
      const np = a.parts + b.parts;
      const isDouble = st.selected[0] === st.selected[1];
      if (st.items.some(it => it.val === nv)) {
        errSfx();
        st.mergeMsg = `${nv} TL zaten masada var! Daha büyük yeni bir tutar üretiniz.`;
        st.selected = [];
        render();
        return;
      }
      st.items.push({ val: nv, parts: np, expr: `${a.expr}+${b.expr}`, isNew: true });
      st.movesLeft--;
      st.steps.push({
        text: `${a.val} + ${b.val} = ${nv} TL (${np} parça)`,
        tag: isDouble ? "Katlama" : "Farklı Toplam"
      });
      st.selected = [];
      st.mergeMsg = "";
      if (nv === p.target) okSfx();
      else clkSfx();
      render();
    };
  }

  function render() {
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === st.mode));
    if (st.mode === "pay") renderPayMode();
    else renderMergeMode();
  }

  document.querySelectorAll(".mode-btn").forEach(b => b.onclick = () => {
    clkSfx(); st.mode = b.dataset.mode; render();
  });
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };
  document.getElementById("btnTheme").onclick = e => {
    st.theme = st.theme === "day" ? "night" : "day";
    document.documentElement.setAttribute("data-theme", st.theme);
    e.target.textContent = st.theme === "day" ? "🌙" : "☀";
  };
  document.getElementById("btnFs").onclick = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
    else document.exitFullscreen && document.exitFullscreen();
  };

  initMerge(0);
  render();
})();
