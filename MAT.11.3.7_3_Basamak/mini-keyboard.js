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

  function getTitleForInput(input) {
    const aria = (input.getAttribute("aria-label") || "").trim();
    if (aria) return "Matematik Klavyesi · " + aria;
    const ph = (input.getAttribute("placeholder") || "").trim();
    if (ph && ph.length > 2) return "Matematik Klavyesi · " + ph;
    return "Matematik Klavyesi";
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
    }

    active.setRangeText(key, start, end, "end");
    active.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function open(input) {
    if (!input || input.disabled || input.readOnly || input.closest("[hidden]")) return;
    if (active === input && !pad.hidden) return;
    active = input;

    pad.replaceChildren();

    const head = document.createElement("div");
    head.className = "mini-keyboard-head";

    const title = document.createElement("span");
    title.className = "mini-keyboard-title";
    title.textContent = getTitleForInput(input);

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
    head.append(title, actions);
    pad.append(head);

    const grid = document.createElement("div");
    grid.className = "mini-keyboard-grid";

    const keys = [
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
      { key: "/", disp: "/", label: "Kesir çizgisi" },
      { key: "-", disp: "−", label: "Eksi işareti" }
    ];

    keys.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = item.disp;
      if (item.fn) btn.classList.add("f");
      btn.setAttribute("aria-label", item.label);
      btn.addEventListener("click", () => edit(item.key));
      grid.append(btn);
    });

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
      if (input.dataset.kbBound === "1") {
        const nextBtn = input.nextElementSibling;
        if (nextBtn && nextBtn.classList.contains("math-kbt")) {
          nextBtn.disabled = input.disabled;
        }
        return;
      }
      input.dataset.kbBound = "1";
      input.setAttribute("inputmode", "none");

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "math-kbt";
      toggle.dataset.for = input.id;
      toggle.disabled = input.disabled;
      toggle.setAttribute("aria-label", "Matematik klavyesini aç veya kapat");
      toggle.setAttribute("aria-controls", "mathKeyboard");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML =
        '<svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">' +
        '<rect x="1" y="1" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
        '<path d="M4 5h1M7.5 5h1M11 5h1M14.5 5h1M5 9.5h10" stroke="currentColor" stroke-width="1.6"/>' +
        "</svg>";

      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        if (input.disabled) return;
        if (active === input && !pad.hidden) {
          hide();
        } else {
          input.focus({ preventScroll: true });
          open(input);
        }
      });

      input.insertAdjacentElement("afterend", toggle);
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
