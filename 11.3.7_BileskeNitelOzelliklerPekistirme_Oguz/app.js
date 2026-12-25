(function () {
  "use strict";

  const GROUPS = [[0, 1, 2], [3, 4, 5], [6, 7]];
  const groupOf = si => GROUPS.findIndex(g => g.includes(si));

  const MONO_SCENARIOS = [
    {
      name: "Artan + Artan",
      sub: "f(x) = 2x + 1 · g(x) = x + 3",
      fText: "f(x) = 2x + 1",
      fDesc: "Artan",
      gText: "g(x) = x + 3",
      gDesc: "Artan",
      hText: "(g ∘ f)(x) = 2x + 4",
      fFn: x => 2 * x + 1,
      gFn: x => x + 3,
      hFn: x => 2 * x + 4,
      summary: "x arttıkça (g ∘ f)(x) değerleri artar."
    },
    {
      name: "Azalan + Artan",
      sub: "f(x) = −x + 2 · g(x) = 2x − 1",
      fText: "f(x) = −x + 2",
      fDesc: "Azalan",
      gText: "g(x) = 2x − 1",
      gDesc: "Artan",
      hText: "(g ∘ f)(x) = −2x + 3",
      fFn: x => -x + 2,
      gFn: x => 2 * x - 1,
      hFn: x => -2 * x + 3,
      summary: "x arttıkça f(x) azalır; g artan olduğu için (g ∘ f)(x) değerleri azalır."
    },
    {
      name: "Azalan + Azalan",
      sub: "f(x) = −x + 3 · g(x) = −2x + 4",
      fText: "f(x) = −x + 3",
      fDesc: "Azalan",
      gText: "g(x) = −2x + 4",
      gDesc: "Azalan",
      hText: "(g ∘ f)(x) = 2x − 2",
      fFn: x => -x + 3,
      gFn: x => -2 * x + 4,
      hFn: x => 2 * x - 2,
      summary: "x arttıkça f(x) azalır; g azalan olduğundan sıralama tersine döner ve (g ∘ f)(x) artar."
    },
    {
      name: "Minimumu Var + Azalan",
      sub: "f(x) = x² − 1 · g(x) = −x + 4",
      fText: "f(x) = x² − 1",
      fDesc: "Minimum: (0, −1)",
      gText: "g(x) = −x + 4",
      gDesc: "Azalan",
      hText: "(g ∘ f)(x) = −x² + 5",
      fFn: x => x * x - 1,
      gFn: x => -x + 4,
      hFn: x => -x * x + 5,
      summary: "f fonksiyonunun x = 0 noktasındaki minimum değeri, azalan g nedeniyle (0, 5) maksimum noktasına dönüşür."
    }
  ];

  const PARITY_CASES = [
    {
      name: "Çift + Doğrusal",
      sub: "f(x) = x² · g(x) = x + 2",
      fText: "f(x) = x²",
      fDesc: "Çift, bire bir değil",
      gText: "g(x) = x + 2",
      gDesc: "Bire bir",
      hText: "(g ∘ f)(x) = x² + 2",
      fFn: x => x * x,
      hFn: x => x * x + 2,
      yRange: [-2, 12],
      type: "even",
      note: "f fonksiyonu çift olduğundan (g ∘ f)(−x) = (g ∘ f)(x) olur; grafik y eksenine göre simetriktir ve bire bir değildir."
    },
    {
      name: "Tek + Tek",
      sub: "f(x) = 2x · g(x) = −2x",
      fText: "f(x) = 2x",
      fDesc: "Tek, bire bir",
      gText: "g(x) = −2x",
      gDesc: "Tek, bire bir",
      hText: "(g ∘ f)(x) = −4x",
      fFn: x => 2 * x,
      hFn: x => -4 * x,
      yRange: [-14, 14],
      type: "odd",
      note: "f ve g tek fonksiyon olduğundan (g ∘ f)(−x) = −(g ∘ f)(x) olur; grafik orijine göre simetriktir ve bire birdir."
    },
    {
      name: "Tek + Çift",
      sub: "f(x) = 2x · g(x) = x² + 1",
      fText: "f(x) = 2x",
      fDesc: "Tek, bire bir",
      gText: "g(x) = x² + 1",
      gDesc: "Çift, bire bir değil",
      hText: "(g ∘ f)(x) = 4x² + 1",
      fFn: x => 2 * x,
      hFn: x => 4 * x * x + 1,
      yRange: [-4, 40],
      type: "even",
      note: "f tek, g çift fonksiyon olduğundan (g ∘ f)(−x) = (g ∘ f)(x) olur; grafik y eksenine göre simetriktir ve bire bir değildir."
    }
  ];

  // ── 8 Odaklı Soru (Her Ekranda Tek Soru, Tek Eylem) ────────────
  const STEPS = [
    {
      id: "s0",
      title: "Azalan ve Artan Fonksiyonun Bileşkesi",
      gate: {
        check: () => st.monoIdx === 1,
        todo: "Önce durum butonlarından Azalan + Artan seçeneğine tıklayarak grafikteki eğrileri ve örnek değerleri inceleyiniz.",
        ready: "✓ Azalan + Artan durumu seçildi. Grafikteki (g ∘ f)(x) eğrisine göre doğru yargıyı seçiniz."
      },
      prompt: "Gerçek sayılarda <em>f(x) = −x + 2</em> (azalan) ve <em>g(x) = 2x − 1</em> (artan) fonksiyonları için <strong>g ∘ f</strong> bileşke fonksiyonunun artanlık–azalanlık durumu hangisidir?",
      options: [
        "g ∘ f fonksiyonu gerçek sayılarda azalan bir fonksiyondur.",
        "g ∘ f fonksiyonu gerçek sayılarda artan bir fonksiyondur.",
        "g ∘ f fonksiyonu gerçek sayılarda sabit bir fonksiyondur.",
        "Artanlık–azalanlık durumu verilen bilgilerle belirlenemez."
      ],
      ans: 0,
      okMsg: "Doğru. (g ∘ f)(x) = −2x + 3 elde edilir; x arttıkça fonksiyon değerleri azaldığından g ∘ f azalan bir fonksiyondur.",
      errMap: [
        "",
        "x = −1 için (g ∘ f)(−1) = 5 iken x = 2 için (g ∘ f)(2) = −1 olur; değerler artmaz, azalır.",
        "Farklı x değerleri için farklı çıktılar elde edildiğinden fonksiyon sabit değildir.",
        "f azalan ve g artan iken x₁ < x₂ için f(x₁) > f(x₂) ve dolayısıyla g(f(x₁)) > g(f(x₂)) kesin olarak bulunur."
      ],
      hint: "Örnek değerleri inceleyiniz: x = −1 için (g ∘ f)(−1) ile x = 2 için (g ∘ f)(2) değerlerini karşılaştırınız."
    },
    {
      id: "s1",
      title: "İki Azalan Fonksiyonun Bileşkesi",
      gate: {
        check: () => st.monoIdx === 2,
        todo: "Önce durum butonlarından Azalan + Azalan seçeneğine tıklayarak grafiği gözlemleyiniz.",
        ready: "✓ Azalan + Azalan durumu seçildi. Şimdi (g ∘ f)(x) eğrisinin yönünü belirleyiniz."
      },
      prompt: "Gerçek sayılarda <em>f(x) = −x + 3</em> (azalan) ve <em>g(x) = −2x + 4</em> (azalan) fonksiyonları için <strong>g ∘ f</strong> bileşke fonksiyonunun artanlık–azalanlık durumu hangisidir?",
      options: [
        "g ∘ f fonksiyonu gerçek sayılarda artan bir fonksiyondur.",
        "g ∘ f fonksiyonu gerçek sayılarda azalan bir fonksiyondur.",
        "g ∘ f fonksiyonu gerçek sayılarda sabit bir fonksiyondur.",
        "g ∘ f fonksiyonu yalnızca x > 0 aralığında artandır."
      ],
      ans: 0,
      okMsg: "Doğru. (g ∘ f)(x) = 2x − 2 elde edilir; iki azalan fonksiyon sıralamayı iki kez ters çevirdiğinden bileşke fonksiyon gerçek sayılarda artandır.",
      errMap: [
        "",
        "x = −1 için (g ∘ f)(−1) = −4 iken x = 2 için (g ∘ f)(2) = 2 olur; değerler azalmaz, artar.",
        "Fonksiyonun cebirsel temsili 2x − 2 olduğundan fonksiyon sabit değildir.",
        "2x − 2 doğrusal fonksiyonunun grafiği tüm gerçek sayılarda artandır."
      ],
      hint: "Sürgüyü hareket ettirerek x arttıkça (g ∘ f)(x) değerlerinin arttığını mı yoksa azaldığını mı kontrol ediniz."
    },
    {
      id: "s2",
      title: "Uç Değerlerin Bileşke Altındaki Değişimi",
      gate: {
        check: () => st.monoIdx === 3,
        todo: "Önce durum butonlarından Minimumu Var + Azalan seçeneğine tıklayarak parabollerin grafiğini inceleyiniz.",
        ready: "✓ Minimumu Var + Azalan durumu seçildi. f ve g ∘ f eğrilerinin uç değerlerini karşılaştırıp yanıtınızı seçiniz."
      },
      prompt: "<em>f(x) = x² − 1</em> fonksiyonunun <strong>x = 0</strong> noktasında minimumu vardır. Dış fonksiyon olarak azalan <em>g(x) = −x + 4</em> uygulandığında <strong>g ∘ f</strong> fonksiyonunun uç değeri için hangisi doğrudur?",
      options: [
        "g fonksiyonu sıralamayı ters çevirdiği için g ∘ f fonksiyonunun maksimum noktası ve maksimum değeri vardır.",
        "f fonksiyonunun minimumu olduğu için g ∘ f fonksiyonunun da minimum noktası ve minimum değeri vardır.",
        "g doğrusal olduğundan g ∘ f fonksiyonunun hiçbir uç değeri yoktur.",
        "g ∘ f fonksiyonunun hem maksimum hem minimum noktası vardır."
      ],
      ans: 0,
      okMsg: "Doğru. (g ∘ f)(x) = −x² + 5 fonksiyonunun grafiğinde x = 0 noktası için maksimum değeri 5 olarak elde edilir.",
      errMap: [
        "",
        "f(0) = −1 minimum değeridir; azalan g fonksiyonu en küçük girdiyi en büyük çıktıya eşler.",
        "Elde edilen bileşke fonksiyon −x² + 5 olup kolları aşağı bakan bir paraboldür.",
        "Kolları aşağı bakan −x² + 5 parabolünün yalnızca maksimum noktası vardır; minimum noktası yoktur."
      ],
      hint: "Grafikte mavi f eğrisinin en alt noktasındaki x = 0 değerinde yeşil g ∘ f eğrisinin hangi noktada olduğuna bakınız."
    },
    {
      id: "s3",
      title: "İç Fonksiyon Çift Olduğunda",
      gate: {
        check: () => st.parIdx === 0,
        todo: "Önce Teklik–Çiftlik butonlarından Çift + Doğrusal seçeneğine tıklayarak simetri tablosunu inceleyiniz.",
        ready: "✓ Çift + Doğrusal durumu seçildi. +x ve −x satırlarını karşılaştırıp doğru açıklamayı seçiniz."
      },
      prompt: "<em>f(x) = x²</em> (çift) ve <em>g(x) = x + 2</em> fonksiyonları verildiğinde, <strong>g ∘ f</strong> bileşke fonksiyonunun teklik–çiftlik durumu ve gerekçesi hangisidir?",
      options: [
        "f(−x) = f(x) olduğundan g(f(−x)) = g(f(x)) olur; bu nedenle g ∘ f fonksiyonu çift fonksiyondur.",
        "g fonksiyonu çift olmadığı için g ∘ f fonksiyonu ne tek ne çift fonksiyondur.",
        "f(−x) = f(x) olduğundan g(f(−x)) = −g(f(x)) olur; bu nedenle g ∘ f fonksiyonu tek fonksiyondur.",
        "Teklik–çiftlik durumu g fonksiyonuna göre değişir; f çift olsa bile g ∘ f tek olabilir."
      ],
      ans: 0,
      okMsg: "Doğru. g fonksiyonu tek veya çift olmasa bile f çift fonksiyon olduğundan g(f(−x)) = g(f(x)) eşitliği sağlanır ve g ∘ f daima çift fonksiyon olur.",
      errMap: [
        "",
        "Tabloda x = 2 ve x = −2 için (g ∘ f)(2) = (g ∘ f)(−2) = 6 değerleri eşittir; grafik y eksenine göre simetriktir.",
        "g ∘ f tek fonksiyon değildir; +x ve −x çıktıları ters işaretli değil, birbirine eşittir.",
        "İçteki f fonksiyonu çift ise f(−x) = f(x) eşitliği dış fonksiyondan bağımsız olarak sonucu her zaman çift yapar."
      ],
      hint: "Tablodaki x ve −x satırlarında f değerlerinin ve (g ∘ f) değerlerinin birbirine eşit olup olmadığını inceleyiniz."
    },
    {
      id: "s4",
      title: "İç Fonksiyon Tek Olduğunda",
      gate: {
        check: () => st.parIdx === 2,
        todo: "Önce Tek + Çift durumuna tıklayınız (dilerseniz Tek + Tek durumuyla da karşılaştırabilirsiniz).",
        ready: "✓ Tek + Çift durumu seçildi. Tek + Tek ve Tek + Çift durumlarını karşılaştırıp doğru genellemeyi seçiniz."
      },
      prompt: "Uygun tanım kümesinde <strong>f tek fonksiyon</strong> iken, dış fonksiyon olan <strong>g</strong> fonksiyonunun teklik–çiftlik durumuna göre <strong>g ∘ f</strong> hakkında hangi genelleme doğrudur?",
      options: [
        "g tek iken g ∘ f tek fonksiyon, g çift iken g ∘ f çift fonksiyon olur.",
        "g tek iken g ∘ f çift fonksiyon, g çift iken g ∘ f tek fonksiyon olur.",
        "f tek fonksiyon olduğu sürece g ∘ f her zaman tek fonksiyon olur.",
        "f tek ve g çift iken g ∘ f fonksiyonu ne tek ne çift fonksiyon olur."
      ],
      ans: 0,
      okMsg: "Doğru. f(−x) = −f(x) eşitliği gereği; g tek ise g(−f(x)) = −g(f(x)) (tek), g çift ise g(−f(x)) = g(f(x)) (çift) sonucu elde edilir.",
      errMap: [
        "",
        "Tek + Tek durumunda (g ∘ f)(x) = −4x tek, Tek + Çift durumunda (g ∘ f)(x) = 4x² + 1 çift fonksiyondur.",
        "Tek + Çift örneğinde (g ∘ f)(2) = (g ∘ f)(−2) = 17 olup fonksiyon tek değil, çifttir.",
        "f tek ve g çift ise grafik y eksenine göre simetriktir; dolayısıyla g ∘ f çift fonksiyondur."
      ],
      hint: "g(f(−x)) = g(−f(x)) eşitliğinde g tek ve g çift olduğunda eksi işaretinin nasıl davrandığını düşününüz."
    },
    {
      id: "s5",
      title: "Bire Birlik İncelemesi",
      prompt: "Uygun tanım ve değer kümelerinde verilen <strong>f</strong> ve <strong>g</strong> fonksiyonlarıyla oluşturulan <strong>g ∘ f</strong> fonksiyonunun bire birliği hakkında hangi yargı kesin olarak doğrudur?",
      options: [
        "f ve g fonksiyonlarının her ikisi de bire bir ise g ∘ f fonksiyonu kesinlikle bire birdir; f bire bir değilse g ∘ f fonksiyonu bire bir değildir.",
        "Yalnızca g fonksiyonu bire bir ise f bire bir olmasa bile g ∘ f fonksiyonu kesinlikle bire birdir.",
        "f bire bir ise g bire bir olmasa bile g ∘ f fonksiyonu kesinlikle bire birdir.",
        "f ve g fonksiyonlarının bire bir olması g ∘ f fonksiyonunun bire birliği için yeterli değildir."
      ],
      ans: 0,
      okMsg: "Doğru. İki farklı girdi f altında farklı çıktılara, bunlar da g altında farklı son çıktılara giderse g ∘ f bire birdir. f(x₁) = f(x₂) olan farklı x₁, x₂ varsa g(f(x₁)) = g(f(x₂)) olacağından g ∘ f bire bir olamaz.",
      errMap: [
        "",
        "Çift + Doğrusal örneğinde g(x) = x + 2 bire bir olduğu hâlde f(x) = x² bire bir olmadığından (g ∘ f)(−2) = (g ∘ f)(2) = 6 olur.",
        "Tek + Çift örneğinde f(x) = 2x bire bir olduğu hâlde g(x) = x² + 1 bire bir olmadığından (g ∘ f)(−2) = (g ∘ f)(2) = 17 olur.",
        "f ve g bire bir ise g(f(x₁)) = g(f(x₂)) ⇒ f(x₁) = f(x₂) ⇒ x₁ = x₂ olduğundan g ∘ f kesinlikle bire birdir."
      ],
      hint: "Çift + Doğrusal ile Tek + Tek durumlarını bire birlik açısından karşılaştırınız."
    },
    {
      id: "s6",
      title: "Cebirsel İspat Adımını Tamamlama",
      prompt: "<strong>\"f azalan ve g artan ise g ∘ f azalandır.\"</strong> önermesinin cebirsel ispatındaki boş bırakılan <strong>3. adım</strong> hangisi olmalıdır?",
      options: [
        "g fonksiyonu artan olduğundan f(x₁) > f(x₂) eşitsizliğinin her iki tarafına g uygulandığında g(f(x₁)) > g(f(x₂)) eşitsizliği elde edilir.",
        "g fonksiyonu artan olduğundan f(x₁) > f(x₂) eşitsizliğinin yönü değişir ve g(f(x₁)) < g(f(x₂)) elde edilir.",
        "f fonksiyonu azalan olduğundan x₁ < x₂ için f(x₁) < f(x₂) eşitsizliği yazılır.",
        "g(f(x₁)) = g(f(x₂)) eşitliği yazılarak g ∘ f fonksiyonunun sabit olduğu gösterilir."
      ],
      ans: 0,
      okMsg: "Doğru. İspatın 3. adımı tamamlandı: g artan olduğu için eşitsizliğin yönü korunur ve x₁ < x₂ ⇒ (g ∘ f)(x₁) > (g ∘ f)(x₂) sonucu elde edilir.",
      errMap: [
        "",
        "Artan bir fonksiyon uygulandığında eşitsizliğin yönü değişmez, korunur.",
        "f azalan fonksiyon olduğundan x₁ < x₂ iken f(x₁) > f(x₂) yazılmalıdır.",
        "Eşitlik değil, eşitsizlik zinciri kurularak azalanlık ispatlanmalıdır."
      ],
      hint: "2. adımdaki artanlık tanımını f(x₁) > f(x₂) eşitsizliğine uygulayınız."
    },
    {
      id: "s7",
      title: "Gerçek Yaşamda Nitel Özellik Değerlendirmesi",
      prompt: "Bir ürüne önce %20 indirim uygulayan <em>f(x) = 0,8x</em>, ardından indirimli fiyata %10 KDV ekleyen <em>g(x) = 1,1x</em> fonksiyonları (<em>x &gt; 0</em>) veriliyor. <strong>g ∘ f</strong> fonksiyonu ve etiket fiyatı <strong>500 TL</strong> olan ürün için hangisi doğrudur?",
      options: [
        "f ve g fonksiyonlarının her ikisi de (0, ∞) aralığında artan ve bire bir olduğundan, g ∘ f fonksiyonu da (0, ∞) aralığında artan ve bire birdir; etiket fiyatı 500 TL olan ürünün net fiyatı 440 TL olur.",
        "İndirim uygulandığı için g ∘ f fonksiyonu azalandır; etiket fiyatı 500 TL olan ürünün net fiyatı 440 TL olur.",
        "f ve g fonksiyonlarının her ikisi de artan ve bire birdir; etiket fiyatı 500 TL olan ürünün net fiyatı 450 TL olur.",
        "KDV ve indirim oranları birbirini nötrlediğinden g ∘ f fonksiyonu sabit olup net fiyat 500 TL olur."
      ],
      ans: 0,
      okMsg: "Tebrikler. Tüm soruları başarıyla tamamladınız. (g ∘ f)(x) = 1,1 · (0,8x) = 0,88x fonksiyonu artan ve bire birdir; x = 500 TL için net fiyat 440 TL olarak bulunur.",
      errMap: [
        "",
        "0,88 katsayısı pozitif olduğundan etiket fiyatı arttıkça net fiyat da artar; yani g ∘ f artan bir fonksiyondur.",
        "500 · 0,8 = 400 TL indirimli fiyat üzerine %10 KDV (40 TL) eklendiğinde net fiyat 450 TL değil 440 TL olur.",
        "0,8 · 1,1 = 0,88 ≠ 1 olduğundan indirim ve KDV oranları birbirini nötrlemez."
      ],
      hint: "Net fiyat sürgüsünü 500 TL değerine getiriniz ve 0,88x cebirsel temsilinin katsayısını inceleyiniz."
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    idx: 0,
    monoIdx: 0,
    monoX: 1,
    parIdx: 0,
    parX: 2,
    price: 500,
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

  // ── Ortak Canvas Yardımcısı ────────────────────────────────────
  function setupCanvas(id, heightPx) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 40) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(rect.width);
    const H = heightPx;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cs = getComputedStyle(document.documentElement);
    return {
      ctx, W, H,
      cGrid: cs.getPropertyValue("--graph-grid").trim() || "#DCE4F4",
      cAxis: cs.getPropertyValue("--graph-axis").trim() || "#526180",
      cF: cs.getPropertyValue("--graph-f").trim() || "#2563EB",
      cG: cs.getPropertyValue("--graph-g").trim() || "#D97706",
      cComp: cs.getPropertyValue("--graph-comp").trim() || "#0D9488",
      cSurf: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  // ── Grafik 1: Artanlık–Azalanlık ve Uç Değerler ────────────────
  function drawMonoGraph() {
    const pack = setupCanvas("monoCanvas", 220);
    if (!pack) return;
    const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cSurf } = pack;
    const sc = MONO_SCENARIOS[st.monoIdx];

    const padL = 32, padR = 14, padT = 14, padB = 24;
    const xMin = -4, xMax = 4, yMin = -6, yMax = 8;
    const tx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const ty = y => padT + (H - padT - padB) - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

    ctx.strokeStyle = cGrid;
    ctx.lineWidth = 1;
    for (let xv = -3; xv <= 3; xv++) {
      ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke();
    }
    [-4, -2, 0, 2, 4, 6].forEach(yv => {
      ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke();
    });

    ctx.strokeStyle = cAxis;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx(0), padT); ctx.lineTo(tx(0), H - padB); ctx.stroke();

    ctx.fillStyle = cAxis;
    ctx.font = "700 11px Segoe UI, system-ui, sans-serif";
    ctx.textAlign = "center";
    [-3, -2, -1, 1, 2, 3].forEach(xv => ctx.fillText(String(xv), tx(xv), ty(0) + 14));
    ctx.fillText("x", W - padR - 4, ty(0) - 6);
    ctx.textAlign = "right";
    [-4, -2, 2, 4, 6].forEach(yv => ctx.fillText(String(yv), tx(0) - 6, ty(yv) + 4));
    ctx.fillText("y", tx(0) - 6, padT + 8);

    const plotFn = (fn, color, lw, dash) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, W - padL - padR, H - padT - padB);
      ctx.clip();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let started = false;
      for (let xv = xMin; xv <= xMax; xv += 0.08) {
        const yv = fn(xv);
        if (!started) { ctx.moveTo(tx(xv), ty(yv)); started = true; }
        else ctx.lineTo(tx(xv), ty(yv));
      }
      ctx.stroke();
      ctx.restore();
    };

    plotFn(sc.fFn, cF, 2.2, null);
    plotFn(sc.gFn, cG, 2, [6, 5]);
    plotFn(sc.hFn, cComp, 3, null);

    // Selected point marker on (g ∘ f)(x)
    const hy = sc.hFn(st.monoX);
    if (hy >= yMin && hy <= yMax) {
      ctx.fillStyle = cComp;
      ctx.beginPath(); ctx.arc(tx(st.monoX), ty(hy), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();
    }
  }

  // ── Grafik 2: Teklik–Çiftlik ve Simetri ────────────────────────
  function drawParityGraph() {
    const pack = setupCanvas("parityCanvas", 220);
    if (!pack) return;
    const { ctx, W, H, cGrid, cAxis, cF, cG, cComp, cSurf } = pack;
    const pc = PARITY_CASES[st.parIdx];

    const padL = 36, padR = 14, padT = 14, padB = 24;
    const xMin = -3.5, xMax = 3.5;
    const [yMin, yMax] = pc.yRange;
    const tx = x => padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR);
    const ty = y => padT + (H - padT - padB) - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

    ctx.strokeStyle = cGrid;
    ctx.lineWidth = 1;
    [-3, -2, -1, 1, 2, 3].forEach(xv => {
      ctx.beginPath(); ctx.moveTo(tx(xv), padT); ctx.lineTo(tx(xv), H - padB); ctx.stroke();
    });
    const yStep = (yMax - yMin) > 25 ? 10 : ((yMax - yMin) > 16 ? 5 : 2);
    for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) {
      ctx.beginPath(); ctx.moveTo(padL, ty(yv)); ctx.lineTo(W - padR, ty(yv)); ctx.stroke();
    }

    ctx.strokeStyle = cAxis;
    ctx.lineWidth = 1.5;
    if (yMin <= 0 && yMax >= 0) {
      ctx.beginPath(); ctx.moveTo(padL, ty(0)); ctx.lineTo(W - padR, ty(0)); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(tx(0), padT); ctx.lineTo(tx(0), H - padB); ctx.stroke();

    ctx.fillStyle = cAxis;
    ctx.font = "700 11px Segoe UI, system-ui, sans-serif";
    ctx.textAlign = "center";
    const xAxisY = (yMin <= 0 && yMax >= 0) ? ty(0) + 14 : H - padB + 15;
    [-3, -2, -1, 1, 2, 3].forEach(xv => ctx.fillText(String(xv), tx(xv), xAxisY));
    ctx.textAlign = "right";
    for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax; yv += yStep) {
      if (yv !== 0) ctx.fillText(String(yv), padL - 6, ty(yv) + 4);
    }

    // Curve (g ∘ f)(x)
    ctx.save();
    ctx.beginPath();
    ctx.rect(padL, padT, W - padL - padR, H - padT - padB);
    ctx.clip();
    ctx.strokeStyle = cComp;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    let started = false;
    for (let xv = xMin; xv <= xMax; xv += 0.08) {
      const yv = pc.hFn(xv);
      if (!started) { ctx.moveTo(tx(xv), ty(yv)); started = true; }
      else ctx.lineTo(tx(xv), ty(yv));
    }
    ctx.stroke();
    ctx.restore();

    // Dashed symmetry guide between (-a, h(-a)) and (+a, h(+a))
    const a = st.parX;
    const yp = pc.hFn(a);
    const yn = pc.hFn(-a);
    if (yp >= yMin && yp <= yMax && yn >= yMin && yn <= yMax) {
      ctx.save();
      ctx.strokeStyle = cAxis;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(tx(-a), ty(yn));
      ctx.lineTo(tx(a), ty(yp));
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = cG;
      ctx.beginPath(); ctx.arc(tx(-a), ty(yn), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.fillStyle = cF;
      ctx.beginPath(); ctx.arc(tx(a), ty(yp), 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = cSurf; ctx.lineWidth = 1.8; ctx.stroke();
    }
  }

  // ── Etkileşimli İnceleme Alanı ─────────────────────────────────
  function renderWork() {
    const panel = document.getElementById("workPanel");
    const showParity = st.idx >= 3;
    const showProof = st.idx >= 6;

    const monoBtns = MONO_SCENARIOS.map((sc, i) => `
      <button type="button" class="scen-btn${i === st.monoIdx ? " active" : ""}" data-mi="${i}" aria-pressed="${i === st.monoIdx}">
        <span class="scen-title">${sc.name}</span>
        <span class="scen-sub">${sc.sub}</span>
      </button>
    `).join("");

    const parBtns = PARITY_CASES.map((pc, i) => `
      <button type="button" class="scen-btn${i === st.parIdx ? " active" : ""}" data-pi="${i}" aria-pressed="${i === st.parIdx}">
        <span class="scen-title">${pc.name}</span>
        <span class="scen-sub">${pc.sub}</span>
      </button>
    `).join("");

    const paritySection = showParity ? `
      <details class="pipe-section c-pipe" id="pipeParity"${st.pipeOpen.b ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Teklik–Çiftlik ve Bire Birlik İncelemesi</span></span>
          <span class="pipe-meta" id="metaParity"></span>
        </summary>
        <div class="pipe-body">
          <div class="scenario-grid three-col">${parBtns}</div>
          <div class="ctrl-box">
            <div class="slider-row">
              <label for="parSlider">Simetri Değeri (x)</label>
              <input type="range" id="parSlider" class="range-input" min="1" max="3" step="1" value="${st.parX}" aria-label="Simetri değeri sürgüsü">
              <span class="val-pill" id="parVal">x = ±${st.parX}</span>
            </div>
          </div>
          <table class="sym-table" aria-label="Simetrik değer karşılaştırma tablosu">
            <thead>
              <tr><th>Girdi</th><th>f(girdi)</th><th>(g ∘ f)(girdi)</th></tr>
            </thead>
            <tbody id="symBody"></tbody>
          </table>
          <div class="status-banner ok" id="parStatus" aria-live="polite"></div>
          <div class="canvas-wrap">
            <canvas id="parityCanvas" aria-label="Seçili bileşke fonksiyonun simetri grafiği"></canvas>
            <div class="graph-legend" id="parityLegend"></div>
          </div>
        </div>
      </details>
    ` : "";

    const step3Solved = !!st.done.s6;
    const proofSection = showProof ? `
      <details class="pipe-section d-pipe" id="pipeProof"${st.pipeOpen.c ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Cebirsel İspat ve Gerçek Yaşam Modeli</span></span>
          <span class="pipe-meta" id="metaProof"></span>
        </summary>
        <div class="pipe-body">
          <div class="subcard-box">
            <div class="subcard-title">Cebirsel İspat: f azalan ve g artan ise g ∘ f azalandır</div>
            <div class="proof-list">
              <div class="proof-step"><span class="proof-num">1</span><span>f azalan ise her x₁, x₂ ∈ ℝ için <strong>x₁ &lt; x₂ ⇒ f(x₁) &gt; f(x₂)</strong> olur.</span></div>
              <div class="proof-step"><span class="proof-num">2</span><span>g artan ise her x₃, x₄ ∈ ℝ için <strong>x₃ &lt; x₄ ⇒ g(x₃) &lt; g(x₄)</strong> olur.</span></div>
              <div class="proof-step ${step3Solved ? "is-solved" : "is-target"}"><span class="proof-num">3</span><span>${step3Solved
                ? "g fonksiyonu artan olduğundan f(x₁) &gt; f(x₂) ⇒ <strong>g(f(x₁)) &gt; g(f(x₂))</strong> elde edilir."
                : "3. adım: Soru 7 yanıtlandığında bu ispat adımı tamamlanacaktır."}</span></div>
              <div class="proof-step"><span class="proof-num">4</span><span>Sonuç olarak x₁ &lt; x₂ ⇒ <strong>(g ∘ f)(x₁) &gt; (g ∘ f)(x₂)</strong> olduğundan g ∘ f gerçek sayılarda azalandır.</span></div>
            </div>
          </div>

          <div class="subcard-box price-box">
            <div class="subcard-title">Gerçek Yaşam: İndirim ve KDV Modeli (x &gt; 0)</div>
            <div class="ctrl-box">
              <div class="slider-row">
                <label for="priceSlider">Etiket Fiyatı (x)</label>
                <input type="range" id="priceSlider" class="range-input" min="100" max="1000" step="100" value="${st.price}" aria-label="Etiket fiyatı sürgüsü">
                <span class="val-pill" id="priceVal">${st.price} TL</span>
              </div>
            </div>
            <div class="pipe-flow">
              <div class="val-node"><span class="val-node-lbl">Etiket</span><span class="val-node-num" id="prIn"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-f"><span class="unit-tag">%20 İndirim</span><span class="unit-rule">f(x) = 0,8x</span><span class="unit-sub">Artan, bire bir</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node"><span class="val-node-lbl">İndirimli</span><span class="val-node-num" id="prMid"></span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="unit-box unit-g"><span class="unit-tag">+%10 KDV</span><span class="unit-rule">g(x) = 1,1x</span><span class="unit-sub">Artan, bire bir</span></div>
              <span class="flow-arrow" aria-hidden="true">→</span>
              <div class="val-node is-ok"><span class="val-node-lbl">Net Fiyat</span><span class="val-node-num" id="prOut"></span></div>
            </div>
            <div class="status-banner ok" id="prStatus"></div>
          </div>
        </div>
      </details>
    ` : "";

    panel.innerHTML = `
      <div class="work-head">
        <h3 class="work-title">Etkileşimli İnceleme Alanı</h3>
        <span class="formula-chip" id="liveChip"></span>
      </div>

      <details class="pipe-section" id="pipeMono"${st.pipeOpen.a ? " open" : ""}>
        <summary class="pipe-label">
          <span class="pipe-title-group"><span class="pipe-chevron" aria-hidden="true">▸</span><span>Artanlık–Azalanlık ve Uç Değer İncelemesi</span></span>
          <span class="pipe-meta" id="metaMono"></span>
        </summary>
        <div class="pipe-body">
          <div class="scenario-grid">${monoBtns}</div>
          <div class="ctrl-box">
            <div class="slider-row">
              <label for="monoSlider">Girdi Değeri (x)</label>
              <input type="range" id="monoSlider" class="range-input" min="-3" max="3" step="1" value="${st.monoX}" aria-label="Artanlık ve uç değer inceleme sürgüsü">
              <span class="val-pill" id="monoVal">x = ${st.monoX}</span>
            </div>
          </div>
          <div class="pipe-flow">
            <div class="val-node"><span class="val-node-lbl">x</span><span class="val-node-num" id="mIn"></span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-f"><span class="unit-tag" id="mfTag"></span><span class="unit-rule" id="mfDesc"></span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="val-node"><span class="val-node-lbl">f(x)</span><span class="val-node-num" id="mMid"></span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="unit-box unit-g"><span class="unit-tag" id="mgTag"></span><span class="unit-rule" id="mgDesc"></span></div>
            <span class="flow-arrow" aria-hidden="true">→</span>
            <div class="val-node is-ok"><span class="val-node-lbl">(g ∘ f)(x)</span><span class="val-node-num" id="mOut"></span></div>
          </div>
          <div class="status-banner" id="monoStatus" aria-live="polite"></div>
          <div class="canvas-wrap">
            <canvas id="monoCanvas" aria-label="f, g ve g bileşke f fonksiyonlarının grafikleri"></canvas>
            <div class="graph-legend" id="monoLegend"></div>
          </div>
        </div>
      </details>

      ${paritySection}
      ${proofSection}
    `;

    panel.querySelectorAll("[data-mi]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.monoIdx = Number(btn.dataset.mi);
        panel.querySelectorAll("[data-mi]").forEach(b => {
          const act = Number(b.dataset.mi) === st.monoIdx;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        updateWorkValues();
        updateGateStatus();
      };
    });

    panel.querySelectorAll("[data-pi]").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.parIdx = Number(btn.dataset.pi);
        panel.querySelectorAll("[data-pi]").forEach(b => {
          const act = Number(b.dataset.pi) === st.parIdx;
          b.classList.toggle("active", act);
          b.setAttribute("aria-pressed", String(act));
        });
        updateWorkValues();
        updateGateStatus();
      };
    });

    const monoSlider = document.getElementById("monoSlider");
    if (monoSlider) monoSlider.oninput = e => { st.monoX = Number(e.target.value); updateWorkValues(); };

    const parSlider = document.getElementById("parSlider");
    if (parSlider) parSlider.oninput = e => { st.parX = Number(e.target.value); updateWorkValues(); };

    const priceSlider = document.getElementById("priceSlider");
    if (priceSlider) priceSlider.oninput = e => { st.price = Number(e.target.value); updateWorkValues(); };

    [["pipeMono", "a"], ["pipeParity", "b"], ["pipeProof", "c"]].forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("toggle", () => {
          st.pipeOpen[key] = el.open;
          if (el.open) {
            if (id === "pipeMono") drawMonoGraph();
            if (id === "pipeParity") drawParityGraph();
          }
          updateWorkValues();
        });
      }
    });

    updateWorkValues();
  }

  function updateWorkValues() {
    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const sc = MONO_SCENARIOS[st.monoIdx];
    const pc = PARITY_CASES[st.parIdx];
    const curG = groupOf(st.idx);

    if (curG === 0) setT("liveChip", `${sc.name} · x = ${st.monoX}`);
    else if (curG === 1) setT("liveChip", `${pc.name} · x = ±${st.parX}`);
    else setT("liveChip", `Etiket: ${st.price} TL`);

    // ── Bölüm a ──
    const mx = st.monoX;
    const mf = sc.fFn(mx);
    const mh = sc.hFn(mx);
    setT("monoVal", `x = ${mx}`);
    setT("mIn", String(mx));
    setT("mfTag", sc.fText);
    setT("mfDesc", sc.fDesc);
    setT("mMid", String(mf));
    setT("mgTag", sc.gText);
    setT("mgDesc", sc.gDesc);
    setT("mOut", String(mh));
    setT("monoStatus", `Örnek değerler: x = −1 → ${sc.hFn(-1)}, x = 1 → ${sc.hFn(1)}, x = 2 → ${sc.hFn(2)}. ${sc.summary}`);
    setT("metaMono", st.done.s2
      ? "Artanlık–azalanlık ve uç değer ilişkileri incelendi"
      : `${sc.name} · (g ∘ f)(${mx}) = ${mh}`);

    const monoLeg = document.getElementById("monoLegend");
    if (monoLeg) {
      monoLeg.innerHTML = `
        <span class="leg-item"><span class="leg-swatch is-f" aria-hidden="true"></span><span>${sc.fText}</span></span>
        <span class="leg-item"><span class="leg-swatch is-g" aria-hidden="true"></span><span>${sc.gText}</span></span>
        <span class="leg-item"><span class="leg-swatch is-comp" aria-hidden="true"></span><span>${sc.hText}</span></span>
        <span class="leg-item"><span class="leg-dot is-comp" aria-hidden="true"></span><span>Seçili x noktası</span></span>
      `;
    }
    drawMonoGraph();

    // ── Bölüm b ──
    const a = st.parX;
    setT("parVal", `x = ±${a}`);
    const symBody = document.getElementById("symBody");
    if (symBody) {
      symBody.innerHTML = `
        <tr class="row-pos"><td>x = +${a}</td><td>${pc.fFn(a)}</td><td><strong>${pc.hFn(a)}</strong></td></tr>
        <tr class="row-neg"><td>x = −${a}</td><td>${pc.fFn(-a)}</td><td><strong>${pc.hFn(-a)}</strong></td></tr>
      `;
    }
    setT("parStatus", pc.note);
    setT("metaParity", st.done.s5
      ? "Teklik–çiftlik ve bire birlik ilişkileri belirlendi"
      : `${pc.name} · ${pc.hText}`);

    const parLeg = document.getElementById("parityLegend");
    if (parLeg) {
      parLeg.innerHTML = `
        <span class="leg-item"><span class="leg-swatch is-comp" aria-hidden="true"></span><span>y = ${pc.hText.replace("(g ∘ f)(x) = ", "")}</span></span>
        <span class="leg-item"><span class="leg-dot is-g" aria-hidden="true"></span><span>(−${a}, ${pc.hFn(-a)})</span></span>
        <span class="leg-item"><span class="leg-dot is-f" aria-hidden="true"></span><span>(+${a}, ${pc.hFn(a)})</span></span>
      `;
    }
    drawParityGraph();

    // ── Bölüm c ──
    const disc = Math.round(st.price * 0.8);
    const net = Math.round(st.price * 0.88);
    setT("priceVal", `${st.price} TL`);
    setT("prIn", `${st.price} TL`);
    setT("prMid", `${disc} TL`);
    setT("prOut", `${net} TL`);
    setT("prStatus", `(g ∘ f)(x) = 1,1 · (0,8x) = 0,88x eşitliği (0, ∞) aralığında artan ve bire birdir; ${st.price} TL için net fiyat ${net} TL olur.`);
    setT("metaProof", st.done.s7
      ? "İspat ve gerçek yaşam modeli tamamlandı"
      : `İspat adımı ve ${st.price} TL → ${net} TL modeli`);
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
      st.monoIdx = 0;
      st.monoX = 1;
      st.parIdx = 0;
      st.parX = 2;
      st.price = 500;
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
  window.addEventListener("resize", () => { drawMonoGraph(); drawParityGraph(); });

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
    drawMonoGraph();
    drawParityGraph();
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
