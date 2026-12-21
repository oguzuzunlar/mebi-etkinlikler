# Teslim Notu — 11.3.7 Etkinlik 3: Bileşke Fonksiyon İşlemi ve Tanım Kümesi

- **uretim_sozlesmesi_id:** `925790edbea0c782ca39`
- **program_kanit_paketi_id:** `68c49af829e11a745886`
- **kapsam_plani_id:** `7023db8607316f0e5abc`
- **Hedef Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Ders Kitabı Dayanağı:** 11. Sınıf Matematik — 5. Tema, 5.1. Fonksiyonların Bileşkesi (s. 327–335)
- **Kanal / Modül:** MEBİ Bireysel Öğrenme — Etkinliklerle Öğren
- **Tema Varsayılanı:** Gündüz açılış + isteğe bağlı gece modu (`#btnTheme`, `#btnModalTheme`)

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)
| gorev_id | Süreç Bileşeni | Öğrenci Eylemi | Destek Durumu | Zorunlu Muhakeme |
|---|---|---|---|---|
| E3-G1 | (1) Bileşenleri belirler, (2) İlişkileri belirler | İki kademeli işlem hattında fonksiyon çifti, sıra (`g ∘ f` / `f ∘ g`) ve giriş değerini değiştirir | Rehberli keşif | İç çıktının dış tanım kümesine girip girmediğini tanım kümesi koşuluyla ilişkilendirir |
| E3-G2 (Soru 1) | (1) Bileşenleri belirler, (2) İlişkileri belirler | `f` ve `g` tablolarından `(g ∘ f)(x)` değerlerini ve tanımsız durumu belirler | İpucu isteğe bağlı | Tablodan ara çıktıyı okuyup dış tanım kümesinde varlığını kontrol eder |
| E3-G3 (Soru 2) | (2) İlişkileri belirler | Doğrusal grafiklerden `(g ∘ f)(2)` ve `(f ∘ g)(4)` değerlerini iki adımda belirler | İpucu isteğe bağlı | Grafik okumasını sırayla iki kez zincirler |
| E3-G4 (Soru 3) | (3) Sembolik dile dönüştürür | `f(x) = 2x − 3`, `g(x) = x² + 1` için `(f ∘ g)(x)` ve `(g ∘ f)(x)` cebirsel temsillerini seçer | İpucu isteğe bağlı | Bileşke sırasının cebirsel temsile etkisini ve tam kare açılımını ayırt eder |
| E3-G5 (Soru 4) | (5) Örüntüleri geneller, (6) Önermeleri doğrular | `[2, ∞)` iddiasını `f(x) ≤ 3` koşuluyla değerlendirir | İpucu isteğe bağlı | `√(x − 2) ≤ 3 ⇒ x ≤ 11` eşitsizliğini kurarak tanım kümesini `[2, 11]` olarak düzeltir |

## Kapsam Notu
Bu etkinlik **bileşke kavramı, işlem sırası, tablo/grafik okuması ve tanım kümesi** boyutlarına odaklanır. Nitel özellikler ve cebirsel ispat **Etkinlik 4**'te; gerçek yaşam zincir modellemesi ve ters fonksiyonlu bileşke **Etkinlik 5**'te ele alınmıştır.

## Tamamlanma Sinyali
- `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` çağrısını dış `try/catch` bloğuyla yapar.
- `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz `sinyalYolla();` çağrılır.
- Bu teslim notundaki teknik kontroller dosya/sözdizimi/matematik doğrulamasıdır; gerçek LMS/SCORM kaydı ayrı test gerektirir.
