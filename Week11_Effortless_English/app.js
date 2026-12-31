/* Week 11 — Effortless English Studio Controller
 * Offline-ready, file://-compatible (no ES modules, no external CDNs)
 */
(function () {
  "use strict";

  const STORAGE_KEY = "cen105_w11_effortless_v1";
  const TRACK_ORDER = ["mainTalk", "vocab", "miniStory", "pov", "quickCheck"];
  const TRACK_LABELS = {
    mainTalk: "Main Talk",
    vocab: "Vocab Phrases",
    miniStory: "Mini-Story (Q&A)",
    pov: "Point of View",
    quickCheck: "Quick Check"
  };

  const POV_TENSE_META = [
    ["past", "Past"],
    ["present", "Present"],
    ["future", "Future"],
    ["perfect", "Present Perfect"],
    ["continuous", "Continuous"],
    ["modals", "Modals"],
    ["conditional", "Conditionals"],
    ["passive", "Passive"]
  ];

  const LESSONS = []
    .concat(window.EE_LESSONS_PART1 || [])
    .concat(window.EE_LESSONS_PART2 || []);

  if (window.EE_POV_EXTRA) {
    LESSONS.forEach((l) => {
      const extra = window.EE_POV_EXTRA[l.id];
      if (extra && l.pov && l.pov.tenses) {
        Object.keys(extra).forEach((k) => {
          l.pov.tenses[k] = extra[k];
        });
      }
    });
  }

  function getOrderedPovKeys(lesson) {
    const tenses = (lesson && lesson.pov && lesson.pov.tenses) || {};
    const ordered = [];
    POV_TENSE_META.forEach(([k]) => {
      if (tenses[k]) ordered.push(k);
    });
    Object.keys(tenses).forEach((k) => {
      if (!ordered.includes(k)) ordered.push(k);
    });
    return ordered;
  }

  function ensureValidPovTense(lesson) {
    const keys = getOrderedPovKeys(lesson);
    if (!keys.length) return "past";
    if (!keys.includes(state.povTense)) {
      state.povTense = keys[0];
    }
    return state.povTense;
  }

  if (!LESSONS.length) {
    document.body.innerHTML = "<p style='padding:24px;font-family:sans-serif;'>Error: Lesson data files failed to load.</p>";
    return;
  }

  const HAS_MP3_PACK = Boolean(window.EE_MP3_TIMINGS && window.EE_MP3_TIMINGS.lessons);

  /* -------------------- Persistent State -------------------- */
  function createDefaultProgress() {
    const lessons = {};
    LESSONS.forEach((l) => {
      lessons[l.id] = { days: {}, tracks: {} };
    });
    return {
      lessons,
      lastLessonId: LESSONS[0].id,
      audioMode: HAS_MP3_PACK ? "mp3" : "tts",
      speed: 1,
      pauseSec: 3,
      chimeOn: true,
      hideAnswers: true,
      highlightVerbs: true,
      miniMode: "auto"
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultProgress();
      const parsed = JSON.parse(raw);
      const base = createDefaultProgress();
      const merged = Object.assign({}, base, parsed);
      merged.lessons = Object.assign({}, base.lessons);
      LESSONS.forEach((l) => {
        const saved = parsed.lessons && parsed.lessons[l.id];
        merged.lessons[l.id] = {
          days: saved && saved.days ? Object.assign({}, saved.days) : {},
          tracks: saved && saved.tracks ? Object.assign({}, saved.tracks) : {}
        };
      });
      return merged;
    } catch (_err) {
      return createDefaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_err) {
      // Ignore storage quota / privacy mode errors
    }
  }

  let progress = loadProgress();

  /* -------------------- Runtime UI State -------------------- */
  const state = {
    lessonId: LESSONS.some((l) => l.id === progress.lastLessonId) ? progress.lastLessonId : LESSONS[0].id,
    track: "mainTalk",
    povTense: "past",
    earsOnly: false,
    globalTr: false,
    openTrKeys: new Set(),
    revealedAnswers: new Set(),
    revealedBlurKeys: new Set(),
    isPlaying: false,
    activeIndex: -1,
    activePhase: "idle", // "idle" | "speaking" | "question" | "pause" | "answer" | "awaitManual"
    voices: [],
    selectedVoiceURI: "",
    playbackSessionId: 0,
    pauseTimerId: null,
    pauseIntervalId: null,
    skipPauseResolver: null,
    audioCtx: null,
    toastTimer: null,
    voiceBannerDismissed: false,
    povPlayAll: false,
    mp3LoadedFile: "",
    mp3SyncTimer: null,
    mp3ActivePauseBeat: -1,
    mp3StopAt: null
  };

  const mp3Audio = new Audio();
  mp3Audio.preload = "metadata";

  /* -------------------- DOM Refs -------------------- */
  const el = {
    lessonNav: document.getElementById("lessonNav"),
    mobileLessonBar: document.getElementById("mobileLessonBar"),
    overallPercent: document.getElementById("overallPercent"),
    overallProgressBar: document.getElementById("overallProgressBar"),
    overallProgressFill: document.getElementById("overallProgressFill"),
    overallMeta: document.getElementById("overallMeta"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),

    voiceWarningBanner: document.getElementById("voiceWarningBanner"),
    voiceWarningText: document.getElementById("voiceWarningText"),
    dismissVoiceWarningBtn: document.getElementById("dismissVoiceWarningBtn"),

    heroCard: document.getElementById("heroCard"),
    lessonBadge: document.getElementById("lessonBadge"),
    slideRangeBadge: document.getElementById("slideRangeBadge"),
    lessonTitle: document.getElementById("lessonTitle"),
    lessonSubtitle: document.getElementById("lessonSubtitle"),
    earsOnlyBtn: document.getElementById("earsOnlyBtn"),
    globalTrBtn: document.getElementById("globalTrBtn"),
    lessonDayCount: document.getElementById("lessonDayCount"),
    dayCircles: document.getElementById("dayCircles"),

    trackTabs: document.getElementById("trackTabs"),
    sectionToolbar: document.getElementById("sectionToolbar"),
    speakBanner: document.getElementById("speakBanner"),
    countdownCircle: document.getElementById("countdownCircle"),
    countdownNum: document.getElementById("countdownNum"),
    speakBannerQuestion: document.getElementById("speakBannerQuestion"),
    speakCountdownFill: document.getElementById("speakCountdownFill"),
    skipPauseBtn: document.getElementById("skipPauseBtn"),
    trackStage: document.getElementById("trackStage"),
    trackCompleteBar: document.getElementById("trackCompleteBar"),
    trackCompleteText: document.getElementById("trackCompleteText"),
    markTrackBtn: document.getElementById("markTrackBtn"),

    playerTrackName: document.getElementById("playerTrackName"),
    playerStatus: document.getElementById("playerStatus"),
    playerTimeline: document.getElementById("playerTimeline"),
    currentTimeLabel: document.getElementById("currentTimeLabel"),
    seekBar: document.getElementById("seekBar"),
    durationLabel: document.getElementById("durationLabel"),
    audioModeBtn: document.getElementById("audioModeBtn"),
    prevBtn: document.getElementById("prevBtn"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    stopBtn: document.getElementById("stopBtn"),
    nextBtn: document.getElementById("nextBtn"),
    speedSelect: document.getElementById("speedSelect"),
    voiceSelect: document.getElementById("voiceSelect"),

    resetModal: document.getElementById("resetModal"),
    cancelResetBtn: document.getElementById("cancelResetBtn"),
    confirmResetBtn: document.getElementById("confirmResetBtn"),
    toast: document.getElementById("toast")
  };

  /* -------------------- Helpers -------------------- */
  function getLesson() {
    return LESSONS.find((l) => l.id === state.lessonId) || LESSONS[0];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeTechSpeech(text) {
    let s = String(text);
    const exact = [
      ["TCP/IP", "T C P slash I P"],
      ["CI/CD", "C I slash C D"],
      ["HTTP/HTTPS", "H T T P slash H T T P S"],
      ["HTTPS", "H T T P S"],
      ["HTTP", "H T T P"],
      ["IPv4", "I P v 4"],
      ["IPv6", "I P v 6"],
      ["DDoS", "D D o S"],
      ["OWASP", "oh-wasp"],
      ["DBMS", "D B M S"],
      ["ACID", "acid"],
      ["NoSQL", "No S Q L"],
      ["MySQL", "My S Q L"],
      ["SQL", "S Q L"],
      ["SELECT *", "SELECT star"],
      ["CREATE TABLE", "CREATE TABLE"],
      ["ORDER BY", "ORDER BY"],
      ["GROUP BY", "GROUP BY"],
      ["DNS", "D N S"],
      ["DHCP", "D H C P"],
      ["CDN", "C D N"],
      ["MAC", "mac"],
      ["TCP", "T C P"],
      ["UDP", "U D P"],
      ["URL", "U R L"],
      ["LAN", "lan"],
      ["WAN", "wan"],
      ["P2P", "P 2 P"],
      ["MFA", "M F A"],
      ["XSS", "X S S"],
      ["MitM", "man in the middle"],
      ["LLM", "L L M"],
      ["LLMs", "L L Ms"],
      ["GPU", "G P U"],
      ["GPUs", "G P Us"],
      ["CPU", "C P U"],
      ["RAM", "ram"],
      ["API", "A P I"],
      ["APIs", "A P Is"],
      ["SDLC", "S D L C"],
      ["PRs", "pull requests"],
      ["E-R", "E R"],
      ["PID", "P I D"],
      ["CLI", "C L I"],
      ["GUI", "G U I"],
      ["SSH", "S S H"],
      ["VMs", "virtual machines"],
      ["VM", "virtual machine"],
      ["ps aux", "p s a u x"],
      ["ps -ef", "p s minus e f"],
      ["ls -la", "l s minus l a"],
      ["!=", " not equal to "],
      [" | ", " pipe "],
      ["->", " to "],
      ["<>", " not equal to "]
    ];
    for (const [k, v] of exact) {
      s = s.split(k).join(v);
    }
    return s;
  }

  function stripVerbMarkers(text) {
    return String(text).replace(/\[\[(.+?)\]\]/g, "$1");
  }

  function renderVerbMarkup(text, tense) {
    const escaped = escapeHtml(text);
    return escaped.replace(/\[\[(.+?)\]\]/g, (_m, verb) => {
      return '<span class="verb-hl tense-' + tense + '">' + verb + "</span>";
    });
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.classList.remove("show");
    }, 2200);
  }

  function isTrOpen(key) {
    return state.globalTr || state.openTrKeys.has(key);
  }

  function getTrackItems() {
    const lesson = getLesson();
    if (state.track === "mainTalk") return lesson.mainTalk;
    if (state.track === "vocab") return lesson.vocab;
    if (state.track === "miniStory") return lesson.miniStory.beats;
    if (state.track === "pov") return lesson.pov.tenses[ensureValidPovTense(lesson)].segments;
    if (state.track === "quickCheck") return lesson.quickCheck;
    return [];
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" + r : r);
  }

  function getMp3Meta(lessonId, track) {
    if (!HAS_MP3_PACK) return null;
    const lObj = window.EE_MP3_TIMINGS.lessons[String(lessonId || state.lessonId)];
    if (!lObj) return null;
    return lObj[track || state.track] || null;
  }

  function isMp3TrackActive() {
    if (progress.audioMode !== "mp3") return false;
    if (state.track === "quickCheck") return false;
    if (state.track === "miniStory" && progress.miniMode === "manual") return false;
    return Boolean(getMp3Meta());
  }

  function getMp3SegmentsForCurrent() {
    const meta = getMp3Meta();
    if (!meta) return [];
    if (state.track === "pov") {
      return (meta.tenses && meta.tenses[state.povTense] && meta.tenses[state.povTense].segments) || [];
    }
    return meta.segments || [];
  }

  function updateAudioModeUI() {
    const usingMp3 = isMp3TrackActive();
    if (el.audioModeBtn) {
      el.audioModeBtn.classList.toggle("hidden", !HAS_MP3_PACK);
      el.audioModeBtn.textContent = progress.audioMode === "mp3" ? "Natural MP3" : "Browser TTS";
      el.audioModeBtn.classList.toggle("tts-mode", progress.audioMode !== "mp3");
    }
    if (el.voiceSelect) {
      el.voiceSelect.classList.toggle("hidden", usingMp3);
    }
    if (el.playerTimeline) {
      el.playerTimeline.classList.toggle("hidden", !usingMp3);
    }
    if (usingMp3) {
      const meta = getMp3Meta();
      if (meta && el.durationLabel && !state.isPlaying && state.mp3LoadedFile !== meta.file) {
        el.currentTimeLabel.textContent = "0:00";
        el.durationLabel.textContent = formatTime(meta.duration);
        el.seekBar.max = String(meta.duration || 100);
        el.seekBar.value = "0";
      }
    }
  }

  /* -------------------- Gentle Web Audio Chime -------------------- */
  function playChime() {
    if (!progress.chimeOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume().catch(() => {});
      }
      const ctx = state.audioCtx;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (_err) {
      // Soft chime is optional
    }
  }

  /* -------------------- SpeechSynthesis Voice Loader -------------------- */
  function scoreVoice(v) {
    const name = (v.name || "").toLowerCase();
    const lang = (v.lang || "").toLowerCase();
    let score = 0;
    if (lang.startsWith("en-us")) score += 30;
    else if (lang.startsWith("en-gb")) score += 26;
    else if (lang.startsWith("en")) score += 18;

    if (name.includes("google us english")) score += 45;
    if (name.includes("google uk english")) score += 38;
    if (name.includes("natural") || name.includes("neural") || name.includes("online")) score += 42;
    if (name.includes("aria") || name.includes("jenny") || name.includes("guy") || name.includes("samantha") || name.includes("daniel")) score += 35;
    if (name.includes("microsoft")) score += 12;
    if (name.includes("espeak")) score -= 25;
    return score;
  }

  function populateVoices() {
    if (!("speechSynthesis" in window)) {
      el.voiceSelect.innerHTML = '<option value="">TTS unsupported</option>';
      el.voiceWarningText.textContent = "Your browser does not support Web Speech synthesis. You can still read all 5 lessons and practice interactively.";
      el.voiceWarningBanner.classList.remove("hidden");
      return;
    }

    const all = window.speechSynthesis.getVoices() || [];
    const enVoices = all
      .filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a));

    state.voices = enVoices;

    if (!enVoices.length) {
      el.voiceSelect.innerHTML = '<option value="">No English voice</option>';
      if (all.length > 0 && !state.voiceBannerDismissed) {
        el.voiceWarningText.textContent = "No English voice is installed in this browser. Install an English speech pack or try Chrome/Edge for natural audio.";
        el.voiceWarningBanner.classList.remove("hidden");
      }
      return;
    }

    if (!state.voiceBannerDismissed) {
      el.voiceWarningBanner.classList.add("hidden");
    }

    const prevURI = state.selectedVoiceURI;
    el.voiceSelect.innerHTML = "";
    enVoices.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      const shortName = v.name.replace(/^Microsoft\s+/i, "").replace(/\s+-\s+English.*$/i, "");
      opt.textContent = shortName + " (" + v.lang + ")";
      el.voiceSelect.appendChild(opt);
    });

    const match = enVoices.find((v) => v.voiceURI === prevURI);
    state.selectedVoiceURI = match ? match.voiceURI : enVoices[0].voiceURI;
    el.voiceSelect.value = state.selectedVoiceURI;
  }

  function getActiveVoice() {
    return state.voices.find((v) => v.voiceURI === state.selectedVoiceURI) || state.voices[0] || null;
  }

  /* -------------------- Playback Engine -------------------- */
  function clearPauseTimers() {
    if (state.pauseTimerId) {
      clearTimeout(state.pauseTimerId);
      state.pauseTimerId = null;
    }
    if (state.pauseIntervalId) {
      clearInterval(state.pauseIntervalId);
      state.pauseIntervalId = null;
    }
    state.skipPauseResolver = null;
    el.speakBanner.classList.add("hidden");
  }

  function stopMp3SyncTimer() {
    if (state.mp3SyncTimer) {
      clearInterval(state.mp3SyncTimer);
      state.mp3SyncTimer = null;
    }
    state.mp3ActivePauseBeat = -1;
    state.mp3StopAt = null;
  }

  function stopPlayback(resetIndex) {
    state.playbackSessionId += 1;
    clearPauseTimers();
    stopMp3SyncTimer();
    try {
      mp3Audio.pause();
      if (resetIndex) mp3Audio.currentTime = 0;
    } catch (_err) {}
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_err) {}
    }
    state.isPlaying = false;
    state.activePhase = "idle";
    state.povPlayAll = false;
    if (resetIndex) state.activeIndex = -1;
    updateAudioModeUI();
    updatePlayerUI();
    highlightActiveCard(false);
  }

  function syncMp3Ui() {
    if (!isMp3TrackActive()) return;
    const meta = getMp3Meta();
    if (!meta || state.mp3LoadedFile !== meta.file) return;

    const t = mp3Audio.currentTime || 0;
    const dur = Number.isFinite(mp3Audio.duration) && mp3Audio.duration > 0 ? mp3Audio.duration : meta.duration;
    el.seekBar.max = String(dur || 100);
    el.seekBar.value = String(Math.min(t, dur || 100));
    el.currentTimeLabel.textContent = formatTime(t);
    el.durationLabel.textContent = formatTime(dur);

    // For POV single-tense mode, stop cleanly at end of current tense
    if (state.track === "pov" && !state.povPlayAll && state.mp3StopAt !== null && t >= state.mp3StopAt) {
      stopPlayback(false);
      markTrackComplete(state.lessonId, "pov", true);
      showToast("Finished " + state.povTense.toUpperCase() + " tense!");
      return;
    }

    // For POV Play-All mode, auto-switch active tense tab as audio progresses
    if (state.track === "pov" && state.povPlayAll && meta.tenses) {
      for (const tKey of ["past", "present", "future"]) {
        const tObj = meta.tenses[tKey];
        if (tObj && t >= tObj.start - 0.1 && t <= tObj.end + 0.5 && state.povTense !== tKey) {
          state.povTense = tKey;
          state.activeIndex = -1;
          renderSectionToolbar();
          renderTrackStage();
          break;
        }
      }
    }

    const segs = getMp3SegmentsForCurrent();
    let foundIdx = -1;
    let newPhase = "speaking";
    let pauseBeat = null;

    for (let i = 0; i < segs.length; i += 1) {
      const s = segs[i];
      if (t >= s.start - 0.05 && t <= s.end + 0.35) {
        foundIdx = s.index;
        if (state.track === "miniStory" && s.type === "qa") {
          if (t < s.pauseStart) {
            newPhase = "question";
          } else if (t >= s.pauseStart && t < s.pauseEnd) {
            newPhase = "pause";
            pauseBeat = s;
          } else {
            newPhase = "answer";
            const ansKey = getBeatKey(s.index);
            if (!state.revealedAnswers.has(ansKey)) {
              state.revealedAnswers.add(ansKey);
              renderTrackStage();
            }
          }
        }
        break;
      }
    }

    if (pauseBeat) {
      const total = Math.max(0.1, pauseBeat.pauseEnd - pauseBeat.pauseStart);
      const remain = Math.max(0, pauseBeat.pauseEnd - t);
      const ratio = remain / total;
      const circumference = 157.08;
      const beatObj = getLesson().miniStory.beats[pauseBeat.index];
      el.speakBannerQuestion.textContent = state.earsOnly
        ? "Answer out loud before the answer plays!"
        : (beatObj ? beatObj.q : "Answer out loud!");
      el.countdownNum.textContent = String(Math.ceil(remain) || 1);
      el.countdownCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
      el.speakCountdownFill.style.width = String(ratio * 100) + "%";
      el.speakBanner.classList.remove("hidden");
      state.mp3ActivePauseBeat = pauseBeat.index;
    } else {
      el.speakBanner.classList.add("hidden");
      state.mp3ActivePauseBeat = -1;
    }

    const idxChanged = foundIdx !== -1 && foundIdx !== state.activeIndex;
    const phaseChanged = newPhase !== state.activePhase;
    if (foundIdx !== -1) state.activeIndex = foundIdx;
    state.activePhase = newPhase;
    if (idxChanged || phaseChanged) {
      highlightActiveCard(idxChanged);
      updatePlayerUI();
    }
  }

  function startMp3Playback(fromIndex, playAllPov) {
    const meta = getMp3Meta();
    if (!meta) return false;

    stopPlayback(false);
    state.povPlayAll = Boolean(playAllPov && state.track === "pov");

    const fileChanged = state.mp3LoadedFile !== meta.file;
    if (fileChanged) {
      state.mp3LoadedFile = meta.file;
      mp3Audio.src = meta.file;
    }

    const segs = getMp3SegmentsForCurrent();
    let targetTime = 0;
    if (state.track === "pov" && state.povPlayAll) {
      targetTime = 0;
      state.mp3StopAt = null;
    } else if (state.track === "pov") {
      const tObj = meta.tenses[state.povTense];
      state.mp3StopAt = tObj ? tObj.end + 0.15 : null;
      if (typeof fromIndex === "number" && segs[fromIndex]) {
        targetTime = segs[fromIndex].start;
      } else if (tObj) {
        targetTime = tObj.start;
      }
    } else if (typeof fromIndex === "number" && segs[fromIndex]) {
      targetTime = segs[fromIndex].start;
      state.mp3StopAt = null;
    } else if (state.activeIndex >= 0 && segs[state.activeIndex]) {
      targetTime = mp3Audio.currentTime || segs[state.activeIndex].start;
      state.mp3StopAt = null;
    } else {
      targetTime = mp3Audio.currentTime || 0;
      state.mp3StopAt = null;
    }

    const applyAndPlay = () => {
      try {
        mp3Audio.playbackRate = Number(progress.speed) || 1;
        mp3Audio.currentTime = Math.max(0, targetTime);
      } catch (_err) {}
      state.isPlaying = true;
      state.activePhase = "speaking";
      if (typeof fromIndex === "number") state.activeIndex = fromIndex;
      updateAudioModeUI();
      updatePlayerUI();
      highlightActiveCard(true);

      state.mp3SyncTimer = setInterval(syncMp3Ui, 75);
      mp3Audio.play().catch(() => {
        stopPlayback(false);
        showToast("MP3 unavailable — switching to Browser TTS");
        progress.audioMode = "tts";
        saveProgress();
        updateAudioModeUI();
        startTtsPlayback(fromIndex || 0);
      });
    };

    if (fileChanged && mp3Audio.readyState < 1) {
      const onLoaded = () => {
        mp3Audio.removeEventListener("loadedmetadata", onLoaded);
        applyAndPlay();
      };
      mp3Audio.addEventListener("loadedmetadata", onLoaded);
      mp3Audio.load();
    } else {
      applyAndPlay();
    }
    return true;
  }

  function speakText(text, sessionId) {
    return new Promise((resolve) => {
      if (sessionId !== state.playbackSessionId) {
        resolve(false);
        return;
      }
      if (!("speechSynthesis" in window)) {
        // Gentle silent fallback timing
        const timer = setTimeout(() => resolve(sessionId === state.playbackSessionId), 1200);
        state.pauseTimerId = timer;
        return;
      }

      const clean = normalizeTechSpeech(stripVerbMarkers(text)).trim();
      if (!clean) {
        resolve(true);
        return;
      }

      try {
        window.speechSynthesis.cancel();
      } catch (_err) {}

      const utter = new SpeechSynthesisUtterance(clean);
      const voice = getActiveVoice();
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      } else {
        utter.lang = "en-US";
      }
      utter.rate = Number(progress.speed) || 1;
      utter.pitch = 1;

      let settled = false;
      function done(ok) {
        if (settled) return;
        settled = true;
        resolve(ok && sessionId === state.playbackSessionId);
      }

      utter.onend = () => done(true);
      utter.onerror = () => done(true);

      // Tiny yield avoids occasional Chrome cancel-then-speak swallow bug
      setTimeout(() => {
        if (sessionId !== state.playbackSessionId) {
          done(false);
          return;
        }
        try {
          window.speechSynthesis.speak(utter);
        } catch (_err) {
          done(false);
        }
      }, 45);
    });
  }

  function waitMs(ms, sessionId) {
    return new Promise((resolve) => {
      if (sessionId !== state.playbackSessionId) {
        resolve(false);
        return;
      }
      state.pauseTimerId = setTimeout(() => {
        state.pauseTimerId = null;
        resolve(sessionId === state.playbackSessionId);
      }, ms);
    });
  }

  function runSpeakingCountdown(seconds, questionText, sessionId) {
    return new Promise((resolve) => {
      if (sessionId !== state.playbackSessionId) {
        resolve(false);
        return;
      }

      playChime();
      const totalMs = seconds * 1000;
      const startTime = Date.now();
      const circumference = 157.08;

      el.speakBannerQuestion.textContent = state.earsOnly ? "Answer out loud before the answer plays!" : questionText;
      el.countdownNum.textContent = String(seconds);
      el.countdownCircle.style.strokeDashoffset = "0";
      el.speakCountdownFill.style.width = "100%";
      el.speakBanner.classList.remove("hidden");

      let finished = false;
      function finish(ok) {
        if (finished) return;
        finished = true;
        clearPauseTimers();
        resolve(ok && sessionId === state.playbackSessionId);
      }

      state.skipPauseResolver = () => finish(true);

      state.pauseIntervalId = setInterval(() => {
        if (sessionId !== state.playbackSessionId) {
          finish(false);
          return;
        }
        const elapsed = Date.now() - startTime;
        const remain = Math.max(0, totalMs - elapsed);
        const ratio = remain / totalMs;
        el.countdownNum.textContent = String(Math.ceil(remain / 1000) || 1);
        el.countdownCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
        el.speakCountdownFill.style.width = String(ratio * 100) + "%";
        if (remain <= 0) {
          finish(true);
        }
      }, 60);
    });
  }

  function getSegmentSpeechText(track, item) {
    if (track === "mainTalk") return item.en;
    if (track === "vocab") return item.phrase + ". " + item.simpleEn + " Example: " + item.examples.join(" Another example: ");
    if (track === "pov") return item.en;
    if (track === "quickCheck") return item.q;
    return item.en || "";
  }

  async function startPlayback(fromIndex, playAllPov) {
    if (isMp3TrackActive()) {
      startMp3Playback(fromIndex, playAllPov);
      return;
    }
    if (state.track === "pov" && playAllPov) {
      await runAllPovTtsSequence();
      return;
    }
    await startTtsPlayback(fromIndex);
  }

  async function runAllPovTtsSequence() {
    const lesson = getLesson();
    const keys = getOrderedPovKeys(lesson);
    if (!keys.length) return;

    stopPlayback(false);
    const sessionId = state.playbackSessionId;
    state.isPlaying = true;
    state.povPlayAll = true;

    for (let ki = 0; ki < keys.length; ki += 1) {
      if (sessionId !== state.playbackSessionId) return;
      const tKey = keys[ki];
      const tObj = lesson.pov.tenses[tKey];
      state.povTense = tKey;
      state.activeIndex = -1;
      state.activePhase = "speaking";
      renderSectionToolbar();
      renderTrackStage();
      updatePlayerUI();

      const okHead = await speakText(tObj.label, sessionId);
      if (!okHead) return;
      const okGap = await waitMs(420, sessionId);
      if (!okGap) return;

      for (let i = 0; i < tObj.segments.length; i += 1) {
        if (sessionId !== state.playbackSessionId) return;
        state.activeIndex = i;
        state.activePhase = "speaking";
        updatePlayerUI();
        highlightActiveCard(true);
        const okSeg = await speakText(tObj.segments[i].en, sessionId);
        if (!okSeg) return;
        if (i < tObj.segments.length - 1) {
          const okMid = await waitMs(360, sessionId);
          if (!okMid) return;
        }
      }

      if (ki < keys.length - 1) {
        const okBetween = await waitMs(700, sessionId);
        if (!okBetween) return;
      }
    }

    if (sessionId === state.playbackSessionId) {
      markTrackComplete(state.lessonId, "pov", true);
      state.isPlaying = false;
      state.povPlayAll = false;
      state.activePhase = "idle";
      updatePlayerUI();
      highlightActiveCard(false);
      showToast("All " + keys.length + " POV stories finished!");
    }
  }

  async function startTtsPlayback(fromIndex) {
    const items = getTrackItems();
    if (!items.length) return;

    stopPlayback(false);
    const sessionId = state.playbackSessionId;
    state.isPlaying = true;
    const startIdx = typeof fromIndex === "number" && fromIndex >= 0 && fromIndex < items.length ? fromIndex : 0;

    if (state.track === "miniStory") {
      await runMiniStorySequence(startIdx, sessionId);
      return;
    }

    for (let i = startIdx; i < items.length; i += 1) {
      if (sessionId !== state.playbackSessionId) return;
      state.activeIndex = i;
      state.activePhase = "speaking";
      updatePlayerUI();
      highlightActiveCard(true);

      const text = getSegmentSpeechText(state.track, items[i]);
      const ok = await speakText(text, sessionId);
      if (!ok) return;

      if (state.track === "quickCheck") {
        // Reveal answer softly & read it
        state.revealedAnswers.add(getQcKey(i));
        renderTrackStage();
        highlightActiveCard(false);
        const okPause = await waitMs(800, sessionId);
        if (!okPause) return;
        const okAns = await speakText(items[i].a, sessionId);
        if (!okAns) return;
      }

      if (i < items.length - 1) {
        const gapOk = await waitMs(360, sessionId);
        if (!gapOk) return;
      }
    }

    if (sessionId === state.playbackSessionId) {
      markTrackComplete(state.lessonId, state.track, true);
      state.isPlaying = false;
      state.activePhase = "idle";
      updatePlayerUI();
      highlightActiveCard(false);
      showToast("Track finished! Marked as listened.");
    }
  }

  async function runMiniStorySequence(startIdx, sessionId) {
    const beats = getLesson().miniStory.beats;
    const isManual = progress.miniMode === "manual";

    for (let i = startIdx; i < beats.length; i += 1) {
      if (sessionId !== state.playbackSessionId) return;
      const beat = beats[i];
      state.activeIndex = i;

      if (beat.type === "statement") {
        state.activePhase = "speaking";
        updatePlayerUI();
        highlightActiveCard(true);
        const ok = await speakText(beat.en, sessionId);
        if (!ok) return;
        if (isManual) {
          state.activePhase = "awaitManual";
          state.isPlaying = false;
          updatePlayerUI();
          renderManualStepBar(i, "Next beat ready!");
          return;
        }
        const gap = await waitMs(420, sessionId);
        if (!gap) return;
      } else {
        // Q&A beat
        state.activePhase = "question";
        updatePlayerUI();
        highlightActiveCard(true);
        const okQ = await speakText(beat.q, sessionId);
        if (!okQ) return;

        if (isManual) {
          state.activePhase = "awaitManual";
          state.isPlaying = false;
          updatePlayerUI();
          playChime();
          renderManualStepBar(i, "Say your answer out loud, then reveal!");
          return;
        }

        state.activePhase = "pause";
        updatePlayerUI();
        highlightActiveCard(false);
        const okPause = await runSpeakingCountdown(Number(progress.pauseSec) || 3, beat.q, sessionId);
        if (!okPause) return;

        // Reveal answer card if masked
        state.revealedAnswers.add(getBeatKey(i));
        state.activePhase = "answer";
        updatePlayerUI();
        renderTrackStage();
        highlightActiveCard(false);

        const okA = await speakText(beat.a, sessionId);
        if (!okA) return;
        const gap = await waitMs(480, sessionId);
        if (!gap) return;
      }
    }

    if (sessionId === state.playbackSessionId) {
      markTrackComplete(state.lessonId, "miniStory", true);
      state.isPlaying = false;
      state.activePhase = "idle";
      updatePlayerUI();
      highlightActiveCard(false);
      showToast("Mini-Story complete! Great speaking practice!");
    }
  }

  async function revealAndPlayCurrentManualAnswer() {
    if (state.track !== "miniStory") return;
    const beats = getLesson().miniStory.beats;
    const idx = state.activeIndex;
    if (idx < 0 || idx >= beats.length || beats[idx].type !== "qa") return;

    stopPlayback(false);
    const sessionId = state.playbackSessionId;
    state.isPlaying = true;
    state.activePhase = "answer";
    state.revealedAnswers.add(getBeatKey(idx));
    renderTrackStage();
    highlightActiveCard(false);
    updatePlayerUI();

    const ok = await speakText(beats[idx].a, sessionId);
    if (!ok) return;
    state.isPlaying = false;
    state.activePhase = "awaitManual";
    updatePlayerUI();
    renderManualStepBar(idx, "Ready for the next beat!");
  }

  function renderManualStepBar(idx, message) {
    // Re-render to show manual controls cleanly on the active card
    renderTrackStage();
    const card = document.querySelector('[data-seg-index="' + idx + '"]');
    if (!card) return;
    const existing = card.querySelector(".manual-step-bar");
    if (existing) existing.remove();

    const beat = getLesson().miniStory.beats[idx];
    const bar = document.createElement("div");
    bar.className = "manual-step-bar";

    const note = document.createElement("span");
    note.style.cssText = "font-size:12px;color:#065f46;font-weight:700;";
    note.textContent = message;
    bar.appendChild(note);

    if (beat.type === "qa" && !state.revealedAnswers.has(getBeatKey(idx))) {
      const revBtn = document.createElement("button");
      revBtn.type = "button";
      revBtn.className = "btn-primary btn-emerald";
      revBtn.style.cssText = "padding:6px 12px;font-size:12.5px;";
      revBtn.textContent = "Reveal & Hear Answer";
      revBtn.addEventListener("click", () => revealAndPlayCurrentManualAnswer());
      bar.appendChild(revBtn);
    }

    if (idx < getLesson().miniStory.beats.length - 1) {
      const nextB = document.createElement("button");
      nextB.type = "button";
      nextB.className = "btn-secondary";
      nextB.style.cssText = "padding:6px 12px;font-size:12.5px;";
      nextB.textContent = "Next Beat →";
      nextB.addEventListener("click", () => startPlayback(idx + 1));
      bar.appendChild(nextB);
    }

    card.appendChild(bar);
    highlightActiveCard(false);
  }

  function playSingleIndex(idx) {
    if (isMp3TrackActive()) {
      startMp3Playback(idx, false);
      return;
    }
    if (state.track === "miniStory" && progress.miniMode === "auto") {
      startPlayback(idx);
      return;
    }
    if (state.track === "miniStory" && progress.miniMode === "manual") {
      startPlayback(idx);
      return;
    }
    const items = getTrackItems();
    if (idx < 0 || idx >= items.length) return;
    stopPlayback(false);
    const sessionId = state.playbackSessionId;
    state.isPlaying = true;
    state.activeIndex = idx;
    state.activePhase = "speaking";
    updatePlayerUI();
    highlightActiveCard(true);

    speakText(getSegmentSpeechText(state.track, items[idx]), sessionId).then((ok) => {
      if (!ok) return;
      state.isPlaying = false;
      state.activePhase = "idle";
      updatePlayerUI();
      highlightActiveCard(false);
    });
  }

  /* -------------------- Progress Helpers -------------------- */
  function getLessonProgress(lessonId) {
    if (!progress.lessons[lessonId]) {
      progress.lessons[lessonId] = { days: {}, tracks: {} };
    }
    return progress.lessons[lessonId];
  }

  function countLessonDays(lessonId) {
    const lp = getLessonProgress(lessonId);
    let count = 0;
    for (let d = 1; d <= 7; d += 1) {
      if (lp.days[d]) count += 1;
    }
    return count;
  }

  function markTrackComplete(lessonId, track, silent) {
    const lp = getLessonProgress(lessonId);
    lp.tracks[track] = true;
    saveProgress();
    renderTrackTabs();
    renderTrackCompleteBar();
    if (!silent) showToast(TRACK_LABELS[track] + " marked as listened!");
  }

  function toggleTrackComplete(lessonId, track) {
    const lp = getLessonProgress(lessonId);
    lp.tracks[track] = !lp.tracks[track];
    saveProgress();
    renderTrackTabs();
    renderTrackCompleteBar();
  }

  function toggleDay(lessonId, dayNum) {
    const lp = getLessonProgress(lessonId);
    lp.days[dayNum] = !lp.days[dayNum];
    saveProgress();
    renderOverallProgress();
    renderLessonNav();
    renderDayCircles();
    if (lp.days[dayNum]) {
      const c = countLessonDays(lessonId);
      showToast(c === 7 ? "7-Day Deep Learning Mastered!" : "Day " + dayNum + " checked!");
    }
  }

  /* -------------------- Rendering -------------------- */
  function renderOverallProgress() {
    let totalDays = 0;
    const maxDays = LESSONS.length * 7;
    LESSONS.forEach((l) => {
      totalDays += countLessonDays(l.id);
    });
    const pct = Math.round((totalDays / maxDays) * 100);
    el.overallPercent.textContent = pct + "%";
    el.overallProgressFill.style.width = pct + "%";
    el.overallProgressBar.setAttribute("aria-valuenow", String(pct));
    el.overallMeta.textContent = totalDays + " / " + maxDays + " lesson days completed";
  }

  function renderLessonNav() {
    el.lessonNav.innerHTML = "";
    el.mobileLessonBar.innerHTML = "";

    LESSONS.forEach((lesson) => {
      const daysDone = countLessonDays(lesson.id);
      const isActive = lesson.id === state.lessonId;

      // Desktop button
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lesson-nav-btn" + (isActive ? " active" : "");
      btn.innerHTML =
        '<div class="lesson-num" style="background:' + (isActive ? lesson.accent : "rgba(255,255,255,0.12)") + '">' +
        lesson.id +
        "</div>" +
        '<div class="lesson-nav-body">' +
        '<div class="lesson-nav-title">' + escapeHtml(lesson.shortTitle) + "</div>" +
        '<div class="lesson-nav-meta">' +
        "<span>Lesson " + lesson.id + "</span>" +
        '<span class="lesson-nav-days">' + daysDone + "/7d</span>" +
        "</div></div>";
      btn.addEventListener("click", () => selectLesson(lesson.id));
      el.lessonNav.appendChild(btn);

      // Mobile pill
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "mobile-lesson-pill" + (isActive ? " active" : "");
      if (isActive) pill.style.background = lesson.accent;
      pill.textContent = lesson.id + ". " + lesson.shortTitle;
      pill.addEventListener("click", () => selectLesson(lesson.id));
      el.mobileLessonBar.appendChild(pill);
    });
  }

  function renderHero() {
    const lesson = getLesson();
    document.documentElement.style.setProperty("--accent", lesson.accent);
    el.lessonBadge.textContent = "Lesson " + lesson.id + " of " + LESSONS.length;
    el.slideRangeBadge.textContent = lesson.slideRange;
    el.lessonTitle.textContent = lesson.title;
    el.lessonSubtitle.textContent = lesson.subtitle;

    el.earsOnlyBtn.classList.toggle("active", state.earsOnly);
    el.earsOnlyBtn.setAttribute("aria-pressed", String(state.earsOnly));

    el.globalTrBtn.classList.toggle("active", state.globalTr);
    el.globalTrBtn.setAttribute("aria-pressed", String(state.globalTr));

    el.trackStage.classList.toggle("ears-only", state.earsOnly);
    renderDayCircles();
  }

  function renderDayCircles() {
    const lesson = getLesson();
    const lp = getLessonProgress(lesson.id);
    const count = countLessonDays(lesson.id);
    el.lessonDayCount.textContent = count + "/7";
    el.dayCircles.innerHTML = "";

    for (let d = 1; d <= 7; d += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      const done = Boolean(lp.days[d]);
      btn.className = "day-btn" + (done ? " done" : "");
      btn.setAttribute("aria-pressed", String(done));
      btn.setAttribute("aria-label", "Day " + d + (done ? " completed" : " not completed"));
      btn.textContent = done ? "✓ D" + d : "D" + d;
      btn.addEventListener("click", () => toggleDay(lesson.id, d));
      el.dayCircles.appendChild(btn);
    }
  }

  function renderTrackTabs() {
    const lp = getLessonProgress(state.lessonId);
    const tabs = el.trackTabs.querySelectorAll(".track-tab");
    tabs.forEach((tab) => {
      const t = tab.getAttribute("data-track");
      const active = t === state.track;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      const dot = document.getElementById("dot-" + t);
      if (dot) dot.classList.toggle("hidden", !lp.tracks[t]);
    });
  }

  function renderSectionToolbar() {
    const bar = el.sectionToolbar;
    bar.innerHTML = "";

    const left = document.createElement("div");
    left.className = "section-toolbar-left";
    const right = document.createElement("div");
    right.className = "section-toolbar-right";

    const playAllBtn = document.createElement("button");
    playAllBtn.type = "button";
    playAllBtn.className = "btn-primary";
    playAllBtn.innerHTML = "&#9654; Play " + escapeHtml(TRACK_LABELS[state.track]);
    playAllBtn.addEventListener("click", () => startPlayback(0, false));
    left.appendChild(playAllBtn);

    const mp3Meta = getMp3Meta();
    if (mp3Meta) {
      const dl = document.createElement("a");
      dl.className = "download-mp3-btn";
      dl.href = mp3Meta.file;
      dl.setAttribute("download", mp3Meta.file.split("/").pop());
      dl.innerHTML = "&#11015; Download MP3 (" + formatTime(mp3Meta.duration) + ")";
      dl.title = "Save this natural human-voice MP3 for offline phone listening";
      right.appendChild(dl);
    }

    if (state.track === "miniStory") {
      // Auto vs Manual mode
      const modeGroup = document.createElement("div");
      modeGroup.className = "seg-btn-group";
      ["auto", "manual"].forEach((m) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "seg-btn" + (progress.miniMode === m ? " active" : "");
        b.textContent = m === "auto" ? "Auto-Play" : "Manual Step";
        b.addEventListener("click", () => {
          progress.miniMode = m;
          saveProgress();
          stopPlayback(false);
          updateAudioModeUI();
          renderSectionToolbar();
          showToast(m === "auto" ? "Mini-Story: Hands-Free Auto-Play" : "Mini-Story: Manual Step Mode");
        });
        modeGroup.appendChild(b);
      });
      left.appendChild(modeGroup);

      // Pause duration
      const pauseWrap = document.createElement("label");
      pauseWrap.className = "control-group";
      pauseWrap.textContent = "Pause: ";
      const pauseSel = document.createElement("select");
      pauseSel.className = "mini-select";
      [2, 3, 5].forEach((s) => {
        const o = document.createElement("option");
        o.value = String(s);
        o.textContent = s + " sec";
        if (Number(progress.pauseSec) === s) o.selected = true;
        pauseSel.appendChild(o);
      });
      pauseSel.addEventListener("change", () => {
        progress.pauseSec = Number(pauseSel.value);
        saveProgress();
      });
      pauseWrap.appendChild(pauseSel);
      right.appendChild(pauseWrap);

      // Hide answers toggle
      const hideBtn = document.createElement("button");
      hideBtn.type = "button";
      hideBtn.className = "btn-secondary";
      hideBtn.textContent = progress.hideAnswers ? "Answers: Hidden" : "Answers: Visible";
      hideBtn.addEventListener("click", () => {
        progress.hideAnswers = !progress.hideAnswers;
        saveProgress();
        renderSectionToolbar();
        renderTrackStage();
      });
      right.appendChild(hideBtn);

      // Chime toggle
      const chimeBtn = document.createElement("button");
      chimeBtn.type = "button";
      chimeBtn.className = "btn-secondary";
      chimeBtn.textContent = progress.chimeOn ? "Chime: On" : "Chime: Off";
      chimeBtn.addEventListener("click", () => {
        progress.chimeOn = !progress.chimeOn;
        saveProgress();
        if (progress.chimeOn) playChime();
        renderSectionToolbar();
      });
      right.appendChild(chimeBtn);
    } else if (state.track === "pov") {
      const lesson = getLesson();
      const activeKey = ensureValidPovTense(lesson);
      const keys = getOrderedPovKeys(lesson);
      const labelMap = {};
      POV_TENSE_META.forEach(([k, lbl]) => { labelMap[k] = lbl; });

      // Dynamic wrap-friendly tense/modal/voice selector
      const tenseGroup = document.createElement("div");
      tenseGroup.className = "pov-tense-pills";
      keys.forEach((key) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pov-pill" + (activeKey === key ? " active" : "");
        b.textContent = labelMap[key] || (lesson.pov.tenses[key] && lesson.pov.tenses[key].label) || key;
        b.addEventListener("click", () => {
          stopPlayback(true);
          state.povTense = key;
          renderSectionToolbar();
          renderTrackStage();
          updatePlayerUI();
        });
        tenseGroup.appendChild(b);
      });
      left.appendChild(tenseGroup);

      // Highlight verbs toggle
      const hlBtn = document.createElement("button");
      hlBtn.type = "button";
      hlBtn.className = "btn-secondary";
      hlBtn.textContent = progress.highlightVerbs ? "Verb Highlights: On" : "Verb Highlights: Off";
      hlBtn.addEventListener("click", () => {
        progress.highlightVerbs = !progress.highlightVerbs;
        saveProgress();
        renderSectionToolbar();
        renderTrackStage();
      });
      right.appendChild(hlBtn);

      const allTensesBtn = document.createElement("button");
      allTensesBtn.type = "button";
      allTensesBtn.className = "btn-secondary";
      allTensesBtn.textContent = "Play All " + keys.length + " POVs";
      allTensesBtn.addEventListener("click", () => startPlayback(0, true));
      right.appendChild(allTensesBtn);
    } else if (state.track === "quickCheck") {
      const toggleAll = document.createElement("button");
      toggleAll.type = "button";
      toggleAll.className = "btn-secondary";
      const lesson = getLesson();
      const allOpen = lesson.quickCheck.every((_q, i) => state.revealedAnswers.has(getQcKey(i)));
      toggleAll.textContent = allOpen ? "Hide All Answers" : "Reveal All Answers";
      toggleAll.addEventListener("click", () => {
        lesson.quickCheck.forEach((_q, i) => {
          const k = getQcKey(i);
          if (allOpen) state.revealedAnswers.delete(k);
          else state.revealedAnswers.add(k);
        });
        renderSectionToolbar();
        renderTrackStage();
      });
      right.appendChild(toggleAll);
    } else {
      const hint = document.createElement("span");
      hint.style.cssText = "font-size:12.5px;color:#64748b;font-weight:600;";
      hint.textContent =
        state.track === "mainTalk"
          ? "Click any card's play button to start listening there."
          : "Rule #1: Learn phrases in full sentences, never isolated words.";
      right.appendChild(hint);
    }

    bar.appendChild(left);
    bar.appendChild(right);
  }

  function getTrKey(prefix, idx) {
    return state.lessonId + ":" + prefix + ":" + idx;
  }

  function getBeatKey(idx) {
    return state.lessonId + ":beat:" + idx;
  }

  function getQcKey(idx) {
    return state.lessonId + ":qc:" + idx;
  }

  function createTrButton(key) {
    const btn = document.createElement("button");
    btn.type = "button";
    const open = isTrOpen(key);
    btn.className = "tr-toggle-btn" + (open ? " open" : "");
    btn.textContent = "TR";
    btn.title = "Toggle Turkish translation";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.openTrKeys.has(key)) state.openTrKeys.delete(key);
      else state.openTrKeys.add(key);
      const box = document.querySelector('[data-tr-box="' + key + '"]');
      if (box) box.classList.toggle("hidden", !isTrOpen(key));
      btn.classList.toggle("open", isTrOpen(key));
    });
    return btn;
  }

  function createTrBox(key, text) {
    const box = document.createElement("div");
    box.className = "tr-box" + (isTrOpen(key) ? "" : " hidden");
    box.setAttribute("data-tr-box", key);
    box.textContent = text;
    return box;
  }

  function attachBlurReveal(node, key) {
    if (state.revealedBlurKeys.has(key)) {
      node.classList.add("revealed");
    }
    node.addEventListener("click", () => {
      if (!state.earsOnly) return;
      if (state.revealedBlurKeys.has(key)) state.revealedBlurKeys.delete(key);
      else state.revealedBlurKeys.add(key);
      node.classList.toggle("revealed", state.revealedBlurKeys.has(key));
    });
  }

  function createIntroNote(title, enText, trText, key) {
    const note = document.createElement("div");
    note.className = "intro-note";
    const body = document.createElement("div");
    const p = document.createElement("p");
    p.innerHTML = "<strong>" + escapeHtml(title) + ":</strong> " + escapeHtml(enText);
    body.appendChild(p);
    body.appendChild(createTrBox(key, trText));
    note.appendChild(body);
    note.appendChild(createTrButton(key));
    return note;
  }

  function renderTrackStage() {
    const lesson = getLesson();
    const stage = el.trackStage;
    stage.innerHTML = "";
    stage.classList.toggle("ears-only", state.earsOnly);

    if (state.track === "mainTalk") {
      stage.appendChild(
        createIntroNote(
          "Main Talk",
          "Relax and listen smoothly. Focus on understanding the big story — click TR only when you need help.",
          "Rahatla ve akıcı şekilde dinle. Büyük hikâyeyi anlamaya odaklan — yalnızca yardıma ihtiyacın olduğunda TR'ye tıkla.",
          getTrKey("introMain", 0)
        )
      );

      lesson.mainTalk.forEach((seg, i) => {
        const card = document.createElement("article");
        card.className = "segment-card";
        card.setAttribute("data-seg-index", String(i));

        const head = document.createElement("div");
        head.className = "segment-head";

        const textCol = document.createElement("div");
        textCol.style.cssText = "flex:1;min-width:0;";

        const earsHint = document.createElement("div");
        earsHint.className = "ears-hint";
        earsHint.textContent = "Ears-Only: Click text to peek";
        textCol.appendChild(earsHint);

        const line = document.createElement("div");
        line.style.cssText = "display:flex;align-items:flex-start;";
        const num = document.createElement("span");
        num.className = "segment-index";
        num.textContent = String(i + 1);
        const p = document.createElement("p");
        p.className = "segment-en blur-target";
        p.textContent = seg.en;
        attachBlurReveal(p, "main:" + state.lessonId + ":" + i);

        line.appendChild(num);
        line.appendChild(p);
        textCol.appendChild(line);

        const actions = document.createElement("div");
        actions.className = "segment-actions";
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "card-play-btn";
        playBtn.title = "Play from paragraph " + (i + 1);
        playBtn.setAttribute("aria-label", "Play paragraph " + (i + 1));
        playBtn.innerHTML = "&#9654;";
        playBtn.addEventListener("click", () => startPlayback(i));

        const trKey = getTrKey("main", i);
        actions.appendChild(playBtn);
        actions.appendChild(createTrButton(trKey));

        head.appendChild(textCol);
        head.appendChild(actions);
        card.appendChild(head);
        card.appendChild(createTrBox(trKey, seg.tr));
        stage.appendChild(card);
      });
    } else if (state.track === "vocab") {
      stage.appendChild(
        createIntroNote(
          "Vocabulary Phrases",
          "Rule #1: Learn whole phrases with natural examples — never memorize isolated word lists.",
          "1. Kural: Kelimeleri tek başına ezberleme — doğal örneklerle tam kalıplar hâlinde öğren.",
          getTrKey("introVocab", 0)
        )
      );

      const grid = document.createElement("div");
      grid.className = "vocab-grid";

      lesson.vocab.forEach((item, i) => {
        const card = document.createElement("article");
        card.className = "vocab-card";
        card.setAttribute("data-seg-index", String(i));

        const head = document.createElement("div");
        head.className = "vocab-head";

        const title = document.createElement("h3");
        title.className = "vocab-phrase";
        title.textContent = item.phrase;

        const actions = document.createElement("div");
        actions.className = "segment-actions";
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "card-play-btn";
        playBtn.title = "Listen to " + item.phrase;
        playBtn.setAttribute("aria-label", "Listen to " + item.phrase);
        playBtn.innerHTML = "&#9654;";
        playBtn.addEventListener("click", () => playSingleIndex(i));

        const trKey = getTrKey("vocab", i);
        actions.appendChild(playBtn);
        actions.appendChild(createTrButton(trKey));

        head.appendChild(title);
        head.appendChild(actions);

        const def = document.createElement("p");
        def.className = "vocab-def";
        def.textContent = item.simpleEn;

        const ul = document.createElement("ul");
        ul.className = "vocab-examples";
        item.examples.forEach((ex) => {
          const li = document.createElement("li");
          li.textContent = ex;
          ul.appendChild(li);
        });

        card.appendChild(head);
        card.appendChild(def);
        card.appendChild(ul);
        card.appendChild(createTrBox(trKey, item.tr));
        grid.appendChild(card);
      });

      stage.appendChild(grid);
    } else if (state.track === "miniStory") {
      stage.appendChild(
        createIntroNote(
          "Listen & Answer Mini-Story",
          lesson.miniStory.intro,
          lesson.miniStory.introTr,
          getTrKey("introMini", 0)
        )
      );

      lesson.miniStory.beats.forEach((beat, i) => {
        const card = document.createElement("article");
        card.className = "beat-card " + (beat.type === "qa" ? "beat-qa" : "beat-statement");
        card.setAttribute("data-seg-index", String(i));

        const head = document.createElement("div");
        head.className = "segment-head";

        const body = document.createElement("div");
        body.style.cssText = "flex:1;min-width:0;";

        const label = document.createElement("div");
        label.className = "beat-label";
        label.textContent = beat.type === "qa" ? "Q&A · Shout Answer!" : "Story · #" + (i + 1);
        body.appendChild(label);

        const earsHint = document.createElement("div");
        earsHint.className = "ears-hint";
        earsHint.textContent = "Ears-Only: Click text to peek";
        body.appendChild(earsHint);

        const trKey = getTrKey("beat", i);

        if (beat.type === "statement") {
          const p = document.createElement("p");
          p.className = "segment-en blur-target";
          p.textContent = beat.en;
          attachBlurReveal(p, "beat:" + state.lessonId + ":" + i);
          body.appendChild(p);
        } else {
          const qp = document.createElement("p");
          qp.className = "beat-q blur-target";
          qp.textContent = beat.q;
          attachBlurReveal(qp, "beatq:" + state.lessonId + ":" + i);
          body.appendChild(qp);

          const ansKey = getBeatKey(i);
          const isMasked = progress.hideAnswers && !state.revealedAnswers.has(ansKey);
          const ansWrap = document.createElement("div");
          ansWrap.className = "beat-answer-wrap" + (isMasked ? " masked" : "");

          const ansRow = document.createElement("div");
          ansRow.className = "beat-answer-row";

          const ansText = document.createElement("span");
          ansText.className = "beat-answer-text";
          ansText.textContent = beat.a;
          ansText.addEventListener("click", () => {
            if (isMasked) {
              state.revealedAnswers.add(ansKey);
              renderTrackStage();
              highlightActiveCard(false);
            }
          });

          const revBtn = document.createElement("button");
          revBtn.type = "button";
          revBtn.className = "reveal-ans-btn";
          revBtn.textContent = isMasked ? "Show Answer" : "Hide Answer";
          revBtn.addEventListener("click", () => {
            if (state.revealedAnswers.has(ansKey)) state.revealedAnswers.delete(ansKey);
            else state.revealedAnswers.add(ansKey);
            renderTrackStage();
            highlightActiveCard(false);
          });

          ansRow.appendChild(ansText);
          ansRow.appendChild(revBtn);
          ansWrap.appendChild(ansRow);
          body.appendChild(ansWrap);
        }

        const actions = document.createElement("div");
        actions.className = "segment-actions";
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "card-play-btn";
        playBtn.title = "Start Mini-Story from beat " + (i + 1);
        playBtn.setAttribute("aria-label", "Play from beat " + (i + 1));
        playBtn.innerHTML = "&#9654;";
        playBtn.addEventListener("click", () => startPlayback(i));

        actions.appendChild(playBtn);
        actions.appendChild(createTrButton(trKey));

        head.appendChild(body);
        head.appendChild(actions);
        card.appendChild(head);

        const trText = beat.type === "statement" ? beat.tr : "Soru: " + beat.qTr + "  |  Cevap: " + beat.aTr;
        card.appendChild(createTrBox(trKey, trText));
        stage.appendChild(card);
      });
    } else if (state.track === "pov") {
      const activePovKey = ensureValidPovTense(lesson);
      const tenseObj = lesson.pov.tenses[activePovKey];
      stage.appendChild(
        createIntroNote(
          "Point of View — " + tenseObj.label,
          "Listen to the same story across 8 tenses, modals, conditionals, and passive voice. Notice how the highlighted verbs shift naturally!",
          lesson.pov.introTr + " (" + tenseObj.trLabel + ")",
          getTrKey("introPov", 0)
        )
      );

      const wrap = document.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:12px;";
      if (progress.highlightVerbs) wrap.classList.add("pov-highlight");

      tenseObj.segments.forEach((seg, i) => {
        const card = document.createElement("article");
        card.className = "segment-card";
        card.setAttribute("data-seg-index", String(i));

        const head = document.createElement("div");
        head.className = "segment-head";

        const textCol = document.createElement("div");
        textCol.style.cssText = "flex:1;min-width:0;";

        const earsHint = document.createElement("div");
        earsHint.className = "ears-hint";
        earsHint.textContent = "Ears-Only: Click text to peek";
        textCol.appendChild(earsHint);

        const line = document.createElement("div");
        line.style.cssText = "display:flex;align-items:flex-start;";
        const num = document.createElement("span");
        num.className = "segment-index";
        num.textContent = String(i + 1);
        const p = document.createElement("p");
        p.className = "segment-en blur-target";
        p.innerHTML = renderVerbMarkup(seg.en, state.povTense);
        attachBlurReveal(p, "pov:" + state.lessonId + ":" + state.povTense + ":" + i);

        line.appendChild(num);
        line.appendChild(p);
        textCol.appendChild(line);

        const actions = document.createElement("div");
        actions.className = "segment-actions";
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "card-play-btn";
        playBtn.title = "Play from sentence " + (i + 1);
        playBtn.setAttribute("aria-label", "Play sentence " + (i + 1));
        playBtn.innerHTML = "&#9654;";
        playBtn.addEventListener("click", () => startPlayback(i));

        const trKey = getTrKey("pov_" + state.povTense, i);
        actions.appendChild(playBtn);
        actions.appendChild(createTrButton(trKey));

        head.appendChild(textCol);
        head.appendChild(actions);
        card.appendChild(head);
        card.appendChild(createTrBox(trKey, seg.tr));
        wrap.appendChild(card);
      });

      stage.appendChild(wrap);
    } else if (state.track === "quickCheck") {
      stage.appendChild(
        createIntroNote(
          "Quick Check (Exam Recall)",
          "Answer each question out loud in your own English words first, then click Reveal Answer to check!",
          "Her soruyu önce kendi İngilizce cümlelerinle yüksek sesle yanıtla, sonra kontrol etmek için Cevabı Göster'e tıkla!",
          getTrKey("introQc", 0)
        )
      );

      const grid = document.createElement("div");
      grid.className = "qc-grid";

      lesson.quickCheck.forEach((item, i) => {
        const card = document.createElement("article");
        card.className = "qc-card";
        card.setAttribute("data-seg-index", String(i));

        const qRow = document.createElement("div");
        qRow.className = "qc-q-row";
        const qText = document.createElement("p");
        qText.className = "qc-q";
        qText.textContent = i + 1 + ". " + item.q;

        const actions = document.createElement("div");
        actions.className = "segment-actions";
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "card-play-btn";
        playBtn.title = "Listen to question";
        playBtn.setAttribute("aria-label", "Listen to question " + (i + 1));
        playBtn.innerHTML = "&#9654;";
        playBtn.addEventListener("click", () => playSingleIndex(i));

        const trKey = getTrKey("qc", i);
        actions.appendChild(playBtn);
        actions.appendChild(createTrButton(trKey));

        qRow.appendChild(qText);
        qRow.appendChild(actions);

        const k = getQcKey(i);
        const isOpen = state.revealedAnswers.has(k);

        const btnRow = document.createElement("div");
        const revBtn = document.createElement("button");
        revBtn.type = "button";
        revBtn.className = isOpen ? "btn-secondary" : "btn-primary btn-emerald";
        revBtn.style.cssText = "padding:7px 14px;font-size:13px;";
        revBtn.textContent = isOpen ? "Hide Answer" : "Reveal Answer";
        revBtn.addEventListener("click", () => {
          if (state.revealedAnswers.has(k)) state.revealedAnswers.delete(k);
          else state.revealedAnswers.add(k);
          renderSectionToolbar();
          renderTrackStage();
        });
        btnRow.appendChild(revBtn);

        const aPanel = document.createElement("div");
        aPanel.className = "qc-a-panel" + (isOpen ? "" : " hidden");
        aPanel.textContent = item.a;

        card.appendChild(qRow);
        card.appendChild(btnRow);
        card.appendChild(aPanel);
        card.appendChild(createTrBox(trKey, "Soru: " + item.qTr + "  |  Cevap: " + item.aTr));
        grid.appendChild(card);
      });

      stage.appendChild(grid);
    }

    highlightActiveCard(false);
    renderTrackCompleteBar();
  }

  function renderTrackCompleteBar() {
    const done = Boolean(getLessonProgress(state.lessonId).tracks[state.track]);
    el.trackCompleteText.textContent = done
      ? "Awesome! You completed " + TRACK_LABELS[state.track] + " for Lesson " + state.lessonId + "."
      : "Finished " + TRACK_LABELS[state.track] + "? Mark it as listened for today.";
    el.markTrackBtn.textContent = done ? "✓ Listened (Undo)" : "Mark Part Listened";
    el.markTrackBtn.className = done ? "btn-secondary" : "btn-primary btn-emerald";
  }

  function highlightActiveCard(shouldScroll) {
    const cards = el.trackStage.querySelectorAll("[data-seg-index]");
    cards.forEach((c) => {
      const idx = Number(c.getAttribute("data-seg-index"));
      const active = idx === state.activeIndex;
      c.classList.toggle("active", active);
      c.classList.toggle("phase-pause", active && state.activePhase === "pause");
      if (active && shouldScroll) {
        c.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  function updatePlayerUI() {
    const lesson = getLesson();
    const extra = state.track === "pov" ? " (" + state.povTense.toUpperCase() + ")" : "";
    el.playerTrackName.textContent = "Lesson " + lesson.id + " · " + TRACK_LABELS[state.track] + extra;

    const total = getTrackItems().length;
    if (state.isPlaying) {
      el.playPauseBtn.innerHTML = "&#10074;&#10074;";
      el.playPauseBtn.title = "Pause (Space)";
      const phaseLabel =
        state.activePhase === "pause"
          ? "YOUR TURN — Speak out loud!"
          : state.activePhase === "question"
          ? "Question"
          : state.activePhase === "answer"
          ? "Answer"
          : "Playing";
      el.playerStatus.textContent = phaseLabel + " · " + (state.activeIndex + 1) + " / " + total;
    } else if (state.activePhase === "awaitManual") {
      el.playPauseBtn.innerHTML = "&#9654;";
      el.playerStatus.textContent = "Paused for speaking · Beat " + (state.activeIndex + 1) + " / " + total;
    } else {
      el.playPauseBtn.innerHTML = "&#9654;";
      el.playPauseBtn.title = "Play (Space)";
      el.playerStatus.textContent =
        state.activeIndex >= 0 ? "Paused at " + (state.activeIndex + 1) + " / " + total : "Ready · " + total + " items";
    }
  }

  /* -------------------- Navigation Actions -------------------- */
  function selectLesson(lessonId) {
    if (state.lessonId === lessonId) return;
    stopPlayback(true);
    state.mp3LoadedFile = "";
    state.lessonId = lessonId;
    progress.lastLessonId = lessonId;
    saveProgress();
    renderLessonNav();
    renderHero();
    renderTrackTabs();
    renderSectionToolbar();
    renderTrackStage();
    updateAudioModeUI();
    updatePlayerUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectTrack(track) {
    if (!TRACK_ORDER.includes(track) || state.track === track) return;
    stopPlayback(true);
    state.mp3LoadedFile = "";
    state.track = track;
    renderTrackTabs();
    renderSectionToolbar();
    renderTrackStage();
    updateAudioModeUI();
    updatePlayerUI();
  }

  function handlePlayPause() {
    if (state.isPlaying) {
      stopPlayback(false);
      return;
    }
    if (isMp3TrackActive()) {
      startMp3Playback(state.activeIndex >= 0 ? undefined : 0, false);
      return;
    }
    if (state.track === "miniStory" && progress.miniMode === "manual" && state.activePhase === "awaitManual") {
      const beat = getLesson().miniStory.beats[state.activeIndex];
      if (beat && beat.type === "qa" && !state.revealedAnswers.has(getBeatKey(state.activeIndex))) {
        revealAndPlayCurrentManualAnswer();
        return;
      }
      const nextIdx = state.activeIndex + 1;
      startPlayback(nextIdx < getTrackItems().length ? nextIdx : 0);
      return;
    }
    const startAt = state.activeIndex >= 0 && state.activeIndex < getTrackItems().length ? state.activeIndex : 0;
    startPlayback(startAt);
  }

  function handlePrev() {
    const items = getTrackItems();
    if (!items.length) return;
    const prevIdx = state.activeIndex > 0 ? state.activeIndex - 1 : 0;
    startPlayback(prevIdx);
  }

  function handleNext() {
    const items = getTrackItems();
    if (!items.length) return;
    const nextIdx = state.activeIndex >= 0 && state.activeIndex < items.length - 1 ? state.activeIndex + 1 : 0;
    startPlayback(nextIdx);
  }

  /* -------------------- Event Wiring -------------------- */
  function bindEvents() {
    el.earsOnlyBtn.addEventListener("click", () => {
      state.earsOnly = !state.earsOnly;
      state.revealedBlurKeys.clear();
      renderHero();
      renderTrackStage();
      showToast(state.earsOnly ? "Ears-Only Mode ON — Listen first!" : "Ears-Only Mode OFF");
    });

    el.globalTrBtn.addEventListener("click", () => {
      state.globalTr = !state.globalTr;
      renderHero();
      renderTrackStage();
      showToast(state.globalTr ? "Tüm Türkçe destekler açıldı" : "Türkçe destekler gizlendi");
    });

    el.trackTabs.querySelectorAll(".track-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        selectTrack(tab.getAttribute("data-track"));
      });
    });

    el.markTrackBtn.addEventListener("click", () => {
      toggleTrackComplete(state.lessonId, state.track);
    });

    el.skipPauseBtn.addEventListener("click", () => {
      if (isMp3TrackActive() && state.mp3ActivePauseBeat >= 0) {
        const segs = getMp3SegmentsForCurrent();
        const beatTiming = segs.find((s) => s.index === state.mp3ActivePauseBeat);
        if (beatTiming && Number.isFinite(beatTiming.aStart)) {
          mp3Audio.currentTime = beatTiming.aStart;
          syncMp3Ui();
        }
        return;
      }
      if (state.skipPauseResolver) state.skipPauseResolver();
    });

    if (el.audioModeBtn) {
      el.audioModeBtn.addEventListener("click", () => {
        stopPlayback(false);
        progress.audioMode = progress.audioMode === "mp3" ? "tts" : "mp3";
        saveProgress();
        updateAudioModeUI();
        renderSectionToolbar();
        updatePlayerUI();
        showToast(progress.audioMode === "mp3" ? "Audio: Natural Neural MP3" : "Audio: Browser TTS");
      });
    }

    if (el.seekBar) {
      el.seekBar.addEventListener("input", () => {
        if (!isMp3TrackActive()) return;
        const val = Number(el.seekBar.value) || 0;
        el.currentTimeLabel.textContent = formatTime(val);
      });
      el.seekBar.addEventListener("change", () => {
        if (!isMp3TrackActive()) return;
        const meta = getMp3Meta();
        if (!meta) return;
        if (state.mp3LoadedFile !== meta.file) {
          state.mp3LoadedFile = meta.file;
          mp3Audio.src = meta.file;
        }
        try {
          mp3Audio.currentTime = Number(el.seekBar.value) || 0;
          syncMp3Ui();
        } catch (_err) {}
      });
    }

    mp3Audio.addEventListener("ended", () => {
      stopMp3SyncTimer();
      clearPauseTimers();
      if (state.isPlaying) {
        markTrackComplete(state.lessonId, state.track, true);
        state.isPlaying = false;
        state.activePhase = "idle";
        updatePlayerUI();
        highlightActiveCard(false);
        showToast("Track finished! Marked as listened.");
      }
    });

    el.playPauseBtn.addEventListener("click", handlePlayPause);
    el.stopBtn.addEventListener("click", () => stopPlayback(true));
    el.prevBtn.addEventListener("click", handlePrev);
    el.nextBtn.addEventListener("click", handleNext);

    el.speedSelect.value = String(progress.speed || 1);
    el.speedSelect.addEventListener("change", () => {
      progress.speed = Number(el.speedSelect.value) || 1;
      try {
        mp3Audio.playbackRate = progress.speed;
      } catch (_err) {}
      saveProgress();
      showToast("Speed: " + progress.speed + "x");
    });

    el.voiceSelect.addEventListener("change", () => {
      state.selectedVoiceURI = el.voiceSelect.value;
      showToast("Voice updated");
    });

    el.dismissVoiceWarningBtn.addEventListener("click", () => {
      state.voiceBannerDismissed = true;
      el.voiceWarningBanner.classList.add("hidden");
    });

    el.resetProgressBtn.addEventListener("click", () => {
      el.resetModal.classList.remove("hidden");
    });

    el.cancelResetBtn.addEventListener("click", () => {
      el.resetModal.classList.add("hidden");
    });

    el.resetModal.addEventListener("click", (e) => {
      if (e.target === el.resetModal) el.resetModal.classList.add("hidden");
    });

    el.confirmResetBtn.addEventListener("click", () => {
      stopPlayback(true);
      state.mp3LoadedFile = "";
      progress = createDefaultProgress();
      saveProgress();
      el.resetModal.classList.add("hidden");
      renderOverallProgress();
      renderLessonNav();
      renderHero();
      renderTrackTabs();
      renderSectionToolbar();
      renderTrackStage();
      renderTrackCompleteBar();
      updateAudioModeUI();
      el.speedSelect.value = String(progress.speed);
      showToast("All progress reset.");
    });

    document.addEventListener("keydown", (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      if (!el.resetModal.classList.contains("hidden")) {
        if (e.code === "Escape") el.resetModal.classList.add("hidden");
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        handlePlayPause();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    });

    window.addEventListener("beforeunload", () => {
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (_err) {}
      }
    });
  }

  /* -------------------- Init -------------------- */
  function init() {
    populateVoices();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = populateVoices;
      // Extra retry for browsers that populate voices asynchronously without firing event immediately
      setTimeout(populateVoices, 500);
    }

    renderOverallProgress();
    renderLessonNav();
    renderHero();
    renderTrackTabs();
    renderSectionToolbar();
    renderTrackStage();
    updateAudioModeUI();
    updatePlayerUI();
    bindEvents();
  }

  init();
})();
