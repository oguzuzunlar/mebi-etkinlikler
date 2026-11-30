'use strict';

(() => {
  window.MathJax = {
    loader: { load: [] },
    startup: { typeset: false },
    options: { enableMenu: false, enableAssistiveMml: false },
    svg: { fontCache: 'none' },
  };
  const pending = new Map();
  const graphics = new Map();
  let ready = false;

  function tex(value) {
    const match = value.match(/^([+−-]?)(\d*)π(?:\/(\d+))?$/u);
    if (!match) return value === '0' ? '0' : null;
    const [, sign, coefficient, denominator] = match;
    const numerator = `${coefficient}\\text{π}`;
    const magnitude = denominator ? `\\frac{${numerator}}{${denominator}}` : numerator;
    return sign.replace('−','-') + magnitude;
  }

  function render(element, value) {
    const source = tex(value);
    if (!source) return;
    let graphic = graphics.get(source);
    if (!graphic) {
      graphic = window.MathJax.tex2svg(source, { display: false }).querySelector('svg');
      if (!graphic) return;
      if (graphics.size >= 128) graphics.delete(graphics.keys().next().value);
      graphics.set(source,graphic);
    }
    element.replaceChildren(graphic.cloneNode(true));
  }

  function set(element, value) {
    if (element.dataset.mathValue === value) return;
    element.dataset.mathValue = value;
    element.textContent = value;
    if (ready) render(element, value);
    else pending.set(element, value);
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.MathJax.startup?.promise?.then(() => {
      ready = typeof window.MathJax.tex2svg === 'function';
      if (ready) for (const [element, value] of pending) render(element, value);
      pending.clear();
    });
  });
  window.ObservationMath = Object.freeze({ set, tex });
})();
