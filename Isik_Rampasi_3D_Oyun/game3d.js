/* Işık Rampası 3D — Gök Fotonu (Three.js WebGL 3B Üstel Fonksiyon Oyunu)
   Kapsam: 11. Sınıf 4.1 Üstel Fonksiyonlar ve Nitel Özellikleri
   f(x) = a^x ve g(x) = k · a^(mx + r) + s — Tamamen oyun içi 3B fiziksel keşif! */

(function () {
  "use strict";

  // WebAudio yumuşak pentatonik oyun sesleri (başlangıçta kapalı)
  var ac = null;
  var soundOn = false;
  function tone(f1, f2, dur, type, vol, delay) {
    if (!soundOn) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
      var t = ac.currentTime + (delay || 0);
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = type || "triangle";
      o.frequency.setValueAtTime(f1, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.09, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) {}
  }

  function fanfare() {
    tone(523.25, 523.25, 0.13, "triangle", 0.09, 0.0);
    tone(659.25, 659.25, 0.13, "triangle", 0.09, 0.11);
    tone(783.99, 783.99, 0.13, "triangle", 0.09, 0.22);
    tone(1046.5, 1046.5, 0.30, "triangle", 0.10, 0.33);
  }

  // 8 El Yapımı 3B Bölüm (4.1 PDF kapsamının tamamı: taban, azalan, öteleme, germe, yansıma, yatay ayna, final)
  var LEVELS = [
    {
      name: "Yükselen Işık",
      fn: "f",
      init: { a: 3, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["a"],
      bases: [{ v: 1, t: "1", bad: true }, { v: 0.5, t: "1/2" }, { v: 2, t: "2" }, { v: 3, t: "3" }],
      emitter: { x: -2.2, y: 4.5 },
      crystals: [{ x: -1, y: 0.5 }, { x: 0, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 4 }],
      portal: { x: 2.35, y: 5.1 },
      barrier: { type: "below", y: 0 },
      msg: "Kristallerden geçecek tabanı (a) seçiniz ve FIRLAT ile uçuşu başlatınız!",
      hint: "x her 1 arttığında yükseklik 2 katına çıkıyor: a = 2 deneyiniz. (a = 1 düz çizgiye çöker!)"
    },
    {
      name: "Süzülen İniş",
      fn: "f",
      init: { a: 2, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["a"],
      bases: [{ v: 0.5, t: "1/2" }, { v: 1, t: "1", bad: true }, { v: 2, t: "2" }, { v: 3, t: "3" }],
      emitter: { x: -2.3, y: 6.2 },
      crystals: [{ x: -2, y: 4 }, { x: -1, y: 2 }, { x: 0, y: 1 }, { x: 2, y: 0.25 }],
      portal: { x: 2.6, y: 0.2 },
      barrier: { type: "below", y: 0 },
      msg: "Bu kez kristaller alçalarak dizilmiş! Azalan üstel ray için tabanı bulunuz.",
      hint: "0 < a < 1 aralığındaki taban (a = 1/2) sağa doğru süzülen azalan bir kaydırak oluşturur."
    },
    {
      name: "Lav Zemini",
      fn: "g",
      init: { a: 2, k: 1, m: 1, r: 0, s: 1 },
      ctrls: ["s"],
      sVals: [-3, -2, -1, 0, 1, 2],
      emitter: { x: -2.2, y: 2.8 },
      crystals: [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 2, y: 2 }],
      portal: { x: 2.45, y: 3.45 },
      barrier: { type: "below", y: -2 },
      msg: "Kırmızı lav zeminine (y = −2) değmeden rayı aşağı kaydırınız!",
      hint: "s = −2 seçtiğinizde ray y = −2 sınırının hemen üstüne oturur ve (1, 0) noktasından geçer."
    },
    {
      name: "Dikey Germe",
      fn: "g",
      init: { a: 2, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["k"],
      kVals: [-2, -1, 1, 2, 3],
      emitter: { x: -2.2, y: 4.5 },
      crystals: [{ x: -1, y: 1.5 }, { x: 0, y: 3 }, { x: 1, y: 6 }],
      portal: { x: 1.25, y: 7.1 },
      barrier: { type: "below", y: 0 },
      msg: "Kristaller normalden 3 kat yüksekte! Dikey katsayıyı (k) ayarlayınız.",
      hint: "k = 3 seçtiğinizde her y değeri 3 katına gerilir: g(0) = 3, g(1) = 6."
    },
    {
      name: "Ters Dünya",
      fn: "g",
      init: { a: 2, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["k", "s"],
      kVals: [-2, -1, 1, 2],
      sVals: [-2, 0, 2, 4],
      emitter: { x: -2.2, y: 3.85 },
      crystals: [{ x: 0, y: 3 }, { x: 1, y: 2 }, { x: 2, y: 0 }],
      portal: { x: 2.4, y: -1.3 },
      barrier: { type: "above", y: 4 },
      msg: "Tavan lazeri y = 4 hizasında! Rayı ters çevirip tavana yaklaştırınız.",
      hint: "Negatif k (k = −1) rayı aşağı yansıtır; s = 4 ile y = 4 tavanının hemen altına yerleşir."
    },
    {
      name: "Yatay Kaydırma",
      fn: "g",
      init: { a: 2, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["r", "s"],
      rVals: [-2, -1, 0, 1, 2],
      sVals: [-2, -1, 0, 1],
      emitter: { x: -2.4, y: 2.8 },
      crystals: [{ x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 3 }],
      portal: { x: 1.7, y: 5.5 },
      barrier: { type: "below", y: -1 },
      msg: "Yatay (r) ve dikey (s) ötelemeyi birleştirerek ışığı hizalayınız!",
      hint: "r = 1 sola 1 birim öteler, s = −1 aşağı 1 birim indirir: g(x) = 2ˣ⁺¹ − 1."
    },
    {
      name: "Ayna Sürüşü",
      fn: "g",
      init: { a: 2, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["k", "m", "s"],
      kVals: [-1, 1, 2],
      mVals: [-1, 1],
      sVals: [-1, 0, 1, 2],
      emitter: { x: -2.1, y: 6.4 },
      crystals: [{ x: -1, y: 5 }, { x: 0, y: 3 }, { x: 1, y: 2 }],
      portal: { x: 2.4, y: 1.38 },
      barrier: { type: "below", y: 1 },
      msg: "Taban a = 2 sabit, ama kristaller alçalıyor! Yatay yansımayı (m) keşfediniz.",
      hint: "m = −1 eğriyi y eksenine göre yansıtarak azalan yapar: g(x) = 2·2⁻ˣ + 1."
    },
    {
      name: "Gök Finali",
      fn: "g",
      init: { a: 0.5, k: 1, m: 1, r: 0, s: 0 },
      ctrls: ["k", "m", "s"],
      kVals: [-1, 1, 2],
      mVals: [-1, 1],
      sVals: [-2, -1, 0, 2],
      emitter: { x: -2.2, y: 2.5 },
      crystals: [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 2, y: 2 }],
      portal: { x: 2.5, y: 3.65 },
      barrier: { type: "below", y: -2 },
      msg: "Final! Taban a = 1/2 sabitken artan bir kaydırak kurup x eksenini geçiniz!",
      hint: "a = 1/2 iken m = −1 yatay yansıma ile (1/2)⁻ˣ = 2ˣ oluşturur; s = −2 ile mükemmel hizalanır!"
    }
  ];

  // Oyun Durumu
  var state = {
    lv: 0,
    done: LEVELS.map(function () { return false; }),
    p: { a: 3, k: 1, m: 1, r: 0, s: 0 },
    smoothP: { a: 3, k: 1, m: 1, r: 0, s: 0 },
    theme: "day",
    camMode: 0, // 0: dinamik 3B perspektif, 1: yüksek kuşbakışı, 2: ön düzlem
    flying: false,
    flyT: 0,
    flyPath: [],
    flyHits: {},
    flyViolated: false,
    flyAllHit: false
  };

  // DOM
  var el = {
    container: document.getElementById("sceneContainer"),
    lvSubtitle: document.getElementById("lvSubtitle"),
    lvStrip: document.getElementById("lvStrip"),
    camBtn: document.getElementById("camBtn"),
    soundBtn: document.getElementById("soundBtn"),
    themeBtn: document.getElementById("themeBtn"),
    fsBtn: document.getElementById("fsBtn"),
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toastText"),
    formulaBox: document.getElementById("formulaBox"),
    dockChips: document.getElementById("dockChips"),
    hintBtn: document.getElementById("hintBtn"),
    launchBtn: document.getElementById("launchBtn"),
    winOverlay: document.getElementById("winOverlay"),
    winTitle: document.getElementById("winTitle"),
    winFormula: document.getElementById("winFormula"),
    replayLvBtn: document.getElementById("replayLvBtn"),
    nextLvBtn: document.getElementById("nextLvBtn"),
    splash: document.getElementById("splash"),
    splashThemeBtn: document.getElementById("splashThemeBtn"),
    startBtn: document.getElementById("startBtn")
  };

  function isValidBase(a) {
    return a > 0 && Math.abs(a - 1) > 1e-4;
  }

  function evalY(p, x) {
    if (!isValidBase(p.a)) return p.k + p.s;
    var ex = p.m * x + p.r;
    if (ex > 25) return p.k > 0 ? 100 : -100;
    if (ex < -25) return p.s;
    return p.k * Math.pow(p.a, ex) + p.s;
  }

  function fmt(n) {
    if (Math.abs(n - 0.5) < 1e-9) return "1/2";
    var r = Math.round(n * 100) / 100;
    if (Object.is(r, -0)) r = 0;
    return String(r).replace("-", "−");
  }

  function formulaMathML(p, fn) {
    var bml = Math.abs(p.a - 0.5) < 1e-9
      ? '<mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow>'
      : '<mn>' + fmt(p.a) + '</mn>';
    var eml = p.m === 1 ? '<mi>x</mi>' : p.m === -1 ? '<mo>−</mo><mi>x</mi>' : '<mn>' + fmt(p.m) + '</mn><mi>x</mi>';
    if (p.r > 0) eml += '<mo>+</mo><mn>' + fmt(p.r) + '</mn>';
    else if (p.r < 0) eml += '<mo>−</mo><mn>' + fmt(Math.abs(p.r)) + '</mn>';
    var body = "";
    if (p.k === -1) body += '<mo>−</mo>';
    else if (p.k !== 1) body += (p.k < 0 ? '<mo>−</mo><mn>' + Math.abs(p.k) + '</mn>' : '<mn>' + p.k + '</mn>') + '<mo>·</mo>';
    body += '<msup>' + bml + '<mrow>' + eml + '</mrow></msup>';
    if (p.s > 0) body += '<mo>+</mo><mn>' + fmt(p.s) + '</mn>';
    else if (p.s < 0) body += '<mo>−</mo><mn>' + fmt(Math.abs(p.s)) + '</mn>';
    return '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>' + (fn || "g") + '</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo>' + body + '</math>';
  }

  // ==================== THREE.JS 3B SAHNE KURULUMU ====================
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0.5, 3.0, 14.5);

  var renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  el.container.appendChild(renderer.domElement);

  // Işıklar
  var hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x3b82f6, 0.95);
  scene.add(hemiLight);
  var dirLight = new THREE.DirectionalLight(0xfffbeb, 1.15);
  dirLight.position.set(7, 14, 10);
  scene.add(dirLight);
  var rimLight = new THREE.PointLight(0x38bdf8, 1.2, 35);
  rimLight.position.set(-6, 5, 5);
  scene.add(rimLight);

  // Gökyüzü Atmosferi (Gündüz bulutları, Gece yıldızları, 3B yüzen dağlar)
  var skyGroup = new THREE.Group();
  scene.add(skyGroup);

  var sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xfde047 })
  );
  sunMesh.position.set(7.5, 6.8, -12);
  skyGroup.add(sunMesh);

  // 3B Bulutlar (Gündüz)
  var cloudsGroup = new THREE.Group();
  for (var c = 0; c < 6; c++) {
    var cg = new THREE.Group();
    var cMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 });
    for (var b = 0; b < 3; b++) {
      var puff = new THREE.Mesh(new THREE.SphereGeometry(0.75 + (b === 1 ? 0.35 : 0), 14, 14), cMat);
      puff.position.set((b - 1) * 0.85, b === 1 ? 0.25 : 0, 0);
      cg.add(puff);
    }
    cg.position.set(-12 + c * 5, 5.2 + (c % 3) * 1.1, -9 - (c % 2) * 3);
    cg.userData.speed = 0.006 + (c % 3) * 0.003;
    cloudsGroup.add(cg);
  }
  skyGroup.add(cloudsGroup);

  // 3B Yıldız Alanı (Gece)
  var starGeo = new THREE.BufferGeometry();
  var starPos = new Float32Array(260 * 3);
  for (var si = 0; si < 260; si++) {
    starPos[si * 3] = (Math.random() - 0.5) * 44;
    starPos[si * 3 + 1] = -3 + Math.random() * 18;
    starPos[si * 3 + 2] = -6 - Math.random() * 22;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  var starsPoints = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xfef3c7, size: 0.14, transparent: true, opacity: 0.9 })
  );
  skyGroup.add(starsPoints);

  // Uzak 3B Yüzen Kristal Adalar / Tepeler
  var mountainsGroup = new THREE.Group();
  var mPositions = [
    [-9.5, -4.5, -9, 3.2, 5.2],
    [-4.2, -5.2, -12, 4.5, 6.4],
    [3.8, -5.0, -11, 4.0, 5.8],
    [9.8, -4.2, -8.5, 3.4, 5.5]
  ];
  var mMat = new THREE.MeshLambertMaterial({ color: 0x60a5fa, flatShading: true });
  mPositions.forEach(function (mp) {
    var cone = new THREE.Mesh(new THREE.ConeGeometry(mp[3], mp[4], 6), mMat);
    cone.position.set(mp[0], mp[1], mp[2]);
    mountainsGroup.add(cone);
  });
  scene.add(mountainsGroup);

  // 3B Koordinat Izgarası (İnce, şeffaf, okunaklı)
  var gridGroup = new THREE.Group();
  scene.add(gridGroup);
  var gridLineMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.2 });
  var axisLineMat = new THREE.LineBasicMaterial({ color: 0x1e3a8a, transparent: true, opacity: 0.65 });

  function addLine(x1, y1, x2, y2, mat) {
    var g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x1, y1, -0.25),
      new THREE.Vector3(x2, y2, -0.25)
    ]);
    gridGroup.add(new THREE.Line(g, mat));
  }
  for (var gx = -4; gx <= 4; gx++) addLine(gx, -3.5, gx, 7.5, gx === 0 ? axisLineMat : gridLineMat);
  for (var gy = -3; gy <= 7; gy++) addLine(-4.5, gy, 4.5, gy, gy === 0 ? axisLineMat : gridLineMat);

  // 3B Üstel Işık Rayı (Dinamik TubeGeometry)
  var railMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.35
  });
  var railMesh = null;

  function rebuildRail(p) {
    if (railMesh) {
      scene.remove(railMesh);
      railMesh.geometry.dispose();
    }
    var pts = [];
    for (var i = 0; i <= 72; i++) {
      var x = -3.8 + (i / 72) * 7.6;
      var y = evalY(p, x);
      if (y > 8.8) y = 8.8;
      if (y < -4.2) y = -4.2;
      pts.push(new THREE.Vector3(x, y, 0));
    }
    var curve = new THREE.CatmullRomCurve3(pts);
    var tubeGeo = new THREE.TubeGeometry(curve, 96, 0.13, 12, false);
    if (!isValidBase(p.a)) {
      railMat.color.setHex(0xe11d48);
      railMat.emissive.setHex(0x9f1239);
    } else if (state.theme === "night") {
      railMat.color.setHex(0x38bdf8);
      railMat.emissive.setHex(0x0284c7);
    } else {
      railMat.color.setHex(0x1d4ed8);
      railMat.emissive.setHex(0x1e40af);
    }
    railMesh = new THREE.Mesh(tubeGeo, railMat);
    scene.add(railMesh);
  }

  // 3B Bölüm Nesneleri (Kristaller, Fırlatıcı, Portal, Lazer Bariyeri)
  var levelGroup = new THREE.Group();
  scene.add(levelGroup);
  var crystalMeshes = [];
  var portalMesh = null;
  var barrierMesh = null;

  // 3B Sevimli Foton Küresi (Hero!)
  var heroGroup = new THREE.Group();
  var heroCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.75, roughness: 0.2 })
  );
  heroGroup.add(heroCore);
  var heroRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.42, 0.04, 12, 32),
    new THREE.MeshBasicMaterial({ color: 0xfffbeb })
  );
  heroRing.rotation.x = Math.PI * 0.35;
  heroGroup.add(heroRing);
  var eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  var eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), eyeMat);
  eyeL.position.set(-0.09, 0.05, 0.25);
  var eyeR = eyeL.clone();
  eyeR.position.x = 0.09;
  heroGroup.add(eyeL, eyeR);
  scene.add(heroGroup);

  // 3B Parçacık Sistemi (Kristal patlamaları & havai fişek)
  var particles = [];
  var partGeo = new THREE.OctahedronGeometry(0.09, 0);

  function spawnBurst3D(x, y, z, hex, count) {
    for (var i = 0; i < (count || 16); i++) {
      var m = new THREE.Mesh(partGeo, new THREE.MeshBasicMaterial({ color: hex }));
      m.position.set(x, y, z);
      var a = Math.random() * Math.PI * 2;
      var elv = (Math.random() - 0.3) * Math.PI;
      var sp = 0.05 + Math.random() * 0.11;
      m.userData = {
        vx: Math.cos(a) * Math.cos(elv) * sp,
        vy: Math.sin(elv) * sp + 0.05,
        vz: Math.sin(a) * Math.cos(elv) * sp,
        life: 1.0
      };
      scene.add(m);
      particles.push(m);
    }
  }

  function buildLevelObjects(lv) {
    while (levelGroup.children.length) levelGroup.remove(levelGroup.children[0]);
    crystalMeshes = [];

    // 3B Fırlatma Platformu
    var pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.52, 0.18, 16),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.4 })
    );
    pad.position.set(lv.emitter.x, lv.emitter.y - 0.38, 0);
    levelGroup.add(pad);

    // 3B Yüzen Yıldız Kristalleri
    lv.crystals.forEach(function (c) {
      var mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.15, metalness: 0.4 })
      );
      mesh.position.set(c.x, c.y, 0);
      mesh.userData = { baseY: c.y, collected: false };
      levelGroup.add(mesh);
      crystalMeshes.push(mesh);
    });

    // 3B Bitiş Portalı
    portalMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.08, 14, 32),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.7 })
    );
    portalMesh.position.set(lv.portal.x, lv.portal.y, 0);
    levelGroup.add(portalMesh);

    // 3B Lazer / Lav Bariyeri Düzlemi
    if (lv.barrier) {
      var bGeo = new THREE.PlaneGeometry(11, 2.8);
      var bMat = new THREE.MeshBasicMaterial({
        color: 0xe11d48,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide
      });
      barrierMesh = new THREE.Mesh(bGeo, bMat);
      barrierMesh.rotation.x = Math.PI / 2;
      barrierMesh.position.set(0, lv.barrier.y, 0);
      levelGroup.add(barrierMesh);
    }

    heroGroup.position.set(lv.emitter.x, lv.emitter.y, 0);
  }

  // Tema geçişi (Gündüz / Gece)
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    var night = theme === "night";
    scene.background = new THREE.Color(night ? 0x071024 : 0xcbe7ff);
    scene.fog = new THREE.Fog(night ? 0x071024 : 0xdbf0ff, 18, 42);
    cloudsGroup.visible = !night;
    starsPoints.visible = night;
    sunMesh.material.color.setHex(night ? 0xfef08a : 0xfde047);
    mMat.color.setHex(night ? 0x1e3a5f : 0x7dd3fc);
    hemiLight.intensity = night ? 0.65 : 1.0;
    el.themeBtn.textContent = night ? "☀" : "🌙";
    el.splashThemeBtn.textContent = night ? "☀ Gündüz Modu" : "🌙 Gece Modu";
    rebuildRail(state.smoothP);
  }

  // Arayüz & Kontroller
  function showToast(kind, text) {
    el.toast.className = "toast" + (kind ? " " + kind : "");
    el.toastText.textContent = text;
  }

  function renderDock() {
    var lv = LEVELS[state.lv];
    el.lvSubtitle.textContent = "Bölüm " + (state.lv + 1) + " · " + lv.name;
    el.formulaBox.innerHTML = formulaMathML(state.p, lv.fn);

    el.lvStrip.innerHTML = "";
    LEVELS.forEach(function (_, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "lv-dot" + (i === state.lv ? " active" : "") + (state.done[i] ? " done" : "");
      b.textContent = state.done[i] ? "✓" : String(i + 1);
      b.addEventListener("click", function () { loadLevel(i); });
      el.lvStrip.appendChild(b);
    });

    var html = "";
    if (lv.ctrls.indexOf("a") >= 0) {
      html += '<div class="chip-grp"><span class="chip-lbl">Taban a</span>';
      lv.bases.forEach(function (b) {
        html += '<button type="button" class="chip' + (Math.abs(state.p.a - b.v) < 1e-6 ? " on" : "") + (b.bad ? " bad" : "") + '" data-p="a" data-v="' + b.v + '">' + b.t + '</button>';
      });
      html += '</div>';
    }
    if (lv.ctrls.indexOf("k") >= 0) {
      html += '<div class="chip-grp"><span class="chip-lbl">k</span>';
      (lv.kVals || [-1, 1, 2]).forEach(function (v) {
        html += '<button type="button" class="chip' + (state.p.k === v ? " on" : "") + '" data-p="k" data-v="' + v + '">' + fmt(v) + '</button>';
      });
      html += '</div>';
    }
    if (lv.ctrls.indexOf("m") >= 0) {
      html += '<div class="chip-grp"><span class="chip-lbl">m</span>';
      (lv.mVals || [-1, 1]).forEach(function (v) {
        html += '<button type="button" class="chip' + (state.p.m === v ? " on" : "") + '" data-p="m" data-v="' + v + '">' + fmt(v) + '</button>';
      });
      html += '</div>';
    }
    if (lv.ctrls.indexOf("r") >= 0) {
      html += '<div class="chip-grp"><span class="chip-lbl">r</span>';
      (lv.rVals || [-1, 0, 1]).forEach(function (v) {
        html += '<button type="button" class="chip' + (state.p.r === v ? " on" : "") + '" data-p="r" data-v="' + v + '">' + fmt(v) + '</button>';
      });
      html += '</div>';
    }
    if (lv.ctrls.indexOf("s") >= 0) {
      html += '<div class="chip-grp"><span class="chip-lbl">Sınır s</span>';
      (lv.sVals || [-2, 0, 2]).forEach(function (v) {
        html += '<button type="button" class="chip' + (state.p.s === v ? " on" : "") + '" data-p="s" data-v="' + v + '">' + fmt(v) + '</button>';
      });
      html += '</div>';
    }

    el.dockChips.innerHTML = html;
    el.dockChips.querySelectorAll("[data-p]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (state.flying) return;
        state.p[btn.getAttribute("data-p")] = parseFloat(btn.getAttribute("data-v"));
        tone(440, 520, 0.07, "sine", 0.06);
        if (!isValidBase(state.p.a)) {
          showToast("err", "a = 1 olduğunda sabit doğru oluşur; üstel ray kurulamaz!");
        } else {
          showToast("", LEVELS[state.lv].msg);
        }
        renderDock();
      });
    });
  }

  function loadLevel(idx) {
    state.lv = idx;
    state.flying = false;
    el.winOverlay.hidden = true;
    var lv = LEVELS[idx];
    state.p = Object.assign({}, lv.init);
    state.smoothP = Object.assign({}, lv.init);
    buildLevelObjects(lv);
    rebuildRail(state.smoothP);
    showToast("", lv.msg);
    renderDock();
  }

  // Fotonu 3B Ray Boyunca Fırlatma
  function launchPhoton() {
    var lv = LEVELS[state.lv];
    if (!isValidBase(state.p.a)) {
      tone(200, 140, 0.16, "sawtooth", 0.07);
      showToast("err", "Taban a = 1 olamaz! Başka bir taban seçiniz.");
      if (typeof window.sinyalYolla === "function") window.sinyalYolla();
      return;
    }

    // Kristalleri sıfırla
    crystalMeshes.forEach(function (m) {
      m.visible = true;
      m.userData.collected = false;
    });

    // Yörünge hesapla
    var path = [];
    var ex = lv.emitter.x;
    var y0 = evalY(state.p, ex);
    if (y0 <= lv.emitter.y + 0.5 && y0 >= -4) {
      for (var d = 0; d <= 12; d++) {
        path.push({ x: ex, y: lv.emitter.y + (y0 - lv.emitter.y) * (d / 12) });
      }
    }
    var hits = {};
    var violated = false;
    var maxX = Math.max(lv.portal.x + 0.2, 2.6);
    for (var i = 0; i <= 110; i++) {
      var x = ex + (i / 110) * (maxX - ex);
      var y = evalY(state.p, x);
      if (y > 8.5 || y < -4.2) break;
      path.push({ x: x, y: y });
      if (lv.barrier) {
        if (lv.barrier.type === "below" && y < lv.barrier.y - 0.05) violated = true;
        if (lv.barrier.type === "above" && y > lv.barrier.y + 0.05) violated = true;
      }
      lv.crystals.forEach(function (c, ci) {
        if (Math.hypot(x - c.x, y - c.y) <= 0.36) hits[ci] = true;
      });
    }

    state.flying = true;
    state.flyT = 0;
    state.flyPath = path;
    state.flyHits = {};
    state.flyViolated = violated;
    state.flyAllHit = lv.crystals.every(function (_, ci) { return Boolean(hits[ci]); });
    tone(360, 580, 0.16, "triangle", 0.08);

    if (typeof window.sinyalYolla === "function") window.sinyalYolla();
  }

  // Olaylar
  el.launchBtn.addEventListener("click", launchPhoton);
  el.hintBtn.addEventListener("click", function () {
    showToast("", "İpucu: " + LEVELS[state.lv].hint);
  });
  el.soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    el.soundBtn.textContent = soundOn ? "🔊" : "🔇";
    if (soundOn) tone(523, 659, 0.1, "triangle", 0.07);
  });
  el.themeBtn.addEventListener("click", function () {
    applyTheme(state.theme === "day" ? "night" : "day");
  });
  el.splashThemeBtn.addEventListener("click", function () {
    applyTheme(state.theme === "day" ? "night" : "day");
  });
  el.camBtn.addEventListener("click", function () {
    state.camMode = (state.camMode + 1) % 3;
    showToast("", state.camMode === 0 ? "Kamera: Dinamik 3B" : state.camMode === 1 ? "Kamera: Panoramik Açı" : "Kamera: Düz Cephe");
  });
  el.fsBtn.addEventListener("click", function () {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  });
  el.startBtn.addEventListener("click", function () {
    el.splash.hidden = true;
    tone(523, 784, 0.14, "triangle", 0.08);
  });
  el.replayLvBtn.addEventListener("click", function () {
    el.winOverlay.hidden = true;
    launchPhoton();
  });
  el.nextLvBtn.addEventListener("click", function () {
    el.winOverlay.hidden = true;
    loadLevel((state.lv + 1) % LEVELS.length);
  });

  window.addEventListener("keydown", function (ev) {
    if (ev.code === "Space" && el.splash.hidden && el.winOverlay.hidden) {
      ev.preventDefault();
      launchPhoton();
    }
  });

  window.addEventListener("resize", function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ==================== 60FPS 3B ANİMASYON DÖNGÜSÜ ====================
  var clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    var dt = Math.min(clock.getDelta(), 0.05);
    var t = clock.elapsedTime;

    // 1. Ray parametrelerini yumuşakça (spring) 3B bük
    var needsMorph = false;
    ["a", "k", "m", "r", "s"].forEach(function (k) {
      var diff = state.p[k] - state.smoothP[k];
      if (Math.abs(diff) > 0.004) {
        state.smoothP[k] += diff * Math.min(1, dt * 11);
        needsMorph = true;
      } else if (state.smoothP[k] !== state.p[k]) {
        state.smoothP[k] = state.p[k];
        needsMorph = true;
      }
    });
    if (needsMorph) rebuildRail(state.smoothP);

    // 2. Bulutlar & kristaller & portal salınımı
    cloudsGroup.children.forEach(function (cg) {
      cg.position.x += cg.userData.speed;
      if (cg.position.x > 16) cg.position.x = -16;
    });
    crystalMeshes.forEach(function (m, i) {
      if (!m.visible) return;
      m.rotation.y = t * 2.0 + i;
      m.position.y = m.userData.baseY + Math.sin(t * 2.8 + i * 1.3) * 0.12;
    });
    if (portalMesh) {
      portalMesh.rotation.z = t * 1.6;
      portalMesh.rotation.y = Math.sin(t * 1.2) * 0.35;
    }
    heroRing.rotation.z = t * 2.5;

    // 3. Foton uçuş animasyonu
    if (state.flying && state.flyPath.length > 1) {
      state.flyT += dt * 44;
      var idx = Math.min(state.flyPath.length - 1, Math.floor(state.flyT));
      var pt = state.flyPath[idx];
      heroGroup.position.set(pt.x, pt.y + 0.18, 0);

      // Kristal toplama
      crystalMeshes.forEach(function (m, ci) {
        if (!m.userData.collected && Math.hypot(pt.x - m.position.x, pt.y - m.userData.baseY) <= 0.45) {
          m.userData.collected = true;
          m.visible = false;
          spawnBurst3D(m.position.x, m.userData.baseY, 0, 0xfbbf24, 18);
          tone(587 + ci * 110, 880 + ci * 110, 0.15, "triangle", 0.09);
        }
      });

      if (idx >= state.flyPath.length - 1) {
        state.flying = false;
        var lv = LEVELS[state.lv];
        if (state.flyViolated) {
          spawnBurst3D(pt.x, pt.y, 0, 0xf43f5e, 18);
          tone(190, 120, 0.2, "sawtooth", 0.08);
          showToast("err", "Foton bariyere değdi! Sınır (s) ve yönü yeniden ayarlayınız.");
        } else if (!state.flyAllHit) {
          tone(250, 190, 0.16, "sine", 0.07);
          showToast("err", "Bazı kristaller kaldı! Rayı kristallerden geçecek şekilde ayarlayınız.");
        } else {
          state.done[state.lv] = true;
          fanfare();
          spawnBurst3D(lv.portal.x, lv.portal.y, 0, 0x4ade80, 26);
          spawnBurst3D(lv.portal.x, lv.portal.y + 0.6, 0.5, 0xfbbf24, 22);
          el.winTitle.textContent = state.lv === LEVELS.length - 1 ? "Tüm 8 Bölüm Tamamlandı!" : "Bölüm " + (state.lv + 1) + " Geçildi!";
          el.winFormula.innerHTML = formulaMathML(state.p, lv.fn);
          el.nextLvBtn.textContent = state.lv === LEVELS.length - 1 ? "Baştan Oyna ↻" : "Sonraki Bölüm →";
          el.winOverlay.hidden = false;
          renderDock();
        }
      }
    } else {
      var lvCur = LEVELS[state.lv];
      heroGroup.position.set(lvCur.emitter.x, lvCur.emitter.y + Math.sin(t * 3) * 0.08, 0);
    }

    // 4. 3B Parçacıkları güncelle
    for (var pi = particles.length - 1; pi >= 0; pi--) {
      var pm = particles[pi];
      pm.position.x += pm.userData.vx;
      pm.position.y += pm.userData.vy;
      pm.position.z += pm.userData.vz;
      pm.userData.vy -= 0.004;
      pm.userData.life -= 0.025;
      pm.scale.setScalar(Math.max(0.01, pm.userData.life));
      if (pm.userData.life <= 0) {
        scene.remove(pm);
        particles.splice(pi, 1);
      }
    }

    // 5. Yumuşak 3B kamera hareketi
    var targetCam = state.camMode === 0
      ? new THREE.Vector3(Math.sin(t * 0.25) * 1.1 + (state.flying ? heroGroup.position.x * 0.25 : 0), 2.5, 13.8)
      : state.camMode === 1
      ? new THREE.Vector3(3.8, 5.2, 13.5)
      : new THREE.Vector3(0, 2.0, 14.2);
    camera.position.lerp(targetCam, dt * 3.0);
    camera.lookAt(0, 1.8, 0);

    renderer.render(scene, camera);
  }

  // Başlat
  applyTheme("day");
  loadLevel(0);
  animate();
})();
