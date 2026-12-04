import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { LEVELS, THEMES } from './levels.js';
import { DEFAULTS, evalG, dG, num, dec, chipHTML, formulaHTML, describe } from './math.js';
import * as GFX from './gfx.js';
import { initAudio, sfx, setMuted, isMuted } from './audio.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BR = 0.3;            // leyleğin çarpışma yarıçapı
const BIRD_VIS = 0.42;     // kuşun görsel yarıçapı
const MAX_PULL = 2.6;
const FIXED_DT = 1 / 60;
const DENS = { wood: 0.9, ice: 0.5, stone: 2.6 };
const HP = { wood: 26, ice: 9, stone: Infinity };
const PARAM_ORDER = ['a', 'k', 'm', 'r', 's'];
const PLABEL = {
  a: ['Taban (a)', ''], k: ['k katsayısı', ''], m: ['m katsayısı', ''],
  r: ['r sabiti', ''], s: ['s sabiti', '']
};

// ---------- Kayıt ----------
const SAVE_KEY = 'ustel-kuslar-v1';
let save = { stars: [], best: [] };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s && Array.isArray(s.stars)) save = { stars: s.stars, best: s.best || [] }; } catch (e) { /* depolama kapalı olabilir */ }
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* yok say */ } };
const unlockAll = /[?&]all/.test(location.search);
const isUnlocked = i => unlockAll || i === 0 || (save.stars[i - 1] || 0) > 0;

// ---------- MEBİ Tamamlanma Sinyali ----------
function sinyalYolla() {
  var result = { completion: true };
  try {
    if (window.parent && window.parent.frames) {
      for (var i = 0; i < window.parent.frames.length; i++) {
        var f = window.parent.frames[i];
        if (f && typeof f.onCompleted === 'function') {
          f.onCompleted(result);
          console.log('%c[Sinyal Başarıyla İletildi] parent.frames[' + i + '].onCompleted', 'background: #27ae60; color: #fff; padding: 4px 8px; border-radius: 4px; font-weight: bold;');
          return true;
        }
      }
    }
  } catch (error) {
    console.warn('[Sinyal Hatası]', error);
  }
  return false;
}

// ---------- Gündüz / Gece Teması ----------
let uiTheme = 'light';
function applyStageSky() {
  if (!S.L) return;
  const th = THEMES[S.L.world];
  const sky = uiTheme === 'dark' ? (th.nightSky || th.sky) : th.sky;
  stage.style.background = `linear-gradient(180deg, ${sky[0]} 0%, ${sky[1]} 100%)`;
  scene.fog = new THREE.Fog(new THREE.Color(sky[1]), 45, 190);
}
function applyTheme(next) {
  uiTheme = next === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = uiTheme;
  const dark = uiTheme === 'dark';
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = dark ? '☀' : '🌙';
    btn.setAttribute('aria-label', dark ? 'Gündüz temasına geç' : 'Gece temasına geç');
  });
  applyStageSky();
}

// ---------- Three.js ----------
const stage = $('stage'), ov = $('ov'), octx = ov.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, alpha: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, 1, 1, 500);
const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
const sunLight = new THREE.DirectionalLight(0xffffff, 2.1);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.bias = -0.0004;
sunLight.shadow.normalBias = 0.03;
scene.add(hemi, sunLight, sunLight.target);
const particles = new GFX.Particles(scene);
const raycaster = new THREE.Raycaster();
const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const _v = new THREE.Vector3();
let SW = 800, SH = 450, DPR = 1;

// ---------- Oyun durumu ----------
const S = {
  mode: 'title', phase: 'idle', li: 0, L: null, p: { ...DEFAULTS }, active: new Set(),
  ents: [], queue: [], pigsAlive: 0, birdsLeft: 0, birdsTotal: 0, shots: 0, score: 0, hintsShown: 0,
  time: 0, simT: 0, acc: 0, bird: null, waiting: [], drag: null, popups: [], shake: 0, winAt: 0, over: false,
  exactAll: true, exactCount: 0, lastHit: null, cam: { cx: 7, cy: 4.5, dist: 30 }, vis: { xmin: -3, xmax: 17, ymin: -1.5, ymax: 10.5 },
  start: { x: 0, y: 1, valid: true, rawY: 1 }, clouds: [], sling: null, root: null, world: null, mat: null, settleT: 0
};

function resize() {
  const r = stage.getBoundingClientRect();
  SW = Math.max(2, r.width); SH = Math.max(2, r.height);
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(DPR);
  renderer.setSize(SW, SH, false);
  ov.width = Math.round(SW * DPR); ov.height = Math.round(SH * DPR);
  camera.aspect = SW / SH;
  fitCamera();
}

function fitCamera() {
  const L = S.L || LEVELS[0], v = L.view;
  const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const PAD = 1.6;
  const W = v.xmax - v.xmin + PAD, H = v.ymax - v.ymin;
  const dist = Math.max(H / (2 * t), W / (2 * t * camera.aspect));
  const cx = (v.xmin - PAD + v.xmax) / 2, cy = (v.ymin + v.ymax) / 2;
  S.cam = { cx, cy, dist };
  const hh = dist * t, hw = hh * camera.aspect;
  S.vis = { xmin: cx - hw, xmax: cx + hw, ymin: cy - hh, ymax: cy + hh };
  const R = Math.hypot(hw, hh) + 3;
  const sc = sunLight.shadow.camera;
  sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 1; sc.far = 120;
  sc.updateProjectionMatrix();
  camera.updateProjectionMatrix();
  placeCamera(0);
}

function placeCamera(t) {
  const { cx, cy, dist } = S.cam;
  const sway = S.mode === 'title' ? 1 : 0;
  const sx = Math.sin(t * 0.23) * 0.22 * sway + (S.shakeX || 0), sy = Math.cos(t * 0.19) * 0.1 * sway + (S.shakeY || 0);
  camera.position.set(cx + sx, cy + sy, dist);
  camera.lookAt(cx + sx, cy + sy, 0);
  camera.updateMatrixWorld();
  sunLight.position.set(cx - 7, cy + 15, 20);
  sunLight.target.position.set(cx, cy - 2, 0);
}

const proj = (x, y) => { _v.set(x, y, 0).project(camera); return [(_v.x * 0.5 + 0.5) * SW, (-_v.y * 0.5 + 0.5) * SH]; };

function pointerWorld(e) {
  const r = ov.getBoundingClientRect();
  raycaster.setFromCamera({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: -(((e.clientY - r.top) / r.height) * 2 - 1) }, camera);
  const out = new THREE.Vector3();
  raycaster.ray.intersectPlane(plane, out);
  return out;
}

// ---------- Bölüm kurulumu ----------
function clearLevel() {
  if (S.root) {
    scene.remove(S.root);
    S.root.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose());
    });
  }
  particles.clear();
  S.root = null; S.world = null; S.ents = []; S.queue = []; S.bird = null; S.waiting = []; S.popups = []; S.drag = null; S.sling = null; S.grown = [];
}

function angleOf(body) { return 2 * Math.atan2(body.quaternion.z, body.quaternion.w); }

