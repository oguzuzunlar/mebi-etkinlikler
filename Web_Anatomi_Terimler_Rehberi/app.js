/* =====================================================================
   Web Anatomi Stüdyosu — Etkileşim Motoru & Canlı Düzenleyici
   ===================================================================== */
(function () {
  'use strict';

  const TERMS = window.WEB_TERMS || [];
  const CATEGORIES = window.WEB_TERM_CATEGORIES || {};
  const TERM_MAP = Object.create(null);
  TERMS.forEach((t, i) => { TERM_MAP[t.id] = { ...t, index: i }; });

  const VISITED_KEY = 'web_anatomi_visited_v1';
  const DEMO_STORAGE_KEY = 'novaweb_demo_pref';

  /* ---------- Uygulama Durumu ---------- */
  const state = {
    sourceMode: 'demo', // 'demo' | 'custom'
    inspectMode: true,
    pinsVisible: false,
    xrayActive: false,
    drawerOpen: false,
    activeCategory: 'all',
    searchQuery: '',
    selectedId: null,
    selectedEl: null,
    inspTab: 'explain',
    codeLang: 'html',
    visited: loadVisited(),
    liveOverrides: Object.create(null), // { [termId]: { [key]: { cssProp, value, targetSelector, label } } }
    urlQueryAlt: false,
    skeletonLoaded: false,
    domExtraCount: 0,
    viewport: 'desktop',
    quiz: null,

    // Kendi HTML'im modu
    customLoaded: false,
    customFileName: '',
    customHeadInfo: null,
    customDetectedMap: Object.create(null),
    customSelectedEl: null,
    customSelectedMatches: [],
    customOverrides: new Map(), // Element -> { origInline: Map<prop, val>, changes: Object }
    customOrigText: new WeakMap()
  };

  /* ---------- DOM Referansları ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const dom = {
    btnModeDemo: $('#btnModeDemo'),
    btnModeCustom: $('#btnModeCustom'),
    btnLoadNewHtml: $('#btnLoadNewHtml'),
    btnDrawer: $('#btnDrawer'),
    btnDrawerClose: $('#btnDrawerClose'),
    btnInspect: $('#btnInspect'),
    btnPins: $('#btnPins'),
    btnXray: $('#btnXray'),
    btnTourNext: $('#btnTourNext'),
    btnQuiz: $('#btnQuiz'),
    progressLabel: $('#progressLabel'),
    progressBarFill: $('#progressBarFill'),

    termDrawer: $('#termDrawer'),
    drawerCount: $('#drawerCount'),
    drawerCustomNotice: $('#drawerCustomNotice'),
    drawerSearch: $('#drawerSearch'),
    drawerFilters: $('#drawerFilters'),
    drawerList: $('#drawerList'),

    demoCanvas: $('#demoCanvas'),
    browserFrame: $('#browserFrame'),
    tabTitleText: $('.tab-title-text'),
    vpReadout: $('#vpReadout'),
    demoSite: $('#demoSite'),
    demoUrlBar: $('#demoUrlBar'),
    demoUrlQuery: $('#demoUrlQuery'),

    customSiteWrap: $('#customSiteWrap'),
    customEmptyState: $('#customEmptyState'),
    customDropzone: $('#customDropzone'),
    customFileInput: $('#customFileInput'),
    btnPickHtmlFile: $('#btnPickHtmlFile'),
    btnLoadSampleCustom: $('#btnLoadSampleCustom'),
    customHtmlInput: $('#customHtmlInput'),
    btnRenderPasted: $('#btnRenderPasted'),
    customFrameWrap: $('#customFrameWrap'),
    customFileLabel: $('#customFileLabel'),
    customStatsLabel: $('#customStatsLabel'),
    customHeadChips: $('#customHeadChips'),
    btnChangeCustomFile: $('#btnChangeCustomFile'),
    customFrame: $('#customFrame'),

    demoDdBtn: $('#demoDdBtn'),
    demoDdPanel: $('#demoDdPanel'),
    demoThemeBtn: $('#demoThemeBtn'),
    demoThemeIcon: $('#demoThemeIcon'),
    demoSkeletonCard: $('#demoSkeletonCard'),
    skeletonView: $('#skeletonView'),
    skeletonLoadedView: $('#skeletonLoadedView'),
    demoProgressText: $('#demoProgressText'),
    demoSignupForm: $('#demoSignupForm'),
    demoEmail: $('#demoEmail'),
    demoPassword: $('#demoPassword'),
    demoSwitchInput: $('#demoSwitchInput'),
    demoFormMsg: $('#demoFormMsg'),
    demoModalBackdrop: $('#demoModalBackdrop'),
    demoToastStack: $('#demoToastStack'),
    demoDomList: $('#demoDomList'),
    demoApiStatus: $('#demoApiStatus'),
    demoApiOutput: $('#demoApiOutput'),
    demoStorageOutput: $('#demoStorageOutput'),

    inspectorEmpty: $('#inspectorEmpty'),
    inspectorDetail: $('#inspectorDetail'),
    quickPickChips: $('#quickPickChips'),
    inspCatBadge: $('#inspCatBadge'),
    inspLevelBadge: $('#inspLevelBadge'),
    inspTitleEn: $('#inspTitleEn'),
    inspTitleTr: $('#inspTitleTr'),
    inspTagHint: $('#inspTagHint'),
    inspDetectedTags: $('#inspDetectedTags'),
    inspHierarchy: $('#inspHierarchy'),
    btnInspPrev: $('#btnInspPrev'),
    btnInspNext: $('#btnInspNext'),

    inspPaneExplain: $('#inspPaneExplain'),
    inspPaneCode: $('#inspPaneCode'),
    inspPanePlayground: $('#inspPanePlayground'),
    inspSummary: $('#inspSummary'),
    inspElemMetaBox: $('#inspElemMetaBox'),
    inspElemMetaGrid: $('#inspElemMetaGrid'),
    inspExplanation: $('#inspExplanation'),
    inspBoxDiagram: $('#inspBoxDiagram'),
    bmMarginVal: $('#bmMarginVal'),
    bmBorderVal: $('#bmBorderVal'),
    bmPaddingVal: $('#bmPaddingVal'),
    inspUseCases: $('#inspUseCases'),
    inspBestPractices: $('#inspBestPractices'),
    inspRelated: $('#inspRelated'),

    inspCodeContent: $('#inspCodeContent'),
    inspPropsBody: $('#inspPropsBody'),
    btnCopyCode: $('#btnCopyCode'),
    inspControls: $('#inspControls'),
    inspLiveCss: $('#inspLiveCss'),
    btnCopyLiveCss: $('#btnCopyLiveCss'),
    btnResetTerm: $('#btnResetTerm'),
    btnResetAll: $('#btnResetAll'),

    hoverBox: $('#hoverBox'),
    hoverLabel: $('#hoverLabel'),
    selectedBox: $('#selectedBox'),
    selectedLabel: $('#selectedLabel'),
    pinLayer: $('#pinLayer'),

    quizModal: $('#quizModal'),
    btnQuizClose: $('#btnQuizClose'),
    quizBody: $('#quizBody')
  };

  /* ---------- Yardımcılar ---------- */
  function loadVisited() {
    try {
      const raw = localStorage.getItem(VISITED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.filter((id) => TERM_MAP[id]) : []);
    } catch {
      return new Set();
    }
  }

  function saveVisited() {
    try {
      localStorage.setItem(VISITED_KEY, JSON.stringify(Array.from(state.visited)));
    } catch {
      /* ignore storage restrictions */
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normTr(str) {
    return String(str || '').toLocaleLowerCase('tr');
  }

  function camelToKebab(prop) {
    return String(prop).replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  }

  function rgbToHex(rgb) {
    if (!rgb || rgb === 'transparent') return '#0f172a';
    if (rgb.startsWith('#')) return rgb;
    const m = rgb.match(/\d+/g);
    if (!m || m.length < 3) return '#4f46e5';
    return '#' + m.slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  }

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'demo-toast-item';
    el.textContent = msg;
    dom.demoToastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 200ms';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function copyText(text, btn, defaultLabel) {
    const done = () => {
      if (btn) {
        btn.textContent = 'Kopyalandı ✓';
        setTimeout(() => { btn.textContent = defaultLabel; }, 1400);
      }
      showToast('Panoya kopyalandı!');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
    cb();
  }

  /* ---------- Tek Geçişli Güvenli Sözdizimi Renklendirici ---------- */
  function highlightCode(raw, lang) {
    const src = String(raw || '');
    if (lang === 'html') {
      const re = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z0-9:-]+)|(\s[a-zA-Z0-9:@-]+)(?==)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*')|(\/?>)/g;
      return tokenReplace(src, re, (m, com, tag, attr, str, close) => {
        if (com) return `<span class="tok-com">${escapeHtml(com)}</span>`;
        if (tag) return `<span class="tok-tag">${escapeHtml(tag)}</span>`;
        if (attr) return `<span class="tok-attr">${escapeHtml(attr)}</span>`;
        if (str) return `<span class="tok-str">${escapeHtml(str)}</span>`;
        return `<span class="tok-tag">${escapeHtml(close)}</span>`;
      });
    }
    if (lang === 'css') {
      const re = /(\/\*[\s\S]*?\*\/)|([@.#a-zA-Z0-9:_-][^{\n]*?(?=\s*\{))|([a-zA-Z-]+)(?=\s*:)|(-?\d+(?:\.\d+)?(?:px|rem|em|%|vw|vh|svh|dvh|ms|s|fr)?)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g;
      return tokenReplace(src, re, (m, com, sel, prop, num, str) => {
        if (com) return `<span class="tok-com">${escapeHtml(com)}</span>`;
        if (sel) return `<span class="tok-sel">${escapeHtml(sel)}</span>`;
        if (prop) return `<span class="tok-prop">${escapeHtml(prop)}</span>`;
        if (num) return `<span class="tok-num">${escapeHtml(num)}</span>`;
        if (str) return `<span class="tok-str">${escapeHtml(str)}</span>`;
        return escapeHtml(m);
      });
    }
    const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`)|\b(const|let|var|function|return|if|else|async|await|try|catch|new|true|false|null|throw|for|of)\b|(\b\d+(?:\.\d+)?\b)/g;
    return tokenReplace(src, re, (m, com, str, kw, num) => {
      if (com) return `<span class="tok-com">${escapeHtml(com)}</span>`;
      if (str) return `<span class="tok-str">${escapeHtml(str)}</span>`;
      if (kw) return `<span class="tok-kw">${escapeHtml(kw)}</span>`;
      if (num) return `<span class="tok-num">${escapeHtml(num)}</span>`;
      return escapeHtml(m);
    });
  }

  function tokenReplace(src, regex, replacer) {
    let out = '';
    let last = 0;
    let m;
    while ((m = regex.exec(src)) !== null) {
      if (m.index > last) {
        out += escapeHtml(src.slice(last, m.index));
      }
      out += replacer(...m);
      last = regex.lastIndex;
      if (m[0].length === 0) regex.lastIndex++;
    }
    if (last < src.length) {
      out += escapeHtml(src.slice(last));
    }
    return out;
  }

  /* ---------- İlerleme & Dizin ---------- */
  function updateProgress() {
    const count = state.visited.size;
    const total = TERMS.length;
    dom.progressLabel.textContent = `${count} / ${total}`;
    dom.progressBarFill.style.width = `${total ? Math.round((count / total) * 100) : 0}%`;
  }

  function renderQuickPicks() {
    const picks = ['hero-section', 'css-grid', 'box-model', 'cta-button', 'api-fetch', 'url-anatomy'];
    dom.quickPickChips.innerHTML = '';
    picks.forEach((id) => {
      const t = TERM_MAP[id];
      if (!t) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qp-chip';
      btn.textContent = t.termEn;
      btn.addEventListener('click', () => {
        if (state.sourceMode === 'custom' && state.customLoaded) {
          const matches = state.customDetectedMap[id] || [];
          if (matches.length > 0) {
            matches[0].scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
            selectCustomElement(matches[0], id);
          } else {
            showToast(`"${t.termEn}" terimi bu sayfada bulunamadı; Demo modunda inceleyebilirsin.`);
          }
        } else {
          selectTerm(id, { scroll: true });
        }
      });
      dom.quickPickChips.appendChild(btn);
    });
  }

  function renderDrawerFilters() {
    dom.drawerFilters.innerHTML = '';
    Object.keys(CATEGORIES).forEach((key) => {
      const cat = CATEGORIES[key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'df-chip' + (state.activeCategory === key ? ' is-active' : '');
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        state.activeCategory = key;
        renderDrawerFilters();
        renderDrawerList();
      });
      dom.drawerFilters.appendChild(btn);
    });
  }

  function renderDrawerList() {
    const q = normTr(state.searchQuery.trim());
    const filtered = TERMS.filter((t) => {
      const matchCat = state.activeCategory === 'all' || t.category === state.activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return normTr(`${t.termEn} ${t.termTr} ${t.tagHint} ${t.summary}`).includes(q);
    });

    const isCustomLoaded = state.sourceMode === 'custom' && state.customLoaded;
    dom.drawerCustomNotice.hidden = !isCustomLoaded;
    dom.drawerCount.textContent = isCustomLoaded
      ? `${filtered.length} terim · ${Object.keys(state.customDetectedMap).length} terim bu sayfada bulundu`
      : `${filtered.length} / ${TERMS.length} terim listeleniyor`;
    dom.drawerList.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.style.cssText = 'padding:12px;font-size:12px;color:#94a3b8;text-align:center;';
      empty.textContent = 'Aramanızla eşleşen teknik terim bulunamadı.';
      dom.drawerList.appendChild(empty);
      return;
    }

    filtered.forEach((t) => {
      const customMatches = isCustomLoaded ? (state.customDetectedMap[t.id] || []) : [];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dl-item'
        + (state.visited.has(t.id) ? ' is-visited' : '')
        + (state.selectedId === t.id ? ' is-selected' : '');
      btn.innerHTML = `
        <span class="dl-check" aria-hidden="true">${state.visited.has(t.id) ? '✓' : ''}</span>
        <span class="dl-info">
          <span class="dl-en">${escapeHtml(t.termEn)}</span>
          <span class="dl-tr">${escapeHtml(t.termTr)}</span>
        </span>
        ${customMatches.length ? `<span class="dl-count-pill" title="Bu sayfada ${customMatches.length} öğe eşleşti">${customMatches.length}</span>` : ''}`;
      btn.addEventListener('click', () => {
        if (isCustomLoaded) {
          if (customMatches.length > 0) {
            const firstEl = customMatches[0];
            firstEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
            selectCustomElement(firstEl, t.id);
          } else {
            showToast(`"${t.termEn}" terimi bu sayfada doğrudan tespit edilmedi.`);
          }
        } else {
          selectTerm(t.id, { scroll: true });
        }
        if (window.innerWidth < 900) toggleDrawer(false);
      });
      dom.drawerList.appendChild(btn);
    });
  }

  function toggleDrawer(force) {
    state.drawerOpen = typeof force === 'boolean' ? force : !state.drawerOpen;
    dom.termDrawer.classList.toggle('is-open', state.drawerOpen);
    dom.termDrawer.setAttribute('aria-hidden', String(!state.drawerOpen));
    dom.btnDrawer.classList.toggle('is-on', state.drawerOpen);
    dom.btnDrawer.setAttribute('aria-expanded', String(state.drawerOpen));
  }

  /* ---------- Terim Seçimi & Sağ Panel ---------- */
  function findTermElement(id) {
    return $(`[data-term="${id}"]`, dom.browserFrame);
  }

  function selectTerm(id, opts = {}) {
    const term = TERM_MAP[id];
    if (!term) return;

    state.selectedId = id;
    state.selectedEl = (opts.element && opts.element.dataset && opts.element.dataset.term === id)
      ? opts.element
      : findTermElement(id);

    if (!state.visited.has(id)) {
      state.visited.add(id);
      saveVisited();
      updateProgress();
    }

    if (opts.scroll && state.selectedEl) {
      state.selectedEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      setTimeout(syncOverlays, 260);
    }

    dom.inspectorEmpty.hidden = true;
    dom.inspectorDetail.hidden = false;

    const cat = CATEGORIES[term.category] || { label: term.category, color: '#818cf8' };
    dom.inspCatBadge.textContent = cat.label;
    dom.inspCatBadge.style.color = cat.color;
    dom.inspLevelBadge.textContent = term.level;
    dom.inspTitleEn.textContent = term.termEn;
    dom.inspTitleTr.textContent = term.termTr;
    dom.inspTagHint.textContent = term.tagHint;
    dom.inspDetectedTags.hidden = true;
    dom.inspElemMetaBox.hidden = true;
    updateCodeTabLabels('demo');

    renderHierarchy(term);
    renderExplainTab(term);
    renderCodeTab(term);
    renderPlaygroundTab(term);
    renderDrawerList();
    syncOverlays();
    if (state.pinsVisible) renderPins();
  }

  function clearSelection() {
    state.selectedId = null;
    state.selectedEl = null;
    state.customSelectedEl = null;
    state.customSelectedMatches = [];
    dom.inspectorDetail.hidden = true;
    dom.inspectorEmpty.hidden = false;
    dom.inspDetectedTags.hidden = true;
    dom.inspElemMetaBox.hidden = true;
    dom.selectedBox.hidden = true;
    dom.hoverBox.hidden = true;
    renderDrawerList();
    if (state.pinsVisible) renderPins();
  }

  function renderHierarchy(term) {
    dom.inspHierarchy.innerHTML = '';
    const children = TERMS.filter((t) => t.parentId === term.id);

    if (!term.parentId && children.length === 0) return;

    if (term.parentId && TERM_MAP[term.parentId]) {
      const parent = TERM_MAP[term.parentId];
      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'hier-link';
      pBtn.textContent = `↑ ${parent.termEn}`;
      pBtn.addEventListener('click', () => selectTerm(parent.id, { scroll: true }));
      dom.inspHierarchy.appendChild(pBtn);
    }

    if (children.length > 0) {
      const sep = document.createElement('span');
      sep.textContent = 'Alt öğeler:';
      dom.inspHierarchy.appendChild(sep);
      children.slice(0, 3).forEach((ch) => {
        const cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.className = 'hier-link';
        cBtn.textContent = ch.termEn;
        cBtn.addEventListener('click', () => selectTerm(ch.id, { scroll: true }));
        dom.inspHierarchy.appendChild(cBtn);
      });
    }
  }

  function renderExplainTab(term) {
    dom.inspSummary.textContent = term.summary;
    dom.inspExplanation.textContent = term.explanation;

    dom.inspBoxDiagram.hidden = term.id !== 'box-model';
    if (term.id === 'box-model') updateBoxModelDiagram();

    dom.inspUseCases.innerHTML = term.useCases.map((u) => `<li>${escapeHtml(u)}</li>`).join('');
    dom.inspBestPractices.innerHTML = term.bestPractices.map((b) => `<li>${escapeHtml(b)}</li>`).join('');

    dom.inspRelated.innerHTML = '';
    (term.related || []).forEach((rid) => {
      const rt = TERM_MAP[rid];
      if (!rt) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'rel-chip';
      chip.textContent = rt.termEn;
      chip.addEventListener('click', () => selectTerm(rid, { scroll: true }));
      dom.inspRelated.appendChild(chip);
    });
  }

  function updateBoxModelDiagram() {
    const el = findTermElement('box-model');
    if (!el) return;
    const cs = getComputedStyle(el);
    dom.bmMarginVal.textContent = cs.marginTop;
    dom.bmBorderVal.textContent = cs.borderTopWidth;
    dom.bmPaddingVal.textContent = cs.paddingTop;
  }

  function renderCodeTab(term) {
    $$('.lang-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === state.codeLang);
    });
    const codeText = (term.code && term.code[state.codeLang]) || '// Bu dilde ek örnek yok.';
    dom.inspCodeContent.innerHTML = highlightCode(codeText, state.codeLang);

    dom.inspPropsBody.innerHTML = (term.propertiesGuide || []).map((p) => `
      <tr>
        <td>${escapeHtml(p.prop)}</td>
        <td>${escapeHtml(p.values)}</td>
        <td>${escapeHtml(p.desc)}</td>
      </tr>`).join('');
  }

  function setInspTab(tabName) {
    state.inspTab = tabName;
    $$('.insp-tab').forEach((btn) => {
      const active = btn.dataset.inspTab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    dom.inspPaneExplain.hidden = tabName !== 'explain';
    dom.inspPaneCode.hidden = tabName !== 'code';
    dom.inspPanePlayground.hidden = tabName !== 'playground';
  }

  /* ---------- Canlı Özellik Düzenleyici (Playground) ---------- */
  function getControlTarget(term, ctrl) {
    const baseEl = state.selectedEl && state.selectedEl.dataset.term === term.id
      ? state.selectedEl
      : findTermElement(term.id);
    if (!ctrl.targetSelector) return baseEl;
    return (baseEl && $(ctrl.targetSelector, baseEl)) || $(ctrl.targetSelector, dom.browserFrame);
  }

  function applyControlValue(term, ctrl, rawValue) {
    const target = getControlTarget(term, ctrl);
    if (!target) return;

    const unit = ctrl.unit || '';
    const finalVal = (ctrl.type === 'range') ? `${rawValue}${unit}` : rawValue;

    if (!state.liveOverrides[term.id]) {
      state.liveOverrides[term.id] = Object.create(null);
    }

    const overrideKey = `${ctrl.targetSelector || 'self'}::${ctrl.cssProp}`;

    if (ctrl.cssProp === 'backdropFilterBlur') {
      const v = `blur(${rawValue}px)`;
      target.style.backdropFilter = v;
      target.style.webkitBackdropFilter = v;
      state.liveOverrides[term.id][overrideKey] = { cssProp: 'backdrop-filter', value: v, targetSelector: ctrl.targetSelector };
    } else if (ctrl.cssProp === 'avatarSize') {
      target.style.width = `${rawValue}px`;
      target.style.height = `${rawValue}px`;
      state.liveOverrides[term.id][overrideKey] = { cssProp: 'width / height', value: `${rawValue}px`, targetSelector: ctrl.targetSelector };
    } else if (ctrl.cssProp === 'progressPct') {
      target.style.width = `${rawValue}%`;
      const track = findTermElement('progress-bar');
      if (track) track.setAttribute('aria-valuenow', String(rawValue));
      if (dom.demoProgressText) dom.demoProgressText.textContent = `%${rawValue}`;
      state.liveOverrides[term.id][overrideKey] = { cssProp: 'width', value: `${rawValue}%`, targetSelector: ctrl.targetSelector };
    } else {
      target.style[ctrl.cssProp] = finalVal;
      state.liveOverrides[term.id][overrideKey] = { cssProp: camelToKebab(ctrl.cssProp), value: finalVal, targetSelector: ctrl.targetSelector };
    }

    if (term.id === 'box-model') updateBoxModelDiagram();
    renderLiveCss(term);
    syncOverlays();
  }

  function renderLiveCss(term) {
    const entries = Object.values(state.liveOverrides[term.id] || {});
    if (entries.length === 0) {
      dom.inspLiveCss.textContent = '/* Henüz değişiklik yapılmadı */';
      return;
    }
    const grouped = Object.create(null);
    entries.forEach((e) => {
      const sel = e.targetSelector || `[data-term="${term.id}"]`;
      if (!grouped[sel]) grouped[sel] = [];
      grouped[sel].push(`  ${e.cssProp}: ${e.value};`);
    });
    const cssText = Object.keys(grouped)
      .map((sel) => `${sel} {\n${grouped[sel].join('\n')}\n}`)
      .join('\n\n');
    dom.inspLiveCss.innerHTML = highlightCode(cssText, 'css');
  }

  function renderPlaygroundTab(term) {
    dom.inspControls.innerHTML = '';
    const controls = term.controls || [];

    controls.forEach((ctrl) => {
      const wrap = document.createElement('div');
      wrap.className = 'pg-ctrl';

      if (ctrl.type === 'action') {
        wrap.innerHTML = `<div class="pg-ctrl-row"><span>${escapeHtml(ctrl.label)}</span></div>`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pg-action-btn';
        btn.textContent = ctrl.buttonText;
        btn.addEventListener('click', () => runDemoAction(ctrl.actionId));
        wrap.appendChild(btn);
      } else if (ctrl.type === 'range') {
        const valSpan = document.createElement('span');
        valSpan.className = 'pg-val';
        const overrideKey = `${ctrl.targetSelector || 'self'}::${ctrl.cssProp}`;
        const existing = state.liveOverrides[term.id]?.[overrideKey]?.value;
        const currentNum = existing ? parseFloat(existing) : ctrl.defaultVal;
        valSpan.textContent = `${currentNum}${ctrl.unit || ''}`;

        const row = document.createElement('div');
        row.className = 'pg-ctrl-row';
        row.innerHTML = `<span>${escapeHtml(ctrl.label)}</span>`;
        row.appendChild(valSpan);

        const input = document.createElement('input');
        input.type = 'range';
        input.min = ctrl.min;
        input.max = ctrl.max;
        input.step = ctrl.step;
        input.value = currentNum;
        input.addEventListener('input', () => {
          valSpan.textContent = `${input.value}${ctrl.unit || ''}`;
          applyControlValue(term, ctrl, input.value);
        });
        wrap.appendChild(row);
        wrap.appendChild(input);
      } else if (ctrl.type === 'color') {
        const valSpan = document.createElement('span');
        valSpan.className = 'pg-val';
        const overrideKey = `${ctrl.targetSelector || 'self'}::${ctrl.cssProp}`;
        const existing = state.liveOverrides[term.id]?.[overrideKey]?.value;
        const startColor = existing ? rgbToHex(existing) : (ctrl.defaultVal && ctrl.defaultVal.startsWith('#') ? ctrl.defaultVal : '#4f46e5');
        valSpan.textContent = startColor;

        const row = document.createElement('div');
        row.className = 'pg-ctrl-row';
        row.innerHTML = `<span>${escapeHtml(ctrl.label)}</span>`;
        row.appendChild(valSpan);

        const input = document.createElement('input');
        input.type = 'color';
        input.value = startColor;
        input.addEventListener('input', () => {
          valSpan.textContent = input.value;
          applyControlValue(term, ctrl, input.value);
        });
        wrap.appendChild(row);
        wrap.appendChild(input);
      } else if (ctrl.type === 'select') {
        const row = document.createElement('div');
        row.className = 'pg-ctrl-row';
        row.innerHTML = `<span>${escapeHtml(ctrl.label)}</span>`;

        const select = document.createElement('select');
        const overrideKey = `${ctrl.targetSelector || 'self'}::${ctrl.cssProp}`;
        const existing = state.liveOverrides[term.id]?.[overrideKey]?.value || ctrl.defaultVal;
        ctrl.options.forEach((opt) => {
          const o = document.createElement('option');
          o.value = opt.value;
          o.textContent = opt.label;
          if (opt.value === existing) o.selected = true;
          select.appendChild(o);
        });
        select.addEventListener('change', () => applyControlValue(term, ctrl, select.value));
        wrap.appendChild(row);
        wrap.appendChild(select);
      }

      dom.inspControls.appendChild(wrap);
    });

    renderLiveCss(term);
  }

  function resetTermStyles(termId) {
    const term = TERM_MAP[termId];
    if (!term) return;
    (term.controls || []).forEach((ctrl) => {
      if (ctrl.type === 'action') return;
      const target = getControlTarget(term, ctrl);
      if (!target) return;
      if (ctrl.cssProp === 'backdropFilterBlur') {
        target.style.backdropFilter = '';
        target.style.webkitBackdropFilter = '';
      } else if (ctrl.cssProp === 'avatarSize') {
        target.style.width = '';
        target.style.height = '';
      } else if (ctrl.cssProp === 'progressPct') {
        target.style.width = '68%';
        const track = findTermElement('progress-bar');
        if (track) track.setAttribute('aria-valuenow', '68');
        if (dom.demoProgressText) dom.demoProgressText.textContent = '%68';
      } else {
        target.style[ctrl.cssProp] = '';
      }
    });
    delete state.liveOverrides[termId];
    if (state.selectedId === termId) {
      renderPlaygroundTab(term);
      if (termId === 'box-model') updateBoxModelDiagram();
    }
    syncOverlays();
  }

  function resetAllStyles() {
    TERMS.forEach((t) => resetTermStyles(t.id));
    showToast('Tüm canlı stil değişiklikleri sıfırlandı.');
  }

  /* ---------- Demo Etkileşim Aksiyonları ---------- */
  function setViewport(vp) {
    state.viewport = vp;
    dom.browserFrame.classList.remove('vp-desktop', 'vp-tablet', 'vp-mobile');
    dom.browserFrame.classList.add(`vp-${vp}`);
    $$('.vp-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.vp === vp));
    const labels = {
      desktop: 'Masaüstü · 100%',
      tablet: 'Tablet · 768px',
      mobile: 'Mobil · 390px'
    };
    dom.vpReadout.textContent = labels[vp] || vp;
    setTimeout(() => {
      syncOverlays();
      if (state.pinsVisible) renderPins();
    }, 300);
  }

  function toggleDemoTheme() {
    const isDark = dom.demoSite.classList.toggle('demo-dark');
    dom.demoThemeIcon.textContent = isDark ? '☀️' : '🌙';
    dom.demoThemeBtn.setAttribute('aria-pressed', String(isDark));
    showToast(isDark ? 'Demo site: Karanlık Tema etkin' : 'Demo site: Aydınlık Tema etkin');
  }

  function toggleDemoDropdown(force) {
    const isOpen = typeof force === 'boolean' ? force : dom.demoDdPanel.hidden;
    dom.demoDdPanel.hidden = !isOpen;
    dom.demoDdBtn.setAttribute('aria-expanded', String(isOpen));
  }

  function toggleSkeleton() {
    state.skeletonLoaded = !state.skeletonLoaded;
    dom.skeletonView.hidden = state.skeletonLoaded;
    dom.skeletonLoadedView.hidden = !state.skeletonLoaded;
    dom.demoSkeletonCard.setAttribute('aria-busy', String(!state.skeletonLoaded));
    showToast(state.skeletonLoaded ? 'Veri yüklendi: Skeleton kaldırıldı.' : 'Yükleniyor durumu: Skeleton aktif.');
  }

  function simulateApiFetch() {
    dom.demoApiStatus.textContent = 'Yükleniyor...';
    dom.demoApiStatus.className = 'infra-chip';
    dom.demoApiOutput.textContent = '// GET /api/v1/kurslar?limit=2 isteği gönderildi...';
    setTimeout(() => {
      const payload = {
        status: 200,
        latencyMs: 142,
        data: [
          { id: 1, title: 'CSS Grid & Flexbox', level: 'Temel' },
          { id: 2, title: 'Modern DOM & Fetch API', level: 'Orta' }
        ]
      };
      dom.demoApiStatus.textContent = '200 OK';
      dom.demoApiStatus.className = 'infra-chip chip-ok';
      dom.demoApiOutput.textContent = JSON.stringify(payload, null, 2);
      showToast('REST API yanıtı alındı (200 OK)');
    }, 520);
  }

  function renderDemoStorage() {
    try {
      const val = localStorage.getItem(DEMO_STORAGE_KEY);
      dom.demoStorageOutput.textContent = val
        ? `Anahtar: ${DEMO_STORAGE_KEY}\nDeğer:\n${val}`
        : 'Kayıtlı demo veri yok.';
    } catch {
      dom.demoStorageOutput.textContent = 'Tarayıcı depolamaya erişim kapalı.';
    }
  }

  function runDemoAction(actionId) {
    switch (actionId) {
      case 'toggle-url-query':
        state.urlQueryAlt = !state.urlQueryAlt;
        dom.demoUrlQuery.textContent = state.urlQueryAlt
          ? '?sayfa=2&tema=koyu&filtre=css'
          : '?seviye=temel&siralama=populer';
        showToast('URL query parametresi güncellendi.');
        break;
      case 'vp-desktop': setViewport('desktop'); break;
      case 'vp-tablet': setViewport('tablet'); break;
      case 'vp-mobile': setViewport('mobile'); break;
      case 'toggle-demo-theme': toggleDemoTheme(); break;
      case 'toggle-demo-dropdown': toggleDemoDropdown(); break;
      case 'toggle-skeleton': toggleSkeleton(); break;
      case 'toggle-all-accordion': {
        const items = $$('.demo-acc-item');
        const anyClosed = items.some((d) => !d.open);
        items.forEach((d) => { d.open = anyClosed; });
        break;
      }
      case 'toggle-demo-switch':
        dom.demoSwitchInput.checked = !dom.demoSwitchInput.checked;
        showToast(dom.demoSwitchInput.checked ? 'Bildirim anahtarı: Açık' : 'Bildirim anahtarı: Kapalı');
        break;
      case 'open-demo-modal':
        dom.demoModalBackdrop.hidden = false;
        $('#demoModalCloseBtn').focus();
        break;
      case 'send-demo-toast':
        showToast('Bu bir Toast (Snackbar) anlık bildirimidir!');
        break;
      case 'test-a11y-focus': {
        const btn = $('#demoA11yFocusBtn');
        btn.focus();
        showToast('Odak halkası (:focus-visible) vurgulandı.');
        break;
      }
      case 'append-dom-node': {
        state.domExtraCount++;
        const li = document.createElement('li');
        li.className = 'node-new';
        li.textContent = `<section id="s${state.domExtraCount}"> yeni düğüm </section>`;
        dom.demoDomList.appendChild(li);
        showToast('DOM ağacına yeni düğüm eklendi.');
        break;
      }
      case 'simulate-api-fetch': simulateApiFetch(); break;
      case 'save-demo-storage':
        try {
          localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify({
            theme: dom.demoSite.classList.contains('demo-dark') ? 'dark' : 'light',
            visitedCount: state.visited.size,
            savedAt: new Date().toLocaleTimeString('tr-TR')
          }, null, 2));
        } catch { /* ignore */ }
        renderDemoStorage();
        showToast('localStorage üzerine kaydedildi.');
        break;
      case 'clear-demo-storage':
        try { localStorage.removeItem(DEMO_STORAGE_KEY); } catch { /* ignore */ }
        renderDemoStorage();
        showToast('Demo localStorage anahtarı temizlendi.');
        break;
    }
  }

  /* =====================================================================
     KENDİ HTML'İM MODU — YÜKLEME, OTOMATİK TESPİT & EVRENSEL EDİTÖR
     ===================================================================== */
  const SAMPLE_CUSTOM_HTML = `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Kendi HTML'im modunu test etmek için örnek geliştirici portföy sayfası." />
  <title>Deniz Kaya — Frontend Geliştirici Portföyü</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; }
    .banner { background: #0f172a; color: #38bdf8; text-align: center; padding: 8px 16px; font-size: 12px; font-weight: 600; }
    header { position: sticky; top: 0; z-index: 20; display: flex; justify-content: space-between; align-items: center; padding: 14px 28px; background: rgba(255,255,255,0.92); backdrop-filter: blur(10px); border-bottom: 1px solid #e2e8f0; }
    .logo { font-weight: 800; font-size: 18px; color: #4f46e5; text-decoration: none; }
    nav { display: flex; gap: 16px; }
    nav a { text-decoration: none; color: #475569; font-size: 14px; font-weight: 600; }
    main { max-width: 980px; margin: 0 auto; padding: 32px 20px; }
    .hero { display: grid; grid-template-columns: 1.3fr 0.7fr; gap: 24px; align-items: center; padding: 36px; border-radius: 20px; background: linear-gradient(135deg, #eef2ff, #ecfeff); border: 1px solid #c7d2fe; margin-bottom: 28px; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; background: #4f46e5; color: #fff; font-size: 11px; font-weight: 700; margin-bottom: 12px; }
    h1 { margin: 0 0 12px; font-size: 32px; line-height: 1.15; }
    .hero p { margin: 0 0 20px; color: #475569; line-height: 1.55; }
    .cta { display: inline-block; padding: 11px 22px; border-radius: 10px; border: none; background: #4f46e5; color: #fff; font-weight: 700; cursor: pointer; box-shadow: 0 8px 20px -6px rgba(79,70,229,0.5); }
    .ghost { margin-left: 8px; padding: 10px 18px; border-radius: 10px; border: 1.5px solid #cbd5e1; background: transparent; color: #0f172a; font-weight: 600; cursor: pointer; }
    .hero-card { background: rgba(255,255,255,0.75); backdrop-filter: blur(12px); border: 1px solid #fff; border-radius: 16px; padding: 20px; box-shadow: 0 14px 30px -12px rgba(15,23,42,0.16); }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 28px; }
    .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; box-shadow: 0 4px 12px rgba(15,23,42,0.04); }
    .card h3 { margin: 0 0 8px; font-size: 16px; }
    .card p { margin: 0; font-size: 13px; color: #64748b; line-height: 1.5; }
    progress { width: 100%; height: 10px; margin-top: 12px; accent-color: #4f46e5; }
    details { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 16px; margin-bottom: 10px; }
    summary { font-weight: 700; cursor: pointer; }
    form { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; margin-top: 24px; display: flex; flex-wrap: wrap; gap: 12px; align-items: end; }
    .field { flex: 1; min-width: 180px; display: flex; flex-direction: column; gap: 4px; }
    label { font-size: 12px; font-weight: 600; color: #475569; }
    input { padding: 9px 12px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 13px; }
    footer { background: #0f172a; color: #94a3b8; text-align: center; padding: 24px; margin-top: 32px; font-size: 12px; }
    @media (max-width: 680px) { .hero, .grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <div class="banner" role="region" aria-label="Duyuru">🚀 Bu örnek sayfa üzerinde herhangi bir öğeye tıklayarak gerçek HTML ve CSS kodunu incele!</div>
  <header>
    <a href="#" class="logo">Deniz.dev</a>
    <nav aria-label="Ana menü">
      <a href="#projeler">Projeler</a>
      <a href="#sss">SSS</a>
      <a href="#iletisim">İletişim</a>
    </nav>
  </header>
  <main>
    <section class="hero">
      <div>
        <span class="badge">Açık Kaynak</span>
        <h1>Kullanıcı Odaklı Web Arayüzleri Üretiyorum</h1>
        <p>Bu şablon kendi HTML dosyalarını nasıl tarayacağımızı göstermek için oluşturuldu. Canlı Düzenle sekmesinden renkleri, boşlukları ve grid sütunlarını anında değiştir!</p>
        <button class="cta" type="button">Projeleri Gör</button>
        <button class="ghost" type="button">CV İndir</button>
      </div>
      <aside class="hero-card">
        <h3>Özet Metrikler</h3>
        <p>18 tamamlanan proje · WCAG AA uyumlu tasarım sistemi.</p>
        <progress value="82" max="100"></progress>
      </aside>
    </section>

    <section id="projeler" class="grid">
      <article class="card">
        <h3>E-Ticaret Arayüzü</h3>
        <p>CSS Grid, filtreleme çubuğu ve responsive ürün kartları.</p>
      </article>
      <article class="card">
        <h3>Analitik Paneli</h3>
        <p>Flexbox araç çubukları, koyu tema ve erişilebilir grafikler.</p>
      </article>
      <article class="card">
        <h3>Tasarım Sistemi</h3>
        <p>Tekrar kullanılabilir buton, rozet, modal ve form kütüphanesi.</p>
      </article>
    </section>

    <section id="sss">
      <details open>
        <summary>Kendi CSS dosyam varsa nasıl yüklerim?</summary>
        <p>Dosya Seç penceresinde <code>.html</code> dosyanla birlikte <code>.css</code> ve <code>.js</code> dosyalarını da seçersen otomatik olarak sayfa içine gömülür.</p>
      </details>
      <details>
        <summary>Yaptığım değişiklikler orijinal dosyamı bozar mı?</summary>
        <p>Hayır. Tüm değişiklikler yalnızca tarayıcı belleğindeki önizlemede uygulanır.</p>
      </details>
    </section>

    <form id="iletisim">
      <div class="field">
        <label for="mail">E-posta</label>
        <input id="mail" type="email" placeholder="merhaba@ornek.com" required />
      </div>
      <button class="cta" type="submit">Mesaj Gönder</button>
    </form>
  </main>
  <footer>© 2026 Deniz Kaya — Kendi HTML'im Örnek Şablonu</footer>
</body>
</html>`;

  function updateCodeTabLabels(mode) {
    const labels = mode === 'custom'
      ? { html: 'Gerçek HTML', css: 'Hesaplanan CSS', js: 'Referans Kod' }
      : { html: 'HTML', css: 'CSS', js: 'JS' };
    $$('.lang-tab').forEach((btn) => {
      if (labels[btn.dataset.lang]) btn.textContent = labels[btn.dataset.lang];
    });
  }

  function setSourceMode(mode) {
    state.sourceMode = mode;
    const isCustom = mode === 'custom';

    dom.btnModeDemo.classList.toggle('is-active', !isCustom);
    dom.btnModeDemo.setAttribute('aria-pressed', String(!isCustom));
    dom.btnModeCustom.classList.toggle('is-active', isCustom);
    dom.btnModeCustom.setAttribute('aria-pressed', String(isCustom));

    dom.demoSite.hidden = isCustom;
    dom.customSiteWrap.hidden = !isCustom;
    dom.btnLoadNewHtml.hidden = !(isCustom && state.customLoaded);

    if (isCustom) {
      dom.tabTitleText.textContent = state.customLoaded
        ? (state.customHeadInfo?.title || state.customFileName)
        : 'Kendi HTML Sayfanı Yükle';
      dom.demoUrlBar.innerHTML = `<span class="url-lock" aria-hidden="true">📄</span><span class="url-protocol">local://</span><span class="url-domain">${escapeHtml(state.customFileName || 'dosya-sec.html')}</span>`;
      updateCodeTabLabels('custom');
    } else {
      dom.tabTitleText.textContent = 'NovaWeb Akademi — Modern Web';
      dom.demoUrlBar.innerHTML = `<span class="url-lock" aria-hidden="true">🔒</span><span class="url-protocol">https://</span><span class="url-sub">akademi.</span><span class="url-domain">novaweb.dev</span><span class="url-path">/kurslar/frontend</span><span id="demoUrlQuery" class="url-query">${state.urlQueryAlt ? '?sayfa=2&amp;tema=koyu&amp;filtre=css' : '?seviye=temel&amp;siralama=populer'}</span><span class="url-hash">#bilesenler</span>`;
      dom.demoUrlQuery = $('#demoUrlQuery');
      updateCodeTabLabels('demo');
    }

    clearSelection();
    renderDrawerList();
    if (state.pinsVisible) renderPins();
  }

  function inlineExternalAssets(htmlText, assetMap) {
    let result = String(htmlText || '');
    // <link rel="stylesheet" href="..."> -> <style>...</style>
    result = result.replace(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*href=["']([^"']+)["'][^>]*\/?>/gi, (full, href) => {
      const base = href.split(/[?#]/)[0].split('/').pop().toLowerCase();
      if (assetMap.css[base]) {
        return `<style data-inlined="${escapeHtml(base)}">\n${assetMap.css[base]}\n</style>`;
      }
      return full;
    });
    // href önce gelmiş olabilir
    result = result.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']?stylesheet["']?[^>]*\/?>/gi, (full, href) => {
      const base = href.split(/[?#]/)[0].split('/').pop().toLowerCase();
      if (assetMap.css[base]) {
        return `<style data-inlined="${escapeHtml(base)}">\n${assetMap.css[base]}\n</style>`;
      }
      return full;
    });
    // <script src="..."></script> -> inline script
    result = result.replace(/<script\b[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (full, src) => {
      const base = src.split(/[?#]/)[0].split('/').pop().toLowerCase();
      if (assetMap.js[base]) {
        const safeJs = assetMap.js[base].replace(/<\/script/gi, '<\\/script');
        return `<script data-inlined="${escapeHtml(base)}">\n${safeJs}\n<\/script>`;
      }
      return full;
    });
    return result;
  }

  async function loadCustomFiles(fileList) {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    const htmlFile = files.find((f) => /\.html?$/i.test(f.name));
    if (!htmlFile) {
      showToast('Lütfen en az bir .html veya .htm dosyası seçin.');
      return;
    }

    const assetMap = { css: Object.create(null), js: Object.create(null) };
    let inlinedCount = 0;

    for (const f of files) {
      const lower = f.name.toLowerCase();
      if (/\.css$/.test(lower)) {
        assetMap.css[lower] = await f.text();
        inlinedCount++;
      } else if (/\.js$/.test(lower)) {
        assetMap.js[lower] = await f.text();
        inlinedCount++;
      }
    }

    let htmlText = await htmlFile.text();
    if (inlinedCount > 0) {
      htmlText = inlineExternalAssets(htmlText, assetMap);
    }

    loadCustomHtml(htmlText, htmlFile.name);
    if (inlinedCount > 0) {
      showToast(`${htmlFile.name} + ${inlinedCount} ek dosya (CSS/JS) yüklendi.`);
    }
  }

  function showCustomEmptyState() {
    dom.customEmptyState.hidden = false;
    dom.customFrameWrap.hidden = true;
    dom.btnLoadNewHtml.hidden = true;
    clearSelection();
  }

  function loadCustomHtml(rawHtml, fileName) {
    if (!rawHtml || !rawHtml.trim()) {
      showToast('Lütfen geçerli bir HTML içeriği girin.');
      return;
    }

    state.customFileName = fileName || 'yapistirilan-sayfa.html';
    state.customLoaded = true;
    state.customOverrides = new Map();
    state.customOrigText = new WeakMap();
    state.customDetectedMap = Object.create(null);

    setSourceMode('custom');
    dom.customEmptyState.hidden = true;
    dom.customFrameWrap.hidden = false;
    dom.btnLoadNewHtml.hidden = false;
    dom.customFileLabel.textContent = state.customFileName;

    dom.customFrame.onload = () => {
      try {
        const doc = dom.customFrame.contentDocument;
        const win = dom.customFrame.contentWindow;
        if (!doc || !win) {
          showToast('Sayfa içeriğine erişilemedi.');
          return;
        }
        attachCustomFrame(doc, win);
        scanCustomDocument(doc, win);
        syncCustomXray();
        syncOverlays();
        if (state.pinsVisible) renderPins();
      } catch (err) {
        showToast('HTML tarama hatası: ' + err.message);
      }
    };

    dom.customFrame.srcdoc = rawHtml;
  }

  function analyzeCustomElement(el, win) {
    if (!el || el.nodeType !== 1) return ['dom-tree'];
    const matches = [];
    const add = (id) => { if (TERM_MAP[id] && !matches.includes(id)) matches.push(id); };

    const tag = el.tagName.toUpperCase();
    const clsId = normTr(`${typeof el.className === 'string' ? el.className : ''} ${el.id || ''}`);
    const role = (el.getAttribute('role') || '').toLowerCase();
    const cs = win.getComputedStyle(el);

    // 1. Semantik HTML5 etiketleri
    if (tag === 'HEADER') add('header-navbar');
    if (tag === 'NAV') add('nav-links');
    if (tag === 'ASIDE') add('sidebar');
    if (tag === 'FOOTER') add('footer');
    if (tag === 'DETAILS' || tag === 'SUMMARY') add('accordion');
    if (tag === 'DIALOG' || role === 'dialog' || role === 'alertdialog') add('modal-dialog');
    if (tag === 'PROGRESS' || role === 'progressbar') add('progress-bar');
    if (tag === 'FORM') add('form-validation');
    if (tag === 'IMG' || tag === 'PICTURE') add('lazy-image');
    if (tag === 'SVG' || tag === 'svg') add('brand-logo');
    if (/^H[1-6]$/.test(tag) || tag === 'P' || tag === 'BLOCKQUOTE') add('typography');

    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'LABEL') {
      const inpType = (el.getAttribute('type') || '').toLowerCase();
      if (inpType === 'search' || role === 'search') add('search-bar');
      else if (role === 'switch') add('toggle-switch');
      else add('form-validation');
    }

    if (tag === 'BUTTON' || (tag === 'A' && /btn|button|cta/.test(clsId))) {
      if (/ghost|secondary|outline/.test(clsId)) add('secondary-button');
      else add('cta-button');
    } else if (tag === 'A') {
      if (el.closest('nav')) add('nav-links');
      const href = el.getAttribute('href') || '';
      if (href.startsWith('http') || href.includes('?') || href.includes('#')) add('url-anatomy');
    }

    // 2. ARIA & erişilebilirlik ipuçları
    if (role === 'tablist' || role === 'tab' || role === 'tabpanel') add('tabs-component');
    if (role === 'tooltip') add('tooltip-trigger');
    if (role === 'status' || el.getAttribute('aria-live')) add('toast-notification');
    if (role === 'search') add('search-bar');
    if (el.hasAttribute('aria-expanded') || el.hasAttribute('aria-haspopup')) add('dropdown-menu');
    if (el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby') || el.hasAttribute('aria-describedby') || el.hasAttribute('aria-current') || el.hasAttribute('role')) {
      add('a11y-aria');
    }

    // 3. Sınıf / ID desenleri
    if (/announcement|banner|topbar/.test(clsId)) add('announcement-bar');
    if (/breadcrumb/.test(clsId)) add('breadcrumb');
    if (/hero|jumbotron/.test(clsId)) add('hero-section');
    if (/container|wrapper/.test(clsId)) add('container');
    if (/avatar|profile-pic/.test(clsId)) add('avatar-profile');
    if (/badge|pill|chip|tag/.test(clsId)) add('badge-pill');
    if (/card/.test(clsId)) add('card-component');
    if (/dropdown|menu/.test(clsId)) add('dropdown-menu');
    if (/tooltip/.test(clsId)) add('tooltip-trigger');
    if (/skeleton|shimmer/.test(clsId)) add('skeleton-loader');
    if (/toast|snackbar|notif/.test(clsId)) add('toast-notification');
    if (/modal|popup|dialog/.test(clsId)) add('modal-dialog');
    if (/pagination|pager/.test(clsId)) add('pagination');
    if (/switch|toggle/.test(clsId)) add('toggle-switch');
    if (/theme/.test(clsId)) add('theme-toggle');
    if (/logo|brand/.test(clsId)) add('brand-logo');
    if (/sidebar|drawer/.test(clsId)) add('sidebar');

    // 4. Hesaplanmış CSS desenleri
    if (cs.display === 'grid' || cs.display === 'inline-grid') add('css-grid');
    if (cs.display === 'flex' || cs.display === 'inline-flex') add('flexbox');
    if (cs.position === 'sticky' || cs.position === 'fixed') add('header-navbar');
    if (cs.zIndex && cs.zIndex !== 'auto' && Number(cs.zIndex) > 0) add('z-index-stack');
    if (cs.backdropFilter && cs.backdropFilter !== 'none') add('glass-card');
    if (cs.animationName && cs.animationName !== 'none' && /shimmer|skeleton|pulse|load/.test(cs.animationName)) add('skeleton-loader');
    if (cs.maxWidth && cs.maxWidth !== 'none' && (cs.marginLeft === cs.marginRight) && parseFloat(cs.maxWidth) >= 500) add('container');
    if (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE' || tag === 'MAIN') {
      const hasShadowOrBorder = (cs.boxShadow && cs.boxShadow !== 'none') || parseFloat(cs.borderRadius) >= 8;
      if (hasShadowOrBorder && el.children.length > 0 && matches.length === 0) add('card-component');
    }

    // Fallback
    if (matches.length === 0) {
      if (el.children.length === 0 && (el.textContent || '').trim()) add('typography');
      add('box-model');
      add('dom-tree');
    }
    return matches;
  }

  function scanCustomDocument(doc, win) {
    const head = doc.head;
    const htmlEl = doc.documentElement;
    const headInfo = {
      title: (doc.title || '').trim(),
      hasViewport: Boolean(head && head.querySelector('meta[name="viewport"]')),
      hasDescription: Boolean(head && head.querySelector('meta[name="description"]')),
      hasOg: Boolean(head && head.querySelector('meta[property^="og:"]')),
      hasFavicon: Boolean(head && head.querySelector('link[rel*="icon"]')),
      lang: (htmlEl && htmlEl.getAttribute('lang')) || ''
    };
    state.customHeadInfo = headInfo;
    dom.tabTitleText.textContent = headInfo.title || state.customFileName;

    const map = Object.create(null);
    const pushMap = (id, el) => {
      if (!TERM_MAP[id]) return;
      if (!map[id]) map[id] = [];
      if (map[id].length < 40) map[id].push(el);
    };

    if (headInfo.hasFavicon || headInfo.title) pushMap('favicon', doc.body);
    if (headInfo.hasDescription || headInfo.hasOg) pushMap('seo-meta', doc.body);
    if (headInfo.hasViewport) pushMap('viewport', doc.body);

    const allEls = doc.body ? Array.from(doc.body.querySelectorAll('*')) : [];
    const skip = new Set(['SCRIPT', 'STYLE', 'META', 'LINK', 'NOSCRIPT', 'BR', 'HR', 'SOURCE', 'PATH', 'RECT', 'CIRCLE', 'LINE', 'POLYLINE', 'POLYGON', 'DEFS', 'LINEARGRADIENT', 'STOP']);
    let scanned = 0;

    for (const el of allEls) {
      if (scanned >= 800) break;
      if (skip.has(el.tagName.toUpperCase())) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      scanned++;
      const matched = analyzeCustomElement(el, win);
      matched.forEach((id) => pushMap(id, el));
    }

    state.customDetectedMap = map;
    const foundTermCount = Object.keys(map).length;
    dom.customStatsLabel.textContent = `${foundTermCount} terim · ${scanned} öğe tarandı`;

    const chips = [
      { label: 'title', ok: Boolean(headInfo.title) },
      { label: 'lang', ok: Boolean(headInfo.lang) },
      { label: 'viewport', ok: headInfo.hasViewport },
      { label: 'meta desc', ok: headInfo.hasDescription },
      { label: 'og:*', ok: headInfo.hasOg },
      { label: 'favicon', ok: headInfo.hasFavicon }
    ];
    dom.customHeadChips.innerHTML = chips
      .map((c) => `<span class="hc-chip ${c.ok ? 'is-ok' : 'is-miss'}" title="<head> içinde ${c.label} ${c.ok ? 'bulundu' : 'eksik'}">${c.ok ? '✓' : '×'} ${c.label}</span>`)
      .join('');

    renderDrawerList();
  }

  function syncCustomXray() {
    const doc = dom.customFrame && dom.customFrame.contentDocument;
    if (!doc || !doc.head) return;
    const existing = doc.getElementById('__wa_xray_style');
    if (state.xrayActive) {
      if (!existing) {
        const st = doc.createElement('style');
        st.id = '__wa_xray_style';
        st.textContent = 'body * { outline: 1px dashed rgba(34, 211, 238, 0.65) !important; outline-offset: -1px; }';
        doc.head.appendChild(st);
      }
    } else if (existing) {
      existing.remove();
    }
  }

  function getIframeOffsetRect(el) {
    const fr = dom.customFrame.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    return {
      top: fr.top + er.top,
      left: fr.left + er.left,
      width: er.width,
      height: er.height,
      bottom: fr.top + er.bottom,
      right: fr.left + er.right
    };
  }

  function attachCustomFrame(doc, win) {
    doc.addEventListener('mousemove', (e) => {
      if (state.sourceMode !== 'custom' || !state.inspectMode) {
        dom.hoverBox.hidden = true;
        return;
      }
      let target = e.target;
      if (!target || target === doc.documentElement || target === doc.body || target.nodeType !== 1) {
        dom.hoverBox.hidden = true;
        return;
      }
      if (target.closest && target.closest('svg') && target.tagName.toUpperCase() !== 'SVG') {
        target = target.closest('svg');
      }
      const matches = analyzeCustomElement(target, win);
      const primary = TERM_MAP[matches[0]];
      const r = getIframeOffsetRect(target);
      dom.hoverBox.hidden = false;
      dom.hoverBox.style.top = `${r.top}px`;
      dom.hoverBox.style.left = `${r.left}px`;
      dom.hoverBox.style.width = `${r.width}px`;
      dom.hoverBox.style.height = `${r.height}px`;
      dom.hoverLabel.textContent = `${primary ? primary.termEn : 'DOM'} · ${formatElementSelector(target, true)}`;
    }, { passive: true });

    doc.addEventListener('mouseleave', () => {
      dom.hoverBox.hidden = true;
    });

    doc.addEventListener('click', (e) => {
      if (state.sourceMode !== 'custom' || !state.inspectMode) return;
      let target = e.target;
      if (!target || target === doc.documentElement || target === doc.body || target.nodeType !== 1) return;
      if (target.closest && target.closest('svg') && target.tagName.toUpperCase() !== 'SVG') {
        target = target.closest('svg');
      }
      e.preventDefault();
      e.stopPropagation();
      selectCustomElement(target);
    }, true);

    win.addEventListener('scroll', syncOverlays, { passive: true });
    win.addEventListener('resize', syncOverlays, { passive: true });
  }

  function formatElementSelector(el, shortMode = false) {
    if (!el) return '';
    let s = el.tagName.toLowerCase();
    if (el.id) s += `#${el.id}`;
    const cls = typeof el.className === 'string'
      ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, shortMode ? 1 : 2)
      : [];
    if (cls.length) s += '.' + cls.join('.');
    return s;
  }

  function prettyOuterHtml(el) {
    const raw = el.outerHTML || '';
    const trimmed = raw.length > 2400 ? raw.slice(0, 2400) + '\n<!-- ... devamı kısaltıldı ... -->' : raw;
    return trimmed;
  }

  function getComputedCssSnippet(el, win) {
    const cs = win.getComputedStyle(el);
    const props = [
      'display', 'position', 'width', 'height',
      'padding', 'margin', 'border', 'border-radius',
      'font-family', 'font-size', 'font-weight', 'line-height',
      'color', 'background-color', 'box-shadow', 'z-index'
    ];
    if (cs.display.includes('flex')) props.push('flex-direction', 'justify-content', 'align-items', 'gap');
    if (cs.display.includes('grid')) props.push('grid-template-columns', 'align-items', 'gap');
    const lines = props
      .map((p) => `  ${p}: ${cs.getPropertyValue(p)};`)
      .filter((l) => !/:\s*(none|auto|normal|0px);\s*$/.test(l) || /display|padding|margin/.test(l));
    return `${formatElementSelector(el)} {\n${lines.join('\n')}\n}`;
  }

  function selectCustomElement(el, forcedTermId) {
    const win = dom.customFrame.contentWindow;
    if (!el || !win) return;

    const matches = analyzeCustomElement(el, win);
    const termId = (forcedTermId && matches.includes(forcedTermId))
      ? forcedTermId
      : (forcedTermId && TERM_MAP[forcedTermId] ? forcedTermId : matches[0]);
    const term = TERM_MAP[termId] || TERM_MAP['dom-tree'];

    state.customSelectedEl = el;
    state.customSelectedMatches = matches.includes(term.id) ? matches : [term.id, ...matches];
    state.selectedId = term.id;
    state.selectedEl = el;

    if (!state.visited.has(term.id)) {
      state.visited.add(term.id);
      saveVisited();
      updateProgress();
    }

    dom.inspectorEmpty.hidden = true;
    dom.inspectorDetail.hidden = false;

    const cat = CATEGORIES[term.category] || { label: term.category, color: '#818cf8' };
    dom.inspCatBadge.textContent = cat.label;
    dom.inspCatBadge.style.color = cat.color;
    dom.inspLevelBadge.textContent = term.level;
    dom.inspTitleEn.textContent = term.termEn;
    dom.inspTitleTr.textContent = term.termTr;
    dom.inspTagHint.textContent = `<${formatElementSelector(el)}>`;

    // Tespit edilen tüm terim çipleri
    dom.inspDetectedTags.hidden = false;
    dom.inspDetectedTags.innerHTML = '';
    state.customSelectedMatches.forEach((mid) => {
      const mt = TERM_MAP[mid];
      if (!mt) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'det-chip' + (mid === term.id ? ' is-active' : '');
      chip.textContent = mt.termEn;
      chip.addEventListener('click', () => selectCustomElement(el, mid));
      dom.inspDetectedTags.appendChild(chip);
    });

    updateCodeTabLabels('custom');
    renderCustomHierarchy(el);
    renderExplainTab(term);
    renderCustomElemMeta(el, win);
    dom.inspBoxDiagram.hidden = false;
    renderCustomBoxDiagram(el, win);
    renderCustomCodeTab(el, term, win);
    renderCustomPlaygroundTab(el, win);
    renderDrawerList();
    syncOverlays();
    if (state.pinsVisible) renderPins();
  }

  function renderCustomHierarchy(el) {
    dom.inspHierarchy.innerHTML = '';
    const parents = [];
    let p = el.parentElement;
    while (p && p.tagName !== 'HTML' && parents.length < 4) {
      parents.unshift(p);
      p = p.parentElement;
    }
    parents.forEach((pel) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hier-link';
      b.textContent = `↑ ${formatElementSelector(pel, true)}`;
      b.addEventListener('click', () => selectCustomElement(pel));
      dom.inspHierarchy.appendChild(b);
    });
    const children = Array.from(el.children).slice(0, 3);
    if (children.length > 0) {
      const sep = document.createElement('span');
      sep.textContent = 'Alt:';
      dom.inspHierarchy.appendChild(sep);
      children.forEach((cel) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'hier-link';
        b.textContent = formatElementSelector(cel, true);
        b.addEventListener('click', () => selectCustomElement(cel));
        dom.inspHierarchy.appendChild(b);
      });
    }
  }

  function renderCustomElemMeta(el, win) {
    const r = el.getBoundingClientRect();
    const cs = win.getComputedStyle(el);
    const a11yAttrs = ['role', 'alt', 'type', 'aria-label', 'aria-expanded', 'aria-current']
      .filter((a) => el.hasAttribute(a))
      .map((a) => `${a}="${el.getAttribute(a)}"`);

    dom.inspElemMetaBox.hidden = false;
    dom.inspElemMetaGrid.innerHTML = `
      <div class="em-item em-full"><span class="em-key">Seçici</span><span class="em-val">${escapeHtml(formatElementSelector(el))}</span></div>
      <div class="em-item"><span class="em-key">Boyut</span><span class="em-val">${Math.round(r.width)} × ${Math.round(r.height)} px</span></div>
      <div class="em-item"><span class="em-key">Display</span><span class="em-val">${escapeHtml(cs.display)}</span></div>
      <div class="em-item"><span class="em-key">Position</span><span class="em-val">${escapeHtml(cs.position)}</span></div>
      <div class="em-item"><span class="em-key">Z-Index</span><span class="em-val">${escapeHtml(cs.zIndex)}</span></div>
      ${a11yAttrs.length ? `<div class="em-item em-full"><span class="em-key">Erişilebilirlik / Nitelikler</span><span class="em-val">${escapeHtml(a11yAttrs.join(' · '))}</span></div>` : ''}`;
  }

  function renderCustomBoxDiagram(el, win) {
    const cs = win.getComputedStyle(el);
    dom.bmMarginVal.textContent = cs.marginTop;
    dom.bmBorderVal.textContent = cs.borderTopWidth;
    dom.bmPaddingVal.textContent = cs.paddingTop;
  }

  function renderCustomCodeTab(el, term, win) {
    $$('.lang-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === state.codeLang);
    });
    let text = '';
    let highlightLang = state.codeLang;
    if (state.codeLang === 'html') {
      text = prettyOuterHtml(el);
    } else if (state.codeLang === 'css') {
      text = getComputedCssSnippet(el, win);
    } else {
      text = `/* Eşleşen Terim: ${term.termEn} (${term.termTr}) */\n\n` + (term.code.js || term.code.css || '');
      highlightLang = 'js';
    }
    dom.inspCodeContent.innerHTML = highlightCode(text, highlightLang);
    dom.inspPropsBody.innerHTML = (term.propertiesGuide || []).map((p) => `
      <tr>
        <td>${escapeHtml(p.prop)}</td>
        <td>${escapeHtml(p.values)}</td>
        <td>${escapeHtml(p.desc)}</td>
      </tr>`).join('');
  }

  function ensureCustomOverrideRecord(el) {
    if (!state.customOverrides.has(el)) {
      state.customOverrides.set(el, { origInline: new Map(), changes: Object.create(null) });
    }
    return state.customOverrides.get(el);
  }

  function applyCustomStyle(el, cssProp, value) {
    const rec = ensureCustomOverrideRecord(el);
    if (!rec.origInline.has(cssProp)) {
      rec.origInline.set(cssProp, el.style[cssProp] || '');
    }
    el.style[cssProp] = value;
    rec.changes[camelToKebab(cssProp)] = value;
    const win = dom.customFrame.contentWindow;
    if (win) renderCustomBoxDiagram(el, win);
    renderCustomLiveCss(el);
    syncOverlays();
  }

  function renderCustomLiveCss(el) {
    const rec = state.customOverrides.get(el);
    if (!rec || Object.keys(rec.changes).length === 0) {
      dom.inspLiveCss.textContent = '/* Henüz değişiklik yapılmadı */';
      return;
    }
    const lines = Object.entries(rec.changes).map(([k, v]) => `  ${k}: ${v};`);
    const css = `${formatElementSelector(el)} {\n${lines.join('\n')}\n}`;
    dom.inspLiveCss.innerHTML = highlightCode(css, 'css');
  }

  function renderCustomPlaygroundTab(el, win) {
    dom.inspControls.innerHTML = '';
    const cs = win.getComputedStyle(el);

    const addRange = (label, cssProp, unit, min, max, step, startVal) => {
      const wrap = document.createElement('div');
      wrap.className = 'pg-ctrl';
      const valSpan = document.createElement('span');
      valSpan.className = 'pg-val';
      valSpan.textContent = `${startVal}${unit}`;
      const row = document.createElement('div');
      row.className = 'pg-ctrl-row';
      row.innerHTML = `<span>${escapeHtml(label)}</span>`;
      row.appendChild(valSpan);
      const input = document.createElement('input');
      input.type = 'range';
      input.min = min;
      input.max = max;
      input.step = step;
      input.value = startVal;
      input.addEventListener('input', () => {
        valSpan.textContent = `${input.value}${unit}`;
        applyCustomStyle(el, cssProp, `${input.value}${unit}`);
      });
      wrap.appendChild(row);
      wrap.appendChild(input);
      dom.inspControls.appendChild(wrap);
    };

    const addColor = (label, cssProp, startVal) => {
      const hex = rgbToHex(startVal);
      const wrap = document.createElement('div');
      wrap.className = 'pg-ctrl';
      const valSpan = document.createElement('span');
      valSpan.className = 'pg-val';
      valSpan.textContent = hex;
      const row = document.createElement('div');
      row.className = 'pg-ctrl-row';
      row.innerHTML = `<span>${escapeHtml(label)}</span>`;
      row.appendChild(valSpan);
      const input = document.createElement('input');
      input.type = 'color';
      input.value = hex;
      input.addEventListener('input', () => {
        valSpan.textContent = input.value;
        applyCustomStyle(el, cssProp, input.value);
      });
      wrap.appendChild(row);
      wrap.appendChild(input);
      dom.inspControls.appendChild(wrap);
    };

    const addSelect = (label, cssProp, options, startVal) => {
      const wrap = document.createElement('div');
      wrap.className = 'pg-ctrl';
      const row = document.createElement('div');
      row.className = 'pg-ctrl-row';
      row.innerHTML = `<span>${escapeHtml(label)}</span>`;
      const sel = document.createElement('select');
      options.forEach((opt) => {
        const o = document.createElement('option');
        o.value = opt.value;
        o.textContent = opt.label;
        if (opt.value === startVal) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => applyCustomStyle(el, cssProp, sel.value));
      wrap.appendChild(row);
      wrap.appendChild(sel);
      dom.inspControls.appendChild(wrap);
    };

    // Metin düzenleme (yalnızca yaprak metin öğelerinde)
    if (el.children.length === 0 && (el.textContent || '').trim()) {
      if (!state.customOrigText.has(el)) state.customOrigText.set(el, el.textContent);
      const wrap = document.createElement('div');
      wrap.className = 'pg-ctrl';
      wrap.innerHTML = `<div class="pg-ctrl-row"><span>İçerik Metni (textContent)</span></div>`;
      const txt = document.createElement('input');
      txt.type = 'text';
      txt.className = 'pg-text-input';
      txt.value = el.textContent.trim();
      txt.addEventListener('input', () => {
        el.textContent = txt.value;
        syncOverlays();
      });
      wrap.appendChild(txt);
      dom.inspControls.appendChild(wrap);
    }

    // Evrensel kutu & tipografi kontrolleri
    addRange('Padding (İç Boşluk)', 'padding', 'px', 0, 64, 2, Math.min(64, Math.round(parseFloat(cs.paddingTop) || 0)));
    addRange('Margin (Dış Boşluk)', 'margin', 'px', 0, 64, 2, Math.min(64, Math.round(parseFloat(cs.marginTop) || 0)));
    addRange('Köşe Yuvarlaklığı', 'borderRadius', 'px', 0, 48, 2, Math.min(48, Math.round(parseFloat(cs.borderTopLeftRadius) || 0)));
    addRange('Kenarlık Kalınlığı', 'borderWidth', 'px', 0, 12, 1, Math.min(12, Math.round(parseFloat(cs.borderTopWidth) || 0)));
    addRange('Yazı Boyutu', 'fontSize', 'px', 10, 56, 1, Math.min(56, Math.round(parseFloat(cs.fontSize) || 14)));
    addRange('Opaklık', 'opacity', '', 0.1, 1, 0.05, Number(parseFloat(cs.opacity || 1).toFixed(2)));
    addColor('Yazı Rengi', 'color', cs.color);
    addColor('Arka Plan Rengi', 'backgroundColor', cs.backgroundColor);
    addColor('Kenarlık Rengi', 'borderColor', cs.borderTopColor);

    // Flex veya Grid ise bağlamsal kontroller
    if (cs.display.includes('flex')) {
      addRange('Flex Boşluk (gap)', 'gap', 'px', 0, 48, 2, Math.min(48, Math.round(parseFloat(cs.gap) || 0)));
      addSelect('Yön (flex-direction)', 'flexDirection', [
        { label: 'row (Yatay)', value: 'row' },
        { label: 'column (Dikey)', value: 'column' },
        { label: 'row-reverse', value: 'row-reverse' }
      ], cs.flexDirection);
      addSelect('Yatay Hiza (justify-content)', 'justifyContent', [
        { label: 'flex-start', value: 'flex-start' },
        { label: 'center', value: 'center' },
        { label: 'space-between', value: 'space-between' },
        { label: 'flex-end', value: 'flex-end' }
      ], cs.justifyContent);
    } else if (cs.display.includes('grid')) {
      addRange('Grid Boşluk (gap)', 'gap', 'px', 0, 48, 2, Math.min(48, Math.round(parseFloat(cs.gap) || 0)));
      addSelect('Sütun Sayısı', 'gridTemplateColumns', [
        { label: '1 Sütun', value: '1fr' },
        { label: '2 Eşit Sütun', value: 'repeat(2, minmax(0, 1fr))' },
        { label: '3 Eşit Sütun', value: 'repeat(3, minmax(0, 1fr))' },
        { label: '4 Eşit Sütun', value: 'repeat(4, minmax(0, 1fr))' }
      ], cs.gridTemplateColumns);
    }

    renderCustomLiveCss(el);
  }

  function resetCustomElement(el) {
    if (!el) return;
    const rec = state.customOverrides.get(el);
    if (rec) {
      rec.origInline.forEach((origVal, prop) => { el.style[prop] = origVal; });
      state.customOverrides.delete(el);
    }
    if (state.customOrigText.has(el)) {
      el.textContent = state.customOrigText.get(el);
    }
    const win = dom.customFrame.contentWindow;
    if (win && state.customSelectedEl === el) {
      renderCustomBoxDiagram(el, win);
      renderCustomPlaygroundTab(el, win);
    }
    syncOverlays();
  }

  function resetAllCustomStyles() {
    Array.from(state.customOverrides.keys()).forEach((el) => {
      const rec = state.customOverrides.get(el);
      if (rec) rec.origInline.forEach((origVal, prop) => { el.style[prop] = origVal; });
      if (state.customOrigText.has(el)) el.textContent = state.customOrigText.get(el);
    });
    state.customOverrides.clear();
    if (state.customSelectedEl && dom.customFrame.contentWindow) {
      renderCustomBoxDiagram(state.customSelectedEl, dom.customFrame.contentWindow);
      renderCustomPlaygroundTab(state.customSelectedEl, dom.customFrame.contentWindow);
    }
    syncOverlays();
    showToast('Özel sayfadaki tüm değişiklikler sıfırlandı.');
  }

  /* ---------- Vurgu Kutuları & Pinler ---------- */
  let rafId = 0;
  function syncOverlays() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      const isCustom = state.sourceMode === 'custom';
      const targetEl = isCustom ? state.customSelectedEl : state.selectedEl;

      if (state.selectedId && targetEl) {
        const r = isCustom ? getIframeOffsetRect(targetEl) : targetEl.getBoundingClientRect();
        const bounds = isCustom ? dom.customFrame.getBoundingClientRect() : dom.demoCanvas.getBoundingClientRect();
        const visible = r.width > 0 && r.height > 0 && r.bottom > bounds.top - 6 && r.top < bounds.bottom + 6;
        if (visible) {
          dom.selectedBox.hidden = false;
          dom.selectedBox.style.top = `${r.top}px`;
          dom.selectedBox.style.left = `${r.left}px`;
          dom.selectedBox.style.width = `${r.width}px`;
          dom.selectedBox.style.height = `${r.height}px`;
          dom.selectedLabel.textContent = isCustom
            ? `${TERM_MAP[state.selectedId].termEn} · ${formatElementSelector(targetEl, true)}`
            : TERM_MAP[state.selectedId].termEn;
        } else {
          dom.selectedBox.hidden = true;
        }
      } else {
        dom.selectedBox.hidden = true;
      }

      if (state.pinsVisible) updatePinPositions();
    });
  }

  function renderPins() {
    dom.pinLayer.innerHTML = '';
    if (!state.pinsVisible) {
      dom.pinLayer.hidden = true;
      return;
    }
    const isCustom = state.sourceMode === 'custom';
    if (isCustom && !state.customLoaded) {
      dom.pinLayer.hidden = true;
      return;
    }
    dom.pinLayer.hidden = false;

    TERMS.forEach((term, idx) => {
      const el = isCustom ? (state.customDetectedMap[term.id] && state.customDetectedMap[term.id][0]) : findTermElement(term.id);
      if (!el || (isCustom && el === dom.customFrame.contentDocument?.body)) return;
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'term-pin'
        + (state.visited.has(term.id) ? ' is-visited' : '')
        + (state.selectedId === term.id ? ' is-selected' : '');
      pin.textContent = String(idx + 1);
      pin.title = `${term.termEn} — ${term.termTr}`;
      pin.dataset.pinTerm = term.id;
      pin.setAttribute('aria-label', `${term.termEn} terimini incele`);
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isCustom) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          selectCustomElement(el, term.id);
        } else {
          selectTerm(term.id, { scroll: true, element: el });
        }
      });
      dom.pinLayer.appendChild(pin);
    });
    updatePinPositions();
  }

  function updatePinPositions() {
    const isCustom = state.sourceMode === 'custom';
    const bounds = isCustom ? dom.customFrame.getBoundingClientRect() : dom.demoCanvas.getBoundingClientRect();
    $$('.term-pin', dom.pinLayer).forEach((pin) => {
      const el = isCustom
        ? (state.customDetectedMap[pin.dataset.pinTerm] && state.customDetectedMap[pin.dataset.pinTerm][0])
        : findTermElement(pin.dataset.pinTerm);
      if (!el) { pin.style.display = 'none'; return; }
      const r = isCustom ? getIframeOffsetRect(el) : el.getBoundingClientRect();
      const inView = r.width > 0 && r.height > 0 && r.top > bounds.top - 4 && r.top < bounds.bottom - 4 && r.right > bounds.left && r.left < bounds.right;
      if (!inView) {
        pin.style.display = 'none';
        return;
      }
      pin.style.display = 'grid';
      const x = Math.min(bounds.right - 14, Math.max(bounds.left + 14, r.left + Math.min(r.width - 10, 14)));
      const y = Math.min(bounds.bottom - 14, Math.max(bounds.top + 14, r.top + 10));
      pin.style.left = `${x}px`;
      pin.style.top = `${y}px`;
    });
  }

  /* ---------- Mini Test (Quiz) ---------- */
  const QUIZ_QUESTIONS = [
    {
      q: 'Kaydırma yapılmadan ilk anda görünen ekran alanına geliştiriciler ne ad verir?',
      options: ['Above the Fold', 'Footer Sitemap', 'Breadcrumb', 'Pagination'],
      answer: 0,
      explain: 'Above the Fold, ilk ekranda kaydırma olmadan görünen bölgedir ve LCP performans metriğini doğrudan etkiler.'
    },
    {
      q: 'Hem satır hem sütun boyutunda (2 boyutlu) yerleşim kurmak için en uygun CSS sistemi hangisidir?',
      options: ['Flexbox', 'CSS Grid', 'z-index', 'box-shadow'],
      answer: 1,
      explain: 'CSS Grid iki boyutlu (satır + sütun) yerleşim sistemidir; Flexbox ise tek eksenli hizalama için idealdir.'
    },
    {
      q: 'Bir URL’de `?seviye=temel&siralama=populer` bölümü neyi temsil eder?',
      options: ['Protocol', 'Hash (Çapa)', 'Query Parameters (Sorgu Parametreleri)', 'Subdomain'],
      answer: 2,
      explain: 'Soru işareti (?) ile başlayan kısım sunucuya veya uygulamaya filtre/sıralama verisi taşıyan Query String bölümüdür.'
    },
    {
      q: 'width değerine padding ve border’ın da dahil edilmesini sağlayan CSS kuralı hangisidir?',
      options: ['box-sizing: content-box', 'box-sizing: border-box', 'isolation: isolate', 'display: inline-flex'],
      answer: 1,
      explain: 'border-box sayesinde padding ve kenarlık toplam genişliği beklenmedik şekilde büyütmez.'
    },
    {
      q: 'Yarı saydam yüzey + arka plan bulanıklığı (blur) ile oluşturulan cam efekti hangi CSS özelliğiyle yapılır?',
      options: ['text-decoration', 'aspect-ratio', 'backdrop-filter: blur()', 'list-style'],
      answer: 2,
      explain: 'backdrop-filter: blur() elemanın arkasından geçen içeriği bulanıklaştırarak glassmorphism etkisi üretir.'
    },
    {
      q: 'JavaScript yazmadan erişilebilir bir açılır-kapanır SSS (Accordion) kurmak için hangi HTML5 etiket çifti kullanılır?',
      options: ['<details> ve <summary>', '<article> ve <aside>', '<span> ve <b>', '<figure> ve <nav>'],
      answer: 0,
      explain: '<details> ve <summary> yerel klavye desteği ve open niteliğiyle yerleşik bir akordiyon sağlar.'
    },
    {
      q: 'Ekran okuyucunun sonradan eklenen bir Toast bildirimini sesli okuyabilmesi için hangi nitelik gerekir?',
      options: ['object-fit: cover', 'aria-live="polite"', 'loading="lazy"', 'autocomplete="off"'],
      answer: 1,
      explain: 'aria-live="polite" ve role="status" dinamik bildirimlerin kullanıcıyı bölmeden okunmasını sağlar.'
    },
    {
      q: 'Tarayıcı kapatılsa bile veriyi kalıcı olarak (string formatında, ~5 MB) saklayan API hangisidir?',
      options: ['sessionStorage', 'localStorage', 'fetch()', 'querySelector()'],
      answer: 1,
      explain: 'localStorage kalıcıdır; sessionStorage yalnızca sekme açıkken yaşar.'
    }
  ];

  function openQuiz() {
    state.quiz = { index: 0, score: 0, answered: false };
    dom.quizModal.hidden = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    const qz = state.quiz;
    if (qz.index >= QUIZ_QUESTIONS.length) {
      dom.quizBody.innerHTML = `
        <div class="quiz-score-box">
          <div class="quiz-score-num">${qz.score} / ${QUIZ_QUESTIONS.length}</div>
          <p style="color:#cbd5e1;margin:8px 0 18px;">${qz.score >= 7 ? 'Harika! Web anatomisine oldukça hakimsin.' : qz.score >= 5 ? 'Güzel sonuç! Eksik terimleri sitede inceleyip tekrar dene.' : 'İyi başlangıç! Röntgen ve Pinler modunu açarak terimleri keşfet.'}</p>
          <button type="button" id="quizRestartBtn" class="st-btn st-btn-accent">Tekrar Çöz</button>
        </div>`;
      $('#quizRestartBtn').addEventListener('click', openQuiz);
      return;
    }

    const item = QUIZ_QUESTIONS[qz.index];
    dom.quizBody.innerHTML = `
      <div class="quiz-progress-text">Soru ${qz.index + 1} / ${QUIZ_QUESTIONS.length} · Puan: ${qz.score}</div>
      <p class="quiz-question">${escapeHtml(item.q)}</p>
      <div class="quiz-options">
        ${item.options.map((opt, idx) => `<button type="button" class="quiz-opt" data-opt="${idx}">${escapeHtml(opt)}</button>`).join('')}
      </div>
      <div id="quizFeedback" class="quiz-feedback" hidden></div>
      <div class="quiz-foot">
        <button type="button" id="quizNextBtn" class="st-btn st-btn-accent" hidden>${qz.index === QUIZ_QUESTIONS.length - 1 ? 'Sonucu Gör' : 'Sonraki Soru →'}</button>
      </div>`;

    $$('.quiz-opt', dom.quizBody).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (qz.answered) return;
        qz.answered = true;
        const picked = Number(btn.dataset.opt);
        const correct = picked === item.answer;
        if (correct) qz.score++;

        $$('.quiz-opt', dom.quizBody).forEach((b, i) => {
          b.disabled = true;
          if (i === item.answer) b.classList.add('is-correct');
          else if (i === picked && !correct) b.classList.add('is-wrong');
        });

        const fb = $('#quizFeedback');
        fb.hidden = false;
        fb.innerHTML = `<strong>${correct ? 'Doğru!' : 'Yanlış.'}</strong> ${escapeHtml(item.explain)}`;
        $('#quizNextBtn').hidden = false;
      });
    });

    $('#quizNextBtn').addEventListener('click', () => {
      qz.index++;
      qz.answered = false;
      renderQuizStep();
    });
  }

  /* ---------- Olay Bağlantıları ---------- */
  function bindEvents() {
    // Kaynak Modu Anahtarı (Demo Site / Kendi HTML'im)
    dom.btnModeDemo.addEventListener('click', () => setSourceMode('demo'));
    dom.btnModeCustom.addEventListener('click', () => setSourceMode('custom'));
    dom.btnLoadNewHtml.addEventListener('click', showCustomEmptyState);
    dom.btnChangeCustomFile.addEventListener('click', showCustomEmptyState);

    // Kendi HTML'im Dosya Yükleme, Sürükle-Bırak ve Yapıştırma
    dom.btnPickHtmlFile.addEventListener('click', () => dom.customFileInput.click());
    dom.customFileInput.addEventListener('change', (e) => {
      loadCustomFiles(e.target.files);
      e.target.value = '';
    });
    dom.btnLoadSampleCustom.addEventListener('click', () => loadCustomHtml(SAMPLE_CUSTOM_HTML, 'ornek-portfoy.html'));
    dom.btnRenderPasted.addEventListener('click', () => loadCustomHtml(dom.customHtmlInput.value, 'yapistirilan-sayfa.html'));

    ['dragenter', 'dragover'].forEach((evt) => {
      dom.customDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.customDropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dom.customDropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.customDropzone.classList.remove('is-dragover');
      });
    });
    dom.customDropzone.addEventListener('drop', (e) => {
      if (e.dataTransfer && e.dataTransfer.files) loadCustomFiles(e.dataTransfer.files);
    });

    // Üst araç çubuğu
    dom.btnDrawer.addEventListener('click', () => toggleDrawer());
    dom.btnDrawerClose.addEventListener('click', () => toggleDrawer(false));

    dom.btnInspect.addEventListener('click', () => {
      state.inspectMode = !state.inspectMode;
      dom.btnInspect.classList.toggle('is-on', state.inspectMode);
      dom.btnInspect.setAttribute('aria-pressed', String(state.inspectMode));
      if (!state.inspectMode) dom.hoverBox.hidden = true;
      showToast(state.inspectMode ? 'İnceleme modu açıldı.' : 'İnceleme modu kapatıldı (normal kullanım).');
    });

    dom.btnPins.addEventListener('click', () => {
      state.pinsVisible = !state.pinsVisible;
      dom.btnPins.classList.toggle('is-on', state.pinsVisible);
      dom.btnPins.setAttribute('aria-pressed', String(state.pinsVisible));
      renderPins();
    });

    dom.btnXray.addEventListener('click', () => {
      state.xrayActive = !state.xrayActive;
      document.body.classList.toggle('xray-active', state.xrayActive);
      dom.btnXray.classList.toggle('is-on', state.xrayActive);
      dom.btnXray.setAttribute('aria-pressed', String(state.xrayActive));
      syncCustomXray();
    });

    dom.btnTourNext.addEventListener('click', () => {
      if (state.sourceMode === 'custom' && state.customLoaded) {
        const ids = Object.keys(state.customDetectedMap);
        if (ids.length === 0) return;
        const curIdx = state.selectedId ? ids.indexOf(state.selectedId) : -1;
        const nextId = ids[(curIdx + 1) % ids.length];
        const el = state.customDetectedMap[nextId][0];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          selectCustomElement(el, nextId);
        }
        return;
      }
      const nextUnvisited = TERMS.find((t) => !state.visited.has(t.id));
      if (nextUnvisited) {
        selectTerm(nextUnvisited.id, { scroll: true });
      } else {
        const curIdx = state.selectedId ? TERM_MAP[state.selectedId].index : -1;
        const nextTerm = TERMS[(curIdx + 1) % TERMS.length];
        selectTerm(nextTerm.id, { scroll: true });
      }
    });

    dom.btnQuiz.addEventListener('click', openQuiz);
    dom.btnQuizClose.addEventListener('click', () => { dom.quizModal.hidden = true; });
    dom.quizModal.addEventListener('click', (e) => {
      if (e.target === dom.quizModal) dom.quizModal.hidden = true;
    });

    // Sol çekmece arama
    dom.drawerSearch.addEventListener('input', () => {
      state.searchQuery = dom.drawerSearch.value;
      renderDrawerList();
    });

    // Önceki / Sonraki terim butonları
    dom.btnInspPrev.addEventListener('click', () => {
      if (state.sourceMode === 'custom' && state.customLoaded) {
        const ids = Object.keys(state.customDetectedMap);
        if (ids.length === 0) return;
        const curIdx = state.selectedId ? Math.max(0, ids.indexOf(state.selectedId)) : 0;
        const prevId = ids[(curIdx - 1 + ids.length) % ids.length];
        const el = state.customDetectedMap[prevId][0];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          selectCustomElement(el, prevId);
        }
        return;
      }
      const curIdx = state.selectedId ? TERM_MAP[state.selectedId].index : 0;
      const prevTerm = TERMS[(curIdx - 1 + TERMS.length) % TERMS.length];
      selectTerm(prevTerm.id, { scroll: true });
    });

    dom.btnInspNext.addEventListener('click', () => {
      if (state.sourceMode === 'custom' && state.customLoaded) {
        const ids = Object.keys(state.customDetectedMap);
        if (ids.length === 0) return;
        const curIdx = state.selectedId ? ids.indexOf(state.selectedId) : -1;
        const nextId = ids[(curIdx + 1) % ids.length];
        const el = state.customDetectedMap[nextId][0];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
          selectCustomElement(el, nextId);
        }
        return;
      }
      const curIdx = state.selectedId ? TERM_MAP[state.selectedId].index : -1;
      const nextTerm = TERMS[(curIdx + 1) % TERMS.length];
      selectTerm(nextTerm.id, { scroll: true });
    });

    // Sağ panel sekmeleri
    $$('.insp-tab').forEach((btn) => {
      btn.addEventListener('click', () => setInspTab(btn.dataset.inspTab));
    });

    // Kod dili sekmeleri & kopyalama
    $$('.lang-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.codeLang = btn.dataset.lang;
        if (state.sourceMode === 'custom' && state.customSelectedEl && dom.customFrame.contentWindow) {
          renderCustomCodeTab(state.customSelectedEl, TERM_MAP[state.selectedId] || TERM_MAP['dom-tree'], dom.customFrame.contentWindow);
        } else if (state.selectedId) {
          renderCodeTab(TERM_MAP[state.selectedId]);
        }
      });
    });

    dom.btnCopyCode.addEventListener('click', () => {
      if (state.sourceMode === 'custom' && state.customSelectedEl) {
        copyText(dom.inspCodeContent.textContent || '', dom.btnCopyCode, 'Kopyala');
        return;
      }
      const term = TERM_MAP[state.selectedId];
      if (!term) return;
      copyText(term.code[state.codeLang] || '', dom.btnCopyCode, 'Kopyala');
    });

    dom.btnCopyLiveCss.addEventListener('click', () => {
      copyText(dom.inspLiveCss.textContent || '', dom.btnCopyLiveCss, 'CSS Kopyala');
    });

    dom.btnResetTerm.addEventListener('click', () => {
      if (state.sourceMode === 'custom' && state.customSelectedEl) {
        resetCustomElement(state.customSelectedEl);
        showToast('Seçili öğe varsayılan stiline döndü.');
        return;
      }
      if (state.selectedId) {
        resetTermStyles(state.selectedId);
        showToast('Seçili öğe varsayılan stiline döndü.');
      }
    });

    dom.btnResetAll.addEventListener('click', () => {
      if (state.sourceMode === 'custom') resetAllCustomStyles();
      else resetAllStyles();
    });

    // Demo Hover & Tıklama (Inspect motoru)
    dom.browserFrame.addEventListener('mousemove', (e) => {
      if (!state.inspectMode || e.target.closest('#customSiteWrap')) {
        dom.hoverBox.hidden = true;
        return;
      }
      const target = e.target.closest('[data-term]');
      if (!target || !dom.browserFrame.contains(target)) {
        dom.hoverBox.hidden = true;
        return;
      }
      const id = target.dataset.term;
      const term = TERM_MAP[id];
      if (!term) { dom.hoverBox.hidden = true; return; }
      const r = target.getBoundingClientRect();
      dom.hoverBox.hidden = false;
      dom.hoverBox.style.top = `${r.top}px`;
      dom.hoverBox.style.left = `${r.left}px`;
      dom.hoverBox.style.width = `${r.width}px`;
      dom.hoverBox.style.height = `${r.height}px`;
      dom.hoverLabel.textContent = `${term.termEn} · ${term.tagHint.split(' · ')[0]}`;
    });

    dom.browserFrame.addEventListener('mouseleave', () => {
      dom.hoverBox.hidden = true;
    });

    dom.browserFrame.addEventListener('click', (e) => {
      if (e.target.closest('#customSiteWrap')) return;
      const anchor = e.target.closest('a');
      if (anchor) e.preventDefault();

      // Demo içi etkileşimleri engelleme (çalışsınlar + terim seçilsin)
      const vpBtn = e.target.closest('.vp-btn');
      if (vpBtn) setViewport(vpBtn.dataset.vp);

      if (e.target.closest('#demoThemeBtn')) toggleDemoTheme();
      if (e.target.closest('#demoDdBtn')) toggleDemoDropdown();

      const tabBtn = e.target.closest('.demo-tab-btn');
      if (tabBtn) {
        const key = tabBtn.dataset.demoTab;
        $$('.demo-tab-btn').forEach((b) => {
          const active = b === tabBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        $$('[data-demo-panel]').forEach((p) => { p.hidden = p.dataset.demoPanel !== key; });
      }

      const pgBtn = e.target.closest('.pg-num');
      if (pgBtn) {
        const page = Number(pgBtn.dataset.page);
        updateDemoPagination(page);
      } else if (e.target.closest('.pg-prev')) {
        updateDemoPagination(Math.max(1, getDemoPage() - 1));
      } else if (e.target.closest('.pg-next')) {
        updateDemoPagination(Math.min(3, getDemoPage() + 1));
      }

      if (e.target.closest('#demoOpenModalBtn')) runDemoAction('open-demo-modal');
      if (e.target.closest('#demoToastBtn')) runDemoAction('send-demo-toast');
      if (e.target.closest('#demoDomAddBtn')) runDemoAction('append-dom-node');
      if (e.target.closest('#demoApiBtn')) runDemoAction('simulate-api-fetch');
      if (e.target.closest('#demoStorageSaveBtn')) runDemoAction('save-demo-storage');
      if (e.target.closest('#demoStorageClearBtn')) runDemoAction('clear-demo-storage');

      // Dropdown dışına tıklandığında kapat
      if (!e.target.closest('.demo-dropdown')) toggleDemoDropdown(false);

      // İnceleme modunda tıklanan terimi aç
      if (state.inspectMode) {
        const termEl = e.target.closest('[data-term]');
        if (termEl && dom.browserFrame.contains(termEl)) {
          selectTerm(termEl.dataset.term, { element: termEl });
        }
      }
    });

    // Demo Form doğrulama
    dom.demoSignupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailOk = dom.demoEmail.validity.valid;
      const passOk = dom.demoPassword.validity.valid;
      dom.demoEmail.classList.toggle('is-invalid', !emailOk);
      dom.demoPassword.classList.toggle('is-invalid', !passOk);

      if (!emailOk) {
        dom.demoFormMsg.textContent = 'Lütfen geçerli bir e-posta adresi girin.';
        dom.demoFormMsg.className = 'demo-form-msg is-error';
      } else if (!passOk) {
        dom.demoFormMsg.textContent = 'Şifre en az 6 karakter olmalıdır.';
        dom.demoFormMsg.className = 'demo-form-msg is-error';
      } else {
        dom.demoFormMsg.textContent = 'Doğrulama başarılı! Form gönderime hazır.';
        dom.demoFormMsg.className = 'demo-form-msg is-ok';
        showToast('Form doğrulaması başarılı!');
      }
    });

    // Demo Modal kapatma
    const closeDemoModal = () => { dom.demoModalBackdrop.hidden = true; };
    $('#demoModalCloseBtn').addEventListener('click', closeDemoModal);
    $('#demoModalCancel').addEventListener('click', closeDemoModal);
    $('#demoModalConfirm').addEventListener('click', () => {
      closeDemoModal();
      showToast('Modal işlemi onaylandı.');
    });
    dom.demoModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.demoModalBackdrop) closeDemoModal();
    });

    // Kaydırma ve yeniden boyutlandırma senkronu
    dom.demoCanvas.addEventListener('scroll', syncOverlays, { passive: true });
    window.addEventListener('scroll', syncOverlays, { passive: true });
    window.addEventListener('resize', syncOverlays, { passive: true });

    // Klavye kısayolları
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!dom.quizModal.hidden) { dom.quizModal.hidden = true; return; }
        if (!dom.demoModalBackdrop.hidden) { closeDemoModal(); return; }
        if (!dom.demoDdPanel.hidden) { toggleDemoDropdown(false); return; }
        if (state.drawerOpen) { toggleDrawer(false); return; }
        clearSelection();
      }
    });
  }

  function getDemoPage() {
    const active = $('.pg-num.is-active');
    return active ? Number(active.dataset.page) : 1;
  }

  function updateDemoPagination(page) {
    $$('.pg-num').forEach((b) => {
      const act = Number(b.dataset.page) === page;
      b.classList.toggle('is-active', act);
      if (act) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const prev = $('.pg-prev');
    const next = $('.pg-next');
    if (prev) prev.disabled = page <= 1;
    if (next) next.disabled = page >= 3;
  }

  /* ---------- Başlangıç ---------- */
  function init() {
    const yearEl = $('#demoYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateProgress();
    renderQuickPicks();
    renderDrawerFilters();
    renderDrawerList();
    renderDemoStorage();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
