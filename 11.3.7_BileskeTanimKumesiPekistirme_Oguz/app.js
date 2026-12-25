(function () {
  "use strict";

  // ── Veri Tabloları ve Gruplar ──────────────────────────────────
  const F_TABLE = [[2, 1], [4, 3], [6, 5], [8, 7], [10, 12]];
  const G_TABLE = [[1, 4], [3, 8], [5, 2], [7, 6], [9, 10]];
  const fMap = new Map(F_TABLE);
  const gMap = new Map(G_TABLE);

  const GROUPS = [[0, 1, 2], [3, 4, 5], [6, 7]];
  const groupOf = si => GROUPS.findIndex(g => g.includes(si));

  function fmtNum(v, decimals) {
    if (!Number.isFinite(v)) return "Tanımsız";
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    const fixed = v.toFixed(decimals === undefined ? 2 : decimals).replace(/\.?0+$/, "");
    return fixed.replace(".", ",");
  }

  // ── 8 Odaklı Soru (Her Ekranda Tek Soru, Tek Eylem) ────────────
  const STEPS = [
    {
      id: "s0",
      title: "Tabloda Bileşke Değer Okuma",
      gate: {
        check: () => st.tableMode === "gof" && st.tableX === 4,
        todo: "Önce işlem sırası olarak g ∘ f seçeneğini işaretleyiniz ve girdi değeri olarak x = 4 butonuna tıklayınız.",
        ready: "✓ g ∘ f ve x = 4 seçildi. Tablo 1'den f(4) değerini, ardından Tablo 2'den karşılığını okuyup yanıtınızı seçiniz."
      },
      prompt: "Tablo 1 ve Tablo 2'deki değerlere göre <strong>(g ∘ f)(4) = g(f(4))</strong> işleminin sonucu kaçtır?",
      options: ["8", "3", "6", "10"],
      ans: 0,
      okMsg: "Doğru. Tablo 1'den f(4) = 3 bulunur. Ardından Tablo 2'den g(3) = 8 değeri okunarak (g ∘ f)(4) = 8 eşitliği elde edilir.",
      errMap: [
        "",
        "3 değeri yalnızca ilk işlem olan f(4) çıktısıdır; şimdi bu çıktıyı Tablo 2'de girdi olarak kullanınız.",
        "6 değeri Tablo 2'de x = 7 girdisine karşılık gelir; f(4) = 3 olduğundan x = 3 sütununu inceleyiniz.",
        "10 değeri Tablo 2'de x = 9 girdisine karşılık gelir; x = 3 sütunundaki değeri okuyunuz."
      ],
      hint: "Önce Tablo 1'de x = 4 sütunundan f(4) değerini bulunuz; bulduğunuz sayıyı Tablo 2'de x satırında arayınız."
    },
    {
      id: "s1",
      title: "Tanımsız Değerin Nedeni",
      gate: {
        check: () => st.tableMode === "gof" && st.tableX === 10,
        todo: "Önce g ∘ f seçeneğinde girdi değeri olarak x = 10 butonuna tıklayıp zinciri inceleyiniz.",
        ready: "✓ g ∘ f ve x = 10 seçildi. Ara çıktı ile Tablo 2 arasındaki ilişkiye göre doğru açıklamayı seçiniz."
      },
      prompt: "Tablo 1 ve Tablo 2 incelendiğinde <strong>(g ∘ f)(10)</strong> değeri neden hesaplanamamaktadır?",
      options: [
        "f(10) = 12 değeri, g fonksiyonunun tanım kümesinde yer almamaktadır.",
        "10 değeri, f fonksiyonunun tanım kümesinde yer almamaktadır.",
        "g fonksiyonunun görüntü kümesinde 12 değeri yer almamaktadır.",
        "Tablo 1'de aynı girdiye birden fazla farklı çıktı karşılık gelmektedir."
      ],
      ans: 0,
      okMsg: "Doğru. f(10) = 12 elde edilir; ancak 12 sayısı Tablo 2'deki g fonksiyonunun tanım kümesinde bulunmadığı için g(12) değeri tanımsızdır.",
      errMap: [
        "",
        "10 sayısı Tablo 1'de x satırında yer alır ve f(10) = 12 olarak tanımlıdır.",
        "İkinci işlemin girdisi g fonksiyonunun tanım kümesinde aranır, görüntü kümesinde aranmaz.",
        "Tablo 1'deki her girdi değeri yalnızca tek bir çıktı değerine eşlenmektedir."
      ],
      hint: "f(10) çıktısının Tablo 2'deki x satırında bulunup bulunmadığını kontrol ediniz."
    },
    {
      id: "s2",
      title: "Fonksiyon Olma Şartı Karşılaştırması",
      gate: {
        check: () => st.visitedFog,
        todo: "Önce işlem sırası butonlarından f ∘ g seçeneğine tıklayarak tüm girdi değerlerini inceleyiniz.",
        ready: "✓ f ∘ g tablosu incelendi. İki bileşke işlemini karşılaştırıp doğru yargıyı seçiniz."
      },
      prompt: "Verilen tabloların tüm girdi değerleri dikkate alındığında, <strong>g ∘ f</strong> ve <strong>f ∘ g</strong> işlemlerinden hangisi fonksiyon olma şartını sağlar?",
      options: [
        "Yalnız f ∘ g işlemi fonksiyon olma şartını sağlar; çünkü g fonksiyonunun görüntü kümesindeki her eleman f fonksiyonunun tanım kümesinde yer alır.",
        "Yalnız g ∘ f işlemi fonksiyon olma şartını sağlar; çünkü f fonksiyonunun görüntü kümesindeki her eleman g fonksiyonunun tanım kümesinde yer alır.",
        "Her iki işlem de fonksiyon olma şartını sağlar.",
        "İki işlemden hiçbiri fonksiyon olma şartını sağlamaz."
      ],
      ans: 0,
      okMsg: "Doğru. g fonksiyonunun görüntü kümesi {2, 4, 6, 8, 10} olup f fonksiyonunun tanım kümesine eşittir. Bu nedenle f ∘ g işlemi tüm girdilerde tanımlıdır; oysa g ∘ f işlemi x = 10 için tanımsızdır.",
      errMap: [
        "",
        "g ∘ f işleminde f(10) = 12 değeri g fonksiyonunun tanım kümesinde yer almadığı için şart sağlanmaz.",
        "g ∘ f işlemi x = 10 değerinde çıktı üretmediği için fonksiyon olma şartını sağlamaz.",
        "f ∘ g işleminde {1, 3, 5, 7, 9} kümesindeki her girdi tek bir çıktıya eşlenmektedir."
      ],
      hint: "g ∘ f modunda x = 10 değerini ve f ∘ g modunda tüm x ∈ {1, 3, 5, 7, 9} değerlerini karşılaştırınız."
    },
    {
      id: "s3",
      title: "Bileşke Fonksiyonun Tanım Kümesi",
      gate: {
        check: () => st.domX === 20,
        todo: "Önce x sürgüsünü 20 değerine hareket ettirerek f(20) çıktısının g fonksiyonunun tanım kümesinde olup olmadığını gözlemleyiniz.",
        ready: "✓ x = 20 değerinde f(20) = 4 > 3 olduğu gözlemlendi. Şimdi g ∘ f fonksiyonunun en geniş tanım kümesini seçiniz."
      },
      prompt: "<em>f: [4, ∞) → ℝ, f(x) = √(x − 4)</em> ve <em>g: (−∞, 3] → ℝ, g(x) = 2x + 1</em> fonksiyonları veriliyor. <strong>g ∘ f</strong> bileşke fonksiyonunun en geniş tanım kümesi hangisidir?",
      options: ["[4, 13]", "[4, ∞)", "(−∞, 3]", "[4, 7]"],
      ans: 0,
      okMsg: "Doğru. x ≥ 4 ve √(x − 4) ≤ 3 koşulları birlikte çözülürse x − 4 ≤ 9 ve buradan 4 ≤ x ≤ 13 elde edilir.",
      errMap: [
        "",
        "x > 13 değerlerinde f(x) > 3 olur; bu sayılar g fonksiyonunun tanım kümesi olan (−∞, 3] aralığında yer almaz.",
        "(−∞, 3] aralığı g fonksiyonunun tanım kümesidir; x < 4 için f(x) gerçek sayılarda tanımlı değildir.",
        "[4, 7] aralığı çok dardır; örneğin x = 8 için f(8) = 2 ≤ 3 olduğundan (g ∘ f)(8) = 5 değeri tanımlıdır."
      ],
      hint: "İki koşulu birlikte sağlayınız: x ≥ 4 ve √(x − 4) ≤ 3 (eşitsizliğin her iki tarafının karesini alınız)."
    },
    {
      id: "s4",
      title: "Bileşke Fonksiyonun Cebirsel Temsili",
      prompt: "Tanım kümesi <strong>[4, 13]</strong> olarak belirlenen <strong>g ∘ f</strong> bileşke fonksiyonunun cebirsel temsili hangisidir?",
      options: [
        "(g ∘ f)(x) = 2√(x − 4) + 1",
        "(g ∘ f)(x) = √(2x − 3)",
        "(g ∘ f)(x) = 2√x − 3",
        "(g ∘ f)(x) = √(x − 4) + 2x + 1"
      ],
      ans: 0,
      okMsg: "Doğru. g(x) = 2x + 1 cebirsel temsilinde x yerine f(x) = √(x − 4) yazıldığında (g ∘ f)(x) = 2√(x − 4) + 1 eşitliği elde edilir. Grafikte bileşke fonksiyonun eğrisi ve [1, 7] görüntü aralığı artık görünür durumdadır.",
      errMap: [
        "",
        "√(2x − 3) ifadesi (f ∘ g)(x) işlem sırasına karşılık gelir; burada g(f(x)) sorulmaktadır.",
        "2√x − 3 ifadesinde x − 4 farkı kök dışına doğru şekilde aktarılmamıştır.",
        "Bileşke işleminde iki cebirsel temsil toplanmaz; f(x) ifadesi g fonksiyonunda x yerine yazılır."
      ],
      hint: "g(x) = 2x + 1 eşitliğinde x yerine f(x) = √(x − 4) ifadesini yerleştiriniz."
    },
    {
      id: "s5",
      title: "Tanım Kümeleri Arasındaki İlişki",
      prompt: "Grafik ve elde edilen aralıklar incelendiğinde <strong>g ∘ f</strong> fonksiyonunun tanım kümesi olan <strong>[4, 13]</strong> ile <strong>f</strong> fonksiyonunun tanım kümesi olan <strong>[4, ∞)</strong> arasındaki ilişki hangisidir?",
      options: [
        "g ∘ f fonksiyonunun tanım kümesi, f fonksiyonunun tanım kümesinin bir alt kümesidir.",
        "f fonksiyonunun tanım kümesi, g ∘ f fonksiyonunun tanım kümesinin bir alt kümesidir.",
        "g ∘ f fonksiyonunun tanım kümesi, g fonksiyonunun tanım kümesine eşittir.",
        "g ∘ f ile f fonksiyonlarının tanım kümeleri birbirine eşittir."
      ],
      ans: 0,
      okMsg: "Doğru. [4, 13] aralığındaki her sayı [4, ∞) aralığında da yer alır; g fonksiyonunun kısıtı nedeniyle bazı x değerleri elendiğinden tanım kümesi f fonksiyonunun tanım kümesinin bir alt kümesi olur.",
      errMap: [
        "",
        "x = 20 sayısı [4, ∞) aralığında bulunur; ancak [4, 13] aralığında bulunmaz.",
        "g fonksiyonunun tanım kümesi (−∞, 3] aralığı olup [4, 13] aralığına eşit değildir.",
        "x > 13 değerleri f fonksiyonunun tanım kümesinde olduğu hâlde g ∘ f fonksiyonunun tanım kümesinde değildir."
      ],
      hint: "[4, 13] kümesinin elemanlarının [4, ∞) kümesinde yer alıp almadığını grafikteki taralı bölgeden inceleyiniz."
    },
    {
      id: "s6",
      title: "Bileşke İşleminde Sıranın Etkisi",
      prompt: "Gerçek sayılarda tanımlı <em>p(x) = 2x + 1</em> ve <em>q(x) = x² − 1</em> fonksiyonları için <strong>p ∘ q</strong> ve <strong>q ∘ p</strong> fonksiyonlarının cebirsel temsilleri karşılaştırıldığında hangi yargı doğrudur?",
      options: [
        "(p ∘ q)(x) = 2x² − 1 ve (q ∘ p)(x) = 4x² + 4x olduğundan p ∘ q ile q ∘ p fonksiyonları birbirine eşit değildir.",
        "(p ∘ q)(x) = 2x² − 1 ve (q ∘ p)(x) = 2x² − 1 olduğundan iki fonksiyon birbirine eşittir.",
        "(p ∘ q)(x) = 4x² + 4x ve (q ∘ p)(x) = 2x² − 1 olduğundan iki fonksiyon birbirine eşit değildir.",
        "(p ∘ q)(x) = x² + 2x ve (q ∘ p)(x) = x² + 2x olduğundan bileşke işlemi değişme özelliğine sahiptir."
      ],
      ans: 0,
      okMsg: "Doğru. p(x² − 1) = 2(x² − 1) + 1 = 2x² − 1 ve q(2x + 1) = (2x + 1)² − 1 = 4x² + 4x bulunur. İki cebirsel temsil farklı olduğundan bileşke işleminin genel olarak değişme özelliği yoktur.",
      errMap: [
        "",
        "Sürgüde x = 2 seçildiğinde (p ∘ q)(2) = 7 ve (q ∘ p)(2) = 24 elde edilir; iki sonuç birbirine eşit değildir.",
        "İşlem sırası ters yazılmıştır: p(q(x)) ifadesinde x² − 1 değeri p fonksiyonunun içine yazılır.",
        "Bileşke işleminde fonksiyonlar toplanmaz; bir fonksiyonun çıktısı diğerinin girdisi olarak kullanılır."
      ],
      hint: "Önce p(q(x)) = 2(x² − 1) + 1, ardından q(p(x)) = (2x + 1)² − 1 eşitliğini sadeleştiriniz."
    },
    {
      id: "s7",
      title: "Asgari Tanımlılık Koşulu",
      prompt: "Uygun tanım ve değer kümelerinde verilen gerçek değerli <strong>f</strong> ve <strong>g</strong> fonksiyonlarıyla oluşturulan <strong>g ∘ f</strong> bileşke fonksiyonunun tanımlı olabilmesi için gereken asgari koşul hangisidir?",
      options: [
        "f fonksiyonunun görüntü kümesinin her elemanı, g fonksiyonunun tanım kümesinde yer almalıdır.",
        "g fonksiyonunun görüntü kümesinin her elemanı, f fonksiyonunun tanım kümesinde yer almalıdır.",
        "f ve g fonksiyonlarının tanım kümeleri birbirine eşit olmalıdır.",
        "f ve g fonksiyonlarının görüntü kümeleri birbirine eşit olmalıdır."
      ],
      ans: 0,
      okMsg: "Tebrikler. Tüm soruları başarıyla tamamladınız. Bir bileşke fonksiyonun tanımlı olabilmesi için içteki fonksiyonun görüntü kümesinin, dıştaki fonksiyonun tanım kümesinin bir alt kümesi olması yeterlidir.",
      errMap: [
        "",
        "Belirtilen koşul g ∘ f için değil, f ∘ g bileşke fonksiyonunun tanımlı olması için gereklidir.",
        "Tanım kümelerinin birbirine eşit olması şart değildir; örneğin f: [4, ∞) → ℝ ve g: (−∞, 3] → ℝ için g ∘ f fonksiyonu [4, 13] aralığında tanımlıdır.",
        "Görüntü kümelerinin birbirine eşit olması tanımlılık için aranan bir koşul değildir."
      ],
      hint: "g(f(x)) ifadesinde g fonksiyonunun hangi kümeden girdi kabul ettiğini düşününüz."
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    idx: 0,
    tableMode: "gof", // "gof" | "fog"
    tableX: 2,
    visitedFog: false,
    domX: 8,
    ordX: 2,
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
  function drawDomainGraph() {
    const canvas = document.getElementById("domainCanvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 40) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(rect.width);
    const H = 220;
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
    const cLim = cs.getPropertyValue("--graph-limit").trim() || "#D97706";
    const cComp = cs.getPropertyValue("--graph-comp").trim() || "#0D9488";
    const cBand = cs.getPropertyValue("--graph-band").trim() || "rgba(13,148,136,0.14)";
    const cOk = cs.getPropertyValue("--graph-ok").trim() || "#096D60";
    const cErr = cs.getPropertyValue("--graph-err").trim() || "#B42332";
    const cSurf = cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF";

    const padL = 36, padR = 16, padT = 16, padB = 28;
    const xMax = 21, yMax = 9;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const tx = x => padL + (x / xMax) * plotW;
    const ty = y => padT + plotH - (y / yMax) * plotH;

    // Grid
    ctx.strokeStyle = cGrid;
    ctx.lineWidth = 1;
    [4, 8, 13, 16, 20].forEach(xv => {
      ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), ty(0)); ctx.stroke();
    });
    [1, 3, 5, 7].forEach(yv => {
      ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(tx(xMax), ty(yv)); ctx.stroke();
    });

    // Shaded [4, 13] domain band after s3 solved
    if (st.done.s3) {
      ctx.fillStyle = cBand;
      ctx.fillRect(tx(4), padT, tx(13) - tx(4), plotH);
      ctx.fillStyle = cComp;
      ctx.font = "700 11px Segoe UI, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("[4, 13]", (tx(4) + tx(13)) / 2, ty(0) - 6);
    }

    // Axes
    ctx.strokeStyle = cAxis;
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(tx(xMax), ty(0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, ty(0)); ctx.stroke();

    // Ticks & labels
    ctx.fillStyle = cAxis;
    ctx.font = "700 11px Segoe UI, system-ui, sans-serif";
    ctx.textAlign = "center";
    [0, 4, 8, 13, 16, 20].forEach(xv => {
      ctx.fillText(String(xv), tx(xv), ty(0) + 16);
    });
    ctx.fillText("x", tx(xMax) - 2, ty(0) + 16);
    ctx.textAlign = "right";
    [0, 1, 3, 5, 7].forEach(yv => {
      ctx.fillText(String(yv), padL - 7, ty(yv) + 4);
    });
    ctx.fillText("y", padL - 7, padT + 6);

    // y = 3 dashed boundary line (g domain limit)
    ctx.save();
    ctx.strokeStyle = cLim;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(padL, ty(3));
    ctx.lineTo(tx(xMax), ty(3));
    ctx.stroke();
    ctx.restore();

    // f(x) = sqrt(x - 4)
    ctx.strokeStyle = cF;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let xv = 4; xv <= 20; xv += 0.25) {
      const yv = Math.sqrt(xv - 4);
      if (xv === 4) ctx.moveTo(tx(xv), ty(yv));
      else ctx.lineTo(tx(xv), ty(yv));
    }
    ctx.stroke();

    // (g ∘ f)(x) = 2*sqrt(x - 4) + 1 on [4, 13] after s4 solved
    if (st.done.s4) {
      ctx.strokeStyle = cComp;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let xv = 4; xv <= 13; xv += 0.2) {
        const yv = 2 * Math.sqrt(xv - 4) + 1;
        if (xv === 4) ctx.moveTo(tx(xv), ty(yv));
        else ctx.lineTo(tx(xv), ty(yv));
      }
      ctx.stroke();

      // Solid endpoints (4, 1) and (13, 7)
      [[4, 1], [13, 7]].forEach(([ex, ey]) => {
        ctx.fillStyle = cComp;
        ctx.beginPath(); ctx.arc(tx(ex), ty(ey), 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = cSurf; ctx.lineWidth = 1.5; ctx.stroke();
      });
    }

    // Active slider markers
    const sx = st.domX;
    if (sx >= 4) {
      const fy = Math.sqrt(sx - 4);
      const valid = sx <= 13;
      ctx.fillStyle = valid ? cOk : cErr;
      ctx.beginPath(); ctx.arc(tx(sx), ty(fy), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();

      if (st.done.s4 && valid) {
        const gy = 2 * fy + 1;
        ctx.fillStyle = cComp;
        ctx.beginPath(); ctx.arc(tx(sx), ty(gy), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();
      }
    }
  }

  // ── Etkileşimli İnceleme Alanı ─────────────────────────────────
  function renderWork() {
    const panel = document.getElementById("workPanel");
    const showDom = st.idx >= 3;
    const showOrd = st.idx >= 6;

    const isGof = st.tableMode === "gof";
    const xValues = isGof ? F_TABLE.map(r => r[0]) : G_TABLE.map(r => r[0]);
    if (!xValues.includes(st.tableX)) st.tableX = xValues[0];

    const pillsHtml = xValues.map(xv => {
      const mid = isGof ? fMap.get(xv) : gMap.get(xv);
      const out = isGof ? gMap.get(mid) : fMap.get(mid);
      const undef = out === undefined;
      return `<button type="button" class="x-pill${xv === st.tableX ? " active" : ""}${undef ? " is-undef" : ""}" data-tx="${xv}" aria-pressed="${xv === st.tableX}">${xv}</button>`;
    }).join("");

    const domSection = showDom ? `
      <details class="pipe-section c-pipe" id="pipeDomain"${st.pipeOpen.b ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Tanım Kümesi ve Grafik Doğrulama</span></span>
          <span class="pipe-meta" id="metaDomain"></span>
        </summary>
        <div class="pipe-body">
          <div class="ctrl-box">
            <div class="slider-row">
              <label for="domSlider">Girdi Değeri (x)</label>
              <input type="range" id="domSlider" class="range-input" min="0" max="20" step="1" value="${st.domX}" aria-label="Tanım kümesi inceleme sürgüsü">
              <span class="val-pill" id="domVal">x = ${st.domX}</span>
            </div>
          </div>
          <div class="pipe-flow">
            <div class="val-node"><span class="val-node-lbl">Girdi</span><span class="val-node-num" id="domIn"></span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-f"><span class="unit-tag">f: [4, ∞) → ℝ</span><span class="unit-rule">f(x) = √(x − 4)</span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="val-node" id="domMidNode"><span class="val-node-lbl">f(x)</span><span class="val-node-num" id="domMid"></span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-g"><span class="unit-tag">g: (−∞, 3] → ℝ</span><span class="unit-rule">g(x) = 2x + 1</span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="val-node" id="domOutNode"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num" id="domOut"></span></div>
          </div>
          <div class="status-banner" id="domStatus" aria-live="polite"></div>
          <div class="canvas-wrap">
            <canvas id="domainCanvas" aria-label="f ve g bileşke fonksiyonlarının grafiği"></canvas>
            <div class="graph-legend" id="domainLegend"></div>
          </div>
        </div>
      </details>
    ` : "";

    const ordSection = showOrd ? `
      <details class="pipe-section d-pipe" id="pipeOrder"${st.pipeOpen.c ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>İşlem Sırasının Etkisi: p ∘ q ve q ∘ p</span></span>
          <span class="pipe-meta" id="metaOrder"></span>
        </summary>
        <div class="pipe-body">
          <div class="ctrl-box">
            <div class="slider-row">
              <label for="ordSlider">Girdi Değeri (x)</label>
              <input type="range" id="ordSlider" class="range-input" min="-3" max="4" step="1" value="${st.ordX}" aria-label="İşlem sırası inceleme sürgüsü">
              <span class="val-pill" id="ordVal">x = ${st.ordX}</span>
            </div>
          </div>
          <div class="order-grid">
            <div class="order-row">
              <div class="order-row-head"><span>(p ∘ q)(x) = p(q(x))</span><span>${st.done.s6 ? "2x² − 1" : "Önce q, sonra p"}</span></div>
              <div class="pipe-flow">
                <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num" id="pqIn"></span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="unit-box unit-q"><span class="unit-tag">q fonksiyonu</span><span class="unit-rule">q(x) = x² − 1</span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="val-node"><span class="val-node-lbl">q(x)</span><span class="val-node-num" id="pqMid"></span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="unit-box unit-p"><span class="unit-tag">p fonksiyonu</span><span class="unit-rule">p(x) = 2x + 1</span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="val-node is-ok"><span class="val-node-lbl">p(q(x))</span><span class="val-node-num" id="pqOut"></span></div>
              </div>
            </div>
            <div class="order-row">
              <div class="order-row-head"><span>(q ∘ p)(x) = q(p(x))</span><span>${st.done.s6 ? "4x² + 4x" : "Önce p, sonra q"}</span></div>
              <div class="pipe-flow">
                <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num" id="qpIn"></span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="unit-box unit-p"><span class="unit-tag">p fonksiyonu</span><span class="unit-rule">p(x) = 2x + 1</span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="val-node"><span class="val-node-lbl">p(x)</span><span class="val-node-num" id="qpMid"></span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="unit-box unit-q"><span class="unit-tag">q fonksiyonu</span><span class="unit-rule">q(x) = x² − 1</span></div>
                <span class="flow-arrow" aria-hidden="true">→</span>
                <div class="val-node is-ask"><span class="val-node-lbl">q(p(x))</span><span class="val-node-num" id="qpOut"></span></div>
              </div>
            </div>
          </div>
          <div class="neq-badge" id="neqBadge" aria-live="polite"></div>
        </div>
      </details>
    ` : "";

    panel.innerHTML = `
      <div class="work-head">
        <h3 class="work-title">Etkileşimli İnceleme Alanı</h3>
        <span class="formula-chip" id="liveChip"></span>
      </div>

      <details class="pipe-section" id="pipeTable"${st.pipeOpen.a ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Tabloda Bileşke ve Tanımlılık İncelemesi</span></span>
          <span class="pipe-meta" id="metaTable"></span>
        </summary>
        <div class="pipe-body">
          <div class="controls-row">
            <div class="mode-switch" role="group" aria-label="Bileşke işlem sırası">
              <button type="button" class="mode-btn${isGof ? " active" : ""}" data-mode="gof" aria-pressed="${isGof}">g ∘ f</button>
              <button type="button" class="mode-btn${!isGof ? " active" : ""}" data-mode="fog" aria-pressed="${!isGof}">f ∘ g</button>
            </div>
            <div class="x-picker">
              <span class="x-picker-lbl">Girdi (x):</span>
              <div class="x-pills">${pillsHtml}</div>
            </div>
          </div>

          <div class="pipe-flow" id="tableChain"></div>
          <div class="dual-tables" id="dualTables"></div>
          <div class="status-banner" id="tableStatus" aria-live="polite"></div>
        </div>
      </details>

      ${domSection}
      ${ordSection}
    `;

    // Mode switch & x value pills
    panel.querySelectorAll(".mode-btn").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        const nextMode = btn.dataset.mode;
        if (nextMode === "fog") st.visitedFog = true;
        st.tableMode = nextMode;
        st.tableX = nextMode === "gof" ? 2 : 1;
        renderWork();
        updateGateStatus();
      };
    });

    panel.querySelectorAll(".x-pill").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.tableX = Number(btn.dataset.tx);
        panel.querySelectorAll(".x-pill").forEach(b => {
          const act = Number(b.dataset.tx) === st.tableX;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        updateWorkValues();
        updateGateStatus();
      };
    });

    const domSlider = document.getElementById("domSlider");
    if (domSlider) {
      domSlider.oninput = e => {
        st.domX = Number(e.target.value);
        updateWorkValues();
        updateGateStatus();
      };
    }

    const ordSlider = document.getElementById("ordSlider");
    if (ordSlider) {
      ordSlider.oninput = e => {
        st.ordX = Number(e.target.value);
        updateWorkValues();
      };
    }

    [["pipeTable", "a"], ["pipeDomain", "b"], ["pipeOrder", "c"]].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("toggle", () => {
          st.pipeOpen[key] = el.open;
          updateWorkValues();
          if (id === "pipeDomain" && el.open) drawDomainGraph();
        });
      }
    });

    updateWorkValues();
  }

  function updateWorkValues() {
    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    // Top chip based on active section
    const curG = groupOf(st.idx);
    if (curG === 0) setT("liveChip", `${st.tableMode === "gof" ? "g ∘ f" : "f ∘ g"} · x = ${st.tableX}`);
    else if (curG === 1) setT("liveChip", `g ∘ f · x = ${st.domX}`);
    else setT("liveChip", `p ∘ q ve q ∘ p · x = ${st.ordX}`);

    // ── Bölüm a: Tablo Zinciri ve Tablolar ──
    const isGof = st.tableMode === "gof";
    const x = st.tableX;
    const mid = isGof ? fMap.get(x) : gMap.get(x);
    const rawOut = isGof ? gMap.get(mid) : fMap.get(mid);
    const isSpoilerGuard = !st.done.s0 && isGof && x === 4;
    const isUndef = rawOut === undefined;

    const firstTag = isGof ? "f fonksiyonu" : "g fonksiyonu";
    const secondTag = isGof ? "g fonksiyonu" : "f fonksiyonu";
    const firstCls = isGof ? "unit-f" : "unit-g";
    const secondCls = isGof ? "unit-g" : "unit-f";
    const midLbl = isGof ? `f(${x})` : `g(${x})`;
    const outLbl = isGof ? `g(f(${x}))` : `f(g(${x}))`;
    const outTxt = isSpoilerGuard ? "?" : (isUndef ? "Tanımsız" : String(rawOut));
    const outNodeCls = isSpoilerGuard ? "is-ask" : (isUndef ? "is-err" : "is-ok");

    const chainEl = document.getElementById("tableChain");
    if (chainEl) {
      chainEl.innerHTML = `
        <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num">${x}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="unit-box ${firstCls}"><span class="unit-tag">${firstTag}</span><span class="unit-rule">${isGof ? "Tablo 1" : "Tablo 2"}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="val-node"><span class="val-node-lbl">${midLbl}</span><span class="val-node-num">${mid}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="unit-box ${secondCls}"><span class="unit-tag">${secondTag}</span><span class="unit-rule">${isGof ? "Tablo 2" : "Tablo 1"}</span></div>
        <span class="flow-arrow" aria-hidden="true">→</span>
        <div class="val-node ${outNodeCls}" id="chainOut"><span class="val-node-lbl">${outLbl}</span><span class="val-node-num">${outTxt}</span></div>
      `;
    }

    const dualEl = document.getElementById("dualTables");
    if (dualEl) {
      const fActive = isGof ? x : mid;
      const gActive = isGof ? mid : x;
      const fHeaderOnly = !isGof && isSpoilerGuard;
      const gHeaderOnly = isGof && isSpoilerGuard;

      const buildTbl = (title, fnName, rows, activeX, headerOnly) => {
        const found = rows.some(r => r[0] === activeX);
        const hCells = rows.map(r => {
          const isAct = r[0] === activeX;
          const cls = isAct ? (headerOnly ? "col-hdr-hl" : "col-hl") : "";
          return `<th class="${cls}">${r[0]}</th>`;
        }).join("");
        const vCells = rows.map(r => {
          const isAct = r[0] === activeX && !headerOnly;
          return `<td class="${isAct ? "col-hl" : ""}">${r[1]}</td>`;
        }).join("");
        const extraNote = !found && activeX !== undefined
          ? `<th class="col-hdr-miss">${activeX}</th>`
          : "";
        const extraDash = !found && activeX !== undefined
          ? `<td class="col-hdr-miss">—</td>`
          : "";
        return `
          <div class="table-card">
            <div class="table-title">${title}</div>
            <table class="val-table" aria-label="${title}">
              <tbody>
                <tr><th class="row-hdr">x</th>${hCells}${extraNote}</tr>
                <tr><th class="row-hdr">${fnName}(x)</th>${vCells}${extraDash}</tr>
              </tbody>
            </table>
          </div>
        `;
      };

      dualEl.innerHTML =
        buildTbl("Tablo 1: f Fonksiyonu", "f", F_TABLE, fActive, fHeaderOnly) +
        buildTbl("Tablo 2: g Fonksiyonu", "g", G_TABLE, gActive, gHeaderOnly);
    }

    const tblStatus = document.getElementById("tableStatus");
    if (tblStatus) {
      if (isSpoilerGuard) {
        tblStatus.className = "status-banner warn";
        tblStatus.textContent = "Tablo 1'den f(4) = 3 bulunur. Şimdi Tablo 2'de x = 3 sütununa bakarak g(3) değerini okuyunuz.";
      } else if (isUndef) {
        tblStatus.className = "status-banner err";
        tblStatus.textContent = `${mid} değeri g fonksiyonunun tanım kümesinde yer almadığı için (g ∘ f)(${x}) tanımsızdır.`;
      } else {
        tblStatus.className = "status-banner ok";
        tblStatus.textContent = isGof
          ? `f(${x}) = ${mid} değeri g fonksiyonunun tanım kümesinde yer aldığı için (g ∘ f)(${x}) = ${rawOut} olarak bulunur.`
          : `g(${x}) = ${mid} değeri f fonksiyonunun tanım kümesinde yer aldığı için (f ∘ g)(${x}) = ${rawOut} olarak bulunur.`;
      }
    }

    setT("metaTable", st.done.s2
      ? "g ∘ f: x = 10 için tanımsız · f ∘ g: tüm değerlerde tanımlı"
      : `${isGof ? "g ∘ f" : "f ∘ g"} · x = ${x} → ${outTxt}`);

    // ── Bölüm b: Tanım Kümesi ve Grafik ──
    const dx = st.domX;
    setT("domVal", `x = ${dx}`);
    setT("domIn", String(dx));

    const midNode = document.getElementById("domMidNode");
    const outNode = document.getElementById("domOutNode");
    const domStatus = document.getElementById("domStatus");

    if (dx < 4) {
      setT("domMid", "Tanımsız");
      setT("domOut", "Tanımsız");
      if (midNode) midNode.className = "val-node is-err";
      if (outNode) outNode.className = "val-node is-err";
      if (domStatus) {
        domStatus.className = "status-banner err";
        domStatus.textContent = `x = ${dx} değeri [4, ∞) aralığında yer almadığı için f(${dx}) gerçek sayılarda tanımlı değildir.`;
      }
    } else {
      const fy = Math.sqrt(dx - 4);
      setT("domMid", fmtNum(fy));
      if (fy <= 3 + 1e-9) {
        const gy = 2 * fy + 1;
        setT("domOut", fmtNum(gy));
        if (midNode) midNode.className = "val-node is-ok";
        if (outNode) outNode.className = "val-node is-ok";
        if (domStatus) {
          domStatus.className = "status-banner ok";
          domStatus.textContent = `f(${dx}) = ${fmtNum(fy)} değeri (−∞, 3] aralığında yer aldığı için (g ∘ f)(${dx}) = ${fmtNum(gy)} olarak tanımlıdır.`;
        }
      } else {
        setT("domOut", "Tanımsız");
        if (midNode) midNode.className = "val-node is-warn";
        if (outNode) outNode.className = "val-node is-err";
        if (domStatus) {
          domStatus.className = "status-banner err";
          domStatus.textContent = `f(${dx}) = ${fmtNum(fy)} değeri (−∞, 3] aralığında yer almadığı için (g ∘ f)(${dx}) tanımsızdır.`;
        }
      }
    }

    const legEl = document.getElementById("domainLegend");
    if (legEl) {
      legEl.innerHTML = `
        <span class="leg-item"><span class="leg-swatch is-f" aria-hidden="true"></span><span>f(x) = √(x − 4)</span></span>
        <span class="leg-item"><span class="leg-swatch is-limit" aria-hidden="true"></span><span>y = 3 (g fonksiyonu tanım sınırı)</span></span>
        ${st.done.s4
          ? `<span class="leg-item"><span class="leg-swatch is-comp" aria-hidden="true"></span><span>(g ∘ f)(x) = 2√(x − 4) + 1</span></span>`
          : `<span class="leg-item is-pending"><span class="leg-swatch is-comp-pending" aria-hidden="true"></span><span>(g ∘ f)(x) (kontrol sonrası)</span></span>`}
      `;
    }

    setT("metaDomain", st.done.s4
      ? "Tanım kümesi: [4, 13] · (g ∘ f)(x) = 2√(x − 4) + 1"
      : `x = ${dx} inceleniyor`);

    drawDomainGraph();

    // ── Bölüm c: İşlem Sırası ──
    const ox = st.ordX;
    const qx = ox * ox - 1;
    const pq = 2 * qx + 1;
    const px = 2 * ox + 1;
    const qp = px * px - 1;
    setT("ordVal", `x = ${ox}`);
    setT("pqIn", String(ox));
    setT("pqMid", String(qx));
    setT("pqOut", String(pq));
    setT("qpIn", String(ox));
    setT("qpMid", String(px));
    setT("qpOut", String(qp));
    setT("neqBadge", st.done.s6
      ? `x = ${ox} için (p ∘ q)(${ox}) = ${pq} ≠ (q ∘ p)(${ox}) = ${qp} · 2x² − 1 ≠ 4x² + 4x`
      : `x = ${ox} için (p ∘ q)(${ox}) = ${pq} ≠ (q ∘ p)(${ox}) = ${qp}`);
    setT("metaOrder", st.done.s6
      ? "p ∘ q ≠ q ∘ p · Değişme özelliği yoktur"
      : "p(x) = 2x + 1 · q(x) = x² − 1");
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
      st.tableMode = "gof";
      st.tableX = 2;
      st.visitedFog = false;
      st.domX = 8;
      st.ordX = 2;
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
  window.addEventListener("resize", () => drawDomainGraph());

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
    drawDomainGraph();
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
