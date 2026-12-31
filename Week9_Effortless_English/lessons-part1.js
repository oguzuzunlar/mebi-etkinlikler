/* Week 9 — Effortless English Studio (Lessons 1–3)
 * Source: CEN105 Week 9 — Operating Systems + Virtualization & Containers (Slides 1–20)
 */

window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "OS Fundamentals",
    title: "Lesson 1: OS Fundamentals — Kernel, Shell & System Calls",
    subtitle: "What an operating system does, the abstraction stack & user mode vs kernel mode",
    slideRange: "Slides 1–8 (Week 9)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hello, everyone! Welcome to Lesson One of our Week Nine Effortless English series! Take a deep breath, smile, and relax. Today we are diving into one of the most important topics in all of computer engineering: Operating Systems, plus Virtualization and Containers!",
        tr: "Herkese merhaba! 9. Hafta Effortless English serimizin Birinci Dersine hoş geldiniz! Derin bir nefes alın, gülümseyin ve rahatlayın. Bugün tüm bilgisayar mühendisliğinin en önemli konularından birine dalıyoruz: İşletim Sistemleri, artı Sanallaştırma ve Konteynerler!"
      },
      {
        en: "First, look at where we are on our roadmap! You already built strong foundations: number systems, Boolean logic, the Linux terminal, Git, algorithms, data structures, and programming languages. This week, we meet the software layer that manages the hardware, runs your programs, and powers the modern cloud!",
        tr: "Önce yol haritamızda nerede olduğumuza bakın! Güçlü temelleri zaten attınız: sayı sistemleri, Boolean mantığı, Linux terminali, Git, algoritmalar, veri yapıları ve programlama dilleri. Bu hafta donanımı yöneten, programlarınızı çalıştıran ve modern buluta güç veren yazılım katmanıyla tanışıyoruz!"
      },
      {
        en: "Next week comes Computer Networks and Internet Architecture, and after that Artificial Intelligence and Machine Learning. Remember this big truth: everything you will build for the rest of your degree runs on top of an operating system!",
        tr: "Önümüzdeki hafta Bilgisayar Ağları ve İnternet Mimarisi, ardından Yapay Zekâ ve Makine Öğrenmesi geliyor. Şu büyük gerçeği unutmayın: bölümünüzün geri kalanında inşa edeceğiniz her şey bir işletim sisteminin üzerinde çalışır!"
      },
      {
        en: "In Part One, we answer four super exciting questions! How can one CPU run dozens of programs 'at the same time'? Why can't one buggy program crash the whole computer? How can a program use more memory than the RAM installed? And where do the files you save actually go?",
        tr: "Birinci Bölümde dört süper heyecan verici soruyu yanıtlıyoruz! Tek bir CPU nasıl düzinelerce programı 'aynı anda' çalıştırabilir? Hatalı tek bir program neden tüm bilgisayarı çökertemez? Bir program nasıl takılı RAM'den daha fazla bellek kullanabilir? Ve kaydettiğiniz dosyalar gerçekte nereye gider?"
      },
      {
        en: "So, what IS an operating system? It is system software that manages computer hardware and provides services to application programs. Think of its three superpowers! First, it is a resource manager — it shares CPU, memory, storage, and I/O fairly among programs.",
        tr: "Peki işletim sistemi NEDİR? Bilgisayar donanımını yöneten ve uygulama programlarına hizmet sunan sistem yazılımıdır. Üç süper gücünü düşünün! İlk olarak bir kaynak yöneticisidir — CPU'yu, belleği, depolamayı ve G/Ç'yi programlar arasında adilce paylaştırır."
      },
      {
        en: "Second, the OS is an abstraction provider — it turns messy hardware into clean ideas like files, processes, windows, and sockets. Third, it is a protector — it keeps programs and users isolated from each other. Remember this rule: an application never talks to the disk controller directly! It asks the OS to 'save this file.'",
        tr: "İkinci olarak işletim sistemi bir soyutlama sağlayıcıdır — karmaşık donanımı dosyalar, süreçler, pencereler ve soketler gibi temiz fikirlere dönüştürür. Üçüncü olarak bir koruyucudur — programları ve kullanıcıları birbirinden izole tutar. Şu kuralı unutmayın: bir uygulama disk denetleyicisiyle asla doğrudan konuşmaz! İşletim sisteminden 'bu dosyayı kaydet' diye ister."
      },
      {
        en: "Now picture the Abstraction Stack from Week One! At the top sit Applications: your browser, your editor, games, and your own code. At the bottom sits Hardware: CPU, RAM, disk, network card, and display. Right in the middle sits the Operating System — kernel plus system services! Each layer hides the complexity of the one below, and the OS is the layer that hides the hardware!",
        tr: "Şimdi 1. Haftadaki Soyutlama Yığınını gözünüzde canlandırın! En üstte Uygulamalar durur: tarayıcınız, editörünüz, oyunlar ve kendi kodunuz. En altta Donanım vardır: CPU, RAM, disk, ağ kartı ve ekran. Tam ortada ise İşletim Sistemi bulunur — çekirdek artı sistem hizmetleri! Her katman bir alttakinin karmaşıklığını gizler ve işletim sistemi donanımı gizleyen katmandır!"
      },
      {
        en: "What does an OS actually do every single second? Four core jobs! Process management creates, schedules, and terminates running programs. Memory management gives each process its own memory and reclaims it afterwards. The file system organizes data into files and directories on storage. Device management talks to keyboards, disks, and GPUs through drivers. Plus, the OS handles security and protection, networking, and the user interface!",
        tr: "Bir işletim sistemi her saniye gerçekte ne yapar? Dört temel iş! Süreç yönetimi çalışan programları oluşturur, zamanlar ve sonlandırır. Bellek yönetimi her sürece kendi belleğini verir ve iş bitince geri alır. Dosya sistemi verileri depolamada dosya ve dizinlere düzenler. Aygıt yönetimi sürücüler aracılığıyla klavyeler, diskler ve GPU'larla konuşur. Ayrıca işletim sistemi güvenlik ve koruma, ağ iletişimi ve kullanıcı arayüzüyle de ilgilenir!"
      },
      {
        en: "Now stop and learn a classic exam distinction: Kernel, Shell, and Terminal are THREE different things! The kernel is the core of the OS — always running, with full access to hardware. The shell is a program that reads your commands and asks the kernel for services: CLI shells like bash, zsh, or PowerShell, or a GUI shell like your desktop with windows, icons, and menus. And the terminal emulator is just the window that hosts a shell!",
        tr: "Şimdi durun ve klasik bir sınav ayrımını öğrenin: Çekirdek (Kernel), Kabuk (Shell) ve Terminal ÜÇ farklı şeydir! Çekirdek işletim sisteminin özüdür — her zaman çalışır, donanıma tam erişimi vardır. Kabuk komutlarınızı okuyan ve çekirdekten hizmet isteyen bir programdır: bash, zsh veya PowerShell gibi CLI kabukları ya da pencereler, simgeler ve menülerle masaüstünüz gibi bir GUI kabuğu. Terminal öykünücüsü ise sadece bir kabuğa ev sahipliği yapan penceredir!"
      },
      {
        en: "Watch what happens the moment you type ls and hit Enter! First, the terminal passes your keystrokes to bash. Then bash makes a system call to the kernel. The kernel reads the directory from the disk, and the result travels all the way back up to your screen! Terminal, bash, system call, kernel, disk, and back to your screen — super clean, super fast!",
        tr: "ls yazıp Enter'a bastığınız anda ne olduğunu izleyin! Önce terminal tuş vuruşlarınızı bash'e iletir. Sonra bash çekirdeğe bir sistem çağrısı yapar. Çekirdek dizini diskten okur ve sonuç ekranınıza kadar geri yolculuk eder! Terminal, bash, sistem çağrısı, çekirdek, disk ve tekrar ekranınıza — süper temiz, süper hızlı!"
      },
      {
        en: "Finally, how does the OS stop a buggy app from destroying everything? With TWO CPU privilege modes! Ordinary programs run in user mode — restricted, with NO direct hardware access. The OS kernel runs in kernel mode — unrestricted! And a system call is the controlled doorway between the two. Famous system calls include open, read, write, fork, exec, and exit. Because of this split, a buggy or malicious app cannot crash the whole machine or read another program's memory! Awesome job — let's jump to the Vocabulary Phrases!",
        tr: "Son olarak işletim sistemi hatalı bir uygulamanın her şeyi mahvetmesini nasıl engeller? İKİ CPU yetki kipiyle! Sıradan programlar kullanıcı kipinde çalışır — kısıtlıdır, doğrudan donanım erişimi YOKTUR. İşletim sistemi çekirdeği çekirdek kipinde çalışır — kısıtlamasızdır! Ve sistem çağrısı bu ikisi arasındaki kontrollü kapıdır. Ünlü sistem çağrıları arasında open, read, write, fork, exec ve exit bulunur. Bu ayrım sayesinde hatalı veya kötü amaçlı bir uygulama tüm makineyi çökertemez ya da başka bir programın belleğini okuyamaz! Harika iş — Kelime Kalıplarına geçelim!"
      }
    ],
    vocab: [
      {
        phrase: "resource manager",
        simpleEn: "The part of the OS that shares CPU time, memory, storage, and I/O fairly among many programs.",
        examples: [
          "As a resource manager, the OS decides how much CPU time each app gets.",
          "Without a fair resource manager, one hungry game could freeze every other program."
        ],
        tr: "kaynak yöneticisi"
      },
      {
        phrase: "abstraction provider",
        simpleEn: "A layer that hides messy hardware details behind clean, easy concepts like files and windows.",
        examples: [
          "The OS acts as an abstraction provider so programmers do not touch raw disk signals.",
          "Clean files, processes, and sockets prove that the OS is a great abstraction provider."
        ],
        tr: "soyutlama sağlayıcı"
      },
      {
        phrase: "disk controller",
        simpleEn: "The low-level hardware circuit that actually reads and writes raw bits on a storage drive.",
        examples: [
          "An ordinary application never talks to the disk controller directly.",
          "Only the kernel communicates with the disk controller when you save a file."
        ],
        tr: "disk denetleyicisi"
      },
      {
        phrase: "hides the complexity",
        simpleEn: "Covers up messy, difficult details underneath so the layer above stays simple and clean.",
        examples: [
          "In the abstraction stack, each layer hides the complexity of the layer below.",
          "The operating system hides the complexity of CPU cores, RAM chips, and disks."
        ],
        tr: "karmaşıklığı gizler"
      },
      {
        phrase: "three different things",
        simpleEn: "A helpful reminder that people mix up three terms, even though each one plays a separate role.",
        examples: [
          "Remember for the exam: kernel, shell, and terminal are three different things.",
          "Students often confuse bash and the terminal window, but they are three different things."
        ],
        tr: "üç farklı şey"
      },
      {
        phrase: "terminal emulator",
        simpleEn: "The graphical window program that opens on your desktop and hosts a text-based shell inside.",
        examples: [
          "When you open the black command window, you are launching a terminal emulator.",
          "The terminal emulator does not run ls by itself; it passes the command to bash."
        ],
        tr: "terminal öykünücüsü"
      },
      {
        phrase: "controlled doorway",
        simpleEn: "A safe, strictly checked gate that lets restricted user apps politely ask the kernel for help.",
        examples: [
          "A system call is the controlled doorway between user mode and kernel mode.",
          "Using a controlled doorway stops buggy programs from damaging hardware directly."
        ],
        tr: "kontrollü kapı / geçit"
      },
      {
        phrase: "no direct hardware access",
        simpleEn: "A safety rule meaning regular applications cannot touch RAM, disks, or keyboards by themselves.",
        examples: [
          "Programs in user mode have no direct hardware access at all.",
          "With no direct hardware access, a crashing browser cannot break your whole laptop."
        ],
        tr: "doğrudan donanım erişimi olmaması"
      },
      {
        phrase: "reclaims it afterwards",
        simpleEn: "Takes borrowed memory or resources back safely once a program finishes running.",
        examples: [
          "The OS gives each process its own memory and reclaims it afterwards.",
          "When you close an app, the OS reclaims it afterwards so other apps can use that RAM."
        ],
        tr: "sonrasında onu geri alır"
      }
    ],
    miniStory: {
      intro: "Listen closely to Deniz's funny morning with an operating system! Answer every quick question out loud with energy!",
      introTr: "Deniz'in bir işletim sistemiyle geçen komik sabahını dikkatle dinle! Her hızlı soruyu yüksek sesle ve enerjiyle yanıtla!",
      beats: [
        {
          type: "statement",
          en: "Deniz opens a laptop and writes a tiny Python program that tries to save a file by screaming straight at the disk controller.",
          tr: "Deniz bir dizüstü bilgisayar açar ve doğrudan disk denetleyicisine bağırarak dosya kaydetmeye çalışan minik bir Python programı yazar."
        },
        {
          type: "qa",
          q: "Can Deniz's application talk to the disk controller directly?",
          qTr: "Deniz'in uygulaması disk denetleyicisiyle doğrudan konuşabilir mi?",
          a: "No! An application never talks to the disk controller directly. It must ask the OS!",
          aTr: "Hayır! Bir uygulama disk denetleyicisiyle asla doğrudan konuşmaz. İşletim sisteminden istemek zorundadır!"
        },
        {
          type: "statement",
          en: "The OS laughs politely and says, 'Relax, Deniz! I am the resource manager, the abstraction provider, and the protector around here!'",
          tr: "İşletim sistemi kibarca güler ve şöyle der: 'Rahatla Deniz! Buraların kaynak yöneticisi, soyutlama sağlayıcısı ve koruyucusu benim!'"
        },
        {
          type: "qa",
          q: "What are the three big roles of an operating system?",
          qTr: "Bir işletim sisteminin üç büyük rolü nedir?",
          a: "Resource manager, abstraction provider, and protector!",
          aTr: "Kaynak yöneticisi, soyutlama sağlayıcı ve koruyucu!"
        },
        {
          type: "statement",
          en: "Next, Deniz points at the abstraction stack on the wall: Applications on top, OS in the middle, and Hardware at the bottom.",
          tr: "Sonra Deniz duvardaki soyutlama yığınını işaret eder: en üstte Uygulamalar, ortada İşletim Sistemi ve en altta Donanım."
        },
        {
          type: "qa",
          q: "Which layer sits between applications and hardware to hide hardware complexity?",
          qTr: "Donanım karmaşıklığını gizlemek için uygulamalar ile donanım arasında hangi katman durur?",
          a: "The operating system! Kernel plus system services!",
          aTr: "İşletim sistemi! Çekirdek artı sistem hizmetleri!"
        },
        {
          type: "statement",
          en: "Deniz then tries to impress a friend by saying, 'The black window, bash, and the kernel are all the exact same thing!' Oops!",
          tr: "Deniz sonra bir arkadaşını etkilemek için 'Siyah pencere, bash ve çekirdek tamamen aynı şey!' der. Eyvah!"
        },
        {
          type: "qa",
          q: "Are the kernel, the shell, and the terminal one thing or three different things?",
          qTr: "Çekirdek, kabuk ve terminal tek bir şey mi yoksa üç farklı şey mi?",
          a: "Three different things! The kernel is the core, the shell reads commands, and the terminal emulator is the window!",
          aTr: "Üç farklı şey! Çekirdek özdür, kabuk komutları okur ve terminal öykünücüsü penceredir!"
        },
        {
          type: "statement",
          en: "So Deniz opens the terminal emulator, launches bash, types ls, and hits Enter! Watch the journey!",
          tr: "Bunun üzerine Deniz terminal öykünücüsünü açar, bash'i başlatır, ls yazar ve Enter'a basar! Yolculuğu izleyin!"
        },
        {
          type: "qa",
          q: "After Deniz types ls, what does bash use to ask the kernel to read the disk?",
          qTr: "Deniz ls yazdıktan sonra bash, çekirdekten diski okumasını istemek için ne kullanır?",
          a: "A system call! It goes terminal to bash to system call to kernel to disk, and back up!",
          aTr: "Bir sistem çağrısı! Terminalden bash'e, sistem çağrısına, çekirdeğe, diske gider ve yukarı geri döner!"
        },
        {
          type: "statement",
          en: "Suddenly, Deniz accidentally runs a buggy program that tries to overwrite the whole computer's RAM from user mode!",
          tr: "Aniden Deniz yanlışlıkla kullanıcı kipinden tüm bilgisayarın RAM'inin üzerine yazmaya çalışan hatalı bir program çalıştırır!"
        },
        {
          type: "qa",
          q: "Does a program in user mode have full, unrestricted hardware access?",
          qTr: "Kullanıcı kipindeki bir programın tam ve kısıtlamasız donanım erişimi var mı?",
          a: "No! User mode is restricted! Only kernel mode has unrestricted access!",
          aTr: "Hayır! Kullanıcı kipi kısıtlıdır! Yalnızca çekirdek kipinin kısıtlamasız erişimi vardır!"
        },
        {
          type: "statement",
          en: "The kernel slams the controlled doorway shut and says, 'Nice try, buggy app! Call open, read, write, fork, exec, or exit properly!'",
          tr: "Çekirdek kontrollü kapıyı hızla kapatır ve 'İyi denemeydi hatalı uygulama! open, read, write, fork, exec veya exit çağrılarını düzgün yap!' der."
        },
        {
          type: "qa",
          q: "Why do operating systems split user mode and kernel mode?",
          qTr: "İşletim sistemleri neden kullanıcı kipi ve çekirdek kipini ayırır?",
          a: "So a buggy or malicious app cannot crash the whole machine or read another program's memory!",
          aTr: "Hatalı veya kötü amaçlı bir uygulama tüm makineyi çökertemesin ya da başka bir programın belleğini okuyamasın diye!"
        },
        {
          type: "statement",
          en: "Deniz cheers happily! Everything stayed safe, clean, and isolated — thanks to the OS kernel and system calls!",
          tr: "Deniz sevinçle tezahürat yapar! Her şey güvenli, temiz ve izole kaldı — işletim sistemi çekirdeği ve sistem çağrıları sayesinde!"
        }
      ]
    },
    pov: {
      intro: "Hear Deniz's OS Fundamentals story in Past, Present, and Future. Feel the verb changes automatically!",
      introTr: "Deniz'in İşletim Sistemi Temelleri hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle. Fiil değişimlerini doğal olarak hisset!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Deniz [[opened]] a terminal emulator and [[launched]] the bash shell.",
              tr: "Dün Deniz bir terminal öykünücüsü açtı ve bash kabuğunu başlattı."
            },
            {
              en: "Deniz [[typed]] the ls command, and bash [[sent]] a system call to the kernel.",
              tr: "Deniz ls komutunu yazdı ve bash çekirdeğe bir sistem çağrısı gönderdi."
            },
            {
              en: "The kernel [[ran]] in kernel mode and [[read]] the directory data from the disk.",
              tr: "Çekirdek çekirdek kipinde çalıştı ve dizin verilerini diskten okudu."
            },
            {
              en: "Then the kernel [[passed]] the clean list of files all the way back up to the screen.",
              tr: "Sonra çekirdek temiz dosya listesini ekranın ta yukarısına geri iletti."
            },
            {
              en: "A buggy app [[tried]] to touch hardware from user mode, but the OS [[blocked]] it.",
              tr: "Hatalı bir uygulama kullanıcı kipinden donanıma dokunmaya çalıştı ama işletim sistemi onu engelledi."
            },
            {
              en: "The OS [[protected]] every other program and [[kept]] the laptop stable all day.",
              tr: "İşletim sistemi diğer tüm programları korudu ve dizüstü bilgisayarı bütün gün kararlı tuttu."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every morning, Deniz [[opens]] a terminal emulator and [[launches]] the bash shell.",
              tr: "Her sabah Deniz bir terminal öykünücüsü açar ve bash kabuğunu başlatır."
            },
            {
              en: "Deniz [[types]] the ls command, and bash [[sends]] a system call to the kernel.",
              tr: "Deniz ls komutunu yazar ve bash çekirdeğe bir sistem çağrısı gönderir."
            },
            {
              en: "The kernel [[runs]] in kernel mode and [[reads]] the directory data from the disk.",
              tr: "Çekirdek çekirdek kipinde çalışır ve dizin verilerini diskten okur."
            },
            {
              en: "Then the kernel [[passes]] the clean list of files all the way back up to the screen.",
              tr: "Sonra çekirdek temiz dosya listesini ekranın ta yukarısına geri iletir."
            },
            {
              en: "When a buggy app [[tries]] to touch hardware from user mode, the OS [[blocks]] it.",
              tr: "Hatalı bir uygulama kullanıcı kipinden donanıma dokunmaya çalıştığında işletim sistemi onu engeller."
            },
            {
              en: "The OS [[protects]] every other program and [[keeps]] the laptop stable every day.",
              tr: "İşletim sistemi diğer tüm programları korur ve dizüstü bilgisayarı her gün kararlı tutar."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, Deniz [[will open]] a terminal emulator and [[will launch]] the bash shell.",
              tr: "Yarın Deniz bir terminal öykünücüsü açacak ve bash kabuğunu başlatacak."
            },
            {
              en: "Deniz [[will type]] the ls command, and bash [[will send]] a system call to the kernel.",
              tr: "Deniz ls komutunu yazacak ve bash çekirdeğe bir sistem çağrısı gönderecek."
            },
            {
              en: "The kernel [[will run]] in kernel mode and [[will read]] the directory data from the disk.",
              tr: "Çekirdek çekirdek kipinde çalışacak ve dizin verilerini diskten okuyacak."
            },
            {
              en: "Then the kernel [[will pass]] the clean list of files all the way back up to the screen.",
              tr: "Sonra çekirdek temiz dosya listesini ekranın ta yukarısına geri iletecek."
            },
            {
              en: "If a buggy app [[tries]] to touch hardware from user mode, the OS [[will block]] it.",
              tr: "Hatalı bir uygulama kullanıcı kipinden donanıma dokunmaya çalışırsa işletim sistemi onu engelleyecek."
            },
            {
              en: "The OS [[will protect]] every other program and [[will keep]] the laptop stable all week.",
              tr: "İşletim sistemi diğer tüm programları koruyacak ve dizüstü bilgisayarı bütün hafta kararlı tutacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the exact difference between the kernel, the shell, and the terminal emulator?",
        qTr: "Çekirdek, kabuk ve terminal öykünücüsü arasındaki kesin fark nedir?",
        a: "The kernel is the always-running core of the OS with full hardware access. The shell (CLI like bash/zsh/PowerShell or GUI desktop) reads your commands and requests services from the kernel. The terminal emulator is simply the window that hosts a CLI shell.",
        aTr: "Çekirdek donanıma tam erişimi olan ve her zaman çalışan işletim sistemi özüdür. Kabuk (bash/zsh/PowerShell gibi CLI veya GUI masaüstü) komutlarınızı okur ve çekirdekten hizmet ister. Terminal öykünücüsü ise yalnızca bir CLI kabuğuna ev sahipliği yapan penceredir."
      },
      {
        q: "Trace the exact chain of events when you type ls in a Linux terminal.",
        qTr: "Bir Linux terminalinde ls yazdığınızda gerçekleşen olaylar zincirini sırasıyla izleyin.",
        a: "terminal emulator → bash (shell) → system call → kernel → disk → result travels back up to your screen.",
        aTr: "terminal öykünücüsü → bash (kabuk) → sistem çağrısı → çekirdek → disk → sonuç ekranınıza geri döner."
      },
      {
        q: "Why do operating systems separate user mode and kernel mode, and what connects them?",
        qTr: "İşletim sistemleri neden kullanıcı kipini ve çekirdek kipini ayırır ve ikisini ne birbirine bağlar?",
        a: "User mode restricts ordinary apps so a buggy or malicious program cannot crash the whole computer or read another program's memory. Kernel mode is unrestricted. They connect through system calls (like open, read, write, fork, exec, exit) — the controlled doorway between the two.",
        aTr: "Kullanıcı kipi sıradan uygulamaları kısıtlar; böylece hatalı veya kötü amaçlı bir program tüm bilgisayarı çökertemez veya başka bir programın belleğini okuyamaz. Çekirdek kipi kısıtlamasızdır. İkisi arasındaki kontrollü kapı sistem çağrılarıdır (open, read, write, fork, exec, exit gibi)."
      }
    ]
  },
  {
    id: 2,
    shortTitle: "Processes & Threads",
    title: "Lesson 2: Processes, States, Threads & Linux Tools",
    subtitle: "Program vs process, the 5 process states, threads, ps STAT & live commands",
    slideRange: "Slides 9–16 (Week 9)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome back! This is Lesson Two of Week Nine: Processes and Threads! Stand tall, take a deep breath, and let's unlock how a computer actually brings your code to life!",
        tr: "Tekrar hoş geldiniz! Bu 9. Haftanın İkinci Dersi: Süreçler ve İş Parçacıkları! Dik durun, derin bir nefes alın ve bir bilgisayarın kodunuza nasıl hayat verdiğinin kilidini açalım!"
      },
      {
        en: "First, know the difference between a program and a process! A program is a PASSIVE file sitting quietly on disk — just one copy, using no CPU time, no memory, and no open files. A process is that program IN EXECUTION — active and running! It includes code, data, CPU state, and resources like CPU time, memory, and open files.",
        tr: "Önce program ile süreç arasındaki farkı bilin! Program diskte sessizce duran PASİF bir dosyadır — tek bir kopyadır; CPU zamanı, bellek ve açık dosya kullanmaz. Süreç ise o programın ÇALIŞIR hâlidir — aktif ve yürütülüyordur! Kod, veri, CPU durumu ve CPU zamanı, bellek ile açık dosyalar gibi kaynakları içerir."
      },
      {
        en: "And one program can create MANY processes! Open the same text editor twice, and boom — you get two separate processes! The OS gives every single process its own private memory space. Real examples? A browser tab, a terminal window, or a background update service!",
        tr: "Ve tek bir program BİRÇOK süreç oluşturabilir! Aynı metin editörünü iki kez açın, bum — iki ayrı süreç elde edersiniz! İşletim sistemi her bir sürece kendi özel bellek alanını verir. Gerçek örnekler mi? Bir tarayıcı sekmesi, bir terminal penceresi veya arka planda çalışan bir güncelleme hizmeti!"
      },
      {
        en: "Now learn the five Process States! State one: New — the process is being created and the OS is setting it up. State two: Ready — it is loaded in RAM, has everything it needs, and waits for a CPU. State three: Running — its instructions are executing on the CPU right now!",
        tr: "Şimdi beş Süreç Durumunu öğrenin! Birinci durum: Yeni (New) — süreç oluşturuluyor ve işletim sistemi onu hazırlıyor. İkinci durum: Hazır (Ready) — RAM'e yüklüdür, ihtiyacı olan her şeye sahiptir ve CPU bekler. Üçüncü durum: Çalışıyor (Running) — komutları tam şu anda CPU üzerinde yürütülüyor!"
      },
      {
        en: "State four: Waiting, also called Blocked — it cannot continue until something happens, like a disk read, a keypress, or network data. State five: Terminated — it finished or was killed, and the OS reclaims its resources! Remember: on one CPU core, ONLY ONE process is Running at any instant. The rest are Ready or Waiting!",
        tr: "Dördüncü durum: Bekliyor (Waiting / Engelli) — disk okuma, tuş basımı veya ağ verisi gibi bir şey olana kadar devam edemez. Beşinci durum: Sonlandırıldı (Terminated) — bitti ya da sonlandırıldı ve işletim sistemi kaynaklarını geri alır! Unutmayın: tek bir CPU çekirdeğinde herhangi bir anda YALNIZCA BİR süreç Çalışıyor durumundadır. Geri kalanlar Hazır ya da Bekliyor durumundadır!"
      },
      {
        en: "Here is the NUMBER ONE exam trap on process states! A Waiting process NEVER goes straight back to Running! When its I/O finishes, it moves from Waiting back to Ready — and waits for the scheduler to dispatch it! Let's drill all four Check Your Understanding transitions right now: waiting for a keypress is Running to Waiting. Time slice expires is Running to Ready. Disk read finishes is Waiting to Ready — NOT straight to Running! Reaching the end of main() is Running to Terminated!",
        tr: "İşte süreç durumlarındaki BİR NUMARALI sınav tuzağı! Bekleyen bir süreç ASLA doğrudan Çalışıyor durumuna geçmez! G/Ç işlemi bittiğinde Bekliyor'dan Hazır'a geri döner — ve zamanlayıcının onu göndermesini bekler! Anladığınızı Kontrol Edin bölümündeki dört geçişi hemen pekiştirelim: tuş basımı beklemek Çalışıyor'dan Bekliyor'a. Zaman diliminin bitmesi Çalışıyor'dan Hazır'a. Disk okumasının bitmesi Bekliyor'dan Hazır'a — doğrudan Çalışıyor'a DEĞİL! main() sonuna ulaşmak Çalışıyor'dan Sonlandırıldı'ya!"
      },
      {
        en: "Next, compare Processes vs Threads! A process contains one or more threads, and each thread has its own stack and CPU registers. A process has its own address space, is heavier to create, communicates via the OS using pipes or sockets, and if it crashes, other processes stay unaffected! A thread shares the process memory, is lighter and faster to create, communicates via shared variables — which is risky — and if one thread crashes, it can kill the whole process!",
        tr: "Şimdi Süreçler ile İş Parçacıklarını (Thread) karşılaştırın! Bir süreç bir veya daha fazla iş parçacığı içerir ve her iş parçacığının kendi yığını ve CPU yazmaçları vardır. Bir sürecin kendi adres alanı vardır, oluşturulması daha ağırdır, işletim sistemi üzerinden boru veya soketlerle haberleşir ve çökerse diğer süreçler etkilenmez! Bir iş parçacığı süreç belleğini paylaşır, oluşturulması daha hafif ve hızlıdır, paylaşılan değişkenlerle haberleşir — ki bu risklidir — ve bir tanesi çökerse tüm süreci öldürebilir!"
      },
      {
        en: "Look at two classic real-world examples! Chrome uses one process per tab for strong isolation — if one tab crashes, the others survive! A video game uses threads for rendering, audio, and networking inside one single process — fast communication through shared memory!",
        tr: "İki klasik gerçek dünya örneğine bakın! Chrome güçlü izolasyon için sekme başına bir süreç kullanır — bir sekme çökerse diğerleri ayakta kalır! Bir video oyunu ise tek bir süreç içinde çizim, ses ve ağ için iş parçacıkları kullanır — paylaşılan bellek üzerinden hızlı iletişim!"
      },
      {
        en: "Now grab your Linux toolbox for inspecting and controlling processes! To inspect: ps aux gives a snapshot of all processes. top gives a live view sorted by CPU — press q to quit! htop is a friendlier top you install with apt. pstree shows processes as a parent-child tree. To control: kill PID politely asks a process to stop; kill -9 PID forces it to stop! nice -n 10 command starts with lower priority; renice -n 5 -p PID changes a running process's priority. And systemctl status ssh inspects a background service!",
        tr: "Şimdi süreçleri incelemek ve kontrol etmek için Linux araç çantanızı alın! İncelemek için: ps aux tüm süreçlerin anlık görüntüsünü verir. top CPU'ya göre sıralanmış canlı görünüm sunar — çıkmak için q'ya basın! htop apt ile kurulan daha dost canlısı bir top'tur. pstree süreçleri ebeveyn-çocuk ağacı olarak gösterir. Kontrol etmek için: kill PID bir süreçten kibarca durmasını ister; kill -9 PID onu zorla durdurur! nice -n 10 command daha düşük öncelikle başlatır; renice -n 5 -p PID çalışan bir sürecin önceliğini değiştirir. Ve systemctl status ssh arka plandaki bir hizmeti inceler!"
      },
      {
        en: "Finally, learn to read the STAT column in ps aux! R means Running or runnable (Running or Ready). S means Sleeping, waiting for an event (Waiting). D means uninterruptible sleep, usually disk I/O (Waiting). T means Stopped, like after Ctrl+Z (Waiting). Z means Zombie — finished, not yet cleaned up (Terminated)! Here's a fun surprise: run ps aux and almost every process shows S! Most programs spend most of their life waiting. Try the hands-on lab with sleep 300 &, jobs, ps aux | grep sleep, kill PID, and nice -n 10 sleep 100 & with ps -o pid,ni,cmd — and ask yourself why sleep is always S! You got this — on to Vocab Phrases!",
        tr: "Son olarak ps aux içindeki STAT sütununu okumayı öğrenin! R Çalışıyor veya çalıştırılabilir (Running / Ready) demektir. S bir olay bekleyerek uyuyor (Waiting) demektir. D kesilemez uyku, genellikle disk G/Ç (Waiting) demektir. T Ctrl+Z sonrası gibi durdurulmuş (Waiting) demektir. Z Zombi — bitmiş ama henüz temizlenmemiş (Terminated) demektir! Eğlenceli bir sürpriz: ps aux çalıştırın, neredeyse her süreç S gösterir! Çoğu program ömrünün çoğunu bekleyerek geçirir. sleep 300 &, jobs, ps aux | grep sleep, kill PID ve nice -n 10 sleep 100 & ile ps -o pid,ni,cmd uygulamalı çalışmasını deneyin — ve sleep'in neden her zaman S olduğunu kendinize sorun! Başaracaksınız — Kelime Kalıplarına geçelim!"
      }
    ],
    vocab: [
      {
        phrase: "passive file on disk",
        simpleEn: "A saved program sitting quietly on storage, doing nothing until you launch it.",
        examples: [
          "A program is just a passive file on disk until the OS runs it.",
          "Before you double-click an app, it is only a passive file on disk."
        ],
        tr: "diskteki pasif dosya"
      },
      {
        phrase: "program in execution",
        simpleEn: "The textbook definition of a process: a program that is actively running with CPU and memory.",
        examples: [
          "A process is simply a program in execution with its own resources.",
          "Two browser tabs mean two separate copies of a program in execution."
        ],
        tr: "çalışmakta olan program"
      },
      {
        phrase: "time slice expires",
        simpleEn: "When the CPU timer decides a process has used its turn and must step back to Ready.",
        examples: [
          "When its time slice expires, a Running process moves back to Ready.",
          "Because the time slice expires so quickly, multitasking feels smooth."
        ],
        tr: "zaman dilimi dolduğunda"
      },
      {
        phrase: "never goes straight back",
        simpleEn: "A key rule reminding us that a Waiting process must return to Ready before Running again.",
        examples: [
          "A Waiting process never goes straight back to Running after disk I/O.",
          "Remember for the test: blocked code never goes straight back to the CPU."
        ],
        tr: "asla doğrudan geri dönmez"
      },
      {
        phrase: "own address space",
        simpleEn: "A private memory region belonging strictly to one process so others cannot mess with it.",
        examples: [
          "Every process gets its own address space for strong isolation.",
          "Threads share memory, whereas each process keeps its own address space."
        ],
        tr: "kendi adres alanı"
      },
      {
        phrase: "kill the whole process",
        simpleEn: "When a fatal crash inside one thread brings down all sibling threads sharing that process.",
        examples: [
          "Because threads share memory, one crashing thread can kill the whole process.",
          "Chrome avoids letting a broken tab kill the whole process by separating tabs."
        ],
        tr: "tüm süreci sonlandırmak / çökertmek"
      },
      {
        phrase: "snapshot of all processes",
        simpleEn: "A one-time frozen list showing every process running on the system right at that second.",
        examples: [
          "Running ps aux gives you a snapshot of all processes right now.",
          "Unlike top, ps aux is a snapshot of all processes rather than a live screen."
        ],
        tr: "tüm süreçlerin anlık görüntüsü"
      },
      {
        phrase: "not yet cleaned up",
        simpleEn: "Describes a zombie process (STAT Z) that already finished executing but still has a table entry.",
        examples: [
          "A zombie process is finished but not yet cleaned up by its parent.",
          "In the STAT column, Z means terminated and not yet cleaned up."
        ],
        tr: "henüz temizlenmemiş"
      },
      {
        phrase: "lower priority",
        simpleEn: "Giving a background command less urgency so more important tasks get CPU time first.",
        examples: [
          "Use nice -n 10 command to start a heavy backup with lower priority.",
          "Higher nice numbers mean lower priority for the Linux scheduler."
        ],
        tr: "daha düşük öncelik"
      }
    ],
    miniStory: {
      intro: "Jump into Arda's lively Linux lab! Shout out the answers fast and watch out for the sneaky state trap!",
      introTr: "Arda'nın hareketli Linux laboratuvarına atla! Cevapları hızlıca yüksek sesle söyle ve sinsi durum tuzağına dikkat et!",
      beats: [
        {
          type: "statement",
          en: "Arda saves a brand-new program on disk and proudly shouts, 'Look! I created a process!' Wait a second!",
          tr: "Arda diske yepyeni bir program kaydeder ve gururla 'Bakın! Bir süreç oluşturdum!' diye bağırır. Bir saniye dur!"
        },
        {
          type: "qa",
          q: "Is a saved file on disk a program or a process?",
          qTr: "Diskte kayıtlı bir dosya bir program mıdır yoksa bir süreç midir?",
          a: "A program! A passive file on disk! It only becomes a process when it runs!",
          aTr: "Bir program! Diskteki pasif bir dosya! Yalnızca çalıştığında bir sürece dönüşür!"
        },
        {
          type: "statement",
          en: "Arda opens the same text editor twice! Now two active processes run, each with its own private memory space.",
          tr: "Arda aynı metin editörünü iki kez açar! Artık her biri kendi özel bellek alanına sahip iki aktif süreç çalışır."
        },
        {
          type: "qa",
          q: "If Arda opens the same program twice, how many processes does the OS create?",
          qTr: "Arda aynı programı iki kez açarsa işletim sistemi kaç süreç oluşturur?",
          a: "Two processes! One program on disk can create many running processes!",
          aTr: "İki süreç! Diskteki tek bir program birçok çalışan süreç oluşturabilir!"
        },
        {
          type: "statement",
          en: "Suddenly, Arda's running app asks the user to press a key! It pauses in Waiting state while another process takes the CPU core.",
          tr: "Aniden Arda'nın çalışan uygulaması kullanıcıdan bir tuşa basmasını ister! Başka bir süreç CPU çekirdeğini alırken o Bekliyor durumunda duraklar."
        },
        {
          type: "qa",
          q: "When a program waits for a keypress, what state transition happens?",
          qTr: "Bir program bir tuş basımını beklediğinde hangi durum geçişi olur?",
          a: "Running to Waiting! Because it cannot continue until that event happens!",
          aTr: "Çalışıyor'dan Bekliyor'a! Çünkü o olay gerçekleşene kadar devam edemez!"
        },
        {
          type: "statement",
          en: "Finally, a disk read finishes! Arda guesses, 'Awesome! Now it jumps straight from Waiting to Running!' Uh-oh, trap alert!",
          tr: "Sonunda bir disk okuması biter! Arda 'Harika! Şimdi Bekliyor'dan doğrudan Çalışıyor'a atlıyor!' diye tahmin eder. Eyvah, tuzak alarmı!"
        },
        {
          type: "qa",
          q: "Does a Waiting process jump straight to Running when disk I/O finishes?",
          qTr: "Disk G/Ç bittiğinde Bekliyor durumundaki bir süreç doğrudan Çalışıyor'a atlar mı?",
          a: "No! Never! It moves from Waiting to Ready, and waits for the scheduler!",
          aTr: "Hayır! Asla! Bekliyor'dan Hazır'a geçer ve zamanlayıcıyı bekler!"
        },
        {
          type: "statement",
          en: "Next, Arda builds a browser like Chrome with one process per tab, and a game with threads for rendering, audio, and networking.",
          tr: "Sonra Arda Chrome gibi sekme başına bir süreçli bir tarayıcı ve çizim, ses ve ağ için iş parçacıkları kullanan bir oyun yapar."
        },
        {
          type: "qa",
          q: "If one thread crashes inside the game, what can happen?",
          qTr: "Oyunun içinde bir iş parçacığı çökerse ne olabilir?",
          a: "It can kill the whole process! Processes are isolated, but threads share memory!",
          aTr: "Tüm süreci öldürebilir! Süreçler izoledir ama iş parçacıkları belleği paylaşır!"
        },
        {
          type: "statement",
          en: "In the terminal, Arda types sleep 300 &, checks jobs, and runs ps aux | grep sleep to inspect the STAT column.",
          tr: "Terminalde Arda sleep 300 & yazar, jobs komutunu kontrol eder ve STAT sütununu incelemek için ps aux | grep sleep çalıştırır."
        },
        {
          type: "qa",
          q: "Which letter appears in the STAT column for almost every process, including sleep?",
          qTr: "sleep dahil neredeyse her süreç için STAT sütununda hangi harf görünür?",
          a: "S! Sleeping, waiting for an event! Most programs spend most of their life waiting!",
          aTr: "S! Bir olay bekleyerek uyuyor! Çoğu program ömrünün çoğunu bekleyerek geçirir!"
        },
        {
          type: "statement",
          en: "Arda wants to stop a stubborn frozen process that ignores polite requests, and also starts a background task with nice -n 10.",
          tr: "Arda kibar istekleri görmezden gelen inatçı donmuş bir süreci durdurmak ister ve ayrıca nice -n 10 ile bir arka plan görevi başlatır."
        },
        {
          type: "qa",
          q: "What is the difference between kill PID and kill -9 PID?",
          qTr: "kill PID ile kill -9 PID arasındaki fark nedir?",
          a: "kill PID politely asks a process to stop, while kill -9 PID forces it to stop!",
          aTr: "kill PID süreçten kibarca durmasını ister, kill -9 PID ise onu zorla durdurur!"
        },
        {
          type: "statement",
          en: "Arda grins and checks ps aux one last time — sleep is gone! Wait... no zombies left behind either. Perfect lab!",
          tr: "Arda sırıtarak ps aux komutunu son kez kontrol eder — sleep gitmiş! Bekle... geride zombi de kalmamış. Mükemmel laboratuvar!"
        }
      ]
    },
    pov: {
      intro: "Hear Arda's process lifecycle story across Past, Present, and Future. Catch every tense shift!",
      introTr: "Arda'nın süreç yaşam döngüsü hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle. Her zaman değişimini yakala!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last night, Arda [[launched]] a background sleep process and [[checked]] its PID.",
              tr: "Dün gece Arda arka planda bir sleep süreci başlattı ve PID numarasını kontrol etti."
            },
            {
              en: "The OS [[loaded]] the program into RAM and [[moved]] it from New to Ready.",
              tr: "İşletim sistemi programı RAM'e yükledi ve Yeni'den Hazır'a taşıdı."
            },
            {
              en: "When the CPU core [[dispatched]] it, the process [[entered]] the Running state.",
              tr: "CPU çekirdeği onu gönderdiğinde süreç Çalışıyor durumuna girdi."
            },
            {
              en: "While it [[waited]] for an event, ps aux [[showed]] the letter S in the STAT column.",
              tr: "Bir olay beklerken ps aux STAT sütununda S harfini gösterdi."
            },
            {
              en: "After the I/O event [[finished]], the process [[returned]] to Ready, not Running.",
              tr: "G/Ç olayı bittikten sonra süreç Çalışıyor'a değil Hazır'a geri döndü."
            },
            {
              en: "Finally, Arda [[stopped]] it with kill PID, and the OS [[reclaimed]] its memory.",
              tr: "Son olarak Arda onu kill PID ile durdurdu ve işletim sistemi belleğini geri aldı."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every lab, Arda [[launches]] a background sleep process and [[checks]] its PID.",
              tr: "Her laboratuvarda Arda arka planda bir sleep süreci başlatır ve PID numarasını kontrol eder."
            },
            {
              en: "The OS [[loads]] the program into RAM and [[moves]] it from New to Ready.",
              tr: "İşletim sistemi programı RAM'e yükler ve Yeni'den Hazır'a taşır."
            },
            {
              en: "When the CPU core [[dispatches]] it, the process [[enters]] the Running state.",
              tr: "CPU çekirdeği onu gönderdiğinde süreç Çalışıyor durumuna girer."
            },
            {
              en: "While it [[waits]] for an event, ps aux [[shows]] the letter S in the STAT column.",
              tr: "Bir olay beklerken ps aux STAT sütununda S harfini gösterir."
            },
            {
              en: "After the I/O event [[finishes]], the process [[returns]] to Ready, not Running.",
              tr: "G/Ç olayı bittikten sonra süreç Çalışıyor'a değil Hazır'a geri döner."
            },
            {
              en: "Finally, Arda [[stops]] it with kill PID, and the OS [[reclaims]] its memory.",
              tr: "Son olarak Arda onu kill PID ile durdurur ve işletim sistemi belleğini geri alır."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next lab, Arda [[will launch]] a background sleep process and [[will check]] its PID.",
              tr: "Bir sonraki laboratuvarda Arda arka planda bir sleep süreci başlatacak ve PID numarasını kontrol edecek."
            },
            {
              en: "The OS [[will load]] the program into RAM and [[will move]] it from New to Ready.",
              tr: "İşletim sistemi programı RAM'e yükleyecek ve Yeni'den Hazır'a taşıyacak."
            },
            {
              en: "When the CPU core [[dispatches]] it, the process [[will enter]] the Running state.",
              tr: "CPU çekirdeği onu gönderdiğinde süreç Çalışıyor durumuna girecek."
            },
            {
              en: "While it [[waits]] for an event, ps aux [[will show]] the letter S in the STAT column.",
              tr: "Bir olay beklerken ps aux STAT sütununda S harfini gösterecek."
            },
            {
              en: "After the I/O event [[finishes]], the process [[will return]] to Ready, not Running.",
              tr: "G/Ç olayı bittikten sonra süreç Çalışıyor'a değil Hazır'a geri dönecek."
            },
            {
              en: "Finally, Arda [[will stop]] it with kill PID, and the OS [[will reclaim]] its memory.",
              tr: "Son olarak Arda onu kill PID ile durduracak ve işletim sistemi belleğini geri alacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Name all four state transitions from the Check Your Understanding slide.",
        qTr: "Check Your Understanding slaytındaki dört durum geçişinin tamamını söyleyin.",
        a: "1) Waiting for a keypress: Running → Waiting. 2) Time slice expires while computing: Running → Ready. 3) Disk read completes: Waiting → Ready (never directly to Running!). 4) Program reaches the end of main(): Running → Terminated.",
        aTr: "1) Tuş basımı bekleme: Çalışıyor → Bekliyor. 2) Hesaplarken zaman diliminin dolması: Çalışıyor → Hazır. 3) Disk okumasının tamamlanması: Bekliyor → Hazır (asla doğrudan Çalışıyor'a değil!). 4) Programın main() sonuna ulaşması: Çalışıyor → Sonlandırıldı."
      },
      {
        q: "Compare a process and a thread across memory, creation cost, communication, and crash impact.",
        qTr: "Bir süreç ile bir iş parçacığını bellek, oluşturma maliyeti, iletişim ve çökme etkisi açısından karşılaştırın.",
        a: "Process: own address space, heavier creation, communicates via OS (pipes/sockets), crash leaves others unaffected. Thread: shares process memory (own stack and CPU registers), lighter/faster creation, communicates via shared variables (risky), one crash can kill the whole process.",
        aTr: "Süreç: kendi adres alanı, daha ağır oluşturma, işletim sistemi (boru/soket) üzerinden iletişim, çökerse diğerleri etkilenmez. İş parçacığı: süreç belleğini paylaşır (kendi yığını ve CPU yazmaçları), daha hafif/hızlı oluşturma, paylaşılan değişkenlerle iletişim (riskli), bir çökme tüm süreci öldürebilir."
      },
      {
        q: "What do the five STAT letters R, S, D, T, and Z mean in ps aux?",
        qTr: "ps aux içindeki R, S, D, T ve Z STAT harfleri ne anlama gelir?",
        a: "R = Running or runnable (Running/Ready). S = Sleeping, waiting for an event (Waiting). D = Uninterruptible sleep, usually disk I/O (Waiting). T = Stopped, e.g. Ctrl+Z (Waiting). Z = Zombie, finished but not yet cleaned up (Terminated).",
        aTr: "R = Çalışıyor veya çalıştırılabilir (Running/Ready). S = Bir olay bekleyerek uyuyor (Waiting). D = Kesilemez uyku, genellikle disk G/Ç (Waiting). T = Durdurulmuş, ör. Ctrl+Z (Waiting). Z = Zombi, bitmiş ama henüz temizlenmemiş (Terminated)."
      }
    ]
  },
  {
    id: 3,
    shortTitle: "Scheduling, Deadlock & Memory",
    title: "Lesson 3: CPU Scheduling, Deadlock, Virtual Memory & File Systems",
    subtitle: "How the OS shares CPU cores, avoids gridlock, isolates RAM & organizes disks",
    slideRange: "Slides 17–20 (Week 9)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Hey there, awesome learners! Welcome to Lesson Three of Week Nine! Today we tackle four core engineering ideas that make modern computers feel magical: CPU Scheduling, Deadlock, Virtual Memory, and File Systems!",
        tr: "Merhaba harika öğrenciler! 9. Haftanın Üçüncü Dersine hoş geldiniz! Bugün modern bilgisayarları sihirli hissettiren dört temel mühendislik fikrini ele alıyoruz: CPU Zamanlama, Kilitlenme (Deadlock), Sanal Bellek ve Dosya Sistemleri!"
      },
      {
        en: "First up: CPU Scheduling! Think about it — there are MANY Ready processes waiting in RAM, but only a FEW CPU cores! The scheduler is the traffic boss that decides who runs next and for how long.",
        tr: "İlk sırada: CPU Zamanlama! Düşünün — RAM'de bekleyen BİRÇOK Hazır süreç var ama yalnızca BİRKAÇ CPU çekirdeği! Zamanlayıcı kimin sıradaki olacağına ve ne kadar çalışacağına karar veren trafik şefidir."
      },
      {
        en: "And the scheduler has three goals that often conflict! Fairness, efficiency, and responsiveness! Look at the four classic scheduling ideas. First: FCFS — First Come, First Served, just like a simple queue! Second: SJF — Shortest Job First, finishing quick jobs early. Third: Round Robin — each process gets a small time slice, then goes straight to the back of the queue! Fourth: Priority — the highest priority runs first!",
        tr: "Ve zamanlayıcının sık sık birbiriyle çelişen üç hedefi vardır! Adalet, verimlilik ve yanıt verebilirlik! Dört klasik zamanlama fikrine bakın. Birincisi: FCFS — İlk Gelen İlk Hizmet Alır, basit bir kuyruk gibi! İkincisi: SJF — En Kısa İş Önce, hızlı işleri erken bitirir. Üçüncüsü: Round Robin — her süreç küçük bir zaman dilimi alır ve sonra doğrudan kuyruğun arkasına geçer! Dördüncüsü: Öncelik (Priority) — en yüksek önceliğe sahip olan önce çalışır!"
      },
      {
        en: "Here is the modern secret: modern operating systems are PREEMPTIVE — meaning a hardware timer can take the CPU away from a running process when its turn ends — and they blend all four classic ideas together!",
        tr: "İşte modern sır: modern işletim sistemleri KESMELİDİR (preemptive) — yani sırası bittiğinde bir donanım zamanlayıcısı CPU'yu çalışan süreçten geri alabilir — ve bu dört klasik fikrin hepsini harmanlarlar!"
      },
      {
        en: "Second up: Deadlock! What is deadlock? It happens when two or more processes wait for each other FOREVER! Picture four cars arriving at a crossroads at the exact same moment. Each driver politely waits for the car on the right. Result? Nobody moves! Ever!",
        tr: "İkinci sırada: Kilitlenme (Deadlock)! Kilitlenme nedir? İki veya daha fazla sürecin birbirini SONSUZA DEK beklemesiyle oluşur! Aynı anda bir kavşağa gelen dört arabayı hayal edin. Her sürücü kibarca sağındaki arabayı bekler. Sonuç? Kimse hareket etmez! Asla!"
      },
      {
        en: "Now see deadlock in a computer! Process One holds the printer and waits for the scanner. Process Two holds the scanner and waits for the printer. Stuck forever! And remember the classic computer science puzzle: the Dining Philosophers! Five philosophers sit around a table with five forks. If everybody grabs the left fork at the same time, nobody gets a right fork — and nobody can eat!",
        tr: "Şimdi kilitlenmeyi bir bilgisayarda görün! Birinci Süreç yazıcıyı tutar ve tarayıcıyı bekler. İkinci Süreç tarayıcıyı tutar ve yazıcıyı bekler. Sonsuza dek sıkışmış! Ve klasik bilgisayar bilimi bulmacasını hatırlayın: Yemek Yiyen Filozoflar! Beş filozof beş çatalla bir masanın etrafında oturur. Herkes aynı anda sol çatalı alırsa kimse sağ çatalı alamaz — ve kimse yemek yiyemez!"
      },
      {
        en: "Third up: Memory Management and Virtual Addresses! The OS allocates RAM to processes, tracks who uses what, protects processes from each other, and reclaims memory when they end. Why don't programs just use real RAM addresses directly? Because two programs could accidentally overwrite each other's data!",
        tr: "Üçüncü sırada: Bellek Yönetimi ve Sanal Adresler! İşletim sistemi RAM'i süreçlere ayırır, kimin ne kullandığını takip eder, süreçleri birbirinden korur ve işleri bitince belleği geri alır. Programlar neden doğrudan gerçek RAM adreslerini kullanmaz? Çünkü iki program kazara birbirinin verilerinin üzerine yazabilir!"
      },
      {
        en: "So engineers invented a brilliant solution: Virtual Addresses! Every process sees its own private virtual addresses, starting cleanly at zero! Hardware and the OS work together to translate virtual addresses to physical RAM addresses on every single memory access. The result? Isolation! When one buggy program hits a 'segmentation fault' and crashes, it dies alone — it does NOT freeze the whole machine!",
        tr: "Bunun üzerine mühendisler harika bir çözüm icat etti: Sanal Adresler! Her süreç sıfırdan temizce başlayan kendi özel sanal adreslerini görür! Donanım ve işletim sistemi her bir bellek erişiminde sanal adresleri fiziksel RAM adreslerine çevirmek için birlikte çalışır. Sonuç? İzolasyon! Hatalı bir program 'segmentation fault' (bölümleme hatası) alıp çöktüğünde tek başına kapanır — tüm makineyi DONDURMAZ!"
      },
      {
        en: "Fourth up: Files, Directories, and File Systems! A file stores related data under a name, and a directory groups files into a neat hierarchy. The file system decides how names, data blocks, and metadata — like size, owner, and permissions — are laid out on disk!",
        tr: "Dördüncü sırada: Dosyalar, Dizinler ve Dosya Sistemleri! Bir dosya ilgili verileri bir ad altında saklar ve bir dizin dosyaları düzenli bir hiyerarşi içinde gruplar. Dosya sistemi adların, veri bloklarının ve boyut, sahip, izinler gibi üst verilerin (metadata) diskte nasıl yerleşeceğine karar verir!"
      },
      {
        en: "Know the famous file systems! Linux uses ext4. Windows uses NTFS. macOS uses APFS. And USB sticks commonly use FAT32 or exFAT! Remember Logical versus Physical from Week Seven? You see folders and icons — the disk holds raw blocks! The file system is the translator! Even the permissions you set with chmod back in Week Four are metadata stored by the file system. And in Linux, 'everything is a file' — even hardware devices inside /dev! Fantastic work — let's drill the Vocab Phrases!",
        tr: "Ünlü dosya sistemlerini bilin! Linux ext4 kullanır. Windows NTFS kullanır. macOS APFS kullanır. USB bellekler ise yaygın olarak FAT32 veya exFAT kullanır! 7. Haftadaki Mantıksal ve Fiziksel ayrımını hatırlıyor musunuz? Siz klasörleri ve simgeleri görürsünüz — disk ise ham blokları tutar! Dosya sistemi çevirmendir! 4. Haftada chmod ile ayarladığınız izinler bile dosya sistemi tarafından tutulan üst verilerdir. Ve Linux'ta 'her şey bir dosyadır' — /dev içindeki donanım aygıtları bile! Harika çalışma — Kelime Kalıplarını pekiştirelim!"
      }
    ],
    vocab: [
      {
        phrase: "they often conflict",
        simpleEn: "When improving one good goal makes another good goal harder to achieve at the same time.",
        examples: [
          "Fairness, efficiency, and responsiveness are scheduler goals, and they often conflict.",
          "Giving instant responsiveness to tiny apps and huge throughput to servers often conflict."
        ],
        tr: "sıklıkla birbiriyle çelişirler"
      },
      {
        phrase: "back of the queue",
        simpleEn: "The very end of the waiting line where a process goes after using its Round Robin turn.",
        examples: [
          "In Round Robin, each process takes a small time slice, then goes to the back of the queue.",
          "Moving to the back of the queue ensures no single program hogs the CPU forever."
        ],
        tr: "kuyruğun en arkasına"
      },
      {
        phrase: "wait for each other forever",
        simpleEn: "The exact trap of deadlock, where two or more tasks stay frozen waiting on resources held by the other.",
        examples: [
          "Deadlock happens when two or more processes wait for each other forever.",
          "If Process 1 needs the scanner and Process 2 needs the printer, they wait for each other forever."
        ],
        tr: "birbirini sonsuza dek beklemek"
      },
      {
        phrase: "grabs the left fork",
        simpleEn: "The famous step in the Dining Philosophers puzzle that causes total deadlock if everyone does it together.",
        examples: [
          "In the Dining Philosophers puzzle, if everyone grabs the left fork, nobody can eat.",
          "That simple left-fork rule shows how identical locking steps lead to deadlock."
        ],
        tr: "sol çatalı kapar / alır"
      },
      {
        phrase: "overwrite each other",
        simpleEn: "When two programs accidentally write data into the same RAM cells and ruin each other's work.",
        examples: [
          "Without virtual memory, two apps using real RAM addresses could overwrite each other.",
          "Address isolation stops a buggy calculator from overwriting another app's variables."
        ],
        tr: "birbirinin üzerine yazmak"
      },
      {
        phrase: "starting at zero",
        simpleEn: "Each process's illusion that its own private virtual memory begins neatly at address 0.",
        examples: [
          "Every process sees its own private virtual addresses, starting at zero.",
          "Two programs can both think they use address 0 because the OS maps them separately."
        ],
        tr: "sıfırdan başlayarak"
      },
      {
        phrase: "segmentation fault",
        simpleEn: "An OS error that stops one program immediately when it tries to access invalid memory.",
        examples: [
          "Because of virtual memory, a segmentation fault crashes only that one buggy program.",
          "Getting a segmentation fault does not freeze the entire operating system."
        ],
        tr: "bölümleme hatası"
      },
      {
        phrase: "everything is a file",
        simpleEn: "The classic Linux design idea that treats regular data, folders, and even devices like files.",
        examples: [
          "In Linux, everything is a file — even hardware devices stored under /dev.",
          "Because everything is a file, familiar tools work across disks, pipes, and devices."
        ],
        tr: "her şey bir dosyadır"
      },
      {
        phrase: "laid out on disk",
        simpleEn: "How a file system organizes names, data blocks, and metadata physically on a storage drive.",
        examples: [
          "ext4, NTFS, and APFS each decide how data and metadata are laid out on disk.",
          "You see pretty icons, while the file system knows how blocks are laid out on disk."
        ],
        tr: "disk üzerinde düzenlenmiş / yerleştirilmiş"
      }
    ],
    miniStory: {
      intro: "Join Melis inside a busy computer traffic jam! Answer loudly and keep every concept crystal clear!",
      introTr: "Yoğun bir bilgisayar trafik sıkışıklığında Melis'e katıl! Yüksek sesle yanıtla ve her kavramı kristal gibi net tut!",
      beats: [
        {
          type: "statement",
          en: "Melis has twenty Ready processes lining up, but only two CPU cores! Her Round Robin scheduler hands out tiny time slices.",
          tr: "Melis'in sırada bekleyen yirmi Hazır süreci ama yalnızca iki CPU çekirdeği var! Round Robin zamanlayıcısı minik zaman dilimleri dağıtıyor."
        },
        {
          type: "qa",
          q: "In Round Robin scheduling, where does a process go when its time slice ends?",
          qTr: "Round Robin zamanlamasında bir süreç zaman dilimi bittiğinde nereye gider?",
          a: "To the back of the queue! So every Ready process gets a fair turn!",
          aTr: "Kuyruğun arkasına! Böylece her Hazır süreç adil bir sıra alır!"
        },
        {
          type: "statement",
          en: "Just then, Melis's two office apps freeze! Process One holds the printer and wants the scanner. Process Two holds the scanner and wants the printer.",
          tr: "Tam o sırada Melis'in iki ofis uygulaması donar! Birinci Süreç yazıcıyı tutar ve tarayıcıyı ister. İkinci Süreç tarayıcıyı tutar ve yazıcıyı ister."
        },
        {
          type: "qa",
          q: "What classic problem happens when two processes wait for each other forever?",
          qTr: "İki süreç birbirini sonsuza dek beklediğinde hangi klasik sorun oluşur?",
          a: "Deadlock! Just like four cars stuck at a crossroads or the Dining Philosophers!",
          aTr: "Kilitlenme (Deadlock)! Tıpkı kavşakta sıkışan dört araba veya Yemek Yiyen Filozoflar gibi!"
        },
        {
          type: "statement",
          en: "Melis pictures five philosophers sitting around five forks! If everybody grabs the left fork at the exact same second, disaster strikes!",
          tr: "Melis beş çatalın etrafında oturan beş filozofu hayal eder! Herkes tam aynı saniyede sol çatalı alırsa felaket çıkar!"
        },
        {
          type: "qa",
          q: "Why can nobody eat when all five philosophers grab the left fork?",
          qTr: "Beş filozofun hepsi sol çatalı aldığında neden kimse yemek yiyemez?",
          a: "Because every philosopher is holding one fork and waiting forever for the right fork!",
          aTr: "Çünkü her filozof bir çatalı tutuyor ve sağ çatalı sonsuza dek bekliyor!"
        },
        {
          type: "statement",
          en: "Back at her laptop, a buggy C program hits a segmentation fault! Melis panics: 'Did it overwrite my browser's memory?!'",
          tr: "Dizüstü bilgisayarının başında hatalı bir C programı segmentation fault hatasına çarpar! Melis panikler: 'Tarayıcımın belleğinin üzerine mi yazdı?!'"
        },
        {
          type: "qa",
          q: "Why can't two programs overwrite each other's RAM directly?",
          qTr: "İki program neden birbirinin RAM'inin üzerine doğrudan yazamaz?",
          a: "Because every process uses private virtual addresses starting at zero, translated to physical RAM!",
          aTr: "Çünkü her süreç sıfırdan başlayan ve fiziksel RAM'e çevrilen özel sanal adresler kullanır!"
        },
        {
          type: "statement",
          en: "Melis smiles with relief — her browser keeps playing music while the buggy C program closes safely on its own!",
          tr: "Melis rahatlayarak gülümser — hatalı C programı kendi kendine güvenle kapanırken tarayıcısı müzik çalmaya devam eder!"
        },
        {
          type: "qa",
          q: "Who works together to translate virtual addresses to physical addresses on every access?",
          qTr: "Her erişimde sanal adresleri fiziksel adreslere çevirmek için kim birlikte çalışır?",
          a: "Hardware and the operating system!",
          aTr: "Donanım ve işletim sistemi!"
        },
        {
          type: "statement",
          en: "Next, Melis saves her project and plugs in a USB stick to move files between Linux, Windows, and macOS.",
          tr: "Sonra Melis projesini kaydeder ve Linux, Windows ve macOS arasında dosya taşımak için bir USB bellek takar."
        },
        {
          type: "qa",
          q: "Which file system does Linux use, which does Windows use, and which is common on USB sticks?",
          qTr: "Linux hangi dosya sistemini kullanır, Windows hangisini kullanır ve USB belleklerde hangisi yaygındır?",
          a: "ext4 on Linux, NTFS on Windows, APFS on macOS, and FAT32 or exFAT on USB sticks!",
          aTr: "Linux'ta ext4, Windows'ta NTFS, macOS'ta APFS ve USB belleklerde FAT32 veya exFAT!"
        },
        {
          type: "statement",
          en: "Melis peeks inside the /dev directory on Linux and laughs — even her hardware devices show up as files!",
          tr: "Melis Linux'ta /dev dizininin içine bakar ve güler — donanım aygıtları bile dosya olarak görünüyor!"
        },
        {
          type: "qa",
          q: "Where are the file permissions you set with chmod stored?",
          qTr: "chmod ile ayarladığınız dosya izinleri nerede saklanır?",
          a: "As metadata kept by the file system — alongside size and owner!",
          aTr: "Dosya sistemi tarafından tutulan üst veriler (metadata) olarak — boyut ve sahiple birlikte!"
        },
        {
          type: "statement",
          en: "Melis closes her notebook feeling like an OS pro: smart scheduling, zero deadlock, virtual isolation, and clean file systems!",
          tr: "Melis bir işletim sistemi uzmanı gibi hissederek defterini kapatır: akıllı zamanlama, sıfır kilitlenme, sanal izolasyon ve temiz dosya sistemleri!"
        }
      ]
    },
    pov: {
      intro: "Listen to Melis solve scheduling, deadlock, virtual memory, and file system challenges in Past, Present, and Future!",
      introTr: "Melis'in zamanlama, kilitlenme, sanal bellek ve dosya sistemi zorluklarını Geçmiş, Geniş ve Gelecek zamanlarda çözmesini dinle!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, the preemptive scheduler [[gave]] each Ready process a short Round Robin turn.",
              tr: "Dün kesmeli zamanlayıcı her Hazır sürece kısa bir Round Robin sırası verdi."
            },
            {
              en: "When two apps [[held]] each other's device, they [[created]] a classic deadlock.",
              tr: "İki uygulama birbirinin aygıtını tuttuğunda klasik bir kilitlenme oluşturdu."
            },
            {
              en: "A buggy program [[hit]] a segmentation fault and [[closed]] immediately.",
              tr: "Hatalı bir program bölümleme hatasına çarptı ve hemen kapandı."
            },
            {
              en: "Virtual memory [[translated]] every address from zero and [[kept]] Melis's browser safe.",
              tr: "Sanal bellek sıfırdan başlayan her adresi çevirdi ve Melis'in tarayıcısını güvende tuttu."
            },
            {
              en: "The ext4 file system [[organized]] data blocks and [[stored]] chmod metadata on disk.",
              tr: "ext4 dosya sistemi veri bloklarını düzenledi ve chmod üst verilerini diskte sakladı."
            },
            {
              en: "Melis [[copied]] her final report onto a FAT32 USB stick and [[smiled]].",
              tr: "Melis son raporunu FAT32 formatlı bir USB belleğe kopyaladı ve gülümsedi."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, the preemptive scheduler [[gives]] each Ready process a short Round Robin turn.",
              tr: "Her gün kesmeli zamanlayıcı her Hazır sürece kısa bir Round Robin sırası verir."
            },
            {
              en: "When two apps [[hold]] each other's device, they [[create]] a classic deadlock.",
              tr: "İki uygulama birbirinin aygıtını tuttuğunda klasik bir kilitlenme oluşturur."
            },
            {
              en: "A buggy program [[hits]] a segmentation fault and [[closes]] immediately.",
              tr: "Hatalı bir program bölümleme hatasına çarpar ve hemen kapanır."
            },
            {
              en: "Virtual memory [[translates]] every address from zero and [[keeps]] Melis's browser safe.",
              tr: "Sanal bellek sıfırdan başlayan her adresi çevirir ve Melis'in tarayıcısını güvende tutar."
            },
            {
              en: "The ext4 file system [[organizes]] data blocks and [[stores]] chmod metadata on disk.",
              tr: "ext4 dosya sistemi veri bloklarını düzenler ve chmod üst verilerini diskte saklar."
            },
            {
              en: "Melis [[copies]] her final report onto a FAT32 USB stick and [[smiles]].",
              tr: "Melis son raporunu FAT32 formatlı bir USB belleğe kopyalar ve gülümser."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, the preemptive scheduler [[will give]] each Ready process a short Round Robin turn.",
              tr: "Yarın kesmeli zamanlayıcı her Hazır sürece kısa bir Round Robin sırası verecek."
            },
            {
              en: "If two apps [[hold]] each other's device, they [[will create]] a classic deadlock.",
              tr: "İki uygulama birbirinin aygıtını tutarsa klasik bir kilitlenme oluşturacak."
            },
            {
              en: "If a buggy program [[hits]] a segmentation fault, it [[will close]] immediately.",
              tr: "Hatalı bir program bölümleme hatasına çarparsa hemen kapanacak."
            },
            {
              en: "Virtual memory [[will translate]] every address from zero and [[will keep]] Melis's browser safe.",
              tr: "Sanal bellek sıfırdan başlayan her adresi çevirecek ve Melis'in tarayıcısını güvende tutacak."
            },
            {
              en: "The ext4 file system [[will organize]] data blocks and [[will store]] chmod metadata on disk.",
              tr: "ext4 dosya sistemi veri bloklarını düzenleyecek ve chmod üst verilerini diskte saklayacak."
            },
            {
              en: "Melis [[will copy]] her final report onto a FAT32 USB stick and [[will smile]].",
              tr: "Melis son raporunu FAT32 formatlı bir USB belleğe kopyalayacak ve gülümseyecek."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Name the four classic CPU scheduling ideas and explain what makes modern OS schedulers preemptive.",
        qTr: "Dört klasik CPU zamanlama fikrini sayın ve modern işletim sistemi zamanlayıcılarını kesmeli (preemptive) yapan şeyin ne olduğunu açıklayın.",
        a: "FCFS (first come, first served), SJF (shortest job first), Round Robin (small time slice, then back of the queue), and Priority (highest priority first). Modern OSes are preemptive because a timer can take the CPU away from a running process — and they blend these ideas to balance fairness, efficiency, and responsiveness.",
        aTr: "FCFS (ilk gelen ilk hizmet alır), SJF (en kısa iş önce), Round Robin (küçük zaman dilimi, sonra kuyruğun arkasına) ve Öncelik (en yüksek öncelik önce). Modern işletim sistemleri kesmelidir çünkü bir zamanlayıcı CPU'yu çalışan bir süreçten alabilir — ve adalet, verimlilik ile yanıt verebilirliği dengelemek için bu fikirleri harmanlar."
      },
      {
        q: "What is deadlock? Give one real computer example and one classic analogy from the slides.",
        qTr: "Kilitlenme (deadlock) nedir? Slaytlardan bir gerçek bilgisayar örneği ve bir klasik benzetme verin.",
        a: "Deadlock happens when two or more processes wait for each other forever. Computer example: Process 1 holds the printer and waits for the scanner while Process 2 holds the scanner and waits for the printer. Classic analogies: four cars at a crossroads each waiting for the car on the right, or the Dining Philosophers where all five grab the left fork.",
        aTr: "Kilitlenme iki veya daha fazla sürecin birbirini sonsuza dek beklemesiyle oluşur. Bilgisayar örneği: Birinci Süreç yazıcıyı tutup tarayıcıyı beklerken İkinci Süreç tarayıcıyı tutup yazıcıyı bekler. Klasik benzetmeler: kavşakta sağındakini bekleyen dört araba veya beşinin de sol çatalı aldığı Yemek Yiyen Filozoflar."
      },
      {
        q: "How do virtual addresses isolate processes, and what do ext4, NTFS, APFS, and FAT32/exFAT represent?",
        qTr: "Sanal adresler süreçleri nasıl izole eder ve ext4, NTFS, APFS ile FAT32/exFAT neyi temsil eder?",
        a: "Every process sees private virtual addresses starting at 0, translated to physical RAM by hardware and the OS on every access — so a segmentation fault crashes only that program. ext4 (Linux), NTFS (Windows), APFS (macOS), and FAT32/exFAT (USB sticks) are file systems that map logical files, folders, and metadata (like chmod permissions) onto physical disk blocks.",
        aTr: "Her süreç 0'dan başlayan ve her erişimde donanım ile işletim sistemi tarafından fiziksel RAM'e çevrilen özel sanal adresler görür — böylece bir bölümleme hatası yalnızca o programı çökertir. ext4 (Linux), NTFS (Windows), APFS (macOS) ve FAT32/exFAT (USB bellekler) mantıksal dosya, klasör ve üst verileri (chmod izinleri gibi) fiziksel disk bloklarına eşleyen dosya sistemleridir."
      }
    ]
  }
];
