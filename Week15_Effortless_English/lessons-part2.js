/* Week 15 — Effortless English Studio (Lessons 4–5)
 * Source: CEN105 Week_15.pdf — Main Lecture Slides (Pages 1–108 ONLY)
 * No Appendix content included.
 */

window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "KVKK, GDPR & Privacy",
    title: "Lesson 4: Personal Data, KVKK, GDPR & Privacy by Design",
    subtitle: "Your data rights, Türkiye's Law No. 6698 & 2024 update, and the 6-step privacy checklist",
    slideRange: "Slides 50–67 & 89–93 (Main Lecture)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome to Lesson Four! Give yourself a big high-five — you are already more than halfway through the series! Today we talk about data that belongs to YOU: personal data, GDPR in Europe, KVKK in Türkiye, and how engineers build Privacy by Design.",
        tr: "Dördüncü Derse hoş geldiniz! Kendinize kocaman bir beşlik çakın — serinin yarısını şimdiden geçtiniz! Bugün SİZE ait olan verilerden konuşuyoruz: kişisel veri, Avrupa'da GDPR, Türkiye'de KVKK ve mühendislerin Tasarımda Gizliliği (Privacy by Design) nasıl kurduğu."
      },
      {
        en: "First, what counts as personal data? Any information about an identified or identifiable person! That includes your name, ID number, email, location, and photos — AND technical stuff like an IP address or a device ID!",
        tr: "Önce ne kişisel veri sayılır? Kimliği belirli veya belirlenebilir bir kişiye ilişkin her türlü bilgi! Buna adınız, kimlik numaranız, e-postanız, konumunuz ve fotoğraflarınız — VE IP adresi ya da cihaz kimliği gibi teknik şeyler de dâhildir!"
      },
      {
        en: "Some data is extra sensitive. Laws call these special categories: health, religion, ethnic origin, political opinion, biometric and genetic data, sexual life, and criminal records. Special categories need extra strong care and protection!",
        tr: "Bazı veriler ekstra hassastır. Yasalar bunlara özel nitelikli veriler der: sağlık, din, etnik köken, siyasi görüş, biyometrik ve genetik veriler, cinsel hayat ve adli sicil kayıtları. Özel nitelikli veriler ekstra güçlü özen ve koruma gerektirir!"
      },
      {
        en: "And remember three key roles! First, the data subject — that is the person the data is about. YOU are a data subject! Second, the controller — the company or organization that decides WHY and HOW data is processed. Third, the processor — someone who processes data on the controller's behalf, like a cloud service.",
        tr: "Ve üç temel rolü hatırlayın! Birincisi, ilgili kişi (veri sahibi) — verinin ait olduğu kişi. SİZ bir ilgili kişisiniz! İkincisi, veri sorumlusu — verinin NEDEN ve NASIL işleneceğine karar veren şirket veya kurum. Üçüncüsü, veri işleyen — bir bulut hizmeti gibi veri sorumlusu adına veriyi işleyen taraf."
      },
      {
        en: "One bonus detail: what about properly anonymised data, where NOBODY can ever be identified? Properly anonymised data is outside these data protection laws!",
        tr: "Bir bonus ayrıntı: HİÇ KİMSENİN kimliğinin belirlenemeyeceği şekilde düzgünce anonimleştirilmiş veriler ne olur? Düzgünce anonimleştirilmiş veriler bu veri koruma yasalarının dışındadır!"
      },
      {
        en: "Now let's compare GDPR and KVKK side by side! GDPR is the European Union's data protection law, Regulation 2016/679, in force since 25 May 2018. Cool fact: GDPR even reaches organizations OUTSIDE the EU if they offer services to people inside the EU! The fines are huge: up to twenty million euros or four percent of worldwide annual turnover, whichever is higher!",
        tr: "Şimdi GDPR ve KVKK'yı yan yana karşılaştıralım! GDPR, Avrupa Birliği'nin veri koruma yasasıdır; 2016/679 sayılı Tüzük, 25 Mayıs 2018'den beri yürürlüktedir. İlginç bilgi: GDPR, AB içindeki insanlara hizmet sunan AB DIŞI kuruluşlara da ulaşır! Cezaları devasadır: hangisi daha yüksekse 20 milyon avroya veya yıllık küresel cironun yüzde 4'üne kadar!"
      },
      {
        en: "GDPR includes core principles — lawful and transparent use, purpose limitation, data minimisation, accuracy, limited storage, security, and accountability — plus strong rights: be informed, access, correction, erasure (the famous 'right to be forgotten'), portability, objection, and no purely automated decisions.",
        tr: "GDPR temel ilkeler içerir — hukuka uygun ve şeffaf kullanım, amaç sınırlaması, veri minimizasyonu, doğruluk, sınırlı saklama, güvenlik ve hesap verebilirlik — artı güçlü haklar: bilgilendirilme, erişim, düzeltme, silme (ünlü 'unutulma hakkı'), taşınabilirlik, itiraz ve tamamen otomatik kararlara tabi olmama."
      },
      {
        en: "Now look at Türkiye's law: KVKK, Law Number 6698 on the Protection of Personal Data, from 2016! It is supervised by the Personal Data Protection Authority — KVKK Kurumu. KVKK is built on the same smart ideas as the EU rules: lawful processing, specified purpose, proportionality, and security.",
        tr: "Şimdi Türkiye'nin yasasına bakalım: 2016 tarihli 6698 sayılı Kişisel Verilerin Korunması Kanunu, yani KVKK! Kişisel Verileri Koruma Kurumu — KVKK Kurumu — tarafından denetlenir. KVKK, AB kurallarıyla aynı akıllı fikirler üzerine kuruludur: hukuka uygun işleme, belirli amaç, ölçülülük ve güvenlik."
      },
      {
        en: "Under KVKK, your rights let you learn whether your data is processed and why, request correction or deletion, know who received your data, object to results of purely automated analysis, and claim compensation! Don't forget the 2024 update: Law Number 7499, published on 12 March 2024 and in force on 1 June 2024, changed the rules on special categories of data and on transfers abroad. And if your app has users in both Türkiye and the EU, BOTH laws may apply!",
        tr: "KVKK kapsamında haklarınız; verinizin işlenip işlenmediğini ve nedenini öğrenmenize, düzeltme veya silme talep etmenize, verinizi kimlerin aldığını bilmenize, tamamen otomatik analiz sonuçlarına itiraz etmenize ve tazminat talep etmenize olanak tanır! 2024 güncellemesini unutmayın: 12 Mart 2024'te yayımlanan ve 1 Haziran 2024'te yürürlüğe giren 7499 sayılı Kanun, özel nitelikli veriler ve yurt dışına aktarım kurallarını değiştirdi. Uygulamanızın hem Türkiye'de hem AB'de kullanıcısı varsa İKİ yasa da uygulanabilir!"
      },
      {
        en: "So how do engineers follow these rules from day one? Use the six-step Privacy by Design checklist! One: collect only what you need — minimisation. Two: say why you collect it, and use it only for that purpose. Three: keep it only as long as needed — retention limits. Four: protect it with encryption, access control, and logging. Five: make deletion and export possible — INCLUDING in backups! Six: keep it private by default, and ALWAYS test with fake data, not real people's data!",
        tr: "Peki mühendisler bu kurallara ilk günden nasıl uyar? Altı adımlı Tasarımda Gizlilik (Privacy by Design) kontrol listesini kullanın! Bir: sadece ihtiyacınız olanı toplayın — minimizasyon. İki: neden topladığınızı söyleyin ve sadece o amaçla kullanın. Üç: sadece gerektiği kadar saklayın — saklama sınırları. Dört: şifreleme, erişim kontrolü ve kayıt tutmayla koruyun. Beş: silmeyi ve dışa aktarmayı mümkün kılın — yedekler DÂHİL! Altı: varsayılan olarak gizli tutun ve her zaman gerçek insanların verisiyle değil SAHTE veriyle test edin!"
      },
      {
        en: "And remember Activity Two — Your Data, Your Rights! Want a copy of your data from an app you use every day? Send a polite request to the data controller under KVKK Article 11 (or GDPR Article 15)! Under KVKK, they must answer within thirty days. Under GDPR, within one month! If nobody answers, you can complain to the KVKK Authority in Türkiye, or to the national data protection authority in the EU!",
        tr: "Ve İkinci Etkinliği hatırlayın — Veriniz, Haklarınız! Her gün kullandığınız bir uygulamadan verilerinizin kopyasını mı istiyorsunuz? Veri sorumlusuna KVKK Madde 11 (veya GDPR Madde 15) kapsamında nazik bir talep gönderin! KVKK'ya göre otuz gün içinde yanıt vermek zorundalar. GDPR'ye göre bir ay içinde! Kimse yanıt vermezse Türkiye'de KVKK Kurumu'na veya AB'de ulusal veri koruma otoritesine şikâyet edebilirsiniz!"
      }
    ],
    vocab: [
      {
        phrase: "special categories of data",
        simpleEn: "Extra sensitive personal information that needs stronger legal protection, like health or biometric data.",
        examples: [
          "Fingerprints, health records, and political views are special categories of data.",
          "Law No. 7499 updated Türkiye's rules on special categories of data in 2024."
        ],
        tr: "özel nitelikli kişisel veriler"
      },
      {
        phrase: "data controller",
        simpleEn: "The organization that decides why and how personal data is collected and processed.",
        examples: [
          "Send your access or deletion request to the data controller first.",
          "A coffee app company is usually the data controller."
        ],
        tr: "veri sorumlusu"
      },
      {
        phrase: "data processor",
        simpleEn: "A service or company that handles personal data on behalf of the controller.",
        examples: [
          "A cloud hosting provider acts as a data processor.",
          "The data processor follows instructions from the data controller."
        ],
        tr: "veri işleyen"
      },
      {
        phrase: "right to be forgotten",
        simpleEn: "Your legal right to ask a company to erase your personal data when it is no longer needed.",
        examples: [
          "GDPR gives users the right of erasure, called the right to be forgotten.",
          "Make sure your database supports the right to be forgotten — including backups!"
        ],
        tr: "unutulma hakkı (silme hakkı)"
      },
      {
        phrase: "properly anonymised data",
        simpleEn: "Data cleaned so carefully that nobody can ever identify a specific person from it.",
        examples: [
          "Properly anonymised data is outside GDPR and KVKK laws.",
          "If you can guess who someone is, it is not properly anonymised data."
        ],
        tr: "düzgünce anonimleştirilmiş veri"
      },
      {
        phrase: "retention limits",
        simpleEn: "Clear rules saying how long you keep personal data before deleting it.",
        examples: [
          "Privacy by Design requires strict retention limits.",
          "Do not keep old user addresses forever — set retention limits."
        ],
        tr: "saklama süresi sınırları"
      },
      {
        phrase: "private by default",
        simpleEn: "Building an app so user information stays protected automatically, without the user changing settings.",
        examples: [
          "Good apps are private by default the moment you sign up.",
          "Always test with fake data and keep settings private by default."
        ],
        tr: "varsayılan olarak gizli"
      },
      {
        phrase: "worldwide annual turnover",
        simpleEn: "The total global money a company earns in one year before subtracting expenses.",
        examples: [
          "GDPR fines can reach up to 4% of worldwide annual turnover.",
          "That penalty scares even the biggest global tech companies."
        ],
        tr: "yıllık küresel ciro"
      }
    ],
    miniStory: {
      intro: "Meet Emre! He loves iced coffee, hates spam, and wants to delete his data from a sneaky coffee app. Answer fast during the green pause!",
      introTr: "Emre ile tanış! Buzlu kahveyi seviyor, spam'den nefret ediyor ve sinsi bir kahve uygulamasından verilerini silmek istiyor. Yeşil beklemede hızlıca cevap ver!",
      beats: [
        {
          type: "statement",
          en: "Emre downloads a coffee delivery app called QuickLatte. To order one iced coffee, the app asks for his fingerprint, health notes, and home location!",
          tr: "Emre, QuickLatte adlı bir kahve teslimat uygulaması indirir. Tek bir buzlu kahve sipariş etmek için uygulama parmak izini, sağlık notlarını ve ev konumunu ister!"
        },
        {
          type: "qa",
          q: "Are fingerprint and health notes normal data or special categories?",
          qTr: "Parmak izi ve sağlık notları normal veri mi yoksa özel nitelikli veri mi?",
          a: "Special categories! They need extra care and protection!",
          aTr: "Özel nitelikli veri! Ekstra özen ve koruma gerektirirler!"
        },
        {
          type: "statement",
          en: "QuickLatte decides why and how Emre's data is processed, and stores it on a cloud company called CloudBox.",
          tr: "QuickLatte, Emre'nin verisinin neden ve nasıl işleneceğine karar verir ve onu CloudBox adlı bir bulut şirketinde saklar."
        },
        {
          type: "qa",
          q: "In this setup, who is the data controller — QuickLatte or CloudBox?",
          qTr: "Bu düzende veri sorumlusu kim — QuickLatte mi CloudBox mu?",
          a: "QuickLatte is the data controller! CloudBox is the data processor, and Emre is the data subject!",
          aTr: "QuickLatte veri sorumlusu! CloudBox veri işleyen ve Emre ilgili kişi!"
        },
        {
          type: "statement",
          en: "QuickLatte has customers in both Türkiye and Germany! That makes Emre wonder which law protects him.",
          tr: "QuickLatte'nin hem Türkiye'de hem Almanya'da müşterileri var! Bu, Emre'nin kendisini hangi yasanın koruduğunu merak etmesine yol açar."
        },
        {
          type: "qa",
          q: "Does only KVKK apply, or can BOTH KVKK and GDPR apply?",
          qTr: "Sadece KVKK mı uygulanır yoksa İKİSİ de (KVKK ve GDPR) uygulanabilir mi?",
          a: "BOTH can apply! Because QuickLatte serves users in both Türkiye and the EU!",
          aTr: "İKİSİ de uygulanabilir! Çünkü QuickLatte hem Türkiye'de hem AB'de kullanıcılara hizmet veriyor!"
        },
        {
          type: "statement",
          en: "Emre sends an official message under KVKK Article 11 and GDPR Article 15: 'Please confirm if you process my data and send me a copy!'",
          tr: "Emre, KVKK Madde 11 ve GDPR Madde 15 kapsamında resmî bir mesaj gönderir: 'Lütfen verimi işleyip işlemediğinizi doğrulayın ve bana bir kopyasını gönderin!'"
        },
        {
          type: "qa",
          q: "How long does QuickLatte have to answer under KVKK?",
          qTr: "KVKK'ya göre QuickLatte'nin yanıtlamak için ne kadar süresi var?",
          a: "Thirty days! And under GDPR, one month!",
          aTr: "Otuz gün! Ve GDPR'ye göre bir ay!"
        },
        {
          type: "statement",
          en: "QuickLatte waits thirty-one days and sends NO answer! Emre remembers his backup right.",
          tr: "QuickLatte otuz bir gün bekler ve HİÇ yanıt vermez! Emre yedek hakkını hatırlar."
        },
        {
          type: "qa",
          q: "Where can Emre complain if the data controller does not answer?",
          qTr: "Veri sorumlusu yanıt vermezse Emre nereye şikâyet edebilir?",
          a: "To the KVKK Authority in Türkiye — or a national data protection authority in the EU!",
          aTr: "Türkiye'de KVKK Kurumu'na — veya AB'de ulusal veri koruma otoritesine!"
        },
        {
          type: "statement",
          en: "Suddenly, QuickLatte panics! Their maximum GDPR fine could be 20 million euros or 4 percent of worldwide annual turnover — whichever is higher!",
          tr: "Aniden QuickLatte panikler! Maksimum GDPR cezası hangisi yüksekse 20 milyon avro veya yıllık küresel cironun yüzde 4'ü olabilir!"
        },
        {
          type: "qa",
          q: "Should QuickLatte's engineers test their bug fixes with Emre's real data?",
          qTr: "QuickLatte mühendisleri hata düzeltmelerini Emre'nin gerçek verisiyle mi test etmeli?",
          a: "No! NEVER test with real people's data! Always test with fake data!",
          aTr: "Hayır! ASLA gerçek insanların verisiyle test etme! Her zaman sahte veriyle test et!"
        },
        {
          type: "statement",
          en: "The engineers rebuild the app using Privacy by Design. Now it deletes Emre's data everywhere — including backups — and stays private by default!",
          tr: "Mühendisler uygulamayı Tasarımda Gizlilikle yeniden kurar. Artık Emre'nin verisini yedekler dâhil her yerden siler ve varsayılan olarak gizli kalır!"
        },
        {
          type: "qa",
          q: "If data is properly anonymised so nobody can be identified, do KVKK and GDPR apply?",
          qTr: "Veri hiç kimsenin tanımlanamayacağı şekilde düzgünce anonimleştirilirse KVKK ve GDPR uygulanır mı?",
          a: "No! Properly anonymised data is outside those laws!",
          aTr: "Hayır! Düzgünce anonimleştirilmiş veri bu yasaların dışındadır!"
        },
        {
          type: "statement",
          en: "Emre finally gets a calm, private cup of iced coffee — and QuickLatte collects ONLY what it actually needs!",
          tr: "Emre sonunda sakin ve gizli bir buzlu kahveye kavuşur — ve QuickLatte SADECE gerçekten ihtiyaç duyduğu veriyi toplar!"
        }
      ]
    },
    pov: {
      intro: "Hear Emre's data-rights adventure in Past, Present, and Future. Let the time shift wash over your ears!",
      introTr: "Emre'nin veri hakları macerasını Geçmiş, Geniş ve Gelecek zamanlarda dinle. Zaman kaymasının kulağında doğal oturmasına izin ver!",
      tenses: {
        past: {
          label: "Past (Last Month)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last month, Emre [[downloaded]] a coffee app that [[asked]] for way too much personal data.",
              tr: "Geçen ay Emre gereğinden çok fazla kişisel veri isteyen bir kahve uygulaması indirdi."
            },
            {
              en: "It even [[requested]] his biometric fingerprint, which [[belonged]] to a special category.",
              tr: "Hatta özel nitelikli kategoriye giren biyometrik parmak izini bile istedi."
            },
            {
              en: "Emre [[sent]] a formal request to the data controller under KVKK Article 11.",
              tr: "Emre, KVKK Madde 11 kapsamında veri sorumlusuna resmî bir talep gönderdi."
            },
            {
              en: "When the company [[did not answer]] within thirty days, he [[complained]] to the KVKK Authority.",
              tr: "Şirket otuz gün içinde yanıt vermeyince KVKK Kurumu'na şikâyette bulundu."
            },
            {
              en: "The engineers quickly [[removed]] extra fields and [[switched]] their tests to fake data.",
              tr: "Mühendisler hızla gereksiz alanları kaldırdı ve testlerini sahte veriye geçirdi."
            },
            {
              en: "They [[deleted]] Emre's records cleanly — including from old backups.",
              tr: "Emre'nin kayıtlarını eski yedekler dâhil temiz bir şekilde sildiler."
            }
          ]
        },
        present: {
          label: "Present (Every Day)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, smart apps [[respect]] Privacy by Design and [[collect]] only what they need.",
              tr: "Her gün akıllı uygulamalar Tasarımda Gizliliğe saygı duyar ve sadece ihtiyaç duyduklarını toplar."
            },
            {
              en: "They clearly [[tell]] users who the data controller [[is]] and why data is processed.",
              tr: "Kullanıcılara veri sorumlusunun kim olduğunu ve verinin neden işlendiğini açıkça söylerler."
            },
            {
              en: "They [[protect]] sensitive information with encryption, access control, and careful logging.",
              tr: "Hassas bilgileri şifreleme, erişim kontrolü ve dikkatli kayıt tutmayla korurlar."
            },
            {
              en: "Users [[exercise]] their rights under KVKK and GDPR whenever they [[want]] access or erasure.",
              tr: "Kullanıcılar erişim veya silme istediklerinde KVKK ve GDPR kapsamındaki haklarını kullanırlar."
            },
            {
              en: "Teams [[answer]] KVKK requests within thirty days and GDPR requests within one month.",
              tr: "Ekipler KVKK taleplerine otuz gün içinde, GDPR taleplerine bir ay içinde yanıt verirler."
            },
            {
              en: "Every developer [[keeps]] settings private by default and [[uses]] fake data for testing.",
              tr: "Her geliştirici ayarları varsayılan olarak gizli tutar ve test için sahte veri kullanır."
            }
          ]
        },
        future: {
          label: "Future (Next App)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "When you build your next app, you [[will plan]] Privacy by Design before writing the database schema.",
              tr: "Bir sonraki uygulamanızı kurarken veritabanı şemasını yazmadan önce Tasarımda Gizliliği planlayacaksınız."
            },
            {
              en: "You [[will ask]] yourself, 'Do we truly need this location or IP address?'",
              tr: "Kendinize 'Bu konuma veya IP adresine gerçekten ihtiyacımız var mı?' diye soracaksınız."
            },
            {
              en: "You [[will set]] clear retention limits so old data [[does not sit]] around forever.",
              tr: "Eski verinin sonsuza dek beklememesi için net saklama sınırları koyacaksınız."
            },
            {
              en: "Your system [[will support]] one-click export and full deletion, including inside backups.",
              tr: "Sisteminiz yedeklerin içi dâhil tek tıkla dışa aktarmayı ve tam silmeyi destekleyecek."
            },
            {
              en: "If your app [[reaches]] both Türkiye and Europe, you [[will follow]] both KVKK and GDPR carefully.",
              tr: "Uygulamanız hem Türkiye'ye hem Avrupa'ya ulaşırsa hem KVKK'ya hem GDPR'ye dikkatle uyacaksınız."
            },
            {
              en: "That habit [[will save]] your company from giant fines and [[will earn]] lasting user trust.",
              tr: "Bu alışkanlık şirketinizi dev cezalardan koruyacak ve kalıcı kullanıcı güveni kazandıracak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the difference between a Data Subject, a Controller, and a Processor?",
        qTr: "İlgili kişi (Data Subject), Veri Sorumlusu (Controller) ve Veri İşleyen (Processor) arasındaki fark nedir?",
        a: "Data subject = the person the data is about; Controller = decides why and how data is processed; Processor = processes data on the controller's behalf.",
        aTr: "İlgili kişi = verinin ait olduğu kişi; Veri sorumlusu = verinin neden ve nasıl işleneceğine karar veren; Veri işleyen = veri sorumlusu adına veriyi işleyen."
      },
      {
        q: "What did Türkiye's 2024 KVKK update (Law No. 7499) change?",
        qTr: "Türkiye'nin 2024 KVKK güncellemesi (7499 sayılı Kanun) neyi değiştirdi?",
        a: "Published 12 March 2024 and in force 1 June 2024, Law No. 7499 updated the rules on special categories of data and on transfers abroad.",
        aTr: "12 Mart 2024'te yayımlanan ve 1 Haziran 2024'te yürürlüğe giren 7499 sayılı Kanun, özel nitelikli veriler ve yurt dışına aktarım kurallarını güncelledi."
      },
      {
        q: "How long does a company have to reply to a data access request under KVKK and GDPR?",
        qTr: "KVKK ve GDPR'ye göre bir şirketin veri erişim talebine yanıt verme süresi ne kadardır?",
        a: "Within 30 days under KVKK, and within one month under GDPR. If no answer comes, complain to the KVKK Authority or EU national authority.",
        aTr: "KVKK'ya göre 30 gün içinde, GDPR'ye göre bir ay içinde. Yanıt gelmezse KVKK Kurumu'na veya AB ulusal otoritesine şikâyet edin."
      }
    ]
  },

  {
    id: 5,
    shortTitle: "AI Rules, Licences & Society",
    title: "Lesson 5: AI Regulation, Licences, Speaking Up & Society",
    subtitle: "EU AI Act, responsible AI, open-source licences, ethics cases & our impact on society",
    slideRange: "Slides 68–88 & 94–108 (Main Lecture)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Congratulations! You made it to Lesson Five — the grand finale of Week Fifteen! Today we tie everything together: AI regulation, using AI responsibly, software licences, speaking up when something is wrong, and technology's impact on society.",
        tr: "Tebrikler! Beşinci Derse ulaştınız — 15. Haftanın büyük finali! Bugün her şeyi birleştiriyoruz: yapay zekâ düzenlemeleri, yapay zekâyı sorumlu kullanmak, yazılım lisansları, bir şeyler yanlış gittiğinde ses çıkarmak ve teknolojinin topluma etkisi."
      },
      {
        en: "First, let's look at the EU AI Act! It divides AI systems into FOUR risk levels. Level one: unacceptable risk — for example, social scoring — which is completely BANNED! Level two: high risk — hiring, credit, education, and essential services — which carries strict duties like data quality, human oversight, and documentation.",
        tr: "Önce AB Yapay Zekâ Yasasına (EU AI Act) bakalım! Yapay zekâ sistemlerini DÖRT risk seviyesine ayırır. Birinci seviye: kabul edilemez risk — örneğin sosyal puanlama — tamamen YASAK! İkinci seviye: yüksek risk — işe alım, kredi, eğitim ve temel hizmetler — veri kalitesi, insan gözetimi ve belgeleme gibi sıkı yükümlülükler taşır."
      },
      {
        en: "Level three: transparency risk — like chatbots and AI-generated content — where users MUST be told they are interacting with AI! Level four: minimal risk — most everyday apps — with no special duties. And notice the December 2026 status: the bans and rules for general-purpose AI already apply, while high-risk duties were postponed to 2 December 2027 for stand-alone systems and 2 August 2028 for AI inside regulated products.",
        tr: "Üçüncü seviye: şeffaflık riski — sohbet botları ve yapay zekâ üretimi içerik gibi — kullanıcıların yapay zekâyla etkileşime girdikleri MUTLAKA söylenmelidir! Dördüncü seviye: asgari risk — çoğu günlük uygulama — özel yükümlülük yok. Aralık 2026 durumuna dikkat: yasaklar ve genel amaçlı yapay zekâ kuralları zaten uygulanıyor; yüksek risk yükümlülükleri ise bağımsız sistemler için 2 Aralık 2027'ye ve düzenlenmiş ürünler içindeki yapay zekâ için 2 Ağustos 2028'e ertelendi."
      },
      {
        en: "Next, how do WE use AI tools responsibly every day? Follow six simple rules! One: verify — check outputs, code, and references because AI can be confidently wrong! Two: protect — never paste passwords, API keys, or personal data into prompts! Three: disclose — follow course and workplace rules on declaring AI help.",
        tr: "Sırada, BİZ yapay zekâ araçlarını her gün nasıl sorumlu kullanırız? Altı basit kuralı izleyin! Bir: doğrula — çıktıları, kodu ve kaynakları kontrol et çünkü yapay zekâ büyük bir özgüvenle yanılabilir! İki: koru — istemlere asla şifre, API anahtarı veya kişisel veri yapıştırma! Üç: açıkla — yapay zekâ yardımını beyan etmede ders ve iş yeri kurallarına uy."
      },
      {
        en: "Four: check licences — AI-generated code may look like licensed code! Five: own the result — YOU are the author and YOU are responsible! Six: learn, do not outsource — use AI as a tutor, not as a replacement for real understanding!",
        tr: "Dört: lisansları kontrol et — yapay zekânın ürettiği kod lisanslı koda benzeyebilir! Beş: sonucu sahiplen — yazar SENSİN ve sorumlu olan SENSİN! Altı: öğren, dışarıya yaptırma — yapay zekâyı gerçek anlamanın yerine geçen bir şey olarak değil, bir özel öğretmen gibi kullan!"
      },
      {
        en: "Now let's talk about intellectual property and software licences! Code is protected by copyright AUTOMATICALLY. If there is NO licence, nobody else may reuse it! Open-source licences grant permissions WITH conditions. Permissive licences like MIT, BSD, and Apache let you reuse code freely as long as you keep the notice and credit.",
        tr: "Şimdi fikrî mülkiyet ve yazılım lisanslarından konuşalım! Kod OTOMATİK olarak telif hakkıyla korunur. Eğer LİSANS yoksa başka hiç kimse onu yeniden kullanamaz! Açık kaynak lisansları KOŞULLU izin verir. MIT, BSD ve Apache gibi izin verici lisanslar, bildirimi ve atfı koruduğunuz sürece kodu özgürce yeniden kullanmanıza izin verir."
      },
      {
        en: "Copyleft licences like GPL are stricter: any derived work must be released under the SAME licence! And proprietary code may only be used as the owner's licence allows. Remember this golden quote: open source does NOT mean 'no obligations'! Always read the licence before you reuse code!",
        tr: "GPL gibi copyleft lisanslar daha sıkıdır: türetilen her çalışma AYNI lisans altında yayınlanmalıdır! Ve tescilli (proprietary) kod yalnızca sahibinin lisansı izin verdiği ölçüde kullanılabilir. Bu altın sözü hatırlayın: açık kaynak 'yükümlülük yok' anlamına GELMEZ! Kodu yeniden kullanmadan önce her zaman lisansı okuyun!"
      },
      {
        en: "What if you disagree with a risky decision at work? Here is the five-step Speaking Up plan! One: check the facts and write down your concern clearly. Two: raise it internally, preferably in writing. Three: escalate to your manager's manager or a safety or ethics office. Four: keep a record of what you said, to whom, and when! Five: if a serious danger to the public remains, consider external routes — like a regulator or professional body — and learn your legal protections first. Remember: 'I was following orders' does NOT remove an engineer's responsibility for harm!",
        tr: "Peki işte riskli bir karara katılmıyorsanız? İşte beş adımlı Ses Çıkarma (Speaking Up) planı! Bir: gerçekleri kontrol et ve endişeni açıkça yaz. İki: kurum içinde, tercihen yazılı olarak dile getir. Üç: yöneticinin yöneticisine ya da güvenlik/etik ofisine taşı. Dört: ne söylediğini, kime söylediğini ve ne zaman söylediğini kayıt altına al! Beş: halk için ciddi bir tehlike devam ederse dış yolları — düzenleyici kurum veya meslek odası gibi — değerlendir ve önce yasal korumalarını öğren. Unutma: 'Emirlere uyuyordum' demek mühendisin zarar sorumluluğunu ortadan KALDIRMAZ!"
      },
      {
        en: "Let's also test three quick ethics scenarios from Activity One! Scenario A: a rare bug exposes one customer's data to another on Friday — do NOT ship silently! Put your concern in writing and fix, limit, or safeguard first. Scenario B: a student-club app only needs a phone number, yet the lead asks for location and contacts 'just in case' — NO! Apply data minimisation! Scenario C: AI hands you code that looks copied from a GPL project for a closed-source app — do NOT ship unknown code! Check the licence, rewrite it, or pick a permissive option.",
        tr: "Birinci Etkinlikten üç hızlı etik senaryosunu da test edelim! Senaryo A: nadir bir hata cuma günü bir müşterinin verisini diğerine gösteriyor — sessizce yayınlama! Endişeni yazılı bildir; önce düzelt, sınırla veya koruma ekle. Senaryo B: bir öğrenci kulübü uygulaması sadece telefon numarasına ihtiyaç duyuyor ama ekip lideri 'her ihtimale karşı' konum ve rehber istiyor — HAYIR! Veri minimizasyonu uygula! Senaryo C: yapay zekâ kapalı kaynak bir uygulama için GPL projesinden kopyalanmış gibi görünen kod veriyor — kaynağı bilinmeyen kodu yayınlama! Lisansı kontrol et, yeniden yaz veya izin verici bir alternatif seç."
      },
      {
        en: "Finally, step back and look at technology and society! Think about four big areas: Access (digital divide and accessibility for people with disabilities), Work (which jobs automation changes and who helps people adapt), Environment (energy use of data centres and AI, plus e-waste), and Information (attention-driven design, misinformation, and children online). For EVERY project you ever build, ask three final questions: Who benefits? Who is left out? Who pays?",
        tr: "Son olarak geri çekilin ve teknoloji ile topluma bakın! Dört büyük alanı düşünün: Erişim (dijital uçurum ve engelli bireyler için erişilebilirlik), İş (otomasyonun hangi işleri değiştirdiği ve insanların uyum sağlamasına kimin yardım ettiği), Çevre (veri merkezleri ve yapay zekânın enerji tüketimi, artı e-atık) ve Bilgi (dikkat odaklı tasarım, yanlış bilgi ve çevrim içi çocuklar). İnşa edeceğiniz HER projede son üç soruyu sorun: Kim faydalanıyor? Kim dışarıda kalıyor? Bedeli kim ödüyor?"
      },
      {
        en: "That wraps up the whole CEN105 journey — from bits and logic, Linux and Git, algorithms, operating systems, networks, databases, AI, and software engineering, all the way up to security, ethics, and law! Each layer rests on the one below, and the top layer decides what all of it is for. Congratulations, and good luck on your final exam!",
        tr: "Bu tüm CEN105 yolculuğunu özetliyor — bitler ve mantıktan, Linux ve Git'e, algoritmalara, işletim sistemlerine, ağlara, veritabanlarına, yapay zekâya ve yazılım mühendisliğine, ta güvenlik, etik ve hukuka kadar! Her katman bir alttakine dayanır ve en üst katman tüm bunların ne için olduğuna karar verir. Tebrikler ve final sınavınızda başarılar!"
      }
    ],
    vocab: [
      {
        phrase: "confidently wrong",
        simpleEn: "Giving an incorrect answer in a very smooth, convincing, and certain tone.",
        examples: [
          "Always verify AI outputs because AI can be confidently wrong.",
          "A chatbot may invent fake references while sounding confidently wrong."
        ],
        tr: "özgüvenle yanılmak (emin gibi görünüp yanlış söylemek)"
      },
      {
        phrase: "own the result",
        simpleEn: "To take full personal responsibility for code or work you submit — even when AI helped.",
        examples: [
          "If AI writes a buggy function, you still own the result.",
          "Real engineers review every line and own the result."
        ],
        tr: "sonucu sahiplenmek / sorumluluğunu almak"
      },
      {
        phrase: "do not outsource",
        simpleEn: "Do not let AI do all the thinking for you instead of learning the concept yourself.",
        examples: [
          "Learn, do not outsource: use AI as a tutor, not a replacement.",
          "If you outsource your homework, you fail when the exam arrives."
        ],
        tr: "dışarıya devretme / başkasının (yapay zekânın) yerine yapmasına bırakma"
      },
      {
        phrase: "permissive vs copyleft",
        simpleEn: "Permissive licences (MIT/Apache) allow wide reuse with credit; copyleft (GPL) requires derived works to use the same licence.",
        examples: [
          "Read whether a library is permissive vs copyleft before adding it.",
          "A copyleft GPL component can affect a closed-source product."
        ],
        tr: "izin verici ve copyleft lisans farkı"
      },
      {
        phrase: "no obligations",
        simpleEn: "Wrongly thinking free or open-source software comes with zero legal rules.",
        examples: [
          "Open source does not mean no obligations — always read the licence.",
          "Even MIT licence asks you to keep the notice and credit."
        ],
        tr: "yükümlülük yok (sanmak)"
      },
      {
        phrase: "following orders",
        simpleEn: "Doing something just because your boss asked — not a valid excuse for causing harm.",
        examples: [
          "'I was following orders' does not remove an engineer's responsibility for harm.",
          "Keep a record and speak up instead of blindly following orders."
        ],
        tr: "emirlere uymak"
      },
      {
        phrase: "keep a record",
        simpleEn: "To save written proof of what you reported, to whom, and on what date.",
        examples: [
          "When raising a serious safety concern, always keep a record.",
          "Her email record showed she warned the team before launch."
        ],
        tr: "kayıt tutmak (yazılı kanıt saklamak)"
      },
      {
        phrase: "digital divide",
        simpleEn: "The gap between people who have easy access to modern technology and those left behind.",
        examples: [
          "When thinking about society, engineers check the digital divide and accessibility.",
          "Ask three questions: Who benefits? Who is left out? Who pays?"
        ],
        tr: "dijital uçurum"
      }
    ],
    miniStory: {
      intro: "Maya is back for the finale! Tonight, an AI tool hands her suspicious GPL code right before a closed-source deadline. Shout your answers out loud!",
      introTr: "Maya final için geri döndü! Bu gece kapalı kaynak teslim tarihinden hemen önce bir yapay zekâ aracı ona şüpheli bir GPL kodu veriyor. Cevaplarını yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "It is Thursday night, and Maya's team is finishing a closed-source health chatbot due tomorrow morning.",
          tr: "Perşembe gecesi ve Maya'nın ekibi yarın sabah teslim edilecek kapalı kaynaklı bir sağlık sohbet botunu bitiriyor."
        },
        {
          type: "qa",
          q: "Under the EU AI Act, must users be told they are talking to a chatbot?",
          qTr: "AB Yapay Zekâ Yasasına göre kullanıcılara bir sohbet botuyla konuştukları söylenmeli mi?",
          a: "Yes! Chatbots carry a transparency risk — users MUST be told!",
          aTr: "Evet! Sohbet botları şeffaflık riski taşır — kullanıcılara MUTLAKA söylenmelidir!"
        },
        {
          type: "statement",
          en: "Maya's tired teammate pastes a secret API key and real patient emails into a free AI prompt to ask for help!",
          tr: "Maya'nın yorgun takım arkadaşı yardım istemek için ücretsiz bir yapay zekâ istemine gizli bir API anahtarı ve gerçek hasta e-postaları yapıştırır!"
        },
        {
          type: "qa",
          q: "Is it safe to paste passwords, keys, or personal data into AI prompts?",
          qTr: "Yapay zekâ istemlerine şifre, anahtar veya kişisel veri yapıştırmak güvenli mi?",
          a: "No! Protect! Never put passwords, keys, or personal data in prompts!",
          aTr: "Hayır! Koru! İstemlere asla şifre, anahtar veya kişisel veri koyma!"
        },
        {
          type: "statement",
          en: "Then the AI confidently returns a clever function — and Maya notices it looks copied straight from a GPL open-source project!",
          tr: "Sonra yapay zekâ özgüvenle zekice bir fonksiyon döndürür — ve Maya bunun doğrudan bir GPL açık kaynak projesinden kopyalanmış gibi göründüğünü fark eder!"
        },
        {
          type: "qa",
          q: "Does open source mean 'no obligations'?",
          qTr: "Açık kaynak 'yükümlülük yok' anlamına mı gelir?",
          a: "No! Open source does NOT mean no obligations! Each licence has conditions!",
          aTr: "Hayır! Açık kaynak yükümlülük yok anlamına GELMEZ! Her lisansın koşulları vardır!"
        },
        {
          type: "statement",
          en: "Maya remembers the rule for GPL: derived work must be released under the SAME licence — which would clash with their closed-source product!",
          tr: "Maya GPL kuralını hatırlar: türetilen çalışma AYNI lisans altında yayınlanmalıdır — bu da kapalı kaynaklı ürünleriyle çakışır!"
        },
        {
          type: "qa",
          q: "Which licences are permissive — MIT and Apache, or GPL?",
          qTr: "Hangi lisanslar izin vericidir — MIT ve Apache mi, yoksa GPL mi?",
          a: "MIT, BSD, and Apache are permissive! GPL is copyleft!",
          aTr: "MIT, BSD ve Apache izin vericidir! GPL copyleft'tir!"
        },
        {
          type: "statement",
          en: "Her team lead says, 'Relax! Nobody will notice. Just copy it — the deadline is tomorrow!'",
          tr: "Ekip lideri 'Rahatla! Kimse fark etmez. Sadece kopyala — teslim tarihi yarın!' der."
        },
        {
          type: "qa",
          q: "Would 'I was following orders' protect Maya from responsibility?",
          qTr: "'Emirlere uyuyordum' demek Maya'yı sorumluluktan korur mu?",
          a: "No! 'I was following orders' does NOT remove responsibility!",
          aTr: "Hayır! 'Emirlere uyuyordum' sorumluluğu ortadan KALDIRMAZ!"
        },
        {
          type: "statement",
          en: "So Maya follows the five-step Speaking Up plan. She checks the facts, writes down her concern clearly, raises it internally in writing, and keeps a record of what, whom, and when!",
          tr: "Bu yüzden Maya beş adımlı Ses Çıkarma planını izler. Gerçekleri kontrol eder, endişesini açıkça yazar, kurum içinde yazılı bildirir ve ne, kime, ne zaman kaydı tutar!"
        },
        {
          type: "qa",
          q: "If her manager still ignores a serious public danger, what is step three?",
          qTr: "Yöneticisi ciddi bir kamu tehlikesini hâlâ görmezden gelirse üçüncü adım nedir?",
          a: "Escalate! Go to your manager's manager, or a safety or ethics office!",
          aTr: "Üst kademeye taşı! Yöneticinin yöneticisine veya güvenlik/etik ofisine git!"
        },
        {
          type: "statement",
          en: "Maya refuses to ship unknown code. Instead, she verifies the source, rewrites a clean function herself, and checks accessibility for all users!",
          tr: "Maya kaynağı bilinmeyen kodu yayınlamayı reddeder. Bunun yerine kaynağı doğrular, temiz bir fonksiyonu kendisi yeniden yazar ve tüm kullanıcılar için erişilebilirliği kontrol eder!"
        },
        {
          type: "qa",
          q: "What three society questions should Maya ask about every project?",
          qTr: "Maya her proje hakkında hangi üç toplumsal soruyu sormalıdır?",
          a: "Who benefits? Who is left out? Who pays?",
          aTr: "Kim faydalanıyor? Kim dışarıda kalıyor? Bedeli kim ödüyor?"
        },
        {
          type: "statement",
          en: "Maya smiles, closes her laptop, and feels proud. She verified, protected, disclosed, respected licences, and owned her work like a true engineer!",
          tr: "Maya gülümser, dizüstü bilgisayarını kapatır ve gurur duyar. Doğruladı, korudu, açıkladı, lisanslara saygı duydu ve gerçek bir mühendis gibi işini sahiplendi!"
        }
      ]
    },
    pov: {
      intro: "Hear the finale story of responsible AI, licences, and speaking up in Past, Present, and Future!",
      introTr: "Sorumlu yapay zekâ, lisanslar ve ses çıkarma final hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle!",
      tenses: {
        past: {
          label: "Past (Last Night)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last night, an AI tool [[gave]] Maya a function that [[looked]] copied from a GPL project.",
              tr: "Dün gece bir yapay zekâ aracı Maya'ya bir GPL projesinden kopyalanmış gibi görünen bir fonksiyon verdi."
            },
            {
              en: "Her teammate [[almost pasted]] secret keys into the prompt, but Maya [[stopped]] him in time.",
              tr: "Takım arkadaşı neredeyse isteme gizli anahtarları yapıştıracaktı ama Maya onu zamanında durdurdu."
            },
            {
              en: "Maya [[checked]] the licence carefully and [[refused]] to ship code of unknown origin.",
              tr: "Maya lisansı dikkatle kontrol etti ve kaynağı bilinmeyen kodu yayınlamayı reddetti."
            },
            {
              en: "She [[wrote]] her concern clearly in an email and [[kept]] a record of the date and recipient.",
              tr: "Endişesini bir e-postada açıkça yazdı ve tarih ile alıcının kaydını tuttu."
            },
            {
              en: "Then she [[rewrote]] the logic cleanly and [[added]] a clear notice telling users it was a chatbot.",
              tr: "Sonra mantığı temizce yeniden yazdı ve kullanıcılara bunun bir sohbet botu olduğunu söyleyen net bir bildirim ekledi."
            },
            {
              en: "She [[owned]] the final result instead of blaming the AI or just following orders.",
              tr: "Yapay zekâyı suçlamak veya sadece emirlere uymak yerine nihai sonucu sahiplendi."
            }
          ]
        },
        present: {
          label: "Present (Every Day)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, responsible engineers [[verify]] AI outputs because AI can be confidently wrong.",
              tr: "Her gün sorumlu mühendisler yapay zekâ çıktılarını doğrular çünkü yapay zekâ özgüvenle yanılabilir."
            },
            {
              en: "They [[protect]] secrets and never [[type]] passwords, keys, or personal data into prompts.",
              tr: "Sırları korurlar ve istemlere asla şifre, anahtar veya kişisel veri yazmazlar."
            },
            {
              en: "They [[disclose]] AI help honestly and [[use]] AI as a tutor to learn, not to outsource.",
              tr: "Yapay zekâ yardımını dürüstçe açıklarlar ve yapay zekâyı işi devretmek için değil, öğrenmek için öğretmen gibi kullanırlar."
            },
            {
              en: "Before reusing any library, they [[read]] its licence — permissive or copyleft — with care.",
              tr: "Herhangi bir kütüphaneyi yeniden kullanmadan önce lisansını — izin verici veya copyleft — özenle okurlar."
            },
            {
              en: "When they [[disagree]] with a risky choice, they [[escalate]] clearly and keep written records.",
              tr: "Riskli bir seçime katılmadıklarında açıkça üst kademeye taşır ve yazılı kayıt tutarlar."
            },
            {
              en: "On every project, they [[ask]]: Who benefits? Who is left out? Who pays?",
              tr: "Her projede şunu sorarlar: Kim faydalanıyor? Kim dışarıda kalıyor? Bedeli kim ödüyor?"
            }
          ]
        },
        future: {
          label: "Future (2027 & Beyond)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "By late 2027 and 2028, high-risk rules under the EU AI Act [[will take]] full effect.",
              tr: "2027 sonu ve 2028'e kadar AB Yapay Zekâ Yasası kapsamındaki yüksek risk kuralları tam olarak yürürlüğe girecek."
            },
            {
              en: "Future engineers [[will build]] strict oversight, data quality, and transparency into every AI tool.",
              tr: "Geleceğin mühendisleri her yapay zekâ aracına sıkı gözetim, veri kalitesi ve şeffaflık ekleyecek."
            },
            {
              en: "They [[will check]] open-source licences automatically so they never violate copyright or GPL rules.",
              tr: "Telif hakkını veya GPL kurallarını asla ihlal etmemek için açık kaynak lisanslarını otomatik kontrol edecekler."
            },
            {
              en: "They [[will reduce]] energy waste in data centres and [[will fight]] the digital divide.",
              tr: "Veri merkezlerindeki enerji israfını azaltacak ve dijital uçurumla savaşacaklar."
            },
            {
              en: "When serious harm [[appears]], brave engineers [[will speak]] up internally and escalate responsibly.",
              tr: "Ciddi zarar ortaya çıktığında cesur mühendisler kurum içinde ses çıkaracak ve sorumlu biçimde üst kademeye taşıyacak."
            },
            {
              en: "You [[will become]] the engineer who decides not just what can be built, but what SHOULD be built!",
              tr: "Yalnızca neyin inşa edilebileceğine değil, neyin inşa EDİLMESİ gerektiğine karar veren mühendis olacaksınız!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Does using an open-source library mean no obligations?",
        qTr: "Açık kaynak bir kütüphane kullanmak yükümlülük yok anlamına mı gelir?",
        a: "No! Each licence has conditions. Permissive licences (MIT, BSD, Apache) require keeping the notice and credit; copyleft (GPL) requires derived works to use the same licence.",
        aTr: "Hayır! Her lisansın koşulları vardır. İzin verici lisanslar (MIT, BSD, Apache) bildirimi ve atfı korumayı gerektirir; copyleft (GPL) türetilen çalışmaların aynı lisansı kullanmasını gerektirir."
      },
      {
        q: "What are the 4 risk levels of the EU AI Act, and its December 2026 status?",
        qTr: "AB Yapay Zekâ Yasasının 4 risk seviyesi ve Aralık 2026 durumu nedir?",
        a: "Unacceptable (banned), High (strict duties), Transparency risk (must tell users), Minimal. In Dec 2026, bans and general-purpose AI rules already apply; high-risk duties were postponed to 2 Dec 2027 (stand-alone) and 2 Aug 2028 (in regulated products).",
        aTr: "Kabul edilemez (yasak), Yüksek (sıkı yükümlülükler), Şeffaflık riski (kullanıcıya söylenmeli), Asgari. Aralık 2026'da yasaklar ve genel amaçlı YZ kuralları uygulanıyor; yüksek risk yükümlülükleri bağımsız sistemlerde 2 Aralık 2027'ye, düzenlenmiş ürünlerde 2 Ağustos 2028'e ertelendi."
      },
      {
        q: "What are the three questions engineers should ask about every project's impact on society?",
        qTr: "Mühendislerin her projenin topluma etkisi hakkında sorması gereken üç soru nedir?",
        a: "Who benefits? Who is left out? Who pays?",
        aTr: "Kim faydalanıyor? Kim dışarıda kalıyor? Bedeli kim ödüyor?"
      }
    ]
  }
];
