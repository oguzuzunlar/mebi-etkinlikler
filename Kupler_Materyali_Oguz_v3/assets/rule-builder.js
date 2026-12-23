/* Touch/keyboard formula construction; no complete rule is supplied initially. */
const RuleBuilder=(()=>{
 function complete(values){return values.length===3&&values.every(v=>v!=='');}
 function correct(config,values){return complete(values)&&values.every((v,i)=>String(v)===String(config.correct[i]));}
 function expression(config,values){
  const [first,factor,offset]=values.map(v=>v===''?'□':v);
  return config.kind==='arithmetic'?`aₙ = ${first} + ${factor} × (n − ${offset})`:`Aₙ = ${first} × (${factor})^(n − ${offset})`;
 }
 function mount(host,{config,draft,disabled,onChange,onSubmit}){
  host.replaceChildren();host.hidden=false;
  const help=document.createElement('p');help.textContent='Kuralı oluşturmak için her alandaki değeri seçiniz. Ardından oluşturduğunuz kuralı karşılaştırınız.';host.append(help);
  const fields=config.kind==='arithmetic'?[['İlk ayrıt',config.first],['Ortak fark',config.factor],['n’den çıkarılacak sayı',config.offset]]:[['İlk yüz alanı',config.first],['Ortak alan oranı',config.factor],['n’den çıkarılacak sayı',config.offset]];
  const values=[...draft],selects=[];
  const preview=document.createElement('output');preview.id='rule-preview';preview.className='rule-preview';preview.setAttribute('aria-live','polite');
  const button=document.createElement('button');button.type='button';button.id='rule-submit';button.textContent='Oluşturduğunuz Kuralı Karşılaştırınız';
  const update=()=>{
   preview.replaceChildren();
   const ns='http://www.w3.org/1998/Math/MathML',node=(tag,text)=>{const el=document.createElementNS(ns,tag);if(text!==undefined)el.textContent=text;if(tag==='mi')el.setAttribute('mathvariant','normal');return el;};
   const number=value=>node(value===''?'mo':'mn',value===''?'□':value),row=(...children)=>{const el=node('mrow');el.append(...children);return el;};
   const math=node('math');math.setAttribute('mathvariant','normal');math.setAttribute('aria-label',expression(config,values));
   const term=node('msub');term.append(node('mi',config.kind==='arithmetic'?'a':'A'),node('mi','n'));
   const exponent=row(node('mi','n'),node('mo','−'),number(values[2]));
   let formula;
   if(config.kind==='arithmetic')formula=row(term,node('mo','='),number(values[0]),node('mo','+'),number(values[1]),node('mo','×'),node('mo','('),exponent,node('mo',')'));
   else{
    let ratio=number(values[1]);if(values[1].includes('/')){ratio=node('mfrac');ratio.append(...values[1].split('/').map(v=>node('mn',v)));}
    const power=node('msup');power.append(row(node('mo','('),ratio,node('mo',')')),exponent);
    formula=row(term,node('mo','='),number(values[0]),node('mo','×'),power);
   }
   math.append(formula);preview.append(math);button.disabled=disabled||!complete(values);
  };
  fields.forEach(([title,options],i)=>{
   const label=document.createElement('label');label.textContent=title;
   const select=document.createElement('select');select.id=`rule-part-${i}`;select.disabled=disabled;
   const empty=document.createElement('option');empty.value='';empty.textContent='Seçiniz';select.append(empty);
   options.forEach(value=>{const option=document.createElement('option');option.value=String(value);option.textContent=String(value);select.append(option);});
   select.value=String(values[i]);select.addEventListener('change',()=>{values[i]=select.value;onChange([...values]);update();});
   label.htmlFor=select.id;label.append(select);host.append(label);selects.push(select);
  });
  button.addEventListener('click',()=>{if(complete(values))onSubmit([...values]);});host.append(preview,button);update();
 }
 return {mount,expression,correct,complete};
})();
if(typeof module!=='undefined')module.exports=RuleBuilder;
