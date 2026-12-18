/* MAT.11.3.7 Sayısal / Kesirli Yanıtlar için Etkileşimli Matematik Klavyesi */
(function () {
  "use strict";

  const INPUT_SELECTOR = "input.num-input";
  const pad = document.createElement("section");
  pad.className = "mini-keyboard kbdock";
  pad.id = "mathKeyboard";
  pad.setAttribute("role", "region");
  pad.setAttribute("aria-label", "Matematik klavyesi");
  pad.hidden = true;
  document.body.appendChild(pad);

  let active = null;
  let activeTab = "num";

  function syncExpanded() {
    document.querySelectorAll(".math-kbt").forEach((btn) => {
      const isOpen = Boolean(active && !pad.hidden && btn.dataset.for === active.id);
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function hide() {
    if (!pad.hidden) pad.hidden = true;
    document.body.classList.remove("math-kb-open");
    syncExpanded();
  }

  function supportsFraction(input) {
    if (!input) return false;
    if (input.dataset.kbFraction === "1") return true;
    if (input.dataset.kbFraction === "0") return false;
    return document.body.dataset.hasFractions === "1";
  }

  function supportsLetters(input) {
    if (!input) return false;
    return input.dataset.kbLetters === "1";
  }

  function renderPreview(previewEl, val) {
    if (!previewEl) return;
    const s = String(val || "").trim();
    const m = s.match(/^([+\-−]?)([^/]*)\/(.*)$/);
    if (!m) {
      previewEl.hidden = true;
      previewEl.replaceChildren();
      return;
    }
    previewEl.hidden = false;
    previewEl.replaceChildren();
    if (m[1]) {
      const sign = document.createElement("span");
      sign.textContent = m[1] === "-" ? "−" : m[1];
      previewEl.append(sign);
    }
    const frac = document.createElement("span");
    frac.className = "kb-preview-frac";
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = m[2] || "□";
    const den = document.createElement("span");
    den.className = "den";
    den.textContent = m[3] || "□";
    frac.append(num, den);
    previewEl.append(frac);
  }

  function edit(key) {
    if (!active || !document.body.contains(active) || active.disabled || active.readOnly) {
      hide();
      return;
    }
    let start = active.selectionStart != null ? active.selectionStart : active.value.length;
    let end = active.selectionEnd != null ? active.selectionEnd : start;

    if (key === "Sil") {
      if (start === end) start = Math.max(0, start - 1);
      key = "";
    } else if (key === "Temizle") {
      start = 0;
      end = active.value.length;
      key = "";
    } else if (key === "←" || key === "→") {
      const pos = key === "←" ? Math.max(0, start - 1) : Math.min(active.value.length, end + 1);
      active.setSelectionRange(pos, pos);
      return;
    } else if (key === "FRAC") {
      const v = active.value;
      const slashIdx = v.indexOf("/");
      if (slashIdx >= 0) {
        const nextPos = start <= slashIdx ? slashIdx + 1 : slashIdx;
        active.setSelectionRange(nextPos, nextPos);
        return;
      }
      if (v.trim() === "") {
        active.setRangeText("/", 0, v.length, "start");
        active.setSelectionRange(0, 0);
      } else {
        active.setRangeText("/", start, end, "end");
      }
      active.dispatchEvent(new Event("input", { bubbles: true }));
      renderPreview(pad.querySelector(".kb-preview"), active.value);
      return;
    }

    active.setRangeText(key, start, end, "end");
    active.dispatchEvent(new Event("input", { bubbles: true }));
    renderPreview(pad.querySelector(".kb-preview"), active.value);
  }

  function renderGrid(grid, input) {
    grid.replaceChildren();
    const hasFrac = supportsFraction(input);
    const numKeys = [
      { key: "7", disp: "7", label: "7" },
      { key: "8", disp: "8", label: "8" },
      { key: "9", disp: "9", label: "9" },
      { key: "Sil", disp: "⌫", label: "Önceki karakteri sil", fn: true },
      { key: "4", disp: "4", label: "4" },
      { key: "5", disp: "5", label: "5" },
      { key: "6", disp: "6", label: "6" },
      { key: "←", disp: "←", label: "İmleci sola taşı", fn: true },
      { key: "1", disp: "1", label: "1" },
      { key: "2", disp: "2", label: "2" },
      { key: "3", disp: "3", label: "3" },
      { key: "→", disp: "→", label: "İmleci sağa taşı", fn: true },
      { key: "0", disp: "0", label: "0" },
      { key: ",", disp: ",", label: "Virgül" },
      hasFrac
        ? { key: "FRAC", isFracIcon: true, label: "Kesir ekle (pay/payda)", fn: true }
        : { key: "+", disp: "+", label: "Artı işareti" },
      { key: "-", disp: "−", label: "Eksi işareti" }
    ];

    const letterKeys = [
      { key: "x", disp: "x", label: "x" },
      { key: "y", disp: "y", label: "y" },
      { key: "t", disp: "t", label: "t" },
      { key: "Sil", disp: "⌫", label: "Önceki karakteri sil", fn: true },
      { key: "f", disp: "f", label: "f" },
      { key: "g", disp: "g", label: "g" },
      { key: "h", disp: "h", label: "h" },
      { key: "∘", disp: "∘", label: "Bileşke", fn: true },
      { key: "(", disp: "(", label: "Sol parantez" },
      { key: ")", disp: ")", label: "Sağ parantez" },
      { key: "²", disp: "x²", label: "Kare üssü" },
      { key: "+", disp: "+", label: "Artı" },
      { key: "a", disp: "a", label: "a" },
      { key: "b", disp: "b", label: "b" },
      { key: "c", disp: "c", label: "c" },
      { key: "-", disp: "−", label: "Eksi" }
    ];

    const list = activeTab === "abc" && supportsLetters(input) ? letterKeys : numKeys;
    list.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      if (item.isFracIcon) {
        btn.innerHTML = '<span class="kb-frac" aria-hidden="true"><span class="kb-fbox"></span><span class="kb-fbar"></span><span class="kb-fbox"></span></span>';
      } else {
        btn.textContent = item.disp;
      }
      if (item.fn) btn.classList.add("f");
      btn.setAttribute("aria-label", item.label);
      btn.addEventListener("click", () => edit(item.key));
      grid.append(btn);
    });
  }

  function open(input) {
    if (!input || input.disabled || input.readOnly || input.closest("[hidden]")) return;
    if (active === input && !pad.hidden) return;
    active = input;
    if (!supportsLetters(input)) activeTab = "num";

    pad.replaceChildren();

    const head = document.createElement("div");
    head.className = "mini-keyboard-head";

    const leftWrap = document.createElement("div");
    leftWrap.style.cssText = "display:inline-flex;align-items:center;gap:8px;min-width:0;";

    if (supportsLetters(input)) {
      const tabs = document.createElement("div");
      tabs.className = "mini-keyboard-tabs";
      tabs.setAttribute("role", "tablist");
      const tNum = document.createElement("button");
      tNum.type = "button";
      tNum.textContent = "123";
      tNum.className = activeTab === "num" ? "active" : "";
      const tAbc = document.createElement("button");
      tAbc.type = "button";
      tAbc.textContent = "abc";
      tAbc.className = activeTab === "abc" ? "active" : "";
      tNum.addEventListener("click", () => {
        activeTab = "num";
        tNum.classList.add("active");
        tAbc.classList.remove("active");
        renderGrid(grid, input);
      });
      tAbc.addEventListener("click", () => {
        activeTab = "abc";
        tAbc.classList.add("active");
        tNum.classList.remove("active");
        renderGrid(grid, input);
      });
      tabs.append(tNum, tAbc);
      leftWrap.append(tabs);
    } else {
      const title = document.createElement("span");
      title.className = "mini-keyboard-title";
      title.textContent = "Matematik Klavyesi";
      leftWrap.append(title);
    }

    const previewEl = document.createElement("span");
    previewEl.className = "kb-preview";
    previewEl.hidden = true;
    leftWrap.append(previewEl);

    const actions = document.createElement("div");
    actions.className = "mini-keyboard-actions";

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.textContent = "Temizle";
    clearBtn.setAttribute("aria-label", "Bu yanıtı temizle");
    clearBtn.addEventListener("click", () => edit("Temizle"));

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Kapat ▾";
    closeBtn.setAttribute("aria-label", "Matematik klavyesini kapat");
    closeBtn.addEventListener("click", hide);

    actions.append(clearBtn, closeBtn);
    head.append(leftWrap, actions);
    pad.append(head);

    const grid = document.createElement("div");
    grid.className = "mini-keyboard-grid";
    renderGrid(grid, input);
    renderPreview(previewEl, input.value);

    pad.append(grid);
    pad.hidden = false;
    document.body.classList.add("math-kb-open");
    syncExpanded();

    requestAnimationFrame(() => {
      if (pad.hidden || active !== input) return;
      document.body.style.setProperty("--math-kb-height", (pad.offsetHeight + 20) + "px");
      const r = input.getBoundingClientRect();
      const top = pad.getBoundingClientRect().top;
      if (r.bottom > top - 12 && typeof input.scrollIntoView === "function") {
        input.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    });
  }

  function enhanceInputs() {
    if (active && (!document.body.contains(active) || active.disabled || active.readOnly)) {
      hide();
      active = null;
    }

    document.querySelectorAll(INPUT_SELECTOR).forEach((input, idx) => {
      if (!input.id) input.id = "numIn_" + idx;
      if (input.dataset.kbBound === "1") return;
      input.dataset.kbBound = "1";
      input.setAttribute("inputmode", "none");
    });
  }

  pad.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) e.preventDefault();
  });

  document.addEventListener("focusin", (e) => {
    const t = e.target;
    if (t && t.matches && t.matches(INPUT_SELECTOR)) {
      open(t);
      return;
    }
    if (!pad.contains(t) && !(t && t.closest && t.closest(".math-kbt"))) {
      hide();
    }
  });

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t && t.matches && t.matches(INPUT_SELECTOR)) {
      open(t);
    }
  });

  document.addEventListener("pointerdown", (e) => {
    const t = e.target;
    if (
      !pad.contains(t) &&
      !(t && t.matches && t.matches(INPUT_SELECTOR)) &&
      !(t && t.closest && t.closest(".math-kbt"))
    ) {
      hide();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target === active && !pad.hidden) {
      renderPreview(pad.querySelector(".kb-preview"), active.value);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !pad.hidden) {
      e.stopPropagation();
      hide();
    }
  });

  const observer = new MutationObserver(() => enhanceInputs());
  observer.observe(document.body, { childList: true, subtree: true });
  enhanceInputs();
})();
