/* Week 14 — Effortless English Studio (Lessons 1–3)
 * Source: CEN105 Week 14: Cybersecurity Fundamentals — Main Lecture Slides (1–21 ONLY)
 * No Appendix content included. No external URLs or ES modules.
 */

window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "CIA Triad & Phishing",
    title: "Lesson 1: Real Incidents, CIA Triad & Phishing",
    subtitle: "Why one missed update or one weak login causes disaster — and how to spot a fake message",
    slideRange: "Slides 1–10 (Main Lecture)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hello, everyone! Welcome to Week Fourteen of our Effortless English series! Take a deep breath, relax your shoulders, and put a big smile on your face. Today we are jumping into a super exciting and super important topic for every computer engineer: Cybersecurity Fundamentals!",
        tr: "Herkese merhaba! Effortless English serimizin 14. Haftasına hoş geldiniz! Derin bir nefes alın, omuzlarınızı gevşetin ve yüzünüze kocaman bir gülümseme yerleştirin. Bugün her bilgisayar mühendisi için çok heyecanlı ve çok önemli bir konuya dalıyoruz: Siber Güvenlik Temelleri!"
      },
      {
        en: "First, remember where we are in our course. Last week, in Week Thirteen, we learned about databases and SQL — how applications store, protect, and query their data. This week, in Week Fourteen, we learn how systems are attacked and how we defend them. And next week, Week Fifteen, is Engineering Ethics, Law, and Society. Remember this big truth: everything we built — Linux, networks, the web, software, and databases — can be attacked!",
        tr: "İlk olarak dersimizde nerede olduğumuzu hatırlayın. Geçen hafta, 13. Haftada, veritabanlarını ve SQL'i öğrendik — uygulamaların verilerini nasıl sakladığını, koruduğunu ve sorguladığını. Bu hafta, 14. Haftada, sistemlere nasıl saldırıldığını ve onları nasıl savunduğumuzu öğreniyoruz. Gelecek hafta, 15. Hafta ise Mühendislik Etiği, Hukuk ve Toplum olacak. Şu büyük gerçeği hatırlayın: inşa ettiğimiz her şey — Linux, ağlar, web, yazılım ve veritabanları — saldırıya uğrayabilir!"
      },
      {
        en: "Let's start with two famous, real-world disasters! Incident number one is Equifax in 2017. Attackers used a known flaw in the Apache Struts web framework. A patch had been available since March 2017, but one system was never updated! Because of that one missed update, the personal data of about 147 million people was exposed. Oh man, 147 million people!",
        tr: "İki ünlü ve gerçek dünyadan felaketle başlayalım! Birinci olay 2017'deki Equifax olayıdır. Saldırganlar Apache Struts web çatısındaki bilinen bir açığı kullandı. Mart 2017'den beri bir yama mevcuttu ama bir sistem hiç güncellenmemişti! O tek kaçırılmış güncelleme yüzünden yaklaşık 147 milyon insanın kişisel verisi açığa çıktı. Aman Tanrım, 147 milyon insan!"
      },
      {
        en: "Incident number two is Colonial Pipeline in 2021. A ransomware attack began with the password of an old VPN account that had no multifactor authentication. The company shut the pipeline down, and a ransom of 4.4 million dollars was paid! Think about that! Neither attack needed a genius hacker. It was just one missed update and one weak login!",
        tr: "İkinci olay 2021'deki Colonial Pipeline olayıdır. Bir fidye yazılımı saldırısı, çok faktörlü kimlik doğrulaması olmayan eski bir VPN hesabının parolasıyla başladı. Şirket boru hattını kapattı ve 4,4 milyon dolar fidye ödendi! Şunu bir düşünün! İki saldırı da dahi bir bilgisayar korsanına ihtiyaç duymadı. Sadece bir kaçırılmış güncelleme ve bir zayıf giriş!"
      },
      {
        en: "Now let's learn five essential security words. An asset is what we want to protect, like customer data. A vulnerability is a weakness, like an unpatched server. A threat is someone or something that could exploit it, like a criminal group. An attack is the actual attempt, like sending a malicious request. And risk is how likely it is and how damaging it would be — high chance, high damage! Remember: security is not a product you install once. It is a continuous process of finding and reducing risk. No system is 100% secure, so we make attacks harder and costlier.",
        tr: "Şimdi beş temel güvenlik kelimesini öğrenelim. Varlık (asset) korumak istediğimiz şeydir, örneğin müşteri verileri. Güvenlik açığı (vulnerability) bir zayıflıktır, örneğin yamalanmamış bir sunucu. Tehdit (threat) bundan faydalanabilecek kişi veya şeydir, örneğin bir suç grubu. Saldırı (attack) gerçek girişimdir, örneğin kötü niyetli bir istek göndermek. Risk (risk) ise bunun ne kadar olası ve ne kadar zarar verici olduğudur — yüksek ihtimal, yüksek hasar! Unutmayın: güvenlik bir kez kurduğunuz bir ürün değildir. Riski bulma ve azaltma konusunda sürekli bir süreçtir. Hiçbir sistem %100 güvenli değildir, bu yüzden saldırıları daha zor ve daha maliyetli hâle getiririz."
      },
      {
        en: "Next is the heart of cybersecurity: the CIA Triad! C stands for Confidentiality — only authorised people can read the data. If student grades leak to the public, confidentiality is broken! I stands for Integrity — data is not changed without detection. If a grade is silently changed, integrity is broken! A stands for Availability — the system works when needed. If the university portal is down on registration day, availability is broken! Easy, right? C, I, A: keep it secret, keep it accurate, keep it working!",
        tr: "Sırada siber güvenliğin kalbi var: CIA Üçlüsü! C, Gizlilik (Confidentiality) demektir — veriyi yalnızca yetkili kişiler okuyabilir. Öğrenci notları halka sızarsa gizlilik bozulur! I, Bütünlük (Integrity) demektir — veri fark edilmeden değiştirilmez. Bir not sessizce değiştirilirse bütünlük bozulur! A, Erişilebilirlik (Availability) demektir — sistem gerektiğinde çalışır. Kayıt günü üniversite portalı çökerse erişilebilirlik bozulur! Kolay, değil mi? C, I, A: gizli tut, doğru tut, çalışır tut!"
      },
      {
        en: "So who attacks, and why? There are five main groups. Criminals want money — ransomware, fraud, or selling stolen data. Hacktivists want a political message or publicity. Insiders act out of revenge, or sometimes just make a careless mistake! State-backed groups do espionage and sabotage. And automated scanners are bots that scan the whole internet looking for any exposed, unpatched machine. Many attacks are completely automatic and untargeted! So saying 'Nobody would attack me' is NOT a defence!",
        tr: "Peki kim saldırır ve neden? Beş ana grup var. Suçlular para ister — fidye yazılımı, dolandırıcılık veya çalınan veriyi satmak. Haktivistler siyasi bir mesaj veya duyuru ister. İçeriden kişiler (insiders) intikam için hareket eder ya da bazen sadece dikkatsiz bir hata yapar! Devlet destekli gruplar casusluk ve sabotaj yapar. Otomatik tarayıcılar ise açık ve yamalanmamış herhangi bir makine aramak için tüm interneti tarayan botlardır. Birçok saldırı tamamen otomatik ve hedefsizdir! Bu yüzden 'Kimse bana saldırmaz' demek bir savunma DEĞİLDİR!"
      },
      {
        en: "Now let's talk about malware — malicious software. A virus attaches itself to a file and spreads when the file is run. A worm spreads by itself across networks. A Trojan pretends to be useful software, just like the wooden horse in the story! Ransomware encrypts your files and demands payment. Spyware secretly collects your information. And a bot turns your device into a remote-controlled member of a botnet. How does malware arrive? Through email attachments, fake downloads, infected websites, and unpatched software.",
        tr: "Şimdi kötü amaçlı yazılımdan, yani malware'den konuşalım. Virüs bir dosyaya yapışır ve dosya çalıştırıldığında yayılır. Solucan (worm) ağlar boyunca kendi kendine yayılır. Truva atı (Trojan), hikâyedeki tahta at gibi yararlı bir yazılım gibi davranır! Fidye yazılımı (ransomware) dosyalarınızı şifreler ve ödeme talep eder. Casus yazılım (spyware) bilgilerinizi gizlice toplar. Bot ise cihazınızı bir botnetin uzaktan kontrol edilen üyesine dönüştürür. Malware nasıl gelir? E-posta ekleri, sahte indirmeler, virüslü web siteleri ve yamalanmamış yazılımlar aracılığıyla."
      },
      {
        en: "Let's zoom in on ransomware because it is everywhere today. It works in three simple steps. Step one: get in — using a phishing email, a stolen password, or an unpatched flaw. Step two: encrypt — your files become completely unreadable. That is an attack on availability! Step three: demand — a message asks for payment, usually in cryptocurrency. How do we defend against ransomware? Regular updates, multifactor authentication, caution with attachments, and the BEST protection of all: offline, tested backups! Remember that paying does NOT guarantee your data back. And listen to this golden quote: a backup you have never restored is only a hope, not a backup!",
        tr: "Fidye yazılımına (ransomware) yakından bakalım çünkü bugün her yerde. Üç basit adımda çalışır. Birinci adım: içeri gir — bir oltalama e-postası, çalınan bir parola veya yamalanmamış bir açık kullanarak. İkinci adım: şifrele — dosyalarınız tamamen okunamaz hâle gelir. Bu erişilebilirliğe yapılan bir saldırıdır! Üçüncü adım: talep et — bir mesaj genellikle kripto para cinsinden ödeme ister. Fidye yazılımına karşı nasıl savunma yaparız? Düzenli güncellemeler, çok faktörlü kimlik doğrulama, eklere karşı dikkat ve hepsinin EN İYİ koruması: çevrimdışı, test edilmiş yedekler! Ödeme yapmanın verilerinizi geri getirmeyi garanti ETMEDİĞİNİ unutmayın. Ve şu altın sözü dinleyin: hiç geri yüklemediğiniz bir yedek sadece bir umuttur, yedek değildir!"
      },
      {
        en: "Why do attackers love phishing and social engineering? Because it is much easier to trick a person than to break a computer system! Attackers target people, not just machines. Phishing is a fake message that tricks you into clicking a link, entering a password, or opening an attachment. There are smart variants too: spear phishing is aimed at one specific person, smishing happens over SMS text messages, and vishing happens over a phone call. Always watch for red flags: urgency like 'closed in 24 hours', an unexpected link or attachment, a sender address that does not match, a generic greeting like 'Dear user', and a request for your password!",
        tr: "Saldırganlar neden oltalama (phishing) ve sosyal mühendisliği sever? Çünkü bir insanı kandırmak, bir bilgisayar sistemini kırmaktan çok daha kolaydır! Saldırganlar sadece makineleri değil insanları hedefler. Oltalama, sizi bir bağlantıya tıklamaya, parola girmeye veya bir eki açmaya ikna eden sahte bir mesajdır. Akıllı türleri de vardır: hedefli oltalama (spear phishing) tek bir kişiyi hedefler, smishing SMS mesajlarıyla yapılır ve vishing telefon görüşmesiyle yapılır. Her zaman kırmızı bayraklara dikkat edin: '24 saat içinde kapanacak' gibi aciliyet, beklenmedik bir bağlantı veya ek, eşleşmeyen bir gönderici adresi, 'Sayın kullanıcı' gibi genel bir selamlama ve parolanızın istenmesi!"
      },
      {
        en: "Let's practice reading a suspicious message right now! Imagine an email from support@univers1ty-portal.example. Subject: URGENT — your account closes in 24 hours. Body: 'Dear user, verify your password here' followed by a link going to university.example.login-check.net/verify. Look carefully! First, the sender spells university with the number one — '1'! Second, always read the web address from right to left, up to the first single slash! The real domain is login-check.net, NOT university.example! Third, no real service ever asks for your password by email. You are already smarter than a phishing attack! Awesome job finishing Lesson One!",
        tr: "Şimdi şüpheli bir mesajı okuma pratiği yapalım! support@univers1ty-portal.example adresinden gelen bir e-posta hayal edin. Konu: ACİL — hesabınız 24 saat içinde kapanıyor. Metin: 'Sayın kullanıcı, parolanızı buradan doğrulayın' ve ardından university.example.login-check.net/verify adresine giden bir bağlantı. Dikkatlice bakın! Birincisi, gönderici university kelimesini '1' rakamıyla yazıyor! İkincisi, web adresini her zaman sağdan sola, ilk tek eğik çizgiye kadar okuyun! Gerçek alan adı university.example DEĞİL, login-check.net'tir! Üçüncüsü, hiçbir gerçek hizmet sizden e-posta ile parolanızı istemez. Artık bir oltalama saldırısından daha akıllısınız! Birinci Dersi bitirdiğiniz için harikasınız!"
      }
    ],
    vocab: [
      {
        phrase: "known flaw",
        simpleEn: "A security weakness in software that experts already discovered and wrote about.",
        examples: [
          "Equifax was hit because attackers used a known flaw in Apache Struts.",
          "Always update your apps so you never leave a known flaw open."
        ],
        tr: "bilinen güvenlik açığı / kusur"
      },
      {
        phrase: "continuous process",
        simpleEn: "Something that never stops — you keep doing it again and again over time.",
        examples: [
          "Security is not a single tool; it is a continuous process of reducing risk.",
          "Protecting a school portal is a continuous process of checking and updating."
        ],
        tr: "sürekli bir süreç"
      },
      {
        phrase: "silently changed",
        simpleEn: "Modified secretly without leaving an obvious alert or letting anyone notice.",
        examples: [
          "When a student grade is silently changed, data integrity is broken.",
          "Good security systems alert us if an important record is silently changed."
        ],
        tr: "sessizce / fark edilmeden değiştirilmiş"
      },
      {
        phrase: "easy victims",
        simpleEn: "People or machines that are poorly protected and very simple to attack.",
        examples: [
          "Automated bots scan the internet day and night looking for easy victims.",
          "Unpatched servers with weak passwords become easy victims for criminals."
        ],
        tr: "kolay hedefler / kolay kurbanlar"
      },
      {
        phrase: "remote-controlled member",
        simpleEn: "A computer or device that an attacker can command from far away as part of a group.",
        examples: [
          "A bot turns your laptop into a remote-controlled member of a botnet.",
          "Without knowing it, an infected phone can become a remote-controlled member of an attack."
        ],
        tr: "uzaktan kontrol edilen üye"
      },
      {
        phrase: "offline, tested backups",
        simpleEn: "Copies of your files stored separately from the internet that you have actually tried restoring.",
        examples: [
          "The strongest defence against ransomware is offline, tested backups.",
          "We keep offline, tested backups so criminals cannot lock away our work."
        ],
        tr: "çevrimdışı ve test edilmiş yedekler"
      },
      {
        phrase: "trick a user",
        simpleEn: "To fool a person into doing something unsafe, such as sharing a password or clicking a bad link.",
        examples: [
          "It is often easier to trick a user than to break a strong server.",
          "Phishing emails try to trick a user with fear and urgency."
        ],
        tr: "bir kullanıcıyı kandırmak"
      },
      {
        phrase: "red flags",
        simpleEn: "Warning signs that show a message, website, or situation might be dangerous or fake.",
        examples: [
          "Urgent threats and a generic greeting are classic phishing red flags.",
          "Always pause and look for red flags before clicking an unexpected link."
        ],
        tr: "kırmızı bayraklar, tehlike işaretleri"
      },
      {
        phrase: "from right to left",
        simpleEn: "Checking the end of a web address before the first single slash to discover the real domain name.",
        examples: [
          "Read the domain from right to left so you spot fake websites immediately.",
          "When you read university.example.login-check.net from right to left, you see login-check.net."
        ],
        tr: "sağdan sola"
      }
    ],
    miniStory: {
      intro: "Meet Alp! Let's jump into a quick, energetic story about Alp, a busy computer engineering student on a Monday morning. Listen and shout out every answer!",
      introTr: "Alp ile tanışın! Yoğun bir pazartesi sabahında bilgisayar mühendisliği öğrencisi Alp hakkında hızlı ve enerjik bir hikâyeye atlayalım. Dinle ve her cevabı sesli söyle!",
      beats: [
        {
          type: "statement",
          en: "On Monday morning, Alp opens his email before class and sees a scary message with the subject: 'URGENT — your account closes in 24 hours!'",
          tr: "Pazartesi sabahı Alp dersten önce e-postasını açar ve şu korkutucu konulu mesajı görür: 'ACİL — hesabınız 24 saat içinde kapanıyor!'"
        },
        {
          type: "qa",
          q: "Does Alp receive a calm, friendly message or an urgent, scary message?",
          qTr: "Alp sakin ve dostane bir mesaj mı yoksa acil ve korkutucu bir mesaj mı alır?",
          a: "An urgent, scary message! It says his account closes in 24 hours!",
          aTr: "Acil ve korkutucu bir mesaj! Hesabının 24 saat içinde kapanacağını söylüyor!"
        },
        {
          type: "statement",
          en: "Alp looks at the sender address: support@univers1ty-portal.example. Wait a second — there is a number '1' inside the word university!",
          tr: "Alp gönderici adresine bakar: support@univers1ty-portal.example. Bir saniye — university kelimesinin içinde '1' rakamı var!"
        },
        {
          type: "qa",
          q: "Is the sender address spelled correctly?",
          qTr: "Gönderici adresi doğru mu yazılmış?",
          a: "No! Not at all! It uses the number '1' instead of the letter 'i'!",
          aTr: "Hayır! Hiç değil! 'i' harfi yerine '1' rakamını kullanıyor!"
        },
        {
          type: "statement",
          en: "The email says 'Dear user, verify your password here' and shows a link to university.example.login-check.net/verify.",
          tr: "E-posta 'Sayın kullanıcı, parolanızı buradan doğrulayın' diyor ve university.example.login-check.net/verify bağlantısını gösteriyor."
        },
        {
          type: "qa",
          q: "When Alp reads the address from right to left up to the first slash, what is the REAL domain?",
          qTr: "Alp adresi ilk eğik çizgiye kadar sağdan sola okuduğunda GERÇEK alan adı nedir?",
          a: "login-check.net! NOT university.example! What a sneaky trick!",
          aTr: "login-check.net! university.example DEĞİL! Ne sinsi bir numara!"
        },
        {
          type: "statement",
          en: "Alp smiles! He knows no real service asks for his password by email. This is a classic phishing attempt trying to trick a user!",
          tr: "Alp gülümser! Hiçbir gerçek hizmetin e-posta ile parolasını istemediğini bilir. Bu, kullanıcıyı kandırmaya çalışan klasik bir oltalama girişimidir!"
        },
        {
          type: "qa",
          q: "Who is the attacker targeting in a phishing email — the machine or the person?",
          qTr: "Bir oltalama e-postasında saldırgan kimi hedefliyor — makineyi mi yoksa insanı mı?",
          a: "The person! It is easier to trick a user than to break a system!",
          aTr: "İnsanı! Bir kullanıcıyı kandırmak bir sistemi kırmaktan daha kolaydır!"
        },
        {
          type: "statement",
          en: "Suddenly, Alp's classmate calls him in panic. His friend clicked a similar attachment last week, and ransomware encrypted every single project file!",
          tr: "Birdenbire Alp'in sınıf arkadaşı onu panik içinde arar. Arkadaşı geçen hafta benzer bir eke tıklamış ve fidye yazılımı tüm proje dosyalarını şifrelemiş!"
        },
        {
          type: "qa",
          q: "Which part of the CIA triad did that ransomware attack break?",
          qTr: "O fidye yazılımı saldırısı CIA üçlüsünün hangi parçasını bozdu?",
          a: "Availability! His files became unreadable, so he could not use them when needed!",
          aTr: "Erişilebilirlik (Availability)! Dosyaları okunamaz hâle geldi, bu yüzden gerektiğinde kullanamadı!"
        },
        {
          type: "statement",
          en: "His friend asks, 'Should I pay the ransom in cryptocurrency to get my files back?' Alp quickly says no — paying does NOT guarantee your data back!",
          tr: "Arkadaşı sorar: 'Dosyalarımı geri almak için fidyeyi kripto parayla ödemeli miyim?' Alp hızla hayır der — ödeme yapmak verilerinizi geri almayı garanti ETMEZ!"
        },
        {
          type: "qa",
          q: "What is the BEST protection against ransomware?",
          qTr: "Fidye yazılımına karşı EN İYİ koruma nedir?",
          a: "Offline, tested backups! Because a backup you have never restored is only a hope!",
          aTr: "Çevrimdışı, test edilmiş yedekler! Çünkü hiç geri yüklemediğiniz bir yedek sadece bir umuttur!"
        },
        {
          type: "statement",
          en: "Alp reminds his friend about Equifax and Colonial Pipeline: attackers did not need magic. One missed update exposed 147 million people, and one old VPN login cost 4.4 million dollars!",
          tr: "Alp arkadaşına Equifax ve Colonial Pipeline olaylarını hatırlatır: saldırganların sihre ihtiyacı yoktu. Bir kaçırılmış güncelleme 147 milyon kişiyi açığa çıkardı ve bir eski VPN girişi 4,4 milyon dolara mal oldu!"
        },
        {
          type: "qa",
          q: "Does Alp click the fake link or report the phishing email?",
          qTr: "Alp sahte bağlantıya mı tıklar yoksa oltalama e-postasını mı bildirir?",
          a: "He reports it immediately and deletes it without clicking!",
          aTr: "Tıklamadan hemen bildirir ve siler!"
        },
        {
          type: "statement",
          en: "That night, Alp updates his laptop and tests restoring his offline backup. His files are safe, his password is safe, and Alp feels like a true cybersecurity hero!",
          tr: "O gece Alp dizüstü bilgisayarını günceller ve çevrimdışı yedeğini geri yüklemeyi test eder. Dosyaları güvende, parolası güvende ve Alp kendini gerçek bir siber güvenlik kahramanı gibi hisseder!"
        }
      ]
    },
    pov: {
      intro: "Now hear Alp's story across three different times! Don't think about grammar charts — just listen, relax, and notice how the verbs inside the highlights shift!",
      introTr: "Şimdi Alp'in hikâyesini üç farklı zamanda dinle! Gramer tablolarını düşünme — sadece dinle, rahatla ve vurgulanan fiillerin nasıl değiştiğine dikkat et!",
      tenses: {
        past: {
          label: "Past (Last Monday)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last Monday, Alp [[received]] an urgent email that [[claimed]] his university account would close in 24 hours.",
              tr: "Geçen pazartesi Alp, üniversite hesabının 24 saat içinde kapanacağını iddia eden acil bir e-posta aldı."
            },
            {
              en: "He [[checked]] the sender address carefully and [[spotted]] a fake number one inside the word university.",
              tr: "Gönderici adresini dikkatle kontrol etti ve university kelimesinin içinde sahte bir '1' rakamı fark etti."
            },
            {
              en: "Then he [[read]] the web address from right to left and [[discovered]] the real domain was login-check.net.",
              tr: "Sonra web adresini sağdan sola okudu ve gerçek alan adının login-check.net olduğunu keşfetti."
            },
            {
              en: "Because he [[knew]] the red flags of phishing, he never [[clicked]] the link or [[typed]] his password.",
              tr: "Oltalamanın kırmızı bayraklarını bildiği için bağlantıya asla tıklamadı ve parolasını yazmadı."
            },
            {
              en: "Later that day, his friend [[lost]] his files to ransomware because he [[had]] no offline backup.",
              tr: "O günün ilerleyen saatlerinde arkadaşı çevrimdışı yedeği olmadığı için dosyalarını fidye yazılımına kaptırdı."
            },
            {
              en: "So Alp [[updated]] his laptop and [[tested]] restoring his own backup right before going to bed.",
              tr: "Bu yüzden Alp yatmadan hemen önce dizüstü bilgisayarını güncelledi ve kendi yedeğini geri yüklemeyi test etti."
            }
          ]
        },
        present: {
          label: "Present (Every Day)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, Alp [[receives]] emails, messages, and links while he [[studies]] computer engineering.",
              tr: "Her gün Alp bilgisayar mühendisliği okurken e-postalar, mesajlar ve bağlantılar alır."
            },
            {
              en: "He always [[checks]] the sender address carefully and [[looks]] for spelling tricks like numbers instead of letters.",
              tr: "Gönderici adresini her zaman dikkatle kontrol eder ve harf yerine rakam gibi yazım hilelerine bakar."
            },
            {
              en: "Before he clicks anything, he [[reads]] the web address from right to left to find the real domain.",
              tr: "Herhangi bir şeye tıklamadan önce gerçek alan adını bulmak için web adresini sağdan sola okur."
            },
            {
              en: "Because he [[knows]] the red flags of social engineering, scammers never [[trick]] him easily.",
              tr: "Sosyal mühendisliğin kırmızı bayraklarını bildiği için dolandırıcılar onu asla kolayca kandıramaz."
            },
            {
              en: "He also [[remembers]] that automated bots constantly [[scan]] the internet for easy victims.",
              tr: "Otomatik botların kolay kurbanlar için sürekli interneti taradığını da hatırlar."
            },
            {
              en: "So he [[keeps]] his system updated and [[tests]] his offline backups regularly.",
              tr: "Bu yüzden sistemini güncel tutar ve çevrimdışı yedeklerini düzenli olarak test eder."
            }
          ]
        },
        future: {
          label: "Future (Next Semester)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next semester, Alp [[will manage]] a small lab server for his student project team.",
              tr: "Gelecek dönem Alp öğrenci proje ekibi için küçük bir laboratuvar sunucusunu yönetecek."
            },
            {
              en: "When an urgent email [[arrives]], he [[will inspect]] the sender and the real domain before reacting.",
              tr: "Acil bir e-posta geldiğinde tepki vermeden önce göndericiyi ve gerçek alan adını inceleyecek."
            },
            {
              en: "He [[will teach]] every teammate to recognize phishing, smishing, and vishing red flags.",
              tr: "Her ekip arkadaşına phishing, smishing ve vishing kırmızı bayraklarını tanımayı öğretecek."
            },
            {
              en: "His team [[will apply]] patches promptly so no known flaw [[will stay]] open like in Equifax.",
              tr: "Ekibi yamaları gecikmeden uygulayacak, böylece Equifax'taki gibi hiçbir bilinen açık kalmayacak."
            },
            {
              en: "They [[will protect]] confidentiality, integrity, and availability together every single week.",
              tr: "Her hafta gizliliği, bütünlüğü ve erişilebilirliği birlikte koruyacaklar."
            },
            {
              en: "And they [[will restore]] their offline backups in practice tests so they [[will never rely]] on mere hope!",
              tr: "Ve asla sadece umuda güvenmemek için çevrimdışı yedeklerini uygulama testlerinde geri yükleyecekler!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "In the Equifax (2017) and Colonial Pipeline (2021) incidents, what simple failure allowed each attack to succeed?",
        qTr: "Equifax (2017) ve Colonial Pipeline (2021) olaylarında her bir saldırının başarılı olmasına hangi basit hata yol açtı?",
        a: "Equifax failed to update a system even though an Apache Struts patch existed since March 2017 (~147 million people exposed). Colonial Pipeline had an old VPN account with only a password and no multifactor authentication ($4.4 million ransom paid).",
        aTr: "Equifax, Mart 2017'den beri Apache Struts yaması mevcut olmasına rağmen bir sistemi güncellemedi (~147 milyon kişinin verisi açığa çıktı). Colonial Pipeline'da ise yalnızca parolası olan ve çok faktörlü kimlik doğrulaması bulunmayan eski bir VPN hesabı vardı (4,4 milyon dolar fidye ödendi)."
      },
      {
        q: "Give one concrete example of breaking each part of the CIA triad.",
        qTr: "CIA üçlüsünün her bir parçasının bozulmasına somut birer örnek verin.",
        a: "Confidentiality broken: student grades leaked to the public. Integrity broken: a grade silently changed. Availability broken: the registration portal goes down on registration day.",
        aTr: "Gizlilik (Confidentiality) bozulması: öğrenci notlarının halka sızması. Bütünlük (Integrity) bozulması: bir notun sessizce değiştirilmesi. Erişilebilirlik (Availability) bozulması: kayıt günü kayıt portalının çökmesi."
      },
      {
        q: "Why is university.example.login-check.net/verify a phishing link, and what is the rule for checking it?",
        qTr: "university.example.login-check.net/verify neden bir oltalama bağlantısıdır ve bunu kontrol etmenin kuralı nedir?",
        a: "Read the web address from right to left up to the first single slash. The real domain is login-check.net, not university.example.",
        aTr: "Web adresini ilk tek eğik çizgiye kadar sağdan sola okuyun. Gerçek alan adı university.example değil, login-check.net'tir."
      }
    ]
  },
  {
    id: 2,
    shortTitle: "Web & Network Attacks",
    title: "Lesson 2: SQL Injection, DDoS, Wi-Fi & OWASP",
    subtitle: "How attackers hit databases, flood servers, spy on public Wi-Fi, and exploit unpatched code",
    slideRange: "Slides 11–16 (Main Lecture)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome back, superstar! You crushed Lesson One, and now it's time for Lesson Two: Web and Network Attacks! Take a nice breath, relax, and let's explore how attackers go after databases, websites, Wi-Fi networks, and software libraries.",
        tr: "Tekrar hoş geldin, süperstar! Birinci Dersi harika bitirdin, şimdi İkinci Ders zamanı: Web ve Ağ Saldırıları! Güzel bir nefes al, rahatla ve saldırganların veritabanlarını, web sitelerini, Wi-Fi ağlarını ve yazılım kütüphanelerini nasıl hedef aldığını keşfedelim."
      },
      {
        en: "Remember Week Thirteen when we wrote SQL? Well, here is a huge danger: SQL injection! A careless program glues user input straight into the SQL text using string concatenation. For example: SELECT name FROM users WHERE name = ' plus input plus '. When a normal user types ayse, the query works as planned and returns only ayse.",
        tr: "13. Haftada SQL yazdığımızı hatırlıyor musun? İşte büyük bir tehlike: SQL enjeksiyonu! Dikkatsiz bir program, metin birleştirme (string concatenation) kullanarak kullanıcı girdisini doğrudan SQL metnine yapıştırır. Örneğin: SELECT name FROM users WHERE name = ' artı girdi artı '. Normal bir kullanıcı ayse yazdığında sorgu planlandığı gibi çalışır ve yalnızca ayse'yi döndürür."
      },
      {
        en: "Now watch what happens when an attacker types quote, OR, quote one quote equals quote one! That is: ' OR '1'='1. The database receives: SELECT name FROM users WHERE name = '' OR '1'='1'. Wait a minute! Is one equal to one? YES! '1'='1' is ALWAYS true! So the query stops filtering and returns EVERY user in the table! Boom — data leak!",
        tr: "Şimdi bir saldırgan ' OR '1'='1 yazdığında ne olduğuna bakın! Veritabanı şunu alır: SELECT name FROM users WHERE name = '' OR '1'='1'. Bir dakika! Bir bire eşit midir? EVET! '1'='1' HER ZAMAN doğrudur! Bu yüzden sorgu filtrelemeyi bırakır ve tablodaki HER kullanıcıyı döndürür! Güm — veri sızıntısı!"
      },
      {
        en: "So how do we stop SQL injection completely? With a parameterised query — also called a prepared statement! In Python and SQLite, we write a question mark placeholder: cur.execute('SELECT name FROM users WHERE name = ?', (name,)). Here is the magic: the SQL text and the user's value travel separately! The database treats the value as data only, NEVER as SQL code!",
        tr: "Peki SQL enjeksiyonunu tamamen nasıl durdururuz? Parametreli sorgu (parameterised query) — yani hazır ifade (prepared statement) ile! Python ve SQLite'ta bir soru işareti yer tutucusu yazarız: cur.execute('SELECT name FROM users WHERE name = ?', (name,)). İşte sihir burada: SQL metni ve kullanıcının değeri ayrı ayrı taşınır! Veritabanı bu değeri yalnızca veri olarak görür, ASLA SQL kodu olarak görmez!"
      },
      {
        en: "Look at the real test on three users: ayse, can, and zeynep. When we enter the attack input ' OR '1'='1, string concatenation returns all three users — ayse, can, and zeynep! The parameterised query returns NONE! And as a bonus layer of safety, always give your application a database account with minimal permissions.",
        tr: "Üç kullanıcı üzerindeki gerçek teste bakın: ayse, can ve zeynep. Saldırı girdisi ' OR '1'='1 girildiğinde, metin birleştirme üç kullanıcının tamamını — ayse, can ve zeynep — döndürür! Parametreli sorgu ise HİÇBİRİNİ döndürmez! Ve ekstra bir güvenlik katmanı olarak uygulamanıza her zaman en az yetkiye sahip bir veritabanı hesabı verin."
      },
      {
        en: "Next attack: DDoS — Distributed Denial of Service! A regular DoS attack overwhelms a service so real users cannot use it. In a DDoS attack, the traffic is distributed — it comes from a huge botnet of compromised devices, sending thousands of requests per second to one server! Which part of the CIA triad does DDoS break? Availability! How do we defend against it? With traffic filtering, rate limiting, and CDNs and edge servers that absorb traffic — remember those from Week Ten!",
        tr: "Sıradaki saldırı: DDoS — Dağıtık Hizmet Reddi (Distributed Denial of Service)! Normal bir DoS saldırısı, gerçek kullanıcılar kullanamasın diye bir hizmeti aşırı yükler. Bir DDoS saldırısında trafik dağıtılmıştır — ele geçirilmiş cihazlardan oluşan dev bir botnetten tek bir sunucuya saniyede binlerce istek gönderilir! DDoS, CIA üçlüsünün hangi parçasını bozar? Erişilebilirliği (Availability)! Buna karşı nasıl savunma yaparız? Trafik filtreleme, hız sınırlama (rate limiting) ve trafiği emen CDN'ler ile uç sunucularla (edge servers) — bunları 10. Haftadan hatırlayın!"
      },
      {
        en: "Now think about sitting in a cafe with free Wi-Fi. Hello, Man-in-the-Middle attack! On an open or fake Wi-Fi network, an attacker sits right between you and the server. If your traffic is unencrypted, the attacker can read it or even change it silently! How do we stay safe? Use HTTPS for an encrypted connection, use a VPN, and avoid sensitive logins on public networks!",
        tr: "Şimdi ücretsiz Wi-Fi olan bir kafede oturduğunuzu düşünün. Merhaba, Ortadaki Adam (Man-in-the-Middle) saldırısı! Açık veya sahte bir Wi-Fi ağında bir saldırgan tam sizinle sunucu arasında oturur. Trafiğiniz şifresizse saldırgan onu okuyabilir hatta sessizce değiştirebilir! Nasıl güvende kalırız? Şifreli bir bağlantı için HTTPS kullanın, bir VPN kullanın ve halka açık ağlarda hassas girişlerden kaçının!"
      },
      {
        en: "Let's talk about vulnerabilities, patches, and dependencies. Every known flaw gets a public ID called a CVE — for example, the Apache Struts flaw behind Equifax! A patch fixes that flaw. But what is a zero-day? A zero-day is a flaw the vendor does not know about yet, so NO patch exists yet! Good news: most attacks do NOT use zero-days. They use flaws that already have patches! That is why updating is the cheapest defence you have!",
        tr: "Güvenlik açıkları, yamalar ve bağımlılıklardan konuşalım. Bilinen her açık CVE adı verilen herkese açık bir kimlik alır — örneğin Equifax olayının arkasındaki Apache Struts açığı! Bir yama bu açığı düzeltir. Peki sıfır gün (zero-day) nedir? Sıfır gün, üreticinin henüz bilmediği, dolayısıyla henüz yaması OLMAYAN bir açıktır! İyi haber: çoğu saldırı sıfır gün açığı kullanmaz. Zaten yaması olan açıkları kullanırlar! Bu yüzden güncelleme yapmak sahip olduğunuz en ucuz savunmadır!"
      },
      {
        en: "Also think about the software supply chain! Every library and package you install is code you trust inside your own project. So keep your dependencies updated and install them only from trusted sources. Don't just blindly pull random packages from anywhere!",
        tr: "Yazılım tedarik zincirini (supply chain) de düşünün! Kurduğunuz her kütüphane ve paket, kendi projenizin içinde güvendiğiniz koddur. Bu yüzden bağımlılıklarınızı güncel tutun ve onları yalnızca güvenilir kaynaklardan kurun. Herhangi bir yerden rastgele paketleri körü körüne çekmeyin!"
      },
      {
        en: "Finally, meet the famous OWASP Top 10 list for web application risks — the 2025 edition, which is the first update since 2021! Let's glance at all ten critical risks: A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Logging and Alerting Failures, and A10 Mishandling of Exceptional Conditions.",
        tr: "Son olarak web uygulaması riskleri için ünlü OWASP Top 10 listesiyle tanışın — 2021'den bu yana ilk güncelleme olan 2025 sürümü! On kritik riske kısaca bakalım: A01 Bozuk Erişim Kontrolü, A02 Güvenlik Yanlış Yapılandırması, A03 Yazılım Tedarik Zinciri Hataları, A04 Kriptografik Hatalar, A05 Enjeksiyon, A06 Güvensiz Tasarım, A07 Kimlik Doğrulama Hataları, A08 Yazılım veya Veri Bütünlüğü Hataları, A09 Kayıt ve Uyarı Hataları ve A10 İstisnai Durumların Hatalı Ele Alınması."
      },
      {
        en: "Notice how everything in CEN105 connects together! Today we cover injection, authentication, and cryptography. And access control connects right back to Linux file permissions from our Linux weeks! You now understand the biggest web and network attacks — awesome work on Lesson Two!",
        tr: "CEN105'teki her şeyin birbirine nasıl bağlandığına dikkat edin! Bugün enjeksiyonu, kimlik doğrulamayı ve kriptografiyi ele alıyoruz. Ve erişim kontrolü doğrudan Linux haftalarımızdaki Linux dosya izinlerine bağlanıyor! Artık en büyük web ve ağ saldırılarını anlıyorsunuz — İkinci Derste harika iş!"
      }
    ],
    vocab: [
      {
        phrase: "string concatenation",
        simpleEn: "Gluing pieces of text together with a plus sign, which becomes dangerous when building SQL queries from user input.",
        examples: [
          "Building SQL by string concatenation opens the door to SQL injection.",
          "Instead of string concatenation, always use a parameterised query."
        ],
        tr: "metin birleştirme"
      },
      {
        phrase: "always true",
        simpleEn: "A logic condition that never evaluates to false, like saying one equals one.",
        examples: [
          "In SQL injection, '1'='1' is always true, so the database returns every row.",
          "Attackers look for conditions that are always true to bypass login checks."
        ],
        tr: "her zaman doğru"
      },
      {
        phrase: "travel separately",
        simpleEn: "To be sent apart from each other so user data never mixes with database commands.",
        examples: [
          "In a parameterised query, the SQL text and the user's value travel separately.",
          "Because they travel separately, the database treats input as data only."
        ],
        tr: "ayrı ayrı taşınmak / gitmek"
      },
      {
        phrase: "minimal permissions",
        simpleEn: "Giving a program or account only the tiny set of rights it truly needs to do its job.",
        examples: [
          "Give your web app a database account with minimal permissions.",
          "Minimal permissions limit the damage if an attacker breaks into one component."
        ],
        tr: "en az yetki / asgari izinler"
      },
      {
        phrase: "rate limiting",
        simpleEn: "Controlling how many requests a user or IP address can send in a short time to protect a server.",
        examples: [
          "Rate limiting helps stop a flood of requests during a DDoS attack.",
          "With traffic filtering and rate limiting, real users can still reach the site."
        ],
        tr: "hız sınırlama / istek sınırlama"
      },
      {
        phrase: "unencrypted traffic",
        simpleEn: "Network data sent in plain, readable form so anyone watching the Wi-Fi can read it.",
        examples: [
          "On an open cafe Wi-Fi network, an attacker can read unencrypted traffic.",
          "HTTPS protects you so you never send passwords inside unencrypted traffic."
        ],
        tr: "şifresiz ağ trafiği"
      },
      {
        phrase: "cheapest defence",
        simpleEn: "The easiest and lowest-cost way to block most common cyber attacks.",
        examples: [
          "Keeping your software updated is the cheapest defence against known flaws.",
          "Applying patches early is much cheaper than paying to clean up a breach."
        ],
        tr: "en ucuz savunma"
      },
      {
        phrase: "trusted sources",
        simpleEn: "Official, verified places where it is safe to download libraries and software updates.",
        examples: [
          "Always install project dependencies from trusted sources.",
          "Checking trusted sources helps prevent software supply chain failures."
        ],
        tr: "güvenilir kaynaklar"
      },
      {
        phrase: "first update since 2021",
        simpleEn: "Describes the 2025 edition of the OWASP Top 10 web application risks list.",
        examples: [
          "The 2025 OWASP Top 10 is the first update since 2021.",
          "Software supply chain failures moved right into the top three in the 2025 list."
        ],
        tr: "2021'den bu yana ilk güncelleme"
      }
    ],
    miniStory: {
      intro: "Say hello to Buse! She is building a student club website in Python and SQLite. Let's jump into her exciting debugging story — answer fast and loud!",
      introTr: "Buse'ye merhaba de! Python ve SQLite ile bir öğrenci kulübü web sitesi geliştiriyor. Onun heyecanlı hata ayıklama hikâyesine dalalım — hızlı ve yüksek sesle cevapla!",
      beats: [
        {
          type: "statement",
          en: "Buse builds a search box for her coding club website with three members in the database: ayse, can, and zeynep.",
          tr: "Buse kodlama kulübü web sitesi için veritabanında üç üye bulunan bir arama kutusu yapar: ayse, can ve zeynep."
        },
        {
          type: "qa",
          q: "How many users are inside Buse's database table?",
          qTr: "Buse'nin veritabanı tablosunda kaç kullanıcı var?",
          a: "Three users: ayse, can, and zeynep!",
          aTr: "Üç kullanıcı: ayse, can ve zeynep!"
        },
        {
          type: "statement",
          en: "In her first draft, Buse glues the search text directly into her SQL query using string concatenation. Oops!",
          tr: "İlk taslağında Buse arama metnini metin birleştirme kullanarak doğrudan SQL sorgusuna yapıştırır. Eyvah!"
        },
        {
          type: "qa",
          q: "A curious tester types ' OR '1'='1 into the search box. What happens?",
          qTr: "Meraklı bir test kullanıcısı arama kutusuna ' OR '1'='1 yazar. Ne olur?",
          a: "The database returns ALL THREE users — ayse, can, and zeynep! Because '1'='1' is always true!",
          aTr: "Veritabanı ÜÇ kullanıcının TAMAMINI — ayse, can ve zeynep — döndürür! Çünkü '1'='1' her zaman doğrudur!"
        },
        {
          type: "statement",
          en: "Buse gasps! That is SQL injection — number A05 on the 2025 OWASP Top 10! Immediately, she rewrites her code with a parameterised query using a question mark.",
          tr: "Buse'nin nefesi kesilir! Bu SQL enjeksiyonu — 2025 OWASP Top 10'da A05! Hemen kodunu bir soru işareti kullanarak parametreli sorguyla yeniden yazar."
        },
        {
          type: "qa",
          q: "When Buse tests ' OR '1'='1 on the parameterised query, how many rows come back?",
          qTr: "Buse parametreli sorguda ' OR '1'='1 girdisini test ettiğinde kaç satır geri döner?",
          a: "NONE! Zero rows! The SQL text and the user value travel separately, so it is treated as data only!",
          aTr: "HİÇ! Sıfır satır! SQL metni ve kullanıcı değeri ayrı taşındığı için yalnızca veri olarak işlenir!"
        },
        {
          type: "statement",
          en: "Buse also gives her app a database account with minimal permissions. Great! Then she takes her laptop to a noisy cafe with free, open Wi-Fi.",
          tr: "Buse ayrıca uygulamasına en az yetkili bir veritabanı hesabı verir. Harika! Sonra dizüstü bilgisayarını ücretsiz, açık Wi-Fi olan gürültülü bir kafeye götürür."
        },
        {
          type: "qa",
          q: "On an open public Wi-Fi network, what attack can spy on unencrypted traffic?",
          qTr: "Açık bir halka açık Wi-Fi ağında hangi saldırı şifresiz trafiği gözetleyebilir?",
          a: "A Man-in-the-Middle attack! An attacker sits between Buse and the server!",
          aTr: "Ortadaki Adam (Man-in-the-Middle) saldırısı! Bir saldırgan Buse ile sunucu arasına oturur!"
        },
        {
          type: "statement",
          en: "Smart Buse turns on her VPN, checks for HTTPS, and avoids sensitive admin logins on the cafe Wi-Fi.",
          tr: "Akıllı Buse VPN'ini açar, HTTPS'i kontrol eder ve kafe Wi-Fi'ında hassas yönetici girişlerinden kaçınır."
        },
        {
          type: "qa",
          q: "Suddenly, a botnet sends thousands of requests per second to crash the club site. What attack is that?",
          qTr: "Birdenbire bir botnet kulüp sitesini çökertmek için saniyede binlerce istek gönderir. Bu hangi saldırıdır?",
          a: "A DDoS attack! A distributed attack on availability!",
          aTr: "Bir DDoS saldırısı! Erişilebilirliğe yönelik dağıtık bir saldırı!"
        },
        {
          type: "statement",
          en: "Buse protects availability with traffic filtering, rate limiting, and a CDN that absorbs the flood of traffic.",
          tr: "Buse trafik filtreleme, hız sınırlama ve trafik selini emen bir CDN ile erişilebilirliği korur."
        },
        {
          type: "qa",
          q: "Next, Buse checks her Python libraries. If a flaw has NO patch yet because the vendor does not know about it, what is it called?",
          qTr: "Sonra Buse Python kütüphanelerini kontrol eder. Bir açığın üretici henüz bilmediği için henüz yaması yoksa buna ne denir?",
          a: "A zero-day! No patch exists yet!",
          aTr: "Sıfır gün (zero-day)! Henüz yaması yoktur!"
        },
        {
          type: "statement",
          en: "Fortunately, all her library warnings have public CVE IDs and patches available — so Buse updates every single dependency from trusted sources!",
          tr: "Neyse ki tüm kütüphane uyarılarının herkese açık CVE kimlikleri ve mevcut yamaları vardır — bu yüzden Buse her bağımlılığı güvenilir kaynaklardan günceller!"
        },
        {
          type: "qa",
          q: "According to the lecture, what is the cheapest defence against most attacks?",
          qTr: "Derse göre çoğu saldırıya karşı en ucuz savunma nedir?",
          a: "Updating! Applying patches for known flaws!",
          aTr: "Güncelleme yapmak! Bilinen açıklar için yamaları uygulamak!"
        },
        {
          type: "statement",
          en: "Buse pushes her clean, updated, parameterised code. Her club website stays fast, accurate, and rock solid!",
          tr: "Buse temiz, güncel ve parametreli kodunu yükler. Kulüp web sitesi hızlı, doğru ve kaya gibi sağlam kalır!"
        }
      ]
    },
    pov: {
      intro: "Listen to Buse's story in Past, Present, and Future! Relax and absorb the natural flow of the highlighted verb tenses!",
      introTr: "Buse'nin hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle! Rahatla ve vurgulanan fiil zamanlarının doğal akışını özümse!",
      tenses: {
        past: {
          label: "Past (Yesterday)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Buse [[built]] a search page for her club site using string concatenation.",
              tr: "Dün Buse kulüp sitesi için metin birleştirme kullanarak bir arama sayfası yaptı."
            },
            {
              en: "A tester [[entered]] a SQL injection payload and [[saw]] all three users: ayse, can, and zeynep.",
              tr: "Bir test kullanıcısı bir SQL enjeksiyon girdisi girdi ve üç kullanıcının tamamını gördü: ayse, can ve zeynep."
            },
            {
              en: "Buse quickly [[switched]] to a parameterised query so the input [[traveled]] separately as data.",
              tr: "Buse girdinin veri olarak ayrı taşınması için hızlıca parametreli sorguya geçti."
            },
            {
              en: "At the cafe, she [[used]] HTTPS and a VPN so nobody [[read]] her traffic on public Wi-Fi.",
              tr: "Kafede halka açık Wi-Fi üzerinde kimsenin trafiğini okumaması için HTTPS ve VPN kullandı."
            },
            {
              en: "When a botnet [[flooded]] the site, rate limiting and a CDN [[absorbed]] the extra requests.",
              tr: "Bir botnet siteye sel gibi istek gönderdiğinde hız sınırlama ve CDN ekstra istekleri emdi."
            },
            {
              en: "Before going home, she [[updated]] every dependency that [[had]] a known CVE patch.",
              tr: "Eve gitmeden önce bilinen bir CVE yaması olan her bağımlılığı güncelledi."
            }
          ]
        },
        present: {
          label: "Present (Always)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Whenever Buse [[builds]] a web app, she [[avoids]] string concatenation in SQL queries.",
              tr: "Buse ne zaman bir web uygulaması yapsa SQL sorgularında metin birleştirmeden kaçınır."
            },
            {
              en: "She always [[writes]] parameterised queries and [[uses]] a database account with minimal permissions.",
              tr: "Her zaman parametreli sorgular yazar ve en az yetkiye sahip bir veritabanı hesabı kullanır."
            },
            {
              en: "Because the SQL text and values [[travel]] separately, injection attacks [[return]] zero rows.",
              tr: "SQL metni ve değerler ayrı taşındığı için enjeksiyon saldırıları sıfır satır döndürür."
            },
            {
              en: "When she [[works]] in a cafe, she [[protects]] her connection with HTTPS and a VPN.",
              tr: "Bir kafede çalıştığında bağlantısını HTTPS ve VPN ile korur."
            },
            {
              en: "She [[blocks]] DDoS floods using traffic filtering, rate limiting, and reliable CDNs.",
              tr: "Trafik filtreleme, hız sınırlama ve güvenilir CDN'ler kullanarak DDoS sellerini engeller."
            },
            {
              en: "She also [[checks]] the OWASP Top 10 and [[updates]] her packages from trusted sources.",
              tr: "Ayrıca OWASP Top 10 listesini kontrol eder ve paketlerini güvenilir kaynaklardan günceller."
            }
          ]
        },
        future: {
          label: "Future (Next Month)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next month, Buse [[will launch]] a much larger university event platform.",
              tr: "Gelecek ay Buse çok daha büyük bir üniversite etkinlik platformu başlatacak."
            },
            {
              en: "Every database query [[will use]] prepared statements so attackers [[will never bypass]] filters.",
              tr: "Saldırganların filtreleri asla aşamaması için her veritabanı sorgusu hazır ifadeler kullanacak."
            },
            {
              en: "If a botnet [[sends]] thousands of requests per second, her CDN and edge servers [[will absorb]] the spike.",
              tr: "Bir botnet saniyede binlerce istek gönderirse CDN'i ve uç sunucuları artışı emecek."
            },
            {
              en: "She [[will warn]] students not to make sensitive logins over open public Wi-Fi.",
              tr: "Öğrencileri açık halka açık Wi-Fi üzerinden hassas girişler yapmamaları konusunda uyaracak."
            },
            {
              en: "Her team [[will monitor]] CVEs carefully and [[will patch]] dependencies before attackers exploit them.",
              tr: "Ekibi CVE'leri dikkatle takip edecek ve saldırganlar faydalanmadan bağımlılıkları yamalayacak."
            },
            {
              en: "By following the 2025 OWASP Top 10, Buse [[will build]] safer, stronger web apps!",
              tr: "2025 OWASP Top 10'u takip ederek Buse daha güvenli, daha güçlü web uygulamaları inşa edecek!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Why do parameterised queries (prepared statements) stop SQL injection?",
        qTr: "Parametreli sorgular (hazır ifadeler) SQL enjeksiyonunu neden durdurur?",
        a: "Because the SQL command and the user's input travel separately. The database treats the input strictly as data, never as executable SQL code.",
        aTr: "Çünkü SQL komutu ve kullanıcı girdisi ayrı taşınır. Veritabanı girdiyi asla çalıştırılabilir SQL kodu olarak değil, yalnızca veri olarak işler."
      },
      {
        q: "How is a zero-day vulnerability different from a normal CVE vulnerability?",
        qTr: "Sıfır gün (zero-day) güvenlik açığı normal bir CVE açığından nasıl farklıdır?",
        a: "A normal known flaw has a public CVE ID and usually a patch available. A zero-day is unknown to the vendor, so no patch exists yet.",
        aTr: "Normal bilinen bir açığın herkese açık bir CVE kimliği ve genellikle mevcut bir yaması vardır. Sıfır gün açığı ise üretici tarafından bilinmez, bu yüzden henüz yaması yoktur."
      },
      {
        q: "Name three defences against a DDoS attack mentioned in the lecture.",
        qTr: "Derste bahsedilen DDoS saldırısına karşı üç savunma yöntemini söyleyin.",
        a: "Traffic filtering, rate limiting, and CDNs / edge servers that absorb the flood of traffic.",
        aTr: "Trafik filtreleme, hız sınırlama (rate limiting) ve trafik selini emen CDN'ler / uç sunucular."
      }
    ]
  },
  {
    id: 3,
    shortTitle: "Identity, MFA & Passwords",
    title: "Lesson 3: Authentication, MFA & Password Science",
    subtitle: "Proving who you are, why length beats complexity, and how sites store passwords safely",
    slideRange: "Slides 17–21 (Main Lecture)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Hey there, champion! Welcome to Lesson Three! Today we are talking about something you use every single day: logging in, passwords, multifactor authentication, and how websites hide your password inside their database. Let's jump right in!",
        tr: "Selam şampiyon! Üçüncü Derse hoş geldin! Bugün her gün kullandığın bir şeyden konuşuyoruz: giriş yapmak, parolalar, çok faktörlü kimlik doğrulama ve web sitelerinin parolanı veritabanlarında nasıl sakladığı. Hemen başlayalım!"
      },
      {
        en: "First, don't mix up three important steps! Step one is Identification: who do you claim to be? For example, typing your username. Step two is Authentication: can you prove it? For example, your password, a code, or your fingerprint. Step three is Authorisation: what are you allowed to do? For example, a student versus an administrator! Remember this rule: logging in proves who you are — it does NOT mean you may do everything!",
        tr: "İlk olarak üç önemli adımı birbirine karıştırmayın! Birinci adım Kimlik Tanımlama (Identification): kim olduğunuzu iddia ediyorsunuz? Örneğin kullanıcı adınızı yazmak. İkinci adım Kimlik Doğrulama (Authentication): bunu kanıtlayabiliyor musunuz? Örneğin parolanız, bir kod veya parmak iziniz. Üçüncü adım Yetkilendirme (Authorisation): ne yapmanıza izin veriliyor? Örneğin bir öğrenciye karşı bir yönetici! Şu kuralı hatırlayın: giriş yapmak kim olduğunuzu kanıtlar — her şeyi yapabileceğiniz anlamına GELMEZ!"
      },
      {
        en: "That connects directly to a super important rule called least privilege! Give each user and program only the permissions it actually needs — just like Linux file permissions or a restricted database account. If a student account only needs to read grades, don't give it permission to edit them!",
        tr: "Bu doğrudan en az yetki (least privilege) adı verilen çok önemli bir kurala bağlanır! Her kullanıcıya ve programa yalnızca gerçekten ihtiyaç duyduğu izinleri verin — tıpkı Linux dosya izinleri veya kısıtlı bir veritabanı hesabı gibi. Bir öğrenci hesabının yalnızca notları okuması gerekiyorsa ona notları düzenleme izni vermeyin!"
      },
      {
        en: "Now let's talk about Multifactor Authentication, or MFA! There are three kinds of proof. Factor one: something you know — like a password or PIN. Factor two: something you have — like a phone app, a security key, or a SIM card. Factor three: something you are — like a fingerprint or your face. MFA combines two or more DIFFERENT kinds! So even if someone steals your password, a stolen password alone is NO longer enough!",
        tr: "Şimdi Çok Faktörlü Kimlik Doğrulamadan, yani MFA'dan konuşalım! Üç tür kanıt vardır. Birinci faktör: bildiğiniz bir şey — parola veya PIN gibi. İkinci faktör: sahip olduğunuz bir şey — bir telefon uygulaması, güvenlik anahtarı veya SIM kart gibi. Üçüncü faktör: olduğunuz bir şey — parmak izi veya yüzünüz gibi. MFA iki veya daha fazla FARKLI türü birleştirir! Yani biri parolanızı çalsa bile çalınan bir parola tek başına ARTIK yeterli değildir!"
      },
      {
        en: "Here is a smart tip: an authenticator app or a physical security key is stronger than an SMS code! And remember Lesson One? Colonial Pipeline's old VPN account had only a password — no MFA at all! That one missing factor cost 4.4 million dollars!",
        tr: "İşte akıllı bir ipucu: bir doğrulama uygulaması veya fiziksel güvenlik anahtarı bir SMS kodundan daha güçlüdür! Ve Birinci Dersi hatırlıyor musunuz? Colonial Pipeline'ın eski VPN hesabında sadece bir parola vardı — hiç MFA yoktu! O eksik kalan tek faktör 4,4 milyon dolara mal oldu!"
      },
      {
        en: "Let's learn how to create good passwords! Rule one: LENGTH matters MORE than complexity! A long passphrase of random words beats a short password full of symbols every time. Rule two: use a UNIQUE password for every site — if one site leaks, your other accounts stay safe! Rule three: use a password manager! It remembers a different strong password for every site, so your brain doesn't have to.",
        tr: "İyi parolalar oluşturmayı öğrenelim! Birinci kural: UZUNLUK karmaşıklıktan DAHA önemlidir! Rastgele kelimelerden oluşan uzun bir parola cümlesi, sembollerle dolu kısa bir parolayı her zaman yener. İkinci kural: her site için BENZERSİZ bir parola kullanın — bir site sızdırılırsa diğer hesaplarınız güvende kalır! Üçüncü kural: bir parola yöneticisi kullanın! Her site için farklı ve güçlü bir parolayı o hatırlar, böylece beyninizin hatırlaması gerekmez."
      },
      {
        en: "What does modern guidance say? NIST SP 800-63B advises websites to allow long passwords, check them against known-leaked password lists, and NOT force regular password changes! And what should you avoid? Never use 123456, password, your name or birthday, the same password everywhere, or security questions with guessable answers!",
        tr: "Modern rehberlik ne diyor? NIST SP 800-63B, web sitelerinin uzun parolalara izin vermesini, bunları bilinen sızdırılmış parola listelerine karşı kontrol etmesini ve düzenli parola değişikliklerini ZORLAMAMASINI önerir! Peki nelerden kaçınmalısınız? Asla 123456, password, adınız veya doğum gününüz, her yerde aynı parola ya da tahmin edilebilir cevaplı güvenlik soruları kullanmayın!"
      },
      {
        en: "Wait — let's PROVE why length wins using real math! Suppose an attacker has a stolen database of fast hashes and can make 10 to the power of 10 guesses per second — that is 10 billion guesses every second! Look at what happens: 8 lowercase letters give 2.1 times 10 to the 11 possibilities — cracked in about 21 seconds! 8 characters with 94 symbols give 6.1 times 10 to the 15 — about 7 days. 12 lowercase letters give 9.5 times 10 to the 16 — about 110 days! Now jump to 16 lowercase letters: 4.4 times 10 to the 22 possibilities — about 138,000 YEARS! Whoa! From 21 seconds to 138,000 years just by making it longer!",
        tr: "Durun — gerçek matematikle uzunluğun neden kazandığını KANITLAYALIM! Diyelim ki bir saldırganın elinde hızlı özetlerden (hash) oluşan çalınmış bir veritabanı var ve saniyede 10 üzeri 10 tahmin yapabiliyor — yani saniyede 10 milyar tahmin! Bakın ne oluyor: 8 küçük harf 2,1×10^11 olasılık verir — yaklaşık 21 saniyede kırılır! 94 sembollü 8 karakter 6,1×10^15 verir — yaklaşık 7 gün. 12 küçük harf 9,5×10^16 verir — yaklaşık 110 gün! Şimdi 16 küçük harfe atlayın: 4,4×10^22 olasılık — yaklaşık 138.000 YIL! Vay be! Sadece uzatarak 21 saniyeden 138.000 yıla!"
      },
      {
        en: "And remember two extra facts! Real websites use deliberately slow hashes, which cuts the attacker's guessing rate a great deal. Also, humans pick predictable passwords, so attackers try common ones first in a dictionary attack!",
        tr: "Ve iki ekstra gerçeği hatırlayın! Gerçek web siteleri kasıtlı olarak yavaş hash fonksiyonları kullanır, bu da saldırganın tahmin hızını büyük ölçüde düşürür. Ayrıca insanlar tahmin edilebilir parolalar seçer, bu yüzden saldırganlar bir sözlük saldırısında (dictionary attack) önce yaygın olanları dener!"
      },
      {
        en: "Finally, how should websites store your password? NEVER store the password itself! Store its hash! A hash function turns any input into a fixed-size fingerprint and CANNOT be reversed. Even a tiny change gives a completely different result! Look at SHA-256: lowercase 'hello' produces 2cf24dba5fb0a30e...9824. Capital 'Hello' produces 185f8db32271fe25...1969! Totally different! When you log in, the site hashes what you typed and compares it with the stored hash.",
        tr: "Son olarak web siteleri parolanızı nasıl saklamalıdır? ASLA parolanın kendisini saklamayın! Hash değerini saklayın! Bir hash fonksiyonu herhangi bir girdiyi sabit boyutlu bir parmak izine dönüştürür ve GERİ ÇEVRİLEMEZ. Küçücük bir değişiklik bile tamamen farklı bir sonuç verir! SHA-256'ya bakın: küçük 'hello' 2cf24dba5fb0a30e...9824 üretir. Büyük 'Hello' 185f8db32271fe25...1969 üretir! Tamamen farklı! Giriş yaptığınızda site yazdığınız şeyi hash'ler ve saklanan hash ile karşılaştırır."
      },
      {
        en: "And add a SALT! A salt is a random value added for each user, so two users with the exact same password get completely different hashes! Good websites use real password hashes such as bcrypt or Argon2. Amazing job! You finished Lesson Three and the entire first part of Week Fourteen!",
        tr: "Ve bir TUZ (SALT) ekleyin! Tuz, her kullanıcı için eklenen rastgele bir değerdir, böylece aynı parolaya sahip iki kullanıcı tamamen farklı hash değerleri alır! İyi web siteleri bcrypt veya Argon2 gibi gerçek parola hash'leri kullanır. Harika iş! Üçüncü Dersi ve 14. Haftanın tüm birinci bölümünü bitirdin!"
      }
    ],
    vocab: [
      {
        phrase: "least privilege",
        simpleEn: "The rule of giving each user or program only the exact permissions needed for its job.",
        examples: [
          "Least privilege means a student account cannot delete university grade tables.",
          "Both Linux file permissions and restricted database accounts follow least privilege."
        ],
        tr: "en az yetki (ilkesi)"
      },
      {
        phrase: "something you know",
        simpleEn: "The first MFA factor — a secret stored in your memory, like a password or PIN.",
        examples: [
          "A password is an example of something you know.",
          "Strong MFA mixes something you know with something you have or are."
        ],
        tr: "bildiğiniz bir şey"
      },
      {
        phrase: "something you have",
        simpleEn: "The second MFA factor — a physical object or app you carry, like a phone or security key.",
        examples: [
          "An authenticator app is safer than SMS as something you have.",
          "Even if a hacker guesses your password, they still need something you have."
        ],
        tr: "sahip olduğunuz bir şey"
      },
      {
        phrase: "something you are",
        simpleEn: "The third MFA factor — a biometric feature of your own body, like a fingerprint or face.",
        examples: [
          "Unlocking your phone with your face uses something you are.",
          "Combining a password and a fingerprint adds something you are to your login."
        ],
        tr: "olduğunuz bir şey"
      },
      {
        phrase: "long passphrase",
        simpleEn: "A password built from several random words together, making it easy to remember and hard to crack.",
        examples: [
          "A long passphrase of random words beats a short complex password.",
          "Moving from 8 to 16 letters turns cracking time into roughly 138,000 years."
        ],
        tr: "uzun parola cümlesi"
      },
      {
        phrase: "unique per site",
        simpleEn: "Using a completely different password on every single website and app.",
        examples: [
          "Keep passwords unique per site so one data leak cannot unlock everything.",
          "A password manager makes keeping passwords unique per site effortless."
        ],
        tr: "her site için benzersiz"
      },
      {
        phrase: "dictionary attack",
        simpleEn: "When attackers try common words and predictable passwords first instead of random letters.",
        examples: [
          "Passwords like 123456 fall in milliseconds to a dictionary attack.",
          "Humans pick predictable words, so hackers love running a dictionary attack."
        ],
        tr: "sözlük saldırısı"
      },
      {
        phrase: "cannot be reversed",
        simpleEn: "A one-way operation — you can compute the fingerprint from the password, but never go back.",
        examples: [
          "A hash function produces a fingerprint that cannot be reversed.",
          "Because a hash cannot be reversed, websites compare hashes during login."
        ],
        tr: "geri çevrilemez / tersine döndürülemez"
      },
      {
        phrase: "deliberately slow hashes",
        simpleEn: "Special password hashing methods like bcrypt or Argon2 built to slow down attackers guessing billions of passwords.",
        examples: [
          "Real websites use deliberately slow hashes like bcrypt or Argon2.",
          "Deliberately slow hashes cut an attacker's guessing speed dramatically."
        ],
        tr: "kasıtlı olarak yavaş özetleme (hash) yöntemleri"
      }
    ],
    miniStory: {
      intro: "Meet Mina! She is setting up her brand-new student email and coding account. Jump in and answer every question about Mina's smart choices!",
      introTr: "Mina ile tanışın! Yepyeni öğrenci e-postasını ve kodlama hesabını kuruyor. Hikâyeye atla ve Mina'nın akıllı seçimleri hakkındaki her soruyu cevapla!",
      beats: [
        {
          type: "statement",
          en: "Mina creates her new university account. First she types her username, then her password, and finally she sees only student features — not admin tools!",
          tr: "Mina yeni üniversite hesabını oluşturur. Önce kullanıcı adını yazar, sonra parolasını girer ve sonunda yalnızca öğrenci özelliklerini görür — yönetici araçlarını değil!"
        },
        {
          type: "qa",
          q: "Typing her password proves who she is. What step is that — identification, authentication, or authorisation?",
          qTr: "Parolasını yazmak kim olduğunu kanıtlar. Bu hangi adımdır — kimlik tanımlama, kimlik doğrulama mı yoksa yetkilendirme mi?",
          a: "Authentication! Identification is the username, and authorisation is what she is allowed to do!",
          aTr: "Kimlik doğrulama (Authentication)! Kimlik tanımlama kullanıcı adıdır, yetkilendirme ise ne yapmasına izin verildiğidir!"
        },
        {
          type: "statement",
          en: "At first, Mina thinks about picking a super short password with weird symbols, like 8 characters total. Then she remembers the math!",
          tr: "Başta Mina toplam 8 karakterli garip sembollü çok kısa bir parola seçmeyi düşünür. Sonra matematiği hatırlar!"
        },
        {
          type: "qa",
          q: "At 10 billion guesses per second, how long does 8 lowercase letters take to crack versus 16 lowercase letters?",
          qTr: "Saniyede 10 milyar tahminde 8 küçük harf ne kadar sürede kırılır, 16 küçük harf ne kadar sürede kırılır?",
          a: "8 lowercase letters take about 21 seconds! 16 lowercase letters take about 138,000 years!",
          aTr: "8 küçük harf yaklaşık 21 saniye sürer! 16 küçük harf yaklaşık 138.000 yıl sürer!"
        },
        {
          type: "statement",
          en: "Mina laughs! She picks a long passphrase of random words and saves a unique password for every single site inside her password manager.",
          tr: "Mina güler! Rastgele kelimelerden oluşan uzun bir parola cümlesi seçer ve parola yöneticisinin içinde her site için benzersiz bir parola kaydeder."
        },
        {
          type: "qa",
          q: "Why does Mina use a unique password on every site?",
          qTr: "Mina neden her sitede benzersiz bir parola kullanır?",
          a: "Because if one site leaks, all her other accounts stay completely safe!",
          aTr: "Çünkü bir site sızarsa diğer tüm hesapları tamamen güvende kalır!"
        },
        {
          type: "statement",
          en: "Next, Mina turns on multifactor authentication! She skips plain SMS codes and sets up an authenticator app on her phone.",
          tr: "Sonra Mina çok faktörlü kimlik doğrulamayı açar! Düz SMS kodlarını atlar ve telefonuna bir doğrulama uygulaması kurar."
        },
        {
          type: "qa",
          q: "Which is stronger — an SMS code or an authenticator app / security key?",
          qTr: "Hangisi daha güçlüdür — SMS kodu mu yoksa doğrulama uygulaması / güvenlik anahtarı mı?",
          a: "An authenticator app or a security key! It is stronger than an SMS code!",
          aTr: "Bir doğrulama uygulaması veya güvenlik anahtarı! SMS kodundan daha güçlüdür!"
        },
        {
          type: "statement",
          en: "Mina wonders: 'Wait — does the university website save my actual password inside its database?' She checks the security lesson notes and relaxes.",
          tr: "Mina merak eder: 'Dur — üniversite web sitesi gerçek parolamı veritabanına kaydediyor mu?' Güvenlik dersi notlarına bakar ve rahatlar."
        },
        {
          type: "qa",
          q: "Should a website store your real password or its hash?",
          qTr: "Bir web sitesi gerçek parolanızı mı yoksa hash değerini mi saklamalıdır?",
          a: "Its hash! NEVER the password itself! A hash cannot be reversed!",
          aTr: "Hash değerini! ASLA parolanın kendisini değil! Bir hash geri çevrilemez!"
        },
        {
          type: "statement",
          en: "Mina tests SHA-256 on 'hello' and 'Hello' in class. Even changing ONE single capital letter gives a completely different fingerprint!",
          tr: "Mina sınıfta 'hello' ve 'Hello' üzerinde SHA-256'yı test eder. TEK bir büyük harfi değiştirmek bile tamamen farklı bir parmak izi verir!"
        },
        {
          type: "qa",
          q: "Suppose Mina and her roommate accidentally pick the same password. What random value gives them different stored hashes?",
          qTr: "Diyelim ki Mina ve oda arkadaşı yanlışlıkla aynı parolayı seçti. Hangi rastgele değer onlara farklı saklanan hash değerleri verir?",
          a: "A salt! A random value added per user before hashing!",
          aTr: "Bir tuz (salt)! Hashlemeden önce kullanıcı başına eklenen rastgele bir değer!"
        },
        {
          type: "statement",
          en: "The system also uses modern password hashing like bcrypt or Argon2 so attackers cannot guess fast even if they steal the database.",
          tr: "Sistem ayrıca saldırganların veritabanını çalsalar bile hızlı tahmin yapamaması için bcrypt veya Argon2 gibi modern parola hash'leri kullanır."
        },
        {
          type: "qa",
          q: "Does logging in as a student give Mina permission to change grades?",
          qTr: "Öğrenci olarak giriş yapmak Mina'ya notları değiştirme izni verir mi?",
          a: "No! Logging in only proves who she is. Least privilege limits her to student actions!",
          aTr: "Hayır! Giriş yapmak yalnızca kim olduğunu kanıtlar. En az yetki onu öğrenci işlemleriyle sınırlar!"
        },
        {
          type: "statement",
          en: "Mina closes her laptop with a big smile. With a long passphrase, a password manager, and an authenticator app, her account is locked down tight!",
          tr: "Mina kocaman bir gülümsemeyle dizüstü bilgisayarını kapatır. Uzun bir parola cümlesi, parola yöneticisi ve doğrulama uygulamasıyla hesabı sımsıkı kilitlidir!"
        }
      ]
    },
    pov: {
      intro: "Hear Mina's login journey in Past, Present, and Future! Just listen to the story and let the highlighted verbs stick in your ears naturally!",
      introTr: "Mina'nın giriş yolculuğunu Geçmiş, Geniş ve Gelecek zamanlarda dinle! Sadece hikâyeyi dinle ve vurgulanan fiillerin doğal olarak kulağına yerleşmesine izin ver!",
      tenses: {
        past: {
          label: "Past (Last Week)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last week, Mina [[replaced]] her short 8-character password with a long passphrase of random words.",
              tr: "Geçen hafta Mina kısa 8 karakterli parolasını rastgele kelimelerden oluşan uzun bir parola cümlesiyle değiştirdi."
            },
            {
              en: "She [[saved]] a unique password for each website inside her new password manager.",
              tr: "Yeni parola yöneticisinin içinde her web sitesi için benzersiz bir parola kaydetti."
            },
            {
              en: "Then she [[enabled]] MFA using an authenticator app instead of a simple SMS code.",
              tr: "Sonra basit bir SMS kodu yerine bir doğrulama uygulaması kullanarak MFA'yı etkinleştirdi."
            },
            {
              en: "In class, she [[hashed]] 'hello' and 'Hello' with SHA-256 and [[saw]] two completely different fingerprints.",
              tr: "Sınıfta 'hello' ve 'Hello' kelimelerini SHA-256 ile hashledi ve tamamen farklı iki parmak izi gördü."
            },
            {
              en: "She [[learned]] that websites [[added]] a random salt per user so equal passwords looked different.",
              tr: "Aynı parolaların farklı görünmesi için web sitelerinin kullanıcı başına rastgele bir tuz eklediğini öğrendi."
            },
            {
              en: "By Friday, her student account [[had]] strong protection while least privilege [[kept]] admin tools separate.",
              tr: "Cumaya kadar öğrenci hesabı güçlü korumaya sahipti ve en az yetki yönetici araçlarını ayrı tuttu."
            }
          ]
        },
        present: {
          label: "Present (Every Day)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, Mina [[relies]] on long passphrases because length [[beats]] complexity.",
              tr: "Her gün Mina uzun parola cümlelerine güvenir çünkü uzunluk karmaşıklığı yener."
            },
            {
              en: "Her password manager [[remembers]] a different strong password that [[is]] unique per site.",
              tr: "Parola yöneticisi her site için benzersiz olan farklı ve güçlü bir parolayı hatırlar."
            },
            {
              en: "Whenever she [[logs]] in, her authenticator app [[adds]] a second proof — something she has.",
              tr: "Ne zaman giriş yapsa doğrulama uygulaması ikinci bir kanıt ekler — sahip olduğu bir şey."
            },
            {
              en: "A stolen password alone never [[works]] because MFA [[demands]] two different factors.",
              tr: "Çalınan bir parola tek başına asla çalışmaz çünkü MFA iki farklı faktör ister."
            },
            {
              en: "Well-built websites [[hash]] passwords with salt and [[use]] slow tools like bcrypt or Argon2.",
              tr: "İyi yapılmış web siteleri parolaları tuzla hashler ve bcrypt veya Argon2 gibi yavaş araçlar kullanır."
            },
            {
              en: "And least privilege [[ensures]] every user only [[gets]] the exact permissions they need.",
              tr: "Ve en az yetki her kullanıcının yalnızca ihtiyaç duyduğu izinleri almasını sağlar."
            }
          ]
        },
        future: {
          label: "Future (In Her First Job)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In her first job, Mina [[will design]] a secure login system for thousands of users.",
              tr: "İlk işinde Mina binlerce kullanıcı için güvenli bir giriş sistemi tasarlayacak."
            },
            {
              en: "Her system [[will allow]] long passphrases and [[will check]] them against known-leaked password lists.",
              tr: "Sistemi uzun parola cümlelerine izin verecek ve bunları bilinen sızdırılmış parola listelerine karşı kontrol edecek."
            },
            {
              en: "Following NIST SP 800-63B, it [[will not force]] annoying regular password changes.",
              tr: "NIST SP 800-63B'yi takip ederek can sıkıcı düzenli parola değişikliklerini zorlamayacak."
            },
            {
              en: "The backend [[will never store]] plaintext passwords; it [[will store]] salted bcrypt or Argon2 hashes.",
              tr: "Arka uç asla düz metin parola saklamayacak; tuzlanmış bcrypt veya Argon2 hash değerleri saklayacak."
            },
            {
              en: "She [[will require]] MFA with authenticator apps or security keys on every important account.",
              tr: "Her önemli hesapta doğrulama uygulamaları veya güvenlik anahtarlarıyla MFA zorunluluğu getirecek."
            },
            {
              en: "And her team [[will separate]] identification, authentication, and authorisation cleanly from day one!",
              tr: "Ve ekibi ilk günden itibaren kimlik tanımlama, kimlik doğrulama ve yetkilendirmeyi temiz bir şekilde ayıracak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Explain the difference between identification, authentication, and authorisation with one example each.",
        qTr: "Kimlik tanımlama, kimlik doğrulama ve yetkilendirme arasındaki farkı birer örnekle açıklayın.",
        a: "Identification: who you claim to be (username). Authentication: proving it (password, code, fingerprint). Authorisation: what you are allowed to do (student vs. administrator).",
        aTr: "Kimlik tanımlama: kim olduğunuzu iddia ettiğiniz (kullanıcı adı). Kimlik doğrulama: bunu kanıtlamak (parola, kod, parmak izi). Yetkilendirme: ne yapmanıza izin verildiği (öğrenci vs. yönetici)."
      },
      {
        q: "Why is a long passphrase better than a short complex password?",
        qTr: "Uzun bir parola cümlesi neden kısa ve karmaşık bir paroladan daha iyidir?",
        a: "Because length multiplies the number of possibilities far more. At 10^10 guesses/s, 8 characters with 94 symbols take about 7 days, whereas 16 lowercase letters take about 138,000 years.",
        aTr: "Çünkü uzunluk olasılık sayısını çok daha fazla çarpar. Saniyede 10^10 tahminde 94 sembollü 8 karakter yaklaşık 7 gün sürerken, 16 küçük harf yaklaşık 138.000 yıl sürer."
      },
      {
        q: "What is a salt in password storage, and what problem does it solve?",
        qTr: "Parola saklamada tuz (salt) nedir ve hangi sorunu çözer?",
        a: "A salt is a random value added per user before hashing. Without it, two users with the same password get identical hashes; with a salt, every stored hash is different.",
        aTr: "Tuz, hashlemeden önce kullanıcı başına eklenen rastgele bir değerdir. Tuz olmadan aynı parolaya sahip iki kullanıcı aynı hash değerini alır; tuzla birlikte saklanan her hash farklı olur."
      }
    ]
  }
];
