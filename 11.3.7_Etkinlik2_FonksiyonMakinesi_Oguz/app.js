(function () {
  "use strict";

  const mathSqrt = inner => `<math><msqrt><mrow>${inner}</mrow></msqrt></math>`;

  const fmt = n => {
    if (!Number.isFinite(n)) return "—";
    const r = Math.round(n * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
  };

  const fmtPair = (name, x, y) => {
    const sx = fmt(x), sy = fmt(y);
    const sep = (sx.includes(",") || sy.includes(",")) ? "; " : ", ";
    return `${name}(${sx}${sep}${sy})`;
  };

  const GROUPS = [[0, 1], [2, 3], [4, 5]];
  const GROUP_NAMES = ["Sırala ve Hedefe Ulaş", "Kural ve Grafik Kur", "Ayrıştır ve Gerekçelendir"];
  const groupOf = idx => GROUPS.findIndex(g => g.includes(idx));

  // Blok tanımları
  const BLOCKS = {
    add3:  { id: "add3",  lbl: "x + 3",  fn: x => x + 3,        domMin: null },
    sub1:  { id: "sub1",  lbl: "x − 1",  fn: x => x - 1,        domMin: null },
    sub2:  { id: "sub2",  lbl: "x − 2",  fn: x => x - 2,        domMin: null },
    sub3:  { id: "sub3",  lbl: "x − 3",  fn: x => x - 3,        domMin: null },
    add2:  { id: "add2",  lbl: "x + 2",  fn: x => x + 2,        domMin: null },
    add1:  { id: "add1",  lbl: "x + 1",  fn: x => x + 1,        domMin: null },
    add4:  { id: "add4",  lbl: "x + 4",  fn: x => x + 4,        domMin: null },
    mul2:  { id: "mul2",  lbl: "2x",     fn: x => 2 * x,        domMin: null },
    mul3:  { id: "mul3",  lbl: "3x",     fn: x => 3 * x,        domMin: null },
    sq:    { id: "sq",    lbl: "x²",     fn: x => x * x,        domMin: null },
    lin21: { id: "lin21", lbl: "2x + 1", fn: x => 2 * x + 1,    domMin: null },
    sqrt:  { id: "sqrt",  lbl: mathSqrt("<mi>x</mi>"), txt: "√x", fn: x => (x >= -1e-9 ? Math.sqrt(Math.max(0, x)) : NaN), domMin: 0 }
  };

  const MISSIONS = [
    {
      id: "m0",
      title: "Hedef Çıktıya Ulaş",
      prompt: `Giriş <strong>x = 4</strong> iken makinenin çıkışında <strong>14</strong> değerini elde edecek biçimde iki bloğu sırayla yerleştiriniz.`,
      targetText: "Giriş: x = 4 → Hedef çıkış: 14",
      hint: "Önce 2x uygulanırsa 4 → 8 → 11 elde edilir. 14 sayısına ulaşmak için blokların sırasını değiştiriniz.",
      bank: ["add3", "mul2"],
      fixedX: 4,
      ans: ["add3", "mul2"],
      okMsg: "Doğru! 4 → (x + 3) → 7 → (2x) → 14 elde edilir. Ters sıra 11 verdiği için işlem sırası sonucu değiştirir."
    },
    {
      id: "m1",
      title: "Doğru İki Bloğu Seç ve Sırala",
      prompt: `Üç blok arasından ikisini seçip makineye yerleştiriniz. Kurduğunuz bileşke <strong>x = 3</strong> için <strong>4</strong> ve <strong>x = 1</strong> için <strong>0</strong> çıktısını vermelidir.`,
      targetText: "x = 3 → 4 ve x = 1 → 0",
      hint: "x = 1 için 0 sonucunu veren iç bloğu düşününüz; ardından 3 girdiğinde hangi ikinci işlem 4 sonucunu üretir?",
      bank: ["sub1", "sq", "mul3"],
      probe: { min: -2, max: 5, step: 1, def: 3 },
      ans: ["sub1", "sq"],
      okMsg: "Doğru! (x − 1) ardından x² yerleştirildiğinde h(x) = (x − 1)² oluşur: h(3) = 4 ve h(1) = 0."
    },
    {
      id: "m2",
      title: "Hedef Doğruyu Makineyle Üret",
      prompt: `Grafiği <strong>A(3, 0)</strong> ve <strong>B(4, 2)</strong> hedef noktalarından geçen bileşke doğruyu makine bloklarıyla oluşturunuz.`,
      targetText: "Hedef noktalar: A(3, 0) ve B(4, 2)",
      hint: "x = 3 noktasında çıktının 0 olması için önce hangi blok uygulanmalıdır? Eğim 2 olduğuna göre 2. blok hangisidir?",
      bank: ["mul2", "sub3", "add3"],
      probe: { min: -1, max: 6, step: 1, def: 3 },
      graph: { xMin: -2, xMax: 6.5, yMin: -5.5, yMax: 5.5, goals: [[3, 0, "A(3, 0)"], [4, 2, "B(4, 2)"]] },
      ans: ["sub3", "mul2"],
      okMsg: "Doğru! Önce x − 3 sonra 2x uygulandığında (g ∘ f)(x) = 2(x − 3) = 2x − 6 doğrusu A(3, 0) ve B(4, 2) noktalarından geçer."
    },
    {
      id: "m3",
      title: "Parabolü Hedef Tepeye Taşı",
      prompt: `Tepe noktası <strong>T(2, 0)</strong> olan ve <strong>P(0, 4)</strong> noktasından geçen parabolü elde edecek biçimde iki bloğu sıralayınız.`,
      targetText: "Tepe: T(2, 0) ve nokta: P(0, 4)",
      hint: "Yatay öteleme için x − 2 bloğu kare alma işleminden önce mi sonra mı uygulanmalıdır?",
      bank: ["sub2", "sq", "add2"],
      probe: { min: -2, max: 5, step: 1, def: 2 },
      graph: { xMin: -3.2, xMax: 6.2, yMin: -3.5, yMax: 6.5, goals: [[2, 0, "T(2, 0)"], [0, 4, "P(0, 4)"]] },
      ans: ["sub2", "sq"],
      okMsg: "Doğru! Önce x − 2 ardından x² uygulandığında h(x) = (x − 2)² parabolü T(2, 0) ve P(0, 4) noktalarından geçer."
    },
    {
      id: "m4",
      title: "Bileşkeyi İki Makineye Ayrıştır",
      prompt: `<span class="math-nowrap"><strong>h(x) = ${mathSqrt("<mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn>")}</strong></span> fonksiyonunu verecek biçimde içteki <strong>1. Blok</strong> ve dıştaki <strong>2. Blok</strong> makinelerini seçip yerleştiriniz.`,
      targetText: `Hedef kural: h(x) = ${mathSqrt("<mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn>")}`,
      hint: "Karekökün içindeki bütün ifade tek bir 1. Blok olarak uygulanır; karekök alma işlemi ise en dıştaki 2. Bloktur.",
      bank: ["lin21", "sqrt", "mul2", "add1"],
      probe: { min: -1, max: 4, step: 1, def: 4 },
      ans: ["lin21", "sqrt"],
      okMsg: `Doğru! 1. Blok olarak 2x + 1, 2. Blok olarak ${mathSqrt("<mi>x</mi>")} seçildiğinde h(x) = ${mathSqrt("<mn>2</mn><mi>x</mi><mo>+</mo><mn>1</mn>")} elde edilir.`
    },
    {
      id: "m5",
      title: "Değişme Özelliği İstisnası ve Gerekçe",
      prompt: `<strong>Sırayı Değiştir</strong> butonuyla sınayarak yerleri değişse bile tüm <strong>x</strong> değerlerinde aynı kuralı veren iki bloğu makineye yerleştiriniz ve doğru gerekçeyi seçiniz.`,
      targetText: "Koşul: Tüm x değerlerinde (f ∘ g)(x) = (g ∘ f)(x)",
      hint: "Çarpma işleminde sıranın sonucu değiştirmediği iki bloğu deneyiniz (2x ve 3x).",
      bank: ["mul2", "mul3", "add4", "sq"],
      probe: { min: -2, max: 4, step: 1, def: 2 },
      anyOrderPair: ["mul2", "mul3"],
      options: [
        { id: "o0", label: "Çarpmanın değişme özelliği nedeniyle özel bir durumdur; genel olarak f ∘ g ≠ g ∘ f geçerlidir." },
        { id: "o1", label: "Bu örnek iki bileşkenin her zaman eşit olduğunu ve değişme özelliğinin tüm fonksiyonlarda sağlandığını gösterir." },
        { id: "o2", label: "x + 4 ve x² bloklarının yeri değiştirildiğinde de aynı kural elde edilir." }
      ],
      ansOpt: "o0",
      errMap: {
        o1: "Bir özel durum genel kural değildir. Örneğin x + 4 ve x² bloklarını deneyip sırayı değiştiriniz.",
        o2: "(x + 4)² ile x² + 4 farklı kurallardır; yalnızca özel ikililerde eşitlik sağlanır."
      },
      okMsg: "Doğru! 2x ve 3x blokları her iki sırada da 6x üretir; ancak bu bir özel durumdur ve bileşke işleminde genel olarak değişme özelliği yoktur."
    }
  ];

  // ── Durum ──────────────────────────────────────────────────────
  const st = {
    idx: 0,
    theme: "light",
    sound: true,
    started: false,
    solved: {},
    errFlags: new Set(),
    slots: [null, null], // [slot0BlockId, slot1BlockId]
    activeSlot: 0,
    probeX: 4,
    selOpt: null,
    noteText: ""
  };

  let draggedBlockId = null;
  let draggedFromSlot = null;

  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine"; o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.08));
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + (d || 0.08));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const errSfx = () => beep(220, 0.14, "sawtooth");
  const clkSfx = () => beep(420, 0.04, "sine");

  function evalMachine(x) {
    const b0 = st.slots[0] ? BLOCKS[st.slots[0]] : null;
    const b1 = st.slots[1] ? BLOCKS[st.slots[1]] : null;
    const u = b0 ? b0.fn(x) : x;
    const v = b1 && Number.isFinite(u) ? b1.fn(u) : (b0 && !b1 ? u : NaN);
    return { b0, b1, u, v };
  }

  // ── Canvas Grafik (4 Eksen Oku + Chevron Oklar + Hedef Halkaları) ─
  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      exp: cs.getPropertyValue("--col-exp").trim() || "#285CD1",
      range: cs.getPropertyValue("--col-range").trim() || "#096D60",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#526180",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function clipSegToBox(x0, y0, x1, y1, minX, minY, maxX, maxY) {
    const dx = x1 - x0, dy = y1 - y0;
    let t0 = 0, t1 = 1;
    const p = [-dx, dx, -dy, dy], q = [x0 - minX, maxX - x0, y0 - minY, maxY - y0];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; }
      else {
        const t = q[i] / p[i];
        if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
        else { if (t < t0) return null; if (t < t1) t1 = t; }
      }
    }
    return { x0: x0 + t0 * dx, y0: y0 + t0 * dy, x1: x0 + t1 * dx, y1: y0 + t1 * dy };
  }

  function drawMachineGraph() {
    const m = MISSIONS[st.idx];
    if (!m.graph) return;
    const canvas = document.getElementById("machineCanvas");
    if (!canvas || !canvas.parentElement || canvas.parentElement.offsetParent === null) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const W = Math.max(240, Math.floor(rect.width)), H = Math.max(200, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const col = getColors();
    const g = m.graph;
    const scale = Math.min(W / (g.xMax - g.xMin), H / (g.yMax - g.yMin));
    const cx = (g.xMin + g.xMax) / 2, cy = (g.yMin + g.yMax) / 2;
    const w2x = x => W / 2 + (x - cx) * scale;
    const w2y = y => H / 2 - (y - cy) * scale;
    const x2w = px => cx + (px - W / 2) / scale;
    const y2w = py => cy - (py - H / 2) / scale;

    ctx.clearRect(0, 0, W, H); ctx.fillStyle = col.bg; ctx.fillRect(0, 0, W, H);
    const xMin = x2w(0), xMax = x2w(W), yMin = y2w(H), yMax = y2w(0);
    ctx.strokeStyle = col.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = Math.floor(xMin); x <= Math.ceil(xMax); x++) { const sx = Math.round(w2x(x)) + 0.5; ctx.moveTo(sx, 0); ctx.lineTo(sx, H); }
    for (let y = Math.floor(yMin); y <= Math.ceil(yMax); y++) { const sy = Math.round(w2y(y)) + 0.5; ctx.moveTo(0, sy); ctx.lineTo(W, sy); }
    ctx.stroke();

    const ox = w2x(0), oy = w2y(0);
    ctx.strokeStyle = col.axis; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(8, oy); ctx.lineTo(W - 8, oy); ctx.moveTo(ox, H - 8); ctx.lineTo(ox, 8); ctx.stroke();
    const head = (x, y, ang) => {
      ctx.fillStyle = col.axis; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
      ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
      ctx.closePath(); ctx.fill();
    };
    head(W - 8, oy, 0); head(8, oy, Math.PI); head(ox, 8, -Math.PI / 2); head(ox, H - 8, Math.PI / 2);

    ctx.fillStyle = col.axis; ctx.font = "800 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("x", W - 20, oy - 9); ctx.fillText("y", ox + 9, 19);
    ctx.fillStyle = col.muted; ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "center";
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) { if (x !== 0 && w2x(x) > 20 && w2x(x) < W - 20) ctx.fillText(fmt(x), w2x(x), oy + 14); }
    ctx.textAlign = "right";
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) { if (y !== 0 && w2y(y) > 18 && w2y(y) < H - 16) ctx.fillText(fmt(y), ox - 6, w2y(y) + 4); }
    ctx.fillText("O", ox - 6, oy + 14); ctx.textAlign = "left";

    // Eğri çizimi (her iki blok doluysa bileşkeyi çiz)
    if (st.slots[0] && st.slots[1]) {
      const b0 = BLOCKS[st.slots[0]], b1 = BLOCKS[st.slots[1]];
      const pts = [];
      for (let i = 0; i <= 320; i++) {
        const x = xMin - 0.3 + (i / 320) * (xMax - xMin + 0.6);
        const y = b1.fn(b0.fn(x));
        if (!Number.isFinite(y) || Math.abs(y) > 1e5) { pts.push(null); continue; }
        pts.push({ x: w2x(x), y: w2y(y) });
      }
      const chains = []; let cur = null;
      for (let i = 0; i < pts.length - 1; i++) {
        if (!pts[i] || !pts[i + 1]) { cur = null; continue; }
        const seg = clipSegToBox(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, 7, 7, W - 7, H - 7);
        if (!seg) { cur = null; continue; }
        if (!cur || Math.hypot(cur[cur.length - 1].x - seg.x0, cur[cur.length - 1].y - seg.y0) > 1.8) { cur = [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }]; chains.push(cur); }
        else cur.push({ x: seg.x1, y: seg.y1 });
      }
      ctx.save(); ctx.strokeStyle = col.exp; ctx.lineWidth = 3;
      for (const ch of chains) {
        if (ch.length < 2) continue;
        ctx.beginPath(); ctx.moveTo(ch[0].x, ch[0].y);
        for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y);
        ctx.stroke();
      }
      ctx.restore();
      const chev = (x, y, ang) => {
        ctx.save(); ctx.strokeStyle = col.exp; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(x - 8 * Math.cos(ang - 0.48), y - 8 * Math.sin(ang - 0.48));
        ctx.lineTo(x, y); ctx.lineTo(x - 8 * Math.cos(ang + 0.48), y - 8 * Math.sin(ang + 0.48)); ctx.stroke(); ctx.restore();
      };
      for (const ch of chains) {
        if (ch.length < 2) continue;
        let ref = ch[ch.length - 1]; for (let i = 1; i < ch.length; i++) if (Math.hypot(ch[i].x - ch[0].x, ch[i].y - ch[0].y) >= 8) { ref = ch[i]; break; }
        chev(ch[0].x, ch[0].y, Math.atan2(ch[0].y - ref.y, ch[0].x - ref.x));
        const last = ch[ch.length - 1]; let ref2 = ch[0]; for (let i = ch.length - 2; i >= 0; i--) if (Math.hypot(last.x - ch[i].x, last.y - ch[i].y) >= 8) { ref2 = ch[i]; break; }
        chev(last.x, last.y, Math.atan2(last.y - ref2.y, last.x - ref2.x));
      }
    }

    // Hedef halkaları ve etiketleri
    const placed = [];
    ctx.save(); ctx.font = "800 11.5px 'Segoe UI', system-ui, sans-serif";
    g.goals.forEach(([gx, gy, lbl], idx) => {
      const px = w2x(gx), py = w2y(gy);
      ctx.strokeStyle = col.range; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(px, py, 8.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = col.range; ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fill();
      const tw = ctx.measureText(lbl).width + 10;
      const bx = Math.max(8, Math.min(W - tw - 8, px + (idx === 0 ? -tw / 2 : 10)));
      const by = Math.max(8, Math.min(H - 28, py + (idx === 0 ? 14 : -26)));
      placed.push({ x: bx, y: by, w: tw, h: 20 });
      ctx.fillStyle = col.range; ctx.beginPath(); ctx.roundRect(bx, by, tw, 20, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center"; ctx.fillText(lbl, bx + tw / 2, by + 14);
    });
    ctx.restore();
  }

  // ── Üst Çubuk ──────────────────────────────────────────────────
  function updateTopUI() {
    const doneCount = Object.keys(st.solved).length;
    document.getElementById("progressRing").style.setProperty("--pct", `${Math.round((doneCount / MISSIONS.length) * 100)}%`);
    document.getElementById("progressText").textContent = `${doneCount} / ${MISSIONS.length}`;

    const curG = groupOf(st.idx);
    document.querySelectorAll(".stage-tab").forEach((b, gi) => {
      b.classList.toggle("active", gi === curG);
      b.classList.toggle("done", GROUPS[gi].every(mi => !!st.solved[MISSIONS[mi].id]));
      if (gi === curG) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });

    const prev = document.getElementById("btnPrevMission");
    const next = document.getElementById("btnNextMission");
    prev.disabled = st.idx === 0; prev.style.opacity = st.idx === 0 ? "0.5" : "1";
    next.hidden = st.idx === MISSIONS.length - 1;
  }

  // ── Sol Panel: Etkileşimli Fonksiyon Makinesi Tezgâhı ──────────
  function renderWork() {
    const m = MISSIONS[st.idx];
    const panel = document.getElementById("workPanel");
    const testX = m.fixedX !== undefined ? m.fixedX : st.probeX;
    const { b0, b1, u, v } = evalMachine(testX);
    const bothFilled = !!(b0 && b1);

    const slotHtml = idx => {
      const b = st.slots[idx] ? BLOCKS[st.slots[idx]] : null;
      const act = st.activeSlot === idx;
      return `
        <div class="slot-drop${idx === 1 ? " slot2" : ""}${b ? " filled" : ""}${act ? " active" : ""}" data-slot="${idx}" tabindex="0" role="button" aria-label="${idx + 1}. Blok yuvası${b ? `: ${b.txt || b.lbl}` : " (boş)"}">
          <span class="slot-cap">${idx + 1}. Blok</span>
          <span class="slot-expr">${b ? b.lbl : "Bırak / Seç"}</span>
          ${b ? `<button type="button" class="slot-rm" data-rm="${idx}" aria-label="${idx + 1}. bloğu çıkar">×</button>` : ""}
        </div>
      `;
    };

    const bankHtml = m.bank.map(id => {
      const b = BLOCKS[id];
      const used = st.slots.includes(id);
      return `<button type="button" class="block-chip${used ? " used" : ""}" draggable="true" data-bid="${id}">${b.lbl}</button>`;
    }).join("");

    const probeHtml = m.probe ? `
      <div class="probe-box">
        <div class="slider-row">
          <label for="probeRange">Test Girişi (x)</label>
          <input type="range" id="probeRange" class="range-input" min="${m.probe.min}" max="${m.probe.max}" step="${m.probe.step}" value="${st.probeX}">
          <span class="val-pill" id="probeVal">${fmt(st.probeX)}</span>
        </div>
      </div>
    ` : "";

    const graphHtml = m.graph ? `
      <div class="graph-card">
        <div class="graph-legend">
          <span class="leg-item"><span class="leg-line exp"></span><span>Oluşan bileşke grafiği</span></span>
          <span class="leg-item"><span class="leg-line range"></span><span>Hedef noktalar</span></span>
        </div>
        <div class="canvas-wrap"><canvas id="machineCanvas" aria-label="Kurulan fonksiyon makinesinin canlı grafiği"></canvas></div>
      </div>
    ` : "";

    const statusTxt = bothFilled
      ? (Number.isFinite(v)
          ? `Canlı test: <strong>x = ${fmt(testX)}</strong> → ${b0.lbl} → <strong>${fmt(u)}</strong> → ${b1.lbl} → <strong>${fmt(v)}</strong>`
          : `Canlı test: <strong>x = ${fmt(testX)}</strong> için ara çıktı (${fmt(u)}) 2. bloğun tanım kümesi dışındadır.`)
      : `Başlamak için aşağıdaki bloklardan iki tanesini <strong>1. Blok</strong> ve <strong>2. Blok</strong> yuvalarına sürükleyiniz veya tıklayarak yerleştiriniz.`;

    panel.innerHTML = `
      <div class="work-head">
        <h3 class="work-title">Fonksiyon Makinesi Tezgâhı</h3>
        <span class="formula-chip">x = ${fmt(testX)}</span>
      </div>
      <div class="rail-box">
        <div class="machine-rail">
          <div class="pipe-node"><span class="lbl">Giriş</span><span class="val">${fmt(testX)}</span></div>
          <span class="pipe-arrow" aria-hidden="true">→</span>
          ${slotHtml(0)}
          <span class="pipe-arrow" aria-hidden="true">→</span>
          <div class="pipe-node mid"><span class="lbl">Ara</span><span class="val">${b0 ? fmt(u) : "—"}</span></div>
          <span class="pipe-arrow" aria-hidden="true">→</span>
          ${slotHtml(1)}
          <span class="pipe-arrow" aria-hidden="true">→</span>
          <div class="pipe-node out"><span class="lbl">Çıkış</span><span class="val">${bothFilled ? fmt(v) : "—"}</span></div>
        </div>
        <div class="rail-controls">
          <button type="button" class="btn-secondary" id="btnSwap">⇄ Sırayı Değiştir</button>
          <button type="button" class="btn-secondary" id="btnClearSlots">Yuvaları Temizle</button>
        </div>
      </div>
      <div class="bank-area">
        <div class="bank-title">Kullanılabilir Bloklar (Sürükleyiniz veya Tıklayınız)</div>
        <div class="bank-grid">${bankHtml}</div>
      </div>
      ${probeHtml}
      ${graphHtml}
      <div class="status-banner ${bothFilled && Number.isFinite(v) ? "ok" : "info"}" aria-live="polite">${statusTxt}</div>
    `;

    // Sürükle-bırak ve tıklama olayları
    panel.querySelectorAll(".block-chip").forEach(chip => {
      chip.addEventListener("dragstart", e => {
        draggedBlockId = chip.dataset.bid;
        draggedFromSlot = null;
        try { e.dataTransfer.setData("text/plain", draggedBlockId); } catch (_) { }
      });
      chip.onclick = () => {
        clkSfx();
        const bid = chip.dataset.bid;
        // İlk boş yuva yoksa aktif yuvaya yerleştir; başka yuvadaysa yer değiştir
        const existing = st.slots.indexOf(bid);
        if (existing !== -1) { st.slots[existing] = null; }
        const emptyIdx = st.slots.indexOf(null);
        const target = emptyIdx !== -1 ? emptyIdx : st.activeSlot;
        st.slots[target] = bid;
        st.activeSlot = target === 0 ? 1 : 0;
        clearErrState();
        renderWork();
      };
    });

    panel.querySelectorAll(".slot-drop").forEach(slot => {
      const idx = Number(slot.dataset.slot);
      slot.onclick = e => {
        if (e.target.dataset.rm !== undefined) return;
        clkSfx(); st.activeSlot = idx; renderWork();
      };
      slot.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); st.activeSlot = idx; renderWork(); }
      });
      slot.addEventListener("dragstart", () => {
        if (st.slots[idx]) { draggedBlockId = st.slots[idx]; draggedFromSlot = idx; }
      });
      slot.addEventListener("dragover", e => { e.preventDefault(); slot.classList.add("drag-over"); });
      slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
      slot.addEventListener("drop", e => {
        e.preventDefault(); slot.classList.remove("drag-over");
        const bid = draggedBlockId || (e.dataTransfer ? e.dataTransfer.getData("text/plain") : null);
        if (!bid || !BLOCKS[bid]) return;
        clkSfx();
        const prevIdx = st.slots.indexOf(bid);
        if (prevIdx !== -1 && prevIdx !== idx) {
          const temp = st.slots[idx];
          st.slots[idx] = bid;
          st.slots[prevIdx] = temp;
        } else {
          st.slots[idx] = bid;
        }
        draggedBlockId = null; draggedFromSlot = null;
        clearErrState();
        renderWork();
      });
    });

    panel.querySelectorAll("[data-rm]").forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation(); clkSfx();
        st.slots[Number(btn.dataset.rm)] = null;
        st.activeSlot = Number(btn.dataset.rm);
        clearErrState();
        renderWork();
      };
    });

    document.getElementById("btnSwap").onclick = () => {
      clkSfx();
      st.slots = [st.slots[1], st.slots[0]];
      clearErrState();
      renderWork();
    };
    document.getElementById("btnClearSlots").onclick = () => {
      clkSfx();
      st.slots = [null, null]; st.activeSlot = 0;
      clearErrState();
      renderWork();
    };

    const pr = document.getElementById("probeRange");
    if (pr) {
      pr.oninput = e => {
        st.probeX = Number(e.target.value);
        renderWork();
      };
    }

    if (m.graph) requestAnimationFrame(drawMachineGraph);
  }

  function clearErrState() {
    const m = MISSIONS[st.idx];
    st.errFlags.delete(m.id);
    delete st.solved[m.id];
    const tp = document.getElementById("taskPanel");
    if (tp) tp.className = "task-panel";
    const fb = document.getElementById("taskFb");
    if (fb) { fb.hidden = true; fb.innerHTML = ""; }
    updateTopUI();
  }

  // ── Sağ Görev Kartı ────────────────────────────────────────────
  function renderTask(focusTitle) {
    const m = MISSIONS[st.idx];
    const gi = groupOf(st.idx);
    const groupArr = GROUPS[gi];
    const stepPos = groupArr.indexOf(st.idx) + 1;
    const solved = !!st.solved[m.id];

    const dotsHtml = groupArr.map(mi =>
      `<button type="button" class="part-dot${mi === st.idx ? " current" : ""}${st.solved[MISSIONS[mi].id] ? " done" : ""}" data-jump="${mi}" title="${MISSIONS[mi].title}" aria-label="${MISSIONS[mi].title}"></button>`
    ).join("");

    const makeLead = isMob => `
      <div class="task-top-row">
        <span class="step-kicker">${GROUP_NAMES[gi]} · Görev ${stepPos} / ${groupArr.length}</span>
        <div class="part-dots" role="group" aria-label="Aşama görevleri">${dotsHtml}</div>
      </div>
      <h2 class="task-title" ${isMob ? 'id="mobileTaskTitle"' : 'id="taskTitle"'} tabindex="-1">${m.title}</h2>
      <p class="task-prompt">${m.prompt}</p>
    `;

    const optsHtml = m.options ? `
      <div class="q-options">
        ${m.options.map(o => `<button type="button" class="opt-btn${st.selOpt === o.id ? (solved ? " win" : " selected") : ""}" data-opt="${o.id}">${o.label}</button>`).join("")}
      </div>
    ` : "";

    const noteHtml = m.id === "m5" ? `
      <details class="props-details">
        <summary>Kendi cümlelerinizle özetleyiniz (isteğe bağlı)</summary>
        <label for="m5Note">İki fonksiyonun bileşkesinde hangi durumlarda sıra önemsiz olabilir?</label>
        <textarea id="m5Note" class="note-area" rows="2" maxlength="400" placeholder="Kısa notunuzu buraya yazabilirsiniz...">${st.noteText}</textarea>
      </details>
    ` : "";

    document.getElementById("mobileLead").innerHTML = makeLead(true);
    const panel = document.getElementById("taskPanel");
    panel.className = `task-panel${solved ? " ok" : (st.errFlags.has(m.id) ? " err" : "")}`;
    panel.innerHTML = `
      <div class="task-lead-block">${makeLead(false)}</div>
      <div class="target-box">${m.targetText}</div>
      ${optsHtml}
      <div class="hint-box" id="hintBox" hidden>${m.hint}</div>
      <div class="item-feedback" id="taskFb" hidden aria-live="polite"></div>
      <div class="task-actions">
        <button type="button" class="hint-btn" id="btnHint" aria-expanded="false" aria-controls="hintBox">İpucu</button>
        <div class="footer-group">
          <button type="button" class="btn-primary" id="btnCheckTask">Kontrol Et</button>
        </div>
      </div>
      ${noteHtml}
    `;

    document.querySelectorAll("[data-jump]").forEach(b => b.onclick = () => goToMission(Number(b.dataset.jump), true));
    panel.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        clkSfx(); st.selOpt = btn.dataset.opt;
        clearErrState();
        renderTask(false);
      };
    });
    const noteEl = document.getElementById("m5Note");
    if (noteEl) noteEl.oninput = e => { st.noteText = e.target.value; };

    document.getElementById("btnHint").onclick = () => {
      clkSfx(); const box = document.getElementById("hintBox"); const open = box.hidden;
      box.hidden = !open;
      const hb = document.getElementById("btnHint");
      hb.setAttribute("aria-expanded", String(open)); hb.textContent = open ? "İpucunu Gizle" : "İpucu";
    };
    document.getElementById("btnCheckTask").onclick = checkTask;

    if (solved) showFb("ok", m.okMsg);
    if (focusTitle) {
      const isMob = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
      const t = document.getElementById(isMob ? "mobileTaskTitle" : "taskTitle");
      if (t && t.focus) t.focus({ preventScroll: true });
    }
  }

  function showFb(cls, html) {
    const el = document.getElementById("taskFb");
    if (!el) return;
    el.hidden = false; el.className = `item-feedback ${cls}`; el.innerHTML = html;
  }

  function checkTask() {
    const m = MISSIONS[st.idx];
    const panel = document.getElementById("taskPanel");
    const fail = (cls, msg) => {
      errSfx(); delete st.solved[m.id]; st.errFlags.add(m.id);
      panel.className = `task-panel ${cls === "err" ? "err" : ""}`;
      showFb(cls, msg); updateTopUI();
    };
    const succeed = () => {
      okSfx(); st.solved[m.id] = true; st.errFlags.delete(m.id);
      panel.className = "task-panel ok";
      renderTask(false); updateTopUI();
    };

    if (!st.slots[0] || !st.slots[1]) {
      return fail("warn", "Lütfen kontrol etmeden önce hem 1. Blok hem de 2. Blok yuvasına birer fonksiyon yerleştiriniz.");
    }

    if (m.anyOrderPair) {
      const sortedCur = [...st.slots].sort().join(",");
      const sortedExp = [...m.anyOrderPair].sort().join(",");
      if (sortedCur !== sortedExp) {
        return fail("err", "Seçtiğiniz iki bloğun yerini Sırayı Değiştir butonuyla deneyiniz; sonuç değişiyor mu? Tüm x değerlerinde aynı sonucu veren ikiliyi bulunuz.");
      }
      if (!st.selOpt) return fail("warn", "Makine ikilisi doğru! Şimdi gerekçe seçeneğini de işaretleyiniz.");
      if (st.selOpt !== m.ansOpt) return fail("err", m.errMap[st.selOpt] || "Tekrar deneyiniz.");
      return succeed();
    }

    const [e0, e1] = m.ans;
    if (st.slots[0] === e1 && st.slots[1] === e0) {
      return fail("err", "Doğru blokları seçtiniz ancak sıranız ters! ⇄ Sırayı Değiştir butonuna tıklayarak yeniden kontrol ediniz.");
    }
    if (st.slots[0] !== e0 || st.slots[1] !== e1) {
      return fail("err", "Seçtiğiniz blok birleşimi hedef koşulu sağlamıyor. Canlı testi ve ipucunu inceleyip blokları değiştiriniz.");
    }
    return succeed();
  }

  function goToMission(nextIdx, focusTitle) {
    if (nextIdx < 0 || nextIdx >= MISSIONS.length) return;
    clkSfx(); st.idx = nextIdx;
    const m = MISSIONS[nextIdx];
    st.slots = st.solved[m.id] && m.ans ? [...m.ans] : (st.solved[m.id] && m.anyOrderPair ? [...m.anyOrderPair] : [null, null]);
    st.activeSlot = 0;
    st.probeX = m.probe ? m.probe.def : (m.fixedX || 0);
    st.selOpt = st.solved[m.id] && m.ansOpt ? m.ansOpt : null;
    updateTopUI();
    renderWork();
    renderTask(focusTitle);
  }

  document.querySelectorAll(".stage-tab").forEach(b => {
    b.onclick = () => {
      const gi = Number(b.dataset.group);
      const firstUnsolved = GROUPS[gi].find(mi => !st.solved[MISSIONS[mi].id]);
      goToMission(firstUnsolved !== undefined ? firstUnsolved : GROUPS[gi][0], true);
    };
  });
  document.getElementById("btnPrevMission").onclick = () => goToMission(st.idx - 1, true);
  document.getElementById("btnNextMission").onclick = () => goToMission(st.idx + 1, true);

  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme"), document.getElementById("btnModalTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;
  function applyTheme(t, redraw) {
    st.theme = t === "dark" ? "dark" : "light"; document.documentElement.setAttribute("data-theme", st.theme);
    const d = st.theme === "dark";
    themeBtns.forEach(b => { b.innerHTML = d ? sunSvg : moonSvg; b.setAttribute("aria-label", d ? "Gündüz moduna geç" : "Gece moduna geç"); b.setAttribute("aria-pressed", String(d)); });
    if (redraw) drawMachineGraph();
  }
  if (darkMql) {
    const onCh = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onCh);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onCh);
  }
  themeBtns.forEach(b => b.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light", true); });
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null, lastTrigger = null;
  const getFocusable = m => Array.from(m.querySelectorAll('button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  const openModal = (m, f, tr) => { lastTrigger = tr || null; activeModal = m; m.hidden = false; if (f && f.focus) f.focus(); };
  const closeModal = (m, fb) => { m.hidden = true; const t = fb || lastTrigger; if (activeModal === m) { activeModal = null; lastTrigger = null; } if (t && t.focus) t.focus(); };

  document.getElementById("btnHelp").onclick = () => { clkSfx(); openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp")); };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });
  document.getElementById("btnStart").onclick = () => { clkSfx(); st.started = true; closeModal(introModal, document.querySelector(".stage-tab")); };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const solved = Object.keys(st.solved).length;
    document.getElementById("doneText").textContent = solved === MISSIONS.length
      ? `${MISSIONS.length} görevin tamamını başarıyla tamamladınız. Tebrikler!`
      : `${MISSIONS.length} görevden ${solved} tanesi tamamlandı. Dilerseniz pencereyi kapatıp kalan görevleri de deneyebilirsiniz.`;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

  document.addEventListener("keydown", e => {
    if (e.key === "Tab" && activeModal && !activeModal.hidden) {
      const f = getFocusable(activeModal);
      if (!f.length) { e.preventDefault(); return; }
      const first = f[0], last = f[f.length - 1], cur = document.activeElement;
      if (e.shiftKey) { if (!activeModal.contains(cur) || cur === first || (cur && cur.getAttribute("tabindex") === "-1")) { e.preventDefault(); last.focus(); } }
      else { if (!activeModal.contains(cur) || cur === last) { e.preventDefault(); first.focus(); } }
      return;
    }
    if (e.key === "Escape") {
      if (!helpModal.hidden) closeModal(helpModal);
      else if (!doneModal.hidden) closeModal(doneModal);
      else if (!introModal.hidden && st.started) closeModal(introModal, document.querySelector(".stage-tab"));
    }
  });

  if (typeof ResizeObserver !== "undefined") new ResizeObserver(drawMachineGraph).observe(document.getElementById("workPanel"));
  window.addEventListener("resize", drawMachineGraph);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  updateTopUI();
  renderWork();
  renderTask(false);
  openModal(introModal, document.getElementById("introTitle"), null);
})();
