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

  // ── Her Ekranda Tek Soru, Tek Eylem (9 Görev · Kademeli Adımlar) ──
  const MISSIONS = [
    {
      id: "m0",
      mode: "machine",
      title: "İçten Dışa İşlem Zinciri",
      steps: [
        {
          kind: "choice",
          prompt: `<strong>(f ∘ g)(2) = f(g(2))</strong> değerini bulalım. İlk olarak hangi fonksiyon uygulanır?`,
          options: ["f fonksiyonu", "g fonksiyonu"],
          ans: 1,
          okMsg: "Doğru. Bileşke işleminde her zaman önce içteki g fonksiyonu uygulanır.",
          errMap: ["f fonksiyonu dıştadır; önce içteki g fonksiyonu uygulanır."],
          hint: "Parantez içinde 2 değerine en yakın olan fonksiyonu inceleyiniz.",
          recap: "1. Adım: Önce g fonksiyonu uygulanır."
        },
        {
          kind: "choice",
          prompt: `Tablodaki <strong>x = 2</strong> sütununa bakarak <strong>g(2)</strong> değerini seçiniz.`,
          options: ["3", "5", "6"],
          ans: 1,
          okMsg: "Doğru. g(2) = 5 olarak elde edilir ve zincire sabitlenir.",
          errMap: [
            "3 değeri f(2) çıktısıdır; g(x) satırındaki değere bakınız.",
            "",
            "6 değeri x = 3 sütunundaki g(3) çıktısıdır; x = 2 sütununa bakınız."
          ],
          hint: "Vurgulanan x = 2 sütununda g(x) satırını okuyunuz.",
          recap: "g(2) = 5"
        },
        {
          kind: "choice",
          prompt: `Elde edilen <strong>5</strong> değeri şimdi f fonksiyonuna uygulanır. Tablodaki <strong>x = 5</strong> sütunundan <strong>f(5)</strong> değerini seçiniz.`,
          options: ["2", "6", "3"],
          ans: 1,
          okMsg: "Doğru. 2 → g → 5 → f → 6 zinciriyle (f ∘ g)(2) = 6 bulunur.",
          errMap: [
            "2 değeri x = 1 sütununa aittir; x = 5 sütununa bakınız.",
            "",
            "3 değeri x = 2 veya x = 6 sütunundadır; x = 5 sütununa bakınız."
          ],
          hint: "Vurgulanan x = 5 sütununda f(x) satırını okuyunuz.",
          recap: "(f ∘ g)(2) = 6"
        },
        {
          kind: "choice",
          prompt: `Şimdi <strong>(g ∘ f)(3) = g(f(3))</strong> değerini bulalım. Önce tablodaki <strong>x = 3</strong> sütunundan <strong>f(3)</strong> değerini seçiniz.`,
          options: ["2", "5", "6"],
          ans: 1,
          okMsg: "Doğru. f(3) = 5 olarak elde edilir ve zincire sabitlenir.",
          errMap: [
            "2 değeri x = 1 sütunundaki f(1) çıktısıdır.",
            "",
            "6 değeri g(3) çıktısıdır; f(x) satırını okuyunuz."
          ],
          hint: "Vurgulanan x = 3 sütununda f(x) satırını okuyunuz.",
          recap: "f(3) = 5"
        },
        {
          kind: "choice",
          prompt: `Elde edilen <strong>5</strong> değeri için tablodaki <strong>x = 5</strong> sütunundan <strong>g(5)</strong> değerini seçiniz.`,
          options: ["1", "4", "6"],
          ans: 0,
          okMsg: "Tebrikler. (f ∘ g)(2) = 6 ve (g ∘ f)(3) = 1 değerlerinin ikisi de içten dışa doğru bulundu.",
          errMap: [
            "",
            "4 değeri x = 6 sütunundaki g(6) çıktısıdır.",
            "6 değeri f(5) çıktısıdır; g(x) satırını okuyunuz."
          ],
          hint: "Vurgulanan x = 5 sütununda g(x) satırını okuyunuz.",
          recap: "(g ∘ f)(3) = 1"
        }
      ]
    },
    {
      id: "m1",
      mode: "domain",
      title: "Tanım Kümesi Köprüsü",
      steps: [
        {
          kind: "action",
          prompt: `Sınır sürgüsünü <strong>x &lt; 5</strong> olan bir değere hareket ettiriniz ve <strong>f(x) = ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")}</strong> ifadesinin durumunu gözlemleyiniz.`,
          check: s => s.domSeenLow,
          waitMsg: "Sınır sürgüsünü 0 ile 4 arasındaki bir değere getiriniz.",
          okMsg: "Gözlem tamamlandı. x < 5 için karekökün içi negatiftir; f(x) tanımsızdır.",
          hint: "Sürgüyü sola doğru hareket ettirip durum mesajını okuyunuz.",
          recap: "f için koşul: x ≥ 5"
        },
        {
          kind: "action",
          prompt: `Şimdi sınır sürgüsünü <strong>x &gt; 21</strong> olan bir değere hareket ettiriniz ve f(x) çıktısının <strong>y = 4</strong> sınırını nasıl aştığını gözlemleyiniz.`,
          check: s => s.domSeenHigh,
          waitMsg: "Sınır sürgüsünü 22, 23 veya 24 değerine getiriniz.",
          okMsg: "Gözlem tamamlandı. x > 21 için f(x) > 4 olduğundan çıktı g fonksiyonunun tanım kümesi dışındadır.",
          hint: "Sürgüyü sağa doğru 21 değerinin ötesine hareket ettiriniz.",
          recap: "g için koşul: x ≤ 21"
        },
        {
          kind: "choice",
          prompt: `Hem <strong>x ≥ 5</strong> hem de <strong>${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} ≤ 4</strong> (yani x ≤ 21) koşullarını birlikte sağlayan <strong>g ∘ f</strong> fonksiyonunun en geniş tanım kümesi hangisidir?`,
          options: ["[5, ∞)", "[5, 16]", "[5, 21]", "(−∞, 4]"],
          ans: 2,
          okMsg: "Doğru. Grafikte [5, 21] tanım kümesi bandı gösterildi.",
          errMap: [
            "x > 21 değerlerinde f(x) > 4 olur ve g fonksiyonunun tanım kümesi aşılır.",
            "Karekökün karesi alındığında x − 5 ≤ 16 bulunur; her iki tarafa 5 eklenmelidir.",
            "",
            "(−∞, 4] aralığı f fonksiyonunun değil g fonksiyonunun tanım kümesidir."
          ],
          hint: "x − 5 ≤ 16 eşitsizliğinin her iki tarafına 5 ekleyiniz ve x ≥ 5 ile kesiştiriniz.",
          recap: "Tanım kümesi: [5, 21]"
        },
        {
          kind: "choice",
          prompt: `<strong>g(x) = 3x + 5</strong> cebirsel temsilinde x yerine <strong>f(x) = ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")}</strong> yazıldığında <strong>(g ∘ f)(x)</strong> cebirsel temsili hangisi olur?`,
          options: ["3 · √(x − 5) + 5", "√(3x)", "3 · √x + 5"],
          ans: 0,
          okMsg: `Tebrikler. Grafikte (g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5 eğrisi (5, 5) ile (21, 17) noktaları arasında kapalı olarak çizildi.`,
          errMap: [
            "",
            "g(x) = 3x + 5 cebirsel temsilinde dışta +5 ve 3 çarpanı vardır.",
            "Karekök içinde x − 5 ifadesi korunmalıdır."
          ],
          hint: "3·( ) + 5 yapısındaki parantezin içine √(x − 5) ifadesini yerleştiriniz.",
          recap: "(g ∘ f)(x) = 3√(x − 5) + 5"
        }
      ]
    },
    {
      id: "m2",
      mode: "move",
      title: "Hedef Bileşke Grafiğini Oluştur",
      steps: [
        {
          kind: "action",
          prompt: `<strong>f(x) = 2x + n</strong> fonksiyonunda <strong>f(0) = 1</strong> koşulunu sağlamak için <strong>n</strong> sürgüsünü hareket ettiriniz.`,
          check: s => s.moveN === 1,
          waitMsg: "f(0) = n değeri 1 olacak biçimde n sürgüsünü ayarlayınız.",
          okMsg: "Doğru. n = 1 değerine sabitlendi; f(0) = 1 koşulu sağlandı.",
          hint: "x = 0 yazıldığında f(0) = 2·0 + n = n olur.",
          recap: "f(0) = n = 1"
        },
        {
          kind: "action",
          prompt: `Şimdi <strong>(f ∘ g)(x) = 2(x + m) + 1</strong> fonksiyonunun grafiğini <strong>A(0, 5)</strong> ve <strong>B(1, 7)</strong> noktalarından geçirmek için <strong>m</strong> sürgüsünü hareket ettiriniz.`,
          check: s => s.moveN === 1 && s.moveM === 2,
          waitMsg: "(f ∘ g)(0) = 5 ve (f ∘ g)(1) = 7 olana kadar m sürgüsünü ayarlayınız.",
          okMsg: "Tebrikler. n = 1 ve m = 2 seçildiğinde (f ∘ g)(x) = 2x + 5 doğrusu hem A(0, 5) hem de B(1, 7) noktasından geçer.",
          hint: "2(0 + m) + 1 = 5 eşitliğini sağlayan m değerini deneyiniz.",
          recap: "m = 2 → (f ∘ g)(x) = 2x + 5"
        }
      ]
    },
    {
      id: "m3",
      mode: "predict",
      title: "Önce Tahmin Et, Sonra Grafikte Sına",
      steps: [
        {
          kind: "choice",
          prompt: `<strong>g(x) = (x + 1)<sup>2</sup> − 1</strong> fonksiyonuna dıştan <strong>f(x) = x − 3</strong> fonksiyonu uygulandığında <strong>(f ∘ g)(x)</strong> fonksiyonunun grafiği g(x) grafiğine göre nasıl ötelenir?`,
          options: [
            "3 birim aşağı ötelenir; tepe noktası (−1, −4) olur.",
            "3 birim sağa ötelenir; tepe noktası (2, −1) olur.",
            "3 birim yukarı ötelenir; tepe noktası (−1, 2) olur."
          ],
          ans: 0,
          revealOnAny: true,
          okMsg: "Doğru. Grafikte mavi eğri 3 birim aşağı ötelenmiş (f ∘ g)(x) grafiğidir.",
          errMap: [
            "",
            "3 birim sağa öteleme (g ∘ f)(x) = (x − 2)² − 1 için geçerlidir. Grafikte karşılaştırınız.",
            "Dıştan 3 çıkarıldığı için y değerleri artmaz, 3 birim azalır. Grafikte karşılaştırınız."
          ],
          hint: "(f ∘ g)(x) = g(x) − 3 eşitliğinde çıktı değerlerinden 3 çıkarılmıştır.",
          recap: "(f ∘ g)(x): 3 birim aşağı"
        },
        {
          kind: "choice",
          prompt: `Grafikte kesikli turuncu çizgiyle görünen ve <strong>3 birim sağa</strong> ötelenmiş parabol hangi bileşke fonksiyonuna aittir?`,
          options: [
            "(g ∘ f)(x) = (x − 2)² − 1",
            "(f ∘ g)(x) = (x + 1)² − 4",
            "g(x) = (x + 1)² − 1"
          ],
          ans: 0,
          okMsg: "Tebrikler. f(x) = x − 3 içten uygulandığında (g ∘ f)(x) = (x − 2)² − 1 elde edilir ve grafik 3 birim sağa ötelenir.",
          errMap: [
            "",
            "Bu eşitlik mavi (aşağı ötelenmiş) eğriye aittir.",
            "Bu eşitlik yeşil başlangıç eğrisine aittir."
          ],
          hint: "g(f(x)) = g(x − 3) ifadesini hesaplayıp tepe noktasını (2, −1) ile eşleştiriniz.",
          recap: "(g ∘ f)(x): 3 birim sağa"
        }
      ]
    },
    {
      id: "m4",
      mode: "trial",
      title: "Örnek Kaydet ve Genelleme Yap",
      steps: [
        {
          kind: "action",
          prompt: `<strong>a</strong> ve <strong>b</strong> sürgülerinden birer değer seçiniz ve <strong>Örneği Kaydet</strong> butonuyla birinci yön bileşimini kaydediniz.`,
          check: s => s.trialSaved.length >= 1,
          waitMsg: "Birinci örneği eklemek için Örneği Kaydet butonuna tıklayınız.",
          okMsg: "Birinci yön bileşimi kaydedildi.",
          hint: "Sürgü değerlerini seçip Örneği Kaydet butonuna tıklayınız.",
          recap: "1. örnek kaydedildi"
        },
        {
          kind: "action",
          prompt: `Şimdi <strong>a</strong> veya <strong>b</strong> sürgülerinden en az birinin işaretini değiştiriniz ve <strong>ikinci farklı yön bileşimini</strong> kaydediniz.`,
          check: s => s.trialSaved.length >= 2,
          waitMsg: "Farklı işaretli bir (a, b) seçimi yapıp Örneği Kaydet butonuna tıklayınız (1/2).",
          okMsg: "İki farklı yön bileşimi kaydedildi. Artık genelleme yapabilirsiniz.",
          hint: "Önceki kaydınızdan farklı bir işaret (+/−) bileşimi seçiniz.",
          recap: "2. örnek kaydedildi"
        },
        {
          kind: "choice",
          prompt: `Kaydettiğiniz örneklere ve <strong>a · b</strong> eğim çarpımına göre <strong>f ve g fonksiyonlarının ikisi de azalan</strong> (a &lt; 0, b &lt; 0) ise g ∘ f fonksiyonu nasıldır?`,
          options: ["Artan bir fonksiyondur", "Azalan bir fonksiyondur"],
          ans: 0,
          okMsg: "Doğru. İki negatif eğimin çarpımı pozitif olduğundan bileşke fonksiyon artandır.",
          errMap: ["", "İki negatif sayının çarpımının pozitif olduğunu göz önünde bulundurunuz."],
          hint: "Örneğin a = −1 ve b = −2 için eğim a · b = +2 olur.",
          recap: "Azalan ∘ Azalan = Artan"
        },
        {
          kind: "choice",
          prompt: `<strong>f fonksiyonu artan</strong> ve <strong>g fonksiyonu azalan</strong> (zıt yönlü) ise g ∘ f fonksiyonu nasıldır?`,
          options: ["Artan bir fonksiyondur", "Azalan bir fonksiyondur"],
          ans: 1,
          okMsg: "Tebrikler. Aynı yönlü iki fonksiyonun bileşkesi artan, zıt yönlü iki fonksiyonun bileşkesi ise azalandır.",
          errMap: ["Zıt işaretli iki eğimin çarpımı negatiftir; bileşke azalan olur.", ""],
          hint: "Pozitif ve negatif bir sayının çarpımının işaretini inceleyiniz.",
          recap: "Azalan ∘ Artan = Azalan"
        }
      ]
    },
    {
      id: "m5",
      mode: "counter",
      title: "Karşı Örnek Oluştur",
      steps: [
        {
          kind: "action",
          prompt: `Bir öğrenci, <strong>x = 1</strong> için <strong>(f ∘ g)(1) = (g ∘ f)(1) = 0</strong> olduğundan iki fonksiyonun birbirine eşit olduğunu ileri sürmektedir. <strong>x<sub>0</sub></strong> sürgüsünü 1 dışındaki bir değere hareket ettiriniz.`,
          check: s => s.counterX !== 1,
          waitMsg: "x₀ = 1 değerinde P ve Q çakışıktır. Farklı bir x₀ değeri seçiniz.",
          okMsg: "Karşı örnek oluşturuldu. P ve Q noktalarının farklı konumlarda olduğu görüldü.",
          hint: "Sürgüyü hareket ettirerek veya grafikten dokunup sürükleyerek x₀ ≠ 1 seçiniz.",
          recap: "Karşı örnek oluşturuldu"
        },
        {
          kind: "choice",
          prompt: `Oluşturduğunuz karşı örnekten <strong>f ∘ g</strong> ve <strong>g ∘ f</strong> fonksiyonları hakkında hangi sonuca ulaşılır?`,
          options: [
            "x = 1 dışındaki bir değerde çıktılar farklı olduğundan tek ortak nokta eşitlik kanıtlamaz.",
            "x = 1 noktasında eşit oldukları için tüm gerçek sayılarda birbirine eşittir.",
            "Tek bir karşı örnek genel bir iddiayı çürütmek için yeterli değildir."
          ],
          ans: 0,
          okMsg: "Tebrikler. Grafikte birbirinden farklı iki parabol çizildi ve f ∘ g ≠ g ∘ f olduğu doğrulandı.",
          errMap: [
            "",
            "Oluşturduğunuz karşı örnekte P ve Q noktalarının farklı değerlerde olduğunu inceleyiniz.",
            "Matematikte genel bir iddiayı çürütmek için tek bir karşı örnek yeterlidir."
          ],
          hint: "İki fonksiyonun eşit olması için tanım kümesindeki her x değerinde eşit çıktı vermeleri gerekir.",
          recap: "f ∘ g ≠ g ∘ f"
        }
      ]
    },
    {
      id: "m6",
      mode: "proof",
      title: "Cebirsel İspatı Tamamla",
      steps: [
        {
          kind: "action",
          prompt: `<strong>x<sub>2</sub></strong> sürgüsünü hareket ettirerek sayısal eşitsizlik zincirinin yönünün iki kez nasıl değiştiğini gözlemleyiniz.`,
          check: s => s.proofMoved,
          waitMsg: "Eşitsizlik zincirini güncellemek için x₂ sürgüsünü hareket ettiriniz.",
          okMsg: "Sayısal gözlem tamamlandı. Şimdi cebirsel ispat adımlarına geçebilirsiniz.",
          hint: "x₂ sürgüsünü 0, 1 veya 3 değerine getiriniz.",
          recap: "Sayısal zincir incelendi"
        },
        {
          kind: "choice",
          prompt: `Her <strong>x<sub>1</sub> &lt; x<sub>2</sub></strong> için <strong>f fonksiyonu azalan</strong> olduğundan f(x<sub>1</sub>) ile f(x<sub>2</sub>) arasındaki ilişki hangisidir?`,
          options: ["f(x₁) > f(x₂)", "f(x₁) < f(x₂)", "f(x₁) = f(x₂)"],
          ans: 0,
          okMsg: "Doğru. Azalan bir fonksiyon uygulandığında eşitsizliğin yönü ters döner.",
          errMap: [
            "",
            "f azalan olduğundan küçük girdinin çıktısı daha büyüktür.",
            "Azalan bir fonksiyonda x₁ < x₂ iken çıktılar birbirine eşit olmaz."
          ],
          hint: "Sayısal zincirdeki f(−1) ve f(x₂) değerlerini karşılaştırınız.",
          recap: "1. f(x₁) > f(x₂)"
        },
        {
          kind: "choice",
          prompt: `<strong>f(x<sub>1</sub>) &gt; f(x<sub>2</sub>)</strong> eşitsizliğine <strong>azalan g fonksiyonu</strong> uygulandığında hangi eşitsizlik elde edilir?`,
          options: ["g(f(x₁)) < g(f(x₂))", "g(f(x₁)) > g(f(x₂))", "g(f(x₁)) = g(f(x₂))"],
          ans: 0,
          okMsg: "Doğru. Eşitsizliğin yönü ikinci kez ters dönerek yeniden küçüktür yönüne geçti.",
          errMap: [
            "",
            "g de azalan olduğundan eşitsizliğin yönü bir kez daha değişmelidir.",
            "Azalan bir fonksiyonda farklı girdilerin çıktıları birbirine eşit olmaz."
          ],
          hint: "f(x₁) > f(x₂) eşitsizliğine azalan g fonksiyonu uygulandığında büyüktür işareti ters döner.",
          recap: "2. g(f(x₁)) < g(f(x₂))"
        },
        {
          kind: "choice",
          prompt: `<strong>x<sub>1</sub> &lt; x<sub>2</sub></strong> iken <strong>(g ∘ f)(x<sub>1</sub>) &lt; (g ∘ f)(x<sub>2</sub>)</strong> bulunduğundan g ∘ f fonksiyonu hakkında hangi sonuç kesinleşir?`,
          options: [
            "g ∘ f artan bir fonksiyondur",
            "g ∘ f azalan bir fonksiyondur",
            "g ∘ f sabit bir fonksiyondur"
          ],
          ans: 0,
          okMsg: "Tebrikler. Tüm x₁ < x₂ değerleri için geçerli olan cebirsel ispat tamamlandı.",
          errMap: [
            "",
            "x₁ < x₂ iken çıktıda da küçüktür ilişkisi korunduğu için fonksiyon artandır.",
            "Çıktılar birbirine eşit olmadığı için fonksiyon sabit değildir."
          ],
          hint: "Artan fonksiyon tanımını (x₁ < x₂ ⇒ h(x₁) < h(x₂)) hatırlayınız.",
          recap: "3. g ∘ f artandır"
        }
      ]
    },
    {
      id: "m7",
      mode: "context",
      title: "İndirim ve Kupon Sırası",
      steps: [
        {
          kind: "action",
          prompt: `Etiket fiyatı sürgüsünü <strong>1000 TL dışında farklı bir fiyata</strong> hareket ettiriniz ve iki işlem sırası arasındaki ödeme farkını gözlemleyiniz.`,
          check: s => s.seenPrices.size >= 2,
          waitMsg: "Sürgüyü hareket ettirerek en az bir farklı etiket fiyatı deneyiniz.",
          okMsg: "Farklı etiket fiyatı incelendi. İki tutar arasındaki farkın 40 TL kaldığını gözlemlediniz.",
          hint: "Örneğin 600 TL veya 1400 TL değerini seçiniz.",
          recap: "Farklı fiyat denendi"
        },
        {
          kind: "choice",
          prompt: `Gözleminize ve cebirsel temsillere (<strong>g(f(x)) = 0,8x − 200</strong>, <strong>f(g(x)) = 0,8x − 160</strong>) göre hangi yargı doğrudur?`,
          options: [
            "Önce %20 indirim sonra 200 TL kupon (g ∘ f) her zaman 40 TL daha ekonomiktir.",
            "Önce 200 TL kupon sonra %20 indirim (f ∘ g) her zaman 40 TL daha ekonomiktir.",
            "İki işlem sırası birbirine eşit ödeme tutarı verir.",
            "Etiket fiyatı arttıkça iki sıra arasındaki fark da artar."
          ],
          ans: 0,
          okMsg: "Tebrikler. Etiket fiyatı ne olursa olsun (f ∘ g)(x) − (g ∘ f)(x) = 40 TL sabittir ve önce %20 indirim uygulamak daha ekonomiktir.",
          errMap: [
            "",
            "0,8x − 200 ifadesi 0,8x − 160 ifadesinden 40 TL daha düşüktür.",
            "Fiyat kartlarında iki ödeme tutarının farklı olduğu görülmektedir.",
            "(0,8x − 160) − (0,8x − 200) = 40 TL olduğundan fark fiyata bağlı değildir."
          ],
          hint: "İki cebirsel temsili birbirinden çıkararak x teriminin sadeleştiğini görünüz.",
          recap: "g ∘ f her zaman 40 TL ekonomik"
        }
      ]
    },
    {
      id: "m8",
      mode: "method",
      title: "Hangi Yöntem, Neden?",
      steps: [
        {
          kind: "choice",
          prompt: `<strong>“f ∘ g = g ∘ f”</strong> iddiasının yanlış olduğunu kesin biçimde göstermek için aşağıdakilerden hangisi yeterlidir?`,
          options: [
            "İddiayı bozan tek bir karşı örnek göstermek",
            "Tüm gerçek sayıları tek tek denemek",
            "Yalnızca x = 1 değerini kontrol etmek"
          ],
          ans: 0,
          okMsg: "Doğru. Genel bir iddiayı çürütmek için tek bir karşı örnek yeterlidir.",
          errMap: [
            "",
            "Gerçek sayılar sonsuz olduğundan tek tek denenemez.",
            "Yalnızca x = 1 noktasında eşit çıkması tüm x değerleri için eşitliği kanıtlamaz."
          ],
          hint: "Görev 6'da oluşturduğunuz karşı örneği hatırlayınız.",
          recap: "Çürütme: tek karşı örnek"
        },
        {
          kind: "choice",
          prompt: `İki azalan fonksiyonun bileşkesinin <strong>her zaman artan</strong> olduğunu tüm gerçek fonksiyonlar için kesin biçimde göstermek amacıyla hangi yöntem gerekir?`,
          options: [
            "Genel x₁ < x₂ değişkenleriyle cebirsel ispat",
            "Grafikte iki örnek çizmek",
            "Yalnızca tek bir etiket fiyatı denemek"
          ],
          ans: 0,
          okMsg: "Tebrikler. Etkinlikteki tüm adımları başarıyla tamamladınız.",
          errMap: [
            "",
            "Sonlu sayıda grafik örneği tüm gerçek fonksiyonları kapsayamaz.",
            "Tek bir sayısal deneme genel geçerlik kanıtı oluşturmaz."
          ],
          hint: "Görev 7'de kullandığınız x₁ < x₂ değişkenli ispat zincirini hatırlayınız.",
          recap: "Genelleme: cebirsel ispat"
        }
      ]
    }
  ];

  // ── Uygulama Durumu ────────────────────────────────────────────
  const st = {
    idx: 0,
    theme: "light",
    sound: true,
    started: false,
    solved: {},
    subStep: {},      // missionId -> active step index
    subDone: {},      // `${missionId}_${si}` -> true
    subPick: {},      // `${missionId}_${si}` -> chosen option idx
    subStatus: {},    // `${missionId}_${si}` -> "ok" | "err"
    // Etkileşimli araç durumları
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
    noteText: ""
  };

  let counterMap = null;
  let counterDrag = false;

  const getSubIdx = m => st.subStep[m.id] || 0;
  const subKey = (m, si) => `${m.id}_${si}`;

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

  // ── Canvas Yardımcıları ────────────────────────────────────────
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
    if (axisY >= 8 && axisY <= H - 8) { ctx.moveTo(8, axisY); ctx.lineTo(W - 8, axisY); }
    if (axisX >= 8 && axisX <= W - 8) { ctx.moveTo(axisX, H - 8); ctx.lineTo(axisX, 8); }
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
    if (axisY >= 8 && axisY <= H - 8) { head(W - 8, axisY, 0); head(8, axisY, Math.PI); }
    if (axisX >= 8 && axisX <= W - 8) { head(axisX, 8, -Math.PI / 2); head(axisX, H - 8, Math.PI / 2); }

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
    if (axisX >= 18 && axisX <= W - 18 && axisY >= 18 && axisY <= H - 18) ctx.fillText("O", ox - 6, oy + 15);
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
      if (p[i] === 0) { if (q[i] < 0) return null; }
      else {
        const t = q[i] / p[i];
        if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; }
        else { if (t < t0) return null; if (t < t1) t1 = t; }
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
      } else cur.push({ x: seg.x1, y: seg.y1 });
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

    const arrowSize = 8.5, arrowLw = Math.max(2, lw * 0.85);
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
      if (p.ring) { ctx.strokeStyle = p.color; ctx.lineWidth = 2.6; ctx.stroke(); }
      else { ctx.fillStyle = p.color; ctx.strokeStyle = surfaceCol; ctx.lineWidth = 2; ctx.fill(); ctx.stroke(); }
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
      let chosen = null, bestScore = Infinity, foundZero = false;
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
            if (d.px >= bx - 9 && d.px <= bx + tw + 9 && d.py >= by - 9 && d.py <= by + bh + 9) overlap += 400;
          }
          if (overlap === 0) { chosen = { x: bx, y: by, w: tw, h: bh }; foundZero = true; break; }
          const score = overlap + r * 0.25;
          if (score < bestScore) { bestScore = score; chosen = { x: bx, y: by, w: tw, h: bh }; }
        }
        if (foundZero) break;
      }
      if (!chosen) return;
      placed.push(chosen);
      const nx = Math.max(chosen.x, Math.min(p.px, chosen.x + chosen.w));
      const ny = Math.max(chosen.y, Math.min(p.py, chosen.y + chosen.h));
      if (Math.hypot(nx - p.px, ny - p.py) > 8) {
        ctx.save(); ctx.strokeStyle = p.color; ctx.globalAlpha = 0.75; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore();
      }
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.roundRect(chosen.x, chosen.y, chosen.w, chosen.h, 5); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.textAlign = "center";
      ctx.fillText(p.label, chosen.x + chosen.w / 2, chosen.y + 14);
    });
    ctx.restore();
  }

  // ── Üst Çubuk Güncelleme ───────────────────────────────────────
  function updateTopUI() {
    const doneCount = Object.keys(st.solved).length;
    const pct = Math.round((doneCount / MISSIONS.length) * 100);
    document.getElementById("progressRing").style.setProperty("--pct", `${pct}%`);
    document.getElementById("progressText").textContent = `${doneCount} / ${MISSIONS.length}`;

    const curG = groupOf(st.idx);
    document.querySelectorAll(".stage-tab").forEach((btn, gi) => {
      btn.classList.toggle("active", gi === curG);
      btn.classList.toggle("done", GROUPS[gi].every(mi => !!st.solved[MISSIONS[mi].id]));
      if (gi === curG) btn.setAttribute("aria-current", "step");
      else btn.removeAttribute("aria-current");
    });

    const prevBtn = document.getElementById("btnPrevMission");
    const nextBtn = document.getElementById("btnNextMission");
    prevBtn.disabled = st.idx === 0;
    prevBtn.style.opacity = st.idx === 0 ? "0.5" : "1";
    nextBtn.hidden = st.idx === MISSIONS.length - 1;
  }

  // ── Etkileşimli Sahne (Aktif Adımla Birebir Eşleşen Görsel) ─────
  function renderWork() {
    const m = MISSIONS[st.idx];
    const si = getSubIdx(m);
    const panel = document.getElementById("workPanel");
    const solved = !!st.solved[m.id];

    // m0: Tek fonksiyon makinesi (önceki adım silinmeden zincir kurulur)
    if (m.mode === "machine") {
      let hlCol = -1, targetRow = "";
      if (si === 1) { hlCol = 1; targetRow = "g"; }
      else if (si === 2) { hlCol = 4; targetRow = "f"; }
      else if (si === 3) { hlCol = 2; targetRow = "f"; }
      else if (si === 4) { hlCol = 4; targetRow = "g"; }

      const head = `<th class="row-hdr">x</th>` + TBL.x.map((v, i) =>
        `<th class="${i === hlCol ? "col-hl" : ""}">${v}</th>`
      ).join("");

      const makeRow = (lbl, arr, key, cls) => {
        const isTargetRow = key === targetRow && !st.subDone[subKey(m, si)];
        return `<tr><th class="row-hdr ${cls}${isTargetRow ? " target-cell" : ""}">${lbl}</th>` + arr.map((v, i) => {
          return `<td class="${i === hlCol ? "col-hl" : ""}">${v}</td>`;
        }).join("") + `</tr>`;
      };

      const d0 = !!st.subDone["m0_0"];
      const d1 = !!st.subDone["m0_1"];
      const d2 = !!st.subDone["m0_2"];
      const d3 = !!st.subDone["m0_3"];
      const d4 = !!st.subDone["m0_4"];

      let machineHtml = "";
      let chipText = "(f ∘ g)(2) = f(g(2))";
      let bannerText = "İlk adımı seçtiğinizde işlem zinciri burada adım adım kurulacaktır.";

      if (si <= 2) {
        if (si === 0) {
          machineHtml = `
            <div class="machine-row">
              <span class="m-label exp">f ∘ g</span>
              <div class="m-flow">
                <span class="m-node">2</span>
                <span class="m-arrow">→</span>
                <span class="m-fn ${d0 ? "g-box" : "unknown-box"}">${d0 ? "g" : "?"}</span>
                <span class="m-arrow">→</span>
                <span class="m-node">?</span>
              </div>
            </div>`;
        } else if (si === 1) {
          machineHtml = `
            <div class="machine-row">
              <span class="m-label exp">f ∘ g</span>
              <div class="m-flow">
                <span class="m-node locked">2</span>
                <span class="m-arrow">→</span>
                <span class="m-fn g-box">g</span>
                <span class="m-arrow">→</span>
                <span class="m-out${d1 ? " solved" : ""}">${d1 ? "5" : "?"}</span>
              </div>
            </div>`;
          bannerText = "Tabloda <strong>x = 2</strong> sütunu ile <strong>g(x)</strong> satırının kesişimini inceleyiniz.";
        } else {
          machineHtml = `
            <div class="machine-row${d2 ? " ok" : ""}">
              <span class="m-label exp">f ∘ g</span>
              <div class="m-flow">
                <span class="m-node locked">2</span>
                <span class="m-arrow">→</span>
                <span class="m-fn g-box">g</span>
                <span class="m-arrow">→</span>
                <span class="m-node locked">5</span>
                <span class="m-arrow">→</span>
                <span class="m-fn f-box">f</span>
                <span class="m-arrow">→</span>
                <span class="m-out${d2 ? " solved" : ""}">${d2 ? "6" : "?"}</span>
              </div>
            </div>`;
          bannerText = d2
            ? "✓ İlk zincir tamamlandı: <strong>(f ∘ g)(2) = 6</strong>."
            : "g(2) = 5 sabitlendi. Şimdi <strong>x = 5</strong> sütunu ile <strong>f(x)</strong> satırının kesişimini inceleyiniz.";
        }
      } else {
        chipText = "(g ∘ f)(3) = g(f(3))";
        if (si === 3) {
          machineHtml = `
            <div class="machine-row">
              <span class="m-label inv">g ∘ f</span>
              <div class="m-flow">
                <span class="m-node locked">3</span>
                <span class="m-arrow">→</span>
                <span class="m-fn f-box">f</span>
                <span class="m-arrow">→</span>
                <span class="m-out${d3 ? " solved" : ""}">${d3 ? "5" : "?"}</span>
              </div>
            </div>`;
          bannerText = "Tabloda <strong>x = 3</strong> sütunu ile <strong>f(x)</strong> satırının kesişimini inceleyiniz.";
        } else {
          machineHtml = `
            <div class="machine-row${d4 ? " ok" : ""}">
              <span class="m-label inv">g ∘ f</span>
              <div class="m-flow">
                <span class="m-node locked">3</span>
                <span class="m-arrow">→</span>
                <span class="m-fn f-box">f</span>
                <span class="m-arrow">→</span>
                <span class="m-node locked">5</span>
                <span class="m-arrow">→</span>
                <span class="m-fn g-box">g</span>
                <span class="m-arrow">→</span>
                <span class="m-out${d4 ? " solved" : ""}">${d4 ? "1" : "?"}</span>
              </div>
            </div>`;
          bannerText = d4
            ? "✓ Her iki zincir tamamlandı: <strong>(f ∘ g)(2) = 6</strong> ve <strong>(g ∘ f)(3) = 1</strong>."
            : "f(3) = 5 sabitlendi. Şimdi <strong>x = 5</strong> sütunu ile <strong>g(x)</strong> satırının kesişimini inceleyiniz.";
        }
      }

      panel.innerHTML = `
        <div class="work-head">
          <h3 class="work-title">Değer Tablosu ve İşlem Zinciri</h3>
          <span class="formula-chip">${chipText}</span>
        </div>
        <table class="val-table" aria-label="f ve g değer tablosu">
          <thead><tr>${head}</tr></thead>
          <tbody>${makeRow("f(x)", TBL.f, "f", "fn-exp")}${makeRow("g(x)", TBL.g, "g", "fn-inv")}</tbody>
        </table>
        <div class="machine-wrap" aria-live="polite">${machineHtml}</div>
        <div class="status-banner ${solved ? "ok" : "info"}">${bannerText}</div>
      `;
      return;
    }

    if (m.mode === "domain") {
      const showBand = !!st.subDone["m1_2"] || solved;
      const showCurve = !!st.subDone["m1_3"] || solved;
      const legGf = showCurve ? `(g ∘ f)(x) = 3 · ${mathSqrt("<mi>x</mi><mo>−</mo><mn>5</mn>")} + 5` : "(g ∘ f)(x) (kontrol sonrası)";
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
        updateActionStepStatus();
      };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "move") {
      const c = 2 * st.moveM + st.moveN;
      const cSign = c === 0 ? "" : (c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`);
      const controlsHtml = si === 0
        ? `<div class="slider-row">
             <label for="slN">n · f(x) = 2x + n</label>
             <input type="range" id="slN" class="range-input" min="-3" max="3" step="1" value="${st.moveN}">
             <span class="val-pill" id="valN">${fmtNum(st.moveN)}</span>
           </div>`
        : `<div class="locked-row-note">✓ n = 1 sabitlendi (f(0) = 1 koşulu sağlandı)</div>
           <div class="slider-row">
             <label for="slM">m · g(x) = x + m</label>
             <input type="range" id="slM" class="range-input" min="-3" max="3" step="1" value="${st.moveM}">
             <span class="val-pill" id="valM">${fmtNum(st.moveM)}</span>
           </div>`;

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
          ${controlsHtml}
          <div id="moveBanner" class="status-banner info" aria-live="polite"></div>
        </div>
      `;
      updateMoveReadout();
      const slN = document.getElementById("slN");
      if (slN) slN.oninput = e => { st.moveN = Number(e.target.value); updateMoveReadout(); drawActiveCanvas(); updateActionStepStatus(); };
      const slM = document.getElementById("slM");
      if (slM) slM.oninput = e => { st.moveM = Number(e.target.value); updateMoveReadout(); drawActiveCanvas(); updateActionStepStatus(); };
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
        <div class="status-banner ${showComp ? "ok" : "info"}">${showComp ? "Üç parabol grafiği birlikte gösterilmektedir." : "Önce yalnızca <strong>g(x)</strong> grafiğini inceleyip tahmininizi seçiniz; ardından karşılaştırma eğrileri çizilecektir."}</div>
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
      `;
      updateTrialUI();
      document.getElementById("slA").oninput = e => { st.trialA = AB_VALS[Number(e.target.value)]; updateTrialUI(); drawActiveCanvas(); };
      document.getElementById("slB").oninput = e => { st.trialB = AB_VALS[Number(e.target.value)]; updateTrialUI(); drawActiveCanvas(); };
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
        updateActionStepStatus();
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
        updateActionStepStatus();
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
          updateActionStepStatus();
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
        updateActionStepStatus();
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
        updateActionStepStatus();
      };
      requestAnimationFrame(drawActiveCanvas);
      return;
    }

    if (m.mode === "method") {
      panel.innerHTML = `
        <div class="work-head"><h3 class="work-title">Doğrulama Yöntemleri</h3></div>
        <div class="method-cards">
          <div class="method-card accent-blue">
            <span class="info-badge" aria-hidden="true">1</span>
            <div><strong>Sayısal / Tablo Sınaması</strong><span>Seçilen belirli giriş değerleri için hızlı kontrol ve karşı örnek üretmek amacıyla kullanılır.</span></div>
          </div>
          <div class="method-card accent-violet">
            <span class="info-badge" aria-hidden="true">2</span>
            <div><strong>Grafik İnceleme</strong><span>Görünür aralıktaki eğri davranışını, ötelemeleri ve iki fonksiyonun farklı olduğu noktaları görmeyi kolaylaştırır.</span></div>
          </div>
          <div class="method-card accent-teal">
            <span class="info-badge" aria-hidden="true">3</span>
            <div><strong>Cebirsel İspat</strong><span>x<sub>1</sub>, x<sub>2</sub> gibi genel değişkenlerle tüm tanım kümesi üzerinde kesin doğrulama yapmayı sağlar.</span></div>
          </div>
        </div>
      `;
    }
  }

  // ── Yardımcı Canlı Güncelleyiciler (DOM yeniden çizmeden) ───────
  function updateDomProbe() {
    const x = st.domTestX;
    const val = document.getElementById("domVal");
    if (val) val.textContent = fmtNum(x);
    const b = document.getElementById("domBanner");
    if (!b) return;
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
    const vM = document.getElementById("valM");
    const vN = document.getElementById("valN");
    if (vM) vM.textContent = fmtNum(st.moveM);
    if (vN) vN.textContent = fmtNum(st.moveN);
    const mf = document.getElementById("moveFormula");
    if (mf) mf.textContent = `(f ∘ g)(x) = 2x${cSign}`;
    const b = document.getElementById("moveBanner");
    if (!b) return;
    const ok = st.moveN === 1 && st.moveM === 2;
    b.className = `status-banner ${ok ? "ok" : "info"}`;
    b.innerHTML = `f(0) = <strong>${fmtNum(st.moveN)}</strong> · (f ∘ g)(0) = <strong>${fmtNum(c)}</strong> · (f ∘ g)(1) = <strong>${fmtNum(2 + c)}</strong>`;
  }

  function updateTrialUI() {
    const a = st.trialA, b = st.trialB, slope = a * b, cst = b - 1;
    const cSign = cst === 0 ? "" : (cst > 0 ? ` + ${cst}` : ` − ${Math.abs(cst)}`);
    const vA = document.getElementById("valA"), vB = document.getElementById("valB");
    if (vA) vA.textContent = fmtNum(a);
    if (vB) vB.textContent = fmtNum(b);
    const tf = document.getElementById("trialFormula");
    if (tf) tf.textContent = `(g ∘ f)(x) = ${fmtNum(slope)}x${cSign}`;
    const tb = document.getElementById("trialBadges");
    if (tb) tb.innerHTML = `
      <span class="dir-badge ${a > 0 ? "up" : "down"}">f: ${a > 0 ? "Artan" : "Azalan"}</span>
      <span class="dir-badge ${b > 0 ? "up" : "down"}">g: ${b > 0 ? "Artan" : "Azalan"}</span>
      <span class="dir-badge ${slope > 0 ? "up" : "down"}">g ∘ f: ${slope > 0 ? "Artan" : "Azalan"}</span>
    `;
    const btn = document.getElementById("btnSaveTrial");
    if (btn) btn.textContent = `Örneği Kaydet (${Math.min(2, st.trialSaved.length)}/2)`;
    const recs = document.getElementById("trialRecords");
    if (recs) recs.innerHTML = st.trialSaved.length
      ? st.trialSaved.map(s => `<div class="record-chip">${s.txt}</div>`).join("")
      : `<span>Henüz kayıt eklenmedi.</span>`;
  }

  function updateCounterUI() {
    const x = st.counterX;
    const fg = (x + 1) * (x + 1) - 4;
    const gf = (x - 2) * (x - 2) - 1;
    const vc = document.getElementById("valCounter");
    if (vc) vc.textContent = fmtNum(x);
    const chip = document.querySelector("#workPanel .formula-chip");
    if (chip) chip.innerHTML = `x<sub>0</sub> = ${fmtNum(x)}`;
    const b = document.getElementById("counterBanner");
    if (!b) return;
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
    const vp = document.getElementById("valProofX2");
    if (vp) vp.textContent = fmtNum(x2);
    const pc = document.getElementById("proofChain");
    if (pc) pc.innerHTML =
      `${fmtNum(x1)} &lt; ${fmtNum(x2)} &nbsp;⇒&nbsp; f(${fmtNum(x1)}) = ${fmtNum(f1)} &gt; f(${fmtNum(x2)}) = ${fmtNum(f2)} &nbsp;⇒&nbsp; (g ∘ f)(${fmtNum(x1)}) = ${fmtNum(g1)} &lt; (g ∘ f)(${fmtNum(x2)}) = ${fmtNum(g2)}`;
  }

  function updatePriceUI() {
    const x = st.priceX;
    const gf = Math.round(0.8 * x - 200);
    const fg = Math.round(0.8 * (x - 200));
    const vp = document.getElementById("valPrice");
    if (vp) vp.textContent = `${x} TL`;
    const pc = document.getElementById("priceCards");
    if (pc) pc.innerHTML = `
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
      const showBand = !!st.subDone["m1_2"] || solved;
      const showCurve = !!st.subDone["m1_3"] || solved;
      const map = makeMapper(W, H, -1.5, 24.5, -2.5, 20.5, false);
      drawCoordBase(ctx, W, H, map, col, 3, 3);
      if (showBand) {
        const x5 = map.w2x(5), x21 = map.w2x(21);
        ctx.save();
        ctx.fillStyle = col.domBand;
        ctx.fillRect(x5, 8, x21 - x5, H - 16);
        ctx.strokeStyle = col.range; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(x5, 8); ctx.lineTo(x5, H - 8); ctx.moveTo(x21, 8); ctx.lineTo(x21, H - 8); ctx.stroke();
        ctx.restore();
      }
      const y4 = map.w2y(4);
      ctx.save(); ctx.strokeStyle = col.sym; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(8, y4); ctx.lineTo(W - 8, y4); ctx.stroke(); ctx.restore();
      const tx = map.w2x(st.domTestX);
      ctx.save(); ctx.strokeStyle = st.domTestX < 5 || st.domTestX > 21 ? col.err : col.range; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(tx, 8); ctx.lineTo(tx, H - 8); ctx.stroke(); ctx.restore();
      drawCurveRange(ctx, W, H, map, x => (x >= 5 ? Math.sqrt(x - 5) : NaN), 5, null, col.exp, 3, null, false, true);
      const dots = [{ wx: 5, wy: 0, color: col.exp, label: fmtPair("", 5, 0), prefAng: 2.35 }];
      if (st.domTestX >= 5) {
        const fy = Math.sqrt(st.domTestX - 5), ok = fy <= 4 + 1e-9;
        dots.push({ wx: st.domTestX, wy: fy, color: ok ? col.range : col.err, label: fmtPair("f", st.domTestX, fy), prefAng: ok ? -Math.PI * 0.65 : Math.PI * 0.65 });
      }
      if (showCurve) {
        drawCurveRange(ctx, W, H, map, x => 3 * Math.sqrt(x - 5) + 5, 5, 21, col.inv, 3.2, null, false, false);
        dots.push({ wx: 5, wy: 5, color: col.inv, label: fmtPair("", 5, 5), prefAng: -2.4 }, { wx: 21, wy: 17, color: col.inv, label: fmtPair("", 21, 17), prefAng: 2.7 });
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
        dots.push({ wx: -1, wy: -4, color: col.exp, label: fmtPair("", -1, -4), prefAng: 1.5 }, { wx: 2, wy: -1, color: col.inv, label: fmtPair("", 2, -1), prefAng: 0.9 });
      }
      drawSmartDotLabels(ctx, W, H, map, dots, col.surface);
      return;
    }

    if (m.mode === "trial") {
      const map = makeMapper(W, H, -4.5, 4.5, -6.5, 6.5, true);
      drawCoordBase(ctx, W, H, map, col, 1, 2);
      const s = st.trialA * st.trialB, cst = st.trialB - 1;
      drawCurveRange(ctx, W, H, map, x => s * x + cst, null, null, col.exp, 3.2, null, true, true);
      drawSmartDotLabels(ctx, W, H, map, [{ wx: 0, wy: cst, color: col.range, label: fmtPair("", 0, cst), prefAng: -0.4 }], col.surface);
      return;
    }

    if (m.mode === "counter") {
      const map = makeMapper(W, H, -4.5, 5.5, -5.0, 9.2, true);
      counterMap = map;
      drawCoordBase(ctx, W, H, map, col, 1, 2);
      const px = map.w2x(st.counterX);
      ctx.save(); ctx.strokeStyle = col.sym; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();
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
      drawSmartDotLabels(ctx, W, H, map, [
        { wx: -1, wy: -1, color: col.range, label: fmtPair("P₁", -1, -1), prefAng: 2.3 },
        { wx: st.proofX2, wy: 2 * st.proofX2 + 1, color: col.inv, label: fmtPair("P₂", st.proofX2, 2 * st.proofX2 + 1), prefAng: -0.6 }
      ], col.surface);
      return;
    }

    if (m.mode === "context") {
      const map = makeMapper(W, H, -80, 1750, -80, 1250, false);
      drawCoordBase(ctx, W, H, map, col, 400, 300, "x (TL)", "y (TL)");
      drawCurveRange(ctx, W, H, map, x => 0.8 * x - 200, 250, null, col.range, 3, null, false, true);
      drawCurveRange(ctx, W, H, map, x => 0.8 * x - 160, 200, null, col.inv, 3, null, false, true);
      const px = map.w2x(st.priceX);
      ctx.save(); ctx.strokeStyle = col.sym; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(px, 8); ctx.lineTo(px, H - 8); ctx.stroke(); ctx.restore();
      const yGf = 0.8 * st.priceX - 200, yFg = 0.8 * st.priceX - 160;
      drawSmartDotLabels(ctx, W, H, map, [
        { wx: st.priceX, wy: yGf, color: col.range, label: `${Math.round(yGf)} TL`, prefAng: 0.7 },
        { wx: st.priceX, wy: yFg, color: col.inv, label: `${Math.round(yFg)} TL`, prefAng: -2.4 }
      ], col.surface);
    }
  }

  // ── Eylem Adımı Canlı Durum Güncellemesi (Sürgü kesintisiz) ─────
  function updateActionStepStatus() {
    const m = MISSIONS[st.idx];
    const si = getSubIdx(m);
    const step = m.steps[si];
    if (!step || step.kind !== "action") return;
    const satisfied = !!step.check(st);
    const key = subKey(m, si);
    const box = document.getElementById("stepActionStatus");
    const contBtn = document.getElementById("btnStepContinue");
    if (satisfied) {
      if (!st.subDone[key]) {
        st.subDone[key] = true;
        okSfx();
      }
      if (si === m.steps.length - 1 && !st.solved[m.id]) {
        st.solved[m.id] = true;
        updateTopUI();
      }
      if (box) { box.className = "step-action-status ready"; box.innerHTML = `✓ ${step.okMsg}`; }
      if (contBtn) {
        contBtn.disabled = false;
        contBtn.textContent = si === m.steps.length - 1
          ? (st.idx === MISSIONS.length - 1 ? "Etkinliği Tamamla ✓" : "Sonraki Göreve Geç →")
          : "Devam Et →";
      }
      const seg = document.querySelector(`.substep-seg[data-si="${si}"]`);
      if (seg) seg.classList.add("done");
    } else {
      if (box) { box.className = "step-action-status"; box.innerHTML = step.waitMsg; }
      if (contBtn && !st.subDone[key]) contBtn.disabled = true;
    }
  }

  // ── Sağ Görev Kartı (Tek Soru, Tek Eylem) ──────────────────────
  function renderTask(focusTitle) {
    const m = MISSIONS[st.idx];
    const gi = groupOf(st.idx);
    const groupArr = GROUPS[gi];
    const stepPos = groupArr.indexOf(st.idx) + 1;
    const si = getSubIdx(m);
    const step = m.steps[si];
    const key = subKey(m, si);
    const stepDone = !!st.subDone[key];
    const isLastSub = si === m.steps.length - 1;
    const isLastMission = st.idx === MISSIONS.length - 1;
    const solved = !!st.solved[m.id];

    const dotsHtml = groupArr.map(mi =>
      `<button type="button" class="part-dot${mi === st.idx ? " current" : ""}${st.solved[MISSIONS[mi].id] ? " done" : ""}" data-jump="${mi}" title="${MISSIONS[mi].title}" aria-label="${MISSIONS[mi].title}"></button>`
    ).join("");

    const segsHtml = m.steps.map((_, idx) => {
      const done = !!st.subDone[subKey(m, idx)];
      const cls = idx === si ? "current" : (done ? "done" : "");
      return `<button type="button" class="substep-seg ${cls}" data-si="${idx}" aria-label="Adım ${idx + 1}" title="Adım ${idx + 1}"></button>`;
    }).join("");

    const recaps = [];
    for (let i = 0; i < si; i++) {
      if (st.subDone[subKey(m, i)] && m.steps[i].recap) {
        recaps.push(`<span class="recap-chip">✓ ${m.steps[i].recap}</span>`);
      }
    }
    const recapHtml = recaps.length ? `<div class="completed-recap">${recaps.join("")}</div>` : "";

    const makeLeadHtml = isMob => `
      <div class="task-top-row">
        <span class="step-kicker">${GROUP_NAMES[gi]} · Görev ${stepPos} / ${groupArr.length}</span>
        <div class="part-dots" role="group" aria-label="Bölüm görevleri">${dotsHtml}</div>
      </div>
      <h2 class="task-title" ${isMob ? 'id="mobileTaskTitle"' : 'id="taskTitle"'} tabindex="-1">${m.title}</h2>
      <div class="substep-bar">
        <div class="substep-bar-head"><span>Adım ${si + 1} / ${m.steps.length}</span><span>${solved ? "Görev tamamlandı" : "Tek soru · Tek eylem"}</span></div>
        <div class="substep-segs">${segsHtml}</div>
      </div>
      ${recapHtml}
      <p class="task-prompt">${step.prompt}</p>
    `;

    let interactHtml = "";
    let fbHtml = "";
    if (step.kind === "choice") {
      const picked = Number.isInteger(st.subPick[key]) ? st.subPick[key] : -1;
      const status = st.subStatus[key] || "";
      interactHtml = `<div class="q-options">` + step.options.map((lbl, oi) => {
        let cls = "opt-btn";
        if (picked === oi) cls += status === "ok" ? " win" : (status === "err" ? " wrong" : " selected");
        return `<button type="button" class="${cls}" data-oi="${oi}">${lbl}</button>`;
      }).join("") + `</div>`;
      if (status === "ok") fbHtml = `<div class="item-feedback ok" aria-live="polite">✓ ${step.okMsg}</div>`;
      else if (status === "err") fbHtml = `<div class="item-feedback err" aria-live="polite">${(step.errMap && step.errMap[picked]) || "Yanıtınızı gözden geçirip yeniden deneyiniz."}</div>`;
    } else {
      const satisfied = stepDone || !!step.check(st);
      interactHtml = `<div id="stepActionStatus" class="step-action-status${satisfied ? " ready" : ""}" aria-live="polite">${satisfied ? `✓ ${step.okMsg}` : step.waitMsg}</div>`;
    }

    const canContinue = stepDone || (step.kind === "action" && !!step.check(st));
    const continueLabel = isLastSub
      ? (isLastMission ? "Etkinliği Tamamla ✓" : "Sonraki Göreve Geç →")
      : "Devam Et →";

    const noteHtml = m.mode === "method" && isLastSub && stepDone ? `
      <details class="props-details">
        <summary>Kendi cümlelerinizle özetleyiniz (isteğe bağlı)</summary>
        <label class="m-label" for="m8Note">Bileşke fonksiyonlarda ispat ve karşı örnek farkı nedir?</label>
        <textarea id="m8Note" class="note-area" rows="2" maxlength="400" placeholder="Kısa notunuzu buraya yazabilirsiniz...">${st.noteText}</textarea>
      </details>
    ` : "";

    document.getElementById("mobileLead").innerHTML = makeLeadHtml(true);

    const panel = document.getElementById("taskPanel");
    panel.className = `task-panel${solved ? " ok" : ""}`;
    panel.innerHTML = `
      <div class="task-lead-block">${makeLeadHtml(false)}</div>
      ${interactHtml}
      ${fbHtml}
      <div class="hint-box" id="hintBox" hidden>${step.hint}</div>
      <div class="task-actions">
        <div class="footer-group">
          <button type="button" class="hint-btn" id="btnHint" aria-expanded="false" aria-controls="hintBox">İpucu</button>
          <button type="button" class="btn-secondary" id="btnResetTask">Sıfırla</button>
        </div>
        <button type="button" class="btn-continue" id="btnStepContinue" ${canContinue ? "" : "disabled"}>${continueLabel}</button>
      </div>
      ${noteHtml}
    `;

    // Bağlantılar
    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.onclick = () => goToMission(Number(btn.dataset.jump), true);
    });

    document.querySelectorAll(".substep-seg").forEach(btn => {
      btn.onclick = () => {
        const targetSi = Number(btn.dataset.si);
        if (targetSi <= si || st.subDone[subKey(m, targetSi)] || st.subDone[subKey(m, targetSi - 1)]) {
          clkSfx();
          st.subStep[m.id] = targetSi;
          renderMission(false);
        }
      };
    });

    panel.querySelectorAll(".opt-btn").forEach(btn => {
      btn.onclick = () => {
        const oi = Number(btn.dataset.oi);
        st.subPick[key] = oi;
        if (step.revealOnAny) st.predRevealed = true;
        if (oi === step.ans) {
          okSfx();
          st.subStatus[key] = "ok";
          st.subDone[key] = true;
          if (isLastSub) st.solved[m.id] = true;
          renderWork();
          renderTask(false);
          updateTopUI();
        } else {
          errSfx();
          st.subStatus[key] = "err";
          if (step.revealOnAny) renderWork();
          renderTask(false);
        }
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

    document.getElementById("btnStepContinue").onclick = () => {
      if (!canContinue && !(step.kind === "action" && step.check(st))) return;
      clkSfx();
      if (!isLastSub) {
        st.subStep[m.id] = si + 1;
        renderMission(false);
      } else if (!isLastMission) {
        goToMission(st.idx + 1, true);
      } else {
        document.getElementById("btnDone").click();
      }
    };

    if (step.kind === "action" && step.check(st)) updateActionStepStatus();

    if (focusTitle) {
      const isMob = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
      const t = document.getElementById(isMob ? "mobileTaskTitle" : "taskTitle");
      if (t && t.focus) t.focus({ preventScroll: true });
    }
  }

  function resetCurrentTask() {
    clkSfx();
    const m = MISSIONS[st.idx];
    delete st.solved[m.id];
    st.subStep[m.id] = 0;
    m.steps.forEach((_, idx) => {
      const k = subKey(m, idx);
      delete st.subDone[k];
      delete st.subPick[k];
      delete st.subStatus[k];
    });
    if (m.mode === "domain") { st.domTestX = 9; st.domSeenLow = false; st.domSeenHigh = false; }
    if (m.mode === "move") { st.moveM = 0; st.moveN = 0; }
    if (m.mode === "predict") st.predRevealed = false;
    if (m.mode === "trial") { st.trialA = 1; st.trialB = 1; st.trialSaved = []; }
    if (m.mode === "counter") st.counterX = 1;
    if (m.mode === "proof") { st.proofX2 = 2; st.proofMoved = false; }
    if (m.mode === "context") { st.priceX = 1000; st.seenPrices = new Set([1000]); }
    renderMission(false);
  }

  function renderMission(focusTitle) {
    updateTopUI();
    renderWork();
    renderTask(focusTitle);
  }

  function goToMission(nextIdx, focusTitle) {
    if (nextIdx < 0 || nextIdx >= MISSIONS.length) return;
    clkSfx();
    st.idx = nextIdx;
    renderMission(focusTitle);
  }

  // ── Sekme ve Gezinme Bağlantıları ──────────────────────────────
  document.querySelectorAll(".stage-tab").forEach(btn => {
    btn.onclick = () => {
      const gi = Number(btn.dataset.group);
      const firstUnsolved = GROUPS[gi].find(mi => !st.solved[MISSIONS[mi].id]);
      goToMission(firstUnsolved !== undefined ? firstUnsolved : GROUPS[gi][0], true);
    };
  });

  document.getElementById("btnPrevMission").onclick = () => goToMission(st.idx - 1, true);
  document.getElementById("btnNextMission").onclick = () => goToMission(st.idx + 1, true);

  // ── Tema, Ses ve Modal Yönetimi ────────────────────────────────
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
    btn.onclick = () => { userThemeOverride = true; clkSfx(); applyTheme(st.theme === "light" ? "dark" : "light", true); };
  });

  document.getElementById("btnSound").onclick = e => { st.sound = !st.sound; e.target.textContent = st.sound ? "🔊" : "🔇"; };

  const introModal = document.getElementById("introModal");
  const helpModal = document.getElementById("helpModal");
  const doneModal = document.getElementById("doneModal");
  let activeModal = null, lastTrigger = null;

  function getFocusable(modal) {
    return Array.from(modal.querySelectorAll('button:not([disabled]), [href], select:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  }
  function openModal(modal, focusEl, triggerEl) {
    lastTrigger = triggerEl || null; activeModal = modal; modal.hidden = false;
    if (focusEl && focusEl.focus) focusEl.focus();
  }
  function closeModal(modal, fallbackEl) {
    modal.hidden = true;
    const target = fallbackEl || lastTrigger;
    if (activeModal === modal) { activeModal = null; lastTrigger = null; }
    if (target && target.focus) target.focus();
  }

  document.getElementById("btnHelp").onclick = () => {
    clkSfx(); openModal(helpModal, document.getElementById("helpTitle"), document.getElementById("btnHelp"));
  };
  document.getElementById("btnCloseHelp").onclick = () => { clkSfx(); closeModal(helpModal); };
  helpModal.addEventListener("click", e => { if (e.target === helpModal) closeModal(helpModal); });

  // Giriş Başlangıç Sorusu
  document.querySelectorAll(".hook-opt-btn").forEach(btn => {
    btn.onclick = () => {
      clkSfx();
      const pick = btn.dataset.hook;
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

  const startFn = () => {
    clkSfx(); st.started = true;
    closeModal(introModal, document.querySelector(".stage-tab"));
    requestAnimationFrame(drawActiveCanvas);
  };
  document.getElementById("btnSkipHook").onclick = startFn;
  document.getElementById("btnStart").onclick = startFn;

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
