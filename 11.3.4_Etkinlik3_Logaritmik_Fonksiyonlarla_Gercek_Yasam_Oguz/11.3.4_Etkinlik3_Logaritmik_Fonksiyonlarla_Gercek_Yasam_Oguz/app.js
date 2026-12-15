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
 left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",reset:"M4 4v6h6M4 10a8.5 8.5 0 1 1 1.5 8",
 steps:"M3 6l2 2 3-4m3 2h10M3 13l2 2 3-4m3 2h10M4 20h2m5 0h10",
 hand:"M8 12V5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v3-2a1.6 1.6 0 0 1 3.2 0v3a1.6 1.6 0 0 1 3.2 0v3c0 4-2 7-6 7h-2c-2 0-3.5-1-5-3L3 13q-1-3 2-2l3 3Z",
 close:"M5 5l14 14M19 5 5 19",check:"M4 12l5 5L20 6"
};
const icon = k => `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
function tool(el, k, label) { el.innerHTML = icon(k); el.title = label; if (label) el.setAttribute("aria-label", label); }
document.querySelectorAll("[data-icon]").forEach(e => tool(e, e.dataset.icon, e.getAttribute("aria-label") || ""));
document.querySelectorAll("aside .heading").forEach(e => e.insertAdjacentHTML("beforeend", '<button class="back" data-to="stage">Sahneye Dön</button>'));
const jump = id => $(id).scrollIntoView({ block:"start", behavior:"smooth" });
document.querySelectorAll("[data-to]").forEach(e => e.onclick = () => jump(e.dataset.to));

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
const fmt = n => String(Number(n.toFixed(2))).replace(".", ",").replace("-", "−");

// İlaç molekülü parçacıkları (deterministik)
const MOLECULES = Array.from({ length: 32 }, (_, i) => ({
 rx: 0.14 + ((i * 29) % 72) / 100,
 ry: 0.22 + ((i * 47) % 62) / 100,
 ph: i * 0.7,
 sp: 0.8 + (i % 5) * 0.22
}));

const CONTEXTS = [
 {
  id:0, short:"1. Sıcak İçecek", title:"Sıcak İçeceğin Soğuması",
  modelTex:"f(t)=24+64\\left(\\frac{1}{2}\\right)^{t}",
  modelPlain:"f(t) = 24 + 64·(1/2)^t",
  exploreHint:"Zamanı veya sıcaklığı değiştirerek soğuma grafiğini inceleyiniz.",
  question:"Başlangıç sıcaklığı 88 °C, oda sıcaklığı 24 °C olan bir içeceğin sıcaklığının 28 °C'a düşmesi için kaç dakika geçmelidir?",
  opts:["2 dk.", "3 dk.", "4 dk.", "5 dk."],
  correct:2,
  okMsg:"Doğru. 24 + 64·(1/2)⁴ = 28 olduğundan 4 dakika geçmelidir."
 },
 {
  id:1, short:"2. İlaç Emilimi", title:"İlacın Vücuttaki Emilimi",
  modelTex:"M(t)=320\\cdot 2^{-\\frac{t}{4}}",
  modelPlain:"M(t) = 320·2^(-t/4)",
  exploreHint:"Geçen süreyi veya kalan ilaç miktarını değiştirerek inceleyiniz.",
  question:"Başlangıçta 320 mg alınan bir ilacın kandaki miktarının 20 mg'a düşmesi için kaç saat geçmelidir?",
  opts:["8 saat", "12 saat", "16 saat", "20 saat"],
  correct:2,
  okMsg:"Doğru. 320 · 2⁻⁴ = 20 olduğundan t = 4 · 4 = 16 saat geçmelidir."
 },
 {
  id:2, short:"3. Deprem", title:"Deprem Büyüklüğü (Richter)",
  modelTex:"M=\\log_{10}\\left(\\frac{A}{10^{-3}}\\right)",
  modelPlain:"M = log10(A / 10^-3)",
  exploreHint:"Dalga genliği A ile deprem büyüklüğü M arasındaki ilişkiyi iki yönlü inceleyiniz.",
  question:"Bir sismografta deprem büyüklüğü M = 6 olarak ölçüldüğüne göre kaydedilen dalga genliği A kaç mm olur?",
  opts:["10¹ mm", "10² mm", "10³ mm", "10⁴ mm"],
  correct:2,
  okMsg:"Doğru. 6 = log₁₀(A / 10⁻³) eşitliğinden A = 10³ mm bulunur."
 }
];

const st = {
 tab:0, mode:"explore",
 coolT:1,     // dk (0..5)
 medH:4,      // saat (0..20)
 quakeExp:2,  // A = 10^quakeExp mm (0..4 -> M = 3..7)
 answers:[null, null, null],
 done:[false, false, false],
 finished:false
};

const canvas = $("sceneCanvas"), ctx = canvas.getContext("2d"), wrap = $("visualWrap");
let W = 640, H = 400, animT = 0;
function resize() {
 const r = wrap.getBoundingClientRect();
 if (r.width < 10 || r.height < 10) return;
 const dpr = Math.min(window.devicePixelRatio || 1, 2);
 W = r.width; H = r.height;
 canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
 ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 draw();
}

function drawPlotArea(px, py, pw, ph, xLbl, yLbl, xMin, xMax, yMin, yMax, fn, curX, curY, c) {
 ctx.save();
 ctx.fillStyle = c.paper;
 ctx.strokeStyle = c.border; ctx.lineWidth = 1;
 ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.fill(); ctx.stroke();

 const padL = 46, padR = 16, padT = 22, padB = 34;
 const gx = px + padL, gy = py + padT, gw = pw - padL - padR, gh = ph - padT - padB;
 const sx = x => gx + ((x - xMin) / (xMax - xMin)) * gw;
 const sy = y => gy + gh - ((y - yMin) / (yMax - yMin)) * gh;

 // Izgara
 ctx.strokeStyle = c.grid; ctx.lineWidth = 1; ctx.beginPath();
 for (let i = 0; i <= 4; i++) {
  const xx = gx + (gw * i) / 4; ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh);
  const yy = gy + (gh * i) / 4; ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy);
 }
 ctx.stroke();

 // Eksenler ve oklar
 ctx.strokeStyle = c.axis; ctx.fillStyle = c.axis; ctx.lineWidth = 1.6;
 ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
 ctx.beginPath(); ctx.moveTo(gx, gy - 4); ctx.lineTo(gx - 4, gy + 4); ctx.lineTo(gx + 4, gy + 4); ctx.closePath(); ctx.fill();
 ctx.beginPath(); ctx.moveTo(gx + gw + 4, gy + gh); ctx.lineTo(gx + gw - 4, gy + gh - 4); ctx.lineTo(gx + gw - 4, gy + gh + 4); ctx.closePath(); ctx.fill();

 // Eksen değerleri
 ctx.fillStyle = c.muted; ctx.font = "500 10px 'Segoe UI', sans-serif";
 ctx.textAlign = "center";
 for (let i = 0; i <= 4; i++) {
  const xv = xMin + ((xMax - xMin) * i) / 4;
  ctx.fillText(fmt(xv), gx + (gw * i) / 4, gy + gh + 13);
 }
 ctx.textAlign = "right";
 for (let i = 0; i <= 4; i++) {
  const yv = yMin + ((yMax - yMin) * i) / 4;
  ctx.fillText(fmt(yv), gx - 6, gy + gh - (gh * i) / 4 + 3);
 }

 // Eksen etiketleri
 ctx.fillStyle = c.muted; ctx.font = "600 11px 'Segoe UI', sans-serif";
 ctx.textAlign = "center";
 ctx.fillText(xLbl, gx + gw / 2, py + ph - 5);
 ctx.textAlign = "left";
 ctx.fillText(yLbl, gx + 8, gy - 6);

 // Eğri altı hafif dolgu
 const grad = ctx.createLinearGradient(0, gy, 0, gy + gh);
 grad.addColorStop(0, "rgba(26, 127, 75, 0.16)");
 grad.addColorStop(1, "rgba(26, 127, 75, 0.0)");
 ctx.fillStyle = grad;
 ctx.beginPath();
 ctx.moveTo(sx(xMin), gy + gh);
 for (let i = 0; i <= 120; i++) {
  const x = xMin + ((xMax - xMin) * i) / 120;
  ctx.lineTo(sx(x), sy(fn(x)));
 }
 ctx.lineTo(sx(xMax), gy + gh);
 ctx.closePath(); ctx.fill();

 // Eğri
 ctx.strokeStyle = c.g; ctx.lineWidth = 2.6; ctx.beginPath();
 for (let i = 0; i <= 120; i++) {
  const x = xMin + ((xMax - xMin) * i) / 120;
  const y = fn(x);
  const cx = sx(x), cy = sy(y);
  if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
 }
 ctx.stroke();

 // Soru modunda ölçüm noktası gizlenir
 if (st.mode === "explore") {
  const cx = sx(curX), cy = sy(curY);
  ctx.strokeStyle = c.f; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, gy + gh); ctx.moveTo(cx, cy); ctx.lineTo(gx, cy); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = "rgba(196, 49, 49, 0.18)";
  ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = c.f; ctx.strokeStyle = c.paper; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
 }
 ctx.restore();
}

function drawCupScene(vx, vy, vw, vh, c) {
 const T = 24 + 64 * Math.pow(0.5, st.coolT);
 const ratio = st.mode === "explore" ? (T - 24) / 64 : 0.45;
 const cupX = vx + vw * 0.36, cupY = vy + vh * 0.62;
 const cupW = Math.min(vw * 0.38, 104), cupH = Math.min(vh * 0.28, 72);

 // Fincan altlığı (tabak)
 ctx.fillStyle = c.border;
 ctx.beginPath(); ctx.ellipse(cupX, cupY + cupH * 0.56, cupW * 0.72, 10, 0, 0, Math.PI * 2); ctx.fill();
 ctx.fillStyle = c.bg;
 ctx.beginPath(); ctx.ellipse(cupX, cupY + cupH * 0.52, cupW * 0.66, 8, 0, 0, Math.PI * 2); ctx.fill();

 // Kulp
 ctx.strokeStyle = c.axis; ctx.lineWidth = 5;
 ctx.beginPath(); ctx.arc(cupX + cupW * 0.5, cupY, cupH * 0.3, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();

 // Fincan gövdesi (porselen)
 const bodyGrad = ctx.createLinearGradient(cupX - cupW / 2, cupY, cupX + cupW / 2, cupY);
 bodyGrad.addColorStop(0, c.paper); bodyGrad.addColorStop(0.5, c.bg); bodyGrad.addColorStop(1, c.border);
 ctx.fillStyle = bodyGrad; ctx.strokeStyle = c.axis; ctx.lineWidth = 1.6;
 ctx.beginPath();
 ctx.moveTo(cupX - cupW / 2, cupY - cupH * 0.42);
 ctx.lineTo(cupX - cupW * 0.38, cupY + cupH * 0.5);
 ctx.quadraticCurveTo(cupX, cupY + cupH * 0.62, cupX + cupW * 0.38, cupY + cupH * 0.5);
 ctx.lineTo(cupX + cupW / 2, cupY - cupH * 0.42);
 ctx.closePath(); ctx.fill(); ctx.stroke();

 // Sıvı yüzeyi (sıcaklığa göre kırmızı-turuncudan ılık kehribara)
 const rCol = Math.round(90 + 150 * ratio), gCol = Math.round(135 - 55 * ratio), bCol = Math.round(190 - 140 * ratio);
 ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
 ctx.beginPath(); ctx.ellipse(cupX, cupY - cupH * 0.42, cupW * 0.48, 10, 0, 0, Math.PI * 2); ctx.fill();
 ctx.strokeStyle = c.axis; ctx.lineWidth = 1.2; ctx.stroke();

 // Fincan üzerinde sıcaklık etiketi
 ctx.fillStyle = c.ink; ctx.font = "800 13px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
 ctx.fillText(st.mode === "explore" ? `${fmt(T)} °C` : "? °C", cupX, cupY + 6);

 // Animasyonlu buhar dalgaları
 const steamAlpha = Math.max(0.05, ratio * 0.75);
 ctx.strokeStyle = `rgba(${rCol},${gCol},${bCol},${steamAlpha.toFixed(2)})`;
 ctx.lineWidth = 2.2; ctx.lineCap = "round";
 for (let k = -1; k <= 1; k++) {
  const sx0 = cupX + k * (cupW * 0.22);
  const sy0 = cupY - cupH * 0.56;
  const hSteam = 22 + ratio * 34;
  ctx.beginPath();
  for (let s = 0; s <= 16; s++) {
   const u = s / 16;
   const wx = sx0 + Math.sin(u * 5 - animT * 3.2 + k * 1.6) * (4 + u * 5);
   const wy = sy0 - u * hSteam;
   if (s === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
  }
  ctx.stroke();
 }

 // Dereceli cam termometre
 const tx = vx + vw * 0.78, ty = vy + vh * 0.14, th = vh * 0.62;
 ctx.fillStyle = c.bg; ctx.strokeStyle = c.axis; ctx.lineWidth = 1.6;
 ctx.beginPath(); ctx.roundRect(tx - 8, ty, 16, th, 8); ctx.fill(); ctx.stroke();
 // Ölçek çizgileri
 ctx.strokeStyle = c.muted; ctx.lineWidth = 1;
 ctx.fillStyle = c.muted; ctx.font = "600 9px 'Segoe UI', sans-serif"; ctx.textAlign = "left";
 for (const deg of [24, 40, 60, 88]) {
  const py = ty + th - th * ((deg - 15) / 80);
  ctx.beginPath(); ctx.moveTo(tx + 9, py); ctx.lineTo(tx + 14, py); ctx.stroke();
  ctx.fillText(`${deg}°`, tx + 16, py + 3);
 }
 // Cıva sütunu ve hazne
 const fillFrac = st.mode === "explore" ? Math.max(0.1, (T - 15) / 80) : 0.45;
 const fillH = th * fillFrac;
 ctx.fillStyle = `rgb(${rCol},${Math.max(45, gCol - 20)},${Math.max(45, bCol - 30)})`;
 ctx.beginPath(); ctx.roundRect(tx - 4.5, ty + th - fillH, 9, fillH + 4, 4.5); ctx.fill();
 ctx.beginPath(); ctx.arc(tx, ty + th + 6, 12, 0, Math.PI * 2); ctx.fill();
 ctx.fillStyle = "rgba(255,255,255,0.45)";
 ctx.beginPath(); ctx.arc(tx - 4, ty + th + 3, 3.5, 0, Math.PI * 2); ctx.fill();

 ctx.fillStyle = c.muted; ctx.font = "600 11px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
 ctx.fillText("Oda sıcaklığı: 24 °C", vx + vw * 0.5, vy + vh - 12);
}

function drawMedScene(vx, vy, vw, vh, c) {
 const mg = 320 * Math.pow(2, -st.medH / 4);
 const frac = mg / 320;
 const activeN = st.mode === "explore" ? Math.max(1, Math.round(MOLECULES.length * frac)) : 14;

 // Laboratuvar tüpü / kap
 const bx = vx + 16, by = vy + 22, bw = vw * 0.58, bh = vh - 58;
 ctx.fillStyle = c.bg; ctx.strokeStyle = c.axis; ctx.lineWidth = 1.6;
 ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 14); ctx.fill(); ctx.stroke();
 // Sıvı seviyesi arka planı
 const liqGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
 liqGrad.addColorStop(0, "rgba(8, 126, 118, 0.06)");
 liqGrad.addColorStop(1, "rgba(8, 126, 118, 0.22)");
 ctx.fillStyle = liqGrad;
 ctx.beginPath(); ctx.roundRect(bx + 2, by + 16, bw - 4, bh - 18, 12); ctx.fill();

 // Hareketli molekül parçacıkları
 MOLECULES.forEach((m, idx) => {
  const active = idx < activeN;
  const mx = bx + m.rx * bw + Math.sin(animT * m.sp + m.ph) * 4;
  const my = by + m.ry * bh + Math.cos(animT * m.sp * 0.8 + m.ph) * 4;
  if (active) {
   ctx.fillStyle = "rgba(8, 126, 118, 0.22)";
   ctx.beginPath(); ctx.arc(mx, my, 8.5, 0, Math.PI * 2); ctx.fill();
   ctx.fillStyle = c.teal;
   ctx.beginPath(); ctx.arc(mx, my, 4.6, 0, Math.PI * 2); ctx.fill();
  } else {
   ctx.fillStyle = c.border;
   ctx.beginPath(); ctx.arc(mx, my, 2.5, 0, Math.PI * 2); ctx.fill();
  }
 });

 // Sağ tarafta analog saat + doz çubuğu
 const cx = vx + vw * 0.81, cy = vy + vh * 0.3, cr = Math.min(vw * 0.14, 30);
 ctx.fillStyle = c.paper; ctx.strokeStyle = c.axis; ctx.lineWidth = 1.6;
 ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
 const angle = -Math.PI / 2 + (st.mode === "explore" ? (st.medH / 12) * Math.PI * 2 : animT * 0.5);
 ctx.strokeStyle = c.teal; ctx.lineWidth = 2.4; ctx.lineCap = "round";
 ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(angle) * (cr * 0.66), cy + Math.sin(angle) * (cr * 0.66)); ctx.stroke();
 ctx.fillStyle = c.ink; ctx.font = "700 10px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
 ctx.fillText(st.mode === "explore" ? `${fmt(st.medH)} saat` : "? saat", cx, cy + cr + 14);

 // Doz göstergesi çubuğu
 const mx0 = cx - 10, my0 = cy + cr + 24, mh = Math.max(40, vy + vh - 40 - my0);
 ctx.fillStyle = c.bg; ctx.strokeStyle = c.border; ctx.lineWidth = 1.2;
 ctx.beginPath(); ctx.roundRect(mx0, my0, 20, mh, 6); ctx.fill(); ctx.stroke();
 const fh = mh * (st.mode === "explore" ? frac : 0.45);
 ctx.fillStyle = c.teal;
 ctx.beginPath(); ctx.roundRect(mx0 + 2, my0 + mh - fh, 16, fh, 5); ctx.fill();

 ctx.fillStyle = c.ink; ctx.font = "700 12px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
 ctx.fillText(st.mode === "explore" ? `Kalan ilaç: ${fmt(mg)} mg` : "Soru modunda ölçüm gizli", vx + vw * 0.5, vy + vh - 12);
}

function drawQuakeScene(vx, vy, vw, vh, c) {
 const M = st.quakeExp + 3; // log10(10^e / 10^-3) = e + 3
 const amp = st.mode === "explore" ? 5 + (M - 3) * 8.5 : 14;

 // Üst: Deprem dalga halkaları (episantr)
 const ex = vx + vw * 0.5, ey = vy + vh * 0.28;
 for (let r = 0; r < 3; r++) {
  const prog = (animT * 0.55 + r / 3) % 1;
  const rad = 8 + prog * Math.min(vw * 0.36, vh * 0.22);
  ctx.strokeStyle = `rgba(196, 49, 49, ${((1 - prog) * 0.65).toFixed(2)})`;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(ex, ey, rad, 0, Math.PI * 2); ctx.stroke();
 }
 ctx.fillStyle = c.f;
 ctx.beginPath(); ctx.arc(ex, ey, 5, 0, Math.PI * 2); ctx.fill();

 // Orta: Canlı sismograf şeridi
 const sx0 = vx + 14, sy0 = vy + vh * 0.52, sw = vw - 28, sh = vh * 0.28;
 ctx.fillStyle = c.bg; ctx.strokeStyle = c.border; ctx.lineWidth = 1.2;
 ctx.beginPath(); ctx.roundRect(sx0, sy0, sw, sh, 8); ctx.fill(); ctx.stroke();
 // Şerit çizgileri
 ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
 ctx.beginPath(); ctx.moveTo(sx0, sy0 + sh / 2); ctx.lineTo(sx0 + sw, sy0 + sh / 2); ctx.stroke();

 // Canlı sismik dalga izi
 ctx.strokeStyle = c.f; ctx.lineWidth = 2;
 ctx.beginPath();
 const midY = sy0 + sh / 2;
 for (let i = 0; i <= 90; i++) {
  const u = i / 90;
  const px = sx0 + 8 + u * (sw - 22);
  const env = Math.sin(u * Math.PI);
  const wave = (Math.sin(u * 26 - animT * 7) * 0.65 + Math.sin(u * 43 - animT * 11) * 0.35) * amp * (0.35 + 0.65 * env);
  const py = Math.max(sy0 + 5, Math.min(sy0 + sh - 5, midY + wave));
  if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
 }
 ctx.stroke();
 // Kalem ucu
 const tipX = sx0 + sw - 14;
 const tipY = Math.max(sy0 + 5, Math.min(sy0 + sh - 5, midY + Math.sin(26 - animT * 7) * amp * 0.25));
 ctx.fillStyle = c.ink;
 ctx.beginPath(); ctx.arc(tipX, tipY, 3.5, 0, Math.PI * 2); ctx.fill();

 // Dijital Richter rozeti
 ctx.fillStyle = c.ink; ctx.font = "800 16px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
 ctx.fillText(st.mode === "explore" ? `Richter: M = ${fmt(M)}` : "Richter: M = ?", vx + vw * 0.5, vy + vh - 14);
}

function draw() {
 const cs = getComputedStyle(document.documentElement);
 const c = {
  bg:cs.getPropertyValue("--soft").trim(), paper:cs.getPropertyValue("--paper").trim(),
  border:cs.getPropertyValue("--border").trim(), grid:cs.getPropertyValue("--grid").trim(),
  axis:cs.getPropertyValue("--axis").trim(), ink:cs.getPropertyValue("--ink").trim(),
  muted:cs.getPropertyValue("--muted").trim(), g:cs.getPropertyValue("--g").trim(),
  f:cs.getPropertyValue("--f").trim(), line:cs.getPropertyValue("--line").trim(),
  teal:cs.getPropertyValue("--teal").trim()
 };
 ctx.fillStyle = c.bg; ctx.fillRect(0, 0, W, H);

 const pad = 12;
 const split = W >= 520;
 const vx = pad, vy = pad;
 const vw = split ? Math.round(W * 0.43) - pad : W - pad * 2;
 const vh = split ? H - pad * 2 : Math.round(H * 0.45) - pad;
 const gx = split ? vx + vw + pad : pad;
 const gy = split ? pad : vy + vh + pad;
 const gw = split ? W - gx - pad : W - pad * 2;
 const gh = split ? H - pad * 2 : H - gy - pad;

 ctx.save();
 ctx.fillStyle = c.paper; ctx.strokeStyle = c.border; ctx.lineWidth = 1;
 ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, 10); ctx.fill(); ctx.stroke();

 if (st.tab === 0) {
  const T = 24 + 64 * Math.pow(0.5, st.coolT);
  drawCupScene(vx, vy, vw, vh, c);
  drawPlotArea(gx, gy, gw, gh, "Zaman t (dk.)", "Sıcaklık (°C)", 0, 5, 0, 96, t => 24 + 64 * Math.pow(0.5, t), st.coolT, T, c);
 } else if (st.tab === 1) {
  const mg = 320 * Math.pow(2, -st.medH / 4);
  drawMedScene(vx, vy, vw, vh, c);
  drawPlotArea(gx, gy, gw, gh, "Zaman t (saat)", "İlaç Miktarı (mg)", 0, 20, 0, 340, t => 320 * Math.pow(2, -t / 4), st.medH, mg, c);
 } else {
  const M = st.quakeExp + 3;
  drawQuakeScene(vx, vy, vw, vh, c);
  drawPlotArea(gx, gy, gw, gh, "log₁₀(A)", "Büyüklük M", 0, 4, 2, 8, e => e + 3, st.quakeExp, M, c);
 }
 ctx.restore();
}

let lastCtrlKey = "";
function syncControls() {
 if (st.mode === "quiz") return;
 if (st.tab === 0) {
  const T = 24 + 64 * Math.pow(0.5, st.coolT);
  const slT = $("slCoolT"), slTemp = $("slCoolTemp");
  if (slT && document.activeElement !== slT) slT.value = st.coolT;
  if (slTemp && document.activeElement !== slTemp) slTemp.value = T.toFixed(1);
  if ($("outCoolT")) $("outCoolT").textContent = `${fmt(st.coolT)} dk.`;
  if ($("outCoolTemp")) $("outCoolTemp").textContent = `${fmt(T)} °C`;
  if ($("rdCoolT")) $("rdCoolT").textContent = `${fmt(st.coolT)} dk.`;
  if ($("rdCoolTemp")) $("rdCoolTemp").textContent = `${fmt(T)} °C`;
 } else if (st.tab === 1) {
  const mg = 320 * Math.pow(2, -st.medH / 4);
  const slM = $("slMed");
  if (slM && document.activeElement !== slM) slM.value = st.medH;
  if ($("outMed")) $("outMed").textContent = `${fmt(st.medH)} saat`;
  if ($("rdMedH")) $("rdMedH").textContent = `${fmt(st.medH)} saat`;
  if ($("rdMedMg")) $("rdMedMg").textContent = `${fmt(mg)} mg`;
  $("controlsHost").querySelectorAll("[data-med]").forEach(b => b.setAttribute("aria-pressed", Math.abs(st.medH - (+b.dataset.med)) < 0.1));
 } else {
  const M = st.quakeExp + 3;
  const slQ = $("slQuake");
  if (slQ && document.activeElement !== slQ) slQ.value = M;
  if ($("outQuake")) $("outQuake").textContent = `M = ${fmt(M)}`;
  if ($("rdAmp")) $("rdAmp").innerHTML = `10<sup>${fmt(st.quakeExp)}</sup> mm`;
  if ($("rdMag")) $("rdMag").textContent = fmt(M);
  $("controlsHost").querySelectorAll("[data-exp]").forEach(b => b.setAttribute("aria-pressed", st.quakeExp === +b.dataset.exp));
 }
}

function renderControls() {
 const host = $("controlsHost");
 const key = `${st.tab}:${st.mode}:${ready}`;
 if (key === lastCtrlKey) { syncControls(); return; }
 lastCtrlKey = key;
 if (st.mode === "quiz") {
  host.innerHTML = `<div class="locked-note">Soru aşamasında cevabı doğrudan gösteren ölçüm göstergeleri gizlenmiştir.<br><br>İnceleme yapmak için <b>Keşfet</b> düğmesine dönebilirsiniz.</div>`;
  return;
 }
 if (st.tab === 0) {
  host.innerHTML = `
   <section>
    <div class="slider-item">
     <div class="row"><label for="slCoolT">Zaman t (dk.)</label><output id="outCoolT"></output></div>
     <input id="slCoolT" type="range" min="0" max="5" step="0.25" value="${st.coolT}">
    </div>
    <div class="slider-item">
     <div class="row"><label for="slCoolTemp">Sıcaklık T (°C)</label><output id="outCoolTemp"></output></div>
     <input id="slCoolTemp" type="range" min="26" max="88" step="0.5" value="56">
    </div>
   </section>
   <div class="readout-card">
    <div class="readout-row"><span>Geçen süre</span><strong id="rdCoolT"></strong></div>
    <div class="readout-row"><span>İçecek sıcaklığı</span><strong id="rdCoolTemp"></strong></div>
   </div>
   <table><thead><tr><th>t (dk.)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
   <tbody><tr><td><b>°C</b></td><td>88</td><td>56</td><td>40</td><td>32</td><td>28</td></tr></tbody></table>`;
  $("slCoolT").oninput = e => { st.coolT = +e.target.value; syncControls(); draw(); };
  $("slCoolTemp").oninput = e => {
   const tv = +e.target.value;
   st.coolT = Math.max(0, Math.min(5, Math.log((tv - 24) / 64) / Math.log(0.5)));
   syncControls(); draw();
  };
 } else if (st.tab === 1) {
  const doses = [[0, "320 mg"], [4, "160 mg"], [8, "80 mg"], [12, "40 mg"], [16, "20 mg"]];
  host.innerHTML = `
   <section>
    <div class="slider-item">
     <div class="row"><label for="slMed">Geçen süre t (saat)</label><output id="outMed"></output></div>
     <input id="slMed" type="range" min="0" max="20" step="1" value="${st.medH}">
    </div>
    <h3>Kandaki ilaç miktarı</h3>
    <div class="chip-grid">${doses.map(([h, lbl]) => `<button data-med="${h}">${lbl}</button>`).join("")}</div>
   </section>
   <div class="readout-card">
    <div class="readout-row"><span>Geçen süre</span><strong id="rdMedH"></strong></div>
    <div class="readout-row"><span>Kalan miktar</span><strong id="rdMedMg"></strong></div>
   </div>`;
  $("slMed").oninput = e => { st.medH = +e.target.value; syncControls(); draw(); };
  host.querySelectorAll("[data-med]").forEach(b => b.onclick = () => { st.medH = +b.dataset.med; syncControls(); draw(); tone(); });
 } else {
  const exps = [0, 1, 2, 3, 4];
  host.innerHTML = `
   <section>
    <h3>Dalga genliği A (mm)</h3>
    <div class="chip-grid">${exps.map(e => `<button data-exp="${e}"><span>10<sup>${e}</sup></span></button>`).join("")}</div>
    <div class="slider-item" style="margin-top:4px">
     <div class="row"><label for="slQuake">Deprem büyüklüğü M</label><output id="outQuake"></output></div>
     <input id="slQuake" type="range" min="3" max="7" step="0.5" value="5">
    </div>
   </section>
   <div class="readout-card">
    <div class="readout-row"><span>Dalga genliği A</span><strong id="rdAmp"></strong></div>
    <div class="readout-row"><span>Deprem büyüklüğü M</span><strong id="rdMag"></strong></div>
   </div>`;
  $("slQuake").oninput = e => { st.quakeExp = (+e.target.value) - 3; syncControls(); draw(); };
  host.querySelectorAll("[data-exp]").forEach(b => b.onclick = () => { st.quakeExp = +b.dataset.exp; syncControls(); draw(); tone(); });
 }
 syncControls();
}

function feedback(msg, bad = false) {
 $("response").textContent = msg; $("response").hidden = !msg; $("response").classList.toggle("error", bad);
 if (msg && bad) tone(240, 0.1);
}

function renderAll() {
 const c = CONTEXTS[st.tab];
 $("tabs").innerHTML = CONTEXTS.map(x => `<button role="tab" aria-selected="${st.tab === x.id}" class="${st.done[x.id] ? "finished" : ""}" data-tab="${x.id}">${x.short}${st.done[x.id] ? " ✓" : ""}</button>`).join("");
 $("btnExplore").setAttribute("aria-pressed", st.mode === "explore");
 $("btnQuiz").setAttribute("aria-pressed", st.mode === "quiz");
 $("modelBar").innerHTML = `<b>${c.title}</b><span class="model-pill">${math(c.modelTex, c.modelPlain)}</span>`;
 $("instruction").textContent = st.mode === "explore" ? c.exploreHint : "Uygun seçeneği belirleyip yanıtınızı kontrol ediniz.";

 if (st.mode === "explore") {
  $("task").innerHTML = `<h3>${c.title}</h3><p>${c.exploreHint}</p><p class="readout-card" style="display:block;font-size:.92em">Modeli iki yönlü inceledikten sonra <b>Soru</b> aşamasına geçiniz.</p>`;
  feedback("");
 } else {
  $("task").innerHTML = `<h3>${c.title}</h3><p>${c.question}</p><div class="options">${c.opts.map((o, j) => `<button data-opt="${j}" aria-pressed="${st.answers[st.tab] === j}" ${st.done[st.tab] ? "disabled" : ""}>${o}</button>`).join("")}</div>`;
  feedback(st.done[st.tab] ? c.okMsg : "");
 }

 const n = st.done.filter(Boolean).length;
 $("count").textContent = `${n} / 3 bağlam`;
 document.querySelector("progress").value = n;
 $("next").textContent = st.mode === "explore"
  ? "Soruya Geç"
  : n === 3 ? (st.finished ? "Sonucu Göster" : "Etkinliği Tamamla") : st.done[st.tab] ? "Sonraki Bağlam" : "Kontrol Ediniz";

 renderControls();
 draw();
}

$("tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (b) { st.tab = +b.dataset.tab; st.mode = "explore"; renderAll(); tone(); } };
$("btnExplore").onclick = () => { st.mode = "explore"; renderAll(); tone(); };
$("btnQuiz").onclick = () => { st.mode = "quiz"; renderAll(); tone(); };

$("task").onclick = e => {
 const b = e.target.closest("[data-opt]"); if (!b || st.done[st.tab]) return;
 st.answers[st.tab] = +b.dataset.opt;
 renderAll(); tone(480);
};

$("next").onclick = () => {
 if (st.mode === "explore") { st.mode = "quiz"; renderAll(); tone(); return; }
 const c = CONTEXTS[st.tab];
 if (!st.done[st.tab]) {
  if (st.answers[st.tab] == null) { feedback("Bir seçenek belirleyiniz.", true); return; }
  if (st.answers[st.tab] !== c.correct) { feedback("Modeli kullanarak yeniden hesaplayınız.", true); return; }
  st.done[st.tab] = true; tone(740, 0.12); renderAll(); return;
 }
 if (st.done.every(Boolean)) {
  $("complete").showModal();
  if (!st.finished) { st.finished = true; renderAll(); tone(880, 0.18); if (typeof sinyalYolla === "function") sinyalYolla(); }
  return;
 }
 let nxt = (st.tab + 1) % 3; while (st.done[nxt]) nxt = (nxt + 1) % 3;
 st.tab = nxt; st.mode = "explore"; renderAll(); tone();
};

$("reset").onclick = () => {
 st.coolT = 1; st.medH = 4; st.quakeExp = 2;
 renderAll(); tone();
};

$("again").onclick = () => {
 $("complete").close();
 st.tab = 0; st.mode = "explore"; st.answers = [null, null, null]; st.done = [false, false, false]; st.finished = false;
 renderAll(); $("welcome").showModal();
};

if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(wrap);
window.addEventListener("resize", resize);

let lastFrame = 0;
function loop(ts) {
 if (!document.hidden && ts - lastFrame > 32) {
  animT = ts * 0.001;
  lastFrame = ts;
  draw();
 }
 requestAnimationFrame(loop);
}

renderAll();
resize();
$("welcome").showModal();
requestAnimationFrame(loop);
if (window.MathJax?.startup?.promise) MathJax.startup.promise.then(() => { ready = true; renderAll(); });
})();
