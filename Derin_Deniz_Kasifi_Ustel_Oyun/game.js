/* Derin Deniz Kaşifi — Üstel Sonar Görevi
   60fps Sualtı Parallax Motoru, Denizaltı + Sonar Halkası + Çoklu Hedef + Fare/Dokunmatik/Klavye Kontrolü */

(function () {
  "use strict";

  var MISSIONS = window.MISSIONS || [];
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // WebAudio sualtı sonar & çınlama efektleri (başlangıçta kapalı)
  var audioCtx = null;
  var soundOn = false;
  function tone(f1, f2, dur, type, vol, delay) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t = audioCtx.currentTime + (delay || 0);
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(f1, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    } catch (e) {}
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

  // Oyun Durumu
  var g = {
    phase: "intro", // "intro" | "playing" | "paused" | "ended"
    missionIdx: 0,
    score: 0,
    shields: 3,
    timeLeft: 300, // 5:00
    foundCount: 0,
    neededCount: 0,
    graceTimer: 0, // 1.5s okuma koruması
    invulnTimer: 0,
    lastShotAt: 0,
    mistakes: [],
    completedMissions: 0,
    sub: { x: 110, y: 260, vx: 0, vy: 0, r: 28, propAngle: 0 },
    pointerY: null,
    keys: {},
    capsules: [],
    pulses: [],
    pops: [],
    bubbles: Array.from({ length: 26 }, function (_, i) {
      return { x: (i * 43) % 960, y: (i * 67) % 520, r: 2 + (i % 5), sp: 18 + (i % 4) * 10 };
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
    g.sub.x = Math.max(76, Math.min(W * 0.25, g.sub.x));
    g.sub.y = Math.max(72, Math.min(H - 52, g.sub.y));
  }

  function showFeedback(kind, msg, duration) {
    el.feedbackPill.className = "feedback-pill " + kind;
    el.feedbackPill.textContent = msg;
    el.feedbackPill.hidden = false;
    g.fbTimer = duration || 2.8;
  }

  function updateHUD() {
    var s = "";
    for (var i = 0; i < 3; i++) s += i < g.shields ? "⚡" : "❌";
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
    g.graceTimer = 1.6;
    g.pulses = [];
    g.pointerY = null;

    el.missionTag.textContent = "Görev " + (idx + 1) + " / " + MISSIONS.length;
    el.missionQuestion.textContent = m.question;
    el.missionSub.textContent = m.sub;

    var shuffled = shuffle(m.targets);
    var laneTop = 92;
    var laneBot = Math.max(240, H - 62);
    var stepY = (laneBot - laneTop) / 3;

    g.capsules = shuffled.map(function (t, i) {
      return {
        label: t.label,
        correct: t.correct,
        why: t.why,
        x: W + 90 + i * 110,
        y: laneTop + i * stepY,
        baseY: laneTop + i * stepY,
        vx: -(68 + (i % 2) * 16),
        phase: i * 1.4,
        w: Math.max(136, t.label.length * 9.5 + 34),
        h: 46,
        alive: true
      };
    });

    updateHUD();
  }

  function fireSonar() {
    if (g.phase !== "playing") return;
    var now = performance.now();
    if (now - g.lastShotAt < 210) return;
    g.lastShotAt = now;
    g.pulses.push({
      x: g.sub.x + 34,
      y: g.sub.y,
      vx: 520,
      r: 12
    });
    tone(520, 780, 0.09, "sine", 0.07);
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
        tone(523, 784, 0.14, "triangle", 0.09, 0.06);
        tone(784, 1046, 0.2, "triangle", 0.09, 0.18);
        showFeedback("ok", "Harika! Görev " + (g.missionIdx + 1) + " tamamlandı (+100 puan).", 2.0);
        updateHUD();
        if (g.missionIdx + 1 >= MISSIONS.length) {
          setTimeout(function () { finishGame("completed"); }, 700);
        } else {
          setTimeout(function () {
            if (g.phase === "playing") loadMission(g.missionIdx + 1);
          }, 750);
        }
      } else {
        showFeedback("ok", "Doğru! Kalan hedef: " + (g.neededCount - g.foundCount), 1.8);
        updateHUD();
      }
    } else if (cap.correct && byCollision) {
      // Doğru kapsüle denizaltı doğrudan dokunursa da yakalamış say (akıllı tahta/dokunmatik dostu!)
      handleCapsuleHit_correctCatch(cap);
    } else {
      // Yanlış kapsül
      g.shields = Math.max(0, g.shields - 1);
      g.score = Math.max(0, g.score - 50);
      g.invulnTimer = 1.2;
      tone(210, 130, 0.2, "sawtooth", 0.08);
      spawnPop(cap.x, cap.y, "✕", "#f43f5e");
      g.mistakes.push(cap.label + ": " + cap.why);
      showFeedback("err", "Dikkat (−50): " + cap.why, 3.6);
      updateHUD();
      if (g.shields <= 0) {
        setTimeout(function () { finishGame("shields"); }, 650);
      }
    }
  }

  function handleCapsuleHit_correctCatch(cap) {
    cap.alive = true;
    handleCapsuleHit(cap, false);
  }

  function finishGame(reason) {
    if (g.phase === "ended") return;
    g.phase = "ended";
    el.pauseModal.hidden = true;
    el.introModal.hidden = true;

    var medal = g.completedMissions >= 9 ? "🥇" : g.completedMissions >= 6 ? "🥈" : "🥉";
    el.reportMedal.textContent = medal;
    el.reportTitle.textContent = reason === "completed" ? "Tüm Görevler Tamamlandı!" : reason === "time" ? "Süre Doldu!" : reason === "shields" ? "Kalkanlar Tükendi!" : "Görev Raporu";
    el.reportScore.textContent = "Toplam Puan: " + g.score;
    el.reportSummary.textContent = MISSIONS.length + " görevden " + g.completedMissions + " tanesini başarıyla tamamladınız.";

    if (g.mistakes.length) {
      el.reviewBox.hidden = false;
      el.reviewBox.innerHTML = "<strong>Kısa Hatırlatmalar:</strong><br>" + g.mistakes.slice(0, 4).join("<br>");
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
    g.sub.x = Math.max(84, W * 0.12);
    g.sub.y = H * 0.52;
    g.phase = "playing";
    el.introModal.hidden = true;
    el.pauseModal.hidden = true;
    el.reportModal.hidden = true;
    el.feedbackPill.hidden = true;
    loadMission(0);
    el.cv.focus();
  }

  // ==================== SUALTI ÇİZİM MOTORU ====================
  function drawOcean(dt) {
    var night = isNight();
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    if (night) {
      grad.addColorStop(0, "#051933");
      grad.addColorStop(0.55, "#072547");
      grad.addColorStop(1, "#041226");
    } else {
      grad.addColorStop(0, "#1ea6d6");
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

    // Parallax deniz tabanı ve mercan siluetleri
    drawReefLayer(g.scroll * 0.22, H - 56, 36, night ? "rgba(9, 44, 78, 0.75)" : "rgba(6, 56, 88, 0.45)");
    drawReefLayer(g.scroll * 0.48, H - 26, 22, night ? "rgba(6, 30, 56, 0.92)" : "rgba(4, 39, 64, 0.72)");

    // Yükselen hava kabarcıkları
    ctx.save();
    g.bubbles.forEach(function (b) {
      if (!reducedMotion && g.phase === "playing") {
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

  function drawSubmarine() {
    var s = g.sub;
    ctx.save();
    ctx.translate(s.x, s.y);
    if (g.invulnTimer > 0 && Math.floor(g.invulnTimer * 12) % 2 === 0) {
      ctx.globalAlpha = 0.55;
    }

    // Pervane
    ctx.fillStyle = "#94a3b8";
    var propH = 10 + Math.sin(s.propAngle) * 7;
    ctx.fillRect(-38, -propH, 7, propH * 2);

    // Kule (periskop)
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.roundRect(-10, -30, 20, 14, 5);
    ctx.fill();
    ctx.strokeStyle = "#fef3c7";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Gövde
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Cam kokpit
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(10, -2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Burun sonar ışığı
    ctx.fillStyle = "#22d3ee";
    ctx.beginPath();
    ctx.arc(31, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCapsules(t) {
    var night = isNight();
    g.capsules.forEach(function (c) {
      if (!c.alive) return;
      var bob = reducedMotion ? 0 : Math.sin(t * 2.6 + c.phase) * 7;
      var cy = c.y + bob;

      ctx.save();
      // Parlayan kapsül gövdesi
      ctx.fillStyle = night ? "rgba(12, 34, 62, 0.92)" : "rgba(255, 255, 255, 0.94)";
      ctx.strokeStyle = night ? "#22d3ee" : "#0b6e99";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(c.x - c.w / 2, cy - c.h / 2, c.w, c.h, 23);
      ctx.fill();
      ctx.stroke();

      // Üst parlama noktası
      ctx.fillStyle = night ? "rgba(34, 211, 238, 0.25)" : "rgba(14, 165, 233, 0.16)";
      ctx.beginPath();
      ctx.roundRect(c.x - c.w / 2 + 8, cy - c.h / 2 + 5, c.w - 16, 10, 5);
      ctx.fill();

      // Matematiksel ifade etiketi
      ctx.fillStyle = night ? "#f0f9ff" : "#0c2336";
      ctx.font = "800 17px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(c.label, c.x, cy + 1);
      ctx.restore();
    });
  }

  function drawPulses() {
    ctx.save();
    g.pulses.forEach(function (p) {
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x - 5, p.y, p.r * 0.7, -Math.PI * 0.35, Math.PI * 0.35);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawPops(dt) {
    for (var i = g.pops.length - 1; i >= 0; i--) {
      var p = g.pops[i];
      p.y -= 36 * dt;
      p.life -= 1.3 * dt;
      if (p.life <= 0) { g.pops.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.col;
      ctx.font = "900 30px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.txt, p.x, p.y);
      ctx.restore();
    }
  }

  // ==================== ANA OYUN DÖNGÜSÜ ====================
  var lastTime = performance.now();

  function tick(now) {
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (g.phase === "playing") {
      g.scroll += 75 * dt;
      g.sub.propAngle += 18 * dt;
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
      if (g.fbTimer > 0) {
        g.fbTimer -= dt;
        if (g.fbTimer <= 0) el.feedbackPill.hidden = true;
      }

      // Denizaltı hareketi (Klavye + Fare/Dokunmatik)
      var spd = 290;
      if (g.keys.ArrowUp || g.keys.KeyW) { g.sub.y -= spd * dt; g.pointerY = null; }
      if (g.keys.ArrowDown || g.keys.KeyS) { g.sub.y += spd * dt; g.pointerY = null; }
      if (g.keys.ArrowLeft || g.keys.KeyA) g.sub.x -= spd * 0.75 * dt;
      if (g.keys.ArrowRight || g.keys.KeyD) g.sub.x += spd * 0.75 * dt;
      if (g.pointerY !== null) {
        g.sub.y += (g.pointerY - g.sub.y) * Math.min(1, dt * 10);
      }
      g.sub.x = Math.max(60, Math.min(W * 0.34, g.sub.x));
      g.sub.y = Math.max(76, Math.min(H - 54, g.sub.y));

      // Sonar halkaları
      for (var pi = g.pulses.length - 1; pi >= 0; pi--) {
        var pl = g.pulses[pi];
        pl.x += pl.vx * dt;
        pl.r = Math.min(24, pl.r + 18 * dt);
        if (pl.x > W + 40) { g.pulses.splice(pi, 1); continue; }

        for (var ci = 0; ci < g.capsules.length; ci++) {
          var cap = g.capsules[ci];
          if (!cap.alive) continue;
          if (Math.abs(pl.x - cap.x) < cap.w / 2 + 12 && Math.abs(pl.y - cap.y) < cap.h / 2 + 14) {
            g.pulses.splice(pi, 1);
            handleCapsuleHit(cap, false);
            break;
          }
        }
      }

      // Kapsül hareketi ve denizaltı çarpışması
      g.capsules.forEach(function (c) {
        if (!c.alive) return;
        c.x += c.vx * dt;
        if (c.x < -c.w) {
          c.x = W + c.w * 0.6;
        }
        // Çarpışma kontrolü (okuma koruması bittikten sonra)
        if (g.graceTimer <= 0 && g.invulnTimer <= 0) {
          if (Math.abs(g.sub.x - c.x) < c.w / 2 + 24 && Math.abs(g.sub.y - c.y) < c.h / 2 + 18) {
            handleCapsuleHit(c, true);
          }
        }
      });
    }

    drawOcean(dt);
    drawCapsules(now / 1000);
    drawPulses();
    drawSubmarine();
    drawPops(dt);

    requestAnimationFrame(tick);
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
      fireSonar();
    } else if (ev.code === "Escape") {
      if (g.phase === "playing") {
        g.phase = "paused";
        openOverlay(el.pauseModal, el.pauseTitle);
      } else if (g.phase === "paused") {
        el.pauseModal.hidden = true;
        g.phase = "playing";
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
    fireSonar();
  });

  el.fireBtn.addEventListener("click", fireSonar);
  el.startBtn.addEventListener("click", function () {
    if (g.phase === "paused") {
      el.introModal.hidden = true;
      g.phase = "playing";
      el.cv.focus();
    } else {
      startNewGame();
    }
  });
  el.resumeBtn.addEventListener("click", function () {
    el.pauseModal.hidden = true;
    g.phase = "playing";
    el.cv.focus();
  });
  el.restartBtn.addEventListener("click", startNewGame);
  el.endNowBtn.addEventListener("click", function () { finishGame("manual"); });
  el.playAgainBtn.addEventListener("click", startNewGame);

  el.menuBtn.addEventListener("click", function () {
    if (g.phase === "playing") {
      g.phase = "paused";
      openOverlay(el.pauseModal, el.pauseTitle);
    }
  });
  el.helpBtn.addEventListener("click", function () {
    if (g.phase === "playing") {
      g.phase = "paused";
      el.startBtn.textContent = "Devam Et";
    } else {
      el.startBtn.textContent = "Başlat";
    }
    openOverlay(el.introModal, el.introTitle);
  });
  el.soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    el.soundBtn.textContent = soundOn ? "🔊" : "🔇";
    el.soundBtn.setAttribute("aria-pressed", String(soundOn));
    if (soundOn) tone(520, 720, 0.1, "triangle", 0.07);
  });
  el.themeBtn.addEventListener("click", function () { setTheme(isNight() ? "day" : "night"); });
  el.mDayBtn.addEventListener("click", function () { setTheme("day"); });
  el.mNightBtn.addEventListener("click", function () { setTheme("night"); });
  el.fsBtn.addEventListener("click", toggleFs);
  el.mFsBtn.addEventListener("click", toggleFs);
  window.addEventListener("resize", resize);

  // Başlangıç
  setTheme("day");
  resize();
  loadMission(0);
  openOverlay(el.introModal, el.introTitle);
  requestAnimationFrame(tick);
})();
