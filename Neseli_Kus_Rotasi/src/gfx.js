import * as THREE from 'three';

// ---------- Küçük yardımcılar ----------
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const texCache = {};
function canvasTexture(key, size, draw) {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size, mulberry(key.length * 977 + 13));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  texCache[key] = t;
  return t;
}

const textures = {
  wood: () => canvasTexture('wood', 256, (g, s, r) => {
    g.fillStyle = '#cf914f'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = `rgba(${90 + r() * 30},${50 + r() * 20},15,${0.1 + r() * 0.22})`;
      g.lineWidth = 1 + r() * 2.2;
      const y = r() * s;
      g.beginPath(); g.moveTo(0, y);
      g.bezierCurveTo(s * 0.3, y + r() * 10 - 5, s * 0.6, y + r() * 10 - 5, s, y + r() * 8 - 4);
      g.stroke();
    }
    g.strokeStyle = '#7b4a1e'; g.lineWidth = 12; g.strokeRect(6, 6, s - 12, s - 12);
    g.strokeStyle = 'rgba(255,224,170,.4)'; g.lineWidth = 3; g.strokeRect(14, 14, s - 28, s - 28);
    g.fillStyle = '#4a3320';
    for (const [x, y] of [[26, 26], [s - 26, 26], [26, s - 26], [s - 26, s - 26]]) { g.beginPath(); g.arc(x, y, 5, 0, 6.3); g.fill(); }
  }),
  stone: () => canvasTexture('stone', 256, (g, s, r) => {
    g.fillStyle = '#a3adba'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '40,50,70'},${r() * 0.12})`; g.fillRect(r() * s, r() * s, 2 + r() * 5, 2 + r() * 5); }
    g.strokeStyle = '#5f6977'; g.lineWidth = 6; g.strokeRect(4, 4, s - 8, s - 8);
    g.lineWidth = 3; g.beginPath(); g.moveTo(0, s / 2); g.lineTo(s, s / 2); g.moveTo(s / 2, 0); g.lineTo(s / 2, s / 2); g.moveTo(s / 4, s / 2); g.lineTo(s / 4, s); g.moveTo(s * 0.75, s / 2); g.lineTo(s * 0.75, s); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.strokeRect(10, 10, s - 20, s - 20);
  }),
  rock: () => canvasTexture('rock', 256, (g, s, r) => {
    g.fillStyle = '#7c8190'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '30,35,55'},${0.05 + r() * 0.12})`; g.beginPath(); g.ellipse(r() * s, r() * s, 12 + r() * 32, 8 + r() * 22, r() * 3, 0, 6.3); g.fill(); }
    g.strokeStyle = 'rgba(30,35,55,.5)'; g.lineWidth = 3;
    for (let i = 0; i < 6; i++) { g.beginPath(); let x = r() * s, y = r() * s; g.moveTo(x, y); for (let j = 0; j < 4; j++) { x += r() * 40 - 20; y += r() * 40 - 10; g.lineTo(x, y); } g.stroke(); }
  }),
  ice: () => canvasTexture('ice', 256, (g, s, r) => {
    const gr = g.createLinearGradient(0, 0, s, s); gr.addColorStop(0, '#d9f3ff'); gr.addColorStop(1, '#8fd0f5');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(r() * s, 0); g.lineTo(r() * s, s); g.stroke(); }
    g.strokeStyle = '#6cb6e6'; g.lineWidth = 10; g.strokeRect(5, 5, s - 10, s - 10);
  }),
  ground: () => canvasTexture('ground', 256, (g, s, r) => {
    g.fillStyle = '#8a5a2e'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '255,220,170' : '40,20,5'},${r() * 0.18})`; g.beginPath(); g.arc(r() * s, 40 + r() * (s - 40), 2 + r() * 6, 0, 6.3); g.fill(); }
  })
};

const blockTexCache = {};
function blockMaterial(type, fixed, w, h) {
  const kind = fixed ? 'rock' : type;
  const rx = Math.max(1, Math.round(w)), ry = Math.max(1, Math.round(h));
  const key = `${kind}-${rx}-${ry}`;
  if (!blockTexCache[key]) {
    const t = textures[kind]().clone();
    t.needsUpdate = true;
    t.repeat.set(rx, ry);
    blockTexCache[key] = t;
  }
  const isIce = kind === 'ice';
  return new THREE.MeshStandardMaterial({
    map: blockTexCache[key], roughness: isIce ? 0.12 : 0.8, metalness: isIce ? 0.1 : 0.03, emissive: fixed ? 0x2e3342 : 0x15110a,
    transparent: isIce, opacity: isIce ? 0.88 : 1
  });
}

export function makeBlock(type, fixed, w, h) {
  const g = new THREE.BoxGeometry(w, h, 1);
  const m = new THREE.Mesh(g, blockMaterial(type, fixed, w, h));
  m.castShadow = true; m.receiveShadow = true;
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x1b1208, transparent: true, opacity: 0.55 }));
  m.add(e);
  return m;
}

// ---------- Karakterler ----------
const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.02, ...extra });
const sphere = (r, mat, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat); m.scale.set(sx, sy, sz); m.castShadow = true; return m; };

function eyes(group, r, spread, y, z, pupilColor = 0x111111, size = 0.24) {
  const white = std(0xffffff, { roughness: 0.3 });
  for (const sx of [-1, 1]) {
    const e = sphere(r * size, white, 1, 1.1, 0.55); e.position.set(sx * spread * r, y * r, z * r); group.add(e);
    const p = sphere(r * size * 0.46, std(pupilColor), 1, 1, 0.5); p.position.set(sx * spread * r - sx * r * 0.02, y * r - r * 0.02, z * r + r * 0.08); group.add(p);
  }
}

export function makeBird(r = 0.36) {
  const g = new THREE.Group();
  const body = sphere(r, std(0xfdfdfb, { roughness: 0.45 }));
  g.add(body);

  const wings = [], cheeks = [], tufts = [], openEyes = [], happyEyes = [];
  for (const sx of [-1, 1]) {
    const wing = sphere(r * 0.56, std(0x282b36), 0.36, 0.88, 0.72);
    wing.position.set(sx * r * 0.92, -r * 0.04, -r * 0.04);
    wing.rotation.z = -sx * 0.25;
    wing.userData.sx = sx;
    g.add(wing); wings.push(wing);

    const cheekMat = std(0xff8fab, { roughness: 0.4, emissive: 0xff5d8f, emissiveIntensity: 0.18 });
    const cheek = sphere(r * 0.17, cheekMat, 1.15, 0.72, 0.42);
    cheek.position.set(sx * r * 0.56, -r * 0.1, r * 0.82);
    g.add(cheek); cheeks.push(cheek);

    const tuft = sphere(r * 0.14, std(0x58c44a), 0.82, 2.3, 0.52);
    tuft.position.set(sx * r * 0.14, r * 1.12, 0.02);
    tuft.rotation.z = -sx * 0.55;
    tuft.userData.sx = sx;
    g.add(tuft); tufts.push(tuft);
  }

  for (const sx of [-1, 1]) {
    const eyeGrp = new THREE.Group();
    const ring = sphere(r * 0.27, std(0x1b1b22), 1, 1.1, 0.5); ring.position.set(sx * r * 0.32, r * 0.22, r * 0.82); eyeGrp.add(ring);
    const white = sphere(r * 0.2, std(0xffffff, { roughness: 0.25 }), 1, 1.1, 0.5); white.position.set(sx * r * 0.32, r * 0.24, r * 0.9); eyeGrp.add(white);
    const pupil = sphere(r * 0.105, std(0x111111), 1, 1, 0.5); pupil.position.set(sx * r * 0.3, r * 0.22, r * 0.96); eyeGrp.add(pupil);
    const sparkle = sphere(r * 0.055, std(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.9 }), 1, 1, 0.5);
    sparkle.position.set(sx * r * 0.27, r * 0.28, r * 1.01); eyeGrp.add(sparkle);
    g.add(eyeGrp); openEyes.push(eyeGrp);

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(r * 0.15, r * 0.045, 8, 16, Math.PI),
      std(0x1b1b22, { roughness: 0.4 })
    );
    arch.position.set(sx * r * 0.32, r * 0.19, r * 0.95);
    arch.visible = false;
    g.add(arch); happyEyes.push(arch);
  }

  const beakMat = std(0xff9224, { roughness: 0.4 });
  const beakTop = new THREE.Mesh(new THREE.ConeGeometry(r * 0.2, r * 1.18, 8), beakMat);
  beakTop.rotation.x = Math.PI / 2; beakTop.position.set(0, -r * 0.04, r * 1.38); beakTop.castShadow = true;
  g.add(beakTop);
  const beakBot = new THREE.Mesh(new THREE.ConeGeometry(r * 0.15, r * 0.85, 8), std(0xe86c0c, { roughness: 0.45 }));
  beakBot.rotation.x = Math.PI / 2; beakBot.position.set(0, -r * 0.16, r * 1.24); beakBot.castShadow = true;
  g.add(beakBot);

  const pouch = sphere(r * 0.3, std(0xa9743a), 1, 1.1, 1);
  pouch.position.set(0, -r * 0.8, r * 0.95); g.add(pouch);
  for (const sx of [-1, 1]) {
    const leaf = sphere(r * 0.12, std(0x58c44a), 1, 2, 0.5);
    leaf.position.set(sx * r * 0.12, -r * 0.5, r * 1.0); leaf.rotation.z = -sx * 0.7; g.add(leaf);
  }

  g.userData.rig = { body, wings, cheeks, tufts, openEyes, happyEyes, beakTop, beakBot, r };
  return g;
}

export function animateBird(mesh, t, mood = 'idle') {
  const rig = mesh && mesh.userData && mesh.userData.rig;
  if (!rig) return;
  const isHappy = mood === 'happy';
  const isFly = mood === 'fly';
  const isExcited = mood === 'excited';
  const idleSmile = mood === 'idle' && (Math.sin(t * 1.15) > 0.82);
  const showHappyEyes = isHappy || idleSmile;

  rig.openEyes.forEach(e => { e.visible = !showHappyEyes; });
  rig.happyEyes.forEach(e => { e.visible = showHappyEyes; });

  const flapSpeed = isHappy ? 22 : isFly ? 18 : isExcited ? 14 : 4.2;
  const flapAmp = isHappy ? 0.55 : isFly ? 0.48 : isExcited ? 0.32 : 0.12;
  const flap = Math.sin(t * flapSpeed) * flapAmp;
  rig.wings.forEach(w => { w.rotation.z = -w.userData.sx * (0.25 + flap); });

  const tuftWag = Math.sin(t * (isHappy ? 16 : 5.5)) * (isHappy ? 0.22 : 0.08);
  rig.tufts.forEach(tf => { tf.rotation.z = -tf.userData.sx * (0.55 + tuftWag); });

  const cheekScale = isHappy ? 1.32 : isExcited ? 1.18 : 1.0;
  rig.cheeks.forEach(c => {
    c.scale.set(1.15 * cheekScale, 0.72 * cheekScale, 0.42);
    c.material.emissiveIntensity = isHappy ? 0.55 : isExcited ? 0.35 : 0.18;
  });

  const chirp = isHappy ? (0.22 + Math.abs(Math.sin(t * 18)) * 0.22)
    : isFly ? 0.18
    : isExcited ? 0.14
    : (idleSmile ? 0.14 : 0.0);
  rig.beakTop.rotation.x = Math.PI / 2 - chirp * 0.45;
  rig.beakBot.rotation.x = Math.PI / 2 + chirp * 0.95;

  const bob = isHappy ? Math.sin(t * 16) * 0.08 : isExcited ? Math.sin(t * 10) * 0.05 : Math.sin(t * 3.2) * 0.025;
  rig.body.scale.set(1 + bob, 1 - bob * 0.7, 1 + bob * 0.4);
}

const leafMesh = (color, len, wid) => { const m = sphere(1, std(color, { roughness: 0.7 }), wid, len, wid * 0.35); m.castShadow = true; return m; };

// Hedef: gökyüzünde parlayan su damlası (king = büyük altın damla).
export function makeDrop(r, { king = false } = {}) {
  const g = new THREE.Group();
  const color = king ? 0xffc93c : 0x45b8ff, glow = king ? 0xff9d00 : 0x1a78c2;
  const mat = std(color, { roughness: 0.12, metalness: 0.1, emissive: glow, emissiveIntensity: 0.85, transparent: true, opacity: 0.93 });
  const body = sphere(r * 0.62, mat); body.position.y = -r * 0.12; g.add(body);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(r * 0.6, r * 1.0, 24), mat);
  tip.position.y = r * 0.5; tip.castShadow = true; g.add(tip);
  const shine = sphere(r * 0.13, std(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6, transparent: true, opacity: 0.85 }), 0.7, 1.3, 0.5);
  shine.position.set(-r * 0.25, -r * 0.05, r * 0.5); g.add(shine);
  const halo = glowSprite(king ? '#ffd45a' : '#7fd3ff', r * 4.2);
  halo.position.set(0, 0, -0.1); g.add(halo);
  g.userData.r = r;
  return g;
}

// Su damlası toplanınca zeminde yeşeren fidan.
export function makeSapling(scale = 1) {
  const g = new THREE.Group();
  const s = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.2, 8), std(0x4f9a3a, { roughness: 0.8 }));
  stem.position.y = 0.6; stem.castShadow = true; s.add(stem);
  const greens = [0x58c44a, 0x7bd65a, 0x3fae3d];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = leafMesh(greens[i % 3], 0.36, 0.17);
    leaf.position.set(Math.cos(a) * 0.3, 0.7 + (i % 2) * 0.32, Math.sin(a) * 0.2); leaf.rotation.z = -Math.cos(a) * 0.9; s.add(leaf);
  }
  const center = sphere(0.13, std(0xffd23c, { roughness: 0.4 })); center.position.y = 1.3; s.add(center);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, petal = sphere(0.12, std(0xff7fa8, { roughness: 0.5 }), 1, 1, 0.5);
    petal.position.set(Math.cos(a) * 0.22, 1.3 + Math.sin(a) * 0.22, 0.02); s.add(petal);
  }
  s.scale.setScalar(scale);
  g.add(s);
  const mound = sphere(0.35 * scale, std(0x6b4a2a, { roughness: 1 }), 1.3, 0.4, 1); mound.position.y = 0.02; g.add(mound);
  g.userData.sapling = s;
  return g;
}

export function makeSlingPost() {
  const g = new THREE.Group();
  const wood = std(0x7a4a22, { roughness: 0.85 });
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1, 0.42), wood); post.castShadow = true;
  g.add(post);
  const forkL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.7, 0.25), wood); forkL.castShadow = true;
  const forkR = forkL.clone();
  g.add(forkL, forkR);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.25, 0.7), std(0x5a3517)); base.castShadow = true; g.add(base);
  g.userData = { post, forkL, forkR, base };
  return g;
}

export function placeBetween(mesh, a, b, thickness = 0.07) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = (b.z || 0) - (a.z || 0);
  const len = Math.hypot(dx, dy, dz) || 0.001;
  mesh.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, ((a.z || 0) + (b.z || 0)) / 2);
  mesh.scale.set(thickness, len, thickness);
  mesh.rotation.set(0, 0, 0);
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
}

// ---------- Sahne dekoru ----------
function glowSprite(color, size) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, color); gr.addColorStop(0.35, color + 'aa'); gr.addColorStop(1, color + '00');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false }));
  s.scale.set(size, size, 1);
  return s;
}

function hill(root, color, z, baseY, amp, seed, span) {
  const r = mulberry(seed);
  const f1 = 0.05 + r() * 0.04, f2 = 0.11 + r() * 0.05, p1 = r() * 10, p2 = r() * 10;
  const shape = new THREE.Shape();
  const x0 = -span, x1 = span;
  shape.moveTo(x0, baseY - 60);
  for (let x = x0; x <= x1; x += 2) shape.lineTo(x, baseY + amp * (0.55 + 0.35 * Math.sin(x * f1 + p1) + 0.18 * Math.sin(x * f2 + p2)));
  shape.lineTo(x1, baseY - 60);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color, fog: true }));
  m.position.z = z;
  root.add(m);
}

function cloud(r) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, fog: false });
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), mat);
    const k = 0.7 + r() * 0.8;
    s.scale.set(k * 1.4, k, k);
    s.position.set(i * 1.3 - 2.5, Math.sin(i * 1.7) * 0.4, 0);
    g.add(s);
  }
  return g;
}

function tree(kind, r) {
  const g = new THREE.Group();
  const s = 0.8 + r() * 0.7;
  if (kind === 'meadow') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.4, 8), new THREE.MeshLambertMaterial({ color: 0x7a4a22 }));
    trunk.position.y = 0.7; g.add(trunk);
    const lm = new THREE.MeshLambertMaterial({ color: [0x4fa83a, 0x5cb842, 0x3f9a3a][Math.floor(r() * 3)] });
    for (const [x, y, k] of [[0, 2.1, 1.1], [-0.7, 1.7, 0.8], [0.7, 1.7, 0.8]]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(k, 1), lm); b.position.set(x, y, 0); g.add(b); }
  } else if (kind === 'desert') {
    const m = new THREE.MeshLambertMaterial({ color: 0x4f9a52 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.8, 6, 10), m); body.position.y = 1.2; g.add(body);
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.7, 6, 8), m); arm.position.set(sx * 0.55, 1.5, 0); g.add(arm);
      const up = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.5, 6, 8), m); up.position.set(sx * 0.7, 1.95, 0); g.add(up);
    }
  } else {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 0.8, 6), new THREE.MeshLambertMaterial({ color: kind === 'night' ? 0x2a2433 : 0x6b4a2b }));
    trunk.position.y = 0.4; g.add(trunk);
    const lm = new THREE.MeshLambertMaterial({ color: kind === 'night' ? 0x2b4f55 : 0x3d8a66 });
    const sn = new THREE.MeshLambertMaterial({ color: kind === 'night' ? 0x8fa3d8 : 0xffffff });
    for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(1.2 - i * 0.28, 1.3, 8), lm); c.position.y = 1.2 + i * 0.85; g.add(c);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.8 - i * 0.2, 0.55, 8), sn); cap.position.y = 1.5 + i * 0.85; g.add(cap);
    }
  }
  g.scale.setScalar(s * 0.8);
  return g;
}

export function buildScenery(root, theme, worldKey, floor, view) {
  const r = mulberry(worldKey.length * 31 + 7);
  const cx = (view.xmin + view.xmax) / 2;
  const clouds = [];
  // Uzak tepeler
  const span = 120;
  hill(root, theme.hills[0], -70, floor + 6, 22, 11, span);
  hill(root, theme.hills[1], -48, floor + 3, 16, 23, span);
  hill(root, theme.hills[2], -30, floor + 1.2, 11, 37, span);
  // Gökyüzü cisimleri
  if (theme.stars) {
    const n = 420, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = cx + (r() - 0.5) * 220; pos[i * 3 + 1] = floor + 4 + r() * 90; pos[i * 3 + 2] = -90; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    root.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 18), new THREE.MeshBasicMaterial({ color: 0xfff6d8, fog: false }));
    moon.position.set(cx + 22, floor + 30, -85); root.add(moon);
    const halo = glowSprite('#fff2b8', 40); halo.position.copy(moon.position); root.add(halo);
  } else if (theme.sun) {
    const sun = new THREE.Mesh(new THREE.SphereGeometry(4.5, 24, 18), new THREE.MeshBasicMaterial({ color: 0xfff2a8, fog: false }));
    sun.position.set(cx + 24, floor + 34, -85); root.add(sun);
    const halo = glowSprite('#fff0a0', 60); halo.position.copy(sun.position); root.add(halo);
  }
  // Bulutlar
  const cloudCount = theme.stars ? 4 : 9;
  for (let i = 0; i < cloudCount; i++) {
    const c = cloud(r);
    c.position.set(cx - 60 + r() * 120, floor + 14 + r() * 22, -30 - r() * 20);
    c.scale.setScalar(1.6 + r() * 1.6);
    if (theme.stars) c.children.forEach(s => { s.material = s.material.clone(); s.material.color.set(0x7a74b8); s.material.opacity = 0.5; });
    root.add(c);
    clouds.push({ mesh: c, speed: 0.25 + r() * 0.5, span: 70 });
  }
  // Ağaçlar / kaktüsler (oyun düzleminin gerisinde, zeminde)
  const kind = worldKey === 'meadow' ? 'meadow' : worldKey === 'desert' ? 'desert' : worldKey === 'ice' ? 'ice' : 'night';
  for (let i = 0; i < 24; i++) {
    const t = tree(kind, r);
    t.position.set(view.xmin - 12 + r() * (view.xmax - view.xmin + 30), floor, -3 - r() * 5);
    t.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    root.add(t);
  }
  // Zemin
  const gw = 240, gd = 14;
  const topMat = new THREE.MeshStandardMaterial({ color: theme.grass, roughness: 0.9 });
  const tex = textures.ground().clone(); tex.needsUpdate = true; tex.repeat.set(60, 4);
  const sideMat = new THREE.MeshStandardMaterial({ map: tex, color: new THREE.Color(theme.dirt).lerp(new THREE.Color(0xffffff), 0.25), roughness: 0.95 });
  const ground = new THREE.Mesh(new THREE.BoxGeometry(gw, 30, gd), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
  ground.position.set(cx, floor - 15, -1);
  ground.receiveShadow = true;
  root.add(ground);
  // Ön plan çalıları
  const bm = new THREE.MeshLambertMaterial({ color: new THREE.Color(theme.grass).multiplyScalar(0.8) });
  for (let i = 0; i < 18; i++) {
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + r() * 0.35, 1), bm);
    b.position.set(view.xmin - 8 + r() * (view.xmax - view.xmin + 18), floor + 0.1, 3 + r() * 1.5);
    b.scale.y = 0.7; root.add(b);
  }
  return { clouds };
}

// ---------- Parçacıklar ----------
export class Particles {
  constructor(scene, count = 160) {
    this.items = [];
    const boxG = new THREE.BoxGeometry(1, 1, 1), sphG = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true });
      const mesh = new THREE.Mesh(i % 2 ? boxG : sphG, mat);
      mesh.visible = false; scene.add(mesh);
      this.items.push({ mesh, life: 0, max: 1, v: new THREE.Vector3(), spin: 0, grav: 0, grow: 0, size: 0.1 });
    }
    this.cursor = 0;
  }
  spawn(x, y, color, n, speed, size, { grav = 12, life = 0.9, grow = 0, spread = 1 } = {}) {
    for (let i = 0; i < n; i++) {
      const p = this.items[this.cursor++ % this.items.length];
      p.mesh.visible = true; p.mesh.position.set(x + (Math.random() - 0.5) * 0.2 * spread, y + (Math.random() - 0.5) * 0.2 * spread, (Math.random() - 0.5) * 0.6);
      p.mesh.material.color.set(color); p.mesh.material.opacity = 1;
      const a = Math.random() * Math.PI * 2, s = speed * (0.35 + Math.random() * 0.65);
      p.v.set(Math.cos(a) * s, Math.sin(a) * s + speed * 0.25, (Math.random() - 0.5) * s * 0.5);
      p.life = p.max = life * (0.6 + Math.random() * 0.6);
      p.spin = (Math.random() - 0.5) * 12; p.grav = grav; p.grow = grow; p.size = size * (0.6 + Math.random() * 0.8);
      p.mesh.scale.setScalar(p.size);
    }
  }
  update(dt) {
    for (const p of this.items) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) { p.mesh.visible = false; continue; }
      p.v.y -= p.grav * dt;
      p.mesh.position.addScaledVector(p.v, dt);
      p.mesh.rotation.z += p.spin * dt; p.mesh.rotation.x += p.spin * dt * 0.7;
      const t = p.life / p.max;
      p.mesh.material.opacity = Math.min(1, t * 1.6);
      p.mesh.scale.setScalar(p.size * (1 + p.grow * (1 - t)));
    }
  }
  clear() { for (const p of this.items) { p.life = 0; p.mesh.visible = false; } }
}
