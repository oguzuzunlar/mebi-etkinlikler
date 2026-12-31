/* Week 15 — Effortless English Studio (Lessons 1–3)
 * Source: CEN105 Week_15.pdf — Main Lecture Slides (Pages 1–108 ONLY)
 * No Appendix content included.
 */

window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "Ethics, Law & Duty",
    title: "Lesson 1: Ethics, Law & The Engineer's Duty",
    subtitle: "Why technical skill is not enough — IEEE Code of Ethics & the Front-Page Test",
    slideRange: "Slides 1–22 (Main Lecture)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hello, everyone! Welcome to Lesson One of our Week Fifteen Effortless English series. Take a deep breath, relax your shoulders, and smile! Today we are talking about something super important for every computer engineer: ethics, law, and your special responsibility.",
        tr: "Herkese merhaba! 15. Hafta Effortless English serimizin Birinci Dersine hoş geldiniz. Derin bir nefes alın, omuzlarınızı gevşetin ve gülümseyin! Bugün her bilgisayar mühendisi için çok önemli bir konuyu konuşuyoruz: etik, hukuk ve özel sorumluluğunuz."
      },
      {
        en: "First, remember where we were last week. In Week Fourteen, we studied cybersecurity. Cybersecurity asks a smart question: 'Can we build this system safely?' It looks at attacks and defense. Now, in Week Fifteen, our final lesson asks an even bigger question: 'Should we build this system, and for whom?'",
        tr: "İlk olarak geçen hafta nerede olduğumuzu hatırlayın. 14. Haftada siber güvenliği işledik. Siber güvenlik akıllıca bir soru sorar: 'Bu sistemi güvenli şekilde kurabilir miyiz?' Saldırılara ve savunmaya bakar. Şimdi 15. Haftada son dersimiz daha da büyük bir soru sorar: 'Bu sistemi kurmalı mıyız ve kimin için?'"
      },
      {
        en: "Think about three real engineering questions right now. Question one: Your manager wants a software release on Friday. You know about a serious safety problem. Do you ship it? Question two: Your app can collect users' locations. It will help the product grow. Do you collect it? Question three: An AI tool wrote code for you, and that code harms users. Who is responsible?",
        tr: "Şimdi üç gerçek mühendislik sorusu düşünün. Birinci soru: Yöneticiniz cuma günü yazılımı yayınlamak istiyor. Ciddi bir güvenlik sorunu olduğunu biliyorsunuz. Yayınlar mısınız? İkinci soru: Uygulamanız kullanıcıların konumlarını toplayabilir. Bu, ürünün büyümesine yardım eder. Toplar mısınız? Üçüncü soru: Bir yapay zekâ aracı sizin için kod yazdı ve o kod kullanıcılara zarar verdi. Kim sorumludur?"
      },
      {
        en: "Here is the big surprise! None of those three questions is just a technical question. Yet ALL of them are engineering questions. Real engineers do not only write code. Real engineers make choices that touch human lives.",
        tr: "İşte büyük sürpriz! Bu üç sorudan hiçbiri sadece teknik bir soru değildir. Yine de hepsi birer mühendislik sorusudur. Gerçek mühendisler yalnızca kod yazmaz. Gerçek mühendisler insan hayatlarına dokunan seçimler yapar."
      },
      {
        en: "So let's separate three ideas very clearly: law, ethics, and professional codes. Law tells us what we must do. Courts and governments enforce the law. Examples are KVKK in Türkiye and GDPR in Europe. Ethics tells us what we should do. Our conscience and our community judge ethics — for example, being honest about risks.",
        tr: "Öyleyse üç fikri çok net ayıralım: hukuk, etik ve meslek kuralları. Hukuk bize ne yapmak zorunda olduğumuzu söyler. Mahkemeler ve devletler hukuku uygular. Örnekler Türkiye'de KVKK ve Avrupa'da GDPR'dir. Etik bize ne yapmamız gerektiğini söyler. Vicdanımız ve toplumumuz etiği değerlendirir — örneğin riskler konusunda dürüst olmak."
      },
      {
        en: "And what is a professional code? It tells us what our profession expects of us. For computer engineers, famous examples are the IEEE and ACM codes. Remember two golden truths here: first, something can be completely legal and still be wrong! Second, technology moves much faster than law, so engineers often face questions that no law answers yet.",
        tr: "Peki meslek kuralı nedir? Mesleğimizin bizden ne beklediğini söyler. Bilgisayar mühendisleri için ünlü örnekler IEEE ve ACM kurallarıdır. Burada iki altın gerçeği hatırlayın: birincisi, bir şey tamamen yasal olup yine de yanlış olabilir! İkincisi, teknoloji hukuktan çok daha hızlı ilerler, bu yüzden mühendisler sık sık hiçbir yasanın henüz yanıtlamadığı sorularla karşılaşır."
      },
      {
        en: "Why do engineers carry such special responsibility? There are three big reasons. Reason one is expertise. Normal people cannot inspect our software designs — they trust us. Reason two is scale. One small software decision can reach millions of users at the exact same moment. Reason three is irreversibility. A crash, a data leak, or a terrible decision cannot simply be undone.",
        tr: "Mühendisler neden bu kadar özel bir sorumluluk taşır? Üç büyük sebep var. Birinci sebep uzmanlıktır. Sıradan insanlar yazılım tasarımlarımızı inceleyemez — bize güvenirler. İkinci sebep ölçektir. Küçük bir yazılım kararı aynı anda milyonlarca kullanıcıya ulaşabilir. Üçüncü sebep geri döndürülemezliktir. Bir çökme, veri sızıntısı veya kötü bir karar basitçe geri alınamaz."
      },
      {
        en: "So never say, 'Hey, it was only my part of the code!' That is NOT an excuse. Everyone who builds a system shares responsibility for what that system does in the real world.",
        tr: "Bu yüzden asla 'Hey, bu sadece benim kod parçamdı!' demeyin. Bu bir bahane DEĞİLDİR. Bir sistemi kuran herkes, o sistemin gerçek dünyada ne yaptığından ortak sorumluluk taşır."
      },
      {
        en: "Now let's look at the IEEE Code of Ethics. It has three core pillars. First, uphold the highest standards of integrity, responsible behaviour, and ethical conduct. Second, treat all persons fairly and with respect — never discriminate. Third, strive to ensure your colleagues and co-workers also follow the code.",
        tr: "Şimdi IEEE Etik Koduna bakalım. Üç temel direği vardır. Birincisi, en yüksek dürüstlük, sorumlu davranış ve etik tutum standartlarını korumak. İkincisi, tüm insanlara adil ve saygılı davranmak — asla ayrımcılık yapmamak. Üçüncüsü, meslektaşlarınızın ve iş arkadaşlarınızın da bu koda uyması için çaba göstermek."
      },
      {
        en: "And listen closely to the very first commitment in short: engineers must hold paramount the safety, health, and welfare of the public. We must protect the privacy of others. And we must disclose promptly anything that might endanger people or the environment. Public safety always comes first!",
        tr: "Ve kısaca en ilk taahhüdü dikkatle dinleyin: mühendisler halkın güvenliğini, sağlığını ve refahını her şeyin üstünde tutmalıdır. Başkalarının gizliliğini korumalıyız. Ve insanları ya da çevreyi tehlikeye atabilecek her şeyi derhâl açıklamalıyız. Kamu güvenliği her zaman önce gelir!"
      },
      {
        en: "What does that look like in daily work? It means seven practical habits. Put public safety first and report danger even if it delays the release. Protect personal data. Be honest with realistic estimates and no false claims. Disclose conflicts of interest. Stay competent, know your limits, and keep learning — including about AI tools. Be fair with no discrimination. And give proper credit while respecting software licences.",
        tr: "Bu günlük işte neye benzer? Yedi pratik alışkanlık anlamına gelir. Kamu güvenliğini öne koyun ve yayını geciktirse bile tehlikeyi bildirin. Kişisel verileri koruyun. Gerçekçi tahminlerle dürüst olun, sahte iddialarda bulunmayın. Çıkar çatışmalarını açıklayın. Yetkin kalın, sınırlarınızı bilin ve öğrenmeye devam edin — yapay zekâ araçları dâhil. Ayrımcılık yapmadan adil olun. Ve yazılım lisanslarına saygı duyarak hakkını verin."
      },
      {
        en: "Finally, when you face a hard decision, use this simple five-step framework. Step one: Facts — what is really happening, and what don't I know? Step two: Stakeholders — who is affected: users, colleagues, society? Step three: Options — find at least three options, not just yes or no! Step four: Tests — is it legal, and does it match the code? Step five: Decide, document, and explain your choice.",
        tr: "Son olarak zor bir kararla karşılaştığınızda bu basit beş adımlı çerçeveyi kullanın. Birinci adım: Gerçekler — tam olarak ne oluyor ve neyi bilmiyorum? İkinci adım: Paydaşlar — kim etkileniyor: kullanıcılar, meslektaşlar, toplum? Üçüncü adım: Seçenekler — sadece evet ya da hayır değil, en az üç seçenek bulun! Dördüncü adım: Testler — yasal mı ve etik koda uyuyor mu? Beşinci adım: Karar verin, belgeleyin ve seçiminizi açıklayın."
      },
      {
        en: "And my favorite shortcut is the Front-Page Test! Ask yourself: 'Would I feel comfortable if my decision appeared on the front page of a newspaper tomorrow morning?' If your stomach hurts when you imagine that headline, stop and think again! That's the end of Lesson One. Awesome job!",
        tr: "Ve benim en sevdiğim kısayol Ön Sayfa Testi! Kendinize sorun: 'Kararım yarın sabah bir gazetenin ön sayfasında yer alsa kendimi rahat hisseder miyim?' O manşeti hayal edince mideniz bulanıyorsa durun ve tekrar düşünün! Birinci Dersin sonu. Harika iş çıkardınız!"
      }
    ],
    vocab: [
      {
        phrase: "hold paramount",
        simpleEn: "To put something first, above everything else — more important than money, speed, or deadlines.",
        examples: [
          "Engineers must hold paramount the safety, health, and welfare of the public.",
          "When you design hospital software, you hold patient safety paramount."
        ],
        tr: "her şeyin üstünde tutmak, birinci öncelik saymak"
      },
      {
        phrase: "disclose promptly",
        simpleEn: "To tell people quickly and openly about a risk or problem instead of hiding it.",
        examples: [
          "If your code might endanger users, you must disclose the risk promptly.",
          "The team disclosed the security flaw promptly before anyone was hurt."
        ],
        tr: "derhâl / gecikmeden açıklamak"
      },
      {
        phrase: "not an excuse",
        simpleEn: "Not a good or acceptable reason to avoid responsibility for your actions.",
        examples: [
          "'It was only my part of the code' is not an excuse when a system harms people.",
          "Tight deadline pressure is not an excuse for ignoring safety."
        ],
        tr: "bir bahane / mazeret değildir"
      },
      {
        phrase: "conflicts of interest",
        simpleEn: "Situations where your personal gain could unfairly influence your professional judgment.",
        examples: [
          "Always disclose conflicts of interest to your manager or client.",
          "Choosing your cousin's company without telling anyone is a conflict of interest."
        ],
        tr: "çıkar çatışmaları"
      },
      {
        phrase: "move faster than law",
        simpleEn: "To change and grow so quickly that governments cannot write rules fast enough.",
        examples: [
          "Technology moves faster than law, so engineers need strong ethics.",
          "AI apps move faster than law every single year."
        ],
        tr: "yasadan daha hızlı ilerlemek"
      },
      {
        phrase: "front-page test",
        simpleEn: "An easy ethics check: ask if you would be okay seeing your decision on tomorrow's newspaper front page.",
        examples: [
          "Before clicking send, she ran the front-page test in her head.",
          "If the secret feature fails the front-page test, do not ship it."
        ],
        tr: "ön sayfa testi (gazete manşeti testi)"
      },
      {
        phrase: "special responsibility",
        simpleEn: "An extra serious duty that comes from having power, skill, and wide impact.",
        examples: [
          "Engineers carry special responsibility because of expertise, scale, and irreversibility.",
          "Doctors and software engineers both have special responsibility to the public."
        ],
        tr: "özel sorumluluk"
      },
      {
        phrase: "treat all persons fairly",
        simpleEn: "To respect every individual equally and never discriminate against any group.",
        examples: [
          "The IEEE Code asks engineers to treat all persons fairly and with respect.",
          "Good technology treats all persons fairly, no matter who they are."
        ],
        tr: "tüm insanlara adil davranmak"
      }
    ],
    miniStory: {
      intro: "Listen carefully to Maya's story! Every time you hear a question, shout your answer out loud during the pause. Do not worry about grammar — just answer fast and have fun!",
      introTr: "Maya'nın hikâyesini dikkatle dinle! Her soru duyduğunda bekleme süresinde cevabını yüksek sesle söyle. Grameri dert etme — hızlı cevap ver ve eğlen!",
      beats: [
        {
          type: "statement",
          en: "There is a young software engineer named Maya. She lives in Istanbul and works on a popular city bike app.",
          tr: "Maya adında genç bir yazılım mühendisi var. İstanbul'da yaşıyor ve popüler bir şehir bisikleti uygulamasında çalışıyor."
        },
        {
          type: "qa",
          q: "Is Maya a doctor or a software engineer?",
          qTr: "Maya doktor mu yoksa yazılım mühendisi mi?",
          a: "A software engineer! She is a young software engineer.",
          aTr: "Yazılım mühendisi! Genç bir yazılım mühendisi."
        },
        {
          type: "statement",
          en: "On Friday afternoon, Maya discovers a serious bug in the brake-lock software. It could stop a bike suddenly in traffic.",
          tr: "Cuma öğleden sonra Maya fren kilidi yazılımında ciddi bir hata keşfeder. Bu hata trafikte bir bisikleti aniden durdurabilir."
        },
        {
          type: "qa",
          q: "What does Maya discover on Friday afternoon?",
          qTr: "Maya cuma öğleden sonra ne keşfeder?",
          a: "A serious bug in the brake-lock software!",
          aTr: "Fren kilidi yazılımında ciddi bir hata!"
        },
        {
          type: "statement",
          en: "Her manager, Kenan, rushes to her desk and says, 'Maya! We must release the app tonight! Ship it now and fix it next week!'",
          tr: "Yöneticisi Kenan masasına koşar ve 'Maya! Uygulamayı bu gece yayınlamalıyız! Şimdi yayınla, gelecek hafta düzeltiriz!' der."
        },
        {
          type: "qa",
          q: "Does Kenan want to delay the release or ship it tonight?",
          qTr: "Kenan yayını ertelemek mi istiyor yoksa bu gece yayınlamak mı?",
          a: "He wants to ship it tonight! He says, 'Ship it now and fix it next week!'",
          aTr: "Bu gece yayınlamak istiyor! 'Şimdi yayınla, gelecek hafta düzeltiriz!' diyor."
        },
        {
          type: "statement",
          en: "Maya feels huge pressure. Her teammate says, 'Relax, Maya! You didn't write the brake module. It was only someone else's code!'",
          tr: "Maya büyük baskı hisseder. Takım arkadaşı 'Rahatla Maya! Fren modülünü sen yazmadın. Başkasının koduydu!' der."
        },
        {
          type: "qa",
          q: "Is 'it was only someone else's code' a good excuse?",
          qTr: "'Sadece başkasının koduydu' iyi bir bahane mi?",
          a: "No! It is not an excuse! Everyone on the team shares responsibility.",
          aTr: "Hayır! Bir bahane değil! Ekipteki herkes sorumluluğu paylaşır."
        },
        {
          type: "statement",
          en: "Maya remembers the IEEE Code of Ethics: hold paramount the safety, health, and welfare of the public. Then she tries the front-page test!",
          tr: "Maya IEEE Etik Kodunu hatırlar: halkın güvenliğini, sağlığını ve refahını her şeyin üstünde tut. Sonra ön sayfa testini dener!"
        },
        {
          type: "qa",
          q: "Imagine the headline: 'City Bike App Ships Known Brake Bug!' Would Maya feel comfortable?",
          qTr: "Manşeti hayal et: 'Şehir Bisikleti Uygulaması Bilinen Fren Hatasıyla Yayınlandı!' Maya rahat hisseder mi?",
          a: "No! Definitely not! It fails the front-page test completely.",
          aTr: "Hayır! Kesinlikle hayır! Ön sayfa testinden tamamen kalır."
        },
        {
          type: "statement",
          en: "So Maya uses the five-step framework. She checks the facts, lists the stakeholders, and writes down THREE options — not just yes or no.",
          tr: "Bu yüzden Maya beş adımlı çerçeveyi kullanır. Gerçekleri kontrol eder, paydaşları listeler ve sadece evet/hayır değil ÜÇ seçenek yazar."
        },
        {
          type: "qa",
          q: "How many options does Maya write down?",
          qTr: "Maya kaç seçenek yazar?",
          a: "Three options! At least three options, not just yes or no.",
          aTr: "Üç seçenek! Sadece evet ya da hayır değil, en az üç seçenek."
        },
        {
          type: "statement",
          en: "Option one: delay the release. Option two: turn off the automatic brake-lock feature for now. Option three: ship only a safe update without the risky code.",
          tr: "Birinci seçenek: yayını ertelemek. İkinci seçenek: otomatik fren kilidi özelliğini şimdilik kapatmak. Üçüncü seçenek: riskli kod olmadan yalnızca güvenli bir güncelleme yayınlamak."
        },
        {
          type: "qa",
          q: "Does Maya hide the danger or disclose it promptly in writing?",
          qTr: "Maya tehlikeyi saklar mı yoksa yazılı olarak derhâl açıklar mı?",
          a: "She discloses it promptly in writing! She documents the risk and explains her decision.",
          aTr: "Yazılı olarak derhâl açıklar! Riski belgeler ve kararını açıklar."
        },
        {
          type: "statement",
          en: "Kenan pauses, reads Maya's clear report, and agrees to disable the risky feature before release. Nobody gets hurt — and Maya sleeps peacefully on Friday night!",
          tr: "Kenan durur, Maya'nın net raporunu okur ve yayından önce riskli özelliği devre dışı bırakmayı kabul eder. Kimse zarar görmez — ve Maya cuma gecesi huzurla uyur!"
        }
      ]
    },
    pov: {
      intro: "Listen to the same story in three different times: Past, Present, and Future. Do not study grammar rules — just feel how the verbs shift naturally!",
      introTr: "Aynı hikâyeyi üç farklı zamanda dinle: Geçmiş, Geniş/Şimdiki ve Gelecek. Gramer kurallarına çalışma — fiillerin doğal değişimini hisset!",
      tenses: {
        past: {
          label: "Past (Last Year)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last year, Maya [[worked]] as a junior engineer in Istanbul on a busy city bike app.",
              tr: "Geçen yıl Maya İstanbul'da yoğun bir şehir bisikleti uygulamasında genç bir mühendis olarak çalıştı."
            },
            {
              en: "One Friday afternoon, she [[found]] a dangerous bug that could lock the brakes in traffic.",
              tr: "Bir cuma öğleden sonra trafikte frenleri kilitleyebilecek tehlikeli bir hata buldu."
            },
            {
              en: "Her manager [[wanted]] to ship the app immediately, even though it [[was]] risky.",
              tr: "Yöneticisi riskli olmasına rağmen uygulamayı hemen yayınlamak istedi."
            },
            {
              en: "Maya [[remembered]] the IEEE Code of Ethics and [[ran]] the front-page test in her mind.",
              tr: "Maya IEEE Etik Kodunu hatırladı ve zihninde ön sayfa testini uyguladı."
            },
            {
              en: "She [[wrote]] down three safe options and [[disclosed]] the danger promptly in an email.",
              tr: "Üç güvenli seçenek yazdı ve tehlikeyi bir e-postayla derhâl açıkladı."
            },
            {
              en: "Because she [[spoke]] up clearly, the company [[fixed]] the risk and [[protected]] thousands of riders.",
              tr: "Açıkça sesini çıkardığı için şirket riski düzeltti ve binlerce sürücüyü korudu."
            }
          ]
        },
        present: {
          label: "Present (Every Week)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every week, Maya [[works]] as a careful engineer in Istanbul on a busy city bike app.",
              tr: "Her hafta Maya İstanbul'da yoğun bir şehir bisikleti uygulamasında dikkatli bir mühendis olarak çalışır."
            },
            {
              en: "Whenever she [[finds]] a dangerous bug, she [[checks]] how it might hurt real riders in traffic.",
              tr: "Ne zaman tehlikeli bir hata bulsa, bunun trafikteki gerçek sürücülere nasıl zarar verebileceğini kontrol eder."
            },
            {
              en: "Sometimes her manager [[wants]] to ship immediately, even when the timing [[is]] tight.",
              tr: "Bazen yöneticisi zaman sıkışık olsa bile hemen yayınlamak ister."
            },
            {
              en: "Maya always [[remembers]] the IEEE Code of Ethics and [[runs]] the front-page test before saying yes.",
              tr: "Maya evet demeden önce her zaman IEEE Etik Kodunu hatırlar ve ön sayfa testini uygular."
            },
            {
              en: "She [[writes]] down at least three options and [[discloses]] every serious danger promptly.",
              tr: "En az üç seçenek yazar ve her ciddi tehlikeyi derhâl açıklar."
            },
            {
              en: "Because she [[speaks]] up clearly, her team [[fixes]] risks early and [[protects]] the public.",
              tr: "Açıkça konuştuğu için ekibi riskleri erkenden düzeltir ve halkı korur."
            }
          ]
        },
        future: {
          label: "Future (Next Year)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next year, Maya [[will lead]] her own software engineering team in Istanbul.",
              tr: "Gelecek yıl Maya İstanbul'da kendi yazılım mühendisliği ekibine liderlik edecek."
            },
            {
              en: "When her team [[discovers]] a serious bug, they [[will check]] the facts and the stakeholders first.",
              tr: "Ekibi ciddi bir hata keşfettiğinde önce gerçekleri ve paydaşları kontrol edecekler."
            },
            {
              en: "Even if deadlines [[feel]] crazy, Maya [[will not ship]] unsafe code on a Friday afternoon.",
              tr: "Teslim tarihleri çılgınca hissettirse bile Maya cuma öğleden sonra güvensiz kod yayınlamayacak."
            },
            {
              en: "She [[will remind]] every engineer to hold paramount the safety, health, and welfare of the public.",
              tr: "Her mühendise halkın güvenliğini, sağlığını ve refahını her şeyin üstünde tutmayı hatırlatacak."
            },
            {
              en: "Together, they [[will write]] down three options, document their choices, and run the front-page test.",
              tr: "Birlikte üç seçenek yazacak, seçimlerini belgeleyecek ve ön sayfa testini uygulayacaklar."
            },
            {
              en: "Their honesty [[will build]] trust and [[will keep]] millions of users safe.",
              tr: "Dürüstlükleri güven inşa edecek ve milyonlarca kullanıcıyı güvende tutacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What does the IEEE Code of Ethics put first?",
        qTr: "IEEE Etik Kodu en başa neyi koyar?",
        a: "The safety, health, and welfare of the public — plus protecting privacy and disclosing dangers promptly.",
        aTr: "Halkın güvenliğini, sağlığını ve refahını — ayrıca gizliliği korumayı ve tehlikeleri derhâl açıklamayı."
      },
      {
        q: "Why do engineers carry special responsibility compared to many other jobs?",
        qTr: "Mühendisler diğer pek çok mesleğe göre neden özel bir sorumluluk taşır?",
        a: "Three reasons: Expertise (the public trusts us), Scale (one decision reaches millions at once), and Irreversibility (crashes or leaks cannot be undone).",
        aTr: "Üç sebep: Uzmanlık (halk bize güvenir), Ölçek (bir karar aynı anda milyonlara ulaşır) ve Geri döndürülemezlik (çökmeler veya sızıntılar geri alınamaz)."
      },
      {
        q: "What is the Front-Page Test in the 5-step decision framework?",
        qTr: "5 adımlı karar çerçevesindeki Ön Sayfa Testi nedir?",
        a: "Ask yourself: 'Would I be comfortable if my decision appeared on the front page of a newspaper?'",
        aTr: "Kendinize sorun: 'Kararım bir gazetenin ön sayfasında yer alsa kendimi rahat hisseder miyim?'"
      }
    ]
  },

  {
    id: 2,
    shortTitle: "Boeing & Cambridge",
    title: "Lesson 2: Real Disasters — Boeing 737 MAX & Cambridge Analytica",
    subtitle: "What happens when safety, consent, and transparency fail in the real world",
    slideRange: "Slides 23–36 (Main Lecture)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome back to Lesson Two! Ready for two real, unforgettable stories from engineering history? These are not science fiction movies. These are real software disasters that cost lives, billions of dollars, and public trust.",
        tr: "İkinci Derse tekrar hoş geldiniz! Mühendislik tarihinden iki gerçek ve unutulmaz hikâyeye hazır mısınız? Bunlar bilim kurgu filmi değil. Bunlar hayatlara, milyarlarca dolara ve kamu güvenine mal olan gerçek yazılım felaketleridir."
      },
      {
        en: "Our first case is the Boeing 737 MAX. On the twenty-ninth of October, 2018, Lion Air Flight 610 crashed. Just about four months later, on the tenth of March, 2019, Ethiopian Airlines Flight 302 crashed too. In total, 346 people died.",
        tr: "İlk vakamız Boeing 737 MAX. 29 Ekim 2018'de Lion Air 610 sefer sayılı uçak düştü. Yaklaşık dört ay sonra, 10 Mart 2019'da Etiyopya Havayolları 302 sefer sayılı uçak da düştü. Toplamda 346 kişi hayatını kaybetti."
      },
      {
        en: "In March 2019, the 737 MAX was grounded all around the world. Planes could not fly again until December 2020 — and even later in some countries. Why did this terrible disaster happen? In both crashes, a flight-control software system called MCAS acted on false data from an angle-of-attack sensor.",
        tr: "Mart 2019'da 737 MAX dünya çapında uçuşlardan men edildi. Uçaklar Aralık 2020'ye kadar yeniden uçamadı — bazı ülkelerde daha da geç. Bu korkunç felaket neden oldu? Her iki kazada da MCAS adlı uçuş kontrol yazılımı bir hücum açısı sensöründen gelen hatalı veriye göre hareket etti."
      },
      {
        en: "Look closely at what went wrong. First, MCAS could push the airplane's nose down again and again! Second, even though the plane had TWO sensors, MCAS read only ONE sensor. Engineers call this a single point of failure. If that one sensor breaks, the whole system makes a deadly mistake.",
        tr: "Neyin yanlış gittiğine yakından bakın. İlk olarak, MCAS uçağın burnunu tekrar tekrar aşağı itebiliyordu! İkinci olarak, uçakta İKİ sensör olmasına rağmen MCAS yalnızca BİR sensörü okuyordu. Mühendisler buna tek hata noktası der. O tek sensör bozulursa tüm sistem ölümcül bir hata yapar."
      },
      {
        en: "Wait — it gets worse! Before the first crash, pilots had NOT even been told that MCAS existed! Imagine driving a car where secret software suddenly pulls the steering wheel! And a warning light that showed when the two sensors disagreed was sold as an optional extra. Think about that! Safety should NOT be an upgrade!",
        tr: "Bekleyin — daha da kötüleşiyor! İlk kazadan önce pilotlara MCAS'ın var olduğu bile söylenmemişti! Gizli bir yazılımın direksiyonu aniden çektiği bir araba sürdüğünüzü hayal edin! Ve iki sensörün çeliştiğini gösteren uyarı ışığı isteğe bağlı ekstra olarak satılıyordu. Bunu düşünün! Güvenlik bir yükseltme / ekstra paket OLMAMALIDIR!"
      },
      {
        en: "Investigations also criticized how the system was documented and certified, and pointed to heavy schedule and market pressure. Remember this key lesson: a hardware fault started the problem, but design choices and organizational decisions let it become a disaster!",
        tr: "Soruşturmalar ayrıca sistemin nasıl belgelendiğini ve sertifikalandırıldığını eleştirdi ve yoğun takvim ile pazar baskısına işaret etti. Bu ana dersi hatırlayın: sorunu bir donanım arızası başlattı, ancak tasarım seçimleri ve kurumsal kararlar onun bir felakete dönüşmesine izin verdi!"
      },
      {
        en: "So what are the four engineering lessons from Boeing 737 MAX? One: avoid single points of failure and always fail safely. Two: disclose and document how your system behaves. Three: safety should never be sold as an optional upgrade. Four: raise your concerns early — pressure from managers does NOT remove your responsibility!",
        tr: "Peki Boeing 737 MAX'tan alınan dört mühendislik dersi nedir? Bir: tek hata noktalarından kaçının ve her zaman güvenli şekilde arızalanın. İki: sisteminizin nasıl davrandığını açıklayın ve belgeleyin. Üç: güvenlik asla isteğe bağlı bir yükseltme olarak satılmamalıdır. Dört: endişelerinizi erkenden dile getirin — yöneticilerden gelen baskı sorumluluğunuzu ortadan KALDIRMAZ!"
      },
      {
        en: "Now let's jump to Case Two: Cambridge Analytica! This case is not about airplanes — it is about personal data and privacy. A personality-quiz app called 'This Is Your Digital Life' collected data not only from the people who took the quiz, but also from ALL of their Facebook friends!",
        tr: "Şimdi İkinci Vakaya geçelim: Cambridge Analytica! Bu vaka uçaklarla ilgili değil — kişisel veriler ve gizlilikle ilgili. 'This Is Your Digital Life' adlı bir kişilik testi uygulaması yalnızca testi çözen kişilerden değil, aynı zamanda onların TÜM Facebook arkadaşlarından veri topladı!"
      },
      {
        en: "Think about how huge that was. Data of up to 87 million Facebook users reached Cambridge Analytica. It was used for political profiling before the 2016 US election. Even worse, Facebook discovered this misuse back in 2015, but it did NOT correct its public statements for more than two years!",
        tr: "Bunun ne kadar büyük olduğunu düşünün. 87 milyona kadar Facebook kullanıcısının verisi Cambridge Analytica'ya ulaştı. Bu veriler 2016 ABD seçimleri öncesinde siyasi profilleme için kullanıldı. Daha da kötüsü, Facebook bu kötüye kullanımı 2015'te keşfetti ancak iki yıldan fazla bir süre boyunca kamuoyuna yaptığı açıklamaları düzeltmedi!"
      },
      {
        en: "What was the result? In 2019, the US Federal Trade Commission — the FTC — fined Facebook about five billion dollars, its largest privacy penalty ever! And Cambridge Analytica went bankrupt.",
        tr: "Sonuç ne oldu? 2019'da ABD Federal Ticaret Komisyonu — FTC — Facebook'a yaklaşık beş milyar dolar ceza kesti; o güne kadarki en büyük gizlilik cezası! Ve Cambridge Analytica iflas etti."
      },
      {
        en: "Let's check the four privacy principles that broke in Cambridge Analytica. First, consent: did the users' friends ever agree? No! Second, purpose limitation: data gathered 'for academic use' was secretly used for political targeting. Third, data minimisation: why could one tiny quiz app read the data of millions of people who never installed it? Fourth, transparency: the company knew about the problem — why wasn't it disclosed?",
        tr: "Cambridge Analytica'da ihlal edilen dört gizlilik ilkesini kontrol edelim. Birincisi, açık rıza: kullanıcıların arkadaşları hiç onay verdi mi? Hayır! İkincisi, amaç sınırlaması: 'akademik kullanım için' toplanan veri gizlice siyasi hedefleme için kullanıldı. Üçüncüsü, veri minimizasyonu: küçücük bir test uygulaması nasıl olup da onu hiç kurmamış milyonlarca insanın verisini okuyabildi? Dördüncüsü, şeffaflık: şirket sorunu biliyordu — neden açıklanmadı?"
      },
      {
        en: "And who was responsible? Not just one person! Responsibility was shared by the app developers, the platform engineers who allowed that access, the company leaders, and even users who clicked 'accept' without reading. The Code of Ethics says it simply: protect the privacy of others. See you in the Mini-Story!",
        tr: "Peki kim sorumluydu? Tek bir kişi değil! Sorumluluk uygulama geliştiricileri, o erişime izin veren platform mühendisleri, şirket yöneticileri ve hatta okumadan 'kabul et'e tıklayan kullanıcılar arasında paylaşıldı. Etik Kod bunu basitçe söyler: başkalarının gizliliğini koru. Mini Hikâyede görüşürüz!"
      }
    ],
    vocab: [
      {
        phrase: "single point of failure",
        simpleEn: "One weak part whose failure breaks the entire system because there is no backup check.",
        examples: [
          "MCAS relied on one sensor — a classic single point of failure.",
          "Good engineers avoid any single point of failure in safety-critical software."
        ],
        tr: "tek hata noktası"
      },
      {
        phrase: "fail safely",
        simpleEn: "When a part breaks, the system stops or switches into a safe mode instead of hurting people.",
        examples: [
          "If two sensors disagree, the system should fail safely and alert the pilot.",
          "Safety-critical machines must always fail safely."
        ],
        tr: "güvenli şekilde arızalanmak / güvenli moda geçmek"
      },
      {
        phrase: "not an upgrade",
        simpleEn: "Basic safety must be included for everyone — never sold as an extra paid option.",
        examples: [
          "A warning light for broken sensors is essential; safety should not be an upgrade.",
          "Seatbelts are standard, not an upgrade."
        ],
        tr: "ekstra ücretli bir yükseltme değildir"
      },
      {
        phrase: "grounded worldwide",
        simpleEn: "When airplanes are legally ordered to stay on the ground and stop flying everywhere.",
        examples: [
          "In March 2019, the Boeing 737 MAX was grounded worldwide.",
          "The fleet stayed grounded worldwide until the software was fixed."
        ],
        tr: "dünya çapında uçuşlardan men edilmek"
      },
      {
        phrase: "purpose limitation",
        simpleEn: "A privacy rule saying you can only use personal data for the exact reason you told users.",
        examples: [
          "Using academic quiz data for political ads breaks purpose limitation.",
          "Purpose limitation prevents surprise misuse of personal information."
        ],
        tr: "amaç sınırlaması"
      },
      {
        phrase: "data minimisation",
        simpleEn: "A privacy rule saying you should collect only the smallest amount of data you truly need.",
        examples: [
          "Reading friends' profiles breaks data minimisation completely.",
          "Data minimisation reduces the damage if a leak happens."
        ],
        tr: "veri minimizasyonu (en az veri toplama)"
      },
      {
        phrase: "went bankrupt",
        simpleEn: "Ran out of money and legally closed down as a business.",
        examples: [
          "After the privacy scandal, Cambridge Analytica went bankrupt.",
          "Losing public trust can cause even a famous company to go bankrupt."
        ],
        tr: "iflas etti"
      },
      {
        phrase: "political profiling",
        simpleEn: "Building detailed psychological or opinion profiles of people to influence how they vote.",
        examples: [
          "The quiz data was used for political profiling before the 2016 US election.",
          "Most users did not know their answers fed political profiling."
        ],
        tr: "siyasi profilleme"
      }
    ],
    miniStory: {
      intro: "Meet Leo! He is working on TWO crazy projects at the same time — a smart drone and a personality quiz app. Shout your answers out loud during the pause!",
      introTr: "Leo ile tanış! Aynı anda İKİ çılgın proje üzerinde çalışıyor — akıllı bir drone ve bir kişilik testi uygulaması. Bekleme süresinde cevaplarını yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "Leo is an ambitious engineer who builds a flying delivery drone called SkyBurger. His drone carries hot burgers over crowded streets.",
          tr: "Leo, SkyBurger adlı uçan bir teslimat drone'u yapan hırslı bir mühendistir. Drone'u kalabalık sokakların üzerinde sıcak hamburgerler taşır."
        },
        {
          type: "qa",
          q: "What does Leo's drone carry over crowded streets?",
          qTr: "Leo'nun drone'u kalabalık sokakların üzerinde ne taşır?",
          a: "Hot burgers! Over crowded streets!",
          aTr: "Sıcak hamburgerler! Kalabalık sokakların üzerinde!"
        },
        {
          type: "statement",
          en: "The drone actually has two balance sensors, but Leo's autopilot software reads only ONE sensor. He also forgets to tell the operators about the autopilot!",
          tr: "Drone'un aslında iki denge sensörü vardır, ama Leo'nun otopilot yazılımı sadece BİR sensörü okur. Ayrıca operatörlere otopilotun varlığını söylemeyi unutur!"
        },
        {
          type: "qa",
          q: "How many sensors does Leo's software read — one or two?",
          qTr: "Leo'nun yazılımı kaç sensör okur — bir mi iki mi?",
          a: "Only one! Even though the drone has two sensors!",
          aTr: "Sadece bir! Drone'da iki sensör olmasına rağmen!"
        },
        {
          type: "statement",
          en: "Because it reads only one sensor, the drone has a single point of failure — just like MCAS in the Boeing 737 MAX!",
          tr: "Sadece bir sensörü okuduğu için drone'un tek hata noktası vardır — tıpkı Boeing 737 MAX'taki MCAS gibi!"
        },
        {
          type: "qa",
          q: "What happens if that one sensor sends false data?",
          qTr: "O tek sensör hatalı veri gönderirse ne olur?",
          a: "The whole drone can crash! It cannot fail safely!",
          aTr: "Tüm drone düşebilir! Güvenli şekilde arızalanamaz!"
        },
        {
          type: "statement",
          en: "Leo's boss says, 'Hey! Let's sell the sensor warning alert as a paid Pro Upgrade!'",
          tr: "Leo'nun patronu 'Hey! Sensör uyarı alarmını ücretli Pro Yükseltme olarak satalım!' der."
        },
        {
          type: "qa",
          q: "Should safety warnings be sold as an optional upgrade?",
          qTr: "Güvenlik uyarıları isteğe bağlı bir yükseltme olarak satılmalı mı?",
          a: "No! Safety should NEVER be an upgrade!",
          aTr: "Hayır! Güvenlik ASLA bir yükseltme olmamalıdır!"
        },
        {
          type: "statement",
          en: "On the weekend, Leo also builds a fun quiz app called 'Which Pizza Are You?' The app grabs data from users AND from all of their friends' accounts!",
          tr: "Hafta sonu Leo ayrıca 'Hangi Pizzasın?' adlı eğlenceli bir test uygulaması yapar. Uygulama kullanıcılardan VE onların tüm arkadaşlarının hesaplarından veri çeker!"
        },
        {
          type: "qa",
          q: "Did the users' friends agree to share their data?",
          qTr: "Kullanıcıların arkadaşları verilerini paylaşmaya onay verdi mi?",
          a: "No! They never gave consent!",
          aTr: "Hayır! Hiçbir zaman onay vermediler!"
        },
        {
          type: "statement",
          en: "Leo writes on the quiz screen, 'For fun school research only.' But secretly, a company buys the data to send political ads to millions of people!",
          tr: "Leo test ekranına 'Sadece eğlenceli okul araştırması içindir.' yazar. Ama gizlice bir şirket milyonlarca insana siyasi reklam göndermek için veriyi satın alır!"
        },
        {
          type: "qa",
          q: "Which privacy principle does selling academic data for political ads break?",
          qTr: "Akademik veriyi siyasi reklamlar için satmak hangi gizlilik ilkesini ihlal eder?",
          a: "Purpose limitation! And also consent and data minimisation!",
          aTr: "Amaç sınırlamasını! Ayrıca açık rızayı ve veri minimizasyonunu!"
        },
        {
          type: "statement",
          en: "Two years later, Leo discovers the misuse — and stays totally silent! Finally, regulators investigate and hit the company with a giant fine.",
          tr: "İki yıl sonra Leo kötüye kullanımı fark eder — ve tamamen sessiz kalır! Sonunda düzenleyiciler soruşturma açar ve şirkete dev bir ceza keser."
        },
        {
          type: "qa",
          q: "What happened to Facebook and Cambridge Analytica in 2019?",
          qTr: "2019'da Facebook ve Cambridge Analytica'ya ne oldu?",
          a: "The US FTC fined Facebook about 5 billion dollars, and Cambridge Analytica went bankrupt!",
          aTr: "ABD FTC Facebook'a yaklaşık 5 milyar dolar ceza kesti ve Cambridge Analytica iflas etti!"
        },
        {
          type: "statement",
          en: "Leo finally learns both huge lessons: design systems to fail safely with NO single point of failure, and always protect people's privacy with consent and transparency!",
          tr: "Leo sonunda iki büyük dersi de öğrenir: sistemleri tek hata noktası OLMADAN güvenli arızalanacak şekilde tasarla ve insanların gizliliğini her zaman rıza ve şeffaflıkla koru!"
        }
      ]
    },
    pov: {
      intro: "Hear the Boeing & privacy lesson echoed through Leo's story in Past, Present, and Future. Focus on the sound of the verbs!",
      introTr: "Boeing ve gizlilik dersini Leo'nun hikâyesinde Geçmiş, Geniş ve Gelecek zamanlarda dinle. Fiillerin sesine odaklan!",
      tenses: {
        past: {
          label: "Past (In 2019)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In 2019, regulators [[grounded]] the Boeing 737 MAX worldwide after 346 people [[died]] in two crashes.",
              tr: "2019'da iki kazada 346 kişinin ölümünün ardından düzenleyiciler Boeing 737 MAX'ı dünya çapında uçuşlardan men etti."
            },
            {
              en: "The MCAS software [[read]] only one sensor and [[pushed]] the nose down repeatedly.",
              tr: "MCAS yazılımı yalnızca bir sensörü okudu ve uçağın burnunu tekrar tekrar aşağı itti."
            },
            {
              en: "Pilots [[did not know]] MCAS existed, and the disagreeing-sensor warning [[was]] an optional extra.",
              tr: "Pilotlar MCAS'ın var olduğunu bilmiyordu ve sensör çelişki uyarısı isteğe bağlı bir ekstraydı."
            },
            {
              en: "In the same year, the US FTC [[fined]] Facebook about five billion dollars over Cambridge Analytica.",
              tr: "Aynı yıl ABD FTC, Cambridge Analytica nedeniyle Facebook'a yaklaşık beş milyar dolar ceza kesti."
            },
            {
              en: "A quiz app [[collected]] data from up to 87 million users and their friends without true consent.",
              tr: "Bir test uygulaması gerçek onay olmadan 87 milyona kadar kullanıcı ve onların arkadaşlarından veri topladı."
            },
            {
              en: "Those two scandals [[taught]] every engineer that design and honesty [[save]] lives and trust.",
              tr: "O iki skandal her mühendise tasarım ve dürüstlüğün hayatları ve güveni kurtardığını öğretti."
            }
          ]
        },
        present: {
          label: "Present (Today)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Today, smart engineers [[study]] both disasters so they never repeat the same mistakes.",
              tr: "Bugün akıllı mühendisler aynı hataları bir daha yapmamak için her iki felaketi de inceler."
            },
            {
              en: "They [[avoid]] single points of failure and [[make]] sure critical systems fail safely.",
              tr: "Tek hata noktalarından kaçınırlar ve kritik sistemlerin güvenli şekilde arızalanmasını sağlarlar."
            },
            {
              en: "They [[document]] every hidden feature clearly because users [[deserve]] full transparency.",
              tr: "Her gizli özelliği açıkça belgelerler çünkü kullanıcılar tam şeffaflığı hak eder."
            },
            {
              en: "They never [[sell]] basic safety as an optional upgrade, even under tight schedule pressure.",
              tr: "Yoğun takvim baskısı altında bile temel güvenliği asla isteğe bağlı yükseltme olarak satmazlar."
            },
            {
              en: "When building apps, they [[collect]] minimal data and [[respect]] consent and purpose limitation.",
              tr: "Uygulama geliştirirken en az veriyi toplarlar ve rıza ile amaç sınırlamasına saygı duyarlar."
            },
            {
              en: "By doing this, they [[protect]] both human safety and public privacy every day.",
              tr: "Bunu yaparak her gün hem insan güvenliğini hem de kamunun gizliliğini korurlar."
            }
          ]
        },
        future: {
          label: "Future (In Your Career)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In your engineering career, you [[will build]] software that real people depend on.",
              tr: "Mühendislik kariyerinizde gerçek insanların güvendiği yazılımlar geliştireceksiniz."
            },
            {
              en: "You [[will test]] multiple sensors and [[will never rely]] on a single point of failure.",
              tr: "Birden fazla sensörü test edeceksiniz ve asla tek bir hata noktasına güvenmeyeceksiniz."
            },
            {
              en: "If a manager [[asks]] you to hide a warning or skip documentation, you [[will speak]] up clearly.",
              tr: "Bir yönetici sizden bir uyarıyı saklamanızı veya belgelemeyi atlamanızı isterse açıkça itiraz edeceksiniz."
            },
            {
              en: "You [[will refuse]] to grab friends' data or reuse personal data for a secret purpose.",
              tr: "Arkadaşların verilerini toplamayı veya kişisel veriyi gizli bir amaçla yeniden kullanmayı reddedeceksiniz."
            },
            {
              en: "If a misuse [[happens]], your team [[will disclose]] it fast instead of hiding it for two years.",
              tr: "Bir kötüye kullanım olursa ekibiniz onu iki yıl saklamak yerine hızla açıklayacak."
            },
            {
              en: "Your future users [[will trust]] your products because you [[will treat]] safety and privacy as standards.",
              tr: "Gelecekteki kullanıcılarınız ürünlerinize güvenecek çünkü güvenliği ve gizliliği standart kabul edeceksiniz."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What was the key design flaw in the Boeing 737 MAX case?",
        qTr: "Boeing 737 MAX vakasındaki temel tasarım hatası neydi?",
        a: "MCAS relied on only one sensor (a single point of failure) despite two sensors being on the plane, and pilots were not told MCAS existed. Also, the disagreeing-sensor warning was an optional extra.",
        aTr: "Uçakta iki sensör olmasına rağmen MCAS yalnızca bir sensöre dayanıyordu (tek hata noktası) ve pilotlara MCAS'ın varlığı söylenmemişti. Ayrıca sensör uyuşmazlığı uyarısı isteğe bağlı ekstraydı."
      },
      {
        q: "Which privacy principles did Cambridge Analytica break?",
        qTr: "Cambridge Analytica hangi gizlilik ilkelerini ihlal etti?",
        a: "Consent, purpose limitation, data minimisation, and transparency.",
        aTr: "Açık rıza, amaç sınırlaması, veri minimizasyonu ve şeffaflık."
      },
      {
        q: "Who shared responsibility in the Cambridge Analytica case?",
        qTr: "Cambridge Analytica vakasında sorumluluğu kimler paylaştı?",
        a: "App developers, platform engineers who allowed the access, the company, and users who clicked 'accept'.",
        aTr: "Uygulama geliştiricileri, erişime izin veren platform mühendisleri, şirket ve 'kabul et'e tıklayan kullanıcılar."
      }
    ]
  },

  {
    id: 3,
    shortTitle: "Algorithmic Bias",
    title: "Lesson 3: Algorithmic Bias & Fairness",
    subtitle: "Amazon's hiring tool, COMPAS, MIT face analysis & keeping humans in the loop",
    slideRange: "Slides 37–49 (Main Lecture)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Hey there! Welcome to Lesson Three! Today we are talking about a super fascinating question: Can a computer program be unfair? Can an algorithm discriminate against people even if nobody programmed it to be mean? The answer is YES — and we are going to see exactly how!",
        tr: "Selam! Üçüncü Derse hoş geldiniz! Bugün çok ilgi çekici bir soruyu konuşuyoruz: Bir bilgisayar programı adaletsiz olabilir mi? Hiç kimse onu kötü niyetle programlamasa bile bir algoritma insanlara ayrımcılık yapabilir mi? Cevap EVET — ve bunun tam olarak nasıl olduğunu göreceğiz!"
      },
      {
        en: "Let's start with Case Three: Amazon's hiring tool! Starting in 2014, Amazon built an AI tool to score job applicants' CVs from one to five stars. It sounded super efficient! Who wouldn't want fast help reading thousands of CVs?",
        tr: "Üçüncü Vakayla başlayalım: Amazon'un işe alım aracı! 2014'ten itibaren Amazon iş başvurularının özgeçmişlerini bir ila beş yıldız arasında puanlayan bir yapay zekâ aracı geliştirdi. Kulağa çok verimli geliyordu! Binlerce özgeçmişi hızlıca okumada kim yardım istemez ki?"
      },
      {
        en: "Here is the catch! The system learned from ten years of past CVs sent to Amazon — and most of those past CVs came from MEN. So guess what the algorithm learned? It learned to prefer male patterns! It actually began to downgrade CVs that contained the word 'women's' — and even graduates of two women's colleges!",
        tr: "İşte püf nokta! Sistem Amazon'a gönderilen son on yılın geçmiş özgeçmişlerinden öğrendi — ve o eski özgeçmişlerin çoğu ERKEKLERDEN gelmişti. Peki algoritma sizce ne öğrendi? Erkek örüntülerini tercih etmeyi! 'Kadınlara ait' anlamına gelen 'women's' kelimesini içeren özgeçmişlerin — hatta iki kadın kolejinden mezun olanların bile — puanını düşürmeye başladı!"
      },
      {
        en: "Amazon tried to change the rules, but the company lost confidence in the tool and abandoned it, as reported in 2018. Remember the giant lesson from Week Eleven: garbage in, garbage out! The algorithm was NOT 'told' to discriminate. It simply copied the pattern hidden in its historical data.",
        tr: "Amazon kuralları değiştirmeye çalıştı ancak şirket araca güvenini kaybetti ve 2018'de bildirildiği üzere onu tamamen terk etti. 11. Haftadaki dev dersi hatırlayın: çöp girer, çöp çıkar! Algoritmaya ayrımcılık yapması SÖYLENMEDİ. Sadece geçmiş verisinde gizli olan örüntüyü kopyaladı."
      },
      {
        en: "Is Amazon the only example? Not at all! Look at COMPAS in the United States, a tool that estimates the risk of a defendant re-offending. A 2016 ProPublica analysis argued that COMPAS labelled Black defendants as higher risk more often — though the vendor disputed that analysis.",
        tr: "Amazon tek örnek mi? Hiç değil! ABD'deki COMPAS'a bakın; bir sanığın yeniden suç işleme riskini tahmin eden bir araç. 2016'daki bir ProPublica analizi, COMPAS'ın siyah sanıkları daha sık yüksek riskli olarak etiketlediğini savundu — ancak satıcı firma bu analize itiraz etti."
      },
      {
        en: "And look at MIT's 2018 face analysis study, known as Gender Shades! MIT researchers tested commercial face-analysis systems and found they were significantly less accurate for women with darker skin. Why? Because the training data was unbalanced!",
        tr: "Ve MIT'in Gender Shades olarak bilinen 2018 yüz analizi çalışmasına bakın! MIT araştırmacıları ticari yüz analizi sistemlerini test etti ve bu sistemlerin daha koyu tenli kadınlarda belirgin şekilde daha az doğru olduğunu buldu. Neden? Çünkü eğitim verisi dengesizdi!"
      },
      {
        en: "Let's name the four common causes of algorithmic bias. Cause one: historical data that reflects past discrimination. Cause two: unbalanced samples — too many people from one group and too few from another. Cause three: proxies! For example, a postcode can secretly stand in for ethnicity or income. Cause four: feedback loops, where biased decisions create even more biased future data!",
        tr: "Algoritmik önyargının dört yaygın sebebini adlandıralım. Birinci sebep: geçmiş ayrımcılığı yansıtan tarihsel veri. İkinci sebep: dengesiz örneklemler — bir gruptan çok fazla, diğerinden çok az insan. Üçüncü sebep: vekil değişkenler (proxies)! Örneğin bir posta kodu gizlice etnik kökeni veya geliri temsil edebilir. Dördüncü sebep: önyargılı kararların gelecekte daha da önyargılı veri ürettiği geri bildirim döngüleri!"
      },
      {
        en: "So what can YOU do as an engineer to fight bias? There are six powerful steps! Step one: look closely at your data — who is in it, and who is missing? Step two: measure errors PER GROUP, not only overall accuracy! Ninety-five percent overall accuracy can still hide awful errors for a smaller group.",
        tr: "Peki bir mühendis olarak önyargıyla savaşmak için SİZ ne yapabilirsiniz? Altı güçlü adım var! Birinci adım: verinize yakından bakın — içinde kim var ve kim eksik? İkinci adım: yalnızca genel doğruluğu değil, GRUP BAZINDA hataları ölçün! Yüzde doksan beşlik genel doğruluk bile daha küçük bir grup için korkunç hataları gizleyebilir."
      },
      {
        en: "Step three: test for proxies that secretly carry sensitive information. Step four: keep a human in the loop, and give people a fair way to appeal a decision! Step five: document and monitor the system after release — bias can grow over time. Step six: sometimes, the right engineering answer is NOT to build the system at all!",
        tr: "Üçüncü adım: hassas bilgileri gizlice taşıyan vekil değişkenleri test edin. Dördüncü adım: döngüde bir insan tutun ve insanlara karara itiraz etmeleri için adil bir yol sunun! Beşinci adım: sistemi yayınladıktan sonra belgeleyin ve izleyin — önyargı zamanla büyüyebilir. Altıncı adım: bazen doğru mühendislik cevabı o sistemi HİÇ inşa etmemektir!"
      },
      {
        en: "And remember this legal connection too: GDPR also gives people a right NOT to be subject to purely automated decisions that have serious effects on their lives. Awesome work! Now let's test your fast speaking reflexes with Selin's Mini-Story!",
        tr: "Ve bu hukuki bağlantıyı da hatırlayın: GDPR ayrıca insanlara hayatlarında ciddi etkileri olan tamamen otomatik kararlara tabi olmama hakkı tanır. Harika iş! Şimdi Selin'in Mini Hikâyesiyle hızlı konuşma reflekslerinizi test edelim!"
      }
    ],
    vocab: [
      {
        phrase: "garbage in, garbage out",
        simpleEn: "If you feed bad or biased data into a computer model, you will get bad or biased results out.",
        examples: [
          "Amazon's hiring tool copied past bias — classic garbage in, garbage out.",
          "Before blaming the algorithm, check the data: garbage in, garbage out."
        ],
        tr: "çöp girer, çöp çıkar (kötü veri, kötü sonuç)"
      },
      {
        phrase: "unbalanced samples",
        simpleEn: "Training data that includes way more examples of one group than another.",
        examples: [
          "Face-analysis systems made more mistakes because of unbalanced samples.",
          "Always check for unbalanced samples before training a model."
        ],
        tr: "dengesiz örneklemler"
      },
      {
        phrase: "stand in for",
        simpleEn: "To act as a hidden proxy or substitute for another sensitive feature.",
        examples: [
          "A postcode can stand in for ethnicity or family income.",
          "Even if you delete 'gender', another word can stand in for it."
        ],
        tr: "yerine geçmek / gizlice temsil etmek (vekil değişken)"
      },
      {
        phrase: "feedback loops",
        simpleEn: "Cycles where a model's biased output shapes future data and makes the bias even stronger.",
        examples: [
          "Biased policing predictions can create dangerous feedback loops.",
          "Engineers monitor deployed systems to catch feedback loops early."
        ],
        tr: "geri bildirim döngüleri"
      },
      {
        phrase: "errors per group",
        simpleEn: "Checking how often a system is wrong for each specific group, not just the average score.",
        examples: [
          "Always measure errors per group, not only overall accuracy.",
          "Measuring errors per group revealed the accuracy gap in face analysis."
        ],
        tr: "grup bazında hatalar"
      },
      {
        phrase: "human in the loop",
        simpleEn: "A real person stays involved to review, question, and override automated decisions.",
        examples: [
          "Keep a human in the loop for hiring, loans, and medical choices.",
          "With a human in the loop, unfair mistakes can be caught and fixed."
        ],
        tr: "döngüde insan (insan denetimi)"
      },
      {
        phrase: "appeal a decision",
        simpleEn: "To formally ask a person or organization to review and reconsider an unfair result.",
        examples: [
          "Every applicant should have a clear way to appeal a decision.",
          "Without a way to appeal a decision, automated errors hurt lives."
        ],
        tr: "bir karara itiraz etmek"
      },
      {
        phrase: "purely automated decisions",
        simpleEn: "Serious choices made only by software with zero meaningful human review.",
        examples: [
          "GDPR gives people a right against purely automated decisions with serious effects.",
          "Rejection by a bot alone is a purely automated decision."
        ],
        tr: "tamamen otomatik kararlar"
      }
    ],
    miniStory: {
      intro: "Here comes Selin's story! She wants to award university scholarships with AI — until she spots a sneaky proxy bias. Shout your answer fast!",
      introTr: "İşte Selin'in hikâyesi! Yapay zekâyla üniversite bursu dağıtmak istiyor — ta ki sinsi bir vekil değişken önyargısı yakalayana kadar. Cevabını hızlıca söyle!",
      beats: [
        {
          type: "statement",
          en: "Selin is a bright data science student who builds an AI tool to score scholarship applications from one to five stars.",
          tr: "Selin, burs başvurularını bir ila beş yıldız arasında puanlayan bir yapay zekâ aracı geliştiren zeki bir veri bilimi öğrencisidir."
        },
        {
          type: "qa",
          q: "What does Selin's AI tool score — pizzas or scholarship applications?",
          qTr: "Selin'in yapay zekâ aracı neyi puanlar — pizzaları mı burs başvurularını mı?",
          a: "Scholarship applications! From one to five stars!",
          aTr: "Burs başvurularını! Bir ila beş yıldız arasında!"
        },
        {
          type: "statement",
          en: "She trains the AI on ten years of old winner files. Oh no! Almost all past winners came from just ONE rich neighborhood and one department!",
          tr: "Yapay zekâyı son on yılın eski kazanan dosyalarıyla eğitir. Eyvah! Neredeyse tüm eski kazananlar sadece BİR zengin mahalleden ve bir bölümden gelmiş!"
        },
        {
          type: "qa",
          q: "Were her training files balanced or unbalanced?",
          qTr: "Eğitim dosyaları dengeli miydi yoksa dengesiz mi?",
          a: "Unbalanced! Almost all past winners came from one neighborhood and one department!",
          aTr: "Dengesizdi! Neredeyse tüm eski kazananlar tek bir mahalleden ve bölümden gelmişti!"
        },
        {
          type: "statement",
          en: "Next, Selin removes the students' names and genders to make it 'fair.' She checks overall accuracy: 92 percent! She smiles proudly.",
          tr: "Sonra Selin 'adil' olsun diye öğrencilerin isimlerini ve cinsiyetlerini kaldırır. Genel doğruluğu kontrol eder: yüzde 92! Gururla gülümser."
        },
        {
          type: "qa",
          q: "Is checking only overall accuracy enough?",
          qTr: "Sadece genel doğruluğu kontrol etmek yeterli mi?",
          a: "No! She must measure errors per group, not just overall accuracy!",
          aTr: "Hayır! Sadece genel doğruluğu değil, grup bazında hataları ölçmeli!"
        },
        {
          type: "statement",
          en: "Suddenly, her friend Deniz asks, 'Wait — did you measure errors per group?' Selin runs the test and gasps in shock!",
          tr: "Aniden arkadaşı Deniz sorar: 'Dur — grup bazında hataları ölçtün mü?' Selin testi çalıştırır ve şok içinde nefesi kesilir!"
        },
        {
          type: "qa",
          q: "Does the tool give great scores to students from smaller towns?",
          qTr: "Araç küçük kasabalardan gelen öğrencilere harika puanlar veriyor mu?",
          a: "No! It downgrades them heavily — even when their grades are amazing!",
          aTr: "Hayır! Notları harika olsa bile puanlarını ciddi şekilde düşürüyor!"
        },
        {
          type: "statement",
          en: "Why? Because the AI used the students' POSTCODE as a hidden proxy! The postcode secretly stood in for family income and past privilege.",
          tr: "Neden? Çünkü yapay zekâ öğrencilerin POSTA KODUNU gizli bir vekil değişken olarak kullandı! Posta kodu gizlice aile gelirini ve geçmiş ayrıcalığı temsil etti."
        },
        {
          type: "qa",
          q: "What did the postcode secretly stand in for?",
          qTr: "Posta kodu gizlice neyin yerine geçti?",
          a: "Family income and past privilege! It was a proxy!",
          aTr: "Aile gelirinin ve geçmiş ayrıcalığın! Bir vekil değişkendi!"
        },
        {
          type: "statement",
          en: "Selin realizes this is the exact same mistake as Amazon's hiring tool: garbage in, garbage out. Nobody told the AI to be unfair!",
          tr: "Selin bunun Amazon'un işe alım aracıyla birebir aynı hata olduğunu fark eder: çöp girer, çöp çıkar. Kimse yapay zekâya adaletsiz olmasını söylemedi!"
        },
        {
          type: "qa",
          q: "Was Amazon's hiring tool told to discriminate against women?",
          qTr: "Amazon'un işe alım aracına kadınlara ayrımcılık yapması söylendi mi?",
          a: "No! It simply copied the pattern in ten years of mostly male CVs!",
          aTr: "Hayır! Sadece çoğunlukla erkeklere ait on yıllık özgeçmişlerdeki örüntüyü kopyaladı!"
        },
        {
          type: "statement",
          en: "So Selin fixes her plan! She deletes the proxy, balances the data, keeps a human committee in the loop, and creates a simple appeal button for every student.",
          tr: "Bu yüzden Selin planını düzeltir! Vekil değişkeni siler, veriyi dengeler, döngüde bir insan komitesi tutar ve her öğrenci için basit bir itiraz butonu oluşturur."
        },
        {
          type: "qa",
          q: "Can students appeal a decision if they think it is unfair?",
          qTr: "Öğrenciler adaletsiz olduğunu düşünürlerse karara itiraz edebilir mi?",
          a: "Yes! There is a human in the loop AND a clear way to appeal!",
          aTr: "Evet! Döngüde bir insan VAR ve itiraz etmek için net bir yol var!"
        },
        {
          type: "statement",
          en: "Selin also promises to monitor the system after release — and she knows that sometimes, the smartest answer is NOT to build an AI scorer at all!",
          tr: "Selin ayrıca sistemi yayından sonra izlemeye söz verir — ve bazen en akıllı cevabın bir yapay zekâ puanlayıcıyı HİÇ inşa etmemek olduğunu bilir!"
        }
      ]
    },
    pov: {
      intro: "Listen to Selin's scholarship story across Past, Present, and Future. Let the verb changes flow naturally!",
      introTr: "Selin'in burs hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle. Fiil değişimlerinin doğal akmasına izin ver!",
      tenses: {
        past: {
          label: "Past (Last Semester)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last semester, Selin [[built]] an AI model to score scholarship applications automatically.",
              tr: "Geçen dönem Selin burs başvurularını otomatik puanlamak için bir yapay zekâ modeli geliştirdi."
            },
            {
              en: "She [[trained]] it on ten years of old winner files, which [[came]] mostly from one rich area.",
              tr: "Onu çoğunlukla tek bir zengin bölgeden gelen on yıllık eski kazanan dosyalarıyla eğitti."
            },
            {
              en: "At first, she [[measured]] only overall accuracy and [[thought]] her model [[was]] completely fair.",
              tr: "Başta sadece genel doğruluğu ölçtü ve modelinin tamamen adil olduğunu düşündü."
            },
            {
              en: "Then she [[checked]] errors per group and [[discovered]] that postcodes [[acted]] as a hidden proxy.",
              tr: "Sonra grup bazında hataları kontrol etti ve posta kodlarının gizli vekil değişken gibi davrandığını keşfetti."
            },
            {
              en: "She [[removed]] the proxy, [[balanced]] the sample, and [[added]] a human committee to review results.",
              tr: "Vekil değişkeni kaldırdı, örneklemi dengeledi ve sonuçları incelemek için bir insan komitesi ekledi."
            },
            {
              en: "In the end, her fairness checks [[prevented]] real harm and [[helped]] deserving students.",
              tr: "Sonunda adalet kontrolleri gerçek zararı önledi ve hak eden öğrencilere yardım etti."
            }
          ]
        },
        present: {
          label: "Present (Every Project)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "On every project, Selin [[checks]] who is inside her dataset and who [[is]] missing.",
              tr: "Her projede Selin veri setinde kimin olduğunu ve kimin eksik olduğunu kontrol eder."
            },
            {
              en: "She never [[trusts]] overall accuracy alone because it often [[hides]] unfair group gaps.",
              tr: "Tek başına genel doğruluğa asla güvenmez çünkü bu sık sık adaletsiz grup farklarını gizler."
            },
            {
              en: "She always [[tests]] for proxies like postcodes that [[stand in]] for sensitive groups.",
              tr: "Hassas grupların yerine geçen posta kodu gibi vekil değişkenleri her zaman test eder."
            },
            {
              en: "She [[keeps]] a human in the loop so nobody [[faces]] a purely automated rejection.",
              tr: "Hiç kimsenin tamamen otomatik bir retle karşılaşmaması için döngüde bir insan tutar."
            },
            {
              en: "She [[documents]] her data limits clearly and [[monitors]] errors after every release.",
              tr: "Veri sınırlarını açıkça belgeler ve her yayından sonra hataları izler."
            },
            {
              en: "And when a task [[is]] too risky, she honestly [[says]], 'Let's not build this tool!'",
              tr: "Ve bir görev çok riskli olduğunda dürüstçe 'Bu aracı inşa etmeyelim!' der."
            }
          ]
        },
        future: {
          label: "Future (Tomorrow's AI)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In future AI teams, engineers [[will audit]] historical data before writing a single line of code.",
              tr: "Gelecekteki yapay zekâ ekiplerinde mühendisler tek satır kod yazmadan önce tarihsel veriyi denetleyecek."
            },
            {
              en: "They [[will report]] error rates for every group, not only one big average score.",
              tr: "Yalnızca tek bir büyük ortalama puanı değil, her grup için hata oranlarını raporlayacaklar."
            },
            {
              en: "They [[will hunt]] for hidden proxies and [[will stop]] harmful feedback loops early.",
              tr: "Gizli vekil değişkenleri avlayacak ve zararlı geri bildirim döngülerini erkenden durduracaklar."
            },
            {
              en: "Users [[will always have]] a human reviewer and a clear way to appeal serious decisions.",
              tr: "Kullanıcıların her zaman bir insan değerlendiricisi ve ciddi kararlara itiraz etmek için net bir yolu olacak."
            },
            {
              en: "Laws like GDPR [[will continue]] protecting people from purely automated decisions.",
              tr: "GDPR gibi yasalar insanları tamamen otomatik kararlardan korumaya devam edecek."
            },
            {
              en: "And smart teams [[will know]] when the wisest engineering choice is simply not to build it.",
              tr: "Ve akıllı ekipler en bilge mühendislik seçiminin basitçe onu inşa etmemek olduğunu bilecek."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Why did Amazon's hiring tool discriminate against women?",
        qTr: "Amazon'un işe alım aracı neden kadınlara ayrımcılık yaptı?",
        a: "It learned from ten years of past CVs that came mostly from men, so it downgraded 'women's' and graduates of two women's colleges (garbage in, garbage out).",
        aTr: "Çoğunlukla erkeklerden gelen on yıllık geçmiş özgeçmişlerden öğrendiği için 'women's' kelimesini ve iki kadın koleji mezununu düşük puanladı (çöp girer, çöp çıkar)."
      },
      {
        q: "What are the four common causes of algorithmic bias?",
        qTr: "Algoritmik önyargının dört yaygın sebebi nelerdir?",
        a: "Historical data reflecting past discrimination, unbalanced samples, proxies (like postcode standing in for ethnicity), and feedback loops.",
        aTr: "Geçmiş ayrımcılığı yansıtan tarihsel veri, dengesiz örneklemler, vekil değişkenler (etnik kökeni temsil eden posta kodu gibi) ve geri bildirim döngüleri."
      },
      {
        q: "Name at least three actions engineers can take to fight bias.",
        qTr: "Mühendislerin önyargıyla savaşmak için atabileceği en az üç adımı söyleyin.",
        a: "Inspect who is missing in the data, measure errors per group, test for proxies, keep a human in the loop with an appeal path, monitor after release, or sometimes choose not to build it.",
        aTr: "Veride kimin eksik olduğunu incelemek, grup bazında hataları ölçmek, vekil değişken testi yapmak, itiraz yoluyla döngüde insan tutmak, yayından sonra izlemek veya bazen hiç inşa etmemek."
      }
    ]
  }
];
