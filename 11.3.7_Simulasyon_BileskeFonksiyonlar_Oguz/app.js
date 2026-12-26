(function () {
  "use strict";

  const REF_MASSES = [400, 800, 1000, 1600, 2000];
  const F_TABLE = [[2, 1], [4, 3], [6, 5], [8, 7], [10, 12]];
  const G_TABLE = [[1, 4], [3, 8], [5, 2], [7, 6], [9, 10]];
  const fMap = new Map(F_TABLE);
  const gMap = new Map(G_TABLE);

  const MONO_SCENARIOS = [
    { name: "Artan + Artan", sub: "f(x) = 2x + 1 · g(x) = x + 3", fText: "f(x) = 2x + 1", fDesc: "Artan", gText: "g(x) = x + 3", gDesc: "Artan", hText: "(g ∘ f)(x) = 2x + 4", fFn: x => 2 * x + 1, gFn: x => x + 3, hFn: x => 2 * x + 4, note: "x arttıkça (g ∘ f)(x) değerleri artar." },
    { name: "Azalan + Artan", sub: "f(x) = −x + 2 · g(x) = 2x − 1", fText: "f(x) = −x + 2", fDesc: "Azalan", gText: "g(x) = 2x − 1", gDesc: "Artan", hText: "(g ∘ f)(x) = −2x + 3", fFn: x => -x + 2, gFn: x => 2 * x - 1, hFn: x => -2 * x + 3, note: "f azalan, g artan olduğu için (g ∘ f)(x) değerleri azalır." },
    { name: "Azalan + Azalan", sub: "f(x) = −x + 3 · g(x) = −2x + 4", fText: "f(x) = −x + 3", fDesc: "Azalan", gText: "g(x) = −2x + 4", gDesc: "Azalan", hText: "(g ∘ f)(x) = 2x − 2", fFn: x => -x + 3, gFn: x => -2 * x + 4, hFn: x => 2 * x - 2, note: "İki azalan fonksiyon sıralamayı iki kez ters çevirdiği için g ∘ f artandır." },
    { name: "Minimumu Var + Azalan", sub: "f(x) = x² − 1 · g(x) = −x + 4", fText: "f(x) = x² − 1", fDesc: "Minimum: (0, −1)", gText: "g(x) = −x + 4", gDesc: "Azalan", hText: "(g ∘ f)(x) = −x² + 5", fFn: x => x * x - 1, gFn: x => -x + 4, hFn: x => -x * x + 5, note: "Azalan dış fonksiyon g, (0, −1) minimum noktasını (0, 5) maksimum noktasına dönüştürür." }
  ];

  const PARITY_CASES = [
    { name: "Çift + Doğrusal", sub: "f(x) = x² · g(x) = x + 2", hText: "(g ∘ f)(x) = x² + 2", fFn: x => x * x, hFn: x => x * x + 2, yRange: [-2, 12], note: "f çift fonksiyon olduğu için (g ∘ f)(−x) = (g ∘ f)(x) olur; grafik y eksenine göre simetriktir ve bire bir değildir." },
    { name: "Tek + Tek", sub: "f(x) = 2x · g(x) = −2x", hText: "(g ∘ f)(x) = −4x", fFn: x => 2 * x, hFn: x => -4 * x, yRange: [-14, 14], note: "f ve g tek fonksiyon olduğu için (g ∘ f)(−x) = −(g ∘ f)(x) olur; grafik orijine göre simetriktir ve bire birdir." },
    { name: "Tek + Çift", sub: "f(x) = 2x · g(x) = x² + 1", hText: "(g ∘ f)(x) = 4x² + 1", fFn: x => 2 * x, hFn: x => 4 * x * x + 1, yRange: [-4, 40], note: "f tek ve g çift fonksiyon olduğu için (g ∘ f)(−x) = (g ∘ f)(x) olur; grafik y eksenine göre simetriktir ve bire bir değildir." }
  ];

  const INV_XS = [-5, -2, 1, 4, 7];
  const REP_XS = [3, 7, 1, -3];
  const kFn = x => Math.round((2 * x + 1) / (x - 2));

  const TRACES = [
    { label: "(f ∘ g)(1)", inLbl: "1", midTag: "g fonksiyonu", midRule: "y = g(x)", midCls: "unit-g", midLbl: "g(1)", midVal: 3, outTag: "f fonksiyonu", outRule: "y = f(x)", outCls: "unit-f", outLbl: "f(3)", outVal: 5, s1: [[1, 0], [1, 3]], s2: [[3, 0], [3, 5]], note: "Grafikte x = 1 için g(1) = 3, ardından x = 3 için f(3) = 5 okunur." },
    { label: "(f ∘ g⁻¹)(4)", inLbl: "4", midTag: "g⁻¹ tersi", midRule: "y = 4 → x", midCls: "unit-g", midLbl: "g⁻¹(4)", midVal: 2, outTag: "f fonksiyonu", outRule: "y = f(x)", outCls: "unit-f", outLbl: "f(2)", outVal: 3, s1: [[0, 4], [2, 4], [2, 0]], s2: [[2, 0], [2, 3]], note: "Grafikte y = 4 için g⁻¹(4) = 2, ardından x = 2 için f(2) = 3 okunur." },
    { label: "(g ∘ f⁻¹)(−1)", inLbl: "−1", midTag: "f⁻¹ tersi", midRule: "y = −1 → x", midCls: "unit-f", midLbl: "f⁻¹(−1)", midVal: 0, outTag: "g fonksiyonu", outRule: "y = g(x)", outCls: "unit-g", outLbl: "g(0)", outVal: 2, s1: [[0, -1]], s2: [[0, 0], [0, 2]], note: "Grafikte y = −1 için f⁻¹(−1) = 0, ardından x = 0 için g(0) = 2 okunur." }
  ];

  const st = {
    tab: 0,
    visited: new Set([0]),
    sound: true,
    theme: "light",
    // Tab 0: Üretim Hattı
    mass: 1000, rateA: 60, waterB: 250, showC: true, showD: false,
    // Tab 1: Tanımlılık ve İşlem Sırası
    sub1: "table", tableMode: "gof", tableX: 4, domX: 8, domA: 4, domB: 3, ordX: 2,
    // Tab 2: Nitel Özellikler
    sub2: "mono", monoIdx: 3, monoX: 1, parIdx: 0, parX: 2, price: 500, discPct: 20, kdvPct: 10,
    // Tab 3: Ters İlişki ve Grafik Okuma
    sub3: "inverse", invX: 4, repX: 3, repN: 4, traceIdx: 1, showStep2: true
  };

  function fmtNum(v, dec) {
    if (!Number.isFinite(v)) return "Tanımsız";
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)).replace("-", "−");
    return v.toFixed(dec === undefined ? 2 : dec).replace(/\.?0+$/, "").replace(".", ",").replace("-", "−");
  }
  const fmtG = v => `${fmtNum(v, 1)} gram`;

  // ── Ses ────────────────────────────────────────────────────────
  let ac = null;
  function beep(f, d) {
    if (!st.sound) return;
    try {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.04, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.05));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (d || 0.05));
    } catch (_) { }
  }
  const clkSfx = () => beep(420, 0.04);

  // ── Ortak Canvas Yardımcısı ────────────────────────────────────
  function setupCanvas(id, heightPx) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 40) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(rect.width), H = heightPx || 250;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cs = getComputedStyle(document.documentElement);
    return {
      ctx, W, H,
      cGrid: cs.getPropertyValue("--graph-grid").trim() || "#DCE4F4",
      cAxis: cs.getPropertyValue("--graph-axis").trim() || "#526180",
      cF: cs.getPropertyValue("--graph-f").trim() || "#2563EB",
      cG: cs.getPropertyValue("--graph-g").trim() || "#D97706",
      cRay: cs.getPropertyValue("--graph-ray").trim() || "#7C3AED",
      cComp: cs.getPropertyValue("--graph-comp").trim() || "#0D9488",
      cBand: cs.getPropertyValue("--graph-band").trim() || "rgba(13,148,136,0.14)",
      cOk: cs.getPropertyValue("--graph-ok").trim() || "#096D60",
      cErr: cs.getPropertyValue("--graph-err").trim() || "#B42332",
      cSurf: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function updateHeaderTabs() {
    const cnt = st.visited.size;
    document.getElementById("progressRing").style.setProperty("--pct", `${Math.round((cnt / 4) * 100)}%`);
    document.getElementById("progressText").textContent = `${cnt} / 4`;
    document.querySelectorAll("#mainTabs .stage-tab").forEach((b, i) => {
      b.classList.toggle("active", i === st.tab);
      b.classList.toggle("done", st.visited.has(i));
      if (i === st.tab) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    document.getElementById("btnPrevTab").disabled = st.tab === 0;
    document.getElementById("btnNextTab").disabled = st.tab === 3;
  }

  // ── Bölüm 1: Ardışık Üretim Hattı ──────────────────────────────
  function renderTab0(host) {
    host.innerHTML = `
      <div class="lab-head">
        <h2 class="lab-title">Ardışık Üretim Hattı: A, B, C ve D Üniteleri</h2>
        <span class="formula-chip" id="t0Chip"></span>
      </div>
      <div class="lab-grid">
        <div class="lab-col">
          <div class="panel-card">
            <div class="card-title-row"><span>Sürgü Kontrolleri</span><button type="button" class="toggle-chip" id="btnT0Reset">Başlangıç Değerlerine Al</button></div>
            <div class="slider-row"><label for="slMass">Portakal Kütlesi (x)</label><input type="range" id="slMass" class="range-input" min="200" max="2000" step="200" value="${st.mass}"><span class="val-pill" id="vMass"></span></div>
            <div class="slider-row"><label for="slRateA">A Sıkma Oranı</label><input type="range" id="slRateA" class="range-input" min="40" max="80" step="10" value="${st.rateA}"><span class="val-pill" id="vRateA"></span></div>
            <div class="slider-row"><label for="slWaterB">B İçme Suyu (her 1000 gram)</label><input type="range" id="slWaterB" class="range-input" min="0" max="500" step="50" value="${st.waterB}"><span class="val-pill" id="vWaterB"></span></div>
            <div class="toggle-row">
              <button type="button" class="toggle-chip${st.showC ? " active" : ""}" id="tglC" aria-pressed="${st.showC}">C Ünitesini Göster (h = g ∘ f)</button>
              <button type="button" class="toggle-chip${st.showD ? " active" : ""}" id="tglD" aria-pressed="${st.showD}">D Paketleme Ünitesini Göster (+100 gram şişe)</button>
            </div>
          </div>

          <div class="panel-card">
            <div class="card-title-row"><span>Ardışık Üretim Hattı: A ve B Üniteleri</span><span id="t0ABRule"></span></div>
            <div class="pipe-flow">
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill orange" id="fIn"></div></div><span class="tank-name">Taze Portakal</span><span class="tank-val" id="valIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-f"><span class="unit-tag">A Ünitesi</span><span class="unit-rule" id="ruleA"></span><span class="unit-desc">f fonksiyonu</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill juice" id="fMid"></div></div><span class="tank-name">Saf Portakal Suyu</span><span class="tank-val" id="valMid"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-g"><span class="unit-tag">B Ünitesi</span><span class="unit-rule" id="ruleB"></span><span class="unit-desc">g fonksiyonu</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill nectar" id="fOut"></div></div><span class="tank-name">Meyve Nektarı</span><span class="tank-val" id="valOut"></span></div>
            </div>
          </div>

          <div class="panel-card teal" id="cardC"${st.showC ? "" : " hidden"}>
            <div class="card-title-row"><span>Tek Aşamalı Birleşik Üretim Hattı: C Ünitesi</span><span id="t0CRule"></span></div>
            <div class="pipe-flow">
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill orange" id="fCIn"></div></div><span class="tank-name">Taze Portakal</span><span class="tank-val" id="valCIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-c"><span class="unit-tag">C Ünitesi</span><span class="unit-rule" id="ruleC"></span><span class="unit-desc">h = g ∘ f</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill nectar" id="fCOut"></div></div><span class="tank-name">Meyve Nektarı</span><span class="tank-val" id="valCOut"></span></div>
            </div>
            <div class="status-banner ok" id="t0EqBadge"></div>
          </div>

          <div class="panel-card violet" id="cardD"${st.showD ? "" : " hidden"}>
            <div class="card-title-row"><span>Üç Aşamalı Üretim Hattı: D Paketleme Ünitesi</span><span id="t0DRule"></span></div>
            <div class="pipe-flow">
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill nectar" id="fDIn"></div></div><span class="tank-name">Meyve Nektarı</span><span class="tank-val" id="valDIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-d"><span class="unit-tag">D Ünitesi</span><span class="unit-rule">k(x) = x + 100</span><span class="unit-desc">100 gram cam şişe</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill bottle" id="fDOut"></div></div><span class="tank-name">Şişelenmiş Ürün</span><span class="tank-val" id="valDOut"></span></div>
            </div>
          </div>
        </div>

        <div class="lab-col">
          <div class="panel-card">
            <div class="card-title-row"><span>Kütle Değerleri Karşılaştırma Tablosu</span></div>
            <div class="ref-table-wrap"><table class="val-table" aria-label="Kütle karşılaştırma tablosu"><thead id="t0Head"></thead><tbody id="t0Body"></tbody></table></div>
          </div>
          <div class="obs-box" id="t0Obs"></div>
        </div>
      </div>
    `;

    const upd = () => {
      const kF = st.rateA / 100;
      const kG = 1 + st.waterB / 1000;
      const kH = kF * kG;
      const x = st.mass, f = x * kF, g = f * kG, dOut = g + 100;
      const pct = v => `${Math.max(6, Math.min(100, Math.round((v / 2500) * 100)))}%`;
      const setT = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      const setH = (id, h) => { const el = document.getElementById(id); if (el) el.style.height = h; };

      setT("t0Chip", `x = ${fmtG(x)}`);
      setT("vMass", fmtG(x));
      setT("vRateA", `%${st.rateA}`);
      setT("vWaterB", `${st.waterB} gram`);
      setT("ruleA", `f(x) = ${fmtNum(kF)}x`);
      setT("ruleB", `g(x) = ${fmtNum(kG, 3)}x`);
      setT("ruleC", `h(x) = ${fmtNum(kH, 3)}x`);
      setT("t0ABRule", `f(x) = ${fmtNum(kF)}x · g(x) = ${fmtNum(kG, 3)}x`);
      setT("t0CRule", `h(x) = (g ∘ f)(x) = ${fmtNum(kH, 3)}x`);
      setT("t0DRule", `(k ∘ g ∘ f)(x) = ${fmtNum(kH, 3)}x + 100`);

      setT("valIn", fmtG(x)); setT("valMid", fmtG(f)); setT("valOut", fmtG(g));
      setH("fIn", pct(x)); setH("fMid", pct(f)); setH("fOut", pct(g));
      setT("valCIn", fmtG(x)); setT("valCOut", fmtG(g)); setH("fCIn", pct(x)); setH("fCOut", pct(g));
      setT("valDIn", fmtG(g)); setT("valDOut", fmtG(dOut)); setH("fDIn", pct(g)); setH("fDOut", pct(dOut));
      setT("t0EqBadge", `✓ A → B çıktısı (${fmtG(g)}) = C ünitesi çıktısı (${fmtG(g)})`);

      document.getElementById("t0Head").innerHTML = `<tr><th>Portakal (x)</th><th>Saf Portakal Suyu f(x)</th><th>Meyve Nektarı g(f(x))</th>${st.showC ? `<th class="col-teal">C Çıktısı h(x)</th>` : ""}${st.showD ? `<th>Şişelenmiş</th>` : ""}</tr>`;
      document.getElementById("t0Body").innerHTML = REF_MASSES.map(m => {
        const fm = m * kF, gm = fm * kG;
        return `<tr class="${m === x ? "row-hl" : ""}"><td>${fmtG(m)}</td><td>${fmtG(fm)}</td><td>${fmtG(gm)}</td>${st.showC ? `<td><strong>${fmtG(gm)}</strong></td>` : ""}${st.showD ? `<td>${fmtG(gm + 100)}</td>` : ""}</tr>`;
      }).join("");

      document.getElementById("t0Obs").innerHTML = `<strong>Gözlem (x ≥ 0):</strong> <em>g(f(x)) = ${fmtNum(kG, 3)} · (${fmtNum(kF)}x) = ${fmtNum(kH, 3)}x</em> eşitliği A ve B ünitelerinin yerine tek bir C ünitesi kullanılmasını sağlar.${st.showD ? ` D paketleme ünitesi eklendiğinde toplam kütle <em>(k ∘ g ∘ f)(x) = ${fmtNum(kH, 3)}x + 100</em> eşitliğiyle hesaplanır.` : ""}`;
    };

    document.getElementById("slMass").oninput = e => { st.mass = Number(e.target.value); upd(); };
    document.getElementById("slRateA").oninput = e => { st.rateA = Number(e.target.value); upd(); };
    document.getElementById("slWaterB").oninput = e => { st.waterB = Number(e.target.value); upd(); };
    document.getElementById("tglC").onclick = () => { clkSfx(); st.showC = !st.showC; renderTab0(host); };
    document.getElementById("tglD").onclick = () => { clkSfx(); st.showD = !st.showD; renderTab0(host); };
    document.getElementById("btnT0Reset").onclick = () => { clkSfx(); st.mass = 1000; st.rateA = 60; st.waterB = 250; st.showC = true; st.showD = false; renderTab0(host); };
    upd();
  }

  // ── Bölüm 2: Tanımlılık ve İşlem Sırası ────────────────────────
  function renderTab1(host) {
    const subNav = `
      <div class="subnav-bar" role="tablist" aria-label="Alt inceleme seçimi">
        <button type="button" class="subnav-btn${st.sub1 === "table" ? " active" : ""}" data-s1="table">Tabloda Bileşke ve Tanımlılık</button>
        <button type="button" class="subnav-btn${st.sub1 === "domain" ? " active" : ""}" data-s1="domain">Tanım Kümesi ve Grafik</button>
        <button type="button" class="subnav-btn${st.sub1 === "order" ? " active" : ""}" data-s1="order">İşlem Sırası: p ∘ q ve q ∘ p</button>
      </div>
    `;
    if (st.sub1 === "table") {
      const isGof = st.tableMode === "gof";
      const xs = isGof ? F_TABLE.map(r => r[0]) : G_TABLE.map(r => r[0]);
      if (!xs.includes(st.tableX)) st.tableX = xs[0];
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Tabloda Bileşke ve Tanımlılık</h2><span class="formula-chip" id="t1Chip"></span></div>${subNav}
        <div class="panel-card">
          <div class="toggle-row">
            <div class="mode-switch"><button type="button" class="mode-btn${isGof ? " active" : ""}" data-tm="gof">g ∘ f</button><button type="button" class="mode-btn${!isGof ? " active" : ""}" data-tm="fog">f ∘ g</button></div>
            <div class="x-picker"><span class="x-picker-lbl">Girdi (x):</span><div class="x-pills">${xs.map(xv => {
              const mid = isGof ? fMap.get(xv) : gMap.get(xv);
              const out = isGof ? gMap.get(mid) : fMap.get(mid);
              return `<button type="button" class="x-pill${xv === st.tableX ? " active" : ""}${out === undefined ? " is-undef" : ""}" data-tx="${xv}">${xv}</button>`;
            }).join("")}</div></div>
          </div>
          <div class="pipe-flow" id="t1Chain"></div>
          <div class="dual-tables" id="t1Dual"></div>
          <div class="status-banner" id="t1Status"></div>
        </div>`;

      const updTbl = () => {
        const x = st.tableX, mid = isGof ? fMap.get(x) : gMap.get(x), out = isGof ? gMap.get(mid) : fMap.get(mid);
        const undef = out === undefined;
        document.getElementById("t1Chip").textContent = `${isGof ? "g ∘ f" : "f ∘ g"} · x = ${x}`;
        document.getElementById("t1Chain").innerHTML = `
          <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box ${isGof ? "unit-f" : "unit-g"}"><span class="unit-tag">${isGof ? "f fonksiyonu" : "g fonksiyonu"}</span><span class="unit-rule">${isGof ? "Tablo 1" : "Tablo 2"}</span></div><span class="flow-arrow">→</span>
          <div class="val-node"><span class="val-node-lbl">${isGof ? `f(${x})` : `g(${x})`}</span><span class="val-node-num">${mid}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box ${isGof ? "unit-g" : "unit-f"}"><span class="unit-tag">${isGof ? "g fonksiyonu" : "f fonksiyonu"}</span><span class="unit-rule">${isGof ? "Tablo 2" : "Tablo 1"}</span></div><span class="flow-arrow">→</span>
          <div class="val-node ${undef ? "is-err" : "is-ok"}"><span class="val-node-lbl">${isGof ? `g(f(${x}))` : `f(g(${x}))`}</span><span class="val-node-num">${undef ? "Tanımsız" : out}</span></div>`;

        const build = (title, fn, rows, ax) => {
          const found = rows.some(r => r[0] === ax);
          return `<div class="table-card"><div class="table-title">${title}</div><table class="val-table"><tbody>
            <tr><th>x</th>${rows.map(r => `<th class="${r[0] === ax ? "col-hl" : ""}">${r[0]}</th>`).join("")}${!found ? `<th class="col-hdr-miss">${ax}</th>` : ""}</tr>
            <tr><th>${fn}(x)</th>${rows.map(r => `<td class="${r[0] === ax ? "col-hl" : ""}">${r[1]}</td>`).join("")}${!found ? `<td class="col-hdr-miss">—</td>` : ""}</tr>
          </tbody></table></div>`;
        };
        document.getElementById("t1Dual").innerHTML = build("Tablo 1: f Fonksiyonu", "f", F_TABLE, isGof ? x : mid) + build("Tablo 2: g Fonksiyonu", "g", G_TABLE, isGof ? mid : x);
        const sb = document.getElementById("t1Status");
        sb.className = `status-banner ${undef ? "err" : "ok"}`;
        sb.textContent = undef
          ? `${mid} değeri g fonksiyonunun tanım kümesinde yer almadığı için (g ∘ f)(${x}) tanımsızdır.`
          : `${isGof ? `f(${x}) = ${mid} değeri g` : `g(${x}) = ${mid} değeri f`} fonksiyonunun tanım kümesinde yer aldığı için (${isGof ? "g ∘ f" : "f ∘ g"})(${x}) = ${out} olur.`;
      };
      host.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => { clkSfx(); st.tableMode = b.dataset.tm; st.tableX = st.tableMode === "gof" ? 4 : 1; renderTab1(host); });
      host.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => { clkSfx(); st.tableX = Number(b.dataset.tx); host.querySelectorAll("[data-tx]").forEach(x => x.classList.toggle("active", Number(x.dataset.tx) === st.tableX)); updTbl(); });
      updTbl();
    } else if (st.sub1 === "domain") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Tanım Kümesi Kısıtı ve Grafik Doğrulama</h2><span class="formula-chip" id="t1DomChip"></span></div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="panel-card">
              <div class="slider-row"><label for="slDomX">Girdi Değeri (x)</label><input type="range" id="slDomX" class="range-input" min="0" max="20" step="1" value="${st.domX}"><span class="val-pill" id="vDomX"></span></div>
              <div class="slider-row"><label for="slDomA">f Tanım Sınırı (a)</label><input type="range" id="slDomA" class="range-input" min="0" max="6" step="1" value="${st.domA}"><span class="val-pill" id="vDomA"></span></div>
              <div class="slider-row"><label for="slDomB">g Tanım Sınırı (b)</label><input type="range" id="slDomB" class="range-input" min="-1" max="4" step="0.5" value="${st.domB}"><span class="val-pill" id="vDomB"></span></div>
            </div>
            <div class="panel-card teal">
              <div class="pipe-flow" id="domChain"></div>
              <div class="status-banner" id="domStatus"></div>
            </div>
            <div class="obs-box" id="domObs"></div>
          </div>
          <div class="lab-col">
            <div class="canvas-wrap">
              <canvas id="domCanvas" class="sim-canvas" aria-label="f ve g bileşke fonksiyon grafiği"></canvas>
              <div class="graph-legend" id="domLegend"></div>
            </div>
          </div>
        </div>`;
      const updDom = () => {
        const { domX: x, domA: a, domB: b } = st;
        const maxDom = b >= 0 ? a + b * b : null;
        document.getElementById("vDomX").textContent = `x = ${x}`;
        document.getElementById("vDomA").textContent = `a = ${a}`;
        document.getElementById("vDomB").textContent = `b = ${fmtNum(b)}`;
        document.getElementById("t1DomChip").textContent = maxDom === null ? "Tanım kümesi: ∅" : `Tanım kümesi: [${a}, ${fmtNum(maxDom)}]`;

        const fx = x >= a ? Math.sqrt(x - a) : NaN;
        const gx = Number.isFinite(fx) && fx <= b + 1e-9 ? 2 * fx + 1 : NaN;
        document.getElementById("domChain").innerHTML = `
          <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box unit-f"><span class="unit-tag">f: [${a}, ∞) → ℝ</span><span class="unit-rule">√(x − ${a})</span></div><span class="flow-arrow">→</span>
          <div class="val-node ${!Number.isFinite(fx) ? "is-err" : (fx > b + 1e-9 ? "is-warn" : "is-ok")}"><span class="val-node-lbl">f(x)</span><span class="val-node-num">${fmtNum(fx)}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box unit-g"><span class="unit-tag">g: (−∞, ${fmtNum(b)}] → ℝ</span><span class="unit-rule">2x + 1</span></div><span class="flow-arrow">→</span>
          <div class="val-node ${Number.isFinite(gx) ? "is-ok" : "is-err"}"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num">${fmtNum(gx)}</span></div>`;

        const ds = document.getElementById("domStatus");
        ds.className = `status-banner ${Number.isFinite(gx) ? "ok" : "err"}`;
        ds.textContent = maxDom === null
          ? `b = ${fmtNum(b)} < 0 olduğundan f(x) ≥ 0 değerlerinden hiçbiri g fonksiyonunun tanım kümesinde yer almaz.`
          : (!Number.isFinite(fx) ? `x = ${x} değeri [${a}, ∞) aralığında yer almadığı için f(${x}) tanımsızdır.`
          : (!Number.isFinite(gx) ? `f(${x}) = ${fmtNum(fx)} değeri (−∞, ${fmtNum(b)}] aralığında yer almadığı için (g ∘ f)(${x}) tanımsızdır.`
          : `(g ∘ f)(${x}) = 2√(${x} − ${a}) + 1 = ${fmtNum(gx)} olarak tanımlıdır.`));

        document.getElementById("domObs").innerHTML = maxDom === null
          ? `<strong>Gözlem:</strong> Tanım kümesi <strong>boş kümedir (∅)</strong>.`
          : `<strong>Gözlem:</strong> <em>g ∘ f</em> fonksiyonunun tanım kümesi <strong>[${a}, ${fmtNum(maxDom)}]</strong> olup <em>f</em> fonksiyonunun tanım kümesi olan <strong>[${a}, ∞)</strong> aralığının bir alt kümesidir; görüntü kümesi <strong>[1, ${fmtNum(2 * b + 1)}]</strong> aralığına eşittir.`;

        document.getElementById("domLegend").innerHTML = `
          <span class="leg-item"><span class="leg-swatch is-f"></span><span>f(x) = √(x − ${a})</span></span>
          <span class="leg-item"><span class="leg-swatch is-g-dash"></span><span>y = ${fmtNum(b)} (g sınırı)</span></span>
          ${maxDom !== null ? `<span class="leg-item"><span class="leg-swatch is-comp"></span><span>(g ∘ f)(x) = 2√(x − ${a}) + 1</span></span>` : ""}`;

        const pk = setupCanvas("domCanvas", 250);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cBand, cOk, cErr, cSurf } = pk;
          const padL = 34, padR = 14, padT = 16, padB = 26, xMax = 22, yMin = -1.5, yMax = 10;
          const tx = xv => padL + (xv / xMax) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          [0, 4, 8, 12, 16, 20].forEach(xv => { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); });
          [0, 2, 4, 6, 8].forEach(yv => { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); });
          if (maxDom !== null) {
            ctx.fillStyle = cBand;
            ctx.fillRect(tx(a), padT, Math.min(tx(maxDom), W - padR) - tx(a), H - padT - padB);
          }
          ctx.strokeStyle = cAxis; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H - padB); ctx.stroke();
          ctx.fillStyle = cAxis; ctx.font = "700 11px Segoe UI, sans-serif"; ctx.textAlign = "center";
          [0, 4, 8, 12, 16, 20].forEach(xv => ctx.fillText(String(xv), tx(xv), ty(0) + 15));
          ctx.textAlign = "right"; [0, 2, 4, 6, 8].forEach(yv => ctx.fillText(String(yv), padL - 6, ty(yv) + 4));
          ctx.save(); ctx.strokeStyle = cG; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
          ctx.beginPath(); ctx.moveTo(padL, ty(b)); ctx.lineTo(W - padR, ty(b)); ctx.stroke(); ctx.restore();
          ctx.strokeStyle = cF; ctx.lineWidth = 2.4; ctx.beginPath();
          for (let xv = a; xv <= xMax; xv += 0.25) { const yv = Math.sqrt(xv - a); if (xv === a) ctx.moveTo(tx(xv), ty(yv)); else ctx.lineTo(tx(xv), ty(yv)); }
          ctx.stroke();
          if (maxDom !== null) {
            ctx.strokeStyle = cComp; ctx.lineWidth = 3; ctx.beginPath();
            for (let xv = a; xv <= Math.min(maxDom, xMax); xv += 0.2) { const yv = 2 * Math.sqrt(xv - a) + 1; if (xv === a) ctx.moveTo(tx(xv), ty(yv)); else ctx.lineTo(tx(xv), ty(yv)); }
            ctx.stroke();
            [[a, 1], [maxDom, 2 * b + 1]].forEach(([ex, ey]) => { if (ex <= xMax) { ctx.fillStyle = cComp; ctx.beginPath(); ctx.arc(tx(ex), ty(ey), 4.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.5; ctx.stroke(); } });
          }
          if (Number.isFinite(fx)) {
            ctx.fillStyle = Number.isFinite(gx) ? cOk : cErr; ctx.beginPath(); ctx.arc(tx(x), ty(fx), 5.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.6; ctx.stroke();
            if (Number.isFinite(gx)) { ctx.fillStyle = cComp; ctx.beginPath(); ctx.arc(tx(x), ty(gx), 5.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.6; ctx.stroke(); }
          }
        }
      };
      document.getElementById("slDomX").oninput = e => { st.domX = Number(e.target.value); updDom(); };
      document.getElementById("slDomA").oninput = e => { st.domA = Number(e.target.value); updDom(); };
      document.getElementById("slDomB").oninput = e => { st.domB = Number(e.target.value); updDom(); };
      updDom();
    } else {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">İşlem Sırasının Etkisi: p ∘ q ve q ∘ p</h2><span class="formula-chip" id="t1OrdChip"></span></div>${subNav}
        <div class="panel-card violet">
          <div class="slider-row"><label for="slOrdX">Girdi Değeri (x)</label><input type="range" id="slOrdX" class="range-input" min="-3" max="4" step="1" value="${st.ordX}"><span class="val-pill" id="vOrdX"></span></div>
          <div class="pipe-flow" id="pqFlow"></div>
          <div class="pipe-flow" id="qpFlow"></div>
          <div class="status-banner violet" id="ordBadge"></div>
        </div>
        <div class="obs-box"><strong>Gözlem (x ∈ ℝ):</strong> <em>(p ∘ q)(x) = 2x² − 1</em> ve <em>(q ∘ p)(x) = 4x² + 4x</em> cebirsel temsilleri birbirine eşit değildir; bileşke işleminin genel olarak değişme özelliği yoktur.</div>`;
      const updOrd = () => {
        const x = st.ordX, qx = x * x - 1, pq = 2 * qx + 1, px = 2 * x + 1, qp = px * px - 1;
        document.getElementById("vOrdX").textContent = `x = ${x}`;
        document.getElementById("t1OrdChip").textContent = `(p ∘ q)(${x}) = ${pq} · (q ∘ p)(${x}) = ${qp}`;
        document.getElementById("pqFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-d"><span class="unit-tag">q(x) = x² − 1</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">q(x)</span><span class="val-node-num">${qx}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-c"><span class="unit-tag">p(x) = 2x + 1</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">(p ∘ q)(x)</span><span class="val-node-num">${pq}</span></div>`;
        document.getElementById("qpFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-c"><span class="unit-tag">p(x) = 2x + 1</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">p(x)</span><span class="val-node-num">${px}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-d"><span class="unit-tag">q(x) = x² − 1</span></div><span class="flow-arrow">→</span><div class="val-node is-warn"><span class="val-node-lbl">(q ∘ p)(x)</span><span class="val-node-num">${qp}</span></div>`;
        document.getElementById("ordBadge").textContent = `x = ${x} için (p ∘ q)(${x}) = ${pq} ≠ (q ∘ p)(${x}) = ${qp}`;
      };
      document.getElementById("slOrdX").oninput = e => { st.ordX = Number(e.target.value); updOrd(); };
      updOrd();
    }
    host.querySelectorAll("[data-s1]").forEach(b => b.onclick = () => { clkSfx(); st.sub1 = b.dataset.s1; renderTab1(host); });
  }

  // ── Bölüm 3: Nitel Özellikler ──────────────────────────────────
  function renderTab2(host) {
    const subNav = `
      <div class="subnav-bar" role="tablist" aria-label="Alt inceleme seçimi">
        <button type="button" class="subnav-btn${st.sub2 === "mono" ? " active" : ""}" data-s2="mono">Artanlık–Azalanlık ve Uç Değerler</button>
        <button type="button" class="subnav-btn${st.sub2 === "parity" ? " active" : ""}" data-s2="parity">Teklik–Çiftlik ve Bire Birlik</button>
        <button type="button" class="subnav-btn${st.sub2 === "price" ? " active" : ""}" data-s2="price">Gerçek Yaşam: İndirim ve KDV</button>
      </div>`;

    if (st.sub2 === "mono") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Artanlık–Azalanlık ve Uç Değerler</h2><span class="formula-chip" id="t2MonoChip"></span></div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="scenario-grid">${MONO_SCENARIOS.map((sc, i) => `<button type="button" class="scen-btn${i === st.monoIdx ? " active" : ""}" data-mi="${i}"><span class="scen-title">${sc.name}</span><span class="scen-sub">${sc.sub}</span></button>`).join("")}</div>
            <div class="panel-card"><div class="slider-row"><label for="slMonoX">Girdi Değeri (x)</label><input type="range" id="slMonoX" class="range-input" min="-3" max="3" step="1" value="${st.monoX}"><span class="val-pill" id="vMonoX"></span></div><div class="pipe-flow" id="monoFlow"></div><div class="status-banner ok" id="monoNote"></div></div>
          </div>
          <div class="lab-col"><div class="canvas-wrap"><canvas id="monoCanvas" class="sim-canvas" aria-label="Artanlık ve uç değer grafiği"></canvas><div class="graph-legend" id="monoLegend"></div></div></div>
        </div>`;
      const updMono = () => {
        const sc = MONO_SCENARIOS[st.monoIdx], x = st.monoX, fx = sc.fFn(x), hx = sc.hFn(x);
        document.getElementById("t2MonoChip").textContent = `${sc.name} · x = ${x}`;
        document.getElementById("vMonoX").textContent = `x = ${x}`;
        document.getElementById("monoFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-f"><span class="unit-tag">${sc.fText}</span><span class="unit-desc">${sc.fDesc}</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">f(x)</span><span class="val-node-num">${fx}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-g"><span class="unit-tag">${sc.gText}</span><span class="unit-desc">${sc.gDesc}</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num">${hx}</span></div>`;
        document.getElementById("monoNote").textContent = `Örnekler: x = −1 → ${sc.hFn(-1)}, x = 1 → ${sc.hFn(1)}, x = 2 → ${sc.hFn(2)}. ${sc.note}`;
        document.getElementById("monoLegend").innerHTML = `<span class="leg-item"><span class="leg-swatch is-f"></span><span>${sc.fText}</span></span><span class="leg-item"><span class="leg-swatch is-g-dash"></span><span>${sc.gText}</span></span><span class="leg-item"><span class="leg-swatch is-comp"></span><span>${sc.hText}</span></span><span class="leg-item"><span class="leg-dot is-comp"></span><span>Seçili x noktası</span></span>`;
        const pk = setupCanvas("monoCanvas", 250);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cSurf } = pk;
          const padL = 32, padR = 14, padT = 14, padB = 24, xMin = -4, xMax = 4, yMin = -6, yMax = 8;
          const tx = xv => padL + ((xv - xMin) / (xMax - xMin)) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          for (let xv = -3; xv <= 3; xv++) { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); }
          [-4, -2, 0, 2, 4, 6].forEach(yv => { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); });
          ctx.strokeStyle = cAxis; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(tx(0), padT); ctx.lineTo(tx(0), H - padB); ctx.stroke();
          ctx.fillStyle = cAxis; ctx.font = "700 11px Segoe UI, sans-serif"; ctx.textAlign = "center";
          [-3, -2, -1, 1, 2, 3].forEach(xv => ctx.fillText(String(xv), tx(xv), ty(0) + 14));
          ctx.textAlign = "right"; [-4, -2, 2, 4, 6].forEach(yv => ctx.fillText(String(yv), tx(0) - 6, ty(yv) + 4));
          const plt = (fn, col, lw, dash) => { ctx.save(); ctx.beginPath(); ctx.rect(padL, padT, W - padL - padR, H - padT - padB); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); for (let xv = xMin; xv <= xMax; xv += 0.08) { if (xv === xMin) ctx.moveTo(tx(xv), ty(fn(xv))); else ctx.lineTo(tx(xv), ty(fn(xv))); } ctx.stroke(); ctx.restore(); };
          plt(sc.fFn, cF, 2.2, null); plt(sc.gFn, cG, 2, [6, 5]); plt(sc.hFn, cComp, 3, null);
          if (hx >= yMin && hx <= yMax) { ctx.fillStyle = cComp; ctx.beginPath(); ctx.arc(tx(x), ty(hx), 5.6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke(); }
        }
      };
      host.querySelectorAll("[data-mi]").forEach(b => b.onclick = () => { clkSfx(); st.monoIdx = Number(b.dataset.mi); host.querySelectorAll("[data-mi]").forEach(x => x.classList.toggle("active", Number(x.dataset.mi) === st.monoIdx)); updMono(); });
      document.getElementById("slMonoX").oninput = e => { st.monoX = Number(e.target.value); updMono(); };
      updMono();
    } else if (st.sub2 === "parity") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Teklik–Çiftlik ve Bire Birlik</h2><span class="formula-chip" id="t2ParChip"></span></div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="scenario-grid three-col">${PARITY_CASES.map((pc, i) => `<button type="button" class="scen-btn${i === st.parIdx ? " active" : ""}" data-pi="${i}"><span class="scen-title">${pc.name}</span><span class="scen-sub">${pc.sub}</span></button>`).join("")}</div>
            <div class="panel-card teal"><div class="slider-row"><label for="slParX">Simetri Değeri (x)</label><input type="range" id="slParX" class="range-input" min="1" max="3" step="1" value="${st.parX}"><span class="val-pill" id="vParX"></span></div>
              <table class="val-table"><thead><tr><th>Girdi</th><th>f(girdi)</th><th>(g ∘ f)(girdi)</th></tr></thead><tbody id="symBody"></tbody></table>
              <div class="status-banner ok" id="parNote"></div>
            </div>
          </div>
          <div class="lab-col"><div class="canvas-wrap"><canvas id="parCanvas" class="sim-canvas" aria-label="Simetri grafiği"></canvas><div class="graph-legend" id="parLegend"></div></div></div>
        </div>`;
      const updPar = () => {
        const pc = PARITY_CASES[st.parIdx], a = st.parX;
        document.getElementById("t2ParChip").textContent = `${pc.name} · x = ±${a}`;
        document.getElementById("vParX").textContent = `x = ±${a}`;
        document.getElementById("symBody").innerHTML = `<tr class="row-pos"><td>x = +${a}</td><td>${fmtNum(pc.fFn(a))}</td><td><strong>${fmtNum(pc.hFn(a))}</strong></td></tr><tr class="row-neg"><td>x = −${a}</td><td>${fmtNum(pc.fFn(-a))}</td><td><strong>${fmtNum(pc.hFn(-a))}</strong></td></tr>`;
        document.getElementById("parNote").textContent = pc.note;
        document.getElementById("parLegend").innerHTML = `<span class="leg-item"><span class="leg-swatch is-comp"></span><span>${pc.hText}</span></span><span class="leg-item"><span class="leg-dot is-g"></span><span>(−${a}, ${pc.hFn(-a)})</span></span><span class="leg-item"><span class="leg-dot is-f"></span><span>(+${a}, ${pc.hFn(a)})</span></span>`;
        const pk = setupCanvas("parCanvas", 250);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cSurf } = pk;
          const padL = 36, padR = 14, padT = 14, padB = 24, xMin = -3.5, xMax = 3.5, [yMin, yMax] = pc.yRange;
          const tx = xv => padL + ((xv - xMin) / (xMax - xMin)) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          [-3, -2, -1, 1, 2, 3].forEach(xv => { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); });
          const yStep = (yMax - yMin) > 25 ? 10 : ((yMax - yMin) > 16 ? 5 : 2);
          for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); }
          ctx.strokeStyle = cAxis; ctx.lineWidth = 1.5;
          if (yMin <= 0 && yMax >= 0) { ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke(); }
          ctx.beginPath(); ctx.moveTo(tx(0), padT); ctx.lineTo(tx(0), H - padB); ctx.stroke();
          ctx.fillStyle = cAxis; ctx.font = "700 11px Segoe UI, sans-serif"; ctx.textAlign = "center";
          const xy = (yMin <= 0 && yMax >= 0) ? ty(0) + 14 : H - padB + 15;
          [-3, -2, -1, 1, 2, 3].forEach(xv => ctx.fillText(String(xv), tx(xv), xy));
          ctx.textAlign = "right"; for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) if (yv !== 0) ctx.fillText(String(yv), padL - 6, ty(yv) + 4);
          ctx.save(); ctx.beginPath(); ctx.rect(padL, padT, W - padL - padR, H - padT - padB); ctx.clip(); ctx.strokeStyle = cComp; ctx.lineWidth = 2.8; ctx.beginPath();
          for (let xv = xMin; xv <= xMax; xv += 0.08) { if (xv === xMin) ctx.moveTo(tx(xv), ty(pc.hFn(xv))); else ctx.lineTo(tx(xv), ty(pc.hFn(xv))); }
          ctx.stroke(); ctx.restore();
          const yp = pc.hFn(a), yn = pc.hFn(-a);
          if (yp >= yMin && yp <= yMax && yn >= yMin && yn <= yMax) {
            ctx.save(); ctx.strokeStyle = cAxis; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(tx(-a), ty(yn)); ctx.lineTo(tx(a), ty(yp)); ctx.stroke(); ctx.restore();
            ctx.fillStyle = cG; ctx.beginPath(); ctx.arc(tx(-a), ty(yn), 5.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.6; ctx.stroke();
            ctx.fillStyle = cF; ctx.beginPath(); ctx.arc(tx(a), ty(yp), 5.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.6; ctx.stroke();
          }
        }
      };
      host.querySelectorAll("[data-pi]").forEach(b => b.onclick = () => { clkSfx(); st.parIdx = Number(b.dataset.pi); host.querySelectorAll("[data-pi]").forEach(x => x.classList.toggle("active", Number(x.dataset.pi) === st.parIdx)); updPar(); });
      document.getElementById("slParX").oninput = e => { st.parX = Number(e.target.value); updPar(); };
      updPar();
    } else {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Gerçek Yaşam: İndirim ve KDV Modeli</h2><span class="formula-chip" id="t2PrChip"></span></div>${subNav}
        <div class="panel-card violet">
          <div class="slider-row"><label for="slPrice">Etiket Fiyatı (x)</label><input type="range" id="slPrice" class="range-input" min="100" max="1000" step="100" value="${st.price}"><span class="val-pill" id="vPrice"></span></div>
          <div class="slider-row"><label for="slDisc">İndirim Oranı</label><input type="range" id="slDisc" class="range-input" min="0" max="50" step="5" value="${st.discPct}"><span class="val-pill" id="vDisc"></span></div>
          <div class="slider-row"><label for="slKdv">KDV Oranı</label><input type="range" id="slKdv" class="range-input" min="0" max="20" step="5" value="${st.kdvPct}"><span class="val-pill" id="vKdv"></span></div>
          <div class="pipe-flow" id="prFlow"></div>
          <div class="status-banner ok" id="prObs"></div>
        </div>`;
      const updPr = () => {
        const kf = 1 - st.discPct / 100, kg = 1 + st.kdvPct / 100, kh = kf * kg;
        const disc = st.price * kf, net = disc * kg;
        document.getElementById("vPrice").textContent = `${st.price} TL`;
        document.getElementById("vDisc").textContent = `%${st.discPct}`;
        document.getElementById("vKdv").textContent = `%${st.kdvPct}`;
        document.getElementById("t2PrChip").textContent = `(g ∘ f)(x) = ${fmtNum(kh, 4)}x`;
        document.getElementById("prFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">Etiket</span><span class="val-node-num">${st.price} TL</span></div><span class="flow-arrow">→</span><div class="unit-box unit-f"><span class="unit-tag">%${st.discPct} İndirim</span><span class="unit-rule">f(x) = ${fmtNum(kf, 2)}x</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">İndirimli</span><span class="val-node-num">${fmtNum(disc, 2)} TL</span></div><span class="flow-arrow">→</span><div class="unit-box unit-g"><span class="unit-tag">+%${st.kdvPct} KDV</span><span class="unit-rule">g(x) = ${fmtNum(kg, 2)}x</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">Net Fiyat</span><span class="val-node-num">${fmtNum(net, 2)} TL</span></div>`;
        document.getElementById("prObs").textContent = `(0, ∞) aralığında f ve g fonksiyonları artan ve bire bir olduğundan (g ∘ f)(x) = ${fmtNum(kh, 4)}x fonksiyonu da artan ve bire birdir.`;
      };
      document.getElementById("slPrice").oninput = e => { st.price = Number(e.target.value); updPr(); };
      document.getElementById("slDisc").oninput = e => { st.discPct = Number(e.target.value); updPr(); };
      document.getElementById("slKdv").oninput = e => { st.kdvPct = Number(e.target.value); updPr(); };
      updPr();
    }
    host.querySelectorAll("[data-s2]").forEach(b => b.onclick = () => { clkSfx(); st.sub2 = b.dataset.s2; renderTab2(host); });
  }

  // ── Bölüm 4: Ters İlişki ve Grafik Okuma ───────────────────────
  function renderTab3(host) {
    const subNav = `
      <div class="subnav-bar" role="tablist" aria-label="Alt inceleme seçimi">
        <button type="button" class="subnav-btn${st.sub3 === "inverse" ? " active" : ""}" data-s3="inverse">f ve f⁻¹ Bileşkesi</button>
        <button type="button" class="subnav-btn${st.sub3 === "repeat" ? " active" : ""}" data-s3="repeat">Tekrarlı Bileşke: k = k⁻¹</button>
        <button type="button" class="subnav-btn${st.sub3 === "graph" ? " active" : ""}" data-s3="graph">Grafikten Bileşke ve Ters Okuma</button>
      </div>`;

    if (st.sub3 === "inverse") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Fonksiyon ile Tersinin Bileşkesi</h2><span class="formula-chip" id="t3InvChip"></span></div>${subNav}
        <div class="panel-card">
          <div class="x-picker"><span class="x-picker-lbl">Girdi (x):</span><div class="x-pills">${INV_XS.map(xv => `<button type="button" class="x-pill${xv === st.invX ? " active" : ""}" data-ix="${xv}">${xv}</button>`).join("")}</div></div>
          <div class="pipe-flow" id="inv1"></div>
          <div class="pipe-flow" id="inv2"></div>
          <div class="status-banner ok" id="invNote"></div>
        </div>`;
      const updInv = () => {
        const x = st.invX, fx = 3 * x - 2, finvx = (x + 2) / 3;
        document.getElementById("t3InvChip").textContent = `x = ${x} → ${x}`;
        document.getElementById("inv1").innerHTML = `<div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-f"><span class="unit-tag">f(x) = 3x − 2</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">f(x)</span><span class="val-node-num">${fx}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-g"><span class="unit-tag">f⁻¹(x) = (x + 2) / 3</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">(f⁻¹ ∘ f)(x)</span><span class="val-node-num">${x}</span></div>`;
        document.getElementById("inv2").innerHTML = `<div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-g"><span class="unit-tag">f⁻¹(x) = (x + 2) / 3</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">f⁻¹(x)</span><span class="val-node-num">${finvx}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-f"><span class="unit-tag">f(x) = 3x − 2</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">(f ∘ f⁻¹)(x)</span><span class="val-node-num">${x}</span></div>`;
        document.getElementById("invNote").textContent = `Gerçek sayılarda bire bir ve örten f fonksiyonu ile tersi f⁻¹ için (f ∘ f⁻¹)(${x}) = (f⁻¹ ∘ f)(${x}) = ${x} olur.`;
      };
      host.querySelectorAll("[data-ix]").forEach(b => b.onclick = () => { clkSfx(); st.invX = Number(b.dataset.ix); host.querySelectorAll("[data-ix]").forEach(x => x.classList.toggle("active", Number(x.dataset.ix) === st.invX)); updInv(); });
      updInv();
    } else if (st.sub3 === "repeat") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Tekrarlı Bileşke: k(x) = (2x + 1) / (x − 2)</h2><span class="formula-chip" id="t3RepChip"></span></div>${subNav}
        <div class="panel-card">
          <div class="x-picker"><span class="x-picker-lbl">Başlangıç (x):</span><div class="x-pills">${REP_XS.map(xv => `<button type="button" class="x-pill${xv === st.repX ? " active" : ""}" data-rx="${xv}">${xv}</button>`).join("")}</div></div>
          <div class="slider-row"><label for="slRep">Tekrar Sayısı (n)</label><input type="range" id="slRep" class="range-input" min="1" max="8" step="1" value="${st.repN}"><span class="val-pill" id="vRep"></span></div>
          <div class="chain-pills" id="repChain"></div>
          <div class="status-banner ok" id="repNote"></div>
        </div>`;
      const updRep = () => {
        const vals = [st.repX];
        for (let i = 0; i < st.repN; i++) vals.push(kFn(vals[vals.length - 1]));
        const last = vals[vals.length - 1], even = st.repN % 2 === 0;
        document.getElementById("t3RepChip").textContent = `n = ${st.repN} → ${last}`;
        document.getElementById("vRep").textContent = `${st.repN} kez`;
        document.getElementById("repChain").innerHTML = vals.map((v, i) => `${i > 0 ? `<span class="flow-arrow">→</span>` : ""}<span class="cyc-pill ${i === 0 ? "is-start" : (i === vals.length - 1 ? "is-end" : "")}">${v}</span>`).join("");
        document.getElementById("repNote").textContent = even
          ? `n = ${st.repN} çift sayıdır; k(x) = k⁻¹(x) olduğundan sonuç başlangıç değeri olan ${last} sayısına eşittir.`
          : `n = ${st.repN} tek sayıdır; sonuç k(${st.repX}) = ${last} sayısına eşittir.`;
      };
      host.querySelectorAll("[data-rx]").forEach(b => b.onclick = () => { clkSfx(); st.repX = Number(b.dataset.rx); host.querySelectorAll("[data-rx]").forEach(x => x.classList.toggle("active", Number(x.dataset.rx) === st.repX)); updRep(); });
      document.getElementById("slRep").oninput = e => { st.repN = Number(e.target.value); updRep(); };
      updRep();
    } else {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Grafikten Bileşke ve Ters Okuma</h2><span class="formula-chip" id="t3GrChip"></span></div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="scenario-grid three-col">${TRACES.map((tr, i) => `<button type="button" class="scen-btn${i === st.traceIdx ? " active" : ""}" data-tr="${i}"><span class="scen-title">${tr.label}</span></button>`).join("")}</div>
            <div class="toggle-row"><button type="button" class="toggle-chip${st.showStep2 ? " active" : ""}" id="tglS2" aria-pressed="${st.showStep2}">${st.showStep2 ? "2. Adım Sonuç Kılavuzu: Açık" : "Yalnız 1. Adımı Göster"}</button></div>
            <div class="panel-card teal"><div class="pipe-flow" id="grFlow"></div><div class="status-banner ok" id="grNote"></div></div>
          </div>
          <div class="lab-col"><div class="canvas-wrap"><canvas id="graphCanvas" class="sim-canvas" aria-label="f ve g fonksiyonlarının grafiği"></canvas><div class="graph-legend" id="grLegend"></div></div></div>
        </div>`;
      const updGr = () => {
        const tr = TRACES[st.traceIdx];
        document.getElementById("t3GrChip").textContent = st.showStep2 ? `${tr.label} = ${tr.outVal}` : `${tr.label} · 1. adım`;
        document.getElementById("grFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">${tr.inLbl}</span></div><span class="flow-arrow">→</span><div class="unit-box ${tr.midCls}"><span class="unit-tag">${tr.midTag}</span><span class="unit-rule">${tr.midRule}</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">${tr.midLbl}</span><span class="val-node-num">${tr.midVal}</span></div><span class="flow-arrow">→</span><div class="unit-box ${tr.outCls}"><span class="unit-tag">${tr.outTag}</span><span class="unit-rule">${tr.outRule}</span></div><span class="flow-arrow">→</span><div class="val-node ${st.showStep2 ? "is-ok" : "is-warn"}"><span class="val-node-lbl">${tr.outLbl}</span><span class="val-node-num">${st.showStep2 ? tr.outVal : "?"}</span></div>`;
        document.getElementById("grNote").textContent = st.showStep2 ? tr.note : `1. adımda ${tr.midLbl} = ${tr.midVal} değeri okundu; 2. adımı görmek için butonu açınız.`;
        document.getElementById("grLegend").innerHTML = `<span class="leg-item"><span class="leg-swatch is-f"></span><span>f fonksiyonunun grafiği</span></span><span class="leg-item"><span class="leg-swatch is-g"></span><span>g fonksiyonunun grafiği</span></span><span class="leg-item"><span class="leg-swatch is-ray"></span><span>1. adım okuma kılavuzu</span></span>${st.showStep2 ? `<span class="leg-item"><span class="leg-dot is-comp"></span><span>2. adım sonuç noktası</span></span>` : ""}`;
        const pk = setupCanvas("graphCanvas", 250);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cRay, cComp, cSurf } = pk;
          const padL = 32, padR = 16, padT = 16, padB = 24, xMin = -3, xMax = 5, yMin = -3, yMax = 6;
          const tx = xv => padL + ((xv - xMin) / (xMax - xMin)) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          for (let xv = -2; xv <= 4; xv++) { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); }
          for (let yv = -2; yv <= 5; yv++) { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); }
          ctx.strokeStyle = cAxis; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(tx(0), padT); ctx.lineTo(tx(0), H - padB); ctx.stroke();
          ctx.fillStyle = cAxis; ctx.font = "700 11px Segoe UI, sans-serif"; ctx.textAlign = "center";
          [-2, -1, 1, 2, 3, 4].forEach(xv => ctx.fillText(String(xv), tx(xv), ty(0) + 14));
          ctx.textAlign = "right"; [-2, -1, 1, 2, 3, 4, 5].forEach(yv => ctx.fillText(String(yv), tx(0) - 6, ty(yv) + 4));
          const dl = (fn, col) => { ctx.save(); ctx.beginPath(); ctx.rect(padL, padT, W - padL - padR, H - padT - padB); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(tx(xMin), ty(fn(xMin))); ctx.lineTo(tx(xMax), ty(fn(xMax))); ctx.stroke(); ctx.restore(); };
          dl(x => 2 * x - 1, cF); dl(x => x + 2, cG);
          ctx.save(); ctx.strokeStyle = cRay; ctx.lineWidth = 2.2; ctx.setLineDash([6, 4]); ctx.beginPath();
          tr.s1.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(tx(px), ty(py)); else ctx.lineTo(tx(px), ty(py)); });
          ctx.stroke(); ctx.restore();
          const l1 = tr.s1[tr.s1.length - 1];
          ctx.fillStyle = cRay; ctx.beginPath(); ctx.arc(tx(l1[0]), ty(l1[1]), 5.2, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.6; ctx.stroke();
          if (st.showStep2) {
            ctx.save(); ctx.strokeStyle = cComp; ctx.lineWidth = 2.4; ctx.beginPath();
            tr.s2.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(tx(px), ty(py)); else ctx.lineTo(tx(px), ty(py)); });
            ctx.stroke(); ctx.restore();
            const l2 = tr.s2[tr.s2.length - 1];
            ctx.fillStyle = cComp; ctx.beginPath(); ctx.arc(tx(l2[0]), ty(l2[1]), 6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();
          }
        }
      };
      host.querySelectorAll("[data-tr]").forEach(b => b.onclick = () => { clkSfx(); st.traceIdx = Number(b.dataset.tr); host.querySelectorAll("[data-tr]").forEach(x => x.classList.toggle("active", Number(x.dataset.tr) === st.traceIdx)); updGr(); });
      document.getElementById("tglS2").onclick = () => { clkSfx(); st.showStep2 = !st.showStep2; renderTab3(host); };
      updGr();
    }
    host.querySelectorAll("[data-s3]").forEach(b => b.onclick = () => { clkSfx(); st.sub3 = b.dataset.s3; renderTab3(host); });
  }

  function renderActiveTab() {
    updateHeaderTabs();
    const host = document.getElementById("simHost");
    if (st.tab === 0) renderTab0(host);
    else if (st.tab === 1) renderTab1(host);
    else if (st.tab === 2) renderTab2(host);
    else renderTab3(host);
  }

  function goToTab(idx) {
    if (idx < 0 || idx > 3) return;
    clkSfx();
    st.tab = idx;
    st.visited.add(idx);
    renderActiveTab();
  }

  document.querySelectorAll("#mainTabs .stage-tab").forEach(b => { b.onclick = () => goToTab(Number(b.dataset.tab)); });
  document.getElementById("btnPrevTab").onclick = () => goToTab(st.tab - 1);
  document.getElementById("btnNextTab").onclick = () => goToTab(st.tab + 1);
  window.addEventListener("resize", () => renderActiveTab());

  // ── Tema, Ses ve Modallar ──────────────────────────────────────
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtn = document.getElementById("btnTheme");
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtn.innerHTML = isDark ? sunSvg : moonSvg;
    themeBtn.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
    themeBtn.setAttribute("aria-pressed", String(isDark));
    renderActiveTab();
  }
  themeBtn.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light"); };
  if (darkMql && typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light"); });
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const helpModal = document.getElementById("helpModal"), doneModal = document.getElementById("doneModal");
  document.getElementById("btnHelp").onclick = () => { clkSfx(); helpModal.hidden = false; };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); helpModal.hidden = true; };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) helpModal.hidden = true; });
  document.getElementById("btnDone").onclick = () => {
    beep(587, 0.08);
    const cnt = st.visited.size;
    document.getElementById("doneText").textContent = cnt === 4
      ? "4 simülasyon bölümünün tamamını incelediniz."
      : `4 simülasyon bölümünden ${cnt} tanesini incelediniz. Dilerseniz pencereyi kapatıp kalan bölümleri de keşfedebilirsiniz.`;
    doneModal.hidden = false;
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); doneModal.hidden = true; };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) doneModal.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { helpModal.hidden = true; doneModal.hidden = true; } });

  applyTheme(darkMql && darkMql.matches ? "dark" : "light");
})();
