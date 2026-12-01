/* Kayıp Balık Demo — 10 Seviyelik Üstel Fonksiyon Yolculuğu
   Kaynak: MEB 11. Sınıf Matematik Ders Kitabı — 4.1. Üstel Fonksiyonlar ve Nitel Özellikleri (s. 248–266)
   Öncüllük tavanı: Yalnız 11. sınıf 4.1 araçları (logaritma, limit, türev, asimptot YOK)
   Hız: Zorluğa göre uyarlanmış (Kolay: 58–62 px/sn, Orta: 46–48 px/sn, Zor/İşlemli: 36–38 px/sn) */

window.MISSIONS = [
  {
    id: 1,
    reef: "Mercan Koyu",
    speed: 62,
    grace: 1.8,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı fonksiyonlardan hangileri üstel referans fonksiyondur?",
    sub: "Üstel referans fonksiyon koşullarını (a ∈ ℝ⁺ ve a ≠ 1) sağlayan baloncukları yakalayınız.",
    targets: [
      { label: "f(x) = 3ˣ", correct: true, why: "Taban 3 ∈ ℝ⁺ ve 3 ≠ 1 olduğundan üstel referans fonksiyondur." },
      { label: "g(x) = (1/5)ˣ", correct: true, why: "Taban 1/5 ∈ ℝ⁺ ve 1/5 ≠ 1 olduğundan üstel referans fonksiyondur." },
      { label: "h(x) = 1ˣ", correct: false, why: "h(x) = 1ˣ sabit fonksiyondur; taban 1 olamaz." },
      { label: "p(x) = (−2)ˣ", correct: false, why: "Taban pozitif olmalıdır; −2 ≤ 0 olduğundan ℝ → ℝ üstel referans fonksiyon değildir." }
    ]
  },
  {
    id: 2,
    reef: "Yosun Bahçesi",
    speed: 60,
    grace: 1.8,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı üstel referans fonksiyonlardan hangileri artandır?",
    sub: "Taban değeri 1'den büyük olan (a > 1) baloncuklara yankı gönderiniz.",
    targets: [
      { label: "f(x) = eˣ", correct: true, why: "e ≈ 2,7182 > 1 olduğundan f(x) = eˣ artandır." },
      { label: "g(x) = 2ˣ", correct: true, why: "Taban 2 > 1 olduğundan g(x) = 2ˣ artandır." },
      { label: "h(x) = (1/4)ˣ", correct: false, why: "0 < 1/4 < 1 olduğundan h(x) = (1/4)ˣ azalandır." },
      { label: "p(x) = (2/3)ˣ", correct: false, why: "0 < 2/3 < 1 olduğundan p(x) = (2/3)ˣ azalandır." }
    ]
  },
  {
    id: 3,
    reef: "Güneşli Sığlık",
    speed: 48,
    grace: 2.2,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı fonksiyonlardan hangilerinin sıfırı yoktur ve değerleri daima pozitiftir?",
    sub: "x eksenini kesmeyen ve her x ∈ ℝ için pozitif değer alan baloncukları yakalayınız.",
    targets: [
      { label: "h(x) = 3·2ˣ⁺¹", correct: true, why: "Görüntü kümesi (0, ∞) olduğundan daima pozitiftir ve sıfırı yoktur." },
      { label: "q(x) = 4⁻ˣ + 1", correct: true, why: "Görüntü kümesi (1, ∞) olduğundan daima pozitiftir ve sıfırı yoktur." },
      { label: "t(x) = 2ˣ − 4", correct: false, why: "t(2) = 0 olduğundan x = 2 sıfırı vardır ve x < 2 için negatiftir." },
      { label: "r(x) = −2ˣ", correct: false, why: "k = −1 < 0 olduğundan r(x) = −2ˣ daima negatif değerler alır." }
    ]
  },
  {
    id: 4,
    reef: "İnci Mağarası",
    speed: 38,
    grace: 2.8,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı fonksiyonlardan hangilerinin grafiği x eksenini keser (sıfırı vardır)?",
    sub: "f(x) = 0 denklemini sağlayan bir x gerçek sayısı bulunan baloncukları yakalayınız.",
    targets: [
      { label: "t(x) = 2ˣ − 4", correct: true, why: "2ˣ − 4 = 0 için x = 2 sıfırı vardır." },
      { label: "n(x) = 2³ˣ − 1", correct: true, why: "2³ˣ − 1 = 0 için x = 0 sıfırı vardır." },
      { label: "p(x) = −2⁻ˣ + 8", correct: true, why: "−2⁻ˣ + 8 = 0 için x = −3 sıfırı vardır." },
      { label: "f(x) = 2ˣ + 3", correct: false, why: "2ˣ + 3 > 3 olduğundan grafiği x eksenini kesmez." }
    ]
  },
  {
    id: 5,
    reef: "Turkuaz Akıntı",
    speed: 46,
    grace: 2.3,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı fonksiyonlardan hangilerinin görüntü kümesi (1, ∞) aralığıdır?",
    sub: "k > 0 ve dikey ötelemesi s = 1 olan baloncukları belirleyiniz.",
    targets: [
      { label: "h(x) = 3·2ˣ⁻⁴ + 1", correct: true, why: "k = 3 > 0 ve s = 1 olduğundan görüntü kümesi (1, ∞) olur." },
      { label: "q(x) = 4⁻ˣ + 1", correct: true, why: "k = 1 > 0 ve s = 1 olduğundan görüntü kümesi (1, ∞) olur." },
      { label: "r(x) = −2ˣ + 1", correct: false, why: "k = −1 < 0 olduğundan görüntü kümesi (−∞, 1) aralığıdır." },
      { label: "g(x) = 2ˣ⁺¹", correct: false, why: "s = 0 olduğundan görüntü kümesi (0, ∞) aralığıdır." }
    ]
  },
  {
    id: 6,
    reef: "Denizyıldızı Geçidi",
    speed: 46,
    grace: 2.3,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı fonksiyonlardan hangilerinin görüntü kümesi (−∞, 4) aralığıdır?",
    sub: "Dikey yansıma (k < 0) ve s = 4 sınırına sahip baloncukları yakalayınız.",
    targets: [
      { label: "f(x) = −2ˣ + 4", correct: true, why: "k = −1 < 0 ve s = 4 olduğundan görüntü kümesi (−∞, 4) olur." },
      { label: "g(x) = −3·(1/2)ˣ + 4", correct: true, why: "k = −3 < 0 ve s = 4 olduğundan görüntü kümesi (−∞, 4) olur." },
      { label: "h(x) = 2⁻ˣ + 4", correct: false, why: "k = 1 > 0 olduğundan görüntü kümesi (4, ∞) aralığıdır." },
      { label: "p(x) = 2ˣ − 4", correct: false, why: "k = 1 > 0 ve s = −4 olduğundan görüntü kümesi (−4, ∞) aralığıdır." }
    ]
  },
  {
    id: 7,
    reef: "Derin Kanyon",
    speed: 36,
    grace: 2.8,
    question: "Gerçek sayılardan gerçek sayılara (ℝ → ℝ) tanımlı türetilmiş üstel fonksiyonlardan hangileri tüm ℝ'de artandır?",
    sub: "Taban (a) ile k ve m işaretlerinin artanlık üzerindeki etkisini birlikte değerlendiriniz.",
    targets: [
      { label: "p(x) = −2⁻ˣ + 8", correct: true, why: "a > 1, k < 0 ve m < 0 olduğundan p fonksiyonu artandır." },
      { label: "u(x) = (1/2)⁻ˣ + 2", correct: true, why: "0 < a < 1, k > 0 ve m < 0 olduğundan u fonksiyonu artandır." },
      { label: "h(x) = −3·2ˣ + 1", correct: false, why: "a > 1, k < 0 ve m > 0 olduğundan h fonksiyonu azalandır." },
      { label: "q(x) = 4⁻ˣ + 1", correct: false, why: "a > 1, k > 0 ve m < 0 olduğundan q fonksiyonu azalandır." }
    ]
  },
  {
    id: 8,
    reef: "Kristal Resif",
    speed: 36,
    grace: 2.8,
    question: "[−1, 3] aralığında tanımlı fonksiyonlardan hangilerinin bu aralıktaki maksimum değeri 8'dir?",
    sub: "Verilen kapalı aralıkta fonksiyonların aldığı en büyük değeri hesaplayınız.",
    targets: [
      { label: "f(x) = 2ˣ", correct: true, why: "Artan olduğundan maksimum değerini x = 3'te alır: f(3) = 8." },
      { label: "g(x) = 2·2ˣ⁻¹", correct: true, why: "g(x) = 2ˣ olduğundan [−1, 3] aralığında maksimum değeri g(3) = 8'dir." },
      { label: "h(x) = (1/2)ˣ", correct: false, why: "Azalan olduğundan maksimum değerini x = −1'de alır: h(−1) = 2." },
      { label: "p(x) = 2ˣ + 1", correct: false, why: "Maksimum değerini x = 3'te alır: p(3) = 9 olur." }
    ]
  },
  {
    id: 9,
    reef: "Altın Kumluk",
    speed: 48,
    grace: 2.2,
    question: "f(x) = 2ˣ grafiğine yalnız öteleme uygulanarak elde edilen fonksiyonlar hangileridir?",
    sub: "Germe veya sıkıştırma içermeden yalnız yatay/dikey ötelenmiş baloncukları yakalayınız.",
    targets: [
      { label: "g(x) = 2ˣ − 2", correct: true, why: "y ekseni boyunca negatif yönde 2 birim ötelemedir." },
      { label: "h(x) = 2ˣ⁻³ + 1", correct: true, why: "x ekseninde pozitif 3 birim, y ekseninde pozitif 1 birim ötelemedir." },
      { label: "r(x) = 3·2ˣ", correct: false, why: "k = 3 katsayısı 3 kat dikey germe uygular." },
      { label: "n(x) = 2³ˣ", correct: false, why: "m = 3 katsayısı 3 kat yatay sıkıştırma uygular." }
    ]
  },
  {
    id: 10,
    reef: "Aile Resifi",
    speed: 58,
    grace: 2.0,
    question: "Zamana (t ≥ 0) bağlı verilen üstel modellerden hangileri artan bir değişimi ifade eder?",
    sub: "Büyüme oranının tabana etkisine (a > 1) göre doğru baloncukları yakalayınız.",
    targets: [
      { label: "f(t) = 100 000·(1,02)ᵗ", correct: true, why: "Taban 1,02 > 1 olduğundan zamanla artan bir nüfus modelidir." },
      { label: "b(t) = 2ᵗ", correct: true, why: "Taban 2 > 1 olduğundan her saniye ikiye katlanan artan modeldir." },
      { label: "s(t) = 500·(0,98)ᵗ", correct: false, why: "Taban 0,98 < 1 olduğundan zamanla azalan bir su seviyesi modelidir." },
      { label: "h(t) = 256·(1/2)ᵗ", correct: false, why: "Taban 1/2 < 1 olduğundan zamanla azalan bir yarılanma modelidir." }
    ]
  }
];