function mkBody(shape, x, y, mass) {
  const b = new CANNON.Body({ mass, shape, material: S.mat, position: new CANNON.Vec3(x, y, 0) });
  b.linearFactor.set(1, 1, 0);
  b.angularFactor.set(0, 0, 1);
  b.allowSleep = true;
  b.sleepSpeedLimit = 0.25;
  b.sleepTimeLimit = 0.4;
  b.linearDamping = 0.02;
  b.angularDamping = 0.1;
  return b;
}

function buildLevel(li) {
  clearLevel();
  const L = LEVELS[li], th = THEMES[L.world];
  S.li = li; S.L = L;
  S.p = { ...DEFAULTS, ...(L.fixed || {}) };
  for (const k in L.params) S.p[k] = L.params[k].def;
  S.active = new Set(Object.keys(L.params));
  S.chosen = new Set();
  applyStageSky();
  hemi.color.set(th.hemi[0]); hemi.groundColor.set(th.hemi[1]); hemi.intensity = th.hemi[2];
  sunLight.color.set(th.light); sunLight.intensity = L.world === 'night' ? 1.5 : 2.1;

  S.root = new THREE.Group(); scene.add(S.root);
  S.world = new CANNON.World({ gravity: new CANNON.Vec3(0, -22, 0) });
  S.world.allowSleep = true;
  S.world.solver.iterations = 24;
  S.mat = new CANNON.Material('m');
  S.world.defaultContactMaterial.friction = 0.6;
  S.world.defaultContactMaterial.restitution = 0.06;

  const sc = GFX.buildScenery(S.root, th, L.world, L.floor, L.view);
  S.clouds = sc.clouds;

  const ground = mkBody(new CANNON.Box(new CANNON.Vec3(150, 15, 6)), (L.view.xmin + L.view.xmax) / 2, L.floor - 15, 0);
  S.world.addBody(ground);

  for (const b of L.blocks) addBlock(b);
  L.pigs.forEach((p, i) => addPig(p, i));
  S.pigsAlive = L.pigs.length;

  // Sapan
  const sling = GFX.makeSlingPost();
  S.root.add(sling);
  const bandMat = new THREE.MeshStandardMaterial({ color: 0x3a1f0c, roughness: 0.8 });
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 6);
  const bandL = new THREE.Mesh(cyl, bandMat), bandR = new THREE.Mesh(cyl, bandMat);
  bandL.castShadow = bandR.castShadow = true;
  S.root.add(bandL, bandR);
  S.sling = { group: sling, bandL, bandR };

  S.birdsTotal = L.birds; S.birdsLeft = L.birds; S.shots = 0; S.score = 0; S.hintsShown = 0;
  S.simT = 0; S.acc = 0; S.winAt = 0; S.over = false; S.exactAll = true; S.exactCount = 0; S.lastHit = null; S.phase = 'idle';
  S.birdHappyUntil = 0; S.joyTick = 0;
  S.trail = []; S.showCurve = false;

  // Bekleyen kuşlar
  for (let i = 0; i < L.birds - 1; i++) {
    const m = GFX.makeBird(BIRD_VIS);
    m.traverse(o => { if (o.isMesh) o.castShadow = true; });
    S.root.add(m);
    S.waiting.push({ mesh: m, x: L.startX - 1.5 - i * 0.85, ph: i * 1.7 });
    m.position.set(L.startX - 1.5 - i * 0.85, L.floor + BIRD_VIS, 0.3);
  }
  S.bird = null;
  updateStart();
  loadNextBird(true);
  fitCamera();
  buildControls();
  updatePanel();
  updateHud();
}

function addBlock(b) {
  const fixed = !!b.fixed;
  const mass = fixed ? 0 : b.w * b.h * DENS[b.type];
  const body = mkBody(new CANNON.Box(new CANNON.Vec3(b.w / 2, b.h / 2, 0.5)), b.x, b.y, mass);
  const mesh = GFX.makeBlock(b.type, fixed, b.w, b.h);
  mesh.position.set(b.x, b.y, 0);
  S.root.add(mesh);
  S.world.addBody(body);
  if (mass > 0) body.sleep();
  const ent = { kind: 'block', type: b.type, fixed, w: b.w, h: b.h, body, mesh, hp: HP[b.type], cool: 0, dead: false };
  body.addEventListener('collide', ev => {
    if (fixed || S.simT < 1 || ent.dead) return;
    const v = Math.abs(ev.contact.getImpactVelocityAlongNormal());
    if (v > 9 && ent.hp !== Infinity) { ent.hp -= (v - 6) * 2.2; if (ent.hp <= 0) S.queue.push(ent); else if (v > 6) sfx[ent.type === 'ice' ? 'ice' : 'wood'](); }
  });
  S.ents.push(ent);
}

function addPig(p, index) {
  const r = p.king ? 0.6 : 0.5;
  const mesh = GFX.makeDrop(r, { king: !!p.king });
  mesh.position.set(p.x, p.y, 0);
  S.root.add(mesh);
  // Su damlaları havada asılı duran toplanabilir hedeflerdir: sabit gövde
  const body = mkBody(new CANNON.Sphere(r), p.x, p.y, 0); // dünyaya eklenmez: yalnızca konum tutar
  const ent = { kind: 'pig', r, king: !!p.king, body, mesh, spec: p, index, dead: false, ph: Math.random() * 6 };
  S.ents.push(ent);
}

// ---------- Rampa ve leylek ----------
function updateStart() {
  // Rampa sabit durur; fonksiyon değişince leylek yer değiştirmez, rota ancak uçuş başlayınca görünür.
  const L = S.L, x0 = L.startX, y = L.floor + 1.8;
  S.start = { x: x0, y };
  const post = S.sling.group.userData;
  const top = y - 0.45, h = Math.max(0.5, top - L.floor);
  post.post.scale.y = h; post.post.position.set(x0, L.floor + h / 2, 0);
  post.base.position.set(x0, L.floor + 0.12, 0);
  post.forkL.position.set(x0 - 0.2, top + 0.33, 0); post.forkL.rotation.z = 0.28;
  post.forkR.position.set(x0 + 0.2, top + 0.33, 0); post.forkR.rotation.z = -0.28;
  S.tips = [{ x: x0 - 0.3, y: top + 0.68 }, { x: x0 + 0.3, y: top + 0.68 }];
}

function loadNextBird(initial = false) {
  const L = S.L;
  let mesh, fx, fy;
  const w = S.waiting.shift();
  if (w) { mesh = w.mesh; fx = w.x; fy = L.floor + BIRD_VIS; }
  else { mesh = GFX.makeBird(BIRD_VIS); S.root.add(mesh); fx = L.startX - 2; fy = L.floor + BIRD_VIS; }
  mesh.traverse(o => { if (o.isMesh) o.castShadow = true; });
  S.bird = { mesh, x: fx, y: fy, mode: 'enter', enterT: 0, fx, fy, pull: 0, body: null, still: 0, physT: 0, speed: 0, t: 0, tx: 1, ty: 0 };
  mesh.position.set(fx, fy, 0.3);
  if (initial) { S.bird.mode = 'idle'; S.bird.x = S.start.x; S.bird.y = S.start.y; }
}

