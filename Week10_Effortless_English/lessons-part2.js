/* CEN105 Week 10 — Computer Networks & The Internet
 * Effortless English Lessons — Part 2 (Lessons 4–5, Main Lecture Slides 17–30)
 * Offline-ready classic JS (no ES modules, no external URLs)
 */
window.EE_LESSONS_PART2 = [
  /* =====================================================================
   * LESSON 4 — DHCP, DNS, Ports & TCP/UDP (Slides 17–20)
   * Mini-Story character: Sarp
   * ===================================================================== */
  {
    id: 4,
    shortTitle: "DHCP, DNS, Ports & TCP/UDP",
    title: "DHCP, DNS, Ports & TCP vs UDP",
    subtitle: "See how your laptop gets an address automatically, translates website names with the Internet's phone book, knocks on the right port number, and chooses between safe mail and fast postcards.",
    slideRange: "Slides 17–20 (Main Lecture)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome back! Lesson 4 is packed with the four superheroes you use every single time you connect to Wi-Fi: DHCP, DNS, ports, and TCP versus UDP! First up is DHCP — getting an address automatically. Imagine walking into a coffee shop and typing numbers into your laptop by hand. Nightmare, right? Luckily, when you join Wi-Fi, your device simply asks: 'Hey, who can give me an address?'",
        tr: "Tekrar hoş geldin! 4. Ders, Wi-Fi'a her bağlandığında kullandığın dört süper kahramanla dolu: DHCP, DNS, portlar ve TCP'ye karşı UDP! İlk sırada DHCP var — otomatik olarak adres almak. Bir kafeye girip dizüstü bilgisayarına elle sayılar yazdığını hayal et. Kâbus, değil mi? Şanslısın ki Wi-Fi'a katıldığında cihazın sadece şunu sorar: 'Hey, bana kim adres verebilir?'"
      },
      {
        en: "Who answers that call? The DHCP server — which is usually your router! It replies instantly with three essential gifts: first, an IP address leased for a limited time; second, the default gateway router so you can reach the Internet; and third, the DNS server address. Almost every home, campus, and public network works this exact way!",
        tr: "Bu çağrıya kim yanıt verir? DHCP sunucusu — genellikle senin router'ındır! Anında üç temel hediyeyle yanıt verir: birincisi, sınırlı bir süre için kiralanan bir IP adresi; ikincisi, İnternete ulaşabilmen için varsayılan ağ geçidi router'ı; ve üçüncüsü, DNS sunucu adresi. Neredeyse her ev, kampüs ve halka açık ağ tam olarak bu şekilde çalışır!"
      },
      {
        en: "Oh, wait — what about servers that host websites? Should a web server borrow a changing IP address every morning? Definitely NOT! Servers usually get a static — meaning fixed — IP address so clients can always find them in the exact same spot. Easy, clean, and reliable!",
        tr: "Ah, dur — web sitelerini barındıran sunuculara ne demeli? Bir web sunucusu her sabah değişen bir IP adresi mi ödünç almalı? Kesinlikle HAYIR! Sunucular genellikle statik — yani sabit — bir IP adresi alır, böylece istemciler onları her zaman aynı yerde bulabilir. Kolay, temiz ve güvenilir!"
      },
      {
        en: "Now meet superhero number two: DNS, the Internet's phone book! Humans are great at remembering friendly names like www.example.com. Computers, however, need numeric IP addresses! DNS — Domain Name System — translates the human name into the computer address, for example turning www.example.com into 203.0.113.10!",
        tr: "Şimdi iki numaralı süper kahramanla tanış: İnternetin telefon rehberi DNS! İnsanlar www.example.com gibi akılda kalıcı isimleri hatırlamakta harikadır. Ancak bilgisayarlar sayısal IP adreslerine ihtiyaç duyar! DNS — Alan Adı Sistemi — insan ismini bilgisayar adresine çevirir; örneğin www.example.com adresini 203.0.113.10'a dönüştürür!"
      },
      {
        en: "Could one single giant computer on Earth hold EVERY website name in the world? No way! That is why DNS is a worldwide, distributed system — no single computer holds all names. And to keep things blazing fast, answers are cached in memory, so most DNS lookups feel totally instant!",
        tr: "Dünyadaki tek bir dev bilgisayar tüm web sitesi isimlerini tutabilir mi? Asla! İşte bu yüzden DNS dünya çapında, dağıtık bir sistemdir — tüm isimleri tek bir bilgisayar tutmaz. Ve işleri şimşek gibi hızlı tutmak için yanıtlar önbelleğe (cache) alınır, böylece çoğu DNS sorgusu tamamen anlık hissedilir!"
      },
      {
        en: "Here is a super handy detective experiment from the slides! Suppose a website name will not open in your browser. Open a terminal and run ping 8.8.8.8! If ping 8.8.8.8 works fine, yet www.example.com does NOT load, guess what? Your Internet connection is totally fine — DNS is what is broken! What a cool troubleshooting trick!",
        tr: "İşte slaytlardan süper kullanışlı bir dedektiflik deneyi! Diyelim ki tarayıcında bir web sitesi adı açılmıyor. Bir terminal aç ve ping 8.8.8.8 çalıştır! Eğer ping 8.8.8.8 sorunsuz çalışıyor ama www.example.com yüklenmiyorsa bil bakalım ne var? İnternet bağlantın tamamen sağlamdır — bozulan şey DNS'tir! Ne harika bir sorun giderme numarası!"
      },
      {
        en: "Okay, superhero number three: ports! Think about it — your IP address finds the right computer on the Internet, just like a building address. But your computer runs dozens of programs at the same time! So the port number finds the exact program inside that computer — just like an apartment number inside the building!",
        tr: "Tamam, üç numaralı süper kahraman: portlar! Bir düşün — IP adresin tıpkı bir bina adresi gibi İnternette doğru bilgisayarı bulur. Ama bilgisayarın aynı anda onlarca program çalıştırır! Bu yüzden port numarası o bilgisayarın içindeki tam programı bulur — tıpkı binanın içindeki daire numarası gibi!"
      },
      {
        en: "Memorize these four famous apartment numbers — you will see them forever! Port 22 is SSH (remember Week 4!). Port 53 is DNS. Port 80 is HTTP. And port 443 is HTTPS! And when your browser has 20 tabs open at the same time, port numbers keep all those conversations neatly apart so they never mix!",
        tr: "Bu dört meşhur daire numarasını ezberle — onları sonsuza kadar göreceksin! Port 22 SSH'dir (4. haftayı hatırla!). Port 53 DNS'tir. Port 80 HTTP'dir. Ve port 443 HTTPS'tir! Ve tarayıcında aynı anda 20 sekme açık olduğunda, port numaraları tüm o konuşmaları hiç karışmayacak şekilde düzenli biçimde ayrı tutar!"
      },
      {
        en: "Now meet superhero pair number four: TCP versus UDP! Both live at Layer 4, the Transport layer, and they have totally different personalities! TCP sets up a connection with a handshake first, guarantees delivery in the exact right order, and therefore has higher overhead and moves a bit slower. Use TCP for web pages, email, files, and SSH!",
        tr: "Şimdi dört numaralı süper kahraman çiftiyle tanış: TCP'ye karşı UDP! İkisi de Katman 4'te, yani Taşıma katmanında yaşar ve tamamen farklı kişilikleri vardır! TCP önce bir el sıkışmayla (handshake) bağlantı kurar, teslimatı tam doğru sırada garanti eder ve bu yüzden daha yüksek ek yüke sahiptir ve biraz daha yavaş hareket eder. Web sayfaları, e-posta, dosyalar ve SSH için TCP kullan!"
      },
      {
        en: "UDP is the speedy rebel! It has NO handshake — it just sends! Delivery is best effort, with no guarantee and no waiting. Because overhead is tiny, UDP is super fast! Think of TCP as registered mail: slower, yet you know for sure it arrived. Think of UDP as a postcard: super fast, no guarantee! And that is why live video calls, online games, and DNS use UDP. A video call would much rather drop one lost frame than freeze waiting for a delayed one! Awesome work — Lesson 4 is yours!",
        tr: "UDP ise hızlı asi! El sıkışma YOKTUR — sadece gönderir! Teslimat en iyi çabadır (best effort); garanti yoktur, bekleme yoktur. Ek yük çok düşük olduğu için UDP süper hızlıdır! TCP'yi taahhütlü mektup gibi düşün: daha yavaştır ama ulaştığından kesin emin olursun. UDP'yi kartpostal gibi düşün: süper hızlıdır, garanti yoktur! İşte bu yüzden canlı görüntülü aramalar, çevrim içi oyunlar ve DNS UDP kullanır. Bir görüntülü arama gecikmiş bir kareyi bekleyip donmaktansa kayıp bir kareyi atmayı çok daha fazla tercih eder! Harika iş — 4. Ders senin!"
      }
    ],
    vocab: [
      {
        phrase: "by hand",
        simpleEn: "manually, doing every step yourself instead of automatically",
        examples: [
          "Nobody wants to type IP addresses by hand at every coffee shop.",
          "DHCP saves you from configuring your network settings by hand."
        ],
        tr: "elle / manuel olarak"
      },
      {
        phrase: "leased for a limited time",
        simpleEn: "borrowed temporarily before returning to the pool",
        examples: [
          "A DHCP server gives your laptop an IP address leased for a limited time.",
          "Unlike a static server address, your phone's IP is leased for a limited time."
        ],
        tr: "sınırlı bir süre için kiralanmış"
      },
      {
        phrase: "in the exact same spot",
        simpleEn: "always located at the same fixed address",
        examples: [
          "Servers use static IPs so clients always find them in the exact same spot.",
          "A fixed address keeps the campus mail server in the exact same spot."
        ],
        tr: "tam olarak aynı yerde"
      },
      {
        phrase: "phone book",
        simpleEn: "a directory that maps people's or sites' names to contact numbers",
        examples: [
          "Engineers call DNS the Internet's phone book.",
          "Without this phone book, you would have to memorize IP numbers."
        ],
        tr: "telefon rehberi"
      },
      {
        phrase: "blazing fast",
        simpleEn: "extremely quick, almost instant",
        examples: [
          "Caching DNS answers makes website lookups blazing fast.",
          "UDP keeps live online games blazing fast."
        ],
        tr: "şimşek gibi hızlı"
      },
      {
        phrase: "keep apart",
        simpleEn: "to separate different items or conversations so they do not mix",
        examples: [
          "Port numbers keep 20 open browser tabs neatly apart.",
          "Different ports keep SSH and HTTPS traffic apart on the same server."
        ],
        tr: "birbirinden ayrı tutmak"
      },
      {
        phrase: "best effort",
        simpleEn: "trying to deliver data fast without promising 100% arrival",
        examples: [
          "UDP uses best effort delivery with no handshake.",
          "Live voice calls work fine with best effort delivery."
        ],
        tr: "en iyi çaba (garantisiz teslimat)"
      },
      {
        phrase: "registered mail",
        simpleEn: "a postal service that tracks letters and confirms they arrived",
        examples: [
          "TCP works like registered mail because delivery is guaranteed and in order.",
          "When sending important files, you want registered mail, not a postcard."
        ],
        tr: "taahhütlü mektup / kayıtlı posta"
      },
      {
        phrase: "would rather",
        simpleEn: "to prefer one choice clearly over another choice",
        examples: [
          "A live video call would rather lose a frame than wait for a delayed one.",
          "Most users would rather have fast audio than a frozen video screen."
        ],
        tr: "tercih etmek / -mayı yeğlemek"
      }
    ],
    miniStory: {
      intro: "Say hello to Sarp! Ready to solve a mystery with DHCP, DNS, ports, TCP, and UDP? Shout every answer out loud!",
      introTr: "Sarp'a merhaba de! DHCP, DNS, portlar, TCP ve UDP ile bir gizemi çözmeye hazır mısın? Her cevabı sesli söyle!",
      beats: [
        {
          type: "statement",
          en: "Yesterday evening, Sarp joined the library Wi-Fi with his laptop and got a brand-new IP address, gateway router, and DNS address automatically.",
          tr: "Dün akşam Sarp dizüstü bilgisayarıyla kütüphane Wi-Fi'ına bağlandı ve otomatik olarak yepyeni bir IP adresi, ağ geçidi router'ı ve DNS adresi aldı."
        },
        {
          type: "qa",
          q: "Which helpful system gave Sarp those three settings automatically?",
          qTr: "Bu üç ayarı Sarp'a otomatik olarak hangi yardımcı sistem verdi?",
          a: "DHCP! Usually the router acts as the DHCP server and leases the IP for a limited time.",
          aTr: "DHCP! Genellikle router DHCP sunucusu olarak davranır ve IP'yi sınırlı bir süre için kiralar."
        },
        {
          type: "statement",
          en: "Suddenly, Sarp tried to open www.example.com — and NOTHING loaded! He panicked for two seconds, then ran ping 8.8.8.8 in his terminal.",
          tr: "Birdenbire Sarp www.example.com'u açmaya çalıştı — ve HİÇBİR şey yüklenmedi! İki saniye panikledi, sonra terminalinde ping 8.8.8.8 çalıştırdı."
        },
        {
          type: "qa",
          q: "Amazingly, ping 8.8.8.8 worked perfectly! So was the Internet broken, or was DNS broken?",
          qTr: "Şaşırtıcı biçimde ping 8.8.8.8 mükemmel çalıştı! Peki İnternet mi bozuktu yoksa DNS mi?",
          a: "DNS was broken! If ping 8.8.8.8 works but a website name does not, the Internet itself is completely fine.",
          aTr: "DNS bozuktu! Eğer ping 8.8.8.8 çalışıyor ama web sitesi adı açılmıyorsa İnternetin kendisi tamamen sağlamdır."
        },
        {
          type: "statement",
          en: "After restarting DNS, www.example.com turned into 203.0.113.10 in a flash because the lookup answer was cached!",
          tr: "DNS'i yeniden başlattıktan sonra sorgu yanıtı önbellekte olduğu için www.example.com bir anda 203.0.113.10'a dönüştü!"
        },
        {
          type: "qa",
          q: "Does one single giant computer in the world store every DNS name?",
          qTr: "Dünyadaki tek bir dev bilgisayar her DNS ismini saklar mı?",
          a: "No! DNS is a worldwide, distributed system — no single computer holds all names.",
          aTr: "Hayır! DNS dünya çapında, dağıtık bir sistemdir — tüm isimleri tek bir bilgisayar tutmaz."
        },
        {
          type: "statement",
          en: "Next, Sarp opened 20 browser tabs, started an SSH session to a lab server, and checked a secure HTTPS page at the same time.",
          tr: "Sonra Sarp aynı anda 20 tarayıcı sekmesi açtı, laboratuvar sunucusuna bir SSH oturumu başlattı ve güvenli bir HTTPS sayfasını kontrol etti."
        },
        {
          type: "qa",
          q: "Which apartment number — port — did SSH use, and which port did HTTPS use?",
          qTr: "SSH hangi daire numarasını — portu — kullandı ve HTTPS hangi portu kullandı?",
          a: "SSH used port 22, and HTTPS used port 443! (DNS is 53 and HTTP is 80.)",
          aTr: "SSH 22 numaralı portu ve HTTPS 443 numaralı portu kullandı! (DNS 53 ve HTTP 80'dir.)"
        },
        {
          type: "statement",
          en: "Sarp downloaded a critical homework PDF over the web. He definitely did NOT want any missing pages or scrambled order!",
          tr: "Sarp web üzerinden kritik bir ödev PDF'i indirdi. Kesinlikle eksik sayfa ya da karışık sıra İSTEMİYORDU!"
        },
        {
          type: "qa",
          q: "Did that file download use TCP like registered mail, or UDP like a postcard?",
          qTr: "O dosya indirme işlemi taahhütlü mektup gibi TCP'yi mi yoksa kartpostal gibi UDP'yi mi kullandı?",
          a: "TCP! It shakes hands first and guarantees every byte arrives in exact order.",
          aTr: "TCP! Önce el sıkışır ve her baytın tam sırada ulaştığını garanti eder."
        },
        {
          type: "statement",
          en: "Ten minutes later, Sarp joined a live video call with his study group and played a quick online game during the break.",
          tr: "On dakika sonra Sarp çalışma grubuyla canlı bir görüntülü aramaya katıldı ve molada hızlı bir çevrim içi oyun oynadı."
        },
        {
          type: "qa",
          q: "Do live video calls and online games choose TCP or UDP?",
          qTr: "Canlı görüntülü aramalar ve çevrim içi oyunlar TCP'yi mi yoksa UDP'yi mi seçer?",
          a: "UDP! Low delay matters way more — a video call prefers one lost frame over a delayed one.",
          aTr: "UDP! Düşük gecikme çok daha önemlidir — bir görüntülü arama gecikmiş bir kare yerine kayıp bir kareyi tercih eder."
        },
        {
          type: "statement",
          en: "Finally, Sarp wondered why his university's main web server didn't change its IP address every Tuesday morning like his phone did.",
          tr: "Sonunda Sarp üniversitesinin ana web sunucusunun neden telefonu gibi her salı sabahı IP adresini değiştirmediğini merak etti."
        },
        {
          type: "qa",
          q: "Do servers usually get a leased dynamic IP or a static fixed IP?",
          qTr: "Sunucular genellikle kiralık dinamik IP mi yoksa statik sabit IP mi alır?",
          a: "A static fixed IP! That way, everybody can always find the server in the exact same spot.",
          aTr: "Statik sabit bir IP! Böylece herkes sunucuyu her zaman tam olarak aynı yerde bulabilir."
        },
        {
          type: "statement",
          en: "Sarp closed his terminal like a networking pro — DHCP, DNS, ports, TCP, and UDP all clicked into place!",
          tr: "Sarp terminalini bir ağ profesyoneli gibi kapattı — DHCP, DNS, portlar, TCP ve UDP'nin hepsi yerli yerine oturdu!"
        }
      ]
    },
    pov: {
      intro: "Listen to Sarp's library evening in Past, Present, and Future! Pay attention to the highlighted verb changes!",
      introTr: "Sarp'ın kütüphane akşamını Geçmiş, Şimdiki ve Gelecek zamanda dinle! Vurgulanan fiil değişimlerine dikkat et!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last night, Sarp [[joined]] the library Wi-Fi, and DHCP [[leased]] him an IP address automatically.",
              tr: "Dün gece Sarp kütüphane Wi-Fi'ına bağlandı ve DHCP ona otomatik olarak bir IP adresi kiraladı."
            },
            {
              en: "When a website [[failed]] to load, he [[ran]] ping 8.8.8.8 and [[discovered]] DNS was broken.",
              tr: "Bir web sitesi yüklenemediğinde ping 8.8.8.8 çalıştırdı ve DNS'in bozuk olduğunu keşfetti."
            },
            {
              en: "Once DNS [[recovered]], it [[translated]] www.example.com to an IP address in milliseconds using cache.",
              tr: "DNS düzeldiğinde önbelleği kullanarak www.example.com adresini milisaniyeler içinde bir IP adresine çevirdi."
            },
            {
              en: "His laptop [[opened]] twenty browser tabs while ports [[kept]] SSH, DNS, HTTP, and HTTPS separate.",
              tr: "Dizüstü bilgisayarı yirmi tarayıcı sekmesi açarken portlar SSH, DNS, HTTP ve HTTPS'i ayrı tuttu."
            },
            {
              en: "His file download [[used]] TCP like registered mail so every single byte [[arrived]] in order.",
              tr: "Dosya indirmesi taahhütlü mektup gibi TCP kullandı, böylece her tek bayt sırayla ulaştı."
            },
            {
              en: "Later, his live video call [[chose]] UDP like a fast postcard to avoid annoying delays.",
              tr: "Daha sonra canlı görüntülü araması sinir bozucu gecikmeleri önlemek için hızlı bir kartpostal gibi UDP'yi seçti."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Şimdiki / Geniş Zaman",
          segments: [
            {
              en: "Whenever Sarp [[joins]] campus Wi-Fi, DHCP [[gives]] him an IP, gateway router, and DNS address.",
              tr: "Sarp ne zaman kampüs Wi-Fi'ına bağlansa DHCP ona bir IP, ağ geçidi router'ı ve DNS adresi verir."
            },
            {
              en: "If ping 8.8.8.8 [[works]] while a site name [[fails]], he [[knows]] DNS is the problem.",
              tr: "Eğer bir site adı açılmazken ping 8.8.8.8 çalışıyorsa sorunun DNS olduğunu bilir."
            },
            {
              en: "Because DNS [[caches]] answers worldwide, most lookups [[feel]] instant to users.",
              tr: "DNS yanıtları dünya çapında önbelleğe aldığı için çoğu sorgu kullanıcılara anlık hissedilir."
            },
            {
              en: "Port numbers [[act]] like apartment numbers: 22 [[is]] SSH, 53 DNS, 80 HTTP, and 443 HTTPS.",
              tr: "Port numaraları daire numaraları gibi davranır: 22 SSH, 53 DNS, 80 HTTP ve 443 HTTPS'tir."
            },
            {
              en: "Web pages and SSH [[rely]] on TCP because they [[need]] guaranteed, in-order delivery.",
              tr: "Web sayfaları ve SSH garantili, sıralı teslimata ihtiyaç duydukları için TCP'ye güvenir."
            },
            {
              en: "Video calls and games [[prefer]] UDP because a lost frame [[hurts]] less than a delayed one.",
              tr: "Görüntülü aramalar ve oyunlar UDP'yi tercih eder çünkü kayıp bir kare gecikmiş olandan daha az zarar verir."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, when Sarp [[joins]] the lab Wi-Fi, DHCP [[will hand]] him a fresh leased IP automatically.",
              tr: "Yarın Sarp laboratuvar Wi-Fi'ına bağlandığında DHCP ona otomatik olarak yeni bir kiralık IP verecek."
            },
            {
              en: "If a website [[refuses]] to open, he [[will test]] ping 8.8.8.8 first to check DNS.",
              tr: "Bir web sitesi açılmayı reddederse DNS'i kontrol etmek için önce ping 8.8.8.8'i test edecek."
            },
            {
              en: "The distributed DNS system [[will translate]] domain names into numeric IPs behind the scenes.",
              tr: "Dağıtık DNS sistemi perde arkasında alan adlarını sayısal IP'lere çevirecek."
            },
            {
              en: "On the midterm, Sarp [[will match]] ports 22, 53, 80, and 443 without a single hesitation.",
              tr: "Ara sınavda Sarp 22, 53, 80 ve 443 portlarını hiç tereddüt etmeden eşleştirecek."
            },
            {
              en: "He [[will pick]] TCP for web, email, files, and SSH whenever reliable order matters.",
              tr: "Güvenilir sıranın önemli olduğu her yerde web, e-posta, dosyalar ve SSH için TCP'yi seçecek."
            },
            {
              en: "And he [[will pick]] UDP for live video, games, and DNS whenever speed beats perfection.",
              tr: "Ve hızın mükemmelliği yendiği her yerde canlı video, oyunlar ve DNS için UDP'yi seçecek."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What three things does a DHCP server hand to your device, and how are servers addressed differently?",
        qTr: "Bir DHCP sunucusu cihazına hangi üç şeyi verir ve sunucular nasıl farklı adreslenir?",
        a: "DHCP gives: (1) an IP address leased for a limited time, (2) the gateway (router to reach the Internet), and (3) the DNS server address. Servers usually receive a static (fixed) IP address so clients can always find them.",
        aTr: "DHCP şunları verir: (1) sınırlı süre kiralanmış bir IP adresi, (2) ağ geçidi (İnternete ulaşan router) ve (3) DNS sunucu adresi. Sunucular genellikle istemcilerin onları hep bulabilmesi için statik (sabit) bir IP adresi alır."
      },
      {
        q: "If ping 8.8.8.8 succeeds but www.example.com does not load, what is broken — and what are ports 22, 53, 80, and 443?",
        qTr: "ping 8.8.8.8 başarılı olup www.example.com yüklenmiyorsa ne bozuktur — ve 22, 53, 80, 443 portları nedir?",
        a: "DNS is broken — the Internet connection itself is working fine. Port numbers identify the program on a computer (IP = building, port = apartment): 22 = SSH, 53 = DNS, 80 = HTTP, 443 = HTTPS.",
        aTr: "DNS bozuktur — İnternet bağlantısının kendisi sorunsuz çalışıyordur. Port numaraları bilgisayardaki programı tanımlar (IP = bina, port = daire): 22 = SSH, 53 = DNS, 80 = HTTP, 443 = HTTPS."
      },
      {
        q: "Compare TCP and UDP using connection, delivery, overhead, analogy, and typical uses.",
        qTr: "TCP ve UDP'yi bağlantı, teslimat, ek yük, benzetme ve tipik kullanımlar açısından karşılaştır.",
        a: "TCP: handshake first, guaranteed in-order delivery, higher overhead/slower, registered mail analogy — used for web, email, files, SSH. UDP: no handshake, best effort, low overhead/fast, postcard analogy — used for video calls, games, DNS.",
        aTr: "TCP: önce el sıkışma, garantili sıralı teslimat, yüksek ek yük/yavaş, taahhütlü mektup benzetmesi — web, e-posta, dosyalar, SSH. UDP: el sıkışma yok, en iyi çaba, düşük ek yük/hızlı, kartpostal benzetmesi — görüntülü aramalar, oyunlar, DNS."
      }
    ]
  },

  /* =====================================================================
   * LESSON 5 — HTTP, CDNs & Net Tools (Slides 21–30)
   * Mini-Story character: Lina
   * ===================================================================== */
  {
    id: 5,
    shortTitle: "HTTP, CDNs & Net Tools",
    title: "HTTP, CDNs, Performance, Security & Net Tools",
    subtitle: "Read real HTTP messages, make the web fly with CDNs and low latency, spot classic network attacks, and master the six Linux commands every engineer uses.",
    slideRange: "Slides 21–30 (Main Lecture)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Woohoo! Welcome to the final lesson of Week 10 — Lesson 5! Here everything snaps together: HTTP, CDNs, speed, security, and real terminal commands! Let's start with HTTP. HTTP is a simple, text-based, request–response protocol where the client always asks first. Your browser sends something like 'GET /index.html HTTP/1.1' with 'Host: www.example.com'. The server answers 'HTTP/1.1 200 OK', 'Content-Type: text/html', and the HTML of the page!",
        tr: "Harika! 10. haftanın son dersine — 5. Derse — hoş geldin! Burada her şey yerine oturuyor: HTTP, CDN'ler, hız, güvenlik ve gerçek terminal komutları! HTTP ile başlayalım. HTTP, istemcinin her zaman önce sorduğu basit, metin tabanlı bir istek–yanıt protokolüdür. Tarayıcın 'Host: www.example.com' ile birlikte 'GET /index.html HTTP/1.1' gibi bir şey gönderir. Sunucu 'HTTP/1.1 200 OK', 'Content-Type: text/html' ve sayfanın HTML'i ile yanıt verir!"
      },
      {
        en: "Remember one big word about HTTP: it is stateless! That means every single request is independent — the server does not automatically remember your previous request! And inside HTTP requests you use four classic methods: GET to read data, POST to send or create data, PUT to update data, and DELETE to remove data!",
        tr: "HTTP hakkında büyük bir kelimeyi hatırla: durumsuzdur (stateless)! Yani her bir istek bağımsızdır — sunucu önceki isteğini otomatik olarak hatırlamaz! Ve HTTP isteklerinde dört klasik yöntem kullanırsın: veri okumak için GET, veri göndermek veya oluşturmak için POST, veri güncellemek için PUT ve veri silmek için DELETE!"
      },
      {
        en: "And when the server answers, it always sends a status code! Learn the four families right now: 2xx means success, like 200 OK. 3xx means redirect, like 301 Moved. 4xx means client error, like 404 Not Found. 5xx means server error, like 500! Easy memory trick: a 404 is usually YOUR mistake — wrong address — while a 500 is the SERVER's fault!",
        tr: "Ve sunucu yanıt verdiğinde her zaman bir durum kodu gönderir! Dört aileyi hemen öğren: 2xx başarı demektir, 200 OK gibi. 3xx yönlendirme demektir, 301 Moved (Taşındı) gibi. 4xx istemci hatası demektir, 404 Not Found (Bulunamadı) gibi. 5xx sunucu hatası demektir, 500 gibi! Kolay ezber numarası: 404 genellikle SENİN hatandır — yanlış adres — 500 ise SUNUCUNUN suçudur!"
      },
      {
        en: "Now, why does the Web feel so blazing fast even when a company's main server is across the ocean? Because of CDNs — Content Delivery Networks! One server in one country creates delay for distant users. A CDN keeps copies of images, videos, and scripts in hundreds of locations so you are served from the nearest edge! Famous examples are Cloudflare, Akamai, and Amazon CloudFront, and streaming services even put servers inside ISPs.",
        tr: "Peki bir şirketin ana sunucusu okyanusun ötesindeyken Web neden şimşek gibi hızlı hissedilir? CDN'ler — İçerik Dağıtım Ağları — sayesinde! Tek bir ülkedeki tek bir sunucu uzak kullanıcılar için gecikme yaratır. Bir CDN görsellerin, videoların ve betiklerin kopyalarını yüzlerce konumda tutar, böylece sana en yakın uç noktadan (edge) hizmet verilir! Ünlü örnekler Cloudflare, Akamai ve Amazon CloudFront'tur; yayın platformları ISP'lerin içine bile sunucu koyar."
      },
      {
        en: "Even cooler: edge computing runs code near the user too — not just storing static files! And what are the three big benefits of CDNs and edge? Lower delay for users, less load on the origin server, and better resistance to attacks! Pretty smart engineering, right?",
        tr: "Daha da havalısı: uç bilişim (edge computing) sadece statik dosya saklamakla kalmaz, kullanıcının yakınında kod da çalıştırır! Peki CDN'lerin ve edge'in üç büyük faydası nedir? Kullanıcılar için daha düşük gecikme, kaynak sunucuda daha az yük ve saldırılara karşı daha iyi dayanıklılık! Oldukça akıllıca mühendislik, değil mi?"
      },
      {
        en: "Next, never mix up bandwidth and latency! Bandwidth is how much data travels per second, measured in Mbit/s — picture a wide highway with many lanes. Latency is how long ONE message takes to arrive, measured in milliseconds — picture a short highway with less distance! Big downloads need bandwidth, while gaming and video calls need low latency!",
        tr: "Sonra, bant genişliği (bandwidth) ile gecikmeyi (latency) asla karıştırma! Bant genişliği saniyede ne kadar veri gittiğidir, Mbit/s ile ölçülür — çok şeritli geniş bir otoyol hayal et. Gecikme ise TEK bir mesajın ulaşmasının ne kadar sürdüğüdür, milisaniye ile ölçülür — daha kısa mesafeli kısa bir otoyol hayal et! Büyük indirmeler bant genişliğine, oyunlar ve görüntülü aramalar ise düşük gecikmeye ihtiyaç duyar!"
      },
      {
        en: "Watch out for the classic exam math trap: little b is NOT big B! One bit is smaller than one byte — 8 times smaller! So 1 Mbit/s equals 125 kB/s, and a 100 Mbit/s line equals about 12.5 MB/s! Remember to divide by 8 when turning megabits into megabytes per second!",
        tr: "Klasik sınav matematiği tuzağına dikkat et: küçük b, büyük B DEĞİLDİR! Bir bit bir bayttan küçüktür — 8 kat küçük! Yani 1 Mbit/s eşittir 125 kB/s ve 100 Mbit/s'lik bir hat yaklaşık 12,5 MB/s eder! Megabiti saniyedeki megabayta çevirirken 8'e bölmeyi unutma!"
      },
      {
        en: "Now let's glance at security — because networks are an attack surface! Four classic threats to know today (we will dive deep in Week 14 cybersecurity): Eavesdropping means reading traffic on open Wi-Fi. Man-in-the-middle means an attacker sits secretly between you and the server. DDoS means thousands of machines flood a server until it cannot answer. And phishing is a fake site pretending to be the real one! Basic defences? HTTPS everywhere, firewalls, updated software, and staying protected on untrusted networks!",
        tr: "Şimdi güvenliğe kısaca göz atalım — çünkü ağlar bir saldırı yüzeyidir! Bugün bilmen gereken dört klasik tehdit (14. hafta siber güvenlikte derinlemesine ineceğiz): Gizli dinleme (eavesdropping), açık Wi-Fi'da trafiği okumaktır. Araya girme (man-in-the-middle), bir saldırganın gizlice seninle sunucu arasına oturmasıdır. DDoS, binlerce makinenin bir sunucuyu yanıt veremeyecek hâle gelene kadar boğmasıdır. Oltalama (phishing) ise gerçek site gibi görünen sahte bir sitedir! Temel savunmalar? Her yerde HTTPS, güvenlik duvarları, güncel yazılımlar ve güvenilmeyen ağlarda korunmak!"
      },
      {
        en: "Time to open your toolbox — the six Linux network commands every engineer loves! First, ip addr shows your IP addresses (on Windows: ipconfig). Second, ping -c 4 HOST checks reachability and latency (Windows: ping -n 4). Third, nslookup NAME asks DNS for an IP address. Fourth, traceroute HOST shows the routers — the hops — along the way (Windows: tracert). Fifth, curl URL sends an HTTP request straight from your terminal (with curl -I you check status lines like 200 or 301, and REST APIs return JSON!). Sixth, ssh user@host logs in remotely on port 22!",
        tr: "Alet çantanı açma zamanı — her mühendisin sevdiği altı Linux ağ komutu! Birincisi, ip addr IP adreslerini gösterir (Windows'ta: ipconfig). İkincisi, ping -c 4 HOST erişilebilirliği ve gecikmeyi kontrol eder (Windows'ta: ping -n 4). Üçüncüsü, nslookup NAME bir IP adresi için DNS'e sorar. Dördüncüsü, traceroute HOST yol üzerindeki yönlendiricileri — sekmeleri (hops) — gösterir (Windows'ta: tracert). Beşincisi, curl URL doğrudan terminalinden HTTP isteği gönderir (curl -I ile 200 veya 301 gibi durum satırlarını kontrol edersin ve REST API'ler JSON döndürür!). Altıncısı, ssh user@host 22 numaralı porttan uzaktan oturum açar!"
      },
      {
        en: "Before we wrap up, let's ace the four Check Your Understanding questions from Slide 28! One: which OSI layer handles IP addressing and routing? Layer 3 — Network! Two: live video call, TCP or UDP? UDP, because low delay matters more than recovering every lost packet! Three: what turns www.example.com into an IP address? DNS! Four: what transport protocol does HTTP/3 use? QUIC, which is built on UDP — NOT TCP! Next week in Week 11, we jump into AI, machine learning, neural networks, and LLMs. You did AMAZING this week — give yourself a huge high five!",
        tr: "Bitirmeden önce 28. Slayttaki dört 'Anladığını Kontrol Et' sorusunu tam puanla geçelim! Bir: IP adresleme ve yönlendirmeyi hangi OSI katmanı yönetir? Katman 3 — Ağ (Network)! İki: canlı görüntülü arama, TCP mi UDP mi? UDP, çünkü düşük gecikme her kayıp paketi kurtarmaktan daha önemlidir! Üç: www.example.com'u IP adresine ne çevirir? DNS! Dört: HTTP/3 hangi taşıma protokolünü kullanır? TCP üzerine değil, UDP üzerine kurulu QUIC! Gelecek hafta 11. haftada yapay zekâ, makine öğrenmesi, sinir ağları ve LLM'lere atlıyoruz. Bu hafta HARİKA iş çıkardın — kendine kocaman bir beşlik çak!"
      }
    ],
    vocab: [
      {
        phrase: "always asks first",
        simpleEn: "starts every exchange before waiting for a reply",
        examples: [
          "HTTP is request–response: the client always asks first.",
          "Your browser always asks first by sending a GET request."
        ],
        tr: "her zaman ilk soran taraf olmak"
      },
      {
        phrase: "served from the nearest edge",
        simpleEn: "delivered from a nearby CDN server instead of a far-away origin",
        examples: [
          "With a CDN, videos and images are served from the nearest edge.",
          "Users across Europe feel lower delay when served from the nearest edge."
        ],
        tr: "en yakın uç noktadan (edge) sunulmak"
      },
      {
        phrase: "less load on",
        simpleEn: "fewer requests or less heavy work hitting a machine",
        examples: [
          "Caching files at a CDN puts much less load on the origin server.",
          "Static copies mean less load on the company's main data center."
        ],
        tr: "... üzerinde daha az yük"
      },
      {
        phrase: "wide highway",
        simpleEn: "a way to picture high bandwidth carrying lots of data at once",
        examples: [
          "Bandwidth is like a wide highway with many lanes for big downloads.",
          "A wide highway helps move huge files quickly per second."
        ],
        tr: "geniş otoyol"
      },
      {
        phrase: "watch out for",
        simpleEn: "be careful about a common mistake or trap",
        examples: [
          "Watch out for the bit versus byte trap: 100 Mbit/s is about 12.5 MB/s.",
          "Always watch out for phishing sites on untrusted networks."
        ],
        tr: "dikkatli olmak / tetikte olmak"
      },
      {
        phrase: "attack surface",
        simpleEn: "all the places where an attacker can try to break into a system",
        examples: [
          "Because networks connect everywhere, they create a big attack surface.",
          "Keeping software updated helps shrink your attack surface."
        ],
        tr: "saldırı yüzeyi"
      },
      {
        phrase: "flood a server",
        simpleEn: "overwhelm a server with huge numbers of fake requests at once",
        examples: [
          "In a DDoS attack, thousands of machines flood a server until it stops answering.",
          "CDNs help protect websites when attackers try to flood a server."
        ],
        tr: "bir sunucuyu istek yağmuruna tutmak / boğmak"
      },
      {
        phrase: "along the way",
        simpleEn: "at each stop between the starting point and the destination",
        examples: [
          "The traceroute command shows every router along the way.",
          "Counting hops along the way helps locate slow links."
        ],
        tr: "yol boyunca"
      },
      {
        phrase: "snaps together",
        simpleEn: "connects cleanly so the whole picture suddenly makes sense",
        examples: [
          "In Lesson 5, every networking concept snaps together cleanly.",
          "When you run curl and nslookup yourself, the theory snaps together."
        ],
        tr: "yerli yerine oturmak"
      }
    ],
    miniStory: {
      intro: "Last Mini-Story of Week 10! Meet Lina — answer fast, loud, and with full energy!",
      introTr: "10. Haftanın son Mini-Hikâyesi! Lina ile tanış — hızlı, sesli ve tam enerjiyle cevapla!",
      beats: [
        {
          type: "statement",
          en: "Yesterday afternoon, Lina typed a slightly wrong address into her browser and immediately saw a big '404 Not Found' error!",
          tr: "Dün öğleden sonra Lina tarayıcısına biraz yanlış bir adres yazdı ve hemen kocaman bir '404 Not Found' hatası gördü!"
        },
        {
          type: "qa",
          q: "Was the 404 error usually Lina's mistake or the server's fault?",
          qTr: "404 hatası genellikle Lina'nın hatası mıydı yoksa sunucunun suçu mu?",
          a: "Lina's mistake! 4xx codes are client errors (like 404 Not Found); 5xx codes like 500 are the server's fault!",
          aTr: "Lina'nın hatasıydı! 4xx kodları istemci hatalarıdır (404 Not Found gibi); 500 gibi 5xx kodları sunucunun suçudur!"
        },
        {
          type: "statement",
          en: "Once Lina fixed the address, her browser sent GET /index.html HTTP/1.1 and got back 200 OK with the HTML page!",
          tr: "Lina adresi düzelttikten sonra tarayıcısı GET /index.html HTTP/1.1 gönderdi ve HTML sayfasıyla birlikte 200 OK aldı!"
        },
        {
          type: "qa",
          q: "Which HTTP method reads data, and which method creates new data?",
          qTr: "Hangi HTTP yöntemi veri okur ve hangi yöntem yeni veri oluşturur?",
          a: "GET reads data, and POST sends or creates data! (PUT updates, DELETE removes.)",
          aTr: "GET veri okur, POST ise veri gönderir veya oluşturur! (PUT günceller, DELETE siler.)"
        },
        {
          type: "statement",
          en: "Next, Lina streamed a 4K concert video from a site hosted in Tokyo — yet it started playing instantly in Turkey with almost zero delay!",
          tr: "Sonra Lina Tokyo'da barındırılan bir siteden 4K konser videosu izledi — ama Türkiye'de neredeyse sıfır gecikmeyle anında oynamaya başladı!"
        },
        {
          type: "qa",
          q: "Did the video travel all the way from Tokyo every time, or from a nearby CDN edge server?",
          qTr: "Video her seferinde ta Tokyo'dan mı geldi yoksa yakındaki bir CDN edge sunucusundan mı?",
          a: "From a nearby CDN edge server! CDNs like Cloudflare, Akamai, and Amazon CloudFront store copies close to users.",
          aTr: "Yakındaki bir CDN edge sunucusundan! Cloudflare, Akamai ve Amazon CloudFront gibi CDN'ler kopyaları kullanıcılara yakın saklar."
        },
        {
          type: "statement",
          en: "Lina bragged to her brother: 'My 100 Mbit/s connection downloads 100 megabytes every single second!'",
          tr: "Lina kardeşine övündü: 'Benim 100 Mbit/s bağlantım her saniye 100 megabayt indiriyor!'"
        },
        {
          type: "qa",
          q: "Wait a second — does 100 Mbit/s equal 100 MB/s or about 12.5 MB/s?",
          qTr: "Bir saniye — 100 Mbit/s, 100 MB/s'ye mi yoksa yaklaşık 12,5 MB/s'ye mi eşittir?",
          a: "About 12.5 MB/s! Little b is bits, big B is bytes — 1 Mbit/s is only 125 kB/s!",
          aTr: "Yaklaşık 12,5 MB/s! Küçük b bit, büyük B bayttır — 1 Mbit/s sadece 125 kB/s'dir!"
        },
        {
          type: "statement",
          en: "Suddenly, thousands of hijacked computers started flooding Lina's favorite game server with fake traffic until nobody could log in!",
          tr: "Birdenbire ele geçirilmiş binlerce bilgisayar, kimse giriş yapamayana kadar Lina'nın en sevdiği oyun sunucusunu sahte trafikle boğmaya başladı!"
        },
        {
          type: "qa",
          q: "Is flooding a server with thousands of machines called phishing or DDoS?",
          qTr: "Bir sunucuyu binlerce makineyle boğmaya phishing mi yoksa DDoS mu denir?",
          a: "DDoS! Phishing is a fake site pretending to be the real one, while eavesdropping reads traffic on open Wi-Fi.",
          aTr: "DDoS! Phishing gerçekmiş gibi davranan sahte bir sitedir; eavesdropping ise açık Wi-Fi'da trafiği okumaktır."
        },
        {
          type: "statement",
          en: "Lina opened her Linux terminal to investigate! She ran nslookup google.com, ping -c 4 google.com, and traceroute google.com to inspect every hop along the way.",
          tr: "Lina araştırmak için Linux terminalini açtı! Yol boyunca her sekmeyi incelemek için nslookup google.com, ping -c 4 google.com ve traceroute google.com çalıştırdı."
        },
        {
          type: "qa",
          q: "Which command shows the routers along the way — traceroute or ip addr?",
          qTr: "Yol üzerindeki router'ları hangi komut gösterir — traceroute mu yoksa ip addr mı?",
          a: "traceroute (tracert on Windows)! ip addr (ipconfig on Windows) shows your own IP addresses.",
          aTr: "traceroute (Windows'ta tracert)! ip addr (Windows'ta ipconfig) kendi IP adreslerini gösterir."
        },
        {
          type: "statement",
          en: "Finally, Lina's professor dropped a bonus exam question: 'Which transport protocol does HTTP/3 use?'",
          tr: "Sonunda Lina'nın hocası bir bonus sınav sorusu sordu: 'HTTP/3 hangi taşıma protokolünü kullanır?'"
        },
        {
          type: "qa",
          q: "Does HTTP/3 run on TCP or on QUIC built over UDP?",
          qTr: "HTTP/3 TCP üzerinde mi çalışır yoksa UDP üzerine kurulu QUIC üzerinde mi?",
          a: "QUIC, built on UDP — NOT TCP! That reduces delay and makes modern web pages even snappier.",
          aTr: "UDP üzerine kurulu QUIC — TCP DEĞİL! Bu gecikmeyi azaltır ve modern web sayfalarını daha da seri yapar."
        },
        {
          type: "statement",
          en: "Lina nailed the bonus question with a victory dance — she was completely ready for Week 10's exam and excited for Week 11 AI!",
          tr: "Lina bonus soruyu bir zafer dansıyla tam on ikiden vurdu — 10. haftanın sınavına tamamen hazırdı ve 11. hafta yapay zekâ konusu için heyecanlıydı!"
        }
      ]
    },
    pov: {
      intro: "Experience Lina's story in Past, Present, and Future! Hear how the verb patterns lock in naturally!",
      introTr: "Lina'nın hikâyesini Geçmiş, Şimdiki ve Gelecek zamanda deneyimle! Fiil kalıplarının nasıl doğal oturduğunu duy!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Lina [[got]] a 404 Not Found error until she [[fixed]] the wrong address.",
              tr: "Dün Lina yanlış adresi düzeltene kadar bir 404 Not Found hatası aldı."
            },
            {
              en: "Her browser [[sent]] a GET request and [[received]] 200 OK with HTML from a stateless server.",
              tr: "Tarayıcısı bir GET isteği gönderdi ve durumsuz bir sunucudan HTML ile 200 OK aldı."
            },
            {
              en: "A CDN [[served]] her concert video from the nearest edge, cutting delay and origin load.",
              tr: "Bir CDN konser videosunu en yakın uç noktadan sunarak gecikmeyi ve kaynak sunucu yükünü azalttı."
            },
            {
              en: "Her brother [[reminded]] her that 100 Mbit/s [[gave]] about 12.5 MB/s, not 100 MB/s.",
              tr: "Kardeşi ona 100 Mbit/s'nin 100 MB/s değil yaklaşık 12,5 MB/s verdiğini hatırlattı."
            },
            {
              en: "When attackers [[flooded]] a game server with a DDoS attack, she [[learned]] how defences protect traffic.",
              tr: "Saldırganlar bir oyun sunucusunu DDoS saldırısıyla boğduğunda savunmaların trafiği nasıl koruduğunu öğrendi."
            },
            {
              en: "Finally, she [[ran]] ip addr, ping, nslookup, traceroute, curl, and ssh to explore the real network.",
              tr: "Sonunda gerçek ağı keşfetmek için ip addr, ping, nslookup, traceroute, curl ve ssh çalıştırdı."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Şimdiki / Geniş Zaman",
          segments: [
            {
              en: "Whenever Lina [[types]] a wrong URL path, the server [[answers]] with 404 Not Found.",
              tr: "Lina ne zaman yanlış bir yol yazsa sunucu 404 Not Found ile yanıt verir."
            },
            {
              en: "HTTP [[uses]] GET, POST, PUT, and DELETE, and every request [[stays]] completely stateless.",
              tr: "HTTP GET, POST, PUT ve DELETE yöntemlerini kullanır ve her istek tamamen durumsuz kalır."
            },
            {
              en: "CDNs [[store]] copies worldwide so users [[enjoy]] lower delay and better attack resistance.",
              tr: "CDN'ler kopyaları dünya çapında saklar, böylece kullanıcılar daha düşük gecikmenin ve daha iyi saldırı dayanıklılığının tadını çıkarır."
            },
            {
              en: "Bandwidth [[measures]] Mbit/s like a wide highway, while latency [[measures]] milliseconds like distance.",
              tr: "Bant genişliği geniş bir otoyol gibi Mbit/s ölçerken gecikme mesafe gibi milisaniye ölçer."
            },
            {
              en: "HTTPS everywhere, firewalls, and updated software [[defend]] users against eavesdropping and phishing.",
              tr: "Her yerde HTTPS, güvenlik duvarları ve güncel yazılımlar kullanıcıları gizli dinleme ve oltalamaya karşı korur."
            },
            {
              en: "In her terminal, curl [[checks]] HTTP status codes and JSON APIs, while traceroute [[lists]] every hop.",
              tr: "Terminalinde curl HTTP durum kodlarını ve JSON API'lerini kontrol ederken traceroute her sekmeyi listeler."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week, Lina [[will inspect]] HTTP 200, 301, 404, and 500 codes using curl in her lab homework.",
              tr: "Gelecek hafta Lina laboratuvar ödevinde curl kullanarak HTTP 200, 301, 404 ve 500 kodlarını inceleyecek."
            },
            {
              en: "She [[will test]] a REST API with curl and [[will read]] the JSON response directly in the terminal.",
              tr: "curl ile bir REST API'yi test edecek ve JSON yanıtını doğrudan terminalde okuyacak."
            },
            {
              en: "Whenever she [[explains]] CDNs, she [[will mention]] Cloudflare, Akamai, CloudFront, and edge computing.",
              tr: "CDN'leri ne zaman açıklasa Cloudflare, Akamai, CloudFront ve uç bilişimden bahsedecek."
            },
            {
              en: "On the final exam, she [[will convert]] 100 Mbit/s into 12.5 MB/s without falling for the bit-byte trap.",
              tr: "Final sınavında bit-bayt tuzağına düşmeden 100 Mbit/s'yi 12,5 MB/s'ye çevirecek."
            },
            {
              en: "She [[will answer]] immediately that HTTP/3 [[uses]] QUIC over UDP — not TCP!",
              tr: "HTTP/3'ün TCP değil, UDP üzerinden QUIC kullandığını anında yanıtlayacak!"
            },
            {
              en: "And in Week 11, Lina [[will jump]] happily into AI, machine learning, neural networks, and LLMs!",
              tr: "Ve 11. haftada Lina mutlulukla yapay zekâ, makine öğrenmesi, sinir ağları ve LLM'lere atlayacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Explain HTTP's four methods (GET, POST, PUT, DELETE) and four status code families (2xx–5xx), plus what 'stateless' means.",
        qTr: "HTTP'nin dört yöntemini (GET, POST, PUT, DELETE), dört durum kodu ailesini (2xx–5xx) ve 'stateless' (durumsuz) kavramını açıkla.",
        a: "Stateless means each request is independent. Methods: GET (read), POST (send/create), PUT (update), DELETE (remove). Status codes: 2xx success (200 OK), 3xx redirect (301 Moved), 4xx client error (404 Not Found — usually your mistake), 5xx server error (500 — server's fault).",
        aTr: "Stateless (durumsuz) her isteğin bağımsız olduğu anlamına gelir. Yöntemler: GET (oku), POST (gönder/oluştur), PUT (güncelle), DELETE (sil). Durum kodları: 2xx başarı (200 OK), 3xx yönlendirme (301 Moved), 4xx istemci hatası (404 Not Found — genelde senin hatan), 5xx sunucu hatası (500 — sunucunun suçu)."
      },
      {
        q: "How does bandwidth differ from latency, and what is 100 Mbit/s in MB/s?",
        qTr: "Bant genişliği gecikmeden nasıl farklıdır ve 100 Mbit/s kaç MB/s eder?",
        a: "Bandwidth is how much data per second (Mbit/s — wide highway, needed for downloads). Latency is how long one message takes (ms — short highway, needed for gaming and video calls). Because b ≠ B, 1 Mbit/s = 125 kB/s, so 100 Mbit/s ≈ 12.5 MB/s.",
        aTr: "Bant genişliği saniyede ne kadar veri gittiğidir (Mbit/s — geniş otoyol, indirmeler için). Gecikme bir mesajın ne kadar sürdüğüdür (ms — kısa otoyol, oyunlar ve görüntülü aramalar için). b ≠ B olduğu için 1 Mbit/s = 125 kB/s, yani 100 Mbit/s ≈ 12,5 MB/s."
      },
      {
        q: "Name the 4 network attacks on Slide 25, 3 basic defences, and the transport protocol used by HTTP/3.",
        qTr: "25. Slayttaki 4 ağ saldırısını, 3 temel savunmayı ve HTTP/3'ün kullandığı taşıma protokolünü söyle.",
        a: "Attacks: eavesdropping (open Wi-Fi), man-in-the-middle, DDoS (flooding a server), phishing (fake site). Basic defences: HTTPS everywhere, firewalls, updated software. HTTP/3 uses QUIC, which is built on UDP — not TCP.",
        aTr: "Saldırılar: eavesdropping (açık Wi-Fi'da gizli dinleme), man-in-the-middle (araya girme), DDoS (sunucuyu boğma), phishing (sahte site). Temel savunmalar: her yerde HTTPS, güvenlik duvarları, güncel yazılımlar. HTTP/3, TCP değil UDP üzerine kurulu QUIC kullanır."
      }
    ]
  }
];
