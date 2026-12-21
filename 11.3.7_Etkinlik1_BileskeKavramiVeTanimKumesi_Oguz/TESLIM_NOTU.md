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
| `kesfet_bileske` | `index.html` (`#stagePanel_0`), `app.js` (`PAIRS`, `drawDiscover`) | Fonksiyon çifti ve giriş değeri seçip zincir tablosu ile grafiği karşılaştırma | `(f ∘ g)(x)` ve `(g ∘ f)(x)` ara değer/çıktı farkı ve `f ∘ g ≠ g ∘ f` gözlemi | Rehberli keşif |
| `q1` | `index.html` (`#cardQ1`), `app.js` (`Q1_TBL`, `Q1_STEPS`) | Etkileşimli değer tablosunda sütun vurgulayarak üç adımda bileşke hesabı | `(f ∘ g)(2) = 6`, `(g ∘ f)(3) = 1`, kesir sonucu `−7/2` | İpuçlu + adım bazlı geri bildirim |
| `q2` | `index.html` (`#cardQ2`), `app.js` (`Q2_STEPS`, `drawQ2`) | İç ve dış fonksiyon tanım kümesi koşullarını birleştirme | `x ≥ 5` ve `x ≤ 21` ⇒ `[5, 21]` aralığı, `(g ∘ f)(x) = 3√(x − 5) + 5` (grafikte kapalı uçlar) | İpuçlu + kontrol sonrası grafik kanıtı |
| `q3` | `index.html` (`#cardQ3`), `app.js` (`Q3_OPTIONS`) | `(f ∘ g)(k) = −5` denkleminde `k` gerçek sayısını belirleme | `4(k + 3) − 1 = −5` ⇒ `k = −4` | İpuçlu + açıklamalı geri bildirim |
| `q4` | `index.html` (`#cardQ4`), `app.js` (`Q4_OPTIONS`, `drawQ4`) | Parabol grafiklerinden yanlış önermeyi ayırt etme | Tepe noktaları ve değerler farklı olduğundan değişme özelliği geçerli değildir | İpuçlu + grafik kanıtı |
| `q5` | `index.html` (`#cardQ5`), `app.js` (`Q5_OPTIONS`) | Hatalı bileşke çözümünde ilk hatayı ve doğru sonucu bulma | 1. adımda `g(f(3))` yerine `f(g(3))` yazılmalı, doğru sonuç `15` | İpuçlu + açıklamalı geri bildirim |

## Teknik ve Erişilebilirlik Notları
- **Grafik Standartları:** Dört eksen ucunda dolu ok başı, sonsuza giden eğri uçlarında açık-V ok başı, sonlu kapalı uçlarda (`(0, 1)`, `(5, 0)`, `(5, 5)`, `(21, 17)`) ok başı olmadan nokta gösterimi ve çakışma önleyici `drawSmartDotLabels` + `fmtPair` etiketleme.
- **Matematik Dizgisi:** Yerel ve dik kalınlıklı MathML (`math`, `<mfrac linethickness="1.6px">`, `<msqrt>`), `.math-nowrap` satır bölünme koruması, `display: block` seçenek butonları.
- **Tema ve Erişilebilirlik:** Açık/koyu tema otomatik tarayıcı uyumu (`prefers-color-scheme`) ve `#btnTheme` / `#btnModalTheme` senkronu, modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), klavye odak göstergesi ve mobil üstte-grafik düzeni (`order: -1`).
- **MEBİ Tamamlanma Sinyali:** `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` taraması yapar; `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz çağrılır. Gerçek LMS kaydı bu yerel pakette doğrulanmamıştır.
- **Doğrulama Sınırı:** Kod, ID eşleşmesi, parantez dengesi, yasak ifade taraması ve matematiksel kontroller PowerShell ile yapılmıştır; canlı tarayıcı görsel testi çalıştırılmamıştır.
