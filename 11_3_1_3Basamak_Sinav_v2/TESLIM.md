# 3. Basamak Değerlendirme Sınavı

Öğrenci ekranı için giriş dosyası **index.html**. Dört soru toplam 20 puandır. İçerik **trigonometri 1.pdf** ile sınırlıdır. Radar ekranı, açıları eşit 12 bölmeye ayrılmış birim çemberle modellenir. Tarama ışını eşit sürelerde eşit açılar tarar ve bir tam turu 48 saniyede tamamlar. Soru 1'de süre ölçümü A₀ konumundan geçildiği anda başlar.

| Soru | Cevap ve puan | Ölçülen öğrenci eylemi |
| --- | --- | --- |
| 1 | 150° · 5 puan | Verilen konum ve dönme süresinden bitiş açısını belirler. |
| 2 | Apsis sürekli azalır · 2 puan. Ordinat önce artar, sonra azalır · 2 puan. Değişim 12. saniyededir · 1 puan. | 8–20. saniyeler arasında iki koordinatın değişimini karşılaştırır ve ordinatın en büyük değerine ulaştığı anı belirler. |
| 3 | [45°, 180°] · 3 puan. 18 saniye · 2 puan. | İki koşulun ortak açı aralığını, uçların dâhil olma durumunu ve aralığın toplam süresini ayrı ayrı belirtir. |
| 4 | 88 saniye · 5 puan | Bölge ve tekrar bilgisiyle ikinci turdaki zamanı belirler. |

Soru 2'nin üç yanıt bölümü birbirinden bağımsız puanlanır. Soru 3'te iki uç tek bir ayraçlı aralık ifadesi olarak yazılır. Aralık alanı klavyeyi ve ekrandaki ayraç tuşlarını destekler. İki uç değer ve ayraçlar doğruysa aralık bölümüne 3 puan verilir. Süre bölümünün 2 puanı aralık puanından bağımsızdır. Sonuç özeti kısmen doğru soruları ayrıca sayar. Benzetim isteğe bağlıdır. Sürgü altında açı, süre veya bölme sayısı gösterilmez. Ekran okuyucu yalnızca ışının bölge veya eksen konumunu ve turunu duyurur. Sınav öğrencinin yazılı çözüm gerekçesini puanlamaz.

Sayısal alanlar virgüllü veya noktalı ondalık yazımı kabul eder. Açı yanıtında ° veya derece, süre yanıtlarında s, sn, sn. ve saniye isteğe bağlıdır. Sayısal değer değişmediğinde aynı puan verilir. Aralık uçlarında derece işareti isteğe bağlıdır. Örneğin [45,180], [45°, 180°], [45;180] ve [45,0; 180,0] aynı 3 puanı alır. Açık uç, doğru kapalı uç yerine geçmez. Hatalı biçim gönderimi durdurur ve ilk hatalı alana odaklanır. Boş yanıt bölümleri 0 puanla tamamlanabilir. Bitir, puanı ve yanıtları kilitler. Sonuçlar aynı tarayıcı sekmesinde yenilemeden sonra korunur. Bu sürümde farklı bir Soru 2 kullanıldığı için aynı sekmedeki eski taslaklardan yalnızca Soru 1, 3 ve 4'ün yanıtları aktarılır. Eski tamamlanmış denemeler yeni soru üzerinden açılmaz veya yeniden puanlanmaz.

Giriş dosyası matematik dizgisi için tarayıcının yerel MathML desteğini kullanır. Radar arka planı, tarayıcının Canvas 2D özelliğiyle çizilir. Radar halkaları ve uçak izleri yaklaşık beş saniye hareket eder ve ardından sabitlenir. Azaltılmış hareket tercihinde doğrudan sabit görünüm açılır. Bulutlu gökyüzü görseli ve arka plan dosyaları aynı klasördeki radar-sky.png, radar-background.css ve radar-background.js dosyalarından yüklenir. Dış ağ kaynağı gerekmez. Puan, Bitir sonrasında 10.2.3_13.Foy_1.Basamak_Duzeltilmis.zip içindeki sınavın alıcı sırasıyla 20 üzerinden gönderilir. Önce sınav penceresinin onCompleted işlevi denenir. Ardından üst belgedeki frmApp-0 çerçevesi ve üst pencerenin onCompleted işlevi denenir. Doğrudan alıcı bulunamazsa üst pencereye type ve event alanları onCompleted olan postMessage zarfı gönderilir. Süre sınav sayfası açıldıktan sonra ölçülür ve en az bir tam saniye olarak PT…S biçiminde iletilir. Yerel tarayıcı testi gerçek MEBİ kaydı yerine geçmez.

## Yerel doğrulama

Chromium'da tam doğru, karma ve tümü boş denemeler sırasıyla 20/20, 10/20 ve 0/20 verdi. Soru 3'te yalnız doğru aralık 3/5, yalnız doğru süre 2/5 verdi. Hatalı uç dâhiliyeti aralık puanı almadı. Geçersiz sayısal biçimler gönderimi durdurdu. Önceki sürümde yerel örnek MEBİ alıcısı ve SCORM 1.2 taklidi tamamlamayı bir kez aldı. Kilitli deneme yenilendiğinde ikinci gönderim yapılmadı.

Soru 3 ve sonuç akışı Chromium'da çevrimdışı mobil görünümde ve gerçek %200 tarayıcı yakınlaştırmasında sınandı. Bu testler MEBİ'nin gerçek alıcısını ve fiziksel akıllı tahtayı kapsamaz.

Tek alanlı aralık sürümünde klavye ve ekran tuşları, karışık ayraç, ondalık uçlar, geçersiz biçim, yerel puan gönderimi ve önceki sekme kaydının aktarımı Chromium'da sınandı. Mobil görünümde yatay taşma görülmedi.

LMS güncellemesinde yerel Chrome alıcılarıyla sınav penceresi, frmApp-0, üst pencere ve postMessage yolları doğrulandı. Farklı kaynaklı çerçeve ve birincil alıcı hatası da sınandı. 20, 13, 10 ve 0 ham puanlarının ölçekli karşılıkları doğru iletildi. Kilitli denemede tekrar Bitir çağrısı ve yenileme ikinci olay üretmedi.

Klasördeki önceki denetim raporları önceki sınav sürümüne aittir.

## Gökyüzü görseli

Radar panelindeki radar-sky.png görseli yerleşik ImageGen ile üretildi. Kullanılan istem aşağıdadır.

> Use case: photorealistic-natural. Asset type: background for the unit-circle radar diagram of an educational website, intended to stay behind a mathematical overlay. Generate a landscape image of a calm, natural pale blue sky with soft white cumulus clouds, photographed looking upward, no horizon or ground. Favor gently textured white cloud banks across the lower third and outer sides, with a relatively quiet, clear light blue center under the future diagram. Soft diffuse daytime light, moderate-low contrast, airy neutral aviation feel. No aircraft, no sun disc, no lens flare, no text, no diagrams, no labels, no logos, no watermark. Compose for a circular diagram overlay centered within the image.

Canvas arka planı ve gökyüzü dosyası çevrimdışı Chromium'da masaüstü, mobil, gece görünümü ve azaltılmış hareket koşullarında doğrulandı. Doğru cevaplar her testte 20/20 verdi.
