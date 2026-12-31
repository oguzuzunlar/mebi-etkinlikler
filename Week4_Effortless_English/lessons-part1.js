/* Week 4 — Effortless English Studio (Lessons 1–3)
 * Source: CEN105 Week_4.pdf — Linux and Terminal Basics I (All 65 Slides)
 */

window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "Why Linux & Freedom",
    title: "Lesson 1: Why Linux, Free Software & Distributions",
    subtitle: "Why Linux runs the modern world, the GNU/Linux story & the Four Freedoms",
    slideRange: "Slides 1–17 (Week 4)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hello, everyone! Welcome to Lesson One of our Week Four Effortless English series! Take a deep breath, relax, and get excited. Today we are stepping into the real engineering workbench: Linux and the terminal!",
        tr: "Herkese merhaba! 4. Hafta Effortless English serimizin Birinci Dersine hoş geldiniz! Derin bir nefes alın, rahatlayın ve heyecanlanın. Bugün gerçek mühendislik çalışma tezgâhına adım atıyoruz: Linux ve terminal!"
      },
      {
        en: "So far in the course, we mapped computer engineering, learned number systems, Boolean algebra, logic gates, and how modern processors evolved. Now Week Four opens the door to the terminal! Servers, cloud infrastructure, embedded systems, and CI/CD pipelines ALL run on Linux.",
        tr: "Derste şimdiye kadar bilgisayar mühendisliğini tanıdık, sayı sistemlerini, Boolean cebirini, mantık kapılarını ve modern işlemcilerin nasıl geliştiğini öğrendik. Şimdi 4. Hafta terminalin kapısını açıyor! Sunucular, bulut altyapısı, gömülü sistemler ve CI/CD süreçlerinin HEPSİ Linux üzerinde çalışır."
      },
      {
        en: "Just look at the numbers! Around 96 percent of the world's top web servers run Linux. Cloud giants like AWS, Google Cloud, and Azure? All Linux underneath! Supercomputers? One hundred percent of the TOP500 supercomputers run Linux! That is not a typo — one hundred percent!",
        tr: "Sadece sayılara bakın! Dünyanın en büyük web sunucularının yaklaşık yüzde 96'sı Linux çalıştırır. AWS, Google Cloud ve Azure gibi bulut devleri? Hepsinin altında Linux var! Süper bilgisayarlar? TOP500 süper bilgisayarlarının yüzde 100'ü Linux çalıştırır! Bu bir yazım hatası değil — yüzde yüz!"
      },
      {
        en: "And Linux is right in your pocket too! The Android operating system uses the Linux kernel to power over three billion devices! Routers, smart TVs, IoT sensors, compilers, debuggers, and Docker containers are all Linux-native. As a computer engineer, you will meet Linux every single day — so learning it now pays off for your whole career!",
        tr: "Ve Linux tam cebinizde de! Android işletim sistemi üç milyardan fazla cihaza güç vermek için Linux çekirdeğini kullanır! Yönlendiriciler, akıllı TV'ler, IoT sensörleri, derleyiciler, hata ayıklayıcılar ve Docker konteynerlerinin hepsi Linux uyumludur. Bir bilgisayar mühendisi olarak her gün Linux'la karşılaşacaksınız — bu yüzden onu şimdi öğrenmek tüm kariyeriniz boyunca karşılığını verir!"
      },
      {
        en: "Now, where did this amazing system come from? Let's jump back in time! In 1976, software began to be restricted by US copyright law. People couldn't freely share or modify code anymore.",
        tr: "Peki bu harika sistem nereden geldi? Zamanda geriye gidelim! 1976'da yazılım ABD telif hakkı yasasıyla kısıtlanmaya başladı. İnsanlar artık kodu özgürce paylaşamıyor veya değiştiremiyordu."
      },
      {
        en: "Then, in 1983, Richard M. Stallman started the GNU Project at MIT! Funny fact: GNU stands for 'GNU is Not Unix.' His goal was to build a completely free operating system, protected by a legal framework called the GPL — the General Public License.",
        tr: "Sonra 1983'te Richard M. Stallman MIT'de GNU Projesini başlattı! Eğlenceli bilgi: GNU, 'GNU is Not Unix' (GNU, Unix Değildir) anlamına gelir. Amacı, GPL — Genel Kamu Lisansı — adlı hukuki çerçeveyle korunan tamamen özgür bir işletim sistemi kurmaktı."
      },
      {
        en: "Fast forward to 1991! A university student in Helsinki named Linus Torvalds wrote the Linux kernel. He famously posted: 'Just a hobby, won't be big and professional like GNU.' Ha! What a legendary understatement! When people combined the GNU tools with the Linux kernel, they got GNU/Linux — the complete operating system that powers the internet today!",
        tr: "1991'e hızlıca saralım! Helsinki'de Linus Torvalds adlı bir üniversite öğrencisi Linux çekirdeğini yazdı. Ünlü mesajında 'Sadece bir hobi, GNU gibi büyük ve profesyonel olmayacak.' yazdı! Ha! Ne efsanevi bir mütevazılık! İnsanlar GNU araçlarını Linux çekirdeğiyle birleştirdiğinde GNU/Linux doğdu — bugün internete güç veren eksiksiz işletim sistemi!"
      },
      {
        en: "Now listen carefully to the Four Freedoms of Free Software! Freedom zero: run the software for any purpose. Freedom one: study how it works and modify it — which requires access to the source code! Freedom two: redistribute copies to help others. Freedom three: distribute your modified versions to others.",
        tr: "Şimdi Özgür Yazılımın Dört Özgürlüğünü dikkatle dinleyin! Özgürlük sıfır: yazılımı herhangi bir amaçla çalıştırma özgürlüğü. Özgürlük bir: nasıl çalıştığını inceleme ve değiştirme özgürlüğü — ki bu kaynak koduna erişim gerektirir! Özgürlük iki: başkalarına yardım için kopyalarını dağıtma özgürlüğü. Özgürlük üç: değiştirdiğiniz sürümleri başkalarına dağıtma özgürlüğü."
      },
      {
        en: "Here is the golden rule! 'Free' means FREEDOM, not price! Free software is NOT pirated software, and it is NOT unlicensed software. You can even sell free software — what matters is keeping those four freedoms alive for users!",
        tr: "İşte altın kural! 'Free' (özgür) fiyat değil, ÖZGÜRLÜK anlamına gelir! Özgür yazılım korsan yazılım DEĞİLDİR ve lisanssız yazılım da DEĞİLDİR. Özgür yazılımı satabilirsiniz bile — önemli olan kullanıcılar için o dört özgürlüğü yaşatmaktır!"
      },
      {
        en: "Finally, let's compare UNIX, Linux, and Linux distributions. UNIX started at Bell Labs back in 1969. Linux is UNIX-like — it follows the same design model and philosophy. A Linux distribution — often called a distro — combines the Linux kernel, GNU tools, a package manager, and a desktop environment.",
        tr: "Son olarak UNIX, Linux ve Linux dağıtımlarını karşılaştıralım. UNIX 1969'da Bell Labs'ta başladı. Linux, UNIX benzeridir — aynı tasarım modelini ve felsefesini izler. Bir Linux dağıtımı — sıkça distro denir — Linux çekirdeğini, GNU araçlarını, bir paket yöneticisini ve bir masaüstü ortamını birleştirir."
      },
      {
        en: "Know these five famous distros! Ubuntu is the most popular choice for beginners and servers — and it is what we use in this course! Debian is rock-solid and stable, serving as the base for Ubuntu. Fedora and Red Hat Enterprise Linux (RHEL) focus on enterprise business. Arch is minimalist and built for advanced users. And Kali is designed for penetration testing and cybersecurity! Awesome start — see you in the Vocabulary Phrases!",
        tr: "Bu beş ünlü dağıtımı bilin! Ubuntu yeni başlayanlar ve sunucular için en popüler seçimdir — ve bu derste kullandığımız ortamdır! Debian kaya gibi sağlam ve kararlıdır, Ubuntu'nun temelini oluşturur. Fedora ve Red Hat Enterprise Linux (RHEL) kurumsal iş dünyasına odaklanır. Arch minimalisttir ve ileri düzey kullanıcılar için yapılmıştır. Ve Kali sızma testi ve siber güvenlik için tasarlanmıştır! Harika başlangıç — Kelime Kalıplarında görüşürüz!"
      }
    ],
    vocab: [
      {
        phrase: "engineering workbench",
        simpleEn: "The main toolset where engineers build, test, and fix real systems every day.",
        examples: [
          "The Linux terminal is your everyday engineering workbench.",
          "Once you learn the terminal, your engineering workbench becomes much faster."
        ],
        tr: "mühendislik çalışma tezgâhı"
      },
      {
        phrase: "all Linux underneath",
        simpleEn: "Even if a product has a shiny brand name on top, the core engine running inside is Linux.",
        examples: [
          "AWS, Google Cloud, and Azure are all Linux underneath.",
          "Many smart home devices look custom, yet they are all Linux underneath."
        ],
        tr: "arka planda / temelde tamamen Linux"
      },
      {
        phrase: "pay off for your career",
        simpleEn: "To bring you big long-term rewards, jobs, and confidence later on.",
        examples: [
          "Learning Linux now will pay off for your entire career.",
          "Practicing terminal commands daily pays off for your career fast."
        ],
        tr: "kariyeriniz boyunca karşılığını vermek"
      },
      {
        phrase: "freedom, not price",
        simpleEn: "In free software, 'free' means user liberty to run, read, edit, and share — not necessarily zero cost.",
        examples: [
          "Remember: in GNU and Linux, 'free' means freedom, not price.",
          "Free software respects freedom, not price, and it is never pirated software."
        ],
        tr: "fiyat değil, özgürlük"
      },
      {
        phrase: "requires source code",
        simpleEn: "You can only study and modify a program properly when you can read its human-readable code.",
        examples: [
          "Freedom one requires source code so engineers can study how a program works.",
          "Fixing a hidden bug quickly requires source code access."
        ],
        tr: "kaynak koduna erişim gerektirir"
      },
      {
        phrase: "backbone of the internet",
        simpleEn: "The essential core system that holds up and powers almost everything online.",
        examples: [
          "Today, Linux is the backbone of the internet.",
          "Servers running Linux form the backbone of the internet."
        ],
        tr: "internetin omurgası"
      },
      {
        phrase: "UNIX-like",
        simpleEn: "Designed to follow the same architecture, commands, and philosophy as classic UNIX.",
        examples: [
          "Linux is UNIX-like, even though it was written independently by Linus Torvalds.",
          "Because Linux is UNIX-like, many classic tools feel natural right away."
        ],
        tr: "UNIX benzeri"
      },
      {
        phrase: "Linux distribution",
        simpleEn: "A complete ready-to-use package combining the Linux kernel, GNU tools, a package manager, and a desktop.",
        examples: [
          "Ubuntu is the most popular Linux distribution for beginners and servers.",
          "Kali is a Linux distribution focused on security and penetration testing."
        ],
        tr: "Linux dağıtımı (distro)"
      }
    ],
    miniStory: {
      intro: "Meet Kerem! He thinks he has NEVER touched Linux in his life — until his morning wakes him up with a big surprise! Shout your answers fast!",
      introTr: "Kerem ile tanış! Hayatında HİÇ Linux'a dokunmadığını sanıyor — ta ki sabah büyük bir sürprizle uyanana kadar! Cevaplarını hızlıca söyle!",
      beats: [
        {
          type: "statement",
          en: "Kerem wakes up in Ankara and proudly says, 'I don't need Linux! I never even use Linux!'",
          tr: "Kerem Ankara'da uyanır ve gururla 'Linux'a ihtiyacım yok! Linux'u hiç kullanmıyorum bile!' der."
        },
        {
          type: "qa",
          q: "Does Kerem think he uses Linux every day?",
          qTr: "Kerem her gün Linux kullandığını düşünüyor mu?",
          a: "No! He thinks he never even uses Linux!",
          aTr: "Hayır! Linux'u hiç kullanmadığını sanıyor!"
        },
        {
          type: "statement",
          en: "First, he checks his Android phone! Oops! The Linux kernel powers over three billion Android devices!",
          tr: "Önce Android telefonunu kontrol eder! Eyvah! Linux çekirdeği üç milyardan fazla Android cihaza güç veriyor!"
        },
        {
          type: "qa",
          q: "What kernel powers Kerem's Android phone?",
          qTr: "Kerem'in Android telefonuna hangi çekirdek güç veriyor?",
          a: "The Linux kernel! Just like over three billion other devices!",
          aTr: "Linux çekirdeği! Üç milyardan fazla diğer cihaz gibi!"
        },
        {
          type: "statement",
          en: "Next, he turns on his smart TV and checks his Wi-Fi router. Boom — Linux inside both of them! Then he opens his favorite website hosted on AWS.",
          tr: "Sonra akıllı TV'sini açar ve Wi-Fi yönlendiricisini kontrol eder. Bum — ikisinin de içinde Linux! Sonra AWS üzerinde barındırılan favori web sitesini açar."
        },
        {
          type: "qa",
          q: "About what percentage of the world's top web servers run Linux?",
          qTr: "Dünyanın en büyük web sunucularının yaklaşık yüzde kaçı Linux çalıştırır?",
          a: "About 96 percent! And 100 percent of TOP500 supercomputers run Linux!",
          aTr: "Yaklaşık yüzde 96'sı! Ve TOP500 süper bilgisayarlarının yüzde 100'ü Linux çalıştırır!"
        },
        {
          type: "statement",
          en: "His older sister smiles and asks, 'Kerem, do you know who started the GNU Project in 1983 and who wrote the Linux kernel in 1991?'",
          tr: "Ablası gülümser ve sorar: 'Kerem, 1983'te GNU Projesini kimin başlattığını ve 1991'de Linux çekirdeğini kimin yazdığını biliyor musun?'"
        },
        {
          type: "qa",
          q: "Who started GNU in 1983 at MIT?",
          qTr: "1983'te MIT'de GNU'yu kim başlattı?",
          a: "Richard M. Stallman! And he created the GPL framework!",
          aTr: "Richard M. Stallman! Ve GPL çerçevesini oluşturdu!"
        },
        {
          type: "statement",
          en: "Kerem grins and guesses right: 'Linus Torvalds wrote the Linux kernel in Helsinki in 1991 — and he called it just a hobby!'",
          tr: "Kerem sırıtarak doğru tahmin eder: 'Linus Torvalds 1991'de Helsinki'de Linux çekirdeğini yazdı — ve ona sadece bir hobi dedi!'"
        },
        {
          type: "qa",
          q: "In Free Software, does 'free' mean zero price or freedom?",
          qTr: "Özgür Yazılımda 'free' sıfır fiyat mı yoksa özgürlük mü demektir?",
          a: "Freedom, not price! Free software is NOT pirated software!",
          aTr: "Fiyat değil, özgürlük! Özgür yazılım korsan yazılım DEĞİLDİR!"
        },
        {
          type: "statement",
          en: "Kerem reads the Four Freedoms: run for any purpose, study and modify with source code, redistribute copies, and distribute modified versions.",
          tr: "Kerem Dört Özgürlüğü okur: herhangi bir amaçla çalıştır, kaynak koduyla incele ve değiştir, kopyaları dağıt ve değiştirilmiş sürümleri dağıt."
        },
        {
          type: "qa",
          q: "To study and modify software under Freedom One, what must you have?",
          qTr: "Birinci Özgürlük kapsamında yazılımı incelemek ve değiştirmek için neye sahip olmalısınız?",
          a: "The source code! Freedom one requires source code!",
          aTr: "Kaynak koduna! Birinci özgürlük kaynak kodu gerektirir!"
        },
        {
          type: "statement",
          en: "That afternoon, Kerem installs Ubuntu on his laptop! His friend asks, 'Why not Kali or Arch?'",
          tr: "O öğleden sonra Kerem dizüstü bilgisayarına Ubuntu kurar! Arkadaşı 'Neden Kali ya da Arch değil?' diye sorar."
        },
        {
          type: "qa",
          q: "Which distro is best for beginners, servers, and our CEN105 course?",
          qTr: "Yeni başlayanlar, sunucular ve CEN105 dersimiz için en iyi dağıtım hangisidir?",
          a: "Ubuntu! Kali is for security testing, and Arch is for minimalist advanced users!",
          aTr: "Ubuntu! Kali güvenlik testleri için, Arch ise minimalist ileri düzey kullanıcılar içindir!"
        },
        {
          type: "statement",
          en: "Kerem laughs out loud: 'Okay, I admit it! Linux really IS everywhere — and now it is on my laptop too!'",
          tr: "Kerem kahkaha atar: 'Tamam, itiraf ediyorum! Linux gerçekten her yerde — ve şimdi benim bilgisayarımda da!'"
        }
      ]
    },
    pov: {
      intro: "Hear the GNU/Linux story in Past, Present, and Future. Focus on the natural verb rhythm!",
      introTr: "GNU/Linux hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle. Doğal fiil ritmine odaklan!",
      tenses: {
        past: {
          label: "Past (1969–1991)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In 1969, engineers at Bell Labs [[created]] UNIX, which [[shaped]] modern operating systems.",
              tr: "1969'da Bell Labs'taki mühendisler modern işletim sistemlerini şekillendiren UNIX'i yarattı."
            },
            {
              en: "In 1976, US copyright law [[began]] restricting how people [[could share]] software.",
              tr: "1976'da ABD telif hakkı yasası insanların yazılımı nasıl paylaşabileceğini kısıtlamaya başladı."
            },
            {
              en: "In 1983, Richard Stallman [[started]] the GNU Project at MIT and [[built]] the GPL license.",
              tr: "1983'te Richard Stallman MIT'de GNU Projesini başlattı ve GPL lisansını oluşturdu."
            },
            {
              en: "In 1991, Linus Torvalds [[wrote]] the Linux kernel in Helsinki as 'just a hobby.'",
              tr: "1991'de Linus Torvalds Helsinki'de 'sadece bir hobi' olarak Linux çekirdeğini yazdı."
            },
            {
              en: "Developers [[combined]] GNU tools with the Linux kernel and [[formed]] GNU/Linux.",
              tr: "Geliştiriciler GNU araçlarını Linux çekirdeğiyle birleştirdi ve GNU/Linux'u oluşturdu."
            },
            {
              en: "That hobby quickly [[grew]] into the backbone of the global internet.",
              tr: "O hobi hızla küresel internetin omurgasına dönüştü."
            }
          ]
        },
        present: {
          label: "Present (Today)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Today, Linux [[powers]] about 96 percent of top web servers and all TOP500 supercomputers.",
              tr: "Bugün Linux en büyük web sunucularının yaklaşık yüzde 96'sına ve tüm TOP500 süper bilgisayarlarına güç verir."
            },
            {
              en: "Major cloud platforms and over three billion Android phones [[run]] Linux underneath.",
              tr: "Büyük bulut platformları ve üç milyardan fazla Android telefon temelde Linux çalıştırır."
            },
            {
              en: "Free software [[gives]] users four freedoms to run, study, modify, and share programs.",
              tr: "Özgür yazılım kullanıcılara programları çalıştırmak, incelemek, değiştirmek ve paylaşmak için dört özgürlük verir."
            },
            {
              en: "Beginners usually [[choose]] Ubuntu, while security experts often [[pick]] Kali Linux.",
              tr: "Yeni başlayanlar genellikle Ubuntu seçerken güvenlik uzmanları sık sık Kali Linux tercih eder."
            },
            {
              en: "Companies [[rely]] on Debian for stability and on Fedora or RHEL for enterprise work.",
              tr: "Şirketler kararlılık için Debian'a, kurumsal işler için Fedora veya RHEL'e güvenir."
            },
            {
              en: "Every day, engineers [[open]] the terminal as their main engineering workbench.",
              tr: "Mühendisler her gün terminali ana çalışma tezgâhları olarak açarlar."
            }
          ]
        },
        future: {
          label: "Future (Your Career)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Throughout your career, you [[will encounter]] Linux servers, clouds, and containers daily.",
              tr: "Kariyeriniz boyunca her gün Linux sunucuları, bulutlar ve konteynerlerle karşılaşacaksınız."
            },
            {
              en: "You [[will deploy]] apps inside Docker containers that [[run]] natively on Linux kernels.",
              tr: "Linux çekirdeklerinde doğal olarak çalışan Docker konteynerleri içinde uygulamalar yayınlayacaksınız."
            },
            {
              en: "If you [[work]] in robotics or IoT, your embedded sensors [[will probably use]] Linux too.",
              tr: "Robotik veya IoT alanında çalışırsanız gömülü sensörleriniz büyük olasılıkla Linux kullanacak."
            },
            {
              en: "Because you [[will respect]] open-source licenses, you [[will never confuse]] free software with piracy.",
              tr: "Açık kaynak lisanslarına saygı duyacağınız için özgür yazılımı asla korsanlıkla karıştırmayacaksınız."
            },
            {
              en: "Your strong terminal skills [[will help]] you debug systems faster than mouse-only users.",
              tr: "Güçlü terminal becerileriniz sistemleri sadece fare kullananlardan daha hızlı hata ayıklamanıza yardım edecek."
            },
            {
              en: "Learning Ubuntu today [[will pay off]] for every single internship and job ahead!",
              tr: "Bugün Ubuntu öğrenmek önünüzdeki her staj ve işte karşılığını verecek!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the difference between GNU and the Linux kernel?",
        qTr: "GNU ile Linux çekirdeği arasındaki fark nedir?",
        a: "Richard Stallman started GNU in 1983 to build a free OS with tools and the GPL; Linus Torvalds wrote the Linux kernel in 1991. Combined, they make GNU/Linux.",
        aTr: "Richard Stallman 1983'te araçlar ve GPL ile özgür bir işletim sistemi kurmak için GNU'yu başlattı; Linus Torvalds 1991'de Linux çekirdeğini yazdı. Birleşince GNU/Linux olur."
      },
      {
        q: "What are the Four Freedoms of Free Software?",
        qTr: "Özgür Yazılımın Dört Özgürlüğü nelerdir?",
        a: "0: Run for any purpose; 1: Study and modify (requires source code); 2: Redistribute copies; 3: Distribute modified versions. 'Free' means freedom, not price.",
        aTr: "0: Her amaçla çalıştırma; 1: İnceleme ve değiştirme (kaynak kodu gerekir); 2: Kopya dağıtma; 3: Değiştirilmiş sürüm dağıtma. 'Free' fiyat değil, özgürlük demektir."
      },
      {
        q: "Match these Linux distros to their strengths: Ubuntu, Debian, Fedora/RHEL, Arch, Kali.",
        qTr: "Şu Linux dağıtımlarını güçlü yönleriyle eşleştirin: Ubuntu, Debian, Fedora/RHEL, Arch, Kali.",
        a: "Ubuntu = beginners/servers (course default); Debian = stability (Ubuntu's base); Fedora/RHEL = enterprise (Red Hat); Arch = minimalist advanced; Kali = penetration testing/security.",
        aTr: "Ubuntu = yeni başlayan/sunucu (ders standardı); Debian = kararlılık (Ubuntu'nun tabanı); Fedora/RHEL = kurumsal (Red Hat); Arch = minimalist ileri düzey; Kali = sızma testi/güvenlik."
      }
    ]
  },

  {
    id: 2,
    shortTitle: "Filesystem & Commands",
    title: "Lesson 2: The Linux Filesystem, Paths & Daily Commands",
    subtitle: "Key directories, absolute vs relative paths, rm -rf safety & tail -f logs",
    slideRange: "Slides 18–37 (Week 4)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome back to Lesson Two! Now that you know why Linux rules the world, let's learn how to walk around inside it! Think of the Linux filesystem like one giant upside-down tree. Everything starts at the top with one single slash: the root directory!",
        tr: "İkinci Derse tekrar hoş geldiniz! Artık Linux'un dünyaya neden hükmettiğini bildiğinize göre içinde nasıl yürüyeceğimizi öğrenelim! Linux dosya sistemini dev bir ters ağaç gibi düşünün. Her şey en üstte tek bir eğik çizgiyle başlar: kök dizin (root directory)!"
      },
      {
        en: "And here is a classic Linux idea: EVERYTHING in Linux is a file — even hardware devices and running processes! Let's tour the ten key directories you will see again and again.",
        tr: "Ve işte klasik bir Linux fikri: Linux'ta HER ŞEY bir dosyadır — donanım aygıtları ve çalışan süreçler bile! Tekrar tekrar göreceğiniz on ana dizini gezelim."
      },
      {
        en: "Slash (/) is root — the top of the whole tree. /bin holds essential user commands like ls, cp, mv, and bash. /etc stores system configuration files. /home holds regular users' home folders, like /home/alice or /home/bob — while /root is the home folder ONLY for the root administrator!",
        tr: "Eğik çizgi (/) köktür — tüm ağacın tepesi. /bin, ls, cp, mv ve bash gibi temel kullanıcı komutlarını tutar. /etc sistem yapılandırma dosyalarını saklar. /home normal kullanıcıların ev klasörlerini tutar (/home/alice, /home/bob gibi) — /root ise YALNIZCA root yöneticisinin ev klasörüdür!"
      },
      {
        en: "Keep going! /usr holds shared user programs and data. /var stores variable data that keeps changing — like logs, databases, and mail! /tmp holds temporary files that get cleared on reboot. /dev represents hardware devices like disks, terminals, and USB drives. And /mnt and /media are mount points for external storage!",
        tr: "Devam! /usr paylaşılan kullanıcı programlarını ve verilerini tutar. /var sürekli değişen verileri — kayıtlar (log), veritabanları ve posta gibi — saklar! /tmp yeniden başlatmada silinen geçici dosyaları tutar. /dev diskler, terminaller ve USB sürücüler gibi donanım aygıtlarını temsil eder. Ve /mnt ile /media haricî depolama bağlama noktalarıdır!"
      },
      {
        en: "Now, how do you tell Linux WHERE a file lives? With a path! An absolute path always starts from root (/), like /home/alice/Desktop/week4.tex — it works from anywhere! A relative path starts from your current folder, like Desktop/week4.tex. Memorize three golden shortcuts: one dot (.) means current directory, two dots (..) mean parent directory, and tilde (~) means your home directory!",
        tr: "Peki Linux'a bir dosyanın NEREDE olduğunu nasıl söylersiniz? Bir yol (path) ile! Mutlak yol (absolute path) her zaman kökten (/) başlar, /home/alice/Desktop/week4.tex gibi — her yerden çalışır! Göreceli yol (relative path) bulunduğunuz klasörden başlar, Desktop/week4.tex gibi. Üç altın kısayolu ezberleyin: tek nokta (.) geçerli dizin, iki nokta (..) üst dizin ve tilde (~) ev dizininiz demektir!"
      },
      {
        en: "Let's walk around with navigation commands! pwd prints your working directory — it answers 'Where am I?' ls lists files. Use ls -l for long format with permissions, size, and date. Use ls -la to reveal hidden files starting with a dot — like .bashrc or .gitconfig! Use ls -lh for human-readable file sizes. And use cd to change directories: cd /etc, cd .. to go up, or cd ~ to go home!",
        tr: "Gezinme komutlarıyla dolaşalım! pwd çalışma dizininizi yazdırır — 'Ben neredeyim?' sorusunu yanıtlar. ls dosyaları listeler. İzinler, boyut ve tarihle uzun biçim için ls -l kullanın. Noktayla başlayan gizli dosyaları (.bashrc veya .gitconfig gibi) görmek için ls -la kullanın! İnsan tarafından okunabilir boyutlar için ls -lh kullanın. Ve dizin değiştirmek için cd kullanın: cd /etc, bir üste çıkmak için cd .. veya eve dönmek için cd ~!"
      },
      {
        en: "Now let's create, copy, move, and delete! touch file.txt creates an empty file. mkdir mydir makes a folder — and mkdir -p a/b/c builds nested folders all at once! cp copies files (add -r for folders). mv moves a file OR renames it, like mv old.txt new.txt!",
        tr: "Şimdi oluşturalım, kopyalayalım, taşıyalım ve silelim! touch file.txt boş bir dosya oluşturur. mkdir mydir bir klasör açar — ve mkdir -p a/b/c iç içe klasörleri tek seferde kurar! cp dosya kopyalar (klasör için -r ekleyin). mv bir dosyayı taşır VEYA yeniden adlandırır, mv old.txt new.txt gibi!"
      },
      {
        en: "Now listen carefully to this giant safety warning about rm! rm file.txt deletes a file. rm -r deletes a folder recursively. And rm -rf force-removes everything WITHOUT asking! Stop and remember: rm -rf has NO recycle bin! Files deleted this way are gone permanently. Always double-check your path before pressing Enter!",
        tr: "Şimdi rm hakkındaki bu dev güvenlik uyarısını dikkatle dinleyin! rm file.txt bir dosya siler. rm -r bir klasörü özyinelemeli siler. Ve rm -rf sormadan her şeyi zorla kaldırır! Durun ve hatırlayın: rm -rf'in geri dönüşüm kutusu YOKTUR! Bu şekilde silinen dosyalar kalıcı olarak gider. Enter'a basmadan önce yolu her zaman iki kez kontrol edin!"
      },
      {
        en: "How do we read files inside the terminal? cat prints the whole file at once. less lets you scroll cleanly — press q to quit! (more is an older pager.) head -n 20 shows the first twenty lines, and tail -n 20 shows the last twenty lines. My favorite DevOps superpower is tail -f log.txt — it follows a log file in real time as new lines appear!",
        tr: "Terminal içinde dosyaları nasıl okuruz? cat tüm dosyayı tek seferde yazdırır. less temizce kaydırmanızı sağlar — çıkmak için q tuşuna basın! (more daha eski bir sayfalayıcıdır.) head -n 20 ilk yirmi satırı, tail -n 20 son yirmi satırı gösterir. Benim en sevdiğim DevOps süper gücü tail -f log.txt — yeni satırlar geldikçe bir kayıt dosyasını canlı takip eder!"
      },
      {
        en: "And what if you forget a flag? Don't panic! Type man ls to open the official manual page, or ls --help for a quick summary! Use which python3 to see where a program lives, and type ls to check if it is a command, alias, or function. Remember: man is your best friend — read manual pages before asking Google! Ready for Zeynep's Mini-Story?",
        tr: "Peki bir bayrağı unutursanız? Panik yok! Resmî kılavuz sayfasını açmak için man ls veya hızlı özet için ls --help yazın! Bir programın nerede olduğunu görmek için which python3 ve onun komut, takma ad (alias) mı yoksa fonksiyon mu olduğunu kontrol etmek için type ls kullanın. Unutmayın: man en iyi arkadaşınızdır — Google'a sormadan önce kılavuz sayfalarını okuyun! Zeynep'in Mini Hikâyesine hazır mısınız?"
      }
    ],
    vocab: [
      {
        phrase: "everything is a file",
        simpleEn: "A core Linux design idea where normal docs, folders, USB drives, and processes all appear as files.",
        examples: [
          "In Linux, everything is a file — even hardware devices in /dev.",
          "Because everything is a file, the same simple tools work everywhere."
        ],
        tr: "her şey bir dosyadır"
      },
      {
        phrase: "absolute vs relative path",
        simpleEn: "An absolute path starts from / (root); a relative path starts from your current working folder.",
        examples: [
          "/etc/hosts is an absolute path, while Desktop/notes.txt is relative.",
          "Use an absolute path in scripts so they work from any folder."
        ],
        tr: "mutlak ve göreceli yol farkı"
      },
      {
        phrase: "print working directory",
        simpleEn: "What pwd does — it displays the full path of the folder you are currently standing in.",
        examples: [
          "Whenever you feel lost in the terminal, run pwd to print working directory.",
          "Before deleting anything, print working directory and check twice!"
        ],
        tr: "çalışma dizinini yazdır (pwd)"
      },
      {
        phrase: "hidden files",
        simpleEn: "Files whose names start with a dot, like .bashrc or .gitconfig; shown using ls -la.",
        examples: [
          "Config files like .bashrc are hidden files in your home folder.",
          "Normal ls skips hidden files, so run ls -la to see them."
        ],
        tr: "gizli dosyalar (nokta ile başlayan)"
      },
      {
        phrase: "no recycle bin",
        simpleEn: "Deleted files vanish permanently with no trash folder to undo your mistake.",
        examples: [
          "Be super careful with rm -rf because it has no recycle bin!",
          "Unlike Windows, rm has no recycle bin — check the path first."
        ],
        tr: "geri dönüşüm kutusu yok"
      },
      {
        phrase: "human-readable sizes",
        simpleEn: "Showing file sizes cleanly as KB, MB, or GB using the -h flag instead of huge byte counts.",
        examples: [
          "Run ls -lh to inspect human-readable sizes quickly.",
          "The -h flag gives human-readable sizes in both ls and df."
        ],
        tr: "insan tarafından okunabilir boyutlar (-h)"
      },
      {
        phrase: "follow in real time",
        simpleEn: "Watching new lines appear live at the bottom of a log file using tail -f.",
        examples: [
          "DevOps engineers use tail -f to follow server logs in real time.",
          "You can follow in real time as errors hit /var/log/app.log."
        ],
        tr: "canlı / gerçek zamanlı takip etmek (tail -f)"
      },
      {
        phrase: "your best friend",
        simpleEn: "The man command — built-in manual pages explaining every command and option offline.",
        examples: [
          "The man command is your best friend when you forget a Linux flag.",
          "Type man bash or man ls instead of guessing flags."
        ],
        tr: "en iyi arkadaşınız (man kılavuzları)"
      }
    ],
    miniStory: {
      intro: "Meet Zeynep! It is Day One of her DevOps internship. She dives into /var/log, spots hidden files, and almost triggers an rm -rf disaster! Answer fast!",
      introTr: "Zeynep ile tanış! DevOps stajının İlk Günü. /var/log içine dalıyor, gizli dosyaları buluyor ve neredeyse bir rm -rf felaketi başlatıyor! Hızlı cevap ver!",
      beats: [
        {
          type: "statement",
          en: "Zeynep opens her terminal on Day One and immediately forgets which folder she is in! She types pwd.",
          tr: "Zeynep İlk Gün terminalini açar ve hemen hangi klasörde olduğunu unutur! pwd yazar."
        },
        {
          type: "qa",
          q: "What question does pwd answer?",
          qTr: "pwd hangi soruyu yanıtlar?",
          a: "Where am I? It prints your current working directory!",
          aTr: "Ben neredeyim? Geçerli çalışma dizininizi yazdırır!"
        },
        {
          type: "statement",
          en: "Next, she wants to see ALL files in her home folder — including hidden config files like .bashrc and .gitconfig.",
          tr: "Sonra ev klasöründeki TÜM dosyaları — .bashrc ve .gitconfig gibi gizli yapılandırma dosyaları dâhil — görmek ister."
        },
        {
          type: "qa",
          q: "Which command shows hidden files — ls or ls -la?",
          qTr: "Gizli dosyaları hangi komut gösterir — ls mi ls -la mı?",
          a: "ls -la! Hidden files in Linux start with a dot!",
          aTr: "ls -la! Linux'ta gizli dosyalar bir noktayla başlar!"
        },
        {
          type: "statement",
          en: "Her mentor says, 'Hey Zeynep! Go check the live server logs!' Zeynep thinks, 'Where do logs usually live?'",
          tr: "Mentoru 'Hey Zeynep! Git canlı sunucu kayıtlarına bak!' der. Zeynep 'Kayıtlar genellikle nerede yaşar?' diye düşünür."
        },
        {
          type: "qa",
          q: "Which directory stores logs, databases, and variable data — /tmp or /var?",
          qTr: "Kayıtları, veritabanlarını ve değişken verileri hangi dizin saklar — /tmp mi /var mı?",
          a: "/var! /tmp is only for temporary files cleared on reboot!",
          aTr: "/var! /tmp yalnızca yeniden başlatmada temizlenen geçici dosyalar içindir!"
        },
        {
          type: "statement",
          en: "Zeynep jumps straight to /var/log using an absolute path starting with slash, then runs tail -f server.log.",
          tr: "Zeynep eğik çizgiyle başlayan mutlak bir yol kullanarak doğrudan /var/log'a atlar, sonra tail -f server.log çalıştırır."
        },
        {
          type: "qa",
          q: "Why does Zeynep use tail -f instead of cat?",
          qTr: "Zeynep neden cat yerine tail -f kullanır?",
          a: "To follow the log file in real time as new lines arrive!",
          aTr: "Yeni satırlar geldikçe kayıt dosyasını gerçek zamanlı takip etmek için!"
        },
        {
          type: "statement",
          en: "Later, she needs to build three nested folders: project, backend, and tests. She runs mkdir -p project/backend/tests!",
          tr: "Daha sonra iç içe üç klasör oluşturması gerekir: project, backend ve tests. mkdir -p project/backend/tests çalıştırır!"
        },
        {
          type: "qa",
          q: "What if she wants to rename old.txt to notes.txt?",
          qTr: "old.txt dosyasını notes.txt olarak yeniden adlandırmak isterse ne yapar?",
          a: "Use mv old.txt notes.txt! mv both moves and renames files!",
          aTr: "mv old.txt notes.txt kullanır! mv hem taşır hem yeniden adlandırır!"
        },
        {
          type: "statement",
          en: "Whoa! Suddenly Zeynep starts typing rm -rf on a folder she didn't check! Her mentor yells, 'STOP! CHECK PWD FIRST!'",
          tr: "Vay! Aniden Zeynep kontrol etmediği bir klasörde rm -rf yazmaya başlar! Mentoru 'DUR! ÖNCE PWD İLE KONTROL ET!' diye bağırır."
        },
        {
          type: "qa",
          q: "Does rm -rf send files to a recycle bin?",
          qTr: "rm -rf dosyaları geri dönüşüm kutusuna gönderir mi?",
          a: "No! It has NO recycle bin! Deleted files are gone permanently!",
          aTr: "Hayır! Geri dönüşüm kutusu YOKTUR! Silinen dosyalar kalıcı olarak gider!"
        },
        {
          type: "statement",
          en: "Phew! She catches the mistake just in time and runs cd ~ to safely go back home.",
          tr: "Oh! Hatayı tam zamanında yakalar ve güvenli şekilde eve dönmek için cd ~ çalıştırır."
        },
        {
          type: "qa",
          q: "She forgets a flag for ls. Which built-in command is her best friend?",
          qTr: "ls için bir bayrağı unutur. Hangi yerleşik komut onun en iyi arkadaşıdır?",
          a: "man ls! Or ls --help for quick help!",
          aTr: "man ls! Ya da hızlı yardım için ls --help!"
        },
        {
          type: "statement",
          en: "Zeynep finishes Day One like a pro — safe, sharp, and smiling! She knows where every folder lives and always checks her path twice!",
          tr: "Zeynep İlk Günü bir profesyonel gibi bitirir — güvenli, dikkatli ve gülümseyerek! Her klasörün nerede olduğunu bilir ve yolunu her zaman iki kez kontrol eder!"
        }
      ]
    },
    pov: {
      intro: "Listen to Zeynep's first day in the Linux filesystem across Past, Present, and Future!",
      introTr: "Zeynep'in Linux dosya sistemindeki ilk gününü Geçmiş, Geniş ve Gelecek zamanlarda dinle!",
      tenses: {
        past: {
          label: "Past (Day One)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "On her first day, Zeynep [[typed]] pwd to check where she [[was]] inside the filesystem.",
              tr: "İlk gününde Zeynep dosya sistemi içinde nerede olduğunu kontrol etmek için pwd yazdı."
            },
            {
              en: "She [[listed]] hidden files like .bashrc with ls -la and [[moved]] to /var/log.",
              tr: "ls -la ile .bashrc gibi gizli dosyaları listeledi ve /var/log dizinine geçti."
            },
            {
              en: "She [[watched]] live server errors using tail -f instead of dumping everything with cat.",
              tr: "Her şeyi cat ile dökmek yerine tail -f kullanarak canlı sunucu hatalarını izledi."
            },
            {
              en: "She [[created]] nested folders with mkdir -p and [[renamed]] a log file with mv.",
              tr: "mkdir -p ile iç içe klasörler oluşturdu ve mv ile bir kayıt dosyasını yeniden adlandırdı."
            },
            {
              en: "When she almost [[ran]] rm -rf in the wrong folder, her mentor [[stopped]] her just in time.",
              tr: "Yanlış klasörde neredeyse rm -rf çalıştıracakken mentoru onu tam zamanında durdurdu."
            },
            {
              en: "She [[read]] the man page carefully and [[finished]] her internship day safely.",
              tr: "man kılavuz sayfasını dikkatle okudu ve staj gününü güvenle bitirdi."
            }
          ]
        },
        present: {
          label: "Present (Every Day)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every day, Zeynep [[navigates]] Linux confidently using absolute and relative paths.",
              tr: "Her gün Zeynep mutlak ve göreceli yolları kullanarak Linux'ta güvenle gezinir."
            },
            {
              en: "She [[remembers]] that /etc holds configs, /var stores logs, and /tmp [[clears]] on reboot.",
              tr: "/etc'nin yapılandırmaları, /var'ın kayıtları tuttuğunu ve /tmp'nin yeniden başlatmada temizlendiğini hatırlar."
            },
            {
              en: "She [[uses]] ls -lh for human-readable sizes and less whenever she [[reads]] long files.",
              tr: "İnsan tarafından okunabilir boyutlar için ls -lh ve uzun dosyaları okurken less kullanır."
            },
            {
              en: "Before running rm -rf, she always [[checks]] pwd twice because there [[is]] no recycle bin.",
              tr: "rm -rf çalıştırmadan önce geri dönüşüm kutusu olmadığı için pwd'yi her zaman iki kez kontrol eder."
            },
            {
              en: "When she [[forgets]] an option, she [[checks]] man or --help before searching online.",
              tr: "Bir seçeneği unuttuğunda internette aramadan önce man veya --help'e bakar."
            },
            {
              en: "She also [[uses]] which and type to see where programs [[live]] on the machine.",
              tr: "Ayrıca programların makinede nerede yaşadığını görmek için which ve type kullanır."
            }
          ]
        },
        future: {
          label: "Future (As a DevOps Pro)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Soon, Zeynep [[will manage]] dozens of cloud servers without touching a mouse.",
              tr: "Yakında Zeynep fareye dokunmadan onlarca bulut sunucusunu yönetecek."
            },
            {
              en: "Whenever an outage [[happens]], she [[will jump]] straight to /var/log and run tail -f.",
              tr: "Ne zaman bir kesinti olsa doğrudan /var/log'a atlayacak ve tail -f çalıştıracak."
            },
            {
              en: "She [[will organize]] projects cleanly with mkdir -p, cp -r, and careful mv commands.",
              tr: "Projeleri mkdir -p, cp -r ve dikkatli mv komutlarıyla temizce düzenleyecek."
            },
            {
              en: "She [[will teach]] new interns never to run rm -rf blindly on a production machine.",
              tr: "Yeni stajyerlere üretim makinesinde asla körü körüne rm -rf çalıştırmamayı öğretecek."
            },
            {
              en: "Her terminal shortcuts like ., .., and ~ [[will save]] her hours every single week.",
              tr: "., .. ve ~ gibi terminal kısayolları her hafta ona saatler kazandıracak."
            },
            {
              en: "And man pages [[will stay]] her trusted friend on every Linux system she [[touches]].",
              tr: "Ve man sayfaları dokunduğu her Linux sisteminde güvenilir arkadaşı olmaya devam edecek."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is stored inside /etc, /var, /tmp, and /dev?",
        qTr: "/etc, /var, /tmp ve /dev içinde ne saklanır?",
        a: "/etc = system config files; /var = variable data (logs, databases, mail); /tmp = temporary files cleared on reboot; /dev = hardware device files.",
        aTr: "/etc = sistem yapılandırma dosyaları; /var = değişken veriler (kayıtlar, veritabanları, posta); /tmp = yeniden başlatmada silinen geçici dosyalar; /dev = donanım aygıt dosyaları."
      },
      {
        q: "Explain the difference between ., .., and ~ in Linux paths.",
        qTr: "Linux yollarında ., .. ve ~ arasındaki farkı açıklayın.",
        a: ". = current directory, .. = parent directory (one level up), ~ = current user's home directory.",
        aTr: ". = geçerli dizin, .. = üst dizin (bir seviye yukarı), ~ = geçerli kullanıcının ev dizini."
      },
      {
        q: "Why is tail -f popular with DevOps engineers, and why is rm -rf dangerous?",
        qTr: "tail -f neden DevOps mühendisleri arasında popülerdir ve rm -rf neden tehlikelidir?",
        a: "tail -f follows log files live in real time. rm -rf force-deletes recursively with NO recycle bin — deleted files are permanently gone.",
        aTr: "tail -f kayıt dosyalarını canlı takip eder. rm -rf geri dönüşüm kutusu OLMADAN özyinelemeli zorla siler — dosyalar kalıcı olarak gider."
      }
    ]
  },

  {
    id: 3,
    shortTitle: "Permissions & Ownership",
    title: "Lesson 3: File Permissions, Ownership & Security",
    subtitle: "Decoding rwx bits, octal chmod (755, 644, 600, 740), chown & chgrp",
    slideRange: "Slides 38–46 (Week 4)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Welcome to Lesson Three! Today we unlock one of the most important skills in all of Linux security: file permissions and ownership! Misconfigured permissions are one of the most common causes of real-world security vulnerabilities — so let's make this super crystal clear!",
        tr: "Üçüncü Derse hoş geldiniz! Bugün Linux güvenliğinin en önemli becerilerinden birinin kilidini açıyoruz: dosya izinleri ve sahiplik! Yanlış yapılandırılmış izinler gerçek dünyadaki güvenlik açıklarının en yaygın nedenlerinden biridir — bu yüzden bunu kristal netliğinde yapalım!"
      },
      {
        en: "Every single file in Linux has three sets of three permission bits: owner, group, and others! The three letters are r for read, w for write, and x for execute. Each letter also has a simple magic number: r equals 4, w equals 2, and x equals 1!",
        tr: "Linux'taki her dosyanın üçlü üç izin biti grubu vardır: sahip (owner), grup (group) ve diğerleri (others)! Üç harf şudur: okuma için r, yazma için w ve çalıştırma için x. Her harfin ayrıca basit bir sihirli sayısı vardır: r eşittir 4, w eşittir 2 ve x eşittir 1!"
      },
      {
        en: "Just add them up! rwx is 4 plus 2 plus 1 equals 7! r-x is 4 plus 1 equals 5! r-- is just 4! rw- is 4 plus 2 equals 6! And --- is 0! Easy as first-grade math, right?",
        tr: "Sadece toplayın! rwx = 4 + 2 + 1 = 7 eder! r-x = 4 + 1 = 5 eder! r-- sadece 4! rw- = 4 + 2 = 6 eder! Ve --- sıfırdır! Birinci sınıf matematiği kadar kolay, değil mi?"
      },
      {
        en: "Let's decode a real string from ls -l! Suppose you see -rwxr-xr--. The very first dash means it is a regular file, not a directory. Next, rwx is for the owner — read, write, execute (7). Next, r-x is for the group — read and execute (5). Last, r-- is for others — read only (4). Put them together: 7-5-4! Seven five four!",
        tr: "ls -l çıktısından gerçek bir dize çözelim! -rwxr-xr-- gördüğünüzü varsayın. En baştaki tire onun bir dizin değil normal bir dosya olduğunu gösterir. Sonra rwx sahip içindir — okuma, yazma, çalıştırma (7). Sonra r-x grup içindir — okuma ve çalıştırma (5). Son olarak r-- diğerleri içindir — yalnızca okuma (4). Birleştirin: 7-5-4! Yedi beş dört!"
      },
      {
        en: "To change permissions, we use the chmod command — short for change mode! There are two styles: numeric (octal) mode and symbolic mode. Learn three classic numeric recipes right now: chmod 755 script.sh gives rwxr-xr-x — perfect for scripts and programs. chmod 644 file.txt gives rw-r--r-- — standard for normal text files. And chmod 600 secret.key gives rw------- — owner ONLY! Nobody else can peek!",
        tr: "İzinleri değiştirmek için chmod komutunu kullanırız — change mode'un kısaltması! İki stil var: sayısal (oktal) mod ve sembolik mod. Üç klasik sayısal tarifi hemen öğrenin: chmod 755 script.sh rwxr-xr-x verir — betikler ve programlar için mükemmel. chmod 644 file.txt rw-r--r-- verir — normal metin dosyaları için standart. Ve chmod 600 secret.key rw------- verir — YALNIZCA sahip! Başka kimse göz atamaz!"
      },
      {
        en: "Now look at symbolic mode — it reads like plain English! u means user/owner, g means group, o means others, and a means all. Use plus (+) to add, minus (-) to remove, and equals (=) to set exactly! Look at these four gems: chmod +x script.sh adds execute for everyone. chmod u+w file.txt adds write for the owner. chmod o-r file.txt removes read from others. And chmod a=r file.txt sets read-only for everyone!",
        tr: "Şimdi sembolik moda bakın — düz İngilizce gibi okunur! u kullanıcı/sahip, g grup, o diğerleri ve a herkes anlamına gelir. Eklemek için artı (+), kaldırmak için eksi (-) ve tam ayarlamak için eşittir (=) kullanın! Şu dört mücevhere bakın: chmod +x script.sh herkese çalıştırma ekler. chmod u+w file.txt sahibe yazma ekler. chmod o-r file.txt diğerlerinden okumayı kaldırır. Ve chmod a=r file.txt herkes için salt okunur ayarlar!"
      },
      {
        en: "What about changing who OWNS a file? That's chown and chgrp! chown alice file.txt changes the owner to alice. chown alice:devs file.txt changes BOTH the owner and the group at the same time! chgrp devs file.txt changes only the group. And for system files like /etc/hosts, you need administrator power: sudo chown root /etc/hosts.",
        tr: "Peki bir dosyanın SAHİBİNİ değiştirmek? İşte chown ve chgrp! chown alice file.txt sahibi alice yapar. chown alice:devs file.txt aynı anda HEM sahibi HEM grubu değiştirir! chgrp devs file.txt yalnızca grubu değiştirir. Ve /etc/hosts gibi sistem dosyaları için yönetici gücü gerekir: sudo chown root /etc/hosts."
      },
      {
        en: "Let's solve the slide's classic practice exercise together! You have a file called deploy.sh. Step one: make it executable only by the owner — chmod u+x deploy.sh! Step two: give read permission to the group — chmod g+r deploy.sh! Step three: remove ALL permissions from others — chmod o-rwx deploy.sh! Assuming the owner already has read and write, the result is rwxr-----. In octal: 7-4-0! Seven four zero!",
        tr: "Slaytın klasik alıştırmasını birlikte çözelim! deploy.sh adlı bir dosyanız var. Birinci adım: yalnızca sahip tarafından çalıştırılabilir yapın — chmod u+x deploy.sh! İkinci adım: gruba okuma izni verin — chmod g+r deploy.sh! Üçüncü adım: diğerlerinden TÜM izinleri kaldırın — chmod o-rwx deploy.sh! Sahibin zaten okuma ve yazma izni olduğunu varsayarsak sonuç rwxr----- olur. Oktalda: 7-4-0! Yedi dört sıfır!"
      },
      {
        en: "Nail these three numbers — 755, 644, and 600 — plus the magic 4-2-1 rule, and you will look like a total Linux security ninja! Now let's jump into Can's Mini-Story!",
        tr: "Bu üç sayıyı — 755, 644 ve 600 — artı sihirli 4-2-1 kuralını oturtun, tam bir Linux güvenlik ninjası gibi görüneceksiniz! Şimdi Can'ın Mini Hikâyesine atlayalım!"
      }
    ],
    vocab: [
      {
        phrase: "owner, group, and others",
        simpleEn: "The three permission categories every Linux file checks: the owner, their group, and everyone else.",
        examples: [
          "Always read permission bits in three triplets: owner, group, and others.",
          "chmod 750 gives full power to the owner, read/execute to the group, and nothing to others."
        ],
        tr: "sahip, grup ve diğerleri"
      },
      {
        phrase: "regular file",
        simpleEn: "A normal file (like text or code), marked by a dash (-) as the very first character of ls -l.",
        examples: [
          "In -rwxr-xr--, the first dash means it is a regular file, not a directory.",
          "Directories show the letter d instead of a dash."
        ],
        tr: "normal dosya (tire ile gösterilen)"
      },
      {
        phrase: "numeric octal mode",
        simpleEn: "Setting chmod permissions with three digits from 0 to 7 by adding r=4, w=2, and x=1.",
        examples: [
          "Use numeric octal mode like chmod 600 secret.key to lock down private keys.",
          "chmod 755 is the classic numeric octal mode for executable scripts."
        ],
        tr: "sayısal oktal mod (755, 644, 600)"
      },
      {
        phrase: "symbolic mode",
        simpleEn: "Setting chmod permissions with readable letters (u, g, o, a) and signs (+, -, =).",
        examples: [
          "Symbolic mode makes quick changes easy, like chmod +x script.sh.",
          "Run chmod o-rwx deploy.sh in symbolic mode to block everyone else."
        ],
        tr: "sembolik mod (u+x, g+r, o-rwx)"
      },
      {
        phrase: "owner only",
        simpleEn: "Permission 600 (rw-------), so only the file owner can read or edit it.",
        examples: [
          "Private SSH keys must be owner only with chmod 600.",
          "Keeping secret.key owner only protects your server from leaks."
        ],
        tr: "yalnızca sahip (600)"
      },
      {
        phrase: "change ownership",
        simpleEn: "Assigning a file to a different user or group using chown or chgrp.",
        examples: [
          "Use chown alice:devs app.py to change ownership of both user and group.",
          "System files often need sudo to change ownership."
        ],
        tr: "sahiplik değiştirmek (chown / chgrp)"
      },
      {
        phrase: "misconfigured permissions",
        simpleEn: "Wrong file permissions that accidentally let outsiders read or modify sensitive files.",
        examples: [
          "Misconfigured permissions are a super common cause of security vulnerabilities.",
          "Leaving a password file open to others is a classic misconfigured permissions bug."
        ],
        tr: "yanlış yapılandırılmış izinler"
      },
      {
        phrase: "add execute",
        simpleEn: "Giving permission to run a script or program using chmod +x or chmod u+x.",
        examples: [
          "Before running a new shell script, add execute permission with chmod +x.",
          "Use chmod u+x deploy.sh to add execute for the owner only."
        ],
        tr: "çalıştırma izni eklemek (+x)"
      }
    ],
    miniStory: {
      intro: "Meet Can! He leaves his server's secret.key wide open by mistake — AND has to lock down deploy.sh before launch! Shout your answers fast!",
      introTr: "Can ile tanış! Yanlışlıkla sunucusunun secret.key dosyasını herkese açık bırakıyor — VE yayından önce deploy.sh dosyasını kilitlemesi gerekiyor! Hızlı cevap ver!",
      beats: [
        {
          type: "statement",
          en: "Can is building a web app with his team called devs. Suddenly, a security scanner yells: 'WARNING! secret.key is readable by everyone!'",
          tr: "Can, devs adlı ekibiyle bir web uygulaması yapıyor. Aniden bir güvenlik tarayıcısı bağırır: 'UYARI! secret.key herkes tarafından okunabiliyor!'"
        },
        {
          type: "qa",
          q: "What are the three permission letters and their numbers?",
          qTr: "Üç izin harfi ve sayıları nelerdir?",
          a: "r equals 4, w equals 2, and x equals 1!",
          aTr: "r eşittir 4, w eşittir 2 ve x eşittir 1!"
        },
        {
          type: "statement",
          en: "Can runs ls -l secret.key and sees -rw-r--r--! Oh no! Both the group and others can read his secret key!",
          tr: "Can ls -l secret.key çalıştırır ve -rw-r--r-- görür! Eyvah! Hem grup hem diğerleri gizli anahtarını okuyabiliyor!"
        },
        {
          type: "qa",
          q: "What octal number represents rw-r--r--?",
          qTr: "rw-r--r-- hangi oktal sayıyı temsil eder?",
          a: "644! Six for rw-, four for r--, and four for r--!",
          aTr: "644! rw- için altı, r-- için dört ve r-- için dört!"
        },
        {
          type: "statement",
          en: "Can immediately locks it down to owner ONLY so nobody else can read or write it!",
          tr: "Can onu hemen başka kimsenin okuyamaması ve yazamaması için YALNIZCA sahibe kilitler!"
        },
        {
          type: "qa",
          q: "Which chmod command locks secret.key to rw------- (owner only)?",
          qTr: "Hangi chmod komutu secret.key dosyasını rw------- (yalnızca sahip) olarak kilitler?",
          a: "chmod 600 secret.key!",
          aTr: "chmod 600 secret.key!"
        },
        {
          type: "statement",
          en: "Next, Can checks his deployment script, deploy.sh! He wants the owner to read, write, and execute; the group to only read; and others to have ZERO access!",
          tr: "Sonra Can dağıtım betiği deploy.sh'ı kontrol eder! Sahibin okuyup yazıp çalıştırmasını; grubun yalnızca okumasını; diğerlerinin SIFIR erişimi olmasını ister!"
        },
        {
          type: "qa",
          q: "What symbolic command removes all permissions from others?",
          qTr: "Diğerlerinden tüm izinleri hangi sembolik komut kaldırır?",
          a: "chmod o-rwx deploy.sh!",
          aTr: "chmod o-rwx deploy.sh!"
        },
        {
          type: "statement",
          en: "Can runs chmod u+x deploy.sh, chmod g+r deploy.sh, and chmod o-rwx deploy.sh. The bits become rwxr-----!",
          tr: "Can chmod u+x deploy.sh, chmod g+r deploy.sh ve chmod o-rwx deploy.sh çalıştırır. Bitler rwxr----- olur!"
        },
        {
          type: "qa",
          q: "What is rwxr----- in octal numbers?",
          qTr: "rwxr----- oktal sayılarda nedir?",
          a: "740! Seven for rwx, four for r--, zero for ---!",
          aTr: "740! rwx için yedi, r-- için dört, --- için sıfır!"
        },
        {
          type: "statement",
          en: "Wait! Can notices deploy.sh is owned by bob instead of alice:devs! He needs to switch BOTH owner and group at once.",
          tr: "Durun! Can deploy.sh'ın alice:devs yerine bob'a ait olduğunu fark eder! Aynı anda HEM sahibi HEM grubu değiştirmesi gerekir."
        },
        {
          type: "qa",
          q: "Which command changes BOTH owner to alice and group to devs?",
          qTr: "HEM sahibi alice HEM grubu devs yapan komut hangisidir?",
          a: "chown alice:devs deploy.sh!",
          aTr: "chown alice:devs deploy.sh!"
        },
        {
          type: "statement",
          en: "Can also wants to double-check a file with -rwxr-xr--.",
          tr: "Can ayrıca -rwxr-xr-- izinli bir dosyayı da kontrol etmek ister."
        },
        {
          type: "qa",
          q: "What is -rwxr-xr-- in octal — 754 or 745?",
          qTr: "-rwxr-xr-- oktalda nedir — 754 mü 745 mi?",
          a: "754! rwx=7, r-x=5, r--=4!",
          aTr: "754! rwx=7, r-x=5, r--=4!"
        },
        {
          type: "statement",
          en: "Security scanner turns green! Can high-fives his team — zero misconfigured permissions, zero leaks!",
          tr: "Güvenlik tarayıcısı yeşile döner! Can ekibiyle beşlik çakar — sıfır yanlış yapılandırılmış izin, sıfır sızıntı!"
        }
      ]
    },
    pov: {
      intro: "Hear Can's permissions cleanup story in Past, Present, and Future!",
      introTr: "Can'ın izin temizliği hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle!",
      tenses: {
        past: {
          label: "Past (Yesterday)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Can [[noticed]] that secret.key [[had]] permission 644 instead of 600.",
              tr: "Dün Can secret.key dosyasının 600 yerine 644 iznine sahip olduğunu fark etti."
            },
            {
              en: "He quickly [[locked]] it down with chmod 600 so only the owner [[could read]] it.",
              tr: "Sadece sahibinin okuyabilmesi için onu chmod 600 ile hızla kilitledi."
            },
            {
              en: "Then he [[fixed]] deploy.sh by adding execute for the owner and read for the group.",
              tr: "Sonra sahibe çalıştırma ve gruba okuma ekleyerek deploy.sh dosyasını düzeltti."
            },
            {
              en: "He [[removed]] every permission from others, which [[gave]] him octal 740.",
              tr: "Diğerlerinden tüm izinleri kaldırdı ve bu ona oktal 740'ı verdi."
            },
            {
              en: "Next, he [[changed]] both the owner and group to alice:devs using chown.",
              tr: "Ardından chown kullanarak hem sahibi hem grubu alice:devs olarak değiştirdi."
            },
            {
              en: "His quick fix [[prevented]] a real security leak before launch!",
              tr: "Hızlı düzeltmesi yayından önce gerçek bir güvenlik sızıntısını önledi!"
            }
          ]
        },
        present: {
          label: "Present (Every Release)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "On every release, Can [[inspects]] file permissions carefully with ls -l.",
              tr: "Her yayında Can dosya izinlerini ls -l ile dikkatle inceler."
            },
            {
              en: "He [[uses]] 755 for public scripts, 644 for normal text files, and 600 for private keys.",
              tr: "Herkese açık betikler için 755, normal metin dosyaları için 644 ve özel anahtarlar için 600 kullanır."
            },
            {
              en: "He [[adds]] r=4, w=2, and x=1 in his head whenever he [[reads]] an rwx string.",
              tr: "Ne zaman bir rwx dizesi okusa kafasından r=4, w=2 ve x=1 toplar."
            },
            {
              en: "When he only [[needs]] a quick tweak, he [[picks]] symbolic mode like chmod +x.",
              tr: "Yalnızca hızlı bir ayar gerektiğinde chmod +x gibi sembolik modu seçer."
            },
            {
              en: "When changing group ownership alone, he [[runs]] chgrp — or chown for both.",
              tr: "Yalnızca grup sahipliğini değiştirirken chgrp — veya ikisi için chown çalıştırır."
            },
            {
              en: "Because he [[stays]] careful, misconfigured permissions never [[break]] his server security.",
              tr: "Dikkatli kaldığı için yanlış yapılandırılmış izinler sunucu güvenliğini asla bozmaz."
            }
          ]
        },
        future: {
          label: "Future (Your Servers)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "When you deploy servers, you [[will set]] strict permissions from day one.",
              tr: "Sunucuları yayınlarken ilk günden itibaren sıkı izinler ayarlayacaksınız."
            },
            {
              en: "You [[will protect]] every API key and SSH key with chmod 600 right away.",
              tr: "Her API anahtarını ve SSH anahtarını hemen chmod 600 ile koruyacaksınız."
            },
            {
              en: "Whenever a script [[refuses]] to run, you [[will check]] if it needs chmod +x.",
              tr: "Bir betik çalışmayı reddettiğinde chmod +x gerekip gerekmediğini kontrol edeceksiniz."
            },
            {
              en: "You [[will decode]] strings like -rwxr-xr-- into 754 in less than two seconds!",
              tr: "-rwxr-xr-- gibi dizeleri iki saniyeden kısa sürede 754 olarak çözeceksiniz!"
            },
            {
              en: "You [[will use]] sudo chown carefully whenever system files need root ownership.",
              tr: "Sistem dosyaları root sahipliği gerektirdiğinde sudo chown'u dikkatle kullanacaksınız."
            },
            {
              en: "Your tight permission habits [[will guard]] your apps against common security attacks!",
              tr: "Sıkı izin alışkanlıklarınız uygulamalarınızı yaygın güvenlik saldırılarına karşı koruyacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Decode -rwxr-xr-- into owner, group, others, and octal.",
        qTr: "-rwxr-xr-- ifadesini sahip, grup, diğerleri ve oktal olarak çözün.",
        a: "Regular file (-); owner rwx (7 = read, write, execute); group r-x (5 = read, execute); others r-- (4 = read only). Octal: 754.",
        aTr: "Normal dosya (-); sahip rwx (7 = oku, yaz, çalıştır); grup r-x (5 = oku, çalıştır); diğerleri r-- (4 = yalnız oku). Oktal: 754."
      },
      {
        q: "What are the classic uses of chmod 755, 644, and 600?",
        qTr: "chmod 755, 644 ve 600'ün klasik kullanımları nelerdir?",
        a: "755 (rwxr-xr-x) for executable scripts; 644 (rw-r--r--) for normal text files; 600 (rw-------) for private keys (owner only).",
        aTr: "755 (rwxr-xr-x) çalıştırılabilir betikler; 644 (rw-r--r--) normal metin dosyaları; 600 (rw-------) özel anahtarlar (yalnızca sahip)."
      },
      {
        q: "In the deploy.sh exercise (owner execute, group read, no others), what is the final octal permission?",
        qTr: "deploy.sh alıştırmasında (sahip çalıştır, grup oku, diğerleri yok) son oktal izin nedir?",
        a: "rwxr----- = 740 (using chmod u+x, g+r, o-rwx).",
        aTr: "rwxr----- = 740 (chmod u+x, g+r, o-rwx kullanılarak)."
      }
    ]
  }
];