function birdTarget() {
  const b = S.bird;
  const pull = clamp(b.pull, 0, MAX_PULL);
  return { x: S.start.x - pull, y: S.start.y, pull };
}

function allParamsChosen() {
  return S.L ? Object.keys(S.L.params).every(k => S.chosen && S.chosen.has(k)) : false;
}

function fire(pw = 0.55) {
  const b = S.bird;
  if (S.mode !== 'play' || S.phase !== 'aim' || !b || b.mode !== 'idle') return;
  if (!allParamsChosen()) { toast('Önce boş parametreleri seçiniz.'); return; }
  initAudio();
  b.mode = 'curve'; b.speed = 8 + 10 * clamp(pw, 0, 1); b.t = 0;
  // Kuş önce sapandan eğrinin başlangıç noktasına geçer, sonra grafiği izler.
  const y0 = evalG(S.p, S.L.startX);
  b.transfer = 0; b.fromX = b.x; b.fromY = b.y;
  b.toY = isFinite(y0) ? clamp(y0, S.L.floor - 2, S.vis.ymax + 3) : S.start.y;
  S.trail = []; S.showCurve = false;
  S.birdsLeft--; S.shots++; S.phase = 'fly'; S.lastHit = null; S.settleT = 0;
  sfx.launch();
  setLocked(true);
  updateHud(); updatePanel();
}

const hits = (e, x, y) => {
  const b = e.body;
  if (e.kind === 'pig') return Math.hypot(x - b.position.x, y - b.position.y) <= e.r + BR;
  const a = -angleOf(b), c = Math.cos(a), s = Math.sin(a);
  const dx = x - b.position.x, dy = y - b.position.y;
  const lx = dx * c - dy * s, ly = dx * s + dy * c;
  return Math.hypot(lx - clamp(lx, -e.w / 2, e.w / 2), ly - clamp(ly, -e.h / 2, e.h / 2)) <= BR;
};

function updateCurve(dt) {
  const b = S.bird, L = S.L, v = S.vis;
  if (b.transfer < 0.3) {
    b.transfer += dt;
    const k = Math.min(1, b.transfer / 0.3), e = k * k * (3 - 2 * k);
    b.x = b.fromX + (L.startX - b.fromX) * e;
    b.y = b.fromY + (b.toY - b.fromY) * e;
    if (k < 1) return;
    b.x = L.startX;
  }
  b.t += dt;
  const spd = b.speed * Math.min(1, 0.35 + b.t * 3.2);
  let rem = spd * dt, x = b.x, y = b.y;
  while (rem > 1e-6) {
    const step = Math.min(rem, 0.12); rem -= step;
    const sl = dG(S.p, x), n = Math.sqrt(1 + sl * sl);
    x += step / n; y = evalG(S.p, x);
    b.tx = 1 / n; b.ty = sl / n;
    if (isFinite(y) && y < S.vis.ymax + 6) S.trail.push([x, y]);
    if (!isFinite(y) || x > v.xmax + 3 || y > v.ymax + 5 || y < L.floor - 6) { b.x = x; b.y = y; endBird('out'); return; }
    if (y - BR <= L.floor) { b.x = x; b.y = y; hitSolid(x, y, 'zemin'); return; }
    if (contacts(x, y)) { b.x = x; b.y = y; return; }
  }
  b.x = x; b.y = y;
  if (Math.random() < 0.5) particles.spawn(x - b.tx * 0.3, y - b.ty * 0.3, 0xffffff, 1, 0.6, 0.1, { grav: 0, life: 0.45, grow: 1.2 });
}

function contacts(x, y) {
  const b = S.bird;
  for (const e of S.ents) {
    if (e.dead || !hits(e, x, y)) continue;
    if (e.kind === 'pig') { killPig(e, 'bird'); continue; }
    if (e.fixed || e.type === 'stone') {
      if (!e.fixed) { e.body.wakeUp(); e.body.velocity.set(b.tx * b.speed * 0.4, b.ty * b.speed * 0.4, 0); }
      hitSolid(x, y, 'taş');
      return true;
    }
    if (e.cool > 0) continue;
    e.cool = 0.14;
    e.hp -= e.type === 'ice' ? 99 : b.speed * 1.5;
    e.body.wakeUp();
    e.body.velocity.set(b.tx * b.speed * 0.75, b.ty * b.speed * 0.75 + 1.5, 0);
    e.body.angularVelocity.set(0, 0, -2 + Math.random() * 1);
    S.shake = Math.max(S.shake, 0.18);
    if (e.hp <= 0) breakBlock(e); else { sfx[e.type === 'ice' ? 'ice' : 'wood'](); particles.spawn(x, y, e.type === 'ice' ? 0xbfe9ff : 0xd9a05b, 5, 4, 0.1); }
  }
  return false;
}

function hitSolid(x, y, why) {
  const b = S.bird;
  S.lastHit = { why, x, y };
  const body = mkBody(new CANNON.Sphere(BR), x, y, 1.6);
  const vx = b.tx * b.speed * 0.3, vy = why === 'zemin' ? Math.abs(b.ty * b.speed) * 0.25 + 1 : b.ty * b.speed * 0.2;
  body.velocity.set(-Math.abs(vx) * 0.2 + vx * 0.5, vy, 0);
  body.angularVelocity.set(0, 0, -4);
  body.addEventListener('collide', ev => { if (Math.abs(ev.contact.getImpactVelocityAlongNormal()) > 4) sfx.stone(); });
  S.world.addBody(body);
  b.body = body; b.mode = 'phys'; b.physT = 0; b.still = 0;
  sfx.stone();
  S.shake = Math.max(S.shake, 0.35);
  particles.spawn(x, y, 0xcfd6e0, 10, 5, 0.12);
}

function endBird() {
  const b = S.bird;
  if (!b || b.mode === 'done') return;
  if (b.body) { S.world.removeBody(b.body); b.body = null; }
  particles.spawn(b.x, clamp(b.y, S.L.floor, S.vis.ymax), 0xffffff, 8, 4, 0.1, { life: 0.7, grav: 4 });
  S.root.remove(b.mesh);
  b.mode = 'done';
  S.showCurve = true;
  S.phase = 'settle'; S.settleT = 0;
}

// ---------- Hasar ----------
function popup(x, y, text, color = '#fff', size = 22) { S.popups.push({ x, y, text, color, size, t: 0, life: 1.5 }); }

