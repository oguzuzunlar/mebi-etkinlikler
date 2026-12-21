# Teslim Notu — MAT.11.3.7 Etkinlik 1

- **Etkinlik Başlığı:** Fonksiyonların Bileşkesi: Muhakeme Adımları
- **Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Kaynak Kitap Eşlemesi:** MEB 11. Sınıf Matematik Ders Kitabı (`1137.pdf`), 5.1 *Fonksiyonların Bileşkesi* (1. ve 2. Uygulama, 3. Örnek, 6. Örnek, Sıra Sizde 1; s. 327–352)
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — 4 Öğrenme Adımlı Pekiştirme Etkinliği (çevrimdışı, sıfır harici bağımlılık)
- **Sözleşme Kimliği (`uretim_sozlesmesi_id`):** `83c9743cafedc58b0d1d`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03`

## Öğrenme Adımları ve Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)

| Adım | Görev | Konum / Dosya | Öğrenci Eylemi | Matematiksel Kanıt | Destek Düzeyi |
|---|---|---|---|---|---|
| Çözümle | `m0` | `app.js` (`MISSIONS[0]`, `machine`) | Etkileşimli değer tablosu ve iki kutulu fonksiyon makinesinde ilk adımı izleyip son çıktıları seçme | `(f ∘ g)(2) = 6`, `(g ∘ f)(3) = 1` | İpuçlu + ilk adım görselleştirmesi |
| Çözümle | `m1` | `app.js` (`MISSIONS[1]`, `domain`) | Sınır sınama sürgüsüyle (`x ∈ [0, 24]`) `y = 4` sınırına göre tanımlı/tanımsız değerleri gözlemleme; tanım kümesi ve kural seçimi | `[5, 21]` ve `(g ∘ f)(x) = 3√(x − 5) + 5` (band ve kapalı eğri yalnız doğru kontrolden sonra çizilir) | İpuçlu + canlı sınır sınaması |
| Yorumla | `m2` | `app.js` (`MISSIONS[2]`, `move`) | `m` ve `n` sürgüleriyle `f(0) = 1` ve hedef `A(0, 5)`, `B(1, 7)` noktalarından geçen `(f ∘ g)(x)` doğrusunu oluşturma | `n = 1`, `m = 2` ⇒ `(f ∘ g)(x) = 2x + 5` | İpuçlu + yönlendirici hata kontrolü |
| Yorumla | `m3` | `app.js` (`MISSIONS[3]`, `predict`) | Önce tahmin seçip **Grafikte Sına** butonuyla `(f ∘ g)(x)` ve `(g ∘ f)(x)` ötelemelerini doğrulama | `g(x)` grafiği 3 birim aşağı ötelenir; tepe `(−1, −4)` | Tahmin → görsel sınama |
| Çıkarım Yap | `m4` | `app.js` (`MISSIONS[4]`, `trial`) | `a` ve `b` sürgüleriyle en az iki farklı yön bileşimi kaydedip artanlık-azalanlık kuralını genelleme | Aynı yönlüler → artan; zıt yönlüler → azalan | Örnek kaydı + açılır-kapanır nitel özellik özeti |
| Çıkarım Yap | `m5` | `app.js` (`MISSIONS[5]`, `counter`) | `x = 1` ortak noktasından hareketle sürgüyle veya grafikten sürükleyerek `x₀ ≠ 1` karşı örneği üretip gerekçesini seçme | Tek bir ortak nokta eşitlik kanıtlamaz; doğru kontrolde iki parabol oklarla çizilir | İpuçlu + karşı örnek koşulu |
| Doğrula ve İspatla | `m6` | `app.js` (`MISSIONS[6]`, `proof`) | Canlı sayısal eşitsizlik zincirini (`x₂` sürgüsü) izleyip üç adımlı cebirsel ispatı tamamlama | `x₁ < x₂ ⇒ f(x₁) > f(x₂) ⇒ g(f(x₁)) < g(f(x₂))` ⇒ `g ∘ f` artan | İpuçlu + canlı örnek eşlikçisi |
| Doğrula ve İspatla | `m7` | `app.js` (`MISSIONS[7]`, `context`) | En az iki farklı etiket fiyatı deneyerek %20 indirim ve 200 TL kupon sırasının etkisini karşılaştırma | `g ∘ f = 0,8x − 200`, `f ∘ g = 0,8x − 160` ⇒ önce %20 indirim her zaman 40 TL ekonomik | İpuçlu + fiyat karşılaştırma kartları |
| Doğrula ve İspatla | `m8` | `app.js` (`MISSIONS[8]`, `method`) | Sayısal sınama, grafik inceleme ve cebirsel ispat yöntemlerinin hangi durumda yeterli olduğunu seçme; isteğe bağlı özet notu | Genel kural için cebirsel ispat, çürütme için tek karşı örnek yeterlidir | İpuçlu + isteğe bağlı özet notu (otomatik puanlanmaz) |

## Teknik ve Erişilebilirlik Notları
- **İçerik Mimarisi:** `MEBI_Karesel_Fonksiyonlar.html` dosyasındaki 4 muhakeme öğrenme adımı (`Çözümle → Yorumla → Çıkarım Yap → Doğrula ve İspatla`) ve göreve özel sol etkileşimli araç / sağ görev kartı düzeni uyarlanmıştır; öğrenci arayüzünde iç kod (`MAT.11.3.7`, `KB2.4`, `MAB1` vb.) gösterilmez.
- **Grafik Standartları:** Dört eksen ucunda dolu ok başı, sonsuza giden eğri uçlarında açık-V chevron ok başı, sonlu kapalı uçlarda (`(5, 0)`, `(5, 5)`, `(21, 17)`) oksuz nokta, `drawSmartDotLabels` + `fmtPair`, lejant her zaman grafik üstünde.
- **Matematik Dizgisi:** Yerel ve dik kalınlıklı MathML (`<mfrac>`, `<msqrt>`), `.math-nowrap`, `display: block` seçenek butonları.
- **Tema ve Erişilebilirlik:** Otomatik açık/koyu tema uyumu (`prefers-color-scheme`) ve `#btnTheme` / `#btnModalTheme` senkronu, modal odak tuzağı (`Tab`/`Shift+Tab`/`Escape`), mobil düzen (`#mobileLead` görev başlığı → sahne → seçenekler).
- **MEBİ Tamamlanma Sinyali:** `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` taraması yapar; `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz çağrılır. Gerçek LMS kaydı bu yerel pakette doğrulanmamıştır.
- **Doğrulama Sınırı:** Kod, ID eşleşmesi, parantez dengesi, yasak ifade/iç kod taraması ve matematiksel kontroller PowerShell ile yapılmıştır; canlı tarayıcı görsel testi çalıştırılmamıştır.
