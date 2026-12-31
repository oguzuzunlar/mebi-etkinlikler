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
    quiz: null
  };

  /* ---------- DOM Referansları ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const dom = {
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
    drawerSearch: $('#drawerSearch'),
    drawerFilters: $('#drawerFilters'),
    drawerList: $('#drawerList'),

    demoCanvas: $('#demoCanvas'),
    browserFrame: $('#browserFrame'),
    vpReadout: $('#vpReadout'),
    demoSite: $('#demoSite'),
    demoUrlQuery: $('#demoUrlQuery'),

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
    inspHierarchy: $('#inspHierarchy'),
    btnInspPrev: $('#btnInspPrev'),
    btnInspNext: $('#btnInspNext'),

    inspPaneExplain: $('#inspPaneExplain'),
    inspPaneCode: $('#inspPaneCode'),
    inspPanePlayground: $('#inspPanePlayground'),
    inspSummary: $('#inspSummary'),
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
      btn.addEventListener('click', () => selectTerm(id, { scroll: true }));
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

    dom.drawerCount.textContent = `${filtered.length} / ${TERMS.length} terim listeleniyor`;
    dom.drawerList.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.style.cssText = 'padding:12px;font-size:12px;color:#94a3b8;text-align:center;';
      empty.textContent = 'Aramanızla eşleşen teknik terim bulunamadı.';
      dom.drawerList.appendChild(empty);
      return;
    }

    filtered.forEach((t) => {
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
        </span>`;
      btn.addEventListener('click', () => {
        selectTerm(t.id, { scroll: true });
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
    dom.inspectorDetail.hidden = true;
    dom.inspectorEmpty.hidden = false;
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

  /* ---------- Vurgu Kutuları & Pinler ---------- */
  let rafId = 0;
  function syncOverlays() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      if (state.selectedId && state.selectedEl) {
        const r = state.selectedEl.getBoundingClientRect();
        const canvasRect = dom.demoCanvas.getBoundingClientRect();
        const visible = r.width > 0 && r.height > 0 && r.bottom > canvasRect.top - 10 && r.top < canvasRect.bottom + 10;
        if (visible) {
          dom.selectedBox.hidden = false;
          dom.selectedBox.style.top = `${r.top}px`;
          dom.selectedBox.style.left = `${r.left}px`;
          dom.selectedBox.style.width = `${r.width}px`;
          dom.selectedBox.style.height = `${r.height}px`;
          dom.selectedLabel.textContent = TERM_MAP[state.selectedId].termEn;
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
    dom.pinLayer.hidden = false;

    TERMS.forEach((term, idx) => {
      const el = findTermElement(term.id);
      if (!el) return;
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
        selectTerm(term.id, { scroll: true, element: el });
      });
      dom.pinLayer.appendChild(pin);
    });
    updatePinPositions();
  }

  function updatePinPositions() {
    const canvasRect = dom.demoCanvas.getBoundingClientRect();
    $$('.term-pin', dom.pinLayer).forEach((pin) => {
      const el = findTermElement(pin.dataset.pinTerm);
      if (!el) { pin.style.display = 'none'; return; }
      const r = el.getBoundingClientRect();
      const inView = r.width > 0 && r.height > 0 && r.top > canvasRect.top - 4 && r.top < canvasRect.bottom - 4 && r.right > canvasRect.left && r.left < canvasRect.right;
      if (!inView) {
        pin.style.display = 'none';
        return;
      }
      pin.style.display = 'grid';
      const x = Math.min(canvasRect.right - 14, Math.max(canvasRect.left + 14, r.left + Math.min(r.width - 10, 14)));
      const y = Math.min(canvasRect.bottom - 14, Math.max(canvasRect.top + 14, r.top + 10));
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
    });

    dom.btnTourNext.addEventListener('click', () => {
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
      const curIdx = state.selectedId ? TERM_MAP[state.selectedId].index : 0;
      const prevTerm = TERMS[(curIdx - 1 + TERMS.length) % TERMS.length];
      selectTerm(prevTerm.id, { scroll: true });
    });

    dom.btnInspNext.addEventListener('click', () => {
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
        if (state.selectedId) renderCodeTab(TERM_MAP[state.selectedId]);
      });
    });

    dom.btnCopyCode.addEventListener('click', () => {
      const term = TERM_MAP[state.selectedId];
      if (!term) return;
      copyText(term.code[state.codeLang] || '', dom.btnCopyCode, 'Kopyala');
    });

    dom.btnCopyLiveCss.addEventListener('click', () => {
      copyText(dom.inspLiveCss.textContent || '', dom.btnCopyLiveCss, 'CSS Kopyala');
    });

    dom.btnResetTerm.addEventListener('click', () => {
      if (state.selectedId) {
        resetTermStyles(state.selectedId);
        showToast('Seçili öğe varsayılan stiline döndü.');
      }
    });

    dom.btnResetAll.addEventListener('click', resetAllStyles);

    // Demo Hover & Tıklama (Inspect motoru)
    dom.browserFrame.addEventListener('mousemove', (e) => {
      if (!state.inspectMode) {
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
