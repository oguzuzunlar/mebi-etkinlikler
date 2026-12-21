# Teslim Notu — MAT.11.3.7 Etkinlik 2

- **Etkinlik Başlığı:** Sıralanabilir Fonksiyon Makinesi
- **Öğrenme Çıktısı:** MAT.11.3.7 — Fonksiyonların bileşkelerine ilişkin muhakeme yapabilme
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Etkileşimli Etkinlik (sürükle-bırak + tıklama/klavye erişilebilir makine rayı, çevrimdışı)
- **Tamamlanma Sözleşmesi:** `mebi-tamamlama-2026-10-03`

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)

| Aşama | Görev | Öğrenci Eylemi | Matematiksel Kanıt | Destek Düzeyi |
|---|---|---|---|---|
| Sırala ve Hedefe Ulaş | `m0` | `x + 3` ve `2x` bloklarını sıralayarak `x = 4 → 14` elde etme | `4 → 7 → 14` (ters sıra `11` uyarısı) | İpuçlu + canlı zincir |
| Sırala ve Hedefe Ulaş | `m1` | 3 blok arasından ikisini seçip sıralayarak `h(3) = 4` ve `h(1) = 0` sağlama | `x − 1` ardından `x²` ⇒ `(x − 1)²` | İpuçlu + test sürgüsü |
| Kural ve Grafik Kur | `m2` | Canlı grafikte `A(3, 0)` ve `B(4, 2)` noktalarından geçen doğruyu kurma | `x − 3` ardından `2x` ⇒ `2x − 6` | İpuçlu + hedef halkaları |
| Kural ve Grafik Kur | `m3` | Tepe `T(2, 0)` ve `P(0, 4)` noktalarından geçen parabolü kurma | `x − 2` ardından `x²` ⇒ `(x − 2)²` | İpuçlu + canlı grafik |
| Ayrıştır ve Gerekçelendir | `m4` | `h(x) = √(2x + 1)` kuralını iki makine bloğuna ayrıştırma | `1. Blok: 2x + 1`, `2. Blok: √x` | İpuçlu + test sürgüsü |
| Ayrıştır ve Gerekçelendir | `m5` | `Sırayı Değiştir` ile değişme istisnasını bulma ve gerekçe seçme | `2x` ve `3x` (her iki sırada `6x`); çarpmanın değişme özelliği özel durumdur | İpuçlu + isteğe bağlı özet notu |

## Teknik Notlar
- Hem sürükle-bırak hem de tıklama/klavye (boşluk/Enter + `⇄ Sırayı Değiştir` butonu) ile tam erişilebilir.
- Grafiklerde 4 eksen ucunda dolu ok ve sonsuza giden uçlarda açık-V chevron ok; dik kalınlıklı yerel MathML (`<sqrt>`), `buton`/`sürgü`/saygılı çoğul hitap, iç kodsuz arayüz, otomatik açık/koyu tema senkronu, modal odak tuzağı, `#btnDone` sonunda koşulsuz `sinyalYolla();`.
- Doğrulama PowerShell ile yapıldı; canlı tarayıcı görsel testi çalıştırılmadı.
