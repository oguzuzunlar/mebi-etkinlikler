(() => {
  'use strict';
  const root=document.documentElement,modal=document.getElementById('modal');
  const reducedQuery=matchMedia('(prefers-reduced-motion: reduce)');
  let manualMotion=null,previousInert=null,targetLevel=null;
  const motionButton=document.getElementById('btn-motion');
  function motionReduced(){return manualMotion===null?reducedQuery.matches:manualMotion;}
  function syncMotion(){
    const reduced=motionReduced();root.dataset.reducedMotion=String(reduced);
    motionButton.setAttribute('aria-pressed',String(reduced));
    motionButton.setAttribute('aria-label',reduced?'Süsleme hareketlerini aç':'Süsleme hareketlerini azalt');
    motionButton.title=reduced?'Süsleme hareketlerini aç':'Süsleme hareketlerini azalt';
  }
  motionButton.addEventListener('click',()=>{manualMotion=!motionReduced();syncMotion();});
  reducedQuery.addEventListener('change',syncMotion);syncMotion();
  function captureControlFocus(){
    const active=document.activeElement,controls=document.getElementById('controls');
    if(!controls.contains(active)||active.tagName!=='BUTTON')return null;
    const ctl=active.closest('.ctl');
    return {group:[...controls.children].indexOf(ctl),label:active.getAttribute('aria-label'),index:[...ctl.querySelectorAll('button')].indexOf(active)};
  }
  function restoreControlFocus(token){
    if(!token)return;
    const ctl=document.getElementById('controls').children[token.group];if(!ctl)return;
    const buttons=[...ctl.querySelectorAll('button')];
    const preferred=token.label?buttons.find(b=>b.getAttribute('aria-label')===token.label):buttons[token.index];
    const target=preferred&&!preferred.disabled?preferred:buttons.find(b=>!b.disabled);
    target?.focus({preventScroll:true});
  }
  function openModal(){
    if(previousInert===null){previousInert=new Map();for(const id of ['app','screen-title','screen-map']){const e=document.getElementById(id);previousInert.set(e,Boolean(e.inert));e.inert=true;}}
    const heading=modal.querySelector('h2');
    if(heading){heading.id='dialogTitle';heading.tabIndex=-1;modal.setAttribute('aria-labelledby',heading.id);heading.focus({preventScroll:true});}
  }
  function closeModal(){
    if(previousInert){for(const [el,inert]of previousInert)el.inert=inert;previousInert=null;}
  }
  modal.addEventListener('keydown',event=>{
    if(event.key!=='Tab')return;
    const buttons=[...modal.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),[tabindex="0"]')].filter(e=>!e.hidden&&e.getClientRects().length);
    if(!buttons.length){event.preventDefault();return;}
    const current=document.activeElement,first=buttons[0],last=buttons.at(-1),atHeading=current===modal.querySelector('h2');
    if(event.shiftKey&&(current===first||atHeading)){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&(current===last||atHeading)){event.preventDefault();first.focus();}
  });
  function accessibleNumber(value){return String(value).replace('.',',').replace('-','eksi ');}
  function syncTargets(level){
    if(!level||targetLevel===level.id)return;targetLevel=level.id;
    const heading=document.getElementById('stageDescription'),list=document.getElementById('targetCoordinates');
    heading.textContent=`${level.title}. Leyleğin uçuş yolu seçilen üstel fonksiyonun grafiğidir. Hedef su damlalarının koordinatları aşağıda listelenmiştir.`;
    list.replaceChildren(...level.pigs.map((point,index)=>{const li=document.createElement('li');li.textContent=`${index+1}. hedef: x ${accessibleNumber(point.x)}, y ${accessibleNumber(point.y)}.`;return li;}));
  }
  window.UstelRotaUI={motionReduced,captureControlFocus,restoreControlFocus,openModal,closeModal,syncTargets};
})();
