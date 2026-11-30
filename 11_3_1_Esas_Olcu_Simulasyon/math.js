'use strict';
window.PrincipalMath=Object.freeze({
  limit:3600,
  clamp:n=>Math.max(-3600,Math.min(3600,n)),
  decompose(d){
    let k=Math.floor((d+1e-9)/360),alpha=d-360*k;
    if(Math.abs(alpha)<1e-8)alpha=0;
    if(alpha<0){alpha+=360;k--;}
    if(alpha>=360-1e-8){alpha=0;k++;}
    return {alpha,k};
  },
  fraction(value,maxDen=3600){
    for(let q=1;q<=maxDen;q++){
      const p=Math.round(value*q);
      if(Math.abs(p/q-value)<1e-8)return {p,q};
    }
    return null;
  },
  number(n,maxDigits=2){
    return n.toLocaleString('tr-TR',{maximumFractionDigits:maxDigits,useGrouping:false}).replace('-','−');
  },
  nonzeroNumber(n){
    for(let digits=2;digits<=6;digits++){
      const s=this.number(n,digits);
      if(s!=='0'&&s!=='−0')return s;
    }
    return Number(n.toPrecision(3)).toString().replace('.',',').replace('-','−');
  },
  format(d,unit){
    if(Math.abs(d)<1e-8)return unit==='degree'?'0°':'0';
    if(unit==='degree')return this.nonzeroNumber(d)+'°';
    const f=this.fraction(d/180);
    if(!f)return this.nonzeroNumber(d/180)+'π';
    const minus=f.p<0?'−':'',p=Math.abs(f.p);
    return minus+(p===1?'':p)+'π'+(f.q===1?'':'/'+f.q);
  }
});
