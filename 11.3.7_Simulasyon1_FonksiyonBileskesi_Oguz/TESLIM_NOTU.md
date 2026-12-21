# Teslim Notu — MAT.11.3.7 Simülasyon 1

- **Simülasyon Başlığı:** Fonksiyonların Bileşkesi Simülasyonu
- **Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Kaynak Kitap Eşlemesi:** MEB 11. Sınıf Matematik Ders Kitabı (`1137.pdf`), 5.1 *Fonksiyonların Bileşkesi* (1. ve 2. Uygulama, 3. Örnek, 6. Örnek; s. 327–346)
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — 2B Etkileşimli Simülasyon (saf keşif / manipülasyon, çevrimdışı, sıfır harici bağımlılık)
- **Sözleşme Kimliği (`uretim_sozlesmesi_id`):** `e7b2b1ddd04845a238da`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03`

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)

| Mod (`gorev_id`) | Değiştirilebilir Girdiler | Gözlenen Çıktılar ve Matematiksel İlişki | Erişilebilir Alternatif | Beceri / Tamamlama Sinyali |
|---|---|---|---|---|
| `order` | `a ∈ {−2, −1, 1, 2}`, `b ∈ [−4, 4]`, `p ∈ [−3, 3]`, `d ∈ [−3, 3]`, `x₀ ∈ [−3, 3]` | `(f ∘ g)(x) = a((x + p)² + d) + b`, `(g ∘ f)(x) = (ax + b + p)² + d`, 2 adımlı sayısal zincir ve `P`/`Q` noktaları | Klavye ok tuşları, sürgü yön tuşları, canlı `aria-live` HUD ve özet | Mod gezilme işareti (`1/5..5/5`) + koşulsuz `sinyalYolla()` |
| `domain` | `r ∈ [0, 8]`, `s ∈ [1, 5]`, `x₀ ∈ [0, 28]` | `f(x) = √(x − r)` (`x ≥ r`), `y = s` sınırı, `[r, r + s²]` aralığında kapalı uçlu `(g ∘ f)(x) = 3√(x − r) + 5` (oksuz sonlu uçlar) | Sürgü klavye kontrolü, yazılı tanımsızlık / sınır dışı geri bildirimi | Mod gezilme işareti + koşulsuz `sinyalYolla()` |
| `mono` | `a, c ∈ {−3, −2, −1, 1, 2, 3}`, `b, d ∈ [−3, 3]`, `x₂ ∈ [0, 3]` | `(g ∘ f)(x) = (a·c)x + (c·b + d)`, canlı eşitsizlik zinciri `−1 < x₂ ⇒ f(−1) ≶ f(x₂) ⇒ (g ∘ f)(−1) ≶ (g ∘ f)(x₂)` | Klavye okları, sürgü yön tuşları, yazılı yön özeti | Mod gezilme işareti + koşulsuz `sinyalYolla()` |
| `parity` | `f ∈ {x, x², x³, x + 1}`, `g ∈ {2x, x² − 1, x³, x + 2}`, `x₀ ∈ [0,5; 3]` | Simetrik `P(x₀)` ve `P′(−x₀)` noktaları, analitik teklik-çiftlik (`Çift`/`Tek`/`Ne tek ne çift`) ve bire birlik sonucu | Butonla seçim + canlı `aria-live` karşılaştırma özeti | Mod gezilme işareti + koşulsuz `sinyalYolla()` |
| `context` | `r ∈ [10, 50]` (`%`), `k ∈ [50, 400]` (`TL`), `x₀ ∈ [400, 2000]` (`TL`) | `(g ∘ f)(x) = (1 − r/100)x − k` ve `(f ∘ g)(x) = (1 − r/100)(x − k)` paralel doğruları; sabit fark `(r/100)·k TL` | Sürgü klavye kontrolü ve yazılı TL karşılaştırması | Mod gezilme işareti + koşulsuz `sinyalYolla()` |

## Teknik ve Erişilebilirlik Notları
- **Denetim Uyum Notu:** Saf manipülasyon/keşif simülasyonu olarak tasarlandığı için değerlendirme sorusu ve puanlama kilidi içermez; buna karşılık her modda değiştirilen girdi ↔ canlı matematiksel ilişki ↔ gözlenen temsil/sayısal çıktı bağlantısı eksiksizdir.
- **Grafik Standartları:** Dört eksen ucunda dolu ok başı, sonsuza giden eğri uçlarında açık-V chevron ok başı, sonlu kapalı uçlarda (`(r, 0)`, `(r, 5)`, `(r + s², 3s + 5)`, fiyat doğrularının sıfır kesimleri) oksuz nokta, `drawSmartDotLabels` + `fmtPair` etiketleme, lejant her zaman grafik üstünde, pan/zoom ve mobil dokunma kilidi (`#btnTouchPan`).
- **Matematik Dizgisi ve Dil:** Yerel ve dik kalınlıklı MathML (`<sqrt>`), `.math-nowrap`, saygılı çoğul hitap, `buton` ve `sürgü` terminolojisi; öğrenci arayüzünde iç kod (`MAT.11.3.7`, `KB2.`, `MAB1`) gösterilmez.
- **Tema ve Erişilebilirlik:** Otomatik açık/koyu tema uyumu (`prefers-color-scheme`) ve `#btnTheme` / `#btnModalTheme` senkronu, modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), her sürgüde isteğe bağlı `(i)` açıklama butonu.
- **MEBİ Tamamlanma Sinyali:** `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` taraması yapar; `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz çağrılır. Gerçek LMS kaydı bu yerel pakette doğrulanmamıştır.
- **Doğrulama Sınırı:** Kod, ID eşleşmesi, parantez dengesi, yasak ifade/iç kod taraması ve matematiksel doğrulamalar PowerShell ile yapılmıştır; canlı tarayıcı görsel testi çalıştırılmamıştır.