function killPig(e, by) {
  if (e.dead) return;
  e.dead = true; S.pigsAlive--;
  const { x, y } = e.body.position;
  S.root.remove(e.mesh);
  const sap = GFX.makeSapling(e.king ? 1.5 : 1);
  const near = S.grown.filter(g => Math.abs(g.x - e.spec.x) < 0.7).length;
  sap.position.set(e.spec.x, S.L.floor, -1.35 - near * 0.45);
  sap.userData.sapling.scale.setScalar(0.01);
  S.root.add(sap);
  S.grown.push({ mesh: sap, t: 0, ph: e.ph, x: e.spec.x, base: e.king ? 1.5 : 1 });
  const gy = evalG(S.p, e.spec.x);
  const exact = by === 'bird' && isFinite(gy) && Math.abs(gy - e.spec.y) < 0.2;
  S.score += 5000;
  popup(x, y + 0.8, '+5000', '#ffe27a');
  if (by === 'bird') {
    if (exact) { S.exactCount++; S.score += 2500; popup(x, y + 1.5, 'TAM HEDEF!', '#7dffd8', 26); sfx.exact(); }
    else S.exactAll = false;
  } else S.exactAll = false;
  particles.spawn(x, y, 0x7fd3ff, 12, 5, 0.12, { grav: 8 });
  particles.spawn(x, y, 0xffffff, 8, 4, 0.1, { grav: 1, life: 1 });
  particles.spawn(x, y, 0xffd24a, 7, 4, 0.12, { grav: 1.2 });
  particles.spawn(x, y, 0xff85b3, 6, 3.5, 0.11, { grav: 1.0 });
  particles.spawn(x, S.L.floor + 0.3, 0x6bd44a, 10, 4, 0.12, { grav: 4 });
  S.birdHappyUntil = S.time + 1.3;
  popup(x - 0.5, y + 1.2, '♪', '#ffd24a', 24);
  sfx.pig();
  S.shake = Math.max(S.shake, 0.3);
  updateHud(); updatePanel();
}

function breakBlock(e) {
  if (e.dead) return;
  e.dead = true;
  const { x, y } = e.body.position;
  S.world.removeBody(e.body); S.root.remove(e.mesh);
  const leaf = e.type === 'ice' ? 0xcfeeff : 0x7bd65a;
  particles.spawn(x, y, leaf, 12, 5, 0.12, { grav: 3 });
  particles.spawn(x, y, e.type === 'ice' ? 0xffffff : 0xfff3a0, 8, 4, 0.1, { grav: 1, life: 1.1 });
  particles.spawn(x, y, 0xffffff, 3, 2, 0.25, { grav: 0, grow: 2, life: 0.6 });
  S.score += 500;
  popup(x, y + 0.3, '+500', '#fff', 15);
  sfx[e.type === 'ice' ? 'ice' : 'wood']();
  S.shake = Math.max(S.shake, 0.22);
  updateHud();
}

// ---------- Güncelleme ----------
function update(dt) {
  S.time += dt;
  for (const c of S.clouds) { c.mesh.position.x += c.speed * dt; if (c.mesh.position.x > S.cam.cx + 70) c.mesh.position.x -= 140; }
  S.shake = Math.max(0, S.shake - dt * 1.2);
  S.shakeX = (Math.random() - 0.5) * S.shake * 0.6; S.shakeY = (Math.random() - 0.5) * S.shake * 0.6;
  placeCamera(S.time);
  if (!S.world) return;

  if (S.mode === 'play' || S.mode === 'title') {
    S.acc += Math.min(dt, 0.05);
    while (S.acc >= FIXED_DT) {
      S.world.step(FIXED_DT);
      S.simT += FIXED_DT; S.acc -= FIXED_DT;
      for (const e of S.queue) { if (e.dead) continue; if (e.kind === 'pig') killPig(e, 'fall'); else breakBlock(e); }
      S.queue.length = 0;
    }
  }
  syncMeshes(dt);
  if (S.mode !== 'play') { animateIdle(dt); return; }

  for (const e of S.ents) if (e.cool > 0) e.cool -= dt;
  const b = S.bird;
  if (b) {
    if (b.mode === 'enter') {
      b.enterT += dt / 0.7;
      const k = Math.min(1, b.enterT), t = birdTarget();
      b.x = b.fx + (t.x - b.fx) * k; b.y = b.fy + (t.y - b.fy) * k + Math.sin(k * Math.PI) * 1.4;
      if (k >= 1) b.mode = 'idle';
    } else if (b.mode === 'idle') {
      const t = birdTarget(), a = Math.min(1, dt * 16);
      b.x += (t.x - b.x) * a; b.y += (t.y - b.y) * a;
    } else if (b.mode === 'curve') updateCurve(dt);
    else if (b.mode === 'phys') {
      b.physT += dt;
      const bd = b.body;
      b.x = bd.position.x; b.y = bd.position.y;
      b.still = bd.velocity.length() < 0.8 ? b.still + dt : 0;
      if (b.still > 0.7 || b.physT > 4.5 || b.x > S.vis.xmax + 3 || b.y < S.L.floor - 6) endBird();
    }
    if (b.mode !== 'done') {
      b.mesh.position.set(b.x, b.y, b.mode === 'enter' ? 0.3 : 0);
      if (b.mode === 'phys') b.mesh.rotation.z = angleOf(b.body);
      else if (b.mode === 'curve') b.mesh.rotation.z = Math.atan2(b.ty, b.tx) * 0.35;
      else b.mesh.rotation.z *= 0.8;
    }
  }
  updateBands();
  animateIdle(dt);

  if (S.phase === 'settle') {
    S.settleT += dt;
    let moving = false;
    for (const e of S.ents) if (!e.dead && !e.fixed && e.body.sleepState !== CANNON.Body.SLEEPING && e.body.velocity.length() > 0.5) { moving = true; break; }
    if ((S.settleT > 0.9 && !moving) || S.settleT > 3.8) afterShot();
  }
  if (S.pigsAlive === 0 && !S.over) {
    if (!S.winAt) S.winAt = S.time + 1.3;
    else if (S.time >= S.winAt) finishLevel(true);
  }
}

function syncMeshes(dt) {
  for (const e of S.ents) {
    if (e.dead || e.fixed || e.kind === 'pig') continue;
    e.mesh.position.set(e.body.position.x, e.body.position.y, 0);
    e.mesh.rotation.z = angleOf(e.body);
  }
}

function animateIdle(dt) {
  const t = S.time;
  for (const e of S.ents) {
    if (e.dead || e.kind !== 'pig') continue;
    const pulse = 1 + Math.sin(t * 3 + e.ph) * 0.04;
    e.mesh.position.set(e.spec.x, e.spec.y + Math.sin(t * 1.6 + e.ph) * 0.09, 0);
    e.mesh.scale.set(pulse, 1 / pulse, pulse);
    e.mesh.rotation.y = Math.sin(t * 1.1 + e.ph) * 0.5;
  }
  for (const g of S.grown) {
    g.t += dt;
    const k = Math.min(1, g.t / 0.8), c1 = 1.70158, c3 = c1 + 1;
    const sc = Math.max(0.01, 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2));
    g.mesh.userData.sapling.scale.setScalar(sc * g.base);
    g.mesh.userData.sapling.rotation.z = Math.sin(t * 1.8 + g.ph) * 0.06;
  }
  S.waiting.forEach(w => {
    w.mesh.position.y = S.L.floor + BIRD_VIS + Math.max(0, Math.sin(t * 3.4 + w.ph)) * 0.14;
    GFX.animateBird(w.mesh, t + w.ph, 'idle');
  });
  const b = S.bird;
  if (b && b.mode !== 'done') {
    const mood = t < (S.birdHappyUntil || 0) ? 'happy'
      : b.mode === 'curve' ? 'fly'
      : (b.mode === 'idle' && b.pull > 0.15) ? 'excited'
      : 'idle';
    GFX.animateBird(b.mesh, t, mood);
    if (b.mode === 'idle' && b.pull <= 0.15) {
      b.mesh.position.y = b.y + Math.max(0, Math.sin(t * 3.6)) * 0.08;
    }
    S.joyTick = (S.joyTick || 0) + dt;
    if (b.mode === 'curve' && S.joyTick > 0.24) {
      S.joyTick = 0;
      particles.spawn(b.x, b.y, Math.random() < 0.5 ? 0xffd24a : 0xff85b3, 2, 1.8, 0.09, { grav: 0.5, life: 0.7 });
      if (Math.random() < 0.45) popup(b.x, b.y + 0.55, Math.random() < 0.5 ? '♪' : '✦', '#ffe27a', 18);
    } else if (b.mode === 'idle' && S.phase === 'aim' && S.joyTick > 3.2) {
      S.joyTick = 0;
      popup(b.x + 0.35, b.y + 0.75, Math.random() < 0.5 ? '♪' : '♫', '#ffe27a', 18);
    }
  }
}

