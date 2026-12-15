"use strict";
// Her iki eksen için aynı ölçek. Eğriler (t, a^t) ve (a^t, t) ile çizilir.
function createPlot(svg, onMove) {
  let state, W, H, unit, ox, oy, zoom=1, cx=1.7, cy=1.7, drag=null, frame=0, phase=1;
  const X=x=>ox+x*unit, Y=y=>oy-y*unit, U=x=>(x-ox)/unit, V=y=>(oy-y)/unit;
  const cap=(v,l,h)=>Math.min(h,Math.max(l,v));
  const round=v=>Math.round(v*100)/100;
  const xy=(x,y)=>round(x)+","+round(y);
  const line=(x,y,x1,y1,color,width=1,extra="")=>
    `<path d="M${xy(x,y)}L${xy(x1,y1)}" fill="none" stroke="var(--${color})" stroke-width="${width}" ${extra}/>`;
  const text=(x,y,value,color,size=12,anchor="middle",weight=500)=>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="var(--${color})" stroke="var(--soft)" stroke-width="3" paint-order="stroke">${value}</text>`;
  function metrics() {
    W=svg.clientWidth; H=svg.clientHeight;
    unit=Math.max(1,Math.min(W,H)/9.6*zoom);
    ox=W/2-cx*unit; oy=H/2+cy*unit;
  }
  function fit() {
    metrics();
    if(!W||!H)return;
    const x=state.x,y=state.a**x;
    const inside=(u,v)=>X(u)>26&&X(u)<W-26&&Y(v)>26&&Y(v)<H-26;
    if(inside(x,y)&&(!state.mirror||inside(y,x)))return;
    const low=Math.min(-1,x,y),high=Math.max(4.5,x,y);
    cx=cy=(low+high)/2;
    zoom=Math.min(zoom,9.6/(high-low+1.6));
  }
  function home() {
    zoom=1;cx=cy=1.7;fit();paint();
  }
  function paint() {
    if(!state)return;
    metrics();
    if(!W||!H)return;
    const s=state, log=Math.log(s.a), power=t=>s.a**t;
    const compact=W<470||H<340, fs=compact?11:12;
    const q=s.x, v=power(q), A=[X(q),Y(v)], B=[X(v),Y(q)];
    const sx=U(0),ex=U(W),sy=V(H),ey=V(0);
    const stride=[.25,.5,1,2,5,10,20,50,100].find(t=>t*unit>=(compact?27:32))||100;
    const label=t=>String(round(t)).replace("-", "−").replace(".",",");
    let grid="",nums="",axes="",curves="",guides="",markers="";
    const xAxis=oy>0&&oy<H, yAxis=ox>0&&ox<W;
    for(let i=Math.ceil(sx/stride);i<=Math.floor(ex/stride);i++){
      const x=X(i*stride);
      if(!i)continue;
      grid+=line(x,0,x,H,"grid");
      if(xAxis&&x>24&&x<W-26){
        axes+=line(x,oy-3,x,oy+3,"axis");
        nums+=text(x,oy>H-23?oy-7:oy+17,label(i*stride),"muted",fs);
      }
    }
    for(let i=Math.ceil(sy/stride);i<=Math.floor(ey/stride);i++){
      const y=Y(i*stride);
      if(!i)continue;
      grid+=line(0,y,W,y,"grid");
      if(yAxis&&y>27&&y<H-20){
        axes+=line(ox-3,y,ox+3,y,"axis");
        nums+=text(ox<30?ox+8:ox-8,y+4,label(i*stride),"muted",fs,ox<30?"start":"end");
      }
    }
    const tips='marker-start="url(#tip)" marker-end="url(#tip)"';
    if(xAxis)axes+=line(7,oy,W-7,oy,"axis",1.6,tips)+text(W-17,oy<28?oy+18:oy-10,"x","axis",15,"middle",700);
    if(yAxis)axes+=line(ox,7,ox,H-7,"axis",1.6,tips)+text(ox<W-25?ox+14:ox-14,19,"y","axis",15,"middle",700);
    if(xAxis&&yAxis)nums+=text(ox+12,oy+17,"O","axis",fs+1,"middle",600);
    // Eksenlere yaklaşan uçlarda taşma olmaması için görünür aralığı önce sınırla.
    function graph(inverse,from,to,width) {
      let lo=Math.max(from,inverse?sy:sx),hi=Math.min(to,inverse?ey:ex);
      const bottom=inverse?sx:sy,top=inverse?ex:ey;
      if(top<=0)return "";
      const t1=Math.log(Math.max(0,bottom))/log,t2=Math.log(top)/log;
      lo=Math.max(lo,Math.min(t1,t2));hi=Math.min(hi,Math.max(t1,t2));
      if(hi<=lo)return "";
      const n=Math.ceil((hi-lo+Math.abs(power(hi)-power(lo)))*unit/2);
      let d="";
      for(let i=0;i<=n;i++){
        const t=lo+(hi-lo)*i/n,u=power(t);
        d+=(i?"L":"M")+(inverse?xy(X(u),Y(t)):xy(X(t),Y(u)));
      }
      return `<path data-curve="${inverse?'f':'g'}" d="${d}" fill="none" stroke="var(--${inverse?'f':'g'})" stroke-linecap="round" stroke-linejoin="round" stroke-width="${width}"/>`;
    }
    curves+=line(0,Y(sx),W,Y(ex),"line",1.9);
    curves+=graph(false,-Infinity,Infinity,3);
    const shown=s.mirror&&phase===1;
    if(shown&&s.full)curves+=graph(true,-Infinity,Infinity,3);
    else if(shown&&s.trace)curves+=graph(true,s.lo,s.hi,3.4);
    function project([x,y],color) {
      const dash='stroke-dasharray="4 4" opacity=".61"';
      return line(x,y,ox,y,color,1.3,dash)+line(x,y,x,oy,color,1.3,dash);
    }
    if(s.guides)guides+=project(A,"g")+(shown?project(B,"f"):"");
    const gap=Math.abs(q-v)*unit;
    if(s.mirror&&gap>1) {
      const t=phase, mid=(q+v)/2, mx=X(mid),my=Y(mid);
      guides+=line(...A,X(q+(v-q)*t),Y(v+(q-v)*t),"axis",1.6,'stroke-dasharray="5 4"');
      if(shown&&gap>36){
        const d=7;
        guides+=`<path d="M${xy(mx-d,my-d)}l${d},-${d} ${d},${d} -${d},${d}Z" stroke="var(--axis)" fill="var(--paper)" stroke-width="1.3"/><circle cx="${mx}" cy="${my-d}" r="1.65" fill="var(--axis)"/>`;
      }
    }
    const points=[{pos:A,color:"g",name:"A",size:7}];
    if(shown&&Math.abs(q-v)<1e-10)points[0].name="A = B";
    else if(s.mirror)points.push({pos:[X(q+(v-q)*phase),Y(v+(q-v)*phase)],color:"f",name:shown?"B":"",size:gap<12?5:6.5});
    const blocks=points.map(({pos:[x,y]})=>[x-10,y-10,20,20]);
    blocks.push([W-49,H-135,49,135]);
    for(const btn of svg.parentElement.querySelectorAll(".reveal"))if(btn.offsetWidth)blocks.push([btn.offsetLeft,btn.offsetTop,btn.offsetWidth,btn.offsetHeight]);
    const hits=(a,b)=>a[0]<b[0]+b[2]+2&&a[0]+a[2]+2>b[0]&&a[1]<b[1]+b[3]+2&&a[1]+a[3]+2>b[1];
    for(const {pos:[x,y],color,name,size} of points) {
      markers+=`<circle cx="${x}" cy="${y}" r="${size+5}" fill="var(--${color})" opacity=".13"/><circle cx="${x}" cy="${y}" r="${size}" fill="var(--${color})" stroke="var(--paper)" stroke-width="2.2"/>`;
      if(!name||x<0||y<0||x>W||y>H)continue;
      const half=name.length>1?23:9;
      let best,cost=Infinity;
      for(const r of [21,32,46,61])for(const [dx,dy] of (color==="g"?[[-1,-1],[-1,0],[1,-1],[1,0],[0,-1],[0,1],[-1,1],[1,1]]:[[1,1],[1,0],[-1,1],[-1,0],[0,1],[0,-1],[1,-1],[-1,-1]])){
        const l=x+dx*r,t=y+dy*r,rect=[l-half,t-10,2*half,20];
        if(l<half+3||l>W-half-3||t<11||t>H-11||blocks.some(b=>hits(b,rect)))continue;
        let score=r+(Math.abs(l-ox)<half+16||Math.abs(t-oy)<22?30:0);
        if(Math.abs(l-X(V(t)))<half+9)score+=24;
        if(shown&&Math.abs(l-t-A[0]+A[1])<half+9&&l>Math.min(A[0],B[0])&&l<Math.max(A[0],B[0]))score+=25;
        if(Math.abs(round(Y(power(U(l))))-t)<12||Math.abs(X(power(V(t)))-l)<half+3)score+=12;
        if(score<cost){cost=score;best=[l,t,rect];}
      }
      if(best){blocks.push(best[2]);markers+=text(best[0],best[1]+5,name,color,15,"middle",750);}
    }
    markers+=`<circle data-point="A" cx="${A[0]}" cy="${A[1]}" r="19" fill="transparent"/>`;
    svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
    svg.innerHTML=`<defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="var(--axis)"/></marker></defs>${grid}${guides}${curves}${axes}${nums}${markers}`;
    document.getElementById("zoomIn").disabled=zoom>=3.6;
    document.getElementById("zoomOut").disabled=zoom<=.32;
  }
  function update(s,animate=false,auto=true) {
    state=s;
    cancelAnimationFrame(frame);phase=1;
    if(auto)fit();
    if(animate&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
      const start=performance.now();
      function tick(time) {
        const t=cap((time-start)/490,0,1);
        phase=t===1?1:(1-Math.cos(Math.PI*t))/2;paint();
        if(t<1)frame=requestAnimationFrame(tick);
      }
      tick(start);
    }else paint();
  }
  svg.addEventListener("pointerdown",e=>{
    if(drag||e.button!==0)return;
    const b=svg.getBoundingClientRect();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx,cy,point:Math.hypot(e.clientX-b.x-X(state.x),e.clientY-b.y-Y(state.a**state.x))<24};
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.point) {
      cx=drag.cx-(e.clientX-drag.x)/unit;cy=drag.cy+(e.clientY-drag.y)/unit;paint();return;
    }
    const b=svg.getBoundingClientRect(),x=U(e.clientX-b.x),y=V(e.clientY-b.y);
    let near=Infinity,best=state.x;
    for(let i=state.min*100;i<=Math.round(state.max*100);i++){
      const u=i/100,d=(u-x)**2+(state.a**u-y)**2;
      if(d<near){best=u;near=d;}
    }
    if(best!==state.x)onMove(best,false);
  });
  function end(e){if(drag?.id===e.pointerId){const moving=drag.point;drag=null;if(moving){fit();paint();}}}
  svg.addEventListener("lostpointercapture",end);
  svg.addEventListener("pointercancel",end);
  document.getElementById("zoomIn").onclick=()=>{zoom=Math.min(3.6,zoom*1.25);paint();};
  document.getElementById("zoomOut").onclick=()=>{zoom=Math.max(.32,zoom/1.25);paint();};
  document.getElementById("home").onclick=home;
  new ResizeObserver(()=>{if(state){fit();paint();}}).observe(svg);
  return {update,home};
}
