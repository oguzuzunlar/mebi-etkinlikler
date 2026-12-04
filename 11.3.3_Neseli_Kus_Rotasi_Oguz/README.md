# Üstel Fidan

11. sınıf **üstel fonksiyonlar ve grafik dönüşümleri** için, fizik tabanlı, 3 boyutlu tarayıcı oyunu (Maarif Modeli değerlerine uygun: çevre bilinci, sorumluluk, sürdürülebilirlik).

Leyleğin uçuş yolu, oyuncunun panelde kurup uçurduğu **g(x) = k · a^(m·x + r) + s** fonksiyonunun grafiğidir. Leylek bu rota boyunca gökyüzündeki su damlalarını toplar; her damla toplandığında zeminde bir fidan yeşerir. Tahta ve buz engeller yaprak ve ışık parçacıklarına dönüşür, kayalar leyleğin yolunu keser.

## Açma

`index.html` dosyasını Chrome, Edge veya Firefox'ta açın. Sunucu, internet ya da kurulum gerekmez (Three.js ve cannon-es `game.js` içine gömülüdür).

- Leyleği rampada sola sürükleyip bırakın (güç = çekme miktarı) ya da **UÇUR** / `Space` kullanın.
- `H` ipucu, `R` bölümü yeniden başlatır.
- Öğretmenler için: adrese `?all` ekleyerek (`index.html?all`) tüm bölümlerin kilidini açabilirsiniz.

## Bölümler ve kazanımlar

| # | Bölüm | Kazanım |
|---|-------|---------|
| 1 | İlk Uçuş | f(x)=aˣ, a>1 artan, (0,1) noktası |
| 2 | Alçalan Yol | 0<a<1 azalan, asimptot |
| 3 | Yukarı Kaydır | g(x)=aˣ+s, dikey öteleme, yatay asimptot y=s |
| 4 | Çöl Rüzgârı | g(x)=aˣ⁺ʳ, yatay öteleme |
| 5 | Basamaklı Vaha | g(x)=k·aˣ, dikey gerilme/sıkışma |
| 6 | Ayna Kanyonu | x-eksenine göre yansıma, öteleme, görüntü kümesi |
| 7 | Üç Farklı Rota | g(x)=f(mx), yatay sıkışma/gerilme, y-eksenine yansıma |
| 8 | Yarılanma Laboratuvarı | Gerçek yaşam: M(t)=M₀·(1/2)^(t/T), tüm dönüşümler |

Panelde seçtiğiniz fonksiyonun artan/azalan olması, yatay asimptotu ve görüntü kümesi görünür. Grafik **önceden gösterilmez**: fonksiyonu kurup uçurduktan sonra leylek rotasını çizerek uçar. Fidan yeşermezse analiz, fidan noktasının x'inde g(x)'in kaç olduğunu ve hedef y'yi gösterir (yön söylemez). Eğri bir fidan noktasının tam koordinatından geçerse **TAM HEDEF** bonusu verilir.

Yıldız: gereken uçuş sayısında 3, bir fazlasında 2, daha fazlasında 1. Fidanlar yeşerse de fonksiyon tam hedeften geçmediyse en fazla 2 yıldız alınır.

## Geliştirme

Kaynak kod `src/` altındadır. Yeniden derlemek için:

```
npm install
npm run build
```

`npm run check-levels` komutu, her parametre kombinasyonu için leyleğin yolunu simüle edip bölümlerin çözülebilirliğini ve en az uçuş sayısını doğrular.

Dosyalar: `src/main.js` (oyun döngüsü, fizik, arayüz), `src/levels.js` (bölüm verisi), `src/math.js` (fonksiyon ve biçimleme), `src/gfx.js` (Three.js sahnesi, karakterler, dokular), `src/audio.js` (Web Audio efektleri).