function updateBands() {
  const sl = S.sling; if (!sl || !S.tips) return;
  const b = S.bird;
  let bx = S.start.x, by = S.start.y;
  if (b && (b.mode === 'idle' || b.mode === 'enter')) { bx = b.mode === 'idle' ? b.x : S.start.x; by = b.mode === 'idle' ? b.y : S.start.y; }
  if (b && b.mode === 'idle') { bx -= BIRD_VIS * 0.5; }
  GFX.placeBetween(sl.bandL, { x: S.tips[0].x, y: S.tips[0].y, z: -0.12 }, { x: bx, y: by, z: -0.1 }, 0.09);
  GFX.placeBetween(sl.bandR, { x: S.tips[1].x, y: S.tips[1].y, z: 0.12 }, { x: bx, y: by, z: 0.1 }, 0.09);
}

function afterShot() {
  if (S.pigsAlive === 0) return;
  if (S.birdsLeft > 0) {
    S.phase = 'aim';
    loadNextBird();
    setLocked(false);
    updatePanel();
  } else finishLevel(false);
}

// ---------- Sonuç ----------
function starsFor() {
  const L = S.L;
  let st = S.shots <= L.minShots ? 3 : S.shots <= L.minShots + 1 ? 2 : 1;
  if (!S.exactAll) st = Math.min(st, 2);
  return st;
}

function finishLevel(win) {
  if (S.over) return;
  S.over = true; S.phase = 'over';
  const L = S.L;
  if (win) {
    const bonus = S.birdsLeft * 10000;
    S.score += bonus;
    const st = starsFor();
    save.stars[S.li] = Math.max(save.stars[S.li] || 0, st);
    save.best[S.li] = Math.max(save.best[S.li] || 0, S.score);
    persist();
    sfx.win();
    updateHud();
    const solParams = L.solution ? { ...DEFAULTS, ...(L.fixed || {}), ...L.solution } : null;
    const isExactSol = solParams && Object.keys(L.params).every(k => Math.abs(S.p[k] - solParams[k]) < 1e-6);
    const sol = (solParams && !isExactSol) ? `<div class="note"><b>Tam çözüm:</b> <span class="sol">${formulaHTML(solParams, new Set(), L.varX || 'x', L.fnName || 'g')}</span></div>` : '';
    const exactNote = S.exactAll
      ? ''
      : isExactSol
        ? `<p class="note">Son uçuşunuz tam çözümdür; ancak önceki uçuşta bir damla kenarından toplandığı için en fazla 2 yıldız kazanıldı. Tek uçuşta 3 yıldız için tekrar deneyebilirsiniz.</p>`
        : `<p class="note">Su damlalarını topladınız ancak eğri her hedef noktadan tam geçmedi; bu uçuşta en fazla 2 yıldız kazanıldı.</p>`;
    showModal(`
      <span class="kicker">BÖLÜM ${L.id} TAMAMLANDI</span><h2>Tebrikler!</h2>
      <div class="stars-row">${[1, 2, 3].map(i => `<i class="${i <= st ? 'on' : ''}">★</i>`).join('')}</div>
      <div class="stat-row"><div class="stat"><small>PUAN</small><b>${S.score.toLocaleString('tr-TR')}</b></div><div class="stat"><small>UÇUŞ</small><b>${S.shots}</b></div><div class="stat"><small>TAM HEDEF</small><b>${S.exactCount}/${L.pigs.length}</b></div></div>
      ${exactNote}${st < 3 ? sol : ''}
      <div class="card-actions">
        ${S.li < LEVELS.length - 1 ? '<button id="m-next" class="chunk big green" type="button">Sonraki ▶</button>' : '<button id="m-next" class="chunk big green" type="button">Haritaya dön ▶</button>'}
        <button id="m-again" class="chunk ghost" type="button">↻ Tekrar</button>
      </div>`);
    $('m-next').onclick = () => {
      closeModal();
      if (S.li < LEVELS.length - 1) startLevel(S.li + 1); else showMap();
      sinyalYolla();
    };
    $('m-again').onclick = () => { closeModal(); startLevel(S.li, false); };
  } else {
    sfx.lose();
    showModal(`
      <span class="kicker">BÖLÜM ${L.id}</span><h2>Uçuş hakkı doldu</h2>
      <p>${S.pigsAlive} su damlası toplanamadı. Fonksiyonun grafiği hedef noktalardan geçmedi; yeniden deneyebilirsiniz.</p>
      <p class="note">💡 ${L.hints[Math.min(S.hintsShown, L.hints.length - 1)]}</p>
      <div class="card-actions"><button id="m-again" class="chunk big" type="button">↻ Tekrar dene</button><button id="m-map" class="chunk ghost" type="button">Harita</button></div>`);
    $('m-again').onclick = () => { closeModal(); startLevel(S.li, false); };
    $('m-map').onclick = () => { closeModal(); showMap(); };
  }
}

function analysisText(full = false) {
  const rows = [];
  S.ents.filter(e => e.kind === 'pig' && !e.dead).forEach(e => {
    const { x, y } = e.spec, gy = evalG(S.p, x);
    const d = y - gy;
    const fn = (S.L && S.L.fnName) || 'g', vy = (S.L && S.L.varY) || 'y';
    const how = !isFinite(gy) ? 'tanımsız' : Math.abs(d) < 0.2 ? 'hedefte, ancak leylek önce bir engele takıldı' : `hedef ${vy} = ${num(y)}, grafik bu noktada ${dec(gy)} değerindedir`;
    rows.push(`<div>• Su damlası (${num(x)}, ${num(y)}): ${fn}(${num(x)}) = <b>${dec(gy)}</b> → ${how}.</div>`);
  });
  const hit = S.lastHit ? (S.lastHit.why === 'taş' ? '<div>• Leylek bir <b>kayaya</b> takıldı.</div>' : S.lastHit.why === 'zemin' ? '<div>• Leylek <b>yere</b> indi; eğri bu noktada zemine ulaştı.</div>' : '') : '';
  return (full ? '<b>Son uçuşun analizi</b>' : '') + hit + rows.join('');
}

function showAnalysis() {
  const el = $('analysis');
  el.innerHTML = '<b>Uçuş analizi</b><br>' + analysisText();
  el.hidden = false;
}

