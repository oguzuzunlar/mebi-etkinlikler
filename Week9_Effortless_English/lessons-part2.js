/* Week 9 — Effortless English Studio (Lessons 4–5)
 * Source: CEN105 Week 9 — Operating Systems + Virtualization & Containers (Slides 21–39)
 */

window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "OS Evolution & Families",
    title: "Lesson 4: OS Evolution, UNIX, Windows, Linux & Mobile",
    subtitle: "From 1950s punched cards to UNIX, Windows NT, Linux, Pardus, macOS, iOS & Android",
    slideRange: "Slides 21–26 (Week 9)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome to Lesson Four of Week Nine! Shake out your shoulders, take a deep breath, and step into our time machine! Today we trace how operating systems evolved from giant 1950s room-sized machines all the way to the smartphones and cloud servers running today!",
        tr: "9. Haftanın Dördüncü Dersine hoş geldiniz! Omuzlarınızı gevşetin, derin bir nefes alın ve zaman makinemize binin! Bugün işletim sistemlerinin 1950'lerdeki oda büyüklüğündeki dev makinelerden bugün çalışan akıllı telefonlara ve bulut sunucularına kadar nasıl evrimleştiğini izliyoruz!"
      },
      {
        en: "Zoom through the timeline! In the 1950s, we had batch systems — punched cards, one job at a time! In the 1960s came time-sharing — many users finally shared one machine! In the 1970s came UNIX — portable and written in C! In the 1980s, personal computers exploded with MS-DOS and the Mac, and the GUI arrived! In the 1990s, Windows dominated desktops and Linux appeared in 1991! In 2007 and 2008, iOS and Android launched the mobile era! And from the 2010s to today? Cloud, virtualization, and containers! Remember: today's systems are layers of historical decisions!",
        tr: "Zaman çizelgesinden hızla geçelim! 1950'lerde toplu iş sistemleri vardı — delikli kartlar, aynı anda tek iş! 1960'larda zaman paylaşımı geldi — birçok kullanıcı sonunda tek makineyi paylaştı! 1970'lerde UNIX doğdu — taşınabilir ve C ile yazılmış! 1980'lerde kişisel bilgisayarlar MS-DOS ve Mac ile patladı, GUI geldi! 1990'larda Windows masaüstlerine hâkim oldu ve 1991'de Linux ortaya çıktı! 2007 ve 2008'de iOS ve Android mobil çağı başlattı! Ve 2010'lardan bugüne? Bulut, sanallaştırma ve konteynerler! Unutmayın: bugünün sistemleri tarihsel kararların katmanlarıdır!"
      },
      {
        en: "Let's meet the legendary grandfather: UNIX! Back in 1969, Ken Thompson at Bell Labs started UNIX after the MULTICS project proved too complex. Then in 1973, Thompson and Dennis Ritchie rewrote UNIX in the C programming language! That made UNIX portable — easy to move to brand-new machines!",
        tr: "Efsanevi büyükbabayla tanışalım: UNIX! 1969'da Bell Labs'tan Ken Thompson, MULTICS projesi fazla karmaşık çıkınca UNIX'i başlattı. Sonra 1973'te Thompson ve Dennis Ritchie UNIX'i C programlama dilinde yeniden yazdı! Bu UNIX'i taşınabilir yaptı — yepyeni makinelere taşımak kolaylaştı!"
      },
      {
        en: "From UNIX grew two main branches! First, BSD from Berkeley, which led to FreeBSD, macOS, and iOS! Second, System V from AT&T, which led to Solaris and AIX! And remember the famous UNIX philosophy from Week Four: small tools that do one thing well, joined together by pipes! Now watch this subtle fact: Linux follows the UNIX design — yet it contains NONE of the original UNIX code!",
        tr: "UNIX'ten iki ana dal büyüdü! İlki Berkeley'den BSD; FreeBSD, macOS ve iOS'a uzandı! İkincisi AT&T'den System V; Solaris ve AIX'e uzandı! Ve 4. Haftadan ünlü UNIX felsefesini hatırlayın: tek bir işi iyi yapan ve borularla (pipes) birbirine bağlanan küçük araçlar! Şimdi bu ince gerçeğe dikkat edin: Linux UNIX tasarımını izler — ama orijinal UNIX kodunun HİÇBİRİNİ içermez!"
      },
      {
        en: "Now jump over to DOS and Windows! In 1981, the IBM PC shipped with MS-DOS from Microsoft — single user, command line only! Here was the genius business move: Microsoft kept the right to sell MS-DOS to OTHER computer makers too — and that started Microsoft's dominance! In 1985 came Windows 1.0, a graphical shell running on top of DOS!",
        tr: "Şimdi DOS ve Windows'a geçelim! 1981'de IBM PC, Microsoft'un MS-DOS işletim sistemiyle geldi — tek kullanıcı, yalnızca komut satırı! İşte dahi iş hamlesi: Microsoft, MS-DOS'u DİĞER bilgisayar üreticilerine de satma hakkını elinde tuttu — ve bu Microsoft'un egemenliğini başlattı! 1985'te Windows 1.0 geldi — DOS üzerinde çalışan grafiksel bir kabuk!"
      },
      {
        en: "Then from 1993 onwards came Windows NT — a brand-new, independent kernel with multi-user support and protected memory! And today? Windows 10 from 2015 and Windows 11 from 2021 are ALL NT-based!",
        tr: "Sonra 1993'ten itibaren Windows NT geldi — çok kullanıcılı destek ve korumalı belleğe sahip yepyeni, bağımsız bir çekirdek! Ve bugün? 2015'teki Windows 10 ve 2021'deki Windows 11'in HEPSİ NT tabanlıdır!"
      },
      {
        en: "Next, let's recap Linux! In 1991, Linus Torvalds started the Linux kernel in Helsinki. Combine that Linux kernel with GNU tools from Week Four, and you get a complete free operating system! Distributions package it neatly: Ubuntu, Debian, Fedora, Arch, Kali — and don't forget Pardus! Pardus is Turkey's national Linux distribution, developed by TÜBİTAK and now Debian-based! And because Linux is open source under the GPL, anyone can read, modify, and redistribute the code!",
        tr: "Şimdi Linux'u özetleyelim! 1991'de Linus Torvalds Helsinki'de Linux çekirdeğini başlattı. O Linux çekirdeğini 4. Haftadan GNU araçlarıyla birleştirin, eksiksiz özgür bir işletim sistemi elde edersiniz! Dağıtımlar onu düzenli şekilde paketler: Ubuntu, Debian, Fedora, Arch, Kali — ve Pardus'u unutmayın! Pardus, Türkiye'nin ulusal Linux dağıtımıdır, TÜBİTAK tarafından geliştirilmiştir ve artık Debian tabanlıdır! Ve Linux GPL kapsamında açık kaynak olduğu için herkes kodu okuyabilir, değiştirebilir ve yeniden dağıtabilir!"
      },
      {
        en: "Now compare macOS, iOS, and Android! Apple's macOS is built on Darwin — which combines BSD and Mach with the XNU kernel! It is UNIX-certified and proprietary. iOS is Apple's mobile OS, derived from the same Darwin base — proprietary, running only on Apple devices! Google's Android uses the Linux kernel with its own user-space layers, and its core is open source through AOSP!",
        tr: "Şimdi macOS, iOS ve Android'i karşılaştırın! Apple'ın macOS'i Darwin üzerine kuruludur — BSD ve Mach'ı XNU çekirdeğiyle birleştirir! UNIX sertifikalıdır ve tescillidir (kapalı kaynak). iOS Apple'ın mobil işletim sistemidir, aynı Darwin temelinden türetilmiştir — tescillidir, yalnızca Apple cihazlarında çalışır! Google'ın Android'i kendi kullanıcı alanı katmanlarıyla Linux çekirdeğini kullanır ve çekirdek kısmı AOSP üzerinden açık kaynaktır!"
      },
      {
        en: "Catch this super smart distinction: not every 'Linux' is the same! Android definitely contains the Linux kernel — yet engineers usually do NOT call Android a Linux distribution because its user-space is completely different!",
        tr: "Bu süper akıllı ayrımı yakalayın: her 'Linux' aynı değildir! Android kesinlikle Linux çekirdeğini içerir — ama mühendisler kullanıcı alanı tamamen farklı olduğu için Android'e genellikle bir Linux dağıtımı DEMEZLER!"
      },
      {
        en: "Finally, who uses what today? On desktops and laptops: Windows is the most widely used, macOS is second, and Linux holds a small but growing share — and it is the choice of most developers! On smartphones and tablets: Android and iOS together run almost everything! On servers and the cloud: Linux dominates! On supercomputers: the TOP500 list runs Linux! And remember: market-share figures change every year — so check StatCounter or the TOP500 list for current numbers! Awesome job — let's hit the Vocab Phrases!",
        tr: "Son olarak bugün kim ne kullanıyor? Masaüstü ve dizüstü bilgisayarlarda: Windows en yaygın kullanılanıdır, macOS ikincidir ve Linux küçük ama büyüyen bir paya sahiptir — ve çoğu geliştiricinin tercihidir! Akıllı telefonlarda ve tabletlerde: Android ve iOS birlikte neredeyse her şeyi çalıştırır! Sunucularda ve bulutta: Linux hâkimdir! Süper bilgisayarlarda: TOP500 listesi Linux çalıştırır! Ve unutmayın: pazar payı rakamları her yıl değişir — güncel sayılar için StatCounter veya TOP500 listesini kontrol edin! Harika iş — Kelime Kalıplarına geçelim!"
      }
    ],
    vocab: [
      {
        phrase: "one job at a time",
        simpleEn: "The slow 1950s batch style where a computer finished one punched-card program before starting the next.",
        examples: [
          "In the 1950s, batch systems used punched cards and ran one job at a time.",
          "Time-sharing replaced one job at a time so many users could share one machine."
        ],
        tr: "aynı anda tek bir iş"
      },
      {
        phrase: "layers of historical decisions",
        simpleEn: "Modern software still shows design choices inherited from decades ago, like a family tree.",
        examples: [
          "Today's operating systems are layers of historical decisions built over seventy years.",
          "Seeing those layers of historical decisions explains why macOS and Linux look alike."
        ],
        tr: "tarihsel kararların katmanları"
      },
      {
        phrase: "rewritten in C",
        simpleEn: "Translated from machine-specific assembly code into C so the OS could run on many different computers.",
        examples: [
          "In 1973, UNIX was rewritten in C by Thompson and Ritchie.",
          "Being rewritten in C made UNIX portable across completely new hardware."
        ],
        tr: "C dilinde yeniden yazıldı"
      },
      {
        phrase: "small tools that do one thing well",
        simpleEn: "The classic UNIX philosophy of building focused mini-programs and chaining them together with pipes.",
        examples: [
          "UNIX celebrates small tools that do one thing well, joined by pipes.",
          "Commands like grep and ls follow the idea of small tools that do one thing well."
        ],
        tr: "tek bir işi iyi yapan küçük araçlar"
      },
      {
        phrase: "none of the original UNIX code",
        simpleEn: "An important legal and technical fact: Linux copies UNIX ideas, not AT&T's copyrighted source code.",
        examples: [
          "Linux follows the UNIX design but contains none of the original UNIX code.",
          "Even with none of the original UNIX code, Linux feels familiar to UNIX engineers."
        ],
        tr: "orijinal UNIX kodunun hiçbirini"
      },
      {
        phrase: "kept the right to sell it",
        simpleEn: "Microsoft's famous 1981 business deal allowing it to license MS-DOS to PC makers beyond IBM.",
        examples: [
          "Microsoft shipped MS-DOS on the IBM PC and kept the right to sell it to others.",
          "Because it kept the right to sell it widely, MS-DOS dominated personal computers."
        ],
        tr: "onu satma hakkını elinde tuttu"
      },
      {
        phrase: "independent kernel",
        simpleEn: "Windows NT was built fresh from scratch rather than sitting on top of old MS-DOS.",
        examples: [
          "In 1993, Windows NT introduced a new, independent kernel with protected memory.",
          "Windows 10 and Windows 11 still run on that independent kernel design."
        ],
        tr: "bağımsız çekirdek"
      },
      {
        phrase: "national Linux distribution",
        simpleEn: "Turkey's official Debian-based Linux OS developed by TÜBİTAK for public institutions and users.",
        examples: [
          "Pardus is Turkey's national Linux distribution, developed by TÜBİTAK.",
          "Now Debian-based, this national Linux distribution appears across schools and offices."
        ],
        tr: "ulusal Linux dağıtımı"
      },
      {
        phrase: "user-space layers",
        simpleEn: "The libraries, interfaces, and apps running outside the kernel that define how an OS looks and behaves.",
        examples: [
          "Android combines the Linux kernel with its own custom user-space layers.",
          "Different user-space layers are why Android is usually not called a Linux distro."
        ],
        tr: "kullanıcı alanı katmanları"
      }
    ],
    miniStory: {
      intro: "Travel through OS history with Kaan at the computer museum! Shout out the answers loud and clear!",
      introTr: "Bilgisayar müzesinde Kaan'la işletim sistemi tarihinde yolculuğa çık! Cevapları yüksek sesle ve net söyle!",
      beats: [
        {
          type: "statement",
          en: "Kaan walks into a computer museum and sees punched cards from the 1950s! 'Wait — only one job at a time?!' he laughs.",
          tr: "Kaan bir bilgisayar müzesine girer ve 1950'lerden kalma delikli kartları görür! 'Dur — aynı anda tek bir iş mi?!' diye güler."
        },
        {
          type: "qa",
          q: "In which decade did time-sharing allow many users to share one machine?",
          qTr: "Hangi on yılda zaman paylaşımı birçok kullanıcının tek makineyi paylaşmasını sağladı?",
          a: "The 1960s! After 1950s batch systems and before 1970s UNIX!",
          aTr: "1960'larda! 1950'lerin toplu iş sistemlerinden sonra ve 1970'lerin UNIX'inden önce!"
        },
        {
          type: "statement",
          en: "Next, Kaan stops at a shiny Bell Labs display: '1969: Ken Thompson starts UNIX! 1973: Thompson and Ritchie rewrite it in C!'",
          tr: "Sonra Kaan parlak bir Bell Labs panosunun önünde durur: '1969: Ken Thompson UNIX'i başlatır! 1973: Thompson ve Ritchie onu C ile yeniden yazar!'"
        },
        {
          type: "qa",
          q: "Why was rewriting UNIX in C in 1973 such a huge breakthrough?",
          qTr: "1973'te UNIX'i C ile yeniden yazmak neden bu kadar büyük bir atılımdı?",
          a: "It made UNIX portable to new machines! Instead of being tied to one computer!",
          aTr: "UNIX'i yeni makinelere taşınabilir yaptı! Tek bir bilgisayara bağlı kalmak yerine!"
        },
        {
          type: "statement",
          en: "Kaan traces the UNIX family tree: BSD led to FreeBSD, macOS, and iOS; System V led to Solaris and AIX.",
          tr: "Kaan UNIX aile ağacını izler: BSD; FreeBSD, macOS ve iOS'a uzandı; System V; Solaris ve AIX'e uzandı."
        },
        {
          type: "qa",
          q: "Does Linux contain original UNIX source code from AT&T?",
          qTr: "Linux AT&T'den orijinal UNIX kaynak kodunu içeriyor mu?",
          a: "No! Linux follows the UNIX design, but contains none of the original UNIX code!",
          aTr: "Hayır! Linux UNIX tasarımını izler ama orijinal UNIX kodunun hiçbirini içermez!"
        },
        {
          type: "statement",
          en: "In the Microsoft room, Kaan sees the 1981 IBM PC running MS-DOS and the 1985 Windows 1.0 graphical shell on top of DOS!",
          tr: "Microsoft odasında Kaan MS-DOS çalıştıran 1981 IBM PC'sini ve DOS üzerinde çalışan 1985 Windows 1.0 grafiksel kabuğunu görür!"
        },
        {
          type: "qa",
          q: "Which kernel launched in 1993 and still powers Windows 10 and Windows 11 today?",
          qTr: "1993'te başlatılan ve bugün hâlâ Windows 10 ve Windows 11'e güç veren çekirdek hangisidir?",
          a: "Windows NT! An independent, multi-user kernel with protected memory!",
          aTr: "Windows NT! Korumalı belleğe sahip, bağımsız, çok kullanıcılı bir çekirdek!"
        },
        {
          type: "statement",
          en: "Then Kaan waves at a penguin statue! 'Helsinki, 1991 — Linus Torvalds! Kernel plus GNU tools equals Linux!'",
          tr: "Sonra Kaan bir penguen heykeline el sallar! 'Helsinki, 1991 — Linus Torvalds! Çekirdek artı GNU araçları eşittir Linux!'"
        },
        {
          type: "qa",
          q: "What is Turkey's national Linux distribution, who developed it, and what is it based on?",
          qTr: "Türkiye'nin ulusal Linux dağıtımı nedir, onu kim geliştirdi ve hangi tabana dayanır?",
          a: "Pardus! Developed by TÜBİTAK and now Debian-based!",
          aTr: "Pardus! TÜBİTAK tarafından geliştirilmiştir ve artık Debian tabanlıdır!"
        },
        {
          type: "statement",
          en: "Kaan pulls out his phone and checks a friend's iPhone! Both Darwin (macOS/iOS) and AOSP (Android) sit right beside him.",
          tr: "Kaan telefonunu çıkarır ve bir arkadaşının iPhone'una bakar! Hem Darwin (macOS/iOS) hem AOSP (Android) tam yanında duruyor."
        },
        {
          type: "qa",
          q: "Which mobile OS is proprietary and built on Darwin, and which uses the Linux kernel?",
          qTr: "Hangi mobil işletim sistemi tescillidir ve Darwin üzerine kuruludur, hangisi Linux çekirdeğini kullanır?",
          a: "iOS is proprietary on Darwin (BSD + Mach, XNU kernel)! Android uses the Linux kernel with its own user-space!",
          aTr: "iOS Darwin üzerinde tescillidir (BSD + Mach, XNU çekirdeği)! Android kendi kullanıcı alanıyla Linux çekirdeğini kullanır!"
        },
        {
          type: "statement",
          en: "At the gift shop, Kaan checks the world map: Windows leads desktops, Android and iOS share phones, and Linux dominates servers and TOP500 supercomputers!",
          tr: "Hediyelik eşya dükkânında Kaan dünya haritasına bakar: masaüstlerinde Windows önde, telefonları Android ve iOS paylaşıyor, sunuculara ve TOP500 süper bilgisayarlarına Linux hâkim!"
        },
        {
          type: "qa",
          q: "Where should you check for current OS market-share numbers since they change every year?",
          qTr: "Her yıl değiştikleri için güncel işletim sistemi pazar payı rakamlarına nereden bakmalısınız?",
          a: "StatCounter or the TOP500 list!",
          aTr: "StatCounter veya TOP500 listesine!"
        },
        {
          type: "statement",
          en: "Kaan walks out smiling — the whole OS family tree finally makes complete sense!",
          tr: "Kaan gülümseyerek dışarı çıkar — tüm işletim sistemi aile ağacı sonunda tamamen mantıklı geliyor!"
        }
      ]
    },
    pov: {
      intro: "Hear Kaan's OS family-tree story in Past, Present, and Future. Lock in the smooth verb rhythm!",
      introTr: "Kaan'ın işletim sistemi aile ağacı hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle. Akıcı fiil ritmini yakala!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In 1969, Ken Thompson [[started]] UNIX, and in 1973 he and Ritchie [[rewrote]] it in C.",
              tr: "1969'da Ken Thompson UNIX'i başlattı ve 1973'te o ve Ritchie onu C ile yeniden yazdı."
            },
            {
              en: "In 1981, Microsoft [[shipped]] MS-DOS on the IBM PC and [[kept]] the right to sell it.",
              tr: "1981'de Microsoft IBM PC'de MS-DOS'u sundu ve onu satma hakkını elinde tuttu."
            },
            {
              en: "In 1991, Linus Torvalds [[wrote]] the Linux kernel in Helsinki under an open-source license.",
              tr: "1991'de Linus Torvalds Helsinki'de açık kaynaklı bir lisans altında Linux çekirdeğini yazdı."
            },
            {
              en: "In 1993, Microsoft [[released]] Windows NT with a new independent kernel.",
              tr: "1993'te Microsoft yeni bağımsız bir çekirdeğe sahip Windows NT'yi yayımladı."
            },
            {
              en: "In 2007 and 2008, Apple and Google [[launched]] iOS and Android for the mobile era.",
              tr: "2007 ve 2008'de Apple ve Google mobil çağ için iOS ve Android'i piyasaya sürdü."
            },
            {
              en: "TÜBİTAK [[developed]] Pardus, which later [[became]] a Debian-based distribution.",
              tr: "TÜBİTAK daha sonra Debian tabanlı bir dağıtıma dönüşen Pardus'u geliştirdi."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Today, modern operating systems still [[follow]] the portable ideas that UNIX [[pioneered]] in C.",
              tr: "Bugün modern işletim sistemleri hâlâ UNIX'in C ile öncülük ettiği taşınabilir fikirleri izler."
            },
            {
              en: "Windows [[dominates]] desktops and laptops using the NT kernel design.",
              tr: "Windows, NT çekirdek tasarımını kullanarak masaüstü ve dizüstü bilgisayarlara hâkim olur."
            },
            {
              en: "Developers often [[choose]] Linux distributions like Ubuntu, Debian, Fedora, Arch, or Pardus.",
              tr: "Geliştiriciler sık sık Ubuntu, Debian, Fedora, Arch veya Pardus gibi Linux dağıtımlarını seçer."
            },
            {
              en: "Apple [[builds]] macOS and iOS on Darwin, which [[combines]] BSD and Mach.",
              tr: "Apple, macOS ve iOS'i BSD ve Mach'ı birleştiren Darwin üzerine kurar."
            },
            {
              en: "Google [[runs]] Android on the Linux kernel with its own custom user-space layers.",
              tr: "Google, Android'i kendi özel kullanıcı alanı katmanlarıyla Linux çekirdeği üzerinde çalıştırır."
            },
            {
              en: "Linux [[powers]] cloud servers and every supercomputer on the TOP500 list.",
              tr: "Linux bulut sunucularına ve TOP500 listesindeki her süper bilgisayara güç verir."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In the coming years, operating systems [[will keep]] building layers on top of UNIX ideas.",
              tr: "Gelecek yıllarda işletim sistemleri UNIX fikirlerinin üzerine katmanlar inşa etmeye devam edecek."
            },
            {
              en: "Market shares [[will change]] every year, so Kaan [[will check]] StatCounter for fresh data.",
              tr: "Pazar payları her yıl değişecek, bu yüzden Kaan güncel veriler için StatCounter'ı kontrol edecek."
            },
            {
              en: "Windows [[will continue]] running NT-based releases on millions of personal computers.",
              tr: "Windows milyonlarca kişisel bilgisayarda NT tabanlı sürümler çalıştırmaya devam edecek."
            },
            {
              en: "Engineers [[will still rely]] on open-source Linux tools across servers and cloud platforms.",
              tr: "Mühendisler sunucularda ve bulut platformlarında hâlâ açık kaynaklı Linux araçlarına güvenecek."
            },
            {
              en: "Android and iOS [[will dominate]] mobile devices while running very different user spaces.",
              tr: "Android ve iOS çok farklı kullanıcı alanları çalıştırırken mobil cihazlara hâkim olacak."
            },
            {
              en: "Kaan [[will remember]] the whole OS family tree clearly on every exam.",
              tr: "Kaan her sınavda tüm işletim sistemi aile ağacını net bir şekilde hatırlayacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "How do the two main UNIX branches (BSD and System V) differ from Linux?",
        qTr: "UNIX'in iki ana dalı (BSD ve System V) Linux'tan nasıl ayrılır?",
        a: "BSD (Berkeley) led to FreeBSD, macOS, and iOS; System V (AT&T) led to Solaris and AIX. Both descend from original UNIX. Linux follows the UNIX design and philosophy (small tools joined by pipes), but contains NONE of the original UNIX code.",
        aTr: "BSD (Berkeley) FreeBSD, macOS ve iOS'a; System V (AT&T) Solaris ve AIX'e uzandı. İkisi de orijinal UNIX'in soyundandır. Linux UNIX tasarımını ve felsefesini (borularla birleşen küçük araçlar) izler ama orijinal UNIX kodunun HİÇBİRİNİ içermez."
      },
      {
        q: "What is Pardus, and what is the difference between macOS/iOS and Android underneath?",
        qTr: "Pardus nedir ve arka planda macOS/iOS ile Android arasındaki fark nedir?",
        a: "Pardus is Turkey's national Linux distribution, developed by TÜBİTAK and now Debian-based. macOS and iOS are proprietary Apple OSes built on Darwin (BSD + Mach, XNU kernel); macOS is UNIX-certified. Android (Google) uses the Linux kernel with its own user-space layers (core open source in AOSP) and is usually not called a Linux distribution.",
        aTr: "Pardus, TÜBİTAK tarafından geliştirilen ve artık Debian tabanlı olan Türkiye'nin ulusal Linux dağıtımıdır. macOS ve iOS Darwin (BSD + Mach, XNU çekirdeği) üzerine kurulu tescilli Apple işletim sistemleridir; macOS UNIX sertifikalıdır. Android (Google) kendi kullanıcı alanı katmanlarıyla Linux çekirdeğini kullanır (çekirdek kısım AOSP'de açık kaynaktır) ve genellikle bir Linux dağıtımı olarak adlandırılmaz."
      },
      {
        q: "According to the slides, which OS leads each platform: desktop/laptop, smartphones/tablets, servers/cloud, and supercomputers?",
        qTr: "Slaytlara göre her platformda hangi işletim sistemi öndedir: masaüstü/dizüstü, akıllı telefon/tablet, sunucu/bulut ve süper bilgisayarlar?",
        a: "Desktop/laptop: Windows is most widely used, macOS second, Linux small but growing (choice of most developers). Smartphones/tablets: Android and iOS together almost everything. Servers/cloud: Linux dominates. Supercomputers: the TOP500 list runs Linux.",
        aTr: "Masaüstü/dizüstü: Windows en yaygın, macOS ikinci, Linux küçük ama büyüyen (çoğu geliştiricinin tercihi). Akıllı telefon/tablet: Android ve iOS birlikte neredeyse tamamı. Sunucu/bulut: Linux hâkim. Süper bilgisayarlar: TOP500 listesi Linux çalıştırır."
      }
    ]
  },
  {
    id: 5,
    shortTitle: "Virtualization & Docker",
    title: "Lesson 5: Virtualization, Containers, Docker & the Cloud",
    subtitle: "Hypervisors, VMs vs containers, Docker key ideas, namespaces/cgroups & cloud workloads",
    slideRange: "Slides 27–39 (Week 9)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Woohoo! Welcome to Lesson Five — the grand finale of Week Nine: Virtualization, Containers, Docker, and the Cloud! Take one more energizing breath and get ready, because this is how modern data centers actually run the internet!",
        tr: "Yaşasın! Beşinci Derse — 9. Haftanın büyük finaline hoş geldiniz: Sanallaştırma, Konteynerler, Docker ve Bulut! Bir enerji dolu nefes daha alın ve hazır olun, çünkü modern veri merkezleri interneti gerçekte böyle çalıştırıyor!"
      },
      {
        en: "Look at the big problem! The old approach was: ONE application equals ONE physical server! Those servers sat mostly idle — terrible low utilization — and wasted tons of money on hardware, power, cooling, and physical space! Plus, software conflicts drove engineers crazy: App A needs Python 3.8 while App B needs Python 3.12! And the most painful sentence in software engineering? 'It works on my machine!' — different OS version, different libraries, different configuration! What we REALLY want is isolation, efficiency, and reproducibility!",
        tr: "Büyük soruna bakın! Eski yaklaşım şuydu: BİR uygulama eşittir BİR fiziksel sunucu! O sunucular çoğunlukla boş yatıyordu — berbat düşük kullanım oranı — ve donanım, elektrik, soğutma ve fiziksel alan konusunda tonlarca para israf ediyordu! Üstelik yazılım çakışmaları mühendisleri çıldırtıyordu: Uygulama A Python 3.8 isterken Uygulama B Python 3.12 istiyordu! Ve yazılım mühendisliğindeki en acı verici cümle? 'Benim makinemde çalışıyor!' — farklı işletim sistemi sürümü, farklı kütüphaneler, farklı yapılandırma! GERÇEKTEN istediğimiz şey izolasyon, verimlilik ve tekrarlanabilirliktir!"
      },
      {
        en: "Enter Virtualization! Software creates a Virtual Machine — a VM — which is a complete simulated computer with its own virtual CPU, virtual memory, and virtual disk! Each VM runs its own guest OS: you can run Windows on a Mac, or several different Linux versions side by side! A special layer called the hypervisor hands out the real hardware. And isolation is STRONG: a crash or hack inside one VM does NOT reach the others!",
        tr: "Sanallaştırma sahneye çıkar! Yazılım bir Sanal Makine (VM) oluşturur — kendi sanal CPU'suna, sanal belleğine ve sanal diskine sahip eksiksiz simüle edilmiş bir bilgisayar! Her VM kendi misafir işletim sistemini (guest OS) çalıştırır: bir Mac'te Windows veya birkaç farklı Linux sürümünü yan yana çalıştırabilirsiniz! Hipervizör (hypervisor) adı verilen özel bir katman gerçek donanımı dağıtır. Ve izolasyon GÜÇLÜDÜR: bir VM içindeki çökme veya saldırı diğerlerine ULAŞMAZ!"
      },
      {
        en: "Learn the TWO types of hypervisors! Type 1 runs directly on bare metal — this is what cloud data centers use: KVM, VMware ESXi, and Hyper-V! Type 2 runs as an ordinary program on your laptop: VirtualBox and VMware Workstation! And remember: when you rent a cloud server like AWS EC2 or an Azure VM, you are literally renting a virtual machine!",
        tr: "Hipervizörlerin İKİ türünü öğrenin! Tip 1 doğrudan çıplak donanım (bare metal) üzerinde çalışır — bulut veri merkezlerinin kullandığı budur: KVM, VMware ESXi ve Hyper-V! Tip 2 dizüstü bilgisayarınızda sıradan bir program gibi çalışır: VirtualBox ve VMware Workstation! Ve unutmayın: AWS EC2 veya Azure VM gibi bir bulut sunucusu kiraladığınızda kelimenin tam anlamıyla bir sanal makine kiralarsınız!"
      },
      {
        en: "Now compare VMs and Containers! Here is the golden architecture sentence: VMs virtualize the HARDWARE — each VM carries its own full guest OS. Containers virtualize the OPERATING SYSTEM — ALL containers share ONE host OS kernel! Look at the container stack: Hardware, Host OS (one shared kernel), Container engine like Docker, and then lightweight apps plus their libraries!",
        tr: "Şimdi VM'leri ve Konteynerleri karşılaştırın! İşte altın mimari cümlesi: VM'ler DONANIMI sanallaştırır — her VM kendi tam misafir işletim sistemini taşır. Konteynerler İŞLETİM SİSTEMİNİ sanallaştırır — TÜM konteynerler TEK bir ana makine (host) işletim sistemi çekirdeğini paylaşır! Konteyner yığınına bakın: Donanım, Ana İşletim Sistemi (tek paylaşılan çekirdek), Docker gibi konteyner motoru ve ardından hafif uygulamalar ile kütüphaneleri!"
      },
      {
        en: "Check the side-by-side comparison table! Operating system: VM has its own guest OS; Container shares the host kernel. Typical size: VM is gigabytes; Container is megabytes! Start-up time: VM takes minutes; Container takes seconds! Isolation: VM is stronger; Container is weaker. Density per server: dozens of VMs vs hundreds of containers! Best for: VMs shine for mixed OSes and strong isolation; Containers shine for many identical apps! Neither 'wins' — clouds often run containers INSIDE VMs to get BOTH benefits!",
        tr: "Yan yana karşılaştırma tablosuna bakın! İşletim sistemi: VM'nin kendi misafir işletim sistemi vardır; Konteyner ana çekirdeği paylaşır. Tipik boyut: VM gigabaytlar; Konteyner megabaytlar! Başlatma süresi: VM dakikalar; Konteyner saniyeler! İzolasyon: VM daha güçlü; Konteyner daha zayıf. Sunucu başına yoğunluk: düzinelerce VM'ye karşılık yüzlerce konteyner! En iyi kullanım: VM'ler karma işletim sistemleri ve güçlü izolasyon için parlar; Konteynerler çok sayıda özdeş uygulama için parlar! İkisinden biri 'kazanmaz' — bulutlar HER İKİ avantajı almak için sıkça VM'lerin İÇİNDE konteyner çalıştırır!"
      },
      {
        en: "So what IS a container underneath? A lightweight, isolated environment that packages an application with its libraries and configuration! Linux kernel features give it isolation (namespaces) and CPU/memory limits (cgroups) — and from the host's point of view, a running container is JUST ordinary process(es) with extra isolation and limits! It starts in seconds, uses megabytes, and solves 'it works on my machine' because the environment travels with the app!",
        tr: "Peki bir konteyner arka planda NEDİR? Bir uygulamayı kütüphaneleri ve yapılandırmasıyla birlikte paketleyen hafif, izole bir ortam! Linux çekirdek özellikleri ona izolasyon (namespaces) ve CPU/bellek sınırları (cgroups) sağlar — ve ana makinenin bakış açısından çalışan bir konteyner sadece ekstra izolasyon ve sınırlara sahip sıradan süreç(ler)dir! Saniyeler içinde başlar, megabaytlar kullanır ve ortam uygulamayla birlikte taşındığı için 'benim makinemde çalışıyor' sorununu çözer!"
      },
      {
        en: "Now nail the FOUR Docker key ideas! Image: a read-only template with the app and everything it needs. Container: a running instance of an image. Dockerfile: a text recipe that builds an image. Registry: a store for images, like Docker Hub! Love these two analogies: Image equals class, Container equals object! Or: Image equals recipe, Container equals the dish cooked from it!",
        tr: "Şimdi DÖRT Docker temel fikrini kavrayın! Image (İmaj): uygulama ve ihtiyaç duyduğu her şeyi içeren salt okunur bir şablon. Container (Konteyner): bir imajın çalışan bir örneği. Dockerfile: bir imajı oluşturan metin tarif. Registry (Kayıt Defteri): Docker Hub gibi imaj deposu! Şu iki benzetmeye bayılacaksınız: İmaj eşittir sınıf (class), Konteyner eşittir nesne (object)! Ya da: İmaj eşittir yemek tarifi, Konteyner eşittir o tariften pişirilen yemek!"
      },
      {
        en: "Now step back and see the cloud abstraction ladder! Hardware → VM → Container! Every single step hides more of the machine — more abstraction, less management, echoing Week One! And let's ace all FOUR answers to the VM or Container Class Activity! One: old Windows-only app on a Linux laptop? VM — a different guest OS is needed! Two: 50 identical copies of a small web service? Containers — small, fast to start, high density! Three: code submitted by unknown users needing strongest isolation? VM — separate kernels give stronger isolation (and clouds add extra sandboxing around containers too)! Four: identical behavior on dev, test, and production? Container — the image carries the exact same libraries and config everywhere!",
        tr: "Şimdi bir adım geri çekilin ve bulut soyutlama merdivenini görün! Donanım → VM → Konteyner! Her adım makinenin daha fazlasını gizler — daha fazla soyutlama, daha az yönetim; tıpkı 1. Haftadaki gibi! Ve VM mi Konteyner mi Sınıf Etkinliğinin DÖRT cevabını da tam isabet verelim! Bir: Linux dizüstü bilgisayarda eski yalnızca Windows'ta çalışan bir uygulama? VM — farklı bir misafir işletim sistemi gerekir! İki: küçük bir web hizmetinin 50 özdeş kopyası? Konteynerler — küçük, hızlı başlayan, yüksek yoğunluklu! Üç: en güçlü izolasyona ihtiyaç duyan bilinmeyen kullanıcı kodları? VM — ayrı çekirdekler daha güçlü izolasyon sağlar (bulutlar bu yüzden konteynerlerin etrafına ekstra yalıtım da ekler)! Dört: geliştirme, test ve üretimde özdeş davranış? Konteyner — imaj aynı kütüphaneleri ve yapılandırmayı her yere taşır!"
      },
      {
        en: "And look ahead to our study resources and Week Ten! Dive deeper with Brookshear Chapter 3, Çölkesen Bölüm 5, The Linux Command Line by W. Shotts, Docker docs 'Get Started', and IBM Technology explainers. Next week is Computer Networks and Internet Architecture: OSI model, IP, TCP/UDP, DNS, HTTP/HTTPS, and REST APIs (Brookshear Ch. 4; Çölkesen Bölüm 7)! Congratulations on mastering Week Nine — now let's rock the Vocab Phrases!",
        tr: "Ve çalışma kaynaklarımızla 10. Haftaya bakalım! Brookshear Bölüm 3, Çölkesen Bölüm 5, W. Shotts'tan The Linux Command Line, Docker belgeleri 'Get Started' ve IBM Technology videolarıyla derinleşebilirsiniz. Önümüzdeki hafta Bilgisayar Ağları ve İnternet Mimarisi: OSI modeli, IP, TCP/UDP, DNS, HTTP/HTTPS ve REST API'ler (Brookshear Bölüm 4; Çölkesen Bölüm 7)! 9. Haftaya hâkim olduğunuz için tebrikler — şimdi Kelime Kalıplarını coşturalım!"
      }
    ],
    vocab: [
      {
        phrase: "sat mostly idle",
        simpleEn: "Physical servers used to waste most of their CPU capacity doing nothing while running just one app.",
        examples: [
          "Under the old one-app-per-server model, expensive machines sat mostly idle.",
          "Virtualization fixed machines that sat mostly idle by sharing hardware across many VMs."
        ],
        tr: "çoğunlukla boşta durdu"
      },
      {
        phrase: "works on my machine",
        simpleEn: "The classic deployment headache caused by different OS versions, libraries, or settings across computers.",
        examples: [
          "Containers end the 'it works on my machine' excuse by shipping the whole environment.",
          "With Docker images, 'works on my machine' quickly turns into 'works everywhere.'"
        ],
        tr: "benim makinemde çalışıyor"
      },
      {
        phrase: "on bare metal",
        simpleEn: "Running a Type 1 hypervisor directly on the real physical server hardware with no host OS underneath.",
        examples: [
          "Cloud providers run Type 1 hypervisors like KVM and ESXi directly on bare metal.",
          "Running on bare metal gives faster performance than a Type 2 desktop hypervisor."
        ],
        tr: "doğrudan çıplak donanım üzerinde"
      },
      {
        phrase: "own guest OS",
        simpleEn: "A complete independent operating system installed inside each virtual machine.",
        examples: [
          "Every virtual machine carries its own guest OS, which takes gigabytes of space.",
          "Because a VM runs its own guest OS, you can run Windows right inside a Linux host."
        ],
        tr: "kendi misafir işletim sistemi"
      },
      {
        phrase: "share one kernel",
        simpleEn: "Containers do not boot separate OS kernels; they all run on top of the single host OS kernel.",
        examples: [
          "Containers stay tiny and start in seconds because they all share one kernel.",
          "Because containers share one kernel, you cannot run a Windows kernel directly on Linux."
        ],
        tr: "tek bir çekirdeği paylaşmak"
      },
      {
        phrase: "read-only template",
        simpleEn: "A locked blueprint (a Docker image) containing your app, libraries, and config ready to launch.",
        examples: [
          "A Docker image is a read-only template used to launch identical containers.",
          "You never edit a running image directly; you rebuild the read-only template from a Dockerfile."
        ],
        tr: "salt okunur şablon"
      },
      {
        phrase: "running instance",
        simpleEn: "A live, active Docker container created from a read-only image — just like an object from a class.",
        examples: [
          "A container is simply a running instance of a Docker image.",
          "You can spin up fifty identical running instances from one tiny web service image."
        ],
        tr: "çalışan örnek"
      },
      {
        phrase: "ordinary process",
        simpleEn: "How the host Linux OS actually sees a running container — just normal process(es) with namespaces and cgroups.",
        examples: [
          "From the host's point of view, a container is just an ordinary process with extra isolation.",
          "Kernel namespaces isolate that ordinary process while cgroups limit its CPU and memory."
        ],
        tr: "sıradan süreç"
      },
      {
        phrase: "more abstraction, less management",
        simpleEn: "The core trend across hardware → VM → container: hide more low-level details so teams ship faster.",
        examples: [
          "Moving from hardware to VMs to containers delivers more abstraction, less management.",
          "Just like Week One taught us, modern cloud stacks chase more abstraction, less management."
        ],
        tr: "daha fazla soyutlama, daha az yönetim"
      }
    ],
    miniStory: {
      intro: "Help Defne deploy her apps to the cloud! Shout out whether she needs a VM or a Container — and crush every Docker question!",
      introTr: "Defne'nin uygulamalarını buluta dağıtmasına yardım et! VM mi yoksa Konteyner mi gerektiğini yüksek sesle söyle — ve her Docker sorusunu fethet!",
      beats: [
        {
          type: "statement",
          en: "Defne joins a startup where every single app gets its own physical server! The servers sit mostly idle, burning cash on power and cooling.",
          tr: "Defne her tek uygulamanın kendi fiziksel sunucusunu aldığı bir girişime katılır! Sunucular çoğunlukla boşta durur, elektrik ve soğutmaya para yakar."
        },
        {
          type: "qa",
          q: "Besides wasted servers, what happens when App A needs Python 3.8 and App B needs Python 3.12?",
          qTr: "İsraf edilen sunucuların yanında, Uygulama A Python 3.8 ve Uygulama B Python 3.12 istediğinde ne olur?",
          a: "Software conflicts! Plus 'it works on my machine!' when OS versions and libraries differ!",
          aTr: "Yazılım çakışmaları! Artı işletim sistemi sürümleri ve kütüphaneler farklı olduğunda 'benim makinemde çalışıyor!'"
        },
        {
          type: "statement",
          en: "Defne discovers Virtual Machines! She installs VirtualBox (a Type 2 hypervisor) on her laptop while the cloud uses KVM and VMware ESXi on bare metal.",
          tr: "Defne Sanal Makineleri keşfeder! Dizüstü bilgisayarına VirtualBox (Tip 2 hipervizör) kurarken bulut çıplak donanım üzerinde KVM ve VMware ESXi kullanır."
        },
        {
          type: "qa",
          q: "Are KVM, VMware ESXi, and Hyper-V Type 1 or Type 2 hypervisors?",
          qTr: "KVM, VMware ESXi ve Hyper-V Tip 1 mi yoksa Tip 2 hipervizörler midir?",
          a: "Type 1! They run directly on bare metal in cloud data centers!",
          aTr: "Tip 1! Bulut veri merkezlerinde doğrudan çıplak donanım üzerinde çalışırlar!"
        },
        {
          type: "statement",
          en: "First task! Defne must run one old Windows-only accounting app on her Linux laptop! Easy choice!",
          tr: "İlk görev! Defne Linux dizüstü bilgisayarında eski, yalnızca Windows'ta çalışan bir muhasebe uygulamasını çalıştırmak zorunda! Kolay seçim!"
        },
        {
          type: "qa",
          q: "Should Defne pick a VM or a container to run a Windows-only app on Linux?",
          qTr: "Defne Linux üzerinde yalnızca Windows'ta çalışan bir uygulama için VM mi yoksa konteyner mi seçmeli?",
          a: "A VM! A different guest OS is needed, because containers share the Linux host kernel!",
          aTr: "Bir VM! Farklı bir misafir işletim sistemi gerekir, çünkü konteynerler Linux ana çekirdeğini paylaşır!"
        },
        {
          type: "statement",
          en: "Second task! Defne needs to launch fifty identical copies of a small web service in seconds — without wasting gigabytes of RAM!",
          tr: "İkinci görev! Defne gigabaytlarca RAM harcamadan küçük bir web hizmetinin elli özdeş kopyasını saniyeler içinde başlatmak zorunda!"
        },
        {
          type: "qa",
          q: "VMs or containers for fifty identical web services?",
          qTr: "Elli özdeş web hizmeti için VM'ler mi yoksa konteynerler mi?",
          a: "Containers! Megabytes in size, start in seconds, and hundreds fit on one server!",
          aTr: "Konteynerler! Megabaytlar boyutunda, saniyeler içinde başlar ve bir sunucuya yüzlercesi sığar!"
        },
        {
          type: "statement",
          en: "Defne writes a Dockerfile, builds a read-only image, pushes it to Docker Hub, and launches containers from it!",
          tr: "Defne bir Dockerfile yazar, salt okunur bir imaj oluşturur, onu Docker Hub'a gönderir ve ondan konteynerler başlatır!"
        },
        {
          type: "qa",
          q: "In the classic object-oriented analogy, if a Docker image is a class, what is a container?",
          qTr: "Klasik nesne yönelimli benzetmede Docker imajı bir sınıf (class) ise konteyner nedir?",
          a: "An object! A running instance of the image — just like a cooked dish from a recipe!",
          aTr: "Bir nesne (object)! İmajın çalışan bir örneği — tıpkı bir tariften pişirilen yemek gibi!"
        },
        {
          type: "statement",
          en: "A curious teammate peeks at the Linux host and gasps: 'Hey, Defne! From here, your container looks like an ordinary process!'",
          tr: "Meraklı bir takım arkadaşı Linux ana makinesine bakar ve şaşırır: 'Hey Defne! Buradan bakınca konteynerin sıradan bir süreç gibi görünüyor!'"
        },
        {
          type: "qa",
          q: "Which two Linux kernel features give containers isolation and CPU/memory limits?",
          qTr: "Konteynerlere izolasyon ve CPU/bellek sınırları veren iki Linux çekirdek özelliği nedir?",
          a: "Namespaces for isolation and cgroups for CPU and memory limits!",
          aTr: "İzolasyon için namespaces ve CPU ile bellek sınırları için cgroups!"
        },
        {
          type: "statement",
          en: "Third task! Defne must run untrusted code submitted by unknown users — she needs the STRONGEST possible isolation!",
          tr: "Üçüncü görev! Defne bilinmeyen kullanıcıların gönderdiği güvenilmeyen kodu çalıştırmak zorunda — mümkün olan EN GÜÇLÜ izolasyona ihtiyacı var!"
        },
        {
          type: "qa",
          q: "Why do cloud providers pick VMs — or containers inside VMs — for unknown user code?",
          qTr: "Bulut sağlayıcıları bilinmeyen kullanıcı kodu için neden VM'leri veya VM içindeki konteynerleri seçer?",
          a: "Separate kernels give stronger isolation! So clouds often run containers inside VMs for both benefits!",
          aTr: "Ayrı çekirdekler daha güçlü izolasyon verir! Bu yüzden bulutlar her iki avantaj için sıkça VM'lerin içinde konteyner çalıştırır!"
        },
        {
          type: "statement",
          en: "Defne deploys with total confidence — dev, test, and production match identically! 'Works everywhere!' she cheers!",
          tr: "Defne tam bir güvenle dağıtım yapar — geliştirme, test ve üretim birebir aynı! 'Her yerde çalışıyor!' diye sevinçle bağırır!"
        }
      ]
    },
    pov: {
      intro: "Hear Defne's virtualization and Docker deployment story in Past, Present, and Future!",
      introTr: "Defne'nin sanallaştırma ve Docker dağıtım hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last month, Defne's startup [[ran]] one app per server, and the machines [[sat]] mostly idle.",
              tr: "Geçen ay Defne'nin girişimi sunucu başına bir uygulama çalıştırdı ve makineler çoğunlukla boşta durdu."
            },
            {
              en: "Different Python versions [[caused]] constant conflicts and 'works on my machine' headaches.",
              tr: "Farklı Python sürümleri sürekli çakışmalara ve 'benim makinemde çalışıyor' baş ağrılarına yol açtı."
            },
            {
              en: "First, Defne [[used]] a hypervisor to launch a VM with its own Windows guest OS.",
              tr: "Önce Defne kendi Windows misafir işletim sistemine sahip bir VM başlatmak için bir hipervizör kullandı."
            },
            {
              en: "Next, she [[wrote]] a Dockerfile and [[built]] a read-only Docker image.",
              tr: "Sonra bir Dockerfile yazdı ve salt okunur bir Docker imajı oluşturdu."
            },
            {
              en: "Docker [[started]] fifty identical containers in seconds, sharing one Linux kernel.",
              tr: "Docker tek bir Linux çekirdeğini paylaşarak saniyeler içinde elli özdeş konteyner başlattı."
            },
            {
              en: "Her app [[behaved]] identically across dev, test, and production servers.",
              tr: "Uygulaması geliştirme, test ve üretim sunucularında birebir aynı davrandı."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Today, Defne's team never [[runs]] one lonely app on a huge idle physical server.",
              tr: "Bugün Defne'nin ekibi büyük, boşta duran fiziksel bir sunucuda asla yalnız bir uygulama çalıştırmaz."
            },
            {
              en: "Each Dockerfile [[packs]] the exact Python version, libraries, and configuration cleanly.",
              tr: "Her Dockerfile tam Python sürümünü, kütüphaneleri ve yapılandırmayı temizce paketler."
            },
            {
              en: "When they [[need]] a different OS or strong isolation, they [[launch]] a full VM.",
              tr: "Farklı bir işletim sistemine veya güçlü izolasyona ihtiyaç duyduklarında tam bir VM başlatırlar."
            },
            {
              en: "When they [[need]] fast, dense replicas, Docker [[runs]] containers on a shared kernel.",
              tr: "Hızlı ve yoğun kopyalara ihtiyaç duyduklarında Docker paylaşılan çekirdek üzerinde konteynerler çalıştırır."
            },
            {
              en: "Linux namespaces and cgroups [[keep]] every container isolated and within limits.",
              tr: "Linux namespaces ve cgroups her konteyneri izole ve sınırlar içinde tutar."
            },
            {
              en: "Their cloud stack [[combines]] both VMs and containers for maximum safety and speed.",
              tr: "Bulut yığınları maksimum güvenlik ve hız için hem VM'leri hem konteynerleri birleştirir."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next quarter, Defne [[will move]] even more cloud services into lightweight containers.",
              tr: "Gelecek çeyrekte Defne daha da fazla bulut hizmetini hafif konteynerlere taşıyacak."
            },
            {
              en: "Her team [[will push]] every updated image straight to a container registry like Docker Hub.",
              tr: "Ekibi her güncellenmiş imajı doğrudan Docker Hub gibi bir konteyner kayıt defterine gönderecek."
            },
            {
              en: "Whenever unknown users submit code, the platform [[will isolate]] it inside a VM.",
              tr: "Bilinmeyen kullanıcılar ne zaman kod gönderse platform onu bir VM içinde izole edecek."
            },
            {
              en: "Developers [[will never argue]] over 'it works on my machine' during deployments again.",
              tr: "Geliştiriciler dağıtımlar sırasında bir daha asla 'benim makinemde çalışıyor' diye tartışmayacak."
            },
            {
              en: "Each abstraction layer [[will hide]] more hardware and [[will reduce]] daily management.",
              tr: "Her soyutlama katmanı daha fazla donanım gizleyecek ve günlük yönetimi azaltacak."
            },
            {
              en: "Next week, Defne [[will connect]] all these machines using Computer Networks and REST APIs.",
              tr: "Gelecek hafta Defne tüm bu makineleri Bilgisayar Ağları ve REST API'ler kullanarak birbirine bağlayacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the core architectural difference between a VM and a container — and give Type 1 vs Type 2 hypervisor examples.",
        qTr: "Bir VM ile bir konteyner arasındaki temel mimari fark nedir ve Tip 1 ile Tip 2 hipervizör örnekleri verin.",
        a: "VMs virtualize the hardware (each VM has its own guest OS; GBs, minutes, stronger isolation, dozens per server). Containers virtualize the OS (all share the host kernel; MBs, seconds, weaker isolation, hundreds per server). Type 1 (bare metal): KVM, VMware ESXi, Hyper-V. Type 2 (desktop app): VirtualBox, VMware Workstation.",
        aTr: "VM'ler donanımı sanallaştırır (her VM'nin kendi misafir işletim sistemi vardır; GB'lar, dakikalar, daha güçlü izolasyon, sunucu başına düzinelerce). Konteynerler işletim sistemini sanallaştırır (hepsi ana çekirdeği paylaşır; MB'lar, saniyeler, daha zayıf izolasyon, sunucu başına yüzlerce). Tip 1 (çıplak donanım): KVM, VMware ESXi, Hyper-V. Tip 2 (masaüstü uygulaması): VirtualBox, VMware Workstation."
      },
      {
        q: "Define the four Docker key ideas: Image, Container, Dockerfile, and Registry.",
        qTr: "Dört Docker temel fikrini tanımlayın: Image, Container, Dockerfile ve Registry.",
        a: "Image: read-only template with the app and everything it needs (like a class or recipe). Container: running instance of an image (like an object or cooked dish). Dockerfile: text recipe that builds an image. Registry: a store for images (such as Docker Hub).",
        aTr: "Image (İmaj): uygulama ve gereken her şeyi içeren salt okunur şablon (sınıf veya tarif gibi). Container (Konteyner): imajın çalışan örneği (nesne veya pişirilmiş yemek gibi). Dockerfile: imajı oluşturan metin tarif. Registry (Kayıt Defteri): imaj deposu (Docker Hub gibi)."
      },
      {
        q: "Give the exact VM vs Container answer for all four Class Activity scenarios.",
        qTr: "Dört Sınıf Etkinliği senaryosunun tamamı için kesin VM mi Konteyner mi yanıtını verin.",
        a: "1) Old Windows-only app on Linux laptop → VM (different guest OS needed). 2) 50 identical copies of a small web service → Containers (small, fast, high density). 3) Code from unknown users needing strongest isolation → VM (separate kernels; clouds may also sandbox containers). 4) Identical behavior on dev/test/prod → Container (image carries same libraries & config everywhere).",
        aTr: "1) Linux dizüstü bilgisayarda eski Windows-only uygulama → VM (farklı misafir OS gerekir). 2) Küçük bir web hizmetinin 50 özdeş kopyası → Konteynerler (küçük, hızlı, yüksek yoğunluk). 3) En güçlü izolasyon gereken bilinmeyen kullanıcı kodu → VM (ayrı çekirdekler; bulutlar konteynerleri de yalıtabilir). 4) Dev/test/üretimde özdeş davranış → Konteyner (imaj aynı kütüphaneleri ve yapılandırmayı her yere taşır)."
      }
    ]
  }
];
