"use strict";

(() => {
  const MINUS = "\u2212";
  const SVG_NS = "http://www.w3.org/2000/svg";

  function fmt(n, decimals = 2) {
    const rounded = Math.round(n * Math.pow(10, decimals)) / Math.pow(10, decimals);
    const clean = Math.abs(rounded) < 1e-9 ? 0 : rounded;
    let str = clean.toFixed(decimals);
    if (decimals > 0) {
      str = str.replace(/\.?0+$/, "");
    }
    str = str.replace(".", ",");
    return clean < 0 ? MINUS + str.slice(1) : str;
  }

  function dist(a, b) {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function angleDeg(p, v, q) {
    const ax = p.x - v.x;
    const ay = p.y - v.y;
    const bx = q.x - v.x;
    const by = q.y - v.y;
    const denom = Math.hypot(ax, ay) * Math.hypot(bx, by);
    if (denom < 1e-9) return 0;
    const cos = Math.max(-1, Math.min(1, (ax * bx + ay * by) / denom));
    return (Math.acos(cos) * 180) / Math.PI;
  }

  function triStats(pts) {
    const [A, B, C] = pts;
    return {
      sides: [dist(A, B), dist(B, C), dist(A, C)],
      angles: [angleDeg(B, A, C), angleDeg(A, B, C), angleDeg(A, C, B)]
    };
  }

  function signedArea2(pts) {
    return (pts[1].x - pts[0].x) * (pts[2].y - pts[0].y) - (pts[1].y - pts[0].y) * (pts[2].x - pts[0].x);
  }

  function bboxMid(pts) {
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    return {
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: (Math.min(...ys) + Math.max(...ys)) / 2
    };
  }

  function solveSSS(a, b, c) {
    const x = (c * c + b * b - a * a) / (2 * c);
    const y = Math.sqrt(Math.max(0, b * b - x * x));
    return [{ x: 0, y: 0 }, { x: c, y: 0 }, { x, y }];
  }

  function solveSAS(side1, angleDegVal, side2) {
    const rad = (angleDegVal * Math.PI) / 180;
    return [
      { x: 0, y: 0 },
      { x: side1, y: 0 },
      { x: side2 * Math.cos(rad), y: side2 * Math.sin(rad) }
    ];
  }

  function solveASA(angleADeg, sideAB, angleBDeg) {
    const angleC = 180 - angleADeg - angleBDeg;
    const radA = (angleADeg * Math.PI) / 180;
    const radB = (angleBDeg * Math.PI) / 180;
    const radC = (angleC * Math.PI) / 180;
    const ac = (sideAB * Math.sin(radB)) / Math.sin(radC);
    return [
      { x: 0, y: 0 },
      { x: sideAB, y: 0 },
      { x: ac * Math.cos(radA), y: ac * Math.sin(radA) }
    ];
  }

  function scalePts(pts, factor) {
    const cx = (pts[0].x + pts[1].x + pts[2].x) / 3;
    const cy = (pts[0].y + pts[1].y + pts[2].y) / 3;
    return pts.map((p) => ({
      x: cx + (p.x - cx) * factor,
      y: cy + (p.y - cy) * factor
    }));
  }

  function rotatePts(pts, deg) {
    const rad = (deg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const cx = (pts[0].x + pts[1].x + pts[2].x) / 3;
    const cy = (pts[0].y + pts[1].y + pts[2].y) / 3;
    return pts.map((p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      return { x: cx + dx * c - dy * s, y: cy + dx * s + dy * c };
    });
  }

  function reflectMathX(pts) {
    return pts.map((p) => ({ x: -p.x, y: p.y }));
  }

  const D1_RAW = solveSSS(6, 4, 5);
  const D1_ABC = [D1_RAW[2], D1_RAW[0], D1_RAW[1]];

  // Case definitions for exploratory 2-phase similarity discovery (Tahmin Et - İzle - Genelle)
  const CASES = [
    {
      id: 0,
      label: "Durum 1",
      type: "similar-overlay",
      tri1Name: "ABC",
      tri1Labels: ["A", "B", "C"],
      tri1Pts: D1_ABC,
      tri2Name: "DEF",
      tri2Labels: ["D", "E", "F"],
      tri2Pts: rotatePts(scalePts(D1_ABC, 1.5), 18),
      givenSides1: [0, 1, 2],
      givenAngles1: [],
      givenSides2: [0, 1, 2],
      givenAngles2: [],
      svgScale: 23,
      universalCorrectIndex: 0
    },
    {
      id: 1,
      label: "Durum 2",
      type: "non-similar",
      tri1Name: "KLM",
      tri1Labels: ["K", "L", "M"],
      tri1Pts: solveSAS(4, 100, 6),
      tri2Name: "PRS",
      tri2Labels: ["P", "R", "S"],
      tri2Pts: rotatePts(solveSAS(6, 100, 12), -12),
      givenSides1: [0, 2],
      givenAngles1: [0],
      givenSides2: [0, 2],
      givenAngles2: [0],
      svgScale: 17,
      universalCorrectIndex: 1
    },
    {
      id: 2,
      label: "Durum 3",
      type: "similar-overlay",
      tri1Name: "MNO",
      tri1Labels: ["M", "N", "O"],
      tri1Pts: solveSAS(4, 50, 6),
      tri2Name: "TVY",
      tri2Labels: ["T", "V", "Y"],
      tri2Pts: reflectMathX(scalePts(solveSAS(4, 50, 6), 1.5)),
      givenSides1: [0, 2],
      givenAngles1: [0],
      givenSides2: [0, 2],
      givenAngles2: [0],
      svgScale: 25,
      universalCorrectIndex: 0
    },
    {
      id: 3,
      label: "Durum 4",
      type: "aa-scale",
      tri1Name: "GHZ",
      tri1Labels: ["G", "H", "Z"],
      tri1Pts: solveASA(70, 4.8, 60),
      tri2Name: "UWY",
      tri2Labels: ["U", "W", "Y"],
      givenSides1: [],
      givenAngles1: [0, 1],
      givenSides2: [],
      givenAngles2: [0, 1],
      svgScale: 22,
      universalCorrectIndex: 0
    },
    {
      id: 4,
      label: "Durum 5",
      type: "one-side-angle",
      tri1Name: "ADK",
      tri1Labels: ["A", "D", "K"],
      tri1Pts: solveSAS(5, 95, 6),
      tri2Name: "NRU",
      tri2Labels: ["N", "R", "U"],
      givenSides1: [0],
      givenAngles1: [0],
      givenSides2: [0],
      givenAngles2: [0],
      svgScale: 15.5,
      universalCorrectIndex: 1
    }
  ];

  const PHASE1_OPTIONS = [
    { key: "translate", label: "Öteleme" },
    { key: "rotate", label: "Dönme" },
    { key: "reflect", label: "Yansıma" },
    { key: "scale", label: "Kenar uzunluklarını aynı oranda büyütme veya küçültme" },
    { key: "impossible", label: "Üçgenler benzer olmadığından tamamen örtüşmez." }
  ];

  const ACTION_TR = {
    scale: "Oranlı büyütme / küçültme",
    reflect: "Yansıma",
    rotate: "Dönme",
    translate: "Öteleme"
  };

  const RETRY_ERR = "Seçiminizi güncelleyip yeniden deneyiniz.";

  const state = {
    caseIndex: 0,
    casePhase: Array(CASES.length).fill(0),
    phase1Selections: Array.from({ length: CASES.length }, () => new Set()),
    phase1Evaluated: Array(CASES.length).fill(false),
    phase1Solved: Array(CASES.length).fill(false),
    phase1Feedback: Array(CASES.length).fill(null),
    phase2Choice: Array(CASES.length).fill(null),
    phase2Verified: Array(CASES.length).fill(false),
    phase2Solved: Array(CASES.length).fill(false),
    phase2Notice: Array(CASES.length).fill(""),
    caseEvidence: Array.from({ length: CASES.length }, () => ({ moved: false })),
    aaScale: 1.5,
    nuLength: 8,
    animRaf: null,
    animToken: 0,
    animating: false,
    animStageLabel: "",
    axisLineX: null,
    reflectAnim: null,
    currentP2Svg: null,
    currentP2Scale: 1,
    mergedAligned: false,
    soundEnabled: true,
    pendingFocus: null
  };

  // DOM refs
  const svg = document.getElementById("diagram");
  const sceneSwitch = document.getElementById("scene-switch");
  const canvasControls = document.getElementById("canvas-controls");
  const diagramResult = document.getElementById("diagram-result");
  const directiveEl = document.getElementById("directive");
  const stemEl = document.getElementById("question-stem");
  const answersEl = document.getElementById("answers");
  const actionBtn = document.getElementById("action-btn");
  const feedbackEl = document.getElementById("feedback");
  const summaryBox = document.getElementById("summary-box");
  const backBtn = document.getElementById("back");
  const nextBtn = document.getElementById("next");
  const guideDlg = document.getElementById("guide");
  const introDlg = document.getElementById("intro");
  const helpBtn = document.getElementById("help");
  const soundBtn = document.getElementById("sound-toggle");
  const startSimBtn = document.getElementById("startSim");
  const closeGuideBtn = document.getElementById("closeGuide");
  const themeBtns = Array.from(document.querySelectorAll("[data-theme-toggle]"));

  function createSvg(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  let audioCtx = null;

  function getAudioCtx() {
    if (!state.soundEnabled) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") {
        const p = audioCtx.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      return audioCtx;
    } catch (_err) {
      return null;
    }
  }

  function playTone(ctx, opts) {
    const now = ctx.currentTime + (opts.delay || 0);
    const dur = opts.dur || 0.12;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type || "sine";
    osc.frequency.setValueAtTime(opts.freq, now);
    if (opts.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(opts.endFreq, now + dur);
    }
    const peak = opts.gain || 0.08;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    if (opts.lowpass) {
      const filt = ctx.createBiquadFilter();
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(opts.lowpass, now);
      osc.connect(filt);
      filt.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playSfx(kind, stepIndex = 0) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      if (kind === "select") {
        playTone(ctx, { freq: 520, endFreq: 640, dur: 0.05, type: "sine", gain: 0.065 });
      } else if (kind === "step") {
        playTone(ctx, { freq: 440, endFreq: 587, dur: 0.085, type: "triangle", gain: 0.065 });
      } else if (kind === "transform") {
        const baseFreqs = [330, 392, 440, 523.25];
        const f0 = baseFreqs[stepIndex % baseFreqs.length];
        playTone(ctx, { freq: f0, endFreq: f0 * 1.32, dur: 0.15, type: "sine", gain: 0.06 });
      } else if (kind === "notice") {
        playTone(ctx, { freq: 440, dur: 0.075, type: "sine", gain: 0.065, delay: 0 });
        playTone(ctx, { freq: 440, dur: 0.075, type: "sine", gain: 0.065, delay: 0.10 });
      } else if (kind === "correct") {
        playTone(ctx, { freq: 523.25, dur: 0.12, type: "triangle", gain: 0.095, delay: 0 });
        playTone(ctx, { freq: 659.25, dur: 0.20, type: "triangle", gain: 0.105, delay: 0.09 });
      } else if (kind === "wrong") {
        playTone(ctx, { freq: 310, dur: 0.11, type: "triangle", gain: 0.09, lowpass: 720, delay: 0 });
        playTone(ctx, { freq: 235, dur: 0.17, type: "triangle", gain: 0.095, lowpass: 720, delay: 0.10 });
      } else if (kind === "complete") {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((f, idx) => {
          playTone(ctx, { freq: f, dur: idx === 3 ? 0.34 : 0.15, type: "triangle", gain: 0.105, delay: idx * 0.095 });
        });
      }
    } catch (_err) {
      // ignore audio errors
    }
  }

  function syncSoundButton() {
    if (!soundBtn) return;
    soundBtn.textContent = state.soundEnabled ? "🔊" : "🔇";
    soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
    const label = state.soundEnabled ? "Sesi kapat" : "Sesi aç";
    soundBtn.setAttribute("aria-label", label);
    soundBtn.setAttribute("title", label);
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      syncSoundButton();
      if (state.soundEnabled) playSfx("select");
    });
  }

  function syncThemeButtons() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    for (const btn of themeBtns) {
      btn.textContent = isDark ? "☀" : "☾";
      const label = isDark ? "Gündüz temasına geç" : "Gece temasına geç";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme");
    document.documentElement.setAttribute("data-theme", cur === "dark" ? "light" : "dark");
    syncThemeButtons();
    playSfx("select");
  }

  for (const btn of themeBtns) {
    btn.addEventListener("click", toggleTheme);
  }

  function cancelAnim() {
    state.animToken += 1;
    state.animating = false;
    state.animStageLabel = "";
    state.axisLineX = null;
    state.reflectAnim = null;
    if (state.animRaf) {
      cancelAnimationFrame(state.animRaf);
      state.animRaf = null;
    }
  }

  function buildCaseTriangles(c) {
    const p1 = c.tri1Pts.map((p) => ({ ...p }));
    let p2;
    if (c.type === "aa-scale") {
      const k = state.casePhase[c.id] === 0 ? 1.5 : state.aaScale; p2 = rotatePts(reflectMathX(scalePts(c.tri1Pts, k)), 20);
    } else if (c.type === "one-side-angle") {
      const nu = state.casePhase[c.id] === 0 ? 8 : state.nuLength; p2 = rotatePts(solveSAS(10, 95, nu), -10);
    } else {
      p2 = c.tri2Pts.map((p) => ({ ...p }));
    }
    return { p1, p2 };
  }

  function isMobileViewport() {
    return window.innerWidth <= 860;
  }

  function computeSvgGeometry(c) {
    const { p1, p2 } = buildCaseTriangles(c);
    const scale = c.svgScale;
    const mid1 = bboxMid(p1);
    const mid2 = bboxMid(p2);
    const mobile = isMobileViewport();
    const leftAnchor = mobile ? 220 : 190;
    const rightAnchor = mobile ? (c.id === 1 || c.id === 4 ? 495 : 485) : 515;
    const yCenter = 174;
    const toSvgLeft = (pt) => ({
      x: leftAnchor + (pt.x - mid1.x) * scale,
      y: yCenter - (pt.y - mid1.y) * scale
    });
    const toSvgRight = (pt) => ({
      x: rightAnchor + (pt.x - mid2.x) * scale,
      y: yCenter - (pt.y - mid2.y) * scale
    });
    return {
      p1,
      p2,
      scale,
      p1Svg: p1.map(toSvgLeft),
      p2StartSvg: p2.map(toSvgRight)
    };
  }

  function isPairSimilar(p1, p2) {
    const s1 = triStats(p1).sides;
    const s2 = triStats(p2).sides;
    const r0 = s1[0] / (s2[0] || 1);
    const r1 = s1[1] / (s2[1] || 1);
    const r2 = s1[2] / (s2[2] || 1);
    return Math.abs(r0 - r1) < 1e-3 && Math.abs(r0 - r2) < 1e-3;
  }

  function analyzeNeededTransforms(c, p1, p2, p1Svg, p2StartSvg) {
    const refA = 0;
    const refB = 1;
    const similar = isPairSimilar(p1, p2);
    const len1 = dist(p1Svg[refA], p1Svg[refB]);
    const len2 = dist(p2StartSvg[refA], p2StartSvg[refB]) || 1;
    const scaleRatio = len1 / len2;
    const needsScale = Math.abs(scaleRatio - 1) > 0.02;

    const orient1 = signedArea2(p1Svg);
    const orient2 = signedArea2(p2StartSvg);
    const needsReflect = Math.sign(orient1) !== Math.sign(orient2);

    const cx = (p2StartSvg[0].x + p2StartSvg[1].x + p2StartSvg[2].x) / 3;
    const afterReflect = needsReflect
      ? p2StartSvg.map((p) => ({ x: 2 * cx - p.x, y: p.y }))
      : p2StartSvg;

    const aTarget = Math.atan2(p1Svg[refB].y - p1Svg[refA].y, p1Svg[refB].x - p1Svg[refA].x);
    const aAfter = Math.atan2(afterReflect[refB].y - afterReflect[refA].y, afterReflect[refB].x - afterReflect[refA].x);
    let dTheta = aTarget - aAfter;
    while (dTheta > Math.PI) dTheta -= 2 * Math.PI;
    while (dTheta < -Math.PI) dTheta += 2 * Math.PI;
    const needsRotate = Math.abs(dTheta) > 0.02;

    return {
      similar,
      scaleRatio,
      needsScale,
      needsReflect,
      needsRotate,
      needsTranslate: true,
      refA,
      refB
    };
  }

  function unitVec(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    return { x: dx / len, y: dy / len };
  }

  function dotVec(a, b) {
    return a.x * b.x + a.y * b.y;
  }

  function pointToSegDist(px, py, ax, ay, bx, by) {
    const vx = bx - ax;
    const vy = by - ay;
    const len2 = vx * vx + vy * vy;
    if (len2 < 1e-9) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / len2));
    return Math.hypot(px - (ax + t * vx), py - (ay + t * vy));
  }

  function pointToRectDist(px, py, minX, minY, maxX, maxY) {
    const dx = px < minX ? minX - px : px > maxX ? px - maxX : 0;
    const dy = py < minY ? minY - py : py > maxY ? py - maxY : 0;
    return Math.hypot(dx, dy);
  }

  function segIntersectsRect(ax, ay, bx, by, minX, minY, maxX, maxY) {
    let t0 = 0;
    let t1 = 1;
    const dx = bx - ax;
    const dy = by - ay;
    const checks = [
      [-dx, ax - minX],
      [dx, maxX - ax],
      [-dy, ay - minY],
      [dy, maxY - ay]
    ];
    for (const [p, q] of checks) {
      if (Math.abs(p) < 1e-9) {
        if (q < 0) return false;
      } else {
        const r = q / p;
        if (p < 0) {
          if (r > t1) return false;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return false;
          if (r < t1) t1 = r;
        }
      }
    }
    return t0 <= t1;
  }

  function rectToSegDist(cx, cy, hw, hh, ax, ay, bx, by) {
    const minX = cx - hw;
    const minY = cy - hh;
    const maxX = cx + hw;
    const maxY = cy + hh;
    if (segIntersectsRect(ax, ay, bx, by, minX, minY, maxX, maxY)) return 0;
    return Math.min(
      pointToSegDist(minX, minY, ax, ay, bx, by),
      pointToSegDist(maxX, minY, ax, ay, bx, by),
      pointToSegDist(maxX, maxY, ax, ay, bx, by),
      pointToSegDist(minX, maxY, ax, ay, bx, by),
      pointToRectDist(ax, ay, minX, minY, maxX, maxY),
      pointToRectDist(bx, by, minX, minY, maxX, maxY)
    );
  }

  function boxesOverlap(b1, b2, pad = 3) {
    return Math.abs(b1.x - b2.x) < b1.hw + b2.hw + pad &&
           Math.abs(b1.y - b2.y) < b1.hh + b2.hh + pad;
  }

  function pointInTriangle(px, py, tri) {
    const [a, b, c] = tri;
    const s1 = (px - b.x) * (a.y - b.y) - (a.x - b.x) * (py - b.y);
    const s2 = (px - c.x) * (b.y - c.y) - (b.x - c.x) * (py - c.y);
    const s3 = (px - a.x) * (c.y - a.y) - (c.x - a.x) * (py - a.y);
    const hasNeg = s1 < 0 || s2 < 0 || s3 < 0;
    const hasPos = s1 > 0 || s2 > 0 || s3 > 0;
    return !(hasNeg && hasPos);
  }

  function minDistToEdges(cx, cy, hw, hh, edges) {
    let best = Infinity;
    for (const e of edges) {
      const d = rectToSegDist(cx, cy, hw, hh, e.a.x, e.a.y, e.b.x, e.b.y);
      if (d < best) best = d;
      if (best === 0) return 0;
    }
    return best;
  }

  function fitsInCanvas(cx, cy, hw, hh) {
    return cx - hw >= 6 && cx + hw <= 714 && cy - hh >= 14 && cy + hh <= 328;
  }

  function segsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
    const rX = bx - ax;
    const rY = by - ay;
    const sX = dx - cx;
    const sY = dy - cy;
    const denom = rX * sY - rY * sX;
    if (Math.abs(denom) < 1e-9) return false;
    const t = ((cx - ax) * sY - (cy - ay) * sX) / denom;
    const u = ((cx - ax) * rY - (cy - ay) * rX) / denom;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1;
  }

  function segmentCrossesAnyEdge(ax, ay, bx, by, edges, skipEdge) {
    for (const e of edges) {
      if (e === skipEdge) continue;
      if (segsIntersect(ax, ay, bx, by, e.a.x, e.a.y, e.b.x, e.b.y)) return true;
    }
    return false;
  }

  function raySegDist(vx, vy, angle, pPrev, pNext) {
    const rx = Math.cos(angle);
    const ry = Math.sin(angle);
    const sx = pNext.x - pPrev.x;
    const sy = pNext.y - pPrev.y;
    const det = sx * ry - rx * sy;
    if (Math.abs(det) < 1e-6) return 180;
    const dx = pPrev.x - vx;
    const dy = pPrev.y - vy;
    const t = (sx * dy - dx * sy) / det;
    return t > 0 ? t : 180;
  }

  function vertexLabelPlacement(pxPts, i, distPx = 20, isWide = false, maxY = 320) {
    const n = pxPts.length;
    const prev = pxPts[(i + n - 1) % n];
    const cur = pxPts[i];
    const next = pxPts[(i + 1) % n];
    const cx = (pxPts[0].x + pxPts[1].x + pxPts[2].x) / 3;
    const cy = (pxPts[0].y + pxPts[1].y + pxPts[2].y) / 3;
    let dx = cur.x - cx;
    let dy = cur.y - cy;
    const len = Math.hypot(dx, dy) || 1;
    const e1x = (prev.x - cur.x) / (Math.hypot(prev.x - cur.x, prev.y - cur.y) || 1);
    const e1y = (prev.y - cur.y) / (Math.hypot(prev.x - cur.x, prev.y - cur.y) || 1);
    const e2x = (next.x - cur.x) / (Math.hypot(next.x - cur.x, next.y - cur.y) || 1);
    const e2y = (next.y - cur.y) / (Math.hypot(next.x - cur.x, next.y - cur.y) || 1);
    let bx = -(e1x + e2x);
    let by = -(e1y + e2y);
    const bl = Math.hypot(bx, by);
    if (bl > 0.15) {
      bx /= bl;
      by /= bl;
      if (bx * dx + by * dy < 0) {
        bx = -bx;
        by = -by;
      }
      dx = bx;
      dy = by;
    } else {
      dx /= len;
      dy /= len;
    }
    if (!isWide) {
      return {
        x: Math.max(18, Math.min(702, cur.x + dx * distPx)),
        y: Math.max(22, Math.min(maxY, cur.y + dy * distPx)),
        anchor: "middle",
        dx,
        dy
      };
    }
    if (dx > 0.72) {
      return {
        x: Math.min(646, cur.x + 14),
        y: Math.max(22, Math.min(maxY, cur.y + dy * 18)),
        anchor: "start",
        dx,
        dy
      };
    }
    if (dx < -0.72) {
      return {
        x: Math.max(74, cur.x - 14),
        y: Math.max(22, Math.min(maxY, cur.y + dy * 18)),
        anchor: "end",
        dx,
        dy
      };
    }
    return {
      x: Math.max(44, Math.min(676, cur.x + dx * (distPx + 4))),
      y: Math.max(22, Math.min(maxY, cur.y + dy * (distPx + 4))),
      anchor: "middle",
      dx,
      dy
    };
  }

  function renderAngleSector(parent, v, p1, p2, r, color) {
    const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
    const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    const endA = a1 + diff;
    const sweep = diff >= 0 ? 1 : 0;
    const x1 = v.x + r * Math.cos(a1);
    const y1 = v.y + r * Math.sin(a1);
    const x2 = v.x + r * Math.cos(endA);
    const y2 = v.y + r * Math.sin(endA);
    const midA = a1 + diff * 0.5;
    createSvg("path", {
      class: "angle-sector",
      d: `M ${v.x} ${v.y} L ${x1} ${y1} A ${r} ${r} 0 0 ${sweep} ${x2} ${y2} Z`,
      fill: color,
      "fill-opacity": 0.26,
      stroke: "none"
    }, parent);
    createSvg("path", {
      class: "angle-arc",
      d: `M ${x1} ${y1} A ${r} ${r} 0 0 ${sweep} ${x2} ${y2}`,
      fill: "none",
      stroke: color,
      "stroke-width": 2.2,
      "stroke-linecap": "round"
    }, parent);
    return {
      midA,
      arcMidX: v.x + r * Math.cos(midA),
      arcMidY: v.y + r * Math.sin(midA),
      r,
      diff,
      angleRad: Math.abs(diff)
    };
  }

  function drawScene() {
    svg.setAttribute("viewBox", "0 12 720 320");
    svg.innerHTML = "";
    const c = CASES[state.caseIndex];
    const { p1, p2, p1Svg, p2StartSvg } = computeSvgGeometry(c);
    const p2Svg = state.currentP2Svg || p2StartSvg;
    const p2MathScaled = scalePts(p2, state.currentP2Scale);

    const animEl = canvasControls.querySelector(".anim-chip");
    if (animEl) {
      animEl.textContent = state.animStageLabel;
    }

    // Optional reflection symmetry axis line d shown during Reflection animation
    if (state.axisLineX !== null) {
      const axisG = createSvg("g", { "aria-hidden": "true" }, svg);
      createSvg("line", {
        x1: state.axisLineX,
        y1: 24,
        x2: state.axisLineX,
        y2: 320,
        stroke: "#6366f1",
        "stroke-width": 2.2,
        "stroke-dasharray": "6 4"
      }, axisG);
      const axT = createSvg("text", {
        x: state.axisLineX + 12,
        y: 34,
        "text-anchor": "start",
        "dominant-baseline": "central",
        "font-size": 19,
        fill: "#6366f1"
      }, axisG);
      axT.textContent = "d";
    }

    const edgePairs = [[0, 1], [1, 2], [0, 2]];
    const tri1Edges = edgePairs.map(([i, j]) => ({ a: p1Svg[i], b: p1Svg[j] }));
    const tri2Edges = edgePairs.map(([i, j]) => ({ a: p2Svg[i], b: p2Svg[j] }));
    const allEdges = state.mergedAligned ? tri1Edges : [...tri1Edges, ...tri2Edges];

    const edgeCoincides = (eIdx) => {
      if (state.mergedAligned) return true;
      const [i, j] = edgePairs[eIdx];
      return (dist(p1Svg[i], p2Svg[i]) < 4 && dist(p1Svg[j], p2Svg[j]) < 4) ||
             (dist(p1Svg[i], p2Svg[j]) < 4 && dist(p1Svg[j], p2Svg[i]) < 4);
    };

    const angleCoincides = (vIdx) => {
      if (state.mergedAligned) return true;
      if (dist(p1Svg[vIdx], p2Svg[vIdx]) >= 4) return false;
      const prev = (vIdx + 2) % 3;
      const next = (vIdx + 1) % 3;
      const u1a = unitVec(p1Svg[vIdx], p1Svg[prev]);
      const u1b = unitVec(p1Svg[vIdx], p1Svg[next]);
      const u2a = unitVec(p2Svg[vIdx], p2Svg[prev]);
      const u2b = unitVec(p2Svg[vIdx], p2Svg[next]);
      return (dotVec(u1a, u2a) > 0.995 && dotVec(u1b, u2b) > 0.995) ||
             (dotVec(u1a, u2b) > 0.995 && dotVec(u1b, u2a) > 0.995);
    };

    let labels1;
    let hideLabels2;
    if (state.mergedAligned) {
      labels1 = c.tri1Labels.map((l, i) => `${l} ↔ ${c.tri2Labels[i]}`);
      hideLabels2 = [0, 1, 2];
    } else {
      hideLabels2 = [];
      labels1 = c.tri1Labels.map((l, i) => {
        if (dist(p1Svg[i], p2Svg[i]) < 3) {
          hideLabels2.push(i);
          return `${l} ↔ ${c.tri2Labels[i]}`;
        }
        return l;
      });
    }

    const triSpecs = [
      {
        ptsSvg: p1Svg,
        ptsMath: p1,
        triEdges: tri1Edges,
        labels: labels1,
        givenSides: c.givenSides1,
        givenAngles: c.givenAngles1,
        color: "var(--teal)",
        softColor: "var(--teal-soft)",
        dashed: false,
        hideLabelsIndices: null,
        hideMeasures: false,
        isSecond: false
      },
      {
        ptsSvg: p2Svg,
        ptsMath: p2MathScaled,
        triEdges: tri2Edges,
        labels: c.tri2Labels,
        givenSides: c.givenSides2,
        givenAngles: c.givenAngles2,
        color: "var(--amber)",
        softColor: "var(--amber-soft)",
        dashed: state.mergedAligned || state.animating,
        hideLabelsIndices: hideLabels2,
        hideMeasures: state.mergedAligned,
        isSecond: true
      }
    ];

    if (state.mergedAligned && Math.abs(state.currentP2Scale - 1) > 0.02) {
      createSvg("path", {
        class: "orig-ghost",
        "aria-hidden": "true",
        d: `M ${p2StartSvg[0].x},${p2StartSvg[0].y} L ${p2StartSvg[1].x},${p2StartSvg[1].y} L ${p2StartSvg[2].x},${p2StartSvg[2].y} Z`,
        fill: "var(--amber-soft)",
        "fill-opacity": 0.16,
        stroke: "var(--amber)",
        "stroke-opacity": 0.45,
        "stroke-width": 1.8,
        "stroke-dasharray": "4 4"
      }, svg);
    }

    const refl = state.reflectAnim;
    if (refl) {
      const guideG = createSvg("g", { class: "reflect-guide-layer", "aria-hidden": "true" }, svg);
      const sp = refl.startPts;
      const ep = refl.endPts;
      const t = Math.max(0, Math.min(1, refl.t));
      createSvg("path", {
        d: `M ${sp[0].x},${sp[0].y} L ${sp[1].x},${sp[1].y} L ${sp[2].x},${sp[2].y} Z`,
        fill: "var(--amber-soft)",
        "fill-opacity": (0.42 * (1 - t * 0.8)).toFixed(3),
        stroke: "var(--amber)",
        "stroke-width": 2,
        "stroke-dasharray": "5 4",
        "stroke-opacity": (0.85 * (1 - t * 0.72)).toFixed(3)
      }, guideG);
      for (let i = 0; i < 3; i += 1) {
        const curX = sp[i].x + (ep[i].x - sp[i].x) * t;
        createSvg("line", {
          x1: sp[i].x,
          y1: sp[i].y,
          x2: curX,
          y2: sp[i].y,
          stroke: "#6366f1",
          "stroke-width": 1.6,
          "stroke-dasharray": "3 3",
          opacity: 0.72
        }, guideG);
        createSvg("line", {
          x1: refl.axisX - 3.5,
          y1: sp[i].y,
          x2: refl.axisX + 3.5,
          y2: sp[i].y,
          stroke: "#6366f1",
          "stroke-width": 1.8,
          opacity: 0.78
        }, guideG);
      }
    }

    const geomLayer = createSvg("g", { class: "geom-layer" }, svg);
    const labelsLayer = createSvg("g", { class: "labels-layer" }, svg);
    const pendingAngleLabels = [];
    const placedBoxes = [];
    const getBoxFromText = (textEl, fallbackBox) => {
      try {
        const bb = textEl.getBBox();
        if (bb.width > 0 && bb.height > 0) {
          return {
            x: bb.x + bb.width / 2,
            y: bb.y + bb.height / 2,
            hw: bb.width / 2,
            hh: bb.height / 2
          };
        }
      } catch (_err) {
        // fallback when detached
      }
      return fallbackBox;
    };

    // Layer 1: Polygon fills, colored circular angle sectors, crisp strokes, vertex dots
    for (const sp of triSpecs) {
      const g = createSvg("g", {}, geomLayer);
      if (sp.isSecond && state.reflectAnim) {
        g.setAttribute("opacity", Math.max(0.22, state.reflectAnim.t).toFixed(3));
      }
      const stats = triStats(sp.ptsMath);

      createSvg("polygon", {
        points: sp.ptsSvg.map((p) => `${p.x},${p.y}`).join(" "),
        fill: sp.softColor,
        "fill-opacity": state.mergedAligned ? 0.45 : 0.72,
        stroke: "none"
      }, g);

      if (!sp.hideMeasures) {
        sp.givenAngles.forEach((vIdx) => {
          if (sp.isSecond && angleCoincides(vIdx)) return;
          const pPrev = sp.ptsSvg[(vIdx + 2) % 3];
          const pCur = sp.ptsSvg[vIdx];
          const pNext = sp.ptsSvg[(vIdx + 1) % 3];
          const minEdgePx = Math.min(dist(pCur, pPrev), dist(pCur, pNext));
          const deg = stats.angles[vIdx];
          const baseR = deg < 45 ? 26 : deg < 65 ? 24 : 22;
          const capRatio = deg < 45 ? 0.28 : 0.24;
          const r = Math.max(10, Math.min(baseR, minEdgePx * capRatio));
          const sec = renderAngleSector(g, pCur, pPrev, pNext, r, sp.color);
          pendingAngleLabels.push({
            v: pCur,
            pPrev,
            pNext,
            tri: sp.ptsSvg,
            r: sec.r,
            angleRad: sec.angleRad,
            midA: sec.midA,
            arcMidX: sec.arcMidX,
            arcMidY: sec.arcMidY,
            deg,
            color: sp.color,
            text: `${fmt(deg, 0)}°`
          });
        });
      }

      createSvg("polygon", {
        points: sp.ptsSvg.map((p) => `${p.x},${p.y}`).join(" "),
        fill: "none",
        stroke: sp.color,
        "stroke-width": 2.6,
        "stroke-dasharray": sp.dashed ? "6 4" : "none"
      }, g);

      sp.ptsSvg.forEach((p) => {
        createSvg("circle", { cx: p.x, cy: p.y, r: 4, fill: sp.color }, g);
      });
    }

    // Layer 2a: Vertex labels
    for (const sp of triSpecs) {
      sp.ptsSvg.forEach((cur, idx) => {
        if (sp.hideLabelsIndices && sp.hideLabelsIndices.includes(idx)) return;
        const lblText = sp.labels[idx];
        const isWide = lblText.includes("↔");
        const vFontSize = isWide ? 19 : 20.5;
        const hw = isWide ? 31 : 12.5;
        const hh = 13.5;
        const base = vertexLabelPlacement(sp.ptsSvg, idx, isWide ? 24 : 23, isWide, 320);
        let chosen = null;

        const baseBoxX = base.anchor === "start" ? base.x + hw : base.anchor === "end" ? base.x - hw : base.x;
        const baseBox = { x: baseBoxX, y: base.y, hw, hh };
        if (fitsInCanvas(baseBox.x, baseBox.y, hw, hh) &&
            minDistToEdges(baseBox.x, baseBox.y, hw, hh, allEdges) >= 4 &&
            !placedBoxes.some((b) => boxesOverlap(baseBox, b, 3))) {
          chosen = { drawX: base.x, drawY: base.y, anchor: base.anchor, box: baseBox };
        } else {
          const baseAngle = Math.atan2(base.dy, base.dx);
          const radii = isWide ? [26, 30, 34, 40] : [23, 27, 31, 36, 42];
          const aOffs = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.45, -1.45, 2.0, -2.0];
          outerV:
          for (const d of radii) {
            for (const aOff of aOffs) {
              const ang = baseAngle + aOff;
              const candX = Math.max(hw + 8, Math.min(712 - hw, cur.x + Math.cos(ang) * d));
              const candY = Math.max(22, Math.min(320, cur.y + Math.sin(ang) * d));
              const candBox = { x: candX, y: candY, hw, hh };
              if (fitsInCanvas(candBox.x, candBox.y, hw, hh) &&
                  minDistToEdges(candBox.x, candBox.y, hw, hh, allEdges) >= 4 &&
                  !placedBoxes.some((b) => boxesOverlap(candBox, b, 3))) {
                chosen = { drawX: candX, drawY: candY, anchor: "middle", box: candBox };
                break outerV;
              }
            }
          }
          if (!chosen) {
            chosen = { drawX: base.x, drawY: base.y, anchor: base.anchor, box: baseBox };
          }
        }

        const vt = createSvg("text", {
          class: "vertex-label",
          x: chosen.drawX,
          y: chosen.drawY,
          "text-anchor": chosen.anchor,
          "dominant-baseline": "central",
          "font-size": vFontSize,
          fill: sp.color
        }, labelsLayer);
        vt.textContent = lblText;
        placedBoxes.push(getBoxFromText(vt, chosen.box));
      });
    }

    // Layer 2b: Edge length labels (guaranteed clear of all polygon edges and existing labels)
    for (const sp of triSpecs) {
      if (sp.hideMeasures) continue;
      const stats = triStats(sp.ptsMath);
      const cxTri = (sp.ptsSvg[0].x + sp.ptsSvg[1].x + sp.ptsSvg[2].x) / 3;
      const cyTri = (sp.ptsSvg[0].y + sp.ptsSvg[1].y + sp.ptsSvg[2].y) / 3;

      edgePairs.forEach(([i, j], eIdx) => {
        if (!sp.givenSides.includes(eIdx)) return;
        if (sp.isSecond && edgeCoincides(eIdx)) return;

        const pA = sp.ptsSvg[i];
        const pB = sp.ptsSvg[j];
        const mx = (pA.x + pB.x) / 2;
        const my = (pA.y + pB.y) / 2;
        let nx = -(pB.y - pA.y);
        let ny = pB.x - pA.x;
        const nl = Math.hypot(nx, ny) || 1;
        nx /= nl;
        ny /= nl;
        if (nx * (mx - cxTri) + ny * (my - cyTri) < 0) {
          nx = -nx;
          ny = -ny;
        }
        const tx = -ny;
        const ty = nx;

        const lblText = `${fmt(stats.sides[eIdx], 1)} cm`;
        const hw = lblText.length * 5.6 + 4.5;
        const hh = 12;
        const baseD = Math.abs(nx) * hw + Math.abs(ny) * hh + 9;
        const curEdge = sp.triEdges[eIdx];

        const tShifts = [0, 12, -12, 24, -24, 36, -36];
        const candidates = [];
        for (let d = baseD; d <= baseD + 56; d += 4) {
          for (const tShift of tShifts) {
            candidates.push({
              d,
              tShift,
              score: (d - baseD) + Math.abs(tShift) * 1.1
            });
          }
        }
        candidates.sort((a, b) => a.score - b.score);

        let chosen = null;
        let bestFallback = null;
        let bestFallbackDist = -1;

        for (const cand of candidates) {
          const cx = mx + nx * cand.d + tx * cand.tShift;
          const cy = my + ny * cand.d + ty * cand.tShift;
          if (!fitsInCanvas(cx, cy, hw, hh)) continue;
          if (segmentCrossesAnyEdge(mx + nx * 3, my + ny * 3, cx, cy, allEdges, curEdge)) continue;

          const box = { x: cx, y: cy, hw, hh };
          const dEdge = minDistToEdges(cx, cy, hw, hh, allEdges);
          const hitsBox = placedBoxes.some((b) => boxesOverlap(box, b, 3));

          if (dEdge >= 5.5 && !hitsBox) {
            chosen = box;
            break;
          }
          if (!hitsBox && dEdge > bestFallbackDist) {
            bestFallbackDist = dEdge;
            bestFallback = box;
          }
        }
        if (!chosen) {
          chosen = bestFallback || { x: mx + nx * baseD, y: my + ny * baseD, hw, hh };
        }

        const et = createSvg("text", {
          class: "edge-label",
          x: chosen.x,
          y: chosen.y,
          "text-anchor": "middle",
          "dominant-baseline": "central",
          "font-size": 19,
          fill: sp.color
        }, labelsLayer);
        et.textContent = lblText;
        placedBoxes.push(getBoxFromText(et, chosen));
      });
    }

    // Layer 2c: Angle labels (interior-first, arc-hugging with adaptive font size -> Pass 2 exterior callout fallback)
    const probeText = createSvg("text", {
      class: "angle-label",
      x: -9999,
      y: -9999,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      visibility: "hidden"
    }, labelsLayer);
    const measureAngleBox = (txt, fs) => {
      probeText.setAttribute("font-size", fs);
      probeText.textContent = txt;
      let hw = txt.length * fs * 0.30 + 1.5;
      let hh = fs * 0.52;
      try {
        const bb = probeText.getBBox();
        if (bb.width > 0 && bb.height > 0) {
          hw = bb.width / 2;
          hh = bb.height / 2;
        }
      } catch (_err) {
        // use fallback dimensions
      }
      return { hw, hh };
    };

    const sortedAngleLabels = pendingAngleLabels
      .map((item) => ({
        ...item,
        bisectorLen: raySegDist(item.v.x, item.v.y, item.midA, item.pPrev, item.pNext)
      }))
      .sort((a, b) => a.bisectorLen - b.bisectorLen);

    for (const item of sortedAngleLabels) {
      const bisectorLen = item.bisectorLen;
      let chosen = null;
      let chosenFs = 19;
      let chosenHw = 16;
      let chosenHh = 10;
      let isCallout = false;

      // Pass 1A: Preferred interior (largest fitting font size first, close to own arc)
      const fontSizesA = [19, 17, 15.5, 14, 12.5, 11.5, 10.5];
      const aOffsetsA = [0, 0.05, -0.05, 0.10, -0.10, 0.16, -0.16, 0.22, -0.22];
      pass1A:
      for (const fs of fontSizesA) {
        const { hw, hh } = measureAngleBox(item.text, fs);
        const maxArcGap = item.angleRad < 0.70 ? hh + 24 : item.angleRad < 0.85 ? hh + 20 : hh + 15;
        const dStart = item.r + hh + 2.5;
        const dEnd = Math.min(bisectorLen - hh - 2.5, item.r + maxArcGap);
        const edgePad = fs >= 15 ? 2.6 : 1.9;
        const boxPad = fs >= 15 ? 2.4 : 1.5;
        for (let d = dStart; d <= dEnd; d += 2) {
          for (const aOff of aOffsetsA) {
            const ang = item.midA + aOff;
            const cx = item.v.x + d * Math.cos(ang);
            const cy = item.v.y + d * Math.sin(ang);
            if (!pointInTriangle(cx, cy, item.tri)) continue;
            if (!fitsInCanvas(cx, cy, hw, hh)) continue;
            const box = { x: cx, y: cy, hw, hh };
            if (minDistToEdges(cx, cy, hw, hh, allEdges) >= edgePad &&
                !placedBoxes.some((b) => boxesOverlap(box, b, boxPad))) {
              chosen = box;
              chosenFs = fs;
              chosenHw = hw;
              chosenHh = hh;
              break pass1A;
            }
          }
        }
      }

      // Pass 1B: Tight interior fallback (still strictly inside the triangle and near its arc)
      if (!chosen) {
        const fontSizesB = [13, 12, 11, 10, 9.5];
        const aOffsetsB = [0, 0.06, -0.06, 0.12, -0.12, 0.20, -0.20, 0.28, -0.28, 0.36, -0.36];
        pass1B:
        for (const fs of fontSizesB) {
          const { hw, hh } = measureAngleBox(item.text, fs);
          const maxArcGapB = item.angleRad < 0.70 ? hh + 28 : item.angleRad < 0.85 ? hh + 24 : hh + 18;
          const dStart = Math.max(8, item.r + hh * 0.45);
          const dEnd = Math.min(bisectorLen - hh - 1.5, item.r + maxArcGapB);
          for (let d = dStart; d <= dEnd; d += 1.5) {
            for (const aOff of aOffsetsB) {
              const ang = item.midA + aOff;
              const cx = item.v.x + d * Math.cos(ang);
              const cy = item.v.y + d * Math.sin(ang);
              if (!pointInTriangle(cx, cy, item.tri)) continue;
              if (!fitsInCanvas(cx, cy, hw, hh)) continue;
              const box = { x: cx, y: cy, hw, hh };
              if (minDistToEdges(cx, cy, hw, hh, allEdges) >= 1.5 &&
                  !placedBoxes.some((b) => boxesOverlap(box, b, 1.2))) {
                chosen = box;
                chosenFs = fs;
                chosenHw = hw;
                chosenHh = hh;
                break pass1B;
              }
            }
          }
        }
      }

      // Pass 2: Clean exterior callout fallback if interior is too narrow
      if (!chosen) {
        chosenFs = 15;
        const { hw, hh } = measureAngleBox(item.text, chosenFs);
        chosenHw = hw;
        chosenHh = hh;
        const outA = item.midA + Math.PI;
        const rOuts = [26, 32, 38, 44, 52, 60];
        const aOffsetsOut = [0.55, -0.55, 0.95, -0.95, 1.35, -1.35, 0, 1.75, -1.75];
        let bestOut = null;
        let bestOutDist = -1;
        pass2:
        for (const rOut of rOuts) {
          for (const aOff of aOffsetsOut) {
            const ang = outA + aOff;
            const cx = item.v.x + rOut * Math.cos(ang);
            const cy = item.v.y + rOut * Math.sin(ang);
            if (!fitsInCanvas(cx, cy, hw, hh)) continue;
            const box = { x: cx, y: cy, hw, hh };
            const dEdge = minDistToEdges(cx, cy, hw, hh, allEdges);
            const hitsBox = placedBoxes.some((b) => boxesOverlap(box, b, 3));
            if (dEdge >= 4.0 && !hitsBox) {
              chosen = box;
              isCallout = true;
              break pass2;
            }
            if (!hitsBox && dEdge > bestOutDist) {
              bestOutDist = dEdge;
              bestOut = box;
            }
          }
        }
        if (!chosen && bestOut) {
          chosen = bestOut;
          isCallout = true;
        }
      }

      if (!chosen) {
        const { hw, hh } = measureAngleBox(item.text, chosenFs);
        chosenHw = hw;
        chosenHh = hh;
        chosen = {
          x: item.v.x + (item.r + 14) * Math.cos(item.midA),
          y: item.v.y + (item.r + 14) * Math.sin(item.midA),
          hw,
          hh
        };
      }

      if (isCallout) {
        const ldx = chosen.x - item.arcMidX;
        const ldy = chosen.y - item.arcMidY;
        const lLen = Math.hypot(ldx, ldy) || 1;
        const ux = ldx / lLen;
        const uy = ldy / lLen;
        const txHit = Math.abs(ux) > 1e-6 ? (chosenHw + 3) / Math.abs(ux) : 1e9;
        const tyHit = Math.abs(uy) > 1e-6 ? (chosenHh + 3) / Math.abs(uy) : 1e9;
        const backDist = Math.min(txHit, tyHit);
        if (lLen > backDist + 4) {
          createSvg("line", {
            class: "angle-callout",
            x1: item.arcMidX,
            y1: item.arcMidY,
            x2: chosen.x - ux * backDist,
            y2: chosen.y - uy * backDist,
            stroke: item.color,
            "stroke-width": 1.4,
            "stroke-dasharray": "2 2",
            opacity: 0.82
          }, labelsLayer);
        }
      }

      const at = createSvg("text", {
        class: "angle-label",
        x: chosen.x,
        y: chosen.y,
        "text-anchor": "middle",
        "dominant-baseline": "central",
        "font-size": chosenFs,
        fill: item.color
      }, labelsLayer);
      at.style.strokeWidth = `${Math.max(2.5, Math.min(4.8, chosenFs * 0.24)).toFixed(1)}px`;
      at.textContent = item.text;
      placedBoxes.push(getBoxFromText(at, chosen));
    }
    probeText.remove();

    let minX = 0, minY = 12, maxX = 720, maxY = 332;
    const include = (x, y, px = 16, py = px) => {
      minX = Math.min(minX, x - px); minY = Math.min(minY, y - py);
      maxX = Math.max(maxX, x + px); maxY = Math.max(maxY, y + py);
    };
    [...p1Svg, ...p2Svg, ...p2StartSvg].forEach(p => include(p.x, p.y, 34));
    placedBoxes.forEach(b => include(b.x, b.y, b.hw + 14, b.hh + 14));
    if (state.axisLineX !== null) {
      include(state.axisLineX, 34, 28); include(state.axisLineX, 320, 16);
    }
    // Actual SVG bounds also include callouts, ghost shapes and vertex labels.
    try {
      const bounds = svg.getBBox();
      if (bounds.width > 0 && bounds.height > 0) {
        include(bounds.x, bounds.y, 16);
        include(bounds.x + bounds.width, bounds.y + bounds.height, 16);
      }
    } catch (_) { /* Geometry and fallback label boxes are already included. */ }
    svg.setAttribute("viewBox", `${minX} ${minY} ${maxX - minX} ${maxY - minY}`);

    const idx = state.caseIndex;
    const evaluated = state.phase1Evaluated[idx] && !state.animating && state.currentP2Svg !== null && !isPairSimilar(p1, p2);
    diagramResult.hidden = !evaluated;
    if (evaluated) {
      const similar = isPairSimilar(p1, p2);
      const overlaps = p2Svg.every((p, i) => dist(p, p1Svg[i]) < 1.5);
      diagramResult.className = "diagram-result";
      if (!similar) {
        if (c.id === 1) {
          diagramResult.innerHTML = '<strong>Bu iki üçgen benzer değildir.</strong> '
            + '<span class="result-detail">K ↔ P, L ↔ R ve M ↔ S eşleştirmesine göre, başlangıçtaki kenar uzunluklarının oranları:</span>'
            + '<span class="result-ratios"><math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="PR uzunluğunun KL uzunluğuna oranı 6 bölü 4 eşittir 1 virgül 5"><mfrac><mrow><mo>|</mo><mi>PR</mi><mo>|</mo></mrow><mrow><mo>|</mo><mi>KL</mi><mo>|</mo></mrow></mfrac><mo>=</mo><mfrac><mn>6</mn><mn>4</mn></mfrac><mo>=</mo><mn>1,5</mn></math>'
            + '<span>ve</span><math xmlns="http://www.w3.org/1998/Math/MathML" aria-label="PS uzunluğunun KM uzunluğuna oranı 12 bölü 6 eşittir 2"><mfrac><mrow><mo>|</mo><mi>PS</mi><mo>|</mo></mrow><mrow><mo>|</mo><mi>KM</mi><mo>|</mo></mrow></mfrac><mo>=</mo><mfrac><mn>12</mn><mn>6</mn></mfrac><mo>=</mo><mn>2</mn></math></span>'
            + '<span class="result-detail">Bu iki oran birbirine eşit değildir.</span>';
        } else {
          const pairs = c.tri1Labels.map((label, i) => `${label} ↔ ${c.tri2Labels[i]}`).join(", ");
          diagramResult.textContent = `Bu iki üçgen benzer değildir. ${pairs} eşleştirmesinde birbirine karşılık gelen kenar uzunluklarının oranları eşit değildir.`;
        }
      } else if (overlaps) {
        diagramResult.textContent = "Bu iki üçgen benzerdir. Seçilen işlemlerden sonra tamamen örtüştüler.";
      } else {
        diagramResult.textContent = "Seçilen işlemlerle üçgenler tamamen örtüşmedi. Seçimlerinizi değiştirerek yeniden deneyiniz.";
      }
    } else {
      diagramResult.textContent = "";
    }
  }

  function runAnimationStages(stages, onDone) {
    cancelAnim();
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !stages.length) {
      if (stages.length) {
        const last = stages[stages.length - 1];
        state.currentP2Svg = last.evalAt(1);
        state.currentP2Scale = last.endScale;
      }
      state.animStageLabel = "";
      state.axisLineX = null;
      state.reflectAnim = null;
      state.animating = false;
      drawScene();
      if (onDone) onDone();
      return;
    }

    const token = state.animToken;
    state.animating = true;
    [...answersEl.querySelectorAll("button"), ...canvasControls.querySelectorAll("button,input"), actionBtn, nextBtn].forEach(el => { el.disabled = true; });
    let stageIdx = 0;

    const startStage = () => {
      if (token !== state.animToken) return;
      if (stageIdx >= stages.length) {
        state.animating = false;
        state.animStageLabel = "";
        state.axisLineX = null;
        state.reflectAnim = null;
        drawScene();
        if (onDone) onDone();
        return;
      }
      const st = stages[stageIdx];
      state.animStageLabel = `${st.label} uygulanıyor...`;
      state.axisLineX = st.axisX !== undefined ? st.axisX : null;
      state.reflectAnim = st.kind === "reflect"
        ? { axisX: st.axisX, startPts: st.startPts, endPts: st.endPts, t: 0 }
        : null;
      playSfx("transform", stageIdx);
      const startTime = performance.now();
      const duration = st.duration || 380;

      const tick = (now) => {
        if (token !== state.animToken) return;
        const rawT = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - rawT, 3);
        state.currentP2Svg = st.evalAt(ease);
        state.currentP2Scale = st.evalScaleAt ? st.evalScaleAt(ease) : st.endScale;
        if (st.kind === "reflect") {
          state.reflectAnim = { axisX: st.axisX, startPts: st.startPts, endPts: st.endPts, t: ease };
        }
        drawScene();
        if (rawT < 1) {
          state.animRaf = requestAnimationFrame(tick);
        } else {
          state.currentP2Svg = st.evalAt(1);
          state.currentP2Scale = st.endScale;
          state.reflectAnim = null;
          stageIdx += 1;
          startStage();
        }
      };
      state.animRaf = requestAnimationFrame(tick);
    };

    startStage();
  }

  function buildStageListFromSet(selSet, c, p1Svg, p2StartSvg, info) {
    const stages = [];
    let cur = p2StartSvg.map((p) => ({ ...p }));
    let curScale = 1;

    if (selSet.has("scale")) {
      const start = cur.map((p) => ({ ...p }));
      const cx = (start[0].x + start[1].x + start[2].x) / 3;
      const cy = (start[0].y + start[1].y + start[2].y) / 3;
      // If scaling was NOT needed, visibly scale by 1.32x to demonstrate mismatch
      const actualRatio = Math.abs(info.scaleRatio - 1) < 0.02 ? 1.32 : info.scaleRatio;
      const ratioTxt = Math.abs(actualRatio - 2 / 3) < 0.005 ? "×2/3" : `×${fmt(actualRatio, 2)}`;
      stages.push({
        label: `${actualRatio < 1 ? "Oranlı küçültme" : "Oranlı büyütme"} (${ratioTxt})`,
        endScale: actualRatio,
        evalScaleAt: (t) => 1 + (actualRatio - 1) * t,
        evalAt: (t) => {
          const f = 1 + (actualRatio - 1) * t;
          return start.map((p) => ({
            x: cx + (p.x - cx) * f,
            y: cy + (p.y - cy) * f
          }));
        }
      });
      curScale = actualRatio;
      cur = start.map((p) => ({
        x: cx + (p.x - cx) * actualRatio,
        y: cy + (p.y - cy) * actualRatio
      }));
    }

    if (selSet.has("reflect")) {
      const start = cur.map((p) => ({ ...p }));
      const cx = (start[0].x + start[1].x + start[2].x) / 3;
      const reflected = start.map((p) => ({ x: 2 * cx - p.x, y: p.y }));
      stages.push({
        kind: "reflect",
        label: "Yansıma (d doğrusu)",
        axisX: cx,
        startPts: start,
        endPts: reflected,
        duration: 620,
        endScale: curScale,
        evalAt: () => reflected.map((p) => ({ ...p }))
      });
      cur = reflected;
    }

    if (selSet.has("rotate")) {
      const start = cur.map((p) => ({ ...p }));
      const cx = (start[0].x + start[1].x + start[2].x) / 3;
      const cy = (start[0].y + start[1].y + start[2].y) / 3;
      const aTarget = Math.atan2(p1Svg[info.refB].y - p1Svg[info.refA].y, p1Svg[info.refB].x - p1Svg[info.refA].x);
      const aCur = Math.atan2(start[info.refB].y - start[info.refA].y, start[info.refB].x - start[info.refA].x);
      let dTheta = aTarget - aCur;
      while (dTheta > Math.PI) dTheta -= 2 * Math.PI;
      while (dTheta < -Math.PI) dTheta += 2 * Math.PI;
      // If rotation was NOT needed, visibly rotate +32 deg to demonstrate mismatch
      const actualDelta = Math.abs(dTheta) < 0.02 ? (32 * Math.PI) / 180 : dTheta;
      stages.push({
        label: `${ACTION_TR.rotate} (${fmt((actualDelta * 180) / Math.PI, 0)}°)`,
        endScale: curScale,
        evalAt: (t) => {
          const ang = actualDelta * t;
          const cosA = Math.cos(ang);
          const sinA = Math.sin(ang);
          return start.map((p) => {
            const dx = p.x - cx;
            const dy = p.y - cy;
            return { x: cx + dx * cosA - dy * sinA, y: cy + dx * sinA + dy * cosA };
          });
        }
      });
      const cosF = Math.cos(actualDelta);
      const sinF = Math.sin(actualDelta);
      cur = start.map((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        return { x: cx + dx * cosF - dy * sinF, y: cy + dx * sinF + dy * cosF };
      });
    }

    if (selSet.has("translate")) {
      const start = cur.map((p) => ({ ...p }));
      const anchor = info.refA;
      const dx = p1Svg[anchor].x - start[anchor].x;
      const dy = p1Svg[anchor].y - start[anchor].y;
      stages.push({
        label: ACTION_TR.translate,
        endScale: curScale,
        evalAt: (t) => start.map((p) => ({ x: p.x + dx * t, y: p.y + dy * t }))
      });
      cur = start.map((p) => ({ x: p.x + dx, y: p.y + dy }));
    }

    return { stages, finalPts: cur, finalScale: curScale };
  }

  function getPhase1ExpectedKeys(c) {
    const { p1, p2, p1Svg, p2StartSvg } = computeSvgGeometry(c);
    const info = analyzeNeededTransforms(c, p1, p2, p1Svg, p2StartSvg);
    if (!info.similar) return new Set(["impossible"]);
    const keys = new Set();
    if (info.needsScale) keys.add("scale");
    if (info.needsReflect) keys.add("reflect");
    if (info.needsRotate) keys.add("rotate");
    if (info.needsTranslate) keys.add("translate");
    return keys;
  }

  function getPhase1WrongFeedback(c, sel, info) {
    if (sel.has("impossible") && info.similar) {
      return `${RETRY_ERR} Birbirine karşılık gelen açıları ve kenar uzunluklarının oranlarını yeniden karşılaştırınız.`;
    }
    if (!info.similar) {
      return `${RETRY_ERR} Birbirine karşılık gelen kenar uzunluklarının oranları birbirine eşit mi?`;
    }
    return `${RETRY_ERR} Üçgenin boyutunu, yönünü, açısını veya konumunu yeniden inceleyiniz.`;
  }

  function getPhase2WrongFeedback(c) {
    if (c.id === 0) return `${RETRY_ERR} Birbirine karşılık gelen üç kenar çiftinin uzunluk oranları eşitse açılar değişebilir mi?`;
    if (c.id === 1) return `${RETRY_ERR} 6/4 = 1,5 ve 12/6 = 2 oranları birbirine eşit mi?`;
    if (c.id === 2) return `${RETRY_ERR} Verilen 50° açısı, orantılı iki kenarın arasında mı?`;
    if (c.id === 3) return `${RETRY_ERR} İkişer açısı eşit olan üçgenlerin üçüncü açıları hakkında ne söylenir?`;
    return `${RETRY_ERR} |NU| değiştiğinde üçgenin diğer kenar oranı sabit kalıyor mu?`;
  }

  function runSelectedTransformations() {
    const idx = state.caseIndex;
    const c = CASES[idx];
    const sel = state.phase1Selections[idx];

    if (sel.size === 0) {
      playSfx("notice");
      state.phase1Evaluated[idx] = false;
      state.phase1Feedback[idx] = {
        kind: "notice",
        text: "Önce en az bir dönüşüm veya üst üste getirilemez seçeneğini işaretleyiniz."
      };
      state.pendingFocus = { kind: "action" };
      render();
      return;
    }

    const { p1, p2, p1Svg, p2StartSvg } = computeSvgGeometry(c);
    const info = analyzeNeededTransforms(c, p1, p2, p1Svg, p2StartSvg);
    state.mergedAligned = false;
    state.currentP2Scale = 1;
    state.currentP2Svg = p2StartSvg.map((p) => ({ ...p }));
    drawScene();

    if (sel.has("impossible")) {
      if (info.similar) {
        playSfx("wrong");
        state.phase1Evaluated[idx] = true;
        state.phase1Solved[idx] = false;
        state.phase1Feedback[idx] = {
          kind: "err",
          text: getPhase1WrongFeedback(c, sel, info)
        };
        state.pendingFocus = { kind: "action" };
        render();
        return;
      }

      // Demonstrate alignment attempt (scale ref edge + reflect/rotate + translate) so mismatch is visually clear
      const demoSet = new Set([
        ...(info.needsScale ? ["scale"] : []),
        ...(info.needsReflect ? ["reflect"] : []),
        ...(info.needsRotate ? ["rotate"] : []),
        "translate"
      ]);
      const { stages, finalPts, finalScale } = buildStageListFromSet(demoSet, c, p1Svg, p2StartSvg, info);
      state.phase1Evaluated[idx] = true;
      state.phase1Solved[idx] = true;
      state.phase1Feedback[idx] = null;
      state.pendingFocus = { kind: "action" };
      runAnimationStages(stages, () => {
        state.currentP2Svg = finalPts;
        state.currentP2Scale = finalScale;
        drawScene();
        render();
        playSfx("correct");
      });
      return;
    }

    const { stages, finalPts, finalScale } = buildStageListFromSet(sel, c, p1Svg, p2StartSvg, info);
    const aligned = finalPts.every((p, vIdx) => dist(p, p1Svg[vIdx]) < 1.5);

    if (!info.similar) {
      state.phase1Evaluated[idx] = true;
      state.phase1Solved[idx] = false;
      state.phase1Feedback[idx] = {
        kind: "err",
        text: getPhase1WrongFeedback(c, sel, info)
      };
      state.pendingFocus = { kind: "action" };
      runAnimationStages(stages, () => {
        state.currentP2Svg = finalPts;
        state.currentP2Scale = finalScale;
        drawScene();
        render();
        playSfx("wrong");
      });
      return;
    }

    if (aligned) {
      state.phase1Evaluated[idx] = true;
      state.phase1Solved[idx] = true;
      state.phase1Feedback[idx] = null;
      state.pendingFocus = { kind: "action" };
      runAnimationStages(stages, () => {
        state.currentP2Svg = finalPts;
        state.currentP2Scale = finalScale;
        state.mergedAligned = true;
        drawScene();
        render();
        playSfx("correct");
      });
      return;
    }

    state.phase1Evaluated[idx] = true;
    state.phase1Solved[idx] = false;
    state.phase1Feedback[idx] = {
      kind: "err",
      text: getPhase1WrongFeedback(c, sel, info)
    };
    state.pendingFocus = { kind: "action" };
    runAnimationStages(stages, () => {
      state.currentP2Svg = finalPts;
      state.currentP2Scale = finalScale;
      drawScene();
      render();
      playSfx("wrong");
    });
  }

  function replayPhase2Alignment() {
    const idx = state.caseIndex;
    const c = CASES[idx];
    const { p1, p2, p1Svg, p2StartSvg } = computeSvgGeometry(c);
    const info = analyzeNeededTransforms(c, p1, p2, p1Svg, p2StartSvg);
    const demoSet = new Set([
      ...(info.needsScale ? ["scale"] : []),
      ...(info.needsReflect ? ["reflect"] : []),
      ...(info.needsRotate ? ["rotate"] : []),
      "translate"
    ]);

    state.mergedAligned = false;
    state.currentP2Scale = 1;
    state.currentP2Svg = p2StartSvg.map((p) => ({ ...p }));
    drawScene();
    const { stages, finalPts, finalScale } = buildStageListFromSet(demoSet, c, p1Svg, p2StartSvg, info);
    runAnimationStages(stages, () => {
      state.currentP2Svg = finalPts;
      state.currentP2Scale = finalScale;
      state.mergedAligned = info.similar && finalPts.every((p, k) => dist(p, p1Svg[k]) < 1.5);
      render();
    });
  }

  function resetCanvasPose() {
    cancelAnim();
    state.currentP2Svg = null;
    state.currentP2Scale = 1;
    state.mergedAligned = false;
    drawScene();
    playSfx("select");
  }

  function findNextUnsolvedCase() {
    for (let i = state.caseIndex + 1; i < CASES.length; i += 1) {
      if (!state.phase2Solved[i]) return i;
    }
    for (let i = 0; i < state.caseIndex; i += 1) {
      if (!state.phase2Solved[i]) return i;
    }
    return -1;
  }

  function clearPhase1FeedbackUi() {
    answersEl.querySelectorAll(".choice").forEach((btn) => {
      btn.classList.remove("correct", "wrong");
    });
    feedbackEl.className = "feedback";
    feedbackEl.textContent = "";
    if (state.casePhase[state.caseIndex] === 0) {
      nextBtn.disabled = true;
      actionBtn.disabled = false;
    }
  }

  function render() {
    const idx = state.caseIndex;
    const c = CASES[idx];
    const phase = state.casePhase[idx];



    // Non-clickable progress indicator strip
    sceneSwitch.innerHTML = "";
    CASES.forEach((item, ci) => {
      const li = document.createElement("li");
      li.className = "pill-step";
      const word = document.createElement("span");
      word.className = "pill-word";
      word.textContent = "Durum ";
      const num = document.createElement("span");
      num.className = "pill-num";
      num.textContent = String(ci + 1);
      li.append(word, num);
      if (state.phase2Solved[ci]) {
        li.classList.add("solved");
        li.append(document.createTextNode(" ✓"));
        li.setAttribute("aria-label", `${item.label} (tamamlandı)`);
      } else {
        li.setAttribute("aria-label", item.label);
      }
      if (ci === idx) {
        li.setAttribute("aria-current", "step");
      }
      sceneSwitch.appendChild(li);
    });

    // Canvas controls below SVG
    canvasControls.innerHTML = "";

    if (phase === 1) {
      const replayBtn = document.createElement("button");
      replayBtn.type = "button";
      replayBtn.className = "ctrl-btn";
      replayBtn.textContent = "Dönüşümü Tekrar İzle";
      replayBtn.addEventListener("click", replayPhase2Alignment);
      canvasControls.appendChild(replayBtn);
    }

    if (c.type === "aa-scale" && phase === 1) {
      const wrap = document.createElement("div");
      wrap.className = "slider-wrap";
      const lbl = document.createElement("label");
      lbl.htmlFor = "aa-slider";
      lbl.textContent = "Benzerlik oranı k";
      const inp = document.createElement("input");
      inp.id = "aa-slider";
      inp.type = "range";
      inp.min = "0.75";
      inp.max = "1.75";
      inp.step = "0.25";
      inp.value = String(state.aaScale);
      const out = document.createElement("output");
      out.htmlFor = "aa-slider";
      out.textContent = fmt(state.aaScale, 2);
      inp.addEventListener("input", () => {
        cancelAnim();
        state.aaScale = Number(inp.value);
        state.phase2Verified[idx] = false;
        state.phase2Solved[idx] = false;
        state.caseEvidence[idx].moved = true;
        state.phase2Notice[idx] = "";
        state.currentP2Svg = null;
        state.currentP2Scale = 1;
        state.mergedAligned = false;
        out.textContent = fmt(state.aaScale, 2);
        if (phase === 0) {
          state.phase1Evaluated[idx] = false;
          state.phase1Solved[idx] = false;
          state.phase1Feedback[idx] = null;
          clearPhase1FeedbackUi();
        }
        if (phase === 1) {
          answersEl.querySelectorAll(".choice").forEach(btn => {
            btn.classList.remove("correct", "wrong");
            const badge = btn.querySelector(".choice-badge");
            if (badge) badge.textContent = btn.getAttribute("aria-pressed") === "true" ? "✓" : "";
          });
          feedbackEl.textContent = "";
          summaryBox.hidden = true;
          nextBtn.disabled = true;
        }
        actionBtn.disabled = false;
        drawScene();
      });
      wrap.append(lbl, inp, out);
      canvasControls.appendChild(wrap);
    } else if (c.type === "one-side-angle" && phase === 1) {
      const wrap = document.createElement("div");
      wrap.className = "slider-wrap";
      const lbl = document.createElement("label");
      lbl.htmlFor = "nu-slider";
      lbl.textContent = "|NU| Uzunluğu";
      const inp = document.createElement("input");
      inp.id = "nu-slider";
      inp.type = "range";
      inp.min = "6";
      inp.max = "14";
      inp.step = "1";
      inp.value = String(state.nuLength);
      const out = document.createElement("output");
      out.htmlFor = "nu-slider";
      out.textContent = `${fmt(state.nuLength, 0)} cm`;
      inp.addEventListener("input", () => {
        cancelAnim();
        state.nuLength = Number(inp.value);
        state.phase2Verified[idx] = false;
        state.phase2Solved[idx] = false;
        state.caseEvidence[idx].moved = true;
        state.phase2Notice[idx] = "";
        state.currentP2Svg = null;
        state.currentP2Scale = 1;
        state.mergedAligned = false;
        out.textContent = `${fmt(state.nuLength, 0)} cm`;
        if (phase === 0) {
          state.phase1Evaluated[idx] = false;
          state.phase1Solved[idx] = false;
          state.phase1Feedback[idx] = null;
          clearPhase1FeedbackUi();
        }
        if (phase === 1) {
          answersEl.querySelectorAll(".choice").forEach(btn => {
            btn.classList.remove("correct", "wrong");
            const badge = btn.querySelector(".choice-badge");
            if (badge) badge.textContent = btn.getAttribute("aria-pressed") === "true" ? "✓" : "";
          });
          feedbackEl.textContent = "";
          summaryBox.hidden = true;
          nextBtn.disabled = true;
        }
        actionBtn.disabled = false;
        drawScene();
      });
      wrap.append(lbl, inp, out);
      canvasControls.appendChild(wrap);
    }

    const resetPoseBtn = document.createElement("button");
    resetPoseBtn.type = "button";
    resetPoseBtn.className = "ctrl-btn ctrl-reset";
    resetPoseBtn.textContent = "Konumu Sıfırla";
    resetPoseBtn.addEventListener("click", resetCanvasPose);
    canvasControls.appendChild(resetPoseBtn);

    const animChip = document.createElement("span");
    animChip.className = "anim-chip";
    animChip.setAttribute("aria-live", "polite");
    canvasControls.appendChild(animChip);

    drawScene();

    answersEl.innerHTML = "";
    feedbackEl.className = "feedback";
    feedbackEl.textContent = "";

    if (phase === 0) {
      // Phase 1: multi-select similarity prediction + animation test
      directiveEl.textContent = "Seçilen işlemler; kenar uzunluklarını aynı oranda büyütme veya küçültme, yansıma, dönme ve öteleme sırasıyla uygulanır.";
      stemEl.textContent = "Ekrandaki iki üçgenin tamamen örtüşmesi için hangi işlemler uygulanmalıdır? Uygun seçeneklerin tümünü işaretleyiniz.";
      answersEl.className = "answers";

      const sel = state.phase1Selections[idx];
      const fb = state.phase1Feedback[idx];
      const evaluated = state.phase1Evaluated[idx];
      const expectedKeys = evaluated ? getPhase1ExpectedKeys(c) : null;

      PHASE1_OPTIONS.forEach((opt, oi) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice multi-opt";
        btn.disabled = state.animating;
        const isSel = sel.has(opt.key);
        btn.setAttribute("aria-pressed", String(isSel));
        if (isSel) {
          btn.classList.add("selected");
          if (evaluated && expectedKeys) {
            if (expectedKeys.has(opt.key)) btn.classList.add("correct");
            else btn.classList.add("wrong");
          }
        }

        const box = document.createElement("span");
        box.className = "check-box";
        box.setAttribute("aria-hidden", "true");
        box.textContent = isSel ? "✓" : "";

        const sp = document.createElement("span");
        sp.textContent = opt.label;
        btn.append(box, sp);

        btn.addEventListener("click", () => {
          if (state.animating) return;
          cancelAnim();
          state.currentP2Svg = null;
          state.currentP2Scale = 1;
          state.mergedAligned = false;
          if (opt.key === "impossible") {
            if (sel.has("impossible")) {
              sel.delete("impossible");
            } else {
              sel.clear();
              sel.add("impossible");
            }
          } else {
            sel.delete("impossible");
            if (sel.has(opt.key)) sel.delete(opt.key);
            else sel.add(opt.key);
          }
          state.phase1Evaluated[idx] = false;
          state.phase1Solved[idx] = false;
          state.phase1Feedback[idx] = null;
          state.pendingFocus = { kind: "choice", index: oi };
          playSfx("select");
          render();
        });
        answersEl.appendChild(btn);
      });

      actionBtn.textContent = "Dönüşümleri Uygula";
      if (fb) {
        feedbackEl.className = `feedback ${fb.kind}`;
        feedbackEl.textContent = fb.text;
      }

      summaryBox.hidden = true;
      summaryBox.innerHTML = "";

      backBtn.disabled = idx === 0;
      nextBtn.textContent = "Genellemeye Geç →";
      nextBtn.disabled = !state.phase1Solved[idx];
    } else {
      // Phase 2: universal similarity question across all triangles with those measurements
      directiveEl.textContent = c.type === "aa-scale"
        ? "Benzerlik oranı k sürgüsünü farklı değerlere getirerek üçgenleri gözlemleyiniz."
        : c.type === "one-side-angle"
          ? "|NU| uzunluğu sürgüsünü farklı değerlere getirerek üçgenleri gözlemleyiniz."
          : "";
      stemEl.textContent = "Verilen bilgiler, bu bilgilere uyan her üçgen çiftinin benzer olması için yeterli midir?";
      answersEl.className = "answers two-col";

      const p2Opts = [
        { text: "Evet, her zaman." },
        { text: "Hayır, her zaman değil." }
      ];
      const chosen = state.phase2Choice[idx];
      const verified = state.phase2Verified[idx];

      p2Opts.forEach((opt, oi) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice";
        btn.disabled = state.animating;
        const isSel = chosen === oi;
        btn.setAttribute("aria-pressed", String(isSel));
        if (isSel) btn.classList.add("selected");

        const sp = document.createElement("span");
        sp.textContent = opt.text;
        const badge = document.createElement("span");
        badge.className = "choice-badge";
        btn.append(sp, badge);

        if (isSel && !verified) {
          badge.textContent = "✓";
        } else if (isSel && verified) {
          if (oi === c.universalCorrectIndex) {
            btn.classList.add("correct");
            badge.textContent = "✓ Doğru";
          } else {
            btn.classList.add("wrong");
            badge.textContent = "✕";
            feedbackEl.className = "feedback err";
            feedbackEl.textContent = getPhase2WrongFeedback(c);
          }
        }

        btn.addEventListener("click", () => {
          if (state.animating) return;
          state.phase2Choice[idx] = oi;
          state.phase2Verified[idx] = false;
          state.phase2Solved[idx] = false;
          state.phase2Notice[idx] = "";
          state.pendingFocus = { kind: "choice", index: oi };
          playSfx("select");
          render();
        });
        answersEl.appendChild(btn);
      });

      actionBtn.textContent = "Kontrol Ediniz";
      if (!verified && state.phase2Notice[idx]) {
        feedbackEl.className = "feedback notice";
        feedbackEl.textContent = state.phase2Notice[idx];
      }

      const allSolved = state.phase2Solved.every(Boolean);
      if (allSolved) {
        summaryBox.hidden = false;
        summaryBox.innerHTML = "";
        const msg = document.createElement("p");
        msg.className = "complete-title";
        msg.textContent = "Etkinlik tamamlandı.";
        const restartBtn = document.createElement("button");
        restartBtn.type = "button";
        restartBtn.className = "primary complete-btn";
        restartBtn.textContent = "Yeniden Başlat";
        restartBtn.addEventListener("click", () => {
          playSfx("select");
          resetActivity();
        });
        summaryBox.append(msg, restartBtn);
      } else {
        summaryBox.hidden = true;
        summaryBox.innerHTML = "";
      }

      backBtn.disabled = false;
      const nextTarget = findNextUnsolvedCase();
      if (allSolved) {
        nextBtn.textContent = "Tamamlandı";
        nextBtn.disabled = true;
      } else if (nextTarget !== -1) {
        nextBtn.textContent = `${CASES[nextTarget].label} →`;
        nextBtn.disabled = !state.phase2Solved[idx];
      } else {
        nextBtn.textContent = "İleri →";
        nextBtn.disabled = true;
      }
    }

    directiveEl.hidden = !directiveEl.textContent.trim();
    const checked = phase === 0 ? state.phase1Evaluated[idx] : state.phase2Verified[idx];
    actionBtn.disabled = checked || state.animating;
    canvasControls.querySelectorAll("input").forEach(el => { el.disabled = state.animating; });

    if (state.pendingFocus) {
      const pf = state.pendingFocus;
      state.pendingFocus = null;
      const targetEl = pf.kind === "action"
        ? actionBtn
        : answersEl.children[pf.index];
      if (targetEl) targetEl.focus({ preventScroll: true });
    }
  }

  actionBtn.addEventListener("click", () => {
    const idx = state.caseIndex;
    const c = CASES[idx];
    if (state.animating) return;
    if (state.casePhase[idx] === 0) {
      if (state.phase1Evaluated[idx]) return;
      runSelectedTransformations();
      return;
    }

    if (state.phase2Verified[idx]) return;
    // Phase 2 verification
    const ev = state.caseEvidence[idx];
    if (state.phase2Choice[idx] === null) {
      playSfx("notice");
      state.phase2Notice[idx] = "Önce bir seçenek seçiniz.";
      state.pendingFocus = { kind: "action" };
      render();
      return;
    }
    if (c.type === "aa-scale" && !ev.moved) {
      playSfx("notice");
      state.phase2Notice[idx] = "Karar vermeden önce Benzerlik oranı k sürgüsünü hareket ettirerek üçgenleri gözlemleyiniz.";
      state.pendingFocus = { kind: "action" };
      render();
      return;
    }
    if (c.type === "one-side-angle" && !ev.moved) {
      playSfx("notice");
      state.phase2Notice[idx] = "Karar vermeden önce |NU| Uzunluğu sürgüsünü hareket ettirerek üçgenleri gözlemleyiniz.";
      state.pendingFocus = { kind: "action" };
      render();
      return;
    }

    const wasAllSolved = state.phase2Solved.every(Boolean);
    state.phase2Notice[idx] = "";
    state.phase2Verified[idx] = true;
    state.phase2Solved[idx] = state.phase2Choice[idx] === c.universalCorrectIndex;
    state.pendingFocus = { kind: "action" };
    if (state.phase2Solved[idx]) {
      const nowAllSolved = state.phase2Solved.every(Boolean);
      playSfx(!wasAllSolved && nowAllSolved ? "complete" : "correct");
    } else {
      playSfx("wrong");
    }
    render();
  });

  backBtn.addEventListener("click", () => {
    cancelAnim();
    const idx = state.caseIndex;
    if (state.casePhase[idx] === 1) {
      playSfx("step");
      state.casePhase[idx] = 0; state.currentP2Svg = null; state.currentP2Scale = 1; state.mergedAligned = false;
      render();
    } else if (idx > 0) {
      playSfx("step");
      state.caseIndex = idx - 1;
      state.currentP2Svg = null;
      state.currentP2Scale = 1;
      state.mergedAligned = false;
      render();
    }
  });

  nextBtn.addEventListener("click", () => {
    cancelAnim();
    const idx = state.caseIndex;
    if (state.casePhase[idx] === 0 && state.phase1Solved[idx]) {
      playSfx("step");
      state.casePhase[idx] = 1;
      render();
    } else if (state.casePhase[idx] === 1 && state.phase2Solved[idx]) {
      const nextTarget = findNextUnsolvedCase();
      if (nextTarget !== -1) {
        playSfx("step");
        state.caseIndex = nextTarget;
        state.currentP2Svg = null;
        state.currentP2Scale = 1;
        state.mergedAligned = false;
        render();
      }
    }
  });

  function resetActivity() {
    cancelAnim();
    state.caseIndex = 0;
    state.casePhase = Array(CASES.length).fill(0);
    state.phase1Selections = Array.from({ length: CASES.length }, () => new Set());
    state.phase1Evaluated = Array(CASES.length).fill(false);
    state.phase1Solved = Array(CASES.length).fill(false);
    state.phase1Feedback = Array(CASES.length).fill(null);
    state.phase2Choice = Array(CASES.length).fill(null);
    state.phase2Verified = Array(CASES.length).fill(false);
    state.phase2Solved = Array(CASES.length).fill(false);
    state.phase2Notice = Array(CASES.length).fill("");
    state.caseEvidence = Array.from({ length: CASES.length }, () => ({ moved: false }));
    state.aaScale = 1.5;
    state.nuLength = 8;
    state.reflectAnim = null;
    state.currentP2Svg = null;
    state.currentP2Scale = 1;
    state.mergedAligned = false;
    state.pendingFocus = null;
    render();
  }


  if (startSimBtn) {
    startSimBtn.addEventListener("click", () => {
      playSfx("select");
    });
  }

  let lastTrigger = null;
  helpBtn.addEventListener("click", () => {
    playSfx("select");
    lastTrigger = helpBtn;
    guideDlg.showModal();
  });
  closeGuideBtn.addEventListener("click", () => {
    playSfx("select");
    guideDlg.close();
  });
  guideDlg.addEventListener("close", () => {
    if (lastTrigger) lastTrigger.focus();
  });

  introDlg.addEventListener("close", () => {
    if (answersEl.children[0]) answersEl.children[0].focus();
    else helpBtn.focus();
  });

  let lastMobileMode = isMobileViewport();
  window.addEventListener("resize", () => {
    const nextMobile = isMobileViewport();
    if (nextMobile !== lastMobileMode) {
      lastMobileMode = nextMobile;
      cancelAnim();
      state.currentP2Svg = null;
      state.currentP2Scale = 1;
      state.mergedAligned = false;
      drawScene();
    }
  });

  syncThemeButtons();
  syncSoundButton();
  render();
  if (typeof introDlg.showModal === "function") {
    introDlg.showModal();
  }
})();
