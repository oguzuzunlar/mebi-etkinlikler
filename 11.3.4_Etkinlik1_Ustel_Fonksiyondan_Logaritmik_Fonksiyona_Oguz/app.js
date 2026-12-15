"use strict";
(() => {
const $=id=>document.getElementById(id);
const paths={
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
 close:"M5 5l14 14M19 5 5 19",check:"M4 12l5 5L20 6",mirror:"M12 2v20M8 5 2 16h6ZM16 5l6 11h-6Z"
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
function tool(el,k,label) {
 el.innerHTML=icon(k);el.title=label;
 if(label)el.setAttribute("aria-label",label);
}
document.querySelectorAll("[data-icon]").forEach(e=>tool(e,e.dataset.icon,e.getAttribute("aria-label")||""));
document.querySelectorAll("aside .heading").forEach(e=>e.insertAdjacentHTML("beforeend",'<button class="back" data-to="stage">Grafiğe Dön</button>'));
const mq=matchMedia("(max-width:700px)");
const jump=id=>$(id).scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
document.querySelectorAll("[data-to]").forEach(e=>e.onclick=()=>jump(e.dataset.to));
let sound=true,audio;
function tone(hz=530,length=.065) {
 if(!sound)return;
 try {
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==="suspended")audio.resume();
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
  o.frequency.value=hz;g.gain.value=.04;g.gain.exponentialRampToValueAtTime(.0001,t+length);
  o.connect(g).connect(audio.destination);o.start();o.stop(t+length);
 }catch{}
}
$("sound").onclick=()=>{sound=!sound;tool($("sound"),sound?"sound":"mute",sound?"Sesi kapat":"Sesi aç");tone();};
document.querySelectorAll(".theme").forEach(btn=>btn.onclick=()=>{
 const dark=document.documentElement.dataset.theme==="light";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.querySelectorAll(".theme").forEach(e=>tool(e,dark?"sun":"moon",dark?"Açık temaya geç":"Koyu temaya geç"));
});
$("full").hidden=!document.fullscreenEnabled;
$("full").onclick=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen());}catch{$("full").hidden=true;}};
document.addEventListener("fullscreenchange",()=>tool($("full"),document.fullscreenElement?"exit":"full",document.fullscreenElement?"Tam ekrandan çık":"Tam ekran"));
for(const side of ["L","R"]){
 $("fold"+side).onclick=()=>{document.body.classList.add("no"+side);$("open"+side).focus();};
 $("open"+side).onclick=()=>{document.body.classList.remove("no"+side);$("fold"+side).focus();};
}
$("help").onclick=()=>$("manual").showModal();
document.querySelectorAll("[data-close]").forEach(el=>el.onclick=()=>el.closest("dialog").close());
$("start").onclick=()=>{$("welcome").close();tone();};
const mathCache=new Map();
let ready=false;
function math(tex,plain=tex) {
 if(!ready)return plain;
 if(!mathCache.has(tex)){
  const svg=MathJax.tex2svg("\\mathrm{"+tex+"}",{display:false}).querySelector("svg");
  svg.setAttribute("aria-hidden","true");mathCache.set(tex,svg.outerHTML);
 }
 return `<span class="math" role="img" aria-label="${plain}">${mathCache.get(tex)}</span>`;
}
const bases=[1/3,.5,2,3,5,Math.E,10];
const baseTex=i=>i<2?`\\frac{1}{${3-i}}`:i===5?"e":String(bases[i]);
const baseText=i=>["1/3","1/2","2","3","5","e","10"][i];
let s,step,done,answers,tables,real,finished;
const names=["Değer tablosu","Simetri","Ters fonksiyon","Artanlık ve azalanlık"];
const plot=createPlot($("graph"),move);
const fmt=n=>String(Number(n.toFixed(Math.abs(n)<.01?4:2))).replace(".",",").replace("-","−");
function coords(x,y) {
 const a=fmt(x),b=fmt(y);
 const exact=(v,t)=>Math.abs(v-Number(t.replace(",",".").replace("−","-")))<1e-10;
 return (exact(x,a)&&exact(y,b)?"":"≈ ")+`(${a}${a.includes(",")||b.includes(",")?"; ":", "}${b})`;
}
function readings() {
 const y=s.a**s.x;
 $("slide").value=s.x;
 $("abscissa").textContent=fmt(s.x);
 $("minus").disabled=s.x<=s.min;$("plus").disabled=s.x>=s.max;
 $("readA").textContent="A "+coords(s.x,y);
 $("readB").hidden=!s.mirror;
 $("readB").textContent="B "+coords(y,s.x);
 $("graph").setAttribute("aria-label",`Üstel fonksiyonun grafiği, A ${coords(s.x,y)}${s.mirror?", simetriği B "+coords(y,s.x):""}`);
}
function move(v,auto=true) {
 s.x=Math.max(s.min,Math.min(s.max,Math.round(v*100)/100));
 if(s.mirror&&s.trace){s.lo=Math.min(s.lo,s.x);s.hi=Math.max(s.hi,s.x);}
 readings();plot.update(s,false,auto);
}
function base(i,initial=false) {
 s.i=i;s.a=bases[i];
 const end=Math.min(3,Math.floor(100*Math.log(10)/Math.abs(Math.log(s.a))+1e-9)/100);
 s.min=s.a<1?-end:-3;s.max=s.a>1?end:3;
 $("slide").min=s.min;$("slide").max=s.max;
 s.x=Math.max(s.min,Math.min(s.max,s.x));
 s.lo=s.hi=s.x;
 controls();plot.home();
 if(!initial){renderTask();tone();}
}
function controls(animate=false) {
 const a=baseTex(s.i),plain=baseText(s.i);
 $("bases").innerHTML=bases.map((_,i)=>`<button data-base="${i}" aria-label="Taban ${baseText(i)}" aria-pressed="${s.i===i}">${math(baseTex(i),baseText(i))}</button>`).join("");
 const g=math(`g(x)=${s.i<2?"\\left("+a+"\\right)":a}^{x}`,`g(x) = (${plain})^x`);
 const f=s.i===5?math("\\ln x","ln x"):math(`\\log_{${a}}x`,"log"+plain+" x");
 const pair=s.mirror?(real||(step===1&&!done[1])?"Simetrik grafik":math("f(x)=")+f):"";
 $("legend").innerHTML=`<span class="green">${g}</span><span class="blue">${math("y=x")}</span>${pair?'<span class="red">'+pair+'</span>':""}`;
 $("sets").innerHTML=`<b>Üstel referans fonksiyon</b><div class="green">g ∶ ℝ → ${real?"ℝ":"ℝ⁺"}</div>`+
 (real?'<div>Görüntü kümesi ℝ⁺</div>':s.mirror&&(step!==1||done[1])?`<b>${s.i===5?"Doğal logaritmik":"Logaritmik"} referans fonksiyon</b><div class="red">f = g⁻¹ ∶ ℝ⁺ → ℝ</div>`:"");
 $("reflect").innerHTML=icon("mirror")+(s.mirror?"Simetriğini Gizle":"Simetriğini Göster");
 $("reflect").setAttribute("aria-pressed",s.mirror);
 $("curve").checked=s.full;$("trace").checked=s.mirror&&s.trace&&!s.full;$("guide").checked=s.guides;
 $("trace").disabled=s.full;
 $("instruction").textContent=!s.mirror?"A noktasını sürükleyiniz veya simetriğini gösteriniz.":s.full?"A ve B noktalarının koordinatlarını karşılaştırınız.":s.trace?"A noktasını sürükleyerek B noktasının izini inceleyiniz.":"A noktasını sürükleyerek B noktasının hareketini inceleyiniz.";
 readings();plot.update(s,animate);
}
function resetGraph(){
 s={x:2,mirror:false,trace:true,full:false,guides:true};
 real=false;base(2,true);
}
$("reset").onclick=()=>{resetGraph();renderTask();tone();};
$("bases").onclick=e=>{
 const b=e.target.closest("[data-base]");if(!b)return;
 base(+b.dataset.base);$("bases").children[s.i].focus({preventScroll:true});
};
$("slide").oninput=e=>move(+e.target.value);
$("slide").onchange=()=>tone(470);
$("minus").onclick=()=>{move(s.x-.25);tone(420);};
$("plus").onclick=()=>{move(s.x+.25);tone(560);};
$("reflect").onclick=()=>{
 s.mirror=!s.mirror;
 if(!s.mirror)s.full=false;
 if(s.mirror){s.trace=true;s.lo=s.hi=s.x;}
 controls(s.mirror);tone(680);
};
$("curve").onchange=e=>{
 s.full=e.target.checked;
 if(s.full){s.mirror=true;}
 controls();
};
$("trace").onchange=e=>{
 s.trace=e.target.checked;
 if(s.trace){s.mirror=true;s.lo=s.hi=s.x;}
 controls();
};
$("guide").onchange=e=>{s.guides=e.target.checked;controls();};

