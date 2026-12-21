# Teslim Notu — MAT.11.3.7 Simülasyon 2

- **Simülasyon Başlığı:** Geometrik Bileşke ve Sayı Doğrusu Köprüsü
- **Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — 2B Etkileşimli Simülasyon (çevrimdışı, sıfır harici bağımlılık)
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03`

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)

| Mod (`gorev_id`) | Değiştirilebilir Girdiler | Gözlenen Çıktılar ve Matematiksel İlişki | Erişilebilir Alternatif | Beceri / Tamamlama Sinyali |
|---|---|---|---|---|
| `bounce` | `g ∘ f` / `f ∘ g` sırası, 3 fonksiyon çifti (`p1..p3`), `x₀` sürgüsü, `İz bırak`, `Tam bileşke eğrisini göster`, `Oynat / Durdur` | 4 parçalı sekme ışını `(x₀, 0) → (x₀, u) → S(u, u) → (u, v) → P(x₀, v)`, biriken iz ve `y = x` yansıması | Sürgü yön tuşları, klavye ok tuşları, `prefers-reduced-motion` uyumlu adım taraması, `aria-live` HUD | Mod gezilme işareti (`1/2..2/2`) + koşulsuz `sinyalYolla()` |
| `lines` | 3 senaryo (`l1..l3`), `x₀` sürgüsü | `A → B → C` paralel sayı doğrularında tanım kümesi bantları, yeşil/mavi eşleme okları ve tanımsızlıkta kesilen kırmızı ok + `×` | Sürgü yön tuşları ve yazılı tanımsızlık gerekçesi | Mod gezilme işareti + koşulsuz `sinyalYolla()` |

## Teknik Notlar
- Dört eksen ucunda dolu ok, sonsuza giden eğri uçlarında chevron ok, sonlu kapalı uçta (`p3`: `(−2, 0)`) oksuz nokta, sayı doğrularının iki ucunda dolu ok.
- Dik kalınlıklı yerel MathML (`<sqrt>`), `buton`/`sürgü`/saygılı çoğul hitap, iç kodsuz arayüz, otomatik açık/koyu tema senkronu, modal odak tuzağı, `#btnDone` sonunda koşulsuz `sinyalYolla();`.
- Doğrulama PowerShell ile yapıldı; canlı tarayıcı görsel testi çalıştırılmadı.
