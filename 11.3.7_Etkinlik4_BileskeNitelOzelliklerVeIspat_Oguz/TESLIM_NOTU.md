# Teslim Notu — 11.3.7 Etkinlik 4: Bileşke Fonksiyonların Nitel Özellikleri ve Cebirsel İspat

- **uretim_sozlesmesi_id:** `925790edbea0c782ca39`
- **program_kanit_paketi_id:** `68c49af829e11a745886`
- **kapsam_plani_id:** `7023db8607316f0e5abc`
- **Hedef Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Ders Kitabı Dayanağı:** 11. Sınıf Matematik — 5. Tema, 5.1. Fonksiyonların Bileşkesi (s. 339–348, 351)
- **Kanal / Modül:** MEBİ Bireysel Öğrenme — Etkinliklerle Öğren
- **Tema Varsayılanı:** Gündüz açılış + isteğe bağlı gece modu (`#btnTheme`, `#btnModalTheme`)

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)
| gorev_id | Süreç Bileşeni | Öğrenci Eylemi | Destek Durumu | Zorunlu Muhakeme |
|---|---|---|---|---|
| E4-G1 | (4) Varsayımlar geliştirir, (5) Örüntüleri geneller | 4×4 `f` ve `g` kombinasyonlarını seçerek `g ∘ f` grafiği ile dört nitel özelliği gözlemler | Rehberli keşif | Bileşen fonksiyonların özellik değişiminin bileşkeye etkisini karşılaştırır |
| E4-G2 (Soru 1) | (4) Varsayımlar geliştirir, (5) Örüntüleri geneller | 4 satırlık nitel özellik tahmin tablosunu doldurur | İpucu isteğe bağlı | Artanlık-azalanlık, teklik-çiftlik ve ekstremum dönüşümü kurallarını geneller |
| E4-G3 (Soru 2) | (6) Önermeleri doğrular veya ispatlar | Azalan `f` ve artan `g` için `g ∘ f` azalandır önermesinin 3 ispat adımını seçer | İpucu isteğe bağlı | Evrensel niceleyici ve eşitsizlik yönü zincirini doğru kurar |
| E4-G4 (Soru 3) | (2) İlişkileri belirler | `h(x) = (x − 2)² − 1` grafiğinden yanlış nitel özellik ifadesini belirler | İpucu isteğe bağlı | Simetri ekseninin `x = 2` olduğunu görerek çiftlik iddiasını eler |
| E4-G5 (Soru 4) | (6) Önermeleri doğrular veya ispatlar | *"g bire bir değilse g ∘ f her zaman bire bir değildir"* iddiasını karşı-örnekle değerlendirir | İpucu isteğe bağlı | Görüntü kümesi kısıtlamasıyla karşı-örnek oluşturma mantığını kullanır |

## Tamamlanma Sinyali
- `completion.js` içinde `sinyalYolla()` fonksiyonu `parent.frames[*].onCompleted({ completion: true })` çağrısını dış `try/catch` bloğuyla yapar.
- `#btnDone` tıklama işleyicisinin sonunda `if` bloğu dışında koşulsuz `sinyalYolla();` çağrılır.
