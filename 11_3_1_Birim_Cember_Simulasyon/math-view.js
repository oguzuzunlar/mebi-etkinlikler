'use strict';
(() => {
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ns='http://www.w3.org/1998/Math/MathML';
 function tokenise(input){
  const src=String(input).replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/⁻¹/g,'^(-1)').replace(/\*/g,'·');
  return src.match(/(?:\d+(?:[,.]\d+)?)|birim|sin|cos|tan|cot|rad|sqrt|[a-zA-Zαβπℝℤ]|[^\s]/gu)||[];
 }
 function tree(input){
  const tokens=tokenise(input);let at=0;
  function atom(){
   const t=tokens[at++];if(t===undefined)return '<mrow/>';
   if(t==='√'||t==='sqrt')return '<msqrt>'+atom()+'</msqrt>';
   if(t==='-')return '<mrow><mo>−</mo>'+atom()+'</mrow>';
   if(t==='('||t==='['||t==='{'){
    const close={'(':')','[':']','{':'}'}[t];let inner='';
    while(at<tokens.length&&tokens[at]!==close)inner+=piece();
    if(tokens[at]===close)at++;
    return '<mrow><mo stretchy="true">'+esc(t)+'</mo>'+inner+'<mo stretchy="true">'+esc(close)+'</mo></mrow>';
   }
   if(/^\d/.test(t))return '<mn>'+esc(t)+'</mn>';
   if(['sin','cos','tan','cot','rad'].includes(t))return '<mi mathvariant="normal">'+t+'</mi>';
   if(t==='birim')return '<mrow><mspace width="0.25em"/><mtext>birim</mtext></mrow>';
   if(t===',')return '<mo lspace="0.22em" rspace="0.22em">,</mo>';
   if(t===';')return '<mrow><mo>;</mo><mspace width="0.22em"/></mrow>';
   if(/^[a-zA-Zαβπℝℤ]$/u.test(t))return '<mi mathvariant="normal">'+esc(t)+'</mi>';
   return '<mo>'+esc(t==='-'?'−':t)+'</mo>';
  }
  function productAtom(){
   const first=tokens[at]==='-'?tokens[at+1]:tokens[at];
   const hasCoefficient=/^\d/.test(first??'');
   let left=atom();
   if(tokens[at]==='^'){at++;left='<msup>'+left+atom()+'</msup>';}
   // Keep a coefficient such as 3 in the numerator of 3π/2.
   if(hasCoefficient&&tokens[at]==='π'&&tokens[at+1]==='/')left='<mrow>'+left+atom()+'</mrow>';
   return left;
  }
  function piece(){let left=productAtom();if(tokens[at]==='/'){at++;left='<mfrac>'+left+productAtom()+'</mfrac>';}return left;}
  let out='';while(at<tokens.length)out+=piece();return '<mrow>'+out+'</mrow>';
 }
 function math(input,options={}){
  return '<math xmlns="'+ns+'" class="typeset-math" mathvariant="normal" aria-label="'+esc(input)+'"'+(options.display?' display="block"':'')+'>'+tree(input)+'</math>';
 }
 function isMath(s){const words=String(s).match(/[A-Za-z]{2,}/g)||[];return words.every(w=>['sin','cos','tan','cot','rad','birim'].includes(w))&&!/[çğıöşüÇĞİÖŞÜ]/u.test(s)&&/^[\s\dA-Za-zαβπℝℤ√²³⁻¹+−\-*/·×=≈<>≤≥∈∖∪:{}\[\]();,.°↦→^]+$/u.test(s)&&(/[\dαβπℝℤ√=]/u.test(s)||/^(sin|cos|tan|cot)/.test(s));}
 function inline(input){
  return String(input).split(/(<br\s*\/?\s*>)/i).map(s=>{if(/^<br/i.test(s))return '<br>';const prefix=s.match(/^(Tek|Çift):\s*(.*)$/u);if(prefix)return esc(prefix[1])+': '+math(prefix[2]);return isMath(s)?math(s):esc(s);}).join('');
 }
 function mixed(input){
  // Prose is left as text; only recognisable mathematical runs are typeset.
  if(isMath(input))return math(input);
  return esc(input).replace(/(?:[−-]?\d*π(?:\/\d+)?|√\d+(?:\/\d+)?|sin² α \+ cos² α = 1)/g,s=>math(s));
 }
 window.MathView=Object.freeze({math,inline,mixed,tree,isMath});
})();
