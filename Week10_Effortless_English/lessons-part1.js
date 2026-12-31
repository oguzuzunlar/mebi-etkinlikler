/* CEN105 Week 10 — Computer Networks & The Internet
 * Effortless English Lessons — Part 1 (Lessons 1–3, Main Lecture Slides 1–16)
 * Offline-ready classic JS (no ES modules, no external URLs)
 */
window.EE_LESSONS_PART1 = [
  /* =====================================================================
   * LESSON 1 — Networks, Internet & Web (Slides 1–6)
   * Mini-Story character: Ece
   * ===================================================================== */
  {
    id: 1,
    shortTitle: "Networks, Internet & Web",
    title: "Networks, the Internet & the Web",
    subtitle: "What really happens in one second when you open a web page, how networks grow from Bluetooth to undersea cables, and why the Internet is NOT the same thing as the Web.",
    slideRange: "Slides 1–6 (Main Lecture)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hey! Welcome to Week 10 of Introduction to Computer Engineering! Today we are opening a super exciting door: computer networks and Internet architecture. Think about what you do twenty times a day. You type www.example.com into your browser, and boom, you press Enter. Within just one tiny second, a whole invisible team of helpers jumps into action!",
        tr: "Selam! Bilgisayar Mühendisliğine Giriş dersinin 10. haftasına hoş geldin! Bugün süper heyecan verici bir kapıyı aralıyoruz: bilgisayar ağları ve İnternet mimarisi. Günde yirmi kez yaptığın bir şeyi düşün. Tarayıcına www.example.com yazıyorsun ve hop, Enter'a basıyorsun. Sadece bir küçücük saniye içinde koca bir görünmez yardımcılar ekibi harekete geçiyor!"
      },
      {
        en: "Let's walk through all six steps of that one magical second. First, your browser asks DNS: hey, what is the IP address of this name? Second, it opens a connection to that address on port 443 using TCP — or QUIC. Third, TLS encrypts the connection so nobody can spy on it. That gives you the famous HTTPS padlock!",
        tr: "O büyülü bir saniyenin altı adımının tamamında birlikte yürüyelim. Birincisi, tarayıcın DNS'e sorar: hey, bu ismin IP adresi ne? İkincisi, TCP — ya da QUIC — kullanarak o adrese 443 numaralı porttan bir bağlantı açar. Üçüncüsü, TLS bağlantıyı şifreler ki kimse gizlice dinleyemesin. İşte o meşhur HTTPS asma kilidini sana bu verir!"
      },
      {
        en: "Keep going! Fourth, the browser sends an HTTP request that basically says: GET me this page! Fifth, the server answers back with an HTTP response: a status code and the HTML code of the page. Sixth, the browser draws the page on your screen and sends even more requests for images, styles, and scripts. Every single big word there is part of today's adventure, and soon you will explain every step with a big smile!",
        tr: "Devam et! Dördüncüsü, tarayıcı temel olarak 'Bana bu sayfayı GETİR!' diyen bir HTTP isteği gönderir. Beşincisi, sunucu bir HTTP yanıtıyla karşılık verir: bir durum kodu ve sayfanın HTML kodu. Altıncısı, tarayıcı sayfayı ekranına çizer ve görseller, stiller ve betikler için daha fazla istek gönderir. Oradaki her büyük kelime bugünkü maceramızın bir parçası ve yakında her adımı kocaman bir gülümsemeyle açıklayacaksın!"
      },
      {
        en: "So let's slow down and start with the basics. What is a computer network? Super simple! It is just two or more devices that exchange data under agreed rules, called protocols. Why do we build networks? To share data, to share resources like a printer or a disk, and to share services like the web or email. Your home Wi-Fi, the campus network, and the giant global Internet are all networks.",
        tr: "O hâlde biraz yavaşlayalım ve temelden başlayalım. Bilgisayar ağı nedir? Süper basit! Protokol adı verilen üzerinde anlaşılmış kurallar altında veri alışverişi yapan iki veya daha fazla cihazdır. Neden ağ kurarız? Veri paylaşmak, yazıcı ya da disk gibi kaynakları paylaşmak ve web ya da e-posta gibi hizmetleri paylaşmak için. Evdeki Wi-Fi'ın, kampüs ağı ve dev küresel İnternet, hepsi birer ağdır."
      },
      {
        en: "Now, notice that word protocol! What does a protocol really mean? It is simply a set of rules. Those rules define the format of messages, their order, and what to do when something goes wrong. Without rules, computers would just shout random noise at each other. With protocols, every device speaks the same polite language and understands what comes next.",
        tr: "Şimdi şu protokol kelimesine dikkat et! Protokol gerçekte ne anlama gelir? Sadece bir kurallar bütünüdür. Bu kurallar mesajların biçimini, sırasını ve bir şeyler ters gittiğinde ne yapılacağını tanımlar. Kurallar olmasaydı bilgisayarlar birbirine sadece rastgele gürültü bağırırdı. Protokoller sayesinde her cihaz aynı kibar dili konuşur ve sırada ne olduğunu anlar."
      },
      {
        en: "Next, engineers love to group networks by size. Start small! A PAN — Personal Area Network — reaches just a few metres. Think about Bluetooth headphones or your smartwatch talking to your phone. Go a little bigger and you get a LAN — Local Area Network — covering a room, a building, or a campus, using Ethernet or Wi-Fi. LANs are fast and privately owned!",
        tr: "Sonra mühendisler ağları boyutlarına göre gruplamayı çok sever. Küçükten başla! PAN — Kişisel Alan Ağı — sadece birkaç metreye ulaşır. Bluetooth kulaklıklarını ya da telefonunla konuşan akıllı saatini düşün. Biraz daha büyütürsen LAN — Yerel Alan Ağı — elde edersin; Ethernet veya Wi-Fi kullanarak bir odayı, bir binayı ya da bir kampüsü kapsar. LAN'lar hızlıdır ve özel mülkiyettir!"
      },
      {
        en: "Now stretch even wider! A MAN — Metropolitan Area Network — covers a whole city, like campus-to-campus links across town. And at the top sits the WAN — Wide Area Network — stretching across countries and continents through ISPs and undersea cables. Compared to LANs, WANs are slower and use leased or public infrastructure. And guess what? The Internet itself is one massive WAN made of millions of connected networks!",
        tr: "Şimdi daha da genişlet! MAN — Metropol Alan Ağı — şehir genelindeki kampüsten kampüse bağlantılar gibi koca bir şehri kapsar. En tepede ise WAN — Geniş Alan Ağı — yer alır; ISP'ler ve denizaltı kabloları aracılığıyla ülkelere ve kıtalara uzanır. LAN'lara kıyasla WAN'lar daha yavaştır ve kiralık ya da kamuya açık altyapı kullanır. Bil bakalım ne var? İnternetin kendisi milyonlarca bağlı ağdan oluşan devasa bir WAN'dır!"
      },
      {
        en: "Here is a huge secret that many beginners mix up: the Internet and the Web are NOT the same thing! The Internet is the global network of networks — ISPs, backbones, and undersea cables — that speaks TCP/IP. It started back in 1969 as ARPANET, a US military and university project. Then in 1983, TCP/IP officially became its standard protocol!",
        tr: "İşte birçok yeni başlayanın karıştırdığı dev bir sır: İnternet ve Web AYNI şey DEĞİLDİR! İnternet, TCP/IP konuşan küresel ağlar ağıdır — ISP'ler, omurgalar ve denizaltı kabloları. 1969 yılında bir ABD askerî ve üniversite projesi olan ARPANET olarak başladı. Sonra 1983'te TCP/IP resmî olarak onun standart protokolü oldu!"
      },
      {
        en: "So what is the Web? The Web is just ONE service running on top of the Internet! It is the world of web pages fetched with HTTP and viewed in browsers. Tim Berners-Lee invented it at CERN between 1989 and 1991. That means email, SSH, online games, video calls, and streaming all use the Internet, too — but they are NOT the Web! Pretty cool distinction, right?",
        tr: "Peki Web nedir? Web, İnternetin üzerinde çalışan sadece BİR hizmettir! HTTP ile çekilen ve tarayıcılarda görüntülenen web sayfaları dünyasıdır. Tim Berners-Lee onu 1989 ile 1991 yılları arasında CERN'de icat etti. Bu da demek oluyor ki e-posta, SSH, çevrim içi oyunlar, görüntülü aramalar ve yayın platformları da İnterneti kullanır — ama onlar Web DEĞİLDİR! Oldukça havalı bir ayrım, değil mi?"
      },
      {
        en: "Let's finish Lesson 1 with two classic ways devices work together: client–server and peer-to-peer. In the client–server model, the server waits patiently for requests and prepares an answer, while the client starts the conversation and waits for the reply. Most of the Internet you use every day works like this — web, email, cloud apps, mobile apps. Your browser is the client, and a big data center is the server!",
        tr: "1. Dersi cihazların birlikte çalışmasının iki klasik yoluyla bitirelim: istemci–sunucu ve eşler arası. İstemci–sunucu modelinde sunucu istekleri sabırla bekler ve bir yanıt hazırlar; istemci ise konuşmayı başlatır ve yanıtı bekler. Her gün kullandığın İnternetin çoğu böyle çalışır — web, e-posta, bulut uygulamaları, mobil uygulamalar. Tarayıcın istemcidir, büyük bir veri merkezi ise sunucudur!"
      },
      {
        en: "Now flip that idea around! In peer-to-peer — or P2P — there is NO central machine in charge. Every single participant is both a client and a server at the same time! Everyone helps everyone. Classic examples of P2P are BitTorrent, Bitcoin, and many video calls. You just mastered the first six slides of Week 10. Awesome job!",
        tr: "Şimdi bu fikri tersine çevir! Eşler arası — yani P2P — modelde sorumlu olan merkezî bir makine YOKTUR. Her katılımcı aynı anda hem istemci hem de sunucudur! Herkes herkese yardım eder. P2P'nin klasik örnekleri BitTorrent, Bitcoin ve birçok görüntülü aramadır. 10. haftanın ilk altı slaydına az önce hâkim oldun. Harika iş!"
      }
    ],
    vocab: [
      {
        phrase: "jump into action",
        simpleEn: "to suddenly start working quickly and energetically",
        examples: [
          "As soon as you press Enter, DNS and HTTP jump into action.",
          "When the campus network slowed down, the IT team jumped into action."
        ],
        tr: "hemen harekete geçmek"
      },
      {
        phrase: "under agreed rules",
        simpleEn: "following rules that everyone accepted in advance",
        examples: [
          "Two computers exchange data under agreed rules called protocols.",
          "All players in the game communicate under agreed rules."
        ],
        tr: "üzerinde anlaşılmış kurallar altında"
      },
      {
        phrase: "when something goes wrong",
        simpleEn: "when an error, problem, or failure happens",
        examples: [
          "A protocol explains what to do when something goes wrong on the line.",
          "Good engineers always plan for what to do when something goes wrong."
        ],
        tr: "bir şeyler ters gittiğinde"
      },
      {
        phrase: "privately owned",
        simpleEn: "belonging to one person, home, or company instead of the public",
        examples: [
          "A university LAN is fast and privately owned by the school.",
          "Most home Wi-Fi networks are small and privately owned."
        ],
        tr: "özel mülkiyet olan / özel kişilere veya kuruma ait"
      },
      {
        phrase: "network of networks",
        simpleEn: "a huge system built by linking millions of smaller networks together",
        examples: [
          "The Internet is called a global network of networks.",
          "Every ISP connects local homes into the giant network of networks."
        ],
        tr: "ağlar ağı"
      },
      {
        phrase: "mix up",
        simpleEn: "to confuse two different things with each other",
        examples: [
          "Many beginners mix up the Internet and the Web.",
          "Try not to mix up a client with a server on the exam."
        ],
        tr: "birbiriyle karıştırmak"
      },
      {
        phrase: "start the conversation",
        simpleEn: "to send the first message or request in an exchange",
        examples: [
          "In a client–server setup, the client always starts the conversation.",
          "Your browser starts the conversation by asking for the home page."
        ],
        tr: "konuşmayı başlatmak"
      },
      {
        phrase: "in charge",
        simpleEn: "having control or responsibility over a system",
        examples: [
          "In peer-to-peer networks, no central computer is in charge.",
          "A single server is in charge of answering requests in client–server apps."
        ],
        tr: "sorumlu / yönetimde olan"
      },
      {
        phrase: "at the same time",
        simpleEn: "happening together during the exact same moment",
        examples: [
          "In P2P, every device acts as a client and a server at the same time.",
          "Your phone uses Wi-Fi and Bluetooth at the same time."
        ],
        tr: "aynı anda"
      }
    ],
    miniStory: {
      intro: "Get ready for a fast, fun Mini-Story about Ece! Remember: shout your answer out loud before I say it!",
      introTr: "Ece hakkında hızlı ve eğlenceli bir Mini-Hikâyeye hazır ol! Unutma: Ben söylemeden önce cevabını sesli söyle!",
      beats: [
        {
          type: "statement",
          en: "Yesterday morning, Ece opened her laptop in her dorm room and typed www.example.com into her browser.",
          tr: "Dün sabah Ece yurt odasında dizüstü bilgisayarını açtı ve tarayıcısına www.example.com yazdı."
        },
        {
          type: "qa",
          q: "Did Ece open her laptop at a swimming pool or in her dorm room?",
          qTr: "Ece dizüstü bilgisayarını yüzme havuzunda mı yoksa yurt odasında mı açtı?",
          a: "In her dorm room! She definitely did not bring her laptop to a swimming pool.",
          aTr: "Yurt odasında! Dizüstü bilgisayarını kesinlikle yüzme havuzuna götürmedi."
        },
        {
          type: "statement",
          en: "Before the page loaded, her browser politely asked DNS for the IP address, opened a secure TLS connection on port 443, and sent an HTTP GET request.",
          tr: "Sayfa yüklenmeden önce tarayıcısı DNS'ten kibarca IP adresini istedi, 443 numaralı porttan güvenli bir TLS bağlantısı açtı ve bir HTTP GET isteği gönderdi."
        },
        {
          type: "qa",
          q: "Did her browser open the secure connection on port 443 or port 12?",
          qTr: "Tarayıcısı güvenli bağlantıyı 443 numaralı porttan mı yoksa 12 numaralı porttan mı açtı?",
          a: "Port 443! That is the port for HTTPS with the padlock.",
          aTr: "443 numaralı porttan! O, asma kilitli HTTPS'in portudur."
        },
        {
          type: "statement",
          en: "Suddenly, Ece's roommate proudly said, 'Hey, I love using the Web to send my SSH commands and play online games!'",
          tr: "Birdenbire Ece'nin oda arkadaşı gururla şöyle dedi: 'Hey, SSH komutlarımı göndermek ve çevrim içi oyun oynamak için Web'i kullanmaya bayılıyorum!'"
        },
        {
          type: "qa",
          q: "Was Ece's roommate right that SSH and online games are the Web?",
          qTr: "Ece'nin oda arkadaşı SSH ve çevrim içi oyunların Web olduğu konusunda haklı mıydı?",
          a: "No way! SSH and online games use the Internet, NOT the Web. The Web is only pages fetched with HTTP in browsers.",
          aTr: "Asla! SSH ve çevrim içi oyunlar İnterneti kullanır, Web'i DEĞİL. Web yalnızca tarayıcılarda HTTP ile çekilen sayfalardır."
        },
        {
          type: "statement",
          en: "Ece laughed and drew a tiny smartwatch connected by Bluetooth to her phone. 'Look,' she said, 'this is a PAN because it only reaches a few metres.'",
          tr: "Ece güldü ve Bluetooth ile telefonuna bağlı küçücük bir akıllı saat çizdi. 'Bak,' dedi, 'bu bir PAN çünkü sadece birkaç metreye ulaşıyor.'"
        },
        {
          type: "qa",
          q: "Does a PAN stretch across whole continents, or just a few metres?",
          qTr: "Bir PAN koca kıtalara mı uzanır yoksa sadece birkaç metreye mi?",
          a: "Just a few metres! Whole continents belong to a WAN, like the Internet.",
          aTr: "Sadece birkaç metreye! Koca kıtalar İnternet gibi bir WAN'a aittir."
        },
        {
          type: "statement",
          en: "Then Ece told her roommate the history: 'The Internet started in 1969 as ARPANET, and Tim Berners-Lee invented the Web at CERN between 1989 and 1991!'",
          tr: "Sonra Ece oda arkadaşına tarihçeyi anlattı: 'İnternet 1969'da ARPANET olarak başladı ve Tim Berners-Lee Web'i 1989 ile 1991 arasında CERN'de icat etti!'"
        },
        {
          type: "qa",
          q: "Who invented the Web at CERN — Ece or Tim Berners-Lee?",
          qTr: "Web'i CERN'de kim icat etti — Ece mi yoksa Tim Berners-Lee mi?",
          a: "Tim Berners-Lee! Ece was not even born yet — she just loves computer engineering.",
          aTr: "Tim Berners-Lee! Ece henüz doğmamıştı bile — o sadece bilgisayar mühendisliğine bayılıyor."
        },
        {
          type: "statement",
          en: "Next, Ece started a huge file download with BitTorrent. Her roommate gasped and asked, 'Which giant data center server is in charge of BitTorrent?'",
          tr: "Sonra Ece BitTorrent ile dev bir dosya indirme başlattı. Oda arkadaşı şaşkınlıkla sordu: 'BitTorrent'ten hangi dev veri merkezi sunucusu sorumlu?'"
        },
        {
          type: "qa",
          q: "In BitTorrent, is one giant central server in charge?",
          qTr: "BitTorrent'te tek bir dev merkezî sunucu mu sorumludur?",
          a: "Nope! BitTorrent is peer-to-peer, so every participant is both a client and a server with no central machine.",
          aTr: "Hayır! BitTorrent eşler arasıdır (P2P), yani merkezî bir makine olmadan her katılımcı hem istemci hem de sunucudur."
        },
        {
          type: "statement",
          en: "In the end, Ece's roommate smiled and asked, 'So when my browser asks a web server for a page, who starts the conversation?'",
          tr: "Sonunda Ece'nin oda arkadaşı gülümsedi ve sordu: 'Peki tarayıcım bir web sunucusundan sayfa istediğinde konuşmayı kim başlatıyor?'"
        },
        {
          type: "qa",
          q: "Who starts the conversation in client–server — the client or the server?",
          qTr: "İstemci–sunucu modelinde konuşmayı kim başlatır — istemci mi yoksa sunucu mu?",
          a: "The client! The browser starts the conversation, and the server waits and prepares the answer.",
          aTr: "İstemci! Tarayıcı konuşmayı başlatır, sunucu ise bekler ve yanıtı hazırlar."
        },
        {
          type: "statement",
          en: "That evening, Ece's roommate finally stopped mixing up the Internet and the Web, and they celebrated with hot tea on the fast campus LAN!",
          tr: "O akşam Ece'nin oda arkadaşı sonunda İnternet ile Web'i karıştırmayı bıraktı ve hızlı kampüs LAN'ında sıcak çayla kutlama yaptılar!"
        }
      ]
    },
    pov: {
      intro: "Listen to the exact same story in three different times! Notice how the highlighted verbs change naturally — no grammar charts needed!",
      introTr: "Aynı hikâyeyi üç farklı zamanda dinle! Vurgulanan fiillerin nasıl doğal biçimde değiştiğine dikkat et — dil bilgisi tablosuna gerek yok!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Last week, Ece [[opened]] her laptop and [[typed]] www.example.com into the browser.",
              tr: "Geçen hafta Ece dizüstü bilgisayarını açtı ve tarayıcıya www.example.com yazdı."
            },
            {
              en: "Her browser quickly [[asked]] DNS for the IP address and [[connected]] on port 443 with TLS.",
              tr: "Tarayıcısı hızla DNS'ten IP adresini istedi ve TLS ile 443 numaralı porttan bağlandı."
            },
            {
              en: "The server [[replied]] with a status code and HTML, and the browser [[drew]] the page in one second.",
              tr: "Sunucu bir durum kodu ve HTML ile yanıt verdi ve tarayıcı sayfayı bir saniyede çizdi."
            },
            {
              en: "Ece [[explained]] that the Internet [[began]] in 1969 as ARPANET and [[adopted]] TCP/IP in 1983.",
              tr: "Ece, İnternetin 1969'da ARPANET olarak başladığını ve 1983'te TCP/IP'yi benimsediğini açıkladı."
            },
            {
              en: "Her roommate [[learned]] that the Web [[came]] later from Tim Berners-Lee at CERN between 1989 and 1991.",
              tr: "Oda arkadaşı Web'in daha sonra 1989–1991 arasında CERN'de Tim Berners-Lee'den geldiğini öğrendi."
            },
            {
              en: "Finally, they [[compared]] client–server apps with P2P tools where every device [[acted]] as both client and server.",
              tr: "Sonunda istemci–sunucu uygulamalarını her cihazın hem istemci hem sunucu gibi davrandığı P2P araçlarıyla karşılaştırdılar."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Şimdiki / Geniş Zaman",
          segments: [
            {
              en: "Every day, Ece [[opens]] her laptop and [[types]] www.example.com into the browser.",
              tr: "Her gün Ece dizüstü bilgisayarını açar ve tarayıcıya www.example.com yazar."
            },
            {
              en: "Her browser quickly [[asks]] DNS for the IP address and [[connects]] on port 443 with TLS.",
              tr: "Tarayıcısı hızla DNS'ten IP adresini ister ve TLS ile 443 numaralı porttan bağlanır."
            },
            {
              en: "The server [[replies]] with a status code and HTML, and the browser [[draws]] the page in one second.",
              tr: "Sunucu bir durum kodu ve HTML ile yanıt verir ve tarayıcı sayfayı bir saniyede çizer."
            },
            {
              en: "Ece [[explains]] that the Internet [[is]] a global WAN made of millions of networks speaking TCP/IP.",
              tr: "Ece, İnternetin TCP/IP konuşan milyonlarca ağdan oluşan küresel bir WAN olduğunu açıklar."
            },
            {
              en: "Her roommate [[remembers]] that the Web [[is]] just one service, while email and SSH [[are]] different services.",
              tr: "Oda arkadaşı Web'in sadece bir hizmet olduğunu, e-posta ve SSH'nin ise farklı hizmetler olduğunu hatırlar."
            },
            {
              en: "Together, they [[compare]] client–server websites with P2P systems where every peer [[shares]] data directly.",
              tr: "Birlikte istemci–sunucu web sitelerini her eşin veriyi doğrudan paylaştığı P2P sistemleriyle karşılaştırırlar."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, Ece [[will open]] her laptop and [[will type]] www.example.com into the browser.",
              tr: "Yarın Ece dizüstü bilgisayarını açacak ve tarayıcıya www.example.com yazacak."
            },
            {
              en: "Her browser [[will ask]] DNS for the IP address and [[will connect]] on port 443 with TLS.",
              tr: "Tarayıcısı DNS'ten IP adresini isteyecek ve TLS ile 443 numaralı porttan bağlanacak."
            },
            {
              en: "The server [[will reply]] with a status code and HTML, and the browser [[will draw]] the page in one second.",
              tr: "Sunucu bir durum kodu ve HTML ile yanıt verecek ve tarayıcı sayfayı bir saniyede çizecek."
            },
            {
              en: "In the exam, Ece [[will explain]] PAN, LAN, MAN, and WAN clearly with real-life examples.",
              tr: "Sınavda Ece PAN, LAN, MAN ve WAN'ı gerçek hayat örnekleriyle açıkça açıklayacak."
            },
            {
              en: "Her roommate [[will remember]] that Tim Berners-Lee [[created]] the Web, NOT the whole Internet.",
              tr: "Oda arkadaşı tüm İnterneti DEĞİL, Web'i Tim Berners-Lee'nin oluşturduğunu hatırlayacak."
            },
            {
              en: "Soon, they [[will tell]] everyone the difference between client–server and peer-to-peer with total confidence.",
              tr: "Yakında herkese istemci–sunucu ile eşler arası arasındaki farkı tam bir özgüvenle anlatacaklar."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "How is the Internet different from the Web, and when did each begin?",
        qTr: "İnternet Web'den nasıl farklıdır ve her biri ne zaman başlamıştır?",
        a: "The Internet is the global network of networks speaking TCP/IP — it started in 1969 as ARPANET (TCP/IP became standard in 1983). The Web is just one service on the Internet using HTTP and browsers, invented by Tim Berners-Lee at CERN in 1989–1991. Email, SSH, games, and video calls use the Internet, not the Web.",
        aTr: "İnternet, TCP/IP konuşan küresel ağlar ağıdır — 1969'da ARPANET olarak başladı (TCP/IP 1983'te standart oldu). Web ise HTTP ve tarayıcıları kullanan İnternet üzerindeki tek bir hizmettir; 1989–1991'de CERN'de Tim Berners-Lee tarafından icat edildi. E-posta, SSH, oyunlar ve görüntülü aramalar Web'i değil İnterneti kullanır."
      },
      {
        q: "Order PAN, LAN, MAN, and WAN from smallest to largest, and give one key difference between LAN and WAN.",
        qTr: "PAN, LAN, MAN ve WAN'ı en küçükten en büyüğe sırala ve LAN ile WAN arasındaki temel bir farkı söyle.",
        a: "PAN (a few metres, e.g. Bluetooth) < LAN (room/building/campus, e.g. Ethernet/Wi-Fi) < MAN (a city) < WAN (countries/continents, e.g. ISPs, undersea cables). LANs are fast and privately owned, while WANs are slower and use leased or public infrastructure.",
        aTr: "PAN (birkaç metre, örn. Bluetooth) < LAN (oda/bina/kampüs, örn. Ethernet/Wi-Fi) < MAN (bir şehir) < WAN (ülkeler/kıtalar, örn. ISP'ler, denizaltı kabloları). LAN'lar hızlı ve özel mülkiyettir; WAN'lar ise daha yavaştır ve kiralık ya da kamuya açık altyapı kullanır."
      },
      {
        q: "Compare client–server and peer-to-peer (P2P) networks with examples.",
        qTr: "İstemci–sunucu ve eşler arası (P2P) ağları örneklerle karşılaştır.",
        a: "In client–server, the client starts the conversation and waits, while a central server prepares the answer (web, email, cloud apps, mobile apps). In P2P, there is no central machine — every participant acts as both client and server (BitTorrent, Bitcoin, many video calls).",
        aTr: "İstemci–sunucu modelinde istemci konuşmayı başlatıp bekler, merkezî sunucu yanıtı hazırlar (web, e-posta, bulut ve mobil uygulamalar). P2P'de merkezî makine yoktur — her katılımcı hem istemci hem sunucu gibi davranır (BitTorrent, Bitcoin, birçok görüntülü arama)."
      }
    ]
  },

  /* =====================================================================
   * LESSON 2 — Hardware & Packet Switching (Slides 7–11)
   * Mini-Story character: Bora
   * ===================================================================== */
  {
    id: 2,
    shortTitle: "Hardware & Packet Switching",
    title: "Network Hardware, Topologies & Packet Switching",
    subtitle: "Meet the hardware inside your home router box, compare how networks are wired, discover why messages travel in separate packets, and learn who actually listens.",
    slideRange: "Slides 7–11 (Main Lecture)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Alright! Welcome back for Lesson 2! In Lesson 1 we met networks from the sky. Now let's look inside the actual hardware boxes! Every single device that joins a network has a network card, called a NIC. It is the chip inside your laptop or phone that connects it to the network — and it carries a built-in MAC address.",
        tr: "Harika! 2. Derse tekrar hoş geldin! 1. Derste ağları yukarıdan tanıdık. Şimdi gerçek donanım kutularının içine bakalım! Bir ağa katılan her cihazda NIC adı verilen bir ağ kartı vardır. Dizüstü bilgisayarının ya da telefonunun içindeki bu çip onu ağa bağlar — ve yerleşik bir MAC adresi taşır."
      },
      {
        en: "Now meet the two superstars of networking: the switch and the router! A switch connects devices inside ONE LAN, and it forwards data using MAC addresses. A router connects DIFFERENT networks together, and it forwards packets using IP addresses. Think of the router as your front door to the whole Internet!",
        tr: "Şimdi ağ dünyasının iki süper yıldızıyla tanış: anahtar (switch) ve yönlendirici (router)! Bir switch, TEK bir LAN içindeki cihazları birbirine bağlar ve veriyi MAC adreslerini kullanarak iletir. Bir router ise FARKLI ağları birbirine bağlar ve paketleri IP adreslerini kullanarak iletir. Router'ı tüm İnternete açılan ön kapın gibi düşün!"
      },
      {
        en: "Two more handy helpers finish the picture! An access point simply adds Wi-Fi to a wired network so your phone can roam free without a cable. And a firewall acts like a security guard: it allows or blocks traffic according to rules. Oh, and here is a fun real-life fact! Your 'home router' is actually FOUR devices inside one plastic box: a router, a switch, an access point, and a firewall!",
        tr: "İki kullanışlı yardımcı daha tabloyu tamamlar! Bir erişim noktası (access point) kablolu bir ağa sadece Wi-Fi ekler, böylece telefonun kablo olmadan özgürce dolaşabilir. Güvenlik duvarı (firewall) ise bir güvenlik görevlisi gibi davranır: kurallara göre trafiğe izin verir ya da engeller. Ah, işte eğlenceli bir gerçek hayat bilgisi! Evdeki 'router'ın aslında tek bir plastik kutunun içinde DÖRT cihazdır: bir router, bir switch, bir access point ve bir firewall!"
      },
      {
        en: "Okay, now how do we arrange all these devices and cables? That shape is called a topology! Let's look at the four classic pictures first: Star, Bus, Ring, and Mesh. Today, Star topology dominates modern LANs — every device plugs into a central switch or access point. Bus and Ring are mostly historical, while Mesh appears in WAN backbones and some modern Wi-Fi systems.",
        tr: "Tamam, peki tüm bu cihazları ve kabloları nasıl düzenleriz? İşte bu şekle topoloji denir! Önce dört klasik resme bakalım: Yıldız (Star), Yol/Veriyolu (Bus), Halka (Ring) ve Örgü (Mesh). Bugün modern LAN'lara Yıldız topoloji hâkimdir — her cihaz merkezî bir switch'e veya access point'e bağlanır. Bus ve Ring çoğunlukla tarihseldir; Mesh ise WAN omurgalarında ve bazı modern Wi-Fi sistemlerinde görülür."
      },
      {
        en: "Every topology has a strength AND a weakness — engineers love comparing trade-offs! Star is easy to set up and faults are isolated, so one broken cable does not kill the room; however, the center switch is a weak point. Bus is cheap and simple, used in early Ethernet, but one cable break stops everything! Ring has predictable traffic, yet just one failure stops the whole loop.",
        tr: "Her topolojinin hem güçlü hem de zayıf bir yönü vardır — mühendisler artıları ve eksileri karşılaştırmaya bayılır! Star kurması kolaydır ve arızalar yalıtılır, yani tek bir kopuk kablo odayı çökertmez; ancak merkezdeki switch zayıf noktadır. Bus ucuz ve basittir, erken Ethernet'te kullanılmıştır ama tek bir kablo kopması her şeyi durdurur! Ring öngörülebilir trafiğe sahiptir ama tek bir arıza tüm döngüyü durdurur."
      },
      {
        en: "Wait, there are three more shapes to know! Tree links stars together in a hierarchy — it is scalable for large campuses, though a backbone failure splits the network in two. Mesh is very reliable because devices have multiple paths, yet it is expensive due to many links — perfect for WAN backbones. Hybrid is simply a flexible mix of the others, used in large networks, though it gets complex!",
        tr: "Dur, bilmen gereken üç şekil daha var! Ağaç (Tree), yıldızları bir hiyerarşi içinde birbirine bağlar — büyük kampüsler için ölçeklenebilirdir ama omurga arızası ağı ikiye böler. Mesh çok güvenilirdir çünkü cihazların birden fazla yolu vardır, ancak çok fazla bağlantı yüzünden pahalıdır — WAN omurgaları için idealdir. Hibrit (Hybrid) ise diğerlerinin esnek bir karışımıdır; büyük ağlarda kullanılır ama karmaşıklaşır!"
      },
      {
        en: "Here is one more neat vocabulary pair for topologies: physical topology versus logical topology. Physical topology means how the cables and devices are actually wired on the floor or in the ceiling. Logical topology means how the data really flows through the network. Sometimes they match, and sometimes they are totally different!",
        tr: "İşte topolojiler için bir tane daha harika terim çifti: fiziksel topolojiye karşı mantıksal topoloji. Fiziksel topoloji kabloların ve cihazların zeminde veya tavanda gerçekte nasıl bağlandığı anlamına gelir. Mantıksal topoloji ise verinin ağ içinde gerçekte nasıl aktığını anlatır. Bazen aynıdırlar, bazen de tamamen farklıdırlar!"
      },
      {
        en: "Now hold on — let's learn the BIG key idea of the whole Internet: packet switching! Suppose you send a big photo to a server across routers R1, R2, R3, and R4. The network does NOT send the photo in one giant chunk. Instead, your message is cut into small pieces called packets, and each packet carries the destination address on its label.",
        tr: "Şimdi bekle — tüm İnternetin BÜYÜK anahtar fikrini öğrenelim: paket anahtarlama (packet switching)! Diyelim ki R1, R2, R3 ve R4 yönlendiricileri üzerinden bir sunucuya büyük bir fotoğraf gönderiyorsun. Ağ fotoğrafı tek bir dev parça hâlinde GÖNDERMEZ. Bunun yerine mesajın paket adı verilen küçük parçalara kesilir ve her paket etiketinde hedef adresini taşır."
      },
      {
        en: "Here is the magic part! Routers forward every single packet independently! So packet 1 might travel through R1 and R2, while packet 2 takes a totally different road through R3 and R4. When they arrive at the destination, the computer carefully reassembles all the packets back into your exact photo. Unlike an old telephone call, NO dedicated line is reserved — many users share the exact same links smoothly!",
        tr: "İşte büyülü kısım! Yönlendiriciler her bir paketi bağımsız olarak iletir! Böylece paket 1 R1 ve R2 üzerinden giderken, paket 2 R3 ve R4 üzerinden tamamen farklı bir yol alabilir. Hedefe ulaştıklarında bilgisayar tüm paketleri dikkatlice tekrar birleştirip tam olarak senin fotoğrafına dönüştürür. Eski bir telefon görüşmesinden farklı olarak HİÇBİR özel hat ayrılmaz — birçok kullanıcı aynı bağlantıları sorunsuzca paylaşır!"
      },
      {
        en: "Finally, when a packet flies out, who actually receives it? There are three patterns, and the destination address inside each packet decides who listens! First, unicast: one sender to one receiver — one-to-one. Almost all Internet traffic is unicast, like web pages, email, and SSH. Second, multicast: one sender to a chosen group — like IPTV or live video inside an ISP or company network.",
        tr: "Son olarak bir paket uçup gittiğinde onu gerçekte kim alır? Üç desen vardır ve her paketin içindeki hedef adres kimin dinleyeceğini belirler! Birincisi, unicast (tekli yayın): bir gönderici, bir alıcı — bire bir. Web sayfaları, e-posta ve SSH gibi neredeyse tüm İnternet trafiği unicast'tir. İkincisi, multicast (çoklu yayın): bir gönderici, seçilmiş bir grup — örneğin bir ISP ya da şirket ağı içindeki IPTV veya canlı video."
      },
      {
        en: "Third is broadcast: one sender to EVERY device on the local network! Think of your phone arriving on Wi-Fi and shouting a DHCP request: 'Hey, is there a DHCP server out there?' Or an access point announcing its Wi-Fi name! And remember this critical rule: routers do NOT forward broadcasts out to the Internet. Imagine how noisy the planet would be if they did! Great job finishing Lesson 2!",
        tr: "Üçüncüsü ise broadcast (genel yayın): bir gönderici, yerel ağdaki HER cihaza! Telefonunun Wi-Fi'a bağlanıp bir DHCP isteği bağırdığını düşün: 'Hey, orada bir DHCP sunucusu var mı?' Ya da bir erişim noktasının Wi-Fi adını duyurduğunu! Ve şu kritik kuralı unutma: yönlendiriciler broadcast mesajlarını İnternete İLETMEZ. İletselerdi gezegenin ne kadar gürültülü olacağını hayal et! 2. Dersi bitirdiğin için harika iş!"
      }
    ],
    vocab: [
      {
        phrase: "front door to the Internet",
        simpleEn: "the main device that connects your local network to the outside Internet",
        examples: [
          "A router acts as your front door to the Internet.",
          "Without that front door to the Internet, devices can only talk inside the room."
        ],
        tr: "İnternete açılan ön kapı"
      },
      {
        phrase: "roam free",
        simpleEn: "to move around easily without being tied down by a cable",
        examples: [
          "An access point adds Wi-Fi so laptops can roam free around campus.",
          "Wireless devices let students roam free in the library."
        ],
        tr: "özgürce dolaşmak"
      },
      {
        phrase: "weak point",
        simpleEn: "the single part of a system that can cause trouble if it breaks",
        examples: [
          "In a star topology, the central switch is a weak point.",
          "Every engineer checks for the weak point in a network design."
        ],
        tr: "zayıf nokta"
      },
      {
        phrase: "in a hierarchy",
        simpleEn: "arranged in levels from top to bottom like branches of a tree",
        examples: [
          "A tree topology links stars together in a hierarchy.",
          "Large university campuses often connect buildings in a hierarchy."
        ],
        tr: "hiyerarşi içinde / kademeli olarak"
      },
      {
        phrase: "cut into small pieces",
        simpleEn: "to break something large down into tiny parts so it moves easily",
        examples: [
          "Packet switching cuts every message into small pieces called packets.",
          "Your large video is cut into small pieces before leaving your laptop."
        ],
        tr: "küçük parçalara kesmek / bölmek"
      },
      {
        phrase: "take a different route",
        simpleEn: "to travel along another path from the same start to the same end",
        examples: [
          "Packet 1 and packet 2 can take a different route through the routers.",
          "If one road is busy, the next packet will take a different route."
        ],
        tr: "farklı bir yol / rota izlemek"
      },
      {
        phrase: "put back together",
        simpleEn: "to reassemble separate pieces into the complete original thing",
        examples: [
          "The destination computer puts all the packets back together.",
          "Even if packets arrive out of order, TCP puts them back together."
        ],
        tr: "tekrar bir araya getirmek / birleştirmek"
      },
      {
        phrase: "chosen group",
        simpleEn: "a selected set of devices that all want the same message",
        examples: [
          "Multicast sends live video from one sender to a chosen group.",
          "Only the chosen group listens to an IPTV multicast stream."
        ],
        tr: "seçilmiş grup"
      },
      {
        phrase: "out to the Internet",
        simpleEn: "beyond the local network into the global public network",
        examples: [
          "Routers never forward local broadcasts out to the Internet.",
          "Your router sends web requests from your room out to the Internet."
        ],
        tr: "dışarıya, İnternete doğru"
      }
    ],
    miniStory: {
      intro: "Ready for Bora's adventure inside the network? Listen closely and yell out your answers!",
      introTr: "Bora'nın ağın içindeki macerasına hazır mısın? Dikkatle dinle ve cevaplarını yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "Last Tuesday, Bora stared at the small black box on his living room shelf and thought it was just one lonely device.",
          tr: "Geçen salı Bora oturma odasındaki rafta duran küçük siyah kutuya baktı ve onun sadece tek, yalnız bir cihaz olduğunu sandı."
        },
        {
          type: "qa",
          q: "Is a home router really just one single device inside the box?",
          qTr: "Bir ev router'ı kutunun içinde gerçekte tek bir cihaz mıdır?",
          a: "No! A home router combines four devices in one box: a router, a switch, an access point, and a firewall.",
          aTr: "Hayır! Bir ev router'ı tek kutuda dört cihazı birleştirir: bir router, bir switch, bir access point ve bir firewall."
        },
        {
          type: "statement",
          en: "Then Bora checked his campus computer lab. Every computer plugged neatly into one central switch, forming a shiny star topology.",
          tr: "Sonra Bora kampüs bilgisayar laboratuvarını kontrol etti. Her bilgisayar parlak bir yıldız topoloji oluşturarak düzgünce tek bir merkezî switch'e bağlıydı."
        },
        {
          type: "qa",
          q: "Did the switch connect devices inside the LAN using MAC addresses or IP addresses?",
          qTr: "Switch, LAN içindeki cihazları MAC adresleriyle mi yoksa IP adresleriyle mi bağladı?",
          a: "MAC addresses! Switches work inside one LAN using MAC addresses, while routers forward between networks using IP addresses.",
          aTr: "MAC adresleriyle! Switch'ler tek bir LAN içinde MAC adresleriyle çalışır, router'lar ise ağlar arasında IP adresleriyle iletim yapar."
        },
        {
          type: "statement",
          en: "Suddenly, one student tripped over his cable and unplugged his own desk! Panic? Zero! Every other computer in the star lab kept working happily.",
          tr: "Birdenbire bir öğrenci kablosuna takıldı ve kendi masasının fişini çekti! Panik mi? Sıfır! Yıldız laboratuvardaki diğer tüm bilgisayarlar mutlu mesut çalışmaya devam etti."
        },
        {
          type: "qa",
          q: "In a star topology, does one broken cable stop the entire lab?",
          qTr: "Bir yıldız topolojide tek bir kopuk kablo tüm laboratuvarı durdurur mu?",
          a: "No! Faults are isolated in a star — only the central switch is a weak point. It is a bus cable break that stops everyone!",
          aTr: "Hayır! Yıldızda arızalar yalıtılır — sadece merkezdeki switch zayıf noktadır. Herkesi durduran şey bus kablo kopmasıdır!"
        },
        {
          type: "statement",
          en: "Next, Bora sent a funny cat picture to a distant web server. The network immediately cut the photo into packet 1 and packet 2.",
          tr: "Sonra Bora uzak bir web sunucusuna komik bir kedi fotoğrafı gönderdi. Ağ hemen fotoğrafı paket 1 ve paket 2 olarak kesti."
        },
        {
          type: "qa",
          q: "Did the cat photo travel in one giant locked piece like an old phone call?",
          qTr: "Kedi fotoğrafı eski bir telefon görüşmesi gibi tek bir dev kilitli parça hâlinde mi gitti?",
          a: "No way! With packet switching, no line is reserved — the message is cut into small packets so many users share the links.",
          aTr: "Asla! Paket anahtarlamada hiçbir hat ayrılmaz — birçok kullanıcının bağlantıları paylaşabilmesi için mesaj küçük paketlere bölünür."
        },
        {
          type: "statement",
          en: "Packet 1 raced through routers R1 and R2, while packet 2 took a totally different route through routers R3 and R4!",
          tr: "Paket 1, R1 ve R2 yönlendiricilerinden yarışarak geçerken paket 2, R3 ve R4 üzerinden tamamen farklı bir yol aldı!"
        },
        {
          type: "qa",
          q: "Did packet 1 and packet 2 have to follow the exact same road?",
          qTr: "Paket 1 ve paket 2'nin birebir aynı yolu izlemesi gerekti mi?",
          a: "No! Routers forward every packet independently, so they can take different routes and get reassembled at the destination.",
          aTr: "Hayır! Yönlendiriciler her paketi bağımsız iletir, bu yüzden farklı yollar izleyip hedefte tekrar birleştirilebilirler."
        },
        {
          type: "statement",
          en: "Later, Bora wanted to watch a live IPTV football match inside his ISP's network with a chosen group of fans.",
          tr: "Daha sonra Bora, ISP'sinin ağı içinde seçilmiş bir taraftar grubuyla canlı bir IPTV futbol maçı izlemek istedi."
        },
        {
          type: "qa",
          q: "Is live IPTV sent to a chosen group an example of unicast or multicast?",
          qTr: "Seçilmiş bir gruba gönderilen canlı IPTV, unicast'e mi yoksa multicast'e mi örnektir?",
          a: "Multicast! One sender to a chosen group. Almost all regular web traffic is unicast — one to one.",
          aTr: "Multicast! Bir göndericiden seçilmiş bir gruba. Neredeyse tüm normal web trafiği unicast'tir — bire bir."
        },
        {
          type: "statement",
          en: "At midnight, Bora's phone joined the café Wi-Fi and shouted a broadcast message to everyone in the room: 'Is there a DHCP server here?'",
          tr: "Gece yarısı Bora'nın telefonu kafe Wi-Fi'ına bağlandı ve odadaki herkese bir broadcast mesajı bağırdı: 'Burada bir DHCP sunucusu var mı?'"
        },
        {
          type: "qa",
          q: "Did the café router forward Bora's broadcast message out to the whole Internet?",
          qTr: "Kafe router'ı Bora'nın broadcast mesajını tüm İnternete dışarı iletti mi?",
          a: "Never! Routers do NOT forward broadcasts out to the Internet — they stay inside the local network.",
          aTr: "Asla! Router'lar broadcast mesajlarını İnternete İLETMEZ — onlar yerel ağ içinde kalır."
        },
        {
          type: "statement",
          en: "Bora smiled, sipped his coffee, and thanked his hard-working switch, router, access point, firewall, and tiny traveling packets!",
          tr: "Bora gülümsedi, kahvesinden bir yudum aldı ve çok çalışan switch, router, access point, firewall ve minik yolcu paketlerine teşekkür etti!"
        }
      ]
    },
    pov: {
      intro: "Here is Bora's day again in Past, Present, and Future! Listen to how naturally the verbs shift!",
      introTr: "İşte Bora'nın günü tekrar Geçmiş, Şimdiki ve Gelecek zamanda! Fiillerin ne kadar doğal kaydığını dinle!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Bora [[looked]] at his home router and [[realized]] it [[held]] four devices in one box.",
              tr: "Dün Bora ev router'ına baktı ve tek kutuda dört cihaz barındırdığını fark etti."
            },
            {
              en: "At campus, the switch [[connected]] lab computers by MAC address, while the router [[forwarded]] traffic by IP address.",
              tr: "Kampüste switch laboratuvar bilgisayarlarını MAC adresine göre bağladı, router ise trafiği IP adresine göre iletti."
            },
            {
              en: "When one student [[unplugged]] a cable in the star topology, every other desk [[kept]] working smoothly.",
              tr: "Bir öğrenci yıldız topolojide kabloyu çıkardığında diğer tüm masalar sorunsuz çalışmaya devam etti."
            },
            {
              en: "Bora [[sent]] a photo that the network [[cut]] into packets, and routers [[picked]] different routes for each one.",
              tr: "Bora ağın paketlere kestiği bir fotoğraf gönderdi ve router'lar her biri için farklı yollar seçti."
            },
            {
              en: "At the destination, the server [[reassembled]] the packets cleanly without reserving a dedicated phone line.",
              tr: "Hedefte sunucu, özel bir telefon hattı ayırmadan paketleri temiz biçimde tekrar birleştirdi."
            },
            {
              en: "When his phone [[broadcast]] a DHCP request at the café, the router [[blocked]] it from leaving the local network.",
              tr: "Telefonu kafede bir DHCP isteği broadcast ettiğinde router onun yerel ağdan çıkmasını engelledi."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Şimdiki / Geniş Zaman",
          segments: [
            {
              en: "Every day, Bora [[looks]] at his home router and [[remembers]] it [[holds]] four devices in one box.",
              tr: "Her gün Bora ev router'ına bakar ve tek kutuda dört cihaz barındırdığını hatırlar."
            },
            {
              en: "At campus, the switch [[connects]] lab computers by MAC address, while the router [[forwards]] traffic by IP address.",
              tr: "Kampüste switch laboratuvar bilgisayarlarını MAC adresine göre bağlar, router ise trafiği IP adresine göre iletir."
            },
            {
              en: "Even when one cable [[breaks]] in a star topology, every other computer [[keeps]] working smoothly.",
              tr: "Bir yıldız topolojide tek bir kablo kopsa bile diğer tüm bilgisayarlar sorunsuz çalışmaya devam eder."
            },
            {
              en: "Whenever Bora [[sends]] a photo, the network [[cuts]] it into packets, and routers [[pick]] independent routes.",
              tr: "Bora ne zaman bir fotoğraf gönderse ağ onu paketlere keser ve router'lar bağımsız yollar seçer."
            },
            {
              en: "The destination server [[reassembles]] every packet, so millions of users [[share]] the same links at once.",
              tr: "Hedef sunucu her paketi tekrar birleştirir, böylece milyonlarca kullanıcı aynı bağlantıları aynı anda paylaşır."
            },
            {
              en: "When a phone [[broadcasts]] a DHCP request on Wi-Fi, the router [[stops]] it from reaching the Internet.",
              tr: "Bir telefon Wi-Fi'da DHCP isteği broadcast ettiğinde router onun İnternete ulaşmasını durdurur."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, Bora [[will check]] his home router and [[will spot]] all four built-in devices right away.",
              tr: "Yarın Bora ev router'ını kontrol edecek ve içindeki dört yerleşik cihazı hemen fark edecek."
            },
            {
              en: "In the lab, the switch [[will connect]] PCs by MAC address, while the router [[will forward]] packets by IP address.",
              tr: "Laboratuvarda switch bilgisayarları MAC adresine göre bağlayacak, router ise paketleri IP adresine göre iletecek."
            },
            {
              en: "If someone [[unplugs]] one cable in the star topology, the rest of the room [[will keep]] running safely.",
              tr: "Biri yıldız topolojide tek bir kabloyu çıkarırsa odanın geri kalanı güvenle çalışmaya devam edecek."
            },
            {
              en: "When Bora [[sends]] his project file, routers [[will split]] it into packets and [[will choose]] separate routes.",
              tr: "Bora proje dosyasını gönderdiğinde router'lar onu paketlere bölecek ve ayrı yollar seçecek."
            },
            {
              en: "The destination machine [[will reassemble]] the pieces in order without locking up a single wire.",
              tr: "Hedef makine tek bir kabloyu kilitlemeden parçaları sırayla tekrar birleştirecek."
            },
            {
              en: "And when his phone [[broadcasts]] locally, the router [[will keep]] that broadcast inside the LAN.",
              tr: "Ve telefonu yerel olarak broadcast yaptığında router o yayını LAN içinde tutacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is the main difference between a switch and a router, and what four devices live inside a home router?",
        qTr: "Bir switch ile router arasındaki temel fark nedir ve bir ev router'ının içinde hangi dört cihaz bulunur?",
        a: "A switch connects devices inside one LAN and forwards data by MAC address. A router connects different networks and forwards packets by IP address. A home router combines four devices in one box: router + switch + access point + firewall.",
        aTr: "Switch tek bir LAN içindeki cihazları bağlar ve veriyi MAC adresine göre iletir. Router farklı ağları bağlar ve paketleri IP adresine göre iletir. Ev router'ı tek kutuda dört cihazı birleştirir: router + switch + access point + firewall."
      },
      {
        q: "Compare Star, Bus, Ring, Tree, Mesh, and Hybrid topologies by one strength and one weakness.",
        qTr: "Star, Bus, Ring, Tree, Mesh ve Hybrid topolojilerini birer güçlü ve zayıf yönle karşılaştır.",
        a: "Star: easy, faults isolated / central switch is a weak point. Bus: cheap, simple / cable break stops all. Ring: predictable traffic / one failure stops it. Tree: scalable / backbone failure splits it. Mesh: very reliable / expensive due to many links. Hybrid: flexible / complex.",
        aTr: "Star: kolay, arızalar yalıtılır / merkez switch zayıf noktadır. Bus: ucuz, basit / kablo kopması her şeyi durdurur. Ring: öngörülebilir trafik / tek arıza durdurur. Tree: ölçeklenebilir / omurga arızası ağı böler. Mesh: çok güvenilir / çok bağlantı yüzünden pahalı. Hybrid: esnek / karmaşık."
      },
      {
        q: "How do unicast, multicast, and broadcast differ, and what happens when a broadcast hits a router?",
        qTr: "Unicast, multicast ve broadcast nasıl farklılaşır ve bir broadcast router'a ulaştığında ne olur?",
        a: "Unicast is 1-to-1 (web, email, SSH). Multicast is 1-to-a-chosen-group (IPTV, live video inside an ISP). Broadcast is 1-to-everyone on the local network (DHCP request, AP Wi-Fi announcement). Routers do NOT forward broadcasts out to the Internet.",
        aTr: "Unicast 1'e 1'dir (web, e-posta, SSH). Multicast 1'den seçilmiş gruba (IPTV, ISP içi canlı video). Broadcast yerel ağdaki herkese (DHCP isteği, AP Wi-Fi duyurusu). Router'lar broadcast mesajlarını İnternete iletmez."
      }
    ]
  },

  /* =====================================================================
   * LESSON 3 — Protocols, OSI & Addressing (Slides 12–16)
   * Mini-Story character: Nil
   * ===================================================================== */
  {
    id: 3,
    shortTitle: "Protocols, OSI & Addressing",
    title: "Layers, OSI vs TCP/IP, MAC & IP Addressing",
    subtitle: "Think in envelopes inside envelopes, master the 7 OSI layers and 4 TCP/IP layers, and never confuse a permanent MAC address with a changing IP address again.",
    slideRange: "Slides 12–16 (Main Lecture)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Welcome to Lesson 3! Now we are going to unlock the cleanest mental model in all of computer networking: layers! Communication across the planet is way too complex to solve in one giant piece. So engineers split it into layers. Each layer solves ONE job and politely uses the layer below it — the exact same abstraction trick you saw back in Weeks 1 and 9!",
        tr: "3. Derse hoş geldin! Şimdi tüm bilgisayar ağları dünyasındaki en temiz zihinsel modeli açacağız: katmanlar! Gezegen genelinde iletişim tek bir dev parçada çözülemeyecek kadar karmaşıktır. Bu yüzden mühendisler onu katmanlara böler. Her katman TEK bir işi çözer ve altındaki katmanı kibarca kullanır — 1. ve 9. haftalarda gördüğün o aynı soyutlama numarası!"
      },
      {
        en: "Here is a picture you will never forget: envelopes inside envelopes! Each layer wraps the data in its own header — its own envelope — before passing it down. At the top, applications talk with HTTP, DNS, or email SMTP. Below that, TCP and UDP deliver to the right program. Below that, IP finds the way across networks. At the bottom, Ethernet and Wi-Fi deliver on the local link!",
        tr: "İşte asla unutmayacağın bir resim: zarf içinde zarf! Her katman veriyi aşağı geçirmeden önce onu kendi başlığıyla — kendi zarfıyla — sarar. En üstte uygulamalar HTTP, DNS ya da e-posta SMTP ile konuşur. Onun altında TCP ve UDP doğru programa teslim eder. Onun altında IP ağlar arasında yolu bulur. En altta ise Ethernet ve Wi-Fi yerel bağlantıda teslim eder!"
      },
      {
        en: "Now meet the famous 7-layer OSI model! Count down from 7 to 1 with me. Layer 7 is Application — HTTP, DNS, SMTP. Layer 6 is Presentation — encoding and encryption like TLS. Layer 5 is Session — managing a conversation. Layer 4 is Transport — TCP and UDP with ports. Layer 3 is Network — IP addresses and routing. Layer 2 is Data Link — Ethernet, Wi-Fi, and MAC addresses. Layer 1 is Physical — cables, radio, and signals!",
        tr: "Şimdi meşhur 7 katmanlı OSI modeliyle tanış! Benimle 7'den 1'e doğru say. Katman 7 Uygulama (Application) — HTTP, DNS, SMTP. Katman 6 Sunum (Presentation) — kodlama ve TLS gibi şifreleme. Katman 5 Oturum (Session) — konuşmayı yönetme. Katman 4 Taşıma (Transport) — portlarla TCP ve UDP. Katman 3 Ağ (Network) — IP adresleri ve yönlendirme. Katman 2 Veri Bağlantısı (Data Link) — Ethernet, Wi-Fi ve MAC adresleri. Katman 1 Fiziksel (Physical) — kablolar, radyo ve sinyaller!"
      },
      {
        en: "Whoa, seven layers sounds like a lot, right? Don't worry — remember this golden shortcut from the slides: 7 equals applications, 4 equals TCP and UDP, 3 equals IP and routing, and 2 equals MAC and switches! Say that rhythm twice: seven applications, four TCP/UDP, three IP, two MAC. Boom — exam superpower unlocked!",
        tr: "Vay, yedi katman kulağa çok geliyor, değil mi? Endişelenme — slaytlardaki şu altın kısayolu hatırla: 7 eşittir uygulamalar, 4 eşittir TCP ve UDP, 3 eşittir IP ve yönlendirme, 2 eşittir MAC ve switch'ler! Bu ritmi iki kez söyle: yedi uygulama, dört TCP/UDP, üç IP, iki MAC. Boom — sınav süper gücü açıldı!"
      },
      {
        en: "Now here is an awesome reality check: OSI is a teaching vocabulary, NOT what the Internet literally runs! Real networks run the simpler 4-layer TCP/IP model! Its Application layer combines OSI layers 7, 6, and 5 (HTTP, DNS, SMTP, SSH). Its Transport layer is OSI layer 4 (TCP, UDP). Its Internet layer is OSI layer 3 (IP). And its Link, or network access, layer combines OSI layers 2 and 1 (Ethernet, Wi-Fi).",
        tr: "Şimdi harika bir gerçeklik kontrolü: OSI bir öğretim sözlüğüdür, İnternetin birebir çalıştırdığı model DEĞİLDİR! Gerçek ağlar daha basit olan 4 katmanlı TCP/IP modelini çalıştırır! Uygulama katmanı OSI 7, 6 ve 5. katmanlarını birleştirir (HTTP, DNS, SMTP, SSH). Taşıma katmanı OSI 4'tür (TCP, UDP). İnternet katmanı OSI 3'tür (IP). Bağlantı (ağ erişim) katmanı ise OSI 2 ve 1'i birleştirir (Ethernet, Wi-Fi)."
      },
      {
        en: "Even though real networks run TCP/IP, engineers still LOVE using OSI numbers every day! You will constantly hear them say 'layer 2 switch', 'layer 3 router', or 'layer 7 firewall'. Now you know instantly what they mean: layer 2 works with MAC, layer 3 works with IP, and layer 7 understands applications like HTTP!",
        tr: "Gerçek ağlar TCP/IP çalıştırsa da mühendisler her gün OSI numaralarını kullanmaya BAYILIR! Onlardan sürekli 'katman 2 switch', 'katman 3 router' veya 'katman 7 firewall' duyacaksın. Artık ne demek istediklerini anında biliyorsun: katman 2 MAC ile, katman 3 IP ile çalışır ve katman 7 HTTP gibi uygulamaları anlar!"
      },
      {
        en: "Okay, let's zoom into the most famous address pair in networking: MAC address versus IP address! A MAC address identifies the network card itself. It is 48 bits long — like 00-23-C3-45-00-B3 — works at Layer 2, is assigned at manufacture, and only works inside ONE LAN. Think of MAC like your national ID number: it stays with your device forever!",
        tr: "Tamam, ağ dünyasının en ünlü adres çiftine yakınlaşalım: MAC adresi ve IP adresi! MAC adresi ağ kartının kendisini tanımlar. 48 bit uzunluğundadır — 00-23-C3-45-00-B3 gibi — Katman 2'de çalışır, üretimde atanır ve sadece TEK bir LAN içinde geçerlidir. MAC'i kimlik numaran gibi düşün: cihazınla sonsuza kadar kalır!"
      },
      {
        en: "An IP address is completely different! It identifies a location on the network. It is 32 bits in IPv4 — like 192.168.1.20 — or 128 bits in IPv6. It works at Layer 3, is usually assigned by the network through DHCP, and works across the entire Internet! Think of IP like your postal address: when you move to a new café or city, your postal address changes!",
        tr: "IP adresi ise tamamen farklıdır! Ağ üzerindeki bir konumu tanımlar. IPv4'te 32 bittir — 192.168.1.20 gibi — ya da IPv6'da 128 bittir. Katman 3'te çalışır, genellikle DHCP aracılığıyla ağ tarafından atanır ve tüm İnternette çalışır! IP'yi posta adresin gibi düşün: yeni bir kafeye ya da şehre taşındığında posta adresin değişir!"
      },
      {
        en: "Wait — let's check the numbers on IPv4 and IPv6! An IPv4 address has four numbers from 0 to 255, like 193.255.140.17. Because it is 32 bits, there are only about 4.3 billion possible IPv4 addresses. With phones, laptops, watches, and smart fridges everywhere, that is NOT enough for every device on Earth!",
        tr: "Dur — IPv4 ve IPv6 rakamlarına bakalım! Bir IPv4 adresinde 0 ile 255 arasında dört sayı vardır, mesela 193.255.140.17. 32 bit olduğu için sadece yaklaşık 4,3 milyar olası IPv4 adresi vardır. Her yerde telefonlar, dizüstü bilgisayarlar, saatler ve akıllı buzdolapları varken bu Dünyadaki her cihaz için yeterli DEĞİLDİR!"
      },
      {
        en: "So engineers invented IPv6! It uses 128 bits — like 2001:db8::1 — giving us about 3.4 times 10 to the power of 38 addresses! That is basically unlimited, and IPv6 adoption keeps growing. Meanwhile, for IPv4, homes and campuses use private addresses like 192.168.x.x and 10.x.x.x, plus a clever trick called NAT!",
        tr: "Bu yüzden mühendisler IPv6'yı icat etti! 128 bit kullanır — 2001:db8::1 gibi — ve bize yaklaşık 3,4 çarpı 10 üzeri 38 adres verir! Bu temelde sınırsızdır ve IPv6 kullanımı büyümeye devam eder. Bu arada IPv4 için evler ve kampüsler 192.168.x.x ve 10.x.x.x gibi özel adresler ile NAT adı verilen zekice bir numara kullanır!"
      },
      {
        en: "What does NAT do? Your router lets ALL of your family's devices share ONE single public IP address when they go online! So the IP you see on your laptop with ip addr is a private address — while the address websites actually see is your router's public IP. Clever, right? You just crushed Lesson 3!",
        tr: "NAT ne yapar? Router'ın, ailenizin TÜM cihazlarının internete çıkarken TEK bir genel (public) IP adresini paylaşmasını sağlar! Yani dizüstü bilgisayarında ip addr ile gördüğün IP özel bir adrestir — web sitelerinin gerçekte gördüğü adres ise router'ının genel IP'sidir. Zekice, değil mi? 3. Dersi ezip geçtin!"
      }
    ],
    vocab: [
      {
        phrase: "split into layers",
        simpleEn: "to divide a big complex job into smaller stacked levels",
        examples: [
          "Engineers split network communication into layers so each part is easier to build.",
          "Both OSI and TCP/IP are split into layers."
        ],
        tr: "katmanlara bölmek"
      },
      {
        phrase: "envelopes inside envelopes",
        simpleEn: "wrapping data in one layer's header inside another layer's header",
        examples: [
          "Thinking of headers as envelopes inside envelopes makes layers super clear.",
          "Each protocol wraps the message like envelopes inside envelopes."
        ],
        tr: "zarf içinde zarf"
      },
      {
        phrase: "teaching vocabulary",
        simpleEn: "a set of clear terms used to learn and talk about a subject",
        examples: [
          "The OSI model gives engineers a common teaching vocabulary.",
          "Even though networks run TCP/IP, OSI remains our favorite teaching vocabulary."
        ],
        tr: "öğretim sözlüğü / ortak terim dili"
      },
      {
        phrase: "reality check",
        simpleEn: "a quick look at how things really work in practice",
        examples: [
          "Here is a reality check: the real Internet runs TCP/IP, not pure OSI.",
          "Every designer needs a reality check before launching a big system."
        ],
        tr: "gerçeklik kontrolü"
      },
      {
        phrase: "assigned at manufacture",
        simpleEn: "permanently written onto the hardware when it is built in the factory",
        examples: [
          "A MAC address is assigned at manufacture inside the network card.",
          "Unlike an IP address, a MAC address is assigned at manufacture."
        ],
        tr: "üretim aşamasında atanmış"
      },
      {
        phrase: "stays with you",
        simpleEn: "does not change even when you move to a new place",
        examples: [
          "Like an ID number, your device's MAC address stays with you forever.",
          "A strong mental model stays with you long after the final exam."
        ],
        tr: "hep seninle kalır / değişmez"
      },
      {
        phrase: "run out of",
        simpleEn: "to use up all available supply until none is left",
        examples: [
          "The world started to run out of 32-bit IPv4 addresses.",
          "With 128 bits, IPv6 will never run out of addresses."
        ],
        tr: "tükenmek / bitirmek"
      },
      {
        phrase: "clever trick",
        simpleEn: "a smart, practical solution to a tough technical problem",
        examples: [
          "NAT is a clever trick that lets many devices share one public IP.",
          "Abstraction is a clever trick we use across computer engineering."
        ],
        tr: "zekice bir numara / çözüm"
      },
      {
        phrase: "share one public IP",
        simpleEn: "multiple private devices going online behind a single outside address",
        examples: [
          "Your phone, laptop, and TV all share one public IP through the home router.",
          "NAT lets an entire campus building share one public IP."
        ],
        tr: "tek bir genel IP paylaşmak"
      }
    ],
    miniStory: {
      intro: "Come meet Nil on a busy day at the café! Jump in fast and answer every question out loud!",
      introTr: "Kafede yoğun bir günde Nil ile tanışmaya gel! Hızlıca atıl ve her soruyu sesli yanıtla!",
      beats: [
        {
          type: "statement",
          en: "One sunny afternoon, Nil packed her laptop into her bag, walked from her home to a downtown café, and connected to the café Wi-Fi.",
          tr: "Güneşli bir öğleden sonra Nil dizüstü bilgisayarını çantasına koydu, evinden şehir merkezindeki bir kafeye yürüdü ve kafe Wi-Fi'ına bağlandı."
        },
        {
          type: "qa",
          q: "When Nil moved to the café, did her laptop's MAC address change?",
          qTr: "Nil kafeye taşındığında dizüstü bilgisayarının MAC adresi değişti mi?",
          a: "No! Her MAC address is 48 bits, assigned at manufacture, and stays with the network card like an ID number.",
          aTr: "Hayır! MAC adresi 48 bittir, üretimde atanır ve kimlik numarası gibi ağ kartında kalır."
        },
        {
          type: "statement",
          en: "However, the café network happily gave her laptop a brand-new private IPv4 address: 192.168.1.20!",
          tr: "Ancak kafe ağı dizüstü bilgisayarına mutlu bir şekilde yepyeni bir özel IPv4 adresi verdi: 192.168.1.20!"
        },
        {
          type: "qa",
          q: "Is an IP address more like your ID number or your postal address?",
          qTr: "Bir IP adresi kimlik numarana mı yoksa posta adresine mi daha çok benzer?",
          a: "Your postal address! It identifies your location on the network and changes when you move.",
          aTr: "Posta adresine! Ağdaki konumunu tanımlar ve taşındığında değişir."
        },
        {
          type: "statement",
          en: "Nil sent an HTTP message to her friend. Inside her laptop, each protocol layer wrapped the data in a header like envelopes inside envelopes!",
          tr: "Nil arkadaşına bir HTTP mesajı gönderdi. Dizüstü bilgisayarının içinde her protokol katmanı veriyi zarf içinde zarf gibi bir başlığa sardı!"
        },
        {
          type: "qa",
          q: "Which OSI layer handles HTTP — layer 7 or layer 2?",
          qTr: "HTTP'yi hangi OSI katmanı yönetir — katman 7 mi yoksa katman 2 mi?",
          a: "Layer 7, the Application layer! Layer 2 is Data Link for MAC addresses and switches.",
          aTr: "Katman 7, yani Uygulama katmanı! Katman 2, MAC adresleri ve switch'ler için Veri Bağlantısıdır."
        },
        {
          type: "statement",
          en: "At the café table next to her, two engineers argued: 'Our real network runs all 7 separate OSI layers!' said the first one.",
          tr: "Yan masada iki mühendis tartışıyordu: 'Gerçek ağımız 7 ayrı OSI katmanının hepsini çalıştırıyor!' dedi ilki."
        },
        {
          type: "qa",
          q: "Do real networks on the Internet actually run OSI or the 4-layer TCP/IP model?",
          qTr: "İnternetteki gerçek ağlar aslında OSI'yi mi yoksa 4 katmanlı TCP/IP modelini mi çalıştırır?",
          a: "The 4-layer TCP/IP model! OSI is a teaching vocabulary, even though engineers still use OSI numbers like layer 3 router.",
          aTr: "4 katmanlı TCP/IP modelini! Mühendisler 'katman 3 router' gibi OSI numaralarını hâlâ kullansa da OSI bir öğretim sözlüğüdür."
        },
        {
          type: "statement",
          en: "Then the café owner yelled, 'Oh no! We need 400 billion IP addresses for smart coffee cups!'",
          tr: "Sonra kafe sahibi bağırdı: 'Olamaz! Akıllı kahve fincanları için 400 milyar IP adresine ihtiyacımız var!'"
        },
        {
          type: "qa",
          q: "Can 32-bit IPv4 give the owner 400 billion addresses?",
          qTr: "32 bitlik IPv4 kafe sahibine 400 milyar adres verebilir mi?",
          a: "No! IPv4 only has about 4.3 billion addresses. They need 128-bit IPv6, which has about 3.4 times 10 to the 38 addresses!",
          aTr: "Hayır! IPv4'ün sadece yaklaşık 4,3 milyar adresi vardır. Yaklaşık 3,4 çarpı 10 üzeri 38 adrese sahip 128 bitlik IPv6'ya ihtiyaçları var!"
        },
        {
          type: "statement",
          en: "Nil checked her IP with ip addr and saw 192.168.1.20 — totally different from the public IP that websites saw for the café!",
          tr: "Nil ip addr ile IP'sini kontrol etti ve 192.168.1.20 gördü — web sitelerinin kafe için gördüğü genel IP'den tamamen farklı!"
        },
        {
          type: "qa",
          q: "What clever trick let all 30 laptops in the café share one single public IP address?",
          qTr: "Kafedeki 30 dizüstü bilgisayarın tamamının tek bir genel IP adresini paylaşmasını sağlayan zekice numara nedir?",
          a: "NAT! The router translates private addresses like 192.168.x.x so everyone shares one public IP.",
          aTr: "NAT! Router, herkesin tek bir genel IP paylaşması için 192.168.x.x gibi özel adresleri çevirir."
        },
        {
          type: "statement",
          en: "Finally, Nil tested her friend on Layer 3 versus Layer 4 before ordering a second latte.",
          tr: "Sonunda Nil ikinci bir latte sipariş etmeden önce arkadaşını Katman 3 ve Katman 4 konusunda test etti."
        },
        {
          type: "qa",
          q: "Which OSI layer holds TCP and UDP, and which holds IP and routing?",
          qTr: "TCP ve UDP hangi OSI katmanında yer alır, IP ve yönlendirme hangi katmandadır?",
          a: "Layer 4 holds TCP and UDP (ports), and Layer 3 holds IP and routing!",
          aTr: "Katman 4 TCP ve UDP'yi (portları) barındırır, Katman 3 ise IP ve yönlendirmeyi barındırır!"
        },
        {
          type: "statement",
          en: "Nil grinned proudly — her MAC stayed the same, her IP changed, NAT saved the day, and she nailed every single layer!",
          tr: "Nil gururla sırıttı — MAC'i aynı kaldı, IP'si değişti, NAT günü kurtardı ve her bir katmanı tam on ikiden vurdu!"
        }
      ]
    },
    pov: {
      intro: "Hear Nil's café story across Past, Present, and Future! Watch the verb markers closely!",
      introTr: "Nil'in kafe hikâyesini Geçmiş, Şimdiki ve Gelecek zamanda dinle! Fiil vurgularını dikkatle izle!",
      tenses: {
        past: {
          label: "Past",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, Nil [[walked]] to a café and [[joined]] the local Wi-Fi network.",
              tr: "Dün Nil bir kafeye yürüdü ve yerel Wi-Fi ağına katıldı."
            },
            {
              en: "Her laptop [[kept]] its 48-bit MAC address, but the network [[gave]] it a new IP address.",
              tr: "Dizüstü bilgisayarı 48 bitlik MAC adresini korudu ama ağ ona yeni bir IP adresi verdi."
            },
            {
              en: "Each protocol layer [[wrapped]] her message in its own header like envelopes inside envelopes.",
              tr: "Her protokol katmanı mesajını zarf içinde zarf gibi kendi başlığına sardı."
            },
            {
              en: "Two engineers beside her [[talked]] about layer 2 switches and layer 3 routers using OSI numbers.",
              tr: "Yanındaki iki mühendis OSI numaralarını kullanarak katman 2 switch'ler ve katman 3 router'lardan konuştu."
            },
            {
              en: "Still, Nil [[remembered]] that the real Internet [[ran]] the 4-layer TCP/IP model underneath.",
              tr: "Yine de Nil gerçek İnternetin arka planda 4 katmanlı TCP/IP modelini çalıştırdığını hatırladı."
            },
            {
              en: "Thanks to NAT, thirty laptops [[shared]] one public IP while keeping private 192.168.x.x addresses inside.",
              tr: "NAT sayesinde otuz dizüstü bilgisayar içeride özel 192.168.x.x adreslerini korurken tek bir genel IP paylaştı."
            }
          ]
        },
        present: {
          label: "Present",
          trLabel: "Şimdiki / Geniş Zaman",
          segments: [
            {
              en: "Every Friday, Nil [[walks]] to a café and [[joins]] the local Wi-Fi network.",
              tr: "Her cuma Nil bir kafeye yürür ve yerel Wi-Fi ağına katılır."
            },
            {
              en: "Her laptop [[keeps]] its 48-bit MAC address, while the network [[assigns]] a new IP address.",
              tr: "Dizüstü bilgisayarı 48 bitlik MAC adresini korurken ağ yeni bir IP adresi atar."
            },
            {
              en: "Each protocol layer [[wraps]] her message in its own header like envelopes inside envelopes.",
              tr: "Her protokol katmanı mesajını zarf içinde zarf gibi kendi başlığına sarar."
            },
            {
              en: "Engineers [[say]] layer 2 switch, layer 3 router, and layer 7 firewall using OSI numbers.",
              tr: "Mühendisler OSI numaralarını kullanarak katman 2 switch, katman 3 router ve katman 7 firewall der."
            },
            {
              en: "In reality, the Internet [[runs]] the 4-layer TCP/IP model, and IPv6 [[solves]] the 4.3-billion IPv4 limit.",
              tr: "Gerçekte İnternet 4 katmanlı TCP/IP modelini çalıştırır ve IPv6, 4,3 milyarlık IPv4 sınırını çözer."
            },
            {
              en: "Thanks to NAT, thirty laptops [[share]] one public IP while using private addresses inside the café.",
              tr: "NAT sayesinde otuz dizüstü bilgisayar kafe içinde özel adresler kullanırken tek bir genel IP paylaşır."
            }
          ]
        },
        future: {
          label: "Future",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week, Nil [[will walk]] to the café and [[will join]] the Wi-Fi again.",
              tr: "Gelecek hafta Nil kafeye yürüyecek ve Wi-Fi'a tekrar katılacak."
            },
            {
              en: "Her laptop [[will keep]] its 48-bit MAC address, and DHCP [[will assign]] a fresh IP address.",
              tr: "Dizüstü bilgisayarı 48 bitlik MAC adresini koruyacak ve DHCP yeni bir IP adresi atayacak."
            },
            {
              en: "On the exam, she [[will trace]] how every layer [[wraps]] data like envelopes inside envelopes.",
              tr: "Sınavda her katmanın veriyi zarf içinde zarf gibi nasıl sardığını adım adım gösterecek."
            },
            {
              en: "She [[will map]] OSI layers 7, 6, and 5 to TCP/IP Application, and layers 2 and 1 to Link.",
              tr: "OSI 7, 6 ve 5. katmanlarını TCP/IP Uygulama'ya, 2 ve 1. katmanlarını ise Bağlantı'ya eşleyecek."
            },
            {
              en: "She [[will explain]] why 32-bit IPv4 ran short and how 128-bit IPv6 [[will offer]] huge address space.",
              tr: "32 bitlik IPv4'ün neden yetersiz kaldığını ve 128 bitlik IPv6'nın nasıl dev bir adres alanı sunacağını açıklayacak."
            },
            {
              en: "And whenever someone [[asks]] about private 192.168.x.x addresses, Nil [[will explain]] NAT with a big smile!",
              tr: "Ve biri özel 192.168.x.x adreslerini sorduğunda Nil kocaman bir gülümsemeyle NAT'ı açıklayacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "List the 4 TCP/IP layers and show which OSI layers map to each one.",
        qTr: "4 TCP/IP katmanını listele ve her birine hangi OSI katmanlarının karşılık geldiğini göster.",
        a: "Application = OSI 7, 6, 5 (HTTP, DNS, SMTP, SSH). Transport = OSI 4 (TCP, UDP). Internet = OSI 3 (IP). Link / network access = OSI 2, 1 (Ethernet, Wi-Fi). Quick OSI reminder: 7 applications, 4 TCP/UDP, 3 IP/routing, 2 MAC/switches.",
        aTr: "Uygulama (Application) = OSI 7, 6, 5 (HTTP, DNS, SMTP, SSH). Taşıma (Transport) = OSI 4 (TCP, UDP). İnternet = OSI 3 (IP). Bağlantı (Link) = OSI 2, 1 (Ethernet, Wi-Fi). Hızlı OSI hatırlatma: 7 uygulama, 4 TCP/UDP, 3 IP/yönlendirme, 2 MAC/switch."
      },
      {
        q: "Compare MAC address and IP address using length, layer, assignment, scope, and analogy.",
        qTr: "MAC adresi ve IP adresini uzunluk, katman, atanma, kapsam ve benzetme açısından karşılaştır.",
        a: "MAC: 48 bits (e.g. 00-23-C3-45-00-B3), Layer 2, assigned at manufacture, works inside one LAN, analogy = ID number. IP: 32 bits IPv4 / 128 bits IPv6 (e.g. 192.168.1.20), Layer 3, assigned by the network (DHCP), works across the Internet, analogy = postal address.",
        aTr: "MAC: 48 bit (örn. 00-23-C3-45-00-B3), Katman 2, üretimde atanır, tek bir LAN içinde çalışır, benzetme = kimlik numarası. IP: 32 bit IPv4 / 128 bit IPv6 (örn. 192.168.1.20), Katman 3, ağ tarafından atanır (DHCP), İnternet genelinde çalışır, benzetme = posta adresi."
      },
      {
        q: "Why do we need IPv6, and how does NAT help IPv4 homes and campuses today?",
        qTr: "Neden IPv6'ya ihtiyacımız var ve NAT bugün IPv4 kullanan evlere ve kampüslere nasıl yardımcı oluyor?",
        a: "32-bit IPv4 only gives about 4.3 billion addresses — not enough for all devices. 128-bit IPv6 (e.g. 2001:db8::1) gives about 3.4 × 10^38 addresses. Meanwhile, NAT lets many devices using private addresses (192.168.x.x, 10.x.x.x) share one single public IP address at the router.",
        aTr: "32 bitlik IPv4 sadece yaklaşık 4,3 milyar adres verir — tüm cihazlara yetmez. 128 bitlik IPv6 (örn. 2001:db8::1) yaklaşık 3,4 × 10^38 adres sağlar. Bu arada NAT, özel adres (192.168.x.x, 10.x.x.x) kullanan birçok cihazın router'da tek bir genel IP adresini paylaşmasını sağlar."
      }
    ]
  }
];
