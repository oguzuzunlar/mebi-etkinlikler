# Teslim Notu — MAT.11.3.5 Logaritmik Fonksiyonların Grafik Dönüşümleri Simülasyonu

Bu belge geliştirme/denetim teslim notudur; öğrenci arayüzünde gösterilmez.

## Kimlik ve Sözleşme Bilgileri
- **Öğrenme Çıktısı:** `MAT.11.3.5` — $f(x) = \log_a x$ ($a > 0, a \neq 1, x > 0$) referans fonksiyonundan türetilen $g(x) = k \cdot f(mx \pm r) \pm s$ ($k, m, r, s \in \mathbb{R}, k \neq 0, m \neq 0$) logaritmik fonksiyonlarının nitel özellikleri
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — 2B Simülasyon
- **Üretim Sözleşmesi Kimliği (`uretim_sozlesmesi_id`):** `8f55fe81f1e2a041fbca`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03` (`completion.js` -> `sinyalYolla()`, payload: `{ completion: true }`, alıcı: `parent.frames[*].onCompleted`)

## Tasarım Kapsam Notu
Bu simülasyon, kullanıcının öğretim tasarımı tercihi doğrultusunda yalnızca **etkileşimli parametre manipülasyonu ve nitel özellik görselleştirmesi** sunar. Değerlendirme, varsayım kontrolü, hata ayıklama, doğrulama/ispat ve gerçek yaşam kullanışlılığı etkinlikleri ayrı materyallerde yürütüldüğünden bu modüle soru/sınav akışı eklenmemiştir.

## Kullanılan Matematiksel Araçlar (`kullanilan_matematiksel_araclar`)
- Logaritmik referans fonksiyon: $f(x) = \log_a x$ ($a > 0, a \neq 1, x > 0$), doğal logaritma ($\ln x$) ve onluk logaritma ($\log x$)
- Logaritmik fonksiyon dönüşümleri: yatay öteleme ($r$), y eksenine göre yansıma ve yatay gerilme/sıkıştırma ($m$), x eksenine göre yansıma ve dikey gerilme/sıkıştırma ($k$), dikey öteleme ($s$)
- Düşey asimptot / tanım sınırı: $x = -\dfrac{r}{m}$, tanım kümesi: $mx + r > 0$
- Görüntü kümesi: $\mathbb{R}$
- Artanlık-azalanlık: iki nokta karşılaştırması ($x_1 < x_2$) ve $a, k, m$ işaret ilişkisi
- Fonksiyonun sıfırı ($g(x) = 0$) ve işaret bölgeleri (4 durumlu pozitif aralık hesabı: `m > 0`/`m < 0` × `artan`/`azalan`)
- Yatay doğru testi ($y = c$) ile bire birlik ve örtenlik görselleştirmesi
- $g(-x)$ ve $-g(-x)$ yansımaları ile teklik-çiftlik incelemesi
- Üstel ters fonksiyon $g^{-1}(x) = \dfrac{a^{(x - s)/k} - r}{m}$ ve $y = x$ doğrusuna göre simetri
- Dik koordinat düzleminde ölçekleme, öteleme ve kesir/ondalık gösterimi

*(Ardıl kapsam veya program dışı araç kullanılmamıştır.)*

## Öğrenme Kanıtı ve Aktarım İzi (`aktarim_izi`)
| Bileşen / Özellik | Değiştirilebilir Girdi / Kontrol | Gözlenen Çıktı / Etkileşim | Dosya / Konum |
|---|---|---|---|
| Referans ve dönüştürülmüş fonksiyon | `a`, `k`, `m`, `r`, `s` sürgüleri ve `1/2`, `2`, `e (ln)`, `10` düğmeleri | `#stageRefRule`, `#formulaLive`, `#transformDesc` ve `#graphCanvas` eşzamanlı güncellenir | `index.html`, `app.js` (`mountControlsOnce`, `renderControls`, `buildTransformSummary`, `drawGraph`) |
| Tanım kümesi | `m`, `r` sürgüleri ve "Tanımlı Bölgeyi Grafikte İncele" | Tanımlı/tanımsız bölge taraması ve $x = -r/m$ sınır doğrusu | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Görüntü kümesi | `hudRangeSlider` | $P(x, y)$ noktasının y ekseni izdüşümü | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Artanlık-azalanlık | `hudMonoOff`, `hudMonoDx` | İki nokta ($A, B$) değişim okları ve artan/azalan bilgisi | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Sıfırı ve işareti | `a`, `k`, `m`, `r`, `s` sürgüleri | Sıfır noktası, $+$/$-$ bölgeleri ve 4 durumlu doğru pozitif aralık (`posRange`) | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Bire birlik ve örtenlik | `y = c` doğrusunu sürükleme veya `hudHline` sürgüsü | Tek kesişim noktası gösterimi | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Teklik-çiftlik | "Eksen ve Orijin Yansımalarını İncele" | $g(-x)$ ve $-g(-x)$ yansıma eğrileri | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Ters fonksiyon | `hudInvSlider` | $y = x$ doğrusu, $y = g^{-1}(x)$ eğrisi ve $P \leftrightarrow P'$ simetrik noktaları | `app.js` (`drawGraph`, `renderOverlayHud`) |
| Erişilebilirlik | Klavye pan/zoom (`Arrow*`, `+`, `−`, `0`), modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), odak dönüşü, `prefers-color-scheme` adaptif tema, `prefers-reduced-motion` | Fare olmadan kullanım, tutarlı odak ve otomatik gündüz/gece uyumu | `index.html`, `style.css`, `app.js` |
| MEBİ tamamlama sinyali | `#btnDone` tıklaması (koşulsuz, `disabled` yok, erken `return` yok) | Bilgilendirme modalı açılır ve `if` bloğu dışında `sinyalYolla();` çağrılır | `index.html`, `app.js`, `completion.js` |

## Bağımlılık Özeti
- **Harici / üçüncü taraf kütüphane:** Yok (`vendor/mathjax` kullanılmadığı için kaldırılmıştır).
- **Teknolojiler:** Saf yerel HTML5, CSS3, ES6 JavaScript, HTML5 Canvas 2D ve yerel MathML (`<math>`).
- **Ağ/CDN gereksinimi:** Yok; tamamen çevrimdışı çalışır.

## Bilinen Doğrulama Sınırları
- Kaynak kod düzeyinde sözdizimi, matematiksel aralık, sinyal çağrısı, odak tuzağı, tema dinleyicisi ve çevrimdışı bağımlılık kontrolleri yapılabilir.
- Gerçek tarayıcıda canlı görsel/kontrast/%200 büyütme/mobil testleri ve gerçek MEBİ LMS kayıt doğrulaması ayrıca yürütülmelidir.
