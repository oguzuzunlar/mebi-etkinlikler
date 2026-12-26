(function () {
  "use strict";

  // ── Özgün Örnek Veri Kümeleri ──────────────────────────────────
  const REF_MASSES = [1000, 2000, 3000, 4000, 5000];
  const F_TABLE = [[1, 4], [3, 6], [5, 8], [7, 10], [9, 14]];
  const G_TABLE = [[4, 3], [6, 9], [8, 1], [10, 5], [12, 7]];
  const fMap = new Map(F_TABLE);
  const gMap = new Map(G_TABLE);

  const MONO_SCENARIOS = [
    { name: "f ve g artan", fSub: "f(x) = x + 2", gSub: "g(x) = 2x − 1", fText: "f(x) = x + 2", fDesc: "Artan", gText: "g(x) = 2x − 1", gDesc: "Artan", hText: "(g ∘ f)(x) = 2x + 3", fFn: x => x + 2, gFn: x => 2 * x - 1, hFn: x => 2 * x + 3, note: "Her iki fonksiyon artan olduğu için (g ∘ f)(x) değerleri artar." },
    { name: "f artan, g azalan", fSub: "f(x) = 2x − 1", gSub: "g(x) = −x + 3", fText: "f(x) = 2x − 1", fDesc: "Artan", gText: "g(x) = −x + 3", gDesc: "Azalan", hText: "(g ∘ f)(x) = −2x + 4", fFn: x => 2 * x - 1, gFn: x => -x + 3, hFn: x => -2 * x + 4, note: "f artan, g azalan olduğu için (g ∘ f)(x) değerleri azalır." },
    { name: "f azalan, g artan", fSub: "f(x) = −2x + 3", gSub: "g(x) = x + 1", fText: "f(x) = −2x + 3", fDesc: "Azalan", gText: "g(x) = x + 1", gDesc: "Artan", hText: "(g ∘ f)(x) = −2x + 4", fFn: x => -2 * x + 3, gFn: x => x + 1, hFn: x => -2 * x + 4, note: "f azalan, g artan olduğu için (g ∘ f)(x) değerleri azalır." },
    { name: "f ve g azalan", fSub: "f(x) = −2x + 1", gSub: "g(x) = −x + 2", fText: "f(x) = −2x + 1", fDesc: "Azalan", gText: "g(x) = −x + 2", gDesc: "Azalan", hText: "(g ∘ f)(x) = 2x + 1", fFn: x => -2 * x + 1, gFn: x => -x + 2, hFn: x => 2 * x + 1, note: "İki azalan fonksiyon sıralamayı iki kez ters çevirdiği için g ∘ f fonksiyonu artandır." }
  ];

  const PARITY_CASES = [
    { name: "f çift, g doğrusal fonksiyon", fSub: "f(x) = x² − 1", gSub: "g(x) = 2x + 3", hText: "(g ∘ f)(x) = 2x² + 1", fFn: x => x * x - 1, hFn: x => 2 * x * x + 1, yRange: [-2, 20], note: "f çift fonksiyon olduğu için (g ∘ f)(−x) = (g ∘ f)(x) olur; grafik y eksenine göre simetriktir ve fonksiyon bire bir değildir." },
    { name: "f ve g tek fonksiyon", fSub: "f(x) = −x", gSub: "g(x) = 3x", hText: "(g ∘ f)(x) = −3x", fFn: x => -x, hFn: x => -3 * x, yRange: [-11, 11], note: "f ve g tek fonksiyon olduğu için (g ∘ f)(−x) = −(g ∘ f)(x) olur; grafik orijine göre simetriktir ve fonksiyon bire birdir." },
    { name: "f tek, g çift fonksiyon", fSub: "f(x) = −2x", gSub: "g(x) = x² − 3", hText: "(g ∘ f)(x) = 4x² − 3", fFn: x => -2 * x, hFn: x => 4 * x * x - 3, yRange: [-6, 36], note: "f tek ve g çift fonksiyon olduğu için (g ∘ f)(−x) = (g ∘ f)(x) olur; grafik y eksenine göre simetriktir ve fonksiyon bire bir değildir." }
  ];

  const INV_XS = [-5, -1, 1, 3, 5];
  const REP_XS = [4, 7, 2, -1];
  const kFn = x => Math.round((3 * x - 5) / (x - 3));

  const TRACES = [
    { label: "(f ∘ g)(2)", inLbl: "x = 2", midTag: "g fonksiyonu", midRule: "y = g(x)", midCls: "unit-g", midLbl: "g(2)", midVal: -1, outTag: "f fonksiyonu", outRule: "y = f(x)", outCls: "unit-f", outLbl: "f(−1)", outVal: 2, s1: [[2, 0], [2, -1]], s2: [[-1, 0], [-1, 2]], note: "Grafikte x = 2 için g(2) = −1, ardından x = −1 için f(−1) = 2 okunur." },
    { label: "(f ∘ g⁻¹)(5)", inLbl: "x = 5", midTag: "g⁻¹ tersi", midRule: "y = 5 → x", midCls: "unit-g", midLbl: "g⁻¹(5)", midVal: -1, outTag: "f fonksiyonu", outRule: "y = f(x)", outCls: "unit-f", outLbl: "f(−1)", outVal: 2, s1: [[0, 5], [-1, 5], [-1, 0]], s2: [[-1, 0], [-1, 2]], note: "Grafikte y = 5 için g⁻¹(5) = −1, ardından x = −1 için f(−1) = 2 okunur." },
    { label: "(g ∘ f⁻¹)(5)", inLbl: "x = 5", midTag: "f⁻¹ tersi", midRule: "y = 5 → x", midCls: "unit-f", midLbl: "f⁻¹(5)", midVal: 2, outTag: "g fonksiyonu", outRule: "y = g(x)", outCls: "unit-g", outLbl: "g(2)", outVal: -1, s1: [[0, 5], [2, 5], [2, 0]], s2: [[2, 0], [2, -1]], note: "Grafikte y = 5 için f⁻¹(5) = 2, ardından x = 2 için g(2) = −1 okunur." }
  ];

  const st = {
    tab: 0,
    visited: new Set([0]),
    sound: true,
    theme: "light",
    // Bölüm 1: Zeytinyağı ve Dolum Hattı
    mass: 2000, rateA: 25, rateB: 80, showC: true, showD: false,
    // Bölüm 2: Tanımlılık ve İşlem Sırası
    sub1: "table", tableMode: "gof", tableX: 3, domX: 6, domA: 2, domB: 3, ordX: 2,
    // Bölüm 3: Nitel Özellikler
    sub2: "mono", monoIdx: 0, monoX: 1, parIdx: 0, parX: 2,
    // Bölüm 4: Ters İlişki ve Grafik Okuma
    sub3: "inverse", invX: 3, repX: 4, repN: 4, traceIdx: 1, showStep2: true
  };

  function fmtNum(v, dec) {
    if (!Number.isFinite(v)) return "Tanımsız";
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v)).replace("-", "−");
    return v.toFixed(dec === undefined ? 2 : dec).replace(/\.?0+$/, "").replace(".", ",").replace("-", "−");
  }
  const wrapNeg = v => (v < 0 ? `(${fmtNum(v)})` : fmtNum(v));
  const fmtG = v => `${fmtNum(v, 2)} gram`;
  const fracHtml = (num, den) => `<span class="frac" aria-label="${num} bölü ${den}"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
  const guideHtml = text => `<p class="lab-guide">${text}</p>`;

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
  const clkSfx = () => beep(460, 0.04);

  // ── Ortak Canvas ve Eksen/Eğri Ok Yardımcıları ─────────────────
  function setupCanvas(id, heightPx) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 40) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(rect.width), H = heightPx || 274;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cs = getComputedStyle(document.documentElement);
    return {
      ctx, W, H,
      cGrid: cs.getPropertyValue("--graph-grid").trim() || "#E4DDD0",
      cAxis: cs.getPropertyValue("--graph-axis").trim() || "#4E5651",
      cF: cs.getPropertyValue("--graph-f").trim() || "#2B598C",
      cG: cs.getPropertyValue("--graph-g").trim() || "#C2522B",
      cRay: cs.getPropertyValue("--graph-ray").trim() || "#6B4C9A",
      cComp: cs.getPropertyValue("--graph-comp").trim() || "#0F6B5B",
      cBand: cs.getPropertyValue("--graph-band").trim() || "rgba(15,107,91,0.13)",
      cOk: cs.getPropertyValue("--graph-ok").trim() || "#0F6B5B",
      cErr: cs.getPropertyValue("--graph-err").trim() || "#A62639",
      cSurf: cs.getPropertyValue("--surface").trim() || "#FFFFFF"
    };
  }

  function drawArrowhead(ctx, fromX, fromY, toX, toY, size, color) {
    const ang = Math.atan2(toY - fromY, toX - fromX);
    if (!Number.isFinite(ang)) return;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - size * Math.cos(ang - 0.42), toY - size * Math.sin(ang - 0.42));
    ctx.lineTo(toX - size * Math.cos(ang + 0.42), toY - size * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawAxes(ctx, opts) {
    const { padL, padR, padT, padB, W, H, x0, y0, cAxis, leftArrow } = opts;
    const xEnd = W - padR;
    const yEnd = H - padB;
    ctx.save();
    ctx.strokeStyle = cAxis;
    ctx.lineWidth = 1.6;
    // x ekseni
    ctx.beginPath();
    ctx.moveTo(padL, y0);
    ctx.lineTo(xEnd, y0);
    ctx.stroke();
    if (leftArrow !== false) drawArrowhead(ctx, padL + 10, y0, padL, y0, 7.5, cAxis);
    drawArrowhead(ctx, xEnd - 10, y0, xEnd, y0, 7.5, cAxis);
    // y ekseni
    ctx.beginPath();
    ctx.moveTo(x0, padT);
    ctx.lineTo(x0, yEnd);
    ctx.stroke();
    drawArrowhead(ctx, x0, padT + 10, x0, padT, 7.5, cAxis);
    drawArrowhead(ctx, x0, yEnd - 10, x0, yEnd, 7.5, cAxis);
    // Eksen isimleri: x, y ve O
    ctx.fillStyle = cAxis;
    ctx.font = "800 13px Segoe UI, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("x", xEnd + 5, y0);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("y", x0 + 8, padT + 2);
    ctx.font = "800 12px Segoe UI, sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("O", x0 - 6, y0 + 5);
    ctx.restore();
  }

  function intersectSegmentRect(p1, p2, rect) {
    // Liang-Barsky clipping for a single segment against rect
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    let t0 = 0, t1 = 1;
    const checks = [
      [-dx, p1[0] - rect.left],
      [dx, rect.right - p1[0]],
      [-dy, p1[1] - rect.top],
      [dy, rect.bottom - p1[1]]
    ];
    for (let i = 0; i < checks.length; i++) {
      const p = checks[i][0], q = checks[i][1];
      if (Math.abs(p) < 1e-12) {
        if (q < 0) return null;
      } else {
        const r = q / p;
        if (p < 0) {
          if (r > t1) return null;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return null;
          if (r < t1) t1 = r;
        }
      }
    }
    return [
      [p1[0] + t0 * dx, p1[1] + t0 * dy],
      [p1[0] + t1 * dx, p1[1] + t1 * dy]
    ];
  }

  function drawClippedCurveWithArrows(ctx, fn, xStart, xEnd, tx, ty, plotRect, color, lw, dash, arrowLeft, arrowRight) {
    const steps = 320;
    const raw = [];
    for (let i = 0; i <= steps; i++) {
      const xv = xStart + (i / steps) * (xEnd - xStart);
      const yv = fn(xv);
      if (Number.isFinite(yv)) raw.push([tx(xv), ty(yv)]);
    }
    if (raw.length < 2) return;

    const vis = [];
    for (let i = 0; i < raw.length - 1; i++) {
      const seg = intersectSegmentRect(raw[i], raw[i + 1], plotRect);
      if (seg) {
        if (vis.length === 0 || Math.hypot(seg[0][0] - vis[vis.length - 1][0], seg[0][1] - vis[vis.length - 1][1]) > 0.4) {
          vis.push(seg[0]);
        }
        vis.push(seg[1]);
      }
    }
    if (vis.length < 2) return;

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotRect.left - 1, plotRect.top - 1, plotRect.right - plotRect.left + 2, plotRect.bottom - plotRect.top + 2);
    ctx.clip();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(vis[0][0], vis[0][1]);
    for (let i = 1; i < vis.length; i++) ctx.lineTo(vis[i][0], vis[i][1]);
    ctx.stroke();
    ctx.restore();

    const findDirPt = (fromStart) => {
      if (fromStart) {
        for (let i = 1; i < vis.length; i++) {
          if (Math.hypot(vis[i][0] - vis[0][0], vis[i][1] - vis[0][1]) >= 8) return vis[i];
        }
        return vis[1];
      }
      const last = vis[vis.length - 1];
      for (let i = vis.length - 2; i >= 0; i--) {
        if (Math.hypot(last[0] - vis[i][0], last[1] - vis[i][1]) >= 8) return vis[i];
      }
      return vis[vis.length - 2];
    };

    if (arrowLeft) {
      const pRef = findDirPt(true);
      drawArrowhead(ctx, pRef[0], pRef[1], vis[0][0], vis[0][1], 7.5, color);
    }
    if (arrowRight) {
      const pRef = findDirPt(false);
      const last = vis[vis.length - 1];
      drawArrowhead(ctx, pRef[0], pRef[1], last[0], last[1], 7.5, color);
    }
  }

  function updateHeaderTabs() {
    document.getElementById("progressText").textContent = `${st.visited.size} / 4`;
    document.querySelectorAll("#mainTabs .rail-tab").forEach((b, i) => {
      b.classList.toggle("active", i === st.tab);
      b.classList.toggle("done", st.visited.has(i));
      if (i === st.tab) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    document.getElementById("btnPrevTab").disabled = st.tab === 0;
    document.getElementById("btnNextTab").disabled = st.tab === 3;
  }

  // ── Bölüm 1: Zeytinyağı Üretiminde Ardışık İşlemler ────────────
  function renderTab0(host) {
    host.innerHTML = `
      <div class="lab-head">
        <h2 class="lab-title">Zeytinyağı Üretiminde Ardışık İşlemler</h2>
        ${guideHtml("Bu bölümde iki ardışık işlemin tek bir bileşke fonksiyonla nasıl birleştirildiğini inceleyebilirsiniz. Sürgüleri hareket ettirerek zeytin kütlesini ve oranları değiştiriniz; butonlarla C ve D ünitelerini açıp tablodaki çıktı değerlerinin eşitliğini takip ediniz.")}
      </div>
      <div class="lab-grid">
        <div class="lab-col">
          <div class="panel-card">
            <div class="card-title-row"><span>Sürgü Kontrolleri</span><button type="button" class="toggle-chip" id="btnT0Reset">Başlangıç Değerlerine Al</button></div>
            <div class="slider-row"><label for="slMass">Zeytin Kütlesi (x)</label><input type="range" id="slMass" class="range-input" min="1000" max="5000" step="500" value="${st.mass}"><span class="val-pill" id="vMass"></span></div>
            <div class="slider-row"><label for="slRateA">A Sıkım Oranı</label><input type="range" id="slRateA" class="range-input" min="20" max="40" step="5" value="${st.rateA}"><span class="val-pill" id="vRateA"></span></div>
            <div class="slider-row"><label for="slRateB">B Süzme Verimi</label><input type="range" id="slRateB" class="range-input" min="70" max="90" step="5" value="${st.rateB}"><span class="val-pill" id="vRateB"></span></div>
            <div class="toggle-row">
              <button type="button" class="toggle-chip${st.showC ? " active" : ""}" id="tglC" aria-pressed="${st.showC}">C Ünitesini Göster (h = g ∘ f)</button>
              <button type="button" class="toggle-chip${st.showD ? " active" : ""}" id="tglD" aria-pressed="${st.showD}">D Teneke Dolum Ünitesini Göster (+250 gram)</button>
            </div>
          </div>

          <div class="panel-card">
            <div class="card-title-row"><span>Ardışık Süreç: A Sıkım ve B Süzme Üniteleri</span><span id="t0ABRule"></span></div>
            <div class="pipe-flow">
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill olive" id="fIn"></div></div><span class="tank-name">Zeytin</span><span class="tank-val" id="valIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-f"><span class="unit-tag">A Ünitesi</span><span class="unit-rule" id="ruleA"></span><span class="unit-desc">f fonksiyonu</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill crude" id="fMid"></div></div><span class="tank-name">Ham Zeytinyağı</span><span class="tank-val" id="valMid"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-g"><span class="unit-tag">B Ünitesi</span><span class="unit-rule" id="ruleB"></span><span class="unit-desc">g fonksiyonu</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill pure" id="fOut"></div></div><span class="tank-name">Sızma Zeytinyağı</span><span class="tank-val" id="valOut"></span></div>
            </div>
          </div>

          <div class="panel-card pine" id="cardC"${st.showC ? "" : " hidden"}>
            <div class="card-title-row"><span>Tek Aşamalı Birleşik Ünite: C</span><span id="t0CRule"></span></div>
            <div class="pipe-flow">
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill olive" id="fCIn"></div></div><span class="tank-name">Zeytin</span><span class="tank-val" id="valCIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-c"><span class="unit-tag">C Ünitesi</span><span class="unit-rule" id="ruleC"></span><span class="unit-desc">h = g ∘ f</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill pure" id="fCOut"></div></div><span class="tank-name">Sızma Zeytinyağı</span><span class="tank-val" id="valCOut"></span></div>
            </div>
            <div class="status-banner ok" id="t0EqBadge"></div>
          </div>

          <div class="panel-card plum" id="cardD"${st.showD ? "" : " hidden"}>
            <div class="card-title-row"><span>Üç Aşamalı Süreç: D Teneke Dolum</span><span id="t0DRule"></span></div>
            <div class="pipe-flow">
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill pure" id="fDIn"></div></div><span class="tank-name">Sızma Zeytinyağı</span><span class="tank-val" id="valDIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-d"><span class="unit-tag">D Ünitesi</span><span class="unit-rule">k(x) = x + 250</span><span class="unit-desc">250 gram boş teneke</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="tank-node"><div class="tank-gauge"><div class="tank-fill tin" id="fDOut"></div></div><span class="tank-name">Teneke Toplam</span><span class="tank-val" id="valDOut"></span></div>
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
      const kG = st.rateB / 100;
      const kH = kF * kG;
      const x = st.mass, f = x * kF, g = f * kG, dOut = g + 250;
      const pct = v => `${Math.max(6, Math.min(100, Math.round((v / 5000) * 100)))}%`;
      const setT = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
      const setH = (id, h) => { const el = document.getElementById(id); if (el) el.style.height = h; };

      setT("vMass", fmtG(x));
      setT("vRateA", `%${st.rateA}`);
      setT("vRateB", `%${st.rateB}`);
      setT("ruleA", `f(x) = ${fmtNum(kF, 2)}x`);
      setT("ruleB", `g(x) = ${fmtNum(kG, 2)}x`);
      setT("ruleC", `h(x) = ${fmtNum(kH, 4)}x`);
      setT("t0ABRule", `f(x) = ${fmtNum(kF, 2)}x,  g(x) = ${fmtNum(kG, 2)}x`);
      setT("t0CRule", `h(x) = (g ∘ f)(x) = ${fmtNum(kH, 4)}x`);
      setT("t0DRule", `(k ∘ g ∘ f)(x) = ${fmtNum(kH, 4)}x + 250`);

      setT("valIn", fmtG(x)); setT("valMid", fmtG(f)); setT("valOut", fmtG(g));
      setH("fIn", pct(x)); setH("fMid", pct(f)); setH("fOut", pct(g));
      setT("valCIn", fmtG(x)); setT("valCOut", fmtG(g)); setH("fCIn", pct(x)); setH("fCOut", pct(g));
      setT("valDIn", fmtG(g)); setT("valDOut", fmtG(dOut)); setH("fDIn", pct(g)); setH("fDOut", pct(dOut));
      setT("t0EqBadge", `✓ A → B çıktısı (${fmtG(g)}) = C ünitesi çıktısı (${fmtG(g)})`);

      document.getElementById("t0Head").innerHTML = `<tr><th>Zeytin (x)</th><th>Ham Yağ f(x)</th><th>Sızma Yağ g(f(x))</th>${st.showC ? `<th class="col-pine">C Çıktısı h(x)</th>` : ""}${st.showD ? `<th>Teneke Toplam</th>` : ""}</tr>`;
      document.getElementById("t0Body").innerHTML = REF_MASSES.map(m => {
        const fm = m * kF, gm = fm * kG;
        return `<tr class="${m === x ? "row-hl" : ""}"><td>${fmtG(m)}</td><td>${fmtG(fm)}</td><td>${fmtG(gm)}</td>${st.showC ? `<td><strong>${fmtG(gm)}</strong></td>` : ""}${st.showD ? `<td>${fmtG(gm + 250)}</td>` : ""}</tr>`;
      }).join("");

      document.getElementById("t0Obs").innerHTML = `<strong>Gözlem (x ≥ 0):</strong> g(f(x)) = ${fmtNum(kG, 2)} · (${fmtNum(kF, 2)}x) = ${fmtNum(kH, 4)}x eşitliği iki ardışık işlemi tek bir C ünitesinde birleştirir.${st.showD ? ` D teneke dolum ünitesi eklendiğinde toplam kütle (k ∘ g ∘ f)(x) = ${fmtNum(kH, 4)}x + 250 eşitliğiyle hesaplanır.` : ""}`;
    };

    document.getElementById("slMass").oninput = e => { st.mass = Number(e.target.value); upd(); };
    document.getElementById("slRateA").oninput = e => { st.rateA = Number(e.target.value); upd(); };
    document.getElementById("slRateB").oninput = e => { st.rateB = Number(e.target.value); upd(); };
    document.getElementById("tglC").onclick = () => { clkSfx(); st.showC = !st.showC; renderTab0(host); };
    document.getElementById("tglD").onclick = () => { clkSfx(); st.showD = !st.showD; renderTab0(host); };
    document.getElementById("btnT0Reset").onclick = () => { clkSfx(); st.mass = 2000; st.rateA = 25; st.rateB = 80; st.showC = true; st.showD = false; renderTab0(host); };
    upd();
  }

  // ── Bölüm 2: Tanımlılık ve İşlem Sırası ────────────────────────
  function renderTab1(host) {
    const subNav = `
      <div class="subnav-bar" role="tablist" aria-label="Alt inceleme seçimi">
        <button type="button" class="subnav-btn${st.sub1 === "table" ? " active" : ""}" data-s1="table">Tabloda Bileşke ve Tanımlılık</button>
        <button type="button" class="subnav-btn${st.sub1 === "domain" ? " active" : ""}" data-s1="domain">Tanım Kümesi ve Grafik</button>
        <button type="button" class="subnav-btn${st.sub1 === "order" ? " active" : ""}" data-s1="order">İşlem Sırası: f ∘ g ve g ∘ f</button>
      </div>`;

    if (st.sub1 === "table") {
      const isGof = st.tableMode === "gof";
      const xs = isGof ? F_TABLE.map(r => r[0]) : G_TABLE.map(r => r[0]);
      if (!xs.includes(st.tableX)) st.tableX = xs[0];
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Tabloda Bileşke ve Tanımlılık</h2>${guideHtml("Bu bölümde değer tabloları üzerinden bileşke işleminin tanımlılık koşulunu inceleyebilirsiniz. İşlem yönü ve girdi (x) butonlarını seçiniz; ara değerin ikinci fonksiyonun tanım kümesinde yer alıp almadığını ve sonuç kutusunu takip ediniz.")}</div>${subNav}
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
        document.getElementById("t1Chain").innerHTML = `
          <div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${x}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box ${isGof ? "unit-f" : "unit-g"}"><span class="unit-tag">${isGof ? "f fonksiyonu" : "g fonksiyonu"}</span><span class="unit-rule">${isGof ? "Tablo A" : "Tablo B"}</span></div><span class="flow-arrow">→</span>
          <div class="val-node"><span class="val-node-lbl">${isGof ? `f(${x})` : `g(${x})`}</span><span class="val-node-num">${mid}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box ${isGof ? "unit-g" : "unit-f"}"><span class="unit-tag">${isGof ? "g fonksiyonu" : "f fonksiyonu"}</span><span class="unit-rule">${isGof ? "Tablo B" : "Tablo A"}</span></div><span class="flow-arrow">→</span>
          <div class="val-node ${undef ? "is-err" : "is-ok"}"><span class="val-node-lbl">${isGof ? `g(f(${x}))` : `f(g(${x}))`}</span><span class="val-node-num">${undef ? "Tanımsız" : out}</span></div>`;

        const build = (title, fn, rows, ax) => {
          const found = rows.some(r => r[0] === ax);
          return `<div class="table-card"><div class="table-title">${title}</div><table class="val-table"><tbody>
            <tr><th>x</th>${rows.map(r => `<th class="${r[0] === ax ? "col-hl" : ""}">${r[0]}</th>`).join("")}${!found ? `<th class="col-hdr-miss">${ax}</th>` : ""}</tr>
            <tr><th>${fn}(x)</th>${rows.map(r => `<td class="${r[0] === ax ? "col-hl" : ""}">${r[1]}</td>`).join("")}${!found ? `<td class="col-hdr-miss">—</td>` : ""}</tr>
          </tbody></table></div>`;
        };
        document.getElementById("t1Dual").innerHTML = build("Tablo A: f Fonksiyonu", "f", F_TABLE, isGof ? x : mid) + build("Tablo B: g Fonksiyonu", "g", G_TABLE, isGof ? mid : x);
        const sb = document.getElementById("t1Status");
        sb.className = `status-banner ${undef ? "err" : "ok"}`;
        sb.textContent = undef
          ? `${mid} değeri g fonksiyonunun tanım kümesinde yer almadığı için (g ∘ f)(${x}) tanımsızdır.`
          : `${isGof ? `f(${x}) = ${mid} değeri g` : `g(${x}) = ${mid} değeri f`} fonksiyonunun tanım kümesinde yer aldığı için (${isGof ? "g ∘ f" : "f ∘ g"})(${x}) = ${out} olur.`;
      };
      host.querySelectorAll("[data-tm]").forEach(b => b.onclick = () => { clkSfx(); st.tableMode = b.dataset.tm; st.tableX = st.tableMode === "gof" ? 3 : 4; renderTab1(host); });
      host.querySelectorAll("[data-tx]").forEach(b => b.onclick = () => { clkSfx(); st.tableX = Number(b.dataset.tx); host.querySelectorAll("[data-tx]").forEach(x => x.classList.toggle("active", Number(x.dataset.tx) === st.tableX)); updTbl(); });
      updTbl();
    } else if (st.sub1 === "domain") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Tanım Kümesi Kısıtı ve Grafik Doğrulama</h2>${guideHtml("Bu bölümde iç ve dış fonksiyonların tanım aralıklarının bileşke fonksiyonun tanım kümesini nasıl sınırlandırdığını inceleyebilirsiniz. Sürgüleri hareket ettirerek x, a ve b değerlerini değiştiriniz; şemadaki tanımlılık durumunu ve grafikteki gölgeli aralığı takip ediniz.")}</div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="panel-card">
              <div class="slider-row"><label for="slDomX">Girdi Değeri (x)</label><input type="range" id="slDomX" class="range-input" min="0" max="20" step="1" value="${st.domX}"><span class="val-pill" id="vDomX"></span></div>
              <div class="slider-row"><label for="slDomA">f Tanım Sınırı (a)</label><input type="range" id="slDomA" class="range-input" min="0" max="6" step="1" value="${st.domA}"><span class="val-pill" id="vDomA"></span></div>
              <div class="slider-row"><label for="slDomB">g Tanım Sınırı (b)</label><input type="range" id="slDomB" class="range-input" min="-1" max="4" step="0.5" value="${st.domB}"><span class="val-pill" id="vDomB"></span></div>
            </div>
            <div class="panel-card pine">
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

        const fx = x >= a ? Math.sqrt(x - a) : NaN;
        const gx = Number.isFinite(fx) && fx <= b + 1e-9 ? 3 * fx - 2 : NaN;
        document.getElementById("domChain").innerHTML = `
          <div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${x}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box unit-f"><span class="unit-tag">f: [${a}, ∞) → ℝ</span><span class="unit-rule">√(x − ${a})</span></div><span class="flow-arrow">→</span>
          <div class="val-node ${!Number.isFinite(fx) ? "is-err" : (fx > b + 1e-9 ? "is-warn" : "is-ok")}"><span class="val-node-lbl">f(x)</span><span class="val-node-num">${fmtNum(fx)}</span></div><span class="flow-arrow">→</span>
          <div class="unit-box unit-g"><span class="unit-tag">g: (−∞, ${fmtNum(b)}] → ℝ</span><span class="unit-rule">3x − 2</span></div><span class="flow-arrow">→</span>
          <div class="val-node ${Number.isFinite(gx) ? "is-ok" : "is-err"}"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num">${fmtNum(gx)}</span></div>`;

        const ds = document.getElementById("domStatus");
        ds.className = `status-banner ${Number.isFinite(gx) ? "ok" : "err"}`;
        ds.textContent = maxDom === null
          ? `b = ${fmtNum(b)} < 0 olduğundan f(x) ≥ 0 değerlerinden hiçbiri g fonksiyonunun tanım kümesinde yer almaz.`
          : (!Number.isFinite(fx) ? `x = ${x} değeri [${a}, ∞) aralığında yer almadığı için f(${x}) tanımsızdır.`
          : (!Number.isFinite(gx) ? `f(${x}) = ${fmtNum(fx)} değeri (−∞, ${fmtNum(b)}] aralığında yer almadığı için (g ∘ f)(${x}) tanımsızdır.`
          : `(g ∘ f)(${x}) = 3√(${x} − ${a}) − 2 = ${fmtNum(gx)} olarak tanımlıdır.`));

        document.getElementById("domObs").innerHTML = maxDom === null
          ? `<strong>Gözlem:</strong> g ∘ f fonksiyonunun tanım kümesi <strong>boş kümedir (∅)</strong>.`
          : `<strong>Gözlem:</strong> g ∘ f fonksiyonunun tanım kümesi <strong>[${a}, ${fmtNum(maxDom)}]</strong> olup f fonksiyonunun tanım kümesi olan <strong>[${a}, ∞)</strong> aralığının bir alt kümesidir; görüntü kümesi <strong>[−2, ${fmtNum(3 * b - 2)}]</strong> aralığına eşittir.`;

        document.getElementById("domLegend").innerHTML = `
          <span class="leg-item"><span class="leg-swatch is-f"></span><span>f(x) = √(x − ${a})</span></span>
          <span class="leg-item"><span class="leg-swatch is-g-dash"></span><span>y = ${fmtNum(b)} (g sınırı)</span></span>
          ${maxDom !== null ? `<span class="leg-item"><span class="leg-swatch is-comp"></span><span>(g ∘ f)(x) = 3√(x − ${a}) − 2</span></span>` : ""}`;

        const pk = setupCanvas("domCanvas", 274);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cBand, cOk, cErr, cSurf } = pk;
          const padL = 38, padR = 24, padT = 22, padB = 26, xMax = 22, yMin = -3, yMax = 11;
          const tx = xv => padL + (xv / xMax) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          const plotRect = { left: padL, right: W - padR - 6, top: padT + 4, bottom: H - padB - 4 };
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          [4, 8, 12, 16, 20].forEach(xv => { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); });
          [-2, 2, 4, 6, 8, 10].forEach(yv => { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); });
          if (maxDom !== null) {
            ctx.fillStyle = cBand;
            ctx.fillRect(tx(a), padT, Math.min(tx(maxDom), W - padR) - tx(a), H - padT - padB);
          }
          drawAxes(ctx, { padL, padR, padT, padB, W, H, x0: padL, y0: ty(0), cAxis, leftArrow: false });
          ctx.fillStyle = cAxis; ctx.font = "700 12px Segoe UI, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
          [4, 8, 12, 16, 20].forEach(xv => ctx.fillText(String(xv), tx(xv), ty(0) + 5));
          ctx.textAlign = "right"; ctx.textBaseline = "middle";
          [-2, 2, 4, 6, 8, 10].forEach(yv => ctx.fillText(fmtNum(yv), padL - 7, ty(yv)));
          ctx.save(); ctx.strokeStyle = cG; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
          ctx.beginPath(); ctx.moveTo(padL, ty(b)); ctx.lineTo(W - padR - 10, ty(b)); ctx.stroke(); ctx.restore();
          drawClippedCurveWithArrows(ctx, xv => Math.sqrt(xv - a), a, xMax, tx, ty, plotRect, cF, 2.4, null, false, true);
          ctx.fillStyle = cF; ctx.beginPath(); ctx.arc(tx(a), ty(0), 4, 0, Math.PI * 2); ctx.fill();
          if (maxDom !== null) {
            ctx.save(); ctx.beginPath(); ctx.rect(plotRect.left, plotRect.top, plotRect.right - plotRect.left, plotRect.bottom - plotRect.top); ctx.clip();
            ctx.strokeStyle = cComp; ctx.lineWidth = 3; ctx.beginPath();
            for (let xv = a; xv <= Math.min(maxDom, xMax); xv += 0.2) { const yv = 3 * Math.sqrt(xv - a) - 2; if (xv === a) ctx.moveTo(tx(xv), ty(yv)); else ctx.lineTo(tx(xv), ty(yv)); }
            ctx.stroke(); ctx.restore();
            [[a, -2], [maxDom, 3 * b - 2]].forEach(([ex, ey]) => { if (ex <= xMax) { ctx.fillStyle = cComp; ctx.beginPath(); ctx.arc(tx(ex), ty(ey), 4.5, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.5; ctx.stroke(); } });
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
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">İşlem Sırasının Etkisi: f ∘ g ve g ∘ f</h2>${guideHtml("Bu bölümde bileşke işleminde sıranın sonucu nasıl değiştirdiğini karşılaştırabilirsiniz. Sürgüyü hareket ettirerek girdi değerini değiştiriniz; iki işlem zincirindeki ara değerleri ve sonuç kutularının eşit olup olmadığını takip ediniz.")}</div>${subNav}
        <div class="panel-card plum">
          <div class="slider-row"><label for="slOrdX">Girdi Değeri (x)</label><input type="range" id="slOrdX" class="range-input" min="-3" max="4" step="1" value="${st.ordX}"><span class="val-pill" id="vOrdX"></span></div>
          <div class="pipe-flow" id="fgFlow"></div>
          <div class="pipe-flow" id="gfFlow"></div>
          <div class="status-banner plum" id="ordBadge"></div>
        </div>
        <div class="obs-box"><strong>Gözlem (x ∈ ℝ):</strong> (f ∘ g)(x) = 3x² + 1 ve (g ∘ f)(x) = 9x² − 12x + 5 cebirsel temsilleri birbirine eşit değildir; bileşke işleminin genel olarak değişme özelliği yoktur.</div>`;
      const updOrd = () => {
        const x = st.ordX, gx = x * x + 1, fg = 3 * gx - 2, fx = 3 * x - 2, gf = fx * fx + 1;
        document.getElementById("vOrdX").textContent = `x = ${fmtNum(x)}`;
        document.getElementById("fgFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${fmtNum(x)}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-d"><span class="unit-tag">g(x) = x² + 1</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">g(x)</span><span class="val-node-num">${gx}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-c"><span class="unit-tag">f(x) = 3x − 2</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">(f ∘ g)(x)</span><span class="val-node-num">${fg}</span></div>`;
        document.getElementById("gfFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${fmtNum(x)}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-c"><span class="unit-tag">f(x) = 3x − 2</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">f(x)</span><span class="val-node-num">${fmtNum(fx)}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-d"><span class="unit-tag">g(x) = x² + 1</span></div><span class="flow-arrow">→</span><div class="val-node is-warn"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num">${gf}</span></div>`;
        document.getElementById("ordBadge").textContent = `x = ${fmtNum(x)} için (f ∘ g)(${fmtNum(x)}) = ${fg} ≠ (g ∘ f)(${fmtNum(x)}) = ${gf}`;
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
        <button type="button" class="subnav-btn${st.sub2 === "mono" ? " active" : ""}" data-s2="mono">Artanlık ve Azalanlık</button>
        <button type="button" class="subnav-btn${st.sub2 === "parity" ? " active" : ""}" data-s2="parity">Teklik-Çiftlik ve Bire Birlik</button>
      </div>`;

    if (st.sub2 === "mono") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Artanlık ve Azalanlık</h2>${guideHtml("Bu bölümde f ve g fonksiyonlarının artan veya azalan olma durumunun g ∘ f fonksiyonuna etkisini inceleyebilirsiniz. Dört durumdan birini seçip x sürgüsünü hareket ettiriniz; işlem zincirindeki çıktıları ve grafikteki eğri yönünü takip ediniz.")}</div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="scenario-grid">${MONO_SCENARIOS.map((sc, i) => `<button type="button" class="scen-btn${i === st.monoIdx ? " active" : ""}" data-mi="${i}"><span class="scen-title">${sc.name}</span><span class="scen-sub"><span>${sc.fSub}</span><span>${sc.gSub}</span></span></button>`).join("")}</div>
            <div class="panel-card"><div class="slider-row"><label for="slMonoX">Girdi Değeri (x)</label><input type="range" id="slMonoX" class="range-input" min="-3" max="3" step="1" value="${st.monoX}"><span class="val-pill" id="vMonoX"></span></div><div class="pipe-flow" id="monoFlow"></div><div class="status-banner ok" id="monoNote"></div></div>
          </div>
          <div class="lab-col"><div class="canvas-wrap"><canvas id="monoCanvas" class="sim-canvas" aria-label="Artanlık ve azalanlık grafiği"></canvas><div class="graph-legend" id="monoLegend"></div></div></div>
        </div>`;
      const updMono = () => {
        const sc = MONO_SCENARIOS[st.monoIdx], x = st.monoX, fx = sc.fFn(x), hx = sc.hFn(x);
        document.getElementById("vMonoX").textContent = `x = ${fmtNum(x)}`;
        document.getElementById("monoFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${fmtNum(x)}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-f"><span class="unit-tag">${sc.fText}</span><span class="unit-desc">${sc.fDesc}</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">f(x)</span><span class="val-node-num">${fmtNum(fx)}</span></div><span class="flow-arrow">→</span><div class="unit-box unit-g"><span class="unit-tag">${sc.gText}</span><span class="unit-desc">${sc.gDesc}</span></div><span class="flow-arrow">→</span><div class="val-node is-ok"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num">${fmtNum(hx)}</span></div>`;
        document.getElementById("monoNote").textContent = `Örnekler: x = −1 → ${fmtNum(sc.hFn(-1))}, x = 1 → ${fmtNum(sc.hFn(1))}, x = 2 → ${fmtNum(sc.hFn(2))}. ${sc.note}`;
        document.getElementById("monoLegend").innerHTML = `<span class="leg-item"><span class="leg-swatch is-f"></span><span>${sc.fText}</span></span><span class="leg-item"><span class="leg-swatch is-g-dash"></span><span>${sc.gText}</span></span><span class="leg-item"><span class="leg-swatch is-comp"></span><span>${sc.hText}</span></span><span class="leg-item"><span class="leg-dot is-comp"></span><span>Seçili x noktası</span></span>`;
        const pk = setupCanvas("monoCanvas", 274);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cSurf } = pk;
          const padL = 22, padR = 26, padT = 22, padB = 22, xMin = -4, xMax = 4, yMin = -6, yMax = 8;
          const tx = xv => padL + ((xv - xMin) / (xMax - xMin)) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          const plotRect = { left: padL + 6, right: W - padR - 6, top: padT + 6, bottom: H - padB - 6 };
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          for (let xv = -3; xv <= 3; xv++) if (xv !== 0) { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); }
          [-4, -2, 2, 4, 6].forEach(yv => { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); });
          drawAxes(ctx, { padL, padR, padT, padB, W, H, x0: tx(0), y0: ty(0), cAxis, leftArrow: true });
          ctx.fillStyle = cAxis; ctx.font = "700 12px Segoe UI, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
          [-3, -2, -1, 1, 2, 3].forEach(xv => ctx.fillText(fmtNum(xv), tx(xv), ty(0) + 5));
          ctx.textAlign = "right"; ctx.textBaseline = "middle";
          [-4, -2, 2, 4, 6].forEach(yv => ctx.fillText(fmtNum(yv), tx(0) - 6, ty(yv)));
          drawClippedCurveWithArrows(ctx, sc.fFn, xMin, xMax, tx, ty, plotRect, cF, 2.2, null, true, true);
          drawClippedCurveWithArrows(ctx, sc.gFn, xMin, xMax, tx, ty, plotRect, cG, 2, [6, 5], true, true);
          drawClippedCurveWithArrows(ctx, sc.hFn, xMin, xMax, tx, ty, plotRect, cComp, 3, null, true, true);
          if (hx >= yMin && hx <= yMax) { ctx.fillStyle = cComp; ctx.beginPath(); ctx.arc(tx(x), ty(hx), 5.6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke(); }
        }
      };
      host.querySelectorAll("[data-mi]").forEach(b => b.onclick = () => { clkSfx(); st.monoIdx = Number(b.dataset.mi); host.querySelectorAll("[data-mi]").forEach(x => x.classList.toggle("active", Number(x.dataset.mi) === st.monoIdx)); updMono(); });
      document.getElementById("slMonoX").oninput = e => { st.monoX = Number(e.target.value); updMono(); };
      updMono();
    } else {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Teklik-Çiftlik ve Bire Birlik</h2>${guideHtml("Bu bölümde bileşke fonksiyonun simetri ve bire birlik özelliklerini gözlemleyebilirsiniz. Bir durum seçip x sürgüsünü hareket ettiriniz; tablodaki +x ve −x değerleri ile grafikteki işaretli noktaların konumlarını karşılaştırınız.")}</div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="scenario-grid three-col">${PARITY_CASES.map((pc, i) => `<button type="button" class="scen-btn${i === st.parIdx ? " active" : ""}" data-pi="${i}"><span class="scen-title">${pc.name}</span><span class="scen-sub"><span>${pc.fSub}</span><span>${pc.gSub}</span></span></button>`).join("")}</div>
            <div class="panel-card pine"><div class="slider-row"><label for="slParX">Simetri Değeri (x)</label><input type="range" id="slParX" class="range-input" min="1" max="3" step="1" value="${st.parX}"><span class="val-pill" id="vParX"></span></div>
              <table class="val-table"><thead><tr><th>Girdi</th><th>f(girdi)</th><th>(g ∘ f)(girdi)</th></tr></thead><tbody id="symBody"></tbody></table>
              <div class="status-banner ok" id="parNote"></div>
            </div>
          </div>
          <div class="lab-col"><div class="canvas-wrap"><canvas id="parCanvas" class="sim-canvas" aria-label="Simetri grafiği"></canvas><div class="graph-legend" id="parLegend"></div></div></div>
        </div>`;
      const updPar = () => {
        const pc = PARITY_CASES[st.parIdx], a = st.parX;
        document.getElementById("vParX").textContent = `x = ±${a}`;
        document.getElementById("symBody").innerHTML = `<tr class="row-pos"><td>x = +${a}</td><td>${fmtNum(pc.fFn(a))}</td><td><strong>${fmtNum(pc.hFn(a))}</strong></td></tr><tr class="row-neg"><td>x = −${a}</td><td>${fmtNum(pc.fFn(-a))}</td><td><strong>${fmtNum(pc.hFn(-a))}</strong></td></tr>`;
        document.getElementById("parNote").textContent = pc.note;
        document.getElementById("parLegend").innerHTML = `<span class="leg-item"><span class="leg-swatch is-comp"></span><span>${pc.hText}</span></span><span class="leg-item"><span class="leg-dot is-g"></span><span>(−${a}, ${fmtNum(pc.hFn(-a))})</span></span><span class="leg-item"><span class="leg-dot is-f"></span><span>(+${a}, ${fmtNum(pc.hFn(a))})</span></span>`;
        const pk = setupCanvas("parCanvas", 274);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cSurf } = pk;
          const padL = 32, padR = 26, padT = 22, padB = 22, xMin = -3.5, xMax = 3.5, [yMin, yMax] = pc.yRange;
          const tx = xv => padL + ((xv - xMin) / (xMax - xMin)) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          const plotRect = { left: padL + 6, right: W - padR - 6, top: padT + 6, bottom: H - padB - 6 };
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          [-3, -2, -1, 1, 2, 3].forEach(xv => { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); });
          const yStep = (yMax - yMin) > 25 ? 10 : ((yMax - yMin) > 16 ? 5 : 2);
          for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) if (yv !== 0) { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); }
          drawAxes(ctx, { padL, padR, padT, padB, W, H, x0: tx(0), y0: ty(0), cAxis, leftArrow: true });
          ctx.fillStyle = cAxis; ctx.font = "700 12px Segoe UI, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
          [-3, -2, -1, 1, 2, 3].forEach(xv => ctx.fillText(fmtNum(xv), tx(xv), ty(0) + 5));
          ctx.textAlign = "right"; ctx.textBaseline = "middle";
          for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) if (yv !== 0) ctx.fillText(fmtNum(yv), padL - 5, ty(yv));
          drawClippedCurveWithArrows(ctx, pc.hFn, xMin, xMax, tx, ty, plotRect, cComp, 2.8, null, true, true);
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
    }
    host.querySelectorAll("[data-s2]").forEach(b => b.onclick = () => { clkSfx(); st.sub2 = b.dataset.s2; renderTab2(host); });
  }

  // ── Bölüm 4: Ters ve Grafik Okuma ──────────────────────────────
  function renderTab3(host) {
    const subNav = `
      <div class="subnav-bar" role="tablist" aria-label="Alt inceleme seçimi">
        <button type="button" class="subnav-btn${st.sub3 === "inverse" ? " active" : ""}" data-s3="inverse">f ve f⁻¹ Bileşkesi</button>
        <button type="button" class="subnav-btn${st.sub3 === "repeat" ? " active" : ""}" data-s3="repeat">Tekrarlı Bileşke: k = k⁻¹</button>
        <button type="button" class="subnav-btn${st.sub3 === "graph" ? " active" : ""}" data-s3="graph">Grafikten Bileşke ve Ters Okuma</button>
      </div>`;

    if (st.sub3 === "inverse") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Fonksiyon ile Tersinin Bileşkesi</h2>${guideHtml("Bu bölümde bire bir ve örten bir fonksiyon ile tersinin bileşkesinin doğrusal referans fonksiyona eşitliğini doğrulayabilirsiniz. Girdi (x) butonlarından birini seçiniz; ara adımlardaki hesaplamaları ve her iki işlem zincirinin sonunda başlangıç değerine dönülüp dönülmediğini takip ediniz.")}</div>${subNav}
        <div class="panel-card">
          <div class="inv-def-bar">
            <span class="inv-def-item">f: ℝ → ℝ, f(x) = 2x + 3</span>
            <span class="inv-def-item">f⁻¹: ℝ → ℝ, f⁻¹(x) = ${fracHtml("x − 3", "2")}</span>
          </div>
          <div class="x-picker"><span class="x-picker-lbl">Girdi (x):</span><div class="x-pills">${INV_XS.map(xv => `<button type="button" class="x-pill${xv === st.invX ? " active" : ""}" data-ix="${xv}">${fmtNum(xv)}</button>`).join("")}</div></div>
          <div class="pipe-flow" id="inv1"></div>
          <div class="pipe-flow" id="inv2"></div>
          <div class="status-banner ok" id="invNote"></div>
        </div>`;
      const updInv = () => {
        const x = st.invX;
        const sx = fmtNum(x);
        const parX = wrapNeg(x);
        const fx = 2 * x + 3;
        const sfx = fmtNum(fx);
        const finvx = (x - 3) / 2;
        const sfinv = fmtNum(finvx);
        const parFinv = wrapNeg(finvx);

        document.getElementById("inv1").innerHTML = `
          <div class="val-node is-tight"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${sx}</span></div>
          <span class="flow-arrow">→</span>
          <div class="unit-box unit-f is-wide-inv"><span class="unit-tag">f(x) = 2x + 3</span><span class="unit-sub">f(${sx}) = 2 · ${parX} + 3</span></div>
          <span class="flow-arrow">→</span>
          <div class="val-node is-tight"><span class="val-node-lbl">f(${sx})</span><span class="val-node-num">${sfx}</span></div>
          <span class="flow-arrow">→</span>
          <div class="unit-box unit-g is-wide-inv"><span class="unit-tag"><span>f⁻¹(y) =</span>${fracHtml("y − 3", "2")}</span><span class="unit-sub"><span>f⁻¹(${sfx}) =</span>${fracHtml(`${sfx} − 3`, "2")}</span></div>
          <span class="flow-arrow">→</span>
          <div class="val-node is-ok is-tight"><span class="val-node-lbl">(f⁻¹ ∘ f)(${sx})</span><span class="val-node-num">${sx}</span></div>`;

        document.getElementById("inv2").innerHTML = `
          <div class="val-node is-tight"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x = ${sx}</span></div>
          <span class="flow-arrow">→</span>
          <div class="unit-box unit-g is-wide-inv"><span class="unit-tag"><span>f⁻¹(x) =</span>${fracHtml("x − 3", "2")}</span><span class="unit-sub"><span>f⁻¹(${sx}) =</span>${fracHtml(`${sx} − 3`, "2")}</span></div>
          <span class="flow-arrow">→</span>
          <div class="val-node is-tight"><span class="val-node-lbl">f⁻¹(${sx})</span><span class="val-node-num">${sfinv}</span></div>
          <span class="flow-arrow">→</span>
          <div class="unit-box unit-f is-wide-inv"><span class="unit-tag">f(y) = 2y + 3</span><span class="unit-sub">f(${sfinv}) = 2 · ${parFinv} + 3</span></div>
          <span class="flow-arrow">→</span>
          <div class="val-node is-ok is-tight"><span class="val-node-lbl">(f ∘ f⁻¹)(${sx})</span><span class="val-node-num">${sx}</span></div>`;

        document.getElementById("invNote").textContent = `Gerçek sayılarda bire bir ve örten f fonksiyonu ile tersi f⁻¹ için (f ∘ f⁻¹)(${sx}) = (f⁻¹ ∘ f)(${sx}) = ${sx} olur; sonuç doğrusal referans fonksiyona eşittir.`;
      };
      host.querySelectorAll("[data-ix]").forEach(b => b.onclick = () => { clkSfx(); st.invX = Number(b.dataset.ix); host.querySelectorAll("[data-ix]").forEach(x => x.classList.toggle("active", Number(x.dataset.ix) === st.invX)); updInv(); });
      updInv();
    } else if (st.sub3 === "repeat") {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title"><span>Tekrarlı Bileşke: k(x) =</span>${fracHtml("3x − 5", "x − 3")}</h2>${guideHtml("Bu bölümde kendi tersine eşit olan k fonksiyonunun art arda n kez uygulanmasıyla oluşan bileşkeyi adım adım izleyebilirsiniz. Başlangıç değerini seçip tekrar sayısı sürgüsünü hareket ettiriniz; k(x) = k⁻¹(x) eşitliği nedeniyle her (k ∘ k) çiftinin birbirini nasıl götürdüğünü ve tek-çift tekrar sonucunu takip ediniz.")}</div>${subNav}
        <div class="panel-card">
          <div class="rep-info-grid">
            <div class="rep-info-card pine">
              <div class="rep-info-title">Neden İkili Döngü Oluşur?</div>
              <div class="rep-calc-line"><span>k(x) =</span>${fracHtml("3x − 5", "x − 3")}<span>ve</span><span>k⁻¹(x) =</span>${fracHtml("3x − 5", "x − 3")}</div>
              <p>İki ifade birbirine eşit olduğundan <strong>k = k⁻¹</strong> olur; bu nedenle ardışık her <strong>(k ∘ k)(x) = x</strong> çifti birbirini götürür.</p>
            </div>
            <div class="rep-info-card" id="repCalcCard"></div>
          </div>
          <div class="x-picker"><span class="x-picker-lbl">Başlangıç (x):</span><div class="x-pills">${REP_XS.map(xv => `<button type="button" class="x-pill${xv === st.repX ? " active" : ""}" data-rx="${xv}">${fmtNum(xv)}</button>`).join("")}</div></div>
          <div class="slider-row"><label for="slRep">Tekrar Sayısı (n)</label><input type="range" id="slRep" class="range-input" min="1" max="8" step="1" value="${st.repN}"><span class="val-pill" id="vRep"></span></div>
          <div class="rep-expr-box" id="repExpr"></div>
          <div class="chain-pills" id="repChain"></div>
          <div class="status-banner ok" id="repNote"></div>
        </div>`;
      const updRep = () => {
        const a = st.repX, b = kFn(a), n = st.repN;
        const sa = fmtNum(a), sb = fmtNum(b);
        document.getElementById("repCalcCard").innerHTML = `
          <div class="rep-info-title">Seçili Değer İçin Hesaplama</div>
          <div class="rep-calc-line"><span>k(${sa}) =</span>${fracHtml(`3 · ${wrapNeg(a)} − 5`, `${sa} − 3`)}<span>=</span>${fracHtml(fmtNum(3 * a - 5), fmtNum(a - 3))}<span>=</span><strong>${sb}</strong></div>
          <div class="rep-calc-line"><span>k(${sb}) =</span>${fracHtml(`3 · ${wrapNeg(b)} − 5`, `${sb} − 3`)}<span>=</span>${fracHtml(fmtNum(3 * b - 5), fmtNum(b - 3))}<span>=</span><strong>${sa}</strong></div>`;

        const vals = [a];
        for (let i = 0; i < n; i++) vals.push(kFn(vals[vals.length - 1]));
        const last = vals[vals.length - 1], even = n % 2 === 0;
        const pairs = Math.floor(n / 2);

        const parts = [];
        for (let i = 0; i < pairs; i++) parts.push(`<span class="pair-group">(k ∘ k)</span>`);
        if (!even) parts.push(`<span class="odd-rem">k</span>`);
        const exprInner = parts.join(`<span>∘</span>`);
        document.getElementById("repExpr").innerHTML = even
          ? `${exprInner}<span>(${sa}) =</span><strong>${fmtNum(last)}</strong>`
          : (pairs === 0
              ? `${exprInner}<span>(${sa}) =</span><strong>${fmtNum(last)}</strong>`
              : `${exprInner}<span>(${sa}) = k(${sa}) =</span><strong>${fmtNum(last)}</strong>`);

        document.getElementById("vRep").textContent = `${n} kez`;
        document.getElementById("repChain").innerHTML = vals.map((v, i) => {
          const arrow = i > 0 ? `<span class="arrow-k" aria-label="k uygulanır"><span class="arrow-k-lbl">k</span><span class="arrow-k-sym">→</span></span>` : "";
          const cls = i === 0 ? "is-start" : (i === vals.length - 1 ? "is-end" : "");
          const lbl = i === 0 ? "Başlangıç" : `${i}. adım`;
          const valText = i === 0 ? `x = ${fmtNum(v)}` : fmtNum(v);
          return `${arrow}<span class="rep-step-node ${cls}"><span class="rep-step-lbl">${lbl}</span><span class="rep-step-val">${valText}</span></span>`;
        }).join("");

        document.getElementById("repNote").textContent = even
          ? `n = ${n} çift sayıdır; k(x) = k⁻¹(x) olduğundan ${pairs} adet (k ∘ k) çifti birbirini götürür ve sonuç başlangıç değeri olan ${fmtNum(last)} sayısına eşittir.`
          : `n = ${n} tek sayıdır; ${pairs > 0 ? `${pairs} adet (k ∘ k) çifti birbirini götürür ve ` : ""}sonuç k(${sa}) = ${fmtNum(last)} sayısına eşittir.`;
      };
      host.querySelectorAll("[data-rx]").forEach(b => b.onclick = () => { clkSfx(); st.repX = Number(b.dataset.rx); host.querySelectorAll("[data-rx]").forEach(x => x.classList.toggle("active", Number(x.dataset.rx) === st.repX)); updRep(); });
      document.getElementById("slRep").oninput = e => { st.repN = Number(e.target.value); updRep(); };
      updRep();
    } else {
      host.innerHTML = `<div class="lab-head"><h2 class="lab-title">Grafikten Bileşke ve Ters Okuma</h2>${guideHtml("Bu bölümde koordinat grafiği üzerinden bileşke ve ters fonksiyon değerlerini adım adım okumayı inceleyebilirsiniz. Bir ifade seçiniz ve kılavuz butonunu kullanınız; grafikteki kesikli 1. adım çizgisini ve 2. adım sonuç noktasını takip ediniz.")}</div>${subNav}
        <div class="lab-grid">
          <div class="lab-col">
            <div class="scenario-grid three-col">${TRACES.map((tr, i) => `<button type="button" class="scen-btn${i === st.traceIdx ? " active" : ""}" data-tr="${i}"><span class="scen-title">${tr.label}</span></button>`).join("")}</div>
            <div class="toggle-row"><button type="button" class="toggle-chip${st.showStep2 ? " active" : ""}" id="tglS2" aria-pressed="${st.showStep2}">${st.showStep2 ? "2. Adım Sonuç Kılavuzu: Açık" : "Yalnız 1. Adımı Göster"}</button></div>
            <div class="panel-card pine"><div class="pipe-flow" id="grFlow"></div><div class="status-banner ok" id="grNote"></div></div>
          </div>
          <div class="lab-col"><div class="canvas-wrap"><canvas id="graphCanvas" class="sim-canvas" aria-label="f ve g fonksiyonlarının grafiği"></canvas><div class="graph-legend" id="grLegend"></div></div></div>
        </div>`;
      const updGr = () => {
        const tr = TRACES[st.traceIdx];
        document.getElementById("grFlow").innerHTML = `<div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">${tr.inLbl}</span></div><span class="flow-arrow">→</span><div class="unit-box ${tr.midCls}"><span class="unit-tag">${tr.midTag}</span><span class="unit-rule">${tr.midRule}</span></div><span class="flow-arrow">→</span><div class="val-node"><span class="val-node-lbl">${tr.midLbl}</span><span class="val-node-num">${fmtNum(tr.midVal)}</span></div><span class="flow-arrow">→</span><div class="unit-box ${tr.outCls}"><span class="unit-tag">${tr.outTag}</span><span class="unit-rule">${tr.outRule}</span></div><span class="flow-arrow">→</span><div class="val-node ${st.showStep2 ? "is-ok" : "is-warn"}"><span class="val-node-lbl">${tr.outLbl}</span><span class="val-node-num">${st.showStep2 ? fmtNum(tr.outVal) : "?"}</span></div>`;
        document.getElementById("grNote").textContent = st.showStep2 ? tr.note : `1. adımda ${tr.midLbl} = ${fmtNum(tr.midVal)} değeri okundu; 2. adımı görmek için kılavuz butonunu açınız.`;
        document.getElementById("grLegend").innerHTML = `<span class="leg-item"><span class="leg-swatch is-f"></span><span>f fonksiyonunun grafiği</span></span><span class="leg-item"><span class="leg-swatch is-g"></span><span>g fonksiyonunun grafiği</span></span><span class="leg-item"><span class="leg-swatch is-ray"></span><span>1. adım okuma kılavuzu</span></span>${st.showStep2 ? `<span class="leg-item"><span class="leg-dot is-comp"></span><span>2. adım sonuç noktası</span></span>` : ""}`;
        const pk = setupCanvas("graphCanvas", 274);
        if (pk) {
          const { ctx, W, H, cGrid, cAxis, cF, cG, cRay, cComp, cSurf } = pk;
          const padL = 22, padR = 26, padT = 22, padB = 22, xMin = -3, xMax = 4, yMin = -3, yMax = 6;
          const tx = xv => padL + ((xv - xMin) / (xMax - xMin)) * (W - padL - padR);
          const ty = yv => padT + (H - padT - padB) - ((yv - yMin) / (yMax - yMin)) * (H - padT - padB);
          const plotRect = { left: padL + 6, right: W - padR - 6, top: padT + 6, bottom: H - padB - 6 };
          ctx.strokeStyle = cGrid; ctx.lineWidth = 1;
          for (let xv = -2; xv <= 3; xv++) if (xv !== 0) { ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke(); }
          for (let yv = -2; yv <= 5; yv++) if (yv !== 0) { ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke(); }
          drawAxes(ctx, { padL, padR, padT, padB, W, H, x0: tx(0), y0: ty(0), cAxis, leftArrow: true });
          ctx.fillStyle = cAxis; ctx.font = "700 12px Segoe UI, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
          [-2, -1, 1, 2, 3].forEach(xv => ctx.fillText(fmtNum(xv), tx(xv), ty(0) + 5));
          ctx.textAlign = "right"; ctx.textBaseline = "middle";
          [-2, -1, 1, 2, 3, 4, 5].forEach(yv => ctx.fillText(fmtNum(yv), tx(0) - 6, ty(yv)));
          drawClippedCurveWithArrows(ctx, x => x + 3, xMin, xMax, tx, ty, plotRect, cF, 2.6, null, true, true);
          drawClippedCurveWithArrows(ctx, x => -2 * x + 3, xMin, xMax, tx, ty, plotRect, cG, 2.6, null, true, true);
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

  document.querySelectorAll("#mainTabs .rail-tab").forEach(b => { b.onclick = () => goToTab(Number(b.dataset.tab)); });
  document.getElementById("btnPrevTab").onclick = () => goToTab(st.tab - 1);
  document.getElementById("btnNextTab").onclick = () => goToTab(st.tab + 1);
  window.addEventListener("resize", () => renderActiveTab());

  // ── Tema, Ses ve Modallar ──────────────────────────────────────
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtn = document.getElementById("btnTheme");
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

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
      ? "4 laboratuvar bölümünün tamamını incelediniz."
      : `4 laboratuvar bölümünden ${cnt} tanesini incelediniz. Dilerseniz pencereyi kapatıp kalan bölümleri de keşfedebilirsiniz.`;
    doneModal.hidden = false;
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); doneModal.hidden = true; };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) doneModal.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { helpModal.hidden = true; doneModal.hidden = true; } });

  applyTheme(darkMql && darkMql.matches ? "dark" : "light");
})();
