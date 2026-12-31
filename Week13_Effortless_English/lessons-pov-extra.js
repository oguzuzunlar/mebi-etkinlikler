/* Week 13 — Extended Point of View Stories (Lessons 1–5) */
window.EE_POV_EXTRA = {
  1: {
    perfect: {
      label: "Present Perfect (Since Then)",
      trLabel: "Present Perfect (Geçmişten Bugüne)",
      segments: [
        {
          en: "Since that wild Tuesday disaster, Derya [[has moved]] her coding club off that messy plain text file and into a real SQLite database.",
          tr: "O çılgın salı günü felaketinden beri Derya, kodlama kulübünü o dağınık düz metin dosyasından çıkarıp gerçek bir SQLite veritabanına taşıdı."
        },
        {
          en: "She [[has never lost]] a single member record again because the DBMS handles concurrency control cleanly.",
          tr: "Artık tek bir üye kaydını bile bir daha asla kaybetmedi çünkü DBMS eşzamanlılık kontrolünü temiz bir şekilde yönetiyor."
        },
        {
          en: "Every helper [[has learned]] to draw an E-R diagram like a blueprint before creating any table.",
          tr: "Her yardımcı, herhangi bir tablo oluşturmadan önce bir mimari plan gibi E-R diyagramı çizmeyi öğrendi."
        },
        {
          en: "Their Registrations junction table [[has kept]] one value per cell for months, so workshop counts stay super clear.",
          tr: "Registrations bağlantı tabloları aylardır hücre başına tek değer tutuyor, bu yüzden atölye sayıları çok net kalıyor."
        },
        {
          en: "The new foreign keys [[have already blocked]] several accidental entries, including invalid IDs like member 99.",
          tr: "Yeni yabancı anahtarlar, 99 numaralı üye gibi geçersiz ID'ler de dâhil olmak üzere şimdiden birkaç yanlış girişi engelledi."
        },
        {
          en: "Since upgrading her setup, Derya [[has smiled]] every time a new student joins her coding club!",
          tr: "Sistemini yükselttiğinden beri Derya, kodlama kulübüne her yeni öğrenci katıldığında gülümsüyor!"
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "At the start of that crazy Tuesday, Derya [[was storing]] every club member's details inside one giant plain text file.",
          tr: "O çılgın salı gününün başında Derya, her kulüp üyesinin bilgilerini tek bir dev düz metin dosyasında saklıyordu."
        },
        {
          en: "Suddenly, two club helpers [[were editing]] the exact same file at once, and half the records [[were disappearing]] before their eyes!",
          tr: "Aniden iki kulüp yardımcısı tam aynı dosyayı aynı anda düzenliyordu ve kayıtların yarısı gözlerinin önünde kayboluyordu!"
        },
        {
          en: "A few minutes later, Derya [[was drawing]] rectangles for Members and Workshops on the whiteboard while the whole team [[was watching]].",
          tr: "Birkaç dakika sonra tüm ekip izlerken, Derya beyaz tahtaya Members ve Workshops için dikdörtgenler çiziyordu."
        },
        {
          en: "Right now, the club app [[is asking]] SQLite for data safely instead of touching raw files directly.",
          tr: "Şu anda kulüp uygulaması, ham dosyalara doğrudan dokunmak yerine veriyi SQLite'tan güvenli bir şekilde istiyor."
        },
        {
          en: "Today, every member [[is getting]] a unique primary key, and the Registrations table [[is linking]] members to workshops cleanly.",
          tr: "Bugün her üye benzersiz bir birincil anahtar alıyor ve Registrations tablosu üyeleri atölyelere temizce bağlıyor."
        },
        {
          en: "Look at Derya now — she [[is happily running]] the whole coding club with zero duplicates and zero stress!",
          tr: "Şimdi Derya'ya bakın — tüm kodlama kulübünü sıfır tekrar ve sıfır stresle neşeyle yönetiyor!"
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "First of all, an application [[must never touch]] raw data files directly; it [[should always ask]] the DBMS instead.",
          tr: "Öncelikle bir uygulama ham veri dosyalarına asla doğrudan dokunmamalı; bunun yerine her zaman DBMS'ten istemelidir."
        },
        {
          en: "If two helpers edit a plain file together, simultaneous changes [[might overwrite]] each other without concurrency control.",
          tr: "İki yardımcı düz bir dosyayı birlikte düzenlerse, eşzamanlı değişiklikler eşzamanlılık kontrolü olmadan birbirinin üzerine yazabilir."
        },
        {
          en: "Before you build any database tables, you [[should draw]] a clear E-R diagram like a blueprint.",
          tr: "Herhangi bir veritabanı tablosu kurmadan önce bir mimari plan gibi net bir E-R diyagramı çizmelisiniz."
        },
        {
          en: "A primary key [[must uniquely identify]] each row, so it [[can never be]] repeated or left empty.",
          tr: "Bir birincil anahtar her satırı benzersiz biçimde tanımlamalıdır; bu yüzden asla tekrarlanamaz veya boş bırakılamaz."
        },
        {
          en: "Because relational tables follow one value per cell, Derya [[could not stuff]] a list of workshops inside one box.",
          tr: "İlişkisel tablolar hücre başına tek değer kuralını izlediği için Derya, bir atölye listesini tek bir kutunun içine sıkıştıramadı."
        },
        {
          en: "For any many-to-many relationship like members and workshops, you [[have to create]] a clean junction table.",
          tr: "Üyeler ve atölyeler gibi herhangi bir çoka-çok ilişki için temiz bir bağlantı tablosu oluşturmak zorundasınız."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Derya had stayed on that plain text file, more club records [[would have vanished]] every busy week.",
          tr: "Eğer Derya o düz metin dosyasında kalsaydı, her yoğun hafta daha fazla kulüp kaydı kaybolurdu."
        },
        {
          en: "If two users [[edit]] a plain file at the exact same moment, they [[will overwrite]] each other's work.",
          tr: "Eğer iki kullanıcı düz bir dosyayı tam aynı anda düzenlerse, birbirlerinin işinin üzerine yazarlar."
        },
        {
          en: "If you [[tried]] to skip the E-R diagram, you [[would easily miss]] important relationships like many-to-many links.",
          tr: "Eğer E-R diyagramını atlamaya çalışsanız, çoka-çok bağlar gibi önemli ilişkileri kolayca kaçırırdınız."
        },
        {
          en: "If a sleepy helper [[adds]] an entry for member 99, Derya's DBMS [[will refuse]] that invalid foreign key immediately.",
          tr: "Eğer uykulu bir yardımcı 99 numaralı üye için kayıt eklerse, Derya'nın DBMS'i o geçersiz yabancı anahtarı hemen reddeder."
        },
        {
          en: "If a single cell [[held]] three workshop names together, searching and counting grades [[would become]] messy and painful.",
          tr: "Eğer tek bir hücre üç atölye adını bir arada tutsaydı, arama yapmak ve not saymak dağınık ve zahmetli olurdu."
        },
        {
          en: "If you [[design]] your primary keys and junction tables right from the start, your apps [[will stay]] clean and reliable.",
          tr: "Eğer birincil anahtarlarınızı ve bağlantı tablolarınızı en baştan doğru tasarlarsanız, uygulamalarınız temiz ve güvenilir kalır."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "Before Derya upgraded, the club's member details [[were copied]] in many places and [[were overwritten]] during simultaneous edits.",
          tr: "Derya yükseltme yapmadan önce kulübün üye bilgileri birçok yere kopyalanıyordu ve eşzamanlı düzenlemeler sırasında üzerine yazılıyordu."
        },
        {
          en: "In a relational database, data [[is organized]] into neat tables where each row represents one clear record.",
          tr: "İlişkisel bir veritabanında veriler, her satırın tek bir net kaydı temsil ettiği düzenli tablolarda düzenlenir."
        },
        {
          en: "The relational model [[was proposed]] by E. F. Codd in 1970, and it [[is still used]] around the world today.",
          tr: "İlişkisel model 1970 yılında E. F. Codd tarafından önerildi ve bugün hâlâ dünya çapında kullanılıyor."
        },
        {
          en: "In Derya's new design, each entity [[is drawn]] as a rectangle and each relationship [[is drawn]] as a diamond.",
          tr: "Derya'nın yeni tasarımında her varlık bir dikdörtgen olarak ve her ilişki bir eşkenar dörtgen olarak çizilir."
        },
        {
          en: "An invalid foreign key like member 99 [[is rejected]] automatically before bad data can enter the table.",
          tr: "99 numaralı üye gibi geçersiz bir yabancı anahtar, hatalı veri tabloya giremeden otomatik olarak reddedilir."
        },
        {
          en: "Next semester, Derya's clean blueprint [[will be shared]] with every new coding club team on campus!",
          tr: "Gelecek dönem Derya'nın temiz mimari planı kampüsteki her yeni kodlama kulübü ekibiyle paylaşılacak!"
        }
      ]
    }
  },
  2: {
    perfect: {
      label: "Present Perfect (Since Then)",
      trLabel: "Present Perfect (Geçmişten Bugüne)",
      segments: [
        {
          en: "Since opening coffee.db at midnight, Emir [[has built]] a clean Beans table right inside SQLite.",
          tr: "Gece yarısı coffee.db dosyasını açtığından beri Emir, doğrudan SQLite içinde temiz bir Beans tablosu kurdu."
        },
        {
          en: "He [[has already learned]] the difference between DDL for structure and DML for the rows inside.",
          tr: "Yapı için DDL ile içerideki satırlar için DML arasındaki farkı şimdiden öğrendi."
        },
        {
          en: "After forgetting quotes around 'Colombia' once, Emir [[has never forgotten]] single quotes on text values again!",
          tr: "'Colombia' etrafında tırnakları bir kez unuttuktan sonra Emir, metin değerlerinde tek tırnakları bir daha asla unutmadı!"
        },
        {
          en: "He [[has added]] a new roast column using ALTER TABLE without losing a single coffee bean record.",
          tr: "Tek bir kahve çekirdeği kaydını bile kaybetmeden ALTER TABLE kullanarak yeni bir kavrum sütunu ekledi."
        },
        {
          en: "Emir [[has run]] dozens of SELECT and WHERE queries, and they [[have never changed]] one saved value.",
          tr: "Emir onlarca SELECT ve WHERE sorgusu çalıştırdı ve bunlar tek bir kayıtlı değeri bile asla değiştirmedi."
        },
        {
          en: "Thankfully, he [[has stayed]] away from DROP TABLE since that scary 2 a.m. moment!",
          tr: "Neyse ki gece saat 2'deki o korkutucu andan beri DROP TABLE komutundan uzak durdu!"
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "At midnight, Emir [[was opening]] his terminal because he [[was building]] a database for his favorite coffee shop.",
          tr: "Gece yarısı Emir terminalini açıyordu çünkü en sevdiği kahve dükkânı için bir veritabanı kuruyordu."
        },
        {
          en: "While he [[was filtering]] Colombian beans, SQLite [[was complaining]] because he forgot the single quotes.",
          tr: "Kolombiya çekirdeklerini filtrelerken SQLite şikâyet ediyordu çünkü Emir tek tırnakları unutmuştu."
        },
        {
          en: "At 2 a.m., Emir's sleepy finger [[was hovering]] right over the Enter key after he typed DROP TABLE Beans;!",
          tr: "Gece saat 2'de Emir, DROP TABLE Beans; yazdıktan sonra uykulu parmağı tam Enter tuşunun üzerinde geziniyordu!"
        },
        {
          en: "Right now, Emir [[is using]] .schema Beans in SQLite to check every column neatly.",
          tr: "Şu anda Emir, her sütunu düzenli şekilde kontrol etmek için SQLite'ta .schema Beans kullanıyor."
        },
        {
          en: "He [[is combining]] WHERE conditions with AND so the coffee shop can find affordable Colombian beans fast.",
          tr: "Kahve dükkânının uygun fiyatlı Kolombiya çekirdeklerini hızlıca bulabilmesi için WHERE koşullarını AND ile birleştiriyor."
        },
        {
          en: "Today, students around the world [[are practicing]] declarative SQL across SQLite, MySQL, and PostgreSQL!",
          tr: "Bugün dünya çapındaki öğrenciler SQLite, MySQL ve PostgreSQL'de bildirimsel SQL pratikleri yapıyor!"
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "In SQLite, you [[do not have to run]] USE coffee; because the coffee.db file itself is the whole database.",
          tr: "SQLite'ta USE coffee; çalıştırmak zorunda değilsiniz çünkü coffee.db dosyasının kendisi tüm veritabanıdır."
        },
        {
          en: "Inside a WHERE clause, you [[must put]] text like 'Colombia' or 'Rize' in single quotes, while numbers [[must not use]] quotes.",
          tr: "Bir WHERE yan tümcesi içinde 'Colombia' veya 'Rize' gibi metinleri tek tırnak içine koymalısınız, sayılar ise tırnak kullanmamalıdır."
        },
        {
          en: "You [[can practice]] SELECT * FROM Students; freely because a SELECT query [[cannot alter]] your data.",
          tr: "SELECT * FROM Students; sorgusunu rahatça çalışabilirsiniz çünkü bir SELECT sorgusu verilerinizi değiştiremez."
        },
        {
          en: "If the coffee shop wants a roast level later, Emir [[can add]] a new column with ALTER TABLE instead of rebuilding everything.",
          tr: "Eğer kahve dükkânı daha sonra bir kavrum seviyesi isterse Emir, her şeyi baştan kurmak yerine ALTER TABLE ile yeni bir sütun ekleyebilir."
        },
        {
          en: "You [[should remember]] small dialect differences: MySQL uses DESCRIBE, whereas SQLite uses .schema.",
          tr: "Küçük lehçe farklarını hatırlamalısınız: MySQL DESCRIBE kullanırken, SQLite .schema kullanır."
        },
        {
          en: "Above all, you [[must pause]] twice before running DROP TABLE because one wrong press [[could destroy]] all your data with no undo!",
          tr: "Her şeyden önce DROP TABLE çalıştırmadan önce iki kez durmalısınız çünkü tek bir yanlış basış tüm verilerinizi geri dönüşsüz yok edebilir!"
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Emir had hit Enter on DROP TABLE Beans; at 2 a.m., his entire coffee database [[would have vanished]] immediately.",
          tr: "Eğer Emir gece 2'de DROP TABLE Beans; üzerinde Enter'a bassaydı, tüm kahve veritabanı anında yok olurdu."
        },
        {
          en: "If you [[forget]] single quotes around 'Rize', SQLite [[will complain]] and reject your WHERE query.",
          tr: "Eğer 'Rize' etrafındaki tek tırnakları unutursanız, SQLite itiraz eder ve WHERE sorgunuzu reddeder."
        },
        {
          en: "If you [[run]] WHERE city = 'Rize' AND age > 19, the database [[will return]] only Zeynep, not Ayse.",
          tr: "Eğer WHERE city = 'Rize' AND age > 19 çalıştırırsanız, veritabanı Ayşe'yi değil yalnızca Zeynep'i döndürür."
        },
        {
          en: "If you [[typed]] DESCRIBE Beans; inside SQLite, the terminal [[would not understand]] that MySQL command.",
          tr: "Eğer SQLite içinde DESCRIBE Beans; yazsanız, terminal o MySQL komutunu anlamazdı."
        },
        {
          en: "If you [[need]] to add a roast column later, ALTER TABLE [[will expand]] your table without deleting old beans.",
          tr: "Eğer daha sonra bir kavrum sütunu eklemeniz gerekirse, ALTER TABLE eski çekirdekleri silmeden tablonuzu genişletir."
        },
        {
          en: "If SQL [[were not]] declarative, beginners [[would spend]] hours telling the disk how to search byte by byte!",
          tr: "Eğer SQL bildirimsel olmasaydı, yeni başlayanlar diske bayt bayt nasıl arama yapacağını anlatarak saatler harcardı!"
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "SQL's ancestor SEQUEL [[was created]] at IBM in the 1970s, and standard SQL [[was approved]] by ANSI in 1986.",
          tr: "SQL'in atası SEQUEL 1970'lerde IBM'de oluşturuldu ve standart SQL 1986'da ANSI tarafından onaylandı."
        },
        {
          en: "In Emir's coffee shop project, the Beans table structure [[was defined]] once using the DDL command CREATE TABLE.",
          tr: "Emir'in kahve dükkânı projesinde Beans tablosunun yapısı, DDL komutu CREATE TABLE kullanılarak bir kez tanımlandı."
        },
        {
          en: "After the shop owner asked for more detail, a roast column [[was added]] safely with ALTER TABLE.",
          tr: "Dükkân sahibi daha fazla ayrıntı istedikten sonra ALTER TABLE ile güvenle bir kavrum sütunu eklendi."
        },
        {
          en: "In a WHERE clause, text strings [[are wrapped]] in single quotes, while plain numbers [[are written]] without quotes.",
          tr: "Bir WHERE yan tümcesinde metin ifadeleri tek tırnak içine alınır, düz sayılar ise tırnaksız yazılır."
        },
        {
          en: "When SELECT * FROM Beans; runs, every column [[is displayed]], yet zero rows [[are modified]].",
          tr: "SELECT * FROM Beans; çalıştığında her sütun görüntülenir ancak sıfır satır değiştirilir."
        },
        {
          en: "Remember the golden warning: if DROP TABLE runs, every row [[is erased]] immediately and cannot [[be undone]]!",
          tr: "Altın uyarıyı hatırlayın: DROP TABLE çalışırsa her satır anında silinir ve geri alınamaz!"
        }
      ]
    }
  },
  3: {
    perfect: {
      label: "Present Perfect (Since Then)",
      trLabel: "Present Perfect (Geçmişten Bugüne)",
      segments: [
        {
          en: "All afternoon, Sude [[has helped]] her professor prepare the final grade report from the School database.",
          tr: "Bütün öğleden sonra Sude, profesörünün Okul veritabanından final not raporunu hazırlamasına yardım etti."
        },
        {
          en: "She [[has sorted]] the oldest students with ORDER BY age DESC and [[has counted]] Rize students with COUNT(*).",
          tr: "En büyük öğrencileri ORDER BY age DESC ile sıraladı ve Rize'li öğrencileri COUNT(*) ile saydı."
        },
        {
          en: "Using GROUP BY and AVG(grade), Sude [[has found]] that course 101 Intro to CE has the top average of 78.33.",
          tr: "GROUP BY ve AVG(grade) kullanarak Sude, 101 numaralı Intro to CE dersinin 78.33 ile en yüksek ortalamaya sahip olduğunu buldu."
        },
        {
          en: "She [[has inserted]] Deniz from Izmir and [[has updated]] Can's city to Istanbul carefully with WHERE id = 4.",
          tr: "İzmir'den Deniz'i ekledi ve WHERE id = 4 ile Can'ın şehrini dikkatlice İstanbul olarak güncelledi."
        },
        {
          en: "Since that scary close call, Sude [[has double-checked]] every WHERE clause before pressing Enter on DELETE.",
          tr: "O korkutucu kıl payı andan beri Sude, DELETE'te Enter'a basmadan önce her WHERE yan tümcesini iki kez kontrol etti."
        },
        {
          en: "Best of all, her JOIN query [[has printed]] names next to course titles while keeping every name stored only once!",
          tr: "En güzeli de, JOIN sorgusu her ismi yalnızca bir kez saklarken adları ders başlıklarının yanında yazdırdı!"
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "While final grades [[were coming]] out soon, Sude [[was checking]] every table inside the School database.",
          tr: "Final notları yakında açıklanacakken, Sude Okul veritabanındaki her tabloyu kontrol ediyordu."
        },
        {
          en: "She [[was grouping]] rows by course_id and [[was filtering]] out course 102 because its average was below 70.",
          tr: "Satırları course_id'ye göre grupluyordu ve ortalaması 70'in altında olduğu için 102 numaralı dersi eliyordu."
        },
        {
          en: "Because she was exhausted, Sude [[was nearly running]] DELETE FROM Students; with no WHERE clause!",
          tr: "Çok yorgun olduğu için Sude neredeyse WHERE yan tümcesi olmadan DELETE FROM Students; çalıştırıyordu!"
        },
        {
          en: "Right now, Sude [[is drinking]] a glass of water and [[is adding]] WHERE id = 5 to remove only Deniz safely.",
          tr: "Şu anda Sude bir bardak su içiyor ve yalnızca Deniz'i güvenle silmek için WHERE id = 5 ekliyor."
        },
        {
          en: "Next, her query [[is matching]] foreign keys to primary keys with ON so all three tables line up nicely.",
          tr: "Sonra sorgusu, üç tablonun güzelce hizalanması için yabancı anahtarları ON ile birincil anahtarlarla eşleştiriyor."
        },
        {
          en: "Her professor [[is reading]] the finished report and [[is smiling]] at the clean, accurate numbers!",
          tr: "Profesörü bitmiş raporu okuyor ve temiz, doğru sayılara gülümsüyor!"
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "When you want the largest numbers at the top, you [[should write]] ORDER BY DESC because ASC is the default.",
          tr: "En büyük sayıları en üstte istediğinizde ORDER BY DESC yazmalısınız çünkü ASC varsayılandır."
        },
        {
          en: "You [[cannot use]] WHERE to filter course averages after grouping; you [[have to use]] HAVING instead.",
          tr: "Gruplamadan sonra ders ortalamalarını filtrelemek için WHERE kullanamazsınız; onun yerine HAVING kullanmak zorundasınız."
        },
        {
          en: "With aggregate functions like COUNT, SUM, AVG, MIN, and MAX, you [[can summarize]] hundreds of rows quickly.",
          tr: "COUNT, SUM, AVG, MIN ve MAX gibi toplama fonksiyonlarıyla yüzlerce satırı hızlıca özetleyebilirsiniz."
        },
        {
          en: "You [[must never forget]] the WHERE clause on UPDATE or DELETE, or you [[might hit]] every single student row!",
          tr: "UPDATE veya DELETE komutlarında WHERE yan tümcesini asla unutmamalısınız, yoksa her bir öğrenci satırını etkileyebilirsiniz!"
        },
        {
          en: "Sude [[could have emptied]] the entire Students table by accident if she had not stopped to check her query.",
          tr: "Sude sorgusunu kontrol etmek için durmasaydı, tüm Students tablosunu yanlışlıkla boşaltabilirdi."
        },
        {
          en: "To show names beside course titles, you [[can combine]] Enrollments, Students, and Courses with JOIN and ON.",
          tr: "Adları ders başlıklarının yanında göstermek için Enrollments, Students ve Courses tablolarını JOIN ve ON ile birleştirebilirsiniz."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Sude had hit Enter on DELETE FROM Students; without WHERE, the entire table [[would have turned]] completely empty.",
          tr: "Eğer Sude WHERE olmadan DELETE FROM Students; üzerinde Enter'a bassaydı, tüm tablo tamamen boş kalırdı."
        },
        {
          en: "If you [[run]] UPDATE Students SET city = 'Istanbul'; with no WHERE, every student in the table [[will move]] to Istanbul!",
          tr: "Eğer WHERE olmadan UPDATE Students SET city = 'Istanbul'; çalıştırırsanız, tablodaki her öğrenci İstanbul'a taşınır!"
        },
        {
          en: "If you [[add]] HAVING AVG(grade) > 70, SQL [[will drop]] course 102 and keep courses 101 and 103.",
          tr: "Eğer HAVING AVG(grade) > 70 eklerseniz, SQL 102 numaralı dersi eler ve 101 ile 103 numaralı dersleri tutar."
        },
        {
          en: "If you [[forgot]] DESC on ORDER BY age, SQL [[would put]] the youngest student first instead of Zeynep.",
          tr: "Eğer ORDER BY age ifadesinde DESC'i unutsanız, SQL Zeynep yerine en genç öğrenciyi en başa koyardı."
        },
        {
          en: "If we [[stored]] student names inside Enrollments instead of using JOIN, renaming one student [[would require]] updating many rows.",
          tr: "Eğer JOIN kullanmak yerine öğrenci adlarını Enrollments içinde saklasaydık, bir öğrencinin adını değiştirmek birçok satırı güncellemeyi gerektirirdi."
        },
        {
          en: "If you [[double-check]] WHERE first on every edit, you [[will save]] your database from painful accidents.",
          tr: "Eğer her düzenlemede önce WHERE'i iki kez kontrol ederseniz, veritabanınızı acı verici kazalardan kurtarırsınız."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "In Sude's report, the rows [[were sorted]] from oldest to youngest by ORDER BY age DESC.",
          tr: "Sude'nin raporunda satırlar, ORDER BY age DESC ile en büyükten en küçüğe sıralandı."
        },
        {
          en: "Individual rows [[are filtered]] by WHERE before grouping, while whole groups [[are filtered]] by HAVING afterward.",
          tr: "Tek tek satırlar gruplamadan önce WHERE ile filtrelenirken, bütün gruplar sonrasında HAVING ile filtrelenir."
        },
        {
          en: "After Enrollments [[was grouped]] by course_id, each course average [[was calculated]] with AVG(grade).",
          tr: "Enrollments tablosu course_id'ye göre gruplandıktan sonra, her dersin ortalaması AVG(grade) ile hesaplandı."
        },
        {
          en: "Deniz [[was inserted]] as student 5, and Can's city [[was updated]] to Istanbul using WHERE id = 4.",
          tr: "Deniz 5 numaralı öğrenci olarak eklendi ve Can'ın şehri WHERE id = 4 kullanılarak İstanbul olarak güncellendi."
        },
        {
          en: "In a JOIN query, foreign keys [[are matched]] to primary keys through the ON keyword.",
          tr: "Bir JOIN sorgusunda yabancı anahtarlar, ON anahtar kelimesi aracılığıyla birincil anahtarlarla eşleştirilir."
        },
        {
          en: "Even though the result looks flat, each student name and course title [[is stored]] only once inside the database!",
          tr: "Sonuç düz görünse de her öğrenci adı ve ders başlığı veritabanının içinde yalnızca bir kez saklanır!"
        }
      ]
    }
  },
  4: {
    perfect: {
      label: "Present Perfect (Since Then)",
      trLabel: "Present Perfect (Geçmişten Bugüne)",
      segments: [
        {
          en: "Since that stormy concert night, Tolga [[has trusted]] database transactions with every single bank transfer.",
          tr: "O fırtınalı konser gecesinden beri Tolga, her bir banka transferinde veritabanı işlemlerine (transaction) güvendi."
        },
        {
          en: "He [[has seen]] ROLLBACK rescue his 500 liras instantly when lightning cut the power halfway through.",
          tr: "Yıldırım elektriği tam ortada kestiğinde, ROLLBACK'in 500 lirasını anında kurtardığını gördü."
        },
        {
          en: "The four ACID guarantees [[have protected]] both his wallet and the very last rock concert ticket in Istanbul.",
          tr: "Dört ACID güvencesi hem cüzdanını hem de İstanbul'daki son rock konser biletini korudu."
        },
        {
          en: "Even after the ticket server rebooted, Durability [[has kept]] Tolga's committed seat completely safe.",
          tr: "Bilet sunucusu yeniden başlasa bile Kalıcılık (Durability), Tolga'nın onaylanan koltuğunu tamamen güvende tuttu."
        },
        {
          en: "Since the engineers added idx_city, the ticket app [[has stopped]] scanning 10 million rows one by one.",
          tr: "Mühendisler idx_city indeksini eklediğinden beri bilet uygulaması 10 milyon satırı tek tek taramayı bıraktı."
        },
        {
          en: "Their smart team [[has indexed]] only searched columns so writes stay quick and storage stays reasonable!",
          tr: "Akıllı ekipleri yalnızca aranan sütunları indeksledi; böylece yazmalar hızlı ve depolama makul kalıyor!"
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "Tolga [[was sending]] 500 liras for the last concert ticket when lightning struck the street and cut the power!",
          tr: "Tolga son konser bileti için 500 lira gönderiyordu ki sokağa yıldırım düştü ve elektrik kesildi!"
        },
        {
          en: "At that exact second, another fan [[was clicking]] 'buy' on the very same last seat!",
          tr: "Tam o saniyede başka bir hayran da aynı son koltukta 'satın al'a basıyordu!"
        },
        {
          en: "Thanks to Isolation, the DBMS [[was finishing]] one buyer's order first while the second fan [[was waiting]] cleanly.",
          tr: "İzolasyon sayesinde ikinci hayran temizce beklerken, DBMS önce bir alıcının siparişini bitiriyordu."
        },
        {
          en: "Right now, the ticket database [[is wrapping]] every transfer between BEGIN and COMMIT for safety.",
          tr: "Şu anda bilet veritabanı, güvenlik için her transferi BEGIN ve COMMIT arasına sarıyor."
        },
        {
          en: "When millions of fans search by city today, the tree index [[is jumping]] straight to the right rows instead of reading everything.",
          tr: "Bugün milyonlarca hayran şehre göre arama yaptığında ağaç indeksi her şeyi okumak yerine doğrudan doğru satırlara atlıyor."
        },
        {
          en: "And look at Tolga tonight — he [[is cheering]] in the front row at the concert with a huge smile!",
          tr: "Ve bu gece Tolga'ya bakın — kocaman bir gülümsemeyle konserin en ön sırasında tezahürat yapıyor!"
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "A bank money transfer [[must be]] all or nothing, so you [[have to wrap]] both steps inside a transaction.",
          tr: "Bir banka para transferi ya hep ya hiç olmalıdır; bu yüzden her iki adımı da bir işlem içine sarmak zorundasınız."
        },
        {
          en: "Without transactions, a crash after step one [[could make]] 500 liras vanish into thin air!",
          tr: "İşlemler olmadan, birinci adımdan sonraki bir çökme 500 liranın buhar olup uçmasına yol açabilir!"
        },
        {
          en: "Under Consistency, no account balance [[may ever drop]] below zero if the bank forbids negative balances.",
          tr: "Tutarlılık altında, eğer banka eksi bakiyeleri yasaklıyorsa hiçbir hesap bakiyesi asla sıfırın altına düşemez."
        },
        {
          en: "Two concurrent ticket buyers [[must not interfere]] with each other; Isolation guarantees one wins and the other sees 'sold out'.",
          tr: "İki eşzamanlı bilet alıcısı birbirine karışmamalıdır; İzolasyon birinin kazanmasını ve diğerinin 'tükendi' görmesini garanti eder."
        },
        {
          en: "You [[can make]] searches blazing fast with CREATE INDEX, just like checking the list at the back of a book.",
          tr: "Tıpkı bir kitabın arkasındaki listeye bakmak gibi, CREATE INDEX ile aramaları şimşek hızında yapabilirsiniz."
        },
        {
          en: "Still, you [[should not index]] every single column because extra indexes use disk space and [[might slow]] down writes!",
          tr: "Yine de her bir sütunu indekslememelisiniz çünkü ekstra indeksler disk alanı kullanır ve yazmaları yavaşlatabilir!"
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If the bank had not used a transaction, Tolga's 500 liras [[would have disappeared]] during the lightning crash.",
          tr: "Eğer banka bir işlem kullanmasaydı, Tolga'nın 500 lirası yıldırım çökmesi sırasında kaybolurdu."
        },
        {
          en: "If anything [[breaks]] before COMMIT, the database [[will roll back]] every step like it never even started.",
          tr: "Eğer COMMIT'ten önce herhangi bir şey bozulursa, veritabanı sanki hiç başlamamış gibi her adımı geri alır."
        },
        {
          en: "If the server [[restarts]] one second after COMMIT, Durability [[will still keep]] Tolga's ticket saved.",
          tr: "Eğer sunucu COMMIT'ten bir saniye sonra yeniden başlarsa, Kalıcılık yine de Tolga'nın biletini kayıtlı tutar."
        },
        {
          en: "If Isolation [[did not exist]], two fans clicking 'buy' together [[would both buy]] the same last concert seat!",
          tr: "Eğer İzolasyon olmasaydı, birlikte 'satın al'a basan iki hayranın ikisi birden aynı son konser koltuğunu alırdı!"
        },
        {
          en: "If a 10-million-row table [[lacks]] an index on city, SQL [[will scan]] every row in slow O(n) linear time.",
          tr: "Eğer 10 milyon satırlık bir tabloda city üzerinde bir indeks yoksa, SQL yavaş O(n) doğrusal zamanda her satırı tarar."
        },
        {
          en: "If engineers [[indexed]] every column just in case, every INSERT and UPDATE [[would become]] noticeably slower.",
          tr: "Eğer mühendisler ne olur ne olmaz diye her sütunu indeksleseydi, her INSERT ve UPDATE fark edilir şekilde yavaşlardı."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "During a transfer, two separate UPDATE steps [[are grouped]] inside one single transaction using BEGIN and COMMIT.",
          tr: "Bir transfer sırasında iki ayrı UPDATE adımı, BEGIN ve COMMIT kullanılarak tek bir işlem içinde gruplanır."
        },
        {
          en: "When lightning hit the street, both steps [[were rolled back]] automatically before any money could vanish.",
          tr: "Sokağa yıldırım düştüğünde, hiç para kaybolmadan önce her iki adım da otomatik olarak geri alındı."
        },
        {
          en: "When the second fan clicked too late, the message 'sold out' [[was displayed]] cleanly thanks to Isolation.",
          tr: "İkinci hayran çok geç bastığında, İzolasyon sayesinde 'tükendi' mesajı temiz bir şekilde görüntülendi."
        },
        {
          en: "Once a transaction [[is committed]], the saved data [[is protected]] even through power loss and sudden restarts.",
          tr: "Bir işlem onaylandığında (commit), kaydedilen veri elektrik kesintisinde ve ani yeniden başlatmalarda bile korunur."
        },
        {
          en: "To replace slow O(n) scans, a sorted tree index [[was created]] with CREATE INDEX idx_city ON Tickets(city);.",
          tr: "Yavaş O(n) taramaların yerine geçmek için CREATE INDEX idx_city ON Tickets(city); ile sıralı bir ağaç indeksi oluşturuldu."
        },
        {
          en: "Remember the trade-off: whenever a row changes, every index on that table [[must be updated]] too!",
          tr: "Ödünleşimi hatırlayın: bir satır her değiştiğinde, o tablodaki her indeksin de güncellenmesi gerekir!"
        }
      ]
    }
  },
  5: {
    perfect: {
      label: "Present Perfect (Since Then)",
      trLabel: "Present Perfect (Geçmişten Bugüne)",
      segments: [
        {
          en: "Since joining the online bookstore, Asli [[has combined]] relational SQL for orders with MongoDB for flexible catalogues.",
          tr: "Çevrimiçi kitapçıya katıldığından beri Aslı, siparişler için ilişkisel SQL ile esnek kataloglar için MongoDB'yi birleştirdi."
        },
        {
          en: "Her team [[has already added]] Redis for fast in-memory sessions and a vector database for similar book recommendations.",
          tr: "Ekibi, hızlı bellek içi oturumlar için Redis'i ve benzer kitap önerileri için bir vektör veritabanını şimdiden ekledi."
        },
        {
          en: "By renting Amazon RDS in the cloud, they [[have handed]] backups, patches, and scaling to the provider.",
          tr: "Bulutta Amazon RDS kiralayarak yedeklemeleri, yamaları ve ölçeklendirmeyi sağlayıcıya devrettiler."
        },
        {
          en: "For five-year sales trends, their analysts [[have moved]] huge OLAP reads out of OLTP and into a data warehouse.",
          tr: "Beş yıllık satış eğilimleri için analistleri, dev OLAP okumalarını OLTP'den çıkarıp bir veri ambarına taşıdı."
        },
        {
          en: "Asli [[has never executed]] an AI-generated SQL query without reading every line carefully first.",
          tr: "Aslı, önce her satırını dikkatlice okumadan yapay zekâ tarafından üretilen hiçbir SQL sorgusunu asla çalıştırmadı."
        },
        {
          en: "After finishing Week 13 and her library design, Asli [[has become]] super excited for Week 14 Cybersecurity!",
          tr: "13. haftayı ve kütüphane tasarımını bitirdikten sonra Aslı, 14. hafta Siber Güvenlik için süper heyecanlandı!"
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "When Asli started her job, her bookstore [[was selling]] millions of books every month across a busy online platform.",
          tr: "Aslı işine başladığında kitapçısı, yoğun bir çevrimiçi platform üzerinden her ay milyonlarca kitap satıyordu."
        },
        {
          en: "Right now, Amazon RDS [[is managing]] backups and patches while virtual machines and containers [[are running]] under the hood.",
          tr: "Şu anda arka planda sanal makineler ve konteynerler çalışırken, Amazon RDS yedeklemeleri ve yamaları yönetiyor."
        },
        {
          en: "Her operational database [[is handling]] day-to-day OLTP orders, while the warehouse [[is running]] big historical OLAP queries.",
          tr: "Operasyonel veritabanı günlük OLTP siparişlerini yürütürken, veri ambarı büyük tarihsel OLAP sorgularını çalıştırıyor."
        },
        {
          en: "On Friday, an AI LLM [[was turning]] Asli's plain English question into SQL, and she [[was inspecting]] every single word!",
          tr: "Cuma günü bir yapay zekâ LLM'i, Aslı'nın düz İngilizce sorusunu SQL'e çeviriyordu ve Aslı her bir kelimeyi inceliyordu!"
        },
        {
          en: "During lab Task 5, Asli [[was testing]] UPDATE Students SET city = 'X'; with no WHERE, and all four students moved to X!",
          tr: "Laboratuvar 5. Görev sırasında Aslı WHERE olmadan UPDATE Students SET city = 'X'; deniyordu ve dört öğrencinin hepsi X'e taşındı!"
        },
        {
          en: "Today, she [[is looking]] forward to next week's lessons on phishing, SQL injection, and encryption basics!",
          tr: "Bugün gelecek haftanın oltalama, SQL enjeksiyonu ve şifreleme temelleri derslerini dört gözle bekliyor!"
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "Following the golden rule of thumb, you [[should start]] with a relational database unless you have a clear reason not to.",
          tr: "Altın genel kuralı izleyerek, aksini yapmak için net bir nedeniniz yoksa ilişkisel bir veritabanıyla başlamalısınız."
        },
        {
          en: "With flexible JSON-like catalogues, a document database like MongoDB [[can adapt]] easily, while Redis [[can serve]] fast caches.",
          tr: "Esnek JSON benzeri kataloglarda MongoDB gibi bir belge veritabanı kolayca uyum sağlayabilir, Redis ise hızlı önbellekler sunabilir."
        },
        {
          en: "When using managed cloud databases, teams [[do not have to babysit]] their own servers, though they [[must pay]] monthly costs.",
          tr: "Yönetilen bulut veritabanlarını kullanırken ekiplerin kendi sunucularıyla uğraşması gerekmez; ancak aylık maliyet ödemek zorundadırlar."
        },
        {
          en: "An AI Text-to-SQL tool [[might invent]] a fake column name, write a wrong join, or even suggest a destructive DELETE!",
          tr: "Bir yapay zekâ Text-to-SQL aracı sahte bir sütun adı uydurabilir, yanlış bir JOIN yazabilir hatta yıkıcı bir DELETE önerebilir!"
        },
        {
          en: "Therefore, you [[must always read]] generated SQL first and [[should test]] it with a read-only account or sample data.",
          tr: "Bu nedenle üretilen SQL'i her zaman önce okumalısınız ve salt okunur bir hesap veya örnek veriyle test etmelisiniz."
        },
        {
          en: "In your library design on paper, you [[have to add]] a Loans junction table because Members and Books are many-to-many.",
          tr: "Kâğıt üzerindeki kütüphane tasarımınızda bir Loans bağlantı tablosu eklemek zorundasınız çünkü Members ve Books çoka-çoktur."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Asli [[ran]] an AI-generated DELETE blindly on production, she [[would risk]] wiping real bookstore orders!",
          tr: "Eğer Aslı yapay zekâ tarafından üretilen bir DELETE'i canlı sistemde körü körüne çalıştırsaydı, gerçek kitapçı siparişlerini silme riski alırdı!"
        },
        {
          en: "If you [[use]] a read-only account when testing Text-to-SQL, an accidental DELETE [[will not harm]] real rows.",
          tr: "Eğer Text-to-SQL test ederken salt okunur bir hesap kullanırsanız, yanlış bir DELETE gerçek satırlara zarar vermez."
        },
        {
          en: "If a boss [[asks]] for five-year sales trends, you [[will reach]] for a data warehouse or lake rather than OLTP.",
          tr: "Eğer bir patron beş yıllık satış eğilimlerini isterse, OLTP yerine bir veri ambarına veya veri gölüne yönelirsiniz."
        },
        {
          en: "If the bookstore [[bought]] its own physical servers, its engineers [[would spend]] much more time on backups and patches.",
          tr: "Eğer kitapçı kendi fiziksel sunucularını satın alsaydı, mühendisleri yedeklemelere ve yamalara çok daha fazla zaman harcardı."
        },
        {
          en: "If you [[forget]] WHERE in Task 5 like UPDATE Students SET city = 'X';, all four students [[will end up]] in city X!",
          tr: "Eğer 5. Görevde UPDATE Students SET city = 'X'; gibi WHERE'i unutursanız, dört öğrencinin hepsi X şehrine taşınır!"
        },
        {
          en: "If you [[pair]] an LLM with a vector database of embeddings, your app [[will find]] similar books by meaning quickly.",
          tr: "Eğer bir LLM'i embedding'ler içeren bir vektör veritabanıyla eşleştirirseniz, uygulamanız anlamca benzer kitapları hızla bulur."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "In modern web systems, flexible JSON-like documents [[are stored]] in MongoDB, and fast session pairs [[are kept]] in Redis.",
          tr: "Modern web sistemlerinde esnek JSON benzeri belgeler MongoDB'de saklanır ve hızlı oturum çiftleri Redis'te tutulur."
        },
        {
          en: "With Amazon RDS, backups, patches, replication, and scaling [[are handled]] automatically by the cloud provider.",
          tr: "Amazon RDS ile yedeklemeler, yamalar, çoğaltma ve ölçeklendirme bulut sağlayıcısı tarafından otomatik olarak yönetilir."
        },
        {
          en: "Structured historical records [[are saved]] in a data warehouse, while raw data of every kind [[is stored]] cheaply in a data lake.",
          tr: "Yapılandırılmış tarihsel kayıtlar bir veri ambarında kaydedilir, her tür ham veri ise bir veri gölünde ucuza saklanır."
        },
        {
          en: "Inside vector databases, numeric fingerprints called embeddings [[are saved]] so similar text and images can [[be found]] fast.",
          tr: "Vektör veritabanlarının içinde, benzer metin ve görsellerin hızla bulunabilmesi için embedding adı verilen sayısal parmak izleri kaydedilir."
        },
        {
          en: "Before any AI query runs, the SQL text [[must be read]] by a human and [[should be verified]] on a tiny example.",
          tr: "Herhangi bir yapay zekâ sorgusu çalışmadan önce, SQL metni bir insan tarafından okunmalı ve küçük bir örnek üzerinde doğrulanmalıdır."
        },
        {
          en: "In Activity 2, both Book and Member foreign keys [[are combined]] inside Loans along with the loan date!",
          tr: "2. Etkinlikte hem Book hem de Member yabancı anahtarları ödünç alma tarihiyle birlikte Loans içinde birleştirilir!"
        }
      ]
    }
  }
};
