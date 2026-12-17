(function () {
  const blanks = Array.from(document.querySelectorAll('.blank'));
  const btnRevealAll = document.getElementById('btn-reveal-all');
  const btnHints = document.getElementById('btn-hints');
  const btnPrint = document.getElementById('btn-print');

  function updateRevealButton() {
    if (!btnRevealAll || blanks.length === 0) return;
    const allOpen = blanks.every((el) => el.classList.contains('revealed'));
    btnRevealAll.textContent = allOpen ? 'Tüm Cevapları Gizle (C)' : 'Tüm Cevapları Göster (C)';
    btnRevealAll.classList.toggle('is-on', allOpen);
  }

  blanks.forEach((el) => {
    el.addEventListener('click', () => {
      el.classList.toggle('revealed');
      updateRevealButton();
    });
  });

  if (btnRevealAll) {
    btnRevealAll.addEventListener('click', () => {
      const anyClosed = blanks.some((el) => !el.classList.contains('revealed'));
      blanks.forEach((el) => el.classList.toggle('revealed', anyClosed));
      updateRevealButton();
    });
  }

  if (btnHints) {
    btnHints.addEventListener('click', () => {
      const on = document.body.classList.toggle('show-hints');
      btnHints.textContent = on ? 'İpuçlarını Gizle (H)' : 'İpuçlarını Göster (H)';
      btnHints.classList.toggle('hint-on', on);
    });
  }

  if (btnPrint) {
    btnPrint.addEventListener('click', () => window.print());
  }

  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'c' || e.key === 'C') {
      if (btnRevealAll) btnRevealAll.click();
    } else if (e.key === 'h' || e.key === 'H') {
      if (btnHints) btnHints.click();
    }
  });

  updateRevealButton();
})();
