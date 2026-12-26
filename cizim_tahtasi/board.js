/**
 * Tam Sayfa Dijital Çizim Tahtası • Controller
 * Gelişmiş Öğretmen Akıllı Tahtası & Çizim Motoru
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM ELEMANLARI ---
  const canvasHolder = document.getElementById('canvasHolder');
  const bgCanvas = document.getElementById('bgCanvas');
  const mainCanvas = document.getElementById('mainCanvas');
  const tempCanvas = document.getElementById('tempCanvas');
  const laserCanvas = document.getElementById('laserCanvas');

  const bgCtx = bgCanvas.getContext('2d');
  const ctx = mainCanvas.getContext('2d');
  const tempCtx = tempCanvas.getContext('2d');
  const laserCtx = laserCanvas.getContext('2d');

  const eraserCursor = document.getElementById('eraserCursor');
  const selectionOverlay = document.getElementById('selectionOverlay');
  const selShrinkBtn = document.getElementById('selShrinkBtn');
  const selGrowBtn = document.getElementById('selGrowBtn');
  const selCommitBtn = document.getElementById('selCommitBtn');
  const selDeleteBtn = document.getElementById('selDeleteBtn');
  const floatingToolbar = document.getElementById('floatingToolbar');
  const toolbarDragHandle = document.getElementById('toolbarDragHandle');
  const dockPositionBtn = document.getElementById('dockPositionBtn');
  const toggleToolbarVisibilityBtn = document.getElementById('toggleToolbarVisibilityBtn');
  const topHeader = document.getElementById('topHeader');
  const toastNotification = document.getElementById('toastNotification');

  // Araç Butonları
  const toolButtons = document.querySelectorAll('.tool-btn[data-tool]');
  const shapeTriggerBtn = document.getElementById('shapeTriggerBtn');
  const shapePickerPopover = document.getElementById('shapePickerPopover');
  const shapeOptions = document.querySelectorAll('.shape-option-btn');
  const shapeFillCheckbox = document.getElementById('shapeFillCheckbox');
  const activeShapeIcon = document.getElementById('activeShapeIcon');
  const activeShapeName = document.getElementById('activeShapeName');

  // Matematik Şablonları
  const mathStampBtn = document.getElementById('mathStampBtn');
  const mathStampsPopover = document.getElementById('mathStampsPopover');
  const stampAxesBtn = document.getElementById('stampAxesBtn');
  const stampNumberLineBtn = document.getElementById('stampNumberLineBtn');
  const stampUnitCircleBtn = document.getElementById('stampUnitCircleBtn');
  const stampSignTableBtn = document.getElementById('stampSignTableBtn');

  // Renk & Kalınlık & Yumuşatma
  const swatches = document.querySelectorAll('.swatch-btn');
  const customColorPicker = document.getElementById('customColorPicker');
  const strokeButtons = document.querySelectorAll('.stroke-btn');
  const smoothingBtn = document.getElementById('smoothingBtn');
  const smoothingLabel = document.getElementById('smoothingLabel');

  // Aksiyonlar
  const undoBtn = document.getElementById('undoBtn');
  const redoBtn = document.getElementById('redoBtn');
  const clearBoardBtn = document.getElementById('clearBoardBtn');

  // Sayfa Yönetimi
  const prevPageBtn = document.getElementById('prevPageBtn');
  const nextPageBtn = document.getElementById('nextPageBtn');
  const addPageBtn = document.getElementById('addPageBtn');
  const deletePageBtn = document.getElementById('deletePageBtn');
  const currentPageNum = document.getElementById('currentPageNum');
  const totalPagesNum = document.getElementById('totalPagesNum');

  // Üst Bar Butonları & Dropdownlar
  const boardColorBtn = document.getElementById('boardColorBtn');
  const boardColorMenu = document.getElementById('boardColorMenu');
  const currentBoardColorDot = document.getElementById('currentBoardColorDot');
  const currentBoardColorLabel = document.getElementById('currentBoardColorLabel');
  const customBoardColorPicker = document.getElementById('customBoardColorPicker');
  const gridTypeBtn = document.getElementById('gridTypeBtn');
  const gridMenu = document.getElementById('gridMenu');
  const currentGridLabel = document.getElementById('currentGridLabel');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const exportBtn = document.getElementById('exportBtn');
  const exportMenu = document.getElementById('exportMenu');
  const downloadPngBtn = document.getElementById('downloadPngBtn');
  const copyToClipboardBtn = document.getElementById('copyToClipboardBtn');
  const downloadPdfBtn = document.getElementById('downloadPdfBtn');
  const saveBoardStateBtn = document.getElementById('saveBoardStateBtn');
  const loadBoardStateInput = document.getElementById('loadBoardStateInput');
  const imageUploadInput = document.getElementById('imageUploadInput');
  const dragDropOverlay = document.getElementById('dragDropOverlay');

  // Metin Düzenleyici
  const textEditorContainer = document.getElementById('textEditorContainer');
  const textEditorInput = document.getElementById('textEditorInput');
  const textEditorConfirmBtn = document.getElementById('textEditorConfirmBtn');
  const textEditorCancelBtn = document.getElementById('textEditorCancelBtn');

  // Kısayollar Modalı
  const shortcutsBtn = document.getElementById('shortcutsBtn');
  const shortcutsModal = document.getElementById('shortcutsModal');
  const closeShortcutsModalBtn = document.getElementById('closeShortcutsModalBtn');
  const understandShortcutsBtn = document.getElementById('understandShortcutsBtn');

  // --- UYGULAMA DURUMU (STATE) ---
  let currentTool = 'pen'; // 'pen', 'highlighter', 'eraser', 'laser', 'shape', 'text', 'select'
  let currentShape = 'line'; // 'line', 'arrow', 'doubleArrow', 'rect', 'circle', 'triangle', 'rightTriangle'
  let currentColor = '#ffffff';
  let currentSize = 3.5;
  let shapeHasFill = false;
  let currentGrid = 'squared';
  let currentBoardColor = '#0b1120';
  let isDockAtTop = false;

  // Kalem ve Fosforlu için bağımsız renk/kalınlık profilleri
  const toolProfiles = {
    pen: { color: '#ffffff', size: 3.5 },
    highlighter: { color: '#fbbf24', size: 6 }
  };

  // Yumuşatma Seviyeleri (One-Euro Filter + Catmull-Rom)
  const SMOOTHING_PRESETS = {
    natural: { label: 'Doğal', desc: 'en hızlı tepki', minCutoff: 4.5, beta: 0.08, dCutoff: 1.0, relaxPasses: 1 },
    balanced: { label: 'Dengeli', desc: 'önerilen', minCutoff: 2.0, beta: 0.04, dCutoff: 1.0, relaxPasses: 2 },
    smooth: { label: 'Akıcı', desc: 'en yumuşak eğri', minCutoff: 1.0, beta: 0.018, dCutoff: 1.0, relaxPasses: 3 }
  };
  const SMOOTHING_ORDER = ['natural', 'balanced', 'smooth'];
  let smoothingLevel = 'balanced';
  try {
    const savedSmooth = localStorage.getItem('cizim_tahtasi_smoothing');
    if (savedSmooth && SMOOTHING_PRESETS[savedSmooth]) smoothingLevel = savedSmooth;
  } catch (e) { }

  // Çizim & Pointer Değişkenleri
  let isDrawing = false;
  let activePointerId = null;
  let activeInvertedErase = false;
  let eraseUndoRecorded = false;
  let lastPenTime = -Infinity;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let activeSamples = null;
  let activeHasVariablePressure = false;
  let lastSampleTime = 0;
  let textInsertPos = { x: 100, y: 100 };

  // =========================================================================
  // 0. ONE-EURO FILTER & ORGANİK MÜREKKEP YARDIMCILARI
  // =========================================================================

  class OneEuroFilter2D {
    constructor(level) {
      this.setLevel(level);
      this.reset();
    }

    setLevel(level) {
      const cfg = SMOOTHING_PRESETS[level] || SMOOTHING_PRESETS.balanced;
      this.minCutoff = cfg.minCutoff;
      this.beta = cfg.beta;
      this.dCutoff = cfg.dCutoff;
    }

    reset() {
      this.initialized = false;
      this.prevTime = 0;
      this.prevX = 0;
      this.prevY = 0;
      this.prevDx = 0;
      this.prevDy = 0;
    }

    alpha(cutoff, dt) {
      const r = 2 * Math.PI * cutoff * dt;
      return r / (r + 1);
    }

    filter(x, y, time) {
      if (!this.initialized) {
        this.initialized = true;
        this.prevTime = time;
        this.prevX = x;
        this.prevY = y;
        this.prevDx = 0;
        this.prevDy = 0;
        return { x, y };
      }

      let dt = time - this.prevTime;
      if (dt <= 0.0001) dt = 1 / 120;
      if (dt > 0.25) dt = 0.25;
      this.prevTime = time;

      const dx = (x - this.prevX) / dt;
      const dy = (y - this.prevY) / dt;
      const aD = this.alpha(this.dCutoff, dt);
      const edx = aD * dx + (1 - aD) * this.prevDx;
      const edy = aD * dy + (1 - aD) * this.prevDy;
      this.prevDx = edx;
      this.prevDy = edy;

      const speed = Math.hypot(edx, edy);
      const cutoff = this.minCutoff + this.beta * speed;
      const a = this.alpha(cutoff, dt);
      const fx = a * x + (1 - a) * this.prevX;
      const fy = a * y + (1 - a) * this.prevY;
      this.prevX = fx;
      this.prevY = fy;
      return { x: fx, y: fy };
    }
  }

  const strokeFilter = new OneEuroFilter2D(smoothingLevel);

  function clampNumber(val, min, max) {
    if (!Number.isFinite(val)) return min;
    return val < min ? min : (val > max ? max : val);
  }

  function computeSamplesLength(samples) {
    let total = 0;
    for (let i = 1; i < samples.length; i++) {
      total += Math.hypot(samples[i].x - samples[i - 1].x, samples[i].y - samples[i - 1].y);
    }
    return total;
  }

  function trimLiftOffHook(samples) {
    if (!samples) return;
    let trimmed = 0;
    while (samples.length >= 4 && trimmed < 2) {
      const n = samples.length;
      const last = samples[n - 1];
      const prev = samples[n - 2];
      const prev2 = samples[n - 3];

      const lx = last.x - prev.x;
      const ly = last.y - prev.y;
      const lLen = Math.hypot(lx, ly);

      const px = prev.x - prev2.x;
      const py = prev.y - prev2.y;
      const pLen = Math.hypot(px, py);

      let sharpBackHook = false;
      if (lLen > 0.001 && lLen < 7 && pLen > 0.5) {
        const dot = (px * lx + py * ly) / (pLen * lLen);
        if (dot < -0.25) sharpBackHook = true;
      }

      const suddenPressureDrop = last.p < 0.10 && prev.p > 0.25 && lLen < 9;
      if (sharpBackHook || suddenPressureDrop) {
        samples.pop();
        trimmed++;
      } else {
        break;
      }
    }
  }

  function relaxSamples(raw, passes) {
    let current = raw.slice();
    if (current.length < 3 || passes <= 0) return current;

    for (let pass = 0; pass < passes; pass++) {
      const next = new Array(current.length);
      next[0] = current[0];
      for (let i = 1; i < current.length - 1; i++) {
        const a = current[i - 1];
        const b = current[i];
        const c = current[i + 1];
        next[i] = {
          x: 0.25 * a.x + 0.5 * b.x + 0.25 * c.x,
          y: 0.25 * a.y + 0.5 * b.y + 0.25 * c.y,
          p: 0.25 * a.p + 0.5 * b.p + 0.25 * c.p,
          t: b.t
        };
      }
      next[current.length - 1] = current[current.length - 1];
      current = next;
    }
    return current;
  }

  function resampleCatmullRom(pts, targetStep) {
    if (pts.length < 2) return pts.slice();
    const result = [pts[0]];
    const lastIdx = pts.length - 1;

    for (let i = 0; i < lastIdx; i++) {
      const p0 = i > 0 ? pts[i - 1] : pts[0];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = (i + 2) <= lastIdx ? pts[i + 2] : pts[lastIdx];

      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      if (dist < 0.01) continue;

      let steps = Math.ceil(dist / targetStep);
      if (steps < 1) steps = 1;
      if (steps > 24) steps = 24;

      const minX = Math.min(p1.x, p2.x) - dist * 0.35;
      const maxX = Math.max(p1.x, p2.x) + dist * 0.35;
      const minY = Math.min(p1.y, p2.y) - dist * 0.35;
      const maxY = Math.max(p1.y, p2.y) + dist * 0.35;

      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const t2 = t * t;
        const t3 = t2 * t;

        let x = 0.5 * (
          (2 * p1.x) +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
        );
        let y = 0.5 * (
          (2 * p1.y) +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3
        );

        x = clampNumber(x, minX, maxX);
        y = clampNumber(y, minY, maxY);

        result.push({
          x,
          y,
          p: p1.p + (p2.p - p1.p) * t,
          t: p1.t + (p2.t - p1.t) * t
        });
      }
    }
    return result;
  }

  function drawPenRibbon(targetCtx, raw, color, baseWidth, smoothing, hasVariablePressure) {
    if (!raw || raw.length === 0) return;

    const totalLen = computeSamplesLength(raw);
    const dotThreshold = Math.max(2.2, baseWidth * 0.55);

    // Kısa dokunuş / nokta koruması (i, ü, .)
    if (raw.length === 1 || totalLen < dotThreshold) {
      let cx = 0;
      let cy = 0;
      for (let i = 0; i < raw.length; i++) {
        cx += raw[i].x;
        cy += raw[i].y;
      }
      cx /= raw.length;
      cy /= raw.length;
      const r = Math.max(1.0, baseWidth * 0.56);
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'source-over';
      targetCtx.fillStyle = color;
      targetCtx.beginPath();
      targetCtx.arc(cx, cy, r, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
      return;
    }

    const cfg = SMOOTHING_PRESETS[smoothing] || SMOOTHING_PRESETS.balanced;
    const relaxed = relaxSamples(raw, cfg.relaxPasses);
    const curve = resampleCatmullRom(relaxed, 1.8);
    if (curve.length < 2) {
      const r = Math.max(1.0, baseWidth * 0.56);
      targetCtx.save();
      targetCtx.fillStyle = color;
      targetCtx.beginPath();
      targetCtx.arc(curve[0].x, curve[0].y, r, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
      return;
    }

    const count = curve.length;
    const arc = new Float64Array(count);
    const radii = new Float64Array(count);
    for (let i = 1; i < count; i++) {
      arc[i] = arc[i - 1] + Math.hypot(curve[i].x - curve[i - 1].x, curve[i].y - curve[i - 1].y);
    }
    const curveLen = arc[count - 1];

    for (let i = 0; i < count; i++) {
      let mult;
      if (hasVariablePressure) {
        const normP = clampNumber(curve[i].p, 0, 1);
        mult = 0.56 + 0.74 * Math.pow(normP, 0.75);
      } else {
        const iA = i > 0 ? i - 1 : 0;
        const iB = i > 0 ? i : 1;
        const ds = arc[iB] - arc[iA];
        const dt = Math.max(0.002, curve[iB].t - curve[iA].t);
        const speed = ds / dt;
        const sNorm = clampNumber(speed / 900, 0, 1);
        mult = 1.08 - 0.32 * sNorm;
      }
      radii[i] = baseWidth * 0.5 * mult;
    }

    // İleri + geri üstel yarıçap yumuşatma
    const alpha = 0.35;
    for (let i = 1; i < count; i++) {
      radii[i] = alpha * radii[i] + (1 - alpha) * radii[i - 1];
    }
    for (let i = count - 2; i >= 0; i--) {
      radii[i] = alpha * radii[i] + (1 - alpha) * radii[i + 1];
    }

    // Uzun çizgilerde baş/son hafif incelme (taper)
    const minRadius = Math.max(0.45, baseWidth * 0.18);
    if (curveLen > Math.max(14, baseWidth * 4)) {
      const startTaperLen = 6;
      const endTaperLen = 9;
      for (let i = 0; i < count; i++) {
        let scale = 1;
        if (arc[i] < startTaperLen) {
          scale = Math.min(scale, 0.68 + 0.32 * (arc[i] / startTaperLen));
        }
        const rem = curveLen - arc[i];
        if (rem < endTaperLen) {
          scale = Math.min(scale, 0.58 + 0.42 * (rem / endTaperLen));
        }
        radii[i] = Math.max(minRadius, radii[i] * scale);
      }
    } else {
      for (let i = 0; i < count; i++) {
        radii[i] = Math.max(minRadius, radii[i]);
      }
    }

    // Birim teğet & normal vektörleri
    const tx = new Float64Array(count);
    const ty = new Float64Array(count);
    const nx = new Float64Array(count);
    const ny = new Float64Array(count);

    let lastTx = 1;
    let lastTy = 0;
    for (let i = 0; i < count; i++) {
      const i0 = i > 0 ? i - 1 : 0;
      const i1 = i < count - 1 ? i + 1 : count - 1;
      const dx = curve[i1].x - curve[i0].x;
      const dy = curve[i1].y - curve[i0].y;
      const len = Math.hypot(dx, dy);
      if (len > 0.0001) {
        lastTx = dx / len;
        lastTy = dy / len;
      }
      tx[i] = lastTx;
      ty[i] = lastTy;
      nx[i] = -lastTy;
      ny[i] = lastTx;
    }

    targetCtx.save();
    targetCtx.globalCompositeOperation = 'source-over';
    targetCtx.fillStyle = color;
    targetCtx.beginPath();

    // Sol kenar ileri
    targetCtx.moveTo(curve[0].x + nx[0] * radii[0], curve[0].y + ny[0] * radii[0]);
    for (let i = 1; i < count; i++) {
      targetCtx.lineTo(curve[i].x + nx[i] * radii[i], curve[i].y + ny[i] * radii[i]);
    }

    // Bitiş yarım dairesi (5 segment)
    const last = count - 1;
    const rEnd = radii[last];
    for (let s = 1; s <= 5; s++) {
      const a = Math.PI * s / 5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      targetCtx.lineTo(
        curve[last].x + (nx[last] * ca + tx[last] * sa) * rEnd,
        curve[last].y + (ny[last] * ca + ty[last] * sa) * rEnd
      );
    }

    // Sağ kenar geri
    for (let i = count - 2; i >= 0; i--) {
      targetCtx.lineTo(curve[i].x - nx[i] * radii[i], curve[i].y - ny[i] * radii[i]);
    }

    // Başlangıç yarım dairesi (4 ara nokta)
    const rStart = radii[0];
    for (let s = 1; s < 5; s++) {
      const a = Math.PI + Math.PI * s / 5;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      targetCtx.lineTo(
        curve[0].x + (nx[0] * ca + tx[0] * sa) * rStart,
        curve[0].y + (ny[0] * ca + ty[0] * sa) * rStart
      );
    }

    targetCtx.closePath();
    targetCtx.fill('nonzero');
    targetCtx.restore();
  }

  function drawHighlighterStroke(targetCtx, raw, color, baseWidth, smoothing, isCommit) {
    if (!raw || raw.length === 0) return;

    const cfg = SMOOTHING_PRESETS[smoothing] || SMOOTHING_PRESETS.balanced;
    const width = baseWidth * 4;
    const totalLen = computeSamplesLength(raw);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    targetCtx.save();
    if (isCommit && isLight) {
      targetCtx.globalCompositeOperation = 'multiply';
      targetCtx.globalAlpha = 0.40;
    } else if (isCommit) {
      targetCtx.globalCompositeOperation = 'source-over';
      targetCtx.globalAlpha = 0.32;
    } else {
      targetCtx.globalCompositeOperation = 'source-over';
      targetCtx.globalAlpha = 0.34;
    }

    targetCtx.strokeStyle = color;
    targetCtx.lineWidth = width;
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';
    targetCtx.beginPath();

    if (raw.length === 1 || totalLen < 1.5) {
      targetCtx.moveTo(raw[0].x, raw[0].y);
      targetCtx.lineTo(raw[0].x + 0.1, raw[0].y);
    } else {
      const relaxed = relaxSamples(raw, cfg.relaxPasses);
      const curve = resampleCatmullRom(relaxed, 2.5);
      targetCtx.moveTo(curve[0].x, curve[0].y);
      for (let i = 1; i < curve.length; i++) {
        targetCtx.lineTo(curve[i].x, curve[i].y);
      }
    }

    targetCtx.stroke();
    targetCtx.restore();
  }

  // Seç / Taşı / Boyutlandır Durumu
  let selState = {
    active: false,
    phase: 'idle', // 'idle' | 'selecting' | 'moving' | 'resizing'
    handle: null,
    x: 0,
    y: 0,
    w: 0,
    h: 0,
    origW: 0,
    origH: 0,
    offCanvas: null,
    dragStartX: 0,
    dragStartY: 0,
    boxStartX: 0,
    boxStartY: 0,
    boxStartW: 0,
    boxStartH: 0
  };

  // Çoklu Sayfa Sistemi
  let pages = [
    { mainData: null, bgData: null, undoStack: [], redoStack: [] }
  ];
  let currentPageIndex = 0;

  // Lazer İşaretçi Parçacıkları
  let laserPoints = [];
  let laserAnimId = null;

  // Toast Zamanlayıcı
  let toastTimer = null;

  // =========================================================================
  // 1. TUVAL BOYUTLANDIRMA & HIGH-DPI DESTEĞİ
  // =========================================================================

  function cloneCanvasPixels(sourceCanvas) {
    const off = document.createElement('canvas');
    off.width = sourceCanvas.width;
    off.height = sourceCanvas.height;
    const offCtx = off.getContext('2d');
    offCtx.drawImage(sourceCanvas, 0, 0);
    return off;
  }

  function resizeAllCanvases() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvasHolder.clientWidth;
    const h = canvasHolder.clientHeight;

    if (w <= 0 || h <= 0) return;

    // Geçici olarak mevcut çizim içeriğini hızlı offscreen kopyayla kaydet
    const prevMain = mainCanvas.width > 0 && mainCanvas.height > 0 ? cloneCanvasPixels(mainCanvas) : null;
    const prevBg = bgCanvas.width > 0 && bgCanvas.height > 0 ? cloneCanvasPixels(bgCanvas) : null;

    [bgCanvas, mainCanvas, tempCanvas, laserCanvas].forEach(c => {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.width = w + 'px';
      c.style.height = h + 'px';
      const cCtx = c.getContext('2d');
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });

    // Kayıtlı çizimi yeniden ölçeklendirerek çiz
    if (prevMain) {
      ctx.drawImage(prevMain, 0, 0, w, h);
    }
    if (prevBg) {
      bgCtx.drawImage(prevBg, 0, 0, w, h);
    }
  }

  window.addEventListener('resize', () => {
    resizeAllCanvases();
    // Sürüklenmiş toolbar varsa ekran dışına taşmasını engelle
    if (floatingToolbar.style.left && floatingToolbar.style.left !== '50%') {
      const curLeft = parseFloat(floatingToolbar.style.left) || 10;
      const curTop = parseFloat(floatingToolbar.style.top) || 10;
      const maxX = Math.max(8, window.innerWidth - floatingToolbar.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - floatingToolbar.offsetHeight - 8);
      floatingToolbar.style.left = Math.max(8, Math.min(maxX, curLeft)) + 'px';
      floatingToolbar.style.top = Math.max(8, Math.min(maxY, curTop)) + 'px';
    }
  });

  // =========================================================================
  // 2. GEÇMİŞ (UNDO / REDO) YÖNETİMİ — SIFIR GECİKMELİ OFFSCREEN SNAPSHOT
  // =========================================================================

  function captureCanvasSnapshot() {
    return cloneCanvasPixels(mainCanvas);
  }

  function saveState() {
    const page = pages[currentPageIndex];
    page.undoStack.push(captureCanvasSnapshot());
    if (page.undoStack.length > 30) page.undoStack.shift();
    // Yeni bir hareket yapıldığında redo sıfırlanır
    page.redoStack = [];
    updateUndoRedoButtons();
  }

  function handleUndo() {
    const page = pages[currentPageIndex];
    if (page.undoStack.length === 0) return;

    // Mevcut durumu redo yığınına at
    page.redoStack.push(captureCanvasSnapshot());
    const prevData = page.undoStack.pop();

    restoreCanvasData(prevData);
    updateUndoRedoButtons();
  }

  function handleRedo() {
    const page = pages[currentPageIndex];
    if (page.redoStack.length === 0) return;

    // Mevcut durumu undo yığınına at
    page.undoStack.push(captureCanvasSnapshot());
    const nextData = page.redoStack.pop();

    restoreCanvasData(nextData);
    updateUndoRedoButtons();
  }

  function restoreCanvasData(entry) {
    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;

    ctx.clearRect(0, 0, w, h);
    if (!entry) return;

    if (typeof entry !== 'string') {
      // Hızlı ve titreşimsiz senkron canvas geri yükleme
      ctx.drawImage(entry, 0, 0, w, h);
      return;
    }

    // Eski JSON yedekleri için DataURL desteği
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, w, h);
    };
    img.src = entry;
  }

  function updateUndoRedoButtons() {
    const page = pages[currentPageIndex];
    undoBtn.disabled = page.undoStack.length === 0;
    redoBtn.disabled = page.redoStack.length === 0;
  }

  undoBtn.addEventListener('click', handleUndo);
  redoBtn.addEventListener('click', handleRedo);

  // Tahtayı Temizle
  clearBoardBtn.addEventListener('click', () => {
    saveState();
    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    ctx.clearRect(0, 0, w, h);
    bgCtx.clearRect(0, 0, w, h);

    showToast('🗑️ Tahta temizlendi', '↩️ Geri Al', () => {
      handleUndo();
    });
  });

  // =========================================================================
  // 3. KOORDİNAT HESAPLAMA & POINTER EVENTS (HIGH-FREQ, PALM REJECTION, STYLUS)
  // =========================================================================

  function getCoords(e) {
    const rect = mainCanvas.getBoundingClientRect();
    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;
    return [clientX - rect.left, clientY - rect.top];
  }

  function getCoalescedPointerEvents(e) {
    if (typeof e.getCoalescedEvents === 'function') {
      const list = e.getCoalescedEvents();
      if (list && list.length > 0) return list;
    }
    return [e];
  }

  function isInvertedPenEvent(e) {
    return e.pointerType === 'pen' && (((e.buttons & 32) !== 0) || e.button === 5);
  }

  function readEventPressure(e) {
    if (e.pointerType === 'pen' && typeof e.pressure === 'number' && e.pressure > 0 && e.pressure < 1) {
      return clampNumber(e.pressure, 0.02, 1);
    }
    return 0.5;
  }

  function updateEraserCursorAt(x, y, show) {
    if (!show) {
      eraserCursor.style.display = 'none';
      return;
    }
    eraserCursor.style.display = 'block';
    eraserCursor.style.left = x + 'px';
    eraserCursor.style.top = y + 'px';
    const r = currentSize * 6;
    eraserCursor.style.width = r + 'px';
    eraserCursor.style.height = r + 'px';
  }

  function beginInkStroke(x, y, pressure, timeSec, pointerType) {
    strokeFilter.setLevel(smoothingLevel);
    strokeFilter.reset();
    strokeFilter.filter(x, y, timeSec);

    activeSamples = [{ x, y, p: pressure, t: timeSec }];
    activeHasVariablePressure =
      currentTool === 'pen' &&
      pointerType === 'pen' &&
      pressure > 0 &&
      pressure < 1 &&
      Math.abs(pressure - 0.5) > 0.02;
    lastSampleTime = timeSec;
  }

  function appendInkSample(x, y, pressure, timeSec, pointerType) {
    if (!activeSamples) return;
    if (timeSec <= lastSampleTime) timeSec = lastSampleTime + 0.001;
    lastSampleTime = timeSec;

    if (currentTool === 'pen' && pointerType === 'pen' && pressure > 0 && pressure < 1 && Math.abs(pressure - 0.5) > 0.02) {
      activeHasVariablePressure = true;
    }

    const filtered = strokeFilter.filter(x, y, timeSec);
    const last = activeSamples[activeSamples.length - 1];
    const dx = filtered.x - last.x;
    const dy = filtered.y - last.y;
    if (dx * dx + dy * dy >= 0.75 * 0.75) {
      activeSamples.push({ x: filtered.x, y: filtered.y, p: pressure, t: timeSec });
    }
  }

  function renderActiveInkPreview() {
    if (!activeSamples || activeSamples.length === 0) return;
    clearTempLayer();
    if (currentTool === 'highlighter') {
      drawHighlighterStroke(tempCtx, activeSamples, currentColor, currentSize, smoothingLevel, false);
    } else {
      drawPenRibbon(tempCtx, activeSamples, currentColor, currentSize, smoothingLevel, activeHasVariablePressure);
    }
  }

  function commitActiveInkStroke() {
    if (!activeSamples || activeSamples.length === 0) {
      activeSamples = null;
      clearTempLayer();
      return;
    }

    const samples = activeSamples;
    const hasPressure = activeHasVariablePressure;
    activeSamples = null;
    activeHasVariablePressure = false;

    if (currentTool === 'pen') {
      trimLiftOffHook(samples);
    }

    saveState();
    clearTempLayer();
    if (currentTool === 'highlighter') {
      drawHighlighterStroke(ctx, samples, currentColor, currentSize, smoothingLevel, true);
    } else {
      drawPenRibbon(ctx, samples, currentColor, currentSize, smoothingLevel, hasPressure);
    }
  }

  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const nowMs = performance.now();
    if (e.pointerType === 'pen') {
      lastPenTime = nowMs;
    } else if (e.pointerType === 'touch') {
      // Avuç içi koruması (Palm rejection)
      if (nowMs - lastPenTime < 650) return;
      if ((e.width && e.width > 34) || (e.height && e.height > 34)) return;
      if (activePointerId !== null) return;
    }

    // Başka bir pointer zaten çizim yapıyorsa ikincil dokunuşu yok say
    if (activePointerId !== null && activePointerId !== e.pointerId) return;

    closeAllPopovers();
    const [x, y] = getCoords(e);

    if (currentTool === 'text') {
      openTextEditor(x, y);
      return;
    }

    if (currentTool === 'select') {
      if (selState.active) {
        commitSelection();
      }
      activePointerId = e.pointerId;
      isDrawing = true;
      selState.phase = 'selecting';
      startX = x;
      startY = y;
      lastX = x;
      lastY = y;
      try { mainCanvas.setPointerCapture(e.pointerId); } catch (_) { }
      return;
    }

    activePointerId = e.pointerId;
    isDrawing = true;
    activeInvertedErase = isInvertedPenEvent(e);
    eraseUndoRecorded = false;
    startX = x;
    startY = y;
    lastX = x;
    lastY = y;

    try { mainCanvas.setPointerCapture(e.pointerId); } catch (_) { }
    if (e.cancelable) e.preventDefault();

    if (activeInvertedErase || currentTool === 'eraser') {
      updateEraserCursorAt(x, y, true);
      saveState();
      eraseUndoRecorded = true;
      eraseSegment(x, y, x, y);
      return;
    }

    if (currentTool === 'pen' || currentTool === 'highlighter') {
      const pressure = currentTool === 'highlighter' ? 0.5 : readEventPressure(e);
      beginInkStroke(x, y, pressure, nowMs / 1000, e.pointerType);
      renderActiveInkPreview();
    } else if (currentTool === 'shape') {
      drawShapePreview(x, y, x, y, e.shiftKey);
    } else if (currentTool === 'laser') {
      addLaserPoint(x, y);
    }
  }

  function onPointerMove(e) {
    const nowMs = performance.now();
    if (e.pointerType === 'pen') {
      lastPenTime = nowMs;
    }

    const [hx, hy] = getCoords(e);
    const showEraserRing = currentTool === 'eraser' || isInvertedPenEvent(e) || activeInvertedErase;
    updateEraserCursorAt(hx, hy, showEraserRing);

    if (!isDrawing || (activePointerId !== null && e.pointerId !== activePointerId)) return;
    if (e.cancelable) e.preventDefault();

    if (currentTool === 'select' && selState.phase === 'selecting') {
      drawSelectionMarquee(startX, startY, hx, hy);
      lastX = hx;
      lastY = hy;
      return;
    }

    const events = getCoalescedPointerEvents(e);

    if (activeInvertedErase || currentTool === 'eraser') {
      if (!eraseUndoRecorded) {
        saveState();
        eraseUndoRecorded = true;
      }
      for (let i = 0; i < events.length; i++) {
        const [ex, ey] = getCoords(events[i]);
        eraseSegment(lastX, lastY, ex, ey);
        lastX = ex;
        lastY = ey;
      }
      updateEraserCursorAt(lastX, lastY, true);
      return;
    }

    if (currentTool === 'pen' || currentTool === 'highlighter') {
      const nowSec = nowMs / 1000;
      const prevSec = lastSampleTime;
      const endSec = nowSec > prevSec ? nowSec : prevSec + events.length * (1 / 240);
      const stepSec = (endSec - prevSec) / events.length;

      for (let i = 0; i < events.length; i++) {
        const ev = events[i];
        const [ex, ey] = getCoords(ev);
        const pressure = currentTool === 'highlighter' ? 0.5 : readEventPressure(ev);
        const sampleSec = prevSec + stepSec * (i + 1);
        appendInkSample(ex, ey, pressure, sampleSec, e.pointerType);
        lastX = ex;
        lastY = ey;
      }
      renderActiveInkPreview();
    } else if (currentTool === 'shape') {
      drawShapePreview(startX, startY, hx, hy, e.shiftKey);
      lastX = hx;
      lastY = hy;
    } else if (currentTool === 'laser') {
      for (let i = 0; i < events.length; i++) {
        const [ex, ey] = getCoords(events[i]);
        addLaserPoint(ex, ey);
        lastX = ex;
        lastY = ey;
      }
    }
  }

  function finishActivePointer(e, commitStroke) {
    if (!isDrawing) return;
    if (e && activePointerId !== null && e.pointerId !== activePointerId) return;

    const pointerToRelease = activePointerId;
    isDrawing = false;
    activePointerId = null;

    if (pointerToRelease !== null) {
      try {
        if (mainCanvas.hasPointerCapture && mainCanvas.hasPointerCapture(pointerToRelease)) {
          mainCanvas.releasePointerCapture(pointerToRelease);
        }
      } catch (_) { }
    }

    if (currentTool === 'select' && selState.phase === 'selecting') {
      selState.phase = 'idle';
      if (commitStroke) finalizeSelectionMarquee(startX, startY, lastX, lastY);
      else clearTempLayer();
      activeInvertedErase = false;
      eraseUndoRecorded = false;
      return;
    }

    if (activeInvertedErase || currentTool === 'eraser') {
      activeInvertedErase = false;
      eraseUndoRecorded = false;
      if (currentTool !== 'eraser') {
        eraserCursor.style.display = 'none';
      }
      return;
    }

    if (currentTool === 'pen' || currentTool === 'highlighter') {
      if (commitStroke) {
        commitActiveInkStroke();
      } else {
        activeSamples = null;
        activeHasVariablePressure = false;
        clearTempLayer();
      }
      return;
    }

    if (currentTool === 'shape') {
      if (commitStroke) {
        saveState();
        commitShapeToMain();
      } else {
        clearTempLayer();
      }
    }
  }

  function onPointerUp(e) {
    finishActivePointer(e, true);
  }

  function onPointerCancel(e) {
    // Dokunuş kesilirse yarım çizimi kaybetmeden tamamla
    finishActivePointer(e, true);
  }

  function onLostPointerCapture(e) {
    if (isDrawing && activePointerId === e.pointerId) {
      finishActivePointer(e, true);
    }
  }

  // =========================================================================
  // 3B. SEÇ / TAŞI / KÜÇÜLT-BÜYÜT (SELECT & TRANSFORM) MOTORU
  // =========================================================================

  function clearTempLayer() {
    const dpr = window.devicePixelRatio || 1;
    tempCtx.clearRect(0, 0, tempCanvas.width / dpr, tempCanvas.height / dpr);
  }

  function drawSelectionMarquee(x1, y1, x2, y2) {
    clearTempLayer();
    const rx = Math.min(x1, x2);
    const ry = Math.min(y1, y2);
    const rw = Math.abs(x2 - x1);
    const rh = Math.abs(y2 - y1);

    tempCtx.save();
    tempCtx.strokeStyle = '#38bdf8';
    tempCtx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    tempCtx.lineWidth = 2;
    tempCtx.setLineDash([6, 4]);
    tempCtx.fillRect(rx, ry, rw, rh);
    tempCtx.strokeRect(rx, ry, rw, rh);
    tempCtx.restore();
  }

  function finalizeSelectionMarquee(x1, y1, x2, y2) {
    clearTempLayer();
    const rx = Math.round(Math.min(x1, x2));
    const ry = Math.round(Math.min(y1, y2));
    const rw = Math.round(Math.abs(x2 - x1));
    const rh = Math.round(Math.abs(y2 - y1));

    if (rw < 12 || rh < 12) return;

    const dpr = window.devicePixelRatio || 1;
    const srcX = Math.max(0, Math.round(rx * dpr));
    const srcY = Math.max(0, Math.round(ry * dpr));
    const srcW = Math.min(mainCanvas.width - srcX, Math.round(rw * dpr));
    const srcH = Math.min(mainCanvas.height - srcY, Math.round(rh * dpr));
    if (srcW <= 0 || srcH <= 0) return;

    // Geri alınabilir durum kaydet
    saveState();

    // Seçili alanı yüksek çözünürlüklü offscreen canvas'a kopyala
    const off = document.createElement('canvas');
    off.width = srcW;
    off.height = srcH;
    const offCtx = off.getContext('2d');
    offCtx.drawImage(mainCanvas, srcX, srcY, srcW, srcH, 0, 0, srcW, srcH);

    // Ana tuvaldeki seçili alanı temizle
    ctx.clearRect(rx, ry, rw, rh);

    selState.active = true;
    selState.x = rx;
    selState.y = ry;
    selState.w = rw;
    selState.h = rh;
    selState.origW = rw;
    selState.origH = rh;
    selState.offCanvas = off;

    renderActiveSelection();
    showToast('✂️ Alan seçildi! Sürükleyerek taşıyabilir, köşelerden küçültüp büyütebilirsiniz.');
  }

  function renderActiveSelection() {
    if (!selState.active || !selState.offCanvas) return;
    clearTempLayer();
    tempCtx.save();
    tempCtx.imageSmoothingEnabled = true;
    tempCtx.imageSmoothingQuality = 'high';
    tempCtx.drawImage(selState.offCanvas, selState.x, selState.y, selState.w, selState.h);
    tempCtx.restore();

    selectionOverlay.style.display = 'block';
    selectionOverlay.style.left = selState.x + 'px';
    selectionOverlay.style.top = selState.y + 'px';
    selectionOverlay.style.width = selState.w + 'px';
    selectionOverlay.style.height = selState.h + 'px';
    selectionOverlay.classList.toggle('bar-below', selState.y < 52);
  }

  function commitSelection() {
    if (!selState.active || !selState.offCanvas) return;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(selState.offCanvas, selState.x, selState.y, selState.w, selState.h);
    ctx.restore();

    clearSelectionState();
  }

  function deleteSelection() {
    if (!selState.active) return;
    clearSelectionState();
    showToast('🗑️ Seçili alan silindi');
  }

  function clearSelectionState() {
    selState.active = false;
    selState.phase = 'idle';
    selState.handle = null;
    selState.offCanvas = null;
    selectionOverlay.style.display = 'none';
    clearTempLayer();
  }

  function scaleSelectionBy(factor) {
    if (!selState.active) return;
    const minSize = 24;
    const newW = Math.max(minSize, Math.round(selState.w * factor));
    const newH = Math.max(minSize, Math.round(selState.h * factor));
    const cx = selState.x + selState.w / 2;
    const cy = selState.y + selState.h / 2;
    selState.w = newW;
    selState.h = newH;
    selState.x = Math.round(cx - newW / 2);
    selState.y = Math.round(cy - newH / 2);
    renderActiveSelection();
  }

  // Seçim Overlay Etkileşimleri (Taşıma & Köşelerden Boyutlandırma)
  function onSelectionPointerDown(e) {
    if (!selState.active) return;
    if (e.target.closest('.sel-mini-bar')) return;
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();

    const [px, py] = getCoords(e);
    const handleEl = e.target.closest('.sel-handle');
    if (handleEl) {
      selState.phase = 'resizing';
      selState.handle = handleEl.dataset.handle;
    } else {
      selState.phase = 'moving';
      selState.handle = null;
    }
    selState.dragStartX = px;
    selState.dragStartY = py;
    selState.boxStartX = selState.x;
    selState.boxStartY = selState.y;
    selState.boxStartW = selState.w;
    selState.boxStartH = selState.h;
  }

  function onSelectionPointerMove(e) {
    if (!selState.active || (selState.phase !== 'moving' && selState.phase !== 'resizing')) return;
    if (e.cancelable) e.preventDefault();

    const [px, py] = getCoords(e);
    const dx = px - selState.dragStartX;
    const dy = py - selState.dragStartY;

    if (selState.phase === 'moving') {
      selState.x = Math.round(selState.boxStartX + dx);
      selState.y = Math.round(selState.boxStartY + dy);
    } else if (selState.phase === 'resizing') {
      const minSize = 24;
      const ratio = selState.boxStartW / Math.max(1, selState.boxStartH);
      let newX = selState.boxStartX;
      let newY = selState.boxStartY;
      let newW = selState.boxStartW;
      let newH = selState.boxStartH;
      const h = selState.handle;

      if (h === 'se') {
        newW = Math.max(minSize, selState.boxStartW + dx);
        newH = e.shiftKey ? Math.max(minSize, selState.boxStartH + dy) : Math.max(minSize, newW / ratio);
      } else if (h === 'sw') {
        newW = Math.max(minSize, selState.boxStartW - dx);
        newH = e.shiftKey ? Math.max(minSize, selState.boxStartH + dy) : Math.max(minSize, newW / ratio);
        newX = selState.boxStartX + (selState.boxStartW - newW);
      } else if (h === 'ne') {
        newW = Math.max(minSize, selState.boxStartW + dx);
        newH = e.shiftKey ? Math.max(minSize, selState.boxStartH - dy) : Math.max(minSize, newW / ratio);
        newY = selState.boxStartY + (selState.boxStartH - newH);
      } else if (h === 'nw') {
        newW = Math.max(minSize, selState.boxStartW - dx);
        newH = e.shiftKey ? Math.max(minSize, selState.boxStartH - dy) : Math.max(minSize, newW / ratio);
        newX = selState.boxStartX + (selState.boxStartW - newW);
        newY = selState.boxStartY + (selState.boxStartH - newH);
      }

      selState.x = Math.round(newX);
      selState.y = Math.round(newY);
      selState.w = Math.round(newW);
      selState.h = Math.round(newH);
    }

    renderActiveSelection();
  }

  function onSelectionPointerUp() {
    if (selState.phase === 'moving' || selState.phase === 'resizing') {
      selState.phase = 'idle';
      selState.handle = null;
    }
  }

  if (selectionOverlay) {
    selectionOverlay.addEventListener('mousedown', onSelectionPointerDown);
    selectionOverlay.addEventListener('touchstart', onSelectionPointerDown, { passive: false });
    window.addEventListener('mousemove', onSelectionPointerMove);
    window.addEventListener('touchmove', onSelectionPointerMove, { passive: false });
    window.addEventListener('mouseup', onSelectionPointerUp);
    window.addEventListener('touchend', onSelectionPointerUp);
  }
  if (selShrinkBtn) selShrinkBtn.addEventListener('click', (e) => { e.stopPropagation(); scaleSelectionBy(0.8); });
  if (selGrowBtn) selGrowBtn.addEventListener('click', (e) => { e.stopPropagation(); scaleSelectionBy(1.25); });
  if (selCommitBtn) selCommitBtn.addEventListener('click', (e) => { e.stopPropagation(); commitSelection(); showToast('✓ Seçili alan yerleştirildi'); });
  if (selDeleteBtn) selDeleteBtn.addEventListener('click', (e) => { e.stopPropagation(); deleteSelection(); });

  // Event Listeners for Drawing (Unified Pointer Events: Pen + Touch + Mouse)
  mainCanvas.addEventListener('pointerdown', onPointerDown);
  mainCanvas.addEventListener('pointermove', onPointerMove);
  mainCanvas.addEventListener('pointerup', onPointerUp);
  mainCanvas.addEventListener('pointercancel', onPointerCancel);
  mainCanvas.addEventListener('lostpointercapture', onLostPointerCapture);

  // Silgi tuvalden çıkarsa imleci gizle
  canvasHolder.addEventListener('pointerleave', () => {
    eraserCursor.style.display = 'none';
  });

  // =========================================================================
  // 4. SİLGİ FONKSİYONU (SERBEST ÇİZİM YUKARIDAKİ MÜREKKEP MOTORUNDA)
  // =========================================================================

  function eraseSegment(x1, y1, x2, y2) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = currentSize * 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================================
  // 5. GEOMETRİK ŞEKİL ÇİZİMLERİ (CANLI ÖNİZLEME)
  // =========================================================================

  function drawShapePreview(x1, y1, x2, y2, isShift) {
    const dpr = window.devicePixelRatio || 1;
    tempCtx.clearRect(0, 0, tempCanvas.width / dpr, tempCanvas.height / dpr);

    // Shift basılı ise açıları kilitle (0°, 45°, 90°) veya 1:1 kare/çember yap
    let finalX2 = x2;
    let finalY2 = y2;

    if (isShift) {
      if (currentShape === 'rect' || currentShape === 'circle') {
        const side = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
        finalX2 = x1 + (x2 >= x1 ? side : -side);
        finalY2 = y1 + (y2 >= y1 ? side : -side);
      } else if (currentShape === 'line' || currentShape === 'arrow' || currentShape === 'doubleArrow') {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const angle = Math.atan2(dy, dx);
        const dist = Math.hypot(dx, dy);
        // En yakın 45 derece katına yuvarla
        const snappedAngle = Math.round(angle / (Math.PI / 4)) * (Math.PI / 4);
        finalX2 = x1 + Math.cos(snappedAngle) * dist;
        finalY2 = y1 + Math.sin(snappedAngle) * dist;
      }
    }

    renderShapeOnContext(tempCtx, currentShape, x1, y1, finalX2, finalY2);
  }

  function commitShapeToMain() {
    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;

    // tempCanvas içeriğini mainCanvas'a aktar
    ctx.drawImage(tempCanvas, 0, 0, w, h);
    tempCtx.clearRect(0, 0, w, h);
  }

  function renderShapeOnContext(targetCtx, shape, x1, y1, x2, y2) {
    targetCtx.save();
    targetCtx.strokeStyle = currentColor;
    targetCtx.lineWidth = currentSize;
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';
    targetCtx.fillStyle = currentColor + '28'; // Yarı saydam dolgu

    if (shape === 'line') {
      targetCtx.beginPath();
      targetCtx.moveTo(x1, y1);
      targetCtx.lineTo(x2, y2);
      targetCtx.stroke();
    } else if (shape === 'arrow') {
      drawArrow(targetCtx, x1, y1, x2, y2, false);
    } else if (shape === 'doubleArrow') {
      drawArrow(targetCtx, x1, y1, x2, y2, true);
    } else if (shape === 'rect') {
      const rx = Math.min(x1, x2);
      const ry = Math.min(y1, y2);
      const rw = Math.abs(x2 - x1);
      const rh = Math.abs(y2 - y1);
      targetCtx.beginPath();
      targetCtx.rect(rx, ry, rw, rh);
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
    } else if (shape === 'circle') {
      const rx = (x1 + x2) / 2;
      const ry = (y1 + y2) / 2;
      const radiusX = Math.abs(x2 - x1) / 2;
      const radiusY = Math.abs(y2 - y1) / 2;
      targetCtx.beginPath();
      targetCtx.ellipse(rx, ry, radiusX, radiusY, 0, 0, 2 * Math.PI);
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
    } else if (shape === 'triangle') {
      targetCtx.beginPath();
      targetCtx.moveTo((x1 + x2) / 2, y1);
      targetCtx.lineTo(x2, y2);
      targetCtx.lineTo(x1, y2);
      targetCtx.closePath();
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
    } else if (shape === 'rightTriangle') {
      targetCtx.beginPath();
      targetCtx.moveTo(x1, y1);
      targetCtx.lineTo(x1, y2);
      targetCtx.lineTo(x2, y2);
      targetCtx.closePath();
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();

      // Dik açı işareti
      const sqSize = Math.min(16, Math.abs(x2 - x1) * 0.3, Math.abs(y2 - y1) * 0.3);
      const dirX = x2 >= x1 ? 1 : -1;
      const dirY = y1 <= y2 ? -1 : 1;
      targetCtx.beginPath();
      targetCtx.moveTo(x1 + sqSize * dirX, y2);
      targetCtx.lineTo(x1 + sqSize * dirX, y2 + sqSize * dirY);
      targetCtx.lineTo(x1, y2 + sqSize * dirY);
      targetCtx.stroke();
      // Nokta
      targetCtx.beginPath();
      targetCtx.arc(x1 + (sqSize / 2) * dirX, y2 + (sqSize / 2) * dirY, 1.5, 0, 2 * Math.PI);
      targetCtx.fill();
    }

    targetCtx.restore();
  }

  function drawArrow(targetCtx, fromX, fromY, toX, toY, isDouble) {
    const headLength = Math.max(14, currentSize * 3);
    const angle = Math.atan2(toY - fromY, toX - fromX);

    targetCtx.beginPath();
    targetCtx.moveTo(fromX, fromY);
    targetCtx.lineTo(toX, toY);
    targetCtx.stroke();

    // Varış oku
    targetCtx.beginPath();
    targetCtx.moveTo(toX, toY);
    targetCtx.lineTo(toX - headLength * Math.cos(angle - Math.PI / 6), toY - headLength * Math.sin(angle - Math.PI / 6));
    targetCtx.lineTo(toX - headLength * Math.cos(angle + Math.PI / 6), toY - headLength * Math.sin(angle + Math.PI / 6));
    targetCtx.closePath();
    targetCtx.fillStyle = currentColor;
    targetCtx.fill();

    // Çift taraflı ok için başlangıç oku
    if (isDouble) {
      targetCtx.beginPath();
      targetCtx.moveTo(fromX, fromY);
      targetCtx.lineTo(fromX + headLength * Math.cos(angle - Math.PI / 6), fromY + headLength * Math.sin(angle - Math.PI / 6));
      targetCtx.lineTo(fromX + headLength * Math.cos(angle + Math.PI / 6), fromY + headLength * Math.sin(angle + Math.PI / 6));
      targetCtx.closePath();
      targetCtx.fill();
    }
  }

  // =========================================================================
  // 6. LAZER İŞARETÇİ (SUNUM PARÇACIKLARI)
  // =========================================================================

  function addLaserPoint(x, y) {
    laserPoints.push({ x, y, time: Date.now() });
    if (!laserAnimId) {
      laserAnimId = requestAnimationFrame(renderLaserTrace);
    }
  }

  function renderLaserTrace() {
    const dpr = window.devicePixelRatio || 1;
    const w = laserCanvas.width / dpr;
    const h = laserCanvas.height / dpr;
    laserCtx.clearRect(0, 0, w, h);

    const now = Date.now();
    const maxAge = 1100; // 1.1 saniye süresince söner
    laserPoints = laserPoints.filter(p => now - p.time < maxAge);

    if (laserPoints.length > 1) {
      for (let i = 1; i < laserPoints.length; i++) {
        const p1 = laserPoints[i - 1];
        const p2 = laserPoints[i];
        const age = now - p2.time;
        const alpha = Math.max(0, 1 - age / maxAge);

        laserCtx.save();
        laserCtx.beginPath();
        laserCtx.moveTo(p1.x, p1.y);
        laserCtx.lineTo(p2.x, p2.y);
        laserCtx.strokeStyle = `rgba(244, 63, 94, ${alpha})`;
        laserCtx.lineWidth = 6 * alpha;
        laserCtx.lineCap = 'round';
        laserCtx.shadowColor = '#f43f5e';
        laserCtx.shadowBlur = 12;
        laserCtx.stroke();
        laserCtx.restore();
      }
    }

    if (laserPoints.length > 0) {
      laserAnimId = requestAnimationFrame(renderLaserTrace);
    } else {
      laserAnimId = null;
    }
  }

  // =========================================================================
  // 7. METİN EKLEME ARACI (TEXT TOOL)
  // =========================================================================

  function openTextEditor(x, y) {
    textInsertPos = { x, y };
    textEditorContainer.style.left = Math.min(x, window.innerWidth - 280) + 'px';
    textEditorContainer.style.top = Math.min(y, window.innerHeight - 150) + 'px';
    textEditorContainer.style.display = 'flex';
    textEditorInput.value = '';
    textEditorInput.focus();
  }

  function commitText() {
    const text = textEditorInput.value.trim();
    if (text) {
      saveState();
      ctx.save();
      ctx.font = `600 ${Math.max(16, currentSize * 5)}px 'Plus Jakarta Sans', sans-serif`;
      ctx.fillStyle = currentColor;
      ctx.textBaseline = 'top';

      const lines = text.split('\n');
      const lineHeight = Math.max(22, currentSize * 6);
      lines.forEach((line, idx) => {
        ctx.fillText(line, textInsertPos.x, textInsertPos.y + idx * lineHeight);
      });
      ctx.restore();
    }
    closeTextEditor();
  }

  function closeTextEditor() {
    textEditorContainer.style.display = 'none';
    textEditorInput.value = '';
  }

  textEditorConfirmBtn.addEventListener('click', commitText);
  textEditorCancelBtn.addEventListener('click', closeTextEditor);

  textEditorInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      commitText();
    } else if (e.key === 'Escape') {
      closeTextEditor();
    }
  });

  // =========================================================================
  // 8. MATEMATİK ŞABLONLARI & DAMGALAR
  // =========================================================================

  // 1. Koordinat Sistemi (Kartezyen X-Y Düzlemi)
  stampAxesBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();

    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    const originX = w / 2;
    const originY = h / 2;
    const unit = 40;

    ctx.save();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;

    // X Ekseni
    ctx.beginPath();
    ctx.moveTo(60, originY);
    ctx.lineTo(w - 60, originY);
    ctx.stroke();

    // X Oku
    ctx.beginPath();
    ctx.moveTo(w - 70, originY - 7);
    ctx.lineTo(w - 60, originY);
    ctx.lineTo(w - 70, originY + 7);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();

    // Y Ekseni
    ctx.beginPath();
    ctx.moveTo(originX, h - 60);
    ctx.lineTo(originX, 60);
    ctx.stroke();

    // Y Oku
    ctx.beginPath();
    ctx.moveTo(originX - 7, 70);
    ctx.lineTo(originX, 60);
    ctx.lineTo(originX + 7, 70);
    ctx.fill();

    // Etiketler & Çentikler
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillStyle = '#94a3b8';
    ctx.textAlign = 'center';
    ctx.fillText('x', w - 50, originY + 18);
    ctx.fillText('y', originX + 16, 65);
    ctx.fillText('O', originX - 12, originY + 16);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1;

    for (let x = originX + unit; x < w - 80; x += unit) {
      ctx.beginPath();
      ctx.moveTo(x, originY - 4);
      ctx.lineTo(x, originY + 4);
      ctx.stroke();
      const val = Math.round((x - originX) / unit);
      ctx.fillText(val.toString(), x, originY + 18);
    }
    for (let x = originX - unit; x > 80; x -= unit) {
      ctx.beginPath();
      ctx.moveTo(x, originY - 4);
      ctx.lineTo(x, originY + 4);
      ctx.stroke();
      const val = Math.round((x - originX) / unit);
      ctx.fillText(val.toString(), x, originY + 18);
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let y = originY - unit; y > 80; y -= unit) {
      ctx.beginPath();
      ctx.moveTo(originX - 4, y);
      ctx.lineTo(originX + 4, y);
      ctx.stroke();
      const val = Math.round((originY - y) / unit);
      ctx.fillText(val.toString(), originX - 8, y);
    }
    for (let y = originY + unit; y < h - 80; y += unit) {
      ctx.beginPath();
      ctx.moveTo(originX - 4, y);
      ctx.lineTo(originX + 4, y);
      ctx.stroke();
      const val = Math.round((originY - y) / unit);
      ctx.fillText(val.toString(), originX - 8, y);
    }

    ctx.restore();
    showToast('📈 Koordinat düzlemi tahtaya eklendi');
  });

  // 2. Sayı Doğrusu
  stampNumberLineBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();

    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    const midY = h / 2;
    const midX = w / 2;
    const unit = 60;

    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;

    // Ana Doğru
    ctx.beginPath();
    ctx.moveTo(midX - 350, midY);
    ctx.lineTo(midX + 350, midY);
    ctx.stroke();

    // Sol Ok
    ctx.beginPath();
    ctx.moveTo(midX - 340, midY - 6);
    ctx.lineTo(midX - 350, midY);
    ctx.lineTo(midX - 340, midY + 6);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();

    // Sağ Ok
    ctx.beginPath();
    ctx.moveTo(midX + 340, midY - 6);
    ctx.lineTo(midX + 350, midY);
    ctx.lineTo(midX + 340, midY + 6);
    ctx.fill();

    // Çentikler ve Sayılar (-5 ... +5)
    ctx.font = '13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc';

    for (let i = -5; i <= 5; i++) {
      const cx = midX + i * unit;
      ctx.beginPath();
      ctx.moveTo(cx, midY - 6);
      ctx.lineTo(cx, midY + 6);
      ctx.stroke();
      ctx.fillText(i.toString(), cx, midY + 24);
    }

    ctx.restore();
    showToast('🔢 Sayı doğrusu tahtaya eklendi');
  });

  // 3. Birim Çember (Trigonometri)
  stampUnitCircleBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();

    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    const cx = w / 2;
    const cy = h / 2;
    const r = 160;

    ctx.save();

    // X-Y Eksenleri
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - r - 40, cy);
    ctx.lineTo(cx + r + 40, cy);
    ctx.moveTo(cx, cy + r + 40);
    ctx.lineTo(cx, cy - r - 40);
    ctx.stroke();

    // Çember
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.stroke();

    // Derece ve Radyan Çizgileri (30°, 45°, 60°)
    const angles = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330];
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
    ctx.setLineDash([4, 4]);

    angles.forEach(deg => {
      const rad = (deg * Math.PI) / 180;
      const px = cx + r * Math.cos(rad);
      const py = cy - r * Math.sin(rad);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
    });

    ctx.setLineDash([]);
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('(1, 0)', cx + r + 26, cy);
    ctx.fillText('(0, 1)', cx, cy - r - 16);
    ctx.fillText('(-1, 0)', cx - r - 26, cy);
    ctx.fillText('(0, -1)', cx, cy + r + 16);

    ctx.restore();
    showToast('⭕ Birim çember tahtaya eklendi');
  });

  // 4. İşaret İnceleme Tablosu
  stampSignTableBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();

    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    const startTableX = w / 2 - 250;
    const startTableY = h / 2 - 80;
    const tableWidth = 500;
    const rowHeight = 44;

    ctx.save();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;

    // Dış Çerçeve
    ctx.strokeRect(startTableX, startTableY, tableWidth, rowHeight * 2);

    // Yatay Ara Çizgi
    ctx.beginPath();
    ctx.moveTo(startTableX, startTableY + rowHeight);
    ctx.lineTo(startTableX + tableWidth, startTableY + rowHeight);
    ctx.stroke();

    // Dikey Sütun Çizgisi
    ctx.beginPath();
    ctx.moveTo(startTableX + 110, startTableY);
    ctx.lineTo(startTableX + 110, startTableY + rowHeight * 2);
    ctx.stroke();

    // Kök Sütunları
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(startTableX + 240, startTableY);
    ctx.lineTo(startTableX + 240, startTableY + rowHeight * 2);
    ctx.moveTo(startTableX + 370, startTableY);
    ctx.lineTo(startTableX + 370, startTableY + rowHeight * 2);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#34d399';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('x', startTableX + 55, startTableY + rowHeight / 2);
    ctx.fillText('f(x)', startTableX + 55, startTableY + rowHeight * 1.5);

    ctx.fillStyle = '#94a3b8';
    ctx.fillText('-∞', startTableX + 140, startTableY + rowHeight / 2);
    ctx.fillText('+∞', startTableX + 470, startTableY + rowHeight / 2);

    ctx.restore();
    showToast('▦ İşaret inceleme tablosu tahtaya eklendi');
  });

  // =========================================================================
  // 9. RESİM YÜKLEME & KOPYALA-YAPIŞTIR (CLIPBOARD)
  // =========================================================================

  function placeImageOnBoard(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('⚠️ Lütfen geçerli bir görsel dosyası seçin');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        saveState();
        const dpr = window.devicePixelRatio || 1;
        const canvasW = mainCanvas.width / dpr;
        const canvasH = mainCanvas.height / dpr;

        // Görseli tahta boyutuna orantıla (maksimum tahtanın %65'i)
        let maxW = canvasW * 0.65;
        let maxH = canvasH * 0.65;
        let scale = Math.min(maxW / img.width, maxH / img.height, 1);

        let drawW = img.width * scale;
        let drawH = img.height * scale;
        let posX = (canvasW - drawW) / 2;
        let posY = (canvasH - drawH) / 2;

        ctx.drawImage(img, posX, posY, drawW, drawH);
        showToast('🖼️ Görsel tahtaya yerleştirildi');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  imageUploadInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      placeImageOnBoard(e.target.files[0]);
    }
  });

  // Panodan Görsel Yapıştırma (Ctrl + V)
  window.addEventListener('paste', (e) => {
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let item of items) {
      if (item.type.indexOf('image') !== -1) {
        const file = item.getAsFile();
        placeImageOnBoard(file);
        break;
      }
    }
  });

  // Sürükle Bırak (Drag & Drop)
  window.addEventListener('dragover', (e) => {
    e.preventDefault();
    dragDropOverlay.classList.add('active');
  });
  window.addEventListener('dragleave', (e) => {
    if (e.relatedTarget === null) {
      dragDropOverlay.classList.remove('active');
    }
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDropOverlay.classList.remove('active');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      placeImageOnBoard(e.dataTransfer.files[0]);
    }
  });

  // =========================================================================
  // 10. ÇOKLU SAYFA SİSTEMİ (MULTI-PAGE)
  // =========================================================================

  function updatePageUI() {
    currentPageNum.textContent = currentPageIndex + 1;
    totalPagesNum.textContent = pages.length;
    prevPageBtn.disabled = currentPageIndex === 0;
    nextPageBtn.disabled = currentPageIndex === pages.length - 1;
    deletePageBtn.disabled = pages.length === 1;
    updateUndoRedoButtons();
  }

  function saveCurrentPageSnapshot() {
    pages[currentPageIndex].mainData = mainCanvas.toDataURL();
    pages[currentPageIndex].bgData = bgCanvas.toDataURL();
  }

  function loadPage(index) {
    if (index < 0 || index >= pages.length) return;
    if (selState.active) commitSelection();
    saveCurrentPageSnapshot();
    currentPageIndex = index;

    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;

    ctx.clearRect(0, 0, w, h);
    bgCtx.clearRect(0, 0, w, h);

    const page = pages[currentPageIndex];
    if (page.mainData) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, w, h);
      img.src = page.mainData;
    }
    if (page.bgData) {
      const bgImg = new Image();
      bgImg.onload = () => bgCtx.drawImage(bgImg, 0, 0, w, h);
      bgImg.src = page.bgData;
    }

    updatePageUI();
  }

  addPageBtn.addEventListener('click', () => {
    saveCurrentPageSnapshot();
    pages.push({
      mainData: null,
      bgData: null,
      undoStack: [],
      redoStack: []
    });
    loadPage(pages.length - 1);
    showToast(`📄 Sayfa ${pages.length} oluşturuldu`);
  });

  prevPageBtn.addEventListener('click', () => {
    if (currentPageIndex > 0) loadPage(currentPageIndex - 1);
  });

  nextPageBtn.addEventListener('click', () => {
    if (currentPageIndex < pages.length - 1) loadPage(currentPageIndex + 1);
  });

  deletePageBtn.addEventListener('click', () => {
    if (pages.length <= 1) return;
    pages.splice(currentPageIndex, 1);
    currentPageIndex = Math.min(currentPageIndex, pages.length - 1);
    loadPage(currentPageIndex);
    showToast('🗑️ Sayfa silindi');
  });

  // =========================================================================
  // 11. ARAÇ & RENK & KALINLIK SEÇİMLERİ
  // =========================================================================

  function updateCanvasCursorClass() {
    canvasHolder.classList.remove('cursor-pen', 'cursor-highlighter', 'cursor-eraser', 'cursor-text');
    if (currentTool === 'pen') {
      canvasHolder.classList.add('cursor-pen');
    } else if (currentTool === 'highlighter') {
      canvasHolder.classList.add('cursor-highlighter');
    } else if (currentTool === 'eraser') {
      canvasHolder.classList.add('cursor-eraser');
    } else if (currentTool === 'text') {
      canvasHolder.classList.add('cursor-text');
    }
  }

  function syncColorUI(colorHex) {
    const target = colorHex.toLowerCase();
    let matched = false;
    swatches.forEach(s => {
      const isMatch = s.dataset.color.toLowerCase() === target;
      s.classList.toggle('active', isMatch);
      if (isMatch) matched = true;
    });
    if (!matched && customColorPicker && /^#[0-9a-f]{6}$/i.test(colorHex)) {
      customColorPicker.value = colorHex;
    }
  }

  function syncSizeUI(sizeVal) {
    strokeButtons.forEach(b => {
      const btnSize = parseFloat(b.dataset.size);
      b.classList.toggle('active', Math.abs(btnSize - sizeVal) < 0.01);
    });
  }

  function updateSmoothingUI() {
    const cfg = SMOOTHING_PRESETS[smoothingLevel] || SMOOTHING_PRESETS.balanced;
    if (smoothingLabel) smoothingLabel.textContent = cfg.label;
    if (smoothingBtn) {
      smoothingBtn.title = `Yazı Yumuşatma: ${cfg.label} (${cfg.desc}) · Değiştirmek için Y`;
    }
  }

  function cycleSmoothing() {
    const idx = SMOOTHING_ORDER.indexOf(smoothingLevel);
    smoothingLevel = SMOOTHING_ORDER[(idx + 1) % SMOOTHING_ORDER.length];
    strokeFilter.setLevel(smoothingLevel);
    updateSmoothingUI();
    try {
      localStorage.setItem('cizim_tahtasi_smoothing', smoothingLevel);
    } catch (e) { }
    const cfg = SMOOTHING_PRESETS[smoothingLevel];
    showToast(`〰 Yumuşatma: ${cfg.label} (${cfg.desc})`);
  }

  if (smoothingBtn) {
    smoothingBtn.addEventListener('click', cycleSmoothing);
  }

  function stepStrokeSize(delta) {
    const btns = Array.from(strokeButtons);
    if (btns.length === 0) return;
    let curIdx = btns.findIndex(b => b.classList.contains('active'));
    if (curIdx < 0) curIdx = 1;
    const nextIdx = Math.max(0, Math.min(btns.length - 1, curIdx + delta));
    const nextSize = parseFloat(btns[nextIdx].dataset.size);
    currentSize = nextSize;
    if (currentTool === 'pen' || currentTool === 'highlighter') {
      toolProfiles[currentTool].size = nextSize;
    }
    syncSizeUI(nextSize);
    showToast(`● Çizgi kalınlığı: ${nextSize} px`);
  }

  function setTool(tool) {
    if (selState.active && tool !== 'select') {
      commitSelection();
    }
    if (isDrawing) {
      finishActivePointer(null, currentTool === 'pen' || currentTool === 'highlighter');
    }
    currentTool = tool;

    // Kalem ve Fosforlu arasında geçerken bağımsız renk/kalınlık profilini yükle
    if (tool === 'pen' || tool === 'highlighter') {
      const profile = toolProfiles[tool];
      currentColor = profile.color;
      currentSize = profile.size;
      syncColorUI(currentColor);
      syncSizeUI(currentSize);
    }

    toolButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tool === tool);
    });
    shapeTriggerBtn.classList.toggle('active', tool === 'shape');

    canvasHolder.style.cursor = '';
    updateCanvasCursorClass();

    if (tool !== 'eraser') {
      eraserCursor.style.display = 'none';
    }
  }

  toolButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      setTool(btn.dataset.tool);
      closeAllPopovers();
    });
  });

  // Şekil Seçimi
  shapeTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isShowing = shapePickerPopover.classList.contains('show');
    closeAllPopovers();
    if (!isShowing) {
      shapePickerPopover.classList.add('show');
      setTool('shape');
    }
  });

  shapeOptions.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      shapeOptions.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentShape = btn.dataset.shape;
      activeShapeIcon.textContent = btn.querySelector('span').textContent;
      activeShapeName.textContent = btn.innerText.replace(btn.querySelector('span').textContent, '').trim();
      setTool('shape');
      closeAllPopovers();
    });
  });

  shapeFillCheckbox.addEventListener('change', (e) => {
    shapeHasFill = e.target.checked;
  });

  // Matematik Şablon Popover
  mathStampBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isShowing = mathStampsPopover.classList.contains('show');
    closeAllPopovers();
    if (!isShowing) mathStampsPopover.classList.add('show');
  });

  // Renk Paleti Seçimi
  swatches.forEach(btn => {
    btn.addEventListener('click', () => {
      currentColor = btn.dataset.color;
      if (currentTool === 'pen' || currentTool === 'highlighter') {
        toolProfiles[currentTool].color = currentColor;
      }
      syncColorUI(currentColor);
    });
  });

  customColorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    if (currentTool === 'pen' || currentTool === 'highlighter') {
      toolProfiles[currentTool].color = currentColor;
    }
    swatches.forEach(s => s.classList.remove('active'));
  });

  // Çizgi Kalınlığı Seçimi
  strokeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSize = parseFloat(btn.dataset.size);
      if (currentTool === 'pen' || currentTool === 'highlighter') {
        toolProfiles[currentTool].size = currentSize;
      }
      syncSizeUI(currentSize);
    });
  });

  // =========================================================================
  // 12. TAHTA ZEMİNİ & TEMA SEÇENEKLERİ
  // =========================================================================

  // Izgara Tipi
  gridTypeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isShowing = gridMenu.classList.contains('show');
    closeAllPopovers();
    if (!isShowing) gridMenu.classList.add('show');
  });

  document.querySelectorAll('#gridMenu .dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('#gridMenu .dropdown-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const gridType = item.dataset.grid;
      currentGrid = gridType;
      canvasHolder.className = `canvas-holder grid-${gridType}`;
      updateCanvasCursorClass();
      currentGridLabel.textContent = item.innerText.split(' ')[1] || 'Zemin';
      gridMenu.classList.remove('show');
    });
  });

  // Izgara Boyutu
  document.querySelectorAll('.size-pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.size-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const sizePx = pill.dataset.gridsize;
      document.documentElement.style.setProperty('--grid-size', sizePx + 'px');
    });
  });

  // Tahta Rengi Seçici
  function isLightHexColor(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return false;
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150;
  }

  function applyBoardColor(colorHex, themeOverride, labelName) {
    currentBoardColor = colorHex;
    const isLight = themeOverride ? themeOverride === 'light' : isLightHexColor(colorHex);
    const nextTheme = isLight ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', nextTheme);
    document.documentElement.style.setProperty('--bg-board', colorHex);
    document.getElementById('themeIcon').textContent = nextTheme === 'dark' ? '🌓' : '☀️';

    if (currentBoardColorDot) currentBoardColorDot.style.background = colorHex;
    if (currentBoardColorLabel && labelName) currentBoardColorLabel.textContent = labelName;

    // Açık zeminlerde beyaz kalem yerine koyu renk, koyu zeminlerde koyu yerine beyaz kalem ata (fosforlu rengi korunur)
    if (isLight && toolProfiles.pen.color.toLowerCase() === '#ffffff') {
      toolProfiles.pen.color = '#0f172a';
    } else if (!isLight && toolProfiles.pen.color.toLowerCase() === '#0f172a') {
      toolProfiles.pen.color = '#ffffff';
    }

    if (currentTool === 'pen') {
      currentColor = toolProfiles.pen.color;
    } else if (currentTool !== 'highlighter') {
      if (isLight && currentColor.toLowerCase() === '#ffffff') currentColor = '#0f172a';
      else if (!isLight && currentColor.toLowerCase() === '#0f172a') currentColor = '#ffffff';
    }

    if (swatches.length > 0) {
      if (isLight) {
        swatches[0].dataset.color = '#0f172a';
        swatches[0].style.background = '#0f172a';
        swatches[0].title = 'Siyah';
      } else {
        swatches[0].dataset.color = '#ffffff';
        swatches[0].style.background = '#ffffff';
        swatches[0].title = 'Beyaz';
      }
    }
    syncColorUI(currentColor);

    document.querySelectorAll('.board-color-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.boardColor.toLowerCase() === colorHex.toLowerCase());
    });

    try {
      localStorage.setItem('cizim_tahtasi_board_color', JSON.stringify({ color: colorHex, theme: nextTheme, name: labelName || 'Özel Renk' }));
    } catch (e) { }
  }

  if (boardColorBtn && boardColorMenu) {
    boardColorBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isShowing = boardColorMenu.classList.contains('show');
      closeAllPopovers();
      if (!isShowing) boardColorMenu.classList.add('show');
    });

    document.querySelectorAll('.board-color-option').forEach(opt => {
      opt.addEventListener('click', () => {
        applyBoardColor(opt.dataset.boardColor, opt.dataset.boardTheme, opt.dataset.boardName);
        boardColorMenu.classList.remove('show');
        showToast(`🎨 Tahta rengi: ${opt.dataset.boardName}`);
      });
    });
  }

  if (customBoardColorPicker) {
    customBoardColorPicker.addEventListener('input', (e) => {
      applyBoardColor(e.target.value, null, 'Özel Renk');
    });
  }

  // Tema Değiştirici (Hızlı Karanlık / Aydınlık Geçişi)
  function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    if (isDark) {
      applyBoardColor('#fef5e0', 'light', 'Krem Kağıt');
    } else {
      applyBoardColor('#0b1120', 'dark', 'Gece Laciverti');
    }
  }
  themeToggleBtn.addEventListener('click', toggleTheme);

  // Tam Ekran
  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => { });
      fullscreenBtn.querySelector('#fullscreenIcon').textContent = '⛶';
    } else {
      document.exitFullscreen().catch(err => { });
    }
  });

  // Araç Çubuğunu Gizle / Göster
  toggleToolbarVisibilityBtn.addEventListener('click', () => {
    const isHidden = floatingToolbar.classList.toggle('toolbar-hidden');
    topHeader.classList.toggle('hidden-header', isHidden);
    if (isHidden) {
      showToast('👁️ Araç çubuğu gizlendi (Tekrar açmak için H veya sağ üst köşeye tıklayın)');
    }
  });

  // Araç Çubuğu Konum Değiştirici (Üst / Alt)
  dockPositionBtn.addEventListener('click', () => {
    isDockAtTop = !isDockAtTop;
    floatingToolbar.classList.toggle('dock-top', isDockAtTop);
    closeAllPopovers();
  });

  // =========================================================================
  // 13. DIŞA AKTARMA & PAYLAŞMA
  // =========================================================================

  exportBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isShowing = exportMenu.classList.contains('show');
    closeAllPopovers();
    if (!isShowing) exportMenu.classList.add('show');
  });

  function getExportCanvas() {
    if (selState.active) commitSelection();
    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width;
    const h = mainCanvas.height;

    const exportC = document.createElement('canvas');
    exportC.width = w;
    exportC.height = h;
    const expCtx = exportC.getContext('2d');

    // Seçili tahta arka plan rengini zemin olarak boya
    expCtx.fillStyle = currentBoardColor || (document.documentElement.getAttribute('data-theme') === 'dark' ? '#0b1120' : '#ffffff');
    expCtx.fillRect(0, 0, w, h);

    // Arka plan ve çizimleri birleştir
    expCtx.drawImage(bgCanvas, 0, 0);
    expCtx.drawImage(mainCanvas, 0, 0);

    return exportC;
  }

  // PNG İndir
  downloadPngBtn.addEventListener('click', () => {
    const exportC = getExportCanvas();
    const link = document.createElement('a');
    link.download = `cizim_tahtasi_sayfa_${currentPageIndex + 1}_${Date.now()}.png`;
    link.href = exportC.toDataURL('image/png');
    link.click();
    closeAllPopovers();
    showToast('📷 Çizim PNG olarak kaydedildi');
  });

  // Panoya Kopyala
  copyToClipboardBtn.addEventListener('click', async () => {
    closeAllPopovers();
    try {
      const exportC = getExportCanvas();
      exportC.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        showToast('📋 Çizim panoya kopyalandı! (Ctrl+V ile dilediğiniz yere yapıştırabilirsiniz)');
      }, 'image/png');
    } catch (err) {
      showToast('⚠️ Panoya kopyalama bu tarayıcıda desteklenmiyor');
    }
  });

  // Yazdır / PDF
  downloadPdfBtn.addEventListener('click', () => {
    closeAllPopovers();
    window.print();
  });

  // Çizim Yedeği İndir (.json)
  saveBoardStateBtn.addEventListener('click', () => {
    saveCurrentPageSnapshot();
    const serializablePages = pages.map(p => ({
      mainData: p.mainData,
      bgData: p.bgData,
      undoStack: [],
      redoStack: []
    }));
    const payload = {
      version: '1.1',
      timestamp: Date.now(),
      pages: serializablePages
    };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = `akilli_tahta_yedek_${Date.now()}.json`;
    link.href = URL.createObjectURL(blob);
    link.click();
    closeAllPopovers();
    showToast('💾 Çizim projesi JSON olarak kaydedildi');
  });

  // Çizim Yedeği Yükle (.json)
  loadBoardStateInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target.result);
        if (data.pages && Array.isArray(data.pages)) {
          pages = data.pages;
          loadPage(0);
          showToast('📂 Çizim projesi başarıyla yüklendi!');
        }
      } catch (err) {
        showToast('⚠️ Geçersiz proje dosyası');
      }
    };
    reader.readAsText(file);
    closeAllPopovers();
  });

  // =========================================================================
  // 14. KLAVYE KISAYOLLARI & MODAL
  // =========================================================================

  shortcutsBtn.addEventListener('click', () => {
    shortcutsModal.classList.add('show');
  });
  closeShortcutsModalBtn.addEventListener('click', () => {
    shortcutsModal.classList.remove('show');
  });
  understandShortcutsBtn.addEventListener('click', () => {
    shortcutsModal.classList.remove('show');
  });

  window.addEventListener('keydown', (e) => {
    // Metin editörü açıksa global kısayolları engelle
    if (textEditorContainer.style.display === 'flex') return;

    const key = e.key.toLowerCase();

    if ((e.ctrlKey || e.metaKey) && key === 'z') {
      e.preventDefault();
      if (e.shiftKey) handleRedo();
      else handleUndo();
    } else if ((e.ctrlKey || e.metaKey) && key === 'y') {
      e.preventDefault();
      handleRedo();
    } else if (key === 'p') {
      setTool('pen');
    } else if (key === 'h') {
      setTool('highlighter');
    } else if (key === 'e') {
      setTool('eraser');
    } else if (key === 'v') {
      setTool('select');
    } else if (key === 'enter' && selState.active) {
      e.preventDefault();
      commitSelection();
    } else if (key === 'escape' && selState.active) {
      e.preventDefault();
      clearSelectionState();
      handleUndo();
    } else if (key === 'l') {
      setTool('laser');
    } else if (key === 's') {
      setTool('shape');
    } else if (key === 'y' && !e.ctrlKey && !e.metaKey) {
      cycleSmoothing();
    } else if (e.key === '[' || e.key === '-') {
      stepStrokeSize(-1);
    } else if (e.key === ']' || e.key === '+' || e.key === '=') {
      stepStrokeSize(1);
    } else if (key === 't' && !e.shiftKey && !e.ctrlKey) {
      setTool('text');
    } else if (e.shiftKey && key === 't') {
      toggleTheme();
    } else if (key === 'delete' || key === 'backspace') {
      if (selState.active) {
        e.preventDefault();
        deleteSelection();
      } else if (!isDrawing) {
        clearBoardBtn.click();
      }
    } else if (key === 'g') {
      // Izgarayı döngüsel değiştir
      const grids = ['squared', 'dotted', 'ruled', 'blank'];
      const nextIdx = (grids.indexOf(currentGrid) + 1) % grids.length;
      const nextGrid = grids[nextIdx];
      currentGrid = nextGrid;
      canvasHolder.className = `canvas-holder grid-${nextGrid}`;
      updateCanvasCursorClass();
      showToast(`📐 Zemin: ${nextGrid.toUpperCase()}`);
    } else if (e.altKey && e.key === 'ArrowRight') {
      if (currentPageIndex < pages.length - 1) loadPage(currentPageIndex + 1);
    } else if (e.altKey && e.key === 'ArrowLeft') {
      if (currentPageIndex > 0) loadPage(currentPageIndex - 1);
    } else if (e.altKey && key === 'n') {
      addPageBtn.click();
    } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      shortcutsModal.classList.toggle('show');
    }
  });

  // =========================================================================
  // 15. YARDIMCI İŞLEVLER (TOAST, POPOVERS, SÜRÜKLEME)
  // =========================================================================

  function closeAllPopovers() {
    if (boardColorMenu) boardColorMenu.classList.remove('show');
    gridMenu.classList.remove('show');
    exportMenu.classList.remove('show');
    shapePickerPopover.classList.remove('show');
    mathStampsPopover.classList.remove('show');
  }

  window.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown-wrapper') && !e.target.closest('.shape-picker-popover') && !e.target.closest('.math-stamps-popover')) {
      closeAllPopovers();
    }
  });

  function showToast(message, actionText, actionCallback) {
    if (toastTimer) clearTimeout(toastTimer);
    toastNotification.innerHTML = '';

    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    toastNotification.appendChild(textSpan);

    if (actionText && actionCallback) {
      const btn = document.createElement('button');
      btn.className = 'toast-action-btn';
      btn.textContent = actionText;
      btn.addEventListener('click', () => {
        actionCallback();
        hideToast();
      });
      toastNotification.appendChild(btn);
    }

    toastNotification.classList.add('show');
    toastTimer = setTimeout(hideToast, 4000);
  }

  function hideToast() {
    toastNotification.classList.remove('show');
  }

  // --- TOOLBAR SERBEST SÜRÜKLEME (DRAG & DROP) ---
  let isDraggingToolbar = false;
  let toolbarOffsetX = 0;
  let toolbarOffsetY = 0;

  if (toolbarDragHandle) {
    toolbarDragHandle.addEventListener('mousedown', (e) => {
      isDraggingToolbar = true;
      const rect = floatingToolbar.getBoundingClientRect();
      toolbarOffsetX = e.clientX - rect.left;
      toolbarOffsetY = e.clientY - rect.top;
      floatingToolbar.style.transition = 'none';
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDraggingToolbar) return;
      e.preventDefault();
      const x = Math.max(10, Math.min(window.innerWidth - floatingToolbar.offsetWidth - 10, e.clientX - toolbarOffsetX));
      const y = Math.max(10, Math.min(window.innerHeight - floatingToolbar.offsetHeight - 10, e.clientY - toolbarOffsetY));
      floatingToolbar.style.left = x + 'px';
      floatingToolbar.style.top = y + 'px';
      floatingToolbar.style.bottom = 'auto';
      floatingToolbar.style.transform = 'none';
    });

    window.addEventListener('mouseup', () => {
      if (isDraggingToolbar) {
        isDraggingToolbar = false;
        floatingToolbar.style.transition = '';
      }
    });

    toolbarDragHandle.addEventListener('touchstart', (e) => {
      isDraggingToolbar = true;
      const touch = e.touches[0];
      const rect = floatingToolbar.getBoundingClientRect();
      toolbarOffsetX = touch.clientX - rect.left;
      toolbarOffsetY = touch.clientY - rect.top;
      floatingToolbar.style.transition = 'none';
    }, { passive: false });

    window.addEventListener('touchmove', (e) => {
      if (!isDraggingToolbar) return;
      const touch = e.touches[0];
      const x = Math.max(10, Math.min(window.innerWidth - floatingToolbar.offsetWidth - 10, touch.clientX - toolbarOffsetX));
      const y = Math.max(10, Math.min(window.innerHeight - floatingToolbar.offsetHeight - 10, touch.clientY - toolbarOffsetY));
      floatingToolbar.style.left = x + 'px';
      floatingToolbar.style.top = y + 'px';
      floatingToolbar.style.bottom = 'auto';
      floatingToolbar.style.transform = 'none';
    }, { passive: false });

    window.addEventListener('touchend', () => {
      if (isDraggingToolbar) {
        isDraggingToolbar = false;
        floatingToolbar.style.transition = '';
      }
    });
  }

  // --- İLK ÇALIŞTIRMA (BOOTSTRAP) ---
  try {
    const savedBoard = JSON.parse(localStorage.getItem('cizim_tahtasi_board_color') || 'null');
    if (savedBoard && savedBoard.color) {
      applyBoardColor(savedBoard.color, savedBoard.theme, savedBoard.name);
    }
  } catch (e) { }
  resizeAllCanvases();
  updateSmoothingUI();
  updatePageUI();
  setTool('pen');
});
