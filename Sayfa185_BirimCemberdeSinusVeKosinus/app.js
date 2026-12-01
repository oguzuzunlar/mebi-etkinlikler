'use strict';
const $=id=>document.getElementById(id),M=TrigMath,G={cx:300,cy:215,r:170},state={angle:35,speed:25,triangle:true,projections:true,running:false,paused:false};let raf=0,last=0,travel=0,startAngle=35,drag=null;
const point=(a,r=G.r)=>({x:G.cx+r*Math.cos(a*Math.PI/180),y:G.cy-r*Math.sin(a*Math.PI/180)});
function tag(x,y,label,size=18,dx=0,dy=0,cls='point-name',anchor='middle'){return `<text x="${x}" y="${y}" data-x="${x}" data-y="${y}" data-dx="${dx}" data-dy="${dy}" data-size="${size}" text-anchor="${anchor}" class="${cls}">${label}</text>`;}
function fit(){const svg=$('diagram');svg.viewBox.baseVal.height=innerWidth<=760?520:450;const b=svg.getBoundingClientRect(),view=svg.viewBox.baseVal,scale=Math.min(b.width/view.width,b.height/view.height);if(scale<=0)return;for(const n of $('diagram').querySelectorAll('text[data-size]')){n.style.fontSize=+n.dataset.size/scale+'px';n.setAttribute('x',+n.dataset.x+(+n.dataset.dx/scale));n.setAttribute('y',+n.dataset.y+(+n.dataset.dy/scale));}placePointFacts(scale);placeComponents(scale);}


function placePointFacts(scale){
 const svg=$('diagram'),{cx,cy,r}=G,v=M.values(state.angle),px=cx+r*v.x,py=cy-r*v.y,view=svg.viewBox.baseVal,gap=3/scale;
 const rectHits=(q,o)=>q.x<o.x+o.width+gap&&q.x+q.width+gap>o.x&&q.y<o.y+o.height+gap&&q.y+q.height+gap>o.y;
 function lineHits(q,line){let lo=0,hi=1;for(const [a,b,min,max]of [[+line.getAttribute('x1'),+line.getAttribute('x2'),q.x-gap,q.x+q.width+gap],[+line.getAttribute('y1'),+line.getAttribute('y2'),q.y-gap,q.y+q.height+gap]]){const d=b-a;if(Math.abs(d)<1e-9){if(a<min||a>max)return false;}else{lo=Math.max(lo,Math.min((min-a)/d,(max-a)/d));hi=Math.min(hi,Math.max((min-a)/d,(max-a)/d));if(lo>hi)return false;}}return true;}
 const viewportWidth=svg.getBoundingClientRect().width/scale,left=view.x+(view.width-viewportWidth)/2,right=left+viewportWidth;
 for(const cls of ['coordinate-label','radius-label']){
  const node=svg.querySelector('.'+cls),coordinate=cls==='coordinate-label',others=[...svg.querySelectorAll('text')].filter(n=>n!==node&&!n.classList.contains('component-label')&&!(coordinate&&n.classList.contains('radius-label'))).map(n=>n.getBBox()),lines=[...svg.querySelectorAll('line')],candidates=[];
  if(coordinate){for(const offset of [12,28,48])for(const side of [v.x>=0?1:-1,v.x>=0?-1:1])for(const dy of [-24,-44,28,50,76,-76])candidates.push({x:px+side*offset/scale,y:py+dy/scale,anchor:side>0?'start':'end',cost:Math.hypot(offset,dy)});for(const dy of [-110,-90,-65,-40,40,65,90,110,140,170])candidates.push({x:px,y:py+dy/scale,anchor:'middle',cost:Math.abs(dy)});candidates.push({x:cx,y:cy+r+40/scale,anchor:'middle',cost:150});}
  else{for(const ratio of [.5,.42,.58])for(const offset of [16,-16,28,-28,42,-42])candidates.push({x:cx+(px-cx)*ratio+v.y*offset/scale,y:cy+(py-cy)*ratio+v.x*offset/scale+6/scale,anchor:'middle',cost:Math.abs(offset)+Math.abs(ratio-.5)*20});}
  let best=null;
  for(const c of candidates){node.setAttribute('x',c.x);node.setAttribute('y',c.y);node.setAttribute('text-anchor',c.anchor);const q=node.getBBox();let penalty=0;for(const o of others)if(rectHits(q,o))penalty+=1000;for(const l of lines)if(lineHits(q,l))penalty+=1000;
   const nx=Math.max(q.x,Math.min(cx,q.x+q.width)),ny=Math.max(q.y,Math.min(cy,q.y+q.height)),min=Math.hypot(nx-cx,ny-cy),max=Math.max(...[[q.x,q.y],[q.x+q.width,q.y],[q.x,q.y+q.height],[q.x+q.width,q.y+q.height]].map(p=>Math.hypot(p[0]-cx,p[1]-cy)));
   if(coordinate?min<r+gap:(min<r+gap&&max>r-gap))penalty+=2000;
   if(q.x<left+gap||q.x+q.width>right-gap||q.y<view.y+gap||q.y+q.height>view.y+view.height-gap)penalty+=10000;
   const score=penalty+c.cost;if(!best||score<best.score)best={...c,score};
  }
  node.setAttribute('x',best.x);node.setAttribute('y',best.y);node.setAttribute('text-anchor',best.anchor);
 }
 const label=svg.querySelector('.coordinate-label'),q=label.getBBox(),x=Math.max(q.x,Math.min(px,q.x+q.width)),y=Math.max(q.y,Math.min(py,q.y+q.height));let leader=svg.querySelector('.coordinate-leader');
 if(Math.hypot(x-px,y-py)*scale>38){if(!leader){leader=document.createElementNS('http://www.w3.org/2000/svg','line');leader.setAttribute('class','coordinate-leader');svg.insertBefore(leader,label);}leader.setAttribute('x1',px);leader.setAttribute('y1',py);leader.setAttribute('x2',x);leader.setAttribute('y2',y);}
 else if(leader)leader.remove();const shortName=svg.querySelector('.p-name-label');if(shortName&&shortName.textContent==='P')shortName.style.visibility=Math.hypot(x-px,y-py)*scale<=38?'hidden':'visible';
}

