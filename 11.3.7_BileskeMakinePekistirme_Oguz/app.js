(function () {
  "use strict";

  const REF_MASSES = [400, 800, 1000, 1600, 2000];
  const GROUPS = [[0, 1, 2], [3, 4], [5, 6]];
  const groupOf = si => GROUPS.findIndex(g => g.includes(si));

  function fmtG(v) {
    return `${Math.round(v)} gram`;
  }

  // ── 7 Odaklı Adım (Her Ekranda Tek Soru, Tek Eylem) ─────────────
  const STEPS = [
    {
      id: "s0",
      title: "A Ünitesinin Cebirsel Temsili",
      prompt: "A ünitesi, içerisine konulan <strong>x gram</strong> portakalın kütlesinin <strong>%60'ı</strong> kadar saf portakal suyu üretmektedir (x ≥ 0). A ünitesini temsil eden <strong>f</strong> fonksiyonunun cebirsel temsili hangisidir?",
      options: ["f(x) = 0,6x", "f(x) = 0,4x", "f(x) = x − 400", "f(x) = 60x"],
      ans: 0,
      okMsg: "Doğru. Bir kütlenin %60'ı x · (60 / 100) = 0,6x eşitliğiyle hesaplanır.",
      errMap: [
        "",
        "0,4x ifadesi kalan %40'lık kısmı verir; elde edilen meyve suyu %60'lık kısımdır.",
        "x − 400 ifadesi yalnız 1000 gram için 600 gram verir; farklı kütleler için oran korunmaz.",
        "60x ifadesi kütleyi 60 katına çıkarır; yüzde hesabı için 100'e bölünmelidir."
      ],
      hint: "x sayısının %60'ını bulmak için x değerini 60 / 100 = 0,6 ile çarpınız.",
      recap: "f(x) = 0,6x"
    },
    {
      id: "s1",
      title: "B Ünitesinin Cebirsel Temsili",
      prompt: "B ünitesi, içerisine konulan saf portakal suyunun her <strong>1000 gramı için 250 gram</strong> içme suyu ekleyerek meyve nektarı elde etmektedir (x ≥ 0). B ünitesini temsil eden <strong>g</strong> fonksiyonunun cebirsel temsili hangisidir?",
      options: ["g(x) = 0,25x", "g(x) = 1,25x", "g(x) = x + 250", "g(x) = 2,5x"],
      ans: 1,
      okMsg: "Doğru. Her 1 gram saf meyve suyuna 0,25 gram su eklendiğinde toplam kütle x + 0,25x = 1,25x gram olur.",
      errMap: [
        "0,25x ifadesi yalnızca eklenen su miktarını verir; meyve nektarı saf meyve suyu ile suyun toplamıdır.",
        "",
        "x + 250 ifadesi kütle ne olursa olsun sabit 250 gram su ekler; oysa eklenen su kütleye oranlıdır.",
        "1000 gram için 250 gram eklenmesi 1,25 kat artış sağlar; 2,5 kat değildir."
      ],
      hint: "x gram saf meyve suyuna x · (250 / 1000) = 0,25x gram su eklendiğinde toplam kütleyi hesaplayınız.",
      recap: "g(x) = 1,25x"
    },
    {
      id: "s2",
      title: "İki Ünitede Sayısal Doğrulama",
      requireMass: 2000,
      prompt: "Portakal kütlesi sürgüsünü <strong>x = 2000 gram</strong> değerine hareket ettiriniz. A ve B ünitelerinden sırayla geçildiğinde elde edilen <strong>meyve nektarı kütlesi</strong> kaç gram olur?",
      options: ["1500 gram", "1200 gram", "2250 gram", "1750 gram"],
      ans: 0,
      okMsg: "Doğru. f(2000) = 1200 gram saf portakal suyu ve g(1200) = 1500 gram meyve nektarı elde edilir.",
      errMap: [
        "",
        "1200 gram değeri yalnızca A ünitesinden çıkan saf portakal suyudur; B ünitesinden sonraki çıktı sorulmaktadır.",
        "2250 gram değeri yanlış orandan elde edilmiştir; önce 2000 · 0,6 = 1200 gram değerini bulunuz.",
        "B ünitesi sabit 250 gram değil, 1200 gram için 300 gram içme suyu ekler."
      ],
      hint: "Sürgüyü 2000 gram değerine getiriniz; önce f(2000) = 1200 gram, ardından g(1200) = 1,25 · 1200 gram hesabını yapınız.",
      recap: "x = 2000 gram → 1500 gram"
    },
    {
      id: "s3",
      title: "C Ünitesinin Bileşke İfadesi",
      prompt: "Taze portakal önce <strong>A ünitesine (f fonksiyonu)</strong>, elde edilen saf portakal suyu ardından <strong>B ünitesine (g fonksiyonu)</strong> aktarılmaktadır. Bu iki işlemi tek başına gerçekleştiren <strong>C ünitesinin h fonksiyonu</strong>, f ve g fonksiyonları yardımıyla nasıl yazılır?",
      options: [
        "h(x) = g(f(x))",
        "h(x) = f(x) + g(x)",
        "h(x) = f(x) · g(x)",
        "h(x) = g(x) − f(x)"
      ],
      ans: 0,
      okMsg: "Doğru. f fonksiyonunun çıktısı g fonksiyonunun girdisi olarak kullanıldığından h(x) = (g ∘ f)(x) = g(f(x)) eşitliği yazılır.",
      errMap: [
        "",
        "Toplama işlemi iki çıktıyı ayrı ayrı birleştirir; ardışık işlemde g fonksiyonu f fonksiyonunun çıktısına uygulanır.",
        "Çarpma işlemi bileşke fonksiyon anlamına gelmez.",
        "Çıkarma işlemi iki ünitenin ardışık etkisini temsil etmez."
      ],
      hint: "İlk işlem olan f(x) çıktısının hangi fonksiyonun içine yazıldığını inceleyiniz.",
      recap: "h(x) = g(f(x))"
    },
    {
      id: "s4",
      title: "C Ünitesinin Cebirsel Temsili",
      prompt: "<strong>g(x) = 1,25x</strong> cebirsel temsilinde x yerine <strong>f(x) = 0,6x</strong> yazıldığında C ünitesini temsil eden <strong>h fonksiyonunun</strong> cebirsel temsili hangisi olur? (x ≥ 0)",
      options: ["h(x) = 0,75x", "h(x) = 1,85x", "h(x) = 0,65x", "h(x) = 0,85x"],
      ans: 0,
      okMsg: "Doğru. h(x) = 1,25 · (0,6x) = 0,75x elde edilir. Üretim hattındaki C ünitesi artık A → B hattı ile her kütle değerinde birbirine eşit çıktı vermektedir.",
      errMap: [
        "",
        "1,25 ile 0,6 sayıları toplanmaz, çarpılır.",
        "1,25 − 0,6 çıkarma işlemi bileşke işlemine karşılık gelmez.",
        "1,25 · 0,6 çarpımını (5/4 · 3/5 = 3/4) yeniden hesaplayınız."
      ],
      hint: "1,25 = 5/4 ve 0,6 = 3/5 kesirlerini çarparak ondalık karşılığını bulunuz.",
      recap: "h(x) = 0,75x"
    },
    {
      id: "s5",
      title: "Üç Aşamalı Süreç Genellemesi",
      prompt: "Elde edilen meyve nektarını <strong>100 gramlık boş cam şişelere</strong> dolduran D paketleme ünitesi (<strong>k(x) = x + 100</strong>) hattın sonuna eklenirse, x gram portakaldan elde edilen şişelenmiş ürünün toplam kütlesini tek başına veren bileşke fonksiyon hangisidir? (x ≥ 0)",
      options: [
        "(k ∘ g ∘ f)(x) = 0,75x + 100",
        "(k ∘ g ∘ f)(x) = 0,75(x + 100)",
        "(k ∘ g ∘ f)(x) = 1,85x + 100",
        "(k ∘ g ∘ f)(x) = 0,6x + 100"
      ],
      ans: 0,
      okMsg: "Doğru. k(h(x)) = h(x) + 100 = 0,75x + 100 eşitliği üç ardışık işlemi tek bir cebirsel temsilde birleştirir.",
      errMap: [
        "",
        "100 gramlık şişe kütlesi en sonda eklenir; 0,75 katsayısıyla çarpılmaz.",
        "A ve B ünitelerinin bileşkesi 1,85x değil 0,75x değerine eşittir.",
        "B ünitesinin 1,25 çarpanı işlem dışında bırakılamaz."
      ],
      hint: "k(x) = x + 100 cebirsel temsilinde x yerine h(x) = 0,75x yazınız.",
      recap: "(k ∘ g ∘ f)(x) = 0,75x + 100"
    },
    {
      id: "s6",
      title: "Kavramsal Çıkarım ve Paylaşım",
      prompt: "Tek bir bileşke fonksiyonun birden çok ardışık fonksiyonun işlemlerini tek başına gerçekleştirmesine ilişkin en doğru değerlendirme hangisidir?",
      options: [
        "Önceki fonksiyonun çıktısı sonraki fonksiyonun tanım kümesinde yer aldığı sürece ardışık işlemler tek bir bileşke fonksiyonla temsil edilebilir; böylece ara adımlar tekrarlanmadan doğrudan sonuç bulunur.",
        "Ardışık iki fonksiyonu tek fonksiyonda birleştirmek için fonksiyonların cebirsel temsilleri her zaman toplanır.",
        "Yalnızca iki fonksiyon birleştirilebilir; üç veya daha fazla ardışık işlem tek bir bileşke fonksiyonla temsil edilemez."
      ],
      ans: 0,
      okMsg: "Tebrikler. Tüm soruları başarıyla tamamladınız. İsterseniz günlük yaşam örneğinizi not edip sınıf arkadaşlarınızla paylaşabilirsiniz.",
      errMap: [
        "",
        "Bileşke işleminde cebirsel temsiller toplanmaz; bir fonksiyonun çıktısı diğerinin girdisi olarak yerine yazılır.",
        "Üçüncü veya daha fazla işlem de uygun tanım kümesi koşulları sağlandığında tek bir bileşke fonksiyonla temsil edilebilir."
      ],
      hint: "A → B hattını C ünitesine, ardından A → B → D hattını tek bir bileşkeye nasıl dönüştürdüğünüzü düşününüz.",
      recap: "Genelleme tamamlandı"
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    idx: 0,
    mass: 1000,
    done: {},     // stepId -> true
    pick: {},     // stepId -> option index
    status: {},   // stepId -> "ok" | "err"
    pipeOpen: { ab: true, c: false, d: false },
    theme: "light",
    sound: true,
    started: false,
    noteText: ""
  };

  function syncPipeOpenForStep(stepIdx) {
    const g = groupOf(stepIdx);
    st.pipeOpen = { ab: g === 0, c: g === 1, d: g === 2 };
  }

  // ── Ses ────────────────────────────────────────────────────────
  let ac = null;
  function beep(f, d, t) {
    if (!st.sound) return;
    try {
      if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (C) ac = new C();
      }
      if (!ac) return;
      if (ac.state === "suspended") ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = t || "sine";
      o.frequency.setValueAtTime(f, ac.currentTime);
      g.gain.setValueAtTime(0.05, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (d || 0.09));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (d || 0.09));
    } catch (_) { }
  }
  const okSfx = () => { beep(523, 0.09, "triangle"); setTimeout(() => beep(659, 0.13, "triangle"), 75); };
  const errSfx = () => beep(220, 0.14, "sawtooth");
  const clkSfx = () => beep(420, 0.04, "sine");

  // ── Üst Çubuk ve Sekmeler ──────────────────────────────────────
  function updateTopUI() {
    const doneCount = Object.keys(st.done).length;
    const pct = Math.round((doneCount / STEPS.length) * 100);
    document.getElementById("progressRing").style.setProperty("--pct", `${pct}%`);
    document.getElementById("progressText").textContent = `${doneCount} / ${STEPS.length}`;

    const curG = groupOf(st.idx);
    document.querySelectorAll(".stage-tab").forEach((btn, gi) => {
      btn.classList.toggle("active", gi === curG);
      btn.classList.toggle("done", GROUPS[gi].every(si => !!st.done[STEPS[si].id]));
      if (gi === curG) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });

    const prevBtn = document.getElementById("btnPrevStep");
    prevBtn.disabled = st.idx === 0;
    prevBtn.style.opacity = st.idx === 0 ? "0.5" : "1";
  }

  // ── Sol Panel: Canlı Üretim Hattı ve Tablo ─────────────────────
  function renderWork() {
    const panel = document.getElementById("workPanel");
    const hasF = !!st.done.s0;
    const hasG = !!st.done.s1;
    const showC = st.idx >= 3;
    const hasH = !!st.done.s4;
    const showD = st.idx >= 5;
    const hasK = !!st.done.s5;

    const cSection = showC ? `
      <details class="pipe-section c-pipe" id="pipeC"${st.pipeOpen.c ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Tek Aşamalı Birleşik Üretim Hattı: C Ünitesi</span></span>
          <span class="pipe-meta" id="metaC"></span>
        </summary>
        <div class="pipe-body">
          <div class="pipe-flow">
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill orange" id="fillCIn"></div></div>
              <span class="tank-name">Taze Portakal</span>
              <span class="tank-val" id="valCIn"></span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-c">
              <span class="unit-tag">C Ünitesi</span>
              <span class="unit-rule">${hasH ? "h(x) = 0,75x" : "h(x) = ?"}</span>
              <span class="unit-desc">${hasH ? "Tek aşamada meyve nektarı" : "A ve B üniteleri yerine tek aşama"}</span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill nectar" id="fillCOut"></div></div>
              <span class="tank-name">Meyve Nektarı</span>
              <span class="tank-val" id="valCOut">${hasH ? "" : "?"}</span>
            </div>
          </div>
          ${hasH ? `<div class="eq-badge" id="eqBadge"></div>` : ""}
        </div>
      </details>
    ` : "";

    const dSection = showD ? `
      <details class="pipe-section d-pipe" id="pipeD"${st.pipeOpen.d ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Üç Aşamalı Üretim Hattı: D Paketleme Ünitesi</span></span>
          <span class="pipe-meta" id="metaD"></span>
        </summary>
        <div class="pipe-body">
          <div class="pipe-flow">
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill nectar" id="fillDIn"></div></div>
              <span class="tank-name">Meyve Nektarı</span>
              <span class="tank-val" id="valDIn"></span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-d">
              <span class="unit-tag">D Ünitesi</span>
              <span class="unit-rule">k(x) = x + 100</span>
              <span class="unit-desc">100 gram cam şişe kütlesi eklenir</span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill bottle" id="fillDOut"></div></div>
              <span class="tank-name">Şişelenmiş Ürün</span>
              <span class="tank-val" id="valDOut">${hasK ? "" : "?"}</span>
            </div>
          </div>
        </div>
      </details>
    ` : "";

    panel.innerHTML = `
      <div class="work-head">
        <h3 class="work-title">Etkileşimli Üretim Hattı</h3>
        <span class="formula-chip" id="liveChip"></span>
      </div>

      <div class="ctrl-box">
        <div class="slider-row">
          <label for="massSlider">Portakal Kütlesi (x)</label>
          <input type="range" id="massSlider" class="range-input" min="200" max="2000" step="200" value="${st.mass}" aria-label="Portakal kütlesi sürgüsü">
          <span class="val-pill" id="massVal">${fmtG(st.mass)}</span>
        </div>
      </div>

      <details class="pipe-section" id="pipeAB"${st.pipeOpen.ab ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Ardışık Üretim Hattı: A ve B Üniteleri</span></span>
          <span class="pipe-meta" id="metaAB"></span>
        </summary>
        <div class="pipe-body">
          <div class="pipe-flow">
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill orange" id="fillIn"></div></div>
              <span class="tank-name">Taze Portakal</span>
              <span class="tank-val" id="valIn"></span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-a">
              <span class="unit-tag">A Ünitesi</span>
              <span class="unit-rule">${hasF ? "f(x) = 0,6x" : "Kütlenin %60'ı kadar portakal suyu"}</span>
              <span class="unit-desc">f fonksiyonu</span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill juice" id="fillMid"></div></div>
              <span class="tank-name">Saf Portakal Suyu</span>
              <span class="tank-val" id="valMid"></span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-b">
              <span class="unit-tag">B Ünitesi</span>
              <span class="unit-rule">${hasG ? "g(x) = 1,25x" : "Her 1000 gram için 250 gram içme suyu eklenir"}</span>
              <span class="unit-desc">g fonksiyonu</span>
            </div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="tank-node">
              <div class="tank-gauge"><div class="tank-fill nectar" id="fillOut"></div></div>
              <span class="tank-name">Meyve Nektarı</span>
              <span class="tank-val" id="valOut"></span>
            </div>
          </div>
        </div>
      </details>

      ${cSection}
      ${dSection}

      <div class="ref-table-wrap">
        <table class="val-table" aria-label="Kütle değerleri karşılaştırma tablosu">
          <thead>
            <tr>
              <th>Taze Portakal Kütlesi (x)</th>
              <th>Saf Portakal Suyu f(x)</th>
              <th>Meyve Nektarı g(f(x))</th>
              ${hasH ? `<th class="col-teal">C Ünitesi Çıktısı h(x)</th>` : ""}
            </tr>
          </thead>
          <tbody id="refTableBody"></tbody>
        </table>
      </div>
    `;

    [["pipeAB", "ab"], ["pipeC", "c"], ["pipeD", "d"]].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("toggle", () => {
          st.pipeOpen[key] = el.open;
          updatePipelineValues();
        });
      }
    });

    updatePipelineValues();
    document.getElementById("massSlider").oninput = e => {
      st.mass = Number(e.target.value);
      updatePipelineValues();
      updateMassGateStatus();
    };
  }

  function updatePipelineValues() {
    const x = st.mass;
    const f = 0.6 * x;
    const g = 1.25 * f; // 0.75 * x
    const k = g + 100;
    const pct = v => `${Math.max(6, Math.min(100, Math.round((v / 2000) * 100)))}%`;

    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const setH = (id, h) => { const el = document.getElementById(id); if (el) el.style.height = h; };

    setT("massVal", fmtG(x));
    setT("liveChip", `x = ${fmtG(x)}`);
    setT("metaAB", (st.done.s0 && st.done.s1)
      ? `f(x) = 0,6x · g(x) = 1,25x · ${fmtG(x)} → ${fmtG(g)}`
      : (st.pipeOpen.ab ? "Aşamaları inceleyiniz" : `${fmtG(x)} → ${fmtG(f)} → ${fmtG(g)}`));
    setT("metaC", st.done.s4
      ? `h(x) = 0,75x · ${fmtG(x)} → ${fmtG(g)}`
      : "Belirlenecek");
    setT("metaD", st.done.s5
      ? `(k ∘ g ∘ f)(x) = 0,75x + 100 · ${fmtG(k)}`
      : "k(x) = x + 100");
    setT("valIn", fmtG(x));
    setT("valMid", fmtG(f));
    setT("valOut", fmtG(g));
    setH("fillIn", pct(x));
    setH("fillMid", pct(f));
    setH("fillOut", pct(g));

    setT("valCIn", fmtG(x));
    setH("fillCIn", pct(x));
    if (st.done.s4) {
      setT("valCOut", fmtG(g));
      setH("fillCOut", pct(g));
      setT("eqBadge", `✓ A → B çıktısı (${fmtG(g)}) = C ünitesi çıktısı (${fmtG(g)})`);
    } else {
      setH("fillCOut", "8%");
    }

    setT("valDIn", fmtG(g));
    setH("fillDIn", pct(g));
    if (st.done.s5) {
      setT("valDOut", fmtG(k));
      setH("fillDOut", pct(k));
    } else {
      setH("fillDOut", "8%");
    }

    const tbody = document.getElementById("refTableBody");
    if (tbody) {
      const hasH = !!st.done.s4;
      tbody.innerHTML = REF_MASSES.map(m => {
        const fm = 0.6 * m;
        const gm = 0.75 * m;
        return `<tr class="${m === x ? "row-hl" : ""}">
          <td>${fmtG(m)}</td>
          <td>${fmtG(fm)}</td>
          <td>${fmtG(gm)}</td>
          ${hasH ? `<td><strong>${fmtG(gm)}</strong></td>` : ""}
        </tr>`;
      }).join("");
    }
  }

  function updateMassGateStatus() {
    const step = STEPS[st.idx];
    if (!step.requireMass) return;
    const box = document.getElementById("stepActionStatus");
    if (!box) return;
    const ok = st.mass === step.requireMass;
    box.className = `step-action-status${ok ? " ready" : ""}`;
    box.textContent = ok
      ? `✓ Sürgü ${fmtG(step.requireMass)} değerinde. Şimdi doğru seçeneği işaretleyiniz.`
      : `Önce portakal kütlesi sürgüsünü ${fmtG(step.requireMass)} değerine hareket ettiriniz.`;
  }

  // ── Sağ Panel: Tek Soru Kartı ──────────────────────────────────
  function renderTask(focusTitle) {
    const step = STEPS[st.idx];
    const isDone = !!st.done[step.id];
    const isLast = st.idx === STEPS.length - 1;
    const picked = Number.isInteger(st.pick[step.id]) ? st.pick[step.id] : -1;
    const status = st.status[step.id] || "";

    const segsHtml = STEPS.map((s, i) => {
      const cls = i === st.idx ? "current" : (st.done[s.id] ? "done" : "");
      return `<button type="button" class="substep-seg ${cls}" data-si="${i}" aria-label="Soru ${i + 1}" title="${s.title}"></button>`;
    }).join("");

    const makeLead = isMob => `
      <h2 class="task-title" ${isMob ? 'id="mobileTaskTitle"' : 'id="taskTitle"'} tabindex="-1">${step.title}</h2>
      <div class="substep-bar">
        <div class="substep-bar-head"><span>Soru ${st.idx + 1} / ${STEPS.length}</span>${isDone ? `<span>Doğru yanıtlandı</span>` : ""}</div>
        <div class="substep-segs">${segsHtml}</div>
      </div>
      <p class="task-prompt">${step.prompt}</p>
    `;

    const massGateHtml = step.requireMass
      ? `<div id="stepActionStatus" class="step-action-status${st.mass === step.requireMass ? " ready" : ""}" aria-live="polite">${
          st.mass === step.requireMass
            ? `✓ Sürgü ${fmtG(step.requireMass)} değerinde. Şimdi doğru seçeneği işaretleyiniz.`
            : `Önce portakal kütlesi sürgüsünü ${fmtG(step.requireMass)} değerine hareket ettiriniz.`
        }</div>`
      : "";

    const optsHtml = `<div class="q-options">` + step.options.map((lbl, oi) => {
      let cls = "opt-btn";
      if (picked === oi) cls += status === "ok" ? " win" : (status === "err" ? " wrong" : "");
      return `<button type="button" class="${cls}" data-oi="${oi}">${lbl}</button>`;
    }).join("") + `</div>`;

    let fbHtml = "";
    if (status === "ok") fbHtml = `<div class="item-feedback ok" aria-live="polite">✓ ${step.okMsg}</div>`;
    else if (status === "err") fbHtml = `<div class="item-feedback err" aria-live="polite">${step.errMap[picked] || "Yanıtınızı gözden geçirip yeniden deneyiniz."}</div>`;

    const noteHtml = isLast && isDone ? `
      <details class="props-details">
        <summary>Sınıf arkadaşlarınızla paylaşacağınız örnek (isteğe bağlı)</summary>
        <textarea id="shareNote" class="note-area" rows="2" maxlength="400" placeholder="Kendi ardışık süreç örneğinizi buraya yazabilirsiniz...">${st.noteText}</textarea>
      </details>
    ` : "";

    document.getElementById("mobileLead").innerHTML = makeLead(true);

    const panel = document.getElementById("taskPanel");
    panel.className = `task-panel${isDone ? " ok" : ""}`;
    panel.innerHTML = `
      <div class="task-lead-block">${makeLead(false)}</div>
      ${massGateHtml}
      ${optsHtml}
      ${fbHtml}
      <div class="hint-box" id="hintBox" hidden>${step.hint}</div>
      <div class="task-actions">
        <div class="footer-group">
          <button type="button" class="hint-btn" id="btnHint" aria-expanded="false" aria-controls="hintBox">İpucu</button>
          <button type="button" class="btn-secondary" id="btnReset">Sıfırla</button>
        </div>
        <button type="button" class="btn-continue" id="btnContinue" ${isDone ? "" : "disabled"}>${isLast ? "Etkinliği Tamamla ✓" : "Devam Et →"}</button>
      </div>
      ${noteHtml}
    `;

    document.querySelectorAll(".substep-seg").forEach(btn => {
      btn.onclick = () => {
        const ti = Number(btn.dataset.si);
        if (ti <= st.idx || st.done[STEPS[ti].id] || (ti > 0 && st.done[STEPS[ti - 1].id])) {
          goToStep(ti, true);
        }
      };
    });

    panel.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        const oi = Number(btn.dataset.oi);
        if (step.requireMass && st.mass !== step.requireMass) {
          errSfx();
          updateMassGateStatus();
          return;
        }
        st.pick[step.id] = oi;
        if (oi === step.ans) {
          okSfx();
          st.status[step.id] = "ok";
          st.done[step.id] = true;
          renderWork();
          renderTask(false);
          updateTopUI();
        } else {
          errSfx();
          st.status[step.id] = "err";
          renderTask(false);
        }
      };
    });

    const noteEl = document.getElementById("shareNote");
    if (noteEl) noteEl.oninput = e => { st.noteText = e.target.value; };

    document.getElementById("btnHint").onclick = () => {
      clkSfx();
      const box = document.getElementById("hintBox");
      const open = box.hidden;
      box.hidden = !open;
      const hb = document.getElementById("btnHint");
      hb.setAttribute("aria-expanded", String(open));
      hb.textContent = open ? "İpucunu Gizle" : "İpucu";
    };

    document.getElementById("btnReset").onclick = () => {
      clkSfx();
      st.idx = 0;
      st.mass = 1000;
      st.done = {};
      st.pick = {};
      st.status = {};
      st.noteText = "";
      syncPipeOpenForStep(0);
      renderAll(false);
    };

    document.getElementById("btnContinue").onclick = () => {
      if (!st.done[step.id]) return;
      clkSfx();
      if (isLast) document.getElementById("btnDone").click();
      else goToStep(st.idx + 1, true);
    };

    if (focusTitle) {
      const isMob = window.matchMedia && window.matchMedia("(max-width: 920px)").matches;
      const t = document.getElementById(isMob ? "mobileTaskTitle" : "taskTitle");
      if (t && t.focus) t.focus({ preventScroll: true });
    }
  }

  function renderAll(focusTitle) {
    updateTopUI();
    renderWork();
    renderTask(focusTitle);
  }

  function goToStep(nextIdx, focusTitle) {
    if (nextIdx < 0 || nextIdx >= STEPS.length) return;
    clkSfx();
    if (groupOf(nextIdx) !== groupOf(st.idx)) {
      syncPipeOpenForStep(nextIdx);
    }
    st.idx = nextIdx;
    renderAll(focusTitle);
  }

  document.querySelectorAll(".stage-tab").forEach(btn => {
    btn.onclick = () => {
      const gi = Number(btn.dataset.group);
      const firstUnsolved = GROUPS[gi].find(si => !st.done[STEPS[si].id]);
      goToStep(firstUnsolved !== undefined ? firstUnsolved : GROUPS[gi][0], true);
    };
  });

  document.getElementById("btnPrevStep").onclick = () => goToStep(st.idx - 1, true);

  // ── Tema, Ses ve Modallar ──────────────────────────────────────
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtns.forEach(b => {
      b.innerHTML = isDark ? sunSvg : moonSvg;
      b.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
      b.setAttribute("aria-pressed", String(isDark));
    });
  }
  themeBtns.forEach(b => { b.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light"); }; });
  if (darkMql && typeof darkMql.addEventListener === "function") {
    darkMql.addEventListener("change", e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light"); });
  }
  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null, lastTrigger = null;

  function openModal(modal, focusEl, triggerEl) {
    lastTrigger = triggerEl || null; activeModal = modal; modal.hidden = false;
    if (focusEl && focusEl.focus) focusEl.focus();
  }
  function closeModal(modal, fallbackEl) {
    modal.hidden = true;
    const t = fallbackEl || lastTrigger;
    if (activeModal === modal) { activeModal = null; lastTrigger = null; }
    if (t && t.focus) t.focus();
  }

  document.getElementById("btnHelp").onclick = () => {
    clkSfx(); openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp"));
  };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const solved = Object.keys(st.done).length;
    document.getElementById("doneText").textContent = solved === STEPS.length
      ? `${STEPS.length} sorunun tamamını başarıyla tamamladınız.`
      : `${STEPS.length} sorudan ${solved} tanesi tamamlandı. Dilerseniz pencereyi kapatıp kalan soruları inceleyebilirsiniz.`;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    if (typeof sinyalYolla === "function") sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!helpModal.hidden) closeModal(helpModal);
      else if (!doneModal.hidden) closeModal(doneModal);
    }
  });

  applyTheme(darkMql && darkMql.matches ? "dark" : "light");
  renderAll(false);
})();
