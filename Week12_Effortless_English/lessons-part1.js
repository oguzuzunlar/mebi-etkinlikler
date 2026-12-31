window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "SE Foundations & Models",
    title: "Lesson 1: Software Engineering Foundations & Classic Models",
    subtitle: "Why big software fails, how engineers build for change, and how Waterfall, V-Model, and Spiral work",
    slideRange: "Slides 1–12 (Week 12)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hey! Welcome back, my friend! I am so excited for Week 12 because today everything comes together! Last week in Week 11, you learned about AI and machine learning. You already met Git in Week 5, and Linux and containers in Week 9. Today, we learn the process that ties all those tools together: Software Engineering! In the next two weeks, you will meet Databases and SQL in Week 13, and Cybersecurity in Week 14. But today is all about how professionals plan, build, test, and deliver software as a team, over many years.",
        tr: "Selam! Tekrar hoş geldin dostum! 12. hafta için çok heyecanlıyım çünkü bugün her şey bir araya geliyor! Geçen hafta 11. haftada yapay zekâ ve makine öğrenmesini öğrendin. Git ile 5. haftada, Linux ve konteynerlerle 9. haftada zaten tanıştın. Bugün bütün bu araçları birbirine bağlayan süreci öğreniyoruz: Yazılım Mühendisliği! Önümüzdeki iki haftada 13. haftada Veritabanları ve SQL ile, 14. haftada Siber Güvenlik ile tanışacaksın. Ama bugün tamamen profesyonellerin bir ekip olarak yıllar boyunca yazılımı nasıl planladığı, geliştirdiği, test ettiği ve teslim ettiğiyle ilgili."
      },
      {
        en: "Now, why do we even need Software Engineering? Let us look at three famous disasters when software went horribly wrong! First, in 1996, the Ariane 5 rocket had a number too big for a 16-bit integer — an overflow, just like you saw in Week 2! That crashed the guidance software, and the rocket destroyed itself about 37 seconds after launch. They reused old code from Ariane 4 without testing it for the new rocket. Second, in 1999, the Mars Climate Orbiter was lost because one team used metric units and another team used imperial units! Third, in 2012, Knight Capital sent out a faulty software release that made wrong trades, and the firm lost about 440 million dollars in under an hour! Think about that! None of those was just a coding error. Requirements, testing, and release processes failed too!",
        tr: "Peki, Yazılım Mühendisliğine neden ihtiyacımız var? Yazılımın korkunç şekilde ters gittiği üç ünlü felakete bakalım! İlk olarak, 1996'da Ariane 5 roketinde 16 bitlik bir tam sayı için çok büyük bir sayı oluştu — tıpkı 2. haftada gördüğün bir taşma (overflow)! Bu durum yönlendirme yazılımını çökertti ve roket fırlatmadan yaklaşık 37 saniye sonra kendini yok etti. Eski Ariane 4 kodunu yeni roket için test etmeden yeniden kullanmışlardı. İkinci olarak, 1999'da Mars Climate Orbiter kayboldu çünkü bir ekip metrik birimleri, diğer ekip ise İngiliz ölçü birimlerini kullandı! Üçüncü olarak, 2012'de Knight Capital hatalı bir yazılım sürümü yayınladı ve bu sürüm yanlış işlemler yaptı; şirket bir saatten kısa sürede yaklaşık 440 milyon dolar kaybetti! Bir düşün şunu! Bunların hiçbiri yalnızca bir kodlama hatası değildi. Gereksinimler, test ve sürüm yayınlama süreçleri de başarısız olmuştu!"
      },
      {
        en: "So let us step back and ask a simple question: what IS software? Remember, a computer system equals hardware, plus software, plus users. And software is NOT just one program! No, no, no! Software is programs, plus data, plus documentation. Its job is to transform data into useful information. And here is something really important: after you release software, the work does NOT stop! The work continues with maintenance. Why? Because no program can ever be tested for every possible situation, and businesses and users keep changing their requirements all the time.",
        tr: "O hâlde bir adım geri atıp basit bir soru soralım: yazılım NEDİR? Unutma, bir bilgisayar sistemi donanım, yazılım ve kullanıcılardan oluşur. Ve yazılım sadece tek bir program değildir! Hayır, hayır, hayır! Yazılım; programlar, veriler ve dokümantasyondur. Onun görevi veriyi faydalı bilgiye dönüştürmektir. Ve işte çok önemli bir şey: yazılımı yayınladıktan sonra iş durmaz! İş bakımla devam eder. Neden? Çünkü hiçbir program olası her durum için test edilemez ve işletmeler ile kullanıcılar gereksinimlerini sürekli değiştirir."
      },
      {
        en: "Now, what is Software Engineering? The official IEEE definition says it is the application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software. Wow, what a mouthful! Let us make it simple. It means we do NOT guess and rush! We follow a clear, measurable process so we reach four big goals: quality, reliability, maintainability, and scalability. A software engineer is NOT only a programmer. She takes part in ALL phases, from understanding the problem to keeping the product alive. Writing code is only one part of the work. Requirements, design, testing, release, and teamwork matter just as much!",
        tr: "Peki, Yazılım Mühendisliği nedir? Resmî IEEE tanımı, yazılımın geliştirilmesi, işletilmesi ve bakımı için sistematik, disiplinli ve ölçülebilir bir yaklaşımın uygulanması olduğunu söyler. Vay be, ne uzun bir cümle! Bunu basitleştirelim. Yani tahmin yürütüp acele etmiyoruz! Dört büyük hedefe ulaşmak için açık ve ölçülebilir bir süreç izliyoruz: kalite, güvenilirlik, sürdürülebilirlik (bakım yapılabilirlik) ve ölçeklenebilirlik. Bir yazılım mühendisi yalnızca bir programcı değildir. Problemi anlamaktan ürünü ayakta tutmaya kadar TÜM aşamalarda yer alır. Kod yazmak işin yalnızca bir parçasıdır. Gereksinimler, tasarım, test, sürüm çıkarma ve ekip çalışması da en az onun kadar önemlidir!"
      },
      {
        en: "Let us compare simple programming with Software Engineering, because they are very different! In programming, usually one person works alone. In software engineering, a whole team works together. In programming, the size is tens or hundreds of lines of code. In software engineering, it is thousands to millions of lines! The lifetime of a small program might be hours or days, while engineered software lives for years or even decades. For a quick script, the user is just you. For engineered software, there are many users with different needs. The hard part of programming is making it run. The hard part of software engineering is keeping it correct as needs change! And remember: maintenance is usually the largest share of a program's lifetime cost, so we always design for change!",
        tr: "Basit programlamayla Yazılım Mühendisliğini karşılaştıralım, çünkü çok farklılar! Programlamada genellikle tek bir kişi yalnız çalışır. Yazılım mühendisliğinde bütün bir ekip birlikte çalışır. Programlamada boyut onlarca veya yüzlerce satır koddur. Yazılım mühendisliğinde ise binlerce ila milyonlarca satırdır! Küçük bir programın ömrü saatler veya günler olabilirken mühendislikle yapılan yazılım yıllarca hatta on yıllarca yaşar. Hızlı bir betikte kullanıcı sadece sensindir. Mühendislik ürünü yazılımda ise farklı ihtiyaçları olan pek çok kullanıcı vardır. Programlamanın zor kısmı onu çalıştırmaktır. Yazılım mühendisliğinin zor kısmı ise ihtiyaçlar değiştikçe onu doğru çalışır hâlde tutmaktır! Ve unutma: bakım genellikle bir programın yaşam boyu maliyetinin en büyük payıdır, bu yüzden her zaman değişime uygun tasarım yaparız!"
      },
      {
        en: "Everyone talks about software quality, right? But what does quality actually mean? There are five key parts. First, correctness: the software does what the requirements say. Second, reliability: it keeps working, even when things go wrong. Third, maintainability: other engineers can understand it and change it easily. Fourth, security: it resists misuse and attacks — you will dig into that in Week 14. Fifth, performance and usability: it is fast enough, and it is pleasant to use! And please tattoo this idea in your brain: quality is built in during the whole process. You cannot just test quality in at the end!",
        tr: "Herkes yazılım kalitesinden bahsediyor, değil mi? Ama kalite gerçekte ne anlama geliyor? Beş temel parça var. Birincisi, doğruluk: yazılım gereksinimlerin söylediği şeyi yapar. İkincisi, güvenilirlik: işler ters gittiğinde bile çalışmaya devam eder. Üçüncüsü, sürdürülebilirlik: diğer mühendisler onu anlayabilir ve kolayca değiştirebilir. Dördüncüsü, güvenlik: kötüye kullanıma ve saldırılara karşı dirençlidir — bunu 14. haftada derinlemesine inceleyeceksin. Beşincisi, performans ve kullanılabilirlik: yeterince hızlıdır ve kullanımı hoştur! Ve lütfen şu fikri aklına kazı: kalite tüm süreç boyunca inşa edilir. Kaliteyi sadece en sonunda test ederek içine ekleyemezsin!"
      },
      {
        en: "So how do teams organize all this work? They use the Software Development Life Cycle, or SDLC! It has seven clear phases, and every phase answers one key question. First, Planning: what and why? That gives us a project plan. Second, Analysis: what must it do? That gives us requirements. Third, Design: how will it be built? That gives us a design document. Fourth, Implementation: build it! That gives us working code. Fifth, Testing: does it work? That gives us bug reports and fixes. Sixth, Deployment: release it! That gives us a running system. Seventh, Maintenance: keep it alive with updates and fixes! Notice that the SDLC is a cycle, NOT a straight line. Needs change, so the loop keeps going!",
        tr: "Peki ekipler tüm bu işi nasıl düzenliyor? Yazılım Geliştirme Yaşam Döngüsü'nü, yani SDLC'yi kullanıyorlar! Yedi açık aşaması var ve her aşama tek bir temel soruyu yanıtlar. Birincisi, Planlama: ne ve neden? Bu bize bir proje planı verir. İkincisi, Analiz: ne yapması gerekiyor? Bu bize gereksinimleri verir. Üçüncüsü, Tasarım: nasıl inşa edilecek? Bu bize bir tasarım dokümanı verir. Dördüncüsü, Gerçekleştirim (Kodlama): inşa et! Bu bize çalışan kod verir. Beşincisi, Test: çalışıyor mu? Bu bize hata raporları ve düzeltmeler verir. Altıncısı, Dağıtım: yayınla! Bu bize çalışan bir sistem verir. Yedincisi, Bakım: güncellemeler ve düzeltmelerle onu ayakta tut! Dikkat et, SDLC bir döngüdür, düz bir çizgi DEĞİLDİR. İhtiyaçlar değişir, bu yüzden döngü devam eder!"
      },
      {
        en: "Now let us meet the first classic model: the Waterfall Model! Imagine water falling down steps: Requirements, then Design, then Implementation, then Testing, then Maintenance. It is a linear, sequential model, which means each phase finishes completely before the next phase starts. One nice thing is that documentation is a natural by-product of every phase. When does Waterfall work well? It works well when requirements are clear and stable, when the project is small or short, or when safety and regulation demand heavy documentation. Simple, right?",
        tr: "Şimdi ilk klasik modelle tanışalım: Şelale (Waterfall) Modeli! Suyun basamaklardan aşağı aktığını hayal et: önce Gereksinimler, sonra Tasarım, sonra Kodlama, sonra Test, sonra Bakım. Doğrusal ve ardışık bir modeldir; yani her aşama bir sonraki başlamadan önce tamamen biter. Güzel yanlarından biri, dokümantasyonun her aşamanın doğal bir yan ürünü olmasıdır. Şelale modeli ne zaman iyi çalışır? Gereksinimler açık ve sabitse, proje küçük veya kısaysa ya da güvenlik ve düzenlemeler yoğun dokümantasyon gerektiriyorsa iyi çalışır. Basit, değil mi?"
      },
      {
        en: "Wait a second — Waterfall also has BIG problems! Real projects almost always need to go back to an earlier phase. With Waterfall, users see the product ONLY at the very end! Late changes are super expensive, and it is really hard to define every single requirement up front before you even start building. So what happens? After months of hard work, you may deliver exactly what the customer asked for at the start — and suddenly discover it is NOT what they actually need! Ouch! That hurts!",
        tr: "Bir saniye — Şelale modelinin BÜYÜK sorunları da var! Gerçek projelerde neredeyse her zaman önceki bir aşamaya geri dönmek gerekir. Şelale modelinde kullanıcılar ürünü SADECE en sonunda görür! Geç değişiklikler aşırı pahalıdır ve henüz inşa etmeye bile başlamadan önce tüm gereksinimleri baştan tanımlamak gerçekten zordur. Peki sonuçta ne olur? Aylarca süren sıkı çalışmadan sonra müşterinin başta istediği şeyi birebir teslim edersin — ve bir anda bunun aslında ihtiyaçları olan şey OLMADIĞINI keşfedersin! Ahh! Bu acıtır!"
      },
      {
        en: "Because of those challenges, engineers also created two other classic models: the V-Model and the Spiral Model! In the V-Model, the left side is production and the right side is testing. Every design phase has a matching test phase — for example, requirements match directly with the acceptance test! The V-Model suits projects with low uncertainty and clear job descriptions, increases user involvement, and is great for two-phase tendering. And the Spiral Model puts risk analysis right at the centre! Every loop goes: planning, risk analysis, production, and user evaluation. It is iterative, incremental, and prototype-based, so users and managers see running software throughout the whole project!",
        tr: "Bu zorluklar yüzünden mühendisler iki klasik model daha oluşturdu: V-Modeli ve Spiral Model! V-Modelinde sol taraf üretim, sağ taraf testtir. Her tasarım aşamasının eşleşen bir test aşaması vardır — örneğin gereksinimler doğrudan kabul testiyle eşleşir! V-Modeli belirsizliği düşük ve görev tanımları net projelere uygundur, kullanıcı katılımını artırır ve iki aşamalı ihaleler için harikadır. Spiral Model ise risk analizini tam merkeze koyar! Her döngü şöyle ilerler: planlama, risk analizi, üretim ve kullanıcı değerlendirmesi. Yinelemeli, artımlı ve prototip tabanlıdır; böylece kullanıcılar ve yöneticiler tüm proje boyunca çalışan yazılım görürler!"
      }
    ],
    vocab: [
      {
        phrase: "transform data into information",
        simpleEn: "take raw facts and turn them into something useful that people can understand",
        examples: [
          "Our weather app transforms raw sensor data into clear forecast information.",
          "Every useful piece of software exists to transform data into information."
        ],
        tr: "veriyi bilgiye dönüştürmek"
      },
      {
        phrase: "design for change",
        simpleEn: "build software in a flexible way because you know user needs will change later",
        examples: [
          "Because maintenance costs the most, smart engineers always design for change.",
          "If we design for change today, adding a new feature next year will be easy."
        ],
        tr: "değişime uygun tasarım yapmak"
      },
      {
        phrase: "built in during the whole process",
        simpleEn: "created step by step from the beginning, not added at the very end",
        examples: [
          "Software quality must be built in during the whole process, not tested in later.",
          "Security should be built in during the whole process so attackers find no weak spots."
        ],
        tr: "tüm süreç boyunca inşa edilmek / içine işlenmek"
      },
      {
        phrase: "up front",
        simpleEn: "at the very beginning, before the main work starts",
        examples: [
          "In real projects, it is hard to define every requirement up front.",
          "The client agreed to share all safety rules up front before design began."
        ],
        tr: "baştan / önceden"
      },
      {
        phrase: "a natural by-product",
        simpleEn: "something extra that is created automatically as part of doing the main job",
        examples: [
          "In the Waterfall model, documentation is a natural by-product of every phase.",
          "Good teamwork habits are often a natural by-product of clear daily communication."
        ],
        tr: "doğal bir yan ürün"
      },
      {
        phrase: "largest share of the cost",
        simpleEn: "the biggest part of all the money and time spent on a project",
        examples: [
          "Maintenance is usually the largest share of a program's lifetime cost.",
          "Fixing bugs after launch took the largest share of our budget last year."
        ],
        tr: "maliyetin en büyük payı"
      },
      {
        phrase: "keep the product alive",
        simpleEn: "continue updating, fixing, and supporting software after it is released",
        examples: [
          "Software engineers do not just code; they also keep the product alive for years.",
          "Regular updates and quick bug fixes help keep the product alive for happy users."
        ],
        tr: "ürünü ayakta / canlı tutmak"
      },
      {
        phrase: "matching test phase",
        simpleEn: "a test step that checks the exact result of a specific design step",
        examples: [
          "In the V-Model, every design phase has a matching test phase on the right side.",
          "Requirements pair directly with acceptance tests as their matching test phase."
        ],
        tr: "eşleşen test aşaması"
      }
    ],
    miniStory: {
      intro: "Let us listen to a fun, crazy story about Onur, a young engineer who learns why classic models and careful engineering matter!",
      introTr: "Genç bir mühendis olan Onur'un klasik modellerin ve dikkatli mühendisliğin neden önemli olduğunu öğrendiği eğlenceli ve çılgın bir hikâye dinleyelim!",
      beats: [
        {
          type: "statement",
          en: "Onur was a brand-new software engineer who got a huge job: building a rocket launch app for a tiny space club.",
          tr: "Onur, küçük bir uzay kulübü için roket fırlatma uygulaması yapma gibi dev bir iş alan yepyeni bir yazılım mühendisiydi."
        },
        {
          type: "qa",
          q: "Did Onur build a baking app for a pizza shop?",
          qTr: "Onur bir pizzacı için fırın uygulaması mı yaptı?",
          a: "No! Not a pizza shop! He built a rocket launch app for a tiny space club.",
          aTr: "Hayır! Pizzacı değil! Küçük bir uzay kulübü için roket fırlatma uygulaması yaptı."
        },
        {
          type: "statement",
          en: "Onur wanted to finish fast, so he reused old code from a toy drone without testing it for the big rocket.",
          tr: "Onur hızlı bitirmek istedi, bu yüzden oyuncak bir drondan kalma eski kodu büyük roket için test etmeden yeniden kullandı."
        },
        {
          type: "qa",
          q: "Did Onur test the old drone code carefully before using it?",
          qTr: "Onur eski dron kodunu kullanmadan önce dikkatlice test etti mi?",
          a: "No! He didn't test it at all! Just like Ariane 5, reusing untested code is super risky!",
          aTr: "Hayır! Hiç test etmedi! Tıpkı Ariane 5 gibi, test edilmemiş kodu yeniden kullanmak aşırı risklidir!"
        },
        {
          type: "statement",
          en: "On launch day, a 16-bit integer overflow crashed his rocket app after 37 seconds, and the cardboard rocket landed in a swimming pool!",
          tr: "Fırlatma gününde 16 bitlik bir tam sayı taşması 37 saniye sonra roket uygulamasını çökertti ve karton roket bir yüzme havuzuna düştü!"
        },
        {
          type: "qa",
          q: "Did the rocket land safely on Mars?",
          qTr: "Roket Mars'a güvenle indi mi?",
          a: "No, haha! It crashed after 37 seconds and splashed straight into a swimming pool!",
          aTr: "Hayır, haha! 37 saniye sonra çöktü ve doğrudan bir yüzme havuzunun içine çakıldı!"
        },
        {
          type: "statement",
          en: "The club president was upset because he had used metric units, while Onur's cousin had secretly typed imperial units!",
          tr: "Kulüp başkanı üzgündü çünkü o metrik birimleri kullanmıştı, Onur'un kuzeni ise gizlice İngiliz ölçü birimlerini girmişti!"
        },
        {
          type: "qa",
          q: "Did everyone use the exact same measurement units?",
          qTr: "Herkes birebir aynı ölçü birimlerini mi kullandı?",
          a: "No! One used metric and one used imperial — just like the Mars Climate Orbiter mistake!",
          aTr: "Hayır! Biri metrik, biri İngiliz birimi kullandı — tıpkı Mars Climate Orbiter hatası gibi!"
        },
        {
          type: "statement",
          en: "Onur realized he needed a real Software Development Life Cycle, not just rushing to write code alone in his bedroom.",
          tr: "Onur, odasında tek başına aceleyle kod yazmak yerine gerçek bir Yazılım Geliştirme Yaşam Döngüsü'ne ihtiyacı olduğunu fark etti."
        },
        {
          type: "qa",
          q: "Was writing code alone the only thing Onur needed?",
          qTr: "Onur'un ihtiyacı olan tek şey tek başına kod yazmak mıydı?",
          a: "No! He needed planning, analysis, design, testing, deployment, and maintenance with a real team!",
          aTr: "Hayır! Gerçek bir ekiple planlama, analiz, tasarım, test, dağıtım ve bakıma ihtiyacı vardı!"
        },
        {
          type: "statement",
          en: "First he tried Waterfall, where users saw the app only at the end, and the president shouted, 'Wait — I needed a boat tracker, not a rocket app!'",
          tr: "Önce kullanıcıların uygulamayı sadece en sonunda gördüğü Şelale modelini denedi ve başkan bağırdı: 'Dur — benim roket uygulamasına değil, tekne takipçisine ihtiyacım vardı!'"
        },
        {
          type: "qa",
          q: "Did Waterfall let the president see the product early?",
          qTr: "Şelale modeli başkanın ürünü erkenden görmesini sağladı mı?",
          a: "No! In Waterfall, users see the product only at the end, so wrong requirements are found way too late!",
          aTr: "Hayır! Şelale modelinde kullanıcılar ürünü sadece en sonunda görür, bu yüzden yanlış gereksinimler çok geç fark edilir!"
        },
        {
          type: "statement",
          en: "Next Onur studied the V-Model to match every design phase with a test phase, and finally switched to the Spiral Model to analyze risks in every loop.",
          tr: "Sonra Onur her tasarım aşamasını bir test aşamasıyla eşleştirmek için V-Modelini inceledi ve sonunda her döngüde riskleri analiz etmek için Spiral Modele geçti."
        },
        {
          type: "qa",
          q: "What sits right at the centre of the Spiral Model?",
          qTr: "Spiral Modelin tam merkezinde ne yer alır?",
          a: "Risk analysis! Every loop includes planning, risk analysis, production, and user evaluation!",
          aTr: "Risk analizi! Her döngü planlama, risk analizi, üretim ve kullanıcı değerlendirmesini içerir!"
        },
        {
          type: "statement",
          en: "With real prototypes and feedback in every loop, Onur finally launched a safe, reliable app — and stayed out of the swimming pool forever!",
          tr: "Her döngüdeki gerçek prototipler ve geri bildirimler sayesinde Onur sonunda güvenli ve güvenilir bir uygulama yayınladı — ve yüzme havuzundan sonsuza dek uzak durdu!"
        }
      ]
    },
    pov: {
      intro: "Listen to the same short story in three different tenses! Notice how the highlighted verbs change to train your ear naturally.",
      introTr: "Aynı kısa hikâyeyi üç farklı zamanda dinle! Kulağını doğal olarak eğitmek için vurgulanan fiillerin nasıl değiştiğine dikkat et.",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last month, Onur [[reused]] old code without testing it for his new rocket app.",
              tr: "Geçen ay Onur, yeni roket uygulaması için eski kodu test etmeden yeniden kullandı."
            },
            {
              en: "A tiny 16-bit overflow [[crashed]] the system just 37 seconds after launch.",
              tr: "Küçük bir 16 bit taşma, fırlatmadan sadece 37 saniye sonra sistemi çökertti."
            },
            {
              en: "He [[realized]] that quality must be built in from the very beginning.",
              tr: "Kalitenin en baştan itibaren inşa edilmesi gerektiğini fark etti."
            },
            {
              en: "When he [[tried]] the Waterfall model, the client only [[saw]] the result at the end.",
              tr: "Şelale modelini denediğinde, müşteri sonucu yalnızca en sonunda gördü."
            },
            {
              en: "So he [[moved]] to the Spiral model and [[checked]] risks in every single loop.",
              tr: "Bu yüzden Spiral modele geçti ve her tek döngüde riskleri kontrol etti."
            },
            {
              en: "In the end, his team [[delivered]] reliable software that actually [[worked]].",
              tr: "Sonunda ekibi, gerçekten çalışan güvenilir bir yazılım teslim etti."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Every day, Onur [[writes]] careful software instead of reusing untested code.",
              tr: "Her gün Onur, test edilmemiş kodu yeniden kullanmak yerine dikkatli yazılım yazar."
            },
            {
              en: "He [[checks]] data sizes and measurement units so nasty crashes never happen.",
              tr: "Kötü çökmeler asla olmasın diye veri boyutlarını ve ölçü birimlerini kontrol eder."
            },
            {
              en: "He [[remembers]] that quality [[lives]] inside every phase of the SDLC.",
              tr: "Kalitenin SDLC'nin her aşamasının içinde yaşadığını hatırlar."
            },
            {
              en: "When requirements are clear and stable, his team [[uses]] Waterfall or the V-Model.",
              tr: "Gereksinimler açık ve sabit olduğunda ekibi Şelale veya V-Modelini kullanır."
            },
            {
              en: "When risk is high, they [[follow]] the Spiral model and [[build]] prototypes first.",
              tr: "Risk yüksek olduğunda Spiral modeli izler ve önce prototipler oluştururlar."
            },
            {
              en: "Right now, his team [[designs]] for change so the product [[stays]] alive for years.",
              tr: "Şu anda ekibi, ürün yıllarca ayakta kalsın diye değişime uygun tasarım yapıyor."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next semester, Onur [[will join]] a real engineering team to build a campus app.",
              tr: "Gelecek dönem Onur, bir kampüs uygulaması yapmak için gerçek bir mühendislik ekibine katılacak."
            },
            {
              en: "He [[will never reuse]] old code without testing it for the new environment.",
              tr: "Eski kodu yeni ortam için test etmeden asla yeniden kullanmayacak."
            },
            {
              en: "His team [[will follow]] every SDLC phase from planning all the way to maintenance.",
              tr: "Ekibi, planlamadan bakıma kadar her SDLC aşamasını izleyecek."
            },
            {
              en: "They [[will match]] every design step with a clear test phase on the right side of the V-Model.",
              tr: "V-Modelinin sağ tarafında her tasarım adımını net bir test aşamasıyla eşleştirecekler."
            },
            {
              en: "During risky loops, they [[will run]] risk analysis and [[show]] working prototypes early.",
              tr: "Riskli döngülerde risk analizi yapacaklar ve çalışan prototipleri erkenden gösterecekler."
            },
            {
              en: "Because they design for change, future updates [[will be]] fast, safe, and affordable.",
              tr: "Değişime uygun tasarladıkları için gelecekteki güncellemeler hızlı, güvenli ve uygun maliyetli olacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "According to the Ariane 5, Mars Climate Orbiter, and Knight Capital examples, why do major software disasters happen?",
        qTr: "Ariane 5, Mars Climate Orbiter ve Knight Capital örneklerine göre büyük yazılım felaketleri neden gerçekleşir?",
        a: "They are not just coding errors. Requirements, testing, unit consistency, and release processes fail too — which is why we need disciplined software engineering.",
        aTr: "Bunlar yalnızca kodlama hataları değildir. Gereksinimler, testler, birim tutarlılığı ve sürüm yayınlama süreçleri de başarısız olur — bu yüzden disiplinli yazılım mühendisliğine ihtiyacımız vardır."
      },
      {
        q: "Why can the Waterfall model be risky on real-world projects?",
        qTr: "Şelale (Waterfall) modeli gerçek dünya projelerinde neden riskli olabilir?",
        a: "Because users see the product only at the very end, so wrong requirements are discovered too late, and late changes are very expensive.",
        aTr: "Çünkü kullanıcılar ürünü yalnızca en sonunda görürler; bu yüzden yanlış gereksinimler çok geç fark edilir ve geç değişiklikler çok pahalıya mal olur."
      },
      {
        q: "How do the V-Model and the Spiral Model differ in their main focus?",
        qTr: "V-Modeli ile Spiral Model temel odakları açısından nasıl farklılık gösterir?",
        a: "The V-Model pairs every design phase on the left with a matching test phase on the right (good for low uncertainty), while the Spiral Model puts risk analysis at the centre and repeats iterative, prototype-based loops.",
        aTr: "V-Modeli sol taraftaki her tasarım aşamasını sağ tarafta eşleşen bir test aşamasıyla eşleştirir (düşük belirsizlik için uygundur), Spiral Model ise risk analizini merkeze koyar ve yinelemeli, prototip tabanlı döngüleri tekrarlar."
      }
    ]
  },
  {
    id: 2,
    shortTitle: "Agile, Scrum & Kanban",
    title: "Lesson 2: Agile, Scrum, Kanban & User Stories",
    subtitle: "Why teams work in short cycles, how Scrum and Kanban run daily work, and how to write value-focused user stories",
    slideRange: "Slides 13–20 (Week 12)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome to Lesson 2! You just saw why a huge, rigid plan like Waterfall can go terribly wrong. Now let us ask: WHY Agile? Think about real customers for a second. Customers rarely know exactly what they want until they see something running! On top of that, requirements, markets, and technology keep changing while you are building! So a long, fixed plan goes stale really fast. The big idea of Agile is super simple: deliver small working pieces often, collect real feedback, and adapt! Agile is a family of approaches built on short cycles, frequent feedback, and responding to change. And today we will meet its two most popular frameworks: Scrum and Kanban!",
        tr: "2. derse hoş geldin! Şelale gibi dev ve katı bir planın neden korkunç şekilde ters gidebileceğini az önce gördün. Şimdi soralım: NEDEN Agile (Çevik)? Bir saniye gerçek müşterileri düşün. Müşteriler, çalışan bir şey görene kadar tam olarak ne istediklerini nadiren bilirler! Bunun üzerine bir de sen inşa ederken gereksinimler, pazarlar ve teknoloji sürekli değişir! Bu yüzden uzun ve sabit bir plan çok çabuk bayatlar. Agile'ın büyük fikri çok basit: küçük çalışan parçaları sık sık teslim et, gerçek geri bildirim topla ve uyum sağla! Agile; kısa döngüler, sık geri bildirim ve değişime yanıt verme üzerine kurulu bir yaklaşımlar ailesidir. Ve bugün onun en popüler iki çerçevesiyle tanışacağız: Scrum ve Kanban!"
      },
      {
        en: "In 2001, a group of software engineers wrote the famous Agile Manifesto! It has four powerful values. First, we value individuals and interactions over processes and tools. Second, working software over comprehensive documentation. Third, customer collaboration over contract negotiation. Fourth, responding to change over following a plan! Now, stop and listen carefully — people get this wrong all the time! The items on the right STILL matter! The items on the left just matter MORE. Agile does NOT mean zero planning, and it does NOT mean zero documentation!",
        tr: "2001 yılında bir grup yazılım mühendisi ünlü Agile Manifestosu'nu yazdı! Dört güçlü değeri var. Birincisi, süreçler ve araçlardan çok bireylere ve etkileşimlere değer veririz. İkincisi, kapsamlı dokümantasyondan çok çalışan yazılıma. Üçüncüsü, sözleşme pazarlıklarından çok müşteri iş birliğine. Dördüncüsü, bir plana bağlı kalmaktan çok değişime yanıt vermeye! Şimdi dur ve dikkatlice dinle — insanlar bunu hep yanlış anlar! Sağdaki maddeler HÂLÂ önemlidir! Soldaki maddeler sadece DAHA önemlidir. Agile sıfır planlama demek DEĞİLDİR ve sıfır dokümantasyon demek de DEĞİLDİR!"
      },
      {
        en: "So how does Agile look in practice? Think about building a house! You do NOT build the entire mansion behind a wall and show it to the family only at the end. No! Instead, you build a small, livable version first, let people use it, and then grow it! Here are two words you must know for the exam: iterative and incremental. Iterative means repeat and refine — each round improves what already exists. Incremental means grow piece by piece — each round adds a new working part! Every single cycle ends with working software and real feedback, and that is how teams catch problems while they are still small!",
        tr: "Peki Agile pratikte nasıl görünür? Bir ev inşa etmeyi düşün! Tüm malikâneyi bir duvarın arkasında inşa edip aileye sadece en sonunda göstermezsin. Hayır! Bunun yerine önce küçük, yaşanabilir bir sürüm inşa edersin, insanların onu kullanmasına izin verirsin ve sonra büyütürsün! Sınav için bilmen gereken iki kelime var: yinelemeli (iterative) ve artımlı (incremental). Yinelemeli, tekrarla ve iyileştir demektir — her tur zaten var olanı geliştirir. Artımlı, parça parça büyü demektir — her tur yeni bir çalışan parça ekler! Her bir döngü çalışan yazılımla ve gerçek geri bildirimle biter ve ekipler sorunları hâlâ küçükken işte böyle yakalar!"
      },
      {
        en: "Now let us jump into Scrum! Scrum works in a super clear cycle. Everything starts with the Product Backlog — that is a prioritised wish list of features. Next comes Sprint Planning, where the team picks items for the upcoming Sprint. What is a Sprint? A Sprint is a short, fixed-length iteration — typically 1 to 4 weeks — in which a specific set of features is built and delivered! During the Sprint, the team builds, tests, and holds a short daily stand-up. At the end, there is a Sprint Review to show the working increment, and a Retrospective to improve the process. Then the cycle repeats!",
        tr: "Şimdi Scrum'a atlayalım! Scrum çok net bir döngü hâlinde çalışır. Her şey Ürün İş Listesi (Product Backlog) ile başlar — bu, özelliklerin önceliklendirilmiş bir istek listesidir. Sonra ekibin yaklaşan Sprint için maddeler seçtiği Sprint Planlaması gelir. Sprint nedir? Sprint, belirli bir dizi özelliğin inşa edilip teslim edildiği kısa, sabit uzunlukta bir yinelemedir — genellikle 1 ila 4 hafta! Sprint sırasında ekip inşa eder, test eder ve kısa bir günlük ayaküstü toplantısı yapar. Sonunda çalışan artımı göstermek için bir Sprint İncelemesi ve süreci iyileştirmek için bir Retrospektif yapılır. Sonra döngü tekrarlanır!"
      },
      {
        en: "In Scrum, there are exactly three roles. First, the Product Owner: this person decides WHAT to build and in which order. Second, the Scrum Master: this person helps the team follow the process and removes obstacles blocking their way. Third, the Developers: they design, build, and test the product together! Remember, these three roles work as one team.",
        tr: "Scrum'da tam olarak üç rol vardır. Birincisi, Ürün Sahibi (Product Owner): bu kişi NE inşa edileceğine ve hangi sırayla yapılacağına karar verir. İkincisi, Scrum Master: bu kişi ekibin süreci takip etmesine yardımcı olur ve yollarına çıkan engelleri kaldırır. Üçüncüsü, Geliştiriciler (Developers): ürünü birlikte tasarlar, inşa eder ve test ederler! Unutma, bu üç rol tek bir ekip olarak çalışır."
      },
      {
        en: "And Scrum has four key events! First, Sprint Planning, where the team chooses the Sprint goal and the backlog items. Second, the Daily Scrum: a super quick 15-minute team sync every day so everyone stays aligned! Third, the Sprint Review, where the team shows the working result to stakeholders and gets feedback. Fourth, the Retrospective, where the team looks inside and asks: how can we work better next time? Notice how clean that is: 3 roles, 4 events, 1-to-4-week sprints!",
        tr: "Ve Scrum'ın dört temel etkinliği vardır! Birincisi, Sprint Planlaması; ekip burada Sprint hedefini ve iş listesi maddelerini seçer. İkincisi, Günlük Scrum (Daily Scrum): herkesin uyumlu kalması için her gün yapılan 15 dakikalık süper hızlı ekip senkronizasyonu! Üçüncüsü, Sprint İncelemesi (Sprint Review); ekip çalışan sonucu paydaşlara gösterir ve geri bildirim alır. Dördüncüsü, Retrospektif; ekip kendi içine bakar ve sorar: bir dahaki sefere nasıl daha iyi çalışabiliriz? Ne kadar temiz olduğuna dikkat et: 3 rol, 4 etkinlik, 1 ila 4 haftalık sprintler!"
      },
      {
        en: "What about Kanban? Kanban is all about visualising the work! Picture a simple board with three columns: To Do, Doing, and Done. Cards like Search page, Dark mode, or Export to PDF sit in To Do. The team pulls the next task into Doing when there is capacity. But here is the magic rule: the Doing column has a Work-in-Progress limit — a WIP limit — for example, limit 2! Why? Because you must FINISH things before starting new ones! Remember this classic contrast: Scrum uses time-boxed sprints, while Kanban uses continuous flow!",
        tr: "Peki ya Kanban? Kanban tamamen işi görselleştirmekle ilgilidir! Üç sütunlu basit bir pano hayal et: Yapılacak (To Do), Yapılıyor (Doing) ve Bitti (Done). Arama sayfası, Karanlık mod veya PDF'e aktar gibi kartlar Yapılacak sütununda durur. Ekip kapasite olduğunda bir sonraki görevi Yapılıyor sütununa çeker. Ama işte sihirli kural: Yapılıyor sütununun bir Devam Eden İş limiti — yani WIP limiti — vardır, örneğin limit 2! Neden? Çünkü yeni işlere başlamadan önce eldekileri BİTİRMELİSİN! Bu klasik karşılaştırmayı unutma: Scrum zaman kutulu sprintler kullanırken Kanban sürekli akış kullanır!"
      },
      {
        en: "Did you know Kanban comes from the exact same roots as Lean Thinking? Yes! Toyota's lean manufacturing! Lean thinking has four big ideas. First, eliminate waste — things like unused features, waiting, rework, and pointless meetings! Second, build quality in instead of inspecting it at the end. Third, get fast feedback and decide late: delay big commitments until real data exists. And Lean asks one sharp question for every single step: does this create value for the user? If the answer is no, cut it!",
        tr: "Kanban'ın Yalın Düşünce (Lean Thinking) ile birebir aynı köklerden geldiğini biliyor muydun? Evet! Toyota'nın yalın üretiminden! Yalın düşüncenin dört büyük fikri var. Birincisi, israfı ortadan kaldır — kullanılmayan özellikler, bekleme, yeniden iş yapma ve anlamsız toplantılar gibi! İkincisi, kaliteyi en sonunda denetlemek yerine içine inşa et. Üçüncüsü, hızlı geri bildirim al ve geç karar ver: gerçek veri oluşana kadar büyük taahhütleri ertele. Ve Yalın düşünce her adım için tek bir keskin soru sorar: bu kullanıcı için değer yaratıyor mu? Cevap hayırsa, kes at!"
      },
      {
        en: "Finally, how do Agile teams write requirements without writing a boring 300-page document? They use User Stories — requirements in plain language! Look at this golden template: As a [type of user], I want [a goal], so that [a benefit]. Let us try the slide example: As a student, I want to reset my password by e-mail, so that I can log in again if I forget it! Every user story also gets acceptance criteria — that tells us how we know it is done. For example: after clicking Forgot password and entering my e-mail, I receive a reset link. All those stories go into the Product Backlog and are ordered by value!",
        tr: "Son olarak, Agile ekipleri sıkıcı 300 sayfalık bir doküman yazmadan gereksinimleri nasıl yazar? Kullanıcı Hikâyeleri (User Stories) kullanırlar — sade dilde gereksinimler! Şu altın şablona bak: Bir [kullanıcı türü] olarak, [bir hedef] istiyorum, böylece [bir fayda] elde edebilirim. Slayt örneğini deneyelim: Bir öğrenci olarak, şifremi e-posta ile sıfırlamak istiyorum, böylece unutursam tekrar giriş yapabilirim! Her kullanıcı hikâyesi ayrıca kabul kriterleri alır — bu bize işin bittiğini nasıl anlayacağımızı söyler. Örneğin: Şifremi unuttum bağlantısına tıklayıp e-postamı girdikten sonra bir sıfırlama bağlantısı alırım. Tüm bu hikâyeler Ürün İş Listesi'ne gider ve değere göre sıralanır!"
      },
      {
        en: "So take a step back and feel how smart this whole Agile system is! Short cycles stop you from building the wrong thing for months. Scrum gives you clear rhythm with roles, events, and 1-to-4-week sprints. Kanban keeps work visible and stops multitasking overload with WIP limits. Lean strips away waste so every step brings real user value. And user stories keep requirements clear, human, and focused on the person using your software!",
        tr: "O hâlde bir adım geri çekil ve tüm bu Agile sisteminin ne kadar akıllı olduğunu hisset! Kısa döngüler aylarca yanlış şeyi inşa etmeni engeller. Scrum roller, etkinlikler ve 1 ila 4 haftalık sprintlerle net bir ritim sağlar. Kanban işi görünür tutar ve WIP limitleriyle aşırı çoklu görev yükünü durdurur. Yalın düşünce her adımın gerçek kullanıcı değeri getirmesi için israfı temizler. Ve kullanıcı hikâyeleri gereksinimleri net, insani ve yazılımı kullanan kişiye odaklı tutar!"
      }
    ],
    vocab: [
      {
        phrase: "goes stale",
        simpleEn: "becomes old, outdated, and no longer useful",
        examples: [
          "When requirements change every month, a long fixed plan goes stale very fast.",
          "Our backlog goes stale if we never review or reorder the user stories."
        ],
        tr: "bayatlamak / güncelliğini yitirmek"
      },
      {
        phrase: "responding to change",
        simpleEn: "adjusting your plan quickly when new needs or feedback appear",
        examples: [
          "The Agile Manifesto values responding to change over following a rigid plan.",
          "Responding to change helped the team save the app when market rules shifted."
        ],
        tr: "değişime yanıt vermek"
      },
      {
        phrase: "working increment",
        simpleEn: "a new, finished, usable piece of software added at the end of a sprint",
        examples: [
          "At the end of every sprint, we show a working increment to the stakeholders.",
          "Even a small working increment gives better feedback than fifty slides of plans."
        ],
        tr: "çalışan artım / kullanılabilir parça"
      },
      {
        phrase: "removes obstacles",
        simpleEn: "solves problems that are slowing down or blocking the team",
        examples: [
          "The Scrum Master helps the team follow the process and removes obstacles.",
          "A good leader quickly removes obstacles like missing access or unclear goals."
        ],
        tr: "engelleri kaldırmak"
      },
      {
        phrase: "time-boxed sprints",
        simpleEn: "work cycles that have a strict, fixed start and end date",
        examples: [
          "Scrum uses time-boxed sprints that usually last between one and four weeks.",
          "Because we work in time-boxed sprints, we choose only the highest-value stories."
        ],
        tr: "zaman kutulu / sabit süreli sprintler"
      },
      {
        phrase: "work-in-progress limit",
        simpleEn: "a rule capping how many tasks can be active at the same time",
        examples: [
          "Setting a work-in-progress limit of two keeps the Doing column clean and focused.",
          "A work-in-progress limit encourages teammates to finish tasks before starting new ones."
        ],
        tr: "devam eden iş (WIP) limiti"
      },
      {
        phrase: "eliminate waste",
        simpleEn: "remove any work, waiting, or meetings that add no value for the user",
        examples: [
          "Lean thinking teaches us to eliminate waste such as rework and pointless meetings.",
          "We deleted three unused features to eliminate waste from our codebase."
        ],
        tr: "israfı ortadan kaldırmak"
      },
      {
        phrase: "acceptance criteria",
        simpleEn: "clear conditions that prove a user story is completely finished",
        examples: [
          "Every user story needs acceptance criteria so developers know exactly when it is done.",
          "One acceptance criterion is that the student receives a password reset link by e-mail."
        ],
        tr: "kabul kriterleri"
      }
    ],
    miniStory: {
      intro: "Meet Pinar! She runs a student café app team and discovers why Agile, Scrum, Kanban, and user stories save the day!",
      introTr: "Pınar ile tanış! Bir öğrenci kafe uygulaması ekibini yönetiyor ve Agile, Scrum, Kanban ile kullanıcı hikâyelerinin günü neden kurtardığını keşfediyor!",
      beats: [
        {
          type: "statement",
          en: "Pinar wanted to build a campus coffee-ordering app, so she spent six months writing a giant fixed plan before coding a single line.",
          tr: "Pınar bir kampüs kahve sipariş uygulaması yapmak istedi, bu yüzden tek satır kod yazmadan önce altı ay boyunca dev bir sabit plan yazdı."
        },
        {
          type: "qa",
          q: "Did Pinar deliver a small working version in the first month?",
          qTr: "Pınar ilk ayda küçük ve çalışan bir sürüm teslim etti mi?",
          a: "No! She spent six whole months writing a fixed plan, and by then the plan went stale!",
          aTr: "Hayır! Tam altı ay sabit plan yazarak geçirdi ve o zamana kadar plan bayatlamıştı!"
        },
        {
          type: "statement",
          en: "Students changed their habits and wanted iced matcha and QR pickup, which were nowhere in Pinar's old contract.",
          tr: "Öğrenciler alışkanlıklarını değiştirdi ve soğuk matcha ile QR teslim alma istedi; bunların hiçbiri Pınar'ın eski sözleşmesinde yoktu."
        },
        {
          type: "qa",
          q: "According to the Agile Manifesto, what matters more than contract negotiation?",
          qTr: "Agile Manifestosu'na göre sözleşme pazarlığından daha önemli olan nedir?",
          a: "Customer collaboration! And responding to change matters more than following a fixed plan!",
          aTr: "Müşteri iş birliği! Ve değişime yanıt vermek sabit bir plana bağlı kalmaktan daha önemlidir!"
        },
        {
          type: "statement",
          en: "So Pinar switched to Scrum! She became the Product Owner, deciding what to build and in which order inside the Product Backlog.",
          tr: "Bu yüzden Pınar Scrum'a geçti! Ürün Sahibi (Product Owner) oldu ve Ürün İş Listesi'nde neyin hangi sırayla yapılacağına karar verdi."
        },
        {
          type: "qa",
          q: "Who removes obstacles and helps the team follow Scrum?",
          qTr: "Engelleri kim kaldırır ve ekibin Scrum'ı takip etmesine kim yardım eder?",
          a: "The Scrum Master! Meanwhile, the Developers design, build, and test the app!",
          aTr: "Scrum Master! Bu sırada Geliştiriciler de uygulamayı tasarlar, inşa eder ve test eder!"
        },
        {
          type: "statement",
          en: "Her team ran 2-week sprints and met every morning for a super quick 15-minute Daily Scrum to sync up.",
          tr: "Ekibi 2 haftalık sprintler çalıştırdı ve uyum sağlamak için her sabah 15 dakikalık süper hızlı bir Günlük Scrum'da buluştu."
        },
        {
          type: "qa",
          q: "Did their Daily Scrum last three boring hours?",
          qTr: "Günlük Scrum'ları sıkıcı üç saat mi sürdü?",
          a: "No way! It was only 15 minutes — Lean thinking hates pointless meetings!",
          aTr: "Asla! Sadece 15 dakikaydı — Yalın düşünce anlamsız toplantılardan nefret eder!"
        },
        {
          type: "statement",
          en: "One teammate started five features at the same time and finished zero, so Pinar put up a Kanban board with a WIP limit of 2!",
          tr: "Bir ekip arkadaşı aynı anda beş özelliğe başlayıp sıfırını bitirdi, bu yüzden Pınar WIP limiti 2 olan bir Kanban panosu kurdu!"
        },
        {
          type: "qa",
          q: "Why did Pinar set a WIP limit of 2 in the Doing column?",
          qTr: "Pınar Yapılıyor sütununa neden 2'lik bir WIP limiti koydu?",
          a: "So the team finishes current tasks before starting new ones — continuous flow, no chaos!",
          aTr: "Ekip yeni görevlere başlamadan önce mevcut işleri bitirsin diye — sürekli akış, sıfır kaos!"
        },
        {
          type: "statement",
          en: "Next, Pinar rewrote her huge requirements as plain user stories, like: 'As a student, I want to reorder my latte in one tap, so that I catch my bus.'",
          tr: "Sonra Pınar dev gereksinimlerini sade kullanıcı hikâyelerine çevirdi: 'Bir öğrenci olarak, lattemi tek dokunuşla tekrar sipariş etmek istiyorum, böylece otobüsüme yetişebilirim.'"
        },
        {
          type: "qa",
          q: "What tells the team exactly when a user story is done?",
          qTr: "Ekibe bir kullanıcı hikâyesinin tam olarak ne zaman bittiğini ne söyler?",
          a: "Its acceptance criteria! Clear checks everyone agrees on before building!",
          aTr: "Kabul kriterleri! İnşa etmeye başlamadan önce herkesin üzerinde anlaştığı net kontroller!"
        },
        {
          type: "statement",
          en: "At the Sprint Review, students actually tapped the live app and smiled — then during the Retrospective, the team improved how they worked.",
          tr: "Sprint İncelemesi'nde öğrenciler canlı uygulamaya gerçekten dokunup gülümsediler — ardından Retrospektif sırasında ekip çalışma şeklini geliştirdi."
        },
        {
          type: "qa",
          q: "Which Lean question did Pinar ask before adding a sparkling animation nobody requested?",
          qTr: "Pınar, kimsenin istemediği ışıltılı bir animasyonu eklemeden önce hangi Yalın soruyu sordu?",
          a: "Does this create value for the user? No? Then eliminate the waste!",
          aTr: "Bu kullanıcı için değer yaratıyor mu? Hayır mı? O zaman israfı ortadan kaldır!"
        },
        {
          type: "statement",
          en: "Week by week, Pinar's team shipped iterative, incremental updates — and the campus café line vanished forever!",
          tr: "Haftadan haftaya Pınar'ın ekibi yinelemeli ve artımlı güncellemeler yayınladı — ve kampüs kafe kuyruğu sonsuza dek kayboldu!"
        }
      ]
    },
    pov: {
      intro: "Hear Pinar's Agile transformation in Past, Present, and Future tenses. Focus on the verb patterns inside the double brackets!",
      introTr: "Pınar'ın Agile dönüşümünü Geçmiş, Geniş/Şimdiki ve Gelecek zamanlarda dinle. Çift köşeli parantez içindeki fiil kalıplarına odaklan!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last year, Pinar [[wrote]] a huge fixed plan that quickly [[went]] stale.",
              tr: "Geçen yıl Pınar, hızla bayatlayan dev bir sabit plan yazdı."
            },
            {
              en: "When students [[asked]] for new features, she [[switched]] to Agile short cycles.",
              tr: "Öğrenciler yeni özellikler istediğinde, kısa Agile döngülerine geçti."
            },
            {
              en: "Her team [[held]] a 15-minute Daily Scrum every morning during their 2-week sprints.",
              tr: "Ekibi 2 haftalık sprintler boyunca her sabah 15 dakikalık Günlük Scrum yaptı."
            },
            {
              en: "They [[added]] a WIP limit of 2 on their Kanban board to stop multitasking.",
              tr: "Çoklu görevi durdurmak için Kanban panolarına 2'lik bir WIP limiti eklediler."
            },
            {
              en: "Pinar [[turned]] confusing requests into clear user stories with acceptance criteria.",
              tr: "Pınar karmaşık talepleri kabul kriterleri olan net kullanıcı hikâyelerine çevirdi."
            },
            {
              en: "At the end of every sprint, they [[showed]] a working increment and [[improved]] their habits.",
              tr: "Her sprintin sonunda çalışan bir artım gösterdiler ve alışkanlıklarını geliştirdiler."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Today, Pinar [[leads]] her team with short cycles and frequent feedback.",
              tr: "Bugün Pınar ekibine kısa döngüler ve sık geri bildirimle liderlik ediyor."
            },
            {
              en: "She [[prioritises]] the Product Backlog so the highest-value stories [[come]] first.",
              tr: "En yüksek değerli hikâyeler önce gelsin diye Ürün İş Listesi'ni önceliklendiriyor."
            },
            {
              en: "The Scrum Master [[removes]] obstacles while Developers [[build]] and [[test]] features.",
              tr: "Geliştiriciler özellikleri inşa edip test ederken, Scrum Master engelleri kaldırıyor."
            },
            {
              en: "On their Kanban board, nobody [[pulls]] a third task into the Doing column.",
              tr: "Kanban panolarında hiç kimse Yapılıyor sütununa üçüncü bir görevi çekmiyor."
            },
            {
              en: "Before every new step, the team [[asks]] whether it [[creates]] value for the user.",
              tr: "Her yeni adımdan önce ekip bunun kullanıcı için değer yaratıp yaratmadığını soruyor."
            },
            {
              en: "They [[value]] working software and customer collaboration over heavy paperwork.",
              tr: "Ağır evrak işinden çok çalışan yazılıma ve müşteri iş birliğine değer veriyorlar."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next month, Pinar [[will start]] a brand-new student event app using Agile.",
              tr: "Gelecek ay Pınar, Agile kullanarak yepyeni bir öğrenci etkinlik uygulaması başlatacak."
            },
            {
              en: "Her group [[will write]] five user stories and [[pick]] the top three for Sprint 1.",
              tr: "Grubu beş kullanıcı hikâyesi yazacak ve 1. Sprint için en iyi üçünü seçecek."
            },
            {
              en: "They [[will run]] a focused 2-week sprint and [[meet]] for 15 minutes each day.",
              tr: "Odaklı bir 2 haftalık sprint çalıştıracaklar ve her gün 15 dakika buluşacaklar."
            },
            {
              en: "A clear WIP limit [[will keep]] their Kanban flow smooth and predictable.",
              tr: "Net bir WIP limiti Kanban akışlarını pürüzsüz ve öngörülebilir tutacak."
            },
            {
              en: "They [[will eliminate]] waste by cutting features that nobody actually uses.",
              tr: "Kimsenin gerçekte kullanmadığı özellikleri keserek israfı ortadan kaldıracaklar."
            },
            {
              en: "At the Retrospective, the team [[will find]] even smarter ways to work together.",
              tr: "Retrospektifte ekip birlikte çalışmanın daha da akıllı yollarını bulacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is a sprint in Agile/Scrum?",
        qTr: "Agile/Scrum'da sprint nedir?",
        a: "A short, fixed-length iteration (typically 1–4 weeks) in which a specific set of features is built, tested, and delivered as a working increment.",
        aTr: "Belirli bir dizi özelliğin inşa edildiği, test edildiği ve çalışan bir artım olarak teslim edildiği kısa, sabit uzunlukta bir yinelemedir (genellikle 1–4 hafta)."
      },
      {
        q: "What is the main difference between Scrum and Kanban?",
        qTr: "Scrum ile Kanban arasındaki temel fark nedir?",
        a: "Scrum organizes work into time-boxed sprints with defined roles and events, while Kanban uses continuous flow and Work-in-Progress (WIP) limits on a visual board.",
        aTr: "Scrum işi tanımlı roller ve etkinliklerle zaman kutulu sprintlere bölerken, Kanban görsel bir panoda sürekli akış ve devam eden iş (WIP) limitleri kullanır."
      },
      {
        q: "What is the format of a user story, and why are acceptance criteria added?",
        qTr: "Bir kullanıcı hikâyesinin biçimi nasıldır ve kabul kriterleri neden eklenir?",
        a: "Format: 'As a [type of user], I want [a goal], so that [a benefit].' Acceptance criteria define the clear checks that tell the team when the story is done.",
        aTr: "Biçim: 'Bir [kullanıcı türü] olarak, [bir hedef] istiyorum, böylece [bir fayda] elde ederim.' Kabul kriterleri, ekibe hikâyenin ne zaman bittiğini söyleyen net kontrolleri tanımlar."
      }
    ]
  },
  {
    id: 3,
    shortTitle: "Testing & Metrics",
    title: "Lesson 3: Software Testing, Test Pyramid & Metrics",
    subtitle: "Why we test early and often, how unit tests catch edge cases, and what key software metrics actually tell you",
    slideRange: "Slides 21–24 (Week 12)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Hey there, welcome to Lesson 3! Now let us talk about one of my favorite truths in engineering: testing! Stop and listen to this classic quote: testing can show that bugs exist; it can NEVER prove that NO bugs exist! Oh, read that again! Even the best test suite cannot guarantee perfection — it only reduces risk. And why do we test early, often, and automatically? Because the later a bug is found, the MORE it costs to fix! If you catch a bug right inside your code editor, it costs minutes. If your users catch that bug in production, it can cost money, data, or even lives!",
        tr: "Selam, 3. derse hoş geldin! Şimdi mühendislikteki en sevdiğim gerçeklerden birinden bahsedelim: test! Dur ve şu klasik sözü dinle: test hataların var olduğunu gösterebilir; HİÇ hata olmadığını ASLA kanıtlayamaz! Oh, bunu tekrar oku! En iyi test paketi bile mükemmelliği garanti edemez — yalnızca riski azaltır. Peki neden erken, sık ve otomatik test yaparız? Çünkü bir hata ne kadar geç bulunursa düzeltmesi o kadar PAHALIYA patlar! Bir hatayı doğrudan kod editöründe yakalarsan maliyeti dakikalardır. Kullanıcıların o hatayı canlı ortamda (production) yakalarsa paraya, veriye ve hatta hayatlara mal olabilir!"
      },
      {
        en: "Wait — students often think testing means clicking buttons by hand for hours. No! Here is a super refreshing idea: a test is just a program! Specifically, a test is a program that runs YOUR program and checks whether the result is what you expected. You write it once, and the computer can run it a thousand times in one second without getting tired or bored! That is how modern teams test early, often, and automatically.",
        tr: "Dur — öğrenciler sık sık test yapmanın saatlerce elle butonlara tıklamak olduğunu sanır. Hayır! İşte çok ferahlatıcı bir fikir: test sadece bir programdır! Daha açık söylemek gerekirse test, SENİN programını çalıştıran ve sonucun beklediğin gibi olup olmadığını kontrol eden bir programdır. Onu bir kez yazarsın ve bilgisayar yorulmadan ya da sıkılmadan bir saniyede bin kez çalıştırabilir! Modern ekipler işte bu şekilde erken, sık ve otomatik test yapar."
      },
      {
        en: "Now picture a triangle — the famous Test Pyramid! At the wide bottom are Unit tests: many of them, and super fast! In the middle are Integration tests: fewer than unit tests, a bit slower. At the narrow top are System or end-to-end tests: only a few, and much slower! Why a pyramid? Because fast unit tests give you instant feedback on tiny pieces, while slow end-to-end tests check full user journeys without slowing the whole team down!",
        tr: "Şimdi bir üçgen hayal et — ünlü Test Piramidi! Geniş tabanda Birim (Unit) testleri var: çok sayıda ve süper hızlı! Ortada Entegrasyon testleri: birim testlerden daha az ve biraz daha yavaş. Dar tepede Sistem veya uçtan uca (end-to-end) testler: sadece birkaç tane ve çok daha yavaş! Neden bir piramit? Çünkü hızlı birim testleri küçük parçalarda anında geri bildirim verirken, yavaş uçtan uca testler tüm ekibi yavaşlatmadan tam kullanıcı akışlarını kontrol eder!"
      },
      {
        en: "Let us make sure you know all FOUR testing levels cold! First, Unit testing: checks one single function or class on its own, in isolation. Second, Integration testing: checks whether different parts work together properly — for example, your code talking to a database or another service. Third, System or end-to-end testing: tests the whole product, just like a real user clicking through it. Fourth, Acceptance testing: checks whether the finished product actually meets what the customer asked for! Remember those four: Unit, Integration, System, Acceptance!",
        tr: "Dört test seviyesinin TAMAMINI ezbere bildiğinden emin olalım! Birincisi, Birim (Unit) testi: tek bir fonksiyonu veya sınıfı tek başına, yalıtılmış olarak kontrol eder. İkincisi, Entegrasyon testi: farklı parçaların birlikte düzgün çalışıp çalışmadığını kontrol eder — örneğin kodunun bir veritabanıyla veya başka bir servisle konuşması. Üçüncüsü, Sistem veya uçtan uca test: tıpkı gerçek bir kullanıcı tıklayarak geziyormuş gibi tüm ürünü test eder. Dördüncüsü, Kabul testi: bitmiş ürünün müşterinin istediği şeyi gerçekten karşılayıp karşılamadığını kontrol eder! Bu dördünü unutma: Birim, Entegrasyon, Sistem, Kabul!"
      },
      {
        en: "Let us look at a real Python unit test example from the slide! Suppose we write a tiny function called average(numbers) that returns sum(numbers) divided by len(numbers). Easy, right? Now we write two simple checks using assert: assert average([2, 4, 6]) == 4, and assert average([5]) == 5. Then a test runner, like pytest, executes all our tests automatically and reports any failures in bright red!",
        tr: "Slayttan gerçek bir Python birim testi örneğine bakalım! Diyelim ki sum(numbers) değerini len(numbers) değerine bölüp döndüren average(numbers) adında küçük bir fonksiyon yazdık. Kolay, değil mi? Şimdi assert kullanarak iki basit kontrol yazıyoruz: assert average([2, 4, 6]) == 4 ve assert average([5]) == 5. Ardından pytest gibi bir test çalıştırıcısı tüm testlerimizi otomatik olarak çalıştırır ve hataları parlak kırmızıyla raporlar!"
      },
      {
        en: "WAIT A SECOND! What happens if someone calls average([]) — with an empty list? BOOM! Division by zero! The whole program crashes! Oh, what a classic lesson! That empty list is an edge case. If we had written a test for the edge case early, our test runner would have caught that crash before real users ever touched the app! Good engineers always think about weird inputs, not just happy normal inputs.",
        tr: "BİR SANİYE! Birisi average([]) — yani boş bir liste — ile çağırırsa ne olur? BUM! Sıfıra bölme hatası! Tüm program çöker! Ah, ne klasik bir ders! O boş liste bir sınır durumudur (edge case). Eğer o sınır durum için erkenden bir test yazmış olsaydık, gerçek kullanıcılar uygulamaya dokunmadan önce test çalıştırıcımız o çökmeyi yakalamış olurdu! İyi mühendisler sadece mutlu normal girdileri değil, her zaman garip girdileri de düşünür."
      },
      {
        en: "Now, how do engineers measure software quality and reliability with numbers? They use Software Metrics! The first metric is Cyclomatic complexity: it counts the number of independent paths through your code. More paths means more ifs and loops, which means the code is harder to test and understand! The second metric is Code coverage: that tells you the share — the percentage — of your code that is actually executed by your tests. High coverage is helpful, though remember: 100 percent coverage still does not prove zero bugs!",
        tr: "Peki mühendisler yazılım kalitesini ve güvenilirliğini sayılarla nasıl ölçer? Yazılım Metrikleri kullanırlar! İlk metrik Siklomatik karmaşıklıktır (Cyclomatic complexity): kodunun içindeki bağımsız yolların sayısını sayar. Daha fazla yol, daha fazla if ve döngü demektir; bu da kodun test edilmesini ve anlaşılmasını zorlaştırır! İkinci metrik Kod kapsamıdır (Code coverage): bu sana kodunun gerçekten testlerin tarafından çalıştırılan payını — yüzdesini — söyler. Yüksek kapsam faydalıdır ama unutma: yüzde 100 kapsam bile sıfır hatayı kanıtlamaz!"
      },
      {
        en: "Let us learn three more important metrics! Third, Response time and throughput: these tell you the speed and capacity of your system under load. How fast does one request answer, and how many requests per second can you handle? Fourth, MTTF — Mean Time To Failure: on average, how long does the system run before it breaks? Fifth, MTTR — Mean Time To Repair: on average, how long does it take the team to fix the system once it breaks? Think about that: you want HIGH MTTF and LOW MTTR!",
        tr: "Üç önemli metrik daha öğrenelim! Üçüncüsü, Yanıt süresi (response time) ve iş hacmi (throughput): bunlar sisteminin yük altındaki hızını ve kapasitesini gösterir. Tek bir istek ne kadar hızlı yanıtlanır ve saniyede kaç istek karşılayabilirsin? Dördüncüsü, MTTF — Ortalama Arızaya Kadar Geçen Süre (Mean Time To Failure): sistem ortalama olarak bozulmadan önce ne kadar süre çalışır? Beşincisi, MTTR — Ortalama Onarım Süresi (Mean Time To Repair): sistem bozulduğunda ekibin onu düzeltmesi ortalama ne kadar sürer? Bir düşün şunu: YÜKSEK MTTF ve DÜŞÜK MTTR istersin!"
      },
      {
        en: "Put all of Lesson 3 together! Why do we build a wide base of unit tests, test weird edge cases like empty lists, and watch metrics like complexity, coverage, MTTF, and MTTR? Because bugs found early cost minutes, while bugs found late can ruin a product! Testing is not boring extra work — it is your safety net that lets you change code with confidence!",
        tr: "3. dersin tamamını bir araya getir! Neden geniş bir birim test tabanı kuruyoruz, boş listeler gibi garip sınır durumları test ediyoruz ve karmaşıklık, kapsam, MTTF ve MTTR gibi metrikleri izliyoruz? Çünkü erken bulunan hatalar dakikalara mal olurken, geç bulunan hatalar bir ürünü mahvedebilir! Test sıkıcı bir ek iş değildir — kodu güvenle değiştirmeni sağlayan güvenlik ağındır!"
      }
    ],
    vocab: [
      {
        phrase: "never prove that none exist",
        simpleEn: "testing cannot guarantee 100% perfection; it can only reveal bugs that are found",
        examples: [
          "Testing can show that bugs exist, yet it can never prove that none exist.",
          "Even after a thousand passing checks, tests never prove that none exist in edge cases."
        ],
        tr: "hiç hata olmadığını asla kanıtlayamamak"
      },
      {
        phrase: "in isolation",
        simpleEn: "completely by itself, separated from other parts of the system",
        examples: [
          "A unit test checks one single function in isolation.",
          "Testing the calculator function in isolation makes bugs super easy to spot."
        ],
        tr: "yalıtılmış hâlde / tek başına"
      },
      {
        phrase: "end-to-end tests",
        simpleEn: "tests that check the whole application from start to finish like a real user",
        examples: [
          "End-to-end tests sit at the top of the test pyramid because they are few and slow.",
          "Our end-to-end tests open the website, log in, and buy a sample ticket."
        ],
        tr: "uçtan uca testler"
      },
      {
        phrase: "edge case",
        simpleEn: "an unusual or extreme input that often causes hidden bugs or crashes",
        examples: [
          "Passing an empty list to the average function is a classic edge case.",
          "Always write one test for each edge case before you ship your function."
        ],
        tr: "sınır durumu / uç örnek"
      },
      {
        phrase: "division by zero",
        simpleEn: "trying to divide a number by 0, which crashes most programs",
        examples: [
          "Calling average([]) caused a division by zero crash right on the demo screen.",
          "Checking if the list is empty prevents division by zero errors."
        ],
        tr: "sıfıra bölme hatası"
      },
      {
        phrase: "cyclomatic complexity",
        simpleEn: "a metric counting independent paths in code; higher numbers mean harder testing",
        examples: [
          "High cyclomatic complexity tells you a function has too many branches to test easily.",
          "Splitting one giant function into smaller ones lowers cyclomatic complexity."
        ],
        tr: "siklomatik karmaşıklık"
      },
      {
        phrase: "code coverage",
        simpleEn: "the percentage of your source code that actually runs during automated tests",
        examples: [
          "Our pytest report showed 85 percent code coverage across the billing module.",
          "Good code coverage helps spot untested branches, though it never proves zero bugs."
        ],
        tr: "kod kapsamı"
      },
      {
        phrase: "mean time to repair",
        simpleEn: "the average amount of time it takes a team to fix a system after it fails",
        examples: [
          "Automated alerts help lower our mean time to repair from hours to minutes.",
          "Every operations team wants a high MTTF and a very low mean time to repair."
        ],
        tr: "ortalama onarım süresi (MTTR)"
      }
    ],
    miniStory: {
      intro: "Say hello to Baris! Baris wrote a tiny grade-average app for his university class — and learned why edge cases and metrics matter!",
      introTr: "Barış'a merhaba de! Barış üniversite sınıfı için küçük bir not ortalaması uygulaması yazdı — ve sınır durumlarla metriklerin neden önemli olduğunu öğrendi!",
      beats: [
        {
          type: "statement",
          en: "Baris wrote a Python function called average(numbers) and only tested it once with [2, 4, 6], getting 4.",
          tr: "Barış average(numbers) adında bir Python fonksiyonu yazdı ve onu sadece bir kez [2, 4, 6] ile test edip 4 sonucunu aldı."
        },
        {
          type: "qa",
          q: "Did that one passing test prove Baris's code had zero bugs?",
          qTr: "O tek geçen test Barış'ın kodunda sıfır hata olduğunu kanıtladı mı?",
          a: "No! Testing can show bugs exist, but it can never prove that none exist!",
          aTr: "Hayır! Test hataların var olduğunu gösterebilir ama hiç olmadığını asla kanıtlayamaz!"
        },
        {
          type: "statement",
          en: "Baris skipped unit tests and laughed, saying, 'I will just click around my app like a user once at the end!'",
          tr: "Barış birim testlerini atladı ve gülerek 'Sadece en sonunda kullanıcı gibi uygulamada biraz tıklarım!' dedi."
        },
        {
          type: "qa",
          q: "What level of the test pyramid is fast and should have the MOST tests?",
          qTr: "Test piramidinin hangi seviyesi hızlıdır ve EN ÇOK teste sahip olmalıdır?",
          a: "Unit tests at the bottom! End-to-end tests at the top are few and slow!",
          aTr: "Tabandaki birim testler! Tepedeki uçtan uca testler az ve yavaştır!"
        },
        {
          type: "statement",
          en: "On exam night, a brand-new student opened the app with zero grades — an empty list [] — and BOOM, division by zero crashed the whole site!",
          tr: "Sınav gecesi, sıfır notu olan yeni bir öğrenci uygulamayı boş liste [] ile açtı ve BUM, sıfıra bölme hatası tüm siteyi çökertti!"
        },
        {
          type: "qa",
          q: "Where would it have been much cheaper to catch that bug: in the code editor or in production?",
          qTr: "O hatayı yakalamak nerede çok daha ucuz olurdu: kod editöründe mi yoksa canlı ortamda mı?",
          a: "In the code editor! There it costs minutes; in production it cost Baris his whole night and panicking classmates!",
          aTr: "Kod editöründe! Orada maliyeti dakikalardır; canlı ortamda Barış'a bütün gecesine ve panikleyen sınıf arkadaşlarına mal oldu!"
        },
        {
          type: "statement",
          en: "After fixing the crash, Baris wrote automated pytest unit tests for normal numbers, single elements, and edge cases like [].",
          tr: "Çökmeyi düzelttikten sonra Barış normal sayılar, tek elemanlı listeler ve [] gibi sınır durumlar için otomatik pytest birim testleri yazdı."
        },
        {
          type: "qa",
          q: "Is an automated test just a human clicking slowly?",
          qTr: "Otomatik bir test sadece yavaşça tıklayan bir insan mıdır?",
          a: "No! A test is just a program that runs your program and checks whether the result matches what you expected!",
          aTr: "Hayır! Test, programını çalıştıran ve sonucun beklediğinle eşleşip eşleşmediğini kontrol eden bir programdır!"
        },
        {
          type: "statement",
          en: "Next he added integration tests to check that his Python code talked smoothly to the grades file, and acceptance tests with his professor.",
          tr: "Sonra Python kodunun not dosyasıyla sorunsuz konuştuğunu kontrol etmek için entegrasyon testleri ve hocasıyla kabul testleri ekledi."
        },
        {
          type: "qa",
          q: "Which test level checks if the product meets what the customer asked for?",
          qTr: "Hangi test seviyesi ürünün müşterinin istediğini karşılayıp karşılamadığını kontrol eder?",
          a: "Acceptance testing! And integration testing checks whether the parts work together!",
          aTr: "Kabul testi! Entegrasyon testi ise parçaların birlikte çalışıp çalışmadığını kontrol eder!"
        },
        {
          type: "statement",
          en: "Baris then checked his metrics: his spaghetti function had crazy high cyclomatic complexity, making it super hard to test!",
          tr: "Barış ardından metriklerini kontrol etti: spagetti fonksiyonunun siklomatik karmaşıklığı çılgınca yüksekti, bu da onu test etmeyi aşırı zorlaştırıyordu!"
        },
        {
          type: "qa",
          q: "Does higher cyclomatic complexity make code easier or harder to test?",
          qTr: "Daha yüksek siklomatik karmaşıklık kodu test etmeyi kolaylaştırır mı yoksa zorlaştırır mı?",
          a: "Harder! More independent paths mean more branches to test and more places for bugs to hide!",
          aTr: "Zorlaştırır! Daha fazla bağımsız yol, test edilecek daha fazla dal ve hataların saklanabileceği daha fazla yer demektir!"
        },
        {
          type: "statement",
          en: "He also checked code coverage, response time, and throughput so the site stayed snappy even when 200 students logged in at once.",
          tr: "200 öğrenci aynı anda giriş yaptığında bile sitenin hızlı kalması için kod kapsamını, yanıt süresini ve iş hacmini de kontrol etti."
        },
        {
          type: "qa",
          q: "For a reliable app, do you want a LOW MTTR or a HIGH MTTR?",
          qTr: "Güvenilir bir uygulama için DÜŞÜK MTTR mi yoksa YÜKSEK MTTR mi istersin?",
          a: "LOW MTTR — fix things fast! And HIGH MTTF — run a long time without failing!",
          aTr: "DÜŞÜK MTTR — sorunları hızlı düzelt! Ve YÜKSEK MTTF — arıza olmadan uzun süre çalış!"
        },
        {
          type: "statement",
          en: "With fast pytest checks and clean metrics, Baris finally slept peacefully on exam night — zero crashes, happy classmates!",
          tr: "Hızlı pytest kontrolleri ve temiz metriklerle Barış sonunda sınav gecesi huzurla uyudu — sıfır çökme, mutlu sınıf arkadaşları!"
        }
      ]
    },
    pov: {
      intro: "Practice Past, Present, and Future tenses using Baris's testing adventure. Pay close attention to the verbs in [[brackets]]!",
      introTr: "Barış'ın test macerasını kullanarak Geçmiş, Geniş/Şimdiki ve Gelecek zamanları çalıştır. Köşeli parantez içindeki fiillere dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Baris [[skipped]] unit tests and [[trusted]] only one manual check.",
              tr: "Dün Barış birim testlerini atladı ve yalnızca tek bir elle kontrole güvendi."
            },
            {
              en: "An empty list [[triggered]] a division by zero error and [[crashed]] his grade app.",
              tr: "Boş bir liste sıfıra bölme hatasını tetikledi ve not uygulamasını çökertti."
            },
            {
              en: "Finding that bug in production [[cost]] him hours of stressful debugging.",
              tr: "O hatayı canlı ortamda bulmak ona saatlerce stresli hata ayıklamaya mal oldu."
            },
            {
              en: "He immediately [[wrote]] pytest unit tests covering normal cases and edge cases.",
              tr: "Normal durumları ve sınır durumları kapsayan pytest birim testleri hemen yazdı."
            },
            {
              en: "He also [[measured]] cyclomatic complexity and [[raised]] his code coverage.",
              tr: "Ayrıca siklomatik karmaşıklığı ölçtü ve kod kapsamını yükseltti."
            },
            {
              en: "After that night, his response time [[stayed]] fast even under heavy load.",
              tr: "O geceden sonra yanıt süresi ağır yük altında bile hızlı kaldı."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Now, Baris [[runs]] automated unit tests every time he [[edits]] a function.",
              tr: "Şimdi Barış bir fonksiyonu her düzenlediğinde otomatik birim testleri çalıştırıyor."
            },
            {
              en: "He [[remembers]] that tests [[show]] bugs exist but never prove zero bugs.",
              tr: "Testlerin hataların var olduğunu gösterdiğini ama sıfır hatayı asla kanıtlamadığını hatırlıyor."
            },
            {
              en: "His test pyramid [[keeps]] many fast unit tests at the bottom and few slow tests at the top.",
              tr: "Test piramidi tabanda çok sayıda hızlı birim testini ve tepede az sayıda yavaş testi tutuyor."
            },
            {
              en: "Integration tests [[verify]] that his code [[works]] smoothly with the database.",
              tr: "Entegrasyon testleri kodunun veritabanıyla sorunsuz çalıştığını doğruluyor."
            },
            {
              en: "He [[watches]] code coverage and cyclomatic complexity before merging any change.",
              tr: "Herhangi bir değişikliği birleştirmeden önce kod kapsamını ve siklomatik karmaşıklığı izliyor."
            },
            {
              en: "Right now, his monitoring tools [[track]] MTTF and MTTR around the clock.",
              tr: "Şu anda izleme araçları MTTF ve MTTR değerlerini gece gündüz takip ediyor."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, Baris [[will test]] every edge case before pushing his new homework code.",
              tr: "Yarın Barış, yeni ödev kodunu göndermeden önce her sınır durumu test edecek."
            },
            {
              en: "A fast test runner like pytest [[will catch]] crashes in seconds instead of days.",
              tr: "pytest gibi hızlı bir test çalıştırıcısı çökmeleri günler yerine saniyeler içinde yakalayacak."
            },
            {
              en: "He [[will add]] acceptance tests so his professor [[will confirm]] every requirement.",
              tr: "Hocası her gereksinimi onaylasın diye kabul testleri ekleyecek."
            },
            {
              en: "By simplifying big functions, he [[will reduce]] cyclomatic complexity.",
              tr: "Büyük fonksiyonları sadeleştirerek siklomatik karmaşıklığı azaltacak."
            },
            {
              en: "Load tests [[will check]] response time and throughput for hundreds of users.",
              tr: "Yük testleri yüzlerce kullanıcı için yanıt süresini ve iş hacmini kontrol edecek."
            },
            {
              en: "As a result, his MTTF [[will grow]] higher and his MTTR [[will drop]] lower.",
              tr: "Sonuç olarak MTTF değeri daha yükseğe çıkacak ve MTTR değeri daha aşağı düşecek."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Which test level checks one function or class in isolation?",
        qTr: "Hangi test seviyesi tek bir fonksiyonu veya sınıfı yalıtılmış olarak kontrol eder?",
        a: "Unit test — many of them sit at the bottom of the test pyramid because they are fast and give instant feedback.",
        aTr: "Birim testi (unit test) — hızlı oldukları ve anında geri bildirim verdikleri için test piramidinin tabanında çok sayıda yer alırlar."
      },
      {
        q: "Why did average([]) crash in the Python unit test example?",
        qTr: "Python birim testi örneğinde average([]) neden çöktü?",
        a: "Because len([]) is 0, causing a division by zero error — a classic edge case that a unit test catches before users see it.",
        aTr: "Çünkü len([]) değeri 0'dır ve bu sıfıra bölme hatasına yol açar — birim testin kullanıcılar görmeden yakaladığı klasik bir sınır durumudur."
      },
      {
        q: "What do the metrics MTTF and MTTR stand for, and what values do teams aim for?",
        qTr: "MTTF ve MTTR metrikleri ne anlama gelir ve ekipler hangi değerleri hedefler?",
        a: "MTTF is Mean Time To Failure (aim high — run longer without failing) and MTTR is Mean Time To Repair (aim low — recover quickly after a failure).",
        aTr: "MTTF Ortalama Arızaya Kadar Geçen Süre (yüksek hedeflenir — arızalanmadan daha uzun çalışmak) ve MTTR Ortalama Onarım Süresidir (düşük hedeflenir — arıza sonrası hızlı toparlanmak)."
      }
    ]
  }
];
