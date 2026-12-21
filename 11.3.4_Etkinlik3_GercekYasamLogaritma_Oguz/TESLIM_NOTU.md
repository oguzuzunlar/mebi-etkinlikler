# Teslim Notu — MAT.11.3.4 Etkinlik 3: Gerçek Yaşamda Logaritmik Ölçekler

Bu belge geliştirme/denetim teslim notudur; öğrenci arayüzünde gösterilmez.

## Kimlik ve Sözleşme Bilgileri
- **Ders Kitabı Bölümü:** MEB 11. sınıf matematik ders kitabı — *4.2. Üstel Fonksiyonların Ters Fonksiyonları*, **9. Örnek, Sıra Sizde 5, Sıra Sizde 6 (s. 273–275)**
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Rehberli Keşif ve Kavram Pekiştirme Etkinliği
- **Üretim Sözleşmesi Kimliği (`uretim_sozlesmesi_id`):** `8f55fe81f1e2a041fbca`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03` (`completion.js` -> `sinyalYolla()`, payload: `{ completion: true }`, alıcı: `parent.frames[*].onCompleted`)

## Etkinlik Mimarisi (3 Aşama)
1. **Keşfet: Logaritmik Ölçek Laboratuvarı:** `pH Skalası`, `Desibel (Ses)` ve `Richter Ölçeği` üzerinde sürgü değerleri değiştirilerek 10 katlık çarpımsal değişimlerin logaritmik ölçekte eşit adımlara (1 pH, +10 dB, +1 Richter) dönüşümü yatay gösterge ve grafik üzerinde gözlemlenir.
2. **Ölçek Hesaplamaları (`Soru 1` ve `Soru 2` — Slayt Düzeni):**
   - `Soru 1`: `[H⁺] = 10⁻⁴` ve `10⁻⁹ mol/L` çözeltilerinin pH değerlerini ve asit/baz durumlarını belirleme; kontrol sonrası pH skalası üzerinde işaretleme.
   - `Soru 2`: `L = 80 dB` ses şiddetini bulma ve `40 dB` kütüphane ortamıyla oranlayarak `10⁴ (10 000)` kat karşılaştırmasını yapma.
3. **Pekiştirme Soruları (`Soru 3`, `Soru 4`, `Soru 5` — Slayt Düzeni):**
   - `Soru 3`: `10⁴ mm` genliği mikrona çevirip (`10⁷ mikron`) Richter büyüklüğünü (`R = 7`) bulma.
   - `Soru 4`: `M(t) = 1000 · (0,6)ᵗ` antibiyotik modelinin ters fonksiyonunu yazma ve `216 mg` için süreyi (`3 saat`) belirleme.
   - `Soru 5`: Richter büyüklük farkını doğrusal sanan öğrenci yorumunda hata ayıklama.

## Erişilebilirlik ve Tasarım Standartları
- Çok sorulu aşamalar slayt düzeninde (`Soru 1–2` ve `Soru 3–5`) her ekranda tek soru olacak şekilde ilerler; her sorunun kendi **Kontrol Et** / **Seçimi Temizle** düğmeleri, durum göstergeli slayt seçicileri ve açılır **İpucu Göster** kutusu bulunur.
- Tüm grafiklerde lejant grafiğin üstünde ayrı şeritte yer alır; mobil ve tablet görünümde (`max-width: 900px`) grafikler kontrollerin/seçeneklerin üstünde (`order: -1`) gösterilir.
- Modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), `prefers-color-scheme` + `#btnTheme` / `#btnModalTheme`, kalın ve dik yerel MathML kesirler (`<math><mfrac linethickness="1.6px">`), sıfır harici kütüphane.
- `#btnDone` her zaman etkindir ve click işleyicisinin sonunda `if` bloğu dışında koşulsuz `sinyalYolla();` çağırır.
