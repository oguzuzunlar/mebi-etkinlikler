(function () {
  'use strict';
  if (window.__simInitialized) return;
  window.__simInitialized = true;

  const slider = document.getElementById('wheelAngle');
  const angle = document.getElementById('wheelReadout');
  const play = document.getElementById('wheelPlay');
  const reset = document.getElementById('wheelReset');
  const ray = document.getElementById('unitRay');
  const arc = document.getElementById('angleArc');
  const thetaText = document.getElementById('thetaText');
  const thetaPill = document.getElementById('thetaPill');
  const sweepCone = document.getElementById('sweepCone');
  const trackedTip = document.getElementById('trackedTip');
  const projCosLine = document.getElementById('projCosLine');
  const projSinLine = document.getElementById('projSinLine');
  const axisProjX = document.getElementById('axisProjX');
  const axisProjY = document.getElementById('axisProjY');
  const perpX = document.getElementById('perpX');
  const perpY = document.getElementById('perpY');
  const cx = 160;
  const cy = 120;
  const r = 82;
  const duration = 20000;
  const limit = 720;
  const number = new Intl.NumberFormat('tr-TR', {maximumFractionDigits: 2});
  let position = 0;
  let frame = null;

  function radText(degrees) {
    if (degrees === 0) return '0 radyan';
    const sign = degrees < 0 ? '−' : '';
    const absDeg = Math.abs(degrees);
    if (absDeg % 15 !== 0) {
      return sign + '≈ ' + number.format(absDeg * Math.PI / 180) + ' radyan';
    }
    let numerator = absDeg / 15;
    let denominator = 12;
    for (const divisor of [2, 2, 3]) {
      if (numerator % divisor === 0) {
        numerator /= divisor;
        denominator /= divisor;
      }
    }
    const multiple = (numerator === 1 ? '' : numerator) + 'π';
    return sign + multiple + (denominator === 1 ? '' : '/' + denominator) + ' radyan';
  }

  function readoutText(rotDegrees) {
    const secs = Math.round(rotDegrees / 5);
    const sectors = Math.round(rotDegrees / 15);
    return secs + ' sn (' + sectors + ' bölme · θ = ' + radText(rotDegrees) + ')';
  }

  function updateSpiralArc(rotDegrees) {
    if (!arc) return;
    if (rotDegrees < 2) {
      arc.setAttribute('d', '');
      if (thetaText) thetaText.setAttribute('opacity', '0');
      if (thetaPill) thetaPill.setAttribute('opacity', '0');
      return;
    }
    const r0 = 15;
    const growthPerDeg = 9 / 360; // Her tam turda (360°) sarmal yarıçapı 9 px genişler
    const steps = Math.max(16, Math.round(rotDegrees / 3.5));
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const deg = (rotDegrees * i) / steps;
      const rad = deg * Math.PI / 180;
      const radDist = r0 + growthPerDeg * deg;
      const px = cx + radDist * Math.cos(rad);
      const py = cy - radDist * Math.sin(rad);
      d += (i === 0 ? 'M ' : ' L ') + px.toFixed(2) + ' ' + py.toFixed(2);
    }
    arc.setAttribute('d', d);

    if (thetaText && thetaPill) {
      const labelDeg = rotDegrees <= 360 ? rotDegrees / 2 : 360 + (rotDegrees - 360) / 2;
      const labelRad = labelDeg * Math.PI / 180;
      const labelDist = r0 + growthPerDeg * rotDegrees + 11;
      const lx = cx + labelDist * Math.cos(labelRad);
      const ly = cy - labelDist * Math.sin(labelRad);
      thetaText.setAttribute('x', lx.toFixed(2));
      thetaText.setAttribute('y', (ly + 3.6).toFixed(2));
      thetaText.setAttribute('opacity', '1');
      thetaPill.setAttribute('x', (lx - 7).toFixed(2));
      thetaPill.setAttribute('y', (ly - 7).toFixed(2));
      thetaPill.setAttribute('opacity', '1');
    }
  }

  function updateSweepCone(totalDeg) {
    if (!sweepCone) return;
    if (totalDeg < 1) {
      sweepCone.setAttribute('d', '');
      return;
    }
    const span = Math.min(18, totalDeg);
    const rad1 = totalDeg * Math.PI / 180;
    const rad2 = (totalDeg - span) * Math.PI / 180;
    const x1 = cx + r * Math.cos(rad1);
    const y1 = cy - r * Math.sin(rad1);
    const x2 = cx + r * Math.cos(rad2);
    const y2 = cy - r * Math.sin(rad2);
    sweepCone.setAttribute('d', 'M ' + cx + ' ' + cy + ' L ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + ' A ' + r + ' ' + r + ' 0 0 0 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z');
  }

  function render(rotDegrees) {
    position = rotDegrees;
    const theta = rotDegrees * Math.PI / 180;
    const x = cx + r * Math.cos(theta);
    const y = cy - r * Math.sin(theta);

    if (ray) {
      ray.setAttribute('x2', x.toFixed(2));
      ray.setAttribute('y2', y.toFixed(2));
    }
    updateSpiralArc(rotDegrees);
    updateSweepCone(rotDegrees);

    if (trackedTip) {
      trackedTip.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ')');
    }
    if (projCosLine) {
      projCosLine.setAttribute('x1', String(cx));
      projCosLine.setAttribute('y1', y.toFixed(2));
      projCosLine.setAttribute('x2', x.toFixed(2));
      projCosLine.setAttribute('y2', y.toFixed(2));
    }
    if (projSinLine) {
      projSinLine.setAttribute('x1', x.toFixed(2));
      projSinLine.setAttribute('y1', String(cy));
      projSinLine.setAttribute('x2', x.toFixed(2));
      projSinLine.setAttribute('y2', y.toFixed(2));
    }
    if (axisProjX) {
      axisProjX.setAttribute('x1', String(cx));
      axisProjX.setAttribute('y1', String(cy));
      axisProjX.setAttribute('x2', x.toFixed(2));
      axisProjX.setAttribute('y2', String(cy));
    }
    if (axisProjY) {
      axisProjY.setAttribute('x1', String(cx));
      axisProjY.setAttribute('y1', String(cy));
      axisProjY.setAttribute('x2', String(cx));
      axisProjY.setAttribute('y2', y.toFixed(2));
    }
    const s = 6.5;
    if (perpX) {
      if (Math.abs(x - cx) > 9 && Math.abs(y - cy) > 9) {
        const dx = x >= cx ? -s : s;
        const dy = y <= cy ? -s : s;
        perpX.setAttribute('d', 'M ' + (x + dx).toFixed(2) + ' ' + cy + ' L ' + (x + dx).toFixed(2) + ' ' + (cy + dy).toFixed(2) + ' L ' + x.toFixed(2) + ' ' + (cy + dy).toFixed(2));
      } else {
        perpX.setAttribute('d', '');
      }
    }
    if (perpY) {
      if (Math.abs(x - cx) > 9 && Math.abs(y - cy) > 9) {
        const dx = x >= cx ? s : -s;
        const dy = y <= cy ? s : -s;
        perpY.setAttribute('d', 'M ' + (cx + dx).toFixed(2) + ' ' + y.toFixed(2) + ' L ' + (cx + dx).toFixed(2) + ' ' + (y + dy).toFixed(2) + ' L ' + cx + ' ' + (y + dy).toFixed(2));
      } else {
        perpY.setAttribute('d', '');
      }
    }

    slider.value = Math.round(rotDegrees);
    const text = readoutText(Number(slider.value));
    if (angle) angle.textContent = text;
    slider.setAttribute('aria-valuetext', text);
  }

  function pause() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    play.textContent = position === limit ? 'Yeniden oynat' : 'Oynat';
  }

  play.addEventListener('click', () => {
    if (frame !== null) {
      pause();
      return;
    }
    if (position >= limit || position < 0) render(0);
    const initial = position;
    let start;
    play.textContent = 'Duraklat';
    function tick(now) {
      if (start === undefined) start = now;
      const degrees = Math.min(limit, initial + (now - start) * limit / duration);
      render(degrees);
      if (degrees === limit) pause();
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  });

  slider.addEventListener('input', () => {
    const selected = Number(slider.value);
    pause();
    render(selected);
    play.textContent = selected === limit ? 'Yeniden oynat' : 'Oynat';
  });

  reset.addEventListener('click', () => {
    pause();
    render(0);
    play.textContent = 'Oynat';
  });

  document.getElementById('examForm').addEventListener('submit', () => pause());
  render(0);
})();
