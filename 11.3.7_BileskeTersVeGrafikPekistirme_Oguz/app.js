(function () {
  "use strict";

  const GROUPS = [[0, 1, 2], [3, 4, 5], [6, 7]];
  const groupOf = si => GROUPS.findIndex(g => g.includes(si));

  const INV_XS = [-5, -2, 1, 4, 7];
  const REP_XS = [3, 7, 1, -3];
  const kFn = x => Math.round((2 * x + 1) / (x - 2));

  const TRACES = [
    {
      label: "(f ∘ g)(1)",
      stepId: "s3",
      inLbl: "1",
      inVal: 1,
      midFnTag: "g fonksiyonu",
      midFnRule: "y = g(x)",
      midFnCls: "unit-g",
      midLbl: "g(1)",
      midVal: 3,
      outFnTag: "f fonksiyonu",
      outFnRule: "y = f(x)",
      outFnCls: "unit-f",
      outLbl: "f(3)",
      outVal: 5,
      step1Pts: [[1, 0], [1, 3]],
      step2Pts: [[3, 0], [3, 5]],
      hintBanner: "1. adım: Grafikte x = 1 noktasından g doğrusuna çıkıldığında g(1) = 3 okunur. Şimdi x = 3 noktasında f değerini belirleyiniz.",
      doneBanner: "Grafikte g(1) = 3 ve ardından f(3) = 5 olduğundan (f ∘ g)(1) = 5 olarak bulunur."
    },
    {
      label: "(f ∘ g⁻¹)(4)",
      stepId: "s4",
      inLbl: "4",
      inVal: 4,
      midFnTag: "g⁻¹ tersi",
      midFnRule: "y = 4 → x",
      midFnCls: "unit-g",
      midLbl: "g⁻¹(4)",
      midVal: 2,
      outFnTag: "f fonksiyonu",
      outFnRule: "y = f(x)",
      outFnCls: "unit-f",
      outLbl: "f(2)",
      outVal: 3,
      step1Pts: [[0, 4], [2, 4], [2, 0]],
      step2Pts: [[2, 0], [2, 3]],
      hintBanner: "1. adım: y = 4 seviyesinden g doğrusuna gidilip x eksenine inildiğinde g⁻¹(4) = 2 okunur. Şimdi x = 2 noktasında f değerini belirleyiniz.",
      doneBanner: "Grafikte g⁻¹(4) = 2 ve ardından f(2) = 3 olduğundan (f ∘ g⁻¹)(4) = 3 olarak bulunur."
    },
    {
      label: "(g ∘ f⁻¹)(−1)",
      stepId: "s5",
      inLbl: "−1",
      inVal: -1,
      midFnTag: "f⁻¹ tersi",
      midFnRule: "y = −1 → x",
      midFnCls: "unit-f",
      midLbl: "f⁻¹(−1)",
      midVal: 0,
      outFnTag: "g fonksiyonu",
      outFnRule: "y = g(x)",
      outFnCls: "unit-g",
      outLbl: "g(0)",
      outVal: 2,
      step1Pts: [[0, -1]],
      step2Pts: [[0, 0], [0, 2]],
      hintBanner: "1. adım: y = −1 değerinde f doğrusunun apsisi x = 0 olduğundan f⁻¹(−1) = 0 okunur. Şimdi x = 0 noktasında g değerini belirleyiniz.",
      doneBanner: "Grafikte f⁻¹(−1) = 0 ve ardından g(0) = 2 olduğundan (g ∘ f⁻¹)(−1) = 2 olarak bulunur."
    }
  ];

  // ── 8 Odaklı Soru (Her Ekranda Tek Soru, Tek Eylem) ────────────
  const STEPS = [
    {
      id: "s0",
      title: "Fonksiyon ile Tersinin Bileşkesi",
      gate: {
        check: () => st.invMode === "inverse" && st.invX === 4,
        todo: "Önce f ve f⁻¹ Bileşkesi modunda girdi seçicisinden x = 4 butonuna tıklayarak iki işlem zincirini inceleyiniz.",
        ready: "✓ x = 4 için iki bileşke zinciri de incelendi. Şimdi genelleme sonucunu seçiniz."
      },
      prompt: "Gerçek sayılarda bire bir ve örten bir <strong>f</strong> fonksiyonu ile tersi <strong>f⁻¹</strong> için <strong>(f ∘ f⁻¹)(x)</strong> ve <strong>(f⁻¹ ∘ f)(x)</strong> bileşkeleri hangisine eşittir?",
      options: [
        "Doğrusal referans fonksiyon olan x ifadesine eşittir.",
        "Her zaman 0 sabit fonksiyonuna eşittir.",
        "Her zaman 1 sabit fonksiyonuna eşittir.",
        "f fonksiyonunun kendisine eşittir."
      ],
      ans: 0,
      okMsg: "Doğru. Bir fonksiyon ile tersi birbirinin etkisini geri alır; dolayısıyla her x ∈ ℝ için (f ∘ f⁻¹)(x) = (f⁻¹ ∘ f)(x) = x olur.",
      errMap: [
        "",
        "x = 4 seçildiğinde çıktı 0 değil, girdinin kendisi olan 4 değerine eşittir.",
        "x = 4 seçildiğinde çıktı 1 değil, 4 değerine eşittir.",
        "f(4) = 10 iken (f ∘ f⁻¹)(4) = 4 elde edilir; sonuç f(x) değildir."
      ],
      hint: "x = −5, −2, 1, 4, 7 değerlerini deneyerek girdi ile son çıktıyı karşılaştırınız."
    },
    {
      id: "s1",
      title: "Tek Sayıda Tekrarlı Bileşke",
      gate: {
        check: () => st.invMode === "repeat" && st.repN >= 2,
        todo: "Önce Tekrarlı Bileşke: k = k⁻¹ moduna geçiniz ve tekrar sayısı sürgüsünü en az 2 değerine hareket ettiriniz.",
        ready: "✓ Tekrarlı bileşke döngüsü gözlemlendi. Şimdi 9 kez uygulanan k işleminin sonucunu seçiniz."
      },
      prompt: "<em>k: ℝ − {2} → ℝ − {2}, k(x) = (2x + 1) / (x − 2)</em> fonksiyonu için <strong>k(x) = k⁻¹(x)</strong> eşitliği sağlanmaktadır. <strong>x = 3</strong> başlangıç değerine <strong>k fonksiyonu 9 kez</strong> ardışık olarak uygulanırsa sonuç kaç olur?",
      options: ["7", "3", "9", "−3"],
      ans: 0,
      okMsg: "Doğru. Ardışık iki k işlemi birbirini götürür; 9 tek sayı olduğundan sonuç k(3) = 7 değerine eşittir.",
      errMap: [
        "",
        "3 değeri çift sayıda (ör. 2, 4, 6, 8) tekrarlı bileşke uygulandığında elde edilir.",
        "Tekrar sayısı olan 9 değeri çıktı değildir; k(3) = 7 hesabını kontrol ediniz.",
        "−3 değeri x = 1 başlangıç değerinin çıktısıdır; x = 3 için k(3) = (6 + 1) / (3 − 2) = 7 olur."
      ],
      hint: "Sürgüyü 1, 2, 3, 4 değerlerine getirerek tek sayılardaki ve çift sayılardaki sonuçları karşılaştırınız."
    },
    {
      id: "s2",
      title: "Çift Sayıda Tekrarlı Bileşke",
      prompt: "Aynı <em>k(x) = (2x + 1) / (x − 2)</em> fonksiyonu için <strong>x = 3</strong> başlangıç değerine <strong>k fonksiyonu 2026 kez</strong> ardışık olarak uygulanırsa sonuç kaç olur?",
      options: ["3", "7", "2026", "1"],
      ans: 0,
      okMsg: "Doğru. 2026 sayısı çift olduğundan tüm (k ∘ k⁻¹) çiftleri doğrusal referans fonksiyonu verir ve sonuç başlangıç değeri olan 3 olur.",
      errMap: [
        "",
        "7 değeri tek sayıda tekrarlı bileşke için elde edilir; 2026 çift sayıdır.",
        "Tekrar sayısının kendisi çıktı olarak alınmaz.",
        "1 sayısı bu döngüde (3 ↔ 7) yer almamaktadır."
      ],
      hint: "2026 sayısının tek mi yoksa çift mi olduğuna bakarak döngünün hangi değerde biteceğini belirleyiniz."
    },
    {
      id: "s3",
      title: "Grafikte (f ∘ g)(1) Değerini Okuma",
      gate: {
        check: () => st.graphTrace === 0,
        todo: "Önce grafik izleme butonlarından (f ∘ g)(1) seçeneğine tıklayınız.",
        ready: "✓ (f ∘ g)(1) kılavuzu gösterildi. 1. adım değerini f grafiğinden devam ettirip sonucu seçiniz."
      },
      prompt: "Verilen <strong>f</strong> ve <strong>g</strong> fonksiyonlarının grafiklerine göre <strong>(f ∘ g)(1) = f(g(1))</strong> işleminin sonucu kaçtır?",
      options: ["5", "3", "1", "4"],
      ans: 0,
      okMsg: "Doğru. g grafiğinden g(1) = 3 bulunur; ardından f grafiğinden f(3) = 5 değeri okunur.",
      errMap: [
        "",
        "3 değeri yalnızca ilk adım olan g(1) çıktısıdır; şimdi x = 3 için f(3) değerini okuyunuz.",
        "1 değeri başlangıç girdisidir; iki adımın son çıktısı değildir.",
        "4 değeri x = 3 noktasında f grafiğinin üzerinde değildir; (3, 5) kesişim noktasını inceleyiniz."
      ],
      hint: "Mavi f doğrusunun x = 3 noktasındaki y değerine bakınız."
    },
    {
      id: "s4",
      title: "Grafikte (f ∘ g⁻¹)(4) Değerini Okuma",
      gate: {
        check: () => st.graphTrace === 1,
        todo: "Önce grafik izleme butonlarından (f ∘ g⁻¹)(4) seçeneğine tıklayınız.",
        ready: "✓ y = 4 seviyesinden g⁻¹(4) = 2 kılavuzu çizildi. Şimdi f grafiğinden sonucu okuyup seçiniz."
      },
      prompt: "Verilen <strong>f</strong> ve <strong>g</strong> fonksiyonlarının grafiklerine göre <strong>(f ∘ g⁻¹)(4) = f(g⁻¹(4))</strong> işleminin sonucu kaçtır?",
      options: ["3", "2", "5", "1"],
      ans: 0,
      okMsg: "Doğru. g grafiğinde y = 4 değerine karşılık gelen apsis x = 2 olduğundan g⁻¹(4) = 2 bulunur; ardından f(2) = 3 değeri okunur.",
      errMap: [
        "",
        "2 değeri yalnızca ilk adım olan g⁻¹(4) değeridir; şimdi f(2) değerini belirleyiniz.",
        "5 değeri f(3) çıktısıdır; burada f(2) değeri sorulmaktadır.",
        "1 değeri f(1) çıktısıdır; x = 2 noktasındaki mavi noktanın ordinatını okuyunuz."
      ],
      hint: "Turuncu g doğrusunda y = 4 noktasının apsisini bulup o apsis için mavi f doğrusundaki y değerini okuyunuz."
    },
    {
      id: "s5",
      title: "Grafikte (g ∘ f⁻¹)(−1) Değerini Okuma",
      gate: {
        check: () => st.graphTrace === 2,
        todo: "Önce grafik izleme butonlarından (g ∘ f⁻¹)(−1) seçeneğine tıklayınız.",
        ready: "✓ f⁻¹(−1) = 0 kılavuzu gösterildi. Şimdi g grafiğinden g(0) değerini okuyup seçiniz."
      },
      prompt: "Verilen <strong>f</strong> ve <strong>g</strong> fonksiyonlarının grafiklerine göre <strong>(g ∘ f⁻¹)(−1) = g(f⁻¹(−1))</strong> işleminin sonucu kaçtır?",
      options: ["2", "0", "−1", "1"],
      ans: 0,
      okMsg: "Doğru. f grafiğinde y = −1 değerine karşılık gelen apsis x = 0 olduğundan f⁻¹(−1) = 0 bulunur; ardından g(0) = 2 değeri okunur.",
      errMap: [
        "",
        "0 değeri yalnızca ilk adım olan f⁻¹(−1) değeridir; şimdi x = 0 için g(0) değerini okuyunuz.",
        "−1 değeri başlangıçta verilen y değeridir; bileşkenin son çıktısı değildir.",
        "Turuncu g doğrusunun y eksenini kestiği nokta (0, 2) noktasıdır."
      ],
      hint: "Turuncu g doğrusunun x = 0 noktasındaki y değerine bakınız."
    },
    {
      id: "s6",
      title: "Gerçek Yaşamda Geri Yönlü Çözüm",
      prompt: "Bir deney kabındaki gazın sıcaklığı (Kelvin) zamana (dakika) bağlı olarak <em>f(t) = 5t + 300</em> ve hacmi (mililitre) sıcaklığa bağlı olarak <em>g(x) = 2x</em> fonksiyonlarıyla modellenmiştir. Buna göre gazın hacmi kaç <strong>dakika</strong> sonra <strong>750 mililitre</strong> olur?",
      options: ["15 dakika", "10 dakika", "20 dakika", "375 dakika"],
      ans: 0,
      okMsg: "Doğru. Önce 2x = 750 eşitliğinden x = 375 Kelvin bulunur; ardından 5t + 300 = 375 eşitliğinden t = 15 dakika elde edilir.",
      errMap: [
        "",
        "10 dakika sonunda sıcaklık 350 Kelvin ve hacim 700 mililitre olur.",
        "20 dakika sonunda sıcaklık 400 Kelvin ve hacim 800 mililitre olur.",
        "375 değeri süre değil, hacmin 750 mililitre olduğu sıcaklık (Kelvin) değeridir."
      ],
      hint: "Süre sürgüsünü hareket ettirerek hacmin 750 mililitre olduğu t değerini bulunuz veya 10t + 600 = 750 eşitliğini çözünüz."
    },
    {
      id: "s7",
      title: "Fonksiyonu Bileşke Olarak Ayrıştırma",
      prompt: "Gerçek sayılarda <em>a(x) = x − 3</em>, <em>b(x) = x²</em> ve <em>c(x) = x + 4</em> fonksiyonları veriliyor. <strong>m(x) = (x − 3)² + 4</strong> fonksiyonu bu üç fonksiyonun bileşkesi olarak nasıl ifade edilir?",
      options: [
        "m(x) = (c ∘ b ∘ a)(x)",
        "m(x) = (a ∘ b ∘ c)(x)",
        "m(x) = (b ∘ c ∘ a)(x)",
        "m(x) = (a ∘ c ∘ b)(x)"
      ],
      ans: 0,
      okMsg: "Tebrikler. Tüm soruları başarıyla tamamladınız. Önce a(x) = x − 3, sonra b ile karesi (x − 3)², en son c ile +4 eklendiğinde c(b(a(x))) = (x − 3)² + 4 elde edilir.",
      errMap: [
        "",
        "(a ∘ b ∘ c)(x) = (x + 4)² − 3 eşitliğini verir; işlem sırası tersten yazılmıştır.",
        "(b ∘ c ∘ a)(x) = ((x − 3) + 4)² = (x + 1)² eşitliğini verir.",
        "(a ∘ c ∘ b)(x) = (x² + 4) − 3 = x² + 1 eşitliğini verir."
      ],
      hint: "x değerine sırasıyla hangi üç işlemin uygulandığını içten dışa doğru sıralayınız."
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    idx: 0,
    invMode: "inverse", // "inverse" | "repeat"
    invX: 1,
    repX: 3,
    repN: 1,
    graphTrace: 0,
    timeMin: 5,
    done: {},
    pick: {},
    status: {},
    pipeOpen: { a: true, b: false, c: false },
    theme: "light",
    sound: true
  };

  function syncPipeOpenForStep(stepIdx) {
    const g = groupOf(stepIdx);
    st.pipeOpen = { a: g === 0, b: g === 1, c: g === 2 };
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

  // ── Grafik Çizimi (Bölüm b) ────────────────────────────────────
  function drawGraph() {
    const canvas = document.getElementById("graphCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 40) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(rect.width);
    const H = 240;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    }

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const cs = getComputedStyle(document.documentElement);
    const cGrid = cs.getPropertyValue("--graph-grid").trim() || "#DCE4F4";
    const cAxis = cs.getPropertyValue("--graph-axis").trim() || "#526180";
    const cF = cs.getPropertyValue("--graph-f").trim() || "#2563EB";
    const cG = cs.getPropertyValue("--graph-g").trim() || "#D97706";
    const cRay = cs.getPropertyValue("--graph-ray").trim() || "#7C3AED";
    const cComp = cs.getPropertyValue("--graph-comp").trim() || "#0D9488";
    const cSurf = cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF";

    const padL = 32, padR = 16, padT = 16, padB = 24;
    const xMin = -3, xMax = 5, yMin = -3, yMax = 6;
    const tx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const ty = y => padT + (H - padT - padB) - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

    // Grid
    ctx.strokeStyle = cGrid;
    ctx.lineWidth = 1;
    for (let xv = -2; xv <= 4; xv++) {
      ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke();
    }
    for (let yv = -2; yv <= 5; yv++) {
      ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = cAxis;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx(0), padT); ctx.lineTo(tx(0), H - padB); ctx.stroke();

    ctx.fillStyle = cAxis;
    ctx.font = "700 11px Segoe UI, system-ui, sans-serif";
    ctx.textAlign = "center";
    [-2, -1, 1, 2, 3, 4].forEach(xv => ctx.fillText(String(xv), tx(xv), ty(0) + 14));
    ctx.fillText("x", W - padR - 4, ty(0) - 6);
    ctx.textAlign = "right";
    [-2, -1, 1, 2, 3, 4, 5].forEach(yv => ctx.fillText(String(yv), tx(0) - 6, ty(yv) + 4));
    ctx.fillText("y", tx(0) - 6, padT + 8);

    // Clip curves
    const drawLine = (fn, color) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, W - padL - padR, H - padT - padB);
      ctx.clip();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(tx(xMin), ty(fn(xMin)));
      ctx.lineTo(tx(xMax), ty(fn(xMax)));
      ctx.stroke();
      ctx.restore();
    };

    const fFn = x => 2 * x - 1;
    const gFn = x => x + 2;
    drawLine(fFn, cF);
    drawLine(gFn, cG);

    // Subtle lattice dots on lines
    [[0, -1], [1, 1], [2, 3], [3, 5]].forEach(([px, py]) => {
      ctx.fillStyle = cF; ctx.beginPath(); ctx.arc(tx(px), ty(py), 3.2, 0, Math.PI * 2); ctx.fill();
    });
    [[-2, 0], [0, 2], [1, 3], [2, 4], [3, 5]].forEach(([px, py]) => {
      ctx.fillStyle = cG; ctx.beginPath(); ctx.arc(tx(px), ty(py), 3.2, 0, Math.PI * 2); ctx.fill();
    });

    // Active trace rays
    const tr = TRACES[st.graphTrace];
    const solved = !!st.done[tr.stepId];

    // Step 1 violet dashed guide
    ctx.save();
    ctx.strokeStyle = cRay;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    tr.step1Pts.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(tx(px), ty(py));
      else ctx.lineTo(tx(px), ty(py));
    });
    ctx.stroke();
    ctx.restore();

    // Highlight step 1 target dot
    const last1 = tr.step1Pts[tr.step1Pts.length - 1];
    ctx.fillStyle = cRay;
    ctx.beginPath(); ctx.arc(tx(last1[0]), ty(last1[1]), 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = cSurf; ctx.lineWidth = 1.6; ctx.stroke();

    // Step 2 teal guide & dot ONLY after solved
    if (solved) {
      ctx.save();
      ctx.strokeStyle = cComp;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      tr.step2Pts.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(tx(px), ty(py));
        else ctx.lineTo(tx(px), ty(py));
      });
      ctx.stroke();
      ctx.restore();

      const last2 = tr.step2Pts[tr.step2Pts.length - 1];
      ctx.fillStyle = cComp;
      ctx.beginPath(); ctx.arc(tx(last2[0]), ty(last2[1]), 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();
    }
  }

  // ── Etkileşimli İnceleme Alanı ─────────────────────────────────
  function renderWork() {
    const panel = document.getElementById("workPanel");
    const showGraph = st.idx >= 3;
    const showModel = st.idx >= 6;
    const isInv = st.invMode === "inverse";

    const invControls = isInv
      ? `
        <div class="x-picker">
          <span class="x-picker-lbl">Girdi (x):</span>
          <div class="x-pills">${INV_XS.map(xv => `<button type="button" class="x-pill${xv === st.invX ? " active" : ""}" data-ix="${xv}" aria-pressed="${xv === st.invX}">${xv}</button>`).join("")}</div>
        </div>
      `
      : `
        <div class="x-picker">
          <span class="x-picker-lbl">Başlangıç (x):</span>
          <div class="x-pills">${REP_XS.map(xv => `<button type="button" class="x-pill${xv === st.repX ? " active" : ""}" data-rx="${xv}" aria-pressed="${xv === st.repX}">${xv}</button>`).join("")}</div>
        </div>
      `;

    const invBody = isInv
      ? `
        <div class="order-grid">
          <div class="order-row">
            <div class="order-row-head"><span>(f⁻¹ ∘ f)(x) = f⁻¹(f(x))</span><span>f(x) = 3x − 2 · f⁻¹(x) = (x + 2) / 3</span></div>
            <div class="pipe-flow">
              <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num" id="inv1In"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-f"><span class="unit-tag">f fonksiyonu</span><span class="unit-rule">3x − 2</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node"><span class="val-node-lbl">f(x)</span><span class="val-node-num" id="inv1Mid"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-g"><span class="unit-tag">f⁻¹ tersi</span><span class="unit-rule">(x + 2) / 3</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node is-ok"><span class="val-node-lbl">Sonuç</span><span class="val-node-num" id="inv1Out"></span></div>
            </div>
          </div>
          <div class="order-row">
            <div class="order-row-head"><span>(f ∘ f⁻¹)(x) = f(f⁻¹(x))</span><span>Ters sıra</span></div>
            <div class="pipe-flow">
              <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num" id="inv2In"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-g"><span class="unit-tag">f⁻¹ tersi</span><span class="unit-rule">(x + 2) / 3</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node"><span class="val-node-lbl">f⁻¹(x)</span><span class="val-node-num" id="inv2Mid"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-f"><span class="unit-tag">f fonksiyonu</span><span class="unit-rule">3x − 2</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node is-ok"><span class="val-node-lbl">Sonuç</span><span class="val-node-num" id="inv2Out"></span></div>
            </div>
          </div>
        </div>
        <div class="status-banner ok" id="invStatus" aria-live="polite"></div>
      `
      : `
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="repSlider">Tekrar Sayısı (n)</label>
            <input type="range" id="repSlider" class="range-input" min="1" max="8" step="1" value="${st.repN}" aria-label="Tekrar sayısı sürgüsü">
            <span class="val-pill" id="repVal">${st.repN} kez</span>
          </div>
        </div>
        <div class="chain-pills" id="repChain" aria-label="Tekrarlı bileşke değer zinciri"></div>
        <div class="status-banner ok" id="repStatus" aria-live="polite"></div>
      `;

    const graphSection = showGraph ? `
      <details class="pipe-section c-pipe" id="pipeGraph"${st.pipeOpen.b ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Grafikten Bileşke ve Ters Okuma</span></span>
          <span class="pipe-meta" id="metaGraph"></span>
        </summary>
        <div class="pipe-body">
          <div class="trace-grid">
            ${TRACES.map((tr, i) => `<button type="button" class="trace-btn${i === st.graphTrace ? " active" : ""}" data-tr="${i}" aria-pressed="${i === st.graphTrace}">${tr.label}</button>`).join("")}
          </div>
          <div class="pipe-flow" id="graphFlow"></div>
          <div class="status-banner" id="graphStatus" aria-live="polite"></div>
          <div class="canvas-wrap">
            <canvas id="graphCanvas" aria-label="f ve g fonksiyonlarının koordinat sistemi grafiği"></canvas>
            <div class="graph-legend" id="graphLegend"></div>
          </div>
        </div>
      </details>
    ` : "";

    const decompSolved = !!st.done.s7;
    const modelSection = showModel ? `
      <details class="pipe-section d-pipe" id="pipeModel"${st.pipeOpen.c ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Geri Yönlü Çözüm ve Fonksiyon Ayrıştırma</span></span>
          <span class="pipe-meta" id="metaModel"></span>
        </summary>
        <div class="pipe-body">
          <div class="subcard-box">
            <div class="subcard-title">Gerçek Yaşam: Sıcaklık ve Hacim Modeli (t ≥ 0)</div>
            <div class="ctrl-box">
              <div class="slider-row">
                <label for="timeSlider">Geçen Süre (t)</label>
                <input type="range" id="timeSlider" class="range-input" min="0" max="20" step="5" value="${st.timeMin}" aria-label="Geçen süre sürgüsü">
                <span class="val-pill" id="timeVal">${st.timeMin} dakika</span>
              </div>
            </div>
            <div class="pipe-flow">
              <div class="val-node"><span class="val-node-lbl">Süre</span><span class="val-node-num" id="tmIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-f"><span class="unit-tag">Sıcaklık</span><span class="unit-rule">f(t) = 5t + 300</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node"><span class="val-node-lbl">Kelvin</span><span class="val-node-num" id="tmMid"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-g"><span class="unit-tag">Hacim</span><span class="unit-rule">g(x) = 2x</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node is-ok"><span class="val-node-lbl">mililitre</span><span class="val-node-num" id="tmOut"></span></div>
            </div>
            <div class="status-banner ok" id="tmStatus"></div>
          </div>

          <div class="subcard-box">
            <div class="subcard-title">Fonksiyonu Bileşke Olarak Ayrıştırma: m(x) = (x − 3)² + 4</div>
            <div class="base-chips">
              <span class="base-chip">a(x) = x − 3</span>
              <span class="base-chip">b(x) = x²</span>
              <span class="base-chip">c(x) = x + 4</span>
            </div>
            <div class="pipe-flow">
              <div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">x</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box ${decompSolved ? "unit-f" : "is-hidden"}"><span class="unit-tag">${decompSolved ? "1. işlem" : "?"}</span><span class="unit-rule">${decompSolved ? "a(x) = x − 3" : "Belirlenecek"}</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box ${decompSolved ? "unit-g" : "is-hidden"}"><span class="unit-tag">${decompSolved ? "2. işlem" : "?"}</span><span class="unit-rule">${decompSolved ? "b(x) = x²" : "Belirlenecek"}</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box ${decompSolved ? "unit-t" : "is-hidden"}"><span class="unit-tag">${decompSolved ? "3. işlem" : "?"}</span><span class="unit-rule">${decompSolved ? "c(x) = x + 4" : "Belirlenecek"}</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node is-wide ${decompSolved ? "is-ok" : "is-ask"}"><span class="val-node-lbl">m(x)</span><span class="val-node-num">${decompSolved ? "(c ∘ b ∘ a)(x)" : "(x − 3)² + 4"}</span></div>
            </div>
          </div>
        </div>
      </details>
    ` : "";

    panel.innerHTML = `
      <div class="work-head">
        <h3 class="work-title">Etkileşimli İnceleme Alanı</h3>
        <span class="formula-chip" id="liveChip"></span>
      </div>

      <details class="pipe-section" id="pipeInv"${st.pipeOpen.a ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Ters Fonksiyon ve Tekrarlı Bileşke İncelemesi</span></span>
          <span class="pipe-meta" id="metaInv"></span>
        </summary>
        <div class="pipe-body">
          <div class="controls-row">
            <div class="mode-switch" role="group" aria-label="İnceleme modu">
              <button type="button" class="mode-btn${isInv ? " active" : ""}" data-imode="inverse" aria-pressed="${isInv}">f ve f⁻¹ Bileşkesi</button>
              <button type="button" class="mode-btn${!isInv ? " active" : ""}" data-imode="repeat" aria-pressed="${!isInv}">Tekrarlı: k = k⁻¹</button>
            </div>
            ${invControls}
          </div>
          ${invBody}
        </div>
      </details>

      ${graphSection}
      ${modelSection}
    `;

    panel.querySelectorAll("[data-imode]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.invMode = btn.dataset.imode;
        renderWork();
        updateGateStatus();
      };
    });

    panel.querySelectorAll("[data-ix]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.invX = Number(btn.dataset.ix);
        panel.querySelectorAll("[data-ix]").forEach(b => {
          const act = Number(b.dataset.ix) === st.invX;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        updateWorkValues();
        updateGateStatus();
      };
    });

    panel.querySelectorAll("[data-rx]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.repX = Number(btn.dataset.rx);
        panel.querySelectorAll("[data-rx]").forEach(b => {
          const act = Number(b.dataset.rx) === st.repX;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        updateWorkValues();
      };
    });

    const repSlider = document.getElementById("repSlider");
    if (repSlider) {
      repSlider.oninput = e => {
        st.repN = Number(e.target.value);
        updateWorkValues();
        updateGateStatus();
      };
    }

    panel.querySelectorAll("[data-tr]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.graphTrace = Number(btn.dataset.tr);
        panel.querySelectorAll("[data-tr]").forEach(b => {
          const act = Number(b.dataset.tr) === st.graphTrace;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        updateWorkValues();
        updateGateStatus();
      };
    });

    const timeSlider = document.getElementById("timeSlider");
    if (timeSlider) {
      timeSlider.oninput = e => {
        st.timeMin = Number(e.target.value);
        updateWorkValues();
      };
    }

    [["pipeInv", "a"], ["pipeGraph", "b"], ["pipeModel", "c"]].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("toggle", () => {
          st.pipeOpen[key] = el.open;
          if (id === "pipeGraph" && el.open) drawGraph();
          updateWorkValues();
        });
      }
    });

    updateWorkValues();
  }

  function updateWorkValues() {
    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const curG = groupOf(st.idx);
    const tr = TRACES[st.graphTrace];

    if (curG === 0) setT("liveChip", st.invMode === "inverse" ? `x = ${st.invX}` : `k · n = ${st.repN} kez`);
    else if (curG === 1) setT("liveChip", tr.label);
    else setT("liveChip", `t = ${st.timeMin} dakika`);

    // ── Bölüm a ──
    if (st.invMode === "inverse") {
      const x = st.invX;
      const fx = 3 * x - 2;
      const finvx = (x + 2) / 3;
      setT("inv1In", String(x)); setT("inv1Mid", String(fx)); setT("inv1Out", String(x));
      setT("inv2In", String(x)); setT("inv2Mid", String(finvx)); setT("inv2Out", String(x));
      setT("invStatus", `x = ${x} için (f ∘ f⁻¹)(${x}) = (f⁻¹ ∘ f)(${x}) = ${x} olur.`);
    } else {
      const n = st.repN;
      setT("repVal", `${n} kez`);
      const vals = [st.repX];
      for (let i = 0; i < n; i++) vals.push(kFn(vals[vals.length - 1]));
      const chainEl = document.getElementById("repChain");
      if (chainEl) {
        chainEl.innerHTML = vals.map((v, i) => {
          const cls = i === 0 ? "is-start" : (i === vals.length - 1 ? "is-end" : "");
          return `${i > 0 ? `<span class="flow-arrow" aria-hidden="true">→</span>` : ""}<span class="cyc-pill ${cls}">${v}</span>`;
        }).join("");
      }
      const isEven = n % 2 === 0;
      const last = vals[vals.length - 1];
      setT("repStatus", isEven
        ? `n = ${n} çift sayıdır; k = k⁻¹ olduğundan sonuç başlangıç değeri olan ${last} sayısına eşittir.`
        : `n = ${n} tek sayıdır; sonuç k(${st.repX}) = ${last} sayısına eşittir.`);
    }
    setT("metaInv", st.done.s2
      ? "(f ∘ f⁻¹)(x) = x · k = k⁻¹ tekrarlı örüntü incelendi"
      : (st.invMode === "inverse" ? `f ve f⁻¹ · x = ${st.invX}` : `k = k⁻¹ · n = ${st.repN}`));

    // ── Bölüm b ──
    const solved = !!st.done[tr.stepId];
    const flowEl = document.getElementById("graphFlow");
    if (flowEl) {
      flowEl.innerHTML = `
        <div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num">${tr.inLbl}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="unit-box ${tr.midFnCls}"><span class="unit-tag">${tr.midFnTag}</span><span class="unit-rule">${tr.midFnRule}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="val-node"><span class="val-node-lbl">${tr.midLbl}</span><span class="val-node-num">${tr.midVal}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="unit-box ${tr.outFnCls}"><span class="unit-tag">${tr.outFnTag}</span><span class="unit-rule">${tr.outFnRule}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="val-node ${solved ? "is-ok" : "is-ask"}" id="graphOut"><span class="val-node-lbl">${tr.outLbl}</span><span class="val-node-num">${solved ? tr.outVal : "?"}</span></div>
      `;
    }
    const gStat = document.getElementById("graphStatus");
    if (gStat) {
      gStat.className = `status-banner ${solved ? "ok" : "warn"}`;
      gStat.textContent = solved ? tr.doneBanner : tr.hintBanner;
    }
    const gLeg = document.getElementById("graphLegend");
    if (gLeg) {
      gLeg.innerHTML = `
        <span class="leg-item"><span class="leg-swatch is-f" aria-hidden="true"></span><span>f fonksiyonunun grafiği</span></span>
        <span class="leg-item"><span class="leg-swatch is-g" aria-hidden="true"></span><span>g fonksiyonunun grafiği</span></span>
        <span class="leg-item"><span class="leg-swatch is-ray" aria-hidden="true"></span><span>1. adım okuma kılavuzu</span></span>
        ${solved
          ? `<span class="leg-item"><span class="leg-dot is-comp" aria-hidden="true"></span><span>2. adım sonuç noktası</span></span>`
          : `<span class="leg-item is-pending"><span class="leg-dot is-pending" aria-hidden="true"></span><span>2. adım sonuç (kontrol sonrası)</span></span>`}
      `;
    }
    setT("metaGraph", st.done.s5
      ? "(f ∘ g)(1) = 5 · (f ∘ g⁻¹)(4) = 3 · (g ∘ f⁻¹)(−1) = 2"
      : `${tr.label} inceleniyor`);
    drawGraph();

    // ── Bölüm c ──
    const t = st.timeMin;
    const temp = 5 * t + 300;
    const vol = 2 * temp;
    setT("timeVal", `${t} dakika`);
    setT("tmIn", `${t} dakika`);
    setT("tmMid", `${temp} Kelvin`);
    setT("tmOut", `${vol} mililitre`);
    setT("tmStatus", `h(t) = (g ∘ f)(t) = 10t + 600 eşitliği için t = ${t} dakika sonunda hacim ${vol} mililitre olur.`);
    setT("metaModel", st.done.s7
      ? "t = 15 dakika → 750 mililitre · m(x) = (c ∘ b ∘ a)(x)"
      : `t = ${t} dakika → ${vol} mililitre`);
  }

  function updateGateStatus() {
    const step = STEPS[st.idx];
    if (!step.gate) return;
    const box = document.getElementById("stepActionStatus");
    if (!box) return;
    const ok = step.gate.check();
    box.className = `step-action-status${ok ? " ready" : ""}`;
    box.textContent = ok ? step.gate.ready : step.gate.todo;
  }

  // ── Soru Kartı ─────────────────────────────────────────────────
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

    const gateHtml = step.gate
      ? `<div id="stepActionStatus" class="step-action-status${step.gate.check() ? " ready" : ""}" aria-live="polite">${step.gate.check() ? step.gate.ready : step.gate.todo}</div>`
      : "";

    const optsHtml = `<div class="q-options">` + step.options.map((lbl, oi) => {
      let cls = "opt-btn";
      if (picked === oi) cls += status === "ok" ? " win" : (status === "err" ? " wrong" : "");
      return `<button type="button" class="${cls}" data-oi="${oi}">${lbl}</button>`;
    }).join("") + `</div>`;

    let fbHtml = "";
    if (status === "ok") fbHtml = `<div class="item-feedback ok" aria-live="polite">✓ ${step.okMsg}</div>`;
    else if (status === "err") fbHtml = `<div class="item-feedback err" aria-live="polite">${step.errMap[picked] || "Yanıtınızı gözden geçirip yeniden deneyiniz."}</div>`;

    document.getElementById("mobileLead").innerHTML = makeLead(true);

    const panel = document.getElementById("taskPanel");
    panel.className = `task-panel${isDone ? " ok" : ""}`;
    panel.innerHTML = `
      <div class="task-lead-block">${makeLead(false)}</div>
      ${gateHtml}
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
        if (step.gate && !step.gate.check() && !isDone) {
          errSfx();
          updateGateStatus();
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
      st.invMode = "inverse";
      st.invX = 1;
      st.repX = 3;
      st.repN = 1;
      st.graphTrace = 0;
      st.timeMin = 5;
      st.done = {};
      st.pick = {};
      st.status = {};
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
    if (nextIdx === 3) st.graphTrace = 0;
    if (nextIdx === 4) st.graphTrace = 1;
    if (nextIdx === 5) st.graphTrace = 2;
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
  window.addEventListener("resize", () => drawGraph());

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
    drawGraph();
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
