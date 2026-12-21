# Teslim Notu — MAT.11.3.7 Etkinlik 1

- **Etkinlik Başlığı:** Fonksiyonların Bileşkesi ve Tanım Kümesi
- **Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Kaynak Kitap Eşlemesi:** MEB 11. Sınıf Matematik Ders Kitabı (`1137.pdf`), 5.1 *Fonksiyonların Bileşkesi* (1. Uygulama, Tablo 1–4, 2. Örnek, 3. Örnek, 6. Örnek, Sıra Sizde 1–2; s. 327–335, 346)
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Pekiştirme Etkinliği (çevrimdışı, sıfır harici bağımlılık)
- **Sözleşme Kimliği (`uretim_sozlesmesi_id`):** `83c9743cafedc58b0d1d`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03`

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)

| Görev | Konum / Dosya | Öğrenci Eylemi | Matematiksel Kanıt | Destek Düzeyi |
|---|---|---|---|---|
| `kesfet_bileske` | `index.html` (`#stagePanel_0`), `app.js` (`PAIRS`, `drawDiscover`) | Fonksiyon çifti ve giriş değeri seçme (sürgü veya grafik üzerinde sürükleme), isteğe bağlı `f` ve `g` referans katmanını açıp zincir tablosu ile açılır-kapanır nitel özellik özetini inceleme | `(f ∘ g)(x)` ve `(g ∘ f)(x)` ara değer/çıktı farkı ve `f ∘ g ≠ g ∘ f` gözlemi | Rehberli keşif |
| `q1` | `index.html` (`#cardQ1`), `app.js` (`Q1_TBL`, `Q1_STEPS`, `Q1_ERR_HINTS`) | Etkileşimli değer tablosunda sütun vurgulayarak üç adımda bileşke hesabı | `(f ∘ g)(2) = 6`, `(g ∘ f)(3) = 1`, kesir sonucu `−7/2` | İpuçlu + adım bazlı tanılayıcı geri bildirim |
| `q2` | `index.html` (`#cardQ2`), `app.js` (`Q2_STEPS`, `Q2_ERR_HINTS`, `renderQ2Probe`, `drawQ2`) | Sınır sınama sürgüsüyle (`x ∈ [0, 24]`) `y = 4` sınırına göre tanımlı/tanımsız değerleri gözlemleme ve iç-dış tanım kümesi koşullarını birleştirme | `x ≥ 5` ve `x ≤ 21` ⇒ `[5, 21]` aralığı, `(g ∘ f)(x) = 3√(x − 5) + 5` (`[5, 21]` bandı ve kapalı uçlar yalnız kontrol doğru geçince çizilir; yanıt öncesi cevap ifşası yoktur) | İpuçlu + adım bazlı tanılayıcı geri bildirim + kontrol sonrası grafik kanıtı |
| `q3` | `index.html` (`#cardQ3`), `app.js` (`Q3_OPTIONS`, `Q3_ERR_MAP`, `renderQ3Probe`, `drawQ3`) | `x = 1` ortak noktasından hareketle sürgüyle `x₀ ≠ 1` karşı örneği üretme ve gerekçesini seçme | Tek bir ortak nokta fonksiyonların aynı olduğunu kanıtlamaz; doğru kontrol sonrası iki parabol sonsuz uç oklarıyla çizilir | İpuçlu + karşı örnek koşulu + tanılayıcı geri bildirim |
| `q4` | `index.html` (`#cardQ4`), `app.js` (`Q4_OPTIONS`, `Q4_ERR_MAP`) | `(f ∘ g)(k) = −5` denkleminde `k` gerçek sayısını belirleme | `4(k + 3) − 1 = −5` ⇒ `k = −4` | İpuçlu + seçenek bazlı tanılayıcı geri bildirim |
| `q5` | `index.html` (`#cardQ5`), `app.js` (`Q5_OPTIONS`, `Q5_ERR_MAP`) | Hatalı bileşke çözümünde ilk hatayı ve doğru sonucu bulma; isteğe bağlı kendi cümleleriyle özetleme notu | 1. adımda `g(f(3))` yerine `f(g(3))` yazılmalı, doğru sonuç `15` (özet notu otomatik puanlanmaz) | İpuçlu + seçenek bazlı tanılayıcı geri bildirim |

## Teknik ve Erişilebilirlik Notları
- **Grafik Standartları:** Dört eksen ucunda dolu ok başı, sonsuza giden eğri uçlarında açık-V ok başı, sonlu kapalı uçlarda (`(0, 1)`, `(5, 0)`, `(5, 5)`, `(21, 17)`) ok başı olmadan nokta gösterimi, çakışma önleyici `drawSmartDotLabels` + `fmtPair` etiketleme ve `#discoverCanvas` üzerinde doğrudan tıklama/sürükleme.
- **İçerik Yönetimi:** `MEBI_Karesel_Fonksiyonlar.html` modelinden yalnız içerik yönetimi yaklaşımı uyarlanmıştır (grafikte sürükleme, açılır-kapanır nitel özellik özeti, isteğe bağlı referans eğrisi katmanı, sınır sınama sürgüsü, karşı örnek oluşturma, adım/seçenek bazlı tanılayıcı geri bildirim, isteğe bağlı yansıtıcı özet notu). Görsel kimlik, terminoloji, MathML ve grafik ok standartları önceki `11.3.4` etkinlik kurallarıyla birebir aynıdır.
- **Matematik Dizgisi:** Yerel ve dik kalınlıklı MathML (`math`, `<mfrac linethickness="1.6px">`, `<msqrt>`), `.math-nowrap` satır bölünme koruması, `display: block` seçenek butonları.
- **Tema ve Erişilebilirlik:** Açık/koyu tema otomatik tarayıcı uyumu (`prefers-color-scheme`) ve `#btnTheme` / `#btnModalTheme` senkronu, modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), klavye odak göstergesi ve mobil üstte-grafik düzeni (`order: -1`).
- **MEBİ Tamamlanma Sinyali:** `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` taraması yapar; `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz çağrılır. Gerçek LMS kaydı bu yerel pakette doğrulanmamıştır.
- **Doğrulama Sınırı:** Kod, ID eşleşmesi, parantez dengesi, yasak ifade/ifşa taraması ve matematiksel kontroller PowerShell ile yapılmıştır; canlı tarayıcı görsel testi çalıştırılmamıştır.
