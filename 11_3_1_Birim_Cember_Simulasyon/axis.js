'use strict';

(() => {
  const unitsPerDegree = 1000n;
  const steps = 180n * unitsPerDegree;
  const unitsPerPlotStep = steps / 48n;
  const step = Math.PI / Number(steps);
  const plotStep = Math.PI / 48;
  const turn = 2n * steps;
  const toPlot = units => Number(units) / Number(unitsPerPlotStep);
  const fromPlot = value => BigInt(Math.round(value * Number(unitsPerPlotStep)));
  const halfSpan = span => BigInt(span) * steps / 2n;

  function mod(n, d) { return ((n % d) + d) % d; }
  function gcd(a, b) {
    while (b !== 0n) [a, b] = [b, a % b];
    return a;
  }

  function label(units) {
    if (units === 0n) return '0';
    const positive = units < 0n ? -units : units;
    const divisor = gcd(positive, steps);
    const numerator = positive / divisor;
    const denominator = steps / divisor;
    return `${units < 0n ? '−' : ''}${numerator === 1n ? '' : numerator}π${denominator === 1n ? '' : '/' + denominator}`;
  }

  function degreeLabel(units) {
    const positive = units < 0n ? -units : units;
    const fraction = String(positive % unitsPerDegree).padStart(3, '0').replace(/0+$/, '');
    return `${units < 0n ? '−' : ''}${positive / unitsPerDegree}${fraction ? ',' + fraction : ''}`;
  }

  function parseDegrees(input) {
    const match = input.trim().replace(/−/g, '-').match(/^([+-]?)(\d+)(?:[,.](\d{1,3}))?\s*°?$/u);
    if (!match) throw new Error('Derece cinsinden bir sayı yaz. Örneğin −450 veya 22,5. Virgülden sonra en çok üç basamak kullan.');
    const [, sign, whole, fraction = ''] = match;
    const units = BigInt(whole) * unitsPerDegree + BigInt(fraction.padEnd(3, '0'));
    return sign === '-' ? -units : units;
  }

  function parse(input) {
    const value = input.trim().toLowerCase().replace(/−/g, '-').replace(/pi/g, 'π').replace(/\s+/g, '');
    if (/^[+-]?0+$/.test(value)) return 0n;
    const match = value.match(/^([+-]?)(\d*)π(?:\/(\d{1,6}))?$/u);
    if (!match) throw new Error('0 veya π içeren bir değer yaz. Örneğin −100π, π/2 ya da 250π.');
    const denominator = BigInt(match[3] || '1');
    const units = BigInt(match[2] || '1') * steps;
    if (denominator === 0n || units % denominator !== 0n) throw new Error('Bu kesri seçemiyoruz. π/3, π/4 veya 5π/12 gibi bir değer yaz.');
    return (match[1] === '-' ? -units : units) / denominator;
  }

  function periodBlock(fn, angle) {
    const length = fn === 'sin' || fn === 'cos' ? turn : steps;
    const offset = fn === 'tan' ? -steps / 2n : 0n;
    const start = angle - mod(angle - offset, length);
    return { start, end: start + length, length, open: fn === 'tan' || fn === 'cot' };
  }

  window.ObservationAxis = Object.freeze({ steps, step, plotStep, turn, toPlot, fromPlot, halfSpan, mod, label, parse, degreeLabel, parseDegrees, periodBlock });
})();
