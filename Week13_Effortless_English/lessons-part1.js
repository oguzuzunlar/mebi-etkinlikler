/* CEN105 Week 13: Databases & SQL — Lessons 1 to 3 (Main Lecture, Slides 1–21)
 * Effortless English style (B1, warm, conversational, repetitive)
 * Classic JS global assignment — no ES modules, no external URLs.
 */
window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "DB Design & Keys",
    title: "Database Design, Keys & E-R Diagrams",
    subtitle: "How apps store data safely, why plain files fail, and how tables connect together.",
    slideRange: "Slides 1–11 (Main Lecture)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Welcome back, friends! Welcome to Week 13 of Introduction to Computer Engineering with Kevser Nur Çoğalmış! Last week, in Week 12, we talked about software engineering — how teams plan, build, test, and deliver software. This week, on December 9, 2026, we move to a super exciting topic: Databases and SQL! Think about it: next week is Week 14, Cybersecurity, and Week 15 is Engineering Ethics, Law and Society. Every single system you plan, build, test, and deploy needs a safe home for its data!",
        tr: "Tekrar hoş geldiniz arkadaşlar! Kevser Nur Çoğalmış ile Bilgisayar Mühendisliğine Giriş dersinin 13. haftasına hoş geldiniz! Geçen hafta, 12. haftada yazılım mühendisliğini — ekiplerin yazılımı nasıl planladığını, geliştirdiğini, test ettiğini ve teslim ettiğini — konuştuk. Bu hafta, 9 Aralık 2026'da harika bir konuya geçiyoruz: Veritabanları ve SQL! Bir düşünün: gelecek hafta 14. hafta Siber Güvenlik ve 15. hafta Mühendislik Etiği, Hukuk ve Toplum olacak. Planladığınız, geliştirdiğiniz, test ettiğiniz ve yayınladığınız her sistemin verilerini saklayacak güvenli bir eve ihtiyacı vardır!"
      },
      {
        en: "Look at the apps you use every single day! Your grades in the university system, your bank balance, your messages in a chat app, and the shopping cart in an online store — ALL of them live inside databases! Now stop and think about two huge questions. First, two customers click 'buy' on the very last concert ticket at the exact same moment — who gets it? Second, the power suddenly fails halfway through a money transfer — where did the money go? A real database must answer BOTH questions correctly, every single time!",
        tr: "Her gün kullandığınız uygulamalara bakın! Üniversite sistemindeki notlarınız, banka bakiyeniz, sohbet uygulamasındaki mesajlarınız ve çevrimiçi mağazadaki alışveriş sepetiniz — HEPSİ veritabanlarında yaşar! Şimdi durup iki büyük soru üzerine düşünün. Birincisi, iki müşteri tam aynı anda son konser biletinde 'satın al'a basarsa bileti kim alır? İkincisi, bir para transferinin tam ortasında elektrik kesilirse para nereye gitmiştir? Gerçek bir veritabanı HER İKİ soruyu da her seferinde doğru yanıtlamak zorundadır!"
      },
      {
        en: "So what is a database, and what is a DBMS? Let's make it super simple! A database is an organized collection of data, stored so that it can be searched, updated, and shared easily. And a DBMS — a Database Management System — is the smart software that manages the database! It handles storage, queries, security, and backups for you. Famous examples include PostgreSQL, MySQL, SQLite, Microsoft SQL Server, and Oracle.",
        tr: "Peki veritabanı nedir ve DBMS nedir? Çok basit hâle getirelim! Veritabanı, kolayca aranabilecek, güncellenebilecek ve paylaşılabilecek şekilde saklanan düzenli bir veri koleksiyonudur. DBMS — yani Veritabanı Yönetim Sistemi — ise veritabanını yöneten akıllı yazılımdır! Sizin için depolamayı, sorguları, güvenliği ve yedeklemeleri yürütür. Ünlü örnekler arasında PostgreSQL, MySQL, SQLite, Microsoft SQL Server ve Oracle vardır."
      },
      {
        en: "Here is a super important rule to remember: applications NEVER touch the data files directly! Instead, the application asks the DBMS, and the DBMS does the hard work safely. And notice SQLite! SQLite is a small, lightweight database engine living right inside phones, browsers, and thousands of apps — and it is the exact database engine you will use in today's lab!",
        tr: "Hatırlamanız gereken çok önemli bir kural var: uygulamalar veri dosyalarına ASLA doğrudan dokunmaz! Bunun yerine uygulama DBMS'ten ister ve DBMS zor işi güvenli bir şekilde yapar. Ve SQLite'a dikkat edin! SQLite, telefonların, tarayıcıların ve binlerce uygulamanın tam içinde yaşayan küçük, hafif bir veritabanı motorudur — ve bugünkü laboratuvarda kullanacağınız veritabanı motorunun ta kendisidir!"
      },
      {
        en: "Wait a second — maybe you are thinking, 'Why not just use plain text files or spreadsheets?' Great question! Plain files create five big problems. First, the same data gets copied in many places, while a DBMS keeps one shared copy with no duplication. Second, wrong values easily slip into plain files, while a DBMS uses rules to check entries for integrity. Third, anyone who gets a file can see everything, while a DBMS gives per-user permissions. Fourth, simultaneous edits overwrite each other, while a DBMS provides concurrency control. Fifth, changing a file's layout breaks programs, while a DBMS keeps programs independent of storage! With a DBMS, you say WHAT you want, and the system decides HOW to get it!",
        tr: "Bir saniye — belki 'Neden sadece düz metin dosyaları veya hesap tabloları kullanmayalım?' diye düşünüyorsunuzdur. Harika soru! Düz dosyalar beş büyük sorun yaratır. Birincisi, aynı veri birçok yere kopyalanır; oysa DBMS tekrar olmadan tek bir paylaşılan kopya tutar. İkincisi, düz dosyalara yanlış değerler kolayca sızar; DBMS ise bütünlük için girişleri kurallarla kontrol eder. Üçüncüsü, dosyayı alan herkes her şeyi görür; DBMS ise kullanıcı başına izinler verir. Dördüncüsü, eşzamanlı düzenlemeler birbirinin üzerine yazar; DBMS ise eşzamanlılık kontrolü sağlar. Beşincisi, dosya düzenini değiştirmek programları bozar; DBMS ise programları depolamadan bağımsız tutar! Bir DBMS ile siz NE istediğinizi söylersiniz, sistem onu NASIL getireceğine karar verir!"
      },
      {
        en: "Now let's meet the star of database history: the Relational Model! E. F. Codd proposed this brilliant model back in 1970, and today — more than fifty years later — it is still the most widely used model in the world! In the relational model, data lives inside neat tables. Each row is one record, and each column is one attribute. Look at our Students table: it has 4 rows and 4 columns — id, name, city, and age. Row 1 is Ayse from Rize, age 19. Row 2 is Mehmet from Trabzon, age 20. Row 3 is Zeynep from Rize, age 21. Row 4 is Can from Ankara, age 19. Clean, clear, and easy to read!",
        tr: "Şimdi veritabanı tarihinin yıldızıyla tanışalım: İlişkisel Model! E. F. Codd bu parlak modeli 1970 yılında önerdi ve bugün — elli yıldan fazla zaman sonra — hâlâ dünyada en yaygın kullanılan modeldir! İlişkisel modelde veriler düzenli tabloların içinde yaşar. Her satır bir kayıt, her sütun ise bir özelliktir. Öğrenciler (Students) tablomuza bakalım: 4 satır ve 4 sütunu var — id, name, city ve age. 1. satır Rize'den 19 yaşındaki Ayşe. 2. satır Trabzon'dan 20 yaşındaki Mehmet. 3. satır Rize'den 21 yaşındaki Zeynep. 4. satır Ankara'dan 19 yaşındaki Can. Temiz, net ve okunması çok kolay!"
      },
      {
        en: "How do we connect tables safely without losing track of who is who? We use two kinds of keys: Primary Keys and Foreign Keys! A primary key — PK for short — uniquely identifies each row in a table. It is never repeated and never empty! For example, id in Students is a primary key: Ayse is 1, Mehmet is 2, Zeynep is 3. A foreign key — FK for short — is a column that points to another table's primary key. In Enrollments, student_id is a foreign key pointing right back to Students.id! And here is the magic: the DBMS refuses any foreign key value that does not exist — so if someone tries to add an enrollment for student 99, the DBMS says NO!",
        tr: "Kimin kim olduğunu karıştırmadan tabloları nasıl güvenli bir şekilde bağlarız? İki tür anahtar kullanırız: Birincil Anahtarlar ve Yabancı Anahtarlar! Birincil anahtar — kısaca PK — bir tablodaki her satırı benzersiz biçimde tanımlar. Asla tekrarlanmaz ve asla boş bırakılmaz! Örneğin Students tablosundaki id bir birincil anahtardır: Ayşe 1, Mehmet 2, Zeynep 3'tür. Yabancı anahtar — kısaca FK — ise başka bir tablonun birincil anahtarını işaret eden sütundur. Enrollments tablosundaki student_id doğrudan Students.id'yi gösteren bir yabancı anahtardır! Ve işte sihir burada: DBMS var olmayan hiçbir yabancı anahtar değerini kabul etmez — yani biri 99 numaralı öğrenci için kayıt eklemeye çalışırsa DBMS HAYIR der!"
      },
      {
        en: "Tables can have three main types of relationships! First, one-to-one (1–1): one row matches exactly one row, like a person and a passport. Second, one-to-many (1–N): one row matches many rows, like one instructor who teaches many courses — each course has just one instructor. Third, many-to-many (N–M): many rows match many rows, like students and courses! A student takes many courses, and each course has many students. Remember this: many-to-many relationships always need special care!",
        tr: "Tablolar üç temel ilişki türüne sahip olabilir! Birincisi, bire-bir (1–1): bir satır tam olarak bir satırla eşleşir, tıpkı bir kişi ile bir pasaport gibi. İkincisi, bire-çok (1–N): bir satır birçok satırla eşleşir, tıpkı birçok ders veren bir öğretim elemanı gibi — her dersin tek bir öğretim elemanı vardır. Üçüncüsü, çoka-çok (N–M): birçok satır birçok satırla eşleşir, tıpkı öğrenciler ve dersler gibi! Bir öğrenci birçok ders alır ve her dersin birçok öğrencisi vardır. Şunu unutmayın: çoka-çok ilişkiler her zaman özel dikkat gerektirir!"
      },
      {
        en: "Before we build any real tables, smart engineers draw a plan! That plan is called an E-R diagram — an Entity-Relationship diagram — and it works just like a blueprint for a house! A rectangle represents an entity, which is a kind of thing we store, like Instructor, Course, or Student. A diamond represents a relationship, showing how those entities connect, such as 'teaches' (1–N) between Instructor and Course, or 'enrolls in' (M–N) between Student and Course. Always draw your diagram first!",
        tr: "Gerçek tabloları oluşturmadan önce akıllı mühendisler bir plan çizer! Bu plana E-R diyagramı — Varlık-İlişki diyagramı — denir ve tıpkı bir evin mimari planı gibi çalışır! Bir dikdörtgen bir varlığı temsil eder; yani Instructor, Course veya Student gibi sakladığımız bir şey türünü. Bir eşkenar dörtgen ise bir ilişkiyi gösterir; Instructor ile Course arasındaki 'teaches' (1–N) veya Student ile Course arasındaki 'enrolls in' (M–N) gibi bu varlıkların nasıl bağlandığını anlatır. Her zaman önce diyagramınızı çizin!"
      },
      {
        en: "Now, how do we turn an E-R diagram into real tables? Follow three simple rules! Rule 1: each entity becomes a table, its attributes become columns, and you pick a primary key. Rule 2: for a 1–N relationship, put the primary key of the '1' side into the 'N' side as a foreign key — so Course gets an instructor_id column! Rule 3: for an N–M relationship, create a junction table whose key combines both primary keys! That is why we create Enrollments with student_id, course_id, and grade! Why? Because a single column cannot hold a list of courses — only one value per cell! So each enrollment becomes its own clean row. In our School running example, Students has 4 rows, Courses has 3 courses (101 Intro to CE with 3 credits, 102 Calculus with 4 credits, 103 Physics with 4 credits), and Enrollments has 6 grade records — and every SQL query in today's lesson uses these three tables!",
        tr: "Peki bir E-R diyagramını gerçek tablolara nasıl dönüştürürüz? Üç basit kuralı izleyin! 1. Kural: her varlık bir tablo olur, özellikleri sütunlara dönüşür ve bir birincil anahtar seçersiniz. 2. Kural: 1–N ilişkisi için '1' tarafının birincil anahtarını 'N' tarafına yabancı anahtar olarak koyarsınız — böylece Course tablosu bir instructor_id sütunu alır! 3. Kural: N–M ilişkisi için anahtarı her iki birincil anahtarı birleştiren bir bağlantı (junction) tablosu oluşturursunuz! Bu yüzden student_id, course_id ve grade sütunlarıyla Enrollments tablosunu kurarız! Neden mi? Çünkü tek bir sütun bir ders listesi tutamaz — her hücrede yalnızca tek bir değer olur! Böylece her ders kaydı kendi temiz satırına dönüşür. Okul (School) örnek veritabanımızda Students tablosunda 4 satır, Courses tablosunda 3 ders (101 Intro to CE - 3 kredi, 102 Calculus - 4 kredi, 103 Physics - 4 kredi) ve Enrollments tablosunda 6 not kaydı vardır — ve bugünkü dersteki tüm SQL sorguları bu üç tabloyu kullanır!"
      }
    ],
    vocab: [
      {
        phrase: "organized collection of data",
        simpleEn: "Information kept in a neat, structured way so you can easily search, update, and share it.",
        examples: [
          "A university system stores an organized collection of data about students and grades.",
          "Instead of scattered notes, our team built an organized collection of data inside a database."
        ],
        tr: "düzenli veri koleksiyonu"
      },
      {
        phrase: "touch the data files directly",
        simpleEn: "Open or change raw storage files without asking the DBMS software first.",
        examples: [
          "Modern apps never touch the data files directly because that causes bugs and corruption.",
          "The DBMS protects security so users cannot touch the data files directly."
        ],
        tr: "veri dosyalarına doğrudan dokunmak"
      },
      {
        phrase: "concurrency control",
        simpleEn: "A system rule that stops two users from overwriting each other when editing at the same time.",
        examples: [
          "Concurrency control makes sure two buyers do not both get the last concert ticket.",
          "Plain text files fail in busy apps because they have no concurrency control."
        ],
        tr: "eşzamanlılık kontrolü"
      },
      {
        phrase: "uniquely identifies each row",
        simpleEn: "Gives one exact, never-repeated ID value to every single record in a table.",
        examples: [
          "A student ID number uniquely identifies each row in the Students table.",
          "Because a primary key uniquely identifies each row, it can never be empty or repeated."
        ],
        tr: "her satırı benzersiz olarak tanımlamak"
      },
      {
        phrase: "points to another table",
        simpleEn: "Stores a value that links directly to a primary key in a different table.",
        examples: [
          "The student_id foreign key points to another table called Students.",
          "If a value points to another table row that does not exist, the DBMS rejects it."
        ],
        tr: "başka bir tabloyu işaret etmek"
      },
      {
        phrase: "like a blueprint",
        simpleEn: "A clear plan you draw first before building the real system or tables.",
        examples: [
          "An E-R diagram works like a blueprint before you create a single table.",
          "Just like a blueprint guides a builder, good design guides every database developer."
        ],
        tr: "mimari plan gibi"
      },
      {
        phrase: "junction table",
        simpleEn: "An extra bridge table that splits a many-to-many relationship into clean individual rows.",
        examples: [
          "Enrollments is a junction table connecting students and courses together.",
          "We need a junction table because one student takes many courses and each course has many students."
        ],
        tr: "bağlantı tablosu (ara tablo)"
      },
      {
        phrase: "one value per cell",
        simpleEn: "The relational rule saying a single box in a table must hold only one piece of data, not a list.",
        examples: [
          "Relational tables follow the rule of one value per cell, so we cannot stuff three courses into one box.",
          "Keeping one value per cell makes searching and counting grades simple and reliable."
        ],
        tr: "hücre başına tek değer"
      }
    ],
    miniStory: {
      intro: "Listen closely to Derya's crazy campus club disaster — answer every question out loud fast!",
      introTr: "Derya'nın çılgın kampüs kulübü felaketini dikkatle dinle — her soruyu yüksek sesle hızlıca yanıtla!",
      beats: [
        {
          type: "statement",
          en: "Derya ran a huge coding club at her university, and she kept every single member's info inside one giant plain text file on her laptop.",
          tr: "Derya üniversitesinde kocaman bir kodlama kulübü yönetiyordu ve her üyenin bilgisini dizüstü bilgisayarındaki dev bir düz metin dosyasında tutuyordu."
        },
        {
          type: "qa",
          q: "Did Derya use a proper DBMS at the start?",
          qTr: "Derya başlangıçta düzgün bir DBMS kullanıyor muydu?",
          a: "No! She did not use a DBMS! She only used one messy plain text file.",
          aTr: "Hayır! Bir DBMS kullanmıyordu! Sadece dağınık tek bir düz metin dosyası kullanıyordu."
        },
        {
          type: "statement",
          en: "One crazy Tuesday, two club helpers edited the file at the exact same moment, and half the records got overwritten and vanished!",
          tr: "Çılgın bir salı günü iki kulüp yardımcısı dosyayı tam aynı anda düzenledi ve kayıtların yarısı üzerine yazılıp kayboldu!"
        },
        {
          type: "qa",
          q: "Why did those records disappear when both helpers edited together?",
          qTr: "İki yardımcı aynı anda düzenleyince kayıtlar neden kayboldu?",
          a: "Because a plain file has no concurrency control! Simultaneous edits overwrite each other.",
          aTr: "Çünkü düz dosyada eşzamanlılık kontrolü yoktur! Eşzamanlı düzenlemeler birbirinin üzerine yazar."
        },
        {
          type: "statement",
          en: "Derya yelled, 'Enough!' and immediately drew an E-R diagram on the whiteboard like a blueprint, with rectangles for Members and Workshops.",
          tr: "Derya 'Yeter!' diye bağırdı ve hemen beyaz tahtaya bir mimari plan gibi Members ve Workshops dikdörtgenleriyle bir E-R diyagramı çizdi."
        },
        {
          type: "qa",
          q: "Did Derya build the tables before drawing a plan?",
          qTr: "Derya tabloları plan çizmeden önce mi oluşturdu?",
          a: "No way! She drew the E-R diagram first — like a blueprint — before creating the tables.",
          aTr: "Asla! Tabloları oluşturmadan önce bir mimari plan gibi E-R diyagramını çizdi."
        },
        {
          type: "statement",
          en: "Next, she realized every member joined many workshops, and every workshop had many members — a classic many-to-many relationship!",
          tr: "Sonra her üyenin birçok atölyeye katıldığını ve her atölyenin birçok üyesi olduğunu fark etti — klasik bir çoka-çok ilişki!"
        },
        {
          type: "qa",
          q: "Could Derya just stuff a list of workshops inside one cell of the Members table?",
          qTr: "Derya bir atölye listesini Members tablosunun tek bir hücresine sıkıştırabilir miydi?",
          a: "No! Relational tables keep one value per cell! A column cannot hold a list of workshops.",
          aTr: "Hayır! İlişkisel tablolar hücre başına tek değer tutar! Bir sütun atölye listesi tutamaz."
        },
        {
          type: "statement",
          en: "So Derya created a junction table called Registrations combining member_id and workshop_id as foreign keys!",
          tr: "Bunun üzerine Derya, member_id ve workshop_id alanlarını yabancı anahtar olarak birleştiren Registrations adlı bir bağlantı tablosu oluşturdu!"
        },
        {
          type: "qa",
          q: "What kind of relationship needed the Registrations junction table?",
          qTr: "Registrations bağlantı tablosuna hangi tür ilişki ihtiyaç duydu?",
          a: "A many-to-many relationship! N-to-M relationships always need a junction table.",
          aTr: "Çoka-çok bir ilişki! N–M ilişkiler her zaman bir bağlantı tablosuna ihtiyaç duyar."
        },
        {
          type: "statement",
          en: "Later that night, a sleepy helper tried to add a registration for member number 99, who did not even exist in the Members table!",
          tr: "O gece daha sonra uykulu bir yardımcı, Members tablosunda hiç var olmayan 99 numaralı üye için kayıt eklemeye çalıştı!"
        },
        {
          type: "qa",
          q: "What did Derya's brand-new DBMS do when member 99 appeared?",
          qTr: "99 numaralı üye ortaya çıktığında Derya'nın yepyeni DBMS'i ne yaptı?",
          a: "It refused the entry immediately! A DBMS rejects any foreign key value that does not exist.",
          aTr: "Girişi hemen reddetti! Bir DBMS var olmayan herhangi bir yabancı anahtar değerini reddeder."
        },
        {
          type: "statement",
          en: "Derya gave every member a unique primary key that was never repeated and never empty.",
          tr: "Derya her üyeye asla tekrarlanmayan ve asla boş olmayan benzersiz bir birincil anahtar verdi."
        },
        {
          type: "qa",
          q: "Can a primary key ever be empty or shared by two members?",
          qTr: "Bir birincil anahtar hiç boş olabilir mi veya iki üye tarafından paylaşılabilir mi?",
          a: "Never! A primary key is never repeated and never empty.",
          aTr: "Asla! Bir birincil anahtar asla tekrarlanmaz ve asla boş bırakılmaz."
        },
        {
          type: "qa",
          q: "In the end, was Derya happy with SQLite and her new relational tables?",
          qTr: "Sonunda Derya, SQLite ve yeni ilişkisel tablolarından memnun muydu?",
          a: "YES! Derya smiled brightly because her data was finally safe, clean, and organized!",
          aTr: "EVET! Derya kocaman gülümsedi çünkü verileri sonunda güvenli, temiz ve düzenliydi!"
        }
      ]
    },
    pov: {
      intro: "Hear the exact same story of building the school database in three different times — pay attention to the highlighted verbs!",
      introTr: "Okul veritabanını kurma hikâyesini üç farklı zamanda dinle — vurgulanan fiillere dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last month, our team [[stored]] all student information in plain files, and duplicates quickly [[appeared]] everywhere.",
              tr: "Geçen ay ekibimiz tüm öğrenci bilgilerini düz dosyalarda sakladı ve kopyalar hızla her yerde ortaya çıktı."
            },
            {
              en: "Two assistants [[edited]] the same file at once, so they accidentally [[overwrote]] important exam grades.",
              tr: "İki asistan aynı dosyayı aynı anda düzenledi, böylece yanlışlıkla önemli sınav notlarının üzerine yazdılar."
            },
            {
              en: "Then we [[drew]] a clear E-R diagram on paper and [[mapped]] every entity to its own relational table.",
              tr: "Sonra kâğıda net bir E-R diyagramı çizdik ve her varlığı kendi ilişkisel tablosuna dönüştürdük."
            },
            {
              en: "We [[assigned]] a unique primary key to Students and Courses so no two rows ever [[shared]] the same ID.",
              tr: "Hiçbir iki satırın aynı ID'yi paylaşmaması için Students ve Courses tablolarına benzersiz birer birincil anahtar atadık."
            },
            {
              en: "Because students and courses [[formed]] a many-to-many link, we [[built]] the Enrollments junction table.",
              tr: "Öğrenciler ve dersler çoka-çok bir bağ oluşturduğu için Enrollments bağlantı tablosunu kurduk."
            },
            {
              en: "When someone [[entered]] student 99 by mistake, the DBMS immediately [[refused]] that invalid foreign key.",
              tr: "Biri yanlışlıkla 99 numaralı öğrenciyi girdiğinde, DBMS o geçersiz yabancı anahtarı hemen reddetti."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, our applications [[ask]] the DBMS for data and never [[touch]] the raw files directly.",
              tr: "Her gün uygulamalarımız veriyi DBMS'ten ister ve ham dosyalara asla doğrudan dokunmaz."
            },
            {
              en: "The relational model [[keeps]] data inside neat tables where each row [[holds]] one clear record.",
              tr: "İlişkisel model veriyi, her satırın tek bir net kayıt tuttuğu düzenli tablolarda saklar."
            },
            {
              en: "A primary key uniquely [[identifies]] each student, and it never [[repeats]] or [[stays]] empty.",
              tr: "Bir birincil anahtar her öğrenciyi benzersiz olarak tanımlar ve asla tekrarlanmaz veya boş kalmaz."
            },
            {
              en: "Foreign keys [[connect]] the tables safely and [[stop]] broken references before they [[cause]] trouble.",
              tr: "Yabancı anahtarlar tabloları güvenli şekilde bağlar ve bozuk başvuruları sorun çıkarmadan önce durdurur."
            },
            {
              en: "The Enrollments junction table [[stores]] one value per cell, so every grade [[gets]] its own clean row.",
              tr: "Enrollments bağlantı tablosu hücre başına tek değer saklar, böylece her not kendi temiz satırını alır."
            },
            {
              en: "Our lightweight SQLite engine [[protects]] the school database while students [[practice]] right on their laptops.",
              tr: "Hafif SQLite motorumuz okul veritabanını korurken, öğrenciler doğrudan dizüstü bilgisayarlarında pratik yapar."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next semester, you [[will design]] an E-R diagram like a blueprint before you [[create]] any table.",
              tr: "Gelecek dönem, herhangi bir tablo oluşturmadan önce bir mimari plan gibi E-R diyagramı tasarlayacaksınız."
            },
            {
              en: "You [[will choose]] strong primary keys and [[check]] every relationship carefully on paper first.",
              tr: "Güçlü birincil anahtarlar seçeceksiniz ve önce kâğıt üzerinde her ilişkiyi dikkatlice kontrol edeceksiniz."
            },
            {
              en: "Whenever you [[spot]] a one-to-many link, you [[will place]] the foreign key on the many side.",
              tr: "Ne zaman bire-çok bir bağ görürseniz, yabancı anahtarı çok tarafına yerleştireceksiniz."
            },
            {
              en: "Whenever two entities [[share]] a many-to-many link, you [[will build]] a clean junction table.",
              tr: "Ne zaman iki varlık çoka-çok bir bağ paylaşırsa, temiz bir bağlantı tablosu kuracaksınız."
            },
            {
              en: "Your DBMS [[will block]] invalid student IDs and [[keep]] simultaneous edits from colliding.",
              tr: "DBMS'iniz geçersiz öğrenci ID'lerini engelleyecek ve eşzamanlı düzenlemelerin çarpışmasını önleyecek."
            },
            {
              en: "Because of this smart design, your future apps [[will stay]] reliable, safe, and easy to grow.",
              tr: "Bu akıllı tasarım sayesinde gelecekteki uygulamalarınız güvenilir, emniyetli ve büyütülmesi kolay kalacaktır."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the main difference between a database and a DBMS?",
        qTr: "Veritabanı ile DBMS arasındaki temel fark nedir?",
        a: "A database is the organized collection of data itself, while a DBMS is the software that manages storage, queries, security, permissions, and backups — applications ask the DBMS instead of touching files directly.",
        aTr: "Veritabanı düzenli veri koleksiyonunun kendisidir; DBMS ise depolamayı, sorguları, güvenliği, izinleri ve yedeklemeleri yöneten yazılımdır — uygulamalar dosyalara doğrudan dokunmak yerine DBMS'ten ister."
      },
      {
        q: "What is a foreign key, and what happens if you insert a foreign key value that does not exist?",
        qTr: "Yabancı anahtar nedir ve var olmayan bir yabancı anahtar değeri eklerseniz ne olur?",
        a: "A foreign key is a column pointing to another table's primary key (like Enrollments.student_id pointing to Students.id). The DBMS refuses an invalid value that does not exist, such as an enrollment for student 99.",
        aTr: "Yabancı anahtar, başka bir tablonun birincil anahtarını işaret eden sütundur (Enrollments.student_id'nin Students.id'yi işaret etmesi gibi). DBMS, 99 numaralı öğrenci için kayıt gibi var olmayan geçersiz değerleri reddeder."
      },
      {
        q: "Students and courses have what type of relationship, and how do we store it in tables?",
        qTr: "Öğrenciler ve dersler hangi tür ilişkiye sahiptir ve bunu tablolarda nasıl saklarız?",
        a: "They have a many-to-many (N–M) relationship. Because each cell holds only one value, we create a junction table (Enrollments) combining both primary keys: (student_id, course_id, grade).",
        aTr: "Çoka-çok (N–M) ilişkisine sahiptirler. Her hücre yalnızca tek bir değer tuttuğu için her iki birincil anahtarı birleştiren bir bağlantı tablosu (Enrollments) oluştururuz: (student_id, course_id, grade)."
      }
    ]
  },
  {
    id: 2,
    shortTitle: "SQL Tables & Filtering",
    title: "SQL Basics, Creating Tables & Filtering",
    subtitle: "Write your first SQL commands to build databases, define tables, and ask sharp questions with SELECT and WHERE.",
    slideRange: "Slides 12–17 (Main Lecture)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome to Lesson 2, friends! Now that our School database is designed neatly on paper, it is time to actually TALK to the DBMS! How do we talk to a relational database? With SQL — Structured Query Language! SQL was born at IBM back in the 1970s under the name SEQUEL, and ANSI standardized it in 1986. Today, almost every relational database speaks SQL: PostgreSQL, MySQL, SQLite, SQL Server, and Oracle — with only tiny dialect differences!",
        tr: "2. derse hoş geldiniz arkadaşlar! Okul veritabanımız kâğıt üzerinde düzenli biçimde tasarlandığına göre, artık DBMS ile gerçekten KONUŞMA zamanı! İlişkisel bir veritabanıyla nasıl konuşuruz? SQL — Yapılandırılmış Sorgu Dili — ile! SQL 1970'lerde IBM'de SEQUEL adıyla doğdu ve 1986'da ANSI tarafından standartlaştırıldı. Bugün neredeyse her ilişkisel veritabanı SQL konuşur: PostgreSQL, MySQL, SQLite, SQL Server ve Oracle — yalnızca küçük lehçe farklarıyla!"
      },
      {
        en: "Here is what makes SQL feel so wonderfully effortless: SQL is a DECLARATIVE language! That means you simply describe WHAT you want, not HOW to search through bytes on a disk to find it! SQL statements fall into three clear families. First, structure statements like CREATE DATABASE and CREATE TABLE. Second, statements that change data: INSERT, UPDATE, and DELETE. Third, statements that ask questions: SELECT!",
        tr: "SQL'i bu kadar zahmetsiz hissettiren şey şudur: SQL BİLDİRİMSEL (declarative) bir dildir! Bu, veriyi diskteki baytlar arasında NASIL arayacağınızı değil, sadece NE istediğinizi tarif ettiğiniz anlamına gelir! SQL ifadeleri üç net aileye ayrılır. Birincisi, CREATE DATABASE ve CREATE TABLE gibi yapı ifadeleri. İkincisi, veri değiştiren ifadeler: INSERT, UPDATE ve DELETE. Üçüncüsü, soru soran ifadeler: SELECT!"
      },
      {
        en: "Okay, let's take our very first step! One DBMS server can hold many separate databases at the same time — so first you create one, and then you select it! In MySQL, you type CREATE DATABASE school; to make an empty database, and then USE school; to tell the DBMS, 'Hey, every statement after this is about the school database!' You can also run SHOW DATABASES; to list all databases on the server.",
        tr: "Pekâlâ, ilk adımımızı atalım! Tek bir DBMS sunucusu aynı anda birçok ayrı veritabanını tutabilir — bu yüzden önce bir tane oluşturur, sonra onu seçersiniz! MySQL'de boş bir veritabanı yapmak için CREATE DATABASE school; yazarsınız, ardından DBMS'e 'Hey, bundan sonraki her ifade school veritabanıyla ilgili!' demek için USE school; yazarsınız. Sunucudaki tüm veritabanlarını listelemek için SHOW DATABASES; da çalıştırabilirsiniz."
      },
      {
        en: "Notice the small dialect differences across popular engines! In PostgreSQL, you create with CREATE DATABASE school; and select with backslash-c school. In SQLite — the lightweight engine we use in lab — it is even simpler: you type sqlite3 school.db in your terminal, and that single file IS the database! Remember that difference for exams and lab work!",
        tr: "Popüler motorlar arasındaki küçük lehçe farklarına dikkat edin! PostgreSQL'de CREATE DATABASE school; ile oluşturur ve \\c school ile seçersiniz. Laboratuvarda kullandığımız hafif motor SQLite'ta ise daha da basittir: terminalinize sqlite3 school.db yazarsınız ve o tek dosya veritabanının KENDİSİDİR! Sınavlar ve laboratuvar çalışmaları için bu farkı unutmayın!"
      },
      {
        en: "Now our empty database is waiting — let's build the structure inside it! We do this with CREATE TABLE. Look at this classic example: CREATE TABLE Students, followed by parentheses containing id INTEGER PRIMARY KEY, name TEXT, city TEXT, and age INTEGER, ending with a semicolon! That single command names the table, lists every column, and sets each column's data type. Developers or database administrators normally run this once when setting up a system.",
        tr: "Artık boş veritabanımız bekliyor — şimdi içindeki yapıyı kuralım! Bunu CREATE TABLE ile yaparız. Şu klasik örneğe bakın: CREATE TABLE Students, ardından parantez içinde id INTEGER PRIMARY KEY, name TEXT, city TEXT ve age INTEGER, sonunda da noktalı virgül! Bu tek komut tabloya adını verir, her sütunu listeler ve her sütunun veri tipini belirler. Geliştiriciler veya veritabanı yöneticileri bunu genellikle sistemi kurarken bir kez çalıştırır."
      },
      {
        en: "Remember two important acronyms here: DDL and DML! Statements that create or change the STRUCTURE of tables — like CREATE TABLE, ALTER TABLE, and DROP TABLE — are called DDL, Data Definition Language. Statements that change the DATA rows inside those tables — like INSERT, UPDATE, and DELETE — are called DML, Data Manipulation Language. Structure equals DDL; data equals DML!",
        tr: "Burada iki önemli kısaltmayı hatırlayın: DDL ve DML! Tabloların YAPISINI oluşturan veya değiştiren ifadeler — CREATE TABLE, ALTER TABLE ve DROP TABLE gibi — DDL, yani Veri Tanımlama Dili olarak adlandırılır. O tabloların içindeki VERİ satırlarını değiştiren ifadeler — INSERT, UPDATE ve DELETE gibi — ise DML, yani Veri İşleme Dili olarak adlandırılır. Yapı eşittir DDL; veri eşittir DML!"
      },
      {
        en: "After creating tables, how do you inspect them or change their structure? To look around in MySQL, run SHOW TABLES; and DESCRIBE Students;. In SQLite, use dot commands: .tables and .schema Students! Need a new column later? Run ALTER TABLE Students ADD COLUMN email TEXT;. And wait — be SUPER careful with DROP! Running DROP TABLE Students; or DROP DATABASE school; deletes the table or database along with ALL of its data — and there is NO undo button!",
        tr: "Tabloları oluşturduktan sonra onları nasıl inceler veya yapılarını nasıl değiştirirsiniz? MySQL'de etrafa bakmak için SHOW TABLES; ve DESCRIBE Students; çalıştırın. SQLite'ta ise nokta komutlarını kullanın: .tables ve .schema Students! Daha sonra yeni bir sütuna mı ihtiyacınız var? ALTER TABLE Students ADD COLUMN email TEXT; çalıştırın. Ve durun — DROP konusunda ÇOK dikkatli olun! DROP TABLE Students; veya DROP DATABASE school; çalıştırmak tabloyu veya veritabanını TÜM verileriyle birlikte siler — ve GERİ AL düğmesi YOKTUR!"
      },
      {
        en: "Now comes the fun part: asking questions with SELECT! Think of SELECT as saying 'show me these columns,' and FROM as saying 'from this table.' For example, SELECT name, city FROM Students; returns only the name and city of all four students: Ayse from Rize, Mehmet from Trabzon, Zeynep from Rize, and Can from Ankara! Want every single column? Write SELECT * FROM Students; — the star means 'all columns.' And relax: a SELECT query NEVER changes your data!",
        tr: "Şimdi eğlenceli kısım geliyor: SELECT ile soru sormak! SELECT'i 'bana şu sütunları göster', FROM'u ise 'şu tablodan' demek gibi düşünün. Örneğin SELECT name, city FROM Students; yalnızca dört öğrencinin adını ve şehrini döndürür: Rize'den Ayşe, Trabzon'dan Mehmet, Rize'den Zeynep ve Ankara'dan Can! Bütün sütunları mı istiyorsunuz? SELECT * FROM Students; yazın — yıldız 'tüm sütunlar' demektir. Ve rahat olun: bir SELECT sorgusu verilerinizi ASLA değiştirmez!"
      },
      {
        en: "What if your table has ten thousand students and you only want the ones from Rize? Add a WHERE clause! WHERE filters rows so that only rows meeting your condition remain. Look at this query: SELECT name, age FROM Students WHERE city = 'Rize'; — it returns just two students: Ayse (age 19) and Zeynep (age 21)! SQL gives you a rich toolbox of operators for WHERE: equals (=), not equals (<>), less than (<), greater than (>), less than or equal (<=), greater than or equal (>=), plus AND, OR, NOT, BETWEEN, and LIKE!",
        tr: "Peki ya tablonuzda on bin öğrenci varsa ve siz yalnızca Rize'den olanları istiyorsanız? Bir WHERE yan tümcesi ekleyin! WHERE satırları filtreler, böylece yalnızca koşulunuzu sağlayan satırlar kalır. Şu sorguya bakın: SELECT name, age FROM Students WHERE city = 'Rize'; — yalnızca iki öğrenciyi döndürür: Ayşe (19 yaş) ve Zeynep (21 yaş)! SQL size WHERE için zengin bir operatör kutusu sunar: eşittir (=), eşit değildir (<>), küçüktür (<), büyüktür (>), küçük veya eşittir (<=), büyük veya eşittir (>=), ayrıca AND, OR, NOT, BETWEEN ve LIKE!"
      },
      {
        en: "Catch this classic beginner trap before it catches you! Inside a WHERE condition, TEXT goes inside single quotes, like 'Rize', while NUMBERS do NOT use quotes, like 19! Let's combine two conditions with AND: SELECT name, age FROM Students WHERE city = 'Rize' AND age > 19;. Ayse is from Rize, yes, but her age is 19, which is NOT greater than 19! Zeynep is from Rize AND her age is 21 — so this query returns ONLY Zeynep! Boom — you already know how to build and filter SQL tables!",
        tr: "Bu klasik başlangıç tuzağını o sizi yakalamadan önce yakalayın! Bir WHERE koşulunun içinde METİN tek tırnak içine alınır ('Rize' gibi), SAYILAR ise tırnak KULLANMAZ (19 gibi)! AND ile iki koşulu birleştirelim: SELECT name, age FROM Students WHERE city = 'Rize' AND age > 19;. Ayşe Rize'den, evet, ama yaşı 19 ve 19, 19'dan büyük DEĞİLDİR! Zeynep Rize'den VE yaşı 21 — yani bu sorgu YALNIZCA Zeynep'i döndürür! Harika — SQL tablolarını oluşturmayı ve filtrelemeyi şimdiden öğrendiniz!"
      }
    ],
    vocab: [
      {
        phrase: "declarative language",
        simpleEn: "A language where you state what result you want instead of writing step-by-step search instructions.",
        examples: [
          "SQL is a declarative language, so you just tell the database which students you want to see.",
          "Because SQL is a declarative language, the DBMS decides the smartest way to fetch your rows."
        ],
        tr: "bildirimsel dil"
      },
      {
        phrase: "small dialect differences",
        simpleEn: "Minor syntax variations between different database products that all speak SQL.",
        examples: [
          "MySQL and PostgreSQL share standard SQL with only small dialect differences.",
          "Checking table structures shows small dialect differences, like SHOW TABLES versus dot tables."
        ],
        tr: "küçük lehçe farkları"
      },
      {
        phrase: "defining structure",
        simpleEn: "Setting up the table name, column names, and data types before inserting rows.",
        examples: [
          "CREATE TABLE handles defining structure for our Students, Courses, and Enrollments tables.",
          "In SQL, DDL commands are used for defining structure while DML commands change rows."
        ],
        tr: "yapıyı tanımlamak"
      },
      {
        phrase: "there is no undo",
        simpleEn: "Once a dangerous command runs, the deleted table or data cannot be brought back easily.",
        examples: [
          "Double-check before typing DROP TABLE because there is no undo.",
          "Students learn to respect destructive SQL commands when they realize there is no undo."
        ],
        tr: "geri alma yoktur"
      },
      {
        phrase: "never changes the data",
        simpleEn: "Only reads and displays information safely without editing or deleting any row.",
        examples: [
          "Feel free to practice SELECT queries because SELECT never changes the data.",
          "Even if you write a weird SELECT filter, it never changes the data inside the table."
        ],
        tr: "veriyi asla değiştirmez"
      },
      {
        phrase: "satisfy the condition",
        simpleEn: "Pass the logical test written after WHERE so the row stays in the final answer.",
        examples: [
          "Only students who satisfy the condition city equals Rize appear in the result.",
          "Ayse does not satisfy the condition age greater than 19 because she is exactly 19."
        ],
        tr: "koşulu sağlamak"
      },
      {
        phrase: "in single quotes",
        simpleEn: "Wrapped between 'apostrophe marks' so SQL recognizes a piece of text.",
        examples: [
          "Always place city names in single quotes, such as 'Rize' or 'Ankara'.",
          "Text goes in single quotes, whereas plain numbers like 19 never need quotes."
        ],
        tr: "tek tırnak içinde"
      },
      {
        phrase: "add a new column",
        simpleEn: "Expand an existing table's design with an extra attribute using ALTER TABLE.",
        examples: [
          "We used ALTER TABLE to add a new column for student email addresses.",
          "You do not need to drop a table just to add a new column."
        ],
        tr: "yeni bir sütun eklemek"
      }
    ],
    miniStory: {
      intro: "Follow Emir on his very first night inside SQLite — shout out the answers before the timer finishes!",
      introTr: "Emir'in SQLite içindeki ilk gecesini takip et — süre dolmadan cevapları yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "Emir opened his terminal at midnight to build a database for his favorite coffee shop using SQLite.",
          tr: "Emir en sevdiği kahve dükkânı için SQLite kullanarak bir veritabanı kurmak üzere gece yarısı terminalini açtı."
        },
        {
          type: "qa",
          q: "Did Emir need to run USE coffee; after opening sqlite3 coffee.db?",
          qTr: "Emir sqlite3 coffee.db açtıktan sonra USE coffee; çalıştırmak zorunda mıydı?",
          a: "No! In SQLite, the file coffee.db IS the database! USE is for MySQL.",
          aTr: "Hayır! SQLite'ta coffee.db dosyasının kendisi veritabanıdır! USE, MySQL içindir."
        },
        {
          type: "statement",
          en: "Next, Emir typed CREATE TABLE Beans with columns id, name, origin, and price — defining the structure with DDL!",
          tr: "Ardından Emir id, name, origin ve price sütunlarıyla CREATE TABLE Beans yazdı — yapıyı DDL ile tanımladı!"
        },
        {
          type: "qa",
          q: "Is CREATE TABLE a DDL statement or a DML statement?",
          qTr: "CREATE TABLE bir DDL ifadesi midir yoksa DML ifadesi midir?",
          a: "It is DDL — Data Definition Language! It defines table structure.",
          aTr: "DDL'dir — Veri Tanımlama Dili! Tablo yapısını tanımlar."
        },
        {
          type: "statement",
          en: "After filling the table with beans, Emir wanted to see which beans came from Colombia, so he wrote a SELECT query with WHERE.",
          tr: "Tabloyu çekirdeklerle doldurduktan sonra Emir hangi çekirdeklerin Kolombiya'dan geldiğini görmek istedi ve WHERE ile bir SELECT sorgusu yazdı."
        },
        {
          type: "qa",
          q: "Does running a SELECT query ever change the coffee beans stored in the table?",
          qTr: "Bir SELECT sorgusu çalıştırmak tabloda saklanan kahve çekirdeklerini hiç değiştirir mi?",
          a: "Never! A SELECT query only reads data — it never changes the table.",
          aTr: "Asla! Bir SELECT sorgusu yalnızca veri okur — tabloyu asla değiştirmez."
        },
        {
          type: "statement",
          en: "Oops! Emir forgot to put Colombia in single quotes, and SQLite complained immediately.",
          tr: "Eyvah! Emir Colombia kelimesini tek tırnak içine almayı unuttu ve SQLite hemen itiraz etti."
        },
        {
          type: "qa",
          q: "How must text values like Colombia or Rize be written inside WHERE?",
          qTr: "Colombia veya Rize gibi metin değerleri WHERE içinde nasıl yazılmalıdır?",
          a: "In single quotes! Like 'Colombia' or 'Rize' — while numbers do not use quotes.",
          aTr: "Tek tırnak içinde! 'Colombia' veya 'Rize' gibi — sayılar ise tırnak kullanmaz."
        },
        {
          type: "statement",
          en: "He fixed it fast and added AND price < 200 to find affordable Colombian beans!",
          tr: "Hızlıca düzeltti ve uygun fiyatlı Kolombiya çekirdeklerini bulmak için AND price < 200 ekledi!"
        },
        {
          type: "qa",
          q: "Should the number 200 be written inside single quotes?",
          qTr: "200 sayısı tek tırnak içinde mi yazılmalıdır?",
          a: "No! Text goes in single quotes, numbers do not!",
          aTr: "Hayır! Metin tek tırnak içine girer, sayılar girmez!"
        },
        {
          type: "statement",
          en: "Later, the shop owner wanted to save a roast level too, so Emir ran ALTER TABLE Beans ADD COLUMN roast TEXT;.",
          tr: "Daha sonra dükkân sahibi kavrum seviyesini de kaydetmek istedi, bu yüzden Emir ALTER TABLE Beans ADD COLUMN roast TEXT; çalıştırdı."
        },
        {
          type: "qa",
          q: "Did Emir inspect his updated structure in SQLite with DESCRIBE Beans;?",
          qTr: "Emir SQLite'ta güncellenen yapısını DESCRIBE Beans; ile mi inceledi?",
          a: "No! DESCRIBE is MySQL — in SQLite, Emir used .schema Beans!",
          aTr: "Hayır! DESCRIBE MySQL içindir — SQLite'ta Emir .schema Beans kullandı!"
        },
        {
          type: "statement",
          en: "At 2 a.m., Emir's sleepy finger hovered near the Enter key right after typing DROP TABLE Beans;!",
          tr: "Gece saat 2'de Emir'in uykulu parmağı DROP TABLE Beans; yazdıktan hemen sonra Enter tuşunun üzerinde gezindi!"
        },
        {
          type: "qa",
          q: "Would there be an undo button if Emir hit Enter on DROP TABLE?",
          qTr: "Emir DROP TABLE üzerinde Enter'a bassaydı bir geri al düğmesi olur muydu?",
          a: "NO! DROP deletes the whole table and all its data with NO undo!",
          aTr: "HAYIR! DROP tüm tabloyu ve bütün verilerini GERİ ALMA OLMADAN siler!"
        },
        {
          type: "qa",
          q: "Did Emir stop himself, save his coffee shop database, and go to sleep smiling?",
          qTr: "Emir kendini durdurup kahve dükkânı veritabanını kurtardı ve gülümseyerek uyudu mu?",
          a: "YES! He deleted that line fast, checked .tables one last time, and slept like a hero!",
          aTr: "EVET! O satırı hızla sildi, son bir kez .tables kontrolü yaptı ve bir kahraman gibi uyudu!"
        }
      ]
    },
    pov: {
      intro: "Listen to Emir's SQL setup story in past, present, and future — watch the highlighted verbs shift smoothly!",
      introTr: "Emir'in SQL kurulum hikâyesini geçmiş, geniş ve gelecek zamanda dinle — vurgulanan fiillerin nasıl akıcı değiştiğini izle!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "IBM researchers [[invented]] SQL's ancestor SEQUEL in the 1970s, and ANSI [[standardized]] SQL in 1986.",
              tr: "IBM araştırmacıları 1970'lerde SQL'in atası SEQUEL'i icat etti ve ANSI 1986'da SQL'i standartlaştırdı."
            },
            {
              en: "Yesterday, Emir [[created]] an empty school database and [[selected]] it with USE school; in MySQL.",
              tr: "Dün Emir boş bir school veritabanı oluşturdu ve MySQL'de USE school; ile onu seçti."
            },
            {
              en: "He [[defined]] the Students table columns carefully and [[ran]] CREATE TABLE only once.",
              tr: "Students tablosunun sütunlarını dikkatlice tanımladı ve CREATE TABLE komutunu yalnızca bir kez çalıştırdı."
            },
            {
              en: "Later, he [[added]] an email column with ALTER TABLE and [[checked]] the layout with DESCRIBE Students;.",
              tr: "Daha sonra ALTER TABLE ile bir e-posta sütunu ekledi ve düzeni DESCRIBE Students; ile kontrol etti."
            },
            {
              en: "He [[filtered]] the rows with WHERE city = 'Rize' AND age > 19, and the query [[returned]] only Zeynep.",
              tr: "Satırları WHERE city = 'Rize' AND age > 19 ile filtreledi ve sorgu yalnızca Zeynep'i döndürdü."
            },
            {
              en: "Fortunately, Emir [[avoided]] DROP TABLE because he [[remembered]] there was no undo button.",
              tr: "Neyse ki Emir DROP TABLE komutundan kaçındı çünkü geri alma düğmesi olmadığını hatırladı."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Because SQL [[is]] declarative, you simply [[describe]] what data you want from the database.",
              tr: "SQL bildirimsel olduğu için veritabanından sadece hangi veriyi istediğinizi tarif edersiniz."
            },
            {
              en: "DDL commands [[control]] table structure, while DML commands [[modify]] the rows inside.",
              tr: "DDL komutları tablo yapısını yönetirken, DML komutları içerideki satırları değiştirir."
            },
            {
              en: "SELECT [[chooses]] which columns to show, and FROM [[names]] the table you want to read.",
              tr: "SELECT hangi sütunların gösterileceğini seçer ve FROM okumak istediğiniz tabloyu adlandırır."
            },
            {
              en: "SELECT * [[displays]] every column, and it never [[alters]] a single saved value.",
              tr: "SELECT * her sütunu gösterir ve tek bir kayıtlı değeri bile asla değiştirmez."
            },
            {
              en: "WHERE [[filters]] out rows that fail your test using operators like BETWEEN, LIKE, AND, and OR.",
              tr: "WHERE, BETWEEN, LIKE, AND ve OR gibi operatörleri kullanarak testinizi geçemeyen satırları eler."
            },
            {
              en: "Text values always [[sit]] inside single quotes, while plain numbers [[stay]] without quotes.",
              tr: "Metin değerleri her zaman tek tırnak içinde yer alır, düz sayılar ise tırnaksız kalır."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In today's lab, you [[will open]] SQLite and [[create]] your school database inside school.db.",
              tr: "Bugünkü laboratuvarda SQLite'ı açacaksınız ve school veritabanınızı school.db içinde oluşturacaksınız."
            },
            {
              en: "You [[will run]] .tables and .schema Students whenever you [[want]] to inspect your setup.",
              tr: "Kurulumunuzu incelemek istediğinizde her zaman .tables ve .schema Students çalıştıracaksınız."
            },
            {
              en: "With SELECT and FROM, you [[will ask]] clear questions without touching raw storage files.",
              tr: "SELECT ve FROM ile ham depolama dosyalarına dokunmadan net sorular soracaksınız."
            },
            {
              en: "You [[will combine]] conditions with AND, OR, and NOT to pull out the exact rows you need.",
              tr: "İhtiyacınız olan tam satırları çekmek için koşulları AND, OR ve NOT ile birleştireceksiniz."
            },
            {
              en: "Whenever you [[need]] a fresh column later, you [[will update]] the table with ALTER TABLE.",
              tr: "Daha sonra yeni bir sütuna ihtiyaç duyduğunuzda, tabloyu ALTER TABLE ile güncelleyeceksiniz."
            },
            {
              en: "And you [[will always pause]] twice before typing DROP because the data [[will vanish]] with no undo.",
              tr: "Ve DROP yazmadan önce her zaman iki kez duraksayacaksınız çünkü veri geri dönüşsüz kaybolacaktır."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the difference between DDL and DML in SQL?",
        qTr: "SQL'de DDL ile DML arasındaki fark nedir?",
        a: "DDL (Data Definition Language) defines or changes structure — like CREATE TABLE, ALTER TABLE, and DROP TABLE. DML (Data Manipulation Language) changes the data inside tables — like INSERT, UPDATE, and DELETE.",
        aTr: "DDL (Veri Tanımlama Dili) yapıyı tanımlar veya değiştirir — CREATE TABLE, ALTER TABLE ve DROP TABLE gibi. DML (Veri İşleme Dili) tabloların içindeki verileri değiştirir — INSERT, UPDATE ve DELETE gibi."
      },
      {
        q: "What does the query SELECT name, age FROM Students WHERE city = 'Rize' AND age > 19; return?",
        qTr: "SELECT name, age FROM Students WHERE city = 'Rize' AND age > 19; sorgusu ne döndürür?",
        a: "It returns only Zeynep (age 21). Ayse is also from Rize, but her age is 19, which does not satisfy age > 19.",
        aTr: "Yalnızca Zeynep'i (21 yaş) döndürür. Ayşe de Rize'dendir ancak yaşı 19 olduğu için age > 19 koşulunu sağlamaz."
      },
      {
        q: "Why must you be extra careful with DROP TABLE or DROP DATABASE?",
        qTr: "DROP TABLE veya DROP DATABASE konusunda neden ekstra dikkatli olmalısınız?",
        a: "Because DROP deletes the entire table or database along with all of its stored data immediately, and there is no undo.",
        aTr: "Çünkü DROP tüm tabloyu veya veritabanını içindeki bütün kayıtlı verilerle birlikte hemen siler ve geri alma yoktur."
      }
    ]
  },
  {
    id: 3,
    shortTitle: "Aggregates, CRUD & JOIN",
    title: "Sorting, Aggregates, Data Changes & JOIN",
    subtitle: "Summarize grades with GROUP BY, edit rows safely with WHERE, and reconnect separate tables with JOIN.",
    slideRange: "Slides 18–21 (Main Lecture)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Woohoo! Welcome to Lesson 3, friends! Now you can create tables and filter rows — so let's level up your SQL superpowers! In this lesson, we learn how to sort results, count and summarize numbers, safely insert, update, and delete data, and combine multiple tables back together with JOIN! Ready? Let's jump right in!",
        tr: "Harika! 3. derse hoş geldiniz arkadaşlar! Artık tablo oluşturabiliyor ve satırları filtreleyebiliyorsunuz — öyleyse SQL süper güçlerinizi bir üst seviyeye çıkaralım! Bu derste sonuçları sıralamayı, sayıları sayıp özetlemeyi, verileri güvenli biçimde eklemeyi, güncellemeyi ve silmeyi ve birden fazla tabloyu JOIN ile yeniden birleştirmeyi öğreneceğiz! Hazır mısınız? Hemen başlayalım!"
      },
      {
        en: "First, let's sort our answers neatly with ORDER BY! Look at this query: SELECT name, age FROM Students WHERE age > 19 ORDER BY age DESC;. It finds students older than 19 and puts the oldest first — Zeynep (21) comes first, then Mehmet (20)! Remember: ASC is the default, meaning smallest first (ascending), while DESC means largest first (descending)!",
        tr: "İlk olarak, yanıtlarımızı ORDER BY ile düzenli biçimde sıralayalım! Şu sorguya bakın: SELECT name, age FROM Students WHERE age > 19 ORDER BY age DESC;. Yaşı 19'dan büyük öğrencileri bulur ve en büyüğü başa koyar — önce Zeynep (21), sonra Mehmet (20) gelir! Unutmayın: ASC varsayılandır, yani önce en küçük (artan); DESC ise önce en büyük (azalan) demektir!"
      },
      {
        en: "What if you just want to know HOW MANY students come from Rize, without printing every name? Use COUNT(*)! SELECT COUNT(*) FROM Students WHERE city = 'Rize'; returns the single number 2! COUNT(*) is one of five super-handy aggregate functions in SQL: COUNT, SUM, AVG, MIN, and MAX!",
        tr: "Peki ya her ismi yazdırmadan sadece Rize'den KAÇ TANE öğrenci olduğunu öğrenmek istiyorsanız? COUNT(*) kullanın! SELECT COUNT(*) FROM Students WHERE city = 'Rize'; tek bir sayı döndürür: 2! COUNT(*), SQL'deki beş çok kullanışlı toplama (aggregate) fonksiyonundan biridir: COUNT, SUM, AVG, MIN ve MAX!"
      },
      {
        en: "Now combine aggregates with GROUP BY — and watch the magic happen! Suppose you want the average grade for every single course in Enrollments. Write: SELECT course_id, AVG(grade) FROM Enrollments GROUP BY course_id;. GROUP BY puts all rows with the same course_id into one group, and then AVG(grade) calculates each group's average! Look at our School numbers: course 101 averages 78.33, course 102 averages 62.5, and course 103 averages 75.0!",
        tr: "Şimdi toplama fonksiyonlarını GROUP BY ile birleştirin ve sihri izleyin! Diyelim ki Enrollments tablosundaki her bir dersin ortalama notunu istiyorsunuz. Şöyle yazın: SELECT course_id, AVG(grade) FROM Enrollments GROUP BY course_id;. GROUP BY aynı course_id'ye sahip tüm satırları tek bir grupta toplar ve ardından AVG(grade) her grubun ortalamasını hesaplar! Okul sayılarımıza bakın: 101 numaralı dersin ortalaması 78.33, 102'nin ortalaması 62.5 ve 103'ün ortalaması 75.0!"
      },
      {
        en: "Here is a huge exam favorite — pay super close attention to WHERE versus HAVING! Both filter data, YES, but at completely different moments! WHERE filters individual ROWS BEFORE grouping happens. HAVING filters whole GROUPS AFTER grouping happens! So if we add HAVING AVG(grade) > 70 to our course query, SQL checks each course's average and keeps only courses 101 (78.33) and 103 (75.0), dropping course 102 (62.5)!",
        tr: "İşte büyük bir sınav favorisi — WHERE ile HAVING arasındaki farka çok dikkat edin! İkisi de veriyi filtreler, EVET, ama tamamen farklı anlarda! WHERE, gruplama gerçekleşmeden ÖNCE tek tek SATIRLARI filtreler. HAVING ise gruplama gerçekleştikten SONRA bütün GRUPLARI filtreler! Bu yüzden ders sorgumuza HAVING AVG(grade) > 70 eklersek, SQL her dersin ortalamasını kontrol eder ve yalnızca 101 (78.33) ile 103 (75.0) derslerini tutup 102'yi (62.5) eler!"
      },
      {
        en: "Now let's switch to DML — changing data inside tables with INSERT, UPDATE, and DELETE! To add a brand-new student, write: INSERT INTO Students VALUES (5, 'Deniz', 'Izmir', 20);. Boom, student 5 Deniz from Izmir joins the table! To change an existing student's city, write: UPDATE Students SET city = 'Istanbul' WHERE id = 4;. That moves only Can — student 4 — to Istanbul! And to remove Deniz, write: DELETE FROM Students WHERE id = 5;.",
        tr: "Şimdi DML'ye geçelim — INSERT, UPDATE ve DELETE ile tabloların içindeki verileri değiştirmeye! Yepyeni bir öğrenci eklemek için şöyle yazın: INSERT INTO Students VALUES (5, 'Deniz', 'Izmir', 20);. Harika, İzmir'den 5 numaralı öğrenci Deniz tabloya katıldı! Var olan bir öğrencinin şehrini değiştirmek için şöyle yazın: UPDATE Students SET city = 'Istanbul' WHERE id = 4;. Bu sadece 4 numaralı öğrenci Can'ı İstanbul'a taşır! Deniz'i silmek içinse şöyle yazın: DELETE FROM Students WHERE id = 5;."
      },
      {
        en: "STOP EVERYTHING and hear this warning loud and clear! NEVER, EVER forget the WHERE clause on UPDATE or DELETE! If you accidentally run UPDATE Students SET city = 'Istanbul'; without a WHERE clause, SQL moves EVERY SINGLE student in the entire table to Istanbul! Even scarier: running DELETE FROM Students; without a WHERE clause empties the ENTIRE table in one blink — and remember, there is NO undo!",
        tr: "HER ŞEYİ DURDURUN ve bu uyarıyı yüksek ve net duyun! UPDATE veya DELETE komutlarında WHERE yan tümcesini ASLA ama ASLA unutmayın! Eğer yanlışlıkla WHERE olmadan UPDATE Students SET city = 'Istanbul'; çalıştırırsanız, SQL tüm tablodaki HER BİR öğrenciyi İstanbul'a taşır! Daha da korkuncu: WHERE olmadan DELETE FROM Students; çalıştırmak göz açıp kapayıncaya kadar TÜM tabloyu boşaltır — ve unutmayın, GERİ ALMA yoktur!"
      },
      {
        en: "Alright, take a deep breath — here is our final superpower in Lesson 3: JOIN! Remember how we split our school data into three neat tables — Students, Courses, and Enrollments — so we never repeat names or titles? That keeps storage clean, YES — but when a teacher asks, 'Who is enrolled in which course, and what grade did they get?', we want all three pieces together in one clear answer!",
        tr: "Pekâlâ, derin bir nefes alın — işte 3. dersteki son süper gücümüz: JOIN! Okul verilerimizi isimleri veya ders başlıklarını asla tekrarlamamak için Students, Courses ve Enrollments diye üç düzenli tabloya nasıl böldüğümüzü hatırlıyor musunuz? Bu depolamayı temiz tutar, EVET — ama bir öğretmen 'Kim hangi derse kayıtlı ve kaç not aldı?' diye sorduğunda üç parçanın hepsini tek bir net yanıtta görmek isteriz!"
      },
      {
        en: "Look how smoothly JOIN does it: SELECT Students.name, Courses.title, Enrollments.grade FROM Enrollments JOIN Students ON Enrollments.student_id = Students.id JOIN Courses ON Enrollments.course_id = Courses.id;. Look at the word ON! ON matches each foreign key with the primary key it points to — Enrollments.student_id matches Students.id, and Enrollments.course_id matches Courses.id!",
        tr: "JOIN'in bunu ne kadar pürüzsüz yaptığına bakın: SELECT Students.name, Courses.title, Enrollments.grade FROM Enrollments JOIN Students ON Enrollments.student_id = Students.id JOIN Courses ON Enrollments.course_id = Courses.id;. ON kelimesine dikkat edin! ON her yabancı anahtarı işaret ettiği birincil anahtarla eşleştirir — Enrollments.student_id ile Students.id eşleşir, Enrollments.course_id ile Courses.id eşleşir!"
      },
      {
        en: "Look at the result of that JOIN: Ayse in Intro to CE with 85, Ayse in Calculus with 70, Mehmet in Intro to CE with 60, Zeynep in Intro to CE with 90, plus 2 more rows — Zeynep in Physics with 75 and Can in Calculus with 55! The answer LOOKS like one big flat table, yet remember the beauty underneath: every student name and every course title is still stored only ONCE inside the database!",
        tr: "O JOIN işleminin sonucuna bakın: Ayşe Intro to CE dersinde 85, Ayşe Calculus dersinde 70, Mehmet Intro to CE dersinde 60, Zeynep Intro to CE dersinde 90, artı 2 satır daha — Zeynep Physics dersinde 75 ve Can Calculus dersinde 55! Yanıt tek bir büyük düz tablo GİBİ görünür ama altındaki güzelliği unutmayın: her öğrenci adı ve her ders başlığı veritabanının içinde hâlâ yalnızca BİR KEZ saklanır!"
      }
    ],
    vocab: [
      {
        phrase: "largest first",
        simpleEn: "Sorting values from the biggest number down to the smallest using ORDER BY DESC.",
        examples: [
          "Use DESC when you want your exam scores sorted with the largest first.",
          "Our age query placed Zeynep before Mehmet because DESC puts the largest first."
        ],
        tr: "önce en büyük"
      },
      {
        phrase: "aggregate functions",
        simpleEn: "Built-in SQL tools (COUNT, SUM, AVG, MIN, MAX) that turn many rows into one summary number.",
        examples: [
          "Aggregate functions like AVG and COUNT summarize grades quickly.",
          "We often pair aggregate functions with GROUP BY to compare different courses."
        ],
        tr: "toplama fonksiyonları"
      },
      {
        phrase: "before grouping",
        simpleEn: "The earlier stage when WHERE removes individual rows before SQL builds groups.",
        examples: [
          "Remember that WHERE filters individual rows before grouping takes place.",
          "If you want to ignore old records before grouping, write a WHERE clause."
        ],
        tr: "gruplamadan önce"
      },
      {
        phrase: "after grouping",
        simpleEn: "The later stage when HAVING removes entire groups based on summary values like AVG(grade).",
        examples: [
          "HAVING checks each course average after grouping has finished.",
          "Because we filter groups after grouping, HAVING AVG(grade) > 70 keeps courses 101 and 103."
        ],
        tr: "gruplamadan sonra"
      },
      {
        phrase: "never forget WHERE",
        simpleEn: "The golden safety habit of always checking your filter before running UPDATE or DELETE.",
        examples: [
          "Every developer repeats the rule: never forget WHERE on an UPDATE statement.",
          "Never forget WHERE, or a single DELETE command will wipe the entire table clean."
        ],
        tr: "WHERE'i asla unutma"
      },
      {
        phrase: "empties the table",
        simpleEn: "Deletes every single saved row at once, leaving zero records behind.",
        examples: [
          "Running DELETE FROM Students without a condition empties the table completely.",
          "One careless command empties the table, and there is no undo button."
        ],
        tr: "tabloyu tamamen boşaltır"
      },
      {
        phrase: "combining tables",
        simpleEn: "Putting related information from two or more separate tables side by side in one query output.",
        examples: [
          "JOIN helps by combining tables so student names appear next to their course titles.",
          "When combining tables, the ON clause tells SQL which keys match."
        ],
        tr: "tabloları birleştirmek"
      },
      {
        phrase: "stored only once",
        simpleEn: "Kept in a single place in the database to prevent repeated copies and mismatch bugs.",
        examples: [
          "A JOIN looks like one big table, even though every name is stored only once.",
          "Because each course title is stored only once, renaming a course updates everything cleanly."
        ],
        tr: "yalnızca bir kez saklanır"
      }
    ],
    miniStory: {
      intro: "Here comes Sude's wild grading day — answer every question out loud with energy!",
      introTr: "İşte Sude'nin çılgın notlandırma günü — her soruyu yüksek sesle ve enerjik yanıtla!",
      beats: [
        {
          type: "statement",
          en: "Sude was helping her professor check the school database before final grades went out.",
          tr: "Sude, final notları açıklanmadan önce profesörüne okul veritabanını kontrol etmede yardım ediyordu."
        },
        {
          type: "qa",
          q: "First, Sude wanted the oldest students at the top — did she sort with ASC or DESC?",
          qTr: "İlk olarak Sude en büyük öğrencileri en üstte istedi — ASC ile mi yoksa DESC ile mi sıraladı?",
          a: "DESC! DESC means largest first, while ASC is the default smallest first.",
          aTr: "DESC! DESC önce en büyük demektir, ASC ise varsayılan olarak önce en küçüktür."
        },
        {
          type: "statement",
          en: "Next, she grouped Enrollments by course_id and calculated AVG(grade) for all three courses.",
          tr: "Sonra Enrollments tablosunu course_id'ye göre grupladı ve üç dersin de AVG(grade) ortalamasını hesapladı."
        },
        {
          type: "qa",
          q: "Which course had the highest average grade in the school database?",
          qTr: "Okul veritabanında en yüksek ortalama nota sahip ders hangisiydi?",
          a: "Course 101 — Intro to CE! Its average was 78.33.",
          aTr: "101 numaralı ders — Intro to CE! Ortalaması 78.33'tü."
        },
        {
          type: "statement",
          en: "Sude only wanted to show courses whose average grade was above 70, so she typed a HAVING clause.",
          tr: "Sude yalnızca ortalaması 70'in üzerinde olan dersleri göstermek istedi ve bir HAVING yan tümcesi yazdı."
        },
        {
          type: "qa",
          q: "Did Sude use HAVING instead of WHERE because she was filtering groups after grouping?",
          qTr: "Sude gruplamadan sonra grupları filtrelediği için WHERE yerine HAVING mi kullandı?",
          a: "YES! WHERE filters rows before grouping, and HAVING filters groups after grouping!",
          aTr: "EVET! WHERE gruplamadan önce satırları filtreler, HAVING ise gruplamadan sonra grupları filtreler!"
        },
        {
          type: "statement",
          en: "Then Sude inserted a new student — Deniz, id 5, from Izmir, age 20 — and updated Can's city to Istanbul.",
          tr: "Ardından Sude yeni bir öğrenci ekledi — İzmir'den 20 yaşında 5 numaralı Deniz — ve Can'ın şehrini İstanbul olarak güncelledi."
        },
        {
          type: "qa",
          q: "What terrible accident happens if you run UPDATE Students SET city = 'Istanbul'; with NO WHERE?",
          qTr: "WHERE olmadan UPDATE Students SET city = 'Istanbul'; çalıştırırsanız hangi korkunç kaza olur?",
          a: "Every single student in the table moves to Istanbul! Never forget WHERE!",
          aTr: "Tablodaki her bir öğrenci İstanbul'a taşınır! WHERE'i asla unutmayın!"
        },
        {
          type: "statement",
          en: "Sude was so tired that she almost ran DELETE FROM Students; with no WHERE clause!",
          tr: "Sude o kadar yorgundu ki neredeyse WHERE olmadan DELETE FROM Students; çalıştırıyordu!"
        },
        {
          type: "qa",
          q: "What would DELETE FROM Students; without WHERE do to the table?",
          qTr: "WHERE olmadan DELETE FROM Students; tabloya ne yapardı?",
          a: "It would empty the entire table immediately — with no undo!",
          aTr: "Tüm tabloyu hemen boşaltırdı — geri alma olmadan!"
        },
        {
          type: "statement",
          en: "Sude drank a cup of water, added WHERE id = 5 to remove only Deniz safely, and smiled with relief.",
          tr: "Sude bir bardak su içti, sadece Deniz'i güvenle silmek için WHERE id = 5 ekledi ve rahatlayarak gülümsedi."
        },
        {
          type: "qa",
          q: "Finally, Sude needed student names right next to course titles — which SQL keyword did she use?",
          qTr: "Son olarak Sude öğrenci adlarını ders başlıklarının hemen yanında istedi — hangi SQL anahtar kelimesini kullandı?",
          a: "JOIN! She joined Enrollments with Students and Courses using ON!",
          aTr: "JOIN! ON kullanarak Enrollments tablosunu Students ve Courses ile birleştirdi!"
        },
        {
          type: "statement",
          en: "The ON clause matched Enrollments.student_id to Students.id and Enrollments.course_id to Courses.id.",
          tr: "ON yan tümcesi Enrollments.student_id'yi Students.id ile ve Enrollments.course_id'yi Courses.id ile eşleştirdi."
        },
        {
          type: "qa",
          q: "After the JOIN looked like one big table, did SQL actually duplicate every name inside storage?",
          qTr: "JOIN tek bir büyük tablo gibi göründükten sonra SQL gerçekten her ismi depolamada çoğalttı mı?",
          a: "No! The output looks like one big table, yet every name is still stored only once!",
          aTr: "Hayır! Çıktı tek bir büyük tablo gibi görünür ama her isim hâlâ yalnızca bir kez saklanır!"
        },
        {
          type: "qa",
          q: "Did Sude finish the professor's report accurately and save the day?",
          qTr: "Sude profesörün raporunu doğru şekilde bitirip günü kurtardı mı?",
          a: "YES! Sude nailed every single query — zero data lost!",
          aTr: "EVET! Sude her bir sorguyu tam isabetle çözdü — sıfır veri kaybı!"
        }
      ]
    },
    pov: {
      intro: "Hear Sude's SQL reporting story in past, present, and future — listen for the highlighted verbs!",
      introTr: "Sude'nin SQL raporlama hikâyesini geçmiş, geniş ve gelecek zamanda dinle — vurgulanan fiillere kulak ver!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Sude [[sorted]] the older students with ORDER BY age DESC and [[counted]] Rize students with COUNT(*).",
              tr: "Dün Sude daha büyük öğrencileri ORDER BY age DESC ile sıraladı ve Rize'li öğrencileri COUNT(*) ile saydı."
            },
            {
              en: "She [[grouped]] all enrollments by course_id and [[calculated]] each course's average grade.",
              tr: "Tüm ders kayıtlarını course_id'ye göre grupladı ve her dersin ortalama notunu hesapladı."
            },
            {
              en: "When she [[added]] HAVING AVG(grade) > 70, SQL [[kept]] only courses 101 and 103.",
              tr: "HAVING AVG(grade) > 70 eklediğinde, SQL yalnızca 101 ve 103 numaralı dersleri tuttu."
            },
            {
              en: "Next, she [[inserted]] Deniz from Izmir and [[updated]] Can's city to Istanbul using WHERE id = 4.",
              tr: "Ardından İzmir'den Deniz'i ekledi ve WHERE id = 4 kullanarak Can'ın şehrini İstanbul olarak güncelledi."
            },
            {
              en: "Before deleting Deniz, she [[double-checked]] the WHERE clause so she never [[emptied]] the table.",
              tr: "Deniz'i silmeden önce tabloyu boşaltmamak için WHERE yan tümcesini iki kez kontrol etti."
            },
            {
              en: "Finally, she [[combined]] all three tables with JOIN ON and [[printed]] a clean grade sheet.",
              tr: "Son olarak üç tabloyu JOIN ON ile birleştirdi ve temiz bir not çizelgesi yazdırdı."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "ORDER BY [[puts]] rows in order: ASC [[starts]] smallest first, while DESC [[starts]] largest first.",
              tr: "ORDER BY satırları sıraya koyar: ASC en küçükle başlar, DESC ise en büyükle başlar."
            },
            {
              en: "Aggregate functions like COUNT, SUM, AVG, MIN, and MAX [[turn]] whole groups into clear summaries.",
              tr: "COUNT, SUM, AVG, MIN ve MAX gibi toplama fonksiyonları bütün grupları net özetlere dönüştürür."
            },
            {
              en: "WHERE [[filters]] rows before grouping, whereas HAVING [[filters]] groups after grouping finishes.",
              tr: "WHERE gruplamadan önce satırları filtreler, HAVING ise gruplama bittikten sonra grupları filtreler."
            },
            {
              en: "INSERT, UPDATE, and DELETE [[change]] real table data, so developers always [[guard]] them with WHERE.",
              tr: "INSERT, UPDATE ve DELETE gerçek tablo verisini değiştirir, bu yüzden geliştiriciler onları her zaman WHERE ile korur."
            },
            {
              en: "JOIN [[links]] tables through ON by matching each foreign key to its primary key.",
              tr: "JOIN, her yabancı anahtarı birincil anahtarıyla eşleştirerek ON aracılığıyla tabloları bağlar."
            },
            {
              en: "The joined answer [[looks]] like one big table, yet each name still [[lives]] in only one place.",
              tr: "Birleştirilmiş yanıt tek bir büyük tablo gibi görünür, ancak her isim hâlâ yalnızca tek bir yerde yaşar."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Soon, you [[will summarize]] huge datasets effortlessly with GROUP BY and AVG.",
              tr: "Yakında GROUP BY ve AVG ile devasa veri kümelerini zahmetsizce özetleyeceksiniz."
            },
            {
              en: "On the exam, you [[will distinguish]] WHERE from HAVING immediately and [[earn]] easy points.",
              tr: "Sınavda WHERE ile HAVING'i anında ayırt edeceksiniz ve kolay puanlar kazanacaksınız."
            },
            {
              en: "Every time you [[write]] UPDATE or DELETE, you [[will add]] the WHERE clause first.",
              tr: "Ne zaman UPDATE veya DELETE yazarsanız, önce WHERE yan tümcesini ekleyeceksiniz."
            },
            {
              en: "You [[will test]] destructive changes carefully because one missing WHERE [[will wipe]] every row.",
              tr: "Yıkıcı değişiklikleri dikkatlice test edeceksiniz çünkü eksik bir WHERE her satırı silecektir."
            },
            {
              en: "When managers [[ask]] for combined reports, you [[will write]] clean JOIN queries using ON.",
              tr: "Yöneticiler birleşik raporlar istediğinde, ON kullanarak temiz JOIN sorguları yazacaksınız."
            },
            {
              en: "Your database [[will stay]] free of duplicates while your queries [[return]] rich, readable answers.",
              tr: "Sorgularınız zengin ve okunabilir yanıtlar döndürürken, veritabanınız kopyalardan uzak kalacaktır."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the exact difference between WHERE and HAVING in SQL?",
        qTr: "SQL'de WHERE ile HAVING arasındaki tam fark nedir?",
        a: "WHERE filters individual rows BEFORE GROUP BY creates groups. HAVING filters whole groups AFTER GROUP BY summarizes them (for example, HAVING AVG(grade) > 70 keeps courses 101 and 103).",
        aTr: "WHERE, GROUP BY grupları oluşturmadan ÖNCE tek tek satırları filtreler. HAVING ise GROUP BY onları özetledikten SONRA bütün grupları filtreler (örneğin HAVING AVG(grade) > 70, 101 ve 103 numaralı dersleri tutar)."
      },
      {
        q: "What happens if you run UPDATE Students SET city = 'Istanbul'; or DELETE FROM Students; without a WHERE clause?",
        qTr: "WHERE yan tümcesi olmadan UPDATE Students SET city = 'Istanbul'; veya DELETE FROM Students; çalıştırırsanız ne olur?",
        a: "UPDATE moves every single student to Istanbul, and DELETE empties the entire table immediately — with no undo.",
        aTr: "UPDATE her bir öğrenciyi İstanbul'a taşır ve DELETE tüm tabloyu anında boşaltır — geri alma yoktur."
      },
      {
        q: "In a JOIN query, what is the role of the ON keyword?",
        qTr: "Bir JOIN sorgusunda ON anahtar kelimesinin görevi nedir?",
        a: "ON matches each foreign key with the primary key it points to (such as Enrollments.student_id = Students.id), combining tables into one readable result while keeping data stored only once.",
        aTr: "ON her yabancı anahtarı işaret ettiği birincil anahtarla eşleştirir (Enrollments.student_id = Students.id gibi); veriyi yalnızca bir kez saklarken tabloları tek bir okunabilir sonuçta birleştirir."
      }
    ]
  }
];
