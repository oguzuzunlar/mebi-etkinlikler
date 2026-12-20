# Teslim Notu — MAT.11.3.4 Üstel Fonksiyonların Ters Fonksiyonları Etkinliği

Bu belge geliştirme/denetim teslim notudur; öğrenci arayüzünde gösterilmez.

## Kimlik ve Sözleşme Bilgileri
- **Ders Kitabı Bölümü:** MEB 11. sınıf matematik ders kitabı — *4.2. Üstel Fonksiyonların Ters Fonksiyonları* (s. 267–278)
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Sade Etkileşimli Pekiştirme Etkinliği
- **Üretim Sözleşmesi Kimliği (`uretim_sozlesmesi_id`):** `8f55fe81f1e2a041fbca`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03` (`completion.js` -> `sinyalYolla()`, payload: `{ completion: true }`, alıcı: `parent.frames[*].onCompleted`)

## Tasarım İlkesi ve Kapsam Özeti
Etkinlik bilişsel yükü düşük tutacak biçimde yalnızca bölümün **4 çekirdek kavramına** odaklanır; tek ekranda yalnız aktif adım görünür:
1. **Tersinin Fonksiyon Olma Şartı (s. 268–271):** Bire bir ve örten olma koşulu üzerinden 4 üstel fonksiyon değerlendirmesi.
2. **Üstel ve Logaritmik Ters Eşleştirme (s. 271, 273–274):** `aᶜ = b ⇔ c = logₐb` ve doğal logaritma (`ln x`) dâhil 4 eşleştirme çifti.
3. **`y = x` Simetrisi ve Artanlık-Azalanlık (s. 272, 277 Kontrol Noktası):** `a = 2` ve `a = 1/2` için etkileşimli grafik + 3 özlü karar maddesi.
4. **Gerçek Yaşam Uygulamaları (s. 274–275):** pH ölçeği ve Richter ölçeği olmak üzere 2 sade uygulama + `Kontrol Noktası` özeti.

## Kullanılan Matematiksel Araçlar (`kullanilan_matematiksel_araclar`)
- Üstel referans fonksiyon `f(x) = aˣ` (`a > 0, a ≠ 1`) ve bire bir / örten olma koşulları
- Tanım kümesi, değer kümesi ve görüntü kümesi ilişkisi
- Logaritmik referans fonksiyon `f⁻¹(x) = logₐx` ve doğal logaritmik referans fonksiyon `ln x`
- `aᶜ = b ⇔ c = logₐb` gösterim dönüşümü
- `y = x` doğrusuna göre simetri ve artanlık-azalanlık (`a > 1` artan, `0 < a < 1` azalan)
- Onluk logaritma ile pH (`pH = −log₁₀[H⁺]`) ve Richter (`R = log₁₀d`) hesaplamaları

## Bağımlılık Özeti
- **Harici / üçüncü taraf kütüphane:** Yok.
- **Teknolojiler:** Saf yerel HTML5, CSS3, ES6 JavaScript, HTML5 Canvas 2D ve yerel kalın/dik MathML (`<math><mfrac linethickness="1.6px">`).
- **Ağ/CDN gereksinimi:** Yok; tamamen çevrimdışı çalışır.

## Bilinen Doğrulama Sınırları
- Kaynak kod düzeyinde matematiksel doğruluk, MEB terminolojisi, parantez dengesi, erişilebilirlik kuralları ve MEBİ tamamlanma sinyali doğrulanmıştır.
- Gerçek tarayıcıda canlı görsel/mobil/%200 büyütme ve LMS kayıt testi ayrıca yürütülmelidir.
