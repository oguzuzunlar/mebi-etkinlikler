// g(x) = k · a^(m·x + r) + s   (11. sınıf, üstel fonksiyonlar ve grafik dönüşümleri)
export const DEFAULTS = { a: 2, k: 1, m: 1, r: 0, s: 0 };

export const evalG = (p, x) => p.k * Math.pow(p.a, p.m * x + p.r) + p.s;
export const dG = (p, x) => p.k * Math.log(p.a) * p.m * Math.pow(p.a, p.m * x + p.r);

const MINUS = '\u2212';

// Sayıyı Türkçe, okunaklı biçimde yazar: tam sayı, basit kesir ya da virgüllü ondalık.
export function num(v) {
  if (!isFinite(v)) return v > 0 ? '+∞' : v < 0 ? MINUS + '∞' : '?';
  const sign = v < 0 ? MINUS : '';
  const a = Math.abs(v);
  if (Math.abs(a - Math.round(a)) < 1e-9) return sign + Math.round(a);
  for (const d of [2, 3, 4, 8]) {
    const n = a * d;
    if (Math.abs(n - Math.round(n)) < 1e-9 && Math.round(n) < 40) return sign + Math.round(n) + '/' + d;
  }
  if (a >= 1000) return sign + Math.round(a);
  return sign + (Math.round(a * 100) / 100).toString().replace('.', ',');
}

// Ondalık yazım (kesre çevirmeden)
export const dec = v => (Math.round(v * 100) / 100).toString().replace('.', ',').replace('-', '\u2212');

// Sayıyı yerel MathML düğümüne dönüştürür
export function numMML(v, parensIfFrac = false) {
  const s = num(v);
  if (s.includes('/')) {
    const neg = s.startsWith(MINUS);
    const body = neg ? s.slice(1) : s;
    const [n, d] = body.split('/');
    const core = `${neg ? '<mo>' + MINUS + '</mo>' : ''}<mfrac><mn>${n}</mn><mn>${d}</mn></mfrac>`;
    return parensIfFrac ? `<mrow><mo>(</mo>${core}<mo>)</mo></mrow>` : `<mrow>${core}</mrow>`;
  }
  if (s.startsWith(MINUS)) return `<mrow><mo>${MINUS}</mo><mn>${s.slice(1)}</mn></mrow>`;
  return `<mn>${s}</mn>`;
}

export function chipHTML(v) {
  return `<math>${numMML(v, false)}</math>`;
}

const SLOT = '<mtext class="f-slot">\u00A0</mtext>';

export function formulaHTML(p, active, varX = 'x', fnName = 'g', chosen = null) {
  const cls = key => `tok t-${key}${active.has(key) ? ' on' : ''}`;
  const isBlank = key => active.has(key) && chosen && !chosen.has(key);
  const vx = `<mi mathvariant="normal">${varX}</mi>`;

  const baseNode = isBlank('a')
    ? `<mrow class="tok t-a">${SLOT}</mrow>`
    : `<mrow class="${cls('a')}">${numMML(p.a, true)}</mrow>`;

  let mxNode;
  if (isBlank('m')) {
    mxNode = `<mrow class="tok t-m">${SLOT}<mo>·</mo>${vx}</mrow>`;
  } else if (p.m === 1) {
    mxNode = vx;
  } else if (p.m === -1) {
    mxNode = `<mrow class="${cls('m')}"><mo lspace="0" rspace="0">${MINUS}</mo>${vx}</mrow>`;
  } else if (p.m === 0.5) {
    mxNode = `<mrow class="${cls('m')}"><mfrac>${vx}<mn>2</mn></mfrac></mrow>`;
  } else if (p.m === -0.5) {
    mxNode = `<mrow class="${cls('m')}"><mo lspace="0" rspace="0">${MINUS}</mo><mfrac>${vx}<mn>2</mn></mfrac></mrow>`;
  } else {
    mxNode = `<mrow class="${cls('m')}">${numMML(p.m, false)}${vx}</mrow>`;
  }

  let expNode = mxNode;
  if (isBlank('r')) {
    expNode = `<mrow>${mxNode}<mo>+</mo><mrow class="tok t-r">${SLOT}</mrow></mrow>`;
  } else if (p.r !== 0) {
    const op = p.r < 0 ? MINUS : '+';
    expNode = `<mrow>${mxNode}<mo>${op}</mo><mrow class="${cls('r')}"><mn>${Math.abs(p.r)}</mn></mrow></mrow>`;
  }

  const powNode = `<msup>${baseNode}${expNode}</msup>`;

  let rhs = '';
  if (isBlank('k')) {
    rhs += `<mrow class="tok t-k">${SLOT}</mrow><mo>·</mo>`;
  } else if (p.k === -1) {
    rhs += `<mo class="${cls('k')}" lspace="0" rspace="0">${MINUS}</mo>`;
  } else if (p.k !== 1) {
    rhs += `<mrow class="${cls('k')}">${numMML(p.k, false)}</mrow><mo>·</mo>`;
  }
  rhs += powNode;

  if (isBlank('s')) {
    rhs += `<mo>+</mo><mrow class="tok t-s">${SLOT}</mrow>`;
  } else if (p.s !== 0) {
    const op = p.s < 0 ? MINUS : '+';
    rhs += `<mo>${op}</mo><mrow class="${cls('s')}"><mn>${Math.abs(p.s)}</mn></mrow>`;
  }

  return `<math><mi mathvariant="normal">${fnName}</mi><mo>(</mo>${vx}<mo>)</mo><mo>=</mo>${rhs}</math>`;
}

export function describe(p) {
  const dir = p.k * p.m * Math.log(p.a);
  return {
    increasing: dir > 0,
    boundary: p.s,
    range: p.k > 0 ? `(${num(p.s)}, +∞)` : `(−∞, ${num(p.s)})`
  };
}