// ---------- HUD ve panel ----------
let toastTimer = 0;
function toast(msg, ms = 3200) {
  const el = $('toast');
  el.innerHTML = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

function updateHud() {
  const L = S.L; if (!L) return;
  $('hud-world').textContent = `BÖLÜM ${L.id} · ${THEMES[L.world].name.toUpperCase()}`;
  $('hud-title').textContent = L.title;
  $('hud-score').textContent = S.score.toLocaleString('tr-TR');
  $('pigs-left').textContent = `💧 ${S.L.pigs.length - S.pigsAlive}/${S.L.pigs.length} damla toplandı`;
  $('birds-left').innerHTML = Array.from({ length: S.birdsTotal }, (_, i) => `<i class="bi${i >= S.birdsLeft ? ' used' : ''}"></i>`).join('');
}

function setLocked(on) { $('controls').classList.toggle('locked', on); }

function setParam(key, val) {
  if (S.phase !== 'aim' && S.phase !== 'idle') return;
  S.p[key] = val;
  S.chosen.add(key);
  S.showCurve = false;
  S.birdHappyUntil = S.time + 0.65;
  sfx.step();
  if (S.bird && S.bird.mode === 'idle') popup(S.bird.x + 0.3, S.bird.y + 0.7, '✦', '#7dffd8', 18);
  updatePanel();
  buildControls();
}

function buildControls() {
  const L = S.L, host = $('controls');
  host.innerHTML = '';
  for (const key of PARAM_ORDER) {
    const def = L.params[key]; if (!def) continue;
    const isChosen = S.chosen && S.chosen.has(key);
    const box = document.createElement('div'); box.className = 'ctl';
    const lbl = PLABEL[key][0];
    box.innerHTML = `<div class="ctl-top"><label>${lbl}</label></div>`;
    if (key === 'a') {
      const chips = document.createElement('div'); chips.className = 'chips';
      def.vals.forEach(v => {
        const sel = isChosen && Math.abs(S.p.a - v) < 1e-9;
        const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (sel ? ' sel' : ''); b.innerHTML = chipHTML(v);
        b.setAttribute('aria-pressed', String(sel));
        b.onclick = () => setParam('a', v);
        chips.appendChild(b);
      });
      box.appendChild(chips);
    } else {
      const idx = def.vals.findIndex(v => Math.abs(v - S.p[key]) < 1e-9);
      const st = document.createElement('div'); st.className = 'stepper';
      const dn = document.createElement('button'), up = document.createElement('button'), val = document.createElement('b');
      dn.type = 'button'; up.type = 'button'; dn.textContent = '‹'; up.textContent = '›';
      val.innerHTML = isChosen ? chipHTML(S.p[key]) : '<span class="stepper-slot" aria-label="Seçilmedi"></span>';
      dn.setAttribute('aria-label', lbl + ' azalt'); up.setAttribute('aria-label', lbl + ' artır');
      if (isChosen) {
        dn.disabled = idx <= 0; up.disabled = idx >= def.vals.length - 1;
        dn.onclick = () => setParam(key, def.vals[idx - 1]); up.onclick = () => setParam(key, def.vals[idx + 1]);
      } else {
        const startIdx = Math.max(0, idx);
        dn.onclick = () => setParam(key, def.vals[Math.max(0, startIdx - 1)]);
        up.onclick = () => setParam(key, def.vals[startIdx]);
      }
      st.append(dn, val, up); box.appendChild(st);
    }
    host.appendChild(box);
  }
}

function updatePanel() {
  const L = S.L; if (!L) return;
  const vx = L.varX || 'x', fn = L.fnName || 'g';
  const dom = vx === 't' ? '[0, +∞)' : 'ℝ';
  $('formula').innerHTML = `<div class="formula-domain">${fn} : ${dom} → ℝ</div>${formulaHTML(S.p, S.active, vx, fn, S.chosen)}`;
  $('fire').disabled = !allParamsChosen() || S.phase !== 'aim' || !S.bird || S.bird.mode === 'enter';
  $('p-shots').textContent = `UÇUŞ ${S.shots}`;
}

// ---------- Ekranlar ----------
let modalTrigger = null;
function showModal(html) {
  modalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  $('modal-card').innerHTML = html;
  $('modal').hidden = false;
  document.body.classList.add('modal-open');
  const b = $('modal-card').querySelector('button');
  if (b) b.focus({ preventScroll: true });
}
function closeModal() {
  document.body.classList.remove('brief-open', 'modal-open');
  $('modal').hidden = true;
  if (modalTrigger && modalTrigger.isConnected) modalTrigger.focus({ preventScroll: true });
  modalTrigger = null;
}

function setScreen(name) {
  $('screen-title').hidden = name !== 'title';
  $('screen-map').hidden = name !== 'map';
  $('hud').hidden = name !== 'play';
  $('birds-left').hidden = name !== 'play';
  $('pigs-left').hidden = name !== 'play';
  document.body.classList.toggle('noPanel', name !== 'play');
  S.mode = name;
  requestAnimationFrame(resize);
}

function showTitle() {
  closeModal();
  buildLevel(0);
  S.phase = 'idle';
  setScreen('title');
}

function showMap() {
  closeModal();
  if (!S.L) buildLevel(0);
  S.phase = 'idle';
  setScreen('map');
  const grid = $('map-grid');
  grid.innerHTML = '';
  let total = 0;
  LEVELS.forEach((L, i) => {
    const st = save.stars[i] || 0; total += st;
    const b = document.createElement('button');
    b.className = `lvl-card w-${L.world}`; b.disabled = !isUnlocked(i);
    b.innerHTML = `<div class="w">${THEMES[L.world].name.toUpperCase()}</div><div class="n">${L.id}</div><div class="t">${L.title}</div>
      <div class="s">${[1, 2, 3].map(k => `<i class="${k <= st ? 'on' : ''}">★</i>`).join('')}</div>${b.disabled ? '<div class="lock">🔒</div>' : ''}`;
    b.setAttribute('aria-label', `Bölüm ${L.id}: ${L.title}${b.disabled ? ', kilitli' : ', ' + st + ' yıldız'}`);
    b.onclick = () => { sfx.click(); startLevel(i); };
    grid.appendChild(b);
  });
  $('map-stars').textContent = total;
}

let rotateHinted = false;
function startLevel(li, intro = true) {
  initAudio();
  closeModal();
  buildLevel(li);
  setScreen('play');
  setLocked(false);
  const L = S.L;
  if (intro) {
    S.phase = 'intro';
    const how = li === 0 ? `<ol class="how"><li><b>Fonksiyonu kurunuz:</b> Fonksiyon Laboratuvarı’ndaki tabanı seçiniz. Su damlalarının koordinatlarını inceleyerek hangi fonksiyonun bu noktalardan geçeceğini belirleyiniz.</li><li><b>Rampayı geriniz:</b> Leyleği sola sürükleyip bırakınız veya <b>UÇUR</b> / Boşluk tuşunu kullanınız.</li><li><b>Rotayı izleyiniz:</b> Leylek, oluşturduğunuz fonksiyonun grafiği boyunca uçar ve rotasını çizer. Su damlasının koordinatından geçildiğinde damla toplanır ve zeminde bir fidan yeşerir; tam koordinattan geçildiğinde <b>tam hedef</b> bonusu kazanılır.</li></ol>` : '';
    showModal(`<span class="kicker">BÖLÜM ${L.id} · ${THEMES[L.world].name.toUpperCase()}</span><h2>${L.title}</h2><p>${L.story}</p><div class="goal">${L.goal}</div>${how}
      <div class="card-actions"><button id="m-go" class="chunk big green" type="button">Başlat ▶</button></div>`);
    document.body.classList.add('brief-open');
    $('m-go').onclick = () => { closeModal(); S.phase = 'aim'; updatePanel(); sfx.click(); };
  } else { S.phase = 'aim'; }
  if (!rotateHinted && window.matchMedia('(orientation:portrait) and (max-width:600px)').matches) { rotateHinted = true; setTimeout(() => toast('Telefonunuzu yatay konuma getirirseniz sahne daha büyük görünür.', 4500), 900); }
  updatePanel();
}

function showHow(isInitial = false) {
  const dark = uiTheme === 'dark';
  showModal(`
    <div class="modal-head-row">
      <div><span class="kicker">NASIL OYNANIR?</span><h2>Neşeli Kuş Rotası</h2></div>
      <button id="m-theme" class="chunk small theme-toggle" type="button" aria-label="${dark ? 'Gündüz temasına geç' : 'Gece temasına geç'}">${dark ? '☀' : '🌙'}</button>
    </div>
    <ol class="how">
      <li><b>Amaç:</b> Gökyüzündeki su damlalarının tamamını toplayarak bahçeyi yeşertmektir. Leyleğin uçuş yolu, Fonksiyon Laboratuvarı’nda oluşturduğunuz <b style="white-space:nowrap">a ∈ ℝ<sup>+</sup> \ {1}</b>, <b style="white-space:nowrap">k ∈ ℝ \ {0}</b> ve <b style="white-space:nowrap">r, s ∈ ℝ</b> olmak üzere <b style="white-space:nowrap">g: ℝ → ℝ, g(x) = k · a<sup>x + r</sup> + s</b> fonksiyonunun grafiğidir.</li>
      <li><b>Fonksiyonu kurunuz:</b> Taban, çarpan ve öteleme değerlerini değiştiriniz. Grafik önceden gösterilmez; rota yalnızca uçuş başladığında çizilir.</li>
      <li><b>Uçuşu başlatınız:</b> Leyleği sola sürükleyip bırakınız ya da <b>UÇUR</b> / Boşluk tuşuna basınız. Tahta ve buz engelleri aşılabilir, kayalar yolu keser.</li>
      <li><b>Tam hedef:</b> Grafik su damlalarının tam koordinatından geçerse ek puan ve 3 yıldız kazanırsınız. Oyun sırasında üst çubuktaki <b>?</b> düğmesinden bu yönergeye her zaman ulaşabilirsiniz.</li>
    </ol>
    <div class="card-actions"><button id="m-ok" class="chunk big green" type="button">${isInitial ? 'Oyna ▶' : 'Devam Et'}</button></div>`);
  $('m-theme').onclick = () => applyTheme(uiTheme === 'dark' ? 'light' : 'dark');
  $('m-ok').onclick = () => {
    closeModal();
    if (isInitial) {
      initAudio();
      sfx.click();
      startLevel(0, false);
    }
  };
}

// ---------- Kaplama (overlay) çizimi ----------
function strokeLine(x1, y1, x2, y2) { octx.beginPath(); octx.moveTo(x1, y1); octx.lineTo(x2, y2); octx.stroke(); }
function label(text, x, y, align = 'center', size = 12, color = '#fff') {
  octx.font = `800 ${size}px "Trebuchet MS",system-ui,sans-serif`;
  octx.textAlign = align; octx.lineWidth = 3.5; octx.strokeStyle = 'rgba(8,16,48,.75)'; octx.lineJoin = 'round';
  octx.strokeText(text, x, y); octx.fillStyle = color; octx.fillText(text, x, y);
}

function drawOverlay() {
  octx.setTransform(DPR, 0, 0, DPR, 0, 0);
  octx.clearRect(0, 0, SW, SH);
  if (S.mode !== 'play' || !S.L) return;
  const L = S.L, v = S.vis, p = S.p;
  const ppu = Math.abs(proj(1, 0)[0] - proj(0, 0)[0]);
  const fs = clamp(ppu * 0.36, 10, 14);
  const [sxMin, syTop] = proj(v.xmin, v.ymax), [sxMax] = proj(v.xmax, v.ymin);
  const [, syFloor] = proj(0, L.floor);
  // ızgara
  octx.lineWidth = 1; octx.strokeStyle = 'rgba(255,255,255,.12)';
  for (let x = Math.ceil(v.xmin); x <= v.xmax; x++) { const [sx] = proj(x, 0); strokeLine(sx, syTop, sx, syFloor); }
  for (let y = Math.ceil(Math.max(v.ymin, L.floor)); y <= v.ymax; y++) { const [, sy] = proj(0, y); strokeLine(sxMin, sy, sxMax, sy); }
  // eksenler (dört ucunda da ok başı)
  const drawArrow = (x, y, dx, dy) => {
    const len = 10, half = 5;
    octx.save();
    octx.fillStyle = 'rgba(255,255,255,.92)';
    octx.beginPath();
    octx.moveTo(x, y);
    octx.lineTo(x - dx * len - dy * half, y - dy * len + dx * half);
    octx.lineTo(x - dx * len + dy * half, y - dy * len - dx * half);
    octx.closePath();
    octx.fill();
    octx.restore();
  };
  octx.strokeStyle = 'rgba(255,255,255,.78)'; octx.lineWidth = 2;
  const [ax0, ay0] = proj(0, 0);
  const xL = Math.max(10, sxMin + 8), xR = Math.min(SW - 10, sxMax - 8);
  const yT = Math.max(58, syTop + 8), yB = Math.min(SH - 14, Math.max(syFloor + 28, ay0 + 28));
  if (0 >= L.floor) {
    strokeLine(xL + 6, ay0, xR - 6, ay0);
    drawArrow(xR, ay0, 1, 0);
    drawArrow(xL, ay0, -1, 0);
  }
  strokeLine(ax0, yT + 6, ax0, yB - 6);
  drawArrow(ax0, yT, 0, -1);
  drawArrow(ax0, yB, 0, 1);
  for (let x = Math.ceil(v.xmin); x <= v.xmax; x++) if (x % 2 === 0 && x !== 0) label(String(x).replace('-', '\u2212'), proj(x, 0)[0], ay0 + fs + 6, 'center', fs);
  for (let y = Math.ceil(Math.max(v.ymin, L.floor)); y <= v.ymax; y++) if (y % 2 === 0 && y !== 0) label(String(y).replace('-', '\u2212'), ax0 - 7, proj(0, y)[1] + fs * 0.35, 'right', fs);
  label('O', ax0 - 7, ay0 + fs + 6, 'right', fs);
  const xAxisLbl = L.varX ? `${L.varX} (${L.unitX})` : 'x';
  const yAxisLbl = L.varY ? `${L.varY} (${L.unitY})` : 'y';
  label(xAxisLbl, xR - 8, ay0 - 12, 'right', fs + 1, '#ffe27a');
  label(yAxisLbl, ax0 + 14, yT + 14, 'left', fs + 1, '#ffe27a');

  // eğri: yalnızca kuş uçarken (iz) ve atıştan sonra gösterilir; seçim sırasında önizleme yok
  const path = new Path2D();
  let pen = false;
  if (S.showCurve) {
    const xStart = L.varX === 't' ? 0 : v.xmin - 3;
    for (let x = xStart; x <= v.xmax + 1; x += 0.05) {
      const y = evalG(p, x);
      if (!isFinite(y) || y > v.ymax + 4 || y < v.ymin - 4) { pen = false; continue; }
      const [sx, sy] = proj(x, y);
      if (!pen) { path.moveTo(sx, sy); pen = true; } else path.lineTo(sx, sy);
    }
  } else if (S.trail && S.trail.length > 1) {
    S.trail.forEach(([x, y], i) => { const [sx, sy] = proj(x, y); if (i === 0) path.moveTo(sx, sy); else path.lineTo(sx, sy); });
  }
  octx.save();
  octx.lineCap = 'round'; octx.lineJoin = 'round';
  octx.strokeStyle = 'rgba(94,240,216,.2)'; octx.lineWidth = 10; octx.stroke(path);
  octx.setLineDash([11, 9]);
  octx.strokeStyle = 'rgba(94,240,216,.95)'; octx.lineWidth = 3.4; octx.shadowColor = 'rgb(94,240,216)'; octx.shadowBlur = 10;
  octx.stroke(path);
  octx.restore();

  // su damlası koordinat etiketleri (hedefler)
  for (const e of S.ents) {
    if (e.kind !== 'pig' || e.dead) continue;
    const { x, y } = e.spec;
    const [px, py] = proj(x, y + Math.sin(S.time * 1.6 + e.ph) * 0.09);
    const r = e.r * ppu;
    const tag = `(${num(x)}, ${num(y)})`;
    octx.font = `800 ${fs}px "Trebuchet MS",system-ui,sans-serif`;
    const tw = octx.measureText(tag).width + 12, tx = px + r + 4, ty = py - fs - 4;
    octx.fillStyle = 'rgba(10,20,55,.82)'; octx.beginPath(); octx.roundRect(tx, ty, tw, fs + 8, 8); octx.fill();
    octx.strokeStyle = '#ffd24a'; octx.lineWidth = 1.5; octx.stroke();
    label(tag, tx + tw / 2, ty + fs + 1, 'center', fs, '#fff');
  }

  // çekme göstergesi
  if (S.drag && S.bird) {
    const pw = Math.round(clamp(S.bird.pull / MAX_PULL, 0, 1) * 100);
    const [kx, ky] = proj(S.bird.x, S.bird.y);
    label(`GÜÇ %${pw}`, kx, ky - 36, 'center', fs + 2, '#ffe27a');
  } else if (S.phase === 'aim' && S.bird && S.bird.mode === 'idle' && S.shots === 0) {
    const [kx, ky] = proj(S.bird.x, S.bird.y);
    const bob = Math.sin(S.time * 4) * 4;
    label('◀ sürükleyip bırakınız', kx - 6, ky - 36 + bob, 'center', fs + 1, '#ffffff');
  }
  // uçan puan yazıları
  for (let i = S.popups.length - 1; i >= 0; i--) {
    const q = S.popups[i];
    q.t += 1 / 60;
    if (q.t > q.life) { S.popups.splice(i, 1); continue; }
    const [qx, qy] = proj(q.x, q.y + q.t * 1.1);
    octx.globalAlpha = Math.min(1, (q.life - q.t) * 2.5);
    label(q.text, qx, qy, 'center', q.size, q.color);
    octx.globalAlpha = 1;
  }
}

// ---------- Girdi ----------
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  initAudio();
  if (S.mode !== 'play' || S.phase !== 'aim' || !S.bird || S.bird.mode !== 'idle') return;
  const w = pointerWorld(e);
  if (Math.hypot(w.x - S.bird.x, w.y - S.bird.y) > 2.4) return;
  S.drag = { id: e.pointerId, lastTick: 0 };
  stage.setPointerCapture(e.pointerId);
  pointerMove(e);
});
function pointerMove(e) {
  if (!S.drag || !S.bird) return;
  const w = pointerWorld(e);
  const pull = clamp(S.start.x - w.x, 0, MAX_PULL);
  if (Math.abs(pull - S.drag.lastTick) > 0.25) { S.drag.lastTick = pull; sfx.stretch(pull / MAX_PULL); }
  S.bird.pull = pull;
}
stage.addEventListener('pointermove', pointerMove);
const endDrag = e => {
  if (!S.drag) return;
  const pull = S.bird ? S.bird.pull : 0;
  S.drag = null;
  if (pull > 0.45) fire(pull / MAX_PULL); else if (S.bird) S.bird.pull = 0;
};
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', () => { S.drag = null; if (S.bird) S.bird.pull = 0; });

