# Teslim Notu — MAT.11.3.5 Logaritmik Fonksiyonun İşlem Özellikleri Simülasyonu

Bu belge geliştirme/denetim teslim notudur; öğrenci arayüzünde gösterilmez.

## Kimlik ve Sözleşme Bilgileri
- **Öğrenme Çıktısı:** `MAT.11.3.5` — $f(x) = \log_a x$ ($a > 0, a \neq 1, x > 0$) logaritmik referans fonksiyonun işlem özellikleri
- **Ders Kitabı Karşılığı:** MEB 11. sınıf matematik ders kitabı (`1135.pdf`), *4.3. Logaritmik Fonksiyonlar ve Nitel Özellikleri* — **6. Uygulama ve Kontrol Noktası (s. 282–287)**
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — 2B Simülasyon
- **Üretim Sözleşmesi Kimliği (`uretim_sozlesmesi_id`):** `8f55fe81f1e2a041fbca`
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03` (`completion.js` -> `sinyalYolla()`, payload: `{ completion: true }`, alıcı: `parent.frames[*].onCompleted`)

## Tasarım Kapsam Notu
Bu simülasyon, `11.3.5_Simulasyon1_GrafikDonusumleri_Oguz` (5. ve 7. Uygulama) simülasyonunun tamamlayıcısı olarak **6. Uygulama (logaritmanın işlem özellikleri)** kapsamını görselleştirir. Kullanıcı tercihi doğrultusunda saf etkileşimli keşif/manipülasyon yapısında tasarlanmıştır; soru/sınav akışı ayrı etkinliklerde yürütülür.

## Kullanılan Matematiksel Araçlar (`kullanilan_matematiksel_araclar`)
- Çarpımın logaritması: $\log_a(b \cdot x) = \log_a b + \log_a x$ ($a, b, x > 0, a \neq 1$)
- Bölümün logaritması: $\log_a(x / b) = \log_a x - \log_a b$ ($a, b, x > 0, a \neq 1$)
- Kuvvetin logaritması: $\log_a(x^b) = b \cdot \log_a x$ ($a, x > 0, a \neq 1, b \in \mathbb{R}$)
- Taban ve sayının kuvveti: $\log_{a^m}(x^n) = \dfrac{n}{m} \cdot \log_a x$ ($a, x > 0, a \neq 1, m \neq 0, n \in \mathbb{R}$) ve özel durum $\log_{a^m} x = \dfrac{1}{m} \cdot \log_a x$
- Taban değiştirme: $\log_a x = \dfrac{\log_c x}{\log_c a}$ ($a, c, x > 0, a \neq 1, c \neq 1$) ile $\log_a b = \dfrac{1}{\log_b a}$, $\log_a b \cdot \log_b c = \log_a c$
- Üstel–logaritma ilişkisi: $a^{\log_a x} = x$ ($x > 0$), $\log_a 1 = 0$, $\log_a a = 1$ ve $a^{\log_b c} = c^{\log_b a}$

*(Ardıl kapsam veya program dışı araç kullanılmamıştır.)*

## Aktarım ve Etkileşim İzi (`aktarim_izi`)
| Bileşen / Özellik | Değiştirilebilir Girdi / Kontrol | Gözlenen Çıktı / Etkileşim | Dosya / Konum |
|---|---|---|---|
| Çarpımın logaritması | `a`, `b`, `x₀` sürgüleri | `f(x)` düz mavi ve `g(x)` kesikli turuncu çakışması + `+logₐb` dikey öteleme oku | `app.js` (`prod`) |
| Bölümün logaritması | `a`, `b`, `x₀` sürgüleri | `f(x)` ve `g(x)` çakışması + `−logₐb` dikey öteleme oku | `app.js` (`quot`) |
| Kuvvetin logaritması | `a`, `b`, `x₀` sürgüleri | `logₐ(xᵇ)` ve `b·logₐx` çakışması (`b = 0` için `y = 0` doğrusu) | `app.js` (`pow`) |
| Taban ve sayının kuvveti | `a`, `m`, `n`, `x₀` sürgüleri | `log_{aᵐ}(xⁿ)` ve `(n/m)·logₐx` çakışması (`m ≠ 0`) | `app.js` (`basepow`) |
| Taban değiştirme | `a`, `c`, `x₀` sürgüleri | `c` değiştikçe pay/payda değişir, oran sabit kalıp `logₐx` ile çakışır | `app.js` (`changebase`) |
| Üstel–logaritma ilişkisi | `a`, `x₀` sürgüleri | `x > 0` için `a^(logₐx)` ve `y = x` ışını çakışması + `(1, 0)`, `(a, 1)` noktaları | `app.js` (`explog`) |
| Eğri katman anahtarları | `f(x)`, `g(x)`, `Referans` onay kutuları | Eğriler tek tek açılıp kapatılarak çakışma doğrudan gözlemlenir | `app.js` (`mountHudOnce`) |
| Erişilebilirlik | Turuncu dolgulu SVG `i` bilgi düğmeleri, `.math-nowrap` satır içi ifadeler, klavye pan/zoom (`Arrow*`, `+`, `−`, `0`), modal odak tuzağı, sistem + manuel tema (`#btnTheme`, `#btnModalTheme`), `prefers-reduced-motion` | Fare olmadan kullanım, tutarlı odak ve okunaklı gündüz/gece görünümü | `index.html`, `style.css`, `app.js` |
| MEBİ tamamlama sinyali | `#btnDone` (koşulsuz, `disabled` yok, erken `return` yok) | Bilgilendirme modalı açılır ve `if` bloğu dışında `sinyalYolla();` çağrılır | `index.html`, `app.js`, `completion.js` |

## Bağımlılık Özeti
- **Harici / üçüncü taraf kütüphane:** Yok.
- **Teknolojiler:** Saf yerel HTML5, CSS3, ES6 JavaScript, HTML5 Canvas 2D ve yerel MathML (`<math>`).
- **Ağ/CDN gereksinimi:** Yok; tamamen çevrimdışı çalışır.
