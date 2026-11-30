'use strict';

(() => {
  const A = window.ObservationAxis;
  const M = window.TrigMath;
  const number = value => +value.toFixed(2);
  const bandSymbols = { positive: '+', negative: '−', increasing: '↑', decreasing: '↓' };
  const series = (offset, period, min, max) => {
    const values = [];
    for (let k = Math.ceil((min - offset) / period); offset + k * period <= max; k++) values.push(offset + k * period);
    return values;
  };
  function cutBands(half, cuts, classify) {
    const edges = [...new Set([-half,...cuts,half])].sort((a,b)=>a-b);
    return edges.slice(1).map((right,i)=>{
      const left=edges[i];
      return {left,right,kind:classify((left+right)/2)};
    });
  }

  function periodBands(fn,center,half) {
    const first=A.periodBlock(fn,center-A.fromPlot(half));
    const origin=A.periodBlock(fn,0n).start;
    const length=A.toPlot(first.length);
    let cycle=Number(A.mod((first.start-origin)/first.length,2n));
    const intervals=[];
    for(let start=A.toPlot(first.start-center);start<half;start+=length,cycle=1-cycle){
      const end=start+length;
      intervals.push({left:Math.max(-half,start),right:Math.min(half,end),kind:`period-${cycle}`,full:start>=-half&&end<=half});
    }
    return intervals;
  }

  function observationBadge(cx,cy,text,kind,height,width=height) {
    return `<g class="observation-badge ${kind}"><rect x="${number(cx-width/2)}" y="${number(cy-height/2)}" width="${width}" height="${height}" rx="${Math.min(width,height)/2}"/><text x="${number(cx)}" y="${number(cy)}" text-anchor="middle" dominant-baseline="central" font-size="${Math.round(height*.8)}">${text}</text></g>`;
  }

  function render(state, displayWidth, displayHeight) {
    const width = Math.max(280, Math.round(displayWidth || 800));
    const small = width < 500;
    const height = displayHeight ? Math.max(96, Math.round(displayHeight)) : (small ? 214 : 284);
    const { center, angle, fn, mode } = state;
    const half = state.span * 24;
    const phase = A.toPlot(A.mod(center, A.turn));
    const value = local => M.value(fn, (phase + local) * A.plotStep);
    const unbounded = fn === 'tan' || fn === 'cot';
    const yMax = unbounded ? 4 : 1.25;
    const box = { left: 32, right: width - 22, top: mode==='period'?38:height<170?18:22, bottom: height - (displayHeight ? 16 : 24) };
    const x = local => box.left + (local + half) * (box.right - box.left) / (2 * half);
    const y = output => box.top + (yMax - output) * (box.bottom - box.top) / (2 * yMax);
    const line = (x1,y1,x2,y2,cls,arrows=false) => `<line x1="${number(x1)}" y1="${number(y1)}" x2="${number(x2)}" y2="${number(y2)}" class="${cls}"${arrows?' marker-start="url(#obs-axis-arrow)" marker-end="url(#obs-axis-arrow)"':''}/>`;
    const label = (cx,cy,text,cls='tick',anchor='middle') => `<text x="${number(cx)}" y="${number(cy)}" text-anchor="${anchor}" class="${cls}">${text}</text>`;
    const poles = unbounded ? series((fn === 'tan' ? 24 : 0) - phase, 48, -half, half) : [];
    const zeroOffset = fn === 'cos' || fn === 'cot' ? 24 : 0;
    const zeros = series(zeroOffset - phase, 48, -half, half);
    let svg = `<defs><clipPath id="obs-clip"><rect x="${box.left}" y="${box.top}" width="${box.right-box.left}" height="${box.bottom-box.top}"/></clipPath><marker id="obs-axis-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="axis-arrow" d="M1 1L9 5L1 9"/></marker></defs>`;

    let bands=[];
    if(mode==='sign') bands=cutBands(half,[...zeros,...poles],u=>value(u)>0?'positive':'negative');
    if(mode==='monotone') {
      const critical=unbounded?[]:series((fn==='sin'?24:0)-phase,48,-half,half);
      bands=cutBands(half,[...critical,...poles],u=>M.derivative(fn,(phase+u)*A.plotStep)>0?'increasing':'decreasing');
    }
    if(mode==='period') bands=periodBands(fn,center,half);
    let bandLabels='';
    for(const [i,band] of bands.entries()) {
      const left=x(band.left),right=x(band.right),bandWidth=right-left;
      svg+=`<rect class="interval-band ${band.kind}" x="${number(left)}" y="${box.top}" width="${number(bandWidth)}" height="${box.bottom-box.top}"/>`;
      if(i>0&&mode==='period') svg+=line(left,box.top,left,box.bottom,'period-edge');
      if(bandWidth>=16 && (mode!=='period'||band.full)) {
        const middle=(left+right)/2;
        if(mode==='period'){
          bandLabels+=observationBadge(middle,box.top+15,'T','period-badge',22);
        }else{
          const badgeWidth=Math.min(26,Math.floor(bandWidth-2));
          const badgeHeight=badgeWidth<22?22:26;
          const preferAbove=band.kind!=='negative';
          const curveY=y(value((band.left+band.right)/2));
          const edgeGap=preferAbove?curveY-box.top:box.bottom-curveY;
          // Move the badge to the other edge when the curve comes too close.
          const above=edgeGap>=badgeHeight+6?preferAbove:!preferAbove;
          const badgeY=above?box.top+badgeHeight/2+3:box.bottom-badgeHeight/2-3;
          bandLabels+=observationBadge(middle,badgeY,bandSymbols[band.kind],band.kind,badgeHeight,badgeWidth);
        }
      }
    }
    let periodSelection=null;
    if(mode==='period'){
      const complete=bands.filter(band=>band.full);
      const count=Math.min(state.repeatCount??2,complete.length);
      if(count>0){
        const index=Math.floor((complete.length-count)/2);
        const start=complete[index].left,end=complete[index+count-1].right;
        periodSelection={start,end,count};
        const left=number(x(start)),right=number(x(end)),top=box.top-8;
        bandLabels+=`<path class="period-span" data-repeat-count="${count}" d="M${left} ${top+5}V${top}H${right}V${top+5}"/>`;
        bandLabels+=observationBadge((left+right)/2,top-14,count===1?'T':`${count}T`,'period-badge',24,count===1?26:38);
      }
    }

    const relative = center > A.steps*10000n || center < -A.steps*10000n;
    const stepsPerLabel = (box.right-box.left)/(2*half);
    const tickStep = [12,24,48,96,192].find(n=>n*stepsPerLabel>=62) || 192;
    const gridPhase = relative ? 0 : A.toPlot(A.mod(center, A.fromPlot(tickStep)));
    const ticks = series(-gridPhase,tickStep,-half,half);
    const halfUnits=A.halfSpan(state.span);
    const originVisible = center >= -halfUnits && center <= halfUnits;
    const vertical = originVisible ? x(A.toPlot(-center)) : box.left;
    const horizontal = y(0);
    const labelsRight = originVisible && vertical - box.left < 28;
    let axisLabels = '';
    for (const tick of ticks) {
      const position = x(tick);
      const offset = A.fromPlot(tick);
      const absolute = center + offset;
      svg += line(position,box.top,position,box.bottom,'grid');
      if (absolute === 0n) continue;
      const caption = A.label(relative ? offset : absolute);
      const padding = caption.length * 4;
      const anchor = position < padding ? 'start' : width - position < padding ? 'end' : 'middle';
      axisLabels += line(position,horizontal-3,position,horizontal+3,'axis-tick');
      axisLabels += label(position,horizontal+18,caption,'tick',anchor);
    }
    for (const tick of unbounded ? [-4,-2,2,4] : [-1,1]) {
      const position = y(tick);
      svg += line(box.left,position,box.right,position,'grid');
      if (originVisible) axisLabels += line(vertical-3,position,vertical+3,position,'axis-tick');
      axisLabels += label(vertical+(labelsRight?8:-8),position+4,String(tick).replace('-','−'),'tick',labelsRight?'start':'end');
    }
    svg += line(box.left-3,horizontal,box.right+5,horizontal,'axis',true);
    if (originVisible) {
      svg += line(vertical,box.bottom+5,vertical,box.top-6,'axis',true);
      const rightEdge = box.right - vertical < 28;
      axisLabels += label(vertical+(rightEdge?-9:9),box.top+(mode==='period'?11:-7),'y','axis-name',rightEdge?'end':'start');
      axisLabels += label(vertical+(rightEdge?-8:8),horizontal+18,'O','origin-label',rightEdge?'end':'start');
    }
    axisLabels += label(box.right+10,horizontal-8,'x','axis-name');

    const cutoff = Math.atan(yMax)/A.plotStep;
    const branches = unbounded
      ? series(zeroOffset-phase,48,-half-cutoff,half+cutoff).map(c=>[Math.max(-half,c-cutoff),Math.min(half,c+cutoff)])
      : [[-half,half]];
    const first = center-halfUnits, last = center+halfUnits;
    const ranges = state.trace
      ? state.trace.filter(([a,b])=>b>first&&a<last).map(([a,b])=>[A.toPlot(a<first?first-center:a-center),A.toPlot(b>last?last-center:b-center)])
      : [[-half,half]];
    svg += '<g clip-path="url(#obs-clip)">';
    const visibleBranches=[];
    for (const [a,b] of ranges) for (const [left,right] of branches) {
      const start=Math.max(a,left),end=Math.min(b,right);
      if (end<=start) continue;
      visibleBranches.push([start,end]);
      const count = Math.max(12,Math.ceil((x(end)-x(start))/2));
      const points=[];
      for (let i=0;i<=count;i++) {
        const u=start+(end-start)*i/count;
        const v=value(u);
        if(v!==null) points.push(`${number(x(u))} ${number(y(v))}`);
      }
      svg += `<path class="curve" d="M${points.join(' L')}"/>`;
    }
    if (mode==='sign') for (const zero of zeros) svg += `<circle class="zero" cx="${number(x(zero))}" cy="${number(y(0))}" r="3.5"/>`;
    let extremaLabels='';
    if(mode==='extrema'&&!unbounded){
      const peak=fn==='sin'?24:0;
      for(const [offset,level,kind,caption] of [[peak,1,'maximum','Maks.'],[peak+48,-1,'minimum','Min.']]){
        for(const u of series(offset-phase,96,-half,half)){
          if(!ranges.some(([a,b])=>u>=a&&u<=b))continue;
          const xp=x(u),yp=y(level);
          svg+=`<circle class="extremum ${kind}" cx="${number(xp)}" cy="${number(yp)}" r="5"/>`;
          const anchor=xp<box.left+18?'start':xp>box.right-18?'end':'middle';
          extremaLabels+=label(xp,level>0?yp-9:Math.min(height-3,yp+16),caption,`extremum-label ${kind}`,anchor);
        }
      }
    }
    const local = angle-center;
    let symmetry = null;
    let mirrorMarker = '';
    if(mode==='parity'){
      const mirror = -angle-center;
      const currentInside=local>=-halfUnits&&local<=halfUnits;
      const mirrorInside=mirror>=-halfUnits&&mirror<=halfUnits;
      const leftValue=M.value(fn,Number(A.mod(angle,A.turn))*A.step);
      const rightValue=M.value(fn,Number(A.mod(-angle,A.turn))*A.step);
      const currentVisible=currentInside&&leftValue!==null&&Math.abs(leftValue)<=yMax;
      const mirrorVisible=mirrorInside&&rightValue!==null&&Math.abs(rightValue)<=yMax;
      symmetry={currentInside,mirrorInside,currentVisible,mirrorVisible};
      if(angle!==0n&&mirrorVisible){
        const mx=x(A.toPlot(mirror)),my=y(rightValue);
        if(currentVisible&&(leftValue!==0||rightValue!==0))svg+=line(x(A.toPlot(local)),y(leftValue),mx,my,'mirror-guide');
        if(rightValue!==0)svg+=line(mx,y(0),mx,my,'mirror-height');
        mirrorMarker=`<path class="mirror-point" transform="translate(${number(mx)} ${number(my)})" d="M0-7L2-2.3L7-2L3.2 1.2L4.4 6.2L0 3.5L-4.4 6.2L-3.2 1.2L-7-2L-2-2.3Z"/>`;
      }
    }
    let selectedValue=null;
    let selectedMarker='';
    if (local >= -halfUnits && local <= halfUnits) {
      const u = A.toPlot(local);
      const v = M.value(fn, Number(A.mod(angle, A.turn)) * A.step);
      const at=x(u), axis=y(0);
      selectedValue=v;
      svg += line(at,box.top,at,box.bottom,'cursor');
      if (v!==null) {
        const ordinate=y(Math.max(-yMax,Math.min(yMax,v)));
        if(v!==0)svg += line(at,axis,at,ordinate,'value-link');
        if(Math.abs(v)<=yMax) {
          selectedMarker = `<circle class="selected-point" cx="${number(at)}" cy="${number(ordinate)}" r="5"/>`;
        }else{
          const tip=ordinate+(v>0?3:-3),tail=tip+(v>0?6:-6);
          svg+=`<path class="value-arrow" d="M${number(at-4)} ${number(tail)}L${number(at)} ${number(tip)}L${number(at+4)} ${number(tail)}"/>`;
        }
      }
    }
    svg += '</g>'+selectedMarker+mirrorMarker+axisLabels+bandLabels+extremaLabels;
    return { svg, box, width, height, relative, branches, visibleBranches, poles, bands, selectedValue, yMax, symmetry, periodSelection };
  }

  window.ObservationGraph = Object.freeze({ render });
})();
