'use strict';
(() => {
 const PI=Math.PI,TAU=2*PI,EPS=1e-12;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const nearly=(a,b)=>Math.abs(a-b)<EPS;
 const clean=n=>Math.abs(n)<EPS?0:n;
 function decimal(n,d=3){return clean(n).toLocaleString('tr-TR',{maximumFractionDigits:d,useGrouping:false});}
 function piLabel(n){
  if(Math.abs(n)<EPS)return '0';
  const q=n/PI;
  for(const den of [1,2,3,4,6,12]){
   const num=Math.round(q*den);
   if(num!==0&&Math.abs(n-num*PI/den)<8*Number.EPSILON*Math.max(1,Math.abs(n))){const g=gcd(Math.abs(num),den),a=num/g,b=den/g;return (a<0?'−':'')+(Math.abs(a)===1?'':Math.abs(a))+'π'+(b===1?'':'/'+b);}
  }
  return decimal(n,Math.abs(n)<.001?12:4);
 }
 function exact(n){
  if(n===null||!Number.isFinite(n))return 'tanımsız';
  const sign=n<0?'−':'',v=Math.abs(n);
  for(const [x,s] of [[0,'0'],[.5,'1/2'],[Math.SQRT1_2,'√2/2'],[Math.sqrt(3)/2,'√3/2'],[1,'1'],[Math.sqrt(3)/3,'√3/3'],[Math.sqrt(3),'√3']])if(Math.abs(v-x)<8*Number.EPSILON*Math.max(1,v))return (x===0?'':sign)+s;
  if(v>0&&(v<.0005||v>=100000)){
   const [mantissa,power]=n.toExponential(3).split('e');return '≈ '+mantissa.replace('.',',')+' × 10^'+Number(power);
  }
  return '≈ '+decimal(n,4);
 }
 function angleDisplay(a){const text=piLabel(a),represented=text.includes('π')?a:Number(text.replace(',','.'));return {text,approximate:Math.abs(represented-a)>8*Number.EPSILON*Math.max(1,Math.abs(a))};}
 const coordinateFormat=new Intl.NumberFormat('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});
 function coordinate(value,round){
  const formatted=exact(value);
  if(!round||!formatted.startsWith('≈ '))return formatted.replace(/^≈ /,'');
  return coordinateFormat.format(Math.abs(value)<.005?0:value).replace('-','−');
 }
 function principal(a){let r=((a%TAU)+TAU)%TAU;if(r<EPS||TAU-r<EPS)r=0;return r;}
 function value(fn,a){const s=clean(Math.sin(a)),c=clean(Math.cos(a));if(fn==='sin')return s;if(fn==='cos')return c;if(fn==='tan')return Math.abs(c)<EPS?null:s/c;return Math.abs(s)<EPS?null:c/s;}
 function derivative(fn,a){if(fn==='sin')return clean(Math.cos(a));if(fn==='cos')return clean(-Math.sin(a));return fn==='tan'?1:-1;}
 function parse(text){
  const s=String(text).toLowerCase().replace(/π/g,'pi').replace(/−/g,'-').replace(/,/g,'.').replace(/\s/g,'');
  if(!s||s.length>120)throw Error('Bir sayı veya π içeren ifade yaz.');
  const tokens=s.match(/pi|\d+(?:\.\d*)?|\.\d+|[+*/()\-]/g)||[];
  if(tokens.join('')!==s||tokens.length>60)throw Error('Yalnız sayılar, pi, +, −, × için * ve / kullanılabilir.');
  let i=0;
  const atom=()=>{const t=tokens[i++];if(t==='+')return atom();if(t==='-')return -atom();if(t==='('){const v=expr();if(tokens[i++]!==')')throw Error('Parantezleri kontrol et.');return v;}if(t==='pi')return PI;if(t&&/^(\d|\.)/.test(t))return Number(t);throw Error('Açı ifadesini kontrol et.');};
  const product=()=>{let v=atom();while(i<tokens.length){const t=tokens[i];if(t==='*'||t==='/'){i++;const b=atom();if(t==='/'&&b===0)throw Error('Sıfıra bölme tanımsızdır.');v=t==='*'?v*b:v/b;}else if(t==='pi'||t==='('){v*=atom();}else break;}return v;};
  const expr=()=>{let v=product();while(tokens[i]==='+'||tokens[i]==='-'){const t=tokens[i++],b=product();v=t==='+'?v+b:v-b;}return v;};
  const result=expr();if(i!==tokens.length||!Number.isFinite(result)||Math.abs(result)>1e6)throw Error('Sonuç sonlu ve mutlak değeri en çok 1 000 000 olmalı.');return result;
 }
 const META={
  sin:{name:'Sinüs',period:TAU,domain:'ℝ',image:'[−1, 1]',zero:'x = kπ',positive:'(2kπ, π + 2kπ)',negative:'(π + 2kπ, 2π + 2kπ)',inc:[-PI/2,PI/2],dec:[PI/2,3*PI/2],parity:'Tek: sin(−x) = −sin x',max:'1; x = π/2 + 2kπ',min:'−1; x = 3π/2 + 2kπ'},
  cos:{name:'Kosinüs',period:TAU,domain:'ℝ',image:'[−1, 1]',zero:'x = π/2 + kπ',positive:'(−π/2 + 2kπ, π/2 + 2kπ)',negative:'(π/2 + 2kπ, 3π/2 + 2kπ)',inc:[PI,TAU],dec:[0,PI],parity:'Çift: cos(−x) = cos x',max:'1; x = 2kπ',min:'−1; x = π + 2kπ'},
  tan:{name:'Tanjant',period:PI,domain:'ℝ ∖ {π/2 + kπ : k ∈ ℤ}',image:'ℝ',zero:'x = kπ',positive:'(kπ, π/2 + kπ)',negative:'(−π/2 + kπ, kπ)',inc:[-PI/2,PI/2],dec:null,parity:'Tek: tan(−x) = −tan x',max:null,min:null},
  cot:{name:'Kotanjant',period:PI,domain:'ℝ ∖ {kπ : k ∈ ℤ}',image:'ℝ',zero:'x = π/2 + kπ',positive:'(kπ, π/2 + kπ)',negative:'(π/2 + kπ, π + kπ)',inc:null,dec:[0,PI],parity:'Tek: cot(−x) = −cot x',max:null,min:null}
 };
 function domain(fn,profile){
  if(profile==='global')return {lo:-Infinity,hi:Infinity,left:false,right:false,label:META[fn].domain};
  if(profile==='book'){
   if(fn==='tan')return {lo:PI/2,hi:3*PI/2,left:false,right:false,label:'(π/2, 3π/2)'};
   if(fn==='cot')return {lo:0,hi:PI,left:false,right:false,label:'(0, π)'};
   return {lo:0,hi:TAU,left:true,right:false,label:'[0, 2π)'};
  }
  if(fn==='sin')return {lo:-PI/2,hi:PI/2,left:true,right:true,label:'[−π/2, π/2]'};
  if(fn==='cos')return {lo:0,hi:PI,left:true,right:true,label:'[0, π]'};
  if(fn==='tan')return {lo:-PI/2,hi:PI/2,left:false,right:false,label:'(−π/2, π/2)'};
  return {lo:0,hi:PI,left:false,right:false,label:'(0, π)'};
 }
 function contains(fn,a,profile){const d=domain(fn,profile);return (a>d.lo+EPS||(d.left&&nearly(a,d.lo)))&&(a<d.hi-EPS||(d.right&&nearly(a,d.hi)))&&value(fn,a)!==null;}
 function sequence(offset,step,lo,hi){const out=[];for(let k=Math.ceil((lo-offset)/step-1e-9);k<=Math.floor((hi-offset)/step+1e-9)&&out.length<120;k++)out.push(clean(offset+k*step));return out;}
 function zeros(fn,lo,hi,profile){return sequence(fn==='cos'||fn==='cot'?PI/2:0,PI,lo,hi).filter(a=>contains(fn,a,profile));}
 function poles(fn,lo,hi){return fn==='sin'||fn==='cos'?[]:sequence(fn==='tan'?PI/2:0,PI,lo,hi);}
 function interval(a,b,l=true,r=true){return (l?'[':'(')+piLabel(a)+', '+piLabel(b)+(r?']':')');}
 function monotone(fn,kind,profile,view){const meta=META[fn],base=meta[kind];if(!base)return [];const d=domain(fn,profile),lo=Math.max(view[0],d.lo),hi=Math.min(view[1],d.hi),out=[];
  for(let k=Math.floor((lo-base[1])/meta.period);k<=Math.ceil((hi-base[0])/meta.period);k++){
   const a=Math.max(base[0]+k*meta.period,lo),b=Math.min(base[1]+k*meta.period,hi);if(b-a<EPS)continue;
   out.push(interval(a,b,contains(fn,a,profile),contains(fn,b,profile)));
  }
  return out;
 }
 window.TrigMath=Object.freeze({PI,TAU,EPS,nearly,clean,decimal,piLabel,angleDisplay,exact,coordinate,principal,value,derivative,parse,META,domain,contains,sequence,zeros,poles,interval,monotone});
})();
