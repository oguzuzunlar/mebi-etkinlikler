(() => {
  'use strict';
  const fields = [...document.querySelectorAll('input.answer-input')];
  const pad = document.createElement('section');
  pad.className = 'mini-keyboard kbdock';
  pad.id = 'radarKeyboard';
  document.body.appendChild(pad);
  pad.setAttribute('role', 'region');
  pad.setAttribute('aria-label', 'Yanıt yazma klavyesi');
  pad.hidden = true;
  let active = null;
  function hide() { if (!pad.hidden) pad.hidden = true; document.body.classList.remove('radar-kb-open'); document.querySelectorAll('.radar-kbt').forEach(b => b.setAttribute('aria-expanded', 'false')); }
  function open(input) {
    if (input.disabled || input.readOnly || input.closest('[hidden]')) return;
    if (active === input && !pad.hidden) return;
    active = input;
    const interval = input.name === 'q3Interval';
    pad.replaceChildren();
    const head = document.createElement('div'); head.className = 'mini-keyboard-head';
    const title = document.createElement('span');
    title.textContent = interval ? 'Matematik klavyesi (açı aralığı)' : input.name === 'q1' ? 'Matematik klavyesi (derece)' : 'Matematik klavyesi (saniye)';
    const close = document.createElement('button'); close.type = 'button'; close.textContent = 'Kapat ▾';
    close.addEventListener('click', hide); head.append(title, close); pad.append(head);
    const grid = document.createElement('div'); grid.className = 'mini-keyboard-grid';
    const keys = ['7','8','9','Sil','4','5','6','←','1','2','3','→','0',',','-','Temizle', ...(interval ? ['[',']','(',')',';','°'] : input.name === 'q1' ? ['°'] : [])];
    function edit(key) {
      if (!active || active.disabled || active.readOnly) { hide(); return; }
      let start = active.selectionStart ?? active.value.length, end = active.selectionEnd ?? start;
      if (key === 'Sil') { if (start === end) start = Math.max(0, start - 1); key = ''; }
      if (key === 'Temizle') { start = 0; end = active.value.length; key = ''; }
      if (key === '←' || key === '→') {
        const pos = key === '←' ? Math.max(0, start - 1) : Math.min(active.value.length, end + 1);
        active.setSelectionRange(pos, pos); return;
      }
      active.setRangeText(key, start, end, 'end');
      active.dispatchEvent(new Event('input', { bubbles: true }));
    }
    for (const key of keys) {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = key === 'Sil' ? '⌫' : key === 'Temizle' ? 'C' : key;
      if (['Sil','Temizle','←','→'].includes(key)) button.classList.add('f');
      const labels = { '←': 'İmleci sola taşı', '→': 'İmleci sağa taşı', 'Sil': 'Önceki karakteri sil', 'Temizle': 'Bu yanıtı temizle', ',': 'Virgül', ';': 'Noktalı virgül', '°': 'Derece sembolü', '-': 'Eksi', '[': 'Sol köşeli ayraç', ']': 'Sağ köşeli ayraç', '(': 'Sol yay ayracı', ')': 'Sağ yay ayracı' };
      button.setAttribute('aria-label', labels[key] || key);
      button.addEventListener('click', () => edit(key)); grid.append(button);
    }
    pad.append(grid);
    pad.hidden = false;
    document.body.classList.add('radar-kb-open');
    document.querySelectorAll('.radar-kbt').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.for === input.id)));
    requestAnimationFrame(() => {
      if (pad.hidden || active !== input) return;
      document.body.style.setProperty('--radar-kb-height', `${pad.offsetHeight + 20}px`);
      const r = input.getBoundingClientRect(), top = pad.getBoundingClientRect().top;
      if (r.bottom > top - 12 && typeof input.scrollIntoView === 'function') input.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }
  pad.addEventListener('pointerdown', event => { if (event.target.closest('button')) event.preventDefault(); });
  for (const input of fields) {
    input.setAttribute('inputmode', 'none'); // Suppresses a second touch keyboard; physical typing still works.
    const toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'radar-kbt'; toggle.dataset.for = input.id;
    toggle.setAttribute('aria-label', 'Matematik klavyesini aç veya kapat');
    toggle.setAttribute('aria-controls', 'radarKeyboard'); toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true"><rect x="1" y="1" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 5h1M7.5 5h1M11 5h1M14.5 5h1M5 9.5h10" stroke="currentColor" stroke-width="1.6"/></svg>';
    toggle.addEventListener('click', () => { if (active === input && !pad.hidden) hide(); else open(input); });
    input.insertAdjacentElement('afterend', toggle);
    input.addEventListener('focus', () => open(input));
    input.addEventListener('click', () => open(input));
  }
  document.addEventListener('pointerdown', event => {
    if (!pad.contains(event.target) && !fields.includes(event.target) && !event.target.closest('.radar-kbt')) hide();
  });
  document.addEventListener('focusin', event => {
    if (!pad.contains(event.target) && !fields.includes(event.target) && !event.target.closest('.radar-kbt')) hide();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !pad.hidden) {
      hide(); if (active && !active.disabled) active.focus({ preventScroll: true }); hide();
    }
  });
  new MutationObserver(() => {
    if (active && (active.disabled || active.closest('[hidden]'))) hide();
  }).observe(document.getElementById('examForm'), { subtree: true, attributes: true, attributeFilter: ['hidden','disabled'] });
})();
