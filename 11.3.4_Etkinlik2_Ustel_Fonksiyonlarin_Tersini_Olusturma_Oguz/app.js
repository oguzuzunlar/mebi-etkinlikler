"use strict";
(() => {
const $ = id => document.getElementById(id);

const paths = {
 graph:"M3 3v18h18M4 17Q14 17 16 3M6 20Q6 10 21 8",
 help:"M8.2 8a4 4 0 1 1 6.3 3.2C12 12.6 12 13.1 12 15M12 19v.1",
 sound:"M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8M19 5q7 7 0 14",
 mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5",
 moon:"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z",
 sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
 full:"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
 exit:"M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4",
 controls:"M3 6h4m4 0h10M7 4v4h4V4ZM3 17h10m4 0h4M13 15v4h4v-4Z",
 left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",minus:"M5 12h14",plus:"M5 12h14M12 5v14",
 reset:"M4 4v6h6M4 10a8.5 8.5 0 1 1 1.5 8",
 center:"M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M12 12h.1",
 steps:"M3 6l2 2 3-4m3 2h10M3 13l2 2 3-4m3 2h10M4 20h2m5 0h10",
 hand:"M8 12V5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v3-2a1.6 1.6 0 0 1 3.2 0v3a1.6 1.6 0 0 1 3.2 0v3c0 4-2 7-6 7h-2c-2 0-3.5-1-5-3L3 13q-1-3 2-2l3 3Z",
 close:"M5 5l14 14M19 5 5 19",check:"M4 12l5 5L20 6"
};
const icon = k => `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
function tool(el, k, label) { el.innerHTML = icon(k); el.title = label; if (label) el.setAttribute("aria-label", label); }
document.querySelectorAll("[data-icon]").forEach(e => tool(e, e.dataset.icon, e.getAttribute("aria-label") || ""));
document.querySelectorAll("aside .heading").forEach(e => e.insertAdjacentHTML("beforeend", '<button class="back" data-to="stage">Grafiğe Dön</button>'));
const jump = id => $(id).scrollIntoView({ block:"start", behavior:"smooth" });
document.querySelectorAll("[data-to]").forEach(e => e.onclick = () => jump(e.dataset.to));

// Ses
let sound = true, audio;
function tone(hz = 520, len = 0.06) {
 if (!sound) return;
 try {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state === "suspended") audio.resume();
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.frequency.value = hz; g.gain.value = 0.04; g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(audio.destination); o.start(); o.stop(t + len);
 } catch {}
}

$("sound").onclick = () => { sound = !sound; tool($("sound"), sound ? "sound" : "mute", sound ? "Sesi kapat" : "Sesi aç"); tone(); };
document.querySelectorAll(".theme").forEach(b => b.onclick = () => {
 const dark = document.documentElement.dataset.theme === "light";
 document.documentElement.dataset.theme = dark ? "dark" : "light";
 document.querySelectorAll(".theme").forEach(e => tool(e, dark ? "sun" : "moon", dark ? "Açık temaya geç" : "Koyu temaya geç"));
 draw();
});
$("full").hidden = !document.fullscreenEnabled;
$("full").onclick = async () => { try { await (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()); } catch { $("full").hidden = true; } };
document.addEventListener("fullscreenchange", () => tool($("full"), document.fullscreenElement ? "exit" : "full", document.fullscreenElement ? "Tam ekrandan çık" : "Tam ekran"));
for (const side of ["L", "R"]) {
 $("fold" + side).onclick = () => { document.body.classList.add("no" + side); $("open" + side).focus(); requestAnimationFrame(resize); };
 $("open" + side).onclick = () => { document.body.classList.remove("no" + side); $("fold" + side).focus(); requestAnimationFrame(resize); };
}
$("help").onclick = () => $("manual").showModal();
document.querySelectorAll("[data-close]").forEach(el => el.onclick = () => el.closest("dialog").close());
$("start").onclick = () => { $("welcome").close(); tone(); };

// MathJax (çevrim dışı, dik tipografi)
const mathCache = new Map();
let ready = false;
function math(tex, plain = tex) {
 if (!ready) return plain;
 if (!mathCache.has(tex)) {
  const svg = MathJax.tex2svg("\\mathrm{" + tex + "}", { display:false }).querySelector("svg");
  svg.setAttribute("aria-hidden", "true");
  mathCache.set(tex, svg.outerHTML);
 }
 return `<span class="math" role="img" aria-label="${plain}">${mathCache.get(tex)}</span>`;
}

// Sayı ve sıralı ikili biçimlendirme (TS ISO 80000-2: ondalıklıysa "; ", tam sayıysa ", ")
const fmt = n => {
 if (!Number.isFinite(n)) return "—";
 const r = Math.abs(n) < 1e-9 ? 0 : Number(n.toFixed(2));
 return String(r).replace(".", ",").replace("-", "−");
};
const fmtPair = (x, y) => {
 const sx = typeof x === "string" ? x : fmt(x);
 const sy = typeof y === "string" ? y : fmt(y);
 return `(${sx}${sx.includes(",") || sy.includes(",") ? "; " : ", "}${sy})`;
};
const fmtIntv = (a, b, openL = false, openR = false) => {
 const sa = typeof a === "string" ? a : fmt(a);
 const sb = typeof b === "string" ? b : fmt(b);
 const sep = (sa.includes(",") || sb.includes(",")) ? "; " : ", ";
 return `${openL ? "(" : "["}${sa}${sep}${sb}${openR ? ")" : "]"}`;
};

const BASES = [
 { id:"0.5", val:0.5, tex:"\\frac{1}{2}", label:"1/2" },
 { id:"2", val:2, tex:"2", label:"2" },
 { id:"4", val:4, tex:"4", label:"4" },
 { id:"5", val:5, tex:"5", label:"5" },
 { id:"e", val:Math.E, tex:"e", label:"e" }
];

const PRESETS = [
 { id:"p1", name:"2·5^(x+1) − 3", tex:"2\\cdot 5^{x+1}-3", a:"5", k:2, r:1, s:-3, restrict:false, d1:-2, d2:1, pt:0 },
 { id:"p2", name:"2·4^x + 1", tex:"2\\cdot 4^{x}+1", a:"4", k:2, r:0, s:1, restrict:true, d1:0, d2:3, pt:1 },
 { id:"p3", name:"e^x − 1", tex:"e^{x}-1", a:"e", k:1, r:0, s:-1, restrict:false, d1:-2, d2:2, pt:0 },
 { id:"p4", name:"(1/2)^x + 2", tex:"\\left(\\frac{1}{2}\\right)^{x}+2", a:"0.5", k:1, r:0, s:2, restrict:false, d1:-2, d2:2, pt:0 }
];

// 1. Adım: Cebirsel ters oluşturma (s. 273, 8. Örnek: h(x) = 2·5^(x+1) - 3)
const ALG_STEPS = [
 {
  prompt:"1. Sabit terimi (−3) eşitliğin sol tarafına alınız:",
  correct:0,
  opts:[
   { tex:"y + 3 = 2\\cdot 5^{x+1}", plain:"y + 3 = 2·5^(x+1)" },
   { tex:"y - 3 = 2\\cdot 5^{x+1}", plain:"y - 3 = 2·5^(x+1)" },
   { tex:"\\frac{y}{3} = 2\\cdot 5^{x+1}", plain:"y/3 = 2·5^(x+1)" }
  ]
 },
 {
  prompt:"2. Üstel ifadeyi yalnız bırakmak için her iki tarafı 2'ye bölünüz:",
  correct:1,
  opts:[
   { tex:"2(y + 3) = 5^{x+1}", plain:"2(y + 3) = 5^(x+1)" },
   { tex:"\\frac{y + 3}{2} = 5^{x+1}", plain:"(y + 3)/2 = 5^(x+1)" },
   { tex:"y + \\frac{3}{2} = 5^{x+1}", plain:"y + 3/2 = 5^(x+1)" }
  ]
 },
 {
  prompt:"3. Logaritmik biçime geçerek üssü (x + 1) yalnız bırakınız:",
  correct:2,
  opts:[
   { tex:"\\log_{2}\\left(\\frac{y + 3}{2}\\right) = x + 1", plain:"log2((y+3)/2) = x+1" },
   { tex:"\\log_{5}(y + 3) = x + 1", plain:"log5(y+3) = x+1" },
   { tex:"\\log_{5}\\left(\\frac{y + 3}{2}\\right) = x + 1", plain:"log5((y+3)/2) = x+1" }
  ]
 },
 {
  prompt:"4. x'i yalnız bırakıp değişkenleri yer değiştirerek h⁻¹(x) kuralını yazınız:",
  correct:0,
  opts:[
   { tex:"h^{-1}(x) = \\log_{5}\\left(\\frac{x + 3}{2}\\right) - 1", plain:"h^-1(x) = log5((x+3)/2) - 1" },
   { tex:"h^{-1}(x) = \\log_{5}\\left(\\frac{x + 3}{2}\\right) + 1", plain:"h^-1(x) = log5((x+3)/2) + 1" },
   { tex:"h^{-1}(x) = \\log_{5}\\left(\\frac{x - 3}{2}\\right) - 1", plain:"h^-1(x) = log5((x-3)/2) - 1" }
  ]
 }
];

const NAMES = ["Cebirsel temsil", "Grafik ilişkisi", "Sınırlandırılmış tanım"];
const GUIDES = [
 "<b>1. Adım:</b> Her işlem basamağında doğru cebirsel ifadeyi seçerek <b>h⁻¹(x)</b> kuralını oluşturunuz.",
 "<b>2. Adım:</b> Sağ panelden farklı fonksiyonlar seçip grafikteki <b>A</b> noktasını sürükleyerek <b>B</b> ile ilişkisini inceleyiniz.",
 "<b>3. Adım:</b> Sağ paneldeki <b>Başlangıç x₁</b> ve <b>Bitiş x₂</b> sürgülerini sürükleyip tanım ve görüntü kümelerinin yer değişimini gözlemleyiniz."
];
const Q_KEYS = [[], [1, 0, 0], [1, 0]];

let st = {
 preset:"p1", aId:"5", a:5, k:2, r:1, s:-3,
 restrict:false, d1:0, d2:3, pt:0,
 showInv:false, showMirror:true, showGuides:true,
 cx:1, cy:1, scale:44,
 step:0, algIdx:0, algDone:false,
 done:[false, false, false], answers:[[], [], []], finished:false
};

const evalH = x => st.k * Math.pow(st.a, x + st.r) + st.s;
const evalInv = x => {
 const ratio = (x - st.s) / st.k;
 if (ratio <= 1e-7) return NaN;
 return Math.log(ratio) / Math.log(st.a) - st.r;
};

function getRangeBounds() {
 const y1 = evalH(st.d1), y2 = evalH(st.d2);
 return [Math.min(y1, y2), Math.max(y1, y2)];
}

// Canvas Grafik Motoru (Eşit Eksen Ölçekli)
const canvas = $("graph"), ctx = canvas.getContext("2d"), plotBox = $("plot");
let W = 600, H = 420;
function resize() {
 const r = plotBox.getBoundingClientRect();
 if (r.width < 10 || r.height < 10) return;
 const dpr = Math.min(window.devicePixelRatio || 1, 2);
 W = r.width; H = r.height;
 canvas.width = Math.round(W * dpr);
 canvas.height = Math.round(H * dpr);
 ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 draw();
}
const w2x = x => W / 2 + (x - st.cx) * st.scale;
const w2y = y => H / 2 - (y - st.cy) * st.scale;
const x2w = sx => st.cx + (sx - W / 2) / st.scale;
const y2w = sy => st.cy - (sy - H / 2) / st.scale;

function niceStep(scale) {
 const raw = 62 / scale;
 const pow = Math.pow(10, Math.floor(Math.log10(raw)));
 const norm = raw / pow;
 return (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * pow;
}

function drawArrow(x1, y1, x2, y2, col, lw = 1.8) {
 const ang = Math.atan2(y2 - y1, x2 - x1);
 ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
 ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
 const hs = 7;
 ctx.beginPath(); ctx.moveTo(x2, y2);
 ctx.lineTo(x2 - hs * Math.cos(ang - 0.42), y2 - hs * Math.sin(ang - 0.42));
 ctx.lineTo(x2 - hs * Math.cos(ang + 0.42), y2 - hs * Math.sin(ang + 0.42));
 ctx.closePath(); ctx.fill(); ctx.restore();
}

let pillBoxes = [];
function drawPill(sx, sy, text, bg, fg) {
 ctx.save();
 ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
 const pad = 7, bw = ctx.measureText(text).width + pad * 2, bh = 21;
 const cx = x => Math.max(8, Math.min(W - bw - 8, x));
 const cy = y => Math.max(8, Math.min(H - bh - 8, y));
 const hits = (x, y) => pillBoxes.some(b => x < b.x + b.w + 5 && x + bw + 5 > b.x && y < b.y + b.h + 5 && y + bh + 5 > b.y);
 let bx = cx(sx), by = cy(sy);
 for (const [tx, ty] of [[sx, sy], [sx, sy - 26], [sx, sy + 26], [sx - bw - 12, sy], [sx + bw + 12, sy]]) {
  const rx = cx(tx), ry = cy(ty);
  if (!hits(rx, ry)) { bx = rx; by = ry; break; }
 }
 pillBoxes.push({ x:bx, y:by, w:bw, h:bh });
 ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
 ctx.fillStyle = fg; ctx.fillText(text, bx + pad, by + 14.5);
 ctx.restore();
}

function drawCurve(fn, xStart, xEnd, col, lw = 2.8, dash = null) {
 const yMin = y2w(H) - 10, yMax = y2w(0) + 10;
 ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw;
 if (dash) ctx.setLineDash(dash);
 ctx.beginPath();
 let started = false;
 const N = 360;
 for (let i = 0; i <= N; i++) {
  const x = xStart + (i / N) * (xEnd - xStart);
  const y = fn(x);
  if (!Number.isFinite(y) || y < yMin || y > yMax) { started = false; continue; }
  const sx = w2x(x), sy = w2y(y);
  if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
 }
 ctx.stroke(); ctx.restore();
}

function draw() {
 pillBoxes = [];
 const cs = getComputedStyle(document.documentElement);
 const c = {
  bg: cs.getPropertyValue("--soft").trim(),
  grid: cs.getPropertyValue("--grid").trim(),
  axis: cs.getPropertyValue("--axis").trim(),
  muted: cs.getPropertyValue("--muted").trim(),
  g: cs.getPropertyValue("--g").trim(),
  f: cs.getPropertyValue("--f").trim(),
  line: cs.getPropertyValue("--line").trim(),
  paper: cs.getPropertyValue("--paper").trim()
 };
 ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

 const xMin = x2w(0), xMax = x2w(W), yMin = y2w(H), yMax = y2w(0);
 const step = niceStep(st.scale);

 // Izgara
 ctx.strokeStyle = c.grid; ctx.lineWidth = 1; ctx.beginPath();
 for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) { const sx = w2x(x); ctx.moveTo(sx, 0); ctx.lineTo(sx, H); }
 for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) { const sy = w2y(y); ctx.moveTo(0, sy); ctx.lineTo(W, sy); }
 ctx.stroke();

 // Eksenler (her iki uçta ok + Orijin O)
 const ox = w2x(0), oy = w2y(0);
 if (oy >= -15 && oy <= H + 15) {
  drawArrow(12, oy, W - 12, oy, c.axis, 1.8);
  drawArrow(W - 12, oy, 12, oy, c.axis, 1.8);
  ctx.fillStyle = c.axis; ctx.font = "700 13px 'Segoe UI', sans-serif";
  ctx.fillText("x", W - 20, oy - 9);
 }
 if (ox >= -15 && ox <= W + 15) {
  drawArrow(ox, H - 12, ox, 12, c.axis, 1.8);
  drawArrow(ox, 12, ox, H - 12, c.axis, 1.8);
  ctx.fillStyle = c.axis; ctx.font = "700 13px 'Segoe UI', sans-serif";
  ctx.fillText("y", ox + 9, 20);
 }
 ctx.fillStyle = c.muted; ctx.font = "600 11px 'Segoe UI', sans-serif";
 ctx.textAlign = "center";
 const ly = Math.max(16, Math.min(H - 10, oy + 15));
 for (let x = Math.floor(xMin / step) * step; x <= xMax; x += step) {
  if (Math.abs(x) < 1e-6) continue;
  const sx = w2x(x); if (sx > 22 && sx < W - 22) ctx.fillText(fmt(x), sx, ly);
 }
 ctx.textAlign = "right";
 const lx = Math.max(28, Math.min(W - 8, ox - 7));
 for (let y = Math.floor(yMin / step) * step; y <= yMax; y += step) {
  if (Math.abs(y) < 1e-6) continue;
  const sy = w2y(y); if (sy > 20 && sy < H - 16) ctx.fillText(fmt(y), lx, sy + 4);
 }
 if (ox > 16 && ox < W - 16 && oy > 16 && oy < H - 16) ctx.fillText("O", ox - 6, oy + 14);
 ctx.textAlign = "left";

 // y = x simetri doğrusu (Mavi)
 if (st.showMirror) {
  const dMin = Math.min(xMin, yMin) - 2, dMax = Math.max(xMax, yMax) + 2;
  ctx.save(); ctx.strokeStyle = c.line; ctx.lineWidth = 1.9; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(w2x(dMin), w2y(dMin)); ctx.lineTo(w2x(dMax), w2y(dMax)); ctx.stroke(); ctx.restore();
 }

 // Yatay ve dikey asimptotlar (kesikli yardımcı)
 if (st.showGuides) {
  const syAsym = w2y(st.s);
  if (syAsym >= 0 && syAsym <= H) {
   ctx.save(); ctx.strokeStyle = c.g; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
   ctx.beginPath(); ctx.moveTo(0, syAsym); ctx.lineTo(W, syAsym); ctx.stroke(); ctx.restore();
  }
  if (st.showInv) {
   const sxAsym = w2x(st.s);
   if (sxAsym >= 0 && sxAsym <= W) {
    ctx.save(); ctx.strokeStyle = c.f; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(sxAsym, 0); ctx.lineTo(sxAsym, H); ctx.stroke(); ctx.restore();
   }
  }
 }

 // Eğriler: Sınırlandırılmışsa tam eğri soluk hayalet + sınırlı parça kalın & uç noktalar dolu
 if (st.restrict) {
  drawCurve(evalH, xMin, xMax, c.g + "44", 1.5, [4, 4]);
  drawCurve(evalH, st.d1, st.d2, c.g, 3.3);
  const [yLo, yHi] = getRangeBounds();
  if (st.showInv) {
   drawCurve(evalInv, xMin, xMax, c.f + "44", 1.5, [4, 4]);
   drawCurve(evalInv, yLo, yHi, c.f, 3.3);
  }
  // Uç noktalar (dolu noktalar)
  const drawEnd = (x, y, col, lbl) => {
   const sx = w2x(x), sy = w2y(y);
   if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) return;
   if (st.showGuides) {
    ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.45; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, oy); ctx.moveTo(sx, sy); ctx.lineTo(ox, sy); ctx.stroke(); ctx.restore();
   }
   ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = c.paper; ctx.lineWidth = 2;
   ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
   drawPill(sx + 8, sy - 24, lbl, col, "#fff");
  };
  const hy1 = evalH(st.d1), hy2 = evalH(st.d2);
  drawEnd(st.d1, hy1, c.g, `P₁${fmtPair(st.d1, hy1)}`);
  drawEnd(st.d2, hy2, c.g, `P₂${fmtPair(st.d2, hy2)}`);
  if (st.showInv) {
   drawEnd(hy1, st.d1, c.f, `Q₁${fmtPair(hy1, st.d1)}`);
   drawEnd(hy2, st.d2, c.f, `Q₂${fmtPair(hy2, st.d2)}`);
  }
 } else {
  drawCurve(evalH, xMin, xMax, c.g, 3);
  if (st.showInv) drawCurve(evalInv, xMin, xMax, c.f, 3);
 }

 // Hareketli A noktası ve simetriği B noktası
 const ax = st.restrict ? Math.max(st.d1, Math.min(st.d2, st.pt)) : st.pt;
 const ay = evalH(ax);
 if (Number.isFinite(ay)) {
  const asx = w2x(ax), asy = w2y(ay);
  if (st.showInv && st.showMirror && st.showGuides) {
   const bsx = w2x(ay), bsy = w2y(ax);
   ctx.save(); ctx.strokeStyle = c.line; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
   ctx.beginPath(); ctx.moveTo(asx, asy); ctx.lineTo(bsx, bsy); ctx.stroke(); ctx.restore();
  }
  ctx.save(); ctx.fillStyle = c.g; ctx.strokeStyle = c.paper; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(asx, asy, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
  drawPill(asx + 9, asy - 25, `A${fmtPair(ax, ay)}`, c.g, "#fff");

  if (st.showInv) {
   const bsx = w2x(ay), bsy = w2y(ax);
   ctx.save(); ctx.fillStyle = c.f; ctx.strokeStyle = c.paper; ctx.lineWidth = 2.2;
   ctx.beginPath(); ctx.arc(bsx, bsy, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
   drawPill(bsx + 9, bsy + 9, `B${fmtPair(ay, ax)}`, c.f, "#fff");
  }
 }
}

function formulaTex() {
 const b = BASES.find(x => x.id === st.aId) || BASES[1];
 const aT = b.id === "0.5" ? `\\left(${b.tex}\\right)` : b.tex;
 const kT = st.k === 1 ? "" : st.k === -1 ? "-" : `${fmt(st.k).replace("−", "-")}\\cdot `;
 const rT = st.r === 0 ? "x" : st.r > 0 ? `x+${fmt(st.r)}` : `x-${fmt(Math.abs(st.r))}`;
 const sT = st.s === 0 ? "" : st.s > 0 ? `+${fmt(st.s)}` : `-${fmt(Math.abs(st.s))}`;
 const hTex = `h(x)=${kT}${aT}^{${rT}}${sT}`;

 const numT = st.s === 0 ? "x" : st.s > 0 ? `x-${fmt(st.s)}` : `x+${fmt(Math.abs(st.s))}`;
 const argT = st.k === 1 ? numT : st.k === -1 ? `-(${numT})` : `\\frac{${numT}}{${fmt(st.k).replace("−", "-")}}`;
 const logT = b.id === "e" ? `\\ln\\left(${argT}\\right)` : `\\log_{${b.tex}}\\left(${argT}\\right)`;
 const tailT = st.r === 0 ? "" : st.r > 0 ? `-${fmt(st.r)}` : `+${fmt(Math.abs(st.r))}`;
 const invTex = `h^{-1}(x)=${logT}${tailT}`;
 return { hTex, invTex };
}

function updateUI() {
 const { hTex, invTex } = formulaTex();
 $("legend").innerHTML = `<span class="green">${math(hTex, "h(x)")}</span>` +
  (st.showMirror ? `<span class="blue">${math("y=x")}</span>` : "") +
  (st.showInv ? `<span class="red">${math(invTex, "h^-1(x)")}</span>` : "");

 $("presets").innerHTML = PRESETS.map(p =>
  `<button data-preset="${p.id}" aria-pressed="${st.preset === p.id}">${math(p.tex, p.name)}</button>`
 ).join("");

 $("baseRow").innerHTML = BASES.map(b =>
  `<button data-base="${b.id}" aria-pressed="${st.aId === b.id}">${math(b.tex, b.label)}</button>`
 ).join("");

 const bObj = BASES.find(x => x.id === st.aId) || BASES[1];
 $("outA").textContent = bObj.label;
 $("outK").textContent = fmt(st.k); $("slK").value = st.k;
 $("outR").textContent = fmt(st.r); $("slR").value = st.r;
 $("outS").textContent = fmt(st.s); $("slS").value = st.s;

 $("chkRestrict").checked = st.restrict;
 $("restrictControls").hidden = !st.restrict;
 $("outD1").textContent = fmt(st.d1); $("slD1").value = st.d1;
 $("outD2").textContent = fmt(st.d2); $("slD2").value = st.d2;

 const ax = st.restrict ? Math.max(st.d1, Math.min(st.d2, st.pt)) : st.pt;
 const ay = evalH(ax);
 $("outPt").textContent = fmt(ax); $("slPt").value = ax;
 $("readA").textContent = `A ${fmtPair(ax, ay)}`;
 $("readB").hidden = !st.showInv;
 $("readB").textContent = `B ${fmtPair(ay, ax)}`;

 $("chkInv").checked = st.showInv;
 $("chkMirror").checked = st.showMirror;
 $("chkGuides").checked = st.showGuides;

 // Tanım & görüntü kümeleri ve artanlık-azalanlık
 const inc = (st.a > 1 && st.k > 0) || (st.a < 1 && st.k < 0);
 const monoTxt = inc ? "Artan" : "Azalan";
 let domH, ranH, domInv, ranInv;
 if (st.restrict) {
  const [yLo, yHi] = getRangeBounds();
  domH = fmtIntv(st.d1, st.d2); ranH = fmtIntv(yLo, yHi);
  domInv = ranH; ranInv = domH;
 } else {
  domH = "ℝ";
  ranH = st.k > 0 ? fmtIntv(st.s, "∞", true, true) : fmtIntv("−∞", st.s, true, true);
  domInv = ranH; ranInv = "ℝ";
 }
 $("sets").innerHTML =
  `<b>Üstel fonksiyon h (${monoTxt})</b><div class="green">h ∶ ${domH} → ${ranH}</div>` +
  (st.showInv ? `<b>Ters fonksiyon h⁻¹ (${monoTxt})</b><div class="red">h⁻¹ ∶ ${domInv} → ${ranInv}</div>` : "");

 $("instruction").textContent = st.restrict
  ? "Başlangıç (x₁) ve bitiş (x₂) sürgülerini değiştirerek uç noktaların hareketini inceleyiniz."
  : "Grafikteki A noktasını sürükleyerek A ve B koordinatlarını karşılaştırınız.";

 draw();
}

function ask(i, title, opts, vertical = false) {
 return `<div class="answerGroup"><b>${title}</b><div class="options ${vertical ? "vertical" : ""}">${opts.map((o, j) => `<button data-q="${i}" data-choice="${j}" aria-pressed="${st.answers[st.step][i] === j}" ${st.done[st.step] ? "disabled" : ""}>${o}</button>`).join("")}</div></div>`;
}

function taskHTML() {
 if (st.step === 0) {
  let chain = `<div class="alg-chain"><div class="alg-row done"><span class="alg-step-lbl">Verilen fonksiyon (s. 273, 8. Örnek)</span><div class="alg-expr">${math("y = 2\\cdot 5^{x+1} - 3", "y = 2·5^(x+1) - 3")}</div></div>`;
  for (let i = 0; i < st.algIdx; i++) {
   const opt = ALG_STEPS[i].opts[ALG_STEPS[i].correct];
   chain += `<div class="alg-row done"><span class="alg-step-lbl">${i + 1}. İşlem ✓</span><div class="alg-expr">${math(opt.tex, opt.plain)}</div></div>`;
  }
  chain += `</div>`;
  if (!st.algDone) {
   const cur = ALG_STEPS[st.algIdx];
   chain += `<div class="choiceArea" style="margin-top:6px"><b style="font-size:.93em">${cur.prompt}</b><div class="options vertical" style="margin-top:6px">${cur.opts.map((o, j) => `<button data-alg="${j}">${math(o.tex, o.plain)}</button>`).join("")}</div></div>`;
  }
  return chain;
 }
 if (st.step === 1) {
  return `<p>Farklı fonksiyonlar ve tabanlar seçerek ${math("h")} ile ${math("h^{-1}")} grafiklerini karşılaştırınız.</p>` +
   ask(0, "h ile h⁻¹ grafikleri hangi doğruya göre simetriktir?", [math("x=0"), math("y=x"), math("y=0")]) +
   ask(1, "h fonksiyonunun tanım ve görüntü kümesi ters fonksiyonda nasıl değişir?", ["Yer değiştirir.", "Aynı kalır."]) +
   ask(2, "a > 1 ve k > 0 için h artan iken h⁻¹ nasıldır?", ["Artandır.", "Azalandır."]);
 }
 return `<p>Kitabın 272. sayfasındaki ${math("h(x) = 2\\cdot 4^{x} + 1")} fonksiyonu ${math("[0, 3]")} aralığında sınırlandırılmıştır.</p>` +
  ask(0, "h : [0, 3] → [3, 129] için h⁻¹ fonksiyonunun tanım kümesi nedir?", ["[0, 3]", "[3, 129]", "ℝ⁺"]) +
  ask(1, "Aynı fonksiyon için h⁻¹ fonksiyonunun görüntü kümesi nedir?", ["[0, 3]", "[3, 129]", "ℝ"]);
}

const MSGS = [
 "Tebrikler! Cebirsel adımları tamamladınız ve h⁻¹(x) grafiği çizildi.",
 "Doğru. Fonksiyon ve tersi y = x doğrusuna göre simetriktir; tanım/görüntü kümeleri yer değiştirir ve artanlık korunur.",
 "Doğru. Sınırlandırılmış aralıkta h'nin görüntü kümesi h⁻¹'in tanım kümesine, h'nin tanım kümesi h⁻¹'in görüntü kümesine dönüşür."
];

function feedback(msg, bad = false) {
 $("response").textContent = msg; $("response").hidden = !msg; $("response").classList.toggle("error", bad);
 if (msg && bad) tone(240, 0.1);
}

function renderTask() {
 $("steps").innerHTML = NAMES.map((n, i) => `<button class="${st.done[i] ? "finished" : ""}" aria-current="${st.step === i ? "step" : "false"}" data-step="${i}">${i + 1}${st.done[i] ? icon("check") : ""}</button>`).join("");
 $("stepGuide").innerHTML = GUIDES[st.step];
 $("task").innerHTML = `<h3>${NAMES[st.step]}</h3>` + taskHTML();
 const n = st.done.filter(Boolean).length;
 $("count").textContent = `${n} / 3 adım`;
 document.querySelector("progress").value = n;
 $("next").textContent = n === 3 ? (st.finished ? "Sonucu Göster" : "Etkinliği Tamamla") : st.done[st.step] ? "Sonraki Adım" : (st.step === 0 ? "Adımları Tamamlayınız" : "Kontrol Ediniz");
 $("next").disabled = st.step === 0 && !st.done[0];
 feedback(st.done[st.step] ? MSGS[st.step] : "");
}

function applyPreset(id) {
 const p = PRESETS.find(x => x.id === id); if (!p) return;
 const b = BASES.find(x => x.id === p.a);
 st.preset = p.id; st.aId = p.a; st.a = b.val; st.k = p.k; st.r = p.r; st.s = p.s;
 st.restrict = p.restrict; st.d1 = p.d1; st.d2 = p.d2; st.pt = p.pt;
 st.cx = p.restrict ? 2 : 1; st.cy = p.restrict ? 3 : 1; st.scale = p.restrict ? 26 : 44;
 updateUI();
}

function goStep(i) {
 st.step = i;
 if (i === 0) { applyPreset("p1"); st.showInv = st.algDone; }
 else if (i === 1) { st.showInv = true; st.restrict = false; st.cx = 1; st.cy = 1; st.scale = 44; updateUI(); }
 else if (i === 2) { applyPreset("p2"); st.showInv = true; st.restrict = true; updateUI(); }
 renderTask(); $("activity").scrollTop = 0; tone();
}

$("steps").onclick = e => { const b = e.target.closest("[data-step]"); if (b && +b.dataset.step !== st.step) goStep(+b.dataset.step); };

$("task").onclick = e => {
 const b = e.target.closest("button"); if (!b) return;
 if (b.dataset.alg != null) {
  const pick = +b.dataset.alg;
  const cur = ALG_STEPS[st.algIdx];
  if (pick === cur.correct) {
   tone(680, 0.08);
   st.algIdx++;
   if (st.algIdx >= ALG_STEPS.length) {
    st.algDone = true; st.done[0] = true; st.showInv = true; updateUI();
   }
   renderTask();
  } else {
   feedback("Bu işlem basamağını yeniden kontrol ediniz.", true);
  }
  return;
 }
 if (b.dataset.q != null) {
  st.answers[st.step][+b.dataset.q] = +b.dataset.choice;
  renderTask(); tone(480);
 }
};

$("next").onclick = () => {
 if (!st.done[st.step]) {
  const k = Q_KEYS[st.step];
  if (k.some((_, i) => st.answers[st.step][i] == null)) { feedback("Her soru için bir seçenek belirleyiniz.", true); return; }
  if (k.some((ans, i) => st.answers[st.step][i] !== ans)) { feedback("Grafikleri ve kümeleri yeniden inceleyerek deneyiniz.", true); return; }
  st.done[st.step] = true; tone(740, 0.12); renderTask(); return;
 }
 if (st.done.every(Boolean)) {
  $("complete").showModal();
  if (!st.finished) { st.finished = true; renderTask(); tone(880, 0.18); if (typeof sinyalYolla === "function") sinyalYolla(); }
  return;
 }
 let nxt = (st.step + 1) % 3; while (st.done[nxt]) nxt = (nxt + 1) % 3;
 goStep(nxt);
};

// Sağ panel kontrolleri
$("presets").onclick = e => { const b = e.target.closest("[data-preset]"); if (b) { applyPreset(b.dataset.preset); tone(); } };
$("baseRow").onclick = e => {
 const b = e.target.closest("[data-base]"); if (!b) return;
 const obj = BASES.find(x => x.id === b.dataset.base);
 st.preset = ""; st.aId = obj.id; st.a = obj.val; updateUI(); tone();
};
$("slK").oninput = e => { let v = +e.target.value; if (Math.abs(v) < 1e-6) { v = st.k > 0 ? -0.5 : 0.5; e.target.value = v; } st.preset = ""; st.k = v; updateUI(); };
$("slR").oninput = e => { st.preset = ""; st.r = +e.target.value; updateUI(); };
$("slS").oninput = e => { st.preset = ""; st.s = +e.target.value; updateUI(); };
$("chkRestrict").onchange = e => { st.restrict = e.target.checked; updateUI(); };
$("slD1").oninput = e => { st.d1 = Math.min(+e.target.value, st.d2 - 0.5); updateUI(); };
$("slD2").oninput = e => { st.d2 = Math.max(+e.target.value, st.d1 + 0.5); updateUI(); };
$("slPt").oninput = e => { st.pt = +e.target.value; updateUI(); };
$("chkInv").onchange = e => { st.showInv = e.target.checked; updateUI(); };
$("chkMirror").onchange = e => { st.showMirror = e.target.checked; updateUI(); };
$("chkGuides").onchange = e => { st.showGuides = e.target.checked; updateUI(); };
$("reset").onclick = () => { applyPreset(st.step === 2 ? "p2" : "p1"); st.showInv = st.step !== 0 || st.algDone; updateUI(); tone(); };

// Canvas pan / zoom / A noktası sürükleme
let dragMode = null, lx = 0, ly = 0;
canvas.addEventListener("pointerdown", e => {
 const rect = canvas.getBoundingClientRect();
 const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
 const ax = st.restrict ? Math.max(st.d1, Math.min(st.d2, st.pt)) : st.pt;
 const ay = evalH(ax);
 if (Number.isFinite(ay) && Math.hypot(sx - w2x(ax), sy - w2y(ay)) < 18) dragMode = "point";
 else dragMode = "pan";
 lx = sx; ly = sy; canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", e => {
 if (!dragMode) return;
 const rect = canvas.getBoundingClientRect();
 const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
 if (dragMode === "point") {
  let wx = Math.round(x2w(sx) * 20) / 20;
  wx = st.restrict ? Math.max(st.d1, Math.min(st.d2, wx)) : Math.max(-3, Math.min(3, wx));
  st.pt = wx; updateUI();
 } else {
  st.cx -= (sx - lx) / st.scale; st.cy += (sy - ly) / st.scale;
  lx = sx; ly = sy; draw();
 }
});
const endDrag = () => { dragMode = null; };
canvas.addEventListener("pointerup", endDrag);
canvas.addEventListener("pointercancel", endDrag);
canvas.addEventListener("wheel", e => {
 e.preventDefault();
 st.scale = Math.max(12, Math.min(130, st.scale * (e.deltaY < 0 ? 1.14 : 1 / 1.14)));
 draw();
}, { passive:false });

$("zoomIn").onclick = () => { st.scale = Math.min(130, st.scale * 1.25); draw(); };
$("zoomOut").onclick = () => { st.scale = Math.max(12, st.scale / 1.25); draw(); };
$("home").onclick = () => { st.cx = st.restrict ? 2 : 1; st.cy = st.restrict ? 3 : 1; st.scale = st.restrict ? 26 : 44; draw(); };

$("again").onclick = () => {
 $("complete").close();
 st.step = 0; st.algIdx = 0; st.algDone = false;
 st.done = [false, false, false]; st.answers = [[], [], []]; st.finished = false;
 goStep(0); $("welcome").showModal();
};

if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(plotBox);
window.addEventListener("resize", resize);

goStep(0);
resize();
$("welcome").showModal();
if (window.MathJax?.startup?.promise) MathJax.startup.promise.then(() => { ready = true; updateUI(); renderTask(); });
})();
