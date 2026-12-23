/**
 * İlk Trigonometri Dersi • Akıllı Çizim Tahtası Controller
 * 9. sınıf doğrusal fonksiyon köprülü 19 slaytlık ders + çok katmanlı çizim motoru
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
  const restoreToolbarBtn = document.getElementById('restoreToolbarBtn');
  const topHeader = document.getElementById('topHeader');
  const toastNotification = document.getElementById('toastNotification');

  // Ders Panelleri
  const toggleDrawerBtn = document.getElementById('toggleDrawerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const lessonDrawer = document.getElementById('lessonDrawer');
  const drawerList = document.getElementById('drawerList');
  const currentSlideBadge = document.getElementById('currentSlideBadge');
  const currentSlideTitle = document.getElementById('currentSlideTitle');

  const bridgeBtn = document.getElementById('bridgeBtn');
  const bridgeCard = document.getElementById('bridgeCard');
  const closeBridgeBtn = document.getElementById('closeBridgeBtn');
  const bridgeTitle = document.getElementById('bridgeTitle');
  const bridgeBody = document.getElementById('bridgeBody');
  const bridgeTeacherTipWrap = document.getElementById('bridgeTeacherTipWrap');
  const bridgeTeacherTip = document.getElementById('bridgeTeacherTip');

  const solutionBtn = document.getElementById('solutionBtn');
  const solutionModal = document.getElementById('solutionModal');
  const solutionModalTitle = document.getElementById('solutionModalTitle');
  const solutionImageWrap = document.getElementById('solutionImageWrap');
  const solutionImageEl = document.getElementById('solutionImageEl');
  const solutionAnswerBox = document.getElementById('solutionAnswerBox');
  const solutionAnswerText = document.getElementById('solutionAnswerText');
  const closeSolutionModalBtn = document.getElementById('closeSolutionModalBtn');
  const closeSolutionFooterBtn = document.getElementById('closeSolutionFooterBtn');

  const cardLayoutGroup = document.getElementById('cardLayoutGroup');
  const scaleButtons = document.querySelectorAll('.mini-seg-btn[data-scale]');
  const layoutToggleBtn = document.getElementById('layoutToggleBtn');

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

  // Renk & Kalınlık
  const swatches = document.querySelectorAll('.swatch-btn');
  const customColorPicker = document.getElementById('customColorPicker');
  const strokeButtons = document.querySelectorAll('.stroke-btn');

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

  // --- DERS SLAYTLARI VE UYGULAMA DURUMU ---
  const LESSON_SLIDES = Array.isArray(window.LESSON_SLIDES) ? window.LESSON_SLIDES : [];
  const slideImageCache = new Map(); // slideId -> HTMLImageElement

  let currentTool = 'pen';
  let currentShape = 'line';
  let currentColor = '#0f172a';
  let currentSize = 4;
  let shapeHasFill = false;
  let currentGrid = 'squared';
  let currentBoardColor = '#ffffff';
  let isDockAtTop = false;

  let isDrawing = false;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let textInsertPos = { x: 100, y: 100 };

  let selState = {
    active: false, phase: 'idle', handle: null,
    x: 0, y: 0, w: 0, h: 0, origW: 0, origH: 0, offCanvas: null,
    dragStartX: 0, dragStartY: 0, boxStartX: 0, boxStartY: 0, boxStartW: 0, boxStartH: 0
  };

  // pages dizisi ders slaytlarıyla başlatılır
  let pages = LESSON_SLIDES.length > 0
    ? LESSON_SLIDES.map(sl => ({
        slideId: sl.id,
        isExtra: false,
        customTitle: null,
        mainData: null,
        hasInk: false,
        undoStack: [],
        redoStack: [],
        layout: 'left',     // 'left' | 'top'
        sizeScale: 'm'      // 's' | 'm' | 'l'
      }))
    : [{ slideId: null, isExtra: true, customTitle: 'Çalışma Sayfası', mainData: null, hasInk: false, undoStack: [], redoStack: [], layout: 'left', sizeScale: 'm' }];

  let currentPageIndex = 0;
  let laserPoints = [];
  let laserAnimId = null;
  let toastTimer = null;

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function getActiveSlide() {
    const page = pages[currentPageIndex];
    if (!page || page.slideId == null) return null;
    return LESSON_SLIDES.find(s => s.id === page.slideId) || null;
  }

  function loadCachedSlideImage(slide, cb) {
    if (!slide || !slide.imageDataUrl) return;
    const cached = slideImageCache.get(slide.id);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      cb(cached);
      return;
    }
    const img = new Image();
    img.onload = () => {
      slideImageCache.set(slide.id, img);
      cb(img);
    };
    img.src = slide.imageDataUrl;
  }

  // =========================================================================
  // 1. ARKA PLAN SORU KARTI ÇİZİMİ (bgCanvas — silgiden etkilenmez!)
  // =========================================================================

  function getCardArea(w, h, page) {
    const padX = 20;
    const padTop = 16;
    const padBottom = 74; // tek satırlı araç çubuğu için temiz boşluk
    const availH = Math.max(120, h - padTop - padBottom);
    const scaleMapLeft = { s: 0.34, m: 0.42, l: 0.52 };
    const scaleMapTop = { s: 0.30, m: 0.40, l: 0.50 };

    if (page.layout === 'top') {
      const boxW = Math.min(w - padX * 2, w * 0.92);
      const boxH = availH * (scaleMapTop[page.sizeScale] || 0.40);
      return { x: (w - boxW) / 2, y: padTop, w: boxW, h: boxH };
    }
    const boxW = Math.min(w * (scaleMapLeft[page.sizeScale] || 0.42), w - 260);
    const boxH = availH;
    return { x: padX, y: padTop, w: Math.max(200, boxW), h: boxH };
  }

  function drawRoundedRect(targetCtx, x, y, w, h, r) {
    targetCtx.beginPath();
    targetCtx.moveTo(x + r, y);
    targetCtx.lineTo(x + w - r, y);
    targetCtx.quadraticCurveTo(x + w, y, x + w, y + r);
    targetCtx.lineTo(x + w, y + h - r);
    targetCtx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    targetCtx.lineTo(x + r, y + h);
    targetCtx.quadraticCurveTo(x, y + h, x, y + h - r);
    targetCtx.lineTo(x, y + r);
    targetCtx.quadraticCurveTo(x, y, x + r, y);
    targetCtx.closePath();
  }

  function renderSlideBackground() {
    const dpr = window.devicePixelRatio || 1;
    const w = bgCanvas.width / dpr;
    const h = bgCanvas.height / dpr;
    if (w <= 0 || h <= 0) return;

    bgCtx.clearRect(0, 0, w, h);
    const page = pages[currentPageIndex];
    const slide = getActiveSlide();
    if (!slide) return;

    const reqPageIdx = currentPageIndex;
    loadCachedSlideImage(slide, (img) => {
      // Kullanıcı resim yüklenmeden başka slayta geçtiyse çizme
      if (currentPageIndex !== reqPageIdx) return;
      bgCtx.clearRect(0, 0, w, h);

      const area = getCardArea(w, h, page);
      const innerPad = 10;
      const ratio = Math.min(
        (area.w - innerPad * 2) / img.naturalWidth,
        (area.h - innerPad * 2) / img.naturalHeight
      );
      const drawW = img.naturalWidth * ratio;
      const drawH = img.naturalHeight * ratio;
      const cardW = drawW + innerPad * 2;
      const cardH = drawH + innerPad * 2;

      const cardX = page.layout === 'top'
        ? area.x + (area.w - cardW) / 2
        : area.x;
      const cardY = page.layout === 'top'
        ? area.y
        : area.y + Math.max(0, (area.h - cardH) * 0.25);

      bgCtx.save();
      bgCtx.shadowColor = isLightTheme() ? 'rgba(15, 23, 42, 0.12)' : 'rgba(0, 0, 0, 0.42)';
      bgCtx.shadowBlur = 18;
      bgCtx.shadowOffsetY = 5;
      bgCtx.fillStyle = '#ffffff';
      drawRoundedRect(bgCtx, cardX, cardY, cardW, cardH, 14);
      bgCtx.fill();
      bgCtx.restore();

      bgCtx.save();
      bgCtx.strokeStyle = isLightTheme() ? '#cbd5e1' : 'rgba(148, 163, 184, 0.5)';
      bgCtx.lineWidth = 1.5;
      drawRoundedRect(bgCtx, cardX, cardY, cardW, cardH, 14);
      bgCtx.stroke();
      bgCtx.restore();

      bgCtx.save();
      drawRoundedRect(bgCtx, cardX + 2, cardY + 2, cardW - 4, cardH - 4, 12);
      bgCtx.clip();
      bgCtx.imageSmoothingEnabled = true;
      bgCtx.imageSmoothingQuality = 'high';
      bgCtx.drawImage(img, cardX + innerPad, cardY + innerPad, drawW, drawH);
      bgCtx.restore();
    });
  }

  // =========================================================================
  // 2. TUVAL BOYUTLANDIRMA & HIGH-DPI DESTEĞİ
  // =========================================================================

  function resizeAllCanvases() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvasHolder.clientWidth;
    const h = canvasHolder.clientHeight;
    if (w <= 0 || h <= 0) return;

    const prevMainData = pages[currentPageIndex]?.hasInk ? mainCanvas.toDataURL() : null;

    [bgCanvas, mainCanvas, tempCanvas, laserCanvas].forEach(c => {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      c.style.width = w + 'px';
      c.style.height = h + 'px';
      const cCtx = c.getContext('2d');
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });

    renderSlideBackground();

    if (prevMainData && prevMainData.length > 100) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, w, h);
      img.src = prevMainData;
    }
  }

  window.addEventListener('resize', () => {
    resizeAllCanvases();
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
  // 3. GEÇMİŞ (UNDO / REDO) YÖNETİMİ
  // =========================================================================

  function saveState() {
    const page = pages[currentPageIndex];
    page.undoStack.push(mainCanvas.toDataURL());
    if (page.undoStack.length > 30) page.undoStack.shift();
    page.redoStack = [];
    page.hasInk = true;
    updateUndoRedoButtons();
    renderDrawerList();
  }

  function handleUndo() {
    const page = pages[currentPageIndex];
    if (page.undoStack.length === 0) return;
    page.redoStack.push(mainCanvas.toDataURL());
    restoreCanvasData(page.undoStack.pop());
    updateUndoRedoButtons();
  }

  function handleRedo() {
    const page = pages[currentPageIndex];
    if (page.redoStack.length === 0) return;
    page.undoStack.push(mainCanvas.toDataURL());
    restoreCanvasData(page.redoStack.pop());
    updateUndoRedoButtons();
  }

  function restoreCanvasData(dataUrl) {
    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    ctx.clearRect(0, 0, w, h);
    if (!dataUrl) return;
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0, w, h);
    img.src = dataUrl;
  }

  function updateUndoRedoButtons() {
    const page = pages[currentPageIndex];
    undoBtn.disabled = page.undoStack.length === 0;
    redoBtn.disabled = page.redoStack.length === 0;
  }

  undoBtn.addEventListener('click', handleUndo);
  redoBtn.addEventListener('click', handleRedo);

  // Çizimleri Temizle — bgCanvas soru kartı korunur!
  clearBoardBtn.addEventListener('click', () => {
    saveState();
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, mainCanvas.width / dpr, mainCanvas.height / dpr);
    pages[currentPageIndex].hasInk = false;
    renderDrawerList();
    showToast('🗑️ Çizimler temizlendi (soru kartı korundu)', '↩️ Geri Al', () => {
      pages[currentPageIndex].hasInk = true;
      handleUndo();
      renderDrawerList();
    });
  });

  // =========================================================================
  // 4. KOORDİNAT HESAPLAMA & POINTER ETKİLEŞİMİ
  // =========================================================================

  function getCoords(e) {
    const rect = mainCanvas.getBoundingClientRect();
    const src = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    return [src.clientX - rect.left, src.clientY - rect.top];
  }

  function onPointerDown(e) {
    closeAllPopovers();
    if (currentTool === 'text') {
      const [x, y] = getCoords(e);
      openTextEditor(x, y);
      return;
    }

    if (currentTool === 'select') {
      if (selState.active) commitSelection();
      isDrawing = true;
      selState.phase = 'selecting';
      [startX, startY] = getCoords(e);
      [lastX, lastY] = [startX, startY];
      return;
    }

    isDrawing = true;
    [startX, startY] = getCoords(e);
    [lastX, lastY] = [startX, startY];

    if (currentTool !== 'laser') {
      saveState();
    }

    if (currentTool === 'pen' || currentTool === 'highlighter' || currentTool === 'eraser') {
      drawFreehand(startX, startY, startX, startY);
    } else if (currentTool === 'laser') {
      addLaserPoint(startX, startY);
    }
  }

  function onPointerMove(e) {
    const [x, y] = getCoords(e);
    if (currentTool === 'eraser') {
      eraserCursor.style.display = 'block';
      eraserCursor.style.left = x + 'px';
      eraserCursor.style.top = y + 'px';
      const r = currentSize * 6;
      eraserCursor.style.width = r + 'px';
      eraserCursor.style.height = r + 'px';
    } else {
      eraserCursor.style.display = 'none';
    }

    if (!isDrawing) return;
    if (e.cancelable) e.preventDefault();

    if (currentTool === 'select' && selState.phase === 'selecting') {
      drawSelectionMarquee(startX, startY, x, y);
      [lastX, lastY] = [x, y];
      return;
    }

    if (currentTool === 'pen' || currentTool === 'highlighter' || currentTool === 'eraser') {
      drawFreehand(lastX, lastY, x, y);
      [lastX, lastY] = [x, y];
    } else if (currentTool === 'shape') {
      drawShapePreview(startX, startY, x, y, e.shiftKey);
    } else if (currentTool === 'laser') {
      addLaserPoint(x, y);
    }
  }

  function onPointerUp() {
    if (!isDrawing) return;
    isDrawing = false;

    if (currentTool === 'select' && selState.phase === 'selecting') {
      selState.phase = 'idle';
      finalizeSelectionMarquee(startX, startY, lastX, lastY);
      return;
    }

    if (currentTool === 'shape') {
      commitShapeToMain();
    }
  }

  // =========================================================================
  // 4B. SEÇ / TAŞI / BOYUTLANDIR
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
    tempCtx.strokeStyle = '#0284c7';
    tempCtx.fillStyle = 'rgba(2, 132, 199, 0.12)';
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

    saveState();
    const off = document.createElement('canvas');
    off.width = srcW;
    off.height = srcH;
    off.getContext('2d').drawImage(mainCanvas, srcX, srcY, srcW, srcH, 0, 0, srcW, srcH);
    ctx.clearRect(rx, ry, rw, rh);

    Object.assign(selState, { active: true, x: rx, y: ry, w: rw, h: rh, origW: rw, origH: rh, offCanvas: off });
    renderActiveSelection();
    showToast('✂️ Alan seçildi; sürükleyerek taşıyıp köşelerden boyutlandırabilirsiniz.');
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
    selState.w = newW; selState.h = newH;
    selState.x = Math.round(cx - newW / 2);
    selState.y = Math.round(cy - newH / 2);
    renderActiveSelection();
  }

  function onSelectionPointerDown(e) {
    if (!selState.active || e.target.closest('.sel-mini-bar')) return;
    e.stopPropagation();
    if (e.cancelable) e.preventDefault();
    const [px, py] = getCoords(e);
    const handleEl = e.target.closest('.sel-handle');
    selState.phase = handleEl ? 'resizing' : 'moving';
    selState.handle = handleEl ? handleEl.dataset.handle : null;
    selState.dragStartX = px; selState.dragStartY = py;
    selState.boxStartX = selState.x; selState.boxStartY = selState.y;
    selState.boxStartW = selState.w; selState.boxStartH = selState.h;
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
    } else {
      const minSize = 24;
      const ratio = selState.boxStartW / Math.max(1, selState.boxStartH);
      let { boxStartX: newX, boxStartY: newY, boxStartW: newW, boxStartH: newH } = selState;
      const h = selState.handle;
      if (h === 'se') { newW = Math.max(minSize, selState.boxStartW + dx); newH = e.shiftKey ? Math.max(minSize, selState.boxStartH + dy) : Math.max(minSize, newW / ratio); }
      else if (h === 'sw') { newW = Math.max(minSize, selState.boxStartW - dx); newH = e.shiftKey ? Math.max(minSize, selState.boxStartH + dy) : Math.max(minSize, newW / ratio); newX = selState.boxStartX + (selState.boxStartW - newW); }
      else if (h === 'ne') { newW = Math.max(minSize, selState.boxStartW + dx); newH = e.shiftKey ? Math.max(minSize, selState.boxStartH - dy) : Math.max(minSize, newW / ratio); newY = selState.boxStartY + (selState.boxStartH - newH); }
      else if (h === 'nw') { newW = Math.max(minSize, selState.boxStartW - dx); newH = e.shiftKey ? Math.max(minSize, selState.boxStartH - dy) : Math.max(minSize, newW / ratio); newX = selState.boxStartX + (selState.boxStartW - newW); newY = selState.boxStartY + (selState.boxStartH - newH); }
      selState.x = Math.round(newX); selState.y = Math.round(newY);
      selState.w = Math.round(newW); selState.h = Math.round(newH);
    }
    renderActiveSelection();
  }

  function onSelectionPointerUp() {
    if (selState.phase === 'moving' || selState.phase === 'resizing') {
      selState.phase = 'idle'; selState.handle = null;
    }
  }

  selectionOverlay.addEventListener('mousedown', onSelectionPointerDown);
  selectionOverlay.addEventListener('touchstart', onSelectionPointerDown, { passive: false });
  window.addEventListener('mousemove', onSelectionPointerMove);
  window.addEventListener('touchmove', onSelectionPointerMove, { passive: false });
  window.addEventListener('mouseup', onSelectionPointerUp);
  window.addEventListener('touchend', onSelectionPointerUp);

  selShrinkBtn.addEventListener('click', (e) => { e.stopPropagation(); scaleSelectionBy(0.8); });
  selGrowBtn.addEventListener('click', (e) => { e.stopPropagation(); scaleSelectionBy(1.25); });
  selCommitBtn.addEventListener('click', (e) => { e.stopPropagation(); commitSelection(); showToast('✓ Seçili alan yerleştirildi'); });
  selDeleteBtn.addEventListener('click', (e) => { e.stopPropagation(); deleteSelection(); });

  mainCanvas.addEventListener('mousedown', onPointerDown);
  window.addEventListener('mousemove', onPointerMove);
  window.addEventListener('mouseup', onPointerUp);
  mainCanvas.addEventListener('touchstart', onPointerDown, { passive: false });
  window.addEventListener('touchmove', onPointerMove, { passive: false });
  window.addEventListener('touchend', onPointerUp);
  canvasHolder.addEventListener('mouseleave', () => { eraserCursor.style.display = 'none'; });

  // =========================================================================
  // 5. SERBEST ÇİZİM, ŞEKİLLER & LAZER
  // =========================================================================

  function drawFreehand(x1, y1, x2, y2) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (currentTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = currentSize * 6;
    } else if (currentTool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = currentSize * 4;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = currentColor;
      ctx.lineWidth = currentSize;
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawShapePreview(x1, y1, x2, y2, isShift) {
    clearTempLayer();
    let finalX2 = x2;
    let finalY2 = y2;
    if (isShift) {
      if (currentShape === 'rect' || currentShape === 'circle') {
        const side = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
        finalX2 = x1 + (x2 >= x1 ? side : -side);
        finalY2 = y1 + (y2 >= y1 ? side : -side);
      } else if (currentShape === 'line' || currentShape === 'arrow' || currentShape === 'doubleArrow') {
        const dx = x2 - x1, dy = y2 - y1;
        const snapped = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
        const dist = Math.hypot(dx, dy);
        finalX2 = x1 + Math.cos(snapped) * dist;
        finalY2 = y1 + Math.sin(snapped) * dist;
      }
    }
    renderShapeOnContext(tempCtx, currentShape, x1, y1, finalX2, finalY2);
  }

  function commitShapeToMain() {
    const dpr = window.devicePixelRatio || 1;
    ctx.drawImage(tempCanvas, 0, 0, mainCanvas.width / dpr, mainCanvas.height / dpr);
    clearTempLayer();
  }

  function renderShapeOnContext(targetCtx, shape, x1, y1, x2, y2) {
    targetCtx.save();
    targetCtx.strokeStyle = currentColor;
    targetCtx.lineWidth = currentSize;
    targetCtx.lineCap = 'round';
    targetCtx.lineJoin = 'round';
    targetCtx.fillStyle = currentColor + '28';

    if (shape === 'line') {
      targetCtx.beginPath(); targetCtx.moveTo(x1, y1); targetCtx.lineTo(x2, y2); targetCtx.stroke();
    } else if (shape === 'arrow') {
      drawArrow(targetCtx, x1, y1, x2, y2, false);
    } else if (shape === 'doubleArrow') {
      drawArrow(targetCtx, x1, y1, x2, y2, true);
    } else if (shape === 'rect') {
      targetCtx.beginPath(); targetCtx.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
    } else if (shape === 'circle') {
      targetCtx.beginPath(); targetCtx.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, 2 * Math.PI);
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
    } else if (shape === 'triangle') {
      targetCtx.beginPath(); targetCtx.moveTo((x1 + x2) / 2, y1); targetCtx.lineTo(x2, y2); targetCtx.lineTo(x1, y2); targetCtx.closePath();
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
    } else if (shape === 'rightTriangle') {
      targetCtx.beginPath(); targetCtx.moveTo(x1, y1); targetCtx.lineTo(x1, y2); targetCtx.lineTo(x2, y2); targetCtx.closePath();
      if (shapeHasFill) targetCtx.fill();
      targetCtx.stroke();
      const sq = Math.min(16, Math.abs(x2 - x1) * 0.3, Math.abs(y2 - y1) * 0.3);
      const dx = x2 >= x1 ? 1 : -1;
      const dy = y1 <= y2 ? -1 : 1;
      targetCtx.beginPath(); targetCtx.moveTo(x1 + sq * dx, y2); targetCtx.lineTo(x1 + sq * dx, y2 + sq * dy); targetCtx.lineTo(x1, y2 + sq * dy); targetCtx.stroke();
      targetCtx.beginPath(); targetCtx.arc(x1 + (sq / 2) * dx, y2 + (sq / 2) * dy, 1.5, 0, 2 * Math.PI); targetCtx.fill();
    }
    targetCtx.restore();
  }

  function drawArrow(targetCtx, fromX, fromY, toX, toY, isDouble) {
    const headLen = Math.max(14, currentSize * 3);
    const angle = Math.atan2(toY - fromY, toX - fromX);
    targetCtx.beginPath(); targetCtx.moveTo(fromX, fromY); targetCtx.lineTo(toX, toY); targetCtx.stroke();
    targetCtx.beginPath();
    targetCtx.moveTo(toX, toY);
    targetCtx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
    targetCtx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
    targetCtx.closePath();
    targetCtx.fillStyle = currentColor;
    targetCtx.fill();
    if (isDouble) {
      targetCtx.beginPath();
      targetCtx.moveTo(fromX, fromY);
      targetCtx.lineTo(fromX + headLen * Math.cos(angle - Math.PI / 6), fromY + headLen * Math.sin(angle - Math.PI / 6));
      targetCtx.lineTo(fromX + headLen * Math.cos(angle + Math.PI / 6), fromY + headLen * Math.sin(angle + Math.PI / 6));
      targetCtx.closePath();
      targetCtx.fill();
    }
  }

  function addLaserPoint(x, y) {
    laserPoints.push({ x, y, time: Date.now() });
    if (!laserAnimId) laserAnimId = requestAnimationFrame(renderLaserTrace);
  }

  function renderLaserTrace() {
    const dpr = window.devicePixelRatio || 1;
    laserCtx.clearRect(0, 0, laserCanvas.width / dpr, laserCanvas.height / dpr);
    const now = Date.now();
    const maxAge = 1050;
    laserPoints = laserPoints.filter(p => now - p.time < maxAge);
    for (let i = 1; i < laserPoints.length; i++) {
      const p1 = laserPoints[i - 1], p2 = laserPoints[i];
      const alpha = Math.max(0, 1 - (now - p2.time) / maxAge);
      laserCtx.save();
      laserCtx.beginPath();
      laserCtx.moveTo(p1.x, p1.y);
      laserCtx.lineTo(p2.x, p2.y);
      laserCtx.strokeStyle = `rgba(225, 29, 72, ${alpha})`;
      laserCtx.lineWidth = 6 * alpha;
      laserCtx.lineCap = 'round';
      laserCtx.shadowColor = '#f43f5e';
      laserCtx.shadowBlur = 10;
      laserCtx.stroke();
      laserCtx.restore();
    }
    laserAnimId = laserPoints.length > 0 ? requestAnimationFrame(renderLaserTrace) : null;
  }

  // =========================================================================
  // 6. METİN ARACI
  // =========================================================================

  function openTextEditor(x, y) {
    textInsertPos = { x, y };
    textEditorContainer.style.left = Math.min(x, window.innerWidth - 280) + 'px';
    textEditorContainer.style.top = Math.min(y, window.innerHeight - 160) + 'px';
    textEditorContainer.style.display = 'flex';
    textEditorInput.value = '';
    textEditorInput.focus();
  }

  function commitText() {
    const text = textEditorInput.value.trim();
    if (text) {
      saveState();
      ctx.save();
      ctx.font = `600 ${Math.max(17, currentSize * 4.5)}px 'Plus Jakarta Sans', sans-serif`;
      ctx.fillStyle = currentColor;
      ctx.textBaseline = 'top';
      const lh = Math.max(24, currentSize * 5.8);
      text.split('\n').forEach((line, idx) => ctx.fillText(line, textInsertPos.x, textInsertPos.y + idx * lh));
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
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); commitText(); }
    else if (e.key === 'Escape') closeTextEditor();
  });

  // =========================================================================
  // 7. TEMA UYUMLU MATEMATİK ŞABLONLARI (Açık çalışma alanına yerleşir)
  // =========================================================================

  function getWorkCenter() {
    const dpr = window.devicePixelRatio || 1;
    const w = mainCanvas.width / dpr;
    const h = mainCanvas.height / dpr;
    const page = pages[currentPageIndex];
    const slide = getActiveSlide();
    if (!slide) return { cx: w / 2, cy: h / 2 - 20, spanW: w * 0.72, spanH: h * 0.65 };

    if (page.layout === 'top') {
      const area = getCardArea(w, h, page);
      const topY = area.y + area.h + 16;
      const botY = h - 90;
      return { cx: w / 2, cy: (topY + botY) / 2, spanW: w * 0.78, spanH: Math.max(180, botY - topY) };
    }
    const area = getCardArea(w, h, page);
    const leftX = area.x + area.w + 20;
    const rightX = w - 24;
    return { cx: (leftX + rightX) / 2, cy: (h - 72) / 2, spanW: Math.max(220, rightX - leftX), spanH: h - 130 };
  }

  stampAxesBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();
    const light = isLightTheme();
    const axisCol = light ? '#0284c7' : '#38bdf8';
    const labelCol = light ? '#334155' : '#cbd5e1';
    const tickCol = light ? 'rgba(15, 23, 42, 0.35)' : 'rgba(255, 255, 255, 0.4)';

    const { cx, cy, spanW, spanH } = getWorkCenter();
    const halfW = Math.min(280, spanW * 0.46);
    const halfH = Math.min(220, spanH * 0.44);
    const unit = 40;

    ctx.save();
    ctx.strokeStyle = axisCol;
    ctx.fillStyle = axisCol;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - halfW, cy); ctx.lineTo(cx + halfW, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + halfW - 10, cy - 6); ctx.lineTo(cx + halfW, cy); ctx.lineTo(cx + halfW - 10, cy + 6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, cy + halfH); ctx.lineTo(cx, cy - halfH); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 6, cy - halfH + 10); ctx.lineTo(cx, cy - halfH); ctx.lineTo(cx + 6, cy - halfH + 10); ctx.fill();

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = labelCol;
    ctx.textAlign = 'center';
    ctx.fillText('x', cx + halfW + 10, cy + 4);
    ctx.fillText('y', cx + 14, cy - halfH + 6);
    ctx.fillText('O', cx - 12, cy + 16);

    ctx.strokeStyle = tickCol;
    ctx.lineWidth = 1.2;
    for (let dx = unit; dx < halfW - 16; dx += unit) {
      [dx, -dx].forEach(off => {
        ctx.beginPath(); ctx.moveTo(cx + off, cy - 4); ctx.lineTo(cx + off, cy + 4); ctx.stroke();
        ctx.fillText(String(off / unit), cx + off, cy + 17);
      });
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let dy = unit; dy < halfH - 16; dy += unit) {
      [dy, -dy].forEach(off => {
        ctx.beginPath(); ctx.moveTo(cx - 4, cy - off); ctx.lineTo(cx + 4, cy - off); ctx.stroke();
        ctx.fillText(String(off / unit), cx - 8, cy - off);
      });
    }
    ctx.restore();
    showToast('📈 Koordinat düzlemi eklendi');
  });

  stampNumberLineBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();
    const light = isLightTheme();
    const lineCol = light ? '#d97706' : '#fbbf24';
    const textCol = light ? '#0f172a' : '#f8fafc';
    const { cx, cy, spanW } = getWorkCenter();
    const halfW = Math.min(320, spanW * 0.46);
    const unit = halfW / 5.6;

    ctx.save();
    ctx.strokeStyle = lineCol;
    ctx.fillStyle = lineCol;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx - halfW, cy); ctx.lineTo(cx + halfW, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - halfW + 10, cy - 6); ctx.lineTo(cx - halfW, cy); ctx.lineTo(cx - halfW + 10, cy + 6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + halfW - 10, cy - 6); ctx.lineTo(cx + halfW, cy); ctx.lineTo(cx + halfW - 10, cy + 6); ctx.fill();

    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = textCol;
    for (let i = -5; i <= 5; i++) {
      const px = cx + i * unit;
      ctx.beginPath(); ctx.moveTo(px, cy - 6); ctx.lineTo(px, cy + 6); ctx.stroke();
      ctx.fillText(String(i), px, cy + 23);
    }
    ctx.restore();
    showToast('🔢 Sayı doğrusu eklendi');
  });

  stampUnitCircleBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();
    const light = isLightTheme();
    const axisCol = light ? 'rgba(15, 23, 42, 0.55)' : 'rgba(255, 255, 255, 0.45)';
    const circleCol = light ? '#7c3aed' : '#c084fc';
    const dashCol = light ? 'rgba(124, 58, 237, 0.32)' : 'rgba(192, 132, 252, 0.38)';
    const textCol = light ? '#0f172a' : '#f8fafc';
    const { cx, cy, spanW, spanH } = getWorkCenter();
    const r = Math.max(85, Math.min(165, spanW * 0.3, spanH * 0.36));

    ctx.save();
    ctx.strokeStyle = axisCol;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - r - 34, cy); ctx.lineTo(cx + r + 34, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, cy + r + 34); ctx.lineTo(cx, cy - r - 34); ctx.stroke();

    ctx.strokeStyle = circleCol;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = dashCol;
    ctx.lineWidth = 1.3;
    ctx.setLineDash([4, 4]);
    [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330].forEach(deg => {
      const rad = (deg * Math.PI) / 180;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * Math.cos(rad), cy - r * Math.sin(rad)); ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.font = '700 12px "JetBrains Mono", monospace';
    ctx.fillStyle = textCol;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('(1, 0)', cx + r + 26, cy + 12);
    ctx.fillText('(0, 1)', cx + 22, cy - r - 12);
    ctx.fillText('(-1, 0)', cx - r - 30, cy + 12);
    ctx.fillText('(0, -1)', cx + 24, cy + r + 14);
    ctx.restore();
    showToast('⭕ Birim çember eklendi');
  });

  stampSignTableBtn.addEventListener('click', () => {
    saveState();
    closeAllPopovers();
    const light = isLightTheme();
    const lineCol = light ? '#059669' : '#34d399';
    const dashCol = light ? 'rgba(5, 150, 105, 0.45)' : 'rgba(52, 211, 153, 0.45)';
    const mutedCol = light ? '#475569' : '#94a3b8';
    const { cx, cy, spanW } = getWorkCenter();
    const tw = Math.min(460, spanW * 0.85);
    const rh = 44;
    const tx = cx - tw / 2;
    const ty = cy - rh;

    ctx.save();
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 2;
    ctx.strokeRect(tx, ty, tw, rh * 2);
    ctx.beginPath(); ctx.moveTo(tx, ty + rh); ctx.lineTo(tx + tw, ty + rh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx + tw * 0.22, ty); ctx.lineTo(tx + tw * 0.22, ty + rh * 2); ctx.stroke();

    ctx.strokeStyle = dashCol;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(tx + tw * 0.48, ty); ctx.lineTo(tx + tw * 0.48, ty + rh * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx + tw * 0.74, ty); ctx.lineTo(tx + tw * 0.74, ty + rh * 2); ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = lineCol;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('x', tx + tw * 0.11, ty + rh / 2);
    ctx.fillText('f(x)', tx + tw * 0.11, ty + rh * 1.5);
    ctx.fillStyle = mutedCol;
    ctx.fillText('−∞', tx + tw * 0.29, ty + rh / 2);
    ctx.fillText('+∞', tx + tw * 0.92, ty + rh / 2);
    ctx.restore();
    showToast('▦ İşaret inceleme tablosu eklendi');
  });

  // =========================================================================
  // 8. GÖRSEL YÜKLEME / YAPIŞTIRMA / SÜRÜKLE-BIRAK
  // =========================================================================

  function placeImageOnBoard(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('⚠️ Lütfen geçerli bir görsel dosyası seçiniz');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        saveState();
        const dpr = window.devicePixelRatio || 1;
        const cw = mainCanvas.width / dpr;
        const ch = mainCanvas.height / dpr;
        const scale = Math.min((cw * 0.55) / img.width, (ch * 0.6) / img.height, 1);
        const dw = img.width * scale;
        const dh = img.height * scale;
        const { cx, cy } = getWorkCenter();
        ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
        showToast('🖼️ Görsel çizim alanına eklendi');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  imageUploadInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) placeImageOnBoard(e.target.files[0]);
    e.target.value = '';
  });

  window.addEventListener('paste', (e) => {
    const items = (e.clipboardData || e.originalEvent.clipboardData)?.items || [];
    for (const item of items) {
      if (item.type.includes('image')) {
        placeImageOnBoard(item.getAsFile());
        break;
      }
    }
  });

  window.addEventListener('dragover', (e) => { e.preventDefault(); dragDropOverlay.classList.add('active'); });
  window.addEventListener('dragleave', (e) => { if (e.relatedTarget === null) dragDropOverlay.classList.remove('active'); });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDropOverlay.classList.remove('active');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) placeImageOnBoard(e.dataTransfer.files[0]);
  });

  // =========================================================================
  // 9. ÇOKLU SLAYT & DERS AKIŞI YÖNETİMİ
  // =========================================================================

  function renderDrawerList() {
    drawerList.innerHTML = '';
    let lastSection = null;
    pages.forEach((p, idx) => {
      const slide = p.slideId != null ? LESSON_SLIDES.find(s => s.id === p.slideId) : null;
      const section = slide ? slide.section : 'Ek Çalışma Sayfaları';
      if (section !== lastSection) {
        const lbl = document.createElement('div');
        lbl.className = 'drawer-section-label';
        lbl.textContent = section;
        drawerList.appendChild(lbl);
        lastSection = section;
      }
      const btn = document.createElement('button');
      btn.className = 'drawer-slide-btn' + (idx === currentPageIndex ? ' active' : '');
      const num = document.createElement('span');
      num.className = 'drawer-num';
      num.textContent = String(idx + 1);
      const title = document.createElement('span');
      title.className = 'drawer-item-title';
      title.textContent = slide ? slide.title : (p.customTitle || 'Ek Çalışma Sayfası');
      btn.appendChild(num);
      btn.appendChild(title);
      if (p.hasInk) {
        const mark = document.createElement('span');
        mark.className = 'drawer-ink-mark';
        mark.textContent = '✏️';
        mark.title = 'Bu slaytta çizim bulunuyor';
        btn.appendChild(mark);
      }
      btn.addEventListener('click', () => {
        loadPage(idx);
        lessonDrawer.classList.remove('open');
        toggleDrawerBtn.setAttribute('aria-expanded', 'false');
      });
      drawerList.appendChild(btn);
    });
  }

  function updateLessonUI() {
    const page = pages[currentPageIndex];
    const slide = getActiveSlide();

    currentPageNum.textContent = String(currentPageIndex + 1);
    totalPagesNum.textContent = String(pages.length);
    prevPageBtn.disabled = currentPageIndex === 0;
    nextPageBtn.disabled = currentPageIndex === pages.length - 1;
    deletePageBtn.disabled = !page.isExtra || pages.length <= 1;

    currentSlideBadge.textContent = slide ? slide.section.toUpperCase() : 'EK SAYFA';
    currentSlideTitle.textContent = slide ? slide.title : (page.customTitle || 'Ek Çalışma Sayfası');

    // 9. Sınıf Bağlantısı
    if (slide && slide.linearBridgeHtml) {
      bridgeBtn.disabled = false;
      bridgeTitle.textContent = slide.linearBridgeTitle || 'Doğrusal Fonksiyon Bağlantısı';
      bridgeBody.innerHTML = slide.linearBridgeHtml;
      if (slide.teacherTip) {
        bridgeTeacherTipWrap.style.display = 'block';
        bridgeTeacherTip.textContent = slide.teacherTip;
      } else {
        bridgeTeacherTipWrap.style.display = 'none';
      }
    } else {
      bridgeBtn.disabled = true;
      bridgeCard.classList.remove('open');
      bridgeBtn.classList.remove('active');
      bridgeBtn.setAttribute('aria-expanded', 'false');
    }

    // Çözüm / Cevap
    const hasSol = Boolean(slide && (slide.solutionDataUrl || slide.answerText));
    solutionBtn.disabled = !hasSol;

    // Boyut ve yerleşim kontrolleri
    cardLayoutGroup.classList.toggle('disabled', !slide);
    scaleButtons.forEach(b => b.classList.toggle('active', b.dataset.scale === page.sizeScale));
    layoutToggleBtn.textContent = page.layout === 'top' ? '⬓' : '◧';
    layoutToggleBtn.title = page.layout === 'top'
      ? 'Yerleşim: Üst-Alt (Yan Yana için tıklayınız)'
      : 'Yerleşim: Yan Yana (Üst-Alt için tıklayınız)';

    updateUndoRedoButtons();
    renderDrawerList();
  }

  function saveCurrentPageSnapshot() {
    const page = pages[currentPageIndex];
    if (!page) return;
    page.mainData = page.hasInk ? mainCanvas.toDataURL() : null;
  }

  function loadPage(index) {
    if (index < 0 || index >= pages.length) return;
    if (selState.active) commitSelection();
    saveCurrentPageSnapshot();
    currentPageIndex = index;

    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, mainCanvas.width / dpr, mainCanvas.height / dpr);

    renderSlideBackground();

    const page = pages[currentPageIndex];
    if (page.mainData) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, mainCanvas.width / dpr, mainCanvas.height / dpr);
      img.src = page.mainData;
    }

    updateLessonUI();
  }

  addPageBtn.addEventListener('click', () => {
    saveCurrentPageSnapshot();
    const extraCount = pages.filter(p => p.isExtra).length + 1;
    pages.push({
      slideId: null,
      isExtra: true,
      customTitle: `Ek Çalışma Sayfası ${extraCount}`,
      mainData: null,
      hasInk: false,
      undoStack: [],
      redoStack: [],
      layout: 'left',
      sizeScale: 'm'
    });
    loadPage(pages.length - 1);
    showToast(`📄 Ek Çalışma Sayfası ${extraCount} eklendi`);
  });

  prevPageBtn.addEventListener('click', () => { if (currentPageIndex > 0) loadPage(currentPageIndex - 1); });
  nextPageBtn.addEventListener('click', () => { if (currentPageIndex < pages.length - 1) loadPage(currentPageIndex + 1); });
  deletePageBtn.addEventListener('click', () => {
    if (!pages[currentPageIndex].isExtra || pages.length <= 1) return;
    pages.splice(currentPageIndex, 1);
    currentPageIndex = Math.min(currentPageIndex, pages.length - 1);
    loadPage(currentPageIndex);
    showToast('🗑️ Ek çalışma sayfası silindi');
  });

  // Boyut (S / M / L) ve Yerleşim (Yan Yana / Üst-Alt)
  scaleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      pages[currentPageIndex].sizeScale = btn.dataset.scale;
      renderSlideBackground();
      updateLessonUI();
    });
  });

  layoutToggleBtn.addEventListener('click', () => {
    const page = pages[currentPageIndex];
    page.layout = page.layout === 'top' ? 'left' : 'top';
    renderSlideBackground();
    updateLessonUI();
    showToast(page.layout === 'top' ? '⬓ Soru yerleşimi: Üst-Alt' : '◧ Soru yerleşimi: Yan Yana');
  });

  // Ders Akışı Çekmecesi
  function toggleDrawer() {
    const open = lessonDrawer.classList.toggle('open');
    toggleDrawerBtn.setAttribute('aria-expanded', String(open));
  }
  toggleDrawerBtn.addEventListener('click', (e) => { e.stopPropagation(); closeAllPopovers(); toggleDrawer(); });
  closeDrawerBtn.addEventListener('click', () => { lessonDrawer.classList.remove('open'); toggleDrawerBtn.setAttribute('aria-expanded', 'false'); });

  // 9. Sınıf Bağlantısı Kartı
  function toggleBridge() {
    if (bridgeBtn.disabled) return;
    const open = bridgeCard.classList.toggle('open');
    bridgeBtn.classList.toggle('active', open);
    bridgeBtn.setAttribute('aria-expanded', String(open));
  }
  bridgeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeAllPopovers(); toggleBridge(); });
  closeBridgeBtn.addEventListener('click', () => {
    bridgeCard.classList.remove('open');
    bridgeBtn.classList.remove('active');
    bridgeBtn.setAttribute('aria-expanded', 'false');
  });

  // Çözüm / Cevap Modalı
  function openSolutionModal() {
    const slide = getActiveSlide();
    if (!slide || (!slide.solutionDataUrl && !slide.answerText)) return;
    solutionModalTitle.textContent = `Çözüm ve Cevap — ${slide.title}`;
    if (slide.solutionDataUrl) {
      solutionImageEl.src = slide.solutionDataUrl;
      solutionImageWrap.style.display = 'flex';
    } else {
      solutionImageWrap.style.display = 'none';
      solutionImageEl.src = '';
    }
    if (slide.answerText) {
      solutionAnswerText.textContent = slide.answerText;
      solutionAnswerBox.style.display = 'block';
    } else {
      solutionAnswerBox.style.display = 'none';
    }
    solutionModal.classList.add('show');
  }
  function closeSolutionModal() { solutionModal.classList.remove('show'); }
  solutionBtn.addEventListener('click', openSolutionModal);
  closeSolutionModalBtn.addEventListener('click', closeSolutionModal);
  closeSolutionFooterBtn.addEventListener('click', closeSolutionModal);
  solutionModal.addEventListener('click', (e) => { if (e.target === solutionModal) closeSolutionModal(); });

  // =========================================================================
  // 10. ARAÇ, RENK & KALINLIK SEÇİMLERİ
  // =========================================================================

  function updateCanvasCursorClass() {
    canvasHolder.classList.remove('cursor-pen', 'cursor-highlighter', 'cursor-eraser', 'cursor-text');
    if (currentTool === 'pen') canvasHolder.classList.add('cursor-pen');
    else if (currentTool === 'highlighter') canvasHolder.classList.add('cursor-highlighter');
    else if (currentTool === 'eraser') canvasHolder.classList.add('cursor-eraser');
    else if (currentTool === 'text') canvasHolder.classList.add('cursor-text');
  }

  function setTool(tool) {
    if (selState.active && tool !== 'select') commitSelection();
    currentTool = tool;
    toolButtons.forEach(b => b.classList.toggle('active', b.dataset.tool === tool));
    shapeTriggerBtn.classList.toggle('active', tool === 'shape');
    updateCanvasCursorClass();
    if (tool !== 'eraser') eraserCursor.style.display = 'none';
  }

  toolButtons.forEach(b => b.addEventListener('click', () => { setTool(b.dataset.tool); closeAllPopovers(); }));

  shapeTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const show = !shapePickerPopover.classList.contains('show');
    closeAllPopovers();
    if (show) { shapePickerPopover.classList.add('show'); setTool('shape'); }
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

  shapeFillCheckbox.addEventListener('change', (e) => { shapeHasFill = e.target.checked; });

  mathStampBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const show = !mathStampsPopover.classList.contains('show');
    closeAllPopovers();
    if (show) mathStampsPopover.classList.add('show');
  });

  swatches.forEach(btn => {
    btn.addEventListener('click', () => {
      swatches.forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      currentColor = btn.dataset.color;
    });
  });

  customColorPicker.addEventListener('input', (e) => {
    currentColor = e.target.value;
    swatches.forEach(s => s.classList.remove('active'));
  });

  strokeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      strokeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSize = parseInt(btn.dataset.size, 10);
    });
  });

  // =========================================================================
  // 11. ZEMİN, TEMA & TAM EKRAN
  // =========================================================================

  gridTypeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const show = !gridMenu.classList.contains('show');
    closeAllPopovers();
    if (show) gridMenu.classList.add('show');
  });

  document.querySelectorAll('#gridMenu .dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('#gridMenu .dropdown-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      currentGrid = item.dataset.grid;
      canvasHolder.className = `canvas-holder grid-${currentGrid}`;
      updateCanvasCursorClass();
      currentGridLabel.textContent = item.innerText.split(' ')[1] || 'Zemin';
      gridMenu.classList.remove('show');
    });
  });

  document.querySelectorAll('.size-pill').forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.size-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      document.documentElement.style.setProperty('--grid-size', pill.dataset.gridsize + 'px');
    });
  });

  function isLightHexColor(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return true;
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
    currentBoardColorDot.style.background = colorHex;
    if (labelName) currentBoardColorLabel.textContent = labelName;

    if (isLight && currentColor.toLowerCase() === '#ffffff') currentColor = '#0f172a';
    else if (!isLight && currentColor.toLowerCase() === '#0f172a') currentColor = '#ffffff';

    if (swatches.length > 0) {
      swatches[0].dataset.color = isLight ? '#0f172a' : '#ffffff';
      swatches[0].style.background = isLight ? '#0f172a' : '#ffffff';
      swatches[0].title = isLight ? 'Siyah / Mürekkep' : 'Beyaz';
    }
    document.querySelectorAll('.board-color-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.boardColor.toLowerCase() === colorHex.toLowerCase());
    });
    renderSlideBackground();
    try { localStorage.setItem('trig_ders_board_color', JSON.stringify({ color: colorHex, theme: nextTheme, name: labelName || 'Özel' })); } catch (e) {}
  }

  boardColorBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const show = !boardColorMenu.classList.contains('show');
    closeAllPopovers();
    if (show) boardColorMenu.classList.add('show');
  });

  document.querySelectorAll('.board-color-option').forEach(opt => {
    opt.addEventListener('click', () => {
      applyBoardColor(opt.dataset.boardColor, opt.dataset.boardTheme, opt.dataset.boardName);
      boardColorMenu.classList.remove('show');
      showToast(`🎨 Tahta rengi: ${opt.dataset.boardName}`);
    });
  });

  customBoardColorPicker.addEventListener('input', (e) => applyBoardColor(e.target.value, null, 'Özel'));

  function toggleTheme() {
    if (isLightTheme()) applyBoardColor('#0b1120', 'dark', 'Gece');
    else applyBoardColor('#ffffff', 'light', 'Beyaz');
  }
  themeToggleBtn.addEventListener('click', toggleTheme);

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  function toggleToolbarVisibility() {
    const isHidden = floatingToolbar.classList.toggle('toolbar-hidden');
    topHeader.classList.toggle('hidden-header', isHidden);
    restoreToolbarBtn.classList.toggle('show', isHidden);
  }
  toggleToolbarVisibilityBtn.addEventListener('click', toggleToolbarVisibility);
  restoreToolbarBtn.addEventListener('click', toggleToolbarVisibility);

  dockPositionBtn.addEventListener('click', () => {
    isDockAtTop = !isDockAtTop;
    floatingToolbar.classList.toggle('dock-top', isDockAtTop);
    closeAllPopovers();
  });

  // =========================================================================
  // 12. DIŞA AKTARMA & YEDEKLEME
  // =========================================================================

  exportBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const show = !exportMenu.classList.contains('show');
    closeAllPopovers();
    if (show) exportMenu.classList.add('show');
  });

  function getExportCanvas() {
    if (selState.active) commitSelection();
    const exportC = document.createElement('canvas');
    exportC.width = mainCanvas.width;
    exportC.height = mainCanvas.height;
    const expCtx = exportC.getContext('2d');
    expCtx.fillStyle = currentBoardColor || '#ffffff';
    expCtx.fillRect(0, 0, exportC.width, exportC.height);
    expCtx.drawImage(bgCanvas, 0, 0);
    expCtx.drawImage(mainCanvas, 0, 0);
    return exportC;
  }
  window.__trigExportCanvas = getExportCanvas;

  downloadPngBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `trigonometri_ders_slayt_${currentPageIndex + 1}.png`;
    link.href = getExportCanvas().toDataURL('image/png');
    link.click();
    closeAllPopovers();
    showToast('📷 Slayt PNG olarak indirildi');
  });

  copyToClipboardBtn.addEventListener('click', async () => {
    closeAllPopovers();
    try {
      getExportCanvas().toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('📋 Slayt panoya kopyalandı');
      }, 'image/png');
    } catch (err) {
      showToast('⚠️ Panoya kopyalama bu tarayıcıda desteklenmiyor');
    }
  });

  downloadPdfBtn.addEventListener('click', () => { closeAllPopovers(); window.print(); });

  saveBoardStateBtn.addEventListener('click', () => {
    saveCurrentPageSnapshot();
    const payload = { version: '2.0', lesson: 'ilk_trigonometri_dersi', timestamp: Date.now(), pages };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = `trigonometri_ders_yedek_${Date.now()}.json`;
    link.href = URL.createObjectURL(blob);
    link.click();
    closeAllPopovers();
    showToast('💾 Ders çizimleri JSON olarak kaydedildi');
  });

  loadBoardStateInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target.result);
        if (Array.isArray(data.pages) && data.pages.length > 0) {
          pages = data.pages;
          loadPage(0);
          showToast('📂 Yedek başarıyla yüklendi');
        }
      } catch (err) {
        showToast('⚠️ Geçersiz yedek dosyası');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
    closeAllPopovers();
  });

  // =========================================================================
  // 13. KLAVYE KISAYOLLARI & YARDIMCILAR
  // =========================================================================

  shortcutsBtn.addEventListener('click', () => shortcutsModal.classList.add('show'));
  closeShortcutsModalBtn.addEventListener('click', () => shortcutsModal.classList.remove('show'));
  understandShortcutsBtn.addEventListener('click', () => shortcutsModal.classList.remove('show'));
  shortcutsModal.addEventListener('click', (e) => { if (e.target === shortcutsModal) shortcutsModal.classList.remove('show'); });

  window.addEventListener('keydown', (e) => {
    if (textEditorContainer.style.display === 'flex') return;
    const key = e.key.toLowerCase();

    if ((e.ctrlKey || e.metaKey) && key === 'z') { e.preventDefault(); e.shiftKey ? handleRedo() : handleUndo(); }
    else if ((e.ctrlKey || e.metaKey) && key === 'y') { e.preventDefault(); handleRedo(); }
    else if (key === 'escape') {
      if (selState.active) { clearSelectionState(); handleUndo(); }
      else { closeSolutionModal(); shortcutsModal.classList.remove('show'); closeAllPopovers(); lessonDrawer.classList.remove('open'); bridgeCard.classList.remove('open'); bridgeBtn.classList.remove('active'); }
    }
    else if (key === 'enter' && selState.active) { e.preventDefault(); commitSelection(); }
    else if (e.altKey && e.key === 'ArrowRight') { if (currentPageIndex < pages.length - 1) loadPage(currentPageIndex + 1); }
    else if (e.altKey && e.key === 'ArrowLeft') { if (currentPageIndex > 0) loadPage(currentPageIndex - 1); }
    else if (e.altKey && key === 'n') { e.preventDefault(); addPageBtn.click(); }
    else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      if (key === 'p') setTool('pen');
      else if (key === 'h') setTool('highlighter');
      else if (key === 'e') setTool('eraser');
      else if (key === 'v') setTool('select');
      else if (key === 'l') setTool('laser');
      else if (key === 's') setTool('shape');
      else if (key === 't' && !e.shiftKey) setTool('text');
      else if (key === 't' && e.shiftKey) toggleTheme();
      else if (key === 'd') toggleDrawer();
      else if (key === 'b') toggleBridge();
      else if (key === 'c') openSolutionModal();
      else if (key === 'g') {
        const grids = ['squared', 'dotted', 'ruled', 'blank'];
        const nextGrid = grids[(grids.indexOf(currentGrid) + 1) % grids.length];
        currentGrid = nextGrid;
        canvasHolder.className = `canvas-holder grid-${nextGrid}`;
        updateCanvasCursorClass();
        const names = { squared: 'Kareli', dotted: 'Noktalı', ruled: 'Çizgili', blank: 'Düz' };
        currentGridLabel.textContent = names[nextGrid];
        showToast(`📐 Zemin: ${names[nextGrid]}`);
      }
      else if (key === 'delete' || key === 'backspace') {
        if (selState.active) { e.preventDefault(); deleteSelection(); }
        else if (!isDrawing) clearBoardBtn.click();
      }
      else if (e.key === '?' || (e.shiftKey && e.key === '/')) shortcutsModal.classList.toggle('show');
    }
  });

  function closeAllPopovers() {
    boardColorMenu.classList.remove('show');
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
    const span = document.createElement('span');
    span.textContent = message;
    toastNotification.appendChild(span);
    if (actionText && actionCallback) {
      const btn = document.createElement('button');
      btn.className = 'toast-action-btn';
      btn.textContent = actionText;
      btn.addEventListener('click', () => { actionCallback(); hideToast(); });
      toastNotification.appendChild(btn);
    }
    toastNotification.classList.add('show');
    toastTimer = setTimeout(hideToast, 3600);
  }
  function hideToast() { toastNotification.classList.remove('show'); }

  // Toolbar Sürükleme
  let isDraggingToolbar = false, toolbarOffsetX = 0, toolbarOffsetY = 0;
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
    const x = Math.max(8, Math.min(window.innerWidth - floatingToolbar.offsetWidth - 8, e.clientX - toolbarOffsetX));
    const y = Math.max(8, Math.min(window.innerHeight - floatingToolbar.offsetHeight - 8, e.clientY - toolbarOffsetY));
    floatingToolbar.style.left = x + 'px';
    floatingToolbar.style.top = y + 'px';
    floatingToolbar.style.bottom = 'auto';
    floatingToolbar.style.transform = 'none';
  });
  window.addEventListener('mouseup', () => { if (isDraggingToolbar) { isDraggingToolbar = false; floatingToolbar.style.transition = ''; } });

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
    const x = Math.max(8, Math.min(window.innerWidth - floatingToolbar.offsetWidth - 8, touch.clientX - toolbarOffsetX));
    const y = Math.max(8, Math.min(window.innerHeight - floatingToolbar.offsetHeight - 8, touch.clientY - toolbarOffsetY));
    floatingToolbar.style.left = x + 'px';
    floatingToolbar.style.top = y + 'px';
    floatingToolbar.style.bottom = 'auto';
    floatingToolbar.style.transform = 'none';
  }, { passive: false });
  window.addEventListener('touchend', () => { if (isDraggingToolbar) { isDraggingToolbar = false; floatingToolbar.style.transition = ''; } });

  // --- İLK ÇALIŞTIRMA ---
  try {
    const saved = JSON.parse(localStorage.getItem('trig_ders_board_color') || 'null');
    if (saved && saved.color) applyBoardColor(saved.color, saved.theme, saved.name);
  } catch (e) {}
  resizeAllCanvases();
  updateLessonUI();
  setTool('pen');
});
