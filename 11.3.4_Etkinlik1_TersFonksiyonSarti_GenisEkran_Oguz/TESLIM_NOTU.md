# Teslim Notu — MAT.11.3.4 Etkinlik 1: Üstel Fonksiyonun Tersi Ne Zaman Fonksiyondur?

Bu belge geliştirme/denetim teslim notudur; öğrenci arayüzünde gösterilmez.

## Kimlik ve Sözleşme Bilgileri
- **Ders Kitabı Bölümü:** MEB 11. sınıf matematik ders kitabı — *4.2. Üstel Fonksiyonların Ters Fonksiyonları*, **4. Uygulama (Tablo 1–3, s. 268–270)**
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Rehberli Keşif ve Kavram Pekiştirme Etkinliği
- **Üretim Sözleşmesi Kimliği (`uretim_sozlesmesi_id`):** `8f55fe81f1e2a041fbca`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03` (`completion.js` -> `sinyalYolla()`, payload: `{ completion: true }`, alıcı: `parent.frames[*].onCompleted`)

## Etkinlik Mimarisi (3 Aşama)
1. **Keşfet: Değer Kümesi ve Örtenlik Laboratuvarı:** `g(x) = 2ˣ`, `h(x) = 5ˣ + 1`, `p(x) = 3 · 2ˣ − 1` fonksiyonları ile `ℝ`, `ℝ⁺`, `(1, ∞)`, `(−1, ∞)` değer kümeleri karşılaştırılır; tıklanabilir değer tablosu `(x, y) ↔ (y, x)` nokta çiftlerini grafikte öne çıkarır.
2. **Grafikle Uygulama (`Soru 1` ve `Soru 2`):**
   - `Soru 1`: Koordinat düzleminde `g(x) = 2ˣ` üzerindeki `(0, 1)`, `(1, 2)`, `(2, 4)` noktalarının `y = x` doğrusuna göre simetriklerini tıklayarak (veya klavye `x`/`y` seçicileriyle) işaretleme; doğru yanıtta `g⁻¹(x) = log₂x` grafiği çizilir.
   - `Soru 2`: `k(x) = 5ˣ + 1` için örtenliği sağlayan değer kümesini canlı grafik desteğiyle belirleme.
3. **Pekiştirme Soruları (`Soru 3`, `Soru 4`, `Soru 5`):** Örtenlik karşılaştırması, grafikli azalan/ötelenmiş üstel fonksiyon değer kümesi (`n(x) = −(1/3)ˣ + 2`) ve öğrenci yorumunda hata ayıklama.

## Erişilebilirlik ve Bireysel Öğrenme Desteği
- Her soruda açık başlık ve numara (`Soru 1`–`Soru 5`), açılır `İpucu Göster` kutusu ve açıklayıcı geri bildirim.
- Çok sorulu aşamalar slayt düzeninde (`Soru 1–2` ve `Soru 3–5`) her ekranda tek soru olacak şekilde ilerler; her sorunun kendi **Kontrol Et** / **Seçimi Temizle** düğmeleri ve durum göstergeli slayt seçicileri bulunur. Mobil ve tablet görünümde grafikler kontrollerin/seçeneklerin üstünde (`order: -1`) yer alır.
- Tüm grafiklerde lejant grafiğin üstünde ayrı şeritte (masaüstü ve mobilde sıfır çakışma).
- Fare olmadan kullanım (`Soru 1` klavye `x`/`y` seçicisi), modal odak tuzağı, `prefers-color-scheme` + `#btnTheme` / `#btnModalTheme`, kalın/dik yerel MathML kesirler (`<math><mfrac linethickness="1.6px">`), sıfır harici kütüphane.
- `#btnDone` her zaman etkindir ve click işleyicisinin sonunda `if` bloğu dışında koşulsuz `sinyalYolla();` çağırır.
- **Geniş Ekran Sürüm Notu:** Bu klasör `11.3.4_Etkinlik1_TersFonksiyonSarti_Oguz` etkinliğinin `%90` genişlik (`min(90vw, 1680px)`), `%95` ekran yüksekliğine tek ekranda sığdırma (`max-height: calc(95dvh - 48px)` + esnek grafik/panel boyutları), sınırlı dinamik punto (`clamp(..., vmin, ...)`) ve tam satır genişliği uygulanan ayrı sürümüdür; orijinal klasör değiştirilmemiştir.
