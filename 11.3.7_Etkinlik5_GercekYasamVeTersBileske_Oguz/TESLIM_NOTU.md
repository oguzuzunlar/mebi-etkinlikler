# Teslim Notu — 11.3.7 Etkinlik 5: Gerçek Yaşamda Bileşke ve Ters Fonksiyonla Bileşke

- **uretim_sozlesmesi_id:** `925790edbea0c782ca39`
- **program_kanit_paketi_id:** `68c49af829e11a745886`
- **kapsam_plani_id:** `7023db8607316f0e5abc`
- **Hedef Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Ders Kitabı Dayanağı:** 11. Sınıf Matematik — 5. Tema, 5.1. Fonksiyonların Bileşkesi (s. 333, 337–338, 341–342, 348–349)
- **Kanal / Modül:** MEBİ Bireysel Öğrenme — Etkinliklerle Öğren
- **Tema Varsayılanı:** Gündüz açılış + isteğe bağlı gece modu (`#btnTheme`, `#btnModalTheme`)

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)
| gorev_id | Süreç Bileşeni | Öğrenci Eylemi | Destek Durumu | Zorunlu Muhakeme |
|---|---|---|---|---|
| E5-G1 | (1) Bileşenleri belirler, (2) İlişkileri belirler | Üç gerçek yaşam zincir modelinde (balon, indirim+KDV, adım-kalori) sürgüyü hareket ettirir | Rehberli keşif | Ara değişken ile sonuç değişkeni arasındaki zincir ilişkiyi izler |
| E5-G2 (Soru 1) | (3) Sembolik dile dönüştürür | Petrol sızıntısı yayılmasında `r(4)`, `A(r(4))` ve `(A ∘ r)(t)` ifadelerini seçer | İpucu isteğe bağlı | Kareköklü ve karesel modelleri zincirleyip cebirsel temsili oluşturur |
| E5-G3 (Soru 2) | (4) Varsayımlar geliştirir, (5) Örüntüleri geneller | `f = f⁻¹` özelliğine sahip rasyonel fonksiyon için 6 ve 7 kez bileşke değerlerini belirler | İpucu isteğe bağlı | Tek-çift tekrar örüntüsünü geneller |
| E5-G4 (Soru 3) | (6) Önermeleri doğrular | Ardışık %10 ve %20 indirim için *"toplam %30"* yorumunu değerlendirir | İpucu isteğe bağlı | İkinci indirimin `0,9x` tabanına uygulandığını göstererek `%28` sonucunu doğrular |
| E5-G5 (Soru 4) | (2) İlişkileri belirler, (3) Sembolik dile dönüştürür | Doğrusal grafiklerden `(f ∘ g⁻¹)(4)` değerini okur | İpucu isteğe bağlı | `g⁻¹(4) = 2` ters grafik okumasını `f(2) = 2` ile birleştirir |

## Tamamlanma Sinyali
- `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` çağrısını dış `try/catch` bloğuyla yapar.
- `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz `sinyalYolla();` çağrılır.
