/* Week 14 — Effortless English Studio (Lessons 4–5)
 * Source: CEN105 Week 14: Cybersecurity Fundamentals — Main Lecture Slides (22–39 ONLY)
 * No Appendix content included. No external URLs or ES modules.
 */

window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "Encryption, Hashing & HTTPS",
    title: "Lesson 4: Encryption, Hashing, HTTPS & Defence in Depth",
    subtitle: "How secret keys, padlocks, one-way fingerprints, and layered security protect our data",
    slideRange: "Slides 22–26 (Main Lecture)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Welcome back, my friend! You are doing an amazing job! Now we are stepping into Lesson Four: Encryption, Hashing, HTTPS, and Defence in Depth. Don't let those big words scare you — they are super simple when we picture them clearly. Relax, smile, and let's go!",
        tr: "Tekrar hoş geldin, dostum! Harika bir iş çıkarıyorsun! Şimdi Dördüncü Derse adım atıyoruz: Şifreleme, Özetleme (Hashing), HTTPS ve Derinlemesine Savunma. Bu büyük kelimelerin seni korkutmasına izin verme — onları zihnimizde net canlandırdığımızda çok basitler. Rahatla, gülümse ve başlayalım!"
      },
      {
        en: "Let's start with the basic idea of encryption! You take readable text — called plaintext. You lock it using an encryption method plus a secret key, and it turns into scrambled text — called ciphertext. Later, you unlock that ciphertext using decryption plus the key, and boom, you get the original plaintext back!",
        tr: "Şifrelemenin temel fikriyle başlayalım! Okunabilir bir metin alırsınız — buna düz metin (plaintext) denir. Onu bir şifreleme yöntemi ve bir gizli anahtar kullanarak kilitlersiniz ve karmaşık metne — şifreli metne (ciphertext) — dönüşür. Daha sonra o şifreli metni şifre çözme ve anahtar kullanarak açarsınız ve güm, orijinal düz metni geri alırsınız!"
      },
      {
        en: "Here is a fun toy example: the Caesar cipher! You just shift each letter forward by the key. If the key is 3, then H-E-L-L-O becomes K-H-O-O-R! Easy to understand, right? But wait — is it safe? NO! There are only 25 possible keys, so anyone can try them all in seconds! Modern ciphers, like AES, have so many keys that trying them all is completely impossible. Remember this golden rule: the security lies in the key, NOT in a secret method!",
        tr: "İşte eğlenceli bir oyuncak örnek: Sezar şifresi! Her harfi anahtar kadar ileri kaydırırsınız. Anahtar 3 ise H-E-L-L-O kelimesi K-H-O-O-R olur! Anlaması kolay, değil mi? Ama durun — güvenli mi? HAYIR! Sadece 25 olası anahtar vardır, bu yüzden herkes hepsini saniyeler içinde deneyebilir! AES gibi modern şifrelerin ise o kadar çok anahtarı vardır ki hepsini denemek tamamen imkânsızdır. Şu altın kuralı hatırlayın: güvenlik gizli bir yöntemde DEĞİL, anahtarda yatar!"
      },
      {
        en: "Now let's compare the two big families of encryption: symmetric and asymmetric! Symmetric encryption uses ONE shared secret key. It is super fast! A famous example is AES, and we use it for encrypting large data. Its only big problem? How do you share that secret key safely with the other person first?",
        tr: "Şimdi şifrelemenin iki büyük ailesini karşılaştıralım: simetrik ve asimetrik! Simetrik şifreleme TEK bir paylaşılan gizli anahtar kullanır. Çok hızlıdır! Ünlü bir örnek AES'tir ve onu büyük verileri şifrelemek için kullanırız. Tek büyük sorunu nedir? O gizli anahtarı önce karşı tarafla güvenli bir şekilde nasıl paylaşırsınız?"
      },
      {
        en: "That is where asymmetric encryption saves the day! It uses a pair of keys: a public key and a private key. It is slower than symmetric encryption. Famous examples are RSA and elliptic curves. We use it for exchanging keys and signatures! The beauty? Your public key can be given to ANYONE!",
        tr: "İşte asimetrik şifrelemenin günü kurtardığı yer burasıdır! Bir çift anahtar kullanır: bir açık anahtar (public key) ve bir gizli anahtar (private key). Simetrik şifrelemeye göre daha yavaştır. Ünlü örnekler RSA ve eliptik eğrilerdir. Onu anahtar değişimi ve imzalar için kullanırız! Güzelliği nedir? Açık anahtarınız HERKESE verilebilir!"
      },
      {
        en: "Picture the padlock analogy — you will never forget this! Imagine you give your friends an open padlock. Anyone can snap a padlock shut — that is the public key! But once it clicks shut, ONLY the owner has the key to open it — that is the private key! Isn't that a gorgeous picture?",
        tr: "Asma kilit benzetmesini gözünüzde canlandırın — bunu asla unutmayacaksınız! Arkadaşlarınıza açık bir asma kilit verdiğinizi hayal edin. Herkes o asma kilidi kapatabilir — bu açık anahtardır! Ama bir kez tık diye kapandığında, onu açacak anahtar YALNIZCA sahibindedir — bu gizli anahtardır! Harika bir benzetme değil mi?"
      },
      {
        en: "Now be super careful! Don't mix up hashing and encryption — teachers LOVE asking this on exams! Hashing is one-way; it is NOT reversible! Its output size is fixed. Its goal is integrity and password storage. An example is SHA-256. Encryption, on the other hand, IS reversible with the key! Its output is about the same size as the input. Its goal is confidentiality. An example is AES.",
        tr: "Şimdi çok dikkatli olun! Özetleme (hashing) ile şifrelemeyi (encryption) karıştırmayın — hocalar bunu sınavlarda sormaya BAYILIR! Özetleme tek yönlüdür; geri ÇEVRİLEMEZ! Çıktı boyutu sabittir. Amacı bütünlük ve parola saklamadır. Bir örnek SHA-256'dır. Şifreleme ise anahtarla geri ÇEVRİLEBİLİR! Çıktısı yaklaşık girdiyle aynı boyuttadır. Amacı gizliliktir. Bir örnek AES'tir."
      },
      {
        en: "Think about two real uses! When you download a file, you can verify it by comparing its hash with the published hash — that checks integrity! And remember Lesson Three: passwords are hashed, NOT encrypted! Why? Because even the website itself should NOT be able to read your password!",
        tr: "İki gerçek kullanım düşünün! Bir dosya indirdiğinizde, hash değerini yayımlanan hash ile karşılaştırarak doğrulayabilirsiniz — bu bütünlüğü kontrol eder! Ve Üçüncü Dersi hatırlayın: parolalar şifrelenmez, HASH'lenir! Neden? Çünkü web sitesinin kendisi bile parolanızı okuyamamalıdır!"
      },
      {
        en: "Now let's look at HTTPS — encryption on the web! Remember: HTTPS equals HTTP plus TLS. It works in three smart steps! Step one: the server proves its identity with a certificate issued by a trusted certificate authority. Step two: your browser and the server agree on a secret session key using asymmetric cryptography. Step three: all traffic between you and the server is then protected with fast symmetric encryption! So HTTPS protects confidentiality and integrity on the way, and proves the server's identity!",
        tr: "Şimdi HTTPS'e — web üzerindeki şifrelemeye — bakalım! Unutmayın: HTTPS eşittir HTTP artı TLS. Üç akıllı adımda çalışır! Birinci adım: sunucu, güvenilir bir sertifika otoritesi tarafından verilen bir sertifikayla kimliğini kanıtlar. İkinci adım: tarayıcınız ve sunucu, asimetrik kriptografi kullanarak gizli bir oturum anahtarı üzerinde anlaşır. Üçüncü adım: sizinle sunucu arasındaki tüm trafik daha sonra hızlı simetrik şifrelemeyle korunur! Yani HTTPS yolda gizliliği ve bütünlüğü korur ve sunucunun kimliğini kanıtlar!"
      },
      {
        en: "Wait — stop and remember one HUGE warning about the browser padlock! The padlock is NOT a guarantee that a website is honest or safe! It ONLY means the connection is encrypted! Phishing sites can use HTTPS and show a padlock too! Always check the real domain name!",
        tr: "Durun — tarayıcıdaki asma kilit hakkında ÇOK BÜYÜK bir uyarıyı hatırlayın! Asma kilit bir web sitesinin dürüst veya güvenli olduğunun garantisi DEĞİLDİR! YALNIZCA bağlantının şifreli olduğu anlamına gelir! Oltalama siteleri de HTTPS kullanabilir ve asma kilit gösterebilir! Her zaman gerçek alan adını kontrol edin!"
      },
      {
        en: "Finally, let's zoom out and see the whole picture: Defence in Depth! Think of layers like an onion protecting your treasure. Layer one — Network: firewall, HTTPS, and VPN. Layer two — Host: updates, antivirus, and permissions. Layer three — Application: safe code and input checks. Layer four — Data: encryption and backups. And the outermost layer of all? PEOPLE — training and good habits! No single layer is perfect. If one layer fails, the next layer still protects you! Woo-hoo! You just mastered Lesson Four!",
        tr: "Son olarak uzaklaşıp resmin tamamına bakalım: Derinlemesine Savunma (Defence in Depth)! Hazinenizi koruyan bir soğan gibi katmanlar düşünün. Birinci katman — Ağ (Network): güvenlik duvarı, HTTPS ve VPN. İkinci katman — Sistem/Host: güncellemeler, antivirüs ve izinler. Üçüncü katman — Uygulama (Application): güvenli kod ve girdi kontrolleri. Dördüncü katman — Veri (Data): şifreleme ve yedekler. Peki en dıştaki katman nedir? İNSANLAR — eğitim ve iyi alışkanlıklar! Tek bir katman mükemmel değildir. Bir katman başarısız olursa bir sonraki katman sizi hâlâ korur! Yaşasın! Dördüncü Derste ustalaştın!"
      }
    ],
    vocab: [
      {
        phrase: "lies in the key",
        simpleEn: "Means real encryption safety comes from keeping the secret key safe, not hiding how the algorithm works.",
        examples: [
          "In modern ciphers like AES, the security lies in the key, not in a secret method.",
          "Everyone can know how a lock works; its safety lies in the key."
        ],
        tr: "anahtarda yatmak / anahtara dayanmak"
      },
      {
        phrase: "shared secret key",
        simpleEn: "One single key that both the sender and the receiver must keep private in symmetric encryption.",
        examples: [
          "Symmetric encryption like AES is fast because both sides use one shared secret key.",
          "The hard problem is delivering the shared secret key without anyone seeing it."
        ],
        tr: "paylaşılan gizli anahtar"
      },
      {
        phrase: "snap a padlock shut",
        simpleEn: "To lock a padlock without needing its key — used to explain how anyone can use a public key.",
        examples: [
          "Anyone can snap a padlock shut, just like anyone can encrypt with your public key.",
          "You do not need the private key to snap a padlock shut."
        ],
        tr: "asma kilidi kapatmak / kilitlemek"
      },
      {
        phrase: "about the size of the input",
        simpleEn: "Describes ciphertext length — encrypted data stays roughly as long as the original message.",
        examples: [
          "Unlike a fixed-size hash, encrypted output is about the size of the input.",
          "When you encrypt a long video with AES, the result is about the size of the input."
        ],
        tr: "yaklaşık girdi boyutunda"
      },
      {
        phrase: "trusted certificate authority",
        simpleEn: "An official organization that verifies a website's identity and issues its HTTPS certificate.",
        examples: [
          "Your browser checks that the certificate came from a trusted certificate authority.",
          "In step one of HTTPS, the server proves who it is with a certificate from a trusted certificate authority."
        ],
        tr: "güvenilir sertifika otoritesi"
      },
      {
        phrase: "secret session key",
        simpleEn: "A temporary symmetric key agreed upon by your browser and the server for fast encrypted web browsing.",
        examples: [
          "Browser and server agree on a secret session key using asymmetric cryptography.",
          "Once they have the secret session key, all web traffic uses fast symmetric encryption."
        ],
        tr: "gizli oturum anahtarı"
      },
      {
        phrase: "not a guarantee",
        simpleEn: "Does not promise complete safety or honesty — especially said about the HTTPS padlock icon.",
        examples: [
          "The browser padlock is not a guarantee that a website is honest.",
          "Phishing pages can show a padlock too, so encryption alone is not a guarantee."
        ],
        tr: "bir garanti değildir"
      },
      {
        phrase: "defence in depth",
        simpleEn: "Using multiple layers of security so that if one protection fails, another layer stops the attack.",
        examples: [
          "Defence in depth protects network, host, application, data, and people.",
          "No single wall is perfect, which is why engineers rely on defence in depth."
        ],
        tr: "derinlemesine savunma"
      },
      {
        phrase: "outermost layer",
        simpleEn: "The very first, outside level of security — people, their training, and everyday habits.",
        examples: [
          "In defence in depth, the outermost layer is the people.",
          "Training users strengthens the outermost layer before attackers ever reach your servers."
        ],
        tr: "en dıştaki katman"
      }
    ],
    miniStory: {
      intro: "Meet Burak! Today Burak is sending a top-secret exam note and shopping online safely. Ready? Shout every answer with energy!",
      introTr: "Burak ile tanışın! Bugün Burak çok gizli bir sınav notu gönderiyor ve internette güvenli alışveriş yapıyor. Hazır mısın? Her cevabı enerjiyle söyle!",
      beats: [
        {
          type: "statement",
          en: "Burak wants to send the word HELLO secretly to his classmate, so he tries a Caesar cipher with key = 3 and turns HELLO into KHOOR.",
          tr: "Burak sınıf arkadaşına HELLO kelimesini gizlice göndermek ister, bu yüzden anahtar = 3 ile bir Sezar şifresi dener ve HELLO'yu KHOOR'a dönüştürür."
        },
        {
          type: "qa",
          q: "In a Caesar cipher, how many possible keys exist — so is it safe?",
          qTr: "Bir Sezar şifresinde kaç olası anahtar vardır — peki güvenli midir?",
          a: "Only 25 possible keys! NO, it is not safe — anyone can try all 25 keys in seconds!",
          aTr: "Sadece 25 olası anahtar! HAYIR, güvenli değildir — herkes 25 anahtarın tamamını saniyeler içinde deneyebilir!"
        },
        {
          type: "statement",
          en: "His professor laughs and tells Burak to use AES instead, explaining that modern security lies in the key, not in a secret method.",
          tr: "Hocası güler ve Burak'a bunun yerine AES kullanmasını söyler; modern güvenliğin gizli bir yöntemde değil anahtarda yattığını açıklar."
        },
        {
          type: "qa",
          q: "Is AES symmetric or asymmetric encryption?",
          qTr: "AES simetrik mi yoksa asimetrik şifreleme midir?",
          a: "Symmetric! One shared secret key — super fast for encrypting large data!",
          aTr: "Simetrik! Tek bir paylaşılan gizli anahtar — büyük verileri şifrelemek için çok hızlı!"
        },
        {
          type: "statement",
          en: "Now Burak wonders how to share that secret key safely online! His friend shows him asymmetric encryption using the padlock analogy.",
          tr: "Şimdi Burak o gizli anahtarı çevrimiçi olarak güvenli şekilde nasıl paylaşacağını merak eder! Arkadaşı ona asma kilit benzetmesiyle asimetrik şifrelemeyi gösterir."
        },
        {
          type: "qa",
          q: "In the padlock analogy, which key snaps the padlock shut and which key opens it?",
          qTr: "Asma kilit benzetmesinde hangi anahtar kilidi kapatır ve hangi anahtar onu açar?",
          a: "Anyone can snap it shut with the public key! Only the owner opens it with the private key!",
          aTr: "Herkes açık anahtarla (public key) kapatabilir! Yalnızca sahibi gizli anahtarla (private key) açar!"
        },
        {
          type: "statement",
          en: "Then Burak downloads a big Linux tool and compares its SHA-256 fingerprint with the website's published fingerprint to check integrity.",
          tr: "Sonra Burak büyük bir Linux aracı indirir ve bütünlüğü kontrol etmek için SHA-256 parmak izini web sitesinin yayımladığı parmak iziyle karşılaştırır."
        },
        {
          type: "qa",
          q: "Can Burak reverse that SHA-256 hash back into the original file?",
          qTr: "Burak o SHA-256 hash değerini tekrar orijinal dosyaya çevirebilir mi?",
          a: "No! Hashing is one-way — NOT reversible! Only encryption is reversible with the key!",
          aTr: "Hayır! Özetleme tek yönlüdür — geri ÇEVRİLEMEZ! Yalnızca şifreleme anahtarla geri çevrilebilir!"
        },
        {
          type: "statement",
          en: "Later, Burak opens a shopping website using HTTPS. First the server proves its identity with a certificate from a trusted certificate authority.",
          tr: "Daha sonra Burak HTTPS kullanan bir alışveriş sitesi açar. Önce sunucu güvenilir bir sertifika otoritesinden alınan bir sertifikayla kimliğini kanıtlar."
        },
        {
          type: "qa",
          q: "In HTTPS, which type of encryption agrees on the secret session key, and which protects all the traffic after that?",
          qTr: "HTTPS'te gizli oturum anahtarını hangi şifreleme türü belirler ve ondan sonraki tüm trafiği hangisi korur?",
          a: "Asymmetric cryptography agrees on the session key! Then fast symmetric encryption protects all the traffic!",
          aTr: "Asimetrik kriptografi oturum anahtarı üzerinde anlaşır! Sonra hızlı simetrik şifreleme tüm trafiği korur!"
        },
        {
          type: "statement",
          en: "Burak sees the little padlock icon in his browser and almost relaxes completely — until he remembers the warning from class!",
          tr: "Burak tarayıcısındaki küçük asma kilit simgesini görür ve neredeyse tamamen rahatlar — dersteki uyarıyı hatırlayana kadar!"
        },
        {
          type: "qa",
          q: "Does the browser padlock prove a website is honest and safe?",
          qTr: "Tarayıcıdaki asma kilit bir web sitesinin dürüst ve güvenli olduğunu kanıtlar mı?",
          a: "NO! It only means the connection is encrypted! Phishing sites can use HTTPS too!",
          aTr: "HAYIR! Sadece bağlantının şifreli olduğu anlamına gelir! Oltalama siteleri de HTTPS kullanabilir!"
        },
        {
          type: "statement",
          en: "Burak checks the real domain name carefully. It matches! Then he pictures defence in depth: network, host, application, data, and people!",
          tr: "Burak gerçek alan adını dikkatle kontrol eder. Eşleşiyor! Sonra derinlemesine savunmayı hayal eder: ağ, sistem, uygulama, veri ve insanlar!"
        },
        {
          type: "qa",
          q: "In defence in depth, what is the outermost layer protecting everything else?",
          qTr: "Derinlemesine savunmada diğer her şeyi koruyan en dıştaki katman nedir?",
          a: "The people! Training and good everyday security habits!",
          aTr: "İnsanlar! Eğitim ve iyi günlük güvenlik alışkanlıkları!"
        },
        {
          type: "statement",
          en: "Burak finishes his order safely and grins from ear to ear. Encryption, hashing, HTTPS, and layered defence — he finally sees how it all fits together!",
          tr: "Burak siparişini güvenle tamamlar ve kulaklarına kadar gülümser. Şifreleme, özetleme, HTTPS ve katmanlı savunma — sonunda hepsinin nasıl birleştiğini görür!"
        }
      ]
    },
    pov: {
      intro: "Listen to Burak's crypto adventure in Past, Present, and Future! Don't stop to study grammar — just feel the rhythm of the highlighted verbs!",
      introTr: "Burak'ın kripto macerasını Geçmiş, Geniş ve Gelecek zamanlarda dinle! Gramer çalışmak için durma — sadece vurgulanan fiillerin ritmini hisset!",
      tenses: {
        past: {
          label: "Past (Two Days Ago)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Two days ago, Burak [[shifted]] the word HELLO by three letters and [[got]] KHOOR with a Caesar cipher.",
              tr: "İki gün önce Burak HELLO kelimesini üç harf kaydırdı ve Sezar şifresiyle KHOOR elde etti."
            },
            {
              en: "He [[realized]] that 25 keys [[were]] far too weak, so he [[studied]] modern AES encryption.",
              tr: "25 anahtarın çok zayıf olduğunu fark etti, bu yüzden modern AES şifrelemesini inceledi."
            },
            {
              en: "His friend [[explained]] symmetric and asymmetric keys using a simple padlock analogy.",
              tr: "Arkadaşı basit bir asma kilit benzetmesi kullanarak simetrik ve asimetrik anahtarları anlattı."
            },
            {
              en: "Before running a download, Burak [[checked]] its SHA-256 hash and [[verified]] the file integrity.",
              tr: "Bir indirmeyi çalıştırmadan önce Burak SHA-256 özetini kontrol etti ve dosya bütünlüğünü doğruladı."
            },
            {
              en: "When he [[visited]] an HTTPS site, his browser [[agreed]] on a secret session key safely.",
              tr: "Bir HTTPS sitesini ziyaret ettiğinde tarayıcısı gizli bir oturum anahtarı üzerinde güvenle anlaştı."
            },
            {
              en: "Even with the padlock visible, he still [[checked]] the real domain before he [[logged]] in.",
              tr: "Asma kilit görünür olsa bile giriş yapmadan önce yine de gerçek alan adını kontrol etti."
            }
          ]
        },
        present: {
          label: "Present (Every Time)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "Every time Burak [[reads]] about encryption, he [[remembers]] that security [[lies]] in the key.",
              tr: "Burak ne zaman şifreleme hakkında okusa güvenliğin anahtarda yattığını hatırlar."
            },
            {
              en: "Symmetric encryption like AES [[runs]] fast and [[handles]] large amounts of data easily.",
              tr: "AES gibi simetrik şifreleme hızlı çalışır ve büyük miktarda veriyi kolayca işler."
            },
            {
              en: "Asymmetric encryption [[uses]] a public and private key pair to exchange keys safely.",
              tr: "Asimetrik şifreleme anahtarları güvenle paylaşmak için açık ve gizli anahtar çifti kullanır."
            },
            {
              en: "Hashing [[stays]] strictly one-way, so websites [[hash]] passwords instead of encrypting them.",
              tr: "Özetleme (hashing) kesin olarak tek yönlü kalır, bu yüzden web siteleri parolaları şifrelemek yerine hashler."
            },
            {
              en: "HTTPS [[combines]] certificates, asymmetric key exchange, and fast symmetric encryption.",
              tr: "HTTPS sertifikaları, asimetrik anahtar değişimini ve hızlı simetrik şifrelemeyi birleştirir."
            },
            {
              en: "And defence in depth [[protects]] data across network, host, app, data, and human layers.",
              tr: "Ve derinlemesine savunma veriyi ağ, sistem, uygulama, veri ve insan katmanları boyunca korur."
            }
          ]
        },
        future: {
          label: "Future (Next Project)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In his next project, Burak [[will protect]] every user connection with HTTPS and TLS.",
              tr: "Bir sonraki projesinde Burak her kullanıcı bağlantısını HTTPS ve TLS ile koruyacak."
            },
            {
              en: "He [[will never invent]] a secret toy cipher because real security [[will rely]] on proven tools like AES.",
              tr: "Asla gizli bir oyuncak şifre icat etmeyecek çünkü gerçek güvenlik AES gibi kanıtlanmış araçlara dayanacak."
            },
            {
              en: "His team [[will hash]] downloaded packages with SHA-256 so users [[will detect]] any tampering.",
              tr: "Ekibi indirilen paketleri SHA-256 ile özetleyecek, böylece kullanıcılar herhangi bir müdahaleyi fark edecek."
            },
            {
              en: "They [[will teach]] new students that a browser padlock [[will not stop]] a phishing site by itself.",
              tr: "Yeni öğrencilere bir tarayıcı asma kilidinin bir oltalama sitesini tek başına durdurmayacağını öğretecekler."
            },
            {
              en: "If one defence layer [[fails]], another layer in their defence in depth [[will catch]] the attack.",
              tr: "Bir savunma katmanı başarısız olursa derinlemesine savunmadaki başka bir katman saldırıyı yakalayacak."
            },
            {
              en: "And Burak [[will always remember]] that well-trained people [[will form]] the strongest outer layer!",
              tr: "Ve Burak iyi eğitilmiş insanların en güçlü dış katmanı oluşturacağını her zaman hatırlayacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "Hashing or encryption: which one is reversible, and why are passwords hashed instead of encrypted?",
        qTr: "Özetleme (hashing) mi yoksa şifreleme mi geri çevrilebilir ve parolalar neden şifrelenmek yerine hashlenir?",
        a: "Encryption is reversible with the key, while hashing is one-way. Passwords are hashed so that even the website itself cannot read them.",
        aTr: "Şifreleme anahtarla geri çevrilebilir, özetleme ise tek yönlüdür. Parolalar, web sitesinin kendisi bile onları okuyamasın diye hashlenir."
      },
      {
        q: "Describe the three steps of HTTPS (HTTP + TLS) when your browser connects to a server.",
        qTr: "Tarayıcınız bir sunucuya bağlandığında HTTPS'in (HTTP + TLS) üç adımını açıklayın.",
        a: "1) The server proves its identity with a certificate from a trusted certificate authority. 2) Browser and server agree on a secret session key using asymmetric cryptography. 3) All traffic is protected with fast symmetric encryption.",
        aTr: "1) Sunucu, güvenilir bir sertifika otoritesinin verdiği sertifikayla kimliğini kanıtlar. 2) Tarayıcı ve sunucu asimetrik kriptografiyle gizli bir oturum anahtarında anlaşır. 3) Tüm trafik hızlı simetrik şifrelemeyle korunur."
      },
      {
        q: "Does the browser padlock prove a website is safe and honest?",
        qTr: "Tarayıcıdaki asma kilit bir web sitesinin güvenli ve dürüst olduğunu kanıtlar mı?",
        a: "No. It only means the connection is encrypted. Phishing sites can use HTTPS and show a padlock too.",
        aTr: "Hayır. Yalnızca bağlantının şifreli olduğu anlamına gelir. Oltalama siteleri de HTTPS kullanabilir ve asma kilit gösterebilir."
      }
    ]
  },
  {
    id: 5,
    shortTitle: "Secure Projects, AI & Law",
    title: "Lesson 5: Secure Projects, AI, Ethical Hacking & Hands-On Lab",
    subtitle: "Build safely, question AI output, respect the law, and solve all three class activities!",
    slideRange: "Slides 27–39 (Main Lecture)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Woohoo! You made it to Lesson Five — the grand finale of Week Fourteen! Take a proud breath and smile! Today we tie everything together: security in your own coding projects, AI and security, ethical hacking and the law, six everyday habits, and the three fun class activities plus our final exam check!",
        tr: "Yaşasın! Beşinci Derse — 14. Haftanın büyük finaline — ulaştın! Gururla bir nefes al ve gülümse! Bugün her şeyi birbirine bağlıyoruz: kendi kodlama projelerinde güvenlik, yapay zekâ ve güvenlik, etik hackerlık ve hukuk, altı günlük alışkanlık, üç eğlenceli sınıf etkinliği ve final sınavı kontrolümüz!"
      },
      {
        en: "First: security in your own projects! NEVER put passwords or API keys directly in your code or in Git! Once a secret is pushed to GitHub, assume the secret is leaked and replace it immediately! Always validate input and use parameterised queries. Follow least privilege. Keep dependencies updated. And log important events — remember, you cannot respond to what you cannot see! Practice 'secure by design': think about how your project could be abused WHILE designing it, not after the first attack!",
        tr: "Birincisi: kendi projelerinizde güvenlik! ASLA parolaları veya API anahtarlarını doğrudan kodunuza ya da Git'e koymayın! Bir sır bir kez GitHub'a gönderildiğinde sızdırıldığını varsayın ve hemen değiştirin! Her zaman girdiyi doğrulayın ve parametreli sorgular kullanın. En az yetki ilkesine uyun. Bağımlılıkları güncel tutun. Ve önemli olayları kaydedin (loglayın) — unutmayın, göremediğiniz şeye müdahale edemezsiniz! 'Tasarım gereği güvenli' (secure by design) anlayışını uygulayın: projenizin nasıl kötüye kullanılabileceğini ilk saldırıdan sonra değil, tasarlarken düşünün!"
      },
      {
        en: "Next, let's talk about AI and security! AI makes better phishing possible: it writes fluent, personalised messages, and it can even clone voices! So poor grammar is NO longer a reliable red flag! Also, AI-generated code may be insecure — for example, SQL built by string concatenation! Always review it before use, just like we learned in Weeks Eleven and Twelve!",
        tr: "Sırada yapay zekâ ve güvenlik var! Yapay zekâ daha iyi oltalamayı mümkün kılar: akıcı, kişiselleştirilmiş mesajlar yazar ve hatta sesleri klonlayabilir! Bu yüzden kötü dilbilgisi ARTIK güvenilir bir kırmızı bayrak değildir! Ayrıca yapay zekânın ürettiği kod güvensiz olabilir — örneğin metin birleştirmeyle kurulmuş SQL! Tıpkı 11. ve 12. Haftalarda öğrendiğimiz gibi kullanmadan önce her zaman gözden geçirin!"
      },
      {
        en: "There are two more AI dangers! One is prompt injection: hidden instructions inside a web page or document can steer an AI assistant that reads it! Two: NEVER paste passwords, API keys, or personal data into AI tools! Remember the golden rule: treat AI output like code from a stranger — read it, test it, and take responsibility for it!",
        tr: "İki yapay zekâ tehlikesi daha var! Birincisi komut/istem enjeksiyonu (prompt injection): bir web sayfası veya belgenin içindeki gizli talimatlar, onu okuyan bir yapay zekâ asistanını yönlendirebilir! İkincisi: ASLA parolaları, API anahtarlarını veya kişisel verileri yapay zekâ araçlarına yapıştırmayın! Altın kuralı hatırlayın: yapay zekâ çıktısına bir yabancıdan gelen kod gibi davranın — okuyun, test edin ve sorumluluğunu üstlenin!"
      },
      {
        en: "Now let's talk about ethical hacking and the law! Security professionals test systems ONLY with written permission — through penetration testing or bug bounty programs. Accessing a system without permission is ILLEGAL — even 'just to look' and even if you cause NO damage! Practise only on your own systems or on deliberately vulnerable training apps built for learning, such as OWASP Juice Shop! And next week, in Week Fifteen, we dive into Engineering Ethics, Law, and Society: IEEE Code of Ethics, KVKK, GDPR, algorithmic discrimination, Boeing 737 MAX, and Cambridge Analytica!",
        tr: "Şimdi etik hackerlık ve hukuktan konuşalım! Güvenlik uzmanları sistemleri YALNIZCA yazılı izinle test eder — sızma testi (penetration testing) veya hata ödül (bug bounty) programları aracılığıyla. İzin olmadan bir sisteme erişmek YASA DIŞIDIR — 'sadece bakmak için' olsa ve HİÇBİR zarar vermeseniz bile! Yalnızca kendi sistemlerinizde veya OWASP Juice Shop gibi öğrenmek için kasıtlı olarak zayıf bırakılmış eğitim uygulamalarında pratik yapın! Ve gelecek hafta, 15. Haftada, Mühendislik Etiği, Hukuk ve Topluma dalıyoruz: IEEE Etik Kodu, KVKK, GDPR, algoritmik ayrımcılık, Boeing 737 MAX ve Cambridge Analytica!"
      },
      {
        en: "Here are six everyday security habits you should start today! One: update your system and apps. Two: use a unique password for each account, kept in a password manager. Three: turn on multifactor authentication, starting with your email! Four: keep an offline backup of what matters. Five: pause before you click — check the sender and real domain. Six: lock your screen, and avoid sensitive logins on public Wi-Fi. Remember: your email account is the key to ALL others — protect it first!",
        tr: "İşte bugün başlamanız gereken altı günlük güvenlik alışkanlığı! Bir: sisteminizi ve uygulamalarınızı güncelleyin. İki: bir parola yöneticisinde saklanan, her hesap için benzersiz bir parola kullanın. Üç: e-postanızdan başlayarak çok faktörlü kimlik doğrulamayı açın! Dört: önemli olan şeylerin çevrimdışı yedeğini tutun. Beş: tıklamadan önce duraklayın — göndericiyi ve gerçek alan adını kontrol edin. Altı: ekranınızı kilitleyin ve halka açık Wi-Fi üzerinde hassas girişlerden kaçının. Unutmayın: e-posta hesabınız DİĞER TÜM hesapların anahtarıdır — önce onu koruyun!"
      },
      {
        en: "Now let's review Activity One: Hashing in the Terminal! On Linux, we run echo -n 'hello' piped to sha256sum, and echo -n 'Hello' piped to sha256sum (on macOS, use shasum -a 256). What do we notice? One single capital letter gives a completely different hash: 2cf24dba5fb0... versus 185f8db32271...! Second, even if you hash a very long sentence, is the output longer? NO! The output is ALWAYS 64 hex characters — that is 256 bits! Third, without a salt, equal passwords have equal hashes, so an attacker who cracks one sees everyone with that password and can use precomputed tables. A random salt per user fixes that!",
        tr: "Şimdi Birinci Etkinliği gözden geçirelim: Terminalde Hashleme! Linux'ta echo -n 'hello' komutunu sha256sum'a, ve echo -n 'Hello' komutunu sha256sum'a bağlayıp çalıştırırız (macOS'ta shasum -a 256 kullanın). Ne fark ederiz? Tek bir büyük harf tamamen farklı bir hash verir: 2cf24dba5fb0... ile 185f8db32271...! İkincisi, çok uzun bir cümleyi hashleseniz bile çıktı uzar mı? HAYIR! Çıktı HER ZAMAN 64 onaltılık (hex) karakterdir — yani 256 bit! Üçüncüsü, tuz (salt) olmadan aynı parolalar aynı hash değerlerine sahiptir; bu yüzden birini kıran saldırgan o parolaya sahip herkesi görür ve önceden hesaplanmış tabloları kullanabilir. Kullanıcı başına rastgele bir tuz bunu düzeltir!"
      },
      {
        en: "Now Activity Two: Break the Caesar Cipher! The ciphertext is: XJJ DTZ FY YMJ JCFR. Using tr 'B-ZA' 'A-Z' shifts 1 backwards. Trying shifts reveals the answer: shift 5, using tr 'F-ZA-E' 'A-Z', gives the secret message: SEE YOU AT THE EXAM! Why is a 25-key cipher unsafe? An attacker tries all 25 keys in a moment — brute force! Meanwhile, AES-128 has 2 to the power of 128 — roughly 3.4 times 10 to the 38 keys! Trying them all is impossible in practice!",
        tr: "Şimdi İkinci Etkinlik: Sezar Şifresini Kır! Şifreli metin şu: XJJ DTZ FY YMJ JCFR. tr 'B-ZA' 'A-Z' kullanmak 1 harf geri kaydırır. Kaydırmaları denemek cevabı ortaya çıkarır: kaydırma 5, tr 'F-ZA-E' 'A-Z' kullanarak gizli mesajı verir: SEE YOU AT THE EXAM! 25 anahtarlı bir şifre neden güvensizdir? Bir saldırgan 25 anahtarın tamamını bir anda dener — kaba kuvvet (brute force)! Bu arada AES-128'in 2 üzeri 128 — yaklaşık 3,4×10^38 anahtarı vardır! Hepsini denemek pratikte imkânsızdır!"
      },
      {
        en: "And Activity Three: Spot the Phish! Let's check all five fictional addresses! Number one: login.university.example/portal over HTTPS — looks fine, the domain is university.example! Number two: university.example.login-check.net over HTTPS — PHISHING, the real domain is login-check.net! Number three: univ3rsity.example over plain HTTP — SUSPICIOUS, a '3' instead of 'e', and NO HTTPS! Number four: university.example@evil.example/login over HTTPS — PHISHING, everything before the '@' sign is only a username, so the real host is evil.example! Number five: an email saying 'Your password expires today. Reply with your current password.' — PHISHING, no real service asks for your password by email!",
        tr: "Ve Üçüncü Etkinlik: Oltalamayı Yakala! Beş kurgusal adresin tamamını kontrol edelim! Bir numara: HTTPS üzerinden login.university.example/portal — iyi görünüyor, alan adı university.example! İki numara: HTTPS üzerinden university.example.login-check.net — OLTALAMA, gerçek alan adı login-check.net! Üç numara: düz HTTP üzerinden univ3rsity.example — ŞÜPHELİ, 'e' yerine '3' var ve HTTPS YOK! Dört numara: HTTPS üzerinden university.example@evil.example/login — OLTALAMA, '@' işaretinden önceki her şey sadece bir kullanıcı adıdır, gerçek sunucu evil.example'dır! Beş numara: 'Parolanız bugün sona eriyor. Mevcut parolanızla yanıtlayın.' diyen bir e-posta — OLTALAMA, hiçbir gerçek hizmet sizden e-posta ile parolanızı istemez!"
      },
      {
        en: "Let's finish with the five Check Your Understanding questions! One: DDoS breaks availability. Two: parameterised queries stop SQL injection because input is passed as data, never parsed as SQL. Three: a long passphrase beats a short complex password because length multiplies possibilities far more. Four: encryption is reversible with the key, while hashing is one-way. Five: the browser padlock does NOT prove a site is safe — only that the connection is encrypted!",
        tr: "Beş Anladığınızı Kontrol Edin sorusuyla bitirelim! Bir: DDoS erişilebilirliği bozar. İki: parametreli sorgular SQL enjeksiyonunu durdurur çünkü girdi asla SQL olarak ayrıştırılmaz, veri olarak iletilir. Üç: uzun bir parola cümlesi kısa karmaşık bir parolayı yener çünkü uzunluk olasılıkları çok daha fazla çarpar. Dört: şifreleme anahtarla geri çevrilebilir, özetleme ise tek yönlüdür. Beş: tarayıcı asma kilidi bir sitenin güvenli olduğunu KANITLAMAZ — yalnızca bağlantının şifreli olduğunu gösterir!"
      },
      {
        en: "Want to keep learning safely after class? Check out Brookshear's textbook Chapter 3 section 3.5 and Chapter 4 section 4.5, CS50 Cybersecurity, the OWASP Top 10, OWASP Juice Shop for legal practice, NIST SP 800-63B password guidelines, and Have I Been Pwned to check if your email ever appeared in a data breach! HUGE congratulations — you just completed all five lessons of Week Fourteen!",
        tr: "Dersten sonra güvenle öğrenmeye devam etmek ister misiniz? Brookshear'in ders kitabının 3. Bölüm 3.5 ve 4. Bölüm 4.5 kısımlarına, CS50 Cybersecurity'ye, OWASP Top 10'a, yasal pratik için OWASP Juice Shop'a, NIST SP 800-63B parola rehberine ve e-postanızın herhangi bir veri ihlalinde görünüp görünmediğini kontrol etmek için Have I Been Pwned'a göz atın! KOCAMAN tebrikler — 14. Haftanın beş dersinin tamamını bitirdin!"
      }
    ],
    vocab: [
      {
        phrase: "secure by design",
        simpleEn: "Thinking about how attackers might abuse your system while planning it, not waiting until after an attack.",
        examples: [
          "Good engineers practise secure by design from the very first sketch of a project.",
          "Waiting until after a breach is the opposite of secure by design."
        ],
        tr: "tasarım gereği güvenli"
      },
      {
        phrase: "clone voices",
        simpleEn: "Using AI to copy how a real person sounds so scammers can make believable fake phone calls.",
        examples: [
          "Modern AI can write fluent messages and even clone voices for phishing calls.",
          "Because AI can clone voices, always verify surprising money or password requests."
        ],
        tr: "sesleri klonlamak"
      },
      {
        phrase: "prompt injection",
        simpleEn: "Hiding sneaky instructions inside a web page or document to hijack an AI assistant that reads it.",
        examples: [
          "Prompt injection tricks an AI assistant into following hidden text inside a webpage.",
          "Never trust untrusted documents blindly when an AI reads them because of prompt injection."
        ],
        tr: "istem / komut enjeksiyonu (prompt injection)"
      },
      {
        phrase: "code from a stranger",
        simpleEn: "A reminder to never trust AI-generated code blindly — read it, test it, and own the risk.",
        examples: [
          "Treat AI output like code from a stranger: read it and test it before shipping.",
          "AI can write SQL concatenation bugs, so review it like code from a stranger."
        ],
        tr: "bir yabancıdan gelen kod"
      },
      {
        phrase: "written permission",
        simpleEn: "Clear, formal approval on paper or email before testing any computer system you do not own.",
        examples: [
          "Ethical hackers only test systems when they have written permission.",
          "Penetration testing without written permission is illegal, even just to look."
        ],
        tr: "yazılı izin"
      },
      {
        phrase: "deliberately vulnerable",
        simpleEn: "Built with intentional security flaws so students can practise finding bugs safely and legally.",
        examples: [
          "OWASP Juice Shop is a deliberately vulnerable web app built for legal practice.",
          "Only practise attacking your own laptop or a deliberately vulnerable training app."
        ],
        tr: "kasıtlı olarak savunmasız / açıklı"
      },
      {
        phrase: "key to all others",
        simpleEn: "Describes your email account because attackers can reset almost every other account through it.",
        examples: [
          "Protect your email first with MFA because it is the key to all others.",
          "If a hacker enters your email, they hold the key to all others."
        ],
        tr: "diğer tümünün anahtarı"
      },
      {
        phrase: "precomputed tables",
        simpleEn: "Huge ready-made lists of hashes that let attackers crack unsalted passwords very fast.",
        examples: [
          "Without a salt, attackers can match stolen hashes using precomputed tables.",
          "Adding a unique random salt per user defeats precomputed tables."
        ],
        tr: "önceden hesaplanmış tablolar"
      },
      {
        phrase: "brute force",
        simpleEn: "Trying every single possible key one by one until the secret message unlocks.",
        examples: [
          "A Caesar cipher falls instantly to brute force because there are only 25 keys.",
          "AES-128 resists brute force with roughly 3.4 times 10 to the 38 possible keys."
        ],
        tr: "kaba kuvvet (yöntemi)"
      }
    ],
    miniStory: {
      intro: "Meet Simge! She is preparing for her Week Fourteen security lab and building her final coding project with an AI helper. Shout out every answer!",
      introTr: "Simge ile tanışın! 14. Hafta güvenlik laboratuvarına hazırlanıyor ve bir yapay zekâ yardımcısıyla final kodlama projesini yapıyor. Her cevabı sesli söyle!",
      beats: [
        {
          type: "statement",
          en: "Simge pushes her new Python app to GitHub — then suddenly freezes! She accidentally committed her real API key inside the code!",
          tr: "Simge yeni Python uygulamasını GitHub'a yükler — sonra aniden donakalır! Kazara gerçek API anahtarını kodun içinde göndermiştir!"
        },
        {
          type: "qa",
          q: "Once a secret is pushed to GitHub, what must Simge assume and do?",
          qTr: "Bir sır bir kez GitHub'a gönderildiğinde Simge neyi varsaymalı ve ne yapmalıdır?",
          a: "Assume the secret is leaked and replace it immediately!",
          aTr: "Sırrın sızdırıldığını varsaymalı ve hemen değiştirmelidir!"
        },
        {
          type: "statement",
          en: "Next, Simge asks an AI tool to write a database search function. The AI returns SQL built with string concatenation!",
          tr: "Sonra Simge bir yapay zekâ aracından veritabanı arama fonksiyonu yazmasını ister. Yapay zekâ metin birleştirmeyle kurulmuş SQL döndürür!"
        },
        {
          type: "qa",
          q: "How should Simge treat AI-generated code?",
          qTr: "Simge yapay zekânın ürettiği koda nasıl davranmalıdır?",
          a: "Like code from a stranger! Read it, test it, fix the bug, and take responsibility for it!",
          aTr: "Bir yabancıdan gelen kod gibi! Okuyun, test edin, hatayı düzeltin ve sorumluluğunu alın!"
        },
        {
          type: "statement",
          en: "She also never pastes passwords, API keys, or personal data into AI tools, and watches out for hidden prompt injection inside webpages.",
          tr: "Ayrıca asla yapay zekâ araçlarına parola, API anahtarı veya kişisel veri yapıştırmaz ve web sayfalarının içindeki gizli istem enjeksiyonlarına dikkat eder."
        },
        {
          type: "qa",
          q: "True or false: poor grammar is still a reliable red flag against AI-written phishing messages.",
          qTr: "Doğru mu yanlış mı: kötü dilbilgisi yapay zekâ tarafından yazılmış oltalama mesajlarına karşı hâlâ güvenilir bir kırmızı bayraktır.",
          a: "FALSE! AI writes fluent, personalised messages and can even clone voices!",
          aTr: "YANLIŞ! Yapay zekâ akıcı, kişiselleştirilmiş mesajlar yazar ve hatta sesleri klonlayabilir!"
        },
        {
          type: "statement",
          en: "In the terminal lab, Simge cracks Activity Two's Caesar cipher: XJJ DTZ FY YMJ JCFR. She tests shifts using the tr command!",
          tr: "Terminal laboratuvarında Simge İkinci Etkinliğin Sezar şifresini kırar: XJJ DTZ FY YMJ JCFR. tr komutunu kullanarak kaydırmaları test eder!"
        },
        {
          type: "qa",
          q: "What shift unlocks XJJ DTZ FY YMJ JCFR, and what is the hidden sentence?",
          qTr: "XJJ DTZ FY YMJ JCFR metnini hangi kaydırma açar ve gizli cümle nedir?",
          a: "Shift 5! It reveals: SEE YOU AT THE EXAM!",
          aTr: "Kaydırma 5! Şunu ortaya çıkarır: SEE YOU AT THE EXAM!"
        },
        {
          type: "statement",
          en: "Then Simge runs Activity One: sha256sum on 'hello' and 'Hello', plus a very long sentence. Every single output is exactly 64 hex characters — 256 bits!",
          tr: "Sonra Simge Birinci Etkinliği çalıştırır: 'hello' ve 'Hello' üzerinde sha256sum, ayrıca çok uzun bir cümle. Her çıktı tam olarak 64 hex karakterdir — 256 bit!"
        },
        {
          type: "qa",
          q: "Now look at Activity Three's link: university.example@evil.example/login — what is the REAL host?",
          qTr: "Şimdi Üçüncü Etkinliğin bağlantısına bak: university.example@evil.example/login — GERÇEK sunucu (host) nedir?",
          a: "evil.example! Everything before the '@' sign is only a username — total phishing!",
          aTr: "evil.example! '@' işaretinden önceki her şey sadece bir kullanıcı adıdır — tam bir oltalama!"
        },
        {
          type: "statement",
          en: "Simge's classmate jokes, 'Hey, let's test the university portal without telling anyone — just to look!' Simge stops him right away!",
          tr: "Simge'nin sınıf arkadaşı şaka yapar: 'Hey, kimseye söylemeden üniversite portalını test edelim — sadece bakmak için!' Simge onu hemen durdurur!"
        },
        {
          type: "qa",
          q: "Is accessing a system without permission legal if you are 'just looking' and cause no damage?",
          qTr: "'Sadece bakıyorsanız' ve hiçbir zarar vermiyorsanız izin olmadan bir sisteme erişmek yasal mıdır?",
          a: "NO! It is illegal without written permission — even just to look!",
          aTr: "HAYIR! Yazılı izin olmadan yasa dışıdır — sadece bakmak için bile!"
        },
        {
          type: "statement",
          en: "Instead, they practise legally on OWASP Juice Shop, a deliberately vulnerable training app built for learning.",
          tr: "Bunun yerine öğrenmek için yapılmış, kasıtlı olarak savunmasız bir eğitim uygulaması olan OWASP Juice Shop üzerinde yasal olarak pratik yaparlar."
        },
        {
          type: "qa",
          q: "Among all your accounts, which one should you protect with MFA FIRST because it is the key to all others?",
          qTr: "Tüm hesaplarınız arasında diğer hepsinin anahtarı olduğu için ÖNCE hangisini MFA ile korumalısınız?",
          a: "Your email account! Protect your email first!",
          aTr: "E-posta hesabınız! Önce e-postanızı koruyun!"
        },
        {
          type: "statement",
          en: "Simge checks off all six everyday security habits, locks her screen, and heads into Week Fifteen ready to become a responsible engineer!",
          tr: "Simge altı günlük güvenlik alışkanlığının tamamını işaretler, ekranını kilitler ve sorumlu bir mühendis olmaya hazır şekilde 15. Haftaya ilerler!"
        }
      ]
    },
    pov: {
      intro: "Hear Simge's final Week Fourteen story in Past, Present, and Future! Relax and notice how naturally the highlighted verbs shift!",
      introTr: "Simge'nin son 14. Hafta hikâyesini Geçmiş, Geniş ve Gelecek zamanlarda dinle! Rahatla ve vurgulanan fiillerin ne kadar doğal değiştiğine dikkat et!",
      tenses: {
        past: {
          label: "Past (Last Lab)",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In last week's lab, Simge accidentally [[pushed]] an API key to GitHub and immediately [[replaced]] it.",
              tr: "Geçen haftaki laboratuvarda Simge kazara GitHub'a bir API anahtarı gönderdi ve onu hemen değiştirdi."
            },
            {
              en: "She [[reviewed]] the AI-generated SQL code carefully and [[caught]] a string concatenation flaw.",
              tr: "Yapay zekânın ürettiği SQL kodunu dikkatle inceledi ve bir metin birleştirme açığı yakaladı."
            },
            {
              en: "In the terminal, she [[hashed]] different strings and [[observed]] that every SHA-256 output stayed 64 hex characters.",
              tr: "Terminalde farklı metinleri hashledi ve her SHA-256 çıktısının 64 hex karakter kaldığını gözlemledi."
            },
            {
              en: "She [[broke]] the Caesar cipher with shift 5 and [[decoded]] 'SEE YOU AT THE EXAM'.",
              tr: "Sezar şifresini 5 kaydırmayla kırdı ve 'SEE YOU AT THE EXAM' mesajını çözdü."
            },
            {
              en: "During Activity Three, she [[spotted]] the '@' trick and [[identified]] evil.example as the real host.",
              tr: "Üçüncü Etkinlik sırasında '@' numarasını fark etti ve gerçek sunucu olarak evil.example'ı belirledi."
            },
            {
              en: "She [[refused]] to test any live system without written permission and [[practised]] on OWASP Juice Shop.",
              tr: "Yazılı izin olmadan herhangi bir canlı sistemi test etmeyi reddetti ve OWASP Juice Shop üzerinde pratik yaptı."
            }
          ]
        },
        present: {
          label: "Present (Every Project)",
          trLabel: "Geniş Zaman",
          segments: [
            {
              en: "In every project, Simge [[keeps]] secrets out of Git and [[designs]] security in from the start.",
              tr: "Her projede Simge sırları Git'in dışında tutar ve güvenliği en baştan tasarlar."
            },
            {
              en: "She [[logs]] important events because she [[knows]] you cannot respond to what you cannot see.",
              tr: "Önemli olayları kaydeder çünkü göremediğin şeye müdahale edemeyeceğini bilir."
            },
            {
              en: "Whenever she [[uses]] AI tools, she [[treats]] every answer like code from a stranger.",
              tr: "Ne zaman yapay zekâ araçları kullansa her cevaba bir yabancıdan gelen kod gibi davranır."
            },
            {
              en: "She never [[pastes]] passwords, API keys, or personal data into external AI prompts.",
              tr: "Asla parolaları, API anahtarlarını veya kişisel verileri harici yapay zekâ istemlerine yapıştırmaz."
            },
            {
              en: "She [[checks]] every suspicious domain carefully because AI [[writes]] fluent phishing messages now.",
              tr: "Her şüpheli alan adını dikkatle kontrol eder çünkü yapay zekâ artık akıcı oltalama mesajları yazar."
            },
            {
              en: "And she [[follows]] all six everyday habits, starting by locking down her email with MFA.",
              tr: "Ve e-postasını MFA ile kilitlemekten başlayarak altı günlük alışkanlığın tamamına uyar."
            }
          ]
        },
        future: {
          label: "Future (Week 15 & Beyond)",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week in Week Fifteen, Simge [[will study]] engineering ethics, KVKK, and GDPR.",
              tr: "Gelecek hafta 15. Haftada Simge mühendislik etiğini, KVKK'yı ve GDPR'yi çalışacak."
            },
            {
              en: "As a future engineer, she [[will build]] software that [[will be]] secure by design from day one.",
              tr: "Geleceğin bir mühendisi olarak ilk günden itibaren tasarım gereği güvenli olacak yazılımlar inşa edecek."
            },
            {
              en: "She [[will test]] security legally through bug bounty programs or with written permission only.",
              tr: "Güvenliği yalnızca hata ödül programlarıyla veya yazılı izinle yasal olarak test edecek."
            },
            {
              en: "When AI tools [[suggest]] code, she [[will inspect]] and test every line before shipping.",
              tr: "Yapay zekâ araçları kod önerdiğinde yayınlamadan önce her satırı inceleyecek ve test edecek."
            },
            {
              en: "She [[will maintain]] offline backups, unique passwords, and prompt software updates every month.",
              tr: "Her ay çevrimdışı yedekleri, benzersiz parolaları ve hızlı yazılım güncellemelerini sürdürecek."
            },
            {
              en: "With these habits, Simge [[will protect]] her users and [[will stay]] ahead of everyday cyber threats!",
              tr: "Bu alışkanlıklarla Simge kullanıcılarını koruyacak ve günlük siber tehditlerin bir adım önünde kalacak!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "In Activity 1 (SHA-256), if you hash a very long sentence instead of 'hello', is the output longer — and what does a salt fix?",
        qTr: "Etkinlik 1'de (SHA-256), 'hello' yerine çok uzun bir cümleyi hashlerseniz çıktı daha uzun olur mu — ve tuz (salt) neyi düzeltir?",
        a: "No! SHA-256 output is always 64 hex characters (256 bits) regardless of input size. A random salt per user stops identical passwords from having identical hashes and defeats precomputed tables.",
        aTr: "Hayır! SHA-256 çıktısı girdi boyutundan bağımsız olarak her zaman 64 hex karakterdir (256 bit). Kullanıcı başına rastgele bir tuz, aynı parolaların aynı hash değerlerine sahip olmasını engeller ve önceden hesaplanmış tabloları bozar."
      },
      {
        q: "Why is university.example@evil.example/login a phishing URL, and what is the rule for reading it?",
        qTr: "university.example@evil.example/login neden bir oltalama adresidir ve bunu okuma kuralı nedir?",
        a: "Everything before the '@' symbol is treated only as a username. The real host you connect to is evil.example, not university.example.",
        aTr: "'@' sembolünden önceki her şey yalnızca kullanıcı adı olarak işlenir. Bağlandığınız gerçek sunucu university.example değil, evil.example'dır."
      },
      {
        q: "When is it legal to test a system for security vulnerabilities, and what should you do if you accidentally push an API key to GitHub?",
        qTr: "Bir sistemi güvenlik açıklarına karşı test etmek ne zaman yasaldır ve yanlışlıkla GitHub'a bir API anahtarı gönderirseniz ne yapmalısınız?",
        a: "It is legal only with written permission (or on your own systems / deliberately vulnerable apps like OWASP Juice Shop); testing without permission is illegal even 'just to look'. An API key pushed to GitHub must be assumed leaked and replaced immediately.",
        aTr: "Yalnızca yazılı izinle (veya kendi sistemlerinizde / OWASP Juice Shop gibi kasıtlı açıklı uygulamalarda) yasaldır; izinsiz test etmek 'sadece bakmak için' bile yasa dışıdır. GitHub'a gönderilen bir API anahtarının sızdırıldığı varsayılmalı ve hemen değiştirilmelidir."
      }
    ]
  }
];
