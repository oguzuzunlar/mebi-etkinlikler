(function () {
  "use strict";

  const st = {
    sound: true,
    theme: "light",
    hideLeft: false,
    propsOpen: false,
    started: false,
    // g(x) = k * log_a(m*x + r) + s
    aMode: "2", // "0.5" | "2" | "e" | "10"
    a: 2,
    k: 1,
    m: 1,
    r: -2,
    s: 1,
    // Kamera (dünya koordinatları)
    cx: 1.5,
    cy: 0.5,
    scale: 46, // piksel / birim
    // Aktif nitel özellik görselleştirme modu:
    // null | "domain" | "range" | "mono" | "zero" | "bijective" | "parity" | "inverse"
    activeProp: null,
    openAccordion: null,
    // Etkileşimli katman değerleri
    hlineY: 1.5,
    monoDx: 2.0,
    monoOffset: 1.0,
    rangeOffset: 2.0,
    invOffset: 2.0,
    mobileSlider: "a",
    mobileTransformOpen: false,
    exploredProps: new Set()
  };

  // Yasaklı noktaları (k ≠ 0, m ≠ 0, a ≠ 1) atlayan indeksli sürgü dizileri
  const KM_VALS = [-5, -4.5, -4, -3.5, -3, -2.5, -2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
  const A_VALS = [];
  for (let v = 0.25; v <= 10.001; v += 0.25) {
    const r = Number(v.toFixed(2));
    if (Math.abs(r - 1) > 1e-6) A_VALS.push(r);
  }
  function nearestIdx(arr, val) {
    let best = 0, bestD = Infinity;
    for (let i = 0; i < arr.length; i++) {
      const d = Math.abs(arr[i] - val);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  }

  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (C) ac = new C();
      }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine";
      o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.11));
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + (d || 0.11));
    } catch (e) { }
  }
  const okSfx = () => { beep(523, 0.1, "triangle"); setTimeout(() => beep(659, 0.14, "triangle"), 80); };
  const clkSfx = () => beep(420, 0.045, "sine");

  const canvas = document.getElementById("graphCanvas");
  const ctx = canvas.getContext("2d");
  const canvasStage = document.getElementById("canvasStage");
  const canvasWrap = document.getElementById("canvasWrap") || canvasStage;
  const formulaLive = document.getElementById("formulaLive");
  const stageRefRule = document.getElementById("stageRefRule");
  const ctrlStrip = document.getElementById("ctrlStrip");
  const transformDesc = document.getElementById("transformDesc");
  const taskHost = document.getElementById("taskHost");
  const overlayHud = document.getElementById("overlayHud");
  const introModal = document.getElementById("introModal");
  const doneModal = document.getElementById("doneModal");

  function fmt(n) {
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n - Math.round(n)) < 1e-6) return String(Math.round(n)).replace("-", "−");
    return n.toFixed(2).replace(/\.?0+$/, "").replace(".", ",").replace("-", "−");
  }

  function fmtPair(a, b) {
    const sa = typeof a === "string" ? a : fmt(a);
    const sb = typeof b === "string" ? b : fmt(b);
    return `(${sa}${sa.includes(",") || sb.includes(",") ? "; " : ", "}${sb})`;
  }

  function fmtCompact(n) {
    if (!Number.isFinite(n)) return "—";
    if (Math.abs(n) >= 10000 || (Math.abs(n) > 0 && Math.abs(n) < 0.005)) {
      const exp = Math.floor(Math.log10(Math.abs(n)));
      const mant = n / Math.pow(10, exp);
      const supMap = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
      const expStr = String(exp).split("").map(c => supMap[c] || c).join("");
      return `${fmt(Number(mant.toFixed(1)))}×10${expStr}`;
    }
    return fmt(n);
  }

  function fmtFrac(num, den) {
    // Handle half-integers (e.g. m = 0.5 or -0.5) cleanly by scaling by 2
    if (Math.abs(den - Math.round(den)) > 1e-6 || Math.abs(num - Math.round(num)) > 1e-6) {
      num = Math.round(num * 2);
      den = Math.round(den * 2);
    }
    if (den < 0) { num = -num; den = -den; }
    const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return fmt(num);
    const sign = num < 0 ? "−" : "";
    return `${sign}${Math.abs(num)}/${den}`;
  }

  function evalInvG(x) {
    const val = (Math.pow(st.a, (x - st.s) / st.k) - st.r) / st.m;
    return Number.isFinite(val) ? val : NaN;
  }

  // Matematiksel değerlendirme
  function evalF(x) {
    if (x <= 0) return NaN;
    return Math.log(x) / Math.log(st.a);
  }

  function evalG(x) {
    const arg = st.m * x + st.r;
    if (arg <= 0) return NaN;
    return st.k * (Math.log(arg) / Math.log(st.a)) + st.s;
  }

  function getAsymX() { return -st.r / st.m; }
  function getZeroX() { return (Math.pow(st.a, -st.s / st.k) - st.r) / st.m; }
  function isIncreasing() { return st.a > 1 ? (st.k * st.m > 0) : (st.k * st.m < 0); }

  function buildTransformSummary() {
    const parts = [];
    if (st.r !== 0) {
      const dir = st.r > 0 ? "negatif" : "pozitif";
      parts.push(`x ekseni boyunca ${dir} yönde ${fmt(Math.abs(st.r))} birim öteleme`);
    }
    if (st.m < 0) parts.push("y eksenine göre yansıma");
    if (Math.abs(st.m) > 1) parts.push(`${fmt(Math.abs(st.m))} kat yatay sıkıştırma`);
    else if (Math.abs(st.m) < 1) parts.push(`${fmt(1 / Math.abs(st.m))} kat yatay gerilme`);

    if (st.k < 0) parts.push("x eksenine göre yansıma");
    if (Math.abs(st.k) > 1) parts.push(`${fmt(Math.abs(st.k))} kat dikey gerilme`);
    else if (Math.abs(st.k) < 1) parts.push(`${fmt(1 / Math.abs(st.k))} kat dikey sıkıştırma`);

    if (st.s !== 0) {
      const dirY = st.s > 0 ? "pozitif" : "negatif";
      parts.push(`y ekseni boyunca ${dirY} yönde ${fmt(Math.abs(st.s))} birim öteleme`);
    }
    const refLabel = st.aMode === "e" ? "ln x" : st.aMode === "10" ? "log x" : `log<sub>${st.aMode === "0.5" ? "1/2" : fmt(st.a)}</sub>x`;
    if (parts.length === 0) {
      return {
        count: 0,
        html: `<strong>Uygulanan Dönüşüm:</strong> g(x), f(x) = ${refLabel} logaritmik referans fonksiyonunun kendisidir.`
      };
    }
    if (parts.length === 1) {
      return {
        count: 1,
        html: `<strong>Uygulanan Dönüşüm (f → g):</strong> ${parts[0]}.`
      };
    }
    return {
      count: parts.length,
      html: `<strong>Uygulanan Dönüşümler (f → g, sırasıyla):</strong> ${parts.join(" → ")}.`
    };
  }

  // ── GeoGebra-Benzeri Yüksek-DPI Canvas Grafik Motoru ───────────
  let W = 640, H = 420;
  function resizeCanvas() {
    const rect = canvasWrap.getBoundingClientRect();
    W = Math.max(280, Math.floor(rect.width));
    H = Math.max(240, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGraph();
  }

  const w2sX = x => W / 2 + (x - st.cx) * st.scale;
  const w2sY = y => H / 2 - (y - st.cy) * st.scale;
  const s2wX = sx => st.cx + (sx - W / 2) / st.scale;
  const s2wY = sy => st.cy - (sy - H / 2) / st.scale;

  function niceStep(scale) {
    const targetPx = 68;
    const raw = targetPx / scale;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / pow;
    if (norm < 1.5) return 1 * pow;
    if (norm < 3.5) return 2 * pow;
    if (norm < 7.5) return 5 * pow;
    return 10 * pow;
  }

  function drawArrow(x1, y1, x2, y2, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.42), y2 - hl * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.42), y2 - hl * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function graphObstacles() {
    const r = canvas.getBoundingClientRect();
    return Array.from(canvasStage.querySelectorAll(
      ".float-legend, .overlay-hud, .float-zoom, #btnTouchPan, .edge-restore-btn"
    )).map(el => el.getBoundingClientRect()).filter(b => b.width && b.height &&
      b.bottom > r.top && b.top < r.bottom).map(b => ({
        l:b.left-r.left, t:b.top-r.top, r:b.right-r.left, b:b.bottom-r.top
      }));
  }

  // Örnekleme iki eksende de yapılır. Sınırdaki kesişim de örneklere dahildir.
  function sampleGraph(fn, inverse, increasing) {
    const points = [];
    function add(x,y) {
      if (x>=-1e-6 && x<=W+1e-6 && y>=-1e-6 && y<=H+1e-6)
        points.push({x:Math.max(0,Math.min(W,x)), y:Math.max(0,Math.min(H,y))});
    }
    for (let x=0; x<=W; x++) add(x,w2sY(fn(s2wX(x))));
    if (inverse) for (let y=0; y<=H; y++) add(w2sX(inverse(s2wY(y))),y);
    const sign=increasing ? -1 : 1;
    return points.sort((a,b)=>a.x-b.x+sign*(a.y-b.y));
  }

  // Panelin arkasından çıkan kısa parçaları kaldır ve ucu panel kenarına oturt.
  function trimEnd(points, boxes) {
    for (const box of boxes) {
      const inside = p => p.x>=box.l && p.x<=box.r && p.y>=box.t && p.y<=box.b;
      let i=0;
      while (i<points.length && !inside(points[i]) &&
             Math.hypot(points[i].x-points[0].x,points[i].y-points[0].y)<25) i++;
      if (i>=points.length || !inside(points[i])) continue;
      while (i<points.length && inside(points[i])) i++;
      if (i===points.length) return [];
      const a=points[i-1], b=points[i];
      let t=1;
      for (const [key,min,max] of [['x',box.l,box.r],['y',box.t,box.b]]) {
        if (b[key]<min || b[key]>max)
          t=Math.min(t,((b[key]<min?min:max)-a[key])/(b[key]-a[key]));
      }
      points=points.slice(i);
      points.unshift({x:a.x+t*(b.x-a.x),y:a.y+t*(b.y-a.y)});
    }
    return points;
  }

  function paintGraph(points, boxes, layers, finiteStart=false) {
    points=trimEnd(trimEnd(points,boxes).reverse(),boxes).reverse();
    if (points.length<2) return;
    const first=points[0], last=points[points.length-1];
    const length=Math.min(15,Math.hypot(last.x-first.x,last.y-first.y)*0.38);
    if (length<2) return;
    const heads=[];
    function prepare(tip,step) {
      let i=step>0 ? 0 : points.length-1;
      while (points[i] && Math.hypot(tip.x-points[i].x,tip.y-points[i].y)<length) i+=step;
      const angle=Math.atan2(tip.y-points[i].y,tip.x-points[i].x);
      heads.push({tip,angle});
      return i;
    }
    const begin=finiteStart ? 0 : prepare(first,1);
    const end=prepare(last,-1);
    const neck=h=>({x:h.tip.x-Math.cos(h.angle)*length*0.72,
                    y:h.tip.y-Math.sin(h.angle)*length*0.72});
    const a=finiteStart ? first : neck(heads[0]), b=neck(heads[heads.length-1]);
    ctx.save();
    ctx.lineCap="butt";
    ctx.lineJoin="round";
    for (const [color,width,dash] of layers) {
      ctx.strokeStyle=color;
      ctx.lineWidth=width;
      ctx.setLineDash(dash || []);
      ctx.beginPath();
      ctx.moveTo(a.x,a.y);
      for (let i=begin;i<=end;i++) ctx.lineTo(points[i].x,points[i].y);
      ctx.lineTo(b.x,b.y);
      ctx.stroke();
    }
    for (const {tip,angle} of heads) {
      ctx.save();
      ctx.translate(tip.x,tip.y);
      ctx.rotate(angle);
      layers.forEach(([color],i)=>{
        const half=length*(i ? 0.26 : 0.45);
        ctx.fillStyle=color;
        ctx.beginPath();
        ctx.moveTo(i ? -length*0.26 : 0,0);
        ctx.lineTo(-length,-half);
        ctx.lineTo(-length,half);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();
    }
    ctx.restore();
    return points;
  }

  function drawAxis(x,y,horizontal,color) {
    const size=horizontal ? W : H;
    ctx.save();
    ctx.translate(x,y);
    if (!horizontal) ctx.rotate(Math.PI/2);
    ctx.fillStyle=color;
    ctx.fillRect(8,-1,size-16,2);
    for (const side of [0,size]) {
      const back=side ? size-10 : 10;
      ctx.beginPath();
      ctx.moveTo(side,0);
      ctx.lineTo(back,-4.5);
      ctx.lineTo(back,4.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawStaticTag(sx, sy, text, bg, fg, align) {
    ctx.save();
    ctx.font = "700 12.5px 'Segoe UI', system-ui, sans-serif";
    const padX = 8;
    const bw = ctx.measureText(text).width + padX * 2;
    const bh = 24;
    const rawX = align === "right" ? sx - bw : align === "center" ? sx - bw / 2 : sx;
    const minTop = window.innerWidth > 768 ? 50 : 8;
    const bx = Math.max(8, Math.min(W - bw - 8, rawX));
    const by = Math.max(minTop, Math.min(H - bh - 8, sy));
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 6);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.fillText(text, bx + padX, by + 16);
    ctx.restore();
  }

  function updateLegend() {
    const setShow = (id, show) => {
      const el = document.getElementById(id);
      if (el) el.hidden = !show;
    };
    setShow("legBijective", st.activeProp === "bijective");
    setShow("legParityEven", st.activeProp === "parity");
    setShow("legParityOdd", st.activeProp === "parity");
    setShow("legInvSym", st.activeProp === "inverse");
    setShow("legInvCurve", st.activeProp === "inverse");
  }

  function drawGraph() {
    const cs = getComputedStyle(document.documentElement);
    const col = {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      subgrid: cs.getPropertyValue("--col-subgrid").trim() || "#EBF0FA",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      ref: cs.getPropertyValue("--col-ref").trim() || "#285CD1",
      tr: cs.getPropertyValue("--col-tr").trim() || "#EA580C",
      asym: cs.getPropertyValue("--col-asym").trim() || "#BE123C",
      zero: cs.getPropertyValue("--col-zero").trim() || "#096D60",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#596786",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF",
      ghost1: cs.getPropertyValue("--col-ghost1").trim() || "#7C3AED",
      ghost2: cs.getPropertyValue("--col-ghost2").trim() || "#0891B2",
      dark: st.theme === "dark"
    };

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = s2wX(0), xMax = s2wX(W);
    const yMin = s2wY(H), yMax = s2wY(0);
    const asymX = getAsymX();
    const zeroX = getZeroX();
    const dir = st.m > 0 ? 1 : -1;

    // ── ETKİLEŞİMLİ ARKA PLAN KATMANI: Tanım Kümesi veya İşaret ──
    if (st.activeProp === "domain") {
      const ax = w2sX(asymX);
      const dx0 = dir > 0 ? Math.max(0, ax) : 0;
      const dw = dir > 0 ? W - dx0 : Math.min(W, ax);
      const ux0 = dir > 0 ? 0 : Math.max(0, ax);
      const uw = dir > 0 ? Math.min(W, ax) : W - Math.max(0, ax);

      // Tanımlı bölge (yeşilimsi yumuşak dolgu)
      ctx.save();
      if (dw > 0) {
        ctx.fillStyle = col.dark ? "rgba(52, 211, 153, 0.10)" : "rgba(9, 109, 96, 0.08)";
        ctx.fillRect(dx0, 0, dw, H);
      }

      // Tanımsız bölge (kırmızımsı/gri çapraz tarama — tam sınırda kırpılmış)
      if (uw > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(ux0, 0, uw, H);
        ctx.clip();
        ctx.fillStyle = col.dark ? "rgba(251, 113, 133, 0.09)" : "rgba(190, 18, 60, 0.06)";
        ctx.fillRect(ux0, 0, uw, H);
        ctx.strokeStyle = col.dark ? "rgba(251, 113, 133, 0.22)" : "rgba(190, 18, 60, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = -H; k < uw + H; k += 18) {
          ctx.moveTo(ux0 + k, 0);
          ctx.lineTo(ux0 + k - H, H);
        }
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    } else if (st.activeProp === "zero") {
      // Pozitif (y > 0) ve Negatif (y < 0) şeritler + "+" / "−" sembolleri
      const oy = w2sY(0);
      const ax = w2sX(asymX);
      const dx0 = dir > 0 ? Math.max(0, ax) : 0;
      const dw = dir > 0 ? W - dx0 : Math.min(W, ax);
      if (dw > 0) {
        const posH = Math.max(0, Math.min(H, oy));
        const negY = Math.max(0, Math.min(H, oy));
        const negH = Math.max(0, H - negY);

        const drawSignPattern = (rx, ry, rw, rh, sym, fillBg, symCol) => {
          if (rw <= 0 || rh <= 0) return;
          ctx.save();
          ctx.beginPath();
          ctx.rect(rx, ry, rw, rh);
          ctx.clip();
          ctx.fillStyle = fillBg;
          ctx.fillRect(rx, ry, rw, rh);
          ctx.fillStyle = symCol;
          ctx.font = "800 18px 'Segoe UI', system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          const gap = 46;
          for (let x = rx + gap * 0.6; x < rx + rw; x += gap) {
            for (let y = ry + gap * 0.6; y < ry + rh; y += gap) {
              ctx.fillText(sym, x, y);
            }
          }
          ctx.restore();
        };

        drawSignPattern(
          dx0, 0, dw, posH, "+",
          col.dark ? "rgba(52, 211, 153, 0.08)" : "rgba(9, 109, 96, 0.06)",
          col.dark ? "rgba(52, 211, 153, 0.30)" : "rgba(5, 150, 105, 0.24)"
        );
        drawSignPattern(
          dx0, negY, dw, negH, "−",
          col.dark ? "rgba(251, 113, 133, 0.08)" : "rgba(190, 18, 60, 0.05)",
          col.dark ? "rgba(251, 113, 133, 0.30)" : "rgba(190, 18, 60, 0.24)"
        );
      }
    }

    // ── Dinamik GeoGebra Izgarası ───────────────────────────────
    const step = niceStep(st.scale);
    const subStep = step / 2;

    ctx.strokeStyle = col.subgrid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin / subStep) * subStep; x <= xMax; x += subStep) {
      const sx = Math.round(w2sX(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / subStep) * subStep; y <= yMax; y += subStep) {
      const sy = Math.round(w2sY(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
      const sx = Math.round(w2sX(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
      const sy = Math.round(w2sY(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    // ── Koordinat Eksenleri ─────────────────────────────────────
    const ox = w2sX(0), oy = w2sY(0);
    if (oy >= 0 && oy <= H) {
      drawAxis(0,oy,true,col.axis);
      ctx.fillStyle = col.axis;
      ctx.font = "800 15px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("x", W - 22, oy - 10);
    }
    if (ox >= 0 && ox <= W) {
      drawAxis(ox,0,false,col.axis);
      ctx.fillStyle = col.axis;
      ctx.font = "800 15px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText("y", ox + 10, 22);
    }

    // Eksen sayıları
    ctx.fillStyle = col.muted;
    ctx.font = "700 12.5px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    const labelY = Math.max(16, Math.min(H - 12, oy + 16));
    for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
      if (Math.abs(x) < 1e-6) continue;
      const sx = w2sX(x);
      if (sx > 24 && sx < W - 24) ctx.fillText(fmt(x), sx, labelY);
    }
    ctx.textAlign = "right";
    const labelX = Math.max(30, Math.min(W - 10, ox - 8));
    for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
      if (Math.abs(y) < 1e-6) continue;
      const sy = w2sY(y);
      if (sy > 20 && sy < H - 18) ctx.fillText(fmt(y), labelX, sy + 4);
    }
    if (ox > 18 && ox < W - 18 && oy > 18 && oy < H - 18) {
      ctx.fillText("O", ox - 7, oy + 15);
    }
    ctx.textAlign = "left";

    // ── Düşey Sınır Doğrusu x = -r/m ────────────────────────────
    const ax = w2sX(asymX);
    if (ax >= -5 && ax <= W + 5) {
      ctx.save();
      ctx.strokeStyle = col.asym;
      ctx.lineWidth = st.activeProp === "domain" ? 3 : 2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(ax, 0);
      ctx.lineTo(ax, H);
      ctx.stroke();
      ctx.restore();
      const asymText = `x = ${fmtFrac(-st.r, st.m)}`;
      const tagTop = window.innerWidth > 768 ? 52 : 12;
      drawStaticTag(ax > W - 95 ? ax - 8 : ax + 8, tagTop, asymText, col.asym, "#ffffff", ax > W - 95 ? "right" : "left");
    }

    // ── Referans f(x) ve Dönüştürülmüş g(x) Eğrileri ────────────
    const boxes=graphObstacles();
    function plot(fn,inverse,increasing,color,width,dash) {
      const pts=paintGraph(sampleGraph(fn,inverse,increasing),boxes,[[color,width,dash]]);
      if (!pts) return null;
      const p=pts[Math.floor(pts.length/2)];
      return {sx:p.x,sy:p.y};
    }
    plot(evalF,y=>Math.pow(st.a,y),st.a>1,col.ref,2.3,[7,5]);
    plot(evalG,evalInvG,isIncreasing(),col.tr,3.2);

    // ── Fonksiyonun Sıfırı Noktası ──────────────────────────────
    if (Number.isFinite(zeroX)) {
      const zx = w2sX(zeroX);
      if (zx >= -10 && zx <= W + 10 && oy >= -10 && oy <= H + 10) {
        ctx.save();
        ctx.fillStyle = col.zero;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(zx, oy, st.activeProp === "zero" ? 7.5 : 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        if (st.activeProp === "zero") {
          drawStaticTag(zx > W - 130 ? zx - 8 : zx + 8, oy - 30, `Sıfır: ${fmtPair(zeroX, 0)}`, col.zero, "#ffffff", zx > W - 130 ? "right" : "left");
        }
      }
    }

    // ── ÖN PLAN ETKİLEŞİMLİ NİTEL ÖZELLİK KATMANLARI ────────────
    if (st.activeProp === "domain") {
      // Bölge etiketlerini ızgara, eksen ve eğrilerin ÜST katmanında net ve opak çiz
      const ax = w2sX(asymX);
      const dx0 = dir > 0 ? Math.max(0, ax) : 0;
      const dw = dir > 0 ? W - dx0 : Math.min(W, ax);
      const ux0 = dir > 0 ? 0 : Math.max(0, ax);
      const uw = dir > 0 ? Math.min(W, ax) : W - Math.max(0, ax);
      const hasFloatLegend = window.innerWidth > 768;
      const tagY = hasFloatLegend ? (W < 480 ? 112 : 76) : 14;
      const drawRegionBadge = (rx0, rw, text, bg, fg, borderCol) => {
        if (rw < 105) return;
        ctx.save();
        ctx.font = W < 480 ? "800 12px 'Segoe UI', system-ui, sans-serif" : "800 13px 'Segoe UI', system-ui, sans-serif";
        const padX = 10;
        const tw = ctx.measureText(text).width + padX * 2;
        if (tw > rw - 12) { ctx.restore(); return; }
        const bx = rx0 + (rw - tw) / 2;
        ctx.fillStyle = bg;
        ctx.strokeStyle = borderCol;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(bx, tagY, tw, 28, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = fg;
        ctx.textAlign = "center";
        ctx.fillText(text, bx + tw / 2, tagY + 18.5);
        ctx.restore();
      };
      drawRegionBadge(
        ux0, uw, "Tanımsız Olduğu Bölge",
        col.dark ? "#2E1821" : "#FFF1F2",
        col.asym, col.asym
      );
      drawRegionBadge(
        dx0, dw, "Tanımlı Olduğu Bölge",
        col.dark ? "#132A23" : "#ECFDF5",
        col.zero, col.zero
      );
    } else if (st.activeProp === "range") {
      // y ekseni boyunca çift yönlü (-∞, +∞) görüntü kümesi oku + izdüşüm noktası
      const px = asymX + dir * st.rangeOffset;
      const py = evalG(px);
      if (ox >= 10 && ox <= W - 10) {
        drawArrow(ox, H / 2, ox, 26, col.zero, 4);
        drawArrow(ox, H / 2, ox, H - 26, col.zero, 4);
        const rangeTagText = "Görüntü Kümesi: ℝ";
        const rangeTagY = window.innerWidth > 768 ? 52 : 12;
        drawStaticTag(ox > 180 ? ox - 10 : ox + 12, rangeTagY, rangeTagText, col.zero, "#ffffff", ox > 180 ? "right" : "left");
      }
      if (Number.isFinite(py)) {
        const sx = w2sX(px), sy = w2sY(py);
        ctx.save();
        ctx.strokeStyle = col.zero;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(sx, sy); ctx.lineTo(ox, sy);
        ctx.stroke();
        ctx.fillStyle = col.tr;
        ctx.beginPath(); ctx.arc(sx, sy, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = col.zero;
        ctx.beginPath(); ctx.arc(ox, sy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawStaticTag(sx + 10, sy - 26, "P", col.tr, "#ffffff", "left");
      }
    } else if (st.activeProp === "mono") {
      // İki nokta karşılaştırması: x1 < x2 iken g(x1) ile g(x2)
      const baseX = asymX + dir * st.monoOffset;
      const otherX = asymX + dir * (st.monoOffset + st.monoDx);
      const x1 = Math.min(baseX, otherX);
      const x2 = Math.max(baseX, otherX);
      const y1 = evalG(x1), y2 = evalG(x2);
      if (Number.isFinite(y1) && Number.isFinite(y2)) {
        const s1x = w2sX(x1), s1y = w2sY(y1);
        const s2x = w2sX(x2), s2y = w2sY(y2);
        // Yatay artış oku (Δx > 0) ve dikey değişim oku (Δy)
        drawArrow(s1x, s1y, s2x, s1y, col.ref, 2.6);
        drawArrow(s2x, s1y, s2x, s2y, y2 > y1 ? col.zero : col.asym, 3);
        ctx.save();
        ctx.fillStyle = col.ref;
        ctx.beginPath(); ctx.arc(s1x, s1y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = y2 > y1 ? col.zero : col.asym;
        ctx.beginPath(); ctx.arc(s2x, s2y, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawStaticTag(s1x - 8, s1y + 8, "A", col.ref, "#ffffff", "right");
        drawStaticTag(s2x + 10, s2y - 26, "B", y2 > y1 ? col.zero : col.asym, "#ffffff", "left");
      }
    } else if (st.activeProp === "bijective") {
      // Yatay doğru testi y = c (sürüklenebilir)
      const sy = w2sY(st.hlineY);
      ctx.save();
      ctx.strokeStyle = col.ghost1;
      ctx.lineWidth = 2.6;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(W, sy);
      ctx.stroke();
      ctx.restore();
      const ix = (Math.pow(st.a, (st.hlineY - st.s) / st.k) - st.r) / st.m;
      if (Number.isFinite(ix)) {
        const isx = w2sX(ix);
        ctx.save();
        ctx.fillStyle = col.ghost1;
        ctx.strokeStyle = col.surface;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(isx, sy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        drawStaticTag(isx + 10, sy - 28, "K", col.ghost1, "#ffffff", "left");
      }
      drawStaticTag(12, sy - 28, `y = ${fmt(st.hlineY)}`, col.ghost1, "#ffffff", "left");
    } else if (st.activeProp === "parity") {
      // g(-x) (y eksenine yansıma - çift testi) ve -g(-x) (orijine yansıma - tek testi) — lejandda gösterilir
      plot(x=>evalG(-x),y=>-evalInvG(y),!isIncreasing(),col.ghost1,2.2,[5,5]);
      plot(x=>-evalG(-x),y=>-evalInvG(-y),isIncreasing(),col.ghost2,2.2,[2,4]);
    } else if (st.activeProp === "inverse") {
      // y = x simetri doğrusu ve g⁻¹ — lejandda gösterilir
      plot(x=>x,y=>y,true,col.ghost1,2,[7,5]);
      plot(evalInvG,evalG,isIncreasing(),col.ghost2,3);

      // Simetrik nokta çifti P(x0, y0) ve P'(y0, x0)
      const px0 = asymX + dir * st.invOffset;
      const py0 = evalG(px0);
      if (Number.isFinite(py0)) {
        const psx = w2sX(px0), psy = w2sY(py0);
        const qsx = w2sX(py0), qsy = w2sY(px0);
        ctx.save();
        ctx.strokeStyle = col.ghost1;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(psx, psy);
        ctx.lineTo(qsx, qsy);
        ctx.stroke();
        ctx.fillStyle = col.tr;
        ctx.beginPath(); ctx.arc(psx, psy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = col.ghost2;
        ctx.beginPath(); ctx.arc(qsx, qsy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawStaticTag(psx + 10, psy - 26, "P", col.tr, "#ffffff", "left");
        drawStaticTag(qsx - 10, qsy - 26, "P′", col.ghost2, "#ffffff", "right");
      }
    }
  }

  // ── Grafik Üstü Etkileşimli HUD Çubuğu (Sürüklerken DOM sıfırlanmaz) ──
  let lastHudProp = null;
  function renderOverlayHud() {
    updateLegend();
    if (!st.activeProp) {
      overlayHud.hidden = true;
      lastHudProp = null;
      return;
    }
    overlayHud.hidden = false;
    const boundStr = fmtFrac(-st.r, st.m);
    const dir = st.m > 0 ? 1 : -1;
    const zeroX = getZeroX();
    const inc = isIncreasing();

    let title = "";
    let body = "";
    let ctrlHtml = "";

    if (st.activeProp === "domain") {
      title = "Tanım Kümesi İncelemesi";
      const side = st.m > 0 ? "sağında" : "solunda";
      const ineq = st.m > 0 ? `x > ${boundStr}` : `x < ${boundStr}`;
      body = `Fonksiyonun tanımlı olması için mx + r > 0 (<strong>${ineq}</strong>) olmalıdır. Grafik <strong>x = ${boundStr}</strong> doğrusunun ${side} tanımlıdır.`;
    } else if (st.activeProp === "range") {
      title = "Görüntü Kümesi (ℝ) İncelemesi";
      const px = getAsymX() + dir * st.rangeOffset;
      const py = evalG(px);
      body = `P${fmtPair(px, py)} noktasının y eksenindeki görüntüsü <strong>${fmt(py)}</strong> olur. g fonksiyonu tüm gerçek sayı değerlerini alır. Görüntü kümesi ℝ olduğundan maksimum ve minimum noktası yoktur.`;
      ctrlHtml = `<div class="hud-ctrl"><label>Nokta konumu: <input type="range" id="hudRangeSlider" min="0.1" max="6" step="0.05" value="${st.rangeOffset}"></label></div>`;
    } else if (st.activeProp === "mono") {
      title = `Artanlık-Azalanlık İncelemesi (${inc ? "Artan" : "Azalan"})`;
      const baseX = getAsymX() + dir * st.monoOffset;
      const otherX = getAsymX() + dir * (st.monoOffset + st.monoDx);
      const x1 = Math.min(baseX, otherX), x2 = Math.max(baseX, otherX);
      const y1 = evalG(x1), y2 = evalG(x2);
      const cmp = y2 > y1 ? "<" : ">";
      body = `x₁ = ${fmt(x1)} < x₂ = ${fmt(x2)} iken g(x₁) = ${fmt(y1)} <strong>${cmp}</strong> g(x₂) = ${fmt(y2)} olduğundan g fonksiyonu <strong>${inc ? "artan" : "azalan"}</strong>dır.`;
      ctrlHtml = `<div class="hud-ctrl"><label>Başlangıç: <input type="range" id="hudMonoOff" min="0.2" max="4" step="0.05" value="${st.monoOffset}"></label><label>Aralık (Δx): <input type="range" id="hudMonoDx" min="0.5" max="4" step="0.1" value="${st.monoDx}"></label></div>`;
    } else if (st.activeProp === "zero") {
      title = "Fonksiyonun Sıfırı ve İşareti";
      const posRange = inc
        ? (st.m > 0 ? fmtPair(zeroX, "∞") : fmtPair(zeroX, boundStr))
        : (st.m > 0 ? fmtPair(boundStr, zeroX) : fmtPair("−∞", zeroX));
      body = `g(x) = 0 eşitliğini sağlayan <strong>x = ${fmt(zeroX)}</strong> değeri fonksiyonun sıfırıdır. Üst bölge pozitif (+), alt bölge negatif (−) değerlidir (pozitif aralık: ${posRange}).`;
    } else if (st.activeProp === "bijective") {
      const ix = (Math.pow(st.a, (st.hlineY - st.s) / st.k) - st.r) / st.m;
      title = "Bire Birlik ve Örtenlik İncelemesi";
      body = `<strong>y = ${fmt(st.hlineY)}</strong> doğrusunu yukarı-aşağı sürükleyiniz. Tek kesişim noktası: <strong>K${fmtPair(ix, st.hlineY)}</strong>. Her y değeri için tanım kümesinde yalnızca bir x değeri bulunduğundan g <strong>bire bir ve örten</strong>dir.`;
      ctrlHtml = `<div class="hud-ctrl"><label>y değeri: <input type="range" id="hudHline" min="-4" max="5" step="0.05" value="${st.hlineY}"></label></div>`;
    } else if (st.activeProp === "parity") {
      title = "Teklik-Çiftlik ve Periyot İncelemesi";
      body = `Mor kesikli <strong>g(−x)</strong> (y eksenine göre yansıma) ve turkuaz <strong>−g(−x)</strong> (orijine göre yansıma) grafikleri g ile çakışmadığından g <strong>tek veya çift fonksiyon değildir</strong>. Ayrıca logaritmik fonksiyon periyodik değildir.`;
    } else if (st.activeProp === "inverse") {
      title = "Ters Fonksiyon (g⁻¹) ve y = x Simetrisi";
      const px0 = getAsymX() + dir * st.invOffset;
      const py0 = evalG(px0);
      body = `g logaritmik fonksiyonu ile <strong>g⁻¹</strong> üstel fonksiyonunun grafikleri <strong>y = x</strong> doğrusuna göre simetriktir: P${fmtPair(px0, py0)} ↔ P'${fmtPair(py0, px0)}.`;
      ctrlHtml = `<div class="hud-ctrl"><label>Simetrik nokta konumu: <input type="range" id="hudInvSlider" min="0.2" max="6" step="0.05" value="${st.invOffset}"></label></div>`;
    }

    if (lastHudProp !== st.activeProp) {
      lastHudProp = st.activeProp;
      overlayHud.innerHTML = `
        <div class="hud-top">
          <span class="hud-title" id="hudTitle">${title}</span>
          <button type="button" class="hud-close" id="btnCloseHud">Kapat ✕</button>
        </div>
        <div id="hudBody">${body}</div>
        ${ctrlHtml}
      `;

      document.getElementById("btnCloseHud").onclick = () => {
        clkSfx();
        st.activeProp = null;
        renderOverlayHud();
        renderPanel();
        drawGraph();
      };
      const rSl = document.getElementById("hudRangeSlider");
      if (rSl) rSl.oninput = e => { st.rangeOffset = Number(e.target.value); renderOverlayHud(); drawGraph(); };
      const mOff = document.getElementById("hudMonoOff");
      if (mOff) mOff.oninput = e => { st.monoOffset = Number(e.target.value); renderOverlayHud(); drawGraph(); };
      const mDx = document.getElementById("hudMonoDx");
      if (mDx) mDx.oninput = e => { st.monoDx = Number(e.target.value); renderOverlayHud(); drawGraph(); };
      const hl = document.getElementById("hudHline");
      if (hl) hl.oninput = e => { st.hlineY = Number(e.target.value); renderOverlayHud(); drawGraph(); };
      const invSl = document.getElementById("hudInvSlider");
      if (invSl) invSl.oninput = e => { st.invOffset = Number(e.target.value); renderOverlayHud(); drawGraph(); };
    } else {
      const tEl = document.getElementById("hudTitle");
      const bEl = document.getElementById("hudBody");
      if (tEl) tEl.textContent = title;
      if (bEl) bEl.innerHTML = body;
      const syncSlider = (id, val) => {
        const el = document.getElementById(id);
        if (el && document.activeElement !== el) el.value = String(val);
      };
      syncSlider("hudRangeSlider", st.rangeOffset);
      syncSlider("hudMonoOff", st.monoOffset);
      syncSlider("hudMonoDx", st.monoDx);
      syncSlider("hudHline", st.hlineY);
      syncSlider("hudInvSlider", st.invOffset);
    }
  }

  // ── Sol Sütun Kontrolleri (5 Sürgü: a, k, m, r, s) ve Canlı Formül ──
  let controlsMounted = false;

  function buildTicksHtml(min, max, tickStep, majorList, labelSet, zeroVal) {
    const items = [];
    const span = max - min;
    const count = Math.round(span / tickStep);
    for (let i = 0; i <= count; i++) {
      const val = Number((min + i * tickStep).toFixed(4));
      const pct = ((val - min) / span) * 100;
      const isZero = zeroVal !== null && Math.abs(val - zeroVal) < 1e-6;
      const isMajor = isZero || majorList.some(m => Math.abs(m - val) < 1e-6);
      const hasLabel = labelSet.some(l => Math.abs(l - val) < 1e-6);
      const cls = isZero ? "slider-tick major zero" : isMajor ? "slider-tick major" : "slider-tick";
      const lblText = hasLabel ? (Math.abs(val - 0.5) < 1e-6 && min > 0 ? "0,5" : fmt(val)) : "";
      items.push(
        `<span class="${cls}" style="left:${pct.toFixed(3)}%"><span class="tick-mark"></span>${lblText ? `<span class="tick-lbl">${lblText}</span>` : ""}</span>`
      );
    }
    return `<div class="slider-ticks" aria-hidden="true">${items.join("")}</div>`;
  }

  function buildIndexTicksHtml(vals, majorList, labelSet, gapAfterIdx, gapLabel) {
    const items = [];
    const last = vals.length - 1;
    for (let i = 0; i <= last; i++) {
      const val = vals[i];
      const pct = (i / last) * 100;
      const isMajor = majorList.some(m => Math.abs(m - val) < 1e-6);
      const hasLabel = labelSet.some(l => Math.abs(l - val) < 1e-6);
      const cls = isMajor ? "slider-tick major" : "slider-tick";
      const lblText = hasLabel ? (Math.abs(val - 0.5) < 1e-6 && vals[0] > 0 ? "0,5" : fmt(val)) : "";
      items.push(
        `<span class="${cls}" style="left:${pct.toFixed(3)}%"><span class="tick-mark"></span>${lblText ? `<span class="tick-lbl">${lblText}</span>` : ""}</span>`
      );
    }
    if (gapAfterIdx !== null) {
      const gapPct = ((gapAfterIdx + 0.5) / last) * 100;
      items.push(
        `<span class="slider-tick major zero" style="left:${gapPct.toFixed(3)}%"><span class="tick-mark"></span>${gapLabel ? `<span class="tick-lbl">${gapLabel}</span>` : ""}</span>`
      );
    }
    return `<div class="slider-ticks" aria-hidden="true">${items.join("")}</div>`;
  }

  function mountControlsOnce() {
    if (controlsMounted) return;
    controlsMounted = true;

    const symTicks = buildTicksHtml(-5, 5, 0.5, [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], [-5, -2.5, 0, 2.5, 5], 0);
    const kmTicks = buildIndexTicksHtml(KM_VALS, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], [-5, -2.5, 2.5, 5], 9, "0");
    const aTicks = buildIndexTicksHtml(A_VALS, [0.5, 2, 3, 4, 5, 6, 7, 8, 9, 10], [0.5, 2, 4, 6, 8, 10], 2, "1");

    const infoIconSvg = `<svg class="ctrl-info-svg" viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><circle cx="10" cy="5.4" r="1.8" fill="currentColor"/><rect x="8.5" y="8.8" width="3" height="6.8" rx="1.5" fill="currentColor"/></svg>`;

    ctrlStrip.innerHTML = `
      <div class="ctrl-card" data-ctrl-card="a">
        <div class="ctrl-top">
          <span class="ctrl-label-wrap">
            <span class="ctrl-label">a sürgüsü (Taban)</span>
            <button type="button" class="ctrl-info-btn" data-ctrl-info="a" aria-expanded="false" aria-controls="ctrlInfo_a" aria-label="a sürgüsü açıklaması">${infoIconSvg}</button>
          </span>
          <span class="ctrl-val" id="valA"></span>
        </div>
        <div class="ctrl-sub" id="ctrlInfo_a" hidden>
          <ul class="ctrl-sub-list">
            <li><span class="math-nowrap">a &gt; 1</span>: Artan logaritma fonksiyonu</li>
            <li><span class="math-nowrap">0 &lt; a &lt; 1</span>: Azalan logaritma fonksiyonu</li>
            <li>Koşul: <span class="math-nowrap">a &gt; 0, a ≠ 1</span></li>
          </ul>
        </div>
        <div class="slider-wrap">
          <input type="range" id="ra" min="0" max="${A_VALS.length - 1}" step="1" value="${nearestIdx(A_VALS, st.a)}" aria-label="a sürgüsü">
          ${aTicks}
        </div>
        <div class="chip-row">
          <button type="button" class="chip-btn" data-a="0.5">1/2</button>
          <button type="button" class="chip-btn" data-a="2">2</button>
          <button type="button" class="chip-btn" data-a="e">e (ln)</button>
          <button type="button" class="chip-btn" data-a="10">10</button>
        </div>
      </div>
      <div class="ctrl-card" data-ctrl-card="k">
        <div class="ctrl-top">
          <span class="ctrl-label-wrap">
            <span class="ctrl-label">k sürgüsü</span>
            <button type="button" class="ctrl-info-btn" data-ctrl-info="k" aria-expanded="false" aria-controls="ctrlInfo_k" aria-label="k sürgüsü açıklaması">${infoIconSvg}</button>
          </span>
          <span class="ctrl-val" id="valK"></span>
        </div>
        <div class="ctrl-sub" id="ctrlInfo_k" hidden>
          <ul class="ctrl-sub-list">
            <li><span class="math-nowrap">|k| &gt; 1</span>: Dikey gerilme</li>
            <li><span class="math-nowrap">0 &lt; |k| &lt; 1</span>: Dikey sıkıştırma</li>
            <li><span class="math-nowrap">k &lt; 0</span>: x eksenine göre yansıma</li>
            <li>Koşul: <span class="math-nowrap">k ≠ 0</span></li>
          </ul>
        </div>
        <div class="slider-wrap">
          <input type="range" id="rk" min="0" max="${KM_VALS.length - 1}" step="1" value="${nearestIdx(KM_VALS, st.k)}" aria-label="k sürgüsü">
          ${kmTicks}
        </div>
      </div>
      <div class="ctrl-card" data-ctrl-card="m">
        <div class="ctrl-top">
          <span class="ctrl-label-wrap">
            <span class="ctrl-label">m sürgüsü</span>
            <button type="button" class="ctrl-info-btn" data-ctrl-info="m" aria-expanded="false" aria-controls="ctrlInfo_m" aria-label="m sürgüsü açıklaması">${infoIconSvg}</button>
          </span>
          <span class="ctrl-val" id="valM"></span>
        </div>
        <div class="ctrl-sub" id="ctrlInfo_m" hidden>
          <ul class="ctrl-sub-list">
            <li><span class="math-nowrap">|m| &gt; 1</span>: Yatay sıkıştırma</li>
            <li><span class="math-nowrap">0 &lt; |m| &lt; 1</span>: Yatay gerilme</li>
            <li><span class="math-nowrap">m &lt; 0</span>: y eksenine göre yansıma</li>
            <li>Koşul: <span class="math-nowrap">m ≠ 0</span></li>
          </ul>
        </div>
        <div class="slider-wrap">
          <input type="range" id="rm" min="0" max="${KM_VALS.length - 1}" step="1" value="${nearestIdx(KM_VALS, st.m)}" aria-label="m sürgüsü">
          ${kmTicks}
        </div>
      </div>
      <div class="ctrl-card" data-ctrl-card="r">
        <div class="ctrl-top">
          <span class="ctrl-label-wrap">
            <span class="ctrl-label">r sürgüsü</span>
            <button type="button" class="ctrl-info-btn" data-ctrl-info="r" aria-expanded="false" aria-controls="ctrlInfo_r" aria-label="r sürgüsü açıklaması">${infoIconSvg}</button>
          </span>
          <span class="ctrl-val" id="valR"></span>
        </div>
        <div class="ctrl-sub" id="ctrlInfo_r" hidden>
          <ul class="ctrl-sub-list">
            <li><span class="math-nowrap">r &gt; 0</span>: x ekseninde negatif yönde öteleme</li>
            <li><span class="math-nowrap">r &lt; 0</span>: x ekseninde pozitif yönde öteleme</li>
          </ul>
        </div>
        <div class="slider-wrap">
          <input type="range" id="rr" min="-5" max="5" step="0.5" value="${st.r}" aria-label="r sürgüsü">
          ${symTicks}
        </div>
      </div>
      <div class="ctrl-card" data-ctrl-card="s">
        <div class="ctrl-top">
          <span class="ctrl-label-wrap">
            <span class="ctrl-label">s sürgüsü</span>
            <button type="button" class="ctrl-info-btn" data-ctrl-info="s" aria-expanded="false" aria-controls="ctrlInfo_s" aria-label="s sürgüsü açıklaması">${infoIconSvg}</button>
          </span>
          <span class="ctrl-val" id="valS"></span>
        </div>
        <div class="ctrl-sub" id="ctrlInfo_s" hidden>
          <ul class="ctrl-sub-list">
            <li><span class="math-nowrap">s &gt; 0</span>: y ekseninde pozitif yönde öteleme</li>
            <li><span class="math-nowrap">s &lt; 0</span>: y ekseninde negatif yönde öteleme</li>
          </ul>
        </div>
        <div class="slider-wrap">
          <input type="range" id="rs" min="-5" max="5" step="0.5" value="${st.s}" aria-label="s sürgüsü">
          ${symTicks}
        </div>
      </div>
    `;

    ctrlStrip.querySelectorAll("[data-ctrl-info]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const infoEl = document.getElementById(`ctrlInfo_${btn.dataset.ctrlInfo}`);
        if (!infoEl) return;
        const willOpen = infoEl.hidden;
        infoEl.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
        btn.classList.toggle("active", willOpen);
      };
    });

    const ra = document.getElementById("ra");
    const rk = document.getElementById("rk");
    const rm = document.getElementById("rm");
    const rr = document.getElementById("rr");
    const rs = document.getElementById("rs");

    ra.oninput = e => {
      const v = A_VALS[Number(e.target.value)] ?? 2;
      st.a = v;
      st.aMode = Math.abs(v - 0.5) < 1e-6 ? "0.5" : Math.abs(v - 2) < 1e-6 ? "2" : Math.abs(v - 10) < 1e-6 ? "10" : "custom";
      syncAll();
    };

    ctrlStrip.querySelectorAll("[data-a]").forEach(b => b.onclick = () => {
      clkSfx();
      st.aMode = b.dataset.a;
      st.a = st.aMode === "e" ? Math.E : Number(st.aMode);
      ra.value = String(nearestIdx(A_VALS, st.aMode === "e" ? 2.75 : st.a));
      syncAll();
    });

    rk.oninput = e => {
      st.k = KM_VALS[Number(e.target.value)] ?? 1;
      syncAll();
    };

    rm.oninput = e => {
      st.m = KM_VALS[Number(e.target.value)] ?? 1;
      syncAll();
    };

    rr.oninput = e => { st.r = Number(e.target.value); syncAll(); };
    rs.oninput = e => { st.s = Number(e.target.value); syncAll(); };

    // Mobil sürgü sekmeleri ve açılır-kapanır dönüşüm özeti
    document.querySelectorAll("[data-ms]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.mobileSlider = btn.dataset.ms;
        applyMobileSliderTab();
      };
    });
    const tBtn = document.getElementById("btnTransformToggle");
    const tWrap = document.getElementById("transformWrap");
    if (tBtn && tWrap) {
      tBtn.onclick = () => {
        clkSfx();
        st.mobileTransformOpen = !st.mobileTransformOpen;
        tWrap.classList.toggle("open", st.mobileTransformOpen);
        tBtn.setAttribute("aria-expanded", String(st.mobileTransformOpen));
      };
    }
  }

  function applyMobileSliderTab() {
    document.querySelectorAll("[data-ms]").forEach(btn => {
      const act = btn.dataset.ms === st.mobileSlider;
      btn.classList.toggle("active", act);
      btn.setAttribute("aria-selected", String(act));
    });
    ctrlStrip.querySelectorAll("[data-ctrl-card]").forEach(card => {
      card.classList.toggle("mobile-active", card.dataset.ctrlCard === st.mobileSlider);
    });
  }

  function renderControls() {
    mountControlsOnce();

    // Sabit, titreşimsiz HTML semantik matematiksel gösterim (sürüklerken sıfır MathJax gecikmesi ve sıfır kayma)
    const fmtCoefHtml = (val, withDot) => {
      if (val === 1) return "";
      if (val === -1) return "−";
      if (val === 0.5) return withDot ? "(1/2) · " : "(1/2)";
      if (val === -0.5) return withDot ? "−(1/2) · " : "−(1/2)";
      return withDot ? `${fmt(val)} · ` : fmt(val);
    };

    const refSub = st.aMode === "e" ? "ln x" : st.aMode === "10" ? "log x" : `log<sub>${st.aMode === "0.5" ? "1/2" : fmt(st.a)}</sub>x`;
    const logHeadHtml = st.aMode === "e" ? "ln" : st.aMode === "10" ? "log" : `log<sub>${st.aMode === "0.5" ? "1/2" : fmt(st.a)}</sub>`;
    const kHtml = fmtCoefHtml(st.k, true);
    const mHtml = fmtCoefHtml(st.m, false) + "x";
    const rHtml = st.r === 0 ? mHtml : st.r > 0 ? `${mHtml} + ${fmt(st.r)}` : `${mHtml} − ${fmt(Math.abs(st.r))}`;
    const isPlainX = st.m === 1 && st.r === 0;
    const argHtml = isPlainX ? (st.aMode === "e" || st.aMode === "10" ? " x" : "x") : `(${rHtml})`;
    const sHtml = st.s === 0 ? "" : st.s > 0 ? ` + ${fmt(st.s)}` : ` − ${fmt(Math.abs(st.s))}`;
    const liveGHtml = `g(x) = ${kHtml}${logHeadHtml}${argHtml}${sHtml}`;

    stageRefRule.innerHTML = `Referans: f(x) = ${refSub}`;
    formulaLive.innerHTML = liveGHtml;

    const summary = buildTransformSummary();
    transformDesc.innerHTML = summary.html;
    const tLbl = document.getElementById("transformToggleLabel");
    if (tLbl) {
      tLbl.textContent = summary.count === 0
        ? "Uygulanan Dönüşüm: Referans fonksiyon"
        : summary.count === 1
          ? "Uygulanan Dönüşüm (1 adım)"
          : `Uygulanan Dönüşümler (${summary.count} adım)`;
    }

    const aText = st.aMode === "e" ? "e" : st.aMode === "0.5" ? "1/2" : fmt(st.a);
    const kText = fmt(st.k);
    const mText = fmt(st.m);
    const rText = fmt(st.r);
    const sText = fmt(st.s);
    document.getElementById("valA").textContent = aText;
    document.getElementById("valK").textContent = kText;
    document.getElementById("valM").textContent = mText;
    document.getElementById("valR").textContent = rText;
    document.getElementById("valS").textContent = sText;
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("mValA", aText);
    setTxt("mValK", kText);
    setTxt("mValM", mText);
    setTxt("mValR", rText);
    setTxt("mValS", sText);
    applyMobileSliderTab();

    const ra = document.getElementById("ra");
    if (document.activeElement !== ra) ra.value = String(nearestIdx(A_VALS, st.aMode === "e" ? 2.75 : st.a));
    ra.setAttribute("aria-valuetext", aText);
    const rk = document.getElementById("rk");
    if (document.activeElement !== rk) rk.value = String(nearestIdx(KM_VALS, st.k));
    rk.setAttribute("aria-valuetext", kText);
    const rm = document.getElementById("rm");
    if (document.activeElement !== rm) rm.value = String(nearestIdx(KM_VALS, st.m));
    rm.setAttribute("aria-valuetext", mText);
    const rr = document.getElementById("rr");
    if (document.activeElement !== rr) rr.value = String(st.r);
    const rs = document.getElementById("rs");
    if (document.activeElement !== rs) rs.value = String(st.s);

    ctrlStrip.querySelectorAll("[data-a]").forEach(b => {
      b.classList.toggle("active", b.dataset.a === st.aMode);
    });
  }

  // ── Sağ Sütun: Etkileşimli Nitel Özellik Kartları (Bir kez bağlanır, sürüklerken yeniden oluşturulmaz) ──
  let panelMounted = false;
  const PROP_DEFS = [
    {
      id: "domain",
      k: "En Geniş Tanım Kümesi",
      desc: "mx + r > 0 koşulunu sağlayan x değerlerinin oluşturduğu aralıktır.",
      openText: "Tanımlı Bölgeyi Grafikte İncele",
      closeText: "Tanımlı Bölge Gösterimini Kapat"
    },
    {
      id: "range",
      k: "Görüntü Kümesi",
      staticVal: "ℝ",
      desc: "Fonksiyonun y ekseni üzerinde aldığı tüm gerçek sayı değerleridir. Görüntü kümesi ℝ olduğundan maksimum ve minimum noktası ve değeri yoktur.",
      openText: "y Ekseni İzdüşümünü Grafikte İncele",
      closeText: "y Ekseni İzdüşümünü Kapat"
    },
    {
      id: "mono",
      k: "Artanlık-Azalanlık",
      desc: "x₁ < x₂ için g(x₁) ile g(x₂) değerlerinin değişim yönünü gösterir.",
      openText: "İki Nokta Karşılaştırmasını İncele",
      closeText: "İki Nokta Karşılaştırmasını Kapat"
    },
    {
      id: "zero",
      k: "Sıfırı ve İşareti",
      desc: "Grafiğin x eksenini kestiği nokta ile pozitif ve negatif olduğu aralıklardır.",
      openText: "Sıfır Noktası ve İşaret Bölgelerini İncele",
      closeText: "Sıfır ve İşaret Gösterimini Kapat"
    },
    {
      id: "bijective",
      k: "Bire Birlik ve Örtenlik",
      staticVal: "Bire bir ve örten",
      desc: "Her y değerine tanım kümesinde tam olarak bir x değerinin karşılık gelmesidir.",
      openText: "y = c Doğrusu ile Kesişimi İncele",
      closeText: "y = c Doğrusu Gösterimini Kapat"
    },
    {
      id: "parity",
      k: "Teklik-Çiftlik ve Periyot",
      staticVal: "Tek/çift ve periyodik değil",
      desc: "Grafiğin y eksenine veya orijine göre simetrik olup olmadığını ve periyodikliğini inceler. Logaritmik fonksiyonlar tek ya da çift değildir ve periyodik değildir.",
      openText: "Eksen ve Orijin Yansımalarını İncele",
      closeText: "Yansıma Grafiklerini Kapat"
    },
    {
      id: "inverse",
      k: "Ters Fonksiyon (g⁻¹)",
      staticVal: "y = x simetrisi",
      desc: "Logaritmik fonksiyon ile tersi olan üstel fonksiyonun y = x simetrisidir.",
      openText: "y = x Doğrusuna Göre Simetriyi İncele",
      closeText: "Ters Fonksiyon Grafiğini Kapat"
    }
  ];

  function mountPanelOnce() {
    if (panelMounted) return;
    panelMounted = true;

    taskHost.innerHTML = `
      <div class="section-head">
        <span>Fonksiyonun Nitel Özellikleri</span>
        <button type="button" class="panel-icon-btn" id="btnHideRight" title="Nitel özellikler menüsünü kapat" aria-label="Nitel özellikler menüsünü kapat">✕</button>
      </div>
      <div class="acc-list" id="accList">
        ${PROP_DEFS.map(p => `
          <div class="acc-item" data-acc-item="${p.id}">
            <button type="button" class="acc-head" data-acc-head="${p.id}" aria-expanded="false" aria-controls="accBody_${p.id}">
              <span class="acc-title-wrap">
                <span class="acc-active-dot" aria-hidden="true"></span>
                <span class="prop-k" id="propK_${p.id}">${p.k}</span>
              </span>
              <span class="acc-right">
                <span class="prop-v" id="propV_${p.id}">${p.staticVal || ""}</span>
                <span class="acc-chevron" aria-hidden="true">▾</span>
              </span>
            </button>
            <div class="acc-body" id="accBody_${p.id}">
              <div class="prop-desc">${p.desc}</div>
              <button type="button" class="acc-action-btn" data-prop-action="${p.id}" aria-pressed="false" id="propAct_${p.id}">${p.openText}</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="transform-box" id="exploredStatus" style="margin-top:4px;">
        <strong>İnceleme Durumu:</strong> <span id="exploredCount">0</span> / 7 nitel özellik grafik üzerinde incelendi.
      </div>
    `;

    const hideRightBtn = document.getElementById("btnHideRight");
    if (hideRightBtn) hideRightBtn.onclick = () => setPropsDrawer(false, true);

    taskHost.querySelectorAll("[data-acc-head]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const pid = btn.dataset.accHead;
        st.openAccordion = st.openAccordion === pid ? null : pid;
        renderPanel();
      };
    });

    taskHost.querySelectorAll("[data-prop-action]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const pid = btn.dataset.propAction;
        st.activeProp = st.activeProp === pid ? null : pid;
        if (st.activeProp) {
          st.exploredProps.add(pid);
          st.openAccordion = pid;
        }
        renderOverlayHud();
        renderPanel();
        drawGraph();
        if (st.activeProp) {
          setPropsDrawer(false, false);
        }
      };
    });
  }

  function renderPanel() {
    mountPanelOnce();

    const inc = isIncreasing();
    const boundStr = fmtFrac(-st.r, st.m);
    const domainStr = st.m > 0 ? fmtPair(boundStr, "∞") : fmtPair("−∞", boundStr);
    const zeroX = getZeroX();

    document.getElementById("propV_domain").textContent = domainStr;
    document.getElementById("propV_mono").textContent = inc ? "Artan" : "Azalan";
    document.getElementById("propV_zero").textContent = `x = ${fmtCompact(zeroX)}`;
    const exploredCount = st.exploredProps.size;
    const totalProps = PROP_DEFS.length;
    document.getElementById("exploredCount").textContent = String(exploredCount);

    const btnDoneEl = document.getElementById("btnDone");
    if (btnDoneEl) {
      const allDone = exploredCount >= totalProps;
      btnDoneEl.disabled = false;
      btnDoneEl.textContent = allDone
        ? "Simülasyonu Tamamla ✓"
        : `Simülasyonu Tamamla (${exploredCount} / ${totalProps})`;
    }
    const propsMenuBtn = document.getElementById("btnPropsMenu");
    const propsMenuLbl = document.getElementById("propsMenuLabel");
    if (propsMenuLbl) propsMenuLbl.textContent = `Nitel Özellikler (${exploredCount} / ${totalProps})`;
    if (propsMenuBtn) propsMenuBtn.classList.toggle("has-active-prop", !!st.activeProp);

    for (const p of PROP_DEFS) {
      const item = taskHost.querySelector(`[data-acc-item="${p.id}"]`);
      const head = taskHost.querySelector(`[data-acc-head="${p.id}"]`);
      const actEl = document.getElementById(`propAct_${p.id}`);
      const isAccOpen = st.openAccordion === p.id;
      const isGraphOpen = st.activeProp === p.id;
      const doneMark = st.exploredProps.has(p.id) && !isGraphOpen ? " ✓" : "";
      if (item) {
        item.classList.toggle("open", isAccOpen);
        item.classList.toggle("graph-active", isGraphOpen);
      }
      if (head) head.setAttribute("aria-expanded", String(isAccOpen));
      const kEl = document.getElementById(`propK_${p.id}`);
      if (kEl) kEl.textContent = `${p.k}${doneMark}`;
      if (actEl) {
        actEl.textContent = isGraphOpen ? p.closeText : p.openText;
        actEl.setAttribute("aria-pressed", String(isGraphOpen));
      }
    }
  }

  function syncAll() {
    renderControls();
    renderPanel();
    renderOverlayHud();
    updateLegend();
    drawGraph();
  }

  // ── Fare / Dokunmatik Pan, Zoom ve Yatay Doğru Sürükleme ───────
  let isDragging = false;
  let dragMode = "pan"; // "pan" | "hline"
  let lastX = 0, lastY = 0;

  const touchPan = document.getElementById("btnTouchPan");
  const scrollLayout = window.matchMedia("(max-width: 1120px), (any-pointer: coarse)");
  function setTouchPan(active) {
    canvas.classList.toggle("touch-pan", active);
    touchPan.title = active ? "Grafiği kilitle ve sayfayı kaydır" : "Grafiğin kilidini aç";
    touchPan.setAttribute("aria-label", touchPan.title);
  }
  touchPan.onclick = () => setTouchPan(!canvas.classList.contains("touch-pan"));
  scrollLayout.addEventListener?.("change", () => setTouchPan(false));
  const skipPointer = e => !e.isPrimary ||
    (e.pointerType === "touch" && !canvas.classList.contains("touch-pan"));

  canvas.addEventListener("pointerdown", e => {
    if (skipPointer(e)) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (st.activeProp === "bijective" && Math.abs(sy - w2sY(st.hlineY)) < 16) {
      dragMode = "hline";
      canvas.classList.add("dragging-hline");
    } else {
      dragMode = "pan";
      canvas.classList.add("dragging");
    }
    isDragging = true;
    lastX = sx;
    lastY = sy;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", e => {
    if (skipPointer(e) || !isDragging) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (dragMode === "hline") {
      st.hlineY = Math.max(-6, Math.min(6, Math.round(s2wY(sy) * 10) / 10));
      renderOverlayHud();
      drawGraph();
    } else {
      st.cx -= (sx - lastX) / st.scale;
      st.cy += (sy - lastY) / st.scale;
      lastX = sx;
      lastY = sy;
      drawGraph();
    }
  });

  const endDrag = e => {
    if (!e.isPrimary) return;
    isDragging = false;
    canvas.classList.remove("dragging", "dragging-hline");
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("lostpointercapture", endDrag);

  canvas.addEventListener("wheel", e => {
    if (scrollLayout.matches || e.ctrlKey) return;
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const wxBefore = s2wX(sx), wyBefore = s2wY(sy);
    const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
    st.scale = Math.max(16, Math.min(180, st.scale * factor));
    st.cx = wxBefore - (sx - W / 2) / st.scale;
    st.cy = wyBefore + (sy - H / 2) / st.scale;
    drawGraph();
  }, { passive: false });

  document.getElementById("btnZoomIn").onclick = () => { clkSfx(); st.scale = Math.min(180, st.scale * 1.25); drawGraph(); };
  document.getElementById("btnZoomOut").onclick = () => { clkSfx(); st.scale = Math.max(16, st.scale / 1.25); drawGraph(); };
  document.getElementById("btnZoomReset").onclick = () => { clkSfx(); st.cx = 1.5; st.cy = 0.5; st.scale = 46; drawGraph(); };

  canvas.addEventListener("keydown", e => {
    const panStep = 36 / st.scale;
    if (e.key === "ArrowLeft") { e.preventDefault(); st.cx -= panStep; drawGraph(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); st.cx += panStep; drawGraph(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); st.cy += panStep; drawGraph(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); st.cy -= panStep; drawGraph(); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); st.scale = Math.min(180, st.scale * 1.25); drawGraph(); }
    else if (e.key === "-") { e.preventDefault(); st.scale = Math.max(16, st.scale / 1.25); drawGraph(); }
    else if (e.key === "0") { e.preventDefault(); st.cx = 1.5; st.cy = 0.5; st.scale = 46; drawGraph(); }
  });

  // ── Sürgü Paneli Gizleme ve Açılır-Kapanır Nitel Özellikler Menüsü ──
  const rightPanel = document.getElementById("rightPanel");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const btnPropsMenu = document.getElementById("btnPropsMenu");

  function setPanelHidden(hidden) {
    clkSfx();
    st.hideLeft = hidden;
    document.body.classList.toggle("hide-left", st.hideLeft);
    requestAnimationFrame(resizeCanvas);
  }

  function setPropsDrawer(open, focusReturn) {
    st.propsOpen = !!open;
    document.body.classList.toggle("props-open", st.propsOpen);
    if (drawerBackdrop) drawerBackdrop.hidden = !st.propsOpen;
    if (rightPanel) rightPanel.setAttribute("aria-hidden", String(!st.propsOpen));
    if (btnPropsMenu) btnPropsMenu.setAttribute("aria-expanded", String(st.propsOpen));
    if (st.propsOpen) {
      const firstTarget = rightPanel && rightPanel.querySelector("[data-acc-head], #btnHideRight");
      if (firstTarget && typeof firstTarget.focus === "function") firstTarget.focus();
    } else if (focusReturn && btnPropsMenu && typeof btnPropsMenu.focus === "function") {
      btnPropsMenu.focus();
    }
  }

  document.getElementById("btnHideLeft").onclick = () => setPanelHidden(true);
  document.getElementById("btnShowLeft").onclick = () => setPanelHidden(false);
  if (btnPropsMenu) btnPropsMenu.onclick = () => { clkSfx(); setPropsDrawer(!st.propsOpen, true); };
  if (drawerBackdrop) drawerBackdrop.onclick = () => { clkSfx(); setPropsDrawer(false, true); };

  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [
    document.getElementById("btnTheme"),
    document.getElementById("btnModalTheme")
  ].filter(Boolean);
  let userThemeOverride = false;
  const moonIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme, shouldDraw) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtns.forEach(btn => {
      btn.innerHTML = isDark ? sunIconSvg : moonIconSvg;
      btn.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
      btn.setAttribute("aria-pressed", String(isDark));
    });
    if (shouldDraw) drawGraph();
  }
  if (darkMql) {
    const onThemeChange = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onThemeChange);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onThemeChange);
  }
  themeBtns.forEach(btn => {
    btn.onclick = () => {
      userThemeOverride = true;
      clkSfx();
      applyTheme(st.theme === "light" ? "dark" : "light", true);
    };
  });

  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  // ── Modal Odak Tuzağı ve Odak Dönüşü ───────────────────────────
  const helpModal = document.getElementById("helpModal");
  let activeModal = null;
  let lastModalTrigger = null;

  function getModalFocusable(modalEl) {
    if (!modalEl) return [];
    const selector = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(modalEl.querySelectorAll(selector)).filter(el => el.offsetParent !== null);
  }

  function openModal(modalEl, focusTarget, triggerEl) {
    if (!modalEl) return;
    lastModalTrigger = triggerEl || null;
    activeModal = modalEl;
    modalEl.hidden = false;
    if (focusTarget && typeof focusTarget.focus === "function") focusTarget.focus();
  }

  function closeModal(modalEl, fallbackFocusEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    const returnTarget = fallbackFocusEl || lastModalTrigger;
    if (activeModal === modalEl) {
      activeModal = null;
      lastModalTrigger = null;
    }
    if (returnTarget && typeof returnTarget.focus === "function") returnTarget.focus();
  }

  document.getElementById("btnHelp").onclick = () => {
    clkSfx();
    openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp"));
  };
  const btnCloseHelp = document.getElementById("btnCloseHelp");
  if (btnCloseHelp) btnCloseHelp.onclick = () => { clkSfx(); closeModal(helpModal); };
  if (helpModal) helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  document.getElementById("btnStart").onclick = () => {
    clkSfx();
    st.started = true;
    closeModal(introModal, document.getElementById("ra"));
    requestAnimationFrame(resizeCanvas);
  };
  document.getElementById("btnReset").onclick = () => {
    clkSfx();
    st.aMode = "2"; st.a = 2; st.k = 1; st.m = 1; st.r = -2; st.s = 1;
    st.cx = 1.5; st.cy = 0.5; st.scale = 46;
    syncAll();
  };
  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const exploredCount = st.exploredProps.size;
    const doneMsg = exploredCount >= PROP_DEFS.length
      ? `${PROP_DEFS.length} nitel özelliğin tamamını grafik üzerinde incelediniz. Simülasyon başarıyla tamamlandı.`
      : `${exploredCount} / ${PROP_DEFS.length} nitel özelliği grafik üzerinde incelediniz. Dilerseniz pencereyi kapatarak kalan nitel özellikleri de inceleyebilirsiniz.`;
    document.getElementById("doneText").textContent = doneMsg;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  if (doneModal) doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

  document.addEventListener("keydown", e => {
    if (e.key === "Tab" && activeModal && !activeModal.hidden) {
      const focusables = getModalFocusable(activeModal);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      if (e.shiftKey) {
        if (!activeModal.contains(current) || current === first || (current && current.getAttribute("tabindex") === "-1")) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!activeModal.contains(current) || current === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }

    if (e.key === "Escape") {
      if (helpModal && !helpModal.hidden) closeModal(helpModal);
      else if (doneModal && !doneModal.hidden) closeModal(doneModal);
      else if (introModal && !introModal.hidden && st.started) closeModal(introModal, document.getElementById("ra"));
      else if (st.propsOpen) setPropsDrawer(false, true);
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => resizeCanvas()).observe(canvasWrap);
  }
  window.addEventListener("resize", resizeCanvas);

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  syncAll();
  resizeCanvas();
  openModal(introModal, document.getElementById("introTitle"), null);
})();