function placeComponents(scale){
 const svg=$('diagram'),{cx,cy,r}=G,v=M.values(state.angle),px=cx+r*v.x,py=cy-r*v.y,view=svg.viewBox.baseVal,gap=3/scale;
 const intersects=(q,o)=>q.x<o.x+o.width+gap&&q.x+q.width+gap>o.x&&q.y<o.y+o.height+gap&&q.y+q.height+gap>o.y;
 function crossesLine(q,line){let lo=0,hi=1;for(const [start,end,min,max]of [[+line.getAttribute('x1'),+line.getAttribute('x2'),q.x-gap,q.x+q.width+gap],[+line.getAttribute('y1'),+line.getAttribute('y2'),q.y-gap,q.y+q.height+gap]]){const d=end-start;if(Math.abs(d)<1e-9){if(start<min||start>max)return false;}else{const a=(min-start)/d,b=(max-start)/d;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));if(lo>hi)return false;}}return true;}
 for(const [cls,horizontal]of [['cos-label',true],['sin-label',false]]){
  const node=svg.querySelector('.component-label.'+cls);if(!node)continue;
  const others=[...svg.querySelectorAll('text')].filter(n=>n!==node).map(n=>n.getBBox()),lines=[...svg.querySelectorAll('line')],candidates=[];
  if(horizontal){for(const offset of [24,42,60,78])for(const ratio of [.5,.45,.55,.65,.35])candidates.push({x:cx+(px-cx)*ratio,y:cy+(v.y>=0?offset:12-offset)/scale,anchor:'middle',cost:Math.abs(ratio-.5)*20+offset});}
  else{const toward=v.x>=0?-1:1;for(const side of [toward,-toward])for(const ratio of [.5,.35,.65,.2,.8])for(const offset of [10,26,42])candidates.push({x:px+side*offset/scale,y:cy+(py-cy)*ratio+5/scale,anchor:side<0?'end':'start',cost:Math.abs(ratio-.5)*Math.abs(py-cy)*scale+offset+(side===toward?0:3)});}
  const primaryCount=candidates.length;let best=null;
  for(let index=0;index<candidates.length;index++){const candidate=candidates[index];node.setAttribute('x',candidate.x);node.setAttribute('y',candidate.y);node.setAttribute('text-anchor',candidate.anchor);const q=node.getBBox();let penalty=0;
   for(const o of others)if(intersects(q,o))penalty+=1000;
   for(const line of lines)if(crossesLine(q,line))penalty+=1000;
   const nearX=Math.max(q.x,Math.min(cx,q.x+q.width)),nearY=Math.max(q.y,Math.min(cy,q.y+q.height)),min=Math.hypot(nearX-cx,nearY-cy),max=Math.max(...[[q.x,q.y],[q.x+q.width,q.y],[q.x,q.y+q.height],[q.x+q.width,q.y+q.height]].map(p=>Math.hypot(p[0]-cx,p[1]-cy)));
   if(min<r+gap&&max>r-gap)penalty+=1000;
   if(state.angle>=5){for(let angle=0;angle<=state.angle;angle+=Math.max(2,state.angle/120)){const p=point(angle,45);if(p.x>q.x-gap&&p.x<q.x+q.width+gap&&p.y>q.y-gap&&p.y<q.y+q.height+gap){penalty+=1000;break;}}}
   if(q.x<view.x+2||q.x+q.width>view.x+view.width-2||q.y<view.y+2||q.y+q.height>view.y+view.height-2)penalty+=10000;
   const score=penalty+candidate.cost;if(!best||score<best.score)best={...candidate,score};
   if(index===primaryCount-1&&best.score>=1000){
    if(horizontal){for(const offset of [24,42,60])for(const ratio of [.5,.45,.55,.7,.3,.85,.15])candidates.push({x:cx+(px-cx)*ratio,y:cy+(v.y<0?offset:12-offset)/scale,anchor:'middle',cost:offset+Math.abs(ratio-.5)*30+8});}
    else{for(const side of [-1,1])for(const ratio of [0,.1,.9,1,.5])for(const offset of [10,20])for(const shift of [-30,-15,20,35])candidates.push({x:px+side*offset/scale,y:cy+(py-cy)*ratio+shift/scale,anchor:side<0?'end':'start',cost:Math.abs(ratio-.5)*Math.abs(py-cy)*scale+offset+Math.abs(shift-5)+5});}
   }
  }
  node.setAttribute('x',best.x);node.setAttribute('y',best.y);node.setAttribute('text-anchor',best.anchor);
 }
}

