'use strict';

(() => {
  const byId = id => document.getElementById(id);
  const math = window.PrincipalMath;
  const drawing = window.ComparisonDrawing;
  const diagram = byId('diagram');
  const principalDiagram = byId('principal-diagram');
  const directedDrawing = drawing.mount(diagram, 'directed');
  const principalDrawing = drawing.mount(principalDiagram, 'principal');
  const initial = { angle: 405, goal: 405, unit: 'degree', running: false, paused: false };
  const state = { ...initial };
  const defaultSpeed = 120;
  let frame = 0;
  let lastFrame = null;
  let elapsed = 0;
  let duration = 0;
  let drag = null;

  function text(id, value) {
    const element = byId(id);
    if (element.textContent !== value) element.textContent = value;
  }

  function format(angle) {
    return math.format(angle, state.unit);
  }

  function directionOf(value) {
    if (value === 0) return 'Dönüş yok';
    return value > 0 ? 'Saat yönünün tersi' : 'Saat yönü';
  }

  function draw() {
    const { goal, angle, unit, running, paused } = state;
    const { alpha, k } = math.decompose(goal);
    const moving = running || paused;
    const progress = moving ? Math.min(elapsed / duration, 1) : 1;
    const shownPrincipal = alpha * progress;
    const period = unit === 'degree' ? '360°' : '2π';
    const unitSuffix = unit === 'radian' ? ' rad' : '';

    directedDrawing.update(angle, goal);
    principalDrawing.update(shownPrincipal, alpha);
    diagram.setAttribute('aria-label', 'Yönlü açı θ = ' + format(angle) + unitSuffix + '. ' + directionOf(goal) + '.');
    principalDiagram.setAttribute('aria-label', 'Esas ölçü α = ' + format(shownPrincipal) + unitSuffix + '. ' + directionOf(alpha) + '.');
    text('actualLabel', 'θ = ' + format(angle) + unitSuffix);
    text('principalValue', 'α = ' + format(shownPrincipal) + unitSuffix);
    text('direction', directionOf(goal));
    text('principal-direction', directionOf(alpha));
    text('comparison-status', moving
      ? 'Dönüşler tamamlandığında ulaşılan konumları karşılaştırınız.'
      : 'İki dönüşün ulaştığı konum aynıdır.');
    text('equation', format(goal) + ' = ' + format(alpha) + (k < 0 ? ' − ' : ' + ') + Math.abs(k) + ' × ' + period);
    text('interval', unit === 'degree' ? '0° ≤ α < 360°' : '0 ≤ α < 2π (radyan)');
    text('play', running ? 'Ⅱ Duraklat' : paused ? '▶ Sürdür' : '▶ İki dönüşü göster');

    byId('angle').value = goal;
    byId('degree').value = Number(goal.toFixed(6));
    const fraction = math.fraction(goal / 180, 3600) || { p: Number((goal / 180).toFixed(6)), q: 1 };
    byId('numerator').value = fraction.p;
    byId('denominator').value = fraction.q;
    byId('play').disabled = goal === 0;
    byId('add').disabled = goal > math.limit - 360;
    byId('subtract').disabled = goal < -math.limit + 360;
    for (const [id, sign] of [['positive-direction', 1], ['negative-direction', -1]]) {
      const button = byId(id);
      button.disabled = goal === 0;
      button.setAttribute('aria-pressed', String(Math.sign(goal) === sign));
    }
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = null;
    if (state.running) {
      state.running = false;
      state.paused = true;
    }
  }

  function setAngle(angle) {
    if (!Number.isFinite(angle)) return;
    pause();
    state.paused = false;
    state.angle = state.goal = math.clamp(angle);
    draw();
  }

  function setUnit(unit) {
    pause();
    state.unit = unit;
    const degrees = unit === 'degree';
    byId('unit').value = unit;
    byId('degreeInput').hidden = !degrees;
    byId('radianInput').hidden = degrees;
    text('subtract', degrees ? '− 360°' : '− 2π');
    text('add', degrees ? '+ 360°' : '+ 2π');
    text('rangeMin', degrees ? '−3600°' : '−20π');
    text('rangeMax', degrees ? '3600°' : '20π');
    text('example-positive', '+' + format(405));
    text('example-negative', format(-315));
    draw();
  }

  function tick(now) {
    if (!state.running) return;
    if (lastFrame !== null) elapsed += Math.min(now - lastFrame, 80);
    lastFrame = now;
    const progress = Math.min(elapsed / duration, 1);
    state.angle = progress === 1 ? state.goal : state.goal * progress;
    if (progress === 1) {
      state.running = false;
      frame = 0;
      lastFrame = null;
      text('live', 'Dönüşler tamamlandı. İki dönüş aynı konuma ulaştı. Esas ölçü ' + format(math.decompose(state.goal).alpha));
    }
    draw();
    if (state.running) frame = requestAnimationFrame(tick);
  }

  function play(speed = defaultSpeed) {
    if (state.running) {
      pause();
      draw();
      return;
    }
    if (!state.goal) return;
    if (!state.paused) {
      state.angle = 0;
      elapsed = 0;
      const { alpha } = math.decompose(state.goal);
      const travel = Math.max(Math.abs(state.goal), alpha);
      duration = Math.max(900, 1000 * travel / speed);
      text('live', '');
    }
    state.running = true;
    state.paused = false;
    lastFrame = null;
    draw();
    frame = requestAnimationFrame(tick);
    const bounds = diagram.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      byId('comparison').scrollIntoView({ block: 'start' });
    }
  }

  function playExample(angle) {
    setAngle(angle);
    play();
  }

  byId('play').onclick = () => play();
  byId('rewind').onclick = () => setAngle(0);
  byId('angle').oninput = event => setAngle(Number(event.target.value));
  byId('degree').onchange = event => event.target.value === '' ? draw() : setAngle(Number(event.target.value));
  byId('unit').onchange = event => setUnit(event.target.value);
  byId('add').onclick = () => setAngle(state.goal + 360);
  byId('subtract').onclick = () => setAngle(state.goal - 360);
  byId('positive-direction').onclick = () => setAngle(Math.abs(state.goal));
  byId('negative-direction').onclick = () => setAngle(-Math.abs(state.goal));
  byId('example-positive').onclick = () => playExample(405);
  byId('example-negative').onclick = () => playExample(-315);

  function fromFraction() {
    const numerator = byId('numerator').value;
    const denominator = byId('denominator').value;
    const p = Number(numerator);
    const q = Number(denominator);
    if (!numerator || !denominator || !Number.isInteger(p) || !Number.isInteger(q) || q < 1 || q > 3600) {
      draw();
      return;
    }
    setAngle(180 * p / q);
  }

  for (const id of ['numerator', 'denominator']) byId(id).onchange = fromFraction;

  function toggleTheme() {
    const root = document.documentElement;
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    for (const id of ['theme', 'introTheme']) {
      text(id, dark ? '☀' : '☾');
      byId(id).setAttribute('aria-label', dark ? 'Gündüz temasına geçiniz' : 'Gece temasına geçiniz');
    }
  }

  const welcome = byId('welcome');
  const usage = byId('usage');
  byId('theme').onclick = byId('introTheme').onclick = toggleTheme;
  byId('help').onclick = () => {
    pause();
    draw();
    usage.showModal();
    byId('usageTitle').focus();
  };
  byId('done').onclick = () => usage.close();
  byId('start').onclick = () => welcome.close();
  byId('reset').onclick = () => {
    pause();
    Object.assign(state, initial);
    setUnit(initial.unit);
  };

  function pointerAngle(event) {
    const matrix = diagram.getScreenCTM();
    if (!matrix) return null;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const dx = p.x - drawing.geometry.x;
    const dy = drawing.geometry.y - p.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 30 || distance > drawing.geometry.radius + 30) return null;
    return Math.atan2(dy, dx) * 180 / Math.PI;
  }

  const shortestDelta = (from, to) => ((to - from + 180) % 360 + 360) % 360 - 180;
  diagram.addEventListener('pointerdown', event => {
    if (event.button !== 0 || drag) return;
    const angle = pointerAngle(event);
    if (angle === null) return;
    const from = math.decompose(state.angle).alpha;
    drag = { id: event.pointerId, angle };
    diagram.setPointerCapture(event.pointerId);
    setAngle(state.angle + shortestDelta(from, angle));
    event.preventDefault();
  });
  diagram.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const angle = pointerAngle(event);
    if (angle === null) return;
    const delta = shortestDelta(drag.angle, angle);
    drag.angle = angle;
    setAngle(state.angle + delta);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    diagram.addEventListener(name, event => {
      if (event.pointerId === drag?.id) drag = null;
    });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.running) {
      pause();
      draw();
    }
  });

  setUnit(initial.unit);
  welcome.showModal();
  byId('welcomeTitle').focus();
})();
