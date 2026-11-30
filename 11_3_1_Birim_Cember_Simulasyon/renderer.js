'use strict';
(() => {
 const M=window.TrigMath,V=window.MathView,PI=M.PI,TAU=M.TAU;
 const observationHeight=420;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function build(S,width=900,{plainLabels=false}={}){
  const angleOnly=['directed','radian','principal'].includes(S.topic);
  const both=S.view==='both',W=both?1120:640,H=S.observation?observationHeight:470,scale=Math.max(.2,width/W);
  const compact=S.observation?Math.min(1,width/240):1;
  const px=n=>n*compact/scale;
  const physicalRadius=S.topic==='radian'?S.radius:1;
  const circle={cx:both?215:320,cy:205,r:S.topic==='radian'?80+physicalRadius*14:S.observation?155:148};
  const pointSize=S.observation?15:12;
  const coordinateSize=S.observation?15:12;
  const coordinateSeparator=S.observation?' , ':'; ';
  const g={left:both?500:76,right:both?1070:570,up:48,down:344};g.cy=(g.up+g.down)/2;g.h=(g.down-g.up)/2;
  const yr=['tan','cot'].includes(S.fn)?(S.yRange||4):1.25;
  const xf=x=>g.left+(x-S.window[0])/(S.window[1]-S.window[0])*(g.right-g.left),yf=y=>g.cy-y/yr*g.h;
  const inside=x=>x>=S.window[0]-1e-10&&x<=S.window[1]+1e-10;
  const value=x=>M.contains(S.fn,x,S.profile)?M.value(S.fn,x):null;
  const selectedDomain=M.domain(S.fn,S.profile);
  const metadata={labels:[],branches:[],poles:M.poles(S.fn,...S.window).filter(x=>x>=selectedDomain.lo-1e-10&&x<=selectedDomain.hi+1e-10),endpoints:[],circle,g,viewW:W,viewH:H,scale};
  const line=(x1,y1,x2,y2,color='var(--line)',w=1,attrs='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" vector-effect="non-scaling-stroke" ${attrs}/>`;
  const point=(x,y,color='var(--pink)',r=4,attrs='')=>`<circle cx="${x}" cy="${y}" r="${px(r)}" fill="${color}" ${attrs}/>`;
  function label(x,y,value,{size=12,color='var(--muted)',anchor='middle',math=false,id='',maxWidth=250}={}){
   const text=String(value),font=px(size),estimated=font*Math.max(1,text.length)*.58+px(12),w=Math.min(px(maxWidth),estimated),height=px(math?38:24),left=anchor==='start'?x:anchor==='end'?x-w:x-w/2;
   metadata.labels.push({id,text,x:left,y:y-height/2,width:w,height,math});
   if(!math||plainLabels)return `<text${id?' data-label="'+id+'"':''} x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${font}" font-family="Cambria,Georgia,serif">${esc(text)}</text>`;
   return `<foreignObject${id?' data-label="'+id+'"':''} x="${left}" y="${y-height/2}" width="${w}" height="${height}" overflow="visible"><div xmlns="http://www.w3.org/1999/xhtml" class="svg-math" style="font-size:${font}px;color:${color};height:100%;display:flex;align-items:center;justify-content:${anchor==='start'?'flex-start':anchor==='end'?'flex-end':'center'}">${V.math(text)}</div></foreignObject>`;
  }
  function externalPointLabel(angle, text, point, obstacles){
   const {cx,cy,r}=circle;
   const halfW=px((text.length*pointSize*.58+12)/2),halfH=px(12);
   let best=null,bestScore=Infinity;
   for(const clearance of [18,26,37,48,62])for(const shift of [0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6]){
    const direction=angle+shift*PI/18,distance=r+px(clearance);
    const x=cx+distance*Math.cos(direction),y=cy-distance*Math.sin(direction);
    const left=x-halfW,right=x+halfW,top=y-halfH,bottom=y+halfH;
    if(left<0||right>W||top<0||bottom>H)continue;
    if(Math.hypot(Math.max(left-cx,cx-right,0),Math.max(top-cy,cy-bottom,0))<r+px(3))continue;
    const collisions=obstacles.filter(b=>right+px(2)>b.x&&left-px(2)<b.x+b.width&&bottom+px(2)>b.y&&top-px(2)<b.y+b.height).length;
    const score=Math.hypot(x-point.x,y-point.y)+collisions*px(140);
    if(score<bestScore){best={x,y};bestScore=score;}
   }
   return best;
  }
  const circleGradient=S.observation?'<linearGradient id="unit-circle-gradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" class="circle-start"/><stop offset="100%" class="circle-end"/></linearGradient>':'';
  let out=`<defs>${circleGradient}<clipPath id="plot-clip"><rect x="${g.left}" y="${g.up}" width="${g.right-g.left}" height="${g.down-g.up}"/></clipPath><marker id="axis-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L7 4L0 7" fill="none" stroke="var(--muted)"/></marker><marker id="obs-angle-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto"><path d="M1 1L9 5L1 9" fill="none" stroke="var(--orange)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>`;
  const stableCircle=S.observation&&S.view==='circle';
  let circleBase='';
  const a=S.angle,c=M.clean(Math.cos(a)),s=M.clean(Math.sin(a)),cx=circle.cx,cy=circle.cy,r=circle.r,P={x:cx+r*c,y:cy-r*s};
  if(S.view!=='graph'){
   const frame={left:cx-195,right:cx+195,up:33,down:362};
   const componentWeight=S.observation?4:3,componentMark=S.observation?'data-component="'+S.fn+'" stroke-linecap="round"':'';
   const componentColor=S.observation?'var(--value-color)':'var(--pink)';
   out+='<g id="circle-pane">'+`<circle class="unit-circle-outline" cx="${cx}" cy="${cy}" r="${r}" fill="${S.observation?'url(#unit-circle-gradient)':'var(--soft)'}" stroke="var(--teal)" stroke-width="${S.observation?3:2}" vector-effect="non-scaling-stroke"/>`;
   const axisMarkers='marker-start="url(#axis-arrow)" marker-end="url(#axis-arrow)"';
   const axisWeight=S.observation?1.4:1.2;
   out+=line(cx-185,cy,cx+192,cy,'var(--muted)',axisWeight,axisMarkers)+line(cx,cy+174,cx,cy-181,'var(--muted)',axisWeight,axisMarkers);
   out+=label(cx+195,cy-px(12),'x',{size:pointSize,id:'circle-axis-x'})+label(cx+px(13),cy-181,'y',{size:pointSize,id:'circle-axis-y'})+label(cx-px(13),cy+px(15),'O',{size:S.observation?14:11,id:'circle-origin'});
   if(S.observation){
    const topUnitY=Math.max(px(12)+2,cy-r-px(14));
    const topUnitDy=cy-(topUnitY+px(12));
    const topUnitDx=Math.sqrt(Math.max(0,(r+px(2))**2-topUnitDy**2));
    const unitLabels=[
     [cx+r+px(10),cy+px(16),'1','start','unit-x-positive'],
     [cx-r-px(10),cy+px(16),'−1','end','unit-x-negative'],
     [cx-Math.max(px(10),topUnitDx),topUnitY,'1','end','unit-y-positive'],
     [cx-px(10),cy+r+px(14),'−1','end','unit-y-negative'],
    ];
    for(const [x,y,n,anchor,id] of unitLabels)out+=label(x,y,n,{size:14,anchor,id});
   }else{
    for(const [x,y,n] of [[cx+r,cy+px(20),physicalRadius],[cx-r,cy+px(20),-physicalRadius],[cx-px(14),cy-r-px(12),physicalRadius],[cx-px(14),cy+r+px(13),-physicalRadius]])out+=label(x,y,M.decimal(n),{size:10,math:true});
   }
   if(stableCircle){
    if(S.fn==='tan'||S.fn==='cot'){
     const tan=S.fn==='tan';
     out+=tan?line(cx+r,frame.up,cx+r,frame.down,'var(--teal)',1.7):line(frame.left,cy-r,frame.right,cy-r,'var(--teal)',1.7);
     out+=label(cx+r+px(9),tan?37:Math.max(26,cy-r-px(12)),tan?'x = 1':'y = 1',{size:14,color:'var(--teal)',anchor:'start',math:true,id:'tangent-axis'});
    }
    circleBase=out+'</g>';
    out='';
   }
   function arc(radius,angle,color,weight=2,marker=''){
    if(Math.abs(angle)<1e-12)return '';
    const total=Math.abs(angle),sign=Math.sign(angle),start={x:cx+radius,y:cy};let d=`M${start.x} ${start.y}`;
    // Half-turn segments also handle an exact full turn without a near-coincident SVG endpoint.
    const count=Math.max(1,Math.ceil(total/PI));
    for(let j=1;j<=count;j++){const t=sign*Math.min(j*PI,total);d+=` A${radius} ${radius} 0 0 ${sign<0?1:0} ${cx+radius*Math.cos(t)} ${cy-radius*Math.sin(t)}`;}
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${weight}" vector-effect="non-scaling-stroke" ${marker?`marker-end="url(#${marker})"`:''}/>`;
   }
   if(S.topic==='radian'||S.topic==='directed'){
    const fullTurns=Math.floor(Math.abs(a)/TAU+1e-10),remainder=Math.abs(a)%TAU;
    if(fullTurns)out+=arc(S.topic==='radian'?r:58,Math.sign(a)*TAU,'var(--orange)',3);
    if(remainder>1e-9)out+=arc(S.topic==='radian'?r+px(4):58,Math.sign(a)*remainder,'var(--orange)',3,'axis-arrow');
    if(fullTurns)out+=label(cx,392,`Tam dönüş: ${fullTurns}`,{size:11,color:'var(--orange)',id:'turn-count'});
   }else if(!S.observation){
    const rawArc=S.topic==='principal'?M.principal(a):a%TAU;
    out+=arc(S.topic==='principal'?r:37,rawArc,'var(--orange)',S.topic==='principal'?3:2);
   }
   if(S.guides&&!angleOnly){
    out+=line(P.x,P.y,P.x,cy,'var(--teal)',1.2,'stroke-dasharray="5 4"')+line(P.x,P.y,cx,P.y,'var(--pink)',1.2,'stroke-dasharray="5 4"');
    if(Math.abs(c)>1e-10&&Math.abs(s)>1e-10){
     const z=S.observation?Math.min(px(8),.44*Math.abs(P.x-cx),.44*Math.abs(P.y-cy)):px(6);
     const dx=-Math.sign(c)*z,dy=-Math.sign(s)*z;
     const weight=S.observation?1.65:1.4;
     out+=`<path data-right-angle="true" data-projection="x" d="M${P.x+dx} ${cy}v${dy}h${-dx}" fill="none" stroke="var(--teal)" stroke-width="${weight}" vector-effect="non-scaling-stroke"/>`;
     if(S.observation){
      out+=`<path data-right-angle="true" data-projection="y" d="M${cx} ${P.y-dy}h${-dx}v${dy}" fill="none" stroke="var(--pink)" stroke-width="${weight}" vector-effect="non-scaling-stroke"/>`;
      const dotSize=Math.min(1.4,z*scale*.22);
      out+=point(P.x+dx/2,cy+dy/2,'var(--teal)',dotSize,'data-right-angle-point="x"');
      out+=point(cx-dx/2,P.y-dy/2,'var(--pink)',dotSize,'data-right-angle-point="y"');
     }
    }
   }
   let tangent=null;
   if(!angleOnly&&['tan','cot'].includes(S.fn)){
    const tan=S.fn==='tan',v=M.value(S.fn,a),name=tan?'T':'K';
    if(!stableCircle){
     out+=tan?line(cx+r,frame.up,cx+r,frame.down,'var(--teal)',1.7):line(frame.left,cy-r,frame.right,cy-r,'var(--teal)',1.7);
     out+=label(cx+190,37,tan?'x = 1':'y = 1',{size:11,color:'var(--teal)',anchor:'end',math:true,id:'tangent-axis'});
    }
    // The complete line through O and P is clipped geometrically, not by huge off-screen coordinates.
    const ds=[Math.abs(c)>1e-12?(frame.right-cx)/Math.abs(c):Infinity,Math.abs(s)>1e-12?Math.min(cy-frame.up,frame.down-cy)/Math.abs(s):Infinity],d=Math.min(...ds);
    out+=line(cx-d*c,cy+d*s,cx+d*c,cy-d*s,'var(--purple)',1.2,'stroke-dasharray="5 4"');
    if(v!==null){
     const actual={x:tan?cx+r:cx+r*v,y:tan?cy-r*v:cy-r},visible=actual.x>=frame.left&&actual.x<=frame.right&&actual.y>=frame.up&&actual.y<=frame.down;
     const edge={x:clamp(actual.x,frame.left,frame.right),y:clamp(actual.y,frame.up,frame.down)},base={x:tan?cx+r:cx,y:tan?cy:cy-r};
     out+=line(base.x,base.y,edge.x,edge.y,componentColor,componentWeight,componentMark);
     tangent={...actual,name,visible};
     if(visible)out+=point(actual.x,actual.y,componentColor,4);
     else{const direction=tan?(v>0?-1:1):(v>0?1:-1),x=edge.x,y=edge.y;out+=tan?`<path d="M${x-px(5)} ${y-direction*px(7)}L${x} ${y}L${x+px(5)} ${y-direction*px(7)}" stroke="${componentColor}" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>`:`<path d="M${x-direction*px(7)} ${y-px(5)}L${x} ${y}L${x-direction*px(7)} ${y+px(5)}" stroke="${componentColor}" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>`;}
     const coord=M.coordinate(v,S.observation);
     const coordinate=tan?'T(1'+coordinateSeparator+coord+')':'K('+coord+coordinateSeparator+'1)';
     const note=visible?'':name+' noktası çizim sınırının dışında.';
     if(S.observation){metadata.coordinate=coordinate;metadata.coordinateNote=note;}
     else {
      out+=label(cx,433,coordinate,{math:true,size:coordinateSize,color:'var(--pink)',id:'tangent-coordinates',maxWidth:360});
      if(note)out+=label(cx,455,note,{size:10,color:'var(--orange)',id:'clipped-note'});
     }
    }else if(S.observation)metadata.coordinateNote=name+' oluşmaz, doğrular paraleldir.';
    else out+=label(cx,433,name+' oluşmaz; doğrular paraleldir.',{size:11,color:'var(--orange)',id:'undefined-note'});
   }else if(!angleOnly&&S.fn==='sin')out+=line(cx,cy,cx,P.y,componentColor,componentWeight,componentMark);
   else if(!angleOnly&&S.fn==='cos')out+=line(cx,cy,P.x,cy,componentColor,componentWeight,componentMark);
   if(angleOnly){out+=line(cx,cy,cx+r,cy,'var(--teal)',3);out+=label(cx+r/2,cy+28,'Başlangıç kolu',{size:11,color:'var(--teal)'});out+=label(cx,32,S.topic==='radian'?'Turuncu yay: s · Mor yarıçap: r':'Bitim kolu: mor · Başlangıç kolu: yeşil',{size:12});if(S.topic==='radian')out+=label(cx+r*c/2+18,cy-r*s/2,'r = '+M.decimal(S.radius),{math:true,size:12,color:'var(--purple)'});}
   out+=line(cx,cy,P.x,P.y,'var(--purple)',2.6);
   if(S.observation&&S.spiralAngle){
    const total=S.spiralAngle,direction=Math.sign(total);
    const radiusAt=angle=>34+16*Math.abs(angle)/TAU;
    const count=Math.max(1,Math.ceil(Math.abs(total)*12));
    const points=[];
    for(let i=0;i<=count;i++){
     const t=total*i/count,distance=radiusAt(t);
     points.push(`${(cx+distance*Math.cos(t)).toFixed(3)} ${(cy-distance*Math.sin(t)).toFixed(3)}`);
    }
    out+=`<path class="angle-spiral" d="M${points.join(' L')}"${Math.abs(total)>=PI/18?' marker-end="url(#obs-angle-arrow)"':''} vector-effect="non-scaling-stroke"/>`;
    const middle=direction*Math.min(Math.abs(total)/2,PI/3),radius=radiusAt(middle)+px(13);
    const top=Math.abs(total)<PI/9?direction*px(10):0;
    out+=label(cx+radius*Math.cos(middle),cy-radius*Math.sin(middle)-top,'α',{size:17,color:'var(--orange)',id:'angle-arc-label'});
   }
   if(S.topic==='parity'){
    const opposite={x:P.x,y:cy+r*s};out+=line(cx,cy,opposite.x,opposite.y,'var(--orange)',1.5,'stroke-dasharray="5 4"');
    if(Math.abs(s)>1e-9)out+=point(opposite.x,opposite.y,'var(--orange)',4)+label(opposite.x+px(16),opposite.y,'P₁',{size:12,color:'var(--orange)',id:'opposite-point'});
   }
   out+=point(cx,cy,'var(--ink)',2.8)+`<circle class="drag-point" cx="${P.x}" cy="${P.y}" r="${px(S.observation?21:15)}" fill="none" pointer-events="all"/>`+point(P.x,P.y,'var(--panel)',5.5,'class="drag-point" stroke="var(--pink)" stroke-width="3" vector-effect="non-scaling-stroke"');
   const shared=tangent?.visible&&Math.hypot(P.x-tangent.x,P.y-tangent.y)<1e-7;
   const near=tangent?.visible&&Math.hypot(P.x-tangent.x,P.y-tangent.y)<px(45);
   const nearTop=s>.85;
   const pY=P.y+(near?px(25):nearTop?px(22):s>=0?-px(20):px(21));
   const pX=P.x+(near?-px(23):Math.abs(c)<.25?px(18):c>.7?-px(13):c<-.7?px(13):0);
   const pointName=shared?'P = '+tangent.name:'P';
   const tangentName=tangent?.visible&&!shared?{x:tangent.x+(near?px(23):0),y:clamp(tangent.y+(near&&nearTop?px(20):-px(20)),26,365)}:null;
   const tangentHalfWidth=px((pointSize*.58+12)/2);
   const occupied=tangentName?[...metadata.labels,{x:tangentName.x-tangentHalfWidth,y:tangentName.y-px(12),width:2*tangentHalfWidth,height:px(24)}]:metadata.labels;
   const outside=S.observation?externalPointLabel(a,pointName,P,occupied):null;
   out+=label(outside?.x??pX,outside?.y??pY,pointName,{size:pointSize,color:'var(--pink)',id:'point-P'});
   if(tangentName)out+=label(tangentName.x,tangentName.y,tangent.name,{size:pointSize,color:'var(--pink)',id:'point-tangent'});
   if(!S.observation&&!['directed','radian'].includes(S.topic)){const principalMode=S.topic==='principal',angle=M.angleDisplay(principalMode?M.principal(a):a);out+=label(cx,387,(principalMode?'β ':'α ')+(angle.approximate?'≈ ':'= ')+angle.text,{math:true,size:13,color:'var(--orange)',id:'circle-angle',maxWidth:360});}
   if(!angleOnly&&!['tan','cot'].includes(S.fn)){
    const coordinate='P('+M.coordinate(physicalRadius*c,S.observation)+coordinateSeparator+M.coordinate(physicalRadius*s,S.observation)+')';
    if(S.observation)metadata.coordinate=coordinate;
    else out+=label(cx,433,coordinate,{math:true,size:coordinateSize,color:'var(--pink)',id:'point-coordinates',maxWidth:360});
   }
   if(angleOnly)out+=label(cx,433,S.topic==='radian'?'s/r = '+M.piLabel(Math.abs(a)):'α = '+M.decimal(a*180/PI,2)+'°',{math:true,size:14,color:'var(--purple)',maxWidth:360});
   if(stableCircle){
    metadata.circleBase=circleBase;
    metadata.circleMotion=out;
    out=circleBase+`<g data-circle-motion>${out}</g>`;
   }else out+='</g>';
  }
  if(S.view!=='circle'){
   out+='<g id="graph-pane">';
   if(S.profile!=='global'){
    const left=clamp(xf(selectedDomain.lo),g.left,g.right),right=clamp(xf(selectedDomain.hi),g.left,g.right);
    out+=`<rect data-domain-shading="left" x="${g.left}" y="${g.up}" width="${left-g.left}" height="${g.down-g.up}" fill="var(--muted)" opacity=".1"/><rect data-domain-shading="right" x="${right}" y="${g.up}" width="${g.right-right}" height="${g.down-g.up}" fill="var(--muted)" opacity=".1"/>`;
   }
   const span=S.window[1]-S.window[0],available=(g.right-g.left)*scale,minStep=span/(available/65),steps=[PI/12,PI/6,PI/4,PI/2,PI,2*PI,4*PI,8*PI],step=steps.find(x=>x>=minStep)||8*PI;
   for(const x of M.sequence(0,step,...S.window)){
    const xx=xf(x);out+=line(xx,g.up,xx,g.down,'var(--line)',.8)+line(xx,g.cy-px(3),xx,g.cy+px(3),'var(--muted)',1)+label(xx,g.down+px(24),M.piLabel(x),{math:true,size:11,anchor:Math.abs(x-S.window[0])<1e-8?'start':Math.abs(x-S.window[1])<1e-8?'end':'middle',id:'tick-'+x,maxWidth:65});
   }
   const tickY=yr>6?2:1;
   for(let y=-Math.floor(yr);y<=Math.floor(yr);y+=tickY)if(y!==0){out+=line(g.left,yf(y),g.right,yf(y),'var(--line)',.8)+label(g.left-px(10),yf(y),String(y),{size:10,anchor:'end'});}
   out+=line(g.left-px(7),g.cy,g.right+px(12),g.cy,'var(--muted)',1.2,'marker-end="url(#axis-arrow)"');
   if(inside(0))out+=line(xf(0),g.down+px(6),xf(0),g.up-px(9),'var(--muted)',1.2,'marker-end="url(#axis-arrow)"')+label(xf(0)+px(10),g.up-px(10),'y',{size:12,anchor:'start'});
   out+=label(g.right,430,'x (radyan)',{size:11,anchor:'end'});
   function curve(shift=0,shifted=false){
    const count=Math.min(6000,Math.max(1000,Math.ceil(span/PI*160))),paths={},ends={};let prev=null;
    const offset=S.fn==='tan'?PI/2:0;
    for(let i=0;i<=count;i++){
     const x=S.window[0]+span*i/count,arg=x+shift,y=value(arg);
     if(y===null||!Number.isFinite(y)||(S.topic==='graph'&&S.trace&&!shifted&&x>S.angle)){prev=null;continue;}
     const branch=['tan','cot'].includes(S.fn)?Math.floor((arg-offset)/PI):0;
     const color=shifted?'var(--orange)':S.topic==='sign'?(y>=0?'var(--good)':'var(--bad)'):S.topic==='monotone'?(M.derivative(S.fn,x)>=0?'var(--good)':'var(--bad)'):'var(--purple)';
     const connected=prev&&prev.branch===branch&&prev.color===color;
     if(connected){
      // Clip the line segment numerically as well as with SVG clipPath. Export/print engines
      // that omit SVG clipping must not draw an asymptote branch across tick labels.
      const delta=y-prev.y;let enter=0,leave=1;
      if(Math.abs(delta)<1e-15){if(Math.abs(y)>yr){prev={x,y,color,branch};ends[color]=null;continue;}}
      else{const t1=(-yr-prev.y)/delta,t2=(yr-prev.y)/delta;enter=Math.max(0,Math.min(t1,t2));leave=Math.min(1,Math.max(t1,t2));}
      if(enter<=leave){
       const start={x:xf(prev.x+(x-prev.x)*enter),y:yf(clamp(prev.y+delta*enter,-yr,yr))},finish={x:xf(prev.x+(x-prev.x)*leave),y:yf(clamp(prev.y+delta*leave,-yr,yr))};
       const last=ends[color],joins=last&&Math.abs(last.x-start.x)<1e-5&&Math.abs(last.y-start.y)<1e-5;
       paths[color]=(paths[color]||'')+(joins?'':'M'+start.x.toFixed(4)+' '+start.y.toFixed(4))+'L'+finish.x.toFixed(4)+' '+finish.y.toFixed(4);ends[color]=finish;
       metadata.branches.push({from:prev.x,to:x,branch,shift});
      }else ends[color]=null;
     }else ends[color]=null;
     prev={x,y,color,branch};
    }
    return Object.entries(paths).map(([color,d])=>`<path data-curve="${shifted?'shifted':'base'}" d="${d}" fill="none" stroke="${color}" stroke-width="${shifted?2:2.6}" vector-effect="non-scaling-stroke" ${shifted?'stroke-dasharray="7 5"':S.topic==='sign'&&color==='var(--bad)'?'stroke-dasharray="4 2"':''} stroke-linejoin="round"/>`).join('');
   }
   out+='<g clip-path="url(#plot-clip)">';
   for(const x of metadata.poles)out+=line(xf(x),g.up,xf(x),g.down,'var(--orange)',1.2,'stroke-dasharray="5 5"');
   if(S.topic==='domain'&&Math.abs(S.level)<=yr)out+=line(g.left,yf(S.level),g.right,yf(S.level),'var(--orange)',1.6,'stroke-dasharray="6 4"');
   out+=curve();if(S.topic==='period')out+=curve(S.shift,true);
   if(S.topic==='sign')for(const x of M.zeros(S.fn,...S.window,S.profile))out+=point(xf(x),g.cy,'var(--ink)',3.5);
   const v=value(a);
   if(inside(a)&&v!==null){out+=line(xf(a),g.cy,xf(a),yf(v),'var(--pink)',1.4,'stroke-dasharray="4 3"');if(Math.abs(v)<=yr)out+=point(xf(a),yf(v),'var(--pink)',4.5);}
   if(S.topic==='parity'&&inside(-a)){const op=value(-a);if(op!==null&&Math.abs(op)<=yr)out+=line(xf(-a),g.cy,xf(-a),yf(op),'var(--orange)',1.3,'stroke-dasharray="5 4"')+point(xf(-a),yf(op),'var(--orange)',4);}
   out+='</g>';
   // Endpoint markers sit outside the curve clip so a half-circle cannot misrepresent an open endpoint.
   const d=M.domain(S.fn,S.profile);
   if(S.profile!=='global')for(const [x,closed] of [[d.lo,d.left],[d.hi,d.right]]){
    const y=M.value(S.fn,x);
    if(inside(x)&&y!==null&&Math.abs(y)<=yr){metadata.endpoints.push({x,y,closed});out+=point(xf(x),yf(y),closed?'var(--purple)':'var(--panel)',4,'data-endpoint="'+(closed?'closed':'open')+'" stroke="var(--purple)" stroke-width="2" vector-effect="non-scaling-stroke"');}
   }
   if(S.topic==='domain'&&Math.abs(S.level)<=yr)out+=label(g.left+px(8),yf(S.level)-px(15),'y = '+M.decimal(S.level),{math:true,size:11,color:'var(--orange)',anchor:'start'});
   if(v!==null&&inside(a)&&Math.abs(v)<=yr)out+=label((g.left+g.right)/2,430,'Q('+M.piLabel(a)+'; '+M.exact(v).replace(/^≈ /,'')+')',{math:true,size:12,color:'var(--pink)',id:'graph-coordinates',maxWidth:350});
   if(v!==null&&inside(a)&&Math.abs(v)>yr)out+=label((g.left+g.right)/2,447,'f(α) düşey görünümün dışında; y ölçeğini büyütünüz.',{size:10,color:'var(--orange)',id:'vertical-outside',maxWidth:500});
   if(!inside(a))out+=label((g.left+g.right)/2,447,'Seçili açı grafik penceresinin dışında.',{size:10,color:'var(--orange)',id:'horizontal-outside',maxWidth:500});
   else if(!M.contains(S.fn,a,S.profile)){
    const raw=M.value(S.fn,a),message=raw===null?'Bu açıda '+S.fn+' α tanımsızdır.':'Bu açı, seçili tanım kümesinin dışındadır.';
    out+=label((g.left+g.right)/2,447,message,{size:10,color:'var(--orange)',id:'function-status',maxWidth:500});
   }
   out+='</g>';
  }
  return {svg:out,...metadata};
 }
 function draw(element,S){
  const rect=element.getBoundingClientRect();
  let width=rect.width||900;
  if(S.observation&&S.view==='circle'&&rect.height>0)width=Math.min(width,rect.height*640/observationHeight);
  if(S.observation)width=Math.max(1,Math.round(width));
  const result=build(S,width);
  const previous=element._geometry;
  if(!previous||previous.viewW!==result.viewW||previous.viewH!==result.viewH)element.setAttribute('viewBox',`0 0 ${result.viewW} ${result.viewH}`);
  if(element.dataset.view!==S.view)element.dataset.view=S.view;
  if(result.circleBase&&previous?.circleBase===result.circleBase){
   const motion=element.querySelector('[data-circle-motion]');
   if(!motion)element.innerHTML=result.svg;
   else if(previous.circleMotion!==result.circleMotion)motion.innerHTML=result.circleMotion;
  }else if(previous?.svg!==result.svg)element.innerHTML=result.svg;
  element._geometry=result;
  return result;
 }
 window.TrigRenderer=Object.freeze({build,draw});
})();
