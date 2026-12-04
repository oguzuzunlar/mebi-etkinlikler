export const THEMES = {
  meadow: { name: 'Çayır', sky: ['#5fb4ff', '#dff3ff'], nightSky: ['#0f1c3d', '#243b6b'], grass: '#74c43a', dirt: '#8a5a2e', hills: ['#8fd16d', '#6fbf5a', '#52a84f'], sun: true, light: '#fff1cf', hemi: ['#cfe8ff', '#6a8f4a', 1.0] },
  desert: { name: 'Çöl', sky: ['#ff9f5a', '#ffe9b8'], nightSky: ['#2b1730', '#4f2842'], grass: '#e8c06a', dirt: '#b8793a', hills: ['#f0b36c', '#dd9a57', '#c9824a'], sun: true, light: '#ffe2b0', hemi: ['#ffe9c8', '#b07a3c', 1.0] },
  ice: { name: 'Buz Vadisi', sky: ['#69b9ff', '#eaf8ff'], nightSky: ['#0f1f3d', '#1f3b66'], grass: '#f4fbff', dirt: '#8fb9de', hills: ['#d7ebfa', '#b7d6f0', '#98c0e6'], sun: true, light: '#e6f3ff', hemi: ['#e8f6ff', '#7fa7cf', 1.0] },
  night: { name: 'Gece Gözlemevi', sky: ['#080c2b', '#3b2c73'], nightSky: ['#060920', '#2b1f59'], grass: '#3f7a63', dirt: '#2a3347', hills: ['#3a3f7a', '#2b3163', '#1e2450'], stars: true, light: '#9fb4ff', hemi: ['#6d7fd1', '#1d2745', 0.8] }
};

const W = (x, y, w, h) => ({ type: 'wood', x, y, w, h });
const R = (x, y, w, h) => ({ type: 'stone', x, y, w, h, fixed: true });
const P = (x, y, o = {}) => ({ x, y, ...o });
const BALLOON = { balloon: true };
// Taş kapı: eğri (x, yc) civarından, aralık (gap) kadar bir boşluktan geçmek zorunda.
const gate = (x, yc, gap, floor = 0, top = 12, w = 0.4) => [R(x, (floor + yc - gap / 2) / 2, w, yc - gap / 2 - floor), R(x, yc + gap / 2 + top / 2, w, top)];

