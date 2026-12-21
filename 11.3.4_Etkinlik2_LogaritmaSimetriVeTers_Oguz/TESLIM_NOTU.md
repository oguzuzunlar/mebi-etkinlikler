# Teslim Notu — MAT.11.3.4 Etkinlik 2: Üstel Fonksiyonun Tersi: Logaritmik Fonksiyon ve Grafik Simetrisi

Bu belge geliştirme/denetim teslim notudur; öğrenci arayüzünde gösterilmez.

## Kimlik ve Sözleşme Bilgileri
- **Ders Kitabı Bölümü:** MEB 11. sınıf matematik ders kitabı — *4.2. Üstel Fonksiyonların Ters Fonksiyonları*, **Tablo 5, 8. Örnek, 10. Örnek, Kontrol Noktası ve Alıştırmalar (s. 270–274, 277–278)**
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Rehberli Keşif ve Kavram Pekiştirme Etkinliği
- **Üretim Sözleşmesi Kimliği (`uretim_sozlesmesi_id`):** `8f55fe81f1e2a041fbca`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03` (`completion.js` -> `sinyalYolla()`, payload: `{ completion: true }`, alıcı: `parent.frames[*].onCompleted`)

## Etkinlik Mimarisi (3 Aşama)
1. **Keşfet: y = x Simetrisi ve Artanlık-Azalanlık Laboratuvarı:** `1/3`, `1/2`, `2`, `e (ln)` ve `3` tabanları ile `x₀` sürgüsü kullanılarak üstel referans fonksiyon ile tersi olan logaritmik referans fonksiyonun `y = x` doğrusuna göre simetrisi, `P(x₀, y₀)` / `P′(y₀, x₀)` nokta çifti ve artanlık-azalanlık ilişkisi incelenir.
2. **Cebirsel Ters ve Eşleştirme (`Soru 1` ve `Soru 2` — Slayt Düzeni):**
   - `Soru 1`: `p: ℝ → (−1, ∞), p(x) = 3 · 2ˣ − 1` fonksiyonunun tersini 3 adımda oluşturma; doğru çözümde `p⁻¹(x) = log₂((x + 1)/3)` grafiği ve `y = x` simetrisi çizilir.
   - `Soru 2`: `g(x) = eˣ + 1`, `m(x) = 2ˣ⁺¹`, `n(x) = 5 · (1/3)ˣ` fonksiyonlarını harf ipucu içermeyen 4 ters kural kartıyla tıkla-eşleştirme; kontrol sonrası grafik üzerinde simetri doğrulaması yapılır.
3. **Pekiştirme Soruları (`Soru 3`, `Soru 4`, `Soru 5` — Slayt Düzeni):**
   - `Soru 3`: `f(x) = ln x` ve `g(x) = log₁/₂x` grafik ve artanlık-azalanlık yorumu.
   - `Soru 4`: `f(x) = 3ˣ + 1` grafiğinin `y = x` doğrusuna göre simetriği olan `h` fonksiyonunun tanım kümesi ve cebirsel kuralını okuma.
   - `Soru 5`: `f(x) = 2⁴ˣ⁻¹` fonksiyonunun tersi hesaplanırken yapılan işaret hatasını ayıklama.

## Erişilebilirlik ve Tasarım Standartları
- Çok sorulu aşamalar slayt düzeninde (`Soru 1–2` ve `Soru 3–5`) her ekranda tek soru olacak şekilde ilerler; her sorunun kendi **Kontrol Et** / **Seçimi Temizle** düğmeleri, durum göstergeli slayt seçicileri ve açılır **İpucu Göster** kutusu bulunur.
- Tüm grafiklerde lejant grafiğin üstünde ayrı şeritte yer alır; mobil ve tablet görünümde (`max-width: 900px`) grafikler kontrollerin/seçeneklerin üstünde (`order: -1`) gösterilir.
- Modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), `prefers-color-scheme` + `#btnTheme` / `#btnModalTheme`, kalın ve dik yerel MathML kesirler (`<math><mfrac linethickness="1.6px">`), sıfır harici kütüphane.
- `#btnDone` her zaman etkindir ve click işleyicisinin sonunda `if` bloğu dışında koşulsuz `sinyalYolla();` çağırır.
