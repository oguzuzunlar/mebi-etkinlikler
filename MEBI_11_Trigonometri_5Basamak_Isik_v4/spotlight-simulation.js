(() => {
  'use strict';
  const canvas=document.getElementById('spotCanvas'),ctx=canvas.getContext('2d');
  const play=document.getElementById('spotPlay'),reset=document.getElementById('spotReset'),status=document.getElementById('spotStatus');
  let t=0,frame=null;
  const tau=Math.PI*2;
  function model(time){return [tau*time/24,2*Math.PI/3-tau*time/8].map(angle=>{const dx=Math.sin(angle),dy=Math.cos(angle),x=dy>1e-9?6*dx/dy:null;return {angle,dx,dy,x,hit:x!==null&&Math.abs(x)<=12+1e-8};});}
  function line(x1,y1,x2,y2,color,width=2,dash=[]){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([]);}
  function rounded(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}
  function glow(x,y,r,color){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);}
  function badge(text,x,y,color,w){
    ctx.font='700 13px Arial, sans-serif';const z=Math.max(32,ctx.measureText(text).width+25),h=28;x=Math.max(z/2+8,Math.min(w-z/2-8,x));
    ctx.save();ctx.shadowColor='#0008';ctx.shadowBlur=12;ctx.shadowOffsetY=3;
    const g=ctx.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(0,'#243857');g.addColorStop(1,'#101f39');
    rounded(x-z/2,y-h/2,z,h,9);ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle=color;ctx.lineWidth=1.2;ctx.stroke();
    ctx.fillStyle='#f7fbff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y+.5);ctx.restore();
  }
  function perpendicular(r,scale){return r.hit&&Math.abs(r.x*scale)<=1.5;}
  function spotLabels(ends,w,fx){
    // Follow each spot continuously, including while it passes K.
    // Only the canvas edges constrain a moving badge.
    return ends.map(e=>Math.max(27,Math.min(w-27,e.x)));
  }
  const PREVIEW_MAX_T=10;
  function render(time){
    t=Math.max(0,Math.min(PREVIEW_MAX_T,time));const rays=model(t);
    status.textContent=t>=PREVIEW_MAX_T
      ?'Kısa başlangıç önizlemesi tamamlandı. İlk 48 saniyelik sürecin tamamını matematiksel modelle inceleyiniz.'
      :rays.map((r,i)=>(i+1)+'. ışın: '+(r.hit?'duvara ulaşıyor':'duvara ulaşmıyor')).join(', ')+'.';
    canvas.setAttribute('aria-label','Üstten görünüm. F spotların merkezi, K duvarın orta noktasıdır. '+status.textContent);
    if(!ctx)return;
    const w=canvas.clientWidth||640,h=canvas.clientHeight||410,dpr=Math.min(window.devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const dark=document.documentElement.dataset.theme==='dark',blue='#58d7ff',pink='#ff73c6';
    const scale=Math.min((w-48)/24,h*.39/6),fx=w/2,wall=h*.71,fy=wall-6*scale,left=fx-12*scale,right=fx+12*scale;
    const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,dark?'#071127':'#112545');bg.addColorStop(.55,dark?'#101735':'#162344');bg.addColorStop(1,dark?'#1c1235':'#281b47');
    ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);glow(w*.17,h*.17,w*.52,'#3052ac30');glow(w*.88,h*.42,w*.42,'#a53fa72b');
    // Static ambient lights have no relationship to elapsed time.
    ctx.fillStyle='#c8ddff';for(let i=0;i<28;i++){ctx.globalAlpha=.10+(i%4)*.045;ctx.beginPath();ctx.arc(15+((i*137)%Math.max(1,w-30)),52+((i*53)%Math.max(1,wall-80)),i%5===0?1.6:.8,0,tau);ctx.fill();}ctx.globalAlpha=1;
    // The finite wall remains a straight segment in the top-down view.
    glow(fx,wall+9,(right-left)*.6,'#765eff20');const wg=ctx.createLinearGradient(0,wall,0,wall+24);wg.addColorStop(0,'#607aab');wg.addColorStop(.22,'#304775');wg.addColorStop(1,'#172b4b');
    rounded(left,wall,right-left,24,5);ctx.fillStyle=wg;ctx.fill();line(left,wall,right,wall,'#bcceff',2.6);line(left,wall+22,right,wall+22,'#8a72d56b',1);
    for(let i=0;i<=12;i++){const x=left+i*(right-left)/12;line(x,wall+7,x,wall+18,'#d3e4ff22',1);}
    for(const x of[left,right]){glow(x,wall,12,'#b29aff55');line(x,wall-6,x,wall+7,'#e5dcff',3);}
    const dimX=fx-Math.min(79,w*.21);line(dimX,fy+7,dimX,wall-5,'#b3c8e777',1,[3,4]);
    line(dimX-5,fy+7,dimX+5,fy+7,'#a9c0df',1);line(dimX-5,wall-5,dimX+5,wall-5,'#a9c0df',1);
    // Belirgin FK referans ışını (duvara dik, ok başlı ve sabit diklik işaretli)
    line(fx,fy,fx,wall-2,'#dbe9ffcc',2.1,[6,4]);
    const fkAy=wall-14;ctx.fillStyle='#dbe9ff';ctx.beginPath();ctx.moveTo(fx,fkAy+7);ctx.lineTo(fx-4.5,fkAy-3);ctx.lineTo(fx+4.5,fkAy-3);ctx.closePath();ctx.fill();
    ctx.save();ctx.font='700 12px Arial, sans-serif';ctx.fillStyle='#e8f2ff';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('FK ışını',fx+8,(fy+wall)/2-6);ctx.restore();
    // Sabit diklik işareti (FK ⊥ duvar)
    const rSize=15;ctx.fillStyle='#d8f7ff1c';ctx.fillRect(fx-rSize,wall-rSize,rSize,rSize);line(fx-rSize,wall-rSize,fx-rSize,wall,'#dbe9ffcc',1.4);line(fx-rSize,wall-rSize,fx,wall-rSize,'#dbe9ffcc',1.4);ctx.fillStyle='#e7f7ff';ctx.beginPath();ctx.arc(fx-rSize/2,wall-rSize/2,1.8,0,tau);ctx.fill();
    const ends=[];
    rays.forEach((r,i)=>{
      const color=i?pink:blue,edges=[r.dx>1e-9?(w-12-fx)/r.dx:r.dx< -1e-9?(12-fx)/r.dx:Infinity,r.dy< -1e-9?(16-fy)/r.dy:Infinity,r.dy>1e-9?(h-12-fy)/r.dy:Infinity];
      let length=Math.min(...edges);if(r.hit)length=Math.min(length,(wall-fy)/r.dy);const ex=fx+length*r.dx,ey=fy+length*r.dy;
      ctx.save();ctx.shadowColor=color;ctx.shadowBlur=18;ctx.globalAlpha=.17;line(fx,fy,ex,ey,color,11,i?[8,6]:[]);ctx.globalAlpha=1;line(fx,fy,ex,ey,color,2.7,i?[8,6]:[]);ctx.restore();
      const ax=fx+length*.67*r.dx,ay=fy+length*.67*r.dy;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(ax+7*r.dx,ay+7*r.dy);ctx.lineTo(ax-5*r.dx-4*r.dy,ay-5*r.dy+4*r.dx);ctx.lineTo(ax-5*r.dx+4*r.dy,ay-5*r.dy-4*r.dx);ctx.closePath();ctx.fill();
      if(r.hit){const x=fx+r.x*scale;glow(x,wall,26,i?'#ff73c653':'#58d7ff53');ends.push({x,label:i?'B':'A',color,index:i});}
    });
    // Dotted right-angle marker is permanently shown for FK; highlight when a ray aligns with FK.
    const normal=rays.filter(r=>perpendicular(r,scale));
    if(normal.length){const size=15;ctx.fillStyle='#58d7ff2a';ctx.fillRect(fx-size,wall-size,size,size);line(fx-size,wall,fx-size,wall-size,'#ffffff',1.8);line(fx-size,wall-size,fx,wall-size,'#ffffff',1.8);}
    // Circle and square keep both identities visible even when the spots meet.
    ends.forEach(e=>{ctx.fillStyle=e.color;ctx.strokeStyle='#f7fbff';ctx.lineWidth=1.3;ctx.beginPath();if(e.index)ctx.rect(e.x-4.5,wall-4.5,9,9);else ctx.arc(e.x,wall,6.5,0,tau);ctx.fill();ctx.stroke();});
    const labelX=spotLabels(ends,w,fx);
    // At the final stop A and K coincide geometrically; separate only the badge.
    if(t>=48){const a=ends.findIndex(e=>e.label==='A');if(a!==-1)labelX[a]=Math.max(27,fx-66);}
    ends.forEach((e,i)=>{const lx=labelX[i],ly=wall+57;line(e.x,wall+9,lx,ly-16,e.color+'b3',1.2);badge(e.label,lx,ly,e.color,w);});
    glow(fx,fy,36,'#8cc8ff42');ctx.beginPath();ctx.arc(fx,fy,15,0,tau);ctx.fillStyle='#122a49';ctx.fill();ctx.strokeStyle='#8eb5ed';ctx.lineWidth=1.8;ctx.stroke();
    ctx.beginPath();ctx.arc(fx,fy,8,0,tau);ctx.fillStyle='#eef9ff';ctx.fill();ctx.beginPath();ctx.arc(fx,fy,3.5,0,tau);ctx.fillStyle='#99cfff';ctx.fill();
    line(fx+13,fy-9,fx+27,fy-23,'#a1bcdd99',1);badge('F',fx+43,fy-32,'#a6c7ee',w);line(fx,wall+25,fx,wall+41,'#a1bcdd99',1);badge('K',fx,wall+57,'#a6c7ee',w);
    badge('6 m',dimX-36,(fy+wall)/2,'#7597cb',w);
    badge('Duvar uzunluğu: 24 m',right-86,wall+87,'#a899e3',w);
    if(normal.length)canvas.setAttribute('aria-label',canvas.getAttribute('aria-label')+' Duvara dik ulaşan ışının yanında, içinde nokta bulunan diklik işareti gösteriliyor.');
  }
  function pause(){if(frame!==null)cancelAnimationFrame(frame);frame=null;play.textContent=t>=PREVIEW_MAX_T?'Önizlemeyi tekrarla':'Kısa önizlemeyi oynat';}
  play.addEventListener('click',()=>{if(frame!==null){pause();return;}if(t>=PREVIEW_MAX_T)render(0);const initial=t;let start;play.textContent='Duraklat';const tick=now=>{if(start===undefined)start=now;render(initial+(now-start)*PREVIEW_MAX_T/6000);if(t>=PREVIEW_MAX_T)pause();else frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);});
  reset.addEventListener('click',()=>{pause();render(0);});new ResizeObserver(()=>render(t)).observe(canvas);new MutationObserver(()=>render(t)).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.getElementById('examForm').addEventListener('submit',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});render(0);
})();
