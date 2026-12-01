# Birim Çemberde Sinüs ve Kosinüs Simülasyonu

Kaynak: Oğuz Hoca.pdf, PDF 6. sayfadaki ilk kırmızı çerçeve; kitap 185. sayfa.

## Amaç
P noktasının yatay bileşeninin kosinüs, düşey bileşeninin sinüs olduğunu öğretmen sunumuyla incelemek. Özel açı seçimi, soru ve puanlama içermez. Derece-radyan dönüşümü bu görünümde gösterilmez.

## Kullanım
index.html dosyasını tarayıcıda açınız. Kurulum veya internet bağlantısı gerekmez.

- P noktasını sürükleyiniz veya açıyı sürgüyle 0–360 derece arasında değiştiriniz.
- Şekildeki kırmızı cos α etiketi yatay bileşene; mavi sin α etiketi düşey bileşene eşlik eder. Etiketler bileşenlerin yakınında, çizgi ve diğer etiketlerden kaçınarak yerleştirilir. Sıfır olan bileşenin şekil üzerindeki etiketi gizlenir; bileşenin sıfır olduğu şekil üzerinden izlenir.
- B noktası, P'nin x eksenine dik izdüşümüdür. Kırmızı ve mavi oklar koordinatların yönünü gösterir. Negatif koordinat, negatif doğru parçası uzunluğu anlamına gelmez.
- P(cos α, sin α) P noktasının yanında, |OP|=1 yarıçap parçasının yakınında doğrudan şekil üzerinde gösterilir. Sayısal koordinatlar ve sinüs-kosinüs değerleri gösterilmez.
- Üçgeni ve eksen izdüşümlerini ayrı ayrı açıp kapatabilirsiniz. cos² α + sin² α = 1 bağıntısı sürekli görünürdür. İzdüşümleri kapatmak şekil üzerindeki bileşen etiketlerini de gizler.
- Dik üçgen ve diklik işareti yalnız üç nokta farklı ve doğrusal olmadığında gösterilir. Eksenlerde çakışan P=B etiketi çember dışında ve noktaya yakın gösterilir.
- Döndür bir tam dönüş yapar ve başladığı konumda durur. Duraklatabilir ve devam edebilirsiniz. Normal hız 25°/s, yavaş 10°/s, hızlı 50°/s'dir.
- Küçük geri oku 0 dereceye getirir. Üstteki sıfırlama simgesi başlangıçtaki 35 dereceyi ve gösterim seçeneklerini geri yükler. Tema ve rehber simgeleri üst sağdadır.

## Teknik ve doğrulama
HTML, CSS, JavaScript ve SVG kullanılır. Kesir gösterimleri için yerel MathJax 3.2.2 ve lisansı vendor/mathjax klasöründedir. Harici ağ, font veya medya bağımlılığı bulunmaz.

Birim yarıçap, eksen değerleri, dört bölgenin koordinat işaretleri, sürükleme, canlandırma ve duraklatma, seçenekler, tema ve rehber çevrimdışı Edge tarayıcısında kontrol edilmiştir. Masaüstünde temel bağıntı açıkken de dikey kaydırma gerekmeyen yerleşim kullanılır; mobilde dikey sıralama vardır. Bileşen etiketlerinin diğer yazılar ve çember yayıyla çakışması 1366, 1024 ve 320 piksel ekran genişliklerinde beş derecelik adımlarla taranmıştır.

## Sembolik açı ve sürekli bağıntı
Sayısal açı giriş kutusu ve sürgüdeki derece etiketleri kaldırılmıştır. Açıyı P noktasını sürükleyerek veya sayısal değeri gösterilmeyen sürgüyle değiştiriniz. Turuncu yayın yakınında yalnız α sembolü gösterilir. Temel bağıntı başlangıçta, canlandırmada ve sıfırlamadan sonra sürekli görünür; açıp kapatma seçeneği yoktur. Dar açılarda ve üçüncü bölgede etiket konumları ayrıca kontrol edilmiştir.

## Sembolik bileşen gösterimi
Sayısal sinüs-kosinüs kartları ve P noktasının ondalık koordinatları kaldırılmıştır. Şekildeki cos α / sin α etiketleri, P(cos α, sin α) gösterimi ve sürekli temel bağıntı korunur. Uygulama nicel sonuç okumak yerine yatay ve düşey bileşenlerin hareketini incelemeye yöneliktir.

## Şekil üzerinde koordinat ve yarıçap
Ayrı bilgi paneli kaldırılmıştır. P(cos α, sin α) koordinat etiketi P noktasının yanına, |OP|=1 bilgisi yarıçap parçasının yakınına yerleştirilir. Koordinat etiketi P adını zaten içeriyorsa yakınındaki tek P harfi tekrar gösterilmez; P=B gibi birleşik nokta adları korunur. Dar mobil ekranlarda koordinat etiketi uygun boşluğa alınabilir ve P noktasına ince kesikli bir bağlantı çizgisiyle bağlanır. Sembolik bileşenler ve temel bağıntı korunmuştur. Eksen ve dört bölge konumları, animasyon, sıfırlama ve üç ekran boyutundaki yerleşim kontrol edilmiştir.
