# Denetçi geri dönütleri — 28 Kasım 2026

- Karşılama başlığı ve paragrafı denetçinin önerisiyle güncellendi; paragraf sola hizalandı.
- Soru üstündeki ikinci durum göstergesi kaldırıldı; üstteki beş durum göstergesi korundu.
- İşlem açıklaması ve soru kökü denetçinin önerdiği biçimde düzenlendi. Seçeneklerde kenar uzunlukları ve benzer olmama açık yazıldı.
- Tekrarlayan genelleme yönergeleri kaldırıldı. Sürgüyle gözlem gerektiren yönlendirmeler korundu.
- Evet/hayır seçeneklerindeki + ve − kaldırıldı.
- Kontrolden sonra yanıtlar sabitleniyor. Yanıtı Değiştir düğmesi yeni denemeyi açıyor ve önceki değerlendirmeyi kaldırıyor. Etkinliği Yeniden Başlat bütün etkinliği sıfırlıyor; Konumu Sıfırla yalnız çizimi başlangıç konumuna döndürüyor.
- Benzer olmama ve örtüşme sonucu çizimin altında metinle gösteriliyor. Durum 2 için eşit olmayan oranlar da belirtiliyor. Yanlış işlem seçimi, benzer olmama sonucu olarak sunulmuyor.
- Ortak SVG görünümü bütün şekilleri ve etiketleri sığdıracak biçimde ayarlanıyor; üçgenlere ayrı ayrı ölçek uygulanmıyor.
- Kontroller beş durumun iki aşamasına uygulandı. Diğer etkinlik klasörleri değiştirilmedi.

Doğrulama: JavaScript sözdizimi kontrolü; JSDOM ile beş durumun yanıt, tekrar deneme, ileri ve tümünü sıfırlama akışları; 1366, 800 ve 390 piksel görünüm koşullarında sürgü uçları ve 4800 örnek animasyon karesinde köşelerin SVG sınırları içinde kalması. Bu kontrol gerçek tarayıcıda piksel yerleşimi doğrulaması değildir. Test sayıları DOGRULAMA.json dosyasındadır.

Önceki üç kaynak dosya ve eski ZIP, Yedek_Denetci_Oncesi klasöründe saklandı. Güncel ZIP yalnız teslim dosyalarını içerir.


## Kullanıcı yönlendirmesiyle güncelleme — 28 Kasım 2026

- Önceki cevap kilidi kaldırıldı. Kontrol sonrasında seçenekler doğrudan değiştirilebilir; değişiklik önceki değerlendirmeyi ve geçiş hakkını temizler, yeniden kontrol gerekir.
- Yanıtı Değiştir düğmesi kaldırıldı. Etkinliği Yeniden Başlat bütün ilerlemeyi; Konumu Sıfırla yalnız çizimin konumunu sıfırlamaya devam ediyor.
- Sonuç açıklaması yalnız çizim üstünde bir kez gösteriliyor. Durum 2'de K ↔ P, L ↔ R, M ↔ S eşleştirmesi açıkça belirtiliyor.
- Başlangıç uzunluklarına göre |PR| / |KL| = 6/4 = 1,5 ve |PS| / |KM| = 12/6 = 2 oranları MathML kesirleriyle yazılıyor. Başlangıç uzunlukları denilerek animasyondaki büyütme/küçültme sonrası görünen ölçülerle karışması önleniyor.
- Sürgü değiştiğinde önceki değerlendirme ve ilerleme durumu temizleniyor. Yardım metni güncel akışla eşleştirildi.
- Bu güncelleme 48 DOM/etkileşim kontrolünden geçti. Gerçek tarayıcıda piksel yerleşimi kontrol edilmedi. Önceki 4800 karelik koordinat kontrolündeki ortak kamera kodu değiştirilmedi.


## Yeniden başlatma konumu
Üst başlıktaki yeniden başlatma ikonu kaldırıldı. Bütün durumlar tamamlandığında “Etkinlik tamamlandı.” mesajıyla birlikte “Yeniden Başlat” düğmesi gösteriliyor. Kullanım kılavuzu güncellendi.
