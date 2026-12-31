/* Week 9 — Extended Point of View Stories (Lessons 1–5) */
window.EE_POV_EXTRA = {
  1: {
    perfect: {
      label: "Present Perfect (Since Then)",
      trLabel: "Present Perfect (Geçmişten Bugüne)",
      segments: [
        {
          en: "Since starting CEN105, Deniz [[has learned]] why an operating system acts as a resource manager, an abstraction provider, and a protector.",
          tr: "CEN105'e başladığından beri Deniz, bir işletim sisteminin neden kaynak yöneticisi, soyutlama sağlayıcı ve koruyucu olarak görev yaptığını öğrendi."
        },
        {
          en: "She [[has seen]] how the abstraction stack [[has hidden]] messy hardware details right underneath her browser and Python code.",
          tr: "Soyutlama yığınının karmaşık donanım ayrıntılarını tarayıcısının ve Python kodunun hemen altında nasıl gizlediğini gördü."
        },
        {
          en: "By now, Deniz [[has stopped]] confusing the kernel, the shell, and the terminal emulator because she knows they are three different things.",
          tr: "Artık Deniz çekirdeği, kabuğu ve terminal öykünücüsünü karıştırmayı bıraktı çünkü bunların üç farklı şey olduğunu biliyor."
        },
        {
          en: "She [[has typed]] ls in bash many times and [[has traced]] the journey from the terminal through a system call to the disk and back.",
          tr: "bash içinde defalarca ls yazdı ve terminalden bir sistem çağrısı aracılığıyla diske gidip geri dönen yolculuğu izledi."
        },
        {
          en: "So far, Deniz's buggy Python script [[has never touched]] the disk controller directly because user mode blocks that.",
          tr: "Şimdiye kadar Deniz'in hatalı Python betiği disk denetleyicisine hiç doğrudan dokunamadı çünkü kullanıcı kipi bunu engelliyor."
        },
        {
          en: "Through system calls like open, read, write, fork, exec, and exit, the kernel [[has kept]] Deniz's whole laptop safe since day one.",
          tr: "open, read, write, fork, exec ve exit gibi sistem çağrıları sayesinde çekirdek ilk günden beri Deniz'in tüm dizüstü bilgisayarını güvende tuttu."
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "Right now, Deniz [[is sitting]] at her desk and [[is opening]] a bright terminal emulator window to launch bash.",
          tr: "Tam şu anda Deniz masasında oturuyor ve bash'i başlatmak için parlak bir terminal öykünücüsü penceresi açıyor."
        },
        {
          en: "While she [[is typing]] the ls command, the terminal [[is passing]] every single keystroke straight to the shell.",
          tr: "O ls komutunu yazarken, terminal her bir tuş vuruşunu doğrudan kabuğa iletiyor."
        },
        {
          en: "Down below, the kernel [[is running]] in kernel mode and [[is reading]] the directory entries from the storage drive.",
          tr: "Alt katmanda çekirdek çekirdek kipinde çalışıyor ve dizin girdilerini depolama sürücüsünden okuyor."
        },
        {
          en: "At the same time, the OS [[is sharing]] CPU time, RAM, and I/O fairly among every open application on Deniz's laptop.",
          tr: "Aynı zamanda işletim sistemi, Deniz'in dizüstü bilgisayarındaki tüm açık uygulamalar arasında CPU zamanını, RAM'i ve G/Ç'yi adilce paylaştırıyor."
        },
        {
          en: "Earlier this morning, a buggy program [[was trying]] to overwrite another app's memory from user mode.",
          tr: "Bu sabahın erken saatlerinde hatalı bir program kullanıcı kipinden başka bir uygulamanın belleğinin üzerine yazmaya çalışıyordu."
        },
        {
          en: "Thankfully, the kernel [[was watching]] the controlled doorway closely, so Deniz [[is smiling]] happily at a rock-solid screen.",
          tr: "Neyse ki çekirdek kontrollü kapıyı yakından izliyordu, bu yüzden Deniz taş gibi sağlam bir ekrana mutlulukla gülümsüyor."
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "Remember the golden rule: an ordinary application [[must never talk]] to the disk controller directly; it [[has to ask]] the OS.",
          tr: "Altın kuralı unutma: sıradan bir uygulama disk denetleyicisiyle asla doğrudan konuşmamalıdır; işletim sisteminden istemek zorundadır."
        },
        {
          en: "Before the exam, Deniz [[should practice]] explaining how the kernel, the CLI shell, and the terminal emulator are three different things.",
          tr: "Sınavdan önce Deniz çekirdeğin, CLI kabuğunun ve terminal öykünücüsünün nasıl üç farklı şey olduğunu anlatarak pratik yapmalı."
        },
        {
          en: "Because apps run in restricted user mode, they [[cannot read]] another program's memory or destroy hardware settings.",
          tr: "Uygulamalar kısıtlı kullanıcı kipinde çalıştığı için başka bir programın belleğini okuyamaz veya donanım ayarlarını bozamaz."
        },
        {
          en: "Whenever bash needs files from disk, it [[can cross]] the controlled doorway by making a polite system call like open or read.",
          tr: "bash diskten dosyalara ihtiyaç duyduğunda open veya read gibi kibar bir sistem çağrısı yaparak kontrollü kapıdan geçebilir."
        },
        {
          en: "Without that mode split, a single careless bug [[could crash]] Deniz's entire computer in less than a second.",
          tr: "Bu kip ayrımı olmasaydı tek bir dikkatsiz hata Deniz'in tüm bilgisayarını bir saniyeden kısa sürede çökertebilirdi."
        },
        {
          en: "Even if a malicious script attacks, it [[might fail]] immediately because only kernel mode holds unrestricted hardware access.",
          tr: "Kötü amaçlı bir betik saldırsa bile hemen başarısız olabilir çünkü yalnızca çekirdek kipi kısıtlamasız donanım erişimine sahiptir."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If the operating system [[did not exist]], every programmer [[would have to write]] messy instructions for raw CPU, RAM, and disk hardware.",
          tr: "Eğer işletim sistemi var olmasaydı, her programcı ham CPU, RAM ve disk donanımı için karmaşık komutlar yazmak zorunda kalırdı."
        },
        {
          en: "If ordinary apps [[ran]] in kernel mode, one tiny bug in Deniz's Python code [[would crash]] the whole laptop.",
          tr: "Eğer sıradan uygulamalar çekirdek kipinde çalışsaydı, Deniz'in Python kodundaki minicik bir hata tüm dizüstü bilgisayarı çökertirdi."
        },
        {
          en: "If Deniz [[forgot]] the difference between bash and the terminal window, she [[would lose]] easy points on the Week Nine exam.",
          tr: "Eğer Deniz bash ile terminal penceresi arasındaki farkı unutsaydı, 9. Hafta sınavında kolay puanlar kaybederdi."
        },
        {
          en: "If the OS [[did not reclaim]] memory afterwards, Deniz's open apps [[would quickly eat]] every single megabyte of RAM.",
          tr: "Eğer işletim sistemi belleği sonrasında geri almasaydı, Deniz'in açık uygulamaları her bir megabayt RAM'i hızla tüketirdi."
        },
        {
          en: "If Deniz's buggy script [[had reached]] the raw disk yesterday, it [[would have wiped]] out her homework folder in one second.",
          tr: "Eğer Deniz'in hatalı betiği dün ham diske ulaşabilmiş olsaydı, ödev klasörünü bir saniyede silip süpürürdü."
        },
        {
          en: "If bash [[had not sent]] a system call to the kernel, the ls command [[would never have displayed]] a single file on Deniz's screen.",
          tr: "Eğer bash çekirdeğe bir sistem çağrısı göndermemiş olsaydı, ls komutu Deniz'in ekranında tek bir dosya bile göstermezdi."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "Every second, CPU time, memory, storage, and I/O [[are shared]] fairly by the operating system among all running applications.",
          tr: "Her saniye CPU zamanı, bellek, depolama ve G/Ç işletim sistemi tarafından tüm çalışan uygulamalar arasında adilce paylaştırılır."
        },
        {
          en: "Raw hardware complexity [[is hidden]] neatly by the OS layer so Deniz sees clean ideas like files, processes, and windows.",
          tr: "Ham donanım karmaşıklığı işletim sistemi katmanı tarafından düzenli biçimde gizlenir; böylece Deniz dosyalar, süreçler ve pencereler gibi temiz fikirler görür."
        },
        {
          en: "When Deniz types ls, her keystrokes [[are passed]] to bash by the terminal emulator, and a system call [[is sent]] to the kernel.",
          tr: "Deniz ls yazdığında tuş vuruşları terminal öykünücüsü tarafından bash'e iletilir ve çekirdeğe bir sistem çağrısı gönderilir."
        },
        {
          en: "The directory contents [[are read]] from the disk in kernel mode and then [[are returned]] all the way up to the screen.",
          tr: "Dizin içerikleri çekirdek kipinde diskten okunur ve ardından ekranın ta yukarısına geri döndürülür."
        },
        {
          en: "Yesterday, Deniz's reckless program [[was stopped]] immediately when direct hardware access [[was attempted]] from user mode.",
          tr: "Dün kullanıcı kipinden doğrudan donanım erişimine kalkışıldığında Deniz'in dikkatsiz programı hemen durduruldu."
        },
        {
          en: "Tomorrow, every new app Deniz builds [[will be protected]] and isolated through the same reliable system-call doorway.",
          tr: "Yarın Deniz'in geliştireceği her yeni uygulama aynı güvenilir sistem çağrısı kapısı aracılığıyla korunacak ve izole edilecek."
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
          en: "Since his first Linux lab, Arda [[has realized]] that a program is just a passive file on disk until the OS runs it as a process.",
          tr: "İlk Linux laboratuvarından beri Arda, bir programın işletim sistemi onu süreç olarak çalıştırana kadar diskteki pasif bir dosya olduğunu fark etti."
        },
        {
          en: "He [[has already opened]] the same text editor twice and [[has watched]] the OS create two separate processes with private address spaces.",
          tr: "Aynı metin editörünü zaten iki kez açtı ve işletim sisteminin özel adres alanlarına sahip iki ayrı süreç oluşturduğunu izledi."
        },
        {
          en: "By practicing the five states, Arda [[has finally mastered]] the rule that a Waiting process never jumps straight back to Running.",
          tr: "Beş durum üzerinde pratik yaparak Arda, Bekliyor durumundaki bir sürecin asla doğrudan Çalışıyor'a atlamadığı kuralına sonunda hâkim oldu."
        },
        {
          en: "He [[has run]] ps aux dozens of times this week and [[has noticed]] the letter S beside almost every program on his laptop.",
          tr: "Bu hafta ps aux komutunu onlarca kez çalıştırdı ve dizüstü bilgisayarındaki neredeyse her programın yanında S harfini fark etti."
        },
        {
          en: "So far, Arda [[has used]] nice -n 10 to lower a background task's priority and [[has stopped]] a stuck job with kill -9 PID.",
          tr: "Şimdiye kadar Arda bir arka plan görevinin önceliğini düşürmek için nice -n 10 kullandı ve takılı kalan bir işi kill -9 PID ile durdurdu."
        },
        {
          en: "Thankfully, his lab machine [[has never left]] a zombie process behind after his clean-up checks with ps and jobs.",
          tr: "Neyse ki laboratuvar makinesi ps ve jobs ile yaptığı temizlik kontrollerinden sonra geride hiç zombi süreç bırakmadı."
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "Right now, Arda [[is sitting]] in the Linux lab and [[is running]] sleep 300 & quietly in the background.",
          tr: "Tam şu anda Arda Linux laboratuvarında oturuyor ve arka planda sessizce sleep 300 & çalıştırıyor."
        },
        {
          en: "In another window, he [[is watching]] top live while the CPU [[is switching]] rapidly between several Ready processes.",
          tr: "Başka bir pencerede CPU birkaç Hazır süreç arasında hızla geçiş yaparken o top çıktısını canlı izliyor."
        },
        {
          en: "His browser [[is keeping]] every tab isolated in its own process, while his video game [[is sharing]] memory across rendering and audio threads.",
          tr: "Tarayıcısı her sekmeyi kendi sürecinde izole tutuyor; video oyunu ise çizim ve ses iş parçacıkları arasında bellek paylaşıyor."
        },
        {
          en: "Earlier during the test, one process [[was waiting]] for a keypress while another process [[was executing]] instructions on the single core.",
          tr: "Test sırasında daha önce bir süreç tuş basımı beklerken başka bir süreç tek çekirdek üzerinde komutları yürütüyordu."
        },
        {
          en: "When the disk read finished, that blocked task [[was moving]] patiently from Waiting back to Ready, not directly to Running.",
          tr: "Disk okuması bittiğinde o engellenmiş görev doğrudan Çalışıyor'a değil, sabırla Bekliyor'dan Hazır'a geçiyordu."
        },
        {
          en: "Now Arda [[is checking]] systemctl status ssh and [[is inspecting]] the STAT letters with total confidence.",
          tr: "Şimdi Arda systemctl status ssh komutunu kontrol ediyor ve STAT harflerini tam bir güvenle inceliyor."
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "On a single CPU core, only one process [[can run]] at any instant; all the other processes [[have to wait]] in Ready or Waiting.",
          tr: "Tek bir CPU çekirdeğinde herhangi bir anda yalnızca bir süreç çalışabilir; diğer tüm süreçler Hazır veya Bekliyor durumunda beklemek zorundadır."
        },
        {
          en: "For the exam, Arda [[must remember]] that when disk I/O finishes, a Waiting process [[must go]] to Ready before Running again.",
          tr: "Sınav için Arda, disk G/Ç bittiğinde Bekliyor durumundaki bir sürecin yeniden çalışmadan önce Hazır'a gitmesi gerektiğini hatırlamalıdır."
        },
        {
          en: "Because threads share the same process memory, one buggy crashing thread [[could kill]] the whole game process immediately.",
          tr: "İş parçacıkları aynı süreç belleğini paylaştığı için çöken hatalı bir iş parçacığı tüm oyun sürecini anında öldürebilir."
        },
        {
          en: "When a program freezes, you [[should try]] polite kill PID first; you [[should not jump]] straight to kill -9 PID unless it ignores you.",
          tr: "Bir program donduğunda önce kibar kill PID komutunu denemelisiniz; sizi görmezden gelmedikçe doğrudan kill -9 PID'ye atlamamalısınız."
        },
        {
          en: "To see a parent-child tree of running apps, Arda [[can launch]] pstree, or he [[can install]] htop for a friendlier view than top.",
          tr: "Çalışan uygulamaların ebeveyn-çocuk ağacını görmek için Arda pstree başlatabilir veya top'tan daha dost canlısı bir görünüm için htop kurabilir."
        },
        {
          en: "If a child process finishes before its parent cleans it up, it [[might appear]] with the letter Z as a zombie in ps aux.",
          tr: "Bir çocuk süreç ebeveyni onu temizlemeden önce biterse ps aux çıktısında Z harfiyle zombi olarak görünebilir."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Chrome [[put]] every open tab inside threads of one process, one broken tab [[would crash]] all of Arda's tabs together.",
          tr: "Eğer Chrome açık olan her sekmeyi tek sürecin iş parçacıkları içine koysaydı, bozuk bir sekme Arda'nın tüm sekmelerini birlikte çökertirdi."
        },
        {
          en: "If Arda [[ran]] a heavy backup without nice -n 10, that background task [[would steal]] precious CPU time from his important work.",
          tr: "Eğer Arda ağır bir yedeklemeyi nice -n 10 olmadan çalıştırsaydı, o arka plan görevi önemli işinden değerli CPU zamanı çalardı."
        },
        {
          en: "If a process [[reached]] the end of main(), the OS [[would move]] it straight from Running to Terminated and reclaim its resources.",
          tr: "Eğer bir süreç main() sonuna ulaşsaydı, işletim sistemi onu Çalışıyor'dan doğrudan Sonlandırıldı'ya taşır ve kaynaklarını geri alırdı."
        },
        {
          en: "If a student [[wrote]] Waiting to Running on the state transition quiz, the teacher [[would circle]] it in big red ink.",
          tr: "Eğer bir öğrenci durum geçişi kısa sınavında Bekliyor'dan Çalışıyor'a yazsaydı, öğretmen onu büyük kırmızı mürekkeple daire içine alırdı."
        },
        {
          en: "If Arda [[had pressed]] Ctrl+Z during the lab, the terminal [[would have stopped]] the process with STAT letter T.",
          tr: "Eğer Arda laboratuvar sırasında Ctrl+Z'ye basmış olsaydı, terminal süreci STAT T harfiyle durdurmuş olurdu."
        },
        {
          en: "If his frozen app [[had obeyed]] the polite kill PID command, he [[would never have needed]] the forceful kill -9 PID option.",
          tr: "Eğer donmuş uygulaması kibar kill PID komutuna uymuş olsaydı, zorlayıcı kill -9 PID seçeneğine asla ihtiyaç duymazdı."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "When a passive program file [[is launched]], a brand-new process [[is created]] and loaded into RAM in the Ready state.",
          tr: "Pasif bir program dosyası başlatıldığında yepyeni bir süreç oluşturulur ve Hazır durumunda RAM'e yüklenir."
        },
        {
          en: "Each separate process [[is given]] its own private address space so crashes stay isolated from neighboring apps.",
          tr: "Çökmeler komşu uygulamalardan izole kalsın diye her ayrı sürece kendi özel adres alanı verilir."
        },
        {
          en: "In Arda's game, rendering, audio, and networking [[are handled]] by lightweight threads that share the same memory space.",
          tr: "Arda'nın oyununda çizim, ses ve ağ işlemleri aynı bellek alanını paylaşan hafif iş parçacıkları tarafından yönetilir."
        },
        {
          en: "A one-time snapshot of all processes [[is displayed]] by ps aux, while live CPU rankings [[are updated]] continuously by top.",
          tr: "Tüm süreçlerin tek seferlik anlık görüntüsü ps aux tarafından gösterilir, canlı CPU sıralamaları ise top tarafından sürekli güncellenir."
        },
        {
          en: "Yesterday, Arda's stubborn background sleep job [[was forced]] to stop when kill -9 PID [[was executed]] in the terminal.",
          tr: "Dün terminalde kill -9 PID çalıştırıldığında Arda'nın inatçı arka plan sleep görevi durmaya zorlandı."
        },
        {
          en: "After any process terminates, its borrowed memory and open files [[will be reclaimed]] cleanly by the operating system.",
          tr: "Herhangi bir süreç sonlandıktan sonra ödünç aldığı bellek ve açık dosyalar işletim sistemi tarafından temizce geri alınacaktır."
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
          en: "Since studying Lesson Three, Melis [[has seen]] how CPU schedulers balance fairness, efficiency, and responsiveness even when those goals conflict.",
          tr: "Üçüncü Dersi çalıştığından beri Melis, CPU zamanlayıcılarının hedefler çeliştiğinde bile adalet, verimlilik ve yanıt verebilirliği nasıl dengelediğini gördü."
        },
        {
          en: "She [[has compared]] FCFS, SJF, Round Robin, and Priority, and she [[has learned]] why modern operating systems blend them preemptively.",
          tr: "FCFS, SJF, Round Robin ve Öncelik yöntemlerini karşılaştırdı ve modern işletim sistemlerinin bunları neden kesmeli olarak harmanladığını öğrendi."
        },
        {
          en: "Twice this week, Melis [[has explained]] deadlock using both the four cars at a crossroads and the famous Dining Philosophers puzzle.",
          tr: "Bu hafta iki kez Melis kilitlenmeyi hem kavşaktaki dört araba hem de ünlü Yemek Yiyen Filozoflar bulmacasıyla açıkladı."
        },
        {
          en: "A buggy C program [[has already triggered]] a segmentation fault on her laptop, yet it [[has never harmed]] her open browser.",
          tr: "Hatalı bir C programı dizüstü bilgisayarında zaten bir bölümleme hatası tetikledi ama açık tarayıcısına hiç zarar vermedi."
        },
        {
          en: "Over time, Melis [[has used]] ext4 on Linux, NTFS on Windows, APFS on macOS, and FAT32 or exFAT on her trusty USB sticks.",
          tr: "Zamanla Melis Linux'ta ext4, Windows'ta NTFS, macOS'ta APFS ve güvenilir USB belleklerinde FAT32 veya exFAT kullandı."
        },
        {
          en: "Since checking the /dev folder, she [[has appreciated]] the classic Linux philosophy that everything is a file.",
          tr: "/dev klasörünü kontrol ettiğinden beri her şeyin bir dosya olduğu klasik Linux felsefesini takdir etti."
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "Right now, twenty Ready processes [[are lining]] up in RAM while Melis's preemptive scheduler [[is dispatching]] them onto just two CPU cores.",
          tr: "Tam şu anda yirmi Hazır süreç RAM'de sıraya diziliyor; Melis'in kesmeli zamanlayıcısı ise onları yalnızca iki CPU çekirdeğine gönderiyor."
        },
        {
          en: "Under Round Robin, each task [[is taking]] one short time slice and then [[is moving]] straight to the back of the queue.",
          tr: "Round Robin altında her görev kısa bir zaman dilimi alıyor ve ardından doğrudan kuyruğun en arkasına geçiyor."
        },
        {
          en: "Earlier today, Process One [[was holding]] the printer while Process Two [[was gripping]] the scanner, and both [[were waiting]] forever.",
          tr: "Bugün daha erken saatlerde Birinci Süreç yazıcıyı tutuyor, İkinci Süreç tarayıcıyı sıkıca tutuyordu ve ikisi de sonsuza dek bekliyordu."
        },
        {
          en: "Around the Dining Philosophers table, all five thinkers [[are grabbing]] the left fork at the exact same second!",
          tr: "Yemek Yiyen Filozoflar masasının etrafında beş düşünürün hepsi tam aynı saniyede sol çatalı kapıyor!"
        },
        {
          en: "Meanwhile, hardware and the OS [[are translating]] every private virtual address starting at zero into real physical RAM cells.",
          tr: "Bu arada donanım ve işletim sistemi, sıfırdan başlayan her özel sanal adresi gerçek fiziksel RAM hücrelerine çeviriyor."
        },
        {
          en: "Finally, Melis [[is copying]] her finished project onto a FAT32 USB stick while ext4 [[is saving]] her chmod permissions as metadata.",
          tr: "Son olarak ext4 chmod izinlerini üst veri olarak kaydederken, Melis bitmiş projesini FAT32 formatlı bir USB belleğe kopyalıyor."
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "A modern OS scheduler [[cannot ignore]] fairness or responsiveness, so it [[has to use]] a hardware timer to preempt long jobs.",
          tr: "Modern bir işletim sistemi zamanlayıcısı adaleti veya yanıt verebilirliği göz ardı edemez; bu yüzden uzun işleri kesmek için bir donanım zamanlayıcısı kullanmak zorundadır."
        },
        {
          en: "In the Dining Philosophers puzzle, everybody [[must not grab]] the left fork at the same time, or nobody [[can eat]].",
          tr: "Yemek Yiyen Filozoflar bulmacasında herkes aynı anda sol çatalı kapmamalıdır, yoksa kimse yemek yiyemez."
        },
        {
          en: "Without virtual addresses, two careless applications [[could accidentally overwrite]] each other's variables inside physical RAM.",
          tr: "Sanal adresler olmasaydı iki dikkatsiz uygulama fiziksel RAM içinde kazara birbirinin değişkenlerinin üzerine yazabilirdi."
        },
        {
          en: "Even when Melis's C code hits a segmentation fault, her browser [[can keep]] playing music safely in its own isolated space.",
          tr: "Melis'in C kodu bir bölümleme hatasına çarpsa bile tarayıcısı kendi izole alanında güvenle müzik çalmaya devam edebilir."
        },
        {
          en: "When moving files between Linux, Windows, and macOS laptops, you [[should format]] a shared USB drive with FAT32 or exFAT.",
          tr: "Linux, Windows ve macOS dizüstü bilgisayarlar arasında dosya taşırken paylaşılan bir USB sürücüyü FAT32 veya exFAT ile biçimlendirmelisiniz."
        },
        {
          en: "Don't forget metadata: if you change chmod permissions carelessly, a team member [[might lose]] access to important project files.",
          tr: "Üst verileri unutmayın: chmod izinlerini dikkatsizce değiştirirseniz bir ekip arkadaşı önemli proje dosyalarına erişimini kaybedebilir."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Melis's scheduler [[used]] only non-preemptive FCFS, one giant slow job [[would trap]] every tiny interactive app behind it.",
          tr: "Eğer Melis'in zamanlayıcısı yalnızca kesmesiz FCFS kullansaydı, dev ve yavaş tek bir iş her minik etkileşimli uygulamayı arkasında hapsederdi."
        },
        {
          en: "If four cars [[arrived]] at a crossroads together and all waited for the right car, nobody [[would ever move]].",
          tr: "Eğer dört araba bir kavşağa aynı anda gelse ve hepsi sağındaki arabayı beklese, kimse asla hareket etmezdi."
        },
        {
          en: "If all five philosophers [[grabbed]] their left fork together, they [[would sit]] starving forever in complete deadlock.",
          tr: "Eğer beş filozofun hepsi sol çatalını birlikte kapsaydı, tam bir kilitlenme içinde aç kalarak sonsuza dek otururlardı."
        },
        {
          en: "If programs [[used]] raw physical RAM directly, one buggy pointer [[would overwrite]] the operating system or another app's data.",
          tr: "Eğer programlar ham fiziksel RAM'i doğrudan kullansaydı, hatalı bir işaretçi işletim sisteminin veya başka bir uygulamanın verilerinin üzerine yazardı."
        },
        {
          en: "If Melis's laptop [[had not translated]] virtual addresses yesterday, that segmentation fault [[would have frozen]] her entire machine.",
          tr: "Eğer Melis'in dizüstü bilgisayarı dün sanal adresleri çevirmemiş olsaydı, o bölümleme hatası tüm makinesini dondurmuş olurdu."
        },
        {
          en: "If the file system [[had not stored]] metadata on disk, Linux [[would have lost]] every file's size, owner, and chmod permissions.",
          tr: "Eğer dosya sistemi üst verileri diskte saklamamış olsaydı, Linux her dosyanın boyutunu, sahibini ve chmod izinlerini kaybetmiş olurdu."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "In Round Robin scheduling, each Ready process [[is given]] a small time slice and then [[is placed]] at the back of the queue.",
          tr: "Round Robin zamanlamasında her Hazır sürece küçük bir zaman dilimi verilir ve ardından kuyruğun en arkasına yerleştirilir."
        },
        {
          en: "Under a preemptive OS, the CPU [[is taken]] away safely by a hardware timer whenever a running job's turn expires.",
          tr: "Kesmeli bir işletim sisteminde çalışan bir işin sırası dolduğunda CPU bir donanım zamanlayıcısı tarafından güvenle geri alınır."
        },
        {
          en: "Deadlock [[is created]] when the printer [[is held]] by Process One while the scanner [[is locked]] by Process Two.",
          tr: "Yazıcı Birinci Süreç tarafından tutulurken tarayıcı İkinci Süreç tarafından kilitlendiğinde kilitlenme oluşur."
        },
        {
          en: "On every memory access, private virtual addresses starting at zero [[are translated]] into physical RAM addresses by hardware and the OS.",
          tr: "Her bellek erişiminde sıfırdan başlayan özel sanal adresler donanım ve işletim sistemi tarafından fiziksel RAM adreslerine çevrilir."
        },
        {
          en: "Files, data blocks, and metadata like chmod permissions [[are laid out]] neatly on disk by ext4, NTFS, or APFS.",
          tr: "Dosyalar, veri blokları ve chmod izinleri gibi üst veriler ext4, NTFS veya APFS tarafından disk üzerinde düzenli biçimde yerleştirilir."
        },
        {
          en: "Even hardware devices in Linux [[are exposed]] as ordinary files inside /dev so familiar tools [[can be used]] everywhere.",
          tr: "Linux'ta donanım aygıtları bile /dev içinde sıradan dosyalar olarak sunulur; böylece tanıdık araçlar her yerde kullanılabilir."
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
          en: "Since the 1950s era of punched cards, operating systems [[have evolved]] from one job at a time to cloud servers and smartphones.",
          tr: "1950'lerin delikli kart döneminden beri işletim sistemleri aynı anda tek işten bulut sunucularına ve akıllı telefonlara evrimleşti."
        },
        {
          en: "During his visit to the computer museum, Kaan [[has traced]] how UNIX inspired two famous branches: BSD and System V.",
          tr: "Bilgisayar müzesi ziyareti sırasında Kaan, UNIX'in iki ünlü dala nasıl ilham verdiğini izledi: BSD ve System V."
        },
        {
          en: "Since 1991, developers around the world [[have read]], modified, and shared the open-source Linux kernel combined with GNU tools.",
          tr: "1991'den beri dünyanın dört bir yanındaki geliştiriciler GNU araçlarıyla birleştirilmiş açık kaynaklı Linux çekirdeğini okudu, değiştirdi ve paylaştı."
        },
        {
          en: "Over the past decades, TÜBİTAK [[has developed]] Pardus as Turkey's national Linux distribution, and it [[has become]] Debian-based.",
          tr: "Geçen on yıllar boyunca TÜBİTAK, Pardus'u Türkiye'nin ulusal Linux dağıtımı olarak geliştirdi ve o Debian tabanlı hâle geldi."
        },
        {
          en: "Since 1993, Microsoft [[has built]] Windows 10 and Windows 11 on the independent, protected-memory Windows NT kernel.",
          tr: "1993'ten beri Microsoft, Windows 10 ve Windows 11'i bağımsız ve korumalı bellekli Windows NT çekirdeği üzerine inşa etti."
        },
        {
          en: "So far, Kaan [[has never called]] Android a normal Linux distro because Google [[has wrapped]] the Linux kernel in different user-space layers.",
          tr: "Şimdiye kadar Kaan Android'e hiç normal bir Linux dağıtımı demedi çünkü Google Linux çekirdeğini farklı kullanıcı alanı katmanlarıyla sardı."
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "Right now, Kaan [[is walking]] through the computer museum and [[is laughing]] at the slow punched-card displays from the 1950s.",
          tr: "Tam şu anda Kaan bilgisayar müzesinde yürüyor ve 1950'lerden kalma yavaş delikli kart vitrinlerine gülüyor."
        },
        {
          en: "He [[is pointing]] at the Bell Labs wall where engineers [[are celebrating]] the 1973 rewrite of UNIX in C.",
          tr: "Mühendislerin 1973'te UNIX'in C dilinde yeniden yazılmasını kutladığı Bell Labs duvarını işaret ediyor."
        },
        {
          en: "In the Microsoft room, visitors [[are comparing]] 1981 MS-DOS with the modern NT-based desktops people [[are using]] today.",
          tr: "Microsoft odasında ziyaretçiler 1981 MS-DOS'unu insanların bugün kullandığı modern NT tabanlı masaüstleriyle karşılaştırıyor."
        },
        {
          en: "Meanwhile, Kaan [[is holding]] his Android phone while his friend [[is tapping]] on a proprietary Darwin-based iPhone.",
          tr: "Bu arada arkadaşı tescilli Darwin tabanlı bir iPhone'a dokunurken Kaan Android telefonunu tutuyor."
        },
        {
          en: "Back in 1991, Linus Torvalds [[was coding]] the first Linux kernel in Helsinki while students [[were building]] open-source momentum.",
          tr: "1991'e dönersek, öğrenciler açık kaynak ivmesi oluştururken Linus Torvalds Helsinki'de ilk Linux çekirdeğini kodluyordu."
        },
        {
          en: "At the gift shop, Kaan [[is checking]] StatCounter and the TOP500 list because market shares [[are changing]] every single year.",
          tr: "Hediyelik eşya dükkânında Kaan StatCounter'ı ve TOP500 listesini kontrol ediyor çünkü pazar payları her yıl değişiyor."
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "Under the GPL open-source license, anyone [[can read]], modify, and redistribute Linux distributions like Ubuntu, Fedora, or Pardus.",
          tr: "GPL açık kaynak lisansı altında herkes Ubuntu, Fedora veya Pardus gibi Linux dağıtımlarını okuyabilir, değiştirebilir ve yeniden dağıtabilir."
        },
        {
          en: "On the exam, Kaan [[must not claim]] that Linux contains AT&T's original UNIX source code; it only follows the UNIX design.",
          tr: "Sınavda Kaan Linux'un AT&T'nin orijinal UNIX kaynak kodunu içerdiğini iddia etmemelidir; o yalnızca UNIX tasarımını izler."
        },
        {
          en: "Because market-share figures shift constantly, you [[should check]] StatCounter or the TOP500 list instead of trusting old slides.",
          tr: "Pazar payı rakamları sürekli değiştiği için eski slaytlara güvenmek yerine StatCounter veya TOP500 listesini kontrol etmelisiniz."
        },
        {
          en: "Unlike Linux, Apple's proprietary iOS [[cannot run]] on random non-Apple phones because Darwin ties it strictly to Apple devices.",
          tr: "Linux'un aksine Apple'ın tescilli iOS'i rastgele Apple dışı telefonlarda çalışamaz çünkü Darwin onu sıkı biçimde Apple cihazlarına bağlar."
        },
        {
          en: "If someone asks why macOS feels familiar to Linux engineers, you [[can explain]] that both share UNIX roots and small pipe-friendly tools.",
          tr: "Biri macOS'in Linux mühendislerine neden tanıdık geldiğini sorarsa, ikisinin de UNIX köklerini ve boru dostu küçük araçları paylaştığını açıklayabilirsiniz."
        },
        {
          en: "Without historical layers in mind, a beginner [[might think]] Windows 11 still runs on MS-DOS, even though it [[has to rely]] on NT.",
          tr: "Tarihsel katmanlar akılda olmadığında bir acemi, NT'ye dayanmak zorunda olmasına rağmen Windows 11'in hâlâ MS-DOS üzerinde çalıştığını sanabilir."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Thompson and Ritchie [[had not rewritten]] UNIX in C in 1973, moving it to new hardware [[would have been]] painfully hard.",
          tr: "Eğer Thompson ve Ritchie 1973'te UNIX'i C dilinde yeniden yazmamış olsalardı, onu yeni donanımlara taşımak acı verici derecede zor olurdu."
        },
        {
          en: "If Microsoft [[had not kept]] the right to sell MS-DOS to other PC makers, its 1980s dominance [[would not have grown]] so fast.",
          tr: "Eğer Microsoft MS-DOS'u diğer PC üreticilerine satma hakkını elinde tutmamış olsaydı, 1980'lerdeki egemenliği bu kadar hızlı büyümezdi."
        },
        {
          en: "If Android [[used]] standard GNU/Linux user-space tools, engineers [[would call]] it a regular Linux distribution.",
          tr: "Eğer Android standart GNU/Linux kullanıcı alanı araçlarını kullansaydı, mühendisler ona normal bir Linux dağıtımı derdi."
        },
        {
          en: "If Linux [[were]] closed-source instead of GPL, developers [[would not be able to inspect]] or customize every line of the kernel.",
          tr: "Eğer Linux GPL yerine kapalı kaynak olsaydı, geliştiriciler çekirdeğin her satırını inceleyemez veya özelleştiremezdi."
        },
        {
          en: "If we [[still ran]] 1950s batch systems today, only one programmer [[would use]] a room-sized computer at a time.",
          tr: "Eğer bugün hâlâ 1950'lerin toplu iş sistemlerini çalıştırsaydık, oda büyüklüğündeki bir bilgisayarı aynı anda yalnızca bir programcı kullanırdı."
        },
        {
          en: "If Kaan [[checked]] the TOP500 list right now, he [[would see]] Linux running on supercomputers across the entire planet.",
          tr: "Eğer Kaan tam şu anda TOP500 listesini kontrol etse, tüm gezegendeki süper bilgisayarlarda Linux'un çalıştığını görürdü."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "In 1973, UNIX [[was rewritten]] in the C programming language so it [[could be ported]] cleanly to completely different machines.",
          tr: "1973'te UNIX, tamamen farklı makinelere temizce taşınabilsin diye C programlama dilinde yeniden yazıldı."
        },
        {
          en: "In the UNIX philosophy, small single-purpose tools [[are joined]] together neatly by pipes to solve bigger tasks.",
          tr: "UNIX felsefesinde daha büyük görevleri çözmek için tek amaçlı küçük araçlar borularla düzenli biçimde birbirine bağlanır."
        },
        {
          en: "Turkey's national Linux distribution, Pardus, [[was developed]] by TÜBİTAK and today [[is based]] on Debian.",
          tr: "Türkiye'nin ulusal Linux dağıtımı Pardus TÜBİTAK tarafından geliştirildi ve bugün Debian tabanlıdır."
        },
        {
          en: "Windows 10 and Windows 11 [[are built]] on the independent Windows NT kernel, which [[was introduced]] back in 1993.",
          tr: "Windows 10 ve Windows 11, 1993'te tanıtılan bağımsız Windows NT çekirdeği üzerine inşa edilir."
        },
        {
          en: "Apple's macOS and iOS [[are powered]] by Darwin and the XNU kernel, while Android's open core [[is released]] through AOSP.",
          tr: "Apple'ın macOS ve iOS'i Darwin ve XNU çekirdeğiyle çalışır; Android'in açık çekirdek kısmı ise AOSP aracılığıyla yayımlanır."
        },
        {
          en: "Today, cloud servers and TOP500 supercomputers [[are dominated]] by Linux, while mobile devices [[are shared]] by Android and iOS.",
          tr: "Bugün bulut sunucuları ve TOP500 süper bilgisayarlarına Linux hâkimdir; mobil cihazlar ise Android ve iOS tarafından paylaşılır."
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
          en: "Since joining her startup, Defne [[has replaced]] lonely idle servers with efficient virtual machines and lightweight containers.",
          tr: "Girişimine katıldığından beri Defne, yalnız ve boşta duran sunucuları verimli sanal makineler ve hafif konteynerlerle değiştirdi."
        },
        {
          en: "She [[has finally solved]] the painful 'it works on my machine' excuse by packing every app with its exact Python version and config.",
          tr: "Her uygulamayı tam Python sürümü ve yapılandırmasıyla paketleyerek acı verici 'benim makinemde çalışıyor' bahanesini sonunda çözdü."
        },
        {
          en: "So far, Defne [[has written]] a clean Dockerfile, [[has built]] a read-only image, and [[has pushed]] it straight to Docker Hub.",
          tr: "Şimdiye kadar Defne temiz bir Dockerfile yazdı, salt okunur bir imaj oluşturdu ve onu doğrudan Docker Hub'a gönderdi."
        },
        {
          en: "She [[has already tested]] VirtualBox on her laptop while her cloud provider [[has run]] Type 1 hypervisors like KVM and ESXi on bare metal.",
          tr: "Bulut sağlayıcısı çıplak donanım üzerinde KVM ve ESXi gibi Tip 1 hipervizörler çalıştırırken o dizüstü bilgisayarında VirtualBox'ı zaten test etti."
        },
        {
          en: "By combining VMs and containers, her team [[has achieved]] stronger isolation for unknown user code and faster replicas for web services.",
          tr: "VM'leri ve konteynerleri birleştirerek ekibi bilinmeyen kullanıcı kodu için daha güçlü izolasyon ve web hizmetleri için daha hızlı kopyalar elde etti."
        },
        {
          en: "Over Week Nine, Defne [[has climbed]] the whole cloud abstraction ladder from hardware to VMs to containers.",
          tr: "9. Hafta boyunca Defne donanımdan VM'lere ve konteynerlere uzanan tüm bulut soyutlama merdivenini tırmandı."
        }
      ]
    },
    continuous: {
      label: "Continuous (In Action)",
      trLabel: "Sürekli Zaman (was/were & is/are + -ing)",
      segments: [
        {
          en: "Before Defne arrived, dozens of expensive physical servers [[were sitting]] mostly idle and [[were wasting]] power, cooling, and space.",
          tr: "Defne gelmeden önce düzinelerce pahalı fiziksel sunucu çoğunlukla boşta duruyor ve elektrik, soğutma ve alan israf ediyordu."
        },
        {
          en: "Meanwhile, App A [[was demanding]] Python 3.8 while App B [[was screaming]] for Python 3.12 on the same machine.",
          tr: "Bu arada aynı makinede Uygulama A Python 3.8 isterken Uygulama B Python 3.12 diye bağırıyordu."
        },
        {
          en: "Right now, Defne [[is running]] an old Windows-only accounting app inside a full VM on her Linux laptop.",
          tr: "Tam şu anda Defne Linux dizüstü bilgisayarında tam bir VM içinde eski, yalnızca Windows'ta çalışan bir muhasebe uygulamasını çalıştırıyor."
        },
        {
          en: "At the same moment, Docker [[is spinning]] up fifty identical web service containers in seconds on one shared Linux kernel.",
          tr: "Aynı anda Docker tek bir paylaşılan Linux çekirdeği üzerinde saniyeler içinde elli özdeş web hizmeti konteyneri başlatıyor."
        },
        {
          en: "Under the hood, Linux namespaces [[are isolating]] each container process while cgroups [[are limiting]] its CPU and memory usage.",
          tr: "Arka planda Linux namespaces her konteyner sürecini izole ederken cgroups onun CPU ve bellek kullanımını sınırlıyor."
        },
        {
          en: "Now her dev, test, and production servers [[are matching]] identically, so Defne [[is deploying]] with a huge smile.",
          tr: "Şimdi geliştirme, test ve üretim sunucuları birebir eşleşiyor, bu yüzden Defne kocaman bir gülümsemeyle dağıtım yapıyor."
        }
      ]
    },
    modals: {
      label: "Modals (Rules & Advice)",
      trLabel: "Kipler (must / should / can / could / might / have to)",
      segments: [
        {
          en: "If you need to run a Windows-only app on Linux, you [[must choose]] a VM because containers [[cannot carry]] a separate guest OS kernel.",
          tr: "Linux üzerinde yalnızca Windows'ta çalışan bir uygulama çalıştırmanız gerekiyorsa bir VM seçmelisiniz çünkü konteynerler ayrı bir misafir işletim sistemi çekirdeği taşıyamaz."
        },
        {
          en: "When you launch fifty identical copies of a small web service, you [[should pick]] containers — hundreds [[can fit]] on one server.",
          tr: "Küçük bir web hizmetinin elli özdeş kopyasını başlattığınızda konteynerleri seçmelisiniz — bir sunucuya yüzlercesi sığabilir."
        },
        {
          en: "To protect against untrusted code from unknown users, cloud teams [[have to enforce]] strong VM isolation or sandbox containers inside VMs.",
          tr: "Bilinmeyen kullanıcıların güvenilmeyen koduna karşı korunmak için bulut ekipleri güçlü VM izolasyonu uygulamak veya konteynerleri VM içinde yalıtmak zorundadır."
        },
        {
          en: "You [[must not edit]] a read-only Docker image directly; instead, you [[should update]] the Dockerfile and rebuild the template.",
          tr: "Salt okunur bir Docker imajını doğrudan düzenlememelisiniz; bunun yerine Dockerfile'ı güncellemeli ve şablonu yeniden oluşturmalısınız."
        },
        {
          en: "Because VMs boot a full guest OS in gigabytes, they [[might take]] minutes to start, while megabyte containers start in seconds.",
          tr: "VM'ler gigabaytlar boyutunda tam bir misafir işletim sistemi başlattığı için açılmaları dakikalar alabilir; megabaytlık konteynerler ise saniyeler içinde başlar."
        },
        {
          en: "Remember: renting an AWS EC2 or Azure VM means you [[can run]] your own virtual CPU, virtual memory, and virtual disk in the cloud.",
          tr: "Unutmayın: bir AWS EC2 veya Azure VM kiralamak bulutta kendi sanal CPU'nuzu, sanal belleğinizi ve sanal diskinizi çalıştırabileceğiniz anlamına gelir."
        }
      ]
    },
    conditional: {
      label: "Conditionals (What If...?)",
      trLabel: "Koşul Cümleleri (If ... , ... would ...)",
      segments: [
        {
          en: "If Defne's startup [[kept]] running one app per physical server, it [[would waste]] huge budgets on idle hardware, power, and cooling.",
          tr: "Eğer Defne'nin girişimi fiziksel sunucu başına tek uygulama çalıştırmaya devam etseydi, boşta duran donanım, elektrik ve soğutmaya dev bütçeler israf ederdi."
        },
        {
          en: "If Defne [[tried]] to run a Windows-only app inside a Linux container, it [[would fail]] because there is no Windows kernel underneath.",
          tr: "Eğer Defne yalnızca Windows'ta çalışan bir uygulamayı Linux konteyneri içinde çalıştırmaya kalksaydı, altında Windows çekirdeği olmadığı için başarısız olurdu."
        },
        {
          en: "If a single container [[had]] to boot its own gigabyte guest OS, it [[would lose]] its tiny size and blazing two-second start-up.",
          tr: "Eğer tek bir konteyner kendi gigabaytlık misafir işletim sistemini başlatmak zorunda kalsaydı, minik boyutunu ve şimşek hızındaki iki saniyelik açılışını kaybederdi."
        },
        {
          en: "If an attacker [[broke]] an app inside a strongly isolated VM, the separate kernel [[would stop]] the damage from reaching other VMs.",
          tr: "Eğer bir saldırgan güçlü biçimde izole edilmiş bir VM içindeki uygulamayı kırsaydı, ayrı çekirdek hasarın diğer VM'lere ulaşmasını durdururdu."
        },
        {
          en: "If Defne [[had not packed]] her libraries inside a Docker image yesterday, her Python 3.8 app [[would have crashed]] on the production server.",
          tr: "Eğer Defne dün kütüphanelerini bir Docker imajı içine paketlememiş olsaydı, Python 3.8 uygulaması üretim sunucusunda çökmüş olurdu."
        },
        {
          en: "If cloud providers [[had chosen]] only VMs instead of VMs plus containers, they [[would never have achieved]] today's speed and safety together.",
          tr: "Eğer bulut sağlayıcıları VM artı konteyner yerine yalnızca VM seçmiş olsalardı, bugünün hızına ve güvenliğine birlikte asla ulaşamazlardı."
        }
      ]
    },
    passive: {
      label: "Passive Voice (How Systems Work)",
      trLabel: "Edilgen Yapı (is / are / was / will be + V3)",
      segments: [
        {
          en: "In virtualization, real physical hardware [[is shared]] among multiple virtual machines by a special layer called the hypervisor.",
          tr: "Sanallaştırmada gerçek fiziksel donanım, hipervizör adı verilen özel bir katman tarafından birden fazla sanal makine arasında paylaştırılır."
        },
        {
          en: "Type 1 hypervisors like KVM, VMware ESXi, and Hyper-V [[are installed]] directly on bare metal inside modern cloud data centers.",
          tr: "KVM, VMware ESXi ve Hyper-V gibi Tip 1 hipervizörler modern bulut veri merkezlerinde doğrudan çıplak donanım üzerine kurulur."
        },
        {
          en: "In contrast to VMs, the operating system itself [[is virtualized]] by containers so one host kernel [[is shared]] by all of them.",
          tr: "VM'lerin aksine işletim sisteminin kendisi konteynerler tarafından sanallaştırılır; böylece tek bir ana çekirdek hepsi tarafından paylaşılır."
        },
        {
          en: "A read-only Docker image [[is built]] from a Dockerfile recipe and then [[is stored]] in a registry such as Docker Hub.",
          tr: "Salt okunur bir Docker imajı bir Dockerfile tarifinden oluşturulur ve ardından Docker Hub gibi bir kayıt defterinde saklanır."
        },
        {
          en: "Inside Linux, each running container [[is isolated]] by namespaces, while its CPU and memory [[are limited]] strictly by cgroups.",
          tr: "Linux içinde çalışan her konteyner namespaces tarafından izole edilirken CPU ve belleği cgroups tarafından sıkı biçimde sınırlandırılır."
        },
        {
          en: "Next week, all of Defne's containerized services [[will be connected]] across the internet using IP, TCP/UDP, DNS, and REST APIs.",
          tr: "Gelecek hafta Defne'nin konteynerleştirilmiş tüm hizmetleri IP, TCP/UDP, DNS ve REST API'ler kullanılarak internet üzerinden birbirine bağlanacaktır."
        }
      ]
    }
  }
};
