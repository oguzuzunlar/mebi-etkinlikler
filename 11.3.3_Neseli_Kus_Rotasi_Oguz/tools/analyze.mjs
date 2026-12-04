// Her parametre kombinasyonu için kuşun yolunu simüle eder; hangi kombinasyonların hangi domuzları vurduğunu yazar.
import { LEVELS } from '../src/levels.js';
import { evalG, dG, DEFAULTS } from '../src/math.js';

const BR = 0.32;
const VIS_YMAX = 10.5;

function combos(L) {
  const keys = Object.keys(L.params);
  let out = [{}];
  for (const k of keys) {
    const next = [];
    for (const o of out) for (const v of L.params[k].vals) next.push({ ...o, [k]: v });
    out = next;
  }
  return out.map(o => ({ ...DEFAULTS, ...(L.fixed || {}), ...o }));
}

function hitsBox(b, x, y) {
  const cx = Math.max(b.x - b.w / 2, Math.min(x, b.x + b.w / 2));
  const cy = Math.max(b.y - b.h / 2, Math.min(y, b.y + b.h / 2));
  return Math.hypot(x - cx, y - cy) <= BR;
}

function fly(L, p) {
  const y0 = evalG(p, L.startX);
  if (!(y0 >= L.floor + 0.35 && y0 <= VIS_YMAX - 0.4)) return null;
  const hit = new Set();
  let x = L.startX, stop = 'out';
  for (let i = 0; i < 20000; i++) {
    const y = evalG(p, x);
    if (x > 20 || y > VIS_YMAX + 3 || y < L.floor - 5) break;
    if (y - BR <= L.floor) { stop = 'zemin'; break; }
    let blocked = false;
    L.pigs.forEach((pg, j) => {
      if (Math.hypot(x - pg.x, y - pg.y) <= (pg.king ? 0.6 : 0.5) + BR) hit.add(j);
    });
    for (const b of L.blocks) if ((b.fixed || b.type === 'stone') && hitsBox(b, x, y)) { blocked = true; stop = 'taş'; }
    if (blocked) break;
    const s = dG(p, x);
    x += 0.05 / Math.sqrt(1 + s * s);
  }
  return { hit, stop, y0 };
}

for (const L of LEVELS) {
  const all = combos(L).map(p => ({ p, r: fly(L, p) })).filter(c => c.r);
  const full = all.filter(c => c.r.hit.size === L.pigs.length);
  console.log(`\n== Bölüm ${L.id} ${L.title}: ${L.pigs.length} domuz, ${all.length} geçerli kombinasyon, tek atışta temizleyen: ${full.length}`);
  for (const c of full.slice(0, 8)) console.log('  tek atış:', JSON.stringify(c.p), c.r.stop);
  const partial = all.filter(c => c.r.hit.size > 0 && c.r.hit.size < L.pigs.length);
  console.log('  kısmi vuruş sayısı:', partial.length);
  const best = new Map();
  for (const c of all) { const key = [...c.r.hit].sort().join(','); if (!best.has(key)) best.set(key, c.p); }
  if (L.id === 7) for (const [k, p] of best) console.log('  küme', k, JSON.stringify(p));
  // En az kaç atışla tüm domuzlar? (küçük kümeler için kaba arama)
  const sets = [...best.keys()].map(k => k.split(',').filter(Boolean).map(Number));
  let minShots = Infinity;
  const target = (1 << L.pigs.length) - 1;
  const masks = sets.map(s => s.reduce((m, i) => m | (1 << i), 0));
  const dfs = (cur, n, start) => { if (n >= minShots) return; if (cur === target) { minShots = n; return; } if (n >= 4) return; for (let i = start; i < masks.length; i++) dfs(cur | masks[i], n + 1, i); };
  dfs(0, 0, 0);
  console.log('  en az atış:', minShots, '(hedef minShots:', L.minShots + ')');
}