export const LEVELS = [
  {
    id: 1, world: 'meadow', title: 'İlk Uçuş',
    story: 'Uzun zamandır yağmur yağmadı ve bahçeler kurudu. Leylek, gökyüzünde parlayan su damlalarını seçtiğiniz üstel fonksiyonun grafiği boyunca toplayacaktır; her damla bir fidanı yeşertir.',
    goal: 'Tabanı (a) seçiniz; leylek iki su damlasının da koordinatından geçsin.',
    math: 'f(x) = aˣ grafiği, a > 1 için artandır ve her zaman (0, 1) noktasından geçer.',
    explain: 'f(x) = 2ˣ için f(1) = 2 ve f(3) = 8 olduğundan grafik (1, 2) ve (3, 8) noktalarından geçer. a > 1 için f(x) = aˣ fonksiyonu artandır; a değeri büyüdükçe x > 0 için fonksiyonun artış hızı artar.',
    hints: ['Su damlalarının koordinatlarını inceleyiniz: x = 1 iken y = 2 olmalıdır.', 'a<sup>x</sup> ifadesinde x = 3 yazıp sonucun 8 olup olmadığını kontrol ediniz.'],
    floor: 0, view: { xmin: -3, xmax: 17, ymin: -1.5, ymax: 10.5 }, startX: 0,
    params: { a: { vals: [1 / 2, 2, 3, 4], def: 3 } },
    birds: 3, minShots: 1,
    solution: { a: 2 },
    pigs: [P(1, 2, BALLOON), P(3, 8, BALLOON)],
    blocks: [...gate(2, 4.6, 4.4, 0, 12, 0.6)]
  },
  {
    id: 2, world: 'meadow', title: 'Alçalan Yol',
    story: 'Bu kez leylek yüksekten başlıyor ve alçalıyor. Üç su damlası tek bir grafiğin üzerindedir.',
    goal: 'Uygun tabanı (a) seçiniz ve üç su damlasını da toplayınız.',
    math: '0 < a < 1 için f(x) = aˣ azalandır. Grafik yine (0, 1) noktasından geçer ve x eksenine yaklaşır ancak onu kesmez.',
    explain: 'f(x) = (1/2)ˣ için f(−1) = 2, f(0) = 1 ve f(1) = 1/2 olur. Taban 0 ile 1 arasında olduğu için fonksiyon azalandır.',
    hints: ['Su damlaları (−1, 2), (0, 1) ve (1, 1/2) noktalarındadır. Bu noktalardan hangisi tabanı doğrudan verir?', '(1/2)<sup>1</sup> = 1/2 ve (1/2)<sup>−1</sup> = 2 eşitliklerini deneyiniz.'],
    floor: 0, view: { xmin: -4, xmax: 16, ymin: -1.5, ymax: 10.5 }, startX: -2,
    params: { a: { vals: [1 / 4, 1 / 2, 2, 3], def: 2 } },
    birds: 3, minShots: 1,
    solution: { a: 0.5 },
    pigs: [P(-1, 2, BALLOON), P(0, 1, BALLOON), P(1, 0.5)],
    blocks: [W(7.5, 0.5, 1, 1), W(7.5, 1.5, 1, 1), W(9, 0.5, 1, 1)]
  },
  {
    id: 3, world: 'meadow', title: 'Yukarı Kaydır',
    story: 'Vadi derinleşti. Eğriyi aşağı veya yukarı öteleyerek su damlalarının hizasına getiriniz.',
    goal: 'Uygun s değerini seçerek üç su damlasını da toplayınız.',
    math: 'Grafiği s birim yukarı (s > 0) ya da aşağı (s < 0) ötelemek için fonksiyona s eklenir. Grafik y = s sınır doğrusuna yaklaşır ancak bu doğruyu kesmez.',
    explain: 'g(x) = 2ˣ − 1 grafiği, f(x) = 2ˣ grafiğinin 1 birim aşağı ötelenmişidir. g(1) = 1, g(2) = 3, g(3) = 7 olur ve grafiğin yaklaştığı sınır doğrusu y = −1’dir.',
    hints: ['Su damlası (1, 1) için 2<sup>1</sup> = 2 değerini hedef olan 1’e getirmek adına kaç eklemelisiniz?', 'Her noktada 2<sup>x</sup> değerini hedef y ile karşılaştırınız: 2, 4, 8 yerine 1, 3, 7 istenmektedir.'],
    floor: -2, view: { xmin: -3, xmax: 17, ymin: -3.5, ymax: 10 }, startX: 0,
    params: { s: { vals: [-3, -2, -1, 0, 1, 2, 3], def: 2 } },
    fixed: { a: 2 },
    birds: 3, minShots: 1,
    solution: { s: -1 },
    pigs: [P(1, 1, BALLOON), P(2, 3, BALLOON), P(3, 7, BALLOON)],
    blocks: [R(3.3, 9.3, 2.6, 0.5), W(10, -1.5, 1, 1), W(10, -0.5, 1, 1), W(11.1, -1.5, 1, 1)]
  },
  {
    id: 4, world: 'desert', title: 'Çöl Rüzgârı',
    story: 'Rüzgâr grafiği yana savuruyor. Başlangıç noktası sabittir ancak eğriyi sağa ya da sola öteleyebilirsiniz.',
    goal: 'g(x) = 2<sup>x + r</sup> fonksiyonu için r değerini bulunuz.',
    math: 'g(x) = aˣ⁺ʳ grafiği, f(x) = aˣ grafiğini r > 0 ise sola, r < 0 ise sağa |r| birim öteler.',
    explain: 'g(x) = 2ˣ⁺¹ için g(0) = 2, g(1) = 4, g(2) = 8 olur. 2ˣ⁺¹ = 2 · 2ˣ olduğundan bu dönüşüm, grafiğin sola 1 birim ötelenmesi ile dikeyde 2 katına gerilmesiyle aynı sonucu verir.',
    hints: ['(0, 2) noktasında 2<sup>x + r</sup> = 2 olmalıdır. Üs kaç olmalıdır?', 'x = 0 yazıldığında 2<sup>r</sup> = 2 eşitliği elde edilir.'],
    floor: -1, view: { xmin: -4, xmax: 16, ymin: -2.5, ymax: 10 }, startX: -3,
    params: { r: { vals: [-3, -2, -1, 0, 1, 2, 3], def: 0 } },
    fixed: { a: 2 },
    birds: 3, minShots: 1,
    solution: { r: 1 },
    pigs: [P(0, 2, BALLOON), P(1, 4, BALLOON), P(2, 8, BALLOON)],
    blocks: [...gate(-1.5, 0.707, 1, -1), W(12, -0.5, 1, 1), W(12, 0.5, 1, 1), W(13.1, -0.5, 1, 1)]
  },
  {
    id: 5, world: 'desert', title: 'Basamaklı Vaha',
    story: 'Su damlaları vahanın basamaklarının üstünde parlıyor. Grafiğin başlangıç çarpanını (k) ayarlayarak yüksekliği değiştiriniz.',
    goal: 'Uygun k değerini seçerek basamaklardaki üç su damlasını toplayınız.',
    math: 'g(x) = k · f(x) grafiği, f grafiğini düşeyde |k| kat gerer (|k| > 1) ya da sıkıştırır (0 < |k| < 1). g(0) = k olur.',
    explain: 'g(x) = 4 · (1/2)ˣ için g(1) = 2, g(2) = 1 ve g(3) = 1/2 bulunur. Her adımda değer yarıya iner; bu bir yarılanma modelidir.',
    hints: ['Su damlaları (1, 2), (2, 1) ve (3, 1/2) noktalarındadır. Üç noktada da değer her adımda yarıya inmektedir.', 'g(1) = 2 olması için k · (1/2) = 2 denklemini çözünüz.'],
    floor: 0, view: { xmin: -3, xmax: 17, ymin: -1.5, ymax: 10.5 }, startX: -1,
    params: { k: { vals: [1, 2, 4, 6], def: 2 } },
    fixed: { a: 0.5 },
    birds: 3, minShots: 1,
    solution: { k: 4 },
    pigs: [P(1, 2, BALLOON), P(2, 1), P(3, 0.5)],
    blocks: [W(2, 0.25, 0.9, 0.5), W(8, 0.5, 1, 1), W(8, 1.5, 1, 1), W(9.1, 0.5, 1, 1), W(9.1, 1.5, 1, 1)]
  },
  {
    id: 6, world: 'ice', title: 'Ayna Kanyonu',
    story: 'Leylek buzul uçurumundan süzülüyor. Hedeflerin konumunu inceleyerek uygun üstel fonksiyonu kurunuz.',
    goal: 'Uygun k ve s değerlerini birlikte seçerek üç su damlasını toplayınız.',
    math: 'k < 0 ise grafik x eksenine göre yansır. g(x) = −2ˣ + s için fonksiyon azalandır ve görüntü kümesi (−∞, s) olur.',
    explain: 'g(x) = −2ˣ + 9 için g(1) = 7, g(2) = 5 ve g(3) = 1 olur. Negatif k grafiği x eksenine göre yansıtır; +9 ise yukarı öteler. Grafiğin yaklaştığı sınır doğrusu y = 9’dur.',
    hints: ['Su damlaları ilerledikçe alçalmaktadır: eğri azalan olmalıdır. k değerinin işareti ne olmalıdır?', '(1, 7) noktası için −2<sup>1</sup> + s = 7 denklemini çözünüz.'],
    floor: -3, view: { xmin: -3, xmax: 17, ymin: -3.5, ymax: 10.5 }, startX: 0,
    params: { k: { vals: [-2, -1, -1 / 2, 1, 2], def: 1 }, s: { vals: [6, 7, 8, 9, 10], def: 6 } },
    fixed: { a: 2 },
    birds: 3, minShots: 1,
    solution: { k: -1, s: 9 },
    pigs: [P(1, 7, BALLOON), P(2, 5, BALLOON), P(3, 1)],
    blocks: [R(3, -1.25, 0.9, 3.5), R(-4.2, 2.5, 6, 11), W(8, -2.5, 1, 1), W(8, -1.5, 1, 1), W(9.2, -2.5, 1, 1)]
  }
];
