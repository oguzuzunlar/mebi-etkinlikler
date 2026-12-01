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
