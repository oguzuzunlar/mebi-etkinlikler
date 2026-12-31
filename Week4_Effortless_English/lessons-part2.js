/* Week 4 — Effortless English Studio (Lessons 4–5)
 * Source: CEN105 Week_4.pdf — Linux and Terminal Basics I (All 65 Slides)
 */

window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "Pipes, grep & tar",
    title: "Lesson 4: Redirection, Pipes, grep, Links & tar Archives",
    subtitle: "Chaining small UNIX tools together with |, searching logs with grep & archiving",
    slideRange: "Slides 47–50 & 61–63 (Week 4)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome to Lesson Four! Give yourself a big cheer — you are now stepping into the TRUE magic of UNIX and Linux: redirection, pipes, grep, links, find, and tar archives! Ready? Let's go!",
        tr: "Dördüncü Derse hoş geldiniz! Kendinizi kocaman alkışlayın — şimdi UNIX ve Linux'un GERÇEK büyüsüne adım atıyorsunuz: yönlendirme, borular (pipes), grep, bağlantılar, find ve tar arşivleri! Hazır mısınız? Haydi başlayalım!"
      },
      {
        en: "First, let's master redirection! Normally, commands print their output onto your screen — that is standard output, or stdout. With a single angle bracket (>), you redirect stdout INTO a file — and watch out, it OVERWRITES anything already there! With double brackets (>>), you APPEND to the end of the file safely! And with (<), you feed a file into a command as standard input, or stdin!",
        tr: "Önce yönlendirmede ustalaşalım! Normalde komutlar çıktılarını ekranınıza yazdırır — bu standart çıktı, yani stdout'tur. Tek büyüktür işaretiyle (>) stdout'u bir dosyanın İÇİNE yönlendirirsiniz — ve dikkat, zaten orada olan her şeyin ÜZERİNE yazar! Çift işaretle (>>) dosyanın sonuna güvenle EKLERSİNİZ! Ve (<) ile bir dosyayı bir komuta standart girdi (stdin) olarak beslersiniz!"
      },
      {
        en: "For example: echo 'Hello' > a.txt writes Hello into a.txt. Then echo 'World' >> a.txt adds World right below it without erasing Hello! And ls -la > listing.txt saves your full directory list cleanly into a text file.",
        tr: "Örneğin: echo 'Hello' > a.txt, a.txt içine Hello yazar. Sonra echo 'World' >> a.txt, Hello'yu silmeden tam altına World ekler! Ve ls -la > listing.txt tam dizin listenizi temizce bir metin dosyasına kaydeder."
      },
      {
        en: "Now meet the pipe symbol (|)! The pipe is one of the most powerful ideas in UNIX history! It takes the output of command one and feeds it directly as the input of command two! Small programs, each doing ONE thing well, chained together like LEGO bricks!",
        tr: "Şimdi boru sembolüyle (|) tanışın! Boru, UNIX tarihindeki en güçlü fikirlerden biridir! Birinci komutun çıktısını alır ve doğrudan ikinci komutun girdisi olarak besler! Her biri TEK bir işi iyi yapan küçük programlar, LEGO parçaları gibi birbirine zincirlenir!"
      },
      {
        en: "Look at these three awesome pipe combos: cat /etc/passwd | grep alice finds alice's user line instantly! sort names.txt | uniq sorts names and removes duplicates! And ls | wc -l counts how many files are in your current folder!",
        tr: "Şu üç harika boru kombinasyonuna bakın: cat /etc/passwd | grep alice alice'in kullanıcı satırını anında bulur! sort names.txt | uniq isimleri sıralar ve tekrarları temizler! Ve ls | wc -l geçerli klasörünüzde kaç dosya olduğunu sayar!"
      },
      {
        en: "Speaking of grep — grep is one of the most used commands in ALL of engineering! Engineers use it every single day to search logs, source code, and configuration files. grep 'error' logfile.txt searches for the word error. Add -i for case-insensitive matching! Add -r to search recursively inside folders like ./src/! Add -n to print line numbers! Add -v to invert and EXCLUDE matches like 'debug'! And add -c to count how many lines matched!",
        tr: "grep'ten bahsetmişken — grep TÜM mühendislikte en çok kullanılan komutlardan biridir! Mühendisler kayıtları, kaynak kodunu ve yapılandırma dosyalarını aramak için her gün kullanır. grep 'error' logfile.txt error kelimesini arar. Büyük-küçük harf duyarsız eşleşme için -i ekleyin! ./src/ gibi klasörlerin içinde özyinelemeli aramak için -r ekleyin! Satır numaralarını yazdırmak için -n ekleyin! Ters çevirip 'debug' gibi eşleşmeleri HARİÇ tutmak için -v ekleyin! Ve kaç satır eşleştiğini saymak için -c ekleyin!"
      },
      {
        en: "Three more super-handy file tools! First, symbolic links: ln -s target linkname creates a shortcut — just like shortcuts on Windows, used everywhere in system configs! Second, find: find . -name '*.txt' finds every text file under the current folder, and find /var -user alice finds files owned by alice! Third, locate searches a fast index for filenames in an instant!",
        tr: "Üç süper pratik dosya aracı daha! Birincisi, sembolik bağlantılar: ln -s target linkname bir kısayol oluşturur — tıpkı Windows kısayolları gibi, sistem yapılandırmalarında her yerde kullanılır! İkincisi, find: find . -name '*.txt' geçerli klasör altındaki her metin dosyasını bulur ve find /var -user alice alice'e ait dosyaları bulur! Üçüncüsü, locate dosya adları için hızlı bir dizinde anında arama yapar!"
      },
      {
        en: "Now let's pack files up with tar! Six tiny flags tell you everything: c creates an archive, x extracts it, t lists contents without extracting, f specifies the filename, v turns on verbose output, and z uses gzip compression! Put them together: tar -cvf archive.tar file1 dir1 creates an archive. tar -zcvf archive.tar.gz compresses it with gzip. tar -zxvf extracts it back out. And tar -tvf lets you peek inside first!",
        tr: "Şimdi tar ile dosyaları paketleyelim! Altı minik bayrak size her şeyi anlatır: c arşiv oluşturur, x çıkarır, t çıkarmadan içeriği listeler, f dosya adını belirtir, v ayrıntılı çıktıyı açar ve z gzip sıkıştırma kullanır! Birleştirin: tar -cvf archive.tar file1 dir1 bir arşiv oluşturur. tar -zcvf archive.tar.gz onu gzip ile sıkıştırır. tar -zxvf geri çıkarır. Ve tar -tvf önce içine göz atmanızı sağlar!"
      },
      {
        en: "And don't forget the hands-on exercise from Slide 63! Practice all seven steps in your own terminal: run pwd, list home including hidden files, make directory cen105 with notes.txt inside, echo 'Week 4 — Linux basics' into it, restrict group and others to read-only, find all .txt files in home, and grep 'Linux' inside notes.txt! You'll feel unstoppable after that!",
        tr: "Ve 63. Slayttaki uygulamalı alıştırmayı unutmayın! Yedi adımın tamamını kendi terminalinizde deneyin: pwd çalıştırın, gizli dosyalar dâhil evi listeleyin, içinde notes.txt olan cen105 klasörü açın, içine echo ile 'Week 4 — Linux basics' yazın, grup ve diğerlerini salt okunur yapın, evdeki tüm .txt dosyalarını bulun ve notes.txt içinde 'Linux' aramak için grep kullanın! Bundan sonra kendinizi durdurulamaz hissedeceksiniz!"
      }
    ],
    vocab: [
      {
        phrase: "overwrite vs append",
        simpleEn: "Single > replaces the entire file content; double >> adds new text safely to the end.",
        examples: [
          "Watch out for overwrite vs append when redirecting output with > or >>.",
          "Using > by mistake erased the old log; use >> to append!"
        ],
        tr: "üzerine yazma ve sona ekleme farkı (> / >>)"
      },
      {
        phrase: "chained together",
        simpleEn: "Connecting small single-purpose commands using pipes (|) so each feeds the next.",
        examples: [
          "UNIX philosophy is small programs chained together with pipes.",
          "sort names.txt | uniq shows two simple tools chained together."
        ],
        tr: "birbirine zincirlenmiş"
      },
      {
        phrase: "case-insensitive search",
        simpleEn: "Searching text while ignoring uppercase and lowercase differences, using grep -i.",
        examples: [
          "Run grep -i 'error' to catch ERROR, Error, and error together.",
          "A case-insensitive search saves you from missing capitalized warnings."
        ],
        tr: "büyük-küçük harf duyarsız arama (grep -i)"
      },
      {
        phrase: "invert the match",
        simpleEn: "Showing all lines that do NOT contain your search word, using grep -v.",
        examples: [
          "Use grep -v 'debug' logfile.txt to invert the match and hide noisy debug lines.",
          "Engineers invert the match to filter out boring lines fast."
        ],
        tr: "eşleşmeyi tersine çevirmek / hariç tutmak (grep -v)"
      },
      {
        phrase: "symbolic link",
        simpleEn: "A pointer file created with ln -s that acts like a shortcut to another file or folder.",
        examples: [
          "A symbolic link points straight to the real config file.",
          "Run ln -s target linkname to create a symbolic link."
        ],
        tr: "sembolik bağlantı (kısayol, ln -s)"
      },
      {
        phrase: "compressed archive",
        simpleEn: "A bundle of files packed and shrunk with tar and gzip into a .tar.gz file.",
        examples: [
          "Create a compressed archive with tar -zcvf backup.tar.gz logs/.",
          "Use tar -zxvf to unpack a compressed archive."
        ],
        tr: "sıkıştırılmış arşiv (.tar.gz)"
      },
      {
        phrase: "list contents without extracting",
        simpleEn: "Peeking inside a tar file with tar -tvf before unpacking anything onto disk.",
        examples: [
          "Always list contents without extracting using tar -tvf first.",
          "It is smart to list contents without extracting when you receive a big archive."
        ],
        tr: "çıkarmadan içeriği listelemek (tar -tvf)"
      },
      {
        phrase: "count matching lines",
        simpleEn: "Checking how many lines match a word (grep -c) or counting piped items (wc -l).",
        examples: [
          "Run grep -c 'error' server.log to count matching lines quickly.",
          "Pipe ls into wc -l to count files in a folder."
        ],
        tr: "eşleşen satırları saymak (grep -c / wc -l)"
      }
    ],
    miniStory: {
      intro: "Meet Mert! A giant 10,000-line server log just exploded at midnight! He fights back with pipes, grep, find, and tar — and almost wipes his report with >! Shout your answers!",
      introTr: "Mert ile tanış! Gece yarısı dev bir 10.000 satırlık sunucu kaydı patladı! Borular, grep, find ve tar ile karşılık veriyor — ve neredeyse raporunu > ile siliyor! Cevaplarını söyle!",
      beats: [
        {
          type: "statement",
          en: "At midnight, Mert opens a giant 10,000-line file called app.log. He needs to find EVERY error — whether it says ERROR, Error, or error!",
          tr: "Gece yarısı Mert app.log adlı dev 10.000 satırlık bir dosya açar. ERROR, Error veya error yazsın fark etmeksizin HER hatayı bulması gerekir!"
        },
        {
          type: "qa",
          q: "Which grep flag makes the search case-insensitive?",
          qTr: "Hangi grep bayrağı aramayı büyük-küçük harf duyarsız yapar?",
          a: "-i! grep -i 'error' app.log! Add -n for line numbers!",
          aTr: "-i! grep -i 'error' app.log! Satır numaraları için -n ekleyin!"
        },
        {
          type: "statement",
          en: "Whoa! There are thousands of noisy 'debug' lines mixed in! Mert wants to hide every single debug line.",
          tr: "Vay! Araya binlerce gürültülü 'debug' satırı karışmış! Mert her bir debug satırını gizlemek ister."
        },
        {
          type: "qa",
          q: "Which grep flag excludes matching lines like 'debug'?",
          qTr: "Hangi grep bayrağı 'debug' gibi eşleşen satırları hariç tutar?",
          a: "-v! grep -v 'debug' inverts the match!",
          aTr: "-v! grep -v 'debug' eşleşmeyi tersine çevirir!"
        },
        {
          type: "statement",
          en: "Next, Mert chains commands with a pipe: grep -i 'error' app.log | wc -l! Boom — 42 errors!",
          tr: "Sonra Mert komutları bir boruyla zincirler: grep -i 'error' app.log | wc -l! Bum — 42 hata!"
        },
        {
          type: "qa",
          q: "What does the pipe symbol | do?",
          qTr: "Boru sembolü | ne yapar?",
          a: "It sends the output of command one into the input of command two!",
          aTr: "Birinci komutun çıktısını ikinci komutun girdisine gönderir!"
        },
        {
          type: "statement",
          en: "Mert saves his summary with echo 'Midnight Report' > report.txt. Then he adds '42 errors found!' — oops, he almost types ONE > again!",
          tr: "Mert özetini echo 'Midnight Report' > report.txt ile kaydeder. Sonra '42 errors found!' ekler — eyvah, neredeyse yine TEK > yazıyordu!"
        },
        {
          type: "qa",
          q: "Should he use > or >> to append without overwriting?",
          qTr: "Üzerine yazmadan sona eklemek için > mi yoksa >> mi kullanmalı?",
          a: "Double >>! Single > overwrites the entire file!",
          aTr: "Çift >>! Tek > tüm dosyanın üzerine yazar!"
        },
        {
          type: "statement",
          en: "Now Mert needs to find ALL .txt files inside his current folder and send them to his teammate.",
          tr: "Şimdi Mert geçerli klasöründeki TÜM .txt dosyalarını bulup takım arkadaşına göndermesi gerekir."
        },
        {
          type: "qa",
          q: "Which command finds all .txt files starting from the current folder?",
          qTr: "Geçerli klasörden başlayarak tüm .txt dosyalarını hangi komut bulur?",
          a: "find . -name '*.txt'!",
          aTr: "find . -name '*.txt'!"
        },
        {
          type: "statement",
          en: "He creates a handy shortcut to app.log using ln -s app.log latest.log — a symbolic link!",
          tr: "ln -s app.log latest.log kullanarak app.log'a kullanışlı bir kısayol — sembolik bağlantı — oluşturur!"
        },
        {
          type: "qa",
          q: "Now Mert packs app.log and report.txt into a gzip-compressed archive. Use tar -zcvf or tar -zxvf?",
          qTr: "Şimdi Mert app.log ve report.txt'yi gzip sıkıştırmalı arşive paketler. tar -zcvf mi tar -zxvf mi kullanır?",
          a: "tar -zcvf! c means CREATE, x means EXTRACT!",
          aTr: "tar -zcvf! c OLUŞTUR, x ÇIKAR demektir!"
        },
        {
          type: "statement",
          en: "Before emailing it, Mert runs tar -tvf backup.tar.gz to peek inside without extracting!",
          tr: "E-postayla göndermeden önce Mert çıkarmadan içine göz atmak için tar -tvf backup.tar.gz çalıştırır!"
        },
        {
          type: "qa",
          q: "What does the t flag mean in tar -tvf?",
          qTr: "tar -tvf içindeki t bayrağı ne anlama gelir?",
          a: "List contents without extracting!",
          aTr: "Çıkarmadan içeriği listele!"
        },
        {
          type: "statement",
          en: "Mission complete! With pipes, grep, >>, find, and tar, Mert solves the midnight mystery in five minutes flat!",
          tr: "Görev tamamlandı! Borular, grep, >>, find ve tar ile Mert gece yarısı gizemini tam beş dakikada çözer!"
        }
      ]
    },
    pov: {
      intro: "Hear Mert's log-hunting adventure in Past, Present, and Future!",
      introTr: "Mert'in kayıt avı macerasını Geçmiş, Geniş ve Gelecek zamanlarda dinle!",
      tenses: {
        past: {
          label: "Past (Last Midnight)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last midnight, Mert [[searched]] a giant log file with grep -in to find errors and line numbers.",
              tr: "Dün gece yarısı Mert hataları ve satır numaralarını bulmak için grep -in ile dev bir kayıt dosyasını aradı."
            },
            {
              en: "He [[filtered]] out noisy debug lines with grep -v and [[piped]] the result into wc -l.",
              tr: "grep -v ile gürültülü debug satırlarını eledi ve sonucu boruyla wc -l'ye aktardı."
            },
            {
              en: "He [[appended]] his findings with >> so he [[did not overwrite]] the report header.",
              tr: "Rapor başlığının üzerine yazmamak için bulgularını >> ile sona ekledi."
            },
            {
              en: "He [[found]] every matching .txt file using find . -name '*.txt'.",
              tr: "find . -name '*.txt' kullanarak eşleşen tüm .txt dosyalarını buldu."
            },
            {
              en: "He [[created]] a symbolic link with ln -s and [[packed]] the logs using tar -zcvf.",
              tr: "ln -s ile bir sembolik bağlantı oluşturdu ve kayıtları tar -zcvf ile paketledi."
            },
            {
              en: "Finally, he [[checked]] the archive contents with tar -tvf before sending it out.",
              tr: "Son olarak göndermeden önce tar -tvf ile arşiv içeriğini kontrol etti."
            }
          ]
        },
        present: {
          label: "Present (Every Week)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every week, Mert [[chains]] small UNIX tools together with the pipe symbol.",
              tr: "Her hafta Mert küçük UNIX araçlarını boru sembolüyle birbirine zincirler."
            },
            {
              en: "He [[uses]] sort and uniq to clean duplicate lines and ls | wc -l to count files.",
              tr: "Tekrarlayan satırları temizlemek için sort ve uniq, dosya saymak için ls | wc -l kullanır."
            },
            {
              en: "Whenever he [[wants]] safe logging, he [[picks]] >> instead of a single >.",
              tr: "Ne zaman güvenli kayıt istese tek > yerine >> seçer."
            },
            {
              en: "He [[searches]] whole source trees recursively with grep -r 'TODO' ./src/.",
              tr: "grep -r 'TODO' ./src/ ile tüm kaynak kod ağaçlarını özyinelemeli arar."
            },
            {
              en: "He [[extracts]] .tar.gz backups cleanly with tar -zxvf whenever he [[needs]] old files.",
              tr: "Eski dosyalara ihtiyaç duyduğunda .tar.gz yedeklerini tar -zxvf ile temizce çıkarır."
            },
            {
              en: "And he always [[keeps]] fast shortcuts with ln -s across his project folders.",
              tr: "Ve proje klasörleri boyunca ln -s ile hızlı kısayollar tutar."
            }
          ]
        },
        future: {
          label: "Future (In Industry)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In industry, you [[will search]] huge server logs with grep almost every single day.",
              tr: "Sektörde neredeyse her gün dev sunucu kayıtlarını grep ile arayacaksınız."
            },
            {
              en: "You [[will combine]] pipes like cat, grep, sort, uniq, and wc -l effortlessly.",
              tr: "cat, grep, sort, uniq ve wc -l gibi boruları zahmetsizce birleştireceksiniz."
            },
            {
              en: "You [[will never overwrite]] an important note by confusing > with >>.",
              tr: "> ile >> işaretlerini karıştırıp önemli bir notun üzerine asla yazmayacaksınız."
            },
            {
              en: "When moving backups, you [[will compress]] them with tar -zcvf and verify with tar -tvf.",
              tr: "Yedek taşırken onları tar -zcvf ile sıkıştırıp tar -tvf ile doğrulayacaksınız."
            },
            {
              en: "You [[will find]] lost files in seconds using find and locate.",
              tr: "find ve locate kullanarak kayıp dosyaları saniyeler içinde bulacaksınız."
            },
            {
              en: "Small UNIX tools [[will make]] your daily engineering life amazingly fast!",
              tr: "Küçük UNIX araçları günlük mühendislik hayatınızı inanılmaz hızlı kılacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Explain the difference between >, >>, <, and |.",
        qTr: ">, >>, < ve | arasındaki farkı açıklayın.",
        a: "> redirects stdout to a file (overwrites); >> appends stdout to the end; < feeds a file as stdin; | pipes output of command 1 into input of command 2.",
        aTr: "> stdout'u dosyaya yazar (üzerine yazar); >> stdout'u sona ekler; < dosyayı stdin olarak besler; | komut 1'in çıktısını komut 2'nin girdisine bağlar."
      },
      {
        q: "What do grep flags -i, -r, -n, -v, and -c do?",
        qTr: "grep bayrakları -i, -r, -n, -v ve -c ne işe yarar?",
        a: "-i case-insensitive, -r recursive search in directories, -n show line numbers, -v invert (exclude matches), -c count matching lines.",
        aTr: "-i büyük-küçük harf duyarsız, -r klasörlerde özyinelemeli arama, -n satır numarası göster, -v ters çevir (hariç tut), -c eşleşen satırları say."
      },
      {
        q: "What do the flags c, x, t, f, v, and z mean in tar commands?",
        qTr: "tar komutlarında c, x, t, f, v ve z bayrakları ne anlama gelir?",
        a: "c create, x extract, t list contents, f file, v verbose, z gzip compression (e.g., tar -zcvf to create, tar -zxvf to extract, tar -tvf to list).",
        aTr: "c oluştur, x çıkar, t içerik listele, f dosya, v ayrıntılı, z gzip sıkıştırma (örn. oluşturmak için tar -zcvf, çıkarmak için tar -zxvf, listelemek için tar -tvf)."
      }
    ]
  },

  {
    id: 5,
    shortTitle: "Users, apt, vim & curl",
    title: "Lesson 5: Users, apt, System Info, Editors & Networking",
    subtitle: "sudo safety, processes, nano vs vim at 2 AM, SSH & calling APIs with curl",
    slideRange: "Slides 51–60 & 64–65 (Week 4)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Congratulations! You made it to Lesson Five — the grand finale of Week Four! Today we bring together the real sysadmin and backend skills you use on cloud servers: users, apt packages, system monitoring, text editors like vim, and network tools like ssh and curl!",
        tr: "Tebrikler! Beşinci Derse ulaştınız — 4. Haftanın büyük finali! Bugün bulut sunucularında kullandığınız gerçek sistem yönetimi ve arka uç becerilerini birleştiriyoruz: kullanıcılar, apt paketleri, sistem izleme, vim gibi metin düzenleyiciler ve ssh ile curl gibi ağ araçları!"
      },
      {
        en: "First, users and groups! Run whoami to see who you are logged in as. Run id to see your user ID and group IDs, and groups to list your groups. Need administrator power for ONE command? Use sudo! Need a root shell? sudo su switches to root, and exit brings you back! Remember the golden safety rule: the root user has FULL control — NEVER run as root unnecessarily!",
        tr: "Önce kullanıcılar ve gruplar! Kimin olarak giriş yaptığınızı görmek için whoami çalıştırın. Kullanıcı ve grup kimliklerinizi görmek için id, gruplarınızı listelemek için groups çalıştırın. TEK bir komut için yönetici gücü mü lazım? sudo kullanın! Root kabuğu mu lazım? sudo su root'a geçirir ve exit geri döndürür! Altın güvenlik kuralını hatırlayın: root kullanıcısının TAM kontrolü vardır — ASLA gereksiz yere root olarak çalışmayın!"
      },
      {
        en: "On a real server, you also manage team accounts: useradd alice creates a user, userdel alice deletes a user, passwd alice sets a password, and usermod -aG sudo alice adds alice to the sudo group! Always control carefully what each person can do.",
        tr: "Gerçek bir sunucuda ekip hesaplarını da yönetirsiniz: useradd alice kullanıcı oluşturur, userdel alice siler, passwd alice şifre belirler ve usermod -aG sudo alice alice'i sudo grubuna ekler! Her kişinin ne yapabileceğini her zaman dikkatle kontrol edin."
      },
      {
        en: "Next, package management on Ubuntu with apt! Remember: apt requires root, so always use sudo! sudo apt update refreshes the package list. sudo apt upgrade upgrades installed packages. sudo apt install vim installs vim, sudo apt remove vim removes it, and sudo apt search python searches packages. Warning: NEVER run sudo apt upgrade on a production server without a maintenance window!",
        tr: "Sırada Ubuntu'da apt ile paket yönetimi var! Unutmayın: apt root gerektirir, bu yüzden her zaman sudo kullanın! sudo apt update paket listesini yeniler. sudo apt upgrade kurulu paketleri yükseltir. sudo apt install vim vim'i kurar, sudo apt remove vim kaldırır ve sudo apt search python paket arar. Uyarı: Bakım penceresi olmadan bir üretim sunucusunda ASLA sudo apt upgrade çalıştırmayın!"
      },
      {
        en: "Now let's watch your machine's health! For processes: ps -ef lists all running processes, ps aux | grep nginx hunts down one specific process, top shows a live real-time monitor, and kill -9 1234 force-kills a frozen process with PID 1234! For resources and network: df -h shows disk usage, free -h shows RAM and swap, ifconfig or ip addr displays network interfaces, and uptime tells you how long the system has been running!",
        tr: "Şimdi makinenizin sağlığını izleyelim! Süreçler için: ps -ef tüm çalışan süreçleri listeler, ps aux | grep nginx belirli bir süreci yakalar, top canlı gerçek zamanlı izleyici gösterir ve kill -9 1234, PID 1234'e sahip donmuş bir süreci zorla sonlandırır! Kaynaklar ve ağ için: df -h disk kullanımını, free -h RAM ve takas alanını (swap), ifconfig veya ip addr ağ arayüzlerini ve uptime sistemin ne zamandır çalıştığını gösterir!"
      },
      {
        en: "Need to edit a config file right inside the terminal? You have two friends: nano and vim! nano is beginner-friendly with shortcuts shown at the bottom — press Ctrl+O to save and Ctrl+X to exit. vim is steeper to learn, yet ESSENTIAL! Why learn vim? Because EVERY server in the world has vim! When you SSH into a remote server at two o'clock in the morning, there is NO graphical interface!",
        tr: "Terminal içinde bir yapılandırma dosyasını düzenlemeniz mi gerekiyor? İki arkadaşınız var: nano ve vim! nano yeni başlayan dostudur, kısayollar altta görünür — kaydetmek için Ctrl+O ve çıkmak için Ctrl+X. vim öğrenmesi daha diktir ama VAZGEÇİLMEZDİR! Neden vim öğrenmeli? Çünkü dünyadaki HER sunucuda vim vardır! Gece saat ikide uzak bir sunucuya SSH ile bağlandığınızda grafik arayüz YOKTUR!"
      },
      {
        en: "Memorize these five tiny vim keys and you'll survive any 2 AM emergency! Press i for insert mode so you can type. Press Esc to return to normal mode. Then type :w to save, :q to quit, :wq to save and quit, or :q! to quit WITHOUT saving!",
        tr: "Şu beş minik vim tuşunu ezberleyin ve gece 2 acil durumlarının hepsinden sağ çıkın! Yazabilmek için ekleme moduna geçmeye i tuşuna basın. Normal moda dönmek için Esc basın. Sonra kaydetmek için :w, çıkmak için :q, kaydedip çıkmak için :wq veya kaydetmeden çıkmak için :q! yazın!"
      },
      {
        en: "Finally, networking and APIs! ping google.com tests connectivity. ssh user@hostname connects you to remote cloud servers — add -p 2222 for a custom port! scp securely copies files over SSH to a remote host. wget downloads files. And curl fetches URLs and tests APIs right from the terminal!",
        tr: "Son olarak ağ ve API'ler! ping google.com bağlantıyı test eder. ssh user@hostname sizi uzak bulut sunucularına bağlar — özel port için -p 2222 ekleyin! scp dosyaları SSH üzerinden uzak makineye güvenle kopyalar. wget dosya indirir. Ve curl doğrudan terminalden URL çeker ve API test eder!"
      },
      {
        en: "Look how awesome curl is: curl https://api.github.com/users/torvalds fetches Linus Torvalds's GitHub profile! Pipe it into python3 -m json.tool to format the JSON neatly! Use curl -O to download a file, or curl -X POST -H 'Content-Type: application/json' -d to send JSON data to an API! This is literally how microservices talk to each other under the hood!",
        tr: "curl'ün ne kadar harika olduğuna bakın: curl https://api.github.com/users/torvalds Linus Torvalds'ın GitHub profilini getirir! JSON'u düzgün biçimlendirmek için onu boruyla python3 -m json.tool'a aktarın! Dosya indirmek için curl -O veya bir API'ye JSON verisi göndermek için curl -X POST -H 'Content-Type: application/json' -d kullanın! Mikroservisler arka planda tam olarak böyle konuşur!"
      },
      {
        en: "And that completes ALL of Week Four — from GNU/Linux history and directories, through permissions, pipes, grep, tar, users, apt, vim, SSH, and curl! Next week in Week Five, we climb higher with sed, awk, Bash scripting, Git, and GitHub. Awesome work — now test your reflexes in Elif's 2 AM server Mini-Story!",
        tr: "Ve bu 4. Haftanın TAMAMINI bitiriyor — GNU/Linux tarihi ve dizinlerden, izinlere, borulara, grep'e, tar'a, kullanıcılara, apt'ye, vim'e, SSH'ye ve curl'e kadar! Gelecek hafta 5. Haftada sed, awk, Bash betikleme, Git ve GitHub ile daha yükseğe çıkacağız. Harika iş — şimdi Elif'in gece 2 sunucu Mini Hikâyesinde reflekslerinizi test edin!"
      }
    ],
    vocab: [
      {
        phrase: "never run as root",
        simpleEn: "Avoid staying logged in as the root administrator because one tiny mistake can break the whole system.",
        examples: [
          "Never run as root unnecessarily — use sudo for just one command.",
          "Good sysadmins never run as root for everyday browsing or editing."
        ],
        tr: "gereksiz yere root olarak çalışma"
      },
      {
        phrase: "maintenance window",
        simpleEn: "A planned, low-traffic time slot when engineers safely update or restart production servers.",
        examples: [
          "Never run sudo apt upgrade on production without a maintenance window.",
          "We scheduled a maintenance window for Sunday at 3 AM."
        ],
        tr: "bakım penceresi (planlı güncelleme zamanı)"
      },
      {
        phrase: "force-kill a process",
        simpleEn: "Immediately stopping a frozen or stuck program using kill -9 and its PID.",
        examples: [
          "Find the stuck PID with ps aux | grep nginx, then force-kill a process with kill -9.",
          "kill -9 1234 lets you force-kill a process right away."
        ],
        tr: "bir süreci zorla sonlandırmak (kill -9)"
      },
      {
        phrase: "real-time process monitor",
        simpleEn: "A live dashboard inside the terminal (top) showing CPU, RAM, and active programs.",
        examples: [
          "Open top to see a real-time process monitor when the server slows down.",
          "top is the quickest real-time process monitor built into Linux."
        ],
        tr: "gerçek zamanlı süreç izleyici (top)"
      },
      {
        phrase: "no GUI at 2 AM",
        simpleEn: "When you connect to a broken remote server over SSH late at night, only the text terminal exists.",
        examples: [
          "Learn vim because there is no GUI at 2 AM on a remote server.",
          "With no GUI at 2 AM, ssh, grep, and vim save the day."
        ],
        tr: "gece 2'de grafik arayüz (GUI) yoktur"
      },
      {
        phrase: "save and quit",
        simpleEn: "Exiting vim after writing your changes to disk using :wq (or quitting without saving with :q!).",
        examples: [
          "Press Esc, then type :wq to save and quit in vim.",
          "If you messed up a config file, type :q! instead of save and quit."
        ],
        tr: "kaydet ve çık (:wq)"
      },
      {
        phrase: "connect to a remote server",
        simpleEn: "Opening a secure encrypted terminal session on another machine using ssh user@hostname.",
        examples: [
          "Engineers connect to a remote server on AWS using ssh.",
          "Add -p 2222 when you connect to a remote server on a custom port."
        ],
        tr: "uzak sunucuya bağlanmak (ssh)"
      },
      {
        phrase: "under the hood",
        simpleEn: "How web services and APIs really communicate internally behind the shiny interface.",
        examples: [
          "Testing APIs with curl teaches you how the web works under the hood.",
          "Microservices exchange JSON over HTTP under the hood."
        ],
        tr: "arka planda / işin mutfağında"
      }
    ],
    miniStory: {
      intro: "BEEP! BEEP! It is 2:00 AM and Elif's server goes down! Jump into her shoes and shout the exact Linux commands during the green pause!",
      introTr: "BİP! BİP! Saat gece 2:00 ve Elif'in sunucusu çöktü! Onun yerine geç ve yeşil beklemede tam Linux komutlarını yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "At 2:00 AM, Elif's phone rings! Her cloud web server on port 2222 stopped responding! She grabs her laptop immediately.",
          tr: "Gece saat 2:00'de Elif'in telefonu çalar! 2222 numaralı porttaki bulut web sunucusu yanıt vermeyi durdurmuştur! Hemen dizüstü bilgisayarını kapar."
        },
        {
          type: "qa",
          q: "Which command connects Elif to her remote server on port 2222?",
          qTr: "Elif'i 2222 numaralı porttaki uzak sunucusuna hangi komut bağlar?",
          a: "ssh -p 2222 user@hostname!",
          aTr: "ssh -p 2222 user@hostname!"
        },
        {
          type: "statement",
          en: "She logs in safely as elif — NOT as root! She checks who she is and what groups she belongs to.",
          tr: "root olarak DEĞİL, elif olarak güvenle giriş yapar! Kim olduğunu ve hangi gruplara ait olduğunu kontrol eder."
        },
        {
          type: "qa",
          q: "Should Elif stay logged in as root all night?",
          qTr: "Elif bütün gece root olarak giriş yapmış kalmalı mı?",
          a: "No! NEVER run as root unnecessarily! Use sudo for one command!",
          aTr: "Hayır! ASLA gereksiz yere root olarak çalışma! Tek komut için sudo kullan!"
        },
        {
          type: "statement",
          en: "Next, Elif checks disk space with df -h, RAM with free -h, and live processes with top! A stuck nginx worker with PID 1234 is eating 99 percent CPU!",
          tr: "Sonra Elif df -h ile disk alanını, free -h ile RAM'i ve top ile canlı süreçleri kontrol eder! PID 1234'e sahip sıkışmış bir nginx süreci CPU'nun yüzde 99'unu yiyor!"
        },
        {
          type: "qa",
          q: "Which command force-kills frozen process PID 1234?",
          qTr: "Donmuş PID 1234 sürecini hangi komut zorla sonlandırır?",
          a: "kill -9 1234!",
          aTr: "kill -9 1234!"
        },
        {
          type: "statement",
          en: "Now she must edit the server config file. Remember — at 2:00 AM over SSH, there is NO graphical interface! Only vim is installed on this server.",
          tr: "Şimdi sunucu yapılandırma dosyasını düzenlemesi gerekir. Unutmayın — gece 2'de SSH üzerinden grafik arayüz YOKTUR! Bu sunucuda yalnızca vim kuruludur."
        },
        {
          type: "qa",
          q: "In vim, which key switches to insert mode so Elif can type?",
          qTr: "vim'de Elif'in yazabilmesi için ekleme moduna hangi tuş geçirir?",
          a: "Press i for insert mode! Press Esc to return to normal mode!",
          aTr: "Ekleme modu için i tuşuna bas! Normal moda dönmek için Esc bas!"
        },
        {
          type: "statement",
          en: "She fixes the typo and hits Esc! Now she wants to save her fix and exit vim right away.",
          tr: "Yazım hatasını düzeltir ve Esc tuşuna basar! Şimdi düzeltmesini kaydedip vim'den hemen çıkmak ister."
        },
        {
          type: "qa",
          q: "What does Elif type in vim to save and quit?",
          qTr: "Elif vim'de kaydedip çıkmak için ne yazar?",
          a: ":wq! And :q! quits WITHOUT saving!",
          aTr: ":wq! Ve :q! kaydetmeden çıkar!"
        },
        {
          type: "statement",
          en: "Before sleeping, Elif wonders if she should run sudo apt upgrade on the live production server right now!",
          tr: "Uyumadan önce Elif canlı üretim sunucusunda hemen şimdi sudo apt upgrade çalıştırmalı mı diye düşünür!"
        },
        {
          type: "qa",
          q: "Should she run sudo apt upgrade on production without a maintenance window?",
          qTr: "Bakım penceresi olmadan üretim sunucusunda sudo apt upgrade çalıştırmalı mı?",
          a: "No! NEVER run sudo apt upgrade on production without a maintenance window!",
          aTr: "Hayır! Bakım penceresi olmadan üretim sunucusunda ASLA sudo apt upgrade çalıştırma!"
        },
        {
          type: "statement",
          en: "Finally, Elif tests her API endpoint right from the terminal and pipes the JSON through python3 -m json.tool!",
          tr: "Son olarak Elif API uç noktasını doğrudan terminalden test eder ve JSON'u boruyla python3 -m json.tool'dan geçirir!"
        },
        {
          type: "qa",
          q: "Which command calls APIs and fetches URLs straight from the terminal?",
          qTr: "Doğrudan terminalden API çağıran ve URL getiren komut hangisidir?",
          a: "curl! Like curl https://api.github.com/users/torvalds!",
          aTr: "curl! curl https://api.github.com/users/torvalds gibi!"
        },
        {
          type: "statement",
          en: "Status 200 OK! The website is back online! Elif smiles, logs out with exit, and goes back to sleep like a true Linux hero!",
          tr: "Durum 200 OK! Web sitesi tekrar çevrim içi! Elif gülümser, exit ile çıkış yapar ve gerçek bir Linux kahramanı gibi uyumaya döner!"
        }
      ]
    },
    pov: {
      intro: "Hear Elif's 2 AM rescue story in Past, Present, and Future!",
      introTr: "Elif'in gece 2 kurtarma hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle!",
      tenses: {
        past: {
          label: "Past (Last Night, 2 AM)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last night at 2 AM, Elif [[connected]] to her remote server with ssh -p 2222.",
              tr: "Dün gece saat 2'de Elif ssh -p 2222 ile uzak sunucusuna bağlandı."
            },
            {
              en: "She [[checked]] disk space with df -h, memory with free -h, and live CPU usage with top.",
              tr: "df -h ile disk alanını, free -h ile belleği ve top ile canlı CPU kullanımını kontrol etti."
            },
            {
              en: "She [[found]] a frozen process using ps aux | grep nginx and [[killed]] it with kill -9 1234.",
              tr: "ps aux | grep nginx ile donmuş bir süreç buldu ve kill -9 1234 ile onu sonlandırdı."
            },
            {
              en: "Then she [[opened]] the config file in vim, [[pressed]] i to edit, and [[typed]] :wq to save and quit.",
              tr: "Sonra yapılandırma dosyasını vim'de açtı, düzenlemek için i tuşuna bastı ve kaydedip çıkmak için :wq yazdı."
            },
            {
              en: "She smartly [[skipped]] sudo apt upgrade because there [[was]] no maintenance window.",
              tr: "Bakım penceresi olmadığı için akıllıca sudo apt upgrade'i atladı."
            },
            {
              en: "She [[tested]] the API with curl, [[saw]] clean JSON, and [[went]] back to sleep happily!",
              tr: "API'yi curl ile test etti, temiz JSON gördü ve mutlu bir şekilde uyumaya döndü!"
            }
          ]
        },
        present: {
          label: "Present (Every Admin)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every smart admin [[uses]] whoami, id, and sudo carefully and never [[stays]] logged in as root.",
              tr: "Her akıllı yönetici whoami, id ve sudo'yu dikkatle kullanır ve asla root olarak bağlı kalmaz."
            },
            {
              en: "When adding teammates, they [[run]] useradd, passwd, and usermod -aG sudo alice.",
              tr: "Ekip arkadaşı eklerken useradd, passwd ve usermod -aG sudo alice çalıştırırlar."
            },
            {
              en: "Before installing tools like vim, they [[refresh]] package lists using sudo apt update.",
              tr: "vim gibi araçları kurmadan önce sudo apt update kullanarak paket listelerini yenilerler."
            },
            {
              en: "Beginners [[love]] nano with Ctrl+O and Ctrl+X, while server pros [[rely]] on vim.",
              tr: "Yeni başlayanlar Ctrl+O ve Ctrl+X ile nano'yu severken sunucu profesyonelleri vim'e güvenir."
            },
            {
              en: "Engineers [[copy]] files safely with scp, [[download]] with wget, and [[probe]] connectivity with ping.",
              tr: "Mühendisler dosyaları scp ile güvenle kopyalar, wget ile indirir ve ping ile bağlantıyı sınar."
            },
            {
              en: "Every day, curl [[helps]] developers inspect REST APIs and microservices under the hood.",
              tr: "Her gün curl geliştiricilerin REST API'leri ve mikroservisleri arka planda incelemesine yardım eder."
            }
          ]
        },
        future: {
          label: "Future (Week 5 & Beyond)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week, in Week Five, you [[will build]] on these basics with sed, awk, and Bash scripting.",
              tr: "Gelecek hafta, 5. Haftada, bu temellerin üzerine sed, awk ve Bash betikleme ekleyeceksiniz."
            },
            {
              en: "You [[will also master]] Git and GitHub for real team version control and collaboration.",
              tr: "Gerçek ekip sürüm kontrolü ve iş birliği için Git ve GitHub'da da ustalaşacaksınız."
            },
            {
              en: "When you SSH into cloud servers, you [[will never panic]] without a graphical interface.",
              tr: "Bulut sunucularına SSH ile bağlandığınızda grafik arayüz olmadan asla paniklemeyeceksiniz."
            },
            {
              en: "You [[will check]] uptime, df -h, free -h, and ip addr automatically whenever trouble appears.",
              tr: "Sorun çıktığında uptime, df -h, free -h ve ip addr'i otomatik olarak kontrol edeceksiniz."
            },
            {
              en: "You [[will send]] GET and POST requests with curl like a seasoned backend engineer.",
              tr: "curl ile deneyimli bir arka uç mühendisi gibi GET ve POST istekleri göndereceksiniz."
            },
            {
              en: "Week Four [[will stay]] the foundation under every server, script, and container you build!",
              tr: "4. Hafta kuracağınız her sunucunun, betiğin ve konteynerin altındaki temel olarak kalacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "How do you exit vim in three situations: save and quit, quit only, and quit without saving?",
        qTr: "vim'den üç durumda nasıl çıkılır: kaydet ve çık, sadece çık ve kaydetmeden çık?",
        a: "First press Esc for normal mode: :wq = save and quit, :q = quit, :q! = quit without saving (and i enters insert mode).",
        aTr: "Önce normal mod için Esc basın: :wq = kaydet ve çık, :q = çık, :q! = kaydetmeden çık (ve i ekleme moduna geçirir)."
      },
      {
        q: "Which commands check processes, force-kill a PID, disk usage, RAM, and network interfaces?",
        qTr: "Süreçleri, bir PID'i zorla sonlandırmayı, disk kullanımını, RAM'i ve ağ arayüzlerini hangi komutlar kontrol eder?",
        a: "ps -ef / top (processes), kill -9 PID (force-kill), df -h (disk usage), free -h (RAM/swap), ifconfig or ip addr (network interfaces).",
        aTr: "ps -ef / top (süreçler), kill -9 PID (zorla sonlandır), df -h (disk), free -h (RAM/swap), ifconfig veya ip addr (ağ arayüzleri)."
      },
      {
        q: "Why should you avoid running sudo apt upgrade blindly on production, and what does curl do?",
        qTr: "Üretim sunucusunda neden körü körüne sudo apt upgrade çalıştırmamalısınız ve curl ne işe yarar?",
        a: "Upgrading production without a maintenance window can break running services. curl fetches URLs and sends HTTP GET/POST API requests straight from the terminal.",
        aTr: "Bakım penceresi olmadan yükseltme çalışan hizmetleri bozabilir. curl doğrudan terminalden URL çeker ve HTTP GET/POST API istekleri gönderir."
      }
    ]
  }
];