function arc(a,r=45){const {cx,cy}=G,p=point(a,r);if(a<=0)return '';if(a>=360)return `M${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx-r} ${cy}A${r} ${r} 0 0 0 ${cx+r} ${cy}`;return `M${cx+r} ${cy}A${r} ${r} 0 ${a>180?1:0} 0 ${p.x} ${p.y}`;}
function draw(){const {cx,cy,r}=G,a=state.angle,v=M.values(a),px=cx+r*v.x,py=cy-r*v.y,nondeg=Math.abs(v.x)>1e-10&&Math.abs(v.y)>1e-10;let s='<defs>';for(const [id,color]of [['axis','var(--muted)'],['ray','var(--purple)'],['cos','var(--cos)'],['sin','var(--sin)'],['arc','var(--orange)']])s+=`<marker id="${id}Arrow" viewBox="0 0 10 10" markerWidth="${id==='arc'?8:9}" markerHeight="${id==='arc'?8:9}" refX="8" refY="5" orient="auto-start-reverse" markerUnits="userSpaceOnUse"><path d="M1 1L9 5L1 9" fill="${color}"/></marker>`;s+=`</defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--soft)" stroke="var(--teal)" stroke-width="2"/>`;
if(state.triangle&&nondeg)s+=`<path class="triangle" d="M${cx} ${cy}L${px} ${cy}L${px} ${py}Z" fill="var(--purple)" opacity=".12"/>`;
s+=`<line class="axis" x1="65" y1="${cy}" x2="550" y2="${cy}" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/><line class="axis" x1="${cx}" y1="20" x2="${cx}" y2="407" marker-start="url(#axisArrow)" marker-end="url(#axisArrow)"/>`;
s+=tag(550,cy,'x',17,10,-8,'tick-label')+tag(cx,20,'y',17,28,0,'tick-label')+tag(cx+r,cy,'1',16,8,22,'tick-label','start')+tag(cx-r,cy,'−1',16,-8,22,'tick-label','end')+tag(cx,cy-r,'1',16,8,-7,'tick-label','start')+tag(cx,cy+r,'−1',16,-8,22,'tick-label','end');
if(state.projections){if(nondeg)s+=`<line class="projection" x1="${cx}" y1="${py}" x2="${px}" y2="${py}" stroke="var(--sin)" stroke-dasharray="5 5" opacity=".7"/>`;
if(v.x!==0)s+=`<line class="cos-component" x1="${cx}" y1="${cy}" x2="${px}" y2="${cy}" stroke="var(--cos)" stroke-width="5" marker-end="url(#cosArrow)"/>`;
if(v.y!==0)s+=`<line class="sin-component" x1="${px}" y1="${cy}" x2="${px}" y2="${py}" stroke="var(--sin)" stroke-width="5" marker-end="url(#sinArrow)"/>`;
if(nondeg){const d=10,sx=-Math.sign(v.x),sy=-Math.sign(v.y);s+=`<path class="right-angle" d="M${px+sx*d} ${cy}L${px+sx*d} ${cy+sy*d}L${px} ${cy+sy*d}" fill="none" stroke="var(--muted)" stroke-width="1.5"/>`;}}
s+=`<line class="radius-ray" x1="${cx}" y1="${cy}" x2="${cx+(r+25)*v.x}" y2="${cy-(r+25)*v.y}" stroke="var(--purple)" stroke-width="2.8" marker-end="url(#rayArrow)"/>`;
if(a>=5)s+=`<path class="angle-arc" d="${arc(a)}" fill="none" stroke="var(--orange)" stroke-width="2.4" marker-end="url(#arcArrow)"/>`;
if(a>=5){const q=point(a<20?45:a>340?90:a/2,55);s+=tag(q.x,q.y,'α',18,a>180&&a<270?4:0,5,'angle-value');}
s+=`<circle cx="${cx}" cy="${cy}" r="4" fill="var(--ink)"/><circle class="p-dot" cx="${px}" cy="${py}" r="6" fill="var(--purple)" stroke="var(--card)" stroke-width="2"/>`;
if(state.projections&&v.x===0)s+=tag(cx,cy,'O = B',17,-15,23,'point-name','end');else{s+=tag(cx,cy,'O',18,v.x>=0?-13:13,22,'point-name',v.x>=0?'end':'start');if(state.projections&&v.y!==0){s+=`<circle class="b-dot" cx="${px}" cy="${cy}" r="4" fill="var(--cos)"/>`;const nearOrigin=Math.abs(v.x)<.28;s+=tag(px,cy,'B',17,nearOrigin?-14:0,v.y>0?24:-12,'point-name',nearOrigin?'end':'middle');}}
const pname=state.projections&&v.y===0?'P = B':'P';let dx=12*v.x-23*v.y,dy=-12*v.y-23*v.x+6,anchor='middle';if(v.y===0){dx=v.x>0?10:-10;dy=-12;anchor=v.x>0?'start':'end';}else if(v.x===0){dx=v.y>0?-10:10;dy=v.y>0?-6:22;anchor=v.y>0?'end':'start';}s+=tag(px,py,pname,18,dx,dy,'point-name p-name-label'+(pname==='P'?'':' coincident-point-label'),anchor);
s+=tag(px,py,'P(cos α, sin α)',17,14,-24,'coordinate-label','start')+tag((cx+px)/2,(cy+py)/2,'1',17,0,-16,'radius-label');
if(state.projections&&v.x!==0)s+=tag((cx+px)/2,cy,'cos α',17,0,v.y>=0?24:-12,'component-label cos-label');if(state.projections&&v.y!==0)s+=tag(px,(cy+py)/2,'sin α',17,v.x>=0?-10:10,5,'component-label sin-label',v.x>=0?'end':'start');
s+=`<circle class="drag-zone" cx="${cx}" cy="${cy}" r="${r+30}" fill="transparent"/>`;$('diagram').innerHTML=s;fit();
$('angle').value=Number(a.toFixed(3));$('play').textContent=state.running?'Ⅱ Duraklat':state.paused?'▶ Devam Et':'▶ Döndür';$('speed').value=state.speed;$('triangle').checked=state.triangle;$('projections').checked=state.projections;
$('region').textContent=v.x===0||v.y===0?'Eksen üzerinde':v.x>0?(v.y>0?'I. bölge':'IV. bölge'):(v.y>0?'II. bölge':'III. bölge');$('cosSign').textContent='cos α '+(v.x===0?'= 0':v.x>0?'> 0':'< 0');$('sinSign').textContent='sin α '+(v.y===0?'= 0':v.y>0?'> 0':'< 0');}
function pause(){cancelAnimationFrame(raf);last=0;if(state.running){state.running=false;state.paused=true;}}
function setAngle(a){if(!Number.isFinite(a))return;pause();state.paused=false;state.angle=Math.max(0,Math.min(360,a));draw();}
function tick(t){if(!state.running)return;const dt=last?Math.min((t-last)/1000,.08):0;last=t;travel=Math.min(360,travel+dt*state.speed);state.angle=(startAngle+travel)%360;if(travel>=360){state.angle=startAngle;state.running=false;state.paused=false;last=0;$('live').textContent='Bir tam dönüş tamamlandı.';}draw();if(state.running)raf=requestAnimationFrame(tick);}
function play(){if(state.running){pause();draw();return;}if(!state.paused){travel=0;startAngle=state.angle;}state.running=true;state.paused=false;last=0;draw();raf=requestAnimationFrame(tick);}
$('play').onclick=play;$('rewind').onclick=()=>setAngle(0);$('angle').oninput=e=>setAngle(+e.target.value);$('speed').onchange=e=>state.speed=+e.target.value;for(const [id,key]of [['triangle','triangle'],['projections','projections']])$(id).onchange=e=>{state[key]=e.target.checked;draw();};
function theme(){const dark=document.documentElement.dataset.theme!=='dark';document.documentElement.dataset.theme=dark?'dark':'light';for(const id of ['theme','introTheme']){$(id).textContent=dark?'☀':'☾';$(id).setAttribute('aria-label',dark?'Gündüz temasına geçiniz':'Gece temasına geçiniz');}}$('theme').onclick=$('introTheme').onclick=theme;$('help').onclick=()=>{pause();draw();$('usage').showModal();$('usageTitle').focus();};for(const id of ['done','closeUsage'])$(id).onclick=()=>$('usage').close();for(const id of ['start','closeWelcome'])$(id).onclick=()=>$('welcome').close();$('reset').onclick=()=>{pause();Object.assign(state,{angle:35,speed:25,triangle:true,projections:true,running:false,paused:false});draw();};
function raw(e){const m=$('diagram').getScreenCTM();if(!m)return null;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()),dx=p.x-G.cx,dy=G.cy-p.y;if(Math.hypot(dx,dy)<30)return null;return (Math.atan2(dy,dx)*180/Math.PI+360)%360;}
const svg=$('diagram');svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;const a=raw(e);if(a===null)return;drag=true;setAngle(a);svg.setPointerCapture(e.pointerId);e.preventDefault();});svg.addEventListener('pointermove',e=>{if(!drag)return;const a=raw(e);if(a!==null)setAngle(a);});for(const event of ['pointerup','pointercancel'])svg.addEventListener(event,e=>{drag=null;if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);});new ResizeObserver(fit).observe(svg);document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();draw();}});window.TrigSimulation={state,setAngle,point,geometry:G};draw();$('welcome').showModal();$('welcomeTitle').focus();
