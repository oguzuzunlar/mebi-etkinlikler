# Teslim Notu — Neşeli Kuş Rotası (v6)

## Üst Veri ve Sözleşme Bilgisi
- **Ürün Adı:** Üstel Rota (`ustel-rota-v2`)
- **Sınıf ve Öğrenme Çıktısı:** 11. Sınıf · `MAT.11.3.3` (Üstel referans fonksiyon ve bu fonksiyondan türetilen üstel fonksiyonların nitel özellikleri)
- **Kullanım Amacı:** MEBİ Bireysel Öğrenme — Oynayarak Öğren
- **Sözleşme Kimliği (`uretim_sozlesmesi_id`):** `d14ab507de26298c4993`
- **Program Kanıt Paketi (`program_kanit_paketi_id`):** `494d005403467ccdffeb`
- **Kapsam Planı (`kapsam_plani_id`):** `4597ef21247dbe0b9c01`

## Kullanılan Matematiksel Araçlar (`kullanilan_matematiksel_araclar`)
- Üstel referans fonksiyon (`f(x) = aˣ`, `a > 0`, `a ≠ 1`)
- Artanlık–azalanlık (`a > 1` ve `0 < a < 1`)
- Görüntü kümesi ve sınır doğrusu (`y = s`)
- Grafik dönüşümleri: dikey öteleme (`+ s`), yatay öteleme (`x + r`), dikey germe/sıkıştırma ve `x` eksenine yansıma (`k · f(x)`), yatay sıkıştırma/germe ve `y` eksenine yansıma (`f(mx)`)
- Gerçek yaşam yarılanma modeli (`M(t) = M₀ · (1/2)^(t/T)`) ve eşdeğer cebirsel gösterim (`8 · (1/2)^(t/2) = 8 · 2^(−t/2)`)

## Öğrenme Kanıtı Planı (`ogrenme_kaniti_plani`)
- **Bölüm 1–2:** Referans üstel fonksiyonlarda taban seçimi (`a > 1` artan, `0 < a < 1` azalan) ile nokta–grafik eşleştirme (Bileşen 1, 2, 3).
- **Bölüm 3–7:** `g(x) = k · a^(mx + r) + s` dönüşümlerini önizlemesiz olarak kurma, uçuş sonrası koordinat analiziyle hatayı düzeltme (Bileşen 1, 2, 3, 4).
- **Bölüm 8:** Yarılanma modelinde tüm parametreleri (`a, k, m, r, s`) birlikte kurma ve eşdeğer ifadelerle tam hedefe ulaşma (Bileşen 1, 2, 4).

## Teknik ve MEBİ Sinyal Özeti
- **Tamamlanma Sinyali:** `ScormKullanımRehberi(1).docx` standardına uygun `sinyalYolla()` fonksiyonu (`parent.frames[*].onCompleted({ completion: true })`), `UÇUR` ve bölüm sonu `Sonraki / Haritaya dön` düğmelerinin click işleyicisinin sonunda `if` bloğu dışında çağrılır.
- **Bağımlılıklar:** `Three.js` ve `cannon-es` `game.js` içinde yerel olarak paketlenmiştir; harici CDN veya ağ erişimi gerektirmez.
- **Erişilebilirlik ve Tema:** Varsayılan gündüz teması + gece teması geçişi, açılışta otomatik yönerge penceresi, oyun içi `?` yardım düğmesi, yerel MathML dizgisi, 4 uçlu ok başlı koordinat eksenleri ve `prefers-reduced-motion` desteği.
