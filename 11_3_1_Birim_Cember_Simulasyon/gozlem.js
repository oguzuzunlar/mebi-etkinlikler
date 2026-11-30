'use strict';

(() => {
  const A = window.ObservationAxis;
  const M = window.TrigMath;
  const V = window.MathView;
  const G = window.ObservationGraph;
  const byId = id => document.getElementById(id);
  const graph = byId('graph');
  const circle = byId('circle');
  const desktop = matchMedia('(width > 52rem)');
  const input = byId('angle');
  const angleUnit = byId('angle-unit');
  const angleDisplay = byId('angle-display');
  const degreeSuffix = byId('degree-suffix');
  const stepButtons = [...document.querySelectorAll('[data-step]')];
  const traceButton = byId('trace');
  const mobileTrace = byId('trace-mobile');
  const defaults = { fn: 'sin', center: 0n, angle: A.steps/6n, span: 8, mode: 'none', trace: null, repeatCount: 2 };
  const maxAngle = 6n * A.turn;
  const state = { ...defaults };
  const functionButtons = [...document.querySelectorAll('[data-function]')];
  const modes = [...document.querySelectorAll('[name="inspection"]')];
  let picture;
  let graphDrag;
  let circleDrag;
  let pendingMove;
  let moveFrame = 0;
  let playback = null;
  let playbackFrame = 0;
  const plotStepsPerMillisecond = A.toPlot(A.turn) / 4000;

  function angleFieldValue() {
    return angleUnit.value==='degree' ? A.degreeLabel(state.angle) : A.label(state.angle);
  }

  function updateField(force = false) {
    if (force || document.activeElement !== input) input.value = angleFieldValue();
  }

  function updateAngleDisplay() {
    const degrees = angleUnit.value==='degree';
    const value = angleFieldValue();
    if(!degrees)window.ObservationMath.set(angleDisplay,value);
    input.parentElement.classList.toggle('has-math',!degrees&&input.value===value);
  }

  function updateUnit() {
    const degrees = angleUnit.value==='degree';
    degreeSuffix.hidden = !degrees;
    input.setAttribute('aria-label',degrees?'Seçili açı, derece':'Seçili açı, radyan');
    for(const button of stepButtons){
      const amount = A.fromPlot(Number(button.dataset.step));
      const value = degrees ? A.degreeLabel(amount)+'°' : A.label(amount);
      const increase = amount>0n;
      window.ObservationMath.set(button.firstElementChild,(increase?'+':'')+value);
      button.setAttribute('aria-label',degrees
        ? `Açıyı 15 derece ${increase?'artır':'azalt'}`
        : `Açıyı pi bölü 12 ${increase?'artır':'azalt'}`);
    }
    updateField(true);
    updateAngleDisplay();
  }

  function err(message = '') {
    const status = byId('entry-status');
    status.hidden = !message;
    status.textContent = message;
  }

  function limitAngle(angle) {
    if(angle < -maxAngle) return -maxAngle;
    if(angle > maxAngle) return maxAngle;
    return angle;
  }

  function angleRangeMessage() {
    const range = angleUnit.value==='degree' ? '−2160° ile 2160°' : '−12π ile 12π';
    return `Açı ${range} arasında olmalı.`;
  }

  function updatePlaybackControls() {
    const running=Boolean(playback?.running);
    const action=running?'Duraklat':playback?'Sürdür':'Grafiği oluştur';
    traceButton.textContent=action;
    mobileTrace.textContent=playback?action:'Çiz';
    mobileTrace.setAttribute('aria-label',action);
    byId('inspection-options').disabled=running;
    byId('inspection-status').hidden=!running;
  }

  function stopPlayback(keepTrace = false) {
    if(playback){
      cancelAnimationFrame(playbackFrame);
      playbackFrame=0;
      playback=null;
      updatePlaybackControls();
    }
    if(!keepTrace)state.trace=null;
  }

  function limitTrackingCenter(center) {
    const limit = maxAngle - A.halfSpan(state.span);
    if(center < -limit) return -limit;
    if(center > limit) return limit;
    return center;
  }

  function followAngle() {
    const limit = A.halfSpan(state.span) - A.steps;
    const offset = state.angle - state.center;
    if(offset>limit) state.center=limitTrackingCenter(state.angle-limit);
    else if(!playback&&offset< -limit) state.center=limitTrackingCenter(state.angle+limit);
  }

  function advancePlayback(now) {
    if(!playback?.running)return;
    if(playback.lastTime!==null)playback.elapsed+=now-playback.lastTime;
    playback.lastTime=now;
    const angle=limitAngle(playback.start+A.fromPlot(Math.floor(playback.elapsed*plotStepsPerMillisecond)));
    if(angle!==state.angle){
      state.angle=angle;
      state.trace=[[playback.start,angle]];
      followAngle();
      if(angle===maxAngle)stopPlayback(true);
      render();
    }
    if(playback)playbackFrame=requestAnimationFrame(advancePlayback);
  }

  function togglePlayback() {
    if(!playback){
      const start=-4n*A.steps;
      playback={start,elapsed:0,lastTime:null,running:true};
      state.center=limitTrackingCenter(start+A.halfSpan(state.span));
      state.angle=playback.start;
      state.trace=[];
      playbackFrame=requestAnimationFrame(advancePlayback);
    }else if(playback.running){
      playback.running=false;
      cancelAnimationFrame(playbackFrame);
      playbackFrame=0;
    }else{
      playback.running=true;
      playback.lastTime=null;
      playbackFrame=requestAnimationFrame(advancePlayback);
    }
    updatePlaybackControls();
    render();
  }

  function changeAngle(angle) {
    stopPlayback();
    state.angle=angle;
  }

  function updateExtraObservations(mode,currentPicture) {
    byId('extrema-note').hidden=mode!=='extrema';
    byId('parity-note').hidden=mode!=='parity';
    if(mode==='extrema'){
      byId('extrema-detail').textContent=state.fn==='sin'||state.fn==='cos'
        ? 'Yeşil noktalar 1 olan maksimum değeri, turuncu noktalar −1 olan minimum değeri gösterir.'+(playback?' Duraklatılan grafikte yalnızca çizilen bölümdeki noktalar görünür.':'')
        : 'Fonksiyonun değerleri yukarıda ve aşağıda sınırsızdır. Maksimum ve minimum noktası yoktur.';
    }
    if(mode!=='parity')return;

    const even=state.fn==='cos';
    const values=[state.angle,-state.angle].map(angle=>M.value(state.fn,Number(A.mod(angle,A.turn))*A.step));
    const labels=['f(α)','f(−α)'];
    byId('parity-title').textContent=even?'Çift fonksiyondur. Grafiği y eksenine göre simetriktir.':'Tek fonksiyondur. Grafiği orijine göre simetriktir.';
    byId('parity-rule').innerHTML=V.math(even?'f(−α) = f(α)':'f(−α) = −f(α)');
    ['parity-selected','parity-mirror'].forEach((id,i)=>{
      byId(id).innerHTML=values[i]===null?V.math(labels[i])+' tanımsız':V.math(`${labels[i]} = ${M.coordinate(values[i],true)}`);
    });
    const {currentInside,mirrorInside,currentVisible,mirrorVisible}=currentPicture.symmetry;
    const half=A.halfSpan(state.span), canFit=state.angle>=-half&&state.angle<=half;
    let detail='Kırmızı nokta seçili açıyı, turuncu yıldız karşıt açıyı gösterir.';
    if(values[0]===null)detail='Her iki açı da fonksiyonun doğal tanım kümesinin dışında.';
    else if(!currentInside||!mirrorInside)detail=canFit?'İki açıyı birlikte görmek için grafiği orijine getir.':'İki noktanın aynı pencerede görünmesi için sıfıra daha yakın bir açı seç.';
    else if(!currentVisible||!mirrorVisible)detail='Değerler düşey çizim alanının dışında. İki sonucu yukarıda karşılaştırabilirsin.';
    else if(state.angle===0n)detail='Seçili açı 0 olduğundan iki nokta çakışır.';
    byId('parity-detail').textContent=detail;
    byId('show-origin').hidden=!(canFit&&(!currentInside||!mirrorInside));
  }

  function graphRender() {
    const viewport = graph.getBoundingClientRect();
    const previous = picture;
    const mode=playback?.running?'none':state.mode;
    picture = G.render({...state,mode},viewport.width,viewport.height);
    if(previous?.width!==picture.width||previous.height!==picture.height)graph.setAttribute('viewBox', `0 0 ${picture.width} ${picture.height}`);
    if(previous?.svg!==picture.svg)graph.innerHTML=picture.svg;
    const edges = A.halfSpan(state.span);
    const start = state.center - edges;
    const end = state.center + edges;
    const outside = state.angle < start || state.angle > end;
    byId('show-angle').hidden = !outside;
    const output = picture.selectedValue;
    let message='';
    if (playback) message=playback.running?'Grafik çiziliyor. Pencere seçili açıyı takip eder.':'Çizim duraklatıldı. Devam etmek için Sürdür düğmesini kullan.';
    else if (state.trace) message='Çizim 12π noktasında tamamlandı.';
    else if (outside) message='Seçili açı pencere dışında. “Seçili açıya git” ile geri dön.';
    else if (output===null) message='Fonksiyon bu açıda tanımsızdır.';
    else if (Math.abs(output)>picture.yMax) message='Fonksiyon değeri çizim alanının dışında. Kırmızı ok, değerin yönünü gösterir.';
    else if (output===0) message='Fonksiyon değeri 0. Kırmızı nokta x ekseninde ve dik doğru parçasının uzunluğu sıfır.';
    if(picture.relative)message=`${message} Eksen etiketleri ${A.label(state.center)} merkezine göre verilmiştir.`.trim();
    const status=byId('graph-status');
    status.hidden=!message;
    if(status.textContent!==message)status.textContent=message;
    const rangeLabel=`${M.META[state.fn].name} grafiği. ${A.label(start)} ile ${A.label(end)} arası.`;
    graph.setAttribute('aria-label',message?`${rangeLabel} ${message}`:rangeLabel);
    byId('mono-note').hidden = mode !== 'monotone';
    byId('sign-note').hidden = mode !== 'sign';
    byId('period-note').hidden = mode !== 'period';
    if (mode === 'period') {
      const {length}=A.periodBlock(state.fn,state.center);
      const fundamental=A.label(length);
      const total=A.label(length*BigInt(state.repeatCount));
      byId('fundamental-value').textContent=`T = ${fundamental}`;
      byId('period-value').textContent=state.repeatCount===1?`T = ${total}`:`${state.repeatCount} · T = ${total}`;
    }
    updateExtraObservations(mode,picture);
  }

  function render() {
    const phase = A.mod(state.angle,A.turn);
    const angle = Number(phase)*A.step;
    const fullTurns = state.angle/A.turn;
    const turns = fullTurns<0n ? -fullTurns : fullTurns;
    const diagram=window.TrigRenderer.draw(circle, {
      topic:'graph', view:'circle', fn:state.fn, angle, window:[-M.TAU,M.TAU], profile:'global',
      guides:true, radius:1, yRange:4, observation:true, spiralAngle:Number(state.angle)*A.step,
    });
    const coordinates=byId('circle-coordinates');
    const coordinate=diagram.coordinate||'';
    if(coordinates.dataset.value!==coordinate){
      coordinates.dataset.value=coordinate;
      coordinates.innerHTML=coordinate?V.math(coordinate):'';
    }
    const circleNote=byId('circle-note');
    const note=diagram.coordinateNote||'';
    if(circleNote.textContent!==note)circleNote.textContent=note;
    const exactAngle = A.label(state.angle);
    const reading = byId('circle-angle');
    if(reading.title!==exactAngle){
      reading.title=exactAngle;
      reading.innerHTML=V.math(`α = ${exactAngle}`);
    }
    const turnStatus = byId('circle-turns');
    const summary = turns===0n ? '' : `${turns} tam tur`;
    if(turnStatus.textContent!==summary)turnStatus.textContent=summary;
    const output = M.value(state.fn,angle);
    const circleValue=byId('circle-value');
    const isApprox=output!==null&&M.exact(output).startsWith('≈ ')&&Math.abs(output-Math.round(output*100)/100)>1e-10;
    const valueLabel=output===null?'Bu açıda tanımsız':`${state.fn} α ${isApprox?'≈':'='} ${M.coordinate(output,true)}`;
    if(circleValue.dataset.value!==valueLabel){
      circleValue.dataset.value=valueLabel;
      circleValue.innerHTML=output===null?valueLabel:V.math(valueLabel);
    }
    const direction = state.angle===0n ? '' : state.angle<0n ? ' Saat yönünde.' : ' Saat yönünün tersinde.';
    circle.setAttribute('aria-label',`Birim çember. Seçili açı ${exactAngle}, esas ölçü ${A.label(phase)}.${direction}${summary?' '+summary+'.':''} Fonksiyon değeri ${M.exact(output)}.`);
    const formula=byId('formula');
    if(formula.dataset.function!==state.fn){
      formula.dataset.function=state.fn;
      formula.innerHTML=V.math(`f(x) = ${state.fn} x`);
    }
    updateField();
    updateAngleDisplay();
    for(const button of stepButtons)button.disabled=state.angle===(Number(button.dataset.step)<0?-maxAngle:maxAngle);
    for (const button of functionButtons) button.setAttribute('aria-pressed',String(button.dataset.function===state.fn));
    graphRender();
  }

  function pan(units) {
    stopPlayback();
    state.center += units;
    graphRender();
  }

  for (const button of functionButtons) button.addEventListener('click',()=>{
    if(state.fn!==button.dataset.function) stopPlayback();
    state.fn=button.dataset.function;
    render();
  });
  updateUnit();
  angleUnit.addEventListener('change',()=>{err();updateUnit();});
  input.addEventListener('input',updateAngleDisplay);
  for (const button of stepButtons) button.addEventListener('click',()=>{
    changeAngle(limitAngle(state.angle+A.fromPlot(Number(button.dataset.step))));
    followAngle(); updateField(true); err(); render();
  });
  for(const button of [traceButton,mobileTrace])button.addEventListener('click',togglePlayback);
  for (const mode of modes) mode.addEventListener('change',event=>{
    if(!event.target.checked) return;
    state.mode=event.target.value;
    render();
  });
  byId('period-count').addEventListener('change',event=>{
    state.repeatCount=Number(event.target.value);
    graphRender();
  });
  byId('previous').addEventListener('click',()=>pan(-A.halfSpan(state.span)));
  byId('next').addEventListener('click',()=>pan(A.halfSpan(state.span)));
  function revealGraph(){
    if(!desktop.matches)byId('workspace').scrollIntoView({block:'start'});
  }
  byId('show-angle').addEventListener('click',()=>{
    pan(limitTrackingCenter(state.angle)-state.center);
    revealGraph();
    graph.focus({preventScroll:true});
  });
  byId('show-origin').addEventListener('click',()=>{pan(-state.center);revealGraph();});
  byId('reset').addEventListener('click',()=>{
    stopPlayback();
    const currentFn=state.fn;
    Object.assign(state,defaults,{fn:currentFn});
    byId('period-count').value=String(state.repeatCount);
    for(const mode of modes) mode.checked=mode.value===state.mode;
    updateField(true); err(); render();
  });
  const welcome=byId('welcome');
  const guide=byId('guide');
  const themeButtons=[byId('theme'),byId('welcome-theme')];
  function toggleTheme(){
    const dark=document.documentElement.dataset.theme!=='dark';
    document.documentElement.dataset.theme=dark?'dark':'light';
    for(const button of themeButtons){
      button.setAttribute('aria-pressed',String(dark));
      button.textContent=dark?'☀':'☾';
    }
  }
  for(const button of themeButtons)button.addEventListener('click',toggleTheme);
  byId('start').addEventListener('click',()=>welcome.close());
  welcome.addEventListener('close',()=>{
    const firstControl=desktop.matches?functionButtons[0]:byId('workspace');
    firstControl?.focus({preventScroll:true});
  });
  byId('info').addEventListener('click',()=>{
    if(playback?.running)togglePlayback();
    guide.showModal();
    byId('guide-title').focus();
  });
  byId('close-guide').addEventListener('click',()=>guide.close());

  byId('angle-form').addEventListener('submit',event=>{
    event.preventDefault();
    try {
      const angle = angleUnit.value==='degree' ? A.parseDegrees(input.value) : A.parse(input.value);
      if(angle!==limitAngle(angle)){err(angleRangeMessage());return;}
      changeAngle(angle);
      const half=A.halfSpan(state.span);
      if(state.angle<state.center-half||state.angle>state.center+half) state.center=limitTrackingCenter(state.angle);
      updateField(true); err(); render();
      if(!desktop.matches){input.blur();revealGraph();}
    } catch(error) { err(error.message); }
  });
  graph.addEventListener('keydown',event=>{
    if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight') return;
    event.preventDefault();
    pan((event.key==='ArrowLeft'?-1n:1n)*(event.shiftKey?A.halfSpan(state.span):A.steps/2n));
  });
  graph.addEventListener('pointerdown',event=>{
    if(event.button!==0) return;
    const rect=graph.getBoundingClientRect();
    const factor=Math.min(rect.width/picture.width,rect.height/picture.height);
    if(factor<=0) return;
    graphDrag={ id:event.pointerId, x:event.clientX, center:state.center, moved:false, picture, rect, factor };
    graph.setPointerCapture(event.pointerId);
  });
  graph.addEventListener('pointermove',event=>{
    if(graphDrag?.id!==event.pointerId) return;
    const delta=event.clientX-graphDrag.x;
    if(!graphDrag.moved&&Math.abs(delta)<5) return;
    graphDrag.moved=true;
    const { box }=graphDrag.picture;
    const offset=Math.round(-delta/graphDrag.factor*state.span*48/(box.right-box.left));
    pan(graphDrag.center+A.fromPlot(offset)-state.center);
  });
  graph.addEventListener('pointerup',event=>{
    if(graphDrag?.id!==event.pointerId) return;
    const { rect,picture:pending,moved,factor }=graphDrag;
    graphDrag=null;
    if(moved) return;
    const { box,width,height }=pending;
    const px=(event.clientX-rect.left-(rect.width-width*factor)/2)/factor;
    const py=(event.clientY-rect.top-(rect.height-height*factor)/2)/factor;
    if(px<box.left||px>box.right||py<box.top||py>box.bottom+24) return;
    const angle=state.center+A.fromPlot(Math.round(((px-box.left)/(box.right-box.left)-.5)*state.span*48));
    if(angle!==limitAngle(angle)){
      err(angleRangeMessage());
      return;
    }
    err();
    changeAngle(angle);
    render();
  });
  graph.addEventListener('pointercancel',()=>{graphDrag=null;});

  function movePoint(event) {
    const matrix=circle.getScreenCTM();
    if(!matrix) return;
    const cursor=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
    const {cx,cy}=circle._geometry.circle;
    if(Math.hypot(cursor.x-cx,cursor.y-cy)<18) return;
    const phase=A.fromPlot(Math.round(Math.atan2(cy-cursor.y,cursor.x-cx)/A.plotStep));
    const delta=A.mod(phase-state.angle+A.turn/2n,A.turn)-A.turn/2n;
    const angle=limitAngle(state.angle+delta);
    if(angle===state.angle&&!playback) return;
    err();
    changeAngle(angle);
    followAngle();
    render();
  }
  function flushCircleMove() {
    moveFrame=0;
    const event=pendingMove;
    pendingMove=null;
    if(event&&circleDrag===event.pointerId)movePoint(event);
  }
  circle.addEventListener('pointerdown',event=>{
    if(event.button!==0||circleDrag!==undefined) return;
    if(event.pointerType==='touch'&&!desktop.matches&&!event.target.closest('.drag-point'))return;
    event.preventDefault();
    circleDrag=event.pointerId;
    circle.setPointerCapture(event.pointerId);
    movePoint(event);
  });
  circle.addEventListener('pointermove',event=>{
    if(circleDrag!==event.pointerId)return;
    event.preventDefault();
    pendingMove=event;
    if(!moveFrame)moveFrame=requestAnimationFrame(flushCircleMove);
  });
  circle.addEventListener('selectstart',event=>event.preventDefault());
  circle.addEventListener('dragstart',event=>event.preventDefault());
  function stopCircleDrag(event) {
    if(circleDrag!==event.pointerId)return;
    if(moveFrame)cancelAnimationFrame(moveFrame);
    if(event.type==='pointerup')flushCircleMove();
    pendingMove=null;
    moveFrame=0;
    circleDrag=undefined;
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])circle.addEventListener(name,stopCircleDrag);
  const drawingAreas=[circle,graph];
  function drawingSize(){
    return drawingAreas.map(area=>{
      const rect=area.getBoundingClientRect();
      return `${Math.round(rect.width)}:${Math.round(rect.height)}`;
    }).join('|');
  }
  let renderedSize=drawingSize();
  const resize=new ResizeObserver(()=>{
    const size=drawingSize();
    if(size===renderedSize)return;
    renderedSize=size;
    render();
  });
  for(const region of drawingAreas) resize.observe(region);
  render();
  welcome.showModal();
  byId('welcome-title').focus();
})();
