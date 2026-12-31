window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "DevOps, CI/CD & GitHub Flow",
    title: "Lesson 4: DevOps, CI/CD, GitHub Flow & Modern Culture",
    subtitle: "How teams review code, automate every build and release, run GitHub Actions, and build a blameless engineering culture",
    slideRange: "Slides 25–30 (Week 12)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome to Lesson 4! You already know how to plan in short cycles and test your code. Now let us see how modern teams actually work together every single day! It starts with Version Control and Code Review. Every change lives in Git — remember Week 5! Git records who changed what, when, and why. Developers do their work on separate branches, and when they are ready, they open a pull request to ask teammates to review the code before merging into main.",
        tr: "4. derse hoş geldin! Kısa döngülerle planlamayı ve kodunu test etmeyi zaten biliyorsun. Şimdi modern ekiplerin her gün gerçekte nasıl birlikte çalıştığını görelim! Her şey Sürüm Kontrolü ve Kod İncelemesi (Code Review) ile başlar. Her değişiklik Git'te yaşar — 5. haftayı hatırla! Git kimin neyi, ne zaman ve neden değiştirdiğini kaydeder. Geliştiriciler işlerini ayrı dallarda (branch) yapar ve hazır olduklarında, main dalına birleştirmeden önce ekip arkadaşlarından kodu incelemelerini istemek için bir pull request açarlar."
      },
      {
        en: "What does a code reviewer actually look for? Think of it as a second pair of eyes! They ask four simple questions: Is it correct? Is it readable? Is it tested? Is it secure? Notice how awesome the benefits are: fewer bugs sneak into production, knowledge is shared across the whole team so nobody is a lonely hero, and code quality stays consistent across the entire project!",
        tr: "Bir kod inceleyicisi gerçekte neye bakar? Bunu ikinci bir çift göz olarak düşün! Dört basit soru sorar: Doğru mu? Okunabilir mi? Test edilmiş mi? Güvenli mi? Faydalarının ne kadar harika olduğuna dikkat et: canlı ortama daha az hata sızar, bilgi tüm ekip arasında paylaşılır — yani kimse yalnız bir kahraman olmaz — ve kod kalitesi tüm proje boyunca tutarlı kalır!"
      },
      {
        en: "Now let us talk about DevOps! In the old days, developers wrote code and just threw it over the wall to the operations team, who had to run it on servers. That was slow and full of blame! DevOps brings everyone together: one shared culture and one set of practices, from code all the way to production! Its goals are faster delivery, reliability, and automation. Typical tools include Git, CI/CD servers, containers from Week 9, and cloud platforms. The golden rule of DevOps? Everything repetitive — building, testing, releasing — is automated, so humans can focus on the product!",
        tr: "Şimdi DevOps'tan bahsedelim! Eski günlerde geliştiriciler kodu yazar ve sunucularda çalıştırmak zorunda olan operasyon ekibine adeta duvarın üzerinden fırlatırdı. Bu çok yavaş ve suçlamalarla doluydu! DevOps herkesi bir araya getirir: koddan canlı ortama kadar tek bir ortak kültür ve tek bir uygulama seti! Hedefleri daha hızlı teslimat, güvenilirlik ve otomasyondur. Tipik araçlar arasında Git, CI/CD sunucuları, 9. haftadan konteynerler ve bulut platformları bulunur. DevOps'un altın kuralı mı? Tekrarlayan her şey — derleme, test, yayınlama — otomatikleştirilir, böylece insanlar ürüne odaklanabilir!"
      },
      {
        en: "The heartbeat of DevOps is the CI/CD pipeline! Picture five connected stations in a line: Commit, Build, Test, Package, and Deploy! The first part is CI — Continuous Integration: on every single push, the code is built and tested automatically! The second part is CD — Continuous Delivery or Deployment: passing builds are delivered or released automatically! And here is the safety guard: if ANY step fails, the pipeline stops immediately and notifies the developer right away!",
        tr: "DevOps'un kalp atışı CI/CD hattıdır (pipeline)! Tek sıra hâlinde birbirine bağlı beş istasyon hayal et: Commit (Kaydet), Build (Derle), Test, Package (Paketle) ve Deploy (Dağıt)! İlk kısım CI — Sürekli Entegrasyon (Continuous Integration): her push işleminde kod otomatik olarak derlenir ve test edilir! İkinci kısım CD — Sürekli Teslimat veya Dağıtım (Continuous Delivery / Deployment): geçen derlemeler otomatik olarak teslim edilir veya yayınlanır! Ve işte güvenlik koruması: HERHANGİ bir adım başarısız olursa hat anında durur ve geliştiriciye hemen haber verilir!"
      },
      {
        en: "Let us see CI in real life with GitHub Actions! Inside your repository, you create a tiny YAML file called .github/workflows/test.yml. It says: on: [push], run a job called test on ubuntu-latest, check out the code with actions/checkout@v4, and run python -m pytest! In plain English, that means: on every push, get the code on a fresh Linux machine — a container or VM from Week 9 — and run ALL tests! Seconds later, a friendly green tick or a warning red cross appears right next to your commit on GitHub!",
        tr: "CI'ı GitHub Actions ile gerçek hayatta görelim! Deponun içinde .github/workflows/test.yml adında küçük bir YAML dosyası oluşturursun. Şöyle der: on: [push], ubuntu-latest üzerinde test adlı bir iş çalıştır, actions/checkout@v4 ile kodu indir ve python -m pytest komutunu çalıştır! Sade Türkçeyle bu şu demektir: her push işleminde kodu taze bir Linux makinesine — 9. haftadaki gibi bir konteyner veya sanal makineye — al ve TÜM testleri çalıştır! Saniyeler sonra GitHub'da commit'inin hemen yanında dostça bir yeşil tik veya uyarıcı bir kırmızı çarpı görünür!"
      },
      {
        en: "Now put all of that together into GitHub Flow — a normal day in a modern team! It has six crystal-clear steps. Step 1: create a branch from main for your change. Step 2: make small commits with clear messages. Step 3: open a pull request. Step 4: teammates review your code while CI runs the tests automatically! Step 5: fix any feedback, then merge into main. Step 6: deploy — often automatically! Notice the golden rule: main ALWAYS stays deployable! This is your Week 5 Git workflow supercharged with code review, automated tests, and CI/CD!",
        tr: "Şimdi bunların hepsini GitHub Flow içinde birleştir — modern bir ekipte sıradan bir gün! Altı kristal netliğinde adımı var. Adım 1: değişikliğin için main dalından yeni bir dal (branch) oluştur. Adım 2: net mesajlarla küçük commit'ler yap. Adım 3: bir pull request aç. Adım 4: CI testleri otomatik çalıştırırken ekip arkadaşların kodunu incelesin! Adım 5: geri bildirimleri düzelt, sonra main dalına birleştir. Adım 6: dağıtım yap — çoğu zaman otomatik olarak! Altın kurala dikkat et: main dalı HER ZAMAN dağıtılabilir durumda kalır! Bu, kod incelemesi, otomatik testler ve CI/CD ile güçlendirilmiş 5. hafta Git iş akışındır!"
      },
      {
        en: "Wait a second — tools are cool, but modern development culture is NOT really about tools. It is about habits and values! First: collaboration over heroics! Teams use code review, pair programming, and shared ownership of the code instead of waiting for one stressed genius to save the night. Second: automate the repetitive — build, test, and deploy without manual effort. Third: make small, frequent changes because they are much easier to review and much safer to undo if something breaks!",
        tr: "Bir saniye — araçlar harika ama modern geliştirme kültürü aslında araçlarla ilgili DEĞİLDİR. Alışkanlıklar ve değerlerle ilgilidir! Birincisi: kahramanlık yerine iş birliği! Ekipler geceyi kurtaracak stresli tek bir dahi beklemek yerine kod incelemesi, eşli programlama (pair programming) ve ortak kod sahipliği kullanır. İkincisi: tekrarlayanı otomatikleştir — insan emeği olmadan derle, test et ve dağıt. Üçüncüsü: küçük ve sık değişiklikler yap çünkü onları incelemek çok daha kolay ve bir şey bozulursa geri almak çok daha güvenlidir!"
      },
      {
        en: "Here is another powerful habit: fast feedback and blameless learning! Modern teams use monitoring, retrospectives, and blameless post-mortems. When something breaks, they do NOT ask: WHO messed up? No! They fix the process, not the person! That makes engineers honest, fast, and fearless about improving the system.",
        tr: "İşte bir başka güçlü alışkanlık: hızlı geri bildirim ve suçlamasız öğrenme (blameless learning)! Modern ekipler izleme, retrospektifler ve suçlamasız olay sonrası değerlendirmeler (blameless post-mortems) kullanır. Bir şey bozulduğunda KİM batırdı diye sormazlar! Hayır! Kişiyi değil, süreci düzeltirler! Bu da mühendisleri sistemi geliştirme konusunda dürüst, hızlı ve korkusuz yapar."
      },
      {
        en: "Two more values complete the culture! Fourth: open source and documentation — reuse great libraries, always check their licences, and write clear READMEs so new teammates can join easily! Fifth: continuous learning — tools change crazy fast, like AI assistants today, but software engineering fundamentals do NOT change! Keep learning, stay curious, and practice these habits every single day.",
        tr: "Kültürü iki değer daha tamamlar! Dördüncüsü: açık kaynak ve dokümantasyon — harika kütüphaneleri yeniden kullan, lisanslarını her zaman kontrol et ve yeni ekip arkadaşlarının kolayca katılabilmesi için açık README dosyaları yaz! Beşincisi: sürekli öğrenme — araçlar bugün yapay zekâ asistanları gibi çılgınca hızlı değişiyor, ama yazılım mühendisliği temelleri DEĞİŞMİYOR! Öğrenmeye devam et, meraklı kal ve bu alışkanlıkları her gün uygula."
      },
      {
        en: "Stop and admire how smoothly everything connects! Git tracks every change. Pull requests invite a second pair of eyes. DevOps removes the wall between developers and operations. CI/CD and GitHub Actions catch mistakes automatically on a fresh Linux machine. GitHub Flow keeps main always deployable. And a blameless, collaborative culture keeps the whole team fast, calm, and happy!",
        tr: "Dur ve her şeyin ne kadar pürüzsüz bağlandığına hayran kal! Git her değişikliği takip eder. Pull request'ler ikinci bir çift göz davet eder. DevOps geliştiricilerle operasyon arasındaki duvarı kaldırır. CI/CD ve GitHub Actions hataları taze bir Linux makinesinde otomatik olarak yakalar. GitHub Flow main dalını her zaman dağıtılabilir tutar. Ve suçlamasız, iş birlikçi bir kültür tüm ekibi hızlı, sakin ve mutlu tutar!"
      }
    ],
    vocab: [
      {
        phrase: "a second pair of eyes",
        simpleEn: "another teammate who checks your work to spot mistakes you missed",
        examples: [
          "Code review gives your branch a second pair of eyes before merging into main.",
          "Having a second pair of eyes often catches security flaws within minutes."
        ],
        tr: "ikinci bir çift göz"
      },
      {
        phrase: "threw it over the wall",
        simpleEn: "handed work off to another team without helping or communicating",
        examples: [
          "Before DevOps, developers wrote code and threw it over the wall to operations.",
          "When one team throws unfinished work over the wall, blame slows everything down."
        ],
        tr: "duvarın üzerinden atmak / sorumluluğu başkasının üstüne yıkmak"
      },
      {
        phrase: "continuous integration",
        simpleEn: "the practice of automatically building and testing code on every push",
        examples: [
          "Continuous integration catches broken tests within seconds of pushing a commit.",
          "Our team uses GitHub Actions for continuous integration on every pull request."
        ],
        tr: "sürekli entegrasyon (CI)"
      },
      {
        phrase: "continuous delivery",
        simpleEn: "automatically preparing passing builds so they are always ready to release",
        examples: [
          "With continuous delivery, every passing build is packaged and ready for users.",
          "Continuous delivery lets teams release small updates safely every single week."
        ],
        tr: "sürekli teslimat (CD)"
      },
      {
        phrase: "always stays deployable",
        simpleEn: "kept in a clean, passing state so it can be released to users at any time",
        examples: [
          "In GitHub Flow, the main branch always stays deployable.",
          "Because automated tests block broken merges, main always stays deployable."
        ],
        tr: "her zaman dağıtılabilir durumda kalmak"
      },
      {
        phrase: "collaboration over heroics",
        simpleEn: "working together steadily as a team instead of relying on one overworked star",
        examples: [
          "Modern engineering chooses collaboration over heroics through pair programming.",
          "Shared ownership supports collaboration over heroics when someone goes on holiday."
        ],
        tr: "kahramanlık yerine iş birliği"
      },
      {
        phrase: "blameless post-mortems",
        simpleEn: "team reviews after a failure that focus on fixing the process, not blaming people",
        examples: [
          "After the outage, we held blameless post-mortems to improve our deploy checklist.",
          "Blameless post-mortems encourage engineers to share mistakes openly and fix the process."
        ],
        tr: "suçlamasız olay sonrası değerlendirmeler"
      },
      {
        phrase: "shared ownership",
        simpleEn: "the mindset that everyone on the team cares for and can update the codebase",
        examples: [
          "Code reviews and clear READMEs build shared ownership across our whole team.",
          "With shared ownership, nobody fears editing a teammate's file when needed."
        ],
        tr: "ortak sahiplik"
      }
    ],
    miniStory: {
      intro: "Here comes Ceren! She joins a chaotic student startup where everyone pushes straight to main — and transforms it with DevOps, CI/CD, and GitHub Flow!",
      introTr: "İşte Ceren geliyor! Herkesin doğrudan main dalına push yaptığı kaotik bir öğrenci girişimine katılıyor — ve orayı DevOps, CI/CD ve GitHub Flow ile dönüştürüyor!",
      beats: [
        {
          type: "statement",
          en: "When Ceren joined the startup, developers wrote giant commits, pushed straight to main, and threw code over the wall to operations.",
          tr: "Ceren girişime katıldığında geliştiriciler dev commit'ler yazıyor, doğrudan main'e push yapıyor ve kodu operasyon ekibine duvarın üzerinden fırlatıyordu."
        },
        {
          type: "qa",
          q: "Did the startup follow DevOps or blame each other across the wall?",
          qTr: "Girişim DevOps mu uyguluyordu yoksa duvarın öbür tarafını mı suçluyordu?",
          a: "They blamed each other! Developers and operations were totally separated — slow and stressful!",
          aTr: "Birbirlerini suçluyorlardı! Geliştiriciler ve operasyon tamamen ayrıydı — yavaş ve stresliydi!"
        },
        {
          type: "statement",
          en: "Every Friday night, a broken push crashed the app, and the team shouted, 'Who broke main?!'",
          tr: "Her cuma gecesi bozuk bir push uygulamayı çökertiyordu ve ekip 'Main'i kim bozdu?!' diye bağırıyordu."
        },
        {
          type: "qa",
          q: "Should a modern team blame the person or fix the process?",
          qTr: "Modern bir ekip kişiyi mi suçlamalı yoksa süreci mi düzeltmeli?",
          a: "Fix the process, not the person! That is what blameless learning and blameless post-mortems are all about!",
          aTr: "Kişiyi değil, süreci düzelt! Suçlamasız öğrenme ve suçlamasız olay sonrası değerlendirmeler tam olarak bununla ilgilidir!"
        },
        {
          type: "statement",
          en: "Ceren introduced GitHub Flow: first create a branch from main, make small commits with clear messages, and open a pull request!",
          tr: "Ceren GitHub Flow'u tanıttı: önce main'den bir dal oluştur, net mesajlarla küçük commit'ler yap ve bir pull request aç!"
        },
        {
          type: "qa",
          q: "Did Ceren let developers push giant unreviewed changes straight to main?",
          qTr: "Ceren geliştiricilerin incelenmemiş dev değişiklikleri doğrudan main'e göndermesine izin verdi mi?",
          a: "No! Every change went on a branch with a pull request so main always stays deployable!",
          aTr: "Hayır! Main her zaman dağıtılabilir kalsın diye her değişiklik bir dalda pull request ile ilerledi!"
        },
        {
          type: "statement",
          en: "Teammates reviewed every pull request as a second pair of eyes, asking: Is it correct, readable, tested, and secure?",
          tr: "Ekip arkadaşları her pull request'i ikinci bir çift göz olarak inceledi: Doğru, okunabilir, test edilmiş ve güvenli mi?"
        },
        {
          type: "qa",
          q: "What are the three big benefits of code review?",
          qTr: "Kod incelemesinin üç büyük faydası nedir?",
          a: "Fewer bugs, shared knowledge across the team, and consistent code quality!",
          aTr: "Daha az hata, ekip genelinde paylaşılan bilgi ve tutarlı kod kalitesi!"
        },
        {
          type: "statement",
          en: "Next, Ceren added a .github/workflows/test.yml file using GitHub Actions so every push ran python -m pytest on a fresh ubuntu-latest machine!",
          tr: "Sonra Ceren GitHub Actions kullanarak her push'ta taze bir ubuntu-latest makinesinde python -m pytest çalıştıran bir .github/workflows/test.yml dosyası ekledi!"
        },
        {
          type: "qa",
          q: "What appears next to a commit on GitHub when GitHub Actions finishes?",
          qTr: "GitHub Actions bittiğinde GitHub'da commit'in yanında ne görünür?",
          a: "A green tick if all tests pass, or a red cross if any step fails!",
          aTr: "Tüm testler geçerse yeşil bir tik, herhangi bir adım başarısız olursa kırmızı bir çarpı!"
        },
        {
          type: "statement",
          en: "She connected the whole CI/CD pipeline: Commit, Build, Test, Package, Deploy — stopping automatically if any single step failed!",
          tr: "Tüm CI/CD hattını bağladı: Commit, Build, Test, Package, Deploy — tek bir adım bile başarısız olursa otomatik duracak şekilde!"
        },
        {
          type: "qa",
          q: "What do CI and CD stand for?",
          qTr: "CI ve CD neyin kısaltmasıdır?",
          a: "Continuous Integration and Continuous Delivery — or Continuous Deployment!",
          aTr: "Sürekli Entegrasyon (Continuous Integration) ve Sürekli Teslimat (Continuous Delivery) — ya da Sürekli Dağıtım!"
        },
        {
          type: "statement",
          en: "Ceren also checked licences before reusing open-source libraries and wrote a super clear README so new interns could start in ten minutes.",
          tr: "Ceren ayrıca açık kaynak kütüphaneleri yeniden kullanmadan önce lisanslarını kontrol etti ve yeni stajyerler on dakikada başlayabilsin diye çok net bir README yazdı."
        },
        {
          type: "qa",
          q: "Why did Ceren replace 'one lonely hero' with pair programming and code reviews?",
          qTr: "Ceren 'yalnız bir kahraman' yerine neden eşli programlama ve kod incelemelerini getirdi?",
          a: "Because modern culture values collaboration over heroics and shared ownership of the code!",
          aTr: "Çünkü modern kültür kahramanlık yerine iş birliğine ve kodun ortak sahipliğine değer verir!"
        },
        {
          type: "statement",
          en: "Soon Friday nights were calm, deploys happened automatically, and Ceren's team shipped faster and happier than ever before!",
          tr: "Kısa süre sonra cuma geceleri sakinleşti, dağıtımlar otomatikleşti ve Ceren'in ekibi her zamankinden daha hızlı ve mutlu şekilde sürüm yayınladı!"
        }
      ]
    },
    pov: {
      intro: "Listen to Ceren's DevOps journey across Past, Present, and Future tenses. Watch the highlighted verb forms inside [[...]]!",
      introTr: "Ceren'in DevOps yolculuğunu Geçmiş, Geniş/Şimdiki ve Gelecek zamanlarda dinle. ... içindeki vurgulanan fiil biçimlerine dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last spring, the team [[pushed]] giant broken commits directly to the main branch.",
              tr: "Geçen bahar ekip, bozuk dev commit'leri doğrudan main dalına gönderdi."
            },
            {
              en: "Ceren [[introduced]] GitHub Flow and [[created]] feature branches for every task.",
              tr: "Ceren GitHub Flow'u tanıttı ve her görev için özellik dalları oluşturdu."
            },
            {
              en: "Teammates [[reviewed]] each pull request before they [[merged]] anything into main.",
              tr: "Ekip arkadaşları herhangi bir şeyi main dalına birleştirmeden önce her pull request'i inceledi."
            },
            {
              en: "She [[set up]] GitHub Actions, which [[ran]] pytest on every single push.",
              tr: "Her tek push işleminde pytest çalıştıran GitHub Actions'ı kurdu."
            },
            {
              en: "When an outage [[happened]], they [[held]] a blameless post-mortem to fix the process.",
              tr: "Bir kesinti yaşandığında, süreci düzeltmek için suçlamasız bir olay sonrası değerlendirme yaptılar."
            },
            {
              en: "By summer, their automated CI/CD pipeline [[deployed]] safe updates every week.",
              tr: "Yaza gelindiğinde otomatik CI/CD hatları her hafta güvenli güncellemeler dağıttı."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Every day, Ceren's team [[follows]] DevOps practices from code to production.",
              tr: "Her gün Ceren'in ekibi koddan canlı ortama kadar DevOps uygulamalarını takip ediyor."
            },
            {
              en: "Developers [[open]] small pull requests so reviewers [[read]] them quickly and carefully.",
              tr: "Geliştiriciler inceleyiciler hızlı ve dikkatli okusun diye küçük pull request'ler açıyor."
            },
            {
              en: "GitHub Actions [[checks]] every push on a fresh Linux machine and [[shows]] a green tick.",
              tr: "GitHub Actions her push'u taze bir Linux makinesinde kontrol ediyor ve yeşil bir tik gösteriyor."
            },
            {
              en: "If one test [[fails]], the pipeline [[stops]] and [[notifies]] the developer immediately.",
              tr: "Tek bir test başarısız olursa, hat duruyor ve geliştiriciye hemen haber veriyor."
            },
            {
              en: "The team [[writes]] clear READMEs and [[checks]] open-source licences before reusing code.",
              tr: "Ekip kodu yeniden kullanmadan önce net README'ler yazıyor ve açık kaynak lisanslarını kontrol ediyor."
            },
            {
              en: "Their main branch always [[stays]] deployable because automation [[guards]] every merge.",
              tr: "Otomasyon her birleştirmeyi koruduğu için main dalları her zaman dağıtılabilir kalıyor."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week, Ceren [[will automate]] the package and deploy stages of the pipeline.",
              tr: "Gelecek hafta Ceren hattın paketleme ve dağıtım aşamalarını otomatikleştirecek."
            },
            {
              en: "Every new teammate [[will start]] on a branch and [[make]] small, clear commits.",
              tr: "Her yeni ekip arkadaşı bir dalda başlayacak ve küçük, net commit'ler yapacak."
            },
            {
              en: "A second pair of eyes [[will review]] every change for correctness and security.",
              tr: "İkinci bir çift göz her değişikliği doğruluk ve güvenlik için inceleyecek."
            },
            {
              en: "Continuous delivery [[will turn]] every green build into a ready-to-ship release.",
              tr: "Sürekli teslimat her yeşil derlemeyi yayınlanmaya hazır bir sürüme dönüştürecek."
            },
            {
              en: "Even as tools evolve rapidly, the team [[will keep]] learning the core fundamentals.",
              tr: "Araçlar hızla gelişse bile ekip temel mühendislik ilkelerini öğrenmeye devam edecek."
            },
            {
              en: "Nobody [[will fear]] Friday releases because small changes [[will be]] safe to undo.",
              tr: "Küçük değişiklikleri geri almak güvenli olacağı için kimse cuma sürümlerinden korkmayacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What do CI and CD stand for, and what does CI do?",
        qTr: "CI ve CD ne anlama gelir ve CI ne yapar?",
        a: "Continuous Integration / Continuous Delivery (or Deployment). CI automatically builds and tests the code on every push, stopping the pipeline if any step fails.",
        aTr: "Sürekli Entegrasyon / Sürekli Teslimat (veya Dağıtım). CI kodu her push işleminde otomatik olarak derler ve test eder; herhangi bir adım başarısız olursa hattı durdurur."
      },
      {
        q: "What are the 6 steps of GitHub Flow, and what rule keeps main healthy?",
        qTr: "GitHub Flow'un 6 adımı nelerdir ve main dalını hangi kural sağlıklı tutar?",
        a: "1) Branch from main, 2) Small commits with clear messages, 3) Open a pull request, 4) Teammate review + automatic CI tests, 5) Fix feedback & merge into main, 6) Deploy. Rule: main always stays deployable.",
        aTr: "1) main'den dal aç, 2) Net mesajlı küçük commit'ler yap, 3) Pull request aç, 4) Ekip incelemesi + otomatik CI testleri, 5) Geri bildirimi düzelt ve main'e birleştir, 6) Dağıt. Kural: main her zaman dağıtılabilir durumda kalır."
      },
      {
        q: "What is a blameless post-mortem in modern development culture?",
        qTr: "Modern geliştirme kültüründe suçlamasız olay sonrası değerlendirme (blameless post-mortem) nedir?",
        a: "A team review after a failure that focuses on fixing the process rather than blaming a person, encouraging fast feedback and honest learning.",
        aTr: "Bir arızadan sonra kişiyi suçlamak yerine süreci düzeltmeye odaklanan, hızlı geri bildirimi ve dürüst öğrenmeyi teşvik eden ekip değerlendirmesidir."
      }
    ]
  },
  {
    id: 5,
    shortTitle: "Tech Debt, Maintenance & AI",
    title: "Lesson 5: Technical Debt, Maintenance, AI Coding & Practice",
    subtitle: "How to manage technical debt, master the 4 maintenance types, use AI responsibly, and practice with the Week 12 activities",
    slideRange: "Slides 31–39 (Week 12)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Woohoo! Welcome to our final Week 12 lesson — Lesson 5! Today we talk about keeping real software healthy over years, and how to work smartly with AI coding assistants! First, meet a brilliant metaphor: Technical Debt! Taking a shortcut right now — a quick hack, no tests, no documentation — is just like taking a loan! It saves you time today, YES, but you pay interest later! Where does technical debt come from? Rushed deadlines, missing tests, outdated libraries, and copy-pasted code!",
        tr: "Harika! 12. haftanın son dersine — 5. derse — hoş geldin! Bugün gerçek yazılımı yıllar boyunca sağlıklı tutmaktan ve yapay zekâ kodlama asistanlarıyla akıllıca çalışmaktan bahsediyoruz! İlk olarak harika bir benzetmeyle tanış: Teknik Borç (Technical Debt)! Şu anda kestirme bir yol seçmek — hızlı bir yama, sıfır test, sıfır dokümantasyon — tıpkı bir kredi çekmek gibidir! Bugün sana zaman kazandırır, EVET, ama sonra faiz ödersin! Teknik borç nereden gelir? Aceleye getirilen teslim tarihleri, eksik testler, güncel olmayan kütüphaneler ve kopyala-yapıştır kod!"
      },
      {
        en: "How do you know your project has too much technical debt? Watch the symptoms! Every single change becomes slow and risky, and fixing one tiny bug suddenly creates two new bugs! How do you repay technical debt? With refactoring! Refactoring means improving the structure of your code WITHOUT changing what it does — and always backed by tests so you know nothing broke! Remember: a little intentional debt can be a smart business decision, as long as you KNOW about it and plan to repay it!",
        tr: "Projende çok fazla teknik borç olduğunu nereden anlarsın? Belirtilere bak! Her tek değişiklik yavaş ve riskli hâle gelir ve küçük bir hatayı düzeltmek birdenbire iki yeni hata yaratır! Teknik borcu nasıl geri ödersin? Yeniden düzenleme (refactoring) ile! Refactoring, kodun yaptığı şeyi DEĞİŞTİRMEDEN yapısını iyileştirmek demektir — ve hiçbir şeyin bozulmadığını bilmek için her zaman testlerle desteklenir! Unutma: küçük ve bilinçli bir borç, farkında OLDUĞUN ve geri ödemeyi planladığın sürece akıllıca bir karar olabilir!"
      },
      {
        en: "Earlier we learned maintenance is usually the largest share of a program's lifetime cost. Now learn the FOUR types of software maintenance — teachers LOVE putting these on exams! First, Corrective maintenance: fix bugs found after release. Second, Adaptive maintenance: adjust software to a new environment, like a new operating system or a new law. Third, Perfective maintenance: add new features and improve performance. Fourth, Preventive maintenance: refactor to avoid future problems — that is how you pay back technical debt!",
        tr: "Daha önce bakımın genellikle bir programın yaşam boyu maliyetinin en büyük payı olduğunu öğrenmiştik. Şimdi yazılım bakımının DÖRT türünü öğren — hocalar bunları sınavlara koymaya BAYILIR! Birincisi, Düzeltici (Corrective) bakım: sürümden sonra bulunan hataları düzeltmek. İkincisi, Uyarlayıcı (Adaptive) bakım: yazılımı yeni bir ortama — yeni bir işletim sistemi veya yeni bir yasa gibi — uyarlamak. Üçüncüsü, Geliştirici / İyileştirici (Perfective) bakım: yeni özellikler eklemek ve performansı artırmak. Dördüncüsü, Önleyici (Preventive) bakım: gelecekteki sorunları önlemek için refactoring yapmak — teknik borcu işte böyle geri ödersin!"
      },
      {
        en: "Now let us talk about the hottest topic in modern coding: AI-Assisted Coding! Tools like GitHub Copilot, Cursor, and chat assistants all produce a DRAFT. What does AI do REALLY well? It completes and generates code, explains errors and unfamiliar code, drafts tests and documentation, and suggests refactorings! That saves tons of time when you stay in the driver's seat!",
        tr: "Şimdi modern kodlamanın en sıcak konusundan bahsedelim: Yapay Zekâ Destekli Kodlama! GitHub Copilot, Cursor ve sohbet asistanları gibi araçların hepsi bir TASLAK üretir. Yapay zekâ neyi GERÇEKTEN iyi yapar? Kodu tamamlar ve üretir, hataları ve yabancı kodu açıklar, test ve dokümantasyon taslağı hazırlar ve refactoring önerileri sunar! Sürücü koltuğunda kaldığın sürece bu tonlarca zaman kazandırır!"
      },
      {
        en: "WAIT — AI also comes with serious risks! First, plausible but wrong code — remember hallucination from Week 11! It LOOKS confident and clean, yet hides subtle bugs. Second, security holes and outdated practices. Third, licence and copyright questions. Fourth, over-trust — nobody on the team actually understands the code anymore! You may have heard the phrase 'vibe coding': describing what you want and accepting the AI's code with very little review. That is fine for a throw-away prototype, yes, but it is DANGEROUS for anything that actually matters!",
        tr: "DUR — yapay zekâ ciddi risklerle de gelir! Birincisi, mantıklı görünen ama yanlış kod — 11. haftadaki halüsinasyonu hatırla! Kendinden emin ve temiz GÖRÜNÜR ama sinsi hatalar gizler. İkincisi, güvenlik açıkları ve eski uygulamalar. Üçüncüsü, lisans ve telif hakkı soruları. Dördüncüsü, aşırı güven — ekipte artık kimse kodu gerçekten anlamaz! 'Vibe coding' ifadesini duymuş olabilirsin: ne istediğini tarif etmek ve yapay zekânın kodunu neredeyse hiç incelemeden kabul etmek. Atılacak bir prototip için bu sorun değil, evet, ama gerçekten önemli olan her şey için TEHLİKELİDİR!"
      },
      {
        en: "So how do professionals work responsibly with AI-generated code? Memorize these FIVE golden rules! Rule 1: Read every line you accept — if you cannot explain it, do NOT ship it! Rule 2: Run the tests — write tests first or alongside, so you have an objective check. Rule 3: Review it just like a teammate's pull request. Rule 4: NEVER paste passwords, secret keys, or private data into a prompt! Rule 5: YOU are the author — responsibility for correctness stays with the engineer!",
        tr: "Peki profesyoneller yapay zekâ tarafından üretilen kodla nasıl sorumlu şekilde çalışır? Şu BEŞ altın kuralı ezberle! Kural 1: Kabul ettiğin her satırı oku — açıklayamıyorsan YAYINLAMA! Kural 2: Testleri çalıştır — nesnel bir kontrol olsun diye testleri önce veya kodla birlikte yaz. Kural 3: Onu tıpkı bir ekip arkadaşının pull request'i gibi incele. Kural 4: Bir isteme (prompt) ASLA şifre, gizli anahtar veya özel veri yapıştırma! Kural 5: Yazar SENSİN — doğruluk sorumluluğu mühendiste kalır!"
      },
      {
        en: "And look at what does NOT change even in the age of AI: understanding the problem, making design decisions, verifying quality, and taking responsibility! Wow — read that again! Those are the EXACT parts of Software Engineering we studied throughout all of Week 12! Tools change, but engineering thinking stays priceless.",
        tr: "Ve yapay zekâ çağında bile DEĞİŞMEYEN şeylere bak: problemi anlamak, tasarım kararları vermek, kaliteyi doğrulamak ve sorumluluk almak! Vay be — bunu tekrar oku! Bunlar tüm 12. hafta boyunca çalıştığımız Yazılım Mühendisliği parçalarının BİREBİR aynısı! Araçlar değişir ama mühendislik düşüncesi paha biçilemez kalır."
      },
      {
        en: "Now let us try the two awesome classroom activities from Week 12! Activity 1 is Plan a Mini-Project in groups of 3 to 4: design a 'student event' app! You write 5 user stories using 'As a student, I want... so that...'. You prioritise them and pick the top 3 that give the most value first. You plan a 2-week sprint, draw a Kanban board with To Do, Doing, and Done, and choose a Product Owner and a Scrum Master. Then ask: what did we leave OUT of the first sprint, and why?",
        tr: "Şimdi 12. haftadaki iki harika sınıf etkinliğini deneyelim! Etkinlik 1, 3–4 kişilik gruplarla Bir Mini Proje Planla: bir 'öğrenci etkinliği' uygulaması tasarla! 'Bir öğrenci olarak, ... istiyorum, böylece ...' kalıbıyla 5 kullanıcı hikâyesi yazarsın. Bunları önceliklendirir ve ilk olarak en çok değer veren en iyi 3 tanesini seçersin. 2 haftalık bir sprint planlar, Yapılacak / Yapılıyor / Bitti sütunlu bir Kanban panosu çizer ve bir Ürün Sahibi ile bir Scrum Master seçersin. Sonra sor: ilk sprintin DIŞINDA neyi bıraktık ve neden?"
      },
      {
        en: "Activity 2 is Break the Function! Look again at def average(numbers): return sum(numbers) / len(numbers). What tests would you write on paper? Think like an engineer: a normal case, a single element, negative numbers, an empty list, very large numbers, and even a list containing text! Remember the big truth: engineers spend as much time thinking about how code can FAIL as about how it works!",
        tr: "Etkinlik 2, Fonksiyonu Boz! def average(numbers): return sum(numbers) / len(numbers) fonksiyonuna tekrar bak. Kâğıt üzerinde hangi testleri yazardın? Bir mühendis gibi düşün: normal bir durum, tek eleman, negatif sayılar, boş liste, çok büyük sayılar ve hatta metin içeren bir liste! Büyük gerçeği unutma: mühendisler kodun nasıl çalışacağı kadar nasıl BOZULABİLECEĞİNİ düşünmeye de zaman ayırır!"
      },
      {
        en: "And here is our big Week 12 Check Your Understanding wrap-up! You already know all four answers: a sprint is a 1-to-4-week fixed iteration; CI/CD stands for Continuous Integration and Continuous Delivery or Deployment; Waterfall is risky because users see the product only at the end; and a Unit test checks one function in isolation! For deeper reading later, check classic books like Brookshear Chapter 7, Çölkesen Bölüm 9, the Agile Manifesto, the Scrum Guide, GitHub Actions docs, and The Pragmatic Programmer. Next week in Week 13: Databases and SQL — why databases, relational vs NoSQL, basic SQL, and ER diagrams! Amazing job finishing Week 12, my friend!",
        tr: "Ve işte büyük 12. Hafta Anlayışını Kontrol Et özetimiz! Dört cevabın hepsini zaten biliyorsun: sprint 1 ila 4 haftalık sabit bir yinelemedir; CI/CD Sürekli Entegrasyon ve Sürekli Teslimat/Dağıtım demektir; Şelale risklidir çünkü kullanıcılar ürünü sadece en sonunda görür; ve Birim testi tek bir fonksiyonu yalıtılmış hâlde kontrol eder! Daha sonra derin okumalar için Brookshear Bölüm 7, Çölkesen Bölüm 9, Agile Manifestosu, Scrum Kılavuzu, GitHub Actions dokümantasyonu ve The Pragmatic Programmer gibi klasik kaynaklara göz at. Gelecek hafta 13. haftada: Veritabanları ve SQL — neden veritabanları, ilişkisel vs NoSQL, temel SQL ve ER diyagramları! 12. haftayı bitirdiğin için harikasın dostum!"
      }
    ],
    vocab: [
      {
        phrase: "pay interest later",
        simpleEn: "spend extra time fixing messy shortcuts that helped you go fast earlier",
        examples: [
          "Skipping tests saves an hour today, yet you always pay interest later during updates.",
          "Technical debt works like a loan where every slow bug fix means you pay interest later."
        ],
        tr: "sonra faiz ödemek"
      },
      {
        phrase: "without changing what it does",
        simpleEn: "keeping the exact same behavior for users while cleaning up the internal code",
        examples: [
          "Refactoring improves code structure without changing what it does.",
          "Tests prove that our cleanup worked without changing what it does for customers."
        ],
        tr: "yaptığı şeyi değiştirmeden"
      },
      {
        phrase: "corrective maintenance",
        simpleEn: "updating released software to fix bugs that users discover",
        examples: [
          "Fixing a crash reported after launch is a clear example of corrective maintenance.",
          "Every healthy team schedules time for corrective maintenance right after release."
        ],
        tr: "düzeltici bakım"
      },
      {
        phrase: "preventive maintenance",
        simpleEn: "refactoring and cleaning up code today to stop future bugs and pay down tech debt",
        examples: [
          "Upgrading outdated libraries is preventive maintenance that avoids security holes.",
          "Our sprint includes one day of preventive maintenance to pay back technical debt."
        ],
        tr: "önleyici bakım"
      },
      {
        phrase: "plausible but wrong code",
        simpleEn: "AI-generated code that looks clean and convincing yet actually contains bugs",
        examples: [
          "Because AI can hallucinate, it sometimes produces plausible but wrong code.",
          "Running automated tests catches plausible but wrong code before users see it."
        ],
        tr: "mantıklı görünen ama yanlış kod"
      },
      {
        phrase: "throw-away prototype",
        simpleEn: "a quick test version meant only for learning ideas, not for real production use",
        examples: [
          "Vibe coding is fine for a throw-away prototype, but risky for a real bank app.",
          "We built a throw-away prototype in two hours just to test the button layout."
        ],
        tr: "atılacak prototip / geçici deneme sürümü"
      },
      {
        phrase: "do not ship it",
        simpleEn: "do not release code to real users until it is fully reviewed and understood",
        examples: [
          "Read every AI-generated line — if you cannot explain it, do not ship it.",
          "When tests fail on a pull request, we fix the bug and do not ship it yet."
        ],
        tr: "yayınlama / kullanıcıya gönderme"
      },
      {
        phrase: "backed by tests",
        simpleEn: "protected by automated checks that confirm nothing broke during a change",
        examples: [
          "Refactoring should always be backed by tests so you catch mistakes immediately.",
          "Our payment module cleanup went smoothly because it was backed by tests."
        ],
        tr: "testlerle desteklenmiş"
      }
    ],
    miniStory: {
      intro: "Meet Kuzey! He builds a student event app in a rush using 'vibe coding' — and learns the truth about technical debt, maintenance, and responsible AI!",
      introTr: "Kuzey ile tanış! 'Vibe coding' kullanarak aceleyle bir öğrenci etkinlik uygulaması yapıyor — ve teknik borç, bakım ile sorumlu yapay zekâ hakkındaki gerçeği öğreniyor!",
      beats: [
        {
          type: "statement",
          en: "Kuzey had a rushed deadline for a student event app, so he took shortcuts: no tests, no docs, and lots of copy-pasted code!",
          tr: "Kuzey'in bir öğrenci etkinlik uygulaması için acele bir teslim tarihi vardı, bu yüzden kestirme yollara başvurdu: sıfır test, sıfır doküman ve bolca kopyala-yapıştır kod!"
        },
        {
          type: "qa",
          q: "What happens later when you take coding shortcuts like a loan?",
          qTr: "Kredi alır gibi kodlama kestirmeleri yaptığında daha sonra ne olur?",
          a: "You pay interest later! Every change gets slow and risky, and fixing one bug creates two!",
          aTr: "Sonra faiz ödersin! Her değişiklik yavaş ve riskli olur ve bir hatayı düzeltmek iki yeni hata yaratır!"
        },
        {
          type: "statement",
          en: "Then Kuzey tried 'vibe coding' — he asked an AI assistant for a ticket scanner and accepted 400 lines without reading a single one!",
          tr: "Sonra Kuzey 'vibe coding' denedi — bir yapay zekâ asistanından bilet tarayıcı istedi ve tek satırını bile okumadan 400 satırı kabul etti!"
        },
        {
          type: "qa",
          q: "Is vibe coding safe for an app that actually matters?",
          qTr: "Vibe coding gerçekten önemli olan bir uygulama için güvenli midir?",
          a: "No! It is fine for a throw-away prototype, but dangerous for anything that matters!",
          aTr: "Hayır! Atılacak bir prototip için sorun değil ama önemli olan her şey için tehlikelidir!"
        },
        {
          type: "statement",
          en: "Worse yet, Kuzey almost pasted his team's secret database password straight into the AI chat prompt!",
          tr: "Daha da kötüsü, Kuzey ekibin gizli veritabanı şifresini neredeyse doğrudan yapay zekâ sohbet istemine yapıştırıyordu!"
        },
        {
          type: "qa",
          q: "Should you ever paste passwords, keys, or private data into an AI prompt?",
          qTr: "Bir yapay zekâ istemine hiç şifre, anahtar veya özel veri yapıştırmalı mısın?",
          a: "Never! That is rule number four of working responsibly with AI-generated code!",
          aTr: "Asla! Bu, yapay zekâ koduyla sorumlu çalışmanın dördüncü kuralıdır!"
        },
        {
          type: "statement",
          en: "The AI code looked super clean, yet it was plausible but wrong — it had a hidden hallucination and crashed whenever a student typed text instead of numbers!",
          tr: "Yapay zekâ kodu aşırı temiz görünüyordu ama mantıklı görünen yanlış bir koddu — gizli bir halüsinasyon vardı ve bir öğrenci sayı yerine metin yazdığında çöküyordu!"
        },
        {
          type: "qa",
          q: "If you cannot explain a line of AI-generated code, should you ship it?",
          qTr: "Yapay zekâ tarafından üretilen bir kod satırını açıklayamıyorsan onu yayınlamalı mısın?",
          a: "No! Read every line you accept — if you cannot explain it, do not ship it!",
          aTr: "Hayır! Kabul ettiğin her satırı oku — açıklayamıyorsan yayınlama!"
        },
        {
          type: "statement",
          en: "Kuzey stopped, took a deep breath, and wrote pytest checks for normal numbers, negative numbers, an empty list, very large numbers, and text inputs.",
          tr: "Kuzey durdu, derin bir nefes aldı ve normal sayılar, negatif sayılar, boş liste, çok büyük sayılar ve metin girdileri için pytest kontrolleri yazdı."
        },
        {
          type: "qa",
          q: "When Kuzey fixed that post-release crash, which type of maintenance was he doing?",
          qTr: "Kuzey sürüm sonrası o çökmeyi düzelttiğinde hangi tür bakım yapıyordu?",
          a: "Corrective maintenance! Fixing bugs found after release!",
          aTr: "Düzeltici bakım! Sürümden sonra bulunan hataları düzeltmek!"
        },
        {
          type: "statement",
          en: "Next, a new university privacy law passed, so Kuzey updated the app for the new rules — that was adaptive maintenance!",
          tr: "Sonra yeni bir üniversite gizlilik yasası çıktı, böylece Kuzey uygulamayı yeni kurallara uyarladı — bu uyarlayıcı bakımdı!"
        },
        {
          type: "qa",
          q: "Adding a fast dark-mode feature is which type of maintenance?",
          qTr: "Hızlı bir karanlık mod özelliği eklemek hangi tür bakımdır?",
          a: "Perfective maintenance! Adding features and improving performance!",
          aTr: "Geliştirici bakım (Perfective)! Özellik eklemek ve performansı iyileştirmek!"
        },
        {
          type: "statement",
          en: "Finally, Kuzey refactored the messy copy-pasted code — backed by tests — to avoid future bugs and pay down his technical debt.",
          tr: "Sonunda Kuzey gelecekteki hataları önlemek ve teknik borcunu ödemek için — testlerle desteklenmiş olarak — dağınık kopyala-yapıştır kodu yeniden düzenledi."
        },
        {
          type: "qa",
          q: "Who remains responsible for the correctness of AI-generated code?",
          qTr: "Yapay zekâ tarafından üretilen kodun doğruluğundan kim sorumlu kalır?",
          a: "You — the human software engineer! Always review it like a teammate's pull request!",
          aTr: "Sen — insan yazılım mühendisi! Onu her zaman bir ekip arkadaşının pull request'i gibi incele!"
        },
        {
          type: "statement",
          en: "With clean preventive maintenance and smart AI habits, Kuzey shipped a rock-solid event app — ready for Week 13's Databases and SQL!",
          tr: "Temiz önleyici bakım ve akıllı yapay zekâ alışkanlıklarıyla Kuzey kaya gibi sağlam bir etkinlik uygulaması yayınladı — 13. haftanın Veritabanları ve SQL dersine hazır!"
        }
      ]
    },
    pov: {
      intro: "Hear Kuzey's Week 12 wrap-up story in Past, Present, and Future tenses. Notice how the verbs inside [[...]] shift cleanly!",
      introTr: "Kuzey'in 12. hafta kapanış hikâyesini Geçmiş, Geniş/Şimdiki ve Gelecek zamanlarda dinle. ... içindeki fiillerin nasıl net değiştiğine dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last month, Kuzey [[rushed]] his deadline and [[built]] up lots of technical debt.",
              tr: "Geçen ay Kuzey teslim tarihine yetişmeye çalıştı ve bolca teknik borç biriktirdi."
            },
            {
              en: "He [[accepted]] AI-generated code without reading it, and a hidden bug [[broke]] the app.",
              tr: "Yapay zekâ kodunu okumadan kabul etti ve gizli bir hata uygulamayı bozdu."
            },
            {
              en: "Fixing that crash after release [[counted]] as corrective maintenance.",
              tr: "Sürümden sonra o çökmeyi düzeltmek düzeltici bakım sayıldı."
            },
            {
              en: "Later, he [[adjusted]] the software for a new privacy law through adaptive maintenance.",
              tr: "Daha sonra uyarlayıcı bakımla yazılımı yeni bir gizlilik yasasına uyarladı."
            },
            {
              en: "He [[added]] faster search with perfective maintenance to delight students.",
              tr: "Öğrencileri mutlu etmek için geliştirici bakımla daha hızlı arama ekledi."
            },
            {
              en: "Finally, he [[refactored]] the messy functions backed by tests to repay his debt.",
              tr: "Sonunda borcunu ödemek için testlerle desteklenen dağınık fonksiyonları yeniden düzenledi."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Today, Kuzey [[uses]] AI assistants to draft code, tests, and documentation.",
              tr: "Bugün Kuzey kod, test ve dokümantasyon taslağı hazırlamak için yapay zekâ asistanları kullanıyor."
            },
            {
              en: "He [[reads]] every single line and [[reviews]] AI output like a teammate's pull request.",
              tr: "Her tek satırı okuyor ve yapay zekâ çıktısını bir ekip arkadaşının pull request'i gibi inceliyor."
            },
            {
              en: "He never [[pastes]] passwords, secret keys, or private user data into a prompt.",
              tr: "Bir isteme asla şifre, gizli anahtar veya özel kullanıcı verisi yapıştırmıyor."
            },
            {
              en: "Whenever debt [[grows]], his team [[schedules]] preventive maintenance and refactoring.",
              tr: "Borç her büyüdüğünde, ekibi önleyici bakım ve refactoring planlıyor."
            },
            {
              en: "They [[test]] normal inputs, empty lists, large numbers, and text inputs carefully.",
              tr: "Normal girdileri, boş listeleri, büyük sayıları ve metin girdilerini dikkatlice test ediyorlar."
            },
            {
              en: "Kuzey [[knows]] that responsibility for correctness always [[stays]] with the engineer.",
              tr: "Kuzey doğruluk sorumluluğunun her zaman mühendiste kaldığını biliyor."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week, Kuzey's group [[will plan]] a student event app with five user stories.",
              tr: "Gelecek hafta Kuzey'in grubu beş kullanıcı hikâyesiyle bir öğrenci etkinlik uygulaması planlayacak."
            },
            {
              en: "They [[will pick]] the top three stories for a focused 2-week sprint on a Kanban board.",
              tr: "Bir Kanban panosunda odaklı bir 2 haftalık sprint için en iyi üç hikâyeyi seçecekler."
            },
            {
              en: "If they accept a small shortcut, they [[will track]] it and [[plan]] to repay it soon.",
              tr: "Küçük bir kestirme kabul ederlerse onu takip edecekler ve yakında ödemeyi planlayacaklar."
            },
            {
              en: "They [[will write]] objective tests alongside every AI-assisted feature.",
              tr: "Yapay zekâ destekli her özelliğin yanına nesnel testler yazacaklar."
            },
            {
              en: "If they cannot explain a generated line, they [[will not ship]] it to production.",
              tr: "Üretilen bir satırı açıklayamazlarsa onu canlı ortama yayınlamayacaklar."
            },
            {
              en: "Next week in Week 13, they [[will explore]] databases, SQL, and ER diagrams together!",
              tr: "Gelecek hafta 13. haftada birlikte veritabanlarını, SQL'i ve ER diyagramlarını keşfedecekler!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is technical debt, and how do teams repay it?",
        qTr: "Teknik borç nedir ve ekipler onu nasıl geri öder?",
        a: "Taking a shortcut now (quick hack, missing tests, no docs) saves time today but adds interest later as slow, risky changes. Teams repay it through refactoring backed by tests.",
        aTr: "Şimdi kestirme bir yol seçmek (hızlı yama, eksik test, sıfır doküman) bugün zaman kazandırır ama sonra yavaş ve riskli değişiklikler olarak faiz ekler. Ekipler bunu testlerle desteklenen refactoring ile geri öder."
      },
      {
        q: "Name and briefly define the 4 types of software maintenance.",
        qTr: "Yazılım bakımının 4 türünü adlandır ve kısaca tanımla.",
        a: "Corrective (fix post-release bugs), Adaptive (adjust to a new OS or law), Perfective (add features / improve performance), and Preventive (refactor to avoid future problems and repay tech debt).",
        aTr: "Düzeltici (sürüm sonrası hataları düzelt), Uyarlayıcı (yeni işletim sistemi veya yasaya uyum sağla), Geliştirici (özellik ekle / performansı artır) ve Önleyici (gelecek sorunları önlemek ve teknik borcu ödemek için refactoring yap)."
      },
      {
        q: "What are the key rules for working responsibly with AI-generated code?",
        qTr: "Yapay zekâ tarafından üretilen kodla sorumlu çalışmanın temel kuralları nelerdir?",
        a: "Read every line (do not ship what you cannot explain), run tests as an objective check, review it like a teammate's pull request, never paste passwords/keys/private data, and remember the engineer remains responsible.",
        aTr: "Her satırı oku (açıklayamadığını yayınlama), nesnel kontrol için testleri çalıştır, bir ekip arkadaşının pull request'i gibi incele, asla şifre/anahtar/özel veri yapıştırma ve sorumluluğun mühendiste kaldığını unutma."
      }
    ]
  }
];
