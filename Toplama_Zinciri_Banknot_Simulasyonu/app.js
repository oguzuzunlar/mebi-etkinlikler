(function () {
  "use strict";

  const ALL_COINS = [1, 2, 3, 4, 5, 6, 8, 10, 12];
  const PRESETS = {
    "23": { target: 23, moves: 2, doubles: 1, coins: [1, 2, 4, 8] },
    "24": { target: 24, moves: 2, doubles: 1, coins: [1, 2, 4, 8] },
    "16": { target: 16, moves: 2, doubles: 1, coins: [1, 2, 3, 6] },
    "27": { target: 27, moves: 3, doubles: 1, coins: [1, 2, 4] },
    "31": { target: 31, moves: 3, doubles: 0, coins: [1, 2, 4, 8] }
  };

  const st = {
    sound: true, theme: "day",
    target: 23, moves: 2, doubles: 1,
    coins: [1, 2, 4, 8],
    activePreset: "23"
  };

  let ac = null;
  function beep(f, d) {
    if (!st.sound) return;
    try {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.08));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.08));
    } catch (e) {}
  }

  function fib(k) {
    if (k <= 0) return 0;
    let a = 0, b = 1;
    for (let i = 2; i <= k; i++) { const t = a + b; a = b; b = t; }
    return b;
  }

  function capacity(r, d) {
    if (r <= 0) return 1;
    if (r === 1) return 2;
    const dd = Math.max(0, Math.min(r - 1, d));
    return Math.pow(2, dd) * fib(r + 2 - dd);
  }

  function minCoins(target, coins) {
    const dp = new Array(target + 1).fill(Infinity);
    const prev = new Array(target + 1).fill(-1);
    dp[0] = 0;
    const sorted = [...coins].sort((a, b) => b - a);
    for (let v = 1; v <= target; v++) {
      for (const c of sorted) {
        if (c <= v && dp[v - c] + 1 < dp[v]) {
          dp[v] = dp[v - c] + 1;
          prev[v] = c;
        }
      }
    }
    const list = [];
    let cur = target;
    while (cur > 0 && prev[cur] !== -1) {
      list.push(prev[cur]);
      cur -= prev[cur];
    }
    list.sort((a, b) => b - a);
    return list;
  }

  const els = {
    valMenzil: document.getElementById("valMenzil"),
    tagMenzil: document.getElementById("tagMenzil"),
    valCap: document.getElementById("valCap"),
    tagCap: document.getElementById("tagCap"),
    valNeed: document.getElementById("valNeed"),
    tagNeed: document.getElementById("tagNeed"),
    menzilRatio: document.getElementById("menzilRatio"),
    menzilBar: document.getElementById("menzilBar"),
    slotSummary: document.getElementById("slotSummary"),
    slotGrid: document.getElementById("slotGrid"),
    overflowWrap: document.getElementById("overflowWrap"),
    overflowRow: document.getElementById("overflowRow"),
    verdictCard: document.getElementById("verdictCard"),
    rngTarget: document.getElementById("rngTarget"),
    inpTarget: document.getElementById("inpTarget"),
    rngMoves: document.getElementById("rngMoves"),
    lblMoves: document.getElementById("lblMoves"),
    rngDouble: document.getElementById("rngDouble"),
    lblDouble: document.getElementById("lblDouble"),
    fibFormulaNote: document.getElementById("fibFormulaNote"),
    coinPicker: document.getElementById("coinPicker"),
    scriptText: document.getElementById("scriptText")
  };

  function render() {
    const maxD = Math.max(0, st.moves - 1);
    if (st.doubles > maxD) st.doubles = maxD;
    els.rngDouble.max = maxD;
    els.rngDouble.value = st.doubles;
    els.lblMoves.textContent = st.moves;
    els.lblDouble.textContent = st.doubles;
    els.rngTarget.value = Math.min(60, st.target);
    els.inpTarget.value = st.target;

    const fullCap = Math.pow(2, st.moves);
    const curCap = capacity(st.moves, st.doubles);
    const maxCoin = Math.max(...st.coins);
    const fullMenzil = maxCoin * fullCap;
    const curMenzil = maxCoin * curCap;
    const bills = minCoins(st.target, st.coins);
    const need = bills.length;

    // 1. Özet kutuları
    els.valMenzil.textContent = `${curMenzil} TL`;
    const menzilOk = st.target <= curMenzil;
    els.tagMenzil.textContent = menzilOk ? `Hedef (${st.target}) sığar` : `Hedef (${st.target}) aştı!`;
    els.tagMenzil.className = "sum-tag " + (menzilOk ? "ok" : "err");

    els.valCap.textContent = `${curCap} banknot`;
    els.tagCap.textContent = curCap < fullCap ? `Tam kapasite ${fullCap} idi` : `Tam kapasite (2^${st.moves})`;
    els.tagCap.className = "sum-tag " + (curCap < fullCap ? "warn" : "ok");

    els.valNeed.textContent = `${need} banknot`;
    const fits = need <= curCap;
    els.tagNeed.textContent = fits ? (need === curCap ? "Ucu ucuna sığdı!" : "Torbaya sığıyor") : `${need - curCap} banknot taştı!`;
    els.tagNeed.className = "sum-tag " + (fits ? (need === curCap ? "warn" : "ok") : "err");

    // 2. Menzil çubuğu
    els.menzilRatio.textContent = `Hedef ${st.target} TL / Menzil ${curMenzil} TL`;
    const pct = Math.min(100, (st.target / Math.max(1, curMenzil)) * 100);
    els.menzilBar.style.width = pct.toFixed(1) + "%";
    els.menzilBar.classList.toggle("over", !menzilOk);

    // 3. Banknot yuvaları (toplam fullCap yuva; curCap sonrası kilitli!)
    els.slotSummary.textContent = `Açık yuva: ${curCap} / ${fullCap}`;
    let slotsHtml = "";
    for (let i = 0; i < fullCap; i++) {
      if (i < curCap) {
        const bill = bills[i];
        if (bill !== undefined) {
          slotsHtml += `<div class="slot-item filled"><span class="slot-num">Yuva ${i + 1}</span><span class="slot-bill">${bill} TL</span></div>`;
        } else {
          slotsHtml += `<div class="slot-item"><span class="slot-num">Yuva ${i + 1}</span><span class="slot-bill">—</span></div>`;
        }
      } else {
        slotsHtml += `<div class="slot-item locked"><span class="slot-num">Kilitli</span><span class="slot-bill">×</span></div>`;
      }
    }
    els.slotGrid.innerHTML = slotsHtml;

    // Taşan banknotlar
    if (need > curCap) {
      els.overflowWrap.hidden = false;
      els.overflowRow.innerHTML = bills.slice(curCap).map(b => `<span class="overflow-bill">+ ${b} TL (Sığmadı!)</span>`).join("");
    } else {
      els.overflowWrap.hidden = true;
    }

    // Fibonacci formül notu
    const fIdx = st.moves + 2 - st.doubles;
    els.fibFormulaNote.textContent = st.moves === 1
      ? `1 hamlede kapasite = 2 banknot.`
      : `Kapasite = 2^${st.doubles} · F_${fIdx} = ${Math.pow(2, st.doubles)} · ${fib(fIdx)} = ${curCap} banknot.`;

    // Karar ve 30 saniyelik anlatım
    const isOdd = st.target % 2 === 1;
    let vClass = "ok", vMsg = "", script = "";

    if (!menzilOk) {
      vClass = "err";
      vMsg = `ELENDİ (Menzil): En büyük banknot ${maxCoin} TL ile ${curCap} yuvada en fazla ${curMenzil} TL yapılır; ${st.target} TL bu sınırı aşıyor.`;
      script = `Elimizdeki en büyük banknot ${maxCoin} TL. ${curCap} yuvanın hepsini ${maxCoin} TL ile doldursak bile ${curMenzil} TL eder. Hedef ${st.target} TL daha büyük olduğu için bu dal doğrudan kapanır.`;
    } else if (!fits) {
      vClass = "err";
      vMsg = `ELENDİ (Parça Sayısı): Menzil (${curMenzil} TL) hedefi geçiyor ama ${st.target} TL için en az ${need} banknot (${bills.join(" + ")}) lazım; torbada yalnız ${curCap} yuva var!`;
      script = `Menzil ${curMenzil} TL olduğu için ${st.target} TL ulaşılabilir görünür. Fakat ${st.target} TL'yi bozuk paralarla ödemek en az ${need} banknot ister. Kalan ${st.moves} hamlede torba en fazla ${curCap} banknot alabildiği için ${need - curCap} banknot dışarıda kalır ve dal elenir.`;
    } else if (need === fullCap && st.moves >= 2 && isOdd) {
      vClass = "err";
      vMsg = `ELENDİ (Tek Sayı + Katlama): ${need} banknot tam kapasiteye (${fullCap}) eşit; son hamle katlama olmak zorunda ama ${st.target} tek sayı olduğu için son hamlede katlama yapılamaz! Katlama sürgüsünü 1 azaltıp kilitlenen yuvaları görünüz.`;
      script = `${st.target} TL tam ${need} banknot istiyor, bu da ${st.moves} hamlenin tam kapasitesi. Tam kapasiteye çıkmak için son hamle katlama olmalı ama ${st.target} tek sayı. Katlama yapılamayınca kapasite düşer ve dal kapanır.`;
    } else if (need === curCap && curCap === fullCap && st.moves >= 2 && !isOdd) {
      vClass = "warn";
      vMsg = `ZORUNLU KATLAMA: ${st.target} TL tam ${curCap} yuvayı dolduruyor. Son hamle mutlaka katlama olmalı; bir önceki adımda hedef yarıya (${st.target / 2} TL) odaklanılır!`;
      script = `${st.target} TL için ${need} banknot gerekiyor ve torbada tam ${curCap} yuva var. Tek boş yer bile kalmadığı için son hamle katlama olmak zorunda; yani bir önceki hamlede mutlaka ${st.target / 2} TL üretilmelidir.`;
    } else {
      vClass = "ok";
      vMsg = `DAL AÇIK: ${st.target} TL = ${bills.join(" + ")} (${need} banknot), ${curCap} yuvaya sığıyor. Bu kural dalı elemez, aramaya devam edilir.`;
      script = `${st.target} TL en az ${need} banknot ile ödenebiliyor ve torbamızda ${curCap} yuva var. Banknotlar sığdığı için bu dal açık kalır.`;
    }

    els.verdictCard.className = "verdict-card " + vClass;
    els.verdictCard.textContent = vMsg;
    els.scriptText.textContent = script;

    // Banknot seçici
    els.coinPicker.innerHTML = ALL_COINS.map(c => {
      const on = st.coins.includes(c);
      return `<button type="button" class="coin-btn ${on ? "on" : ""}" data-coin="${c}" ${c === 1 ? "disabled" : ""}>${c} TL</button>`;
    }).join("");
    document.querySelectorAll("[data-coin]").forEach(btn => {
      btn.onclick = () => {
        const c = Number(btn.dataset.coin);
        if (c === 1) return;
        beep(440, 0.06);
        if (st.coins.includes(c)) st.coins = st.coins.filter(x => x !== c);
        else st.coins.push(c);
        st.activePreset = "";
        updatePresetHighlight();
        render();
      };
    });
  }

  function updatePresetHighlight() {
    document.querySelectorAll(".preset-btn").forEach(b => b.classList.toggle("active", b.dataset.p === st.activePreset));
  }

  document.querySelectorAll(".preset-btn").forEach(btn => {
    btn.onclick = () => {
      beep(520, 0.08);
      const p = PRESETS[btn.dataset.p];
      st.activePreset = btn.dataset.p;
      st.target = p.target;
      st.moves = p.moves;
      st.doubles = p.doubles;
      st.coins = [...p.coins];
      updatePresetHighlight();
      render();
    };
  });

  els.rngTarget.oninput = e => { st.target = Number(e.target.value); st.activePreset = ""; updatePresetHighlight(); render(); };
  els.inpTarget.oninput = e => {
    const v = Math.max(2, Math.min(120, Number(e.target.value) || 2));
    st.target = v; st.activePreset = ""; updatePresetHighlight(); render();
  };
  els.rngMoves.oninput = e => {
    st.moves = Number(e.target.value);
    st.doubles = Math.max(0, st.moves - 1);
    st.activePreset = ""; updatePresetHighlight(); render();
  };
  els.rngDouble.oninput = e => { st.doubles = Number(e.target.value); st.activePreset = ""; updatePresetHighlight(); render(); };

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

  render();
})();
