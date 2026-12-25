(function () {
  "use strict";

  const mathSqrt = inner =>
    `<math><msqrt><mrow>${inner}</mrow></msqrt></math>`;

  const fmtNum = v => {
    if (!Number.isFinite(v)) return "—";
    const r = Math.round(v * 100) / 100;
    return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
  };

  const fmtPair = (name, xVal, yVal) => {
    const sx = fmtNum(xVal), sy = fmtNum(yVal);
    const sep = (sx.includes(",") || sy.includes(",")) ? "; " : ", ";
    return `${name}(${sx}${sep}${sy})`;
  };

  // ── Veri Kaynakları ────────────────────────────────────────────
  const GROUP_NAMES = ["Çözümle", "Yorumla", "Çıkarım Yap", "Doğrula ve İspatla"];
  const GROUPS = [[0, 1], [2, 3], [4, 5], [6, 7, 8]];
  const groupOf = idx => GROUPS.findIndex(g => g.includes(idx));

  const TBL = {
    x: [1, 2, 3, 4, 5, 6],
    f: [2, 3, 5, 1, 6, 3],
    g: [3, 5, 6, 2, 1, 4]
  };

  const AB_VALS = [-2, -1, 1, 2];

  const MISSIONS = [
    {
      id: "m0",
      mode: "machine",
      title: "İçten Dışa İşlem Zinciri",
      hook: "f(g(2)) ifadesinde önce f fonksiyonu mu, yoksa g fonksiyonu mu uygulanır?",
      guideSteps: (s, solved) => [
        { text: "Değer tablosunda x = 2 sütununu seçiniz ve g(2) değerini inceleyiniz.", done: s.seenCols.has(1), target: '[data-col="1"]' },
        { text: "Değer tablosunda x = 3 sütununu seçiniz ve f(3) değerini inceleyiniz.", done: s.seenCols.has(2), target: '[data-col="2"]' },
        { text: "İki bileşke değerini seçiniz ve Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `Bu değer tablosunu ve fonksiyon makinesini inceleyiniz. <strong>(f ∘ g)(2)</strong> ile <strong>(g ∘ f)(3)</strong> değerlerini belirleyiniz.`,
      hint: "Tabloda önce içteki fonksiyonun çıktısını okuyunuz; sonra o sayıyı x satırında tekrar bulup dıştaki fonksiyonun çıktısına bakınız.",
      fields: [
        { id: "fg2", label: "(f ∘ g)(2) = f(g(2)) değeri", opts: ["5", "6", "3"], ans: 1, err: "Önce g(2) = 5 bulunur; ardından x = 5 sütununda f(5) değerine bakınız." },
        { id: "gf3", label: "(g ∘ f)(3) = g(f(3)) değeri", opts: ["1", "2", "6"], ans: 0, err: "Önce f(3) = 5 bulunur; ardından x = 5 sütununda g(5) değerine bakınız." }
      ],
      okMsg: "Doğru! g(2) = 5 → f(5) = 6 ve f(3) = 5 → g(5) = 1 zinciriyle her iki değer de içten dışa okunarak bulunur."
    },
    {
      id: "m1",
      mode: "domain",
      title: "Tanım Kümesi Köprüsü",
      hook: "f fonksiyonunun her çıktısı g fonksiyonunun tanım kümesinde yer alabilir mi?",
      guideSteps: (s, solved) => [
        { text: "Sınır sürgüsünü x < 5 değerine hareket ettirerek f(x) değerinin neden tanımsız olduğunu gözlemleyiniz.", done: s.domSeenLow, target: "#domRange" },
        { text: "Sınır sürgüsünü x > 21 değerine hareket ettirerek f(x) değerinin g fonksiyonunun tanım kümesi sınırını (y ≤ 4) nasıl aştığını gözlemleyiniz.", done: s.domSeenHigh, target: "#domRange" },
        { text: "g ∘ f fonksiyonunun en geniş tanım kümesi ile cebirsel temsilini seçiniz ve Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `<span class="math-nowrap"><strong>f: [5, ∞) → ℝ, f(x) = ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")}</strong></span> ve <span class="math-nowrap"><strong>g: (−∞, 4] → ℝ, g(x) = 3x + 5</strong></span> veriliyor. Sürgüyle sınırları sınayıp <strong>g ∘ f</strong> fonksiyonunun en geniş tanım kümesini ve cebirsel temsilini seçiniz.`,
      hint: `Hem x değeri f fonksiyonunun tanım kümesinde (x ≥ 5) hem de f(x) çıktısı g fonksiyonunun tanım kümesinde (${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} ≤ 4) yer almalıdır.`,
      fields: [
        { id: "dom", label: "g ∘ f fonksiyonunun en geniş tanım kümesi", opts: ["[5, ∞)", "[5, 16]", "[5, 21]", "(−∞, 4]"], ans: 2, err: `${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} ≤ 4 eşitsizliğinde iki tarafın karesi alınınca x − 5 ≤ 16 ⇒ x ≤ 21 bulunur; f fonksiyonunun sınırı x ≥ 5 ile birleştiriniz.` },
        { id: "rule", label: "(g ∘ f)(x) cebirsel temsili", opts: ["3 · √(x − 5) + 5", "√(3x)", "3 · √x + 5"], ans: 0, err: "g(x) = 3x + 5 cebirsel temsilinde x gördüğünüz yere f(x) = √(x − 5) ifadesini yazınız." }
      ],
      okMsg: `Doğru! x ≥ 5 ve x ≤ 21 koşulları [5, 21] tanım kümesini verir. Grafikte (g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5 eğrisi (5, 5) ile (21, 17) noktaları arasında kapalı olarak yer alır.`
    },
    {
      id: "m2",
      mode: "move",
      title: "Hedef Bileşke Grafiğini Oluştur",
      hook: "n ve m sürgü değerlerini değiştirerek (f ∘ g)(x) fonksiyonunun grafiği A(0, 5) ve B(1, 7) noktalarından geçirilebilir mi?",
      guideSteps: (s, solved) => [
        { text: "Önce n sürgüsünü hareket ettirerek f(0) = 1 koşulunu sağlayınız.", done: s.moveN === 1, target: "#slN" },
        { text: "Ardından m sürgüsünü hareket ettirerek (f ∘ g)(x) fonksiyonunun grafiğini A(0, 5) ve B(1, 7) noktalarından geçiriniz.", done: s.moveN === 1 && s.moveM === 2, target: "#slM" },
        { text: "Her iki koşul sağlandığında Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `<span class="math-nowrap"><strong>f(x) = 2x + n</strong></span> ve <span class="math-nowrap"><strong>g(x) = x + m</strong></span> olmak üzere <strong>f(0) = 1</strong> koşulunu sağlayacak ve <strong>(f ∘ g)(x)</strong> grafiği <strong>A(0, 5)</strong> ile <strong>B(1, 7)</strong> noktalarından geçecek biçimde sürgüleri ayarlayınız.`,
      hint: "Önce n sürgüsüyle f(0) = n = 1 koşulunu sağlayınız. Ardından (f ∘ g)(0) = 2m + 1 = 5 eşitliğini veren m değerini seçiniz.",
      okMsg: "Doğru! n = 1 ve m = 2 seçildiğinde (f ∘ g)(x) = 2(x + 2) + 1 = 2x + 5 doğrusu hem A(0, 5) hem de B(1, 7) noktasından geçer."
    },
    {
      id: "m3",
      mode: "predict",
      title: "Önce Tahmin Et, Sonra Grafikte Sına",
      hook: "g(x) fonksiyonuna dıştan f(x) = x − 3 fonksiyonu uygulandığında g(x) fonksiyonunun grafiği hangi yöne ötelenir?",
      guideSteps: (s, solved) => [
        { text: "g(x) fonksiyonunun grafiğini inceleyiniz ve öteleme tahmininizi işaretleyiniz.", done: !!s.selOpt.m3, target: ".q-options" },
        { text: "Grafikte Sına butonuna tıklayarak elde edilen üç parabol grafiğini karşılaştırınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `<span class="math-nowrap"><strong>g(x) = (x + 1)<sup>2</sup> − 1</strong></span> fonksiyonuna dıştan <span class="math-nowrap"><strong>f(x) = x − 3</strong></span> uygulandığında elde edilen <strong>(f ∘ g)(x)</strong> grafiği, g(x) grafiğine göre nasıl değişir? Tahmininizi seçip grafikte sınayınız.`,
      hint: "(f ∘ g)(x) = f(g(x)) = g(x) − 3 eşitliği çıktılardan 3 çıkarıldığını gösterir. Dıştan ekleme veya çıkarma grafiği hangi yöne kaydırır?",
      options: [
        { id: "o0", label: "g(x) grafiği 3 birim aşağı ötelenir; tepe noktası (−1, −4) olur." },
        { id: "o1", label: "g(x) grafiği 3 birim sağa ötelenir; tepe noktası (2, −1) olur." },
        { id: "o2", label: "g(x) grafiği 3 birim yukarı ötelenir; tepe noktası (−1, 2) olur." }
      ],
      ans: "o0",
      errMap: {
        o1: "Bu değişim (g ∘ f)(x) = (x − 2)² − 1 için geçerlidir. (f ∘ g)(x) işleminde f(x) = x − 3 dıştan uygulanır.",
        o2: "Dıştan 3 çıkarıldığı için y değerleri artmaz, 3 birim azalır."
      },
      okMsg: "Doğru! (f ∘ g)(x) = (x + 1)² − 4 grafiği g(x) grafiğinin 3 birim aşağı ötelenmiş hâlidir. Turuncu eğri ise sıranın ters çevrildiği (g ∘ f)(x) grafiğidir."
    },
    {
      id: "m4",
      mode: "trial",
      title: "Örnek Kaydet ve Genelleme Yap",
      hook: "İki azalan fonksiyonun bileşkesi artan bir fonksiyon mu, yoksa azalan bir fonksiyon mu olur?",
      guideSteps: (s, solved) => [
        { text: "a ve b sürgülerini hareket ettiriniz ve Örneği Kaydet butonuyla birinci yön bileşimini kaydediniz.", done: s.trialSaved.length >= 1, target: "#btnSaveTrial" },
        { text: "Farklı işaretli a veya b değeri seçerek ikinci yön bileşimini kaydediniz (2/2).", done: s.trialSaved.length >= 2, target: "#btnSaveTrial" },
        { text: "Üç genelleme alanını tamamlayınız ve Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `Çalışma alanındaki <strong>a</strong> ve <strong>b</strong> sürgüleriyle <strong>en az iki farklı yön bileşimi</strong> oluşturup kaydediniz. Ardından <strong>g ∘ f</strong> fonksiyonunun artanlık-azalanlık genellemesini tamamlayınız.`,
      hint: "(g ∘ f)(x) = b(ax + 1) − 1 = (a · b)x + b − 1 doğrusal fonksiyonunun eğimi a · b çarpımıdır. İki negatif sayının çarpımının işaretini düşününüz.",
      fields: [
        { id: "pp", label: "f artan ve g artan ise g ∘ f", opts: ["Artandır", "Azalandır"], ans: 0, err: "Pozitif iki eğimin çarpımı pozitif olduğundan bileşke artan olur." },
        { id: "nn", label: "f azalan ve g azalan ise g ∘ f", opts: ["Artandır", "Azalandır"], ans: 0, err: "Negatif iki eğimin çarpımı pozitif olduğundan iki azalan fonksiyonun bileşkesi artan olur." },
        { id: "pn", label: "f artan ve g azalan ise g ∘ f", opts: ["Artandır", "Azalandır"], ans: 1, err: "Zıt işaretli iki eğimin çarpımı negatif olduğundan bileşke azalan olur." }
      ],
      okMsg: "Doğru! Aynı yönlü (artan-artan veya azalan-azalan) iki fonksiyonun bileşkesi artan, zıt yönlü iki fonksiyonun bileşkesi ise azalandır."
    },
    {
      id: "m5",
      mode: "counter",
      title: "Karşı Örnek Oluştur",
      hook: "Tek bir noktada eşit değer alan f ∘ g ve g ∘ f fonksiyonları her gerçek sayı için birbirine eşit midir?",
      guideSteps: (s, solved) => [
        { text: "x₀ sürgüsünü hareket ettirerek x₀ = 1 dışındaki bir değerde P ve Q noktalarının farklı konumlarda yer aldığını gözlemleyiniz.", done: s.counterX !== 1, target: "#slCounter" },
        { text: "Uygun gerekçe seçeneğini işaretleyiniz ve Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `Bir öğrenci, “<span class="math-nowrap"><strong>x = 1</strong></span> için <span class="math-nowrap"><strong>(f ∘ g)(1) = (g ∘ f)(1) = 0</strong></span> olduğundan <strong>f ∘ g</strong> ile <strong>g ∘ f</strong> birbirine eşit fonksiyonlardır.” diyor. Sürgüyle bu iddiaya bir karşı örnek oluşturunuz ve gerekçenizi seçiniz.`,
      hint: "x₀ = 1 dışında herhangi bir değer seçerek P(x₀, fg) ve Q(x₀, gf) noktalarının farklı yüksekliklerde olduğunu gözlemleyiniz.",
      options: [
        { id: "o0", label: "x = 1 dışındaki değerlerde çıktılar farklı olduğundan tek ortak nokta eşitlik kanıtlamaz." },
        { id: "o1", label: "İki bileşke fonksiyon x = 1 noktasında 0 olduğu için tüm x değerlerinde birbirine eşittir." },
        { id: "o2", label: "Tek bir karşı örnek genel bir iddiayı çürütmek için yeterli değildir." }
      ],
      ans: "o0",
      errMap: {
        o1: "Oluşturduğunuz karşı örnekte iki çıktının farklı olduğunu grafikten ve durum kutusundan kontrol ediniz.",
        o2: "Matematikte genel bir iddiayı çürütmek için tek bir karşı örnek yeterlidir."
      },
      okMsg: "Doğru! Oluşturduğunuz karşı örnek f ∘ g ≠ g ∘ f olduğunu gösterir; grafikte de iki farklı parabol net biçimde görülür."
    },
    {
      id: "m6",
      mode: "proof",
      title: "Cebirsel İspatı Tamamla",
      hook: "Bir eşitsizliğe iki azalan fonksiyon arka arkaya uygulandığında eşitsizliğin yönü nasıl değişir?",
      guideSteps: (s, solved) => [
        { text: "x₂ sürgüsünü hareket ettirerek sayısal eşitsizlik zincirinin iki kez yön değiştirdiğini izleyiniz.", done: s.proofMoved, target: "#slProofX2" },
        { text: "Üç cebirsel ispat adımını sırayla seçiniz ve Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `“<strong>f ve g azalan iki fonksiyon ise g ∘ f artan fonksiyondur.</strong>” önermesinin her <strong>x<sub>1</sub> &lt; x<sub>2</sub></strong> için geçerli ispat adımlarını tamamlayınız.`,
      hint: "Azalan bir fonksiyon uygulandığında eşitsizliğin yönü ters döner. Grafikteki sürgüyle eşitsizlik zincirini sayısal olarak da izleyebilirsiniz.",
      fields: [
        { id: "p1", label: "1. x₁ < x₂ iken f azalan olduğundan", opts: ["f(x₁) > f(x₂)", "f(x₁) < f(x₂)", "f(x₁) = f(x₂)"], ans: 0, err: "f azalan olduğundan küçük girdinin çıktısı daha büyüktür: f(x₁) > f(x₂)." },
        { id: "p2", label: "2. g de azalan olduğundan g uygulandığında", opts: ["g(f(x₁)) < g(f(x₂))", "g(f(x₁)) > g(f(x₂))", "g(f(x₁)) = g(f(x₂))"], ans: 0, err: "Azalan g fonksiyonu f(x₁) > f(x₂) eşitsizliğinin yönünü bir kez daha çevirir." },
        { id: "p3", label: "3. (g ∘ f)(x₁) < (g ∘ f)(x₂) bulunduğundan", opts: ["g ∘ f artan fonksiyondur", "g ∘ f azalan fonksiyondur", "g ∘ f sabit fonksiyondur"], ans: 0, err: "x₁ < x₂ iken (g ∘ f)(x₁) < (g ∘ f)(x₂) elde edilmesi g ∘ f fonksiyonunun artan olduğunu gösterir." }
      ],
      okMsg: "Doğru! Eşitsizliğin yönü iki kez ters döndüğünden her x₁ < x₂ için (g ∘ f)(x₁) < (g ∘ f)(x₂) sağlanır ve ispat tamamlanır."
    },
    {
      id: "m7",
      mode: "context",
      title: "İndirim ve Kupon Sırası",
      hook: "Etiket fiyatı değiştiğinde iki farklı işlem sırası arasındaki 40 TL'lik ödeme farkı değişir mi?",
      guideSteps: (s, solved) => [
        { text: "Etiket fiyatı sürgüsünü farklı bir değere hareket ettirerek iki işlem sırasının ödeme tutarlarını karşılaştırınız.", done: s.seenPrices.size >= 2, target: "#slPrice" },
        { text: "Doğru karşılaştırma seçeneğini işaretleyiniz ve Kontrol Et butonuna tıklayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `Bir mağazada <strong>f(x) = 0,8x</strong> (%20 indirim) ve <strong>g(x) = x − 200</strong> (200 TL kupon) uygulanmaktadır. En az <strong>iki farklı etiket fiyatı</strong> deneyiniz; müşteri için her zaman daha ekonomik olan işlem sırasını ve farkı seçiniz.`,
      hint: "Önce %20 indirim yapıldığında kupon tutarı olan 200 TL'nin tamamı fiyattan düşer. Önce kupon kullanılırsa 200 TL'lik indirim %20 azalmış olur.",
      options: [
        { id: "o0", label: "Önce %20 indirim sonra 200 TL kupon (g ∘ f) her zaman 40 TL daha ekonomiktir." },
        { id: "o1", label: "Önce 200 TL kupon sonra %20 indirim (f ∘ g) her zaman 40 TL daha ekonomiktir." },
        { id: "o2", label: "İki işlem sırası da birbirine eşit ödeme tutarını verir." },
        { id: "o3", label: "Etiket fiyatı arttıkça iki sıra arasındaki fark da artar." }
      ],
      ans: "o0",
      errMap: {
        o1: "f(g(x)) = 0,8x − 160 ve g(f(x)) = 0,8x − 200 değerlerini sürgüyle karşılaştırınız; hangi tutar daha düşüktür?",
        o2: "Bileşkede işlem sırası değiştiğinde ödeme tutarı değişir; kartlardaki iki tutarı karşılaştırınız.",
        o3: "(f ∘ g)(x) − (g ∘ f)(x) = 40 TL sabittir; etiket fiyatı değişse de fark değişmez."
      },
      okMsg: "Doğru! g(f(x)) = 0,8x − 200 iken f(g(x)) = 0,8x − 160 olur. Etiket fiyatı ne olursa olsun önce %20 indirim sonra kupon kullanmak 40 TL daha ekonomiktir."
    },
    {
      id: "m8",
      mode: "method",
      title: "Hangi Yöntem, Neden?",
      hook: "Grafikte iki örnek incelemek tüm gerçek sayılar için geçerli bir önermeyi ispatlamaya yeterli midir?",
      guideSteps: (s, solved) => [
        { text: "Doğrulama yöntemleri kartlarını inceleyiniz ve uygun seçeneği işaretleyiniz.", done: !!s.selOpt.m8, target: ".q-options" },
        { text: "Kontrol Et butonuna tıklayarak seçiminizi doğrulayınız.", done: solved, target: "#btnCheckTask" }
      ],
      prompt: `İki azalan fonksiyonun bileşkesinin her zaman artan olduğunu göstermek ile <strong>“f ∘ g = g ∘ f”</strong> iddiasını çürütmek için hangi yöntem seçimi gerekçesiyle birlikte doğrudur?`,
      hint: "Bir grafikte veya tabloda sonlu sayıda değer incelersiniz. Genel bir önermeyi kanıtlamakla genel bir iddiayı çürütmenin farklı ihtiyaçlarını düşününüz.",
      options: [
        { id: "o0", label: "Genel önermeyi göstermek için tüm değerleri kapsayan cebirsel ispat gerekir; iddiayı çürütmek için ise tek bir karşı örnek yeterlidir." },
        { id: "o1", label: "Grafikte iki farklı örnek çizmek tüm gerçek fonksiyonlar için genel önermeyi ispatlamaya yeterlidir." },
        { id: "o2", label: "Tek bir karşı örnek genel bir iddiayı çürütmek için yeterli değildir; tüm x değerleri denenmelidir." },
        { id: "o3", label: "Yalnız tek bir etiket fiyatı denemek tüm fiyatlar için kesin genelleme kanıtı oluşturur." }
      ],
      ans: "o0",
      errMap: {
        o1: "Sonlu sayıda grafik örneği tüm gerçek fonksiyonları kapsayamaz; genel doğrulama için cebirsel ispat gerekir.",
        o2: "Bir genel iddianın yanlış olduğunu göstermek için o iddiayı bozan tek bir karşı örnek yeterlidir.",
        o3: "Tek bir sayısal deneme diğer tüm değerlerin aynı davranacağını garanti etmez."
      },
      okMsg: "Doğru! Cebirsel ispat genel geçerliği, tek bir karşı örnek ise hatalı genellemeyi kesin biçimde gösterir."
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    idx: 0,
    theme: "light",
    sound: true,
    started: false,
    solved: {},
    errFlags: new Set(),
    // Göreve özel durumlar
    tblCol: 0,
    seenCols: new Set(),
    domTestX: 9,
    domSeenLow: false,
    domSeenHigh: false,
    moveM: 0,
    moveN: 0,
    predRevealed: false,
    trialA: 1,
    trialB: 1,
    trialSaved: [],
    counterX: 1,
    proofX2: 2,
    proofMoved: false,
    priceX: 1000,
    seenPrices: new Set([1000]),
    showSpotlight: true,
    hookPicked: null,
    selOpt: {},
    selFields: {},
    noteText: ""
  };

  let counterMap = null;
  let counterDrag = false;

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

  // ── Canvas Yardımcıları (4 Eksen Oku + Sonsuz Uç Chevron Okları) ─
  function getThemeColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--ms-preview-bg").trim() || "#F4F6F9",
      grid: cs.getPropertyValue("--col-grid").trim() || "#DCE4F4",
      axis: cs.getPropertyValue("--col-axis").trim() || "#142448",
      exp: cs.getPropertyValue("--col-exp").trim() || "#285CD1",
      inv: cs.getPropertyValue("--col-inv").trim() || "#EA580C",
      sym: cs.getPropertyValue("--col-sym").trim() || "#7C3AED",
      range: cs.getPropertyValue("--col-range").trim() || "#096D60",
      err: cs.getPropertyValue("--ms-error-text").trim() || "#B42332",
      amber: cs.getPropertyValue("--ms-warn-text").trim() || "#D97706",
      domBand: cs.getPropertyValue("--col-dom-band").trim() || "rgba(9, 109, 96, 0.18)",
      muted: cs.getPropertyValue("--ms-text-muted").trim() || "#526180",
      surface: cs.getPropertyValue("--ms-surface").trim() || "#FFFFFF"
    };
  }

  function setupCanvas(id) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const wrap = canvas.parentElement;
    if (!wrap || wrap.offsetParent === null) return null;
    const rect = wrap.getBoundingClientRect();
    const W = Math.max(240, Math.floor(rect.width));
    const H = Math.max(210, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W, H, canvas };
  }

  function makeMapper(W, H, xMinW, xMaxW, yMinW, yMaxW, lockAspect) {
    const sx = W / (xMaxW - xMinW);
    const sy = H / (yMaxW - yMinW);
    const useX = lockAspect ? Math.min(sx, sy) : sx;
    const useY = lockAspect ? Math.min(sx, sy) : sy;
    const cx = (xMinW + xMaxW) / 2;
    const cy = (yMinW + yMaxW) / 2;
    return {
      w2x: x => W / 2 + (x - cx) * useX,
      w2y: y => H / 2 - (y - cy) * useY,
      x2w: px => cx + (px - W / 2) / useX,
      y2w: py => cy - (py - H / 2) / useY
    };
  }

  function drawCoordBase(ctx, W, H, map, col, gx, gy, xLabel, yLabel) {
    gx = gx || 1;
    gy = gy || 1;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = col.bg;
    ctx.fillRect(0, 0, W, H);

    const xMin = map.x2w(0), xMax = map.x2w(W);
    const yMin = map.y2w(H), yMax = map.y2w(0);

    ctx.strokeStyle = col.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(xMin / gx) * gx; x <= Math.ceil(xMax / gx) * gx; x += gx) {
      const sx = Math.round(map.w2x(x)) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, H);
    }
    for (let y = Math.floor(yMin / gy) * gy; y <= Math.ceil(yMax / gy) * gy; y += gy) {
      const sy = Math.round(map.w2y(y)) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(W, sy);
    }
    ctx.stroke();

    const ox = Math.max(16, Math.min(W - 16, map.w2x(0)));
    const oy = Math.max(16, Math.min(H - 16, map.w2y(0)));
    const axisX = map.w2x(0), axisY = map.w2y(0);

    ctx.strokeStyle = col.axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (axisY >= 8 && axisY <= H - 8) {
      ctx.moveTo(8, axisY); ctx.lineTo(W - 8, axisY);
    }
    if (axisX >= 8 && axisX <= W - 8) {
      ctx.moveTo(axisX, H - 8); ctx.lineTo(axisX, 8);
    }
    ctx.stroke();

    const head = (x, y, ang) => {
      ctx.fillStyle = col.axis;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 7 * Math.cos(ang - 0.42), y - 7 * Math.sin(ang - 0.42));
      ctx.lineTo(x - 7 * Math.cos(ang + 0.42), y - 7 * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
    };
    if (axisY >= 8 && axisY <= H - 8) {
      head(W - 8, axisY, 0);
      head(8, axisY, Math.PI);
    }
    if (axisX >= 8 && axisX <= W - 8) {
      head(axisX, 8, -Math.PI / 2);
      head(axisX, H - 8, Math.PI / 2);
    }

    ctx.fillStyle = col.axis;
    ctx.font = "800 13px 'Segoe UI', system-ui, sans-serif";
    if (axisY >= 8 && axisY <= H - 8) ctx.fillText(xLabel || "x", W - (xLabel ? 42 : 22), axisY - 10);
    if (axisX >= 8 && axisX <= W - 8) ctx.fillText(yLabel || "y", axisX + 10, 20);

    ctx.fillStyle = col.muted;
    ctx.font = "700 11px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    const txY = axisY >= 8 && axisY <= H - 22 ? axisY + 15 : H - 8;
    for (let x = Math.ceil(xMin / gx) * gx; x <= Math.floor(xMax / gx) * gx; x += gx) {
      if (Math.abs(x) < 1e-6) continue;
      const sx = map.w2x(x);
      if (sx > 24 && sx < W - 24) ctx.fillText(String(x).replace("-", "−"), sx, txY);
    }
    ctx.textAlign = "right";
    const tyX = axisX >= 28 && axisX <= W - 12 ? axisX - 7 : 38;
    for (let y = Math.ceil(yMin / gy) * gy; y <= Math.floor(yMax / gy) * gy; y += gy) {
      if (Math.abs(y) < 1e-6) continue;
      const sy = map.w2y(y);
      if (sy > 22 && sy < H - 20) ctx.fillText(String(y).replace("-", "−"), tyX, sy + 4);
    }
    if (axisX >= 18 && axisX <= W - 18 && axisY >= 18 && axisY <= H - 18) {
      ctx.fillText("O", ox - 6, oy + 15);
    }
    ctx.textAlign = "left";
  }

  function drawChevronArrow(ctx, x, y, ang, color, size, lw) {
    const spread = 0.48;
    ctx.save();
    ctx.setLineDash([]);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x - size * Math.cos(ang - spread), y - size * Math.sin(ang - spread));
    ctx.lineTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang + spread), y - size * Math.sin(ang + spread));
    ctx.stroke();
    ctx.restore();
  }

  function clipSegToBox(x0, y0, x1, y1, minX, minY, maxX, maxY) {
    const dx = x1 - x0, dy = y1 - y0;
    let t0 = 0, t1 = 1;
    const p = [-dx, dx, -dy, dy];
    const q = [x0 - minX, maxX - x0, y0 - minY, maxY - y0];
    for (let i = 0; i < 4; i++) {
      if (p[i] === 0) {
        if (q[i] < 0) return null;
      } else {
        const t = q[i] / p[i];
        if (p[i] < 0) {
          if (t > t1) return null;
          if (t > t0) t0 = t;
        } else {
          if (t < t0) return null;
          if (t < t1) t1 = t;
        }
      }
    }
    return { x0: x0 + t0 * dx, y0: y0 + t0 * dy, x1: x0 + t1 * dx, y1: y0 + t1 * dy };
  }

  function drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, arrowStart, arrowEnd) {
    const minX = 7, minY = 7, maxX = W - 7, maxY = H - 7;
    const chains = [];
    let cur = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (!a || !b) { cur = null; continue; }
      const seg = clipSegToBox(a.x, a.y, b.x, b.y, minX, minY, maxX, maxY);
      if (!seg) { cur = null; continue; }
      if (!cur || Math.hypot(cur[cur.length - 1].x - seg.x0, cur[cur.length - 1].y - seg.y0) > 1.5) {
        cur = [{ x: seg.x0, y: seg.y0 }, { x: seg.x1, y: seg.y1 }];
        chains.push(cur);
      } else {
        cur.push({ x: seg.x1, y: seg.y1 });
      }
    }

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    if (dash) ctx.setLineDash(dash);
    for (const ch of chains) {
      if (ch.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(ch[0].x, ch[0].y);
      for (let i = 1; i < ch.length; i++) ctx.lineTo(ch[i].x, ch[i].y);
      ctx.stroke();
    }
    ctx.restore();

    const arrowSize = 8.5;
    const arrowLw = Math.max(2, lw * 0.85);
    for (const ch of chains) {
      let totalLen = 0;
      for (let i = 1; i < ch.length; i++) totalLen += Math.hypot(ch[i].x - ch[i - 1].x, ch[i].y - ch[i - 1].y);
      if (totalLen < 18) continue;
      if (arrowStart) {
        let ref = ch[ch.length - 1];
        for (let i = 1; i < ch.length; i++) {
          if (Math.hypot(ch[i].x - ch[0].x, ch[i].y - ch[0].y) >= 8) { ref = ch[i]; break; }
        }
        drawChevronArrow(ctx, ch[0].x, ch[0].y, Math.atan2(ch[0].y - ref.y, ch[0].x - ref.x), color, arrowSize, arrowLw);
      }
      if (arrowEnd) {
        const last = ch[ch.length - 1];
        let ref = ch[0];
        for (let i = ch.length - 2; i >= 0; i--) {
          if (Math.hypot(last.x - ch[i].x, last.y - ch[i].y) >= 8) { ref = ch[i]; break; }
        }
        drawChevronArrow(ctx, last.x, last.y, Math.atan2(last.y - ref.y, last.x - ref.x), color, arrowSize, arrowLw);
      }
    }
  }

  function drawCurveRange(ctx, W, H, map, fn, domMin, domMax, color, lw, dash, arrowStart, arrowEnd) {
    const xStart = Number.isFinite(domMin) ? domMin : map.x2w(0) - 0.5;
    const xEnd = Number.isFinite(domMax) ? domMax : map.x2w(W) + 0.5;
    if (xEnd <= xStart) return;
    const pts = [];
    for (let i = 0; i <= 360; i++) {
      const x = xStart + (i / 360) * (xEnd - xStart);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) >= 1e6) { pts.push(null); continue; }
      pts.push({ x: map.w2x(x), y: map.w2y(y) });
    }
    drawClippedPolylineWithArrows(ctx, pts, W, H, color, lw, dash, arrowStart, arrowEnd);
  }

  function drawSmartDotLabels(ctx, W, H, map, items, surfaceCol) {
    const screenPts = items
      .map(it => ({ ...it, px: map.w2x(it.wx), py: map.w2y(it.wy) }))
      .filter(p => p.px >= -10 && p.px <= W + 10 && p.py >= -10 && p.py <= H + 10);

    screenPts.forEach(p => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(p.px, p.py, p.ring ? 9 : 5.5, 0, Math.PI * 2);
      if (p.ring) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.6;
        ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.strokeStyle = surfaceCol;
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    });

    const placed = [];
    const radii = [24, 38, 54, 70, 88, 108];
    const angOffsets = [0, 0.5, -0.5, 1.0, -1.0, 1.5, -1.5, 2.0, -2.0, 2.5, -2.5, Math.PI];
    const bh = 20;

    ctx.save();
    ctx.font = "800 12px 'Segoe UI', system-ui, sans-serif";
    screenPts.forEach(p => {
      if (!p.label) return;
      const tw = ctx.measureText(p.label).width + 10;
      const prefAng = Number.isFinite(p.prefAng) ? p.prefAng : -Math.PI / 4;
      let chosen = null;
      let bestScore = Infinity;
      let foundZero = false;

      for (const r of radii) {
        for (const off of angOffsets) {
          const ang = prefAng + off;
          const bx = Math.max(8, Math.min(W - tw - 8, p.px + Math.cos(ang) * r - tw / 2));
          const by = Math.max(8, Math.min(H - bh - 8, p.py + Math.sin(ang) * r - bh / 2));

          let overlap = 0;
          for (const b of placed) {
            const ox = Math.max(0, Math.min(bx + tw + 6, b.x + b.w) - Math.max(bx - 6, b.x));
            const oy = Math.max(0, Math.min(by + bh + 6, b.y + b.h) - Math.max(by - 6, b.y));
            overlap += ox * oy;
          }
          for (const d of screenPts) {
            if (d.px >= bx - 9 && d.px <= bx + tw + 9 && d.py >= by - 9 && d.py <= by + bh + 9) {
              overlap += 400;
            }
          }
          if (overlap === 0) {
            chosen = { x: bx, y: by, w: tw, h: bh };
            foundZero = true;
            break;
          }
          const score = overlap + r * 0.25;
          if (score < bestScore) {
            bestScore = score;
            chosen = { x: bx, y: by, w: tw, h: bh };
          }
        }
        if (foundZero) break;
      }
      if (!chosen) return;
      placed.push(chosen);

      const nx = Math.max(chosen.x, Math.min(p.px, chosen.x + chosen.w));
      const ny = Math.max(chosen.y, Math.min(p.py, chosen.y + chosen.h));
      if (Math.hypot(nx - p.px, ny - p.py) > 8) {
        ctx.save();
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(nx, ny); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  // ── Üst Çubuk & Sekme Güncelleme ───────────────────────────────
  function updateTopUI() {
    const doneCount = Object.keys(st.solved).length;
    const pct = Math.round((doneCount / MISSIONS.length) * 100);
    document.getElementById("progressRing").style.setProperty("--pct", `${pct}%`);
    document.getElementById("progressText").textContent = `${doneCount} / ${MISSIONS.length}`;

    const curG = groupOf(st.idx);
    document.querySelectorAll(".stage-tab").forEach((btn, gi) => {
      btn.classList.toggle("active", gi === curG);
      const allDone = GROUPS[gi].every(mi => !!st.solved[MISSIONS[mi].id]);
      btn.classList.toggle("done", allDone);
      if (gi === curG) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });

    const prevBtn = document.getElementById("btnPrevMission");
    const nextBtn = document.getElementById("btnNextMission");
    prevBtn.disabled = st.idx === 0;
    prevBtn.style.opacity = st.idx === 0 ? "0.5" : "1";
    nextBtn.hidden = st.idx === MISSIONS.length - 1;
  }

  // ── Sol Sahne (Her Göreve Özel Etkileşimli Araç) ───────────────
  function renderWork() {
    const m = MISSIONS[st.idx];
    const panel = document.getElementById("workPanel");
    const solved = !!st.solved[m.id];

    if (m.mode === "machine") {
      const xv = TBL.x[st.tblCol];
      const fx = TBL.f[st.tblCol];
      const gx = TBL.g[st.tblCol];
      const head = `<th class="row-hdr">x</th>` + TBL.x.map((v, i) =>
        `<th class="${i === st.tblCol ? "col-hl" : ""}"><button type="button" class="col-pick-btn${i === st.tblCol ? " active" : ""}" data-col="${i}" aria-pressed="${i === st.tblCol}">${v}</button></th>`
      ).join("");
      const row = (lbl, arr, cls) =>
        `<tr><th class="row-hdr ${cls}">${lbl}</th>` + arr.map((v, i) =>
          `<td class="click-cell${i === st.tblCol ? " col-hl" : ""}" data-col="${i}">${v}</td>`
        ).join("") + `</tr>`;

      const fgShow = solved ? `6` : `?`;
      const gfShow = solved ? `1` : `?`;
      const fgIn = solved ? `2` : xv;
      const fgMid = solved ? `5` : gx;
      const gfIn = solved ? `3` : xv;
      const gfMid = solved ? `5` : fx;

      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Etkileşimli Tablo ve Fonksiyon Makinesi</h3>
          <span class="formula-chip">x = ${xv} seçili</span>
        </div>
        <table class="val-table" aria-label="f ve g değer tablosu">
          <thead><tr>${head}</tr></thead>
          <tbody>${row("f(x)", TBL.f, "fn-exp")}${row("g(x)", TBL.g, "fn-inv")}</tbody>
        </table>
        <div class="machine-wrap" aria-live="polite">
          <div class="machine-row${solved ? " ok" : ""}">
            <span class="m-label exp">f ∘ g</span>
            <div class="m-flow">
              <span class="m-node">${fgIn}</span>
              <span class="m-arrow">→</span>
              <span class="m-fn g-box">g</span>
              <span class="m-arrow">→</span>
              <span class="m-node">${fgMid}</span>
              <span class="m-arrow">→</span>
              <span class="m-fn f-box">f</span>
              <span class="m-arrow">→</span>
              <span class="m-out${solved ? " solved" : ""}">${fgShow}</span>
            </div>
          </div>
          <div class="machine-row${solved ? " ok" : ""}">
            <span class="m-label inv">g ∘ f</span>
            <div class="m-flow">
              <span class="m-node">${gfIn}</span>
              <span class="m-arrow">→</span>
              <span class="m-fn f-box">f</span>
              <span class="m-arrow">→</span>
              <span class="m-node">${gfMid}</span>
              <span class="m-arrow">→</span>
              <span class="m-fn g-box">g</span>
              <span class="m-arrow">→</span>
              <span class="m-out${solved ? " solved" : ""}">${gfShow}</span>
            </div>
          </div>
        </div>
        <div class="status-banner info">${solved ? "✓ Tablodaki her iki bileşke zinciri de başarıyla tamamlandı." : `İlk adım makinede gösterildi: <strong>g(${xv}) = ${gx}</strong> ve <strong>f(${xv}) = ${fx}</strong>. Son çıktıyı tablodan okuyunuz.`}</div>
      `;
      panel.querySelectorAll("[data-col]").forEach(el => {
        el.onclick = () => {
          clkSfx();
          const c = Number(el.dataset.col);
          st.tblCol = c;
          st.seenCols.add(c);
          renderWork();
          updateGuideUI();
        };
      });
      return;
    }

    if (m.mode === "domain") {
      const legGf = solved ? `(g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5` : "(g ∘ f)(x) (kontrol sonrası)";
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Tanım Kümesi Sınır Grafiği</h3>
          <span class="formula-chip">g sınırı: y ≤ 4</span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line exp"></span><span>f(x) = ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")}</span></span>
            <span class="leg-item"><span class="leg-line inv"></span><span>${legGf}</span></span>
            <span class="leg-item"><span class="leg-line sym"></span><span>y = 4</span></span>
          </div>
          <div class="canvas-wrap"><canvas id="activeCanvas" aria-label="Tanım kümesi ve sınır sınama grafiği"></canvas></div>
        </div>
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="domRange">Sınır Sürgüsü (x)</label>
            <input type="range" id="domRange" class="range-input" min="0" max="24" step="1" value="${st.domTestX}">
            <span class="val-pill" id="domVal">${fmtNum(st.domTestX)}</span>
          </div>
          <div id="domBanner" class="status-banner ok" aria-live="polite"></div>
        </div>
      `;
      updateDomProbe();
      document.getElementById("domRange").oninput = e => {
        st.domTestX = Number(e.target.value);
        if (st.domTestX < 5) st.domSeenLow = true;
        if (st.domTestX > 21) st.domSeenHigh = true;
        updateDomProbe();
        drawActiveCanvas();
        updateGuideUI();
      };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "move") {
      const c = 2 * st.moveM + st.moveN;
      const cSign = c === 0 ? "" : (c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`);
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Hedef Bileşke Grafiği</h3>
          <span class="formula-chip" id="moveFormula">(f ∘ g)(x) = 2x${cSign}</span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line exp"></span><span>(f ∘ g)(x) = 2(x + m) + n</span></span>
            <span class="leg-item"><span class="leg-line range"></span><span>Hedef: A(0, 5), B(1, 7)</span></span>
          </div>
          <div class="canvas-wrap"><canvas id="activeCanvas" aria-label="Hedef bileşke doğrusunu oluşturma grafiği"></canvas></div>
        </div>
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="slM">m · g(x) = x + m</label>
            <input type="range" id="slM" class="range-input" min="-3" max="3" step="1" value="${st.moveM}">
            <span class="val-pill" id="valM">${fmtNum(st.moveM)}</span>
          </div>
          <div class="slider-row">
            <label for="slN">n · f(x) = 2x + n</label>
            <input type="range" id="slN" class="range-input" min="-3" max="3" step="1" value="${st.moveN}">
            <span class="val-pill" id="valN">${fmtNum(st.moveN)}</span>
          </div>
          <div id="moveBanner" class="status-banner info" aria-live="polite"></div>
        </div>
      `;
      updateMoveReadout();
      document.getElementById("slM").oninput = e => { st.moveM = Number(e.target.value); updateMoveReadout(); drawActiveCanvas(); updateGuideUI(); };
      document.getElementById("slN").oninput = e => { st.moveN = Number(e.target.value); updateMoveReadout(); drawActiveCanvas(); updateGuideUI(); };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "predict") {
      const showComp = st.predRevealed || solved;
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Tahmin ve Sınama Grafiği</h3>
          <span class="formula-chip">f(x) = x − 3</span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line range"></span><span>g(x) = (x + 1)<sup>2</sup> − 1</span></span>
            ${showComp ? `<span class="leg-item"><span class="leg-line exp"></span><span>(f ∘ g)(x)</span></span><span class="leg-item"><span class="leg-line inv"></span><span>(g ∘ f)(x)</span></span>` : ""}
          </div>
          <div class="canvas-wrap"><canvas id="activeCanvas" aria-label="Tahmin ve sınama parabol grafiği"></canvas></div>
        </div>
        <div class="status-banner ${showComp ? "ok" : "info"}">${showComp ? "Mavi eğri (f ∘ g)(x) = (x + 1)<sup>2</sup> − 4 (3 birim aşağı), turuncu eğri ise (g ∘ f)(x) = (x − 2)<sup>2</sup> − 1 (3 birim sağa) grafiğidir." : "Şu anda yalnız <strong>g(x)</strong> grafiğini görüyorsunuz. Görev alanından tahmininizi seçip <strong>Grafikte Sına</strong> butonuna tıklayınız."}</div>
      `;
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "trial") {
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Artanlık-Azalanlık Deneme Tahtası</h3>
          <span class="formula-chip" id="trialFormula"></span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line exp"></span><span>(g ∘ f)(x) = (a · b)x + b − 1</span></span>
          </div>
          <div class="canvas-wrap"><canvas id="activeCanvas" aria-label="Artanlık ve azalanlık deneme grafiği"></canvas></div>
        </div>
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="slA">a · f(x) = a · x + 1</label>
            <input type="range" id="slA" class="range-input" min="0" max="3" step="1" value="${AB_VALS.indexOf(st.trialA)}">
            <span class="val-pill" id="valA">${fmtNum(st.trialA)}</span>
          </div>
          <div class="slider-row">
            <label for="slB">b · g(x) = b · x − 1</label>
            <input type="range" id="slB" class="range-input" min="0" max="3" step="1" value="${AB_VALS.indexOf(st.trialB)}">
            <span class="val-pill" id="valB">${fmtNum(st.trialB)}</span>
          </div>
          <div class="badge-row" id="trialBadges"></div>
          <div class="footer-group">
            <button type="button" class="btn-secondary" id="btnSaveTrial">Örneği Kaydet (${Math.min(2, st.trialSaved.length)}/2)</button>
          </div>
          <div class="record-list" id="trialRecords"></div>
        </div>
        <details class="props-details">
          <summary>Nitel Özellikler Özeti</summary>
          <dl class="props-dl" id="trialProps"></dl>
        </details>
      `;
      updateTrialUI();
      document.getElementById("slA").oninput = e => { st.trialA = AB_VALS[Number(e.target.value)]; updateTrialUI(); drawActiveCanvas(); updateGuideUI(); };
      document.getElementById("slB").oninput = e => { st.trialB = AB_VALS[Number(e.target.value)]; updateTrialUI(); drawActiveCanvas(); updateGuideUI(); };
      document.getElementById("btnSaveTrial").onclick = () => {
        clkSfx();
        const key = `${st.trialA > 0 ? "+" : "-"}${st.trialB > 0 ? "+" : "-"}`;
        if (!st.trialSaved.some(s => s.key === key)) {
          st.trialSaved.push({
            key,
            txt: `f ${st.trialA > 0 ? "artan" : "azalan"}, g ${st.trialB > 0 ? "artan" : "azalan"} → g ∘ f ${st.trialA * st.trialB > 0 ? "artan" : "azalan"} (a = ${fmtNum(st.trialA)}, b = ${fmtNum(st.trialB)})`
          });
        }
        updateTrialUI();
        updateGuideUI();
      };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "counter") {
      const legFg = solved ? "(f ∘ g)(x)" : "(f ∘ g)(x) (kontrol sonrası)";
      const legGf = solved ? "(g ∘ f)(x)" : "(g ∘ f)(x) (kontrol sonrası)";
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Karşı Örnek Grafiği</h3>
          <span class="formula-chip">x<sub>0</sub> = ${fmtNum(st.counterX)}</span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line exp"></span><span>${legFg}</span></span>
            <span class="leg-item"><span class="leg-line inv"></span><span>${legGf}</span></span>
          </div>
          <div class="canvas-wrap draggable"><canvas id="activeCanvas" aria-label="Karşı örnek oluşturma grafiği"></canvas></div>
        </div>
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="slCounter">Giriş Değeri (x<sub>0</sub>)</label>
            <input type="range" id="slCounter" class="range-input" min="-3" max="3" step="1" value="${st.counterX}">
            <span class="val-pill" id="valCounter">${fmtNum(st.counterX)}</span>
          </div>
          <div id="counterBanner" class="status-banner info" aria-live="polite"></div>
        </div>
      `;
      updateCounterUI();
      document.getElementById("slCounter").oninput = e => {
        st.counterX = Number(e.target.value);
        updateCounterUI();
        drawActiveCanvas();
        updateGuideUI();
      };
      const cnv = document.getElementById("activeCanvas");
      const moveCounter = e => {
        if (!counterMap) return;
        const rect = cnv.getBoundingClientRect();
        const nx = Math.max(-3, Math.min(3, Math.round(counterMap.x2w(e.clientX - rect.left))));
        if (nx !== st.counterX) {
          st.counterX = nx;
          document.getElementById("slCounter").value = String(nx);
          updateCounterUI();
          drawActiveCanvas();
          updateGuideUI();
        }
      };
      cnv.addEventListener("pointerdown", e => { counterDrag = true; try { cnv.setPointerCapture(e.pointerId); } catch (_) { } moveCounter(e); });
      cnv.addEventListener("pointermove", e => { if (counterDrag) moveCounter(e); });
      const endC = () => { counterDrag = false; };
      cnv.addEventListener("pointerup", endC);
      cnv.addEventListener("pointercancel", endC);
      cnv.addEventListener("lostpointercapture", endC);
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "proof") {
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Azalan → Azalan İspat Örneği</h3>
          <span class="formula-chip">(g ∘ f)(x) = 2x + 1</span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line exp"></span><span>(g ∘ f)(x) = 2x + 1</span></span>
            <span class="leg-item"><span class="leg-line range"></span><span>f(x) = −2x + 2, g(x) = −x + 3</span></span>
          </div>
          <div class="canvas-wrap"><canvas id="activeCanvas" aria-label="İki azalan fonksiyonun bileşkesinin artan grafiği"></canvas></div>
        </div>
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="slProofX2">x<sub>2</sub> Değeri (x<sub>1</sub> = −1)</label>
            <input type="range" id="slProofX2" class="range-input" min="0" max="3" step="1" value="${st.proofX2}">
            <span class="val-pill" id="valProofX2">${fmtNum(st.proofX2)}</span>
          </div>
          <div id="proofChain" class="ineq-chain" aria-live="polite"></div>
        </div>
      `;
      updateProofUI();
      document.getElementById("slProofX2").oninput = e => {
        st.proofX2 = Number(e.target.value);
        st.proofMoved = true;
        updateProofUI();
        drawActiveCanvas();
        updateGuideUI();
      };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "context") {
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">İndirim ve Kupon Karşılaştırması</h3>
          <span class="formula-chip">Fark: 40 TL</span>
        </div>
        <div class="graph-card">
          <div class="graph-legend">
            <span class="leg-item"><span class="leg-line range"></span><span>Önce %20: g ∘ f</span></span>
            <span class="leg-item"><span class="leg-line inv"></span><span>Önce 200 TL: f ∘ g</span></span>
          </div>
          <div class="canvas-wrap"><canvas id="activeCanvas" aria-label="İndirim ve kupon sırası ödeme grafiği"></canvas></div>
        </div>
        <div class="ctrl-box">
          <div class="slider-row">
            <label for="slPrice">Etiket Fiyatı (TL)</label>
            <input type="range" id="slPrice" class="range-input" min="400" max="1600" step="200" value="${st.priceX}">
            <span class="val-pill" id="valPrice">${st.priceX} TL</span>
          </div>
          <div class="price-cards" id="priceCards"></div>
        </div>
      `;
      updatePriceUI();
      document.getElementById("slPrice").oninput = e => {
        st.priceX = Number(e.target.value);
        st.seenPrices.add(st.priceX);
        updatePriceUI();
        drawActiveCanvas();
        updateGuideUI();
      };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "method") {
      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Doğrulama Yöntemleri</h3>
        </div>
        <div class="method-cards">
          <div class="method-card accent-blue">
            <span class="info-badge" aria-hidden="true">1</span>
            <div>
              <strong>Sayısal / Tablo Sınaması</strong>
              <span>Seçilen belirli giriş değerleri için hızlı kontrol ve karşı örnek üretmek amacıyla kullanılır.</span>
            </div>
          </div>
          <div class="method-card accent-violet">
            <span class="info-badge" aria-hidden="true">2</span>
            <div>
              <strong>Grafik İnceleme</strong>
              <span>Görünür aralıktaki eğri davranışını, ötelemeleri ve iki fonksiyonun farklı olduğu noktaları görmeyi kolaylaştırır.</span>
            </div>
          </div>
          <div class="method-card accent-teal">
            <span class="info-badge" aria-hidden="true">3</span>
            <div>
              <strong>Cebirsel İspat</strong>
              <span>x<sub>1</sub>, x<sub>2</sub> gibi genel değişkenlerle tüm tanım kümesi üzerinde kesin doğrulama yapmayı sağlar.</span>
            </div>
          </div>
        </div>
      `;
    }
  }

  // ── Yardımcı Canlı Güncelleyiciler ─────────────────────────────
  function updateDomProbe() {
    const x = st.domTestX;
    document.getElementById("domVal").textContent = fmtNum(x);
    const b = document.getElementById("domBanner");
    if (x < 5) {
      b.className = "status-banner err";
      b.innerHTML = `<strong>x = ${fmtNum(x)}</strong> için karekökün içi negatiftir; f(${fmtNum(x)}) tanımsızdır.`;
    } else {
      const fx = Math.sqrt(x - 5);
      if (fx <= 4 + 1e-9) {
        b.className = "status-banner ok";
        b.innerHTML = `✓ <strong>x = ${fmtNum(x)}</strong> → f(${fmtNum(x)}) = ${fmtNum(fx)} ≤ 4 ⇒ <strong>(g ∘ f)(${fmtNum(x)}) = ${fmtNum(3 * fx + 5)}</strong> tanımlıdır.`;
      } else {
        b.className = "status-banner warn";
        b.innerHTML = `<strong>x = ${fmtNum(x)}</strong> → f(${fmtNum(x)}) = ${fmtNum(fx)} &gt; 4 olduğundan çıktı g fonksiyonunun tanım kümesi dışındadır.`;
      }
    }
  }

  function updateMoveReadout() {
    const c = 2 * st.moveM + st.moveN;
    const cSign = c === 0 ? "" : (c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`);
    document.getElementById("valM").textContent = fmtNum(st.moveM);
    document.getElementById("valN").textContent = fmtNum(st.moveN);
    document.getElementById("moveFormula").textContent = `(f ∘ g)(x) = 2x${cSign}`;
    const b = document.getElementById("moveBanner");
    const ok = st.moveN === 1 && st.moveM === 2;
    b.className = `status-banner ${ok ? "ok" : "info"}`;
    b.innerHTML = `f(0) = <strong>${fmtNum(st.moveN)}</strong> · (f ∘ g)(0) = <strong>${fmtNum(c)}</strong> · (f ∘ g)(1) = <strong>${fmtNum(2 + c)}</strong>`;
  }

  function updateTrialUI() {
    const a = st.trialA, b = st.trialB;
    const slope = a * b;
    const cst = b - 1;
    const cSign = cst === 0 ? "" : (cst > 0 ? ` + ${cst}` : ` − ${Math.abs(cst)}`);
    document.getElementById("valA").textContent = fmtNum(a);
    document.getElementById("valB").textContent = fmtNum(b);
    document.getElementById("trialFormula").textContent = `(g ∘ f)(x) = ${fmtNum(slope)}x${cSign}`;
    document.getElementById("trialBadges").innerHTML = `
      <span class="dir-badge ${a > 0 ? "up" : "down"}">f: ${a > 0 ? "Artan" : "Azalan"}</span>
      <span class="dir-badge ${b > 0 ? "up" : "down"}">g: ${b > 0 ? "Artan" : "Azalan"}</span>
      <span class="dir-badge ${slope > 0 ? "up" : "down"}">g ∘ f: ${slope > 0 ? "Artan" : "Azalan"}</span>
    `;
    const btn = document.getElementById("btnSaveTrial");
    if (btn) btn.textContent = `Örneği Kaydet (${Math.min(2, st.trialSaved.length)}/2)`;
    const recs = document.getElementById("trialRecords");
    if (recs) {
      recs.innerHTML = st.trialSaved.length
        ? st.trialSaved.map(s => `<div class="record-chip">${s.txt}</div>`).join("")
        : `<span>En az iki farklı yön bileşimini kaydediniz.</span>`;
    }
    const props = document.getElementById("trialProps");
    if (props) {
      props.innerHTML = `
        <div><dt>Tanım / Değer</dt><dd>ℝ → ℝ</dd></div>
        <div><dt>Eğim (a · b)</dt><dd>${fmtNum(slope)}</dd></div>
        <div><dt>Bire birlik</dt><dd>Bire bir ve örten</dd></div>
        <div><dt>Yön</dt><dd>${slope > 0 ? "Artan" : "Azalan"}</dd></div>
      `;
    }
  }

  function updateCounterUI() {
    const x = st.counterX;
    const fg = (x + 1) * (x + 1) - 4;
    const gf = (x - 2) * (x - 2) - 1;
    document.getElementById("valCounter").textContent = fmtNum(x);
    const chip = document.querySelector("#workPanel .formula-chip");
    if (chip) chip.innerHTML = `x<sub>0</sub> = ${fmtNum(x)}`;
    const b = document.getElementById("counterBanner");
    if (x === 1) {
      b.className = "status-banner info";
      b.innerHTML = `<strong>x<sub>0</sub> = 1</strong> için (f ∘ g)(1) = 0 ve (g ∘ f)(1) = 0 eşittir. Karşı örnek için farklı bir <strong>x<sub>0</sub></strong> seçiniz.`;
    } else {
      b.className = "status-banner ok";
      b.innerHTML = `✓ Karşı örnek hazır: <strong>(f ∘ g)(${fmtNum(x)}) = ${fmtNum(fg)}</strong> iken <strong>(g ∘ f)(${fmtNum(x)}) = ${fmtNum(gf)}</strong> olur.`;
    }
  }

  function updateProofUI() {
    const x1 = -1, x2 = st.proofX2;
    const f1 = -2 * x1 + 2, f2 = -2 * x2 + 2;
    const g1 = -f1 + 3, g2 = -f2 + 3;
    document.getElementById("valProofX2").textContent = fmtNum(x2);
    document.getElementById("proofChain").innerHTML =
      `${fmtNum(x1)} &lt; ${fmtNum(x2)} &nbsp;⇒&nbsp; f(${fmtNum(x1)}) = ${fmtNum(f1)} &gt; f(${fmtNum(x2)}) = ${fmtNum(f2)} &nbsp;⇒&nbsp; (g ∘ f)(${fmtNum(x1)}) = ${fmtNum(g1)} &lt; (g ∘ f)(${fmtNum(x2)}) = ${fmtNum(g2)}`;
  }

  function updatePriceUI() {
    const x = st.priceX;
    const gf = Math.round(0.8 * x - 200);
    const fg = Math.round(0.8 * (x - 200));
    document.getElementById("valPrice").textContent = `${x} TL`;
    document.getElementById("priceCards").innerHTML = `
      <div class="price-card teal"><span class="price-lbl">Önce %20 (g ∘ f)</span><span class="price-val">${gf} TL</span></div>
      <div class="price-card amber"><span class="price-lbl">Önce 200 TL (f ∘ g)</span><span class="price-val">${fg} TL</span></div>
      <div class="price-card blue"><span class="price-lbl">Fark (Sınanan: ${st.seenPrices.size})</span><span class="price-val">${fg - gf} TL</span></div>
    `;
  }

  // ── Canvas Çizicileri ──────────────────────────────────────────
  function drawActiveCanvas() {
    const m = MISSIONS[st.idx];
    const res = setupCanvas("activeCanvas");
    if (!res) return;
    const { ctx, W, H } = res;
    const col = getThemeColors();
    const solved = !!st.solved[m.id];

    if (m.mode === "domain") {
      const map = makeMapper(W, H, -1.5, 24.5, -2.5, 20.5, false);
      drawCoordBase(ctx, W, H, map, col, 3, 3);
      if (solved) {
        const x5 = map.w2x(5), x21 = map.w2x(21);
        ctx.save();
        ctx.fillStyle = col.domBand;
        ctx.fillRect(x5, 8, x21 - x5, H - 16);
        ctx.strokeStyle = col.range;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(x5, 8); ctx.lineTo(x5, H - 8);
        ctx.moveTo(x21, 8); ctx.lineTo(x21, H - 8);
        ctx.stroke();
        ctx.restore();
      }
      const y4 = map.w2y(4);
      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(8, y4); ctx.lineTo(W - 8, y4); ctx.stroke();
      ctx.restore();

      const tx = map.w2x(st.domTestX);
      ctx.save();
      ctx.strokeStyle = st.domTestX < 5 || st.domTestX > 21 ? col.err : col.range;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(tx, 8); ctx.lineTo(tx, H - 8); ctx.stroke();
      ctx.restore();

      drawCurveRange(ctx, W, H, map, x => (x >= 5 ? Math.sqrt(x - 5) : NaN), 5, null, col.exp, 3, null, false, true);
      const dots = [{ wx: 5, wy: 0, color: col.exp, label: fmtPair("", 5, 0), prefAng: 2.35 }];
      if (st.domTestX >= 5) {
        const fy = Math.sqrt(st.domTestX - 5);
        const ok = fy <= 4 + 1e-9;
        dots.push({ wx: st.domTestX, wy: fy, color: ok ? col.range : col.err, label: fmtPair("f", st.domTestX, fy), prefAng: ok ? -Math.PI * 0.65 : Math.PI * 0.65 });
      }
      if (solved) {
        drawCurveRange(ctx, W, H, map, x => 3 * Math.sqrt(x - 5) + 5, 5, 21, col.inv, 3.2, null, false, false);
        dots.push(
          { wx: 5, wy: 5, color: col.inv, label: fmtPair("", 5, 5), prefAng: -2.4 },
          { wx: 21, wy: 17, color: col.inv, label: fmtPair("", 21, 17), prefAng: 2.7 }
        );
      }
      drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
      return;
    }

    if (m.mode === "move") {
      const map = makeMapper(W, H, -4.5, 4.5, -3.5, 9.5, false);
      drawCoordBase(ctx, W, H, map, col, 1, 2);
      const c = 2 * st.moveM + st.moveN;
      drawCurveRange(ctx, W, H, map, x => 2 * x + c, null, null, col.exp, 3, null, true, true);
      drawSmartDotLabels(ctx, W, H, map, [
        { wx: 0, wy: 5, color: col.range, label: "A(0, 5)", ring: true, prefAng: 2.6 },
        { wx: 1, wy: 7, color: col.range, label: "B(1, 7)", ring: true, prefAng: -0.5 }
      ], col.surface);
      return;
    }

    if (m.mode === "predict") {
      const map = makeMapper(W, H, -4.8, 5.8, -5.2, 8.6, true);
      drawCoordBase(ctx, W, H, map, col, 1, 1);
      drawCurveRange(ctx, W, H, map, x => (x + 1) * (x + 1) - 1, null, null, col.range, 3, null, true, true);
      const dots = [{ wx: -1, wy: -1, color: col.range, label: fmtPair("T", -1, -1), prefAng: -2.2 }];
      if (st.predRevealed || solved) {
        drawCurveRange(ctx, W, H, map, x => (x + 1) * (x + 1) - 4, null, null, col.exp, 3, null, true, true);
        drawCurveRange(ctx, W, H, map, x => (x - 2) * (x - 2) - 1, null, null, col.inv, 2.6, [6, 4], true, true);
        dots.push(
          { wx: -1, wy: -4, color: col.exp, label: fmtPair("", -1, -4), prefAng: 1.5 },
          { wx: 2, wy: -1, color: col.inv, label: fmtPair("", 2, -1), prefAng: 0.9 }
        );
      }
      drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
      return;
    }

    if (m.mode === "trial") {
      const map = makeMapper(W, H, -4.5, 4.5, -6.5, 6.5, true);
      drawCoordBase(ctx, W, H, map, col, 1, 2);
      const s = st.trialA * st.trialB;
      const cst = st.trialB - 1;
      drawCurveRange(ctx, W, H, map, x => s * x + cst, null, null, col.exp, 3.2, null, true, true);
      drawSmartDotLabels(ctx, W, H, map, [
        { wx: 0, wy: cst, color: col.range, label: fmtPair("", 0, cst), prefAng: -0.4 }
      ], col.surface);
      return;
    }

    if (m.mode === "counter") {
      const map = makeMapper(W, H, -4.5, 5.5, -5.0, 9.2, true);
      counterMap = map;
      drawCoordBase(ctx, W, H, map, col, 1, 2);
      const px = map.w2x(st.counterX);
      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke();
      ctx.restore();
      if (solved) {
        drawCurveRange(ctx, W, H, map, x => (x + 1) * (x + 1) - 4, null, null, col.exp, 2.8, null, true, true);
        drawCurveRange(ctx, W, H, map, x => (x - 2) * (x - 2) - 1, null, null, col.inv, 2.8, null, true, true);
      }
      const fg = (st.counterX + 1) * (st.counterX + 1) - 4;
      const gf = (st.counterX - 2) * (st.counterX - 2) - 1;
      const dots = st.counterX === 1
        ? [{ wx: 1, wy: 0, color: col.range, label: "P = Q(1, 0)", prefAng: -Math.PI / 4 }]
        : [
            { wx: 1, wy: 0, color: col.range, label: "(1, 0)", prefAng: -Math.PI / 2 },
            { wx: st.counterX, wy: fg, color: col.exp, label: fmtPair("P", st.counterX, fg), prefAng: fg >= gf ? -Math.PI * 0.65 : Math.PI * 0.65 },
            { wx: st.counterX, wy: gf, color: col.inv, label: fmtPair("Q", st.counterX, gf), prefAng: gf > fg ? -Math.PI * 0.35 : Math.PI * 0.35 }
          ];
      drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
      return;
    }

    if (m.mode === "proof") {
      const map = makeMapper(W, H, -3.5, 4.5, -3.5, 8.5, false);
      drawCoordBase(ctx, W, H, map, col, 1, 2);
      drawCurveRange(ctx, W, H, map, x => 2 * x + 1, null, null, col.exp, 3, null, true, true);
      const y1 = 2 * (-1) + 1;
      const y2 = 2 * st.proofX2 + 1;
      drawSmartDotLabels(ctx, W, H, map, [
        { wx: -1, wy: y1, color: col.range, label: fmtPair("P₁", -1, y1), prefAng: 2.3 },
        { wx: st.proofX2, wy: y2, color: col.inv, label: fmtPair("P₂", st.proofX2, y2), prefAng: -0.6 }
      ], col.surface);
      return;
    }

    if (m.mode === "context") {
      const map = makeMapper(W, H, -80, 1750, -80, 1250, false);
      drawCoordBase(ctx, W, H, map, col, 400, 300, "x (TL)", "y (TL)");
      drawCurveRange(ctx, W, H, map, x => 0.8 * x - 200, 250, null, col.range, 3, null, false, true);
      drawCurveRange(ctx, W, H, map, x => 0.8 * x - 160, 200, null, col.inv, 3, null, false, true);
      const px = map.w2x(st.priceX);
      ctx.save();
      ctx.strokeStyle = col.sym;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke();
      ctx.restore();
      const yGf = 0.8 * st.priceX - 200;
      const yFg = 0.8 * st.priceX - 160;
      drawSmartDotLabels(ctx, W, H, map, [
        { wx: st.priceX, wy: yGf, color: col.range, label: `${Math.round(yGf)} TL`, prefAng: 0.7 },
        { wx: st.priceX, wy: yFg, color: col.inv, label: `${Math.round(yFg)} TL`, prefAng: -2.4 }
      ], col.surface);
    }
  }

  // ── Kanca Soru ve Canlı Kılavuz Modülü ─────────────────────────
  function updateGuideUI() {
    const host = document.getElementById("guideModule");
    if (!host) return;
    const m = MISSIONS[st.idx];
    const solved = !!st.solved[m.id];
    const steps = m.guideSteps ? m.guideSteps(st, solved) : [];
    let firstUndone = steps.findIndex(s => !s.done);
    if (solved) firstUndone = -1;

    host.className = `guide-module${solved ? " all-done" : ""}`;
    const isLast = st.idx === MISSIONS.length - 1;
    const nextBtnHtml = solved
      ? `<button type="button" class="btn-primary guide-next-btn" id="btnGuideNext">${isLast ? "Etkinliği Tamamla ✓" : "Sonraki Göreve Geç →"}</button>`
      : "";

    const stepsHtml = steps.map((step, i) => {
      const cls = step.done || solved ? "done" : (i === firstUndone ? "current" : "todo");
      const badge = cls === "done" ? "✓" : String(i + 1);
      return `<div class="guide-step-pill ${cls}"><span class="guide-step-num" aria-hidden="true">${badge}</span><span>${step.text}</span></div>`;
    }).join("");

    host.innerHTML = `
      <div class="guide-head">
        <div class="guide-hook-wrap">
          <span class="guide-kicker">${solved ? "Görev Tamamlandı" : `Yönlendirici Soru · Görev ${st.idx + 1} / ${MISSIONS.length}`}</span>
          <p class="guide-hook-text">${m.hook || m.title}</p>
        </div>
        <div class="guide-actions">
          <button type="button" class="spot-toggle-btn${st.showSpotlight ? "" : " off"}" id="btnToggleSpot" aria-pressed="${st.showSpotlight}">${st.showSpotlight ? "Odak Vurgusu: Açık" : "Odak Vurgusu: Kapalı"}</button>
          ${nextBtnHtml}
        </div>
      </div>
      <div class="guide-steps" aria-live="polite">${stepsHtml}</div>
    `;

    const togBtn = document.getElementById("btnToggleSpot");
    if (togBtn) {
      togBtn.onclick = () => {
        clkSfx();
        st.showSpotlight = !st.showSpotlight;
        updateGuideUI();
      };
    }

    const nxtBtn = document.getElementById("btnGuideNext");
    if (nxtBtn) {
      nxtBtn.onclick = () => {
        if (isLast) document.getElementById("btnDone").click();
        else goToMission(st.idx + 1, true);
      };
    }

    // Canlı odak vurgusu güncelle (DOM yeniden çizmeden)
    document.querySelectorAll(".guide-spotlight").forEach(el => el.classList.remove("guide-spotlight"));
    if (st.showSpotlight && !solved && firstUndone >= 0 && steps[firstUndone].target) {
      const targetEl = document.querySelector(steps[firstUndone].target);
      if (targetEl) targetEl.classList.add("guide-spotlight");
    }
  }

  // ── Görev Kartı ────────────────────────────────────────────────
  function renderTask(focusTitle) {
    const m = MISSIONS[st.idx];
    const gi = groupOf(st.idx);
    const groupArr = GROUPS[gi];
    const stepPos = groupArr.indexOf(st.idx) + 1;
    const solved = !!st.solved[m.id];

    const dotsHtml = groupArr.map(mi =>
      `<button type="button" class="part-dot${mi === st.idx ? " current" : ""}${st.solved[MISSIONS[mi].id] ? " done" : ""}" data-jump="${mi}" title="${MISSIONS[mi].title}" aria-label="${MISSIONS[mi].title}"></button>`
    ).join("");

    const makeLeadHtml = isMob => `
      <div class="task-top-row">
        <span class="step-kicker">${GROUP_NAMES[gi]} · Görev ${stepPos} / ${groupArr.length}</span>
        <div class="part-dots" role="group" aria-label="Bölüm görevleri">${dotsHtml}</div>
      </div>
      <h2 class="task-title" ${isMob ? 'id="mobileTaskTitle"' : 'id="taskTitle"'} tabindex="-1">${m.title}</h2>
      <p class="task-prompt">${m.prompt}</p>
    `;

    let bodyHtml = "";
    if (m.fields) {
      const fVals = st.selFields[m.id] || {};
      bodyHtml = `<div class="field-stack">` + m.fields.map(f => {
        const cur = Number.isInteger(fVals[f.id]) ? fVals[f.id] : -1;
        const cls = solved ? "ok" : "";
        return `
          <div class="field-card ${cls}" id="fc_${f.id}">
            <label for="sel_${f.id}">${f.label}</label>
            <select class="field-select" id="sel_${f.id}" data-fid="${f.id}">
              <option value="-1">Seçiminizi yapınız</option>
              ${f.opts.map((opt, oi) => `<option value="${oi}"${cur === oi ? " selected" : ""}>${opt}</option>`).join("")}
            </select>
          </div>
        `;
      }).join("") + `</div>`;
    } else if (m.options) {
      const cur = st.selOpt[m.id] || null;
      bodyHtml = `<div class="q-options">` + m.options.map(o =>
        `<button type="button" class="opt-btn${cur === o.id ? (solved ? " win" : " selected") : ""}" data-opt="${o.id}">${o.label}</button>`
      ).join("") + `</div>`;
    } else if (m.mode === "move") {
      bodyHtml = `<div class="task-goal-note">Hedef: <strong>f(0) = 1</strong>, <strong>(f ∘ g)(0) = 5</strong> ve <strong>(f ∘ g)(1) = 7</strong></div>`;
    }

    const noteHtml = m.mode === "method" ? `
      <details class="props-details">
        <summary>Kendi cümlelerinizle özetleyiniz (isteğe bağlı)</summary>
        <label class="m-label" for="m8Note">Bileşke fonksiyonlarda ispat ve karşı örnek farkı nedir?</label>
        <textarea id="m8Note" class="note-area" rows="2" maxlength="400" placeholder="Kısa notunuzu buraya yazabilirsiniz...">${st.noteText}</textarea>
      </details>
    ` : "";

    const checkLbl = m.mode === "predict" && !st.predRevealed && !solved ? "Grafikte Sına" : "Kontrol Et";

    const mobileLead = document.getElementById("mobileLead");
    mobileLead.innerHTML = makeLeadHtml(true);

    const panel = document.getElementById("taskPanel");
    panel.className = `task-panel${solved ? " ok" : (st.errFlags.has(m.id) ? " err" : "")}`;
    panel.innerHTML = `
      <div class="task-lead-block">${makeLeadHtml(false)}</div>
      ${bodyHtml}
      <div class="hint-box" id="hintBox" hidden>${m.hint}</div>
      <div class="item-feedback" id="taskFb" hidden aria-live="polite"></div>
      <div class="task-actions">
        <button type="button" class="hint-btn" id="btnHint" aria-expanded="false" aria-controls="hintBox">İpucu</button>
        <div class="footer-group">
          <button type="button" class="btn-secondary" id="btnResetTask">Sıfırla</button>
          <button type="button" class="btn-primary" id="btnCheckTask">${checkLbl}</button>
        </div>
      </div>
      ${noteHtml}
    `;

    // Görev içi bağlantılar
    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.onclick = () => goToMission(Number(btn.dataset.jump), true);
    });

    panel.querySelectorAll(".field-select").forEach(sel => {
      sel.onchange = () => {
        if (!st.selFields[m.id]) st.selFields[m.id] = {};
        st.selFields[m.id][sel.dataset.fid] = Number(sel.value);
        st.errFlags.delete(m.id);
        delete st.solved[m.id];
        panel.className = "task-panel";
        const fc = document.getElementById(`fc_${sel.dataset.fid}`);
        if (fc) fc.className = "field-card";
        hideFb();
        updateTopUI();
        updateGuideUI();
      };
    });

    panel.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        clkSfx();
        st.selOpt[m.id] = btn.dataset.opt;
        st.errFlags.delete(m.id);
        delete st.solved[m.id];
        renderTask(false);
        updateTopUI();
        updateGuideUI();
      };
    });

    const noteEl = document.getElementById("m8Note");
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

    document.getElementById("btnResetTask").onclick = () => resetCurrentTask();
    document.getElementById("btnCheckTask").onclick = () => checkCurrentTask();

    if (solved) showFb("ok", m.okMsg);
    if (focusTitle) {
      const isMob = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
      const t = document.getElementById(isMob ? "mobileTaskTitle" : "taskTitle");
      if (t && t.focus) t.focus({ preventScroll: true });
    }
  }

  function showFb(cls, html) {
    const el = document.getElementById("taskFb");
    if (!el) return;
    el.hidden = false;
    el.className = `item-feedback ${cls}`;
    el.innerHTML = html;
  }

  function hideFb() {
    const el = document.getElementById("taskFb");
    if (el) { el.hidden = true; el.innerHTML = ""; }
  }

  function resetCurrentTask() {
    clkSfx();
    const m = MISSIONS[st.idx];
    delete st.solved[m.id];
    st.errFlags.delete(m.id);
    delete st.selOpt[m.id];
    delete st.selFields[m.id];
    if (m.mode === "machine") { st.tblCol = 0; st.seenCols = new Set(); }
    if (m.mode === "domain") { st.domTestX = 9; st.domSeenLow = false; st.domSeenHigh = false; }
    if (m.mode === "move") { st.moveM = 0; st.moveN = 0; }
    if (m.mode === "predict") st.predRevealed = false;
    if (m.mode === "trial") { st.trialA = 1; st.trialB = 1; st.trialSaved = []; }
    if (m.mode === "counter") st.counterX = 1;
    if (m.mode === "proof") { st.proofX2 = 2; st.proofMoved = false; }
    if (m.mode === "context") { st.priceX = 1000; st.seenPrices = new Set([1000]); }
    renderMission(false);
  }

  function checkCurrentTask() {
    const m = MISSIONS[st.idx];
    const panel = document.getElementById("taskPanel");

    const fail = (cls, msg) => {
      errSfx();
      delete st.solved[m.id];
      st.errFlags.add(m.id);
      panel.className = `task-panel ${cls === "err" ? "err" : ""}`;
      showFb(cls, msg);
      updateTopUI();
    };

    const succeed = () => {
      okSfx();
      st.solved[m.id] = true;
      st.errFlags.delete(m.id);
      renderWork();
      renderTask(false);
      updateTopUI();
      updateGuideUI();
    };

    if (m.mode === "move") {
      if (st.moveN !== 1) return fail("err", `Şu anda f(0) = ${fmtNum(st.moveN)}. f(0) = 1 olması için n sürgüsünü hareket ettiriniz.`);
      if (st.moveM !== 2) return fail("err", `f(0) = 1 doğru; ancak şu anda (f ∘ g)(0) = ${fmtNum(2 * st.moveM + st.moveN)} oluyor. Grafiği A(0, 5) noktasından geçirmek için m sürgüsünü hareket ettiriniz.`);
      return succeed();
    }

    if (m.mode === "predict") {
      const sel = st.selOpt[m.id];
      if (!sel) return fail("warn", "Lütfen önce bir tahmin seçiniz.");
      st.predRevealed = true;
      renderWork();
      if (sel !== m.ans) {
        const btn = document.getElementById("btnCheckTask");
        if (btn) btn.textContent = "Kontrol Et";
        return fail("err", m.errMap[sel] || "Grafikteki üç eğriyi karşılaştırıp yanıtınızı düzeltip yeniden deneyiniz.");
      }
      return succeed();
    }

    if (m.mode === "trial" && st.trialSaved.length < 2) {
      return fail("warn", "Genelleme yapmadan önce sürgülerle en az iki farklı yön bileşimi oluşturup “Örneği Kaydet” butonuna tıklayınız.");
    }

    if (m.mode === "counter") {
      const sel = st.selOpt[m.id];
      if (!sel) return fail("warn", "Lütfen bir gerekçe seçiniz.");
      if (st.counterX === 1) return fail("warn", "Şu anda x₀ = 1 noktasındasınız ve iki çıktı eşit. İddiayı çürütmek için sürgüyle farklı bir x₀ seçiniz.");
      if (sel !== m.ans) return fail("err", m.errMap[sel] || "Tekrar deneyiniz.");
      return succeed();
    }

    if (m.mode === "context") {
      const sel = st.selOpt[m.id];
      if (st.seenPrices.size < 2) return fail("warn", "Karar vermeden önce sürgüyle en az iki farklı etiket fiyatı deneyiniz.");
      if (!sel) return fail("warn", "Lütfen bir seçenek işaretleyiniz.");
      if (sel !== m.ans) return fail("err", m.errMap[sel] || "Tekrar deneyiniz.");
      return succeed();
    }

    if (m.fields) {
      const vals = st.selFields[m.id] || {};
      for (const f of m.fields) {
        const v = Number.isInteger(vals[f.id]) ? vals[f.id] : -1;
        const fc = document.getElementById(`fc_${f.id}`);
        if (v < 0) {
          if (fc) fc.className = "field-card err";
          return fail("warn", `Lütfen “${f.label}” alanında bir seçim yapınız.`);
        }
        if (v !== f.ans) {
          if (fc) fc.className = "field-card err";
          return fail("err", f.err);
        }
        if (fc) fc.className = "field-card ok";
      }
      return succeed();
    }

    if (m.options) {
      const sel = st.selOpt[m.id];
      if (!sel) return fail("warn", "Lütfen bir seçenek işaretleyiniz.");
      if (sel !== m.ans) return fail("err", (m.errMap && m.errMap[sel]) || "Tekrar deneyiniz.");
      return succeed();
    }
  }

  function renderMission(focusTitle) {
    updateTopUI();
    renderWork();
    renderTask(focusTitle);
    updateGuideUI();
  }

  function goToMission(nextIdx, focusTitle) {
    if (nextIdx < 0 || nextIdx >= MISSIONS.length) return;
    clkSfx();
    st.idx = nextIdx;
    renderMission(focusTitle);
  }

  // ── Üst & Alt Gezinme Bağlantıları ─────────────────────────────
  document.querySelectorAll(".stage-tab").forEach(btn => {
    btn.onclick = () => {
      const gi = Number(btn.dataset.group);
      const firstUnsolved = GROUPS[gi].find(mi => !st.solved[MISSIONS[mi].id]);
      goToMission(firstUnsolved !== undefined ? firstUnsolved : GROUPS[gi][0], true);
    };
  });

  document.getElementById("btnPrevMission").onclick = () => goToMission(st.idx - 1, true);
  document.getElementById("btnNextMission").onclick = () => goToMission(st.idx + 1, true);

  // ── Tema, Ses ve Modal Odak Tuzağı ─────────────────────────────
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const themeBtns = [document.getElementById("btnTheme"), document.getElementById("btnModalTheme")].filter(Boolean);
  let userThemeOverride = false;
  const moonIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const sunIconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><line x1="12" y1="2.5" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21.5"/><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/><line x1="2.5" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21.5" y2="12"/><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"/><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"/></svg>`;

  function applyTheme(theme, redraw) {
    st.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", st.theme);
    const isDark = st.theme === "dark";
    themeBtns.forEach(btn => {
      btn.innerHTML = isDark ? sunIconSvg : moonIconSvg;
      btn.setAttribute("aria-label", isDark ? "Gündüz moduna geç" : "Gece moduna geç");
      btn.setAttribute("aria-pressed", String(isDark));
    });
    if (redraw) drawActiveCanvas();
  }
  if (darkMql) {
    const onChange = e => { if (!userThemeOverride) applyTheme(e.matches ? "dark" : "light", true); };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onChange);
    else if (typeof darkMql.addListener === "function") darkMql.addListener(onChange);
  }
  themeBtns.forEach(btn => {
    btn.onclick = () => {
      userThemeOverride = true;
      clkSfx();
      applyTheme(st.theme === "light" ? "dark" : "light", true);
    };
  });

  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null;
  let lastTrigger = null;

  function getFocusable(modal) {
    return Array.from(modal.querySelectorAll('button:not([disabled]), [href], select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  }

  function openModal(modal, focusEl, triggerEl) {
    lastTrigger = triggerEl || null;
    activeModal = modal;
    modal.hidden = false;
    if (focusEl && focusEl.focus) focusEl.focus();
  }

  function closeModal(modal, fallbackEl) {
    modal.hidden = true;
    const target = fallbackEl || lastTrigger;
    if (activeModal === modal) { activeModal = null; lastTrigger = null; }
    if (target && target.focus) target.focus();
  }

  document.getElementById("btnHelp").onclick = () => {
    clkSfx();
    openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp"));
  };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  // Giriş Kanca Sorusu (Mağaza Kasa İkilemi)
  document.querySelectorAll(".hook-opt-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      const pick = btn.dataset.hook;
      st.hookPicked = pick;
      document.querySelectorAll(".hook-opt-btn").forEach(b => {
        b.classList.remove("picked-ok", "picked-info");
        if (b === btn) b.classList.add(pick === "gf" ? "picked-ok" : "picked-info");
      });
      const rev = document.getElementById("introHookReveal");
      if (rev) {
        rev.hidden = false;
        rev.innerHTML = pick === "gf"
          ? `Seçiminiz doğrudur. Önce %20 indirim (800 TL), ardından 200 TL kupon uygulandığında ödenecek tutar <strong>600 TL</strong> olur; ters sırada ise <strong>640 TL</strong> elde edilir (40 TL fark). Bu etkinlikte işlem sırasının sonucu nasıl etkilediğini fonksiyonların bileşkesi kavramıyla adım adım inceleyeceksiniz.`
          : `İşlem sırası değiştiğinde ödenecek tutar değişmektedir. Önce %20 indirim ardından 200 TL kupon uygulandığında <strong>600 TL</strong>, önce 200 TL kupon ardından %20 indirim uygulandığında ise <strong>640 TL</strong> elde edilir (40 TL fark). Bu etkinlikte işlem sırasının sonucu neden değiştirdiğini fonksiyonların bileşkesi kavramıyla adım adım inceleyeceksiniz.`;
      }
      const startBtn = document.getElementById("btnStart");
      if (startBtn) startBtn.focus({ preventScroll: true });
    };
  });

  const skipHookBtn = document.getElementById("btnSkipHook");
  if (skipHookBtn) {
    skipHookBtn.onclick = () => {
      clkSfx();
      st.started = true;
      closeModal(introModal, document.querySelector(".stage-tab"));
      requestAnimationFrame(drawActiveCanvas);
    };
  }

  document.getElementById("btnStart").onclick = () => {
    clkSfx();
    st.started = true;
    closeModal(introModal, document.querySelector(".stage-tab"));
    requestAnimationFrame(drawActiveCanvas);
  };

  document.getElementById("btnDone").onclick = () => {
    okSfx();
    const solved = Object.keys(st.solved).length;
    document.getElementById("doneText").textContent = solved === MISSIONS.length
      ? `${MISSIONS.length} görevin tamamını başarıyla tamamladınız. Tebrikler!`
      : `${MISSIONS.length} görevden ${solved} tanesi tamamlandı. Dilerseniz pencereyi kapatıp kalan görevleri de inceleyebilirsiniz.`;
    openModal(doneModal, document.getElementById("doneTitle"), document.getElementById("btnDone"));
    sinyalYolla();
  };
  document.getElementById("btnCloseDone").onclick = () => { clkSfx(); closeModal(doneModal); };
  doneModal.addEventListener("click", e => { if (e.target === doneModal) closeModal(doneModal); });

  document.addEventListener("keydown", e => {
    if (e.key === "Tab" && activeModal && !activeModal.hidden) {
      const f = getFocusable(activeModal);
      if (!f.length) { e.preventDefault(); return; }
      const first = f[0], last = f[f.length - 1], cur = document.activeElement;
      if (e.shiftKey) {
        if (!activeModal.contains(cur) || cur === first || (cur && cur.getAttribute("tabindex") === "-1")) { e.preventDefault(); last.focus(); }
      } else {
        if (!activeModal.contains(cur) || cur === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.key === "Escape") {
      if (!helpModal.hidden) closeModal(helpModal);
      else if (!doneModal.hidden) closeModal(doneModal);
      else if (!introModal.hidden && st.started) closeModal(introModal, document.querySelector(".stage-tab"));
    }
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => drawActiveCanvas());
    ro.observe(document.getElementById("workPanel"));
  }
  window.addEventListener("resize", () => drawActiveCanvas());

  applyTheme(darkMql && darkMql.matches ? "dark" : "light", false);
  renderMission(false);
  openModal(introModal, document.getElementById("introTitle"), null);
})();
