/* Kayıp Balık Demo — Üstel Fonksiyon Yolculuğu
   60fps Sualtı Parallax Motoru, Palyaço Balığı Demo + Baloncuk Halkası +
   Seviye Sonu Aile Sürüsü Buluşması + Zorluğa Göre Uyarlanan Hız */

(function () {
  "use strict";

  var MISSIONS = window.MISSIONS || [];
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // WebAudio sualtı arkade arka plan müziği, sıcak kavuşma müziği & efektler
  var audioCtx = null;
  var soundOn = true;
  var bgmTimer = null;
  var bgmStep = 0;

  function ensureAudio() {
    if (!soundOn) return null;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function tone(f1, f2, dur, type, vol, delay) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var t = ac.currentTime + (delay || 0);
      var o = ac.createOscillator();
      var gNode = ac.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f1, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      gNode.gain.setValueAtTime(0.0001, t);
      gNode.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.015);
      gNode.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(gNode);
      gNode.connect(ac.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    } catch (e) {}
  }

  // Sualtı temalı neşeli arkade arka plan müziği (3/4 okyanus valsi / marimba hissi)
  var OCEAN_MELODY = [
    523.25, 659.25, 783.99, 659.25, 587.33, 659.25,
    523.25, 0,      440.00, 523.25, 659.25, 523.25,
    587.33, 659.25, 783.99, 880.00, 783.99, 659.25,
    587.33, 523.25, 493.88, 587.33, 659.25, 0
  ];
  var OCEAN_BASS = [
    130.81, 0, 196.00, 130.81, 0, 196.00,
    174.61, 0, 220.00, 174.61, 0, 220.00,
    146.83, 0, 220.00, 196.00, 0, 246.94,
    196.00, 0, 246.94, 130.81, 0, 196.00
  ];

  function playBgmTick() {
    if (!soundOn || g.phase !== "playing") return;
    var ac = ensureAudio();
    if (!ac) return;
    var idx = bgmStep % OCEAN_MELODY.length;
    var mel = OCEAN_MELODY[idx];
    var bas = OCEAN_BASS[idx];
    if (mel > 0) {
      tone(mel, mel * 1.002, 0.24, "triangle", 0.034, 0);
    }
    if (bas > 0) {
      tone(bas, bas, 0.34, "sine", 0.038, 0);
    }
    // Her 6 vuruşta hafif sualtı baloncuk parıltısı
    if (idx % 6 === 0 && mel > 0) {
      tone(mel * 2, mel * 2.01, 0.16, "sine", 0.014, 0.03);
    }
    bgmStep++;
  }

  function startBgm() {
    if (bgmTimer || !soundOn) return;
    ensureAudio();
    playBgmTick();
    bgmTimer = setInterval(playBgmTick, 275);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  // Aileye kavuşmaya özgü sıcak, duygusal okyanus arpı / müzik kutusu melodisi
  function playWarmReunionMusic(isFinal) {
    stopBgm();
    if (!soundOn) return;
    var ac = ensureAudio();
    if (!ac) return;

    // Sıcak akorlar (Cmaj7 -> Am7 -> Fmaj7 -> G9 -> Cmaj9)
    var chords = [
      { t: 0.05, notes: [261.63, 329.63, 392.00, 493.88], dur: 1.05 },
      { t: 0.95, notes: [220.00, 329.63, 392.00, 523.25], dur: 1.05 },
      { t: 1.85, notes: [174.61, 261.63, 349.23, 440.00], dur: 1.05 },
      { t: 2.75, notes: [261.63, 329.63, 392.00, 587.33, 659.25], dur: isFinal ? 1.75 : 1.15 }
    ];
    chords.forEach(function (ch) {
      ch.notes.forEach(function (freq, ni) {
        tone(freq, freq, ch.dur, "sine", 0.032, ch.t + ni * 0.045);
      });
    });

    // Üstte sıcak kavuşma ezgisi
    var lead = isFinal
      ? [
          [523.25, 0.15, 0.42], [659.25, 0.55, 0.42], [783.99, 0.95, 0.55],
          [880.00, 1.50, 0.48], [783.99, 1.98, 0.48], [659.25, 2.46, 0.52],
          [783.99, 2.98, 0.52], [1046.5, 3.50, 1.15]
        ]
      : [
          [523.25, 0.15, 0.38], [659.25, 0.52, 0.38], [783.99, 0.92, 0.50],
          [659.25, 1.48, 0.42], [783.99, 1.92, 0.45], [880.00, 2.38, 0.48],
          [1046.5, 2.88, 0.85]
        ];
    lead.forEach(function (n) {
      tone(n[0], n[0] * 1.003, n[2], "triangle", 0.052, n[1]);
    });
  }

  // DOM referansları
  var el = {
    stageWrap: document.getElementById("stageWrap"),
    cv: document.getElementById("gameCanvas"),
    shieldDisplay: document.getElementById("shieldDisplay"),
    scoreDisplay: document.getElementById("scoreDisplay"),
    foundDisplay: document.getElementById("foundDisplay"),
    timerDisplay: document.getElementById("timerDisplay"),
    soundBtn: document.getElementById("soundBtn"),
    themeBtn: document.getElementById("themeBtn"),
    fsBtn: document.getElementById("fsBtn"),
    helpBtn: document.getElementById("helpBtn"),
    menuBtn: document.getElementById("menuBtn"),
    feedbackPill: document.getElementById("feedbackPill"),
    introModal: document.getElementById("introModal"),
    introTitle: document.getElementById("introTitle"),
    mDayBtn: document.getElementById("mDayBtn"),
    mNightBtn: document.getElementById("mNightBtn"),
    mFsBtn: document.getElementById("mFsBtn"),
    startBtn: document.getElementById("startBtn"),
    pauseModal: document.getElementById("pauseModal"),
    pauseTitle: document.getElementById("pauseTitle"),
    resumeBtn: document.getElementById("resumeBtn"),
    restartBtn: document.getElementById("restartBtn"),
    endNowBtn: document.getElementById("endNowBtn"),
    reportModal: document.getElementById("reportModal"),
    reportTitle: document.getElementById("reportTitle"),
    reportMedal: document.getElementById("reportMedal"),
    reportScore: document.getElementById("reportScore"),
    reportSummary: document.getElementById("reportSummary"),
    reviewBox: document.getElementById("reviewBox"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    missionTag: document.getElementById("missionTag"),
    missionQuestion: document.getElementById("missionQuestion"),
    missionSub: document.getElementById("missionSub"),
    fireBtn: document.getElementById("fireBtn")
  };

  var ctx = el.cv.getContext("2d");
  var W = 960;
  var H = 520;

  // Aile sürüsü renk paletleri (palyaço balığı ailesi ve yakın resif akrabaları)
  var FAMILY_PALETTES = [
    { body: "#ff7a18", belly: "#ffb347", fin: "#ea580c", stripe: "#ffffff", stroke: "#7c2d12" },
    { body: "#f97316", belly: "#fdba74", fin: "#c2410c", stripe: "#fff7ed", stroke: "#7c2d12" },
    { body: "#fb923c", belly: "#fde68a", fin: "#ea580c", stripe: "#ffffff", stroke: "#9a3412" },
    { body: "#f59e0b", belly: "#fef08a", fin: "#d97706", stripe: "#ffffff", stroke: "#78350f" },
    { body: "#ff6b4a", belly: "#ffb59e", fin: "#dc2626", stripe: "#ffffff", stroke: "#7f1d1d" }
  ];

  // Oyun Durumu
  var g = {
    phase: "intro", // "intro" | "playing" | "reunion" | "paused" | "ended"
    missionIdx: 0,
    score: 0,
    shields: 3,
    timeLeft: 300, // 5:00
    foundCount: 0,
    neededCount: 0,
    graceTimer: 0,
    invulnTimer: 0,
    lastShotAt: 0,
    mistakes: [],
    completedMissions: 0,
    demo: { x: 115, y: 260, r: 26, tailPhase: 0, homeX: 115 },
    pointerY: null,
    keys: {},
    capsules: [],
    pulses: [],
    pops: [],
    reunion: {
      active: false,
      elapsed: 0,
      duration: 2.2,
      isFinal: false,
      school: [],
      demoStartX: 115,
      demoStartY: 260,
      heartTimer: 0
    },
    bubbles: Array.from({ length: 28 }, function (_, i) {
      return { x: (i * 41) % 960, y: (i * 63) % 520, r: 2 + (i % 5), sp: 16 + (i % 4) * 9 };
    }),
    bgFish: Array.from({ length: 7 }, function (_, i) {
      return { x: (i * 155) % 960, y: 95 + (i * 53) % 290, s: 0.35 + (i % 3) * 0.12, sp: 18 + (i % 3) * 8 };
    }),
    scroll: 0,
    fbTimer: 0
  };

  function isNight() {
    return document.documentElement.getAttribute("data-theme") === "night";
  }

  function resize() {
    var r = el.stageWrap.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(r.width);
    H = Math.round(r.height);
    el.cv.width = Math.round(W * dpr);
    el.cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.demo.homeX = Math.max(82, Math.min(130, W * 0.13));
    if (!g.reunion.active) {
      g.demo.x = Math.max(70, Math.min(W * 0.30, g.demo.x));
      g.demo.y = Math.max(74, Math.min(H - 54, g.demo.y));
    }
  }

  // Yerel MathJax yardımcıları (dik dizgi + Canvas SVG sprite önbelleği)
  var mathSpriteCache = {};

  function typesetEl(node) {
    if (!node || !window.MathJax || typeof window.MathJax.typesetPromise !== "function") return;
    try {
      if (typeof window.MathJax.typesetClear === "function") {
        window.MathJax.typesetClear([node]);
      }
      window.MathJax.typesetPromise([node]).catch(function () {});
    } catch (e) {}
  }

  function getMathSprite(tex, color) {
    var key = color + "::" + tex;
    if (mathSpriteCache[key]) return mathSpriteCache[key];
    if (!window.MathJax || typeof window.MathJax.tex2svg !== "function") return null;
    try {
      var wrapper = window.MathJax.tex2svg(tex, { display: false });
      var svgEl = wrapper && wrapper.querySelector("svg");
      if (!svgEl) return null;
      var vb = (svgEl.getAttribute("viewBox") || "0 0 1000 500").trim().split(/\s+/).map(Number);
      var vbW = vb[2] || 1000;
      var vbH = vb[3] || 500;
      // MathJax 1em ≈ 1000 SVG birim; hedef gövde yüksekliğini net ve orantılı ölçekle
      var scalePx = 19 / 1000;
      var pxW = Math.max(24, Math.ceil(vbW * scalePx));
      var pxH = Math.max(18, Math.ceil(vbH * scalePx));
      svgEl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      svgEl.setAttribute("width", String(pxW * 2));
      svgEl.setAttribute("height", String(pxH * 2));
      svgEl.setAttribute("style", "color:" + color + ";");
      var serialized = new XMLSerializer().serializeToString(svgEl)
        .replace(/currentColor/g, color);
      var img = new Image();
      var entry = { img: img, ready: false, w: pxW, h: pxH };
      img.onload = function () { entry.ready = true; };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(serialized);
      mathSpriteCache[key] = entry;
      return entry;
    } catch (e) {
      return null;
    }
  }

  function showFeedback(kind, msg, duration) {
    el.feedbackPill.className = "feedback-pill " + kind;
    el.feedbackPill.innerHTML = msg;
    el.feedbackPill.hidden = false;
    g.fbTimer = duration || 2.8;
    typesetEl(el.feedbackPill);
  }

  function updateHUD() {
    var s = "";
    for (var i = 0; i < 3; i++) s += i < g.shields ? "❤️" : "🤍";
    el.shieldDisplay.textContent = s;
    el.scoreDisplay.textContent = "Puan: " + g.score;
    el.foundDisplay.textContent = "Bulunan: " + g.foundCount + " / " + g.neededCount;
    var mm = Math.floor(Math.max(0, g.timeLeft) / 60);
    var ss = Math.floor(Math.max(0, g.timeLeft) % 60);
    el.timerDisplay.textContent = (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function loadMission(idx) {
    g.missionIdx = idx;
    var m = MISSIONS[idx];
    g.foundCount = 0;
    g.neededCount = m.targets.filter(function (t) { return t.correct; }).length;
    g.graceTimer = typeof m.grace === "number" ? m.grace : 2.0;
    g.pulses = [];
    g.pointerY = null;
    g.reunion.active = false;
    g.reunion.school = [];
    g.demo.x = g.demo.homeX;
    g.demo.y = H * 0.52;

    el.missionTag.textContent = "Seviye " + (idx + 1) + " / " + MISSIONS.length + (m.reef ? " · " + m.reef : "");
    el.missionQuestion.innerHTML = m.question;
    el.missionSub.innerHTML = m.sub;
    typesetEl(el.missionQuestion);
    typesetEl(el.missionSub);

    var baseSpeed = typeof m.speed === "number" ? m.speed : 52;
    var shuffled = shuffle(m.targets);
    var laneTop = 94;
    var laneBot = Math.max(248, H - 64);
    var stepY = (laneBot - laneTop) / 3;

    g.capsules = shuffled.map(function (t, i) {
      var tex = t.tex || t.label;
      var daySp = getMathSprite(tex, "#0c2336");
      getMathSprite(tex, "#f0f9ff");
      var hasFrac = tex.indexOf("\\dfrac") !== -1 || tex.indexOf("\\frac") !== -1;
      var sprW = daySp ? daySp.w : t.label.length * 9.6;
      var sprH = daySp ? daySp.h : 22;
      return {
        label: t.label,
        tex: tex,
        correct: t.correct,
        why: t.why,
        x: W + 100 + i * 140,
        y: laneTop + i * stepY,
        baseY: laneTop + i * stepY,
        vx: -(baseSpeed + (i % 2) * 8),
        phase: i * 1.4,
        w: Math.max(150, Math.ceil(sprW + 44)),
        h: Math.max(hasFrac ? 60 : 48, Math.ceil(sprH + 22)),
        alive: true
      };
    });

    updateHUD();
  }

  function startReunion(isFinal) {
    g.phase = "reunion";
    g.pulses = [];
    g.capsules = [];
    g.reunion.active = true;
    g.reunion.elapsed = 0;
    g.reunion.duration = reducedMotion ? 1.2 : (isFinal ? 4.8 : 3.8);
    g.reunion.isFinal = isFinal;
    g.reunion.demoStartX = g.demo.x;
    g.reunion.demoStartY = g.demo.y;
    g.reunion.heartTimer = 0;

    // Kalabalık aile balık sürüsü oluştur (ebeveyn + kardeşler)
    var count = isFinal ? 20 : 14;
    var school = [];
    var targetY = Math.max(130, Math.min(H - 130, g.demo.y));
    for (var i = 0; i < count; i++) {
      var ring = i < 6 ? 1 : i < 13 ? 2 : 3;
      var angle = (i / Math.max(1, count)) * Math.PI * 2 + ring * 0.55;
      var ox = Math.cos(angle) * (44 * ring + (i % 3) * 14);
      var oy = Math.sin(angle) * (28 * ring + (i % 2) * 12);
      var scale = i < 2 ? 1.18 : (0.58 + (i % 4) * 0.14); // 2 büyük anne/baba balığı + kardeşler
      school.push({
        startX: W + 65 + (i % 5) * 44 + ring * 30,
        startY: targetY + oy * 1.15,
        offX: ox,
        offY: oy,
        x: W + 80,
        y: targetY + oy,
        scale: scale,
        phase: i * 0.75,
        palette: FAMILY_PALETTES[i % FAMILY_PALETTES.length]
      });
    }
    g.reunion.school = school;

    // Sıcak aileye kavuşma müziği
    playWarmReunionMusic(isFinal);

    if (isFinal) {
      showFeedback("ok", "🎉 Demo tüm ailesiyle Aile Resifi'nde buluştu! (+100 puan)", 4.6);
    } else {
      var nextReef = MISSIONS[g.missionIdx + 1] && MISSIONS[g.missionIdx + 1].reef
        ? MISSIONS[g.missionIdx + 1].reef
        : "Sonraki Resif";
      showFeedback("ok", "🐠 Demo ailesinin sürüsüne karıştı! Sıradaki durak: " + nextReef + " (+100 puan)", 3.6);
    }
  }

  function fireBubble() {
    if (g.phase !== "playing") return;
    var now = performance.now();
    if (now - g.lastShotAt < 210) return;
    g.lastShotAt = now;
    g.pulses.push({
      x: g.demo.x + 30,
      y: g.demo.y,
      vx: 520,
      r: 10
    });
    tone(480, 760, 0.09, "sine", 0.07);
  }

  function spawnPop(x, y, txt, col) {
    g.pops.push({ x: x, y: y, txt: txt, col: col, life: 1.0 });
  }

  function handleCapsuleHit(cap, byCollision) {
    if (!cap.alive) return;
    cap.alive = false;

    if (cap.correct && !byCollision) {
      g.foundCount++;
      tone(620, 940, 0.14, "triangle", 0.09);
      spawnPop(cap.x, cap.y, "✓", "#22c55e");
      if (g.foundCount >= g.neededCount) {
        g.score += 100;
        g.completedMissions++;
        updateHUD();
        startReunion(g.missionIdx + 1 >= MISSIONS.length);
      } else {
        showFeedback("ok", "Harika! Kalan hedef: " + (g.neededCount - g.foundCount), 1.8);
        updateHUD();
      }
    } else if (cap.correct && byCollision) {
      // Demo doğru baloncuğa doğrudan yüzerek de yakalayabilir
      cap.alive = true;
      handleCapsuleHit(cap, false);
    } else {
      // Yanlış baloncuk
      g.shields = Math.max(0, g.shields - 1);
      g.score = Math.max(0, g.score - 50);
      g.invulnTimer = 1.25;
      tone(210, 130, 0.2, "sawtooth", 0.08);
      spawnPop(cap.x, cap.y, "✕", "#f43f5e");
      g.mistakes.push("\\(" + cap.tex + "\\): " + cap.why);
      showFeedback("err", "Dikkat (−50): " + cap.why, 3.8);
      updateHUD();
      if (g.shields <= 0) {
        setTimeout(function () { finishGame("shields"); }, 650);
      }
    }
  }

  function finishGame(reason) {
    if (g.phase === "ended") return;
    g.phase = "ended";
    g.reunion.active = false;
    stopBgm();
    el.pauseModal.hidden = true;
    el.introModal.hidden = true;

    if (el.reportMedal) el.reportMedal.hidden = true;
    el.reportTitle.textContent = reason === "completed"
      ? "Demo Ailesine Kavuştu!"
      : reason === "time"
        ? "Süre Doldu!"
        : reason === "shields"
          ? "Demo Çok Yoruldu!"
          : "Yolculuk Raporu";
    el.reportScore.textContent = "Toplam Puan: " + g.score;
    el.reportSummary.textContent = reason === "completed"
      ? "10 resifin tamamını geçerek Demo'yu ailesinin büyük sürüsüne kavuşturdunuz!"
      : MISSIONS.length + " seviyeden " + g.completedMissions + " tanesini başarıyla tamamladınız.";

    if (g.mistakes.length) {
      el.reviewBox.hidden = false;
      el.reviewBox.innerHTML = "<strong>Kısa Hatırlatmalar:</strong><br>" + g.mistakes.slice(0, 4).join("<br>");
      typesetEl(el.reviewBox);
    } else {
      el.reviewBox.hidden = true;
    }

    openOverlay(el.reportModal, el.reportTitle);

    // MEBİ Tamamlanma Sinyali — oyun bitişinde koşulsuz iletim
    if (typeof window.sinyalYolla === "function") {
      window.sinyalYolla();
    }
  }

  function startNewGame() {
    g.score = 0;
    g.shields = 3;
    g.timeLeft = 300;
    g.mistakes = [];
    g.completedMissions = 0;
    g.invulnTimer = 0;
    g.reunion.active = false;
    g.reunion.school = [];
    g.demo.x = g.demo.homeX;
    g.demo.y = H * 0.52;
    g.phase = "playing";
    el.introModal.hidden = true;
    el.pauseModal.hidden = true;
    el.reportModal.hidden = true;
    el.feedbackPill.hidden = true;
    loadMission(0);
    bgmStep = 0;
    startBgm();
    el.cv.focus();
  }

  // ==================== SUALTI ÇİZİM MOTORU ====================
  function drawOcean(dt, t) {
    var night = isNight();
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    if (night) {
      grad.addColorStop(0, "#051933");
      grad.addColorStop(0.55, "#072547");
      grad.addColorStop(1, "#041226");
    } else {
      grad.addColorStop(0, "#23b2df");
      grad.addColorStop(0.55, "#0d74a6");
      grad.addColorStop(1, "#07456b");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Yüzeyden süzülen ışık huzmeleri
    ctx.save();
    for (var r = 0; r < 5; r++) {
      var rx = ((r * 240 - g.scroll * 0.15) % (W + 260) + (W + 260)) % (W + 260) - 100;
      var rg = ctx.createLinearGradient(rx, 0, rx + 70, H * 0.78);
      rg.addColorStop(0, night ? "rgba(34, 211, 238, 0.12)" : "rgba(255, 255, 255, 0.22)");
      rg.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx + 68, 0);
      ctx.lineTo(rx + 150, H * 0.8);
      ctx.lineTo(rx + 25, H * 0.8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Uzakta süzülen küçük arka plan balık siluetleri
    ctx.save();
    ctx.fillStyle = night ? "rgba(56, 189, 248, 0.12)" : "rgba(255, 255, 255, 0.16)";
    g.bgFish.forEach(function (bf) {
      if (!reducedMotion && (g.phase === "playing" || g.phase === "reunion")) {
        bf.x -= bf.sp * dt;
        if (bf.x < -30) { bf.x = W + 30; }
      }
      ctx.save();
      ctx.translate(bf.x, bf.y);
      ctx.scale(bf.s, bf.s);
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(24, -7);
      ctx.lineTo(24, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();

    // Parallax deniz tabanı ve mercan siluetleri
    drawReefLayer(g.scroll * 0.22, H - 56, 36, night ? "rgba(9, 44, 78, 0.75)" : "rgba(6, 56, 88, 0.45)");
    drawReefLayer(g.scroll * 0.48, H - 26, 22, night ? "rgba(6, 30, 56, 0.92)" : "rgba(4, 39, 64, 0.72)");

    // Hafifçe salınan deniz yosunları
    ctx.save();
    ctx.strokeStyle = night ? "rgba(45, 212, 191, 0.35)" : "rgba(16, 185, 129, 0.42)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (var k = 0; k < 8; k++) {
      var kx = ((k * 145 - g.scroll * 0.38) % (W + 140) + (W + 140)) % (W + 140) - 40;
      var sway = reducedMotion ? 0 : Math.sin(t * 1.9 + k) * 9;
      ctx.beginPath();
      ctx.moveTo(kx, H);
      ctx.quadraticCurveTo(kx + sway, H - 30, kx - sway * 0.6, H - 56 - (k % 3) * 12);
      ctx.stroke();
    }
    ctx.restore();

    // Yükselen hava kabarcıkları
    ctx.save();
    g.bubbles.forEach(function (b) {
      if (!reducedMotion && (g.phase === "playing" || g.phase === "reunion")) {
        b.y -= b.sp * dt;
        if (b.y < -10) { b.y = H + 10; b.x = Math.random() * W; }
      }
      ctx.strokeStyle = night ? "rgba(103, 232, 249, 0.45)" : "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawReefLayer(offset, baseY, amp, col) {
    ctx.save();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (var x = 0; x <= W + 30; x += 30) {
      var y = baseY - Math.sin((x + offset) * 0.012) * amp - Math.cos((x + offset) * 0.029) * (amp * 0.4);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Sevimli Palyaço Balığı Çizici (Demo ve Aile Sürüsü için ortak)
  function drawClownfish(x, y, scale, facing, tailPhase, pal, alpha, isHero) {
    var p = pal || FAMILY_PALETTES[0];
    var wag = reducedMotion ? 0 : Math.sin(tailPhase) * 7;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * facing, scale);
    if (alpha !== undefined && alpha < 1) ctx.globalAlpha = alpha;

    // Kuyruk yüzgeci
    ctx.fillStyle = p.fin;
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.quadraticCurveTo(-34, -15 + wag * 0.5, -39, -12 + wag);
    ctx.quadraticCurveTo(-33, wag * 0.5, -39, 12 + wag);
    ctx.quadraticCurveTo(-34, 15 + wag * 0.5, -22, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sırt yüzgeci
    ctx.fillStyle = p.fin;
    ctx.beginPath();
    ctx.moveTo(-10, -14);
    ctx.quadraticCurveTo(0, -27, 12, -13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Alt yüzgeç
    ctx.beginPath();
    ctx.moveTo(-8, 13);
    ctx.quadraticCurveTo(-2, 22, 7, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ana gövde (sıcak gradyan)
    var bodyGrad = ctx.createLinearGradient(0, -18, 0, 18);
    bodyGrad.addColorStop(0, p.body);
    bodyGrad.addColorStop(1, p.belly);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Palyaço balığı beyaz çizgileri (gövde içine kırpılmış)
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 25, 15, 0, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = p.stripe;
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.6;

    // Ön çizgi
    ctx.beginPath();
    ctx.moveTo(7, -18);
    ctx.quadraticCurveTo(11, 0, 7, 18);
    ctx.lineTo(13, 18);
    ctx.quadraticCurveTo(17, 0, 13, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Orta çizgi
    ctx.beginPath();
    ctx.moveTo(-8, -18);
    ctx.quadraticCurveTo(-3, 0, -8, 18);
    ctx.lineTo(-1, 18);
    ctx.quadraticCurveTo(4, 0, -1, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Gövde dış hattı
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 16, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Yan yüzgeç
    ctx.fillStyle = p.belly;
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(2, 5, 7, 4.5, 0.45 + wag * 0.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Göz
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(16, -4, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(17.5, -4, 2.7, 0, Math.PI * 2);
    ctx.fill();

    // Göz parıltısı
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(18.4, -5.2, 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Gülümseme
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(20, 2.5, 4.2, 0.2, Math.PI * 0.72);
    ctx.stroke();

    // Demo kahraman parıltısı (küçük altın hale)
    if (isHero) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawDemo() {
    var d = g.demo;
    var alpha = (g.invulnTimer > 0 && Math.floor(g.invulnTimer * 12) % 2 === 0) ? 0.5 : 1;
    drawClownfish(d.x, d.y, 1.04, 1, d.tailPhase, FAMILY_PALETTES[0], alpha, true);
  }

  function drawFamilySchool() {
    if (!g.reunion.active) return;
    g.reunion.school.forEach(function (f) {
      drawClownfish(f.x, f.y, f.scale, f.facing || -1, f.phase, f.palette, 1, false);
    });
  }

  function drawCapsules(t) {
    var night = isNight();
    g.capsules.forEach(function (c) {
      if (!c.alive) return;
      var bob = reducedMotion ? 0 : Math.sin(t * 2.4 + c.phase) * 6;
      var cy = c.y + bob;

      ctx.save();
      // İnci baloncuk gövdesi
      ctx.fillStyle = night ? "rgba(12, 34, 62, 0.92)" : "rgba(255, 255, 255, 0.95)";
      ctx.strokeStyle = night ? "#38bdf8" : "#0b6e99";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(c.x - c.w / 2, cy - c.h / 2, c.w, c.h, 23);
      ctx.fill();
      ctx.stroke();

      // Üst baloncuk parıltısı
      ctx.fillStyle = night ? "rgba(56, 189, 248, 0.22)" : "rgba(14, 165, 233, 0.14)";
      ctx.beginPath();
      ctx.roundRect(c.x - c.w / 2 + 8, cy - c.h / 2 + 5, c.w - 16, 10, 5);
      ctx.fill();

      // Matematiksel ifade etiketi (Yerel MathJax SVG sprite — dik yazım ve net üs/kesir)
      var spriteCol = night ? "#f0f9ff" : "#0c2336";
      var sp = getMathSprite(c.tex, spriteCol);
      if (sp && sp.ready) {
        ctx.drawImage(sp.img, Math.round(c.x - sp.w / 2), Math.round(cy - sp.h / 2), sp.w, sp.h);
      } else {
        ctx.fillStyle = spriteCol;
        ctx.font = "800 17px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(c.label, c.x, cy + 1);
      }
      ctx.restore();
    });
  }

  function drawPulses() {
    ctx.save();
    g.pulses.forEach(function (p) {
      // Parlayan baloncuk yankı halkası
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(224, 242, 254, 0.35)";
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(2, p.r * 0.24), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawPops(dt) {
    for (var i = g.pops.length - 1; i >= 0; i--) {
      var p = g.pops[i];
      p.y -= 38 * dt;
      p.life -= 1.2 * dt;
      if (p.life <= 0) { g.pops.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.col;
      ctx.font = "900 28px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.txt, p.x, p.y);
      ctx.restore();
    }
  }

  // ==================== ANA OYUN DÖNGÜSÜ ====================
  var lastTime = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    var tSec = now / 1000;

    if (g.fbTimer > 0) {
      g.fbTimer -= dt;
      if (g.fbTimer <= 0) el.feedbackPill.hidden = true;
    }

    if (g.phase === "playing") {
      g.scroll += 64 * dt;
      g.demo.tailPhase += 11 * dt;
      g.timeLeft -= dt;
      if (g.timeLeft <= 0) {
        g.timeLeft = 0;
        updateHUD();
        finishGame("time");
      } else {
        updateHUD();
      }

      if (g.graceTimer > 0) g.graceTimer = Math.max(0, g.graceTimer - dt);
      if (g.invulnTimer > 0) g.invulnTimer = Math.max(0, g.invulnTimer - dt);

      // Demo yüzme hareketi (Klavye + Fare/Dokunmatik)
      var spd = 290;
      if (g.keys.ArrowUp || g.keys.KeyW) { g.demo.y -= spd * dt; g.pointerY = null; }
      if (g.keys.ArrowDown || g.keys.KeyS) { g.demo.y += spd * dt; g.pointerY = null; }
      if (g.keys.ArrowLeft || g.keys.KeyA) g.demo.x -= spd * 0.75 * dt;
      if (g.keys.ArrowRight || g.keys.KeyD) g.demo.x += spd * 0.75 * dt;
      if (g.pointerY !== null) {
        g.demo.y += (g.pointerY - g.demo.y) * Math.min(1, dt * 10);
      }
      g.demo.x = Math.max(64, Math.min(W * 0.34, g.demo.x));
      g.demo.y = Math.max(76, Math.min(H - 54, g.demo.y));

      // Baloncuk halkaları (seviye geçişinde dizi temizlenirse döngüden güvenli çıkış)
      for (var pi = g.pulses.length - 1; pi >= 0; pi--) {
        if (g.phase !== "playing") break;
        var pl = g.pulses[pi];
        if (!pl) continue;
        pl.x += pl.vx * dt;
        pl.r = Math.min(18, pl.r + 14 * dt);
        if (pl.x > W + 40) { g.pulses.splice(pi, 1); continue; }

        for (var ci = 0; ci < g.capsules.length; ci++) {
          var cap = g.capsules[ci];
          if (!cap || !cap.alive) continue;
          if (Math.abs(pl.x - cap.x) < cap.w / 2 + 12 && Math.abs(pl.y - cap.y) < cap.h / 2 + 14) {
            g.pulses.splice(pi, 1);
            handleCapsuleHit(cap, false);
            break;
          }
        }
        if (g.phase !== "playing") break;
      }

      // Baloncuk hedefleri ve çarpışma kontrolü
      if (g.phase === "playing") {
        for (var kci = 0; kci < g.capsules.length; kci++) {
          if (g.phase !== "playing") break;
          var c = g.capsules[kci];
          if (!c || !c.alive) continue;
          c.x += c.vx * dt;
          if (c.x < -c.w) {
            c.x = W + c.w * 0.6;
            if (c.correct) {
              g.timeLeft = Math.max(0, g.timeLeft - 5);
              tone(320, 220, 0.14, "sine", 0.06);
              spawnPop(Math.min(W - 60, g.demo.x + 28), Math.max(82, g.demo.y - 24), "−5 sn", "#f59e0b");
              showFeedback("info", "Doğru baloncuk kaçtı, akıntı Demo'yu geciktirdi! (−5 sn)", 2.4);
              updateHUD();
              if (g.timeLeft <= 0) {
                finishGame("time");
                break;
              }
            }
          }
          if (g.graceTimer <= 0 && g.invulnTimer <= 0) {
            if (Math.abs(g.demo.x - c.x) < c.w / 2 + 22 && Math.abs(g.demo.y - c.y) < c.h / 2 + 16) {
              handleCapsuleHit(c, true);
              if (g.phase !== "playing") break;
            }
          }
        }
      }
    } else if (g.phase === "reunion") {
      // Seviye sonu sıcak aile sürüsü buluşması! (Daha yavaş, 3 aşamalı; sayaç duraklatılır)
      var re = g.reunion;
      re.elapsed += dt;
      g.scroll += 82 * dt;
      g.demo.tailPhase += 14 * dt;

      var prog = Math.min(1, re.elapsed / re.duration);
      var meetX = Math.max(W * 0.44, g.demo.homeX + 180);
      var meetY = Math.max(130, Math.min(H - 130, re.demoStartY));

      if (prog < 0.42) {
        // 1. Bölüm: Aile sürüsü sağdan usulca Demo'ya doğru yüzer, Demo da onlara kavuşur
        var p1 = prog / 0.42;
        var ease1 = 1 - Math.pow(1 - p1, 3);
        g.demo.x = re.demoStartX + (meetX - re.demoStartX) * ease1;
        g.demo.y = re.demoStartY + (meetY - re.demoStartY) * ease1 + Math.sin(p1 * Math.PI * 2) * 7;
        re.school.forEach(function (f) {
          f.phase += 12 * dt;
          f.facing = -1;
          f.x = f.startX + (meetX + f.offX - f.startX) * ease1;
          f.y = f.startY + (meetY + f.offY - f.startY) * ease1 + Math.sin(tSec * 4 + f.phase) * 4;
        });
      } else if (prog < 0.68) {
        // 2. Bölüm: Sıcak kucaklaşma ve sürünün etrafında neşeli süzülme
        var pMid = (prog - 0.42) / 0.26;
        g.demo.x = meetX + Math.sin(pMid * Math.PI * 2) * 14;
        g.demo.y = meetY + Math.cos(pMid * Math.PI * 2) * 9;
        re.school.forEach(function (f, fi) {
          f.phase += 14 * dt;
          f.facing = pMid > 0.55 ? 1 : -1;
          var swirl = Math.sin(pMid * Math.PI * 2 + fi * 0.45) * 10;
          f.x = meetX + f.offX * 0.9 + swirl;
          f.y = meetY + f.offY * 0.9 + Math.cos(tSec * 4.5 + f.phase) * 6;
        });
      } else {
        // 3. Bölüm: Demo kalabalık aile sürüsüne karışır ve hep birlikte sonraki resife yüzerler!
        var p2 = (prog - 0.68) / 0.32;
        var ease2 = p2 * p2 * (3 - 2 * p2);
        var exitX = W + 200;
        var curCenterX = meetX + (exitX - meetX) * ease2;
        g.demo.x = curCenterX;
        g.demo.y = meetY + Math.sin(p2 * Math.PI * 2.5) * 9;
        re.school.forEach(function (f) {
          f.phase += 14 * dt;
          f.facing = 1;
          f.x = curCenterX + f.offX * 0.85;
          f.y = meetY + f.offY * 0.85 + Math.sin(tSec * 5 + f.phase) * 5;
        });
      }

      re.heartTimer -= dt;
      if (re.heartTimer <= 0 && prog > 0.22 && prog < 0.85) {
        re.heartTimer = 0.26;
        spawnPop(
          g.demo.x + (Math.random() - 0.5) * 100,
          g.demo.y - 24 + (Math.random() - 0.5) * 44,
          Math.random() > 0.35 ? "💛" : "✨",
          "#fde047"
        );
      }

      if (prog >= 1) {
        re.active = false;
        if (re.isFinal) {
          finishGame("completed");
        } else {
          g.phase = "playing";
          loadMission(g.missionIdx + 1);
          startBgm();
        }
      }
    }

    drawOcean(dt, tSec);
    drawCapsules(tSec);
    drawPulses();
    drawFamilySchool();
    drawDemo();
    drawPops(dt);
  }

  // Tema, Tam Ekran ve Modal Odak Yönetimi
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var night = theme === "night";
    el.themeBtn.textContent = night ? "☀" : "🌙";
    el.themeBtn.setAttribute("aria-pressed", String(night));
    el.mDayBtn.classList.toggle("active", !night);
    el.mDayBtn.setAttribute("aria-pressed", String(!night));
    el.mNightBtn.classList.toggle("active", night);
    el.mNightBtn.setAttribute("aria-pressed", String(night));
  }

  function toggleFs() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  function openOverlay(modalEl, titleEl) {
    modalEl.hidden = false;
    setTimeout(function () { if (titleEl) titleEl.focus(); }, 15);
  }

  // Kontroller
  window.addEventListener("keydown", function (ev) {
    g.keys[ev.code] = true;
    if (ev.code === "Space" && g.phase === "playing") {
      ev.preventDefault();
      fireBubble();
    } else if (ev.code === "Escape") {
      if (g.phase === "playing") {
        g.phase = "paused";
        stopBgm();
        openOverlay(el.pauseModal, el.pauseTitle);
      } else if (g.phase === "paused") {
        el.pauseModal.hidden = true;
        g.phase = "playing";
        startBgm();
      }
    }
  });
  window.addEventListener("keyup", function (ev) { g.keys[ev.code] = false; });

  el.cv.addEventListener("pointermove", function (ev) {
    if (g.phase !== "playing") return;
    var r = el.cv.getBoundingClientRect();
    g.pointerY = ev.clientY - r.top;
  });
  el.cv.addEventListener("pointerdown", function (ev) {
    if (g.phase !== "playing") return;
    var r = el.cv.getBoundingClientRect();
    g.pointerY = ev.clientY - r.top;
    fireBubble();
  });

  el.fireBtn.addEventListener("click", fireBubble);
  el.startBtn.addEventListener("click", function () {
    if (g.phase === "paused") {
      el.introModal.hidden = true;
      g.phase = "playing";
      startBgm();
      el.cv.focus();
    } else {
      startNewGame();
    }
  });
  el.resumeBtn.addEventListener("click", function () {
    el.pauseModal.hidden = true;
    g.phase = "playing";
    startBgm();
    el.cv.focus();
  });
  el.restartBtn.addEventListener("click", startNewGame);
  el.endNowBtn.addEventListener("click", function () {
    finishGame("manual");
    sinyalYolla();
  });
  el.playAgainBtn.addEventListener("click", startNewGame);

  el.menuBtn.addEventListener("click", function () {
    if (g.phase === "playing") {
      g.phase = "paused";
      stopBgm();
      openOverlay(el.pauseModal, el.pauseTitle);
    }
  });
  el.helpBtn.addEventListener("click", function () {
    if (g.phase === "playing") {
      g.phase = "paused";
      stopBgm();
      el.startBtn.textContent = "Devam Et";
    } else {
      el.startBtn.textContent = "Yolculuğa Başlayınız";
    }
    openOverlay(el.introModal, el.introTitle);
  });
  el.soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    el.soundBtn.textContent = soundOn ? "🔊" : "🔇";
    el.soundBtn.setAttribute("aria-pressed", String(soundOn));
    if (soundOn) {
      tone(520, 720, 0.1, "triangle", 0.07);
      if (g.phase === "playing") startBgm();
    } else {
      stopBgm();
    }
  });
  el.themeBtn.addEventListener("click", function () { setTheme(isNight() ? "day" : "night"); });
  el.mDayBtn.addEventListener("click", function () { setTheme("day"); });
  el.mNightBtn.addEventListener("click", function () { setTheme("night"); });
  el.fsBtn.addEventListener("click", toggleFs);
  el.mFsBtn.addEventListener("click", toggleFs);
  window.addEventListener("resize", resize);
  document.addEventListener("fullscreenchange", function () {
    setTimeout(resize, 60);
  });

  // Başlangıç
  setTheme("day");
  resize();
  loadMission(0);
  openOverlay(el.introModal, el.introTitle);
  requestAnimationFrame(tick);
})();
