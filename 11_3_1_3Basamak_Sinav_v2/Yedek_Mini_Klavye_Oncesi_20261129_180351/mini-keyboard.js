(() => {
  'use strict';
  const fields = [...document.querySelectorAll('input.answer-input')];
  const pad = document.createElement('section');
  pad.className = 'mini-keyboard';
  pad.setAttribute('role', 'region');
  pad.setAttribute('aria-label', 'Yanıt yazma klavyesi');
  pad.hidden = true;
  let active = null;
  function hide() { if (!pad.hidden) pad.hidden = true; }
  function open(input) {
    if (input.disabled || input.readOnly || input.closest('[hidden]')) return;
    if (active === input && !pad.hidden) return;
    active = input;
    const interval = input.name === 'q3Interval';
    pad.replaceChildren();
    const head = document.createElement('div'); head.className = 'mini-keyboard-head';
    const title = document.createElement('span');
    title.textContent = interval ? 'Açı aralığı · derece' : input.name === 'q1' ? 'Açı · derece' : 'Süre · saniye';
    const close = document.createElement('button'); close.type = 'button'; close.textContent = 'Gizle';
    close.addEventListener('click', hide); head.append(title, close); pad.append(head);
    const grid = document.createElement('div'); grid.className = 'mini-keyboard-grid';
    const keys = ['7','8','9','4','5','6','1','2','3','0',',','-', ...(interval ? ['[',']','(',')',';','°'] : input.name === 'q1' ? ['°'] : [])];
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
    for (const key of [...keys, '←', '→', 'Sil', 'Temizle']) {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = key;
      const labels = { '←': 'İmleci sola taşı', '→': 'İmleci sağa taşı', 'Sil': 'Önceki karakteri sil', 'Temizle': 'Bu yanıtı temizle', ',': 'Virgül', ';': 'Noktalı virgül', '°': 'Derece sembolü', '-': 'Eksi', '[': 'Sol köşeli ayraç', ']': 'Sağ köşeli ayraç', '(': 'Sol yay ayracı', ')': 'Sağ yay ayracı' };
      button.setAttribute('aria-label', labels[key] || key);
      button.addEventListener('click', () => edit(key)); grid.append(button);
    }
    pad.append(grid);
    // Inline placement keeps the answer and its keyboard together without overlaying the question.
    const box = input.closest('.open-answer-box'); box.append(pad); pad.hidden = false;
  }
  pad.addEventListener('pointerdown', event => { if (event.target.closest('button')) event.preventDefault(); });
  for (const input of fields) {
    input.setAttribute('inputmode', 'none'); // Suppresses a second touch keyboard; physical typing still works.
    input.addEventListener('focus', () => open(input));
    input.addEventListener('click', () => open(input));
  }
  document.addEventListener('pointerdown', event => {
    if (!pad.contains(event.target) && !fields.includes(event.target)) hide();
  });
  document.addEventListener('focusin', event => {
    if (!pad.contains(event.target) && !fields.includes(event.target)) hide();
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
