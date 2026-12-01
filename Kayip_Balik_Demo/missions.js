/* Kayıp Balık Demo — 10 Seviyelik Üstel Fonksiyon Yolculuğu
   Kaynak: MEB 11. Sınıf Matematik Ders Kitabı — 4.1. Üstel Fonksiyonlar ve Nitel Özellikleri (s. 248–266)
   Öncüllük tavanı: Yalnız 11. sınıf 4.1 araçları (logaritma, limit, türev, asimptot YOK)
   Dizgi: Yerel MathJax ile dik (\mathrm) matematiksel yazım; italik YOK.
   Hız: Zorluğa göre uyarlanmış (Kolay: 58–62 px/sn, Orta: 46–48 px/sn, Zor/İşlemli: 36–38 px/sn) */

window.MISSIONS = [
  {
    id: 1,
    reef: "Mercan Koyu",
    speed: 62,
    grace: 1.8,
    question: "Gerçek sayılardan gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}\\)) tanımlı fonksiyonlardan hangileri üstel referans fonksiyondur?",
    sub: "Üstel referans fonksiyon tanımına uygun baloncukları yakalayınız.",
    targets: [
      {
        label: "f(x) = 3^x",
        tex: "\\mathrm{f}(\\mathrm{x}) = 3^{\\mathrm{x}}",
        correct: true,
        why: "Tabanı \\(3 \\in \\mathbb{R}^{+}\\) ve \\(3 \\neq 1\\) olduğundan üstel referans fonksiyondur."
      },
      {
        label: "g(x) = (1/5)^x",
        tex: "\\mathrm{g}(\\mathrm{x}) = \\left(\\dfrac{1}{5}\\right)^{\\mathrm{x}}",
        correct: true,
        why: "Tabanı \\(\\frac{1}{5} \\in \\mathbb{R}^{+}\\) ve \\(\\frac{1}{5} \\neq 1\\) olduğundan üstel referans fonksiyondur."
      },
      {
        label: "h(x) = 1^x",
        tex: "\\mathrm{h}(\\mathrm{x}) = 1^{\\mathrm{x}}",
        correct: false,
        why: "\\(\\mathrm{h}(\\mathrm{x}) = 1^{\\mathrm{x}}\\) sabit fonksiyondur; üstel referans fonksiyonda taban \\(1\\) olamaz."
      },
      {
        label: "p(x) = (−2)^x",
        tex: "\\mathrm{p}(\\mathrm{x}) = (-2)^{\\mathrm{x}}",
        correct: false,
        why: "Üstel referans fonksiyonda taban pozitif olmalıdır; \\(-2 \\notin \\mathbb{R}^{+}\\) olduğundan üstel referans fonksiyon değildir."
      }
    ]
  },
  {
    id: 2,
    reef: "Yosun Bahçesi",
    speed: 60,
    grace: 1.8,
    question: "Gerçek sayılardan pozitif gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}^{+}\\)) tanımlı üstel referans fonksiyonlardan hangileri artandır?",
    sub: "Artan özellik gösteren üstel referans fonksiyon baloncuklarını yakalayınız.",
    targets: [
      {
        label: "f(x) = e^x",
        tex: "\\mathrm{f}(\\mathrm{x}) = \\mathrm{e}^{\\mathrm{x}}",
        correct: true,
        why: "Euler sayısı \\(\\mathrm{e} \\approx 2{,}7182 > 1\\) olduğundan \\(\\mathrm{f}(\\mathrm{x}) = \\mathrm{e}^{\\mathrm{x}}\\) artandır."
      },
      {
        label: "g(x) = 2^x",
        tex: "\\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}}",
        correct: true,
        why: "Tabanı \\(2 > 1\\) olduğundan \\(\\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}}\\) artandır."
      },
      {
        label: "h(x) = (1/4)^x",
        tex: "\\mathrm{h}(\\mathrm{x}) = \\left(\\dfrac{1}{4}\\right)^{\\mathrm{x}}",
        correct: false,
        why: "Tabanı \\(0 < \\frac{1}{4} < 1\\) aralığında olduğundan \\(\\mathrm{h}\\) fonksiyonu azalandır."
      },
      {
        label: "p(x) = (2/3)^x",
        tex: "\\mathrm{p}(\\mathrm{x}) = \\left(\\dfrac{2}{3}\\right)^{\\mathrm{x}}",
        correct: false,
        why: "Tabanı \\(0 < \\frac{2}{3} < 1\\) aralığında olduğundan \\(\\mathrm{p}\\) fonksiyonu azalandır."
      }
    ]
  },
  {
    id: 3,
    reef: "Güneşli Sığlık",
    speed: 48,
    grace: 2.2,
    question: "Gerçek sayılardan gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}\\)) tanımlı fonksiyonlardan hangilerinin sıfırı yoktur ve değerleri daima pozitiftir?",
    sub: "Tanımlı olduğu aralıkta daima pozitif değer alan baloncukları yakalayınız.",
    targets: [
      {
        label: "h(x) = 3·2^(x+1)",
        tex: "\\mathrm{h}(\\mathrm{x}) = 3 \\cdot 2^{\\mathrm{x}+1}",
        correct: true,
        why: "Görüntü kümesi \\((0, \\infty)\\) olduğundan \\(\\mathrm{h}\\) fonksiyonu daima pozitiftir ve sıfırı yoktur."
      },
      {
        label: "q(x) = 4^(−x) + 1",
        tex: "\\mathrm{q}(\\mathrm{x}) = 4^{-\\mathrm{x}} + 1",
        correct: true,
        why: "Görüntü kümesi \\((1, \\infty)\\) olduğundan \\(\\mathrm{q}\\) fonksiyonu daima pozitiftir ve sıfırı yoktur."
      },
      {
        label: "t(x) = 2^x − 4",
        tex: "\\mathrm{t}(\\mathrm{x}) = 2^{\\mathrm{x}} - 4",
        correct: false,
        why: "\\(\\mathrm{t}(2) = 0\\) olduğundan \\(\\mathrm{x} = 2\\) sıfırı vardır ve \\(\\mathrm{x} < 2\\) için negatif değer alır."
      },
      {
        label: "r(x) = −2^x",
        tex: "\\mathrm{r}(\\mathrm{x}) = -2^{\\mathrm{x}}",
        correct: false,
        why: "Görüntü kümesi \\((-\\infty, 0)\\) olduğundan \\(\\mathrm{r}\\) fonksiyonu daima negatif değerler alır."
      }
    ]
  },
  {
    id: 4,
    reef: "İnci Mağarası",
    speed: 38,
    grace: 2.8,
    question: "Gerçek sayılardan gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}\\)) tanımlı fonksiyonlardan hangilerinin grafiği \\(\\mathrm{x}\\) eksenini keser (sıfırı vardır)?",
    sub: "Sıfırı bulunan üstel fonksiyon baloncuklarını belirleyip yakalayınız.",
    targets: [
      {
        label: "t(x) = 2^x − 4",
        tex: "\\mathrm{t}(\\mathrm{x}) = 2^{\\mathrm{x}} - 4",
        correct: true,
        why: "\\(2^{\\mathrm{x}} - 4 = 0\\) eşitliğinden \\(\\mathrm{t}\\) fonksiyonunun sıfırı \\(\\mathrm{x} = 2\\) olur."
      },
      {
        label: "n(x) = 2^(3x) − 1",
        tex: "\\mathrm{n}(\\mathrm{x}) = 2^{3\\mathrm{x}} - 1",
        correct: true,
        why: "\\(2^{3\\mathrm{x}} - 1 = 0\\) eşitliğinden \\(\\mathrm{n}\\) fonksiyonunun sıfırı \\(\\mathrm{x} = 0\\) olur."
      },
      {
        label: "p(x) = −2^(−x) + 8",
        tex: "\\mathrm{p}(\\mathrm{x}) = -2^{-\\mathrm{x}} + 8",
        correct: true,
        why: "\\(-2^{-\\mathrm{x}} + 8 = 0\\) eşitliğinden \\(\\mathrm{p}\\) fonksiyonunun sıfırı \\(\\mathrm{x} = -3\\) olur."
      },
      {
        label: "f(x) = 2^x + 3",
        tex: "\\mathrm{f}(\\mathrm{x}) = 2^{\\mathrm{x}} + 3",
        correct: false,
        why: "Görüntü kümesi \\((3, \\infty)\\) olduğundan \\(\\mathrm{f}(\\mathrm{x}) = 0\\) yapan gerçek sayı yoktur."
      }
    ]
  },
  {
    id: 5,
    reef: "Turkuaz Akıntı",
    speed: 46,
    grace: 2.3,
    question: "Gerçek sayılardan gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}\\)) tanımlı fonksiyonlardan hangilerinin görüntü kümesi \\((1, \\infty)\\) aralığıdır?",
    sub: "Görüntü kümesi \\((1, \\infty)\\) olan üstel fonksiyon baloncuklarını yakalayınız.",
    targets: [
      {
        label: "h(x) = 3·2^(x−4) + 1",
        tex: "\\mathrm{h}(\\mathrm{x}) = 3 \\cdot 2^{\\mathrm{x}-4} + 1",
        correct: true,
        why: "\\(\\mathrm{k} = 3 > 0\\) ve \\(\\mathrm{s} = 1\\) olduğundan görüntü kümesi \\((1, \\infty)\\) olur."
      },
      {
        label: "q(x) = 4^(−x) + 1",
        tex: "\\mathrm{q}(\\mathrm{x}) = 4^{-\\mathrm{x}} + 1",
        correct: true,
        why: "\\(\\mathrm{k} = 1 > 0\\) ve \\(\\mathrm{s} = 1\\) olduğundan görüntü kümesi \\((1, \\infty)\\) olur."
      },
      {
        label: "r(x) = −2^x + 1",
        tex: "\\mathrm{r}(\\mathrm{x}) = -2^{\\mathrm{x}} + 1",
        correct: false,
        why: "\\(\\mathrm{k} = -1 < 0\\) ve \\(\\mathrm{s} = 1\\) olduğundan görüntü kümesi \\((-\\infty, 1)\\) aralığıdır."
      },
      {
        label: "g(x) = 2^(x+1)",
        tex: "\\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}+1}",
        correct: false,
        why: "\\(\\mathrm{k} = 1 > 0\\) ve \\(\\mathrm{s} = 0\\) olduğundan görüntü kümesi \\((0, \\infty)\\) aralığıdır."
      }
    ]
  },
  {
    id: 6,
    reef: "Denizyıldızı Geçidi",
    speed: 46,
    grace: 2.3,
    question: "Gerçek sayılardan gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}\\)) tanımlı fonksiyonlardan hangilerinin görüntü kümesi \\((-\\infty, 4)\\) aralığıdır?",
    sub: "Görüntü kümesi \\((-\\infty, 4)\\) olan üstel fonksiyon baloncuklarını yakalayınız.",
    targets: [
      {
        label: "f(x) = −2^x + 4",
        tex: "\\mathrm{f}(\\mathrm{x}) = -2^{\\mathrm{x}} + 4",
        correct: true,
        why: "\\(\\mathrm{k} = -1 < 0\\) ve \\(\\mathrm{s} = 4\\) olduğundan görüntü kümesi \\((-\\infty, 4)\\) olur."
      },
      {
        label: "g(x) = −3·(1/2)^x + 4",
        tex: "\\mathrm{g}(\\mathrm{x}) = -3 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\mathrm{x}} + 4",
        correct: true,
        why: "\\(\\mathrm{k} = -3 < 0\\) ve \\(\\mathrm{s} = 4\\) olduğundan görüntü kümesi \\((-\\infty, 4)\\) olur."
      },
      {
        label: "h(x) = 2^(−x) + 4",
        tex: "\\mathrm{h}(\\mathrm{x}) = 2^{-\\mathrm{x}} + 4",
        correct: false,
        why: "\\(\\mathrm{k} = 1 > 0\\) ve \\(\\mathrm{s} = 4\\) olduğundan görüntü kümesi \\((4, \\infty)\\) aralığıdır."
      },
      {
        label: "p(x) = 2^x − 4",
        tex: "\\mathrm{p}(\\mathrm{x}) = 2^{\\mathrm{x}} - 4",
        correct: false,
        why: "\\(\\mathrm{k} = 1 > 0\\) ve \\(\\mathrm{s} = -4\\) olduğundan görüntü kümesi \\((-4, \\infty)\\) aralığıdır."
      }
    ]
  },
  {
    id: 7,
    reef: "Derin Kanyon",
    speed: 36,
    grace: 2.8,
    question: "Gerçek sayılardan gerçek sayılara (\\(\\mathbb{R} \\to \\mathbb{R}\\)) tanımlı türetilmiş üstel fonksiyonlardan hangileri tüm \\(\\mathbb{R}\\) için artandır?",
    sub: "Verilen türetilmiş üstel fonksiyonların artanlık ve azalanlık durumunu inceleyiniz.",
    targets: [
      {
        label: "p(x) = −2^(−x) + 8",
        tex: "\\mathrm{p}(\\mathrm{x}) = -2^{-\\mathrm{x}} + 8",
        correct: true,
        why: "\\(\\mathrm{a} = 2 > 1\\), \\(\\mathrm{k} < 0\\) ve \\(\\mathrm{m} < 0\\) olduğundan \\(\\mathrm{p}\\) fonksiyonu artandır."
      },
      {
        label: "u(x) = (1/2)^(−x) + 2",
        tex: "\\mathrm{u}(\\mathrm{x}) = \\left(\\dfrac{1}{2}\\right)^{-\\mathrm{x}} + 2",
        correct: true,
        why: "\\(0 < \\mathrm{a} < 1\\), \\(\\mathrm{k} > 0\\) ve \\(\\mathrm{m} < 0\\) olduğundan \\(\\mathrm{u}\\) fonksiyonu artandır."
      },
      {
        label: "h(x) = −3·2^x + 1",
        tex: "\\mathrm{h}(\\mathrm{x}) = -3 \\cdot 2^{\\mathrm{x}} + 1",
        correct: false,
        why: "\\(\\mathrm{a} = 2 > 1\\), \\(\\mathrm{k} < 0\\) ve \\(\\mathrm{m} > 0\\) olduğundan \\(\\mathrm{h}\\) fonksiyonu azalandır."
      },
      {
        label: "q(x) = 4^(−x) + 1",
        tex: "\\mathrm{q}(\\mathrm{x}) = 4^{-\\mathrm{x}} + 1",
        correct: false,
        why: "\\(\\mathrm{a} = 4 > 1\\), \\(\\mathrm{k} > 0\\) ve \\(\\mathrm{m} < 0\\) olduğundan \\(\\mathrm{q}\\) fonksiyonu azalandır."
      }
    ]
  },
  {
    id: 8,
    reef: "Kristal Resif",
    speed: 36,
    grace: 2.8,
    question: "\\([-1, 3]\\) tanım aralığında tanımlı fonksiyonlardan hangilerinin bu aralıktaki maksimum değeri \\(8\\) olur?",
    sub: "Verilen tanım aralığında fonksiyonların aldığı en büyük değeri karşılaştırınız.",
    targets: [
      {
        label: "f(x) = 2^x",
        tex: "\\mathrm{f}(\\mathrm{x}) = 2^{\\mathrm{x}}",
        correct: true,
        why: "Artan olduğundan maksimum değerini \\(\\mathrm{x} = 3\\) noktasında alır: \\(\\mathrm{f}(3) = 8\\)."
      },
      {
        label: "g(x) = 2·2^(x−1)",
        tex: "\\mathrm{g}(\\mathrm{x}) = 2 \\cdot 2^{\\mathrm{x}-1}",
        correct: true,
        why: "\\(\\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}}\\) olduğundan \\([-1, 3]\\) aralığında maksimum değeri \\(\\mathrm{g}(3) = 8\\) olur."
      },
      {
        label: "h(x) = (1/2)^x",
        tex: "\\mathrm{h}(\\mathrm{x}) = \\left(\\dfrac{1}{2}\\right)^{\\mathrm{x}}",
        correct: false,
        why: "Azalan olduğundan maksimum değerini \\(\\mathrm{x} = -1\\) noktasında alır: \\(\\mathrm{h}(-1) = 2\\)."
      },
      {
        label: "p(x) = 2^x + 1",
        tex: "\\mathrm{p}(\\mathrm{x}) = 2^{\\mathrm{x}} + 1",
        correct: false,
        why: "Maksimum değerini \\(\\mathrm{x} = 3\\) noktasında alır: \\(\\mathrm{p}(3) = 9\\) olur."
      }
    ]
  },
  {
    id: 9,
    reef: "Altın Kumluk",
    speed: 48,
    grace: 2.2,
    question: "\\(\\mathrm{f}(\\mathrm{x}) = 2^{\\mathrm{x}}\\) üstel referans fonksiyonunun grafiğine yalnız öteleme uygulanarak elde edilen fonksiyonlar hangileridir?",
    sub: "Germe veya sıkıştırma içermeden yalnız öteleme ile oluşan baloncukları yakalayınız.",
    targets: [
      {
        label: "g(x) = 2^x − 2",
        tex: "\\mathrm{g}(\\mathrm{x}) = 2^{\\mathrm{x}} - 2",
        correct: true,
        why: "\\(\\mathrm{y}\\) ekseni boyunca negatif yönde \\(2\\) birim öteleme uygulanmıştır."
      },
      {
        label: "h(x) = 2^(x−3) + 1",
        tex: "\\mathrm{h}(\\mathrm{x}) = 2^{\\mathrm{x}-3} + 1",
        correct: true,
        why: "\\(\\mathrm{x}\\) ekseni boyunca pozitif yönde \\(3\\) birim, \\(\\mathrm{y}\\) ekseni boyunca pozitif yönde \\(1\\) birim öteleme uygulanmıştır."
      },
      {
        label: "r(x) = 3·2^x",
        tex: "\\mathrm{r}(\\mathrm{x}) = 3 \\cdot 2^{\\mathrm{x}}",
        correct: false,
        why: "\\(\\mathrm{k} = 3\\) katsayısı \\(3\\) kat dikey germe dönüşümü uygular."
      },
      {
        label: "n(x) = 2^(3x)",
        tex: "\\mathrm{n}(\\mathrm{x}) = 2^{3\\mathrm{x}}",
        correct: false,
        why: "\\(\\mathrm{m} = 3\\) katsayısı \\(3\\) kat yatay sıkıştırma dönüşümü uygular."
      }
    ]
  },
  {
    id: 10,
    reef: "Aile Resifi",
    speed: 58,
    grace: 2.0,
    question: "Zamana (\\(\\mathrm{t} \\ge 0\\)) bağlı verilen üstel modellerden hangileri artan bir değişimi ifade eder?",
    sub: "Zamanla artan üstel modelleri belirleyip baloncukları yakalayınız.",
    targets: [
      {
        label: "f(t) = 100 000·(1,02)^t",
        tex: "\\mathrm{f}(\\mathrm{t}) = 100\\,000 \\cdot (1{,}02)^{\\mathrm{t}}",
        correct: true,
        why: "Tabanı \\(1{,}02 > 1\\) olduğundan zamanla artan bir nüfus modelidir."
      },
      {
        label: "b(t) = 2^t",
        tex: "\\mathrm{b}(\\mathrm{t}) = 2^{\\mathrm{t}}",
        correct: true,
        why: "Tabanı \\(2 > 1\\) olduğundan her saniye iki katına çıkan artan bir bakteri modelidir."
      },
      {
        label: "s(t) = 500·(0,98)^t",
        tex: "\\mathrm{s}(\\mathrm{t}) = 500 \\cdot (0{,}98)^{\\mathrm{t}}",
        correct: false,
        why: "Tabanı \\(0 < 0{,}98 < 1\\) olduğundan zamanla azalan bir su seviyesi modelidir."
      },
      {
        label: "h(t) = 256·(1/2)^t",
        tex: "\\mathrm{h}(\\mathrm{t}) = 256 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\mathrm{t}}",
        correct: false,
        why: "Tabanı \\(0 < \\frac{1}{2} < 1\\) olduğundan zamanla azalan bir yarılanma modelidir."
      }
    ]
  }
];
