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

// Sabit Karbon-14 parçacık konumları (deterministik)
const PARTICLES = Array.from({ length: 32 }, (_, i) => ({
 rx: 0.14 + ((i * 37) % 72) / 100,
 ry: 0.22 + ((i * 53) % 56) / 100
}));

const CONTEXTS = [
 {
  id:0, short:"1. Soğuma", title:"Bir Cismin Soğuması",
  modelTex:"f(t)=20+80\\left(\\frac{1}{2}\\right)^{t}",
  modelPlain:"f(t) = 20 + 80·(1/2)^t",
  exploreHint:"Zamanı veya sıcaklığı değiştirerek soğuma grafiğini inceleyiniz.",
  question:"Başlangıç sıcaklığı 100 °C, ortam sıcaklığı 20 °C olan cismin sıcaklığının 30 °C'a düşmesi için kaç dakika geçmelidir?",
  opts:["2 dk.", "3 dk.", "4 dk.", "5 dk."],
  correct:1,
  okMsg:"Doğru. 20 + 80·(1/2)³ = 30 olduğundan 3 dakika geçmelidir."
 },
 {
  id:1, short:"2. Fosil Yaşı", title:"Fosillerin Yaşının Belirlenmesi",
  modelTex:"A(t)=A_{0}\\cdot 2^{-\\frac{t}{5730}}",
  modelPlain:"A(t) = A0·2^(-t/5730)",
  exploreHint:"Fosilin yaşını veya kalan Karbon-14 oranını değiştirerek inceleyiniz.",
  question:`Bir fosilde kalan Karbon-14 miktarının başlangıç miktarına oranı ${"FRAC18"} olduğuna göre fosil yaklaşık kaç yıllıktır?`,
  opts:["5 730", "11 460", "17 190", "22 920"],
  correct:2,
  okMsg:"Doğru. 1/8 = (1/2)³ olduğundan t = 3 · 5730 = 17 190 yıldır."
 },
 {
  id:2, short:"3. Ses Düzeyi", title:"Ses Düzeyinin Belirlenmesi",
  modelTex:"L=10\\cdot\\log_{10}\\left(\\frac{I}{10^{-12}}\\right)",
  modelPlain:"L = 10·log10(I / 10^-12)",
  exploreHint:"Ses şiddeti I ile ses düzeyi L arasındaki ilişkiyi iki yönlü inceleyiniz.",
  question:"Bir spor salonunda ses düzeyi 80 dB ölçüldüğüne göre ses şiddeti kaç watt/m² olur?",
  opts:["10⁻⁶", "10⁻⁵", "10⁻⁴", "10⁻³"],
  correct:2,
  okMsg:"Doğru. 80 = 10·log₁₀(I / 10⁻¹²) eşitliğinden I = 10⁻⁴ watt/m² bulunur."
 }
];

const st = {
 tab:0, mode:"explore", // "explore" | "quiz"
 coolT:1, // dk (0..5)
 fossilAge:5730, // yıl (0..22920)
 soundExp:-6, // I = 10^soundExp (-12..0)
 answers:[null, null, null],
 done:[false, false, false],
 finished:false
};

