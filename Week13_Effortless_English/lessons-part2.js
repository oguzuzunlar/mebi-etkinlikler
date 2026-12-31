/* CEN105 Week 13: Databases & SQL — Lessons 4 to 5 (Main Lecture, Slides 22–37)
 * Effortless English style (B1, warm, conversational, repetitive)
 * Classic JS global assignment — no ES modules, no external URLs.
 */
window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "Transactions, ACID & Indexes",
    title: "Transactions, ACID Guarantees & Indexes",
    subtitle: "Keep money transfers all-or-nothing, protect concurrent users with ACID, and make searches fly with indexes.",
    slideRange: "Slides 22–24 (Main Lecture)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome back, superstar! Welcome to Lesson 4! Do you remember those two huge questions from the very start of Week 13? Question 1: two customers try to buy the very last ticket at the exact same moment — who gets it? Question 2: the power fails halfway through a bank money transfer — where did the money go? Right here in Lesson 4, we finally get the awesome answers: Transactions, ACID guarantees, and fast Indexes!",
        tr: "Tekrar hoş geldiniz süper yıldız! 4. derse hoş geldiniz! 13. haftanın en başındaki o iki dev soruyu hatırlıyor musunuz? 1. Soru: iki müşteri tam aynı anda son bileti almaya çalışıyor — kim alır? 2. Soru: bir banka para transferinin tam ortasında elektrik kesiliyor — para nereye gitti? Tam burada, 4. derste harika yanıtları alıyoruz: İşlemler (Transactions), ACID güvenceleri ve hızlı İndeksler!"
      },
      {
        en: "Let's start with Transactions — the 'all or nothing' promise! Think about sending 500 liras from Account 1 to Account 2. That transfer is actually TWO separate steps! Step 1: take 500 away from Account 1. Step 2: add 500 to Account 2. Now imagine the power goes out right after Step 1! Without a transaction, Account 1 lost 500, Account 2 received zero, and 500 liras simply vanished into thin air! Oh no!",
        tr: "İşlemler (Transactions) ile başlayalım — 'ya hep ya hiç' sözü! 1 numaralı hesaptan 2 numaralı hesaba 500 lira gönderdiğinizi düşünün. Bu transfer aslında İKİ ayrı adımdır! 1. Adım: 1 numaralı hesaptan 500'ü düş. 2. Adım: 2 numaralı hesaba 500 ekle. Şimdi tam 1. Adımdan sonra elektriğin kesildiğini hayal edin! Bir işlem olmadan 1 numaralı hesap 500 kaybetti, 2 numaralı hesap sıfır aldı ve 500 lira resmen buhar olup uçtu! Olamaz!"
      },
      {
        en: "A transaction solves this brilliantly! A transaction groups multiple SQL steps into one single unit so that ALL steps succeed together — that is called COMMIT — or NONE of them happen — that is called ROLLBACK! Look at the SQL: BEGIN; followed by UPDATE Accounts SET balance = balance - 500 WHERE id = 1; followed by UPDATE Accounts SET balance = balance + 500 WHERE id = 2; and finally COMMIT;. If anything crashes before COMMIT, the database rolls everything back like it never even started!",
        tr: "Bir işlem (transaction) bunu dahice çözer! İşlem, birden fazla SQL adımını tek bir birim hâlinde gruplar; böylece TÜM adımlar birlikte başarısız olmadan tamamlanır — buna COMMIT denir — ya da HİÇBİRİ gerçekleşmez — buna ROLLBACK denir! SQL'e bakın: BEGIN; ardından UPDATE Accounts SET balance = balance - 500 WHERE id = 1; ardından UPDATE Accounts SET balance = balance + 500 WHERE id = 2; ve sonunda COMMIT;. COMMIT'ten önce herhangi bir şey çökerse veritabanı sanki hiç başlamamış gibi her şeyi geri alır!"
      },
      {
        en: "Now meet the four famous superheroes of reliable databases: A-C-I-D! ACID stands for four iron-clad guarantees: Atomicity, Consistency, Isolation, and Durability! Say them with me slowly: Atomicity, Consistency, Isolation, Durability! Every serious bank, ticket site, and university system counts on these four promises!",
        tr: "Şimdi güvenilir veritabanlarının dört ünlü süper kahramanıyla tanışın: A-C-I-D! ACID dört sarsılmaz güvence anlamına gelir: Atomiklik (Atomicity), Tutarlılık (Consistency), İzolasyon (Isolation) ve Kalıcılık (Durability)! Benimle yavaşça söyleyin: Atomicity, Consistency, Isolation, Durability! Her ciddi banka, bilet sitesi ve üniversite sistemi bu dört söze güvenir!"
      },
      {
        en: "First, A for Atomicity: all steps happen, or none do! Just like an unbreakable unit — no half-finished transfers, no vanished money! Second, C for Consistency: the database rules always hold true, before and after every transaction — for example, a rule saying no account balance may ever become negative!",
        tr: "Birincisi, Atomicity için A: ya tüm adımlar gerçekleşir ya da hiçbiri! Tıpkı kırılmaz bir bütün gibi — yarım kalmış transfer yok, kaybolan para yok! İkincisi, Consistency için C: veritabanı kuralları her işlemden önce ve sonra daima geçerlidir — örneğin hiçbir hesap bakiyesinin asla eksiye düşemeyeceğini söyleyen bir kural!"
      },
      {
        en: "Third, I for Isolation: concurrent transactions running at the same moment do not interfere with each other! And boom — Isolation answers our last-ticket question! When two customers click 'buy' on the very last ticket together, the DBMS lets one buyer finish completely first, and the second buyer cleanly sees 'sold out'! No double-sold seat!",
        tr: "Üçüncüsü, Isolation için I: aynı anda çalışan eşzamanlı işlemler birbirine karışmaz! Ve işte — İzolasyon son bilet sorumuzu yanıtlar! İki müşteri tam aynı anda son bilete 'satın al' dediğinde DBMS önce bir alıcının işlemini tamamen bitirmesine izin verir ve ikinci alıcı net şekilde 'tükendi' yazısını görür! İki kez satılmış koltuk yok!"
      },
      {
        en: "Fourth, D for Durability: once a transaction is committed, the data survives crashes, restarts, and power failures! Together, Atomicity and Durability answer our power-failure question! Before COMMIT, nothing sticks — no half transfer. After COMMIT, the saved money is safely locked in forever, even if the lights go out one second later!",
        tr: "Dördüncüsü, Durability için D: bir işlem onaylanıp (commit) kaydedildiğinde veri çökmelerden, yeniden başlatmalardan ve elektrik kesintilerinden sağ çıkar! Atomiklik ve Kalıcılık birlikte elektrik kesintisi sorumuzu yanıtlar! COMMIT'ten önce hiçbir şey kalmaz — yarım transfer yok. COMMIT'ten sonra bir saniye sonra ışıklar sönse bile kaydedilen para sonsuza dek güvende kalır!"
      },
      {
        en: "Alright! Our database is now rock-solid and safe — but wait: what about SPEED? Suppose our Students table grows from 4 rows to 10 MILLION rows! Without any help, when you ask WHERE city = 'Rize', the database must read every single row from top to bottom! Remember Week 6? That is linear search — O(n)! Reading ten million rows one by one is way too slow!",
        tr: "Pekâlâ! Veritabanımız artık kaya gibi sağlam ve güvenli — ama durun: peki ya HIZ? Diyelim ki Students tablomuz 4 satırdan 10 MİLYON satıra büyüdü! Hiçbir yardım olmadan WHERE city = 'Rize' diye sorduğunuzda veritabanı her bir satırı baştan sona okumak zorunda kalır! 6. haftayı hatırlıyor musunuz? Bu doğrusal aramadır — O(n)! On milyon satırı tek tek okumak fazlasıyla yavaştır!"
      },
      {
        en: "That is why databases use Indexes! What is an index? An index is a sorted lookup structure — usually a tree, just like you studied in Week 7! Picture the index at the back of a thick textbook. Do you read all 800 pages just to find the word 'SQL'? No! You flip to the back index, jump straight to S, and find the exact page in two seconds! Creating an index in SQL takes one tiny line: CREATE INDEX idx_city ON Students(city);.",
        tr: "Bu yüzden veritabanları İndeksleri kullanır! İndeks nedir? İndeks, sıralı bir arama yapısıdır — genellikle tıpkı 7. haftada çalıştığınız gibi bir ağaç! Kalın bir ders kitabının arkasındaki dizini hayal edin. Sadece 'SQL' kelimesini bulmak için 800 sayfanın hepsini okur musunuz? Hayır! Arka dizini açarsınız, doğrudan S harfine atlarsınız ve tam sayfayı iki saniyede bulursunuz! SQL'de indeks oluşturmak tek bir minik satır sürer: CREATE INDEX idx_city ON Students(city);."
      },
      {
        en: "Wait — if indexes make searches and joins so blazing fast, should we put an index on EVERY column in the whole database? NO! Smart engineers always check the trade-off! Here is the cost of every index: first, it uses extra storage space on disk; second, it makes writes — INSERT, UPDATE, and DELETE — slower, because the DBMS has to update the index tree too! So follow the golden tip: only index the columns you actually search or join often!",
        tr: "Durun — indeksler aramaları ve JOIN işlemlerini bu kadar hızlı yapıyorsa, tüm veritabanındaki HER sütuna indeks koymalı mıyız? HAYIR! Akıllı mühendisler her zaman ödünleşimi (trade-off) kontrol eder! Her indeksin maliyeti şudur: birincisi, diskte ekstra depolama alanı kullanır; ikincisi, yazma işlemlerini — INSERT, UPDATE ve DELETE — yavaşlatır, çünkü DBMS'in indeks ağacını da güncellemesi gerekir! Bu yüzden altın kuralı izleyin: yalnızca gerçekten sık aradığınız veya birleştirdiğiniz sütunları indeksleyin!"
      }
    ],
    vocab: [
      {
        phrase: "all or nothing",
        simpleEn: "Every step in a group succeeds together, or not a single step takes effect.",
        examples: [
          "A bank money transfer must be all or nothing so money never disappears halfway.",
          "Transactions enforce the all or nothing rule by using COMMIT and ROLLBACK."
        ],
        tr: "ya hep ya hiç"
      },
      {
        phrase: "vanished into thin air",
        simpleEn: "Disappeared suddenly and completely with no trace left behind.",
        examples: [
          "Without transactions, a crash after step one makes 500 liras look like it vanished into thin air.",
          "Atomicity prevents money from ever vanishing into thin air during a transfer."
        ],
        tr: "buhar olup uçmak / iz bırakmadan kaybolmak"
      },
      {
        phrase: "do not interfere",
        simpleEn: "Do not mess up or overwrite each other while running at the same moment.",
        examples: [
          "Isolation guarantees that concurrent ticket purchases do not interfere with each other.",
          "Two users can update the database safely when their transactions do not interfere."
        ],
        tr: "birbirine karışmamak / müdahale etmemek"
      },
      {
        phrase: "survives crashes",
        simpleEn: "Stays safely saved on storage even if power fails or the server suddenly restarts.",
        examples: [
          "Durability means that once you commit an order, the data survives crashes.",
          "A committed transfer survives crashes because the DBMS writes it permanently."
        ],
        tr: "çökmelerden sağ çıkmak"
      },
      {
        phrase: "sold out",
        simpleEn: "No tickets or items remain available because another buyer finished purchasing first.",
        examples: [
          "The first buyer gets the last ticket, and the second buyer cleanly sees sold out.",
          "Isolation ensures nobody pays for a seat that is already sold out."
        ],
        tr: "tükendi"
      },
      {
        phrase: "sorted lookup structure",
        simpleEn: "An ordered helper structure, usually a tree, that lets the DBMS jump straight to matching rows.",
        examples: [
          "An index acts as a sorted lookup structure so SQL avoids reading every single row.",
          "Without a sorted lookup structure, searching ten million rows falls back to O(n) linear search."
        ],
        tr: "sıralı arama yapısı"
      },
      {
        phrase: "at the back of a book",
        simpleEn: "The classic comparison explaining how a database index guides you straight to the exact spot.",
        examples: [
          "A database index works just like the index at the back of a book.",
          "Instead of scanning every page, you check the list at the back of a book and jump right there."
        ],
        tr: "bir kitabın arkasındaki dizin gibi"
      },
      {
        phrase: "slower writes",
        simpleEn: "The speed cost when INSERT, UPDATE, or DELETE takes longer because indexes must also update.",
        examples: [
          "Adding too many indexes wastes storage and causes slower writes across the table.",
          "Avoid slower writes by indexing only the columns you actually search or join."
        ],
        tr: "daha yavaş yazma işlemleri"
      }
    ],
    miniStory: {
      intro: "Jump into Tolga's crazy concert-ticket and bank-transfer night — shout every answer out loud!",
      introTr: "Tolga'nın çılgın konser bileti ve banka transferi gecesine katıl — her cevabı yüksek sesle bağır!",
      beats: [
        {
          type: "statement",
          en: "Tolga tried to send 500 liras to buy the very last rock concert ticket in Istanbul.",
          tr: "Tolga İstanbul'daki son rock konser biletini almak için 500 lira göndermeye çalıştı."
        },
        {
          type: "qa",
          q: "Is a money transfer one single step or two separate steps?",
          qTr: "Bir para transferi tek bir adım mıdır yoksa iki ayrı adım mıdır?",
          a: "Two steps! Take 500 from account 1, and add 500 to account 2!",
          aTr: "İki adım! 1 numaralı hesaptan 500 al ve 2 numaralı hesaba 500 ekle!"
        },
        {
          type: "statement",
          en: "BOOM! Lightning hit the street, and the power failed right after 500 liras left Tolga's account!",
          tr: "GÜM! Sokağa yıldırım düştü ve Tolga'nın hesabından 500 lira çıktıktan hemen sonra elektrik kesildi!"
        },
        {
          type: "qa",
          q: "Did Tolga's 500 liras vanish forever?",
          qTr: "Tolga'nın 500 lirası sonsuza dek kayboldu mu?",
          a: "No! Because the bank wrapped both steps in a transaction, it ran ROLLBACK and kept his 500 safe!",
          aTr: "Hayır! Banka iki adımı bir işlem içine sardığı için ROLLBACK çalıştırdı ve 500 lirasını güvende tuttu!"
        },
        {
          type: "statement",
          en: "When the power returned, Tolga started the transfer again between BEGIN; and COMMIT;.",
          tr: "Elektrik geri geldiğinde Tolga transferi BEGIN; ve COMMIT; arasında tekrar başlattı."
        },
        {
          type: "qa",
          q: "Which ACID guarantee promises all steps happen or none do?",
          qTr: "Hangi ACID güvencesi ya tüm adımların gerçekleşeceğini ya da hiçbirinin gerçekleşmeyeceğini vaat eder?",
          a: "Atomicity! All or nothing!",
          aTr: "Atomicity (Atomiklik)! Ya hep ya hiç!"
        },
        {
          type: "statement",
          en: "At that exact second, another fan clicked 'buy' on the very same last ticket at the exact same moment!",
          tr: "Tam o saniyede başka bir hayran da aynı son bilette tam aynı anda 'satın al'a bastı!"
        },
        {
          type: "qa",
          q: "Which ACID guarantee stopped the two fans from interfering and both winning the last ticket?",
          qTr: "Hangi ACID güvencesi iki hayranın birbirine karışıp ikisinin birden son bileti almasını önledi?",
          a: "Isolation! One buyer finished first, and the other fan saw 'sold out'!",
          aTr: "Isolation (İzolasyon)! Önce bir alıcı bitirdi ve diğer hayran 'tükendi' yazısını gördü!"
        },
        {
          type: "statement",
          en: "Tolga got the ticket! Even when the ticket server restarted five minutes later, Tolga's ticket stayed safely saved!",
          tr: "Bileti Tolga aldı! Bilet sunucusu beş dakika sonra yeniden başlasa bile Tolga'nın bileti güvenle kayıtlı kaldı!"
        },
        {
          type: "qa",
          q: "Which ACID property guarantees committed data survives crashes and restarts?",
          qTr: "Hangi ACID özelliği onaylanmış verinin çökmelerden ve yeniden başlatmalardan sağ çıkacağını garanti eder?",
          a: "Durability! Once committed, the data stays safe!",
          aTr: "Durability (Kalıcılık)! Bir kez onaylandıktan sonra veri güvende kalır!"
        },
        {
          type: "statement",
          en: "And the bank rule forbidding negative balances held true the entire time thanks to Consistency!",
          tr: "Ve eksi bakiyeyi yasaklayan banka kuralı Consistency (Tutarlılık) sayesinde tüm süre boyunca geçerli kaldı!"
        },
        {
          type: "qa",
          q: "Wait — later Tolga searched 10 million tickets by city with NO index. Was that O(n) linear search fast or slow?",
          qTr: "Dur — daha sonra Tolga indekssiz 10 milyon bileti şehre göre aradı. Bu O(n) doğrusal arama hızlı mıydı yavaş mıydı?",
          a: "Super slow! Without an index, the database reads every single row — O(n) linear search!",
          aTr: "Çok yavaştı! İndeks olmadan veritabanı her satırı tek tek okur — O(n) doğrusal arama!"
        },
        {
          type: "statement",
          en: "So the ticket app engineers ran CREATE INDEX idx_city ON Tickets(city); using a sorted tree structure!",
          tr: "Bunun üzerine bilet uygulaması mühendisleri sıralı bir ağaç yapısı kullanarak CREATE INDEX idx_city ON Tickets(city); çalıştırdı!"
        },
        {
          type: "qa",
          q: "Should the engineers index every single column in the entire table just in case?",
          qTr: "Mühendisler ne olur ne olmaz diye tablodaki her bir sütuna indeks koymalı mı?",
          a: "No! Indexes cost extra storage and cause slower writes — index only columns you actually search!",
          aTr: "Hayır! İndeksler ekstra depolama maliyeti ve daha yavaş yazma yaratır — sadece gerçekten aradığınız sütunları indeksleyin!"
        },
        {
          type: "qa",
          q: "Did Tolga keep his money safe, win the last ticket, and arrive at the concert smiling?",
          qTr: "Tolga parasını güvende tutup son bileti kaptı ve konsere gülümseyerek gitti mi?",
          a: "YES! Thanks to ACID transactions and smart indexing, Tolga cheered in the front row!",
          aTr: "EVET! ACID işlemleri ve akıllı indeksleme sayesinde Tolga en ön sırada tezahürat yaptı!"
        }
      ]
    },
    pov: {
      intro: "Hear Tolga's transaction and index story across past, present, and future — notice every highlighted verb!",
      introTr: "Tolga'nın işlem ve indeks hikâyesini geçmiş, geniş ve gelecek zamanda dinle — vurgulanan her fiile dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last night, Tolga [[started]] a 500-lira transfer inside a transaction using BEGIN; and two UPDATE commands.",
              tr: "Dün gece Tolga BEGIN; ve iki UPDATE komutu kullanarak bir işlem içinde 500 liralık transfer başlattı."
            },
            {
              en: "When the power [[failed]] halfway through, the DBMS [[rolled back]] both steps automatically.",
              tr: "Tam ortada elektrik kesildiğinde, DBMS her iki adımı da otomatik olarak geri aldı."
            },
            {
              en: "When he [[retried]] successfully, COMMIT [[locked in]] the transfer and Durability [[protected]] it through a server reboot.",
              tr: "Başarıyla tekrar denediğinde, COMMIT transferi kalıcı olarak kilitledi ve Kalıcılık onu bir sunucu yeniden başlatmasında korudu."
            },
            {
              en: "Meanwhile, Isolation [[handled]] the second fan cleanly and [[displayed]] 'sold out' right away.",
              tr: "Bu arada İzolasyon ikinci hayranı temiz biçimde yönetti ve hemen 'tükendi' yazısını gösterdi."
            },
            {
              en: "Because the city column [[lacked]] an index, the database slowly [[scanned]] every row one by one.",
              tr: "City sütununda bir indeks olmadığı için veritabanı her satırı tek tek yavaşça taradı."
            },
            {
              en: "Then the team [[created]] idx_city with CREATE INDEX, and every city lookup suddenly [[flew]].",
              tr: "Sonra ekip CREATE INDEX ile idx_city indeksini oluşturdu ve her şehir araması aniden uçtu."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "A transaction [[groups]] SQL steps together so that all [[succeed]] with COMMIT or none [[stick]] with ROLLBACK.",
              tr: "Bir işlem SQL adımlarını bir arada gruplar; böylece hepsi COMMIT ile başarılı olur ya da hiçbiri ROLLBACK ile kalmaz."
            },
            {
              en: "Atomicity [[ensures]] all-or-nothing transfers, and Consistency [[keeps]] every database rule true.",
              tr: "Atomiklik ya hep ya hiç transferleri sağlar ve Tutarlılık her veritabanı kuralını doğru tutar."
            },
            {
              en: "Isolation [[stops]] concurrent transactions from colliding when two people [[buy]] the last seat.",
              tr: "İzolasyon, iki kişi son koltuğu alırken eşzamanlı işlemlerin çarpışmasını durdurur."
            },
            {
              en: "Durability [[guarantees]] that committed data [[survives]] crashes and sudden power loss.",
              tr: "Kalıcılık, onaylanan verilerin çökmelerden ve ani elektrik kesintilerinden sağ çıkacağını garanti eder."
            },
            {
              en: "An index [[acts]] like the sorted list at the back of a book and [[beats]] O(n) linear search.",
              tr: "Bir indeks kitabın arkasındaki sıralı liste gibi çalışır ve O(n) doğrusal aramayı yener."
            },
            {
              en: "Smart developers only [[index]] searched columns because extra indexes [[consume]] space and [[slow]] writes.",
              tr: "Akıllı geliştiriciler yalnızca aranan sütunları indeksler çünkü ekstra indeksler yer harcar ve yazmaları yavaşlatır."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In your real engineering apps, you [[will wrap]] every money transfer between BEGIN and COMMIT.",
              tr: "Gerçek mühendislik uygulamalarınızda her para transferini BEGIN ve COMMIT arasına saracaksınız."
            },
            {
              en: "Whenever something [[breaks]] mid-way, ROLLBACK [[will undo]] every partial step safely.",
              tr: "Yolun ortasında bir şey bozulduğunda, ROLLBACK her yarım adımı güvenle geri alacaktır."
            },
            {
              en: "ACID guarantees [[will answer]] both the last-ticket race and the sudden power-cut crash.",
              tr: "ACID güvenceleri hem son bilet yarışını hem de ani elektrik kesintisi çökmesini çözecektir."
            },
            {
              en: "As your tables [[grow]] huge, you [[will add]] tree-based indexes on key search columns.",
              tr: "Tablolarınız kocaman büyüdükçe, önemli arama sütunlarına ağaç tabanlı indeksler ekleyeceksiniz."
            },
            {
              en: "You [[will skip]] unnecessary indexes so your INSERT and UPDATE commands [[will stay]] fast.",
              tr: "INSERT ve UPDATE komutlarınızın hızlı kalması için gereksiz indekslerden kaçınacaksınız."
            },
            {
              en: "Your users [[will enjoy]] rock-solid reliability and lightning-fast search results every single day.",
              tr: "Kullanıcılarınız her gün kaya gibi sağlam güvenilirliğin ve şimşek hızında arama sonuçlarının keyfini çıkaracaktır."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "How do the ACID properties answer the two opening questions (last ticket and power failure during transfer)?",
        qTr: "ACID özellikleri iki açılış sorusunu (son bilet ve transfer sırasında elektrik kesintisi) nasıl yanıtlar?",
        a: "Isolation answers the last-ticket question (one buyer finishes first; the other sees 'sold out'). Atomicity and Durability answer the power-failure question (no partial vanished money, and committed transfers survive crashes).",
        aTr: "İzolasyon son bilet sorusunu yanıtlar (önce bir alıcı bitirir; diğeri 'tükendi' görür). Atomiklik ve Kalıcılık elektrik kesintisi sorusunu yanıtlar (yarım kalıp kaybolan para olmaz ve onaylanan transferler çökmelerden sağ çıkar)."
      },
      {
        q: "What is the purpose of BEGIN, COMMIT, and ROLLBACK in a transaction?",
        qTr: "Bir işlemde BEGIN, COMMIT ve ROLLBACK'in amacı nedir?",
        a: "BEGIN starts the transaction group, COMMIT saves all steps permanently if every step succeeds, and ROLLBACK cancels everything so none of the steps take effect if an error occurs.",
        aTr: "BEGIN işlem grubunu başlatır, her adım başarılı olursa COMMIT tüm adımları kalıcı olarak kaydeder ve bir hata çıkarsa ROLLBACK hiçbir adımın uygulanmaması için her şeyi iptal eder."
      },
      {
        q: "What is the benefit and what is the cost of creating a database index?",
        qTr: "Veritabanı indeksi oluşturmanın faydası ve maliyeti nedir?",
        a: "Benefit: searches and joins on that column become much faster than O(n) linear search (using a sorted tree structure). Cost: extra disk storage and slower writes (INSERT, UPDATE, DELETE).",
        aTr: "Fayda: o sütundaki aramalar ve JOIN'ler (sıralı bir ağaç yapısı kullanarak) O(n) doğrusal aramadan çok daha hızlı olur. Maliyet: ekstra disk depolama alanı ve daha yavaş yazma işlemleri (INSERT, UPDATE, DELETE)."
      }
    ]
  },
  {
    id: 5,
    shortTitle: "NoSQL, Cloud & AI",
    title: "NoSQL, Cloud, Analytics, AI & Lab Practice",
    subtitle: "Look beyond relational tables to NoSQL, cloud databases, warehouses, lakes, AI text-to-SQL safety, and hands-on activities.",
    slideRange: "Slides 25–37 (Main Lecture)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Yay! You made it to Lesson 5 — our grand finale of Week 13! So far, we mastered relational tables, keys, E-R diagrams, SQL queries, transactions, ACID, and indexes! Now let's zoom out and explore the huge modern world around databases: NoSQL, cloud databases, analytics warehouses and lakes, AI with databases, and our hands-on SQLite lab and library design challenge!",
        tr: "Harika! 5. derse ulaştınız — 13. haftanın büyük finaline! Şimdiye kadar ilişkisel tabloları, anahtarları, E-R diyagramlarını, SQL sorgularını, işlemleri, ACID'i ve indeksleri ustalıkla öğrendik! Şimdi biraz uzaklaşıp veritabanlarının etrafındaki dev modern dünyayı keşfedelim: NoSQL, bulut veritabanları, analitik veri ambarları ve gölleri, yapay zekâ ile veritabanları, uygulamalı SQLite laboratuvarımız ve kütüphane tasarım görevimiz!"
      },
      {
        en: "First, let's look beyond tables: NoSQL! NoSQL means 'Not Only SQL' — designed for flexible data shapes and very large scale! There are four classic types of NoSQL databases. First, Document databases like MongoDB store JSON-like documents, great for web apps and catalogues — picture one student saved as a single document: name 'Ayse' with courses ['Intro to CE', 'Calculus'] right inside! Second, Key-value stores like Redis keep key-to-value pairs in fast memory for caches and sessions. Third, Wide-column stores like Cassandra spread wide rows across many machines for time-series data. Fourth, Graph databases like Neo4j store nodes and relationships — perfect for social networks!",
        tr: "İlk olarak tabloların ötesine bakalım: NoSQL! NoSQL 'Yalnızca SQL Değil' anlamına gelir — esnek veri yapıları ve çok büyük ölçek için tasarlanmıştır! Dört klasik NoSQL veritabanı türü vardır. Birincisi, MongoDB gibi Belge (Document) veritabanları JSON benzeri belgeler saklar, web uygulamaları ve kataloglar için harikadır — tek bir belge olarak kaydedilen bir öğrenciyi hayal edin: name 'Ayse' ve courses ['Intro to CE', 'Calculus'] doğrudan içinde! İkincisi, Redis gibi Anahtar-değer (Key-value) depoları önbellekler ve oturumlar için hızlı bellekte anahtar→değer çiftleri tutar. Üçüncüsü, Cassandra gibi Geniş sütunlu (Wide-column) depolar zaman serisi verileri için geniş satırları birçok makineye yayar. Dördüncüsü, Neo4j gibi Grafik (Graph) veritabanları düğümleri ve ilişkileri saklar — sosyal ağlar için mükemmeldir!"
      },
      {
        en: "So when do you pick Relational (SQL) versus NoSQL? Let's compare them simply! Relational uses a fixed schema with tables, connects data with JOINs, gives strong ACID guarantees, usually scales to a bigger server first, and speaks standard SQL. NoSQL uses flexible shapes like documents or graphs, embeds data or connects it in the app, varies in guarantees (often relaxed for speed), is built to spread across many machines, and each product speaks its own language! Here is the golden rule of thumb: START with a relational database unless you have a clear reason not to — and remember, many real systems use BOTH together!",
        tr: "Peki ne zaman İlişkisel (SQL) ve ne zaman NoSQL seçersiniz? Basitçe karşılaştıralım! İlişkisel veritabanı tablolarla sabit bir şema kullanır, veriyi JOIN'lerle bağlar, güçlü ACID güvenceleri verir, genellikle önce daha büyük bir sunucuyla ölçeklenir ve standart SQL konuşur. NoSQL ise belgeler veya grafikler gibi esnek şekiller kullanır, veriyi gömer veya uygulamada bağlar, güvenceleri değişkendir (hız için çoğu zaman esnetilir), birçok makineye yayılmak üzere yapılmıştır ve her ürün kendi dilini konuşur! İşte altın kural: aksini yapmak için net bir nedeniniz yoksa İLİŞKİSEL bir veritabanıyla başlayın — ve unutmayın, birçok gerçek sistem İKİSİNİ birlikte kullanır!"
      },
      {
        en: "Next, where do modern databases actually run? Often in the CLOUD! Instead of buying, installing, and babysitting your own server, you rent a managed database. The cloud provider handles installation, backups, patches, replication, and scaling for you! Famous cloud databases include Amazon RDS, Google Cloud SQL, Azure SQL Database, and MongoDB Atlas. The trade-off? Convenience and reliability versus monthly cost and dependence on one provider. Under the hood — just like Week 9! — virtual machines and containers power it all. Less machine to manage, more time for your product!",
        tr: "Sırada: modern veritabanları gerçekte nerede çalışır? Çoğu zaman BULUTTA! Kendi sunucunuzu satın almak, kurmak ve bakımını yapmak yerine yönetilen bir veritabanı kiralarsınız. Bulut sağlayıcısı sizin için kurulumu, yedeklemeleri, yamaları, çoğaltmayı ve ölçeklendirmeyi yönetir! Ünlü bulut veritabanları arasında Amazon RDS, Google Cloud SQL, Azure SQL Database ve MongoDB Atlas bulunur. Ödünleşim nedir? Kolaylık ve güvenilirliğe karşılık aylık maliyet ve tek bir sağlayıcıya bağımlılık. Arka planda ise — tıpkı 9. haftadaki gibi! — her şeye sanal makineler ve konteynerler güç verir. Yönetilecek daha az makine, ürününüze ayrılacak daha fazla zaman!"
      },
      {
        en: "Now notice two very different database jobs: day-to-day work versus big-picture analysis! Day-to-day operations are called OLTP — many small reads and writes, like placing an online order right now inside your operational database. Big historical analysis is called OLAP — a few huge reads across years of history, like checking sales trends over five years! OLAP lives inside two famous homes: a Data Warehouse for structured historical data (like BigQuery, Snowflake, or Redshift), or a Data Lake storing raw data of every kind in cheap storage (like Amazon S3 or Azure Data Lake) — which often feeds AI and machine learning from Week 11!",
        tr: "Şimdi birbirinden çok farklı iki veritabanı görevine dikkat edin: günlük işler ve büyük resim analizi! Günlük işlemler OLTP olarak adlandırılır — şimdiki bir çevrimiçi siparişi operasyonel veritabanınıza kaydetmek gibi çok sayıda küçük okuma ve yazma. Büyük tarihsel analiz ise OLAP olarak adlandırılır — beş yıllık satış eğilimlerini kontrol etmek gibi yılların geçmişi üzerinde birkaç dev okuma! OLAP iki ünlü evde yaşar: yapılandırılmış tarihsel veriler için bir Veri Ambarı (BigQuery, Snowflake veya Redshift gibi), ya da her tür ham veriyi ucuz depolamada saklayan bir Veri Gölü (Amazon S3 veya Azure Data Lake gibi) — ki bu genellikle 11. haftadaki yapay zekâ ve makine öğrenimini besler!"
      },
      {
        en: "Wait — speaking of Week 11, how do AI and databases work together today? First, Text-to-SQL! An LLM can turn plain English like 'How many students are from Rize?' straight into a SQL query! Second, Vector Databases store numeric 'fingerprints' — called embeddings — of text and images so apps can find similar items quickly, often paired with LLMs! Yet listen closely to the Week 11 risks: an AI might write a wrong join or filter, invent a fake column name, generate a destructive DELETE, or leak private data into a prompt!",
        tr: "Durun — 11. haftadan söz açılmışken, yapay zekâ ve veritabanları bugün nasıl birlikte çalışır? Birincisi, Text-to-SQL! Bir LLM 'Rize'den kaç öğrenci var?' gibi düz bir soruyu doğrudan SQL sorgusuna çevirebilir! İkincisi, Vektör Veritabanları metinlerin ve görsellerin sayısal 'parmak izlerini' — embedding adı verilen — saklar; böylece uygulamalar benzer öğeleri hızla bulabilir, genellikle LLM'lerle birlikte kullanılır! Ancak 11. hafta risklerine dikkatle kulak verin: bir yapay zekâ yanlış bir JOIN veya filtre yazabilir, sahte bir sütun adı uydurabilir, yıkıcı bir DELETE üretebilir veya özel verileri bir isteme (prompt) sızdırabilir!"
      },
      {
        en: "So follow these three safe habits whenever you let AI help with SQL! Habit 1: ALWAYS read the generated query with your own eyes before running it! Habit 2: use a read-only account or safe test data so nothing real gets wiped! Habit 3: check the answer on a tiny example — just like our 4-student School database — where you can verify the result in your head!",
        tr: "Bu yüzden yapay zekânın SQL konusunda yardım etmesine izin verdiğinizde bu üç güvenli alışkanlığı izleyin! 1. Alışkanlık: üretilen sorguyu çalıştırmadan önce HER ZAMAN kendi gözlerinizle okuyun! 2. Alışkanlık: gerçek hiçbir şey silinmesin diye salt okunur (read-only) bir hesap veya güvenli test verisi kullanın! 3. Alışkanlık: yanıtı tıpkı 4 öğrencili Okul veritabanımız gibi sonucu zihninizden doğrulayabileceğiniz küçük bir örnek üzerinde kontrol edin!"
      },
      {
        en: "Now let's review Activity 1 — SQL in your terminal using SQLite! You open your database with sqlite3 school.db, turn on friendly display with .headers on and .mode column, inspect with .tables, and exit with .quit. After creating Students, Courses, and Enrollments and inserting our rows, you solve five tasks: (1) Students from Rize returns Ayse and Zeynep; (2) Courses with credits >= 4 returns Calculus and Physics; (3) Average grade for Intro to CE (course_id 101) returns 78.33; (4) JOIN prints every student name next to their course title!",
        tr: "Şimdi 1. Etkinliği — terminalinizde SQLite ile SQL'i — gözden geçirelim! Veritabanınızı sqlite3 school.db ile açarsınız, .headers on ve .mode column ile okunabilir görünümü açarsınız, .tables ile incelersiniz ve .quit ile çıkarsınız. Students, Courses ve Enrollments tablolarını oluşturup satırlarımızı ekledikten sonra beş görevi çözersiniz: (1) Rize'den öğrenciler Ayşe ve Zeynep'i döndürür; (2) credits >= 4 olan dersler Calculus ve Physics'i döndürür; (3) Intro to CE (course_id 101) ortalama notu 78.33 döndürür; (4) JOIN her öğrenci adını ders başlığının yanında yazdırır!"
      },
      {
        en: "And oh, remember Task 5 of Activity 1 — the hilarious, unforgettable lesson! You run UPDATE Students SET city = 'X'; with NO WHERE clause, then check SELECT * FROM Students;! What happened? ALL four students now live in X — no WHERE, no mercy! To start over cleanly after Task 5, you simply type .quit, delete school.db, and repeat the setup! And in Activity 2 — designing a library system on paper — you need Books (with its PK), Members (with its PK), and because member-to-book borrowing is many-to-many (N–M), you create a Loans junction table storing foreign keys to both Book and Member plus the loan date!",
        tr: "Ve ah, 1. Etkinliğin 5. Görevini hatırlayın — komik ve unutulmaz ders! WHERE yan tümcesi OLMADAN UPDATE Students SET city = 'X'; çalıştırırsınız ve sonra SELECT * FROM Students; ile kontrol edersiniz! Ne oldu? Dört öğrencinin HEPSİ artık X şehrinde yaşıyor — WHERE yoksa merhamet de yok! 5. Görevden sonra temiz şekilde baştan başlamak için .quit yazar, school.db dosyasını siler ve kurulumu tekrarlarsınız! Ve 2. Etkinlikte — kâğıt üzerinde bir kütüphane sistemi tasarlamak — Books (kendi PK'si ile), Members (kendi PK'si ile) tablolarına ihtiyacınız vardır ve üye-kitap ödünç alma ilişkisi çoka-çok (N–M) olduğu için hem Book hem Member için yabancı anahtarları artı ödünç tarihini saklayan bir Loans bağlantı tablosu oluşturursunuz!"
      },
      {
        en: "Let's wrap up Week 13 with pride! Today you mastered database versus DBMS, why plain files fail, relational tables, primary and foreign keys, E-R diagrams, junction tables, SQL queries, transactions and ACID, indexes, NoSQL, cloud databases, warehouses and lakes, and safe AI workflows! For extra practice, check Brookshear Chapter 9, Çölkesen Bölüm 11, SQLBolt, SQL Murder Mystery, and the SQLite documentation. And get excited for Week 14 next week: Cybersecurity — the CIA triad, phishing, SQL injection, DDoS, passwords and authentication, encryption basics, OWASP Top 10, and CS50 Cybersecurity! Great job, friends!",
        tr: "13. haftayı gururla tamamlayalım! Bugün veritabanı ve DBMS farkını, düz dosyaların neden yetersiz kaldığını, ilişkisel tabloları, birincil ve yabancı anahtarları, E-R diyagramlarını, bağlantı tablolarını, SQL sorgularını, işlemleri ve ACID'i, indeksleri, NoSQL'i, bulut veritabanlarını, veri ambarlarını ve göllerini ve güvenli yapay zekâ alışkanlıklarını öğrendiniz! Ek pratik için Brookshear Bölüm 9, Çölkesen Bölüm 11, SQLBolt, SQL Murder Mystery ve SQLite belgelerine göz atabilirsiniz. Ve gelecek hafta 14. hafta için heyecanlanın: Siber Güvenlik — CIA üçlüsü, oltalama (phishing), SQL enjeksiyonu, DDoS, parolalar ve kimlik doğrulama, şifreleme temelleri, OWASP Top 10 ve CS50 Cybersecurity! Harika iş çıkardınız arkadaşlar!"
      }
    ],
    vocab: [
      {
        phrase: "flexible structure",
        simpleEn: "Data layouts that can easily change shape without forcing every record to match fixed columns.",
        examples: [
          "NoSQL databases offer a flexible structure for web apps with changing catalogues.",
          "Unlike fixed SQL tables, a document store gives you flexible structure right away."
        ],
        tr: "esnek yapı"
      },
      {
        phrase: "rule of thumb",
        simpleEn: "A simple, practical guideline that usually gives you the right starting choice.",
        examples: [
          "Our rule of thumb is simple: start with a relational database unless you have a clear reason not to.",
          "Following this rule of thumb helps beginners avoid unnecessary complexity."
        ],
        tr: "pratik genel kural"
      },
      {
        phrase: "under the hood",
        simpleEn: "Behind the scenes — the hidden layers that actually make a cloud service run.",
        examples: [
          "Under the hood, managed cloud databases run on virtual machines and containers.",
          "You focus on your app while the cloud provider manages everything under the hood."
        ],
        tr: "arka planda / perde arkasında"
      },
      {
        phrase: "day-to-day operations",
        simpleEn: "Normal, frequent everyday tasks like placing an order or updating one grade (OLTP).",
        examples: [
          "Operational databases handle day-to-day operations such as many small reads and writes.",
          "We keep day-to-day operations separate from five-year sales trend reports."
        ],
        tr: "günlük işlemler"
      },
      {
        phrase: "raw data",
        simpleEn: "Unprocessed files and information of every kind kept cheaply inside a data lake.",
        examples: [
          "A data lake stores raw data of every kind in cheap storage for future analysis.",
          "Machine learning projects often train on raw data collected inside a data lake."
        ],
        tr: "ham veri"
      },
      {
        phrase: "numeric fingerprints",
        simpleEn: "Lists of numbers called embeddings that capture the meaning of text or images inside vector databases.",
        examples: [
          "Vector databases store numeric fingerprints of text so apps can search by similarity.",
          "LLMs pair well with numeric fingerprints when looking up related documents."
        ],
        tr: "sayısal parmak izleri"
      },
      {
        phrase: "read-only account",
        simpleEn: "A safe login that allows SELECT queries but blocks DELETE, UPDATE, or DROP.",
        examples: [
          "When testing AI-generated SQL, always connect with a read-only account first.",
          "A read-only account prevents an accidental DELETE from erasing real records."
        ],
        tr: "salt okunur hesap"
      },
      {
        phrase: "no WHERE, no mercy",
        simpleEn: "A memorable warning that forgetting WHERE lets UPDATE or DELETE hit every row in the table.",
        examples: [
          "In Task 5, all four students moved to X — no WHERE, no mercy!",
          "Developers laugh about no WHERE, no mercy until it happens to their own test database."
        ],
        tr: "WHERE yoksa merhamet de yok"
      }
    ],
    miniStory: {
      intro: "Come along with Asli as she chooses databases, tests AI queries, and runs her SQLite lab — answer out loud fast!",
      introTr: "Aslı'nın veritabanı seçimi, yapay zekâ sorgusu testi ve SQLite laboratuvarı macerasına katıl — hızlıca yüksek sesle yanıtla!",
      beats: [
        {
          type: "statement",
          en: "Asli got hired as a junior engineer at a huge online bookstore that sells millions of books every month.",
          tr: "Aslı her ay milyonlarca kitap satan dev bir çevrimiçi kitapçıda genç mühendis olarak işe başladı."
        },
        {
          type: "qa",
          q: "Asli wanted to store flexible JSON-like book catalogues — which NoSQL type fits best?",
          qTr: "Aslı esnek JSON benzeri kitap kataloglarını saklamak istedi — hangi NoSQL türü en iyi uyar?",
          a: "A Document database, like MongoDB! It stores JSON-like documents cleanly.",
          aTr: "MongoDB gibi bir Belge (Document) veritabanı! JSON benzeri belgeleri temizce saklar."
        },
        {
          type: "statement",
          en: "Next, her team needed super-fast in-memory caches and user sessions — so they added Redis, a key-value store!",
          tr: "Sonra ekibi süper hızlı bellek içi önbellekler ve kullanıcı oturumları istedi — bu yüzden bir anahtar-değer deposu olan Redis'i eklediler!"
        },
        {
          type: "qa",
          q: "For orders and payments needing strong ACID guarantees, did Asli throw away SQL completely?",
          qTr: "Güçlü ACID güvenceleri gerektiren siparişler ve ödemeler için Aslı SQL'i tamamen çöpe attı mı?",
          a: "No! Many real systems use BOTH relational SQL and NoSQL together!",
          aTr: "Hayır! Birçok gerçek sistem hem ilişkisel SQL'i hem de NoSQL'i BİRLİKTE kullanır!"
        },
        {
          type: "statement",
          en: "Instead of buying servers, the bookstore rented Amazon RDS in the cloud so the provider handled backups and patches.",
          tr: "Kitapçı sunucu satın almak yerine sağlayıcının yedekleri ve yamaları yönetmesi için bulutta Amazon RDS kiraladı."
        },
        {
          type: "qa",
          q: "What is the main trade-off of using a managed cloud database?",
          qTr: "Yönetilen bir bulut veritabanı kullanmanın temel ödünleşimi nedir?",
          a: "Convenience and reliability versus cost and dependence on one provider!",
          aTr: "Kolaylık ve güvenilirliğe karşılık maliyet ve tek bir sağlayıcıya bağımlılık!"
        },
        {
          type: "statement",
          en: "Later, her boss asked for five-year sales trends — huge historical reads — NOT day-to-day order placement.",
          tr: "Daha sonra patronu günlük sipariş girişi DEĞİL, beş yıllık satış eğilimlerini — dev tarihsel okumaları — istedi."
        },
        {
          type: "qa",
          q: "Are five-year sales trends OLTP or OLAP?",
          qTr: "Beş yıllık satış eğilimleri OLTP midir yoksa OLAP mıdır?",
          a: "OLAP! Analysis over history lives in a data warehouse or a data lake!",
          aTr: "OLAP! Geçmiş üzerindeki analizler bir veri ambarında veya veri gölünde yaşar!"
        },
        {
          type: "statement",
          en: "On Friday, Asli asked an AI LLM to generate a SQL query from plain English — Text-to-SQL!",
          tr: "Cuma günü Aslı bir yapay zekâ LLM'inden düz İngilizce bir cümleden SQL sorgusu üretmesini istedi — Text-to-SQL!"
        },
        {
          type: "qa",
          q: "Did Asli run the AI's SQL query blindly on the real database?",
          qTr: "Aslı yapay zekânın SQL sorgusunu gerçek veritabanında körü körüne çalıştırdı mı?",
          a: "NO way! She read the query first and used a read-only account and test data!",
          aTr: "Asla! Önce sorguyu okudu ve salt okunur bir hesap ile test verisi kullandı!"
        },
        {
          type: "statement",
          en: "To recommend similar books by meaning, the bookstore added a vector database storing numeric fingerprints called embeddings!",
          tr: "Anlamca benzer kitaplar önermek için kitapçı embedding adı verilen sayısal parmak izlerini saklayan bir vektör veritabanı ekledi!"
        },
        {
          type: "qa",
          q: "In SQLite lab Task 5, what happened when Asli tested UPDATE Students SET city = 'X'; with no WHERE?",
          qTr: "SQLite laboratuvarı 5. Görevde Aslı WHERE olmadan UPDATE Students SET city = 'X'; denediğinde ne oldu?",
          a: "ALL four students ended up living in X! No WHERE, no mercy!",
          aTr: "Dört öğrencinin HEPSİ X şehrinde yaşamaya başladı! WHERE yoksa merhamet de yok!"
        },
        {
          type: "statement",
          en: "Finally, in Activity 2, Asli designed a library system with Books, Members, and Loans on paper.",
          tr: "Son olarak 2. Etkinlikte Aslı kâğıt üzerinde Books, Members ve Loans tablolarıyla bir kütüphane sistemi tasarladı."
        },
        {
          type: "qa",
          q: "What type of relationship connects Members and Books in a library system?",
          qTr: "Bir kütüphane sisteminde Üyeler (Members) ile Kitaplar (Books) arasında hangi tür ilişki vardır?",
          a: "Many-to-many (N–M)! So Loans works as the junction table with both foreign keys and the date!",
          aTr: "Çoka-çok (N–M)! Bu yüzden Loans her iki yabancı anahtarı ve tarihi tutan bağlantı tablosu olarak çalışır!"
        },
        {
          type: "qa",
          q: "Did Asli crush Week 13 and feel excited for Week 14 Cybersecurity?",
          qTr: "Aslı 13. haftayı harika bitirip 14. hafta Siber Güvenlik için heyecanlandı mı?",
          a: "YES! Asli was ready to learn phishing, SQL injection, and encryption next week!",
          aTr: "EVET! Aslı gelecek hafta oltalama, SQL enjeksiyonu ve şifreleme öğrenmeye hazırdı!"
        }
      ]
    },
    pov: {
      intro: "Hear Asli's modern database journey in past, present, and future — watch the highlighted verbs carefully!",
      introTr: "Aslı'nın modern veritabanı yolculuğunu geçmiş, geniş ve gelecek zamanda dinle — vurgulanan fiilleri dikkatle izle!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last week, Asli [[compared]] relational SQL databases against flexible NoSQL stores like MongoDB and Redis.",
              tr: "Geçen hafta Aslı ilişkisel SQL veritabanlarını MongoDB ve Redis gibi esnek NoSQL depolarıyla karşılaştırdı."
            },
            {
              en: "Her team [[rented]] a cloud database so the provider [[handled]] backups, patches, and scaling.",
              tr: "Ekibi sağlayıcının yedekleri, yamaları ve ölçeklendirmeyi yönetmesi için bir bulut veritabanı kiraladı."
            },
            {
              en: "They [[separated]] everyday OLTP orders from five-year OLAP trends inside a data warehouse.",
              tr: "Günlük OLTP siparişlerini bir veri ambarındaki beş yıllık OLAP eğilimlerinden ayırdılar."
            },
            {
              en: "When an LLM [[suggested]] a SQL query, Asli [[inspected]] every line before she [[ran]] it.",
              tr: "Bir LLM bir SQL sorgusu önerdiğinde, Aslı sorguyu çalıştırmadan önce her satırını inceledi."
            },
            {
              en: "During Activity 1 Task 5, she [[forgot]] WHERE on purpose, and all four students [[moved]] to city X.",
              tr: "1. Etkinlik 5. Görev sırasında bilerek WHERE'i unuttu ve dört öğrencinin hepsi X şehrine taşındı."
            },
            {
              en: "In Activity 2, she [[drew]] the Loans junction table connecting Books and Members cleanly.",
              tr: "2. Etkinlikte Books ve Members tablolarını temizce bağlayan Loans bağlantı tablosunu çizdi."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "NoSQL [[stands]] for 'Not Only SQL' and [[serves]] apps that [[need]] flexible structure and huge scale.",
              tr: "NoSQL 'Yalnızca SQL Değil' anlamına gelir ve esnek yapı ile dev ölçeğe ihtiyaç duyan uygulamalara hizmet eder."
            },
            {
              en: "Many real engineering teams [[follow]] the rule of thumb: [[start]] with SQL, then [[add]] NoSQL where needed.",
              tr: "Birçok gerçek mühendislik ekibi genel kuralı izler: SQL ile başlayın, sonra gereken yere NoSQL ekleyin."
            },
            {
              en: "Managed cloud databases [[reduce]] server work because virtual machines and containers [[run]] under the hood.",
              tr: "Yönetilen bulut veritabanları sunucu işini azaltır çünkü arka planda sanal makineler ve konteynerler çalışır."
            },
            {
              en: "Data warehouses [[store]] structured history, while data lakes [[hold]] raw data that often [[feeds]] AI models.",
              tr: "Veri ambarları yapılandırılmış geçmişi saklar, veri gölleri ise genellikle yapay zekâ modellerini besleyen ham veriyi tutar."
            },
            {
              en: "Vector databases [[save]] numeric embeddings so LLM apps quickly [[find]] similar text and images.",
              tr: "Vektör veritabanları sayısal embedding'leri kaydeder; böylece LLM uygulamaları benzer metin ve görselleri hızla bulur."
            },
            {
              en: "Careful engineers [[test]] Text-to-SQL queries on small examples and [[use]] read-only accounts.",
              tr: "Dikkatli mühendisler Text-to-SQL sorgularını küçük örneklerde test eder ve salt okunur hesaplar kullanır."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In your future projects, you [[will choose]] SQL or NoSQL based on your real data shape and rules.",
              tr: "Gelecekteki projelerinizde gerçek veri şeklinize ve kurallarınıza göre SQL veya NoSQL seçeceksiniz."
            },
            {
              en: "You [[will rent]] cloud databases when you [[want]] less machine maintenance and more product time.",
              tr: "Daha az makine bakımı ve daha fazla ürün zamanı istediğinizde bulut veritabanları kiralayacaksınız."
            },
            {
              en: "Whenever you [[need]] multi-year analytics, you [[will reach]] for a warehouse or a data lake instead of OLTP.",
              tr: "Çok yıllık analitiğe ihtiyaç duyduğunuzda OLTP yerine bir veri ambarına veya veri gölüne yöneleceksiniz."
            },
            {
              en: "AI assistants [[will help]] you write SQL faster, and your safe habits [[will prevent]] bad deletes and leaks.",
              tr: "Yapay zekâ asistanları SQL'i daha hızlı yazmanıza yardım edecek ve güvenli alışkanlıklarınız kötü silmeleri ve sızıntıları önleyecek."
            },
            {
              en: "Next week in Week 14, you [[will explore]] Cybersecurity — including SQL injection, phishing, and encryption.",
              tr: "Gelecek hafta 14. haftada SQL enjeksiyonu, oltalama ve şifreleme dâhil Siber Güvenliği keşfedeceksiniz."
            },
            {
              en: "After finishing Week 13, you [[will design]] and [[query]] databases with real confidence.",
              tr: "13. haftayı bitirdikten sonra veritabanlarını gerçek bir özgüvenle tasarlayacak ve sorgulayacaksınız."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What are the four types of NoSQL databases, and what is the rule of thumb for choosing SQL vs NoSQL?",
        qTr: "Dört NoSQL veritabanı türü nedir ve SQL ile NoSQL seçerken pratik kural nedir?",
        a: "Document (MongoDB), Key-value (Redis), Wide-column (Cassandra), and Graph (Neo4j). Rule of thumb: start with a relational (SQL) database unless you have a clear reason not to; many real systems use both.",
        aTr: "Belge (MongoDB), Anahtar-değer (Redis), Geniş sütunlu (Cassandra) ve Grafik (Neo4j). Pratik kural: aksini yapmak için net bir nedeniniz yoksa ilişkisel (SQL) bir veritabanıyla başlayın; birçok gerçek sistem ikisini birlikte kullanır."
      },
      {
        q: "What is the difference between OLTP (operational database) and OLAP (warehouse or data lake)?",
        qTr: "OLTP (operasyonel veritabanı) ile OLAP (veri ambarı veya veri gölü) arasındaki fark nedir?",
        a: "OLTP handles day-to-day work with many small reads and writes (like placing an order). OLAP handles analysis with a few huge reads over history (like five-year sales trends), living in a structured data warehouse (BigQuery, Snowflake, Redshift) or a raw-data lake (Amazon S3, Azure Data Lake).",
        aTr: "OLTP çok sayıda küçük okuma ve yazma ile günlük işleri yürütür (sipariş vermek gibi). OLAP ise geçmiş üzerinde birkaç dev okuma ile analiz yapar (beş yıllık satış eğilimleri gibi) ve yapılandırılmış veri ambarında (BigQuery, Snowflake, Redshift) veya ham veri gölünde (Amazon S3, Azure Data Lake) yaşar."
      },
      {
        q: "Name three safe habits to follow when using AI Text-to-SQL with a database.",
        qTr: "Bir veritabanıyla yapay zekâ Text-to-SQL kullanırken uyulması gereken üç güvenli alışkanlığı söyleyin.",
        a: "1) Always read the generated SQL query before running it (watch for wrong joins, invented column names, or destructive DELETEs). 2) Use a read-only account or test data to avoid damage and privacy leaks. 3) Verify the answer on a small example like the School database.",
        aTr: "1) Üretilen SQL sorgusunu çalıştırmadan önce her zaman okuyun (yanlış JOIN'lere, uydurma sütun adlarına veya yıkıcı DELETE'lere dikkat edin). 2) Hasar ve gizlilik sızıntısını önlemek için salt okunur hesap veya test verisi kullanın. 3) Yanıtı Okul veritabanı gibi küçük bir örnek üzerinde doğrulayın."
      }
    ]
  }
];