// Tablo her taban için ayrı saklanır. Seçenekler sayı veya sıralı ikili olarak sunulur.
const holes=[[-1,true],[2,false],[2,true],[3,true]];
// Her boşluk için 3 seçenek: [powIdx, swapFlag] (pair=true iken swapFlag=true -> (x, y) çeldiricisi)
const choices=[
 [[1,false],[-1,true],[-1,false]],
 [[1,false],[0,false],[2,false]],
 [[2,false],[2,true],[1,false]],
 [[2,false],[3,true],[3,false]]
];
function powerTex(n){
 if(n===0)return "1";
 if(s.i===5)return n===1?"e":`e^{${n}}`;
 const d=Math.round(s.a**Math.abs(n)),k=Math.round((1/s.a)**Math.abs(n));
 const value=s.i<2?k:d;
 return (s.i<2)===(n>0)?`\\frac{1}{${value}}`:String(value);
}
function displayChoice(n,pair,choice){
 const [k,swapped]=Array.isArray(choice)?choice:[choice,false];
 const val=powerTex(k),num=String(n).replace("-","−"),numTex=String(n);
 const plain=val.replace(/\\frac\{1\}\{(\d+)\}/g,"1/$1").replace(/[{}]/g,"");
 if(!pair)return math(val,plain);
 const order=swapped?[numTex,val]:[val,numTex];
 const plainOrder=swapped?[num,plain]:[plain,num];
 return math(`\\left(${order.join(",")}\\right)`,"("+plainOrder.join(", ")+")");
}
function tableTask(){
 const t=tables[s.i];
 const cell=(n,pair)=>{
  const i=holes.findIndex(h=>h[0]===n&&h[1]===pair);
  if(i<0||done[0])return displayChoice(n,pair,[n,false]);
  const cIdx=t.fill[i];
  return `<button class="${t.slot===i?"active":""}" data-hole="${i}" aria-label="x eşittir ${n}, ${pair?"y ve x sıralı ikilisi":"y değeri"}">${cIdx==null?"?":displayChoice(n,pair,choices[i][cIdx])}</button>`;
 };
 const rows=[-1,0,1,2,3].map(n=>`<tr><td>${fmt(n)}</td><td>${cell(n,false)}</td><td>${cell(n,true)}</td></tr>`).join("");
 let menu="";
 if(!done[0]){
  const [n,pair]=holes[t.slot];
  menu=`<div class="choiceArea"><b>x = ${fmt(n)} için ${pair?"(y, x)":"y"}</b><div class="options">${choices[t.slot].map((ch,idx)=>`<button data-value="${idx}" aria-pressed="${t.fill[t.slot]===idx}">${displayChoice(n,pair,ch)}</button>`).join("")}</div></div>`;
 }
 return `<p>${math("y=g(x)")} için tabloyu doldurunuz. Son sütunda bağımlı ve bağımsız değişkenlerin yerlerini değiştiriniz.</p>
 <table aria-label="Taban ${baseText(s.i)} için değer tablosu"><thead><tr><th>x</th><th>y</th><th>(y, x)</th></tr></thead><tbody>${rows}</tbody></table>${menu}`;
}
const keys=[[],[1,2],[1,0],[1,0,1]];
function ask(i,title,opts,vertical=false) {
 return `<div class="answerGroup"><b>${title}</b><div class="options ${vertical?"vertical":""}">${opts.map((o,j)=>`<button data-q="${i}" data-choice="${j}" aria-pressed="${answers[step][i]===j}" ${done[step]?"disabled":""}>${o}</button>`).join("")}</div></div>`;
}
function taskHTML(){
 switch(step){
 case 0:return tableTask();
 case 1:return `<p>A noktasını sürükleyiniz. Bu noktanın ${math("y=x")} doğrusuna göre simetriği olan B noktasının izini inceleyiniz.</p>`+
 ask(0,"A(x, y) noktasına karşılık gelen B noktasının koordinatları nedir?",["(x, y)","(y, x)","(−x, −y)"])+
 ask(1,"B noktasının izi hangi fonksiyonun grafiği üzerindedir?",[math("f(x)=a^x","f(x) = a^x"),math("f(x)=x"),math("f(x)=\\log_a x","f(x) = loga x")],true);
 case 2:return `<p>${math("g(x)=a^x","g(x) = a^x")} üstel referans fonksiyonunun görüntü kümesi <b>ℝ⁺</b> olduğundan, tersinin tanımlı olabilmesi için fonksiyonun bire bir ve örten olması gerekir.</p>`+
 ask(0,"g hangi değer kümesi için örtendir?",["ℝ","ℝ⁺"])+
 ask(1,"Bu durumda g⁻¹ için hangi gösterim doğrudur?",["g⁻¹ ∶ ℝ⁺ → ℝ","g⁻¹ ∶ ℝ → ℝ⁺","g⁻¹ ∶ ℝ → ℝ"],true);
 case 3:return `<p>Tabanı değiştirerek ${math("f(x)=\\log_a x","f(x) = loga x")} fonksiyonunun grafiğini inceleyiniz.</p>`+
 ask(0,"0 < a < 1 için f fonksiyonu",["Artandır.","Azalandır."])+
 ask(1,"a > 1 için f fonksiyonu",["Artandır.","Azalandır."])+
 ask(2,"Doğal logaritmik referans fonksiyon aşağıdakilerden hangisidir?",[math("f(x)=\\log_{10}x","f(x) = log10 x"),math("f(x)=\\ln x","f(x) = ln x"),math("f(x)=e^x","f(x) = e^x")],true);
 }
}
const messages=[
 "Tabloyu doğru tamamladınız.",
 "Doğru. A ve B noktalarının apsisleri ile ordinatları yer değiştirir.",
 "Doğru. g ∶ ℝ → ℝ⁺ birebir ve örtendir.",
 "Doğru. Fonksiyon ve tersi, a > 1 için artan, 0 < a < 1 için azalandır."
];
function feedback(msg,bad=false) {
 $("response").textContent=msg;$("response").hidden=!msg;$("response").classList.toggle("error",bad);
 if(msg&&bad)tone(240,.11);
}
const guides=[
 "<b>1. Adım:</b> Tablodaki kesikli boşluklara dokunup alttan uygun değeri seçiniz, ardından <b>Kontrol Ediniz</b> düğmesine basınız.",
 "<b>2. Adım:</b> Grafikteki <b>A</b> noktasını sürükleyip <b>B</b> noktasının izini inceleyiniz ve soruları yanıtlayınız.",
 "<b>3. Adım:</b> Görüntü kümesi bilgisini kullanarak ters fonksiyonun tanım ve değer kümesi sorularını yanıtlayınız.",
 "<b>4. Adım:</b> Sağ panelden farklı tabanlar seçip logaritmik fonksiyonun artanlık ve azalanlığını belirleyiniz."
];
function renderTask(){
 $("steps").innerHTML=names.map((name,i)=>`<button class="${done[i]?"finished":""}" aria-label="${i+1}. adım, ${name}${done[i]?", tamamlandı":""}" aria-current="${step===i?"step":"false"}" data-step="${i}">${i+1}${done[i]?icon("check"):""}</button>`).join("");
 if($("stepGuide"))$("stepGuide").innerHTML=guides[step];
 $("task").innerHTML=`<h3>${names[step]}</h3>`+taskHTML();
 const n=done.filter(Boolean).length;
 $("count").textContent=`${n} / 4 adım`;
 document.querySelector("progress").value=n;
 $("next").textContent=n===4?(finished?"Sonucu Göster":"Etkinliği Tamamla"):done[step]?"Sonraki Adım":"Kontrol Ediniz";
 feedback(done[step]?messages[step]:"");
}
function go(i) {
 step=i;real=false;
 if(step===2){s.mirror=true;s.full=true;}
 if(step===3){s.mirror=true;s.full=true;}
 if(step===1){s.mirror=true;s.full=false;s.trace=true;s.lo=s.hi=s.x;}
 controls(step===1);
 renderTask();$("activity").scrollTop=0;tone();
 if(mq.matches)jump(step===1?"stage":"questions");
}
$("steps").onclick=e=>{
 const btn=e.target.closest("[data-step]");
 if(btn&&+btn.dataset.step!==step)go(+btn.dataset.step);
};
$("task").onclick=e=>{
 const btn=e.target.closest("button");if(!btn)return;
 const d=btn.dataset,t=tables[s.i];
 if(d.set!=null){real=d.set==="R";controls();}
 if(d.hole!=null)t.slot=+d.hole;
 if(d.value!=null){
  t.fill[t.slot]=+d.value;
  const next=holes.findIndex((_,i)=>t.fill[i]==null);
  if(next>=0)t.slot=next;
 }
 if(d.q!=null)answers[step][+d.q]=+d.choice;
 renderTask();tone(480);
};
function check(){
 let error="";
 if(step===0){
  const t=tables[s.i],i=holes.findIndex(([n],idx)=>{
   const cIdx=t.fill[idx];
   if(cIdx==null)return true;
   const [k,swapped]=choices[idx][cIdx];
   return swapped||k!==n;
  });
  if(i>=0){
   t.slot=i;renderTask();
   error=t.fill[i]==null?"Boş hücreleri tamamlayınız.":`x = ${fmt(holes[i][0])} için seçiminizi yeniden inceleyiniz.`;
  }
 }else{
  if(keys[step].some((k,i)=>answers[step][i]==null))error="Her soru için bir seçenek belirleyiniz.";
  else if(keys[step].some((k,i)=>answers[step][i]!==k))
   error=["","A ve B noktalarının koordinatlarını karşılaştırarak yeniden deneyiniz.","Değer ve görüntü kümelerini karşılaştırınız.","Farklı tabanlar seçerek grafikleri yeniden inceleyiniz."][step];
 }
 if(error){feedback(error,true);$("activity").scrollTop=$("activity").scrollHeight;return;}
 done[step]=true;
 if(step===1){s.mirror=true;s.full=true;controls();}
 renderTask();tone(710,.14);
 $("activity").scrollTop=$("activity").scrollHeight;
}
$("next").onclick=()=>{
 if(!done[step]){check();return;}
 if(done.every(Boolean)){
  $("complete").showModal();
  if(!finished){finished=true;renderTask();tone(880,.21);if(typeof sinyalYolla==="function")sinyalYolla();}
  return;
 }
 let i=(step+1)%4;while(done[i])i=(i+1)%4;go(i);
};
function start(){
 step=0;done=names.map(()=>false);answers=names.map(()=>[]);
 tables=bases.map(()=>({slot:0,fill:[]}));
 finished=false;resetGraph();renderTask();
}
$("again").onclick=()=>{
 $("complete").close();document.body.classList.remove("noL","noR");
 start();document.querySelectorAll(".scroll").forEach(el=>el.scrollTop=0);window.scrollTo(0,0);$("welcome").showModal();
};
start();$("welcome").showModal();
if(window.MathJax?.startup?.promise)MathJax.startup.promise.then(()=>{ready=true;controls();renderTask();});
})();