const canvas = $("sceneCanvas"), ctx = canvas.getContext("2d"), wrap = $("visualWrap");
let W = 640, H = 400;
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

 const padL = 44, padR = 16, padT = 20, padB = 34;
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
  ctx.fillStyle = c.f; ctx.strokeStyle = c.paper; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
 }
 ctx.restore();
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
 const vw = split ? Math.round(W * 0.42) - pad : W - pad * 2;
 const vh = split ? H - pad * 2 : Math.round(H * 0.44) - pad;
 const gx = split ? vx + vw + pad : pad;
 const gy = split ? pad : vy + vh + pad;
 const gw = split ? W - gx - pad : W - pad * 2;
 const gh = split ? H - pad * 2 : H - gy - pad;

 // Sol / Üst bağlam görseli kartı
 ctx.save();
 ctx.fillStyle = c.paper; ctx.strokeStyle = c.border; ctx.lineWidth = 1;
 ctx.beginPath(); ctx.roundRect(vx, vy, vw, vh, 10); ctx.fill(); ctx.stroke();

 if (st.tab === 0) {
  // A. Cismin Soğuması
  const T = 20 + 80 * Math.pow(0.5, st.coolT);
  const ratio = (T - 20) / 80;
  // Sıcak cisim
  const bx = vx + vw * 0.32, by = vy + vh * 0.56, br = Math.min(vw, vh) * 0.22;
  const rCol = Math.round(55 + 185 * ratio), bCol = Math.round(210 - 150 * ratio);
  ctx.fillStyle = `rgb(${rCol}, 90, ${bCol})`;
  ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.font = "700 13px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
  ctx.fillText(st.mode === "explore" ? `${fmt(T)} °C` : "? °C", bx, by + 5);

  // Termometre
  const tx = vx + vw * 0.74, ty = vy + vh * 0.16, th = vh * 0.64;
  ctx.fillStyle = c.bg; ctx.strokeStyle = c.axis; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(tx - 8, ty, 16, th, 8); ctx.fill(); ctx.stroke();
  const fillH = st.mode === "explore" ? th * Math.max(0.08, (T - 15) / 90) : th * 0.5;
  ctx.fillStyle = c.f;
  ctx.beginPath(); ctx.roundRect(tx - 5, ty + th - fillH, 10, fillH, 5); ctx.fill();
  ctx.beginPath(); ctx.arc(tx, ty + th + 6, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = c.muted; ctx.font = "600 11px 'Segoe UI', sans-serif";
  ctx.fillText("Ortam: 20 °C", vx + vw * 0.5, vy + vh - 12);

  drawPlotArea(gx, gy, gw, gh, "Zaman (dk.)", "Sıcaklık (°C)", 0, 5, 0, 105, t => 20 + 80 * Math.pow(0.5, t), st.coolT, T, c);
 } else if (st.tab === 1) {
  // B. Fosil Yaşı (Karbon-14 parçacıkları)
  const frac = Math.pow(2, -st.fossilAge / 5730);
  const activeN = st.mode === "explore" ? Math.max(1, Math.round(PARTICLES.length * frac)) : 16;
  const fx = vx + 16, fy = vy + 24, fw = vw - 32, fh = vh - 58;
  ctx.fillStyle = c.bg; ctx.strokeStyle = c.border; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 14); ctx.fill(); ctx.stroke();
  PARTICLES.forEach((p, idx) => {
   ctx.fillStyle = idx < activeN ? c.teal : c.border;
   ctx.beginPath(); ctx.arc(fx + p.rx * fw, fy + p.ry * fh, 5.5, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = c.ink; ctx.font = "700 12px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
  ctx.fillText(st.mode === "explore" ? `Kalan Karbon-14: %${fmt(frac * 100)}` : "Soru modunda ölçüm gizli", vx + vw / 2, vy + vh - 14);

  drawPlotArea(gx, gy, gw, gh, "Yaş (bin yıl)", "Kalan Oran (A/A₀)", 0, 24, 0, 1.05, t => Math.pow(2, -(t * 1000) / 5730), st.fossilAge / 1000, frac, c);
 } else {
  // C. Ses Düzeyi (Spor Salonu / Dalgalar + Dijital dB)
  const L = 10 * (st.soundExp + 12);
  const cx0 = vx + vw * 0.34, cy0 = vy + vh * 0.52;
  ctx.fillStyle = c.axis;
  ctx.beginPath(); ctx.roundRect(cx0 - 24, cy0 - 16, 18, 32, 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx0 - 6, cy0 - 16); ctx.lineTo(cx0 + 12, cy0 - 28); ctx.lineTo(cx0 + 12, cy0 + 28); ctx.lineTo(cx0 - 6, cy0 + 16); ctx.closePath(); ctx.fill();
  const waves = st.mode === "explore" ? Math.max(1, Math.round(L / 25)) : 3;
  ctx.strokeStyle = c.teal; ctx.lineWidth = 2.4;
  for (let i = 1; i <= waves; i++) {
   ctx.beginPath(); ctx.arc(cx0 + 14, cy0, 12 + i * 13, -0.7, 0.7); ctx.stroke();
  }
  ctx.fillStyle = c.ink; ctx.font = "800 18px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
  ctx.fillText(st.mode === "explore" ? `${L} dB` : "? dB", vx + vw * 0.5, vy + vh - 16);

  drawPlotArea(gx, gy, gw, gh, "log₁₀(I)", "Ses Düzeyi L (dB)", -12, 0, 0, 125, e => 10 * (e + 12), st.soundExp, L, c);
 }
 ctx.restore();
}

let lastCtrlKey = "";
function syncControls() {
 if (st.mode === "quiz") return;
 if (st.tab === 0) {
  const T = 20 + 80 * Math.pow(0.5, st.coolT);
  const slT = $("slCoolT"), slTemp = $("slCoolTemp");
  if (slT && document.activeElement !== slT) slT.value = st.coolT;
  if (slTemp && document.activeElement !== slTemp) slTemp.value = T.toFixed(1);
  if ($("outCoolT")) $("outCoolT").textContent = `${fmt(st.coolT)} dk.`;
  if ($("outCoolTemp")) $("outCoolTemp").textContent = `${fmt(T)} °C`;
  if ($("rdCoolT")) $("rdCoolT").textContent = `${fmt(st.coolT)} dk.`;
  if ($("rdCoolTemp")) $("rdCoolTemp").textContent = `${fmt(T)} °C`;
 } else if (st.tab === 1) {
  const frac = Math.pow(2, -st.fossilAge / 5730);
  const slA = $("slAge");
  if (slA && document.activeElement !== slA) slA.value = st.fossilAge;
  if ($("outAge")) $("outAge").textContent = `${Math.round(st.fossilAge)} yıl`;
  if ($("rdAge")) $("rdAge").textContent = `${Math.round(st.fossilAge)} yıl`;
  if ($("rdFrac")) $("rdFrac").textContent = `%${fmt(frac * 100)}`;
  $("controlsHost").querySelectorAll("[data-age]").forEach(b => b.setAttribute("aria-pressed", Math.abs(st.fossilAge - (+b.dataset.age)) < 10));
 } else {
  const L = 10 * (st.soundExp + 12);
  const slD = $("slDb");
  if (slD && document.activeElement !== slD) slD.value = L;
  if ($("outDb")) $("outDb").textContent = `${L} dB`;
  if ($("rdI")) $("rdI").innerHTML = `10<sup>${fmt(st.soundExp)}</sup> watt/m²`;
  if ($("rdL")) $("rdL").textContent = `${L} dB`;
  $("controlsHost").querySelectorAll("[data-exp]").forEach(b => b.setAttribute("aria-pressed", st.soundExp === +b.dataset.exp));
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
     <input id="slCoolTemp" type="range" min="22.5" max="100" step="0.5" value="60">
    </div>
   </section>
   <div class="readout-card">
    <div class="readout-row"><span>Geçen süre</span><strong id="rdCoolT"></strong></div>
    <div class="readout-row"><span>Cismin sıcaklığı</span><strong id="rdCoolTemp"></strong></div>
   </div>
   <table><thead><tr><th>t (dk.)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
   <tbody><tr><td><b>°C</b></td><td>100</td><td>60</td><td>40</td><td>30</td><td>25</td></tr></tbody></table>`;
  $("slCoolT").oninput = e => { st.coolT = +e.target.value; syncControls(); draw(); };
  $("slCoolTemp").oninput = e => {
   const tv = +e.target.value;
   st.coolT = Math.max(0, Math.min(5, Math.log((tv - 20) / 80) / Math.log(0.5)));
   syncControls(); draw();
  };
 } else if (st.tab === 1) {
  const ratios = [[0, "1"], [5730, math("\\frac{1}{2}", "1/2")], [11460, math("\\frac{1}{4}", "1/4")], [17190, math("\\frac{1}{8}", "1/8")], [22920, math("\\frac{1}{16}", "1/16")]];
  host.innerHTML = `
   <section>
    <div class="slider-item">
     <div class="row"><label for="slAge">Fosilin yaşı t (yıl)</label><output id="outAge"></output></div>
     <input id="slAge" type="range" min="0" max="22920" step="573" value="${st.fossilAge}">
    </div>
    <h3>Kalan Karbon-14 oranı</h3>
    <div class="chip-grid">${ratios.map(([age, lbl]) => `<button data-age="${age}">${lbl}</button>`).join("")}</div>
   </section>
   <div class="readout-card">
    <div class="readout-row"><span>Fosilin yaşı</span><strong id="rdAge"></strong></div>
    <div class="readout-row"><span>Kalan oran</span><strong id="rdFrac"></strong></div>
   </div>`;
  $("slAge").oninput = e => { st.fossilAge = +e.target.value; syncControls(); draw(); };
  host.querySelectorAll("[data-age]").forEach(b => b.onclick = () => { st.fossilAge = +b.dataset.age; syncControls(); draw(); tone(); });
 } else {
  const exps = [-12, -10, -8, -6, -4, -2];
  host.innerHTML = `
   <section>
    <h3>Ses şiddeti I (watt/m²)</h3>
    <div class="chip-grid">${exps.map(e => `<button data-exp="${e}"><span>10<sup>${fmt(e)}</sup></span></button>`).join("")}</div>
    <div class="slider-item" style="margin-top:4px">
     <div class="row"><label for="slDb">Ses düzeyi L (dB)</label><output id="outDb"></output></div>
     <input id="slDb" type="range" min="0" max="120" step="10" value="60">
    </div>
   </section>
   <div class="readout-card">
    <div class="readout-row"><span>Ses şiddeti I</span><strong id="rdI"></strong></div>
    <div class="readout-row"><span>Ses düzeyi L</span><strong id="rdL"></strong></div>
   </div>`;
  $("slDb").oninput = e => { st.soundExp = (+e.target.value) / 10 - 12; syncControls(); draw(); };
  host.querySelectorAll("[data-exp]").forEach(b => b.onclick = () => { st.soundExp = +b.dataset.exp; syncControls(); draw(); tone(); });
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
  const qHtml = c.question.replace("FRAC18", math("\\frac{1}{8}", "1/8"));
  $("task").innerHTML = `<h3>${c.title}</h3><p>${qHtml}</p><div class="options">${c.opts.map((o, j) => `<button data-opt="${j}" aria-pressed="${st.answers[st.tab] === j}" ${st.done[st.tab] ? "disabled" : ""}>${o}</button>`).join("")}</div>`;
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
 st.coolT = 1; st.fossilAge = 5730; st.soundExp = -6;
 renderAll(); tone();
};

$("again").onclick = () => {
 $("complete").close();
 st.tab = 0; st.mode = "explore"; st.answers = [null, null, null]; st.done = [false, false, false]; st.finished = false;
 renderAll(); $("welcome").showModal();
};

if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(wrap);
window.addEventListener("resize", resize);

renderAll();
resize();
$("welcome").showModal();
if (window.MathJax?.startup?.promise) MathJax.startup.promise.then(() => { ready = true; renderAll(); });
})();