window.addEventListener('keydown', e => {
  if (S.mode !== 'play' || !$('modal').hidden) return;
  if (e.code === 'Space' || e.code === 'Enter') { if (e.target.tagName === 'BUTTON' && e.target.id !== 'fire') return; e.preventDefault(); fire(0.55); }
  else if (e.key === 'r' || e.key === 'R') startLevel(S.li, false);
  else if (e.key === 'h' || e.key === 'H') showHint();
});

function showHint() {
  if (S.mode !== 'play' || !S.L) return;
  const h = S.L.hints;
  toast('💡 ' + h[Math.min(S.hintsShown, h.length - 1)], 6000);
  S.hintsShown++;
  sfx.click();
}

$('fire').onclick = () => { fire(0.55); sinyalYolla(); };
$('btn-play').onclick = () => { initAudio(); sfx.click(); showMap(); };
$('btn-how').onclick = () => { initAudio(); sfx.click(); showHow(false); };
$('btn-help').onclick = () => { initAudio(); sfx.click(); showHow(false); };
$('btn-theme').onclick = () => { sfx.click(); applyTheme(uiTheme === 'dark' ? 'light' : 'dark'); };
$('btn-title-theme').onclick = () => { applyTheme(uiTheme === 'dark' ? 'light' : 'dark'); };
$('map-back').onclick = () => { sfx.click(); showTitle(); };
$('btn-map').onclick = () => { sfx.click(); showMap(); };
$('btn-restart').onclick = () => { sfx.click(); startLevel(S.li, false); };
$('btn-hint').onclick = showHint;
$('btn-sound').onclick = () => { const m = !isMuted(); setMuted(m); $('btn-sound').textContent = m ? '🔇' : '🔊'; };

// ---------- Döngü ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  renderer.render(scene, camera);
  drawOverlay();
  requestAnimationFrame(frame);
}

new ResizeObserver(resize).observe(stage);
window.addEventListener('resize', resize);
applyTheme('light');
showTitle();
showHow(true);
resize();
requestAnimationFrame(frame);

// Test ve hata ayıklama için
window.__ustel = { S, LEVELS, startLevel, fire, setParam, evalG, showMap, proj };
