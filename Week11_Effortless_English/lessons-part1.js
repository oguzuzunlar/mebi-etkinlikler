window.EE_LESSONS_PART1 = [
  {
    id: 1,
    shortTitle: "AI, ML & Learning Types",
    title: "Lesson 1: AI, Machine Learning & How Machines Learn",
    subtitle: "From everyday apps and the Turing test to the three main ways machines learn from data.",
    slideRange: "Slides 1–8 (Week 11)",
    accent: "#4f46e5",
    mainTalk: [
      {
        en: "Hey! Welcome to Week 11 of Introduction to Computer Engineering! Are you ready? Smile, relax your shoulders, and take a nice deep breath. Today we are jumping into one of the most exciting topics in the entire world: Artificial Intelligence and Machine Learning! Last week, in Week 10, we studied computer networks and learned how computers talk to each other. That huge global Internet gave us massive amounts of data and powerful computing, and guess what? That made modern AI possible! And looking ahead, Week 12 will be Software Engineering, and Week 13 will be Databases and SQL. Everything connects together beautifully!",
        tr: "Selam! Bilgisayar Mühendisliğine Giriş dersinin 11. Haftasına hoş geldin! Hazır mısın? Gülümse, omuzlarını gevşet ve güzel bir derin nefes al. Bugün tüm dünyadaki en heyecan verici konulardan birine dalıyoruz: Yapay Zekâ ve Makine Öğrenmesi! Geçen hafta, 10. Haftada, bilgisayar ağlarını çalıştık ve bilgisayarların birbirleriyle nasıl konuştuğunu öğrendik. O devasa küresel İnternet bize muazzam miktarda veri ve güçlü hesaplama imkânı verdi; bil bakalım ne oldu? Modern yapay zekâyı mümkün kılan şey tam da buydu! İleride ise 12. Hafta Yazılım Mühendisliği, 13. Hafta ise Veritabanları ve SQL olacak. Her şey birbirine harika bir şekilde bağlanıyor!"
      },
      {
        en: "First, stop and look around you. AI is not some movie from the future — AI is already around you every single day! You pick up your phone and it unlocks with your face. You open YouTube or Spotify and it recommends songs and videos you really like. Your email inbox automatically filters spam messages. Your maps app predicts traffic and tells you your exact arrival time. Translation apps and voice assistants understand your speech and text. And chatbots and code assistants write text and even whole programs! Now think about this question: could you write ordinary if/else rules to recognise a face in a photo? No way! That is way too messy and complicated. That exact problem is what machine learning solves!",
        tr: "Öncelikle dur ve etrafına bak. Yapay zekâ gelecekten gelen bir film değil; yapay zekâ zaten her gün senin etrafında! Telefonunu eline alıyorsun ve yüzünle kilidi açılıyor. YouTube ya da Spotify'ı açıyorsun ve gerçekten sevdiğin şarkılar ile videolar öneriyor. E-posta gelen kutun istenmeyen spam mesajlarını otomatik olarak filtreliyor. Harita uygulaman trafiği tahmin ediyor ve tam varış saatini söylüyor. Çeviri uygulamaları ve sesli asistanlar konuşmanı ve yazını anlıyor. Sohbet botları ve kod asistanları ise metin ve hatta bütün programlar yazıyor! Şimdi şu soruyu düşün: bir fotoğraftaki yüzü tanımak için sıradan if/else kuralları yazabilir misin? Asla! Bu çok fazla karmaşık ve dağınık olur. Makine öğrenmesinin çözdüğü problem tam olarak budur!"
      },
      {
        en: "So, what actually is Artificial Intelligence? AI means building machines that perform tasks that normally need human intelligence. Think about those human tasks: perceiving the world, learning, reasoning, deciding, and using language. Way back in 1950, Alan Turing suggested a famous idea called the Turing test. In the Turing test, if a person chats with a machine and cannot tell it apart from a human, the machine \"passes\" the test! Pretty cool, right? But remember a super important idea: behaving intelligently is NOT the same thing as truly understanding. Even today, philosophers and engineers still argue about that difference!",
        tr: "Peki Yapay Zekâ aslında nedir? Yapay zekâ, normalde insan zekâsı gerektiren görevleri yerine getiren makineler inşa etmek anlamına gelir. O insanî görevleri düşün: dünyayı algılamak, öğrenmek, akıl yürütmek, karar vermek ve dil kullanmak. Ta 1950 yılında Alan Turing, Turing testi adı verilen ünlü bir fikir ortaya attı. Turing testinde, bir kişi bir makineyle sohbet eder ve onu bir insandan ayırt edemezse makine testi \"geçmiş\" olur! Oldukça havalı, değil mi? Ama çok önemli bir fikri unutma: zeki davranmak, gerçekten anlamakla aynı şey DEĞİLDİR. Bugün bile filozoflar ve mühendisler bu fark üzerine hâlâ tartışıyor!"
      },
      {
        en: "Here is another huge distinction you must know for your exams: Narrow AI versus General AI! Narrow AI is a system that is excellent at one specific task — like playing chess, translating languages, or recognizing faces. And listen carefully: EVERYTHING that exists today is Narrow AI! Even the smartest chatbots today are still narrow systems, not fully general humans. General AI, also called AGI, means human-level ability across any task you give it. And right now, AGI is still hypothetical — it does not exist yet. Repeat that to yourself: Narrow AI is real today; General AI is still hypothetical!",
        tr: "İşte sınavların için mutlaka bilmen gereken bir diğer büyük ayrım: Dar Yapay Zekâ ve Genel Yapay Zekâ! Dar Yapay Zekâ (Narrow AI), satranç oynamak, dil çevirmek veya yüz tanımak gibi tek bir belirli görevde mükemmel olan bir sistemdir. Ve dikkatlice dinle: bugün var olan HER ŞEY Dar Yapay Zekâ'dır! Bugünkü en akıllı sohbet botları bile tamamen genel insanlar değil, hâlâ dar sistemlerdir. AGI olarak da adlandırılan Genel Yapay Zekâ ise verdiğin herhangi bir görevde insan düzeyinde yetenek anlamına gelir. Ve şu anda AGI hâlâ varsayımsaldır — henüz var değildir. Bunu kendi kendine tekrarla: Dar Yapay Zekâ bugün gerçektir; Genel Yapay Zekâ hâlâ varsayımsaldır!"
      },
      {
        en: "Let's take a fast, fun trip through the short history of AI! In 1950, Alan Turing asked that famous question: \"Can machines think?\" Then in 1956, at the Dartmouth workshop, the term \"artificial intelligence\" was officially coined! People got super excited — maybe too excited — because in the 1970s and late 1980s came the \"AI winters.\" During those AI winters, the hype faded away and funding disappeared. Brrr, cold times for AI researchers! But then things warmed up again!",
        tr: "Yapay zekânın kısa tarihinde hızlı ve eğlenceli bir yolculuğa çıkalım! 1950'de Alan Turing o ünlü soruyu sordu: \"Makineler düşünebilir mi?\" Sonra 1956'da, Dartmouth çalıştayında, \"yapay zekâ\" terimi resmî olarak ortaya atıldı! İnsanlar aşırı heyecanlandı — belki de biraz fazla — çünkü 1970'lerde ve 1980'lerin sonunda \"yapay zekâ kışları\" geldi. O yapay zekâ kışları boyunca büyük beklentiler söndü ve fonlar ortadan kayboldu. Brrr, yapay zekâ araştırmacıları için soğuk zamanlardı! Ama sonra işler tekrar ısındı!"
      },
      {
        en: "Look at these amazing modern milestones! In 1997, IBM Deep Blue beat the world chess champion Garry Kasparov! That shocked the whole world! Then in 2012, deep learning won the ImageNet image contest, and boom — the modern AI boom began! In 2016, AlphaGo beat Go champion Lee Sedol, which many people thought would take decades longer. In 2017, the Transformer architecture was published, changing language AI forever. And in 2022, ChatGPT brought AI directly to hundreds of millions of ordinary people! What a wild timeline, from 1950 all the way to 2022!",
        tr: "Şu harika modern dönüm noktalarına bak! 1997'de IBM Deep Blue, dünya satranç şampiyonu Garry Kasparov'u yendi! Bu tüm dünyayı şoke etti! Ardından 2012'de derin öğrenme ImageNet görüntü yarışmasını kazandı ve güm — modern yapay zekâ patlaması başladı! 2016'da AlphaGo, pek çok kişinin onlarca yıl daha süreceğini düşündüğü şeyi yapıp Go şampiyonu Lee Sedol'u yendi. 2017'de Transformer mimarisi yayımlandı ve dil yapay zekâsını sonsuza dek değiştirdi. Ve 2022'de ChatGPT, yapay zekâyı doğrudan yüz milyonlarca sıradan insana ulaştırdı! 1950'den ta 2022'ye ne çılgın bir zaman çizelgesi!"
      },
      {
        en: "Now, students often mix up three big words: AI, Machine Learning, and Deep Learning. Let's make it crystal clear with three circles inside each other! The biggest outer circle is AI: it includes ANY technique that makes machines act intelligently, even old-fashioned hand-written rules. Inside AI sits a smaller circle called Machine Learning, or ML: that is AI that learns patterns directly from data. And inside ML sits the smallest inner circle called Deep Learning: that is ML using neural networks with many layers. Modern LLMs and image generators live right inside that Deep Learning circle!",
        tr: "Şimdi öğrenciler sık sık üç büyük kavramı birbirine karıştırıyor: Yapay Zekâ (AI), Makine Öğrenmesi (ML) ve Derin Öğrenme (Deep Learning). Bunu iç içe üç daireyle kristal gibi net yapalım! En büyük dış daire Yapay Zekâ'dır: makinelerin zeki davranmasını sağlayan HER TÜRLÜ tekniği kapsar, eski usul elle yazılmış kuralları bile. Yapay Zekâ'nın içinde Makine Öğrenmesi, yani ML adı verilen daha küçük bir daire vardır: bu, doğrudan veriden örüntüler öğrenen yapay zekâdır. Ve ML'nin içinde Derin Öğrenme adı verilen en küçük iç daire bulunur: bu da çok katmanlı sinir ağları kullanan ML'dir. Modern büyük dil modelleri (LLM'ler) ve görüntü üreticileri tam olarak o Derin Öğrenme dairesinin içinde yaşar!"
      },
      {
        en: "Let's compare Traditional Programming and Machine Learning side by side — because you will definitely see this idea again! In traditional programming, you give the computer two things: Rules and Data. Your program runs those rules on the data, and out come the Answers! Now flip it upside down for Machine Learning! In Machine Learning, you give the computer Data and Answers! Then the ML algorithm studies them, and what comes out? The Rules — which we call the model! Think about an email spam filter: in traditional programming, a programmer writes a rule like \"if it contains free money, mark it as spam.\" In ML, the system learns those rules automatically from thousands of labelled emails!",
        tr: "Geleneksel Programlama ile Makine Öğrenmesini yan yana karşılaştıralım — çünkü bu fikri kesinlikle tekrar göreceksin! Geleneksel programlamada bilgisayara iki şey verirsin: Kurallar ve Veri. Programın bu kuralları veri üzerinde çalıştırır ve dışarıya Cevaplar çıkar! Şimdi Makine Öğrenmesi için bunu tersine çevir! Makine Öğrenmesinde bilgisayara Veri ve Cevaplar verirsin! Sonra ML algoritması bunları inceler ve dışarıya ne çıkar? Kurallar — yani bizim model dediğimiz şey! Bir e-posta spam filtresi düşün: geleneksel programlamada bir programcı \"içinde bedava para geçiyorsa spam olarak işaretle\" gibi bir kural yazar. ML'de ise sistem bu kuralları binlerce etiketli e-postadan otomatik olarak öğrenir!"
      },
      {
        en: "How does a machine actually learn? There are three main ways! First is Supervised Learning. \"Supervised\" means it learns from labelled examples — every example has an input AND the correct answer! Think about spam or not spam, predicting house prices, or identifying what is inside a photo. And listen to this key fact: MOST machine learning in everyday products is supervised! That is why clean, labelled data is so incredibly valuable!",
        tr: "Bir makine aslında nasıl öğrenir? Üç temel yol vardır! Birincisi Denetimli Öğrenme (Supervised Learning). \"Denetimli\" demek etiketli örneklerden öğrenmesi demektir — her örnekte hem bir girdi HEM DE doğru cevap vardır! Spam mı değil mi, ev fiyatı tahmini veya bir fotoğrafın içinde ne olduğunu bulmayı düşün. Ve şu kilit gerçeği dinle: günlük ürünlerdeki makine öğrenmesinin ÇOĞU denetimlidir! Temiz, etiketli verinin bu kadar inanılmaz değerli olmasının sebebi de budur!"
      },
      {
        en: "The second way is Unsupervised Learning. Here, there are NO labels at all! The machine looks at raw data and tries to find hidden structure or groups on its own. Good examples are grouping similar customers together or spotting unusual credit card transactions! And the third way is Reinforcement Learning. Picture an agent — like a robot or a game player — taking actions in an environment. When it does something good, it gets a reward; when it does something bad, it gets a penalty! Over time, it learns how to maximize its rewards. Boom! Supervised uses labels, Unsupervised finds structure without labels, and Reinforcement uses rewards and penalties!",
        tr: "İkinci yol Denetimsiz Öğrenmedir (Unsupervised Learning). Burada hiç etiket YOKTUR! Makine ham veriye bakar ve kendi kendine gizli yapıyı ya da grupları bulmaya çalışır. Benzer müşterileri bir arada gruplamak veya olağan dışı kredi kartı işlemlerini yakalamak iyi örneklerdir! Üçüncü yol ise Pekiştirmeli Öğrenmedir (Reinforcement Learning). Bir ortamda eylemler gerçekleştiren bir etmen düşün — bir robot veya oyun oyuncusu gibi. İyi bir şey yaptığında bir ödül alır; kötü bir şey yaptığında bir ceza alır! Zamanla ödüllerini nasıl en üst düzeye çıkaracağını öğrenir. İşte bu! Denetimli öğrenme etiket kullanır, Denetimsiz öğrenme etiketsiz yapı bulur, Pekiştirmeli öğrenme ise ödül ve ceza kullanır!"
      }
    ],
    vocab: [
      {
        phrase: "hand-written rules",
        simpleEn: "exact instructions that a human programmer types manually into a program",
        examples: [
          "You cannot easily write hand-written rules to recognize every human face in a photo.",
          "Traditional spam filters relied on hand-written rules like blocking specific words."
        ],
        tr: "elle yazılmış kurallar"
      },
      {
        phrase: "tell it apart from",
        simpleEn: "notice the difference between one thing and another thing",
        examples: [
          "In the Turing test, a human tries to tell a machine apart from a real person.",
          "The two spam emails looked so real that I could barely tell them apart from normal messages."
        ],
        tr: "bir şeyi diğerinden ayırt etmek"
      },
      {
        phrase: "still hypothetical",
        simpleEn: "imagined as a possibility, not real or proven yet",
        examples: [
          "General AI with human-level ability across every task is still hypothetical today.",
          "Flying taxis in our campus neighborhood are still hypothetical for now."
        ],
        tr: "hâlâ varsayımsal / henüz gerçek değil"
      },
      {
        phrase: "hype fades",
        simpleEn: "huge excitement about a new technology slowly disappears",
        examples: [
          "During the AI winters of the 1970s, the hype faded and research money disappeared.",
          "Real engineers keep building good systems even after the media hype fades."
        ],
        tr: "büyük beklenti / abartılı heyecan söner"
      },
      {
        phrase: "learns patterns from data",
        simpleEn: "discovers regular connections or trends by studying many examples",
        examples: [
          "Machine learning is AI that learns patterns from data instead of only following fixed rules.",
          "A music app learns patterns from data about the songs you replay and skip."
        ],
        tr: "veriden örüntüler öğrenir"
      },
      {
        phrase: "labelled examples",
        simpleEn: "training items that include both the input and the correct answer",
        examples: [
          "Supervised learning needs thousands of labelled examples like emails marked spam or safe.",
          "Because labelled examples take human effort to create, they are very valuable."
        ],
        tr: "etiketli örnekler"
      },
      {
        phrase: "find structure in data",
        simpleEn: "discover natural groups or patterns inside information without labels",
        examples: [
          "Unsupervised learning tries to find structure in data without anyone giving it the answers.",
          "Stores use clustering to find structure in data and group similar customers together."
        ],
        tr: "veride yapı bulmak"
      },
      {
        phrase: "rewards or penalties",
        simpleEn: "positive points for good actions and negative points for bad actions",
        examples: [
          "In reinforcement learning, an agent acts and receives rewards or penalties.",
          "Game-playing AI improves by practicing millions of games using rewards or penalties."
        ],
        tr: "ödüller veya cezalar"
      },
      {
        phrase: "unusual transactions",
        simpleEn: "strange or unexpected payments that might mean fraud",
        examples: [
          "Banks use unsupervised learning to catch unusual transactions on your credit card.",
          "If someone buys a plane ticket from another country on your card, the system flags unusual transactions."
        ],
        tr: "olağan dışı işlemler"
      }
    ],
    miniStory: {
      intro: "Get ready for a fast, fun Mini-Story about Tuna! Shout out the short answers out loud — YES, NO, or the exact word — right away!",
      introTr: "Tuna hakkında hızlı ve eğlenceli bir Mini-Hikâye'ye hazır ol! Kısa cevapları — EVET, HAYIR ya da tam kelimeyi — hemen yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "Meet Tuna, a first-year computer engineering student who hated spam emails in his inbox.",
          tr: "Gelen kutusundaki spam e-postalardan nefret eden birinci sınıf bilgisayar mühendisliği öğrencisi Tuna ile tanış."
        },
        {
          type: "qa",
          q: "Did Tuna love receiving spam emails?",
          qTr: "Tuna spam e-posta almayı seviyor muydu?",
          a: "No! He hated spam emails in his inbox!",
          aTr: "Hayır! Gelen kutusundaki spam e-postalardan nefret ediyordu!"
        },
        {
          type: "statement",
          en: "First, Tuna tried traditional programming and wrote a hand-written rule: \"If the email says free money, block it!\"",
          tr: "Önce Tuna geleneksel programlamayı denedi ve elle yazılmış bir kural yazdı: \"E-postada bedava para yazıyorsa engelle!\""
        },
        {
          type: "qa",
          q: "Did Tuna use machine learning first, or did he write a hand-written rule?",
          qTr: "Tuna önce makine öğrenmesini mi kullandı, yoksa elle yazılmış bir kural mı yazdı?",
          a: "He wrote a hand-written rule using traditional programming!",
          aTr: "Geleneksel programlama kullanarak elle yazılmış bir kural yazdı!"
        },
        {
          type: "statement",
          en: "Uh-oh! The spammers changed the words to \"win cash now,\" so Tuna's hand-written rule failed completely!",
          tr: "Eyvah! Spam gönderenler kelimeleri \"hemen nakit kazan\" olarak değiştirdi, bu yüzden Tuna'nın elle yazılmış kuralı tamamen başarısız oldu!"
        },
        {
          type: "qa",
          q: "Did Tuna's hand-written rule catch \"win cash now\"?",
          qTr: "Tuna'nın elle yazılmış kuralı \"hemen nakit kazan\" ifadesini yakaladı mı?",
          a: "No, it failed completely!",
          aTr: "Hayır, tamamen başarısız oldu!"
        },
        {
          type: "statement",
          en: "So Tuna switched to supervised learning and collected five thousand labelled examples — real emails marked \"spam\" or \"not spam.\"",
          tr: "Bunun üzerine Tuna denetimli öğrenmeye geçti ve beş bin etiketli örnek topladı — \"spam\" ya da \"spam değil\" olarak işaretlenmiş gerçek e-postalar."
        },
        {
          type: "qa",
          q: "How many labelled examples did Tuna collect?",
          qTr: "Tuna kaç tane etiketli örnek topladı?",
          a: "He collected five thousand labelled examples!",
          aTr: "Beş bin etiketli örnek topladı!"
        },
        {
          type: "statement",
          en: "He fed both the emails and the labels into a machine learning algorithm, and it learned the spam-filtering model on its own!",
          tr: "Hem e-postaları hem de etiketleri bir makine öğrenmesi algoritmasına verdi ve algoritma spam filtreleme modelini kendi kendine öğrendi!"
        },
        {
          type: "qa",
          q: "Did Tuna type the new spam rules by hand, or did the ML algorithm learn them from data?",
          qTr: "Yeni spam kurallarını Tuna mı elle yazdı, yoksa ML algoritması mı veriden öğrendi?",
          a: "The ML algorithm learned them from the data and answers!",
          aTr: "ML algoritması onları veriden ve cevaplardan öğrendi!"
        },
        {
          type: "statement",
          en: "Next, Tuna bragged to his friends that his spam filter was General AI, almost like a human brain!",
          tr: "Sonra Tuna arkadaşlarına spam filtresinin tıpkı bir insan beyni gibi Genel Yapay Zekâ (AGI) olduğunu söyleyerek övündü!"
        },
        {
          type: "qa",
          q: "Was Tuna's spam filter actually General AI, or was it Narrow AI?",
          qTr: "Tuna'nın spam filtresi gerçekten Genel Yapay Zekâ mıydı, yoksa Dar Yapay Zekâ mıydı?",
          a: "It was Narrow AI! It was only good at one specific task — filtering spam!",
          aTr: "Dar Yapay Zekâ'ydı! Sadece tek bir belirli görevde iyiydi — spam filtrelemede!"
        },
        {
          type: "statement",
          en: "His professor laughed kindly and reminded him: \"Everything that exists today is Narrow AI — AGI is still hypothetical!\"",
          tr: "Hocası nazikçe güldü ve ona hatırlattı: \"Bugün var olan her şey Dar Yapay Zekâ'dır — AGI hâlâ varsayımsaldır!\""
        },
        {
          type: "qa",
          q: "Does General AI already exist today?",
          qTr: "Genel Yapay Zekâ bugün zaten var mı?",
          a: "No! Everything today is Narrow AI, and General AI is still hypothetical!",
          aTr: "Hayır! Bugün her şey Dar Yapay Zekâ'dır ve Genel Yapay Zekâ hâlâ varsayımsaldır!"
        },
        {
          type: "statement",
          en: "Tuna smiled, stopped bragging, and felt proud that his supervised learning filter finally kept his inbox squeaky clean!",
          tr: "Tuna gülümsedi, övünmeyi bıraktı ve denetimli öğrenme filtresinin gelen kutusunu sonunda tertemiz tutmasıyla gurur duydu!"
        }
      ]
    },
    pov: {
      intro: "Now let's practice grammar naturally with Point of View! Hear the exact same story of AI in the Past, Present, and Future. Pay attention to the highlighted verbs!",
      introTr: "Şimdi Bakış Açısı (Point of View) ile dil bilgisini doğal biçimde çalışalım! Yapay zekânın aynı hikâyesini Geçmiş, Şimdiki ve Gelecek zamanda dinle. Vurgulanan fiillere dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In 1950, Alan Turing [[asked]] whether machines could think, and in 1956 researchers [[coined]] the term \"artificial intelligence\" at Dartmouth.",
              tr: "1950'de Alan Turing makinelerin düşünüp düşünemeyeceğini sordu ve 1956'da araştırmacılar Dartmouth'ta \"yapay zekâ\" terimini ortaya attı."
            },
            {
              en: "During the 1970s and late 1980s, AI winters [[arrived]], so the excitement [[faded]] and research funding [[disappeared]].",
              tr: "1970'lerde ve 1980'lerin sonunda yapay zekâ kışları geldi, böylece heyecan söndü ve araştırma fonları ortadan kayboldu."
            },
            {
              en: "In 1997, IBM Deep Blue [[beat]] world chess champion Garry Kasparov using powerful computing.",
              tr: "1997'de IBM Deep Blue, güçlü hesaplama kullanarak dünya satranç şampiyonu Garry Kasparov'u yendi."
            },
            {
              en: "Then in 2012, deep learning [[won]] the ImageNet contest and [[started]] the modern AI boom.",
              tr: "Ardından 2012'de derin öğrenme ImageNet yarışmasını kazandı ve modern yapay zekâ patlamasını başlattı."
            },
            {
              en: "In 2016 and 2017, AlphaGo [[defeated]] Lee Sedol and scientists [[published]] the Transformer architecture.",
              tr: "2016 ve 2017'de AlphaGo, Lee Sedol'u mağlup etti ve bilim insanları Transformer mimarisini yayımladı."
            },
            {
              en: "Finally, in 2022, ChatGPT [[brought]] artificial intelligence to hundreds of millions of people around the globe.",
              tr: "Son olarak 2022'de ChatGPT, yapay zekâyı dünya çapında yüz milyonlarca insana ulaştırdı."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Today, AI [[surrounds]] us everywhere, as phones [[unlock]] with our faces and apps [[recommend]] music and videos.",
              tr: "Bugün yapay zekâ her yerde bizi çevreliyor; telefonlar yüzlerimizle açılıyor ve uygulamalar müzik ve video öneriyor."
            },
            {
              en: "Our email inboxes [[filter]] spam automatically, while maps [[predict]] traffic and arrival times.",
              tr: "E-posta gelen kutularımız spamı otomatik olarak filtreliyor, haritalar ise trafiği ve varış sürelerini tahmin ediyor."
            },
            {
              en: "In machine learning, algorithms [[take]] data and answers, and they [[learn]] useful patterns without hand-written rules.",
              tr: "Makine öğrenmesinde algoritmalar veri ve cevapları alıyor ve elle yazılmış kurallar olmadan faydalı örüntüler öğreniyor."
            },
            {
              en: "Supervised systems [[rely]] on labelled examples, whereas unsupervised systems [[search]] for hidden structure without labels.",
              tr: "Denetimli sistemler etiketli örneklere dayanıyor, oysa denetimsiz sistemler etiketsiz gizli yapı arıyor."
            },
            {
              en: "Meanwhile, reinforcement learning agents [[act]] inside environments and [[receive]] rewards or penalties.",
              tr: "Bu sırada pekiştirmeli öğrenme etmenleri ortamlar içinde hareket ediyor ve ödüller ya da cezalar alıyor."
            },
            {
              en: "Every system we use today [[is]] Narrow AI, while true General AI [[remains]] hypothetical.",
              tr: "Bugün kullandığımız her sistem Dar Yapay Zekâ'dır, gerçek Genel Yapay Zekâ ise varsayımsal kalmaya devam ediyor."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week in Week 12, we [[will explore]] Software Engineering and see how AI fits into real projects.",
              tr: "Önümüzdeki hafta, 12. Haftada Yazılım Mühendisliğini keşfedeceğiz ve yapay zekânın gerçek projelere nasıl uyduğunu göreceğiz."
            },
            {
              en: "In the coming years, companies [[will collect]] even more data and [[will train]] stronger narrow AI systems.",
              tr: "Gelecek yıllarda şirketler çok daha fazla veri toplayacak ve daha güçlü dar yapay zekâ sistemleri eğitecek."
            },
            {
              en: "Everyday tools [[will understand]] speech and text more smoothly, and code assistants [[will help]] engineers even faster.",
              tr: "Günlük araçlar konuşmayı ve metni daha akıcı anlayacak ve kod asistanları mühendislere daha da hızlı yardım edecek."
            },
            {
              en: "Engineers [[will keep choosing]] between supervised, unsupervised, and reinforcement learning for each new problem.",
              tr: "Mühendisler her yeni problem için denetimli, denetimsiz ve pekiştirmeli öğrenme arasında seçim yapmaya devam edecek."
            },
            {
              en: "Philosophers and engineers [[will continue arguing]] about whether behaving intelligently really means understanding.",
              tr: "Filozoflar ve mühendisler zeki davranmanın gerçekten anlamak olup olmadığını tartışmayı sürdürecek."
            },
            {
              en: "And maybe one day researchers [[will figure out]] whether General AI can actually exist beyond theory.",
              tr: "Ve belki bir gün araştırmacılar Genel Yapay Zekâ'nın teorinin ötesinde gerçekten var olup olamayacağını çözecek."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "How does Machine Learning differ from traditional programming in terms of inputs and outputs?",
        qTr: "Makine Öğrenmesi, girdi ve çıktılar bakımından geleneksel programlamadan nasıl ayrılır?",
        a: "In traditional programming, you give Rules + Data and get Answers. In Machine Learning, you give Data + Answers and the ML algorithm outputs the Rules (the model).",
        aTr: "Geleneksel programlamada Kurallar + Veri verirsin ve Cevapları alırsın. Makine Öğrenmesinde ise Veri + Cevapları verirsin ve ML algoritması Kuralları (modeli) üretir."
      },
      {
        q: "What is the relationship between AI, Machine Learning, and Deep Learning?",
        qTr: "Yapay Zekâ (AI), Makine Öğrenmesi (ML) ve Derin Öğrenme (Deep Learning) arasındaki ilişki nedir?",
        a: "They are nested layers: AI is the broadest field (including hand-written rules), ML is the part of AI that learns patterns from data, and Deep Learning is the part of ML using neural networks with many layers.",
        aTr: "Bunlar iç içe katmanlardır: Yapay Zekâ en geniş alandır (elle yazılmış kurallar dâhil), ML veriden örüntü öğrenen AI bölümüdür ve Derin Öğrenme ise çok katmanlı sinir ağları kullanan ML bölümüdür."
      },
      {
        q: "Name the three ways a machine learns, and tell which one is most common in everyday products.",
        qTr: "Bir makinenin öğrendiği üç yolu say ve günlük ürünlerde en yaygın olanının hangisi olduğunu söyle.",
        a: "Supervised learning (labelled examples), unsupervised learning (structure without labels), and reinforcement learning (rewards and penalties). Most everyday ML products use supervised learning.",
        aTr: "Denetimli öğrenme (etiketli örnekler), denetimsiz öğrenme (etiketsiz yapı bulma) ve pekiştirmeli öğrenme (ödül ve cezalar). Günlük ML ürünlerinin çoğu denetimli öğrenme kullanır."
      }
    ]
  },
  {
    id: 2,
    shortTitle: "ML Workflow & Overfitting",
    title: "Lesson 2: Fitting a Line, the ML Workflow & Overfitting",
    subtitle: "How models actually fit data, the five engineering steps, and why memorizing fails on new exams.",
    slideRange: "Slides 9–11 (Week 11)",
    accent: "#0284c7",
    mainTalk: [
      {
        en: "Welcome back! Ready for Lesson 2? Let's keep that great energy going! In Lesson 1, we talked about what AI and machine learning are. Now, in Lesson 2, we are going to peek inside the engine and see how a machine actually learns! Don't worry — no scary math today! We are going to explain learning in one single simple picture: fitting a line!",
        tr: "Tekrar hoş geldin! 2. Ders için hazır mısın? Bu harika enerjiyi koruyalım! 1. Derste yapay zekâ ve makine öğrenmesinin ne olduğundan bahsettik. Şimdi, 2. Derste motorun içine göz atacağız ve bir makinenin aslında nasıl öğrendiğini göreceğiz! Merak etme — bugün korkutucu matematik yok! Öğrenmeyi tek bir basit resimde anlatacağız: bir doğru uydurmak!"
      },
      {
        en: "Imagine you plot students on a graph. On the bottom axis, you put hours studied. On the side axis, you put exam score! Every dot is one student. Usually, students who study more hours get higher exam scores. So we draw a straight line right through the dots! That line is our model! It uses a super simple equation: score equals w times hours plus b. Here, w and b are just adjustable numbers!",
        tr: "Öğrencileri bir grafiğe yerleştirdiğini hayal et. Alt eksene çalışılan saatleri koyuyorsun. Yan eksene sınav puanını koyuyorsun! Her nokta bir öğrencidir. Genellikle daha fazla saat çalışan öğrenciler daha yüksek sınav puanları alır. Bu yüzden noktaların tam arasından düz bir doğru çizeriz! İşte o doğru bizim modelimizdir! Süper basit bir denklem kullanır: score = w × hours + b. Burada w ve b sadece ayarlanabilir sayılardır!"
      },
      {
        en: "Read that again because it is pure gold! What does \"training\" mean? Training simply means finding the best w and b that fit the data dots as closely as possible! Maybe w equals 8 and b equals 35. Then, when a brand-new student studies 5 hours, your line predicts their score! And here is the mind-blowing secret: a giant neural network is the exact same idea — just with millions of adjustable numbers instead of only w and b! Simple, right?",
        tr: "Bunu tekrar oku çünkü tam bir altın bilgi! \"Eğitim\" (training) ne anlama gelir? Eğitim, basitçe veri noktalarına en yakından uyan en iyi w ve b değerlerini bulmak demektir! Belki w eşittir 8 ve b eşittir 35 olur. O zaman yepyeni bir öğrenci 5 saat çalıştığında, doğrun onun puanını tahmin eder! Ve işte zihin açıcı sır: dev bir sinir ağı da tamamen aynı fikirdir — sadece yalnızca w ve b yerine milyonlarca ayarlanabilir sayı vardır! Basit, değil mi?"
      },
      {
        en: "Now let's zoom out and look at a real machine learning project from start to finish! This is called the Machine Learning Workflow, and it has five clear steps. Step 1 is Collect data! Where do engineers get data? From sensors, system logs, databases, and surveys. Without data, you cannot train a single thing!",
        tr: "Şimdi biraz uzaklaşalım ve gerçek bir makine öğrenmesi projesine baştan sona bakalım! Buna Makine Öğrenmesi İş Akışı denir ve beş net adımı vardır. 1. Adım Veri toplamaktır (Collect data)! Mühendisler veriyi nereden alır? Sensörlerden, sistem kayıtlarından (loglardan), veritabanlarından ve anketlerden. Veri olmadan tek bir şey bile eğitemezsin!"
      },
      {
        en: "Step 2 is Clean the data! Listen carefully, future engineer: real-world data is messy! It has typos, missing gaps, duplicate rows, and weird sensor errors. So you have to fix errors, remove duplicates, and fill gaps. And guess what? Cleaning data is often the BIGGEST part of the entire job! Step 3 is Train a model on that clean data — choosing your algorithm and adjusting those numbers until it fits well.",
        tr: "2. Adım Veriyi temizlemektir (Clean it)! Dikkatli dinle, geleceğin mühendisi: gerçek dünya verisi dağınıktır! Yazım hataları, eksik boşluklar, tekrarlanan satırlar ve garip sensör hataları içerir. Bu yüzden hataları düzeltmen, tekrarları kaldırman ve boşlukları doldurman gerekir. Ve bil bakalım ne? Veriyi temizlemek çoğu zaman tüm işin EN BÜYÜK kısmıdır! 3. Adım ise o temiz veri üzerinde bir model eğitmektir — algoritmanı seçip iyi uyana kadar o sayıları ayarlamak."
      },
      {
        en: "Do you stop after training? NO WAY! Step 4 is Evaluate and interpret! You ask honest engineering questions: Is this model actually good enough? Where does it fail? Who does it fail for? Then Step 5 is Deploy and monitor! You put the model into the real app and keep watching it. Why? Because real-world data changes over time, and models go stale! A movie recommender or spam filter trained five years ago will slowly get worse if you never update it!",
        tr: "Eğittikten sonra duruyor musun? ASLA! 4. Adım Değerlendirmek ve yorumlamaktır (Evaluate and interpret)! Dürüst mühendislik soruları sorarsın: Bu model gerçekten yeterince iyi mi? Nerede başarısız oluyor? Kimin için başarısız oluyor? Ardından 5. Adım Devreye almak ve izlemektir (Deploy and monitor)! Modeli gerçek uygulamaya koyarsın ve izlemeye devam edersin. Neden? Çünkü gerçek dünya verisi zamanla değişir ve modeller bayatlar! Beş yıl önce eğitilmiş bir film önerici veya spam filtresi, hiç güncellemezsen yavaş yavaş kötüleşir!"
      },
      {
        en: "Stop and appreciate this genius takeaway from the slides: out of all five steps, ONLY Step 3 is the \"AI magic!\" Steps 1, 2, 4, and 5 — collecting, cleaning, evaluating, deploying, and monitoring — are pure software and data engineering! So if you want to be a great AI engineer, you need rock-solid engineering habits, not just fancy algorithms!",
        tr: "Dur ve slaytlardaki şu dahiyane çıkarımın kıymetini bil: beş adımın tamamı içinde SADECE 3. Adım \"yapay zekâ sihri\"dir! 1, 2, 4 ve 5. adımlar — toplama, temizleme, değerlendirme, devreye alma ve izleme — tamamen yazılım ve veri mühendisliğidir! Yani harika bir yapay zekâ mühendisi olmak istiyorsan, sadece havalı algoritmalara değil, kaya gibi sağlam mühendislik alışkanlıklarına da ihtiyacın var!"
      },
      {
        en: "Now let's talk about one of the most famous traps in ALL of machine learning: overfitting! To understand overfitting, you first need to know how we split our data. We NEVER test a model on the same data it learned from! Instead, we split our data into two separate piles: a training set and a test set. The model learns patterns from the training set. Meanwhile, the test set stays completely hidden — locked away in a drawer — and we use it ONLY for the final check!",
        tr: "Şimdi tüm makine öğrenmesindeki en ünlü tuzaklardan biri hakkında konuşalım: aşırı öğrenme (overfitting)! Aşırı öğrenmeyi anlamak için önce verimizi nasıl böldüğümüzü bilmen gerekir. Bir modeli ASLA öğrendiği verinin aynısı üzerinde test etmeyiz! Bunun yerine verimizi iki ayrı yığına böleriz: bir eğitim kümesi (training set) ve bir test kümesi (test set). Model, örüntüleri eğitim kümesinden öğrenir. Bu sırada test kümesi tamamen gizli kalır — bir çekmeceye kilitlenir — ve onu YALNIZCA son kontrol için kullanırız!"
      },
      {
        en: "Here is the best analogy ever for overfitting! Picture a student before the CEN105 final exam. Instead of understanding the concepts, the student memorizes every single answer from last year's exam word for word! What happens on the old questions? One hundred percent! Perfect score! What happens when the professor hands out brand-new questions on exam day? The student is completely lost! THAT is overfitting: the model memorizes the training data instead of learning the general pattern!",
        tr: "İşte aşırı öğrenme (overfitting) için gelmiş geçmiş en iyi benzetme! CEN105 final sınavından önce bir öğrenci hayal et. Öğrenci kavramları anlamak yerine geçen yılın sınavındaki her bir cevabı kelimesi kelimesine ezberliyor! Eski sorularda ne oluyor? Yüzde yüz! Mükemmel puan! Sınav günü hoca yepyeni sorular dağıttığında ne oluyor? Öğrenci tamamen kayboluyor! İşte aşırı öğrenme BUDUR: model genel örüntüyü öğrenmek yerine eğitim verisini ezberler!"
      },
      {
        en: "Memorize these classic exam numbers! Suppose your model gets 99% accuracy on its training data, but only 60% accuracy on brand-new test data! What happened? Overfitting! A giant gap between training accuracy and test accuracy is the bright red warning light of overfitting. That is exactly why real engineers ALWAYS test their models on data the model has never seen before! Test on unseen data, check for generalization, and keep your models sharp!",
        tr: "Bu klasik sınav sayılarını aklına kazı! Diyelim ki modelin eğitim verisinde %99 doğruluk alıyor ama yepyeni test verisinde sadece %60 doğruluk alıyor! Ne oldu? Aşırı öğrenme (overfitting)! Eğitim doğruluğu ile test doğruluğu arasındaki dev bir uçurum, aşırı öğrenmenin parlak kırmızı uyarı ışığıdır. Gerçek mühendislerin modellerini HER ZAMAN modelin daha önce hiç görmediği veriler üzerinde test etmesinin tam sebebi budur! Görülmemiş veride test et, genellemeyi kontrol et ve modellerini keskin tut!"
      }
    ],
    vocab: [
      {
        phrase: "fitting a line",
        simpleEn: "finding the straight line that passes as close as possible to all data points",
        examples: [
          "Fitting a line to study hours and exam scores is the simplest example of a machine learning model.",
          "Training a linear model is really just fitting a line by adjusting w and b."
        ],
        tr: "bir doğru uydurmak"
      },
      {
        phrase: "adjustable numbers",
        simpleEn: "values inside a model that training changes to make predictions more accurate",
        examples: [
          "In the line equation score = w × hours + b, the values w and b are adjustable numbers.",
          "A deep neural network works like a line equation, except it has millions of adjustable numbers."
        ],
        tr: "ayarlanabilir sayılar"
      },
      {
        phrase: "remove duplicates",
        simpleEn: "delete repeated copies of the same row or item from a dataset",
        examples: [
          "When we clean data, we fix typos, fill missing gaps, and remove duplicates.",
          "If you forget to remove duplicates, your model might accidentally see test examples during training."
        ],
        tr: "tekrarları / kopyaları kaldırmak"
      },
      {
        phrase: "biggest part of the work",
        simpleEn: "the step that takes the most time and effort in a project",
        examples: [
          "Collecting and cleaning messy real-world data is often the biggest part of the work.",
          "Beginners expect training to take all week, but data cleaning is usually the biggest part of the work."
        ],
        tr: "işin en büyük kısmı"
      },
      {
        phrase: "models go stale",
        simpleEn: "models become outdated and less accurate as real-world data changes",
        examples: [
          "We must monitor deployed systems because real-world habits change and models go stale.",
          "Spam tactics evolve fast, so spam models go stale if engineers never retrain them."
        ],
        tr: "modeller bayatlar / güncelliğini yitirir"
      },
      {
        phrase: "hidden test set",
        simpleEn: "a separate group of data locked away until the final accuracy check",
        examples: [
          "Always keep a hidden test set that your model never touches during training.",
          "Our final evaluation score came from running the trained model on the hidden test set."
        ],
        tr: "gizli test kümesi"
      },
      {
        phrase: "general pattern",
        simpleEn: "the true underlying rule that works on new examples, not only old ones",
        examples: [
          "A good student learns the general pattern instead of memorizing old answer keys.",
          "Overfitting happens when a model fails to learn the general pattern in the data."
        ],
        tr: "genel örüntü"
      },
      {
        phrase: "memorizes the training data",
        simpleEn: "remembers training examples exactly without truly generalizing",
        examples: [
          "When a model memorizes the training data, it shines on old examples but fails on new ones.",
          "A gap like 99% training accuracy and 60% test accuracy proves the model memorizes the training data."
        ],
        tr: "eğitim verisini ezberler"
      },
      {
        phrase: "data the model has never seen",
        simpleEn: "fresh, unseen examples used to prove a model works in the real world",
        examples: [
          "We always evaluate accuracy on data the model has never seen before.",
          "If a classifier only works on old photos, it will break on data the model has never seen."
        ],
        tr: "modelin daha önce hiç görmediği veri"
      }
    ],
    miniStory: {
      intro: "Time for a quick Mini-Story about Ipek and her exam-score predictor! Jump in and answer every question loudly!",
      introTr: "Ipek ve onun sınav puanı tahmincisi hakkında hızlı bir Mini-Hikâye zamanı! Katıl ve her soruyu yüksek sesle cevapla!",
      beats: [
        {
          type: "statement",
          en: "Ipek wanted to build a model that predicts exam scores from hours studied using score = w × hours + b.",
          tr: "Ipek, score = w × hours + b formülünü kullanarak çalışılan saatlerden sınav puanını tahmin eden bir model yapmak istedi."
        },
        {
          type: "qa",
          q: "What were the two adjustable numbers in Ipek's equation?",
          qTr: "Ipek'in denklemindeki iki ayarlanabilir sayı neydi?",
          a: "They were w and b!",
          aTr: "w ve b idi!"
        },
        {
          type: "statement",
          en: "Ipek jumped straight to training without cleaning her messy survey data, which was full of duplicate rows and typos.",
          tr: "Ipek, tekrarlanan satırlar ve yazım hatalarıyla dolu dağınık anket verisini temizlemeden doğrudan eğitime atladı."
        },
        {
          type: "qa",
          q: "Did Ipek clean the data first, or did she jump straight to training?",
          qTr: "Ipek önce veriyi temizledi mi, yoksa doğrudan eğitime mi atladı?",
          a: "No, she skipped cleaning and jumped straight to training!",
          aTr: "Hayır, temizlemeyi atladı ve doğrudan eğitime atladı!"
        },
        {
          type: "statement",
          en: "Later, she fixed the errors, removed duplicates, and filled the missing gaps — and realized cleaning took way longer than training!",
          tr: "Daha sonra hataları düzeltti, tekrarları kaldırdı ve eksik boşlukları doldurdu — ve temizlemenin eğitimden çok daha uzun sürdüğünü fark etti!"
        },
        {
          type: "qa",
          q: "Which step was actually the biggest part of Ipek's work: training or cleaning?",
          qTr: "Ipek'in işinin aslında en büyük kısmı hangi adımdı: eğitim mi temizleme mi?",
          a: "Cleaning the data was the biggest part of the work!",
          aTr: "Veriyi temizlemek işin en büyük kısmıydı!"
        },
        {
          type: "statement",
          en: "Next, Ipek trained a huge fancy model and tested it on the EXACT same training data — boom, 99% accuracy!",
          tr: "Sonra Ipek kocaman, havalı bir model eğitti ve onu BİREBİR aynı eğitim verisi üzerinde test etti — güm, %99 doğruluk!"
        },
        {
          type: "qa",
          q: "What accuracy did Ipek get on the training data?",
          qTr: "Ipek eğitim verisinde yüzde kaç doğruluk aldı?",
          a: "She got 99% accuracy on the training data!",
          aTr: "Eğitim verisinde %99 doğruluk aldı!"
        },
        {
          type: "statement",
          en: "She celebrated too early! When she finally tested it on a hidden test set of brand-new students, accuracy crashed to 60%!",
          tr: "Çok erken kutlama yaptı! Sonunda modeli yepyeni öğrencilerin olduğu gizli bir test kümesinde denediğinde, doğruluk %60'a çakıldı!"
        },
        {
          type: "qa",
          q: "Did the model keep 99% accuracy on the hidden test set?",
          qTr: "Model gizli test kümesinde %99 doğruluğu korudu mu?",
          a: "No! Accuracy crashed all the way down to 60%!",
          aTr: "Hayır! Doğruluk ta %60'a kadar çakıldı!"
        },
        {
          type: "statement",
          en: "Her teammate laughed: \"Your model is like a student who memorized last year's exam answers and failed the new questions!\"",
          tr: "Takım arkadaşı güldü: \"Modelin geçen yılın sınav cevaplarını ezberleyip yeni sorularda kalan bir öğrenci gibi!\""
        },
        {
          type: "qa",
          q: "What is the official name for 99% on training data and 60% on new data?",
          qTr: "Eğitim verisinde %99, yeni veride %60 almanın resmî adı nedir?",
          a: "Overfitting! It memorized the training data instead of learning the general pattern!",
          aTr: "Aşırı öğrenme (Overfitting)! Genel örüntüyü öğrenmek yerine eğitim verisini ezberledi!"
        },
        {
          type: "statement",
          en: "So Ipek simplified her model, kept a hidden test set, deployed it, and monitored it every semester so it would not go stale.",
          tr: "Bunun üzerine Ipek modelini sadeleştirdi, gizli bir test kümesi ayırdı, modeli devreye aldı ve bayatlamasın diye her dönem izledi."
        },
        {
          type: "qa",
          q: "Why did Ipek keep monitoring her deployed model every semester?",
          qTr: "Ipek devreye aldığı modelini neden her dönem izlemeye devam etti?",
          a: "Because real-world data changes over time and models go stale!",
          aTr: "Çünkü gerçek dünya verisi zamanla değişir ve modeller bayatlar!"
        },
        {
          type: "statement",
          en: "Now Ipek truly knows the secret: only Step 3 is AI magic, and the other four steps are smart engineering!",
          tr: "Artık Ipek sırrı gerçekten biliyor: sadece 3. Adım yapay zekâ sihridir, diğer dört adım ise akıllı mühendisliktir!"
        }
      ]
    },
    pov: {
      intro: "Let's hear the ML workflow and overfitting story across Past, Present, and Future! Listen for the verb shifts in every segment!",
      introTr: "ML iş akışı ve aşırı öğrenme hikâyesini Geçmiş, Şimdiki ve Gelecek zamanda dinleyelim! Her bölümdeki fiil değişimlerine kulak ver!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Yesterday, our team [[collected]] student study data from surveys, logs, and databases.",
              tr: "Dün ekibimiz anketlerden, kayıtlardan ve veritabanlarından öğrenci çalışma verisi topladı."
            },
            {
              en: "We [[cleaned]] the messy file for hours — we [[fixed]] typos, [[removed]] duplicates, and [[filled]] empty gaps.",
              tr: "Dağınık dosyayı saatlerce temizledik — yazım hatalarını düzelttik, tekrarları kaldırdık ve boşlukları doldurduk."
            },
            {
              en: "Then we [[split]] the dataset into a training set and a hidden test set.",
              tr: "Sonra veri kümesini bir eğitim kümesine ve gizli bir test kümesine böldük."
            },
            {
              en: "At first, our model [[memorized]] the training set and [[scored]] 99% on the old examples.",
              tr: "İlk başta modelimiz eğitim kümesini ezberledi ve eski örneklerde %99 puan aldı."
            },
            {
              en: "When we [[evaluated]] it on unseen test data, it only [[reached]] 60% because of overfitting.",
              tr: "Onu görülmemiş test verisinde değerlendirdiğimizde, aşırı öğrenme yüzünden yalnızca %60'a ulaştı."
            },
            {
              en: "So we [[adjusted]] our approach, [[fit]] a simpler line, and finally [[deployed]] a reliable model.",
              tr: "Bu yüzden yaklaşımımızı ayarladık, daha basit bir doğru uydurduk ve sonunda güvenilir bir model devreye aldık."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "In a normal ML project, engineers [[collect]] raw data from sensors, logs, and surveys.",
              tr: "Normal bir ML projesinde mühendisler sensörlerden, kayıtlardan ve anketlerden ham veri toplar."
            },
            {
              en: "Usually, cleaning that data [[takes]] the most time because real datasets [[contain]] errors and gaps.",
              tr: "Genellikle bu veriyi temizlemek en çok zamanı alır çünkü gerçek veri kümeleri hatalar ve boşluklar içerir."
            },
            {
              en: "During training, the algorithm [[adjusts]] numbers like w and b until the model [[fits]] the training set well.",
              tr: "Eğitim sırasında algoritma, model eğitim kümesine iyi uyana kadar w ve b gibi sayıları ayarlar."
            },
            {
              en: "Next, engineers [[evaluate]] the model on a hidden test set that it never [[sees]] during training.",
              tr: "Sonrasında mühendisler modeli eğitim sırasında hiç görmediği gizli bir test kümesi üzerinde değerlendirir."
            },
            {
              en: "If a model [[memorizes]] old answers, it [[fails]] badly on new questions — that is overfitting.",
              tr: "Eğer bir model eski cevapları ezberlerse, yeni sorularda fena hâlde başarısız olur — bu aşırı öğrenmedir."
            },
            {
              en: "After deployment, teams [[monitor]] accuracy closely because real-world data [[changes]] and models [[go]] stale.",
              tr: "Devreye alımdan sonra ekipler doğruluğu yakından izler çünkü gerçek dünya verisi değişir ve modeller bayatlar."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Tomorrow, you [[will build]] your first prediction line and [[will adjust]] w and b to fit the points.",
              tr: "Yarın ilk tahmin doğrunu oluşturacaksın ve noktalara uyması için w ile b değerlerini ayarlayacaksın."
            },
            {
              en: "Before training anything, you [[will clean]] the raw dataset carefully and [[will remove]] every duplicate row.",
              tr: "Herhangi bir şey eğitmeden önce ham veri kümesini dikkatlice temizleyeceksin ve her tekrarlanan satırı kaldıracaksın."
            },
            {
              en: "You [[will lock]] a hidden test set away so your model cannot peek at the final exam questions.",
              tr: "Modelin final sınavı sorularına gizlice bakamasın diye gizli bir test kümesini kilitleyeceksin."
            },
            {
              en: "When you see a huge gap like 99% versus 60%, you [[will recognize]] overfitting immediately.",
              tr: "%99'a karşı %60 gibi dev bir uçurum gördüğünde, aşırı öğrenmeyi hemen tanıyacaksın."
            },
            {
              en: "After launching your app, you [[will monitor]] live performance so the model never goes stale.",
              tr: "Uygulamanı yayımladıktan sonra model asla bayatlamasın diye canlı performansı izleyeceksin."
            },
            {
              en: "Most importantly, you [[will remember]] that collecting, cleaning, evaluating, and monitoring are real engineering!",
              tr: "En önemlisi, toplamanın, temizlemenin, değerlendirmenin ve izlemenin gerçek mühendislik olduğunu hatırlayacaksın!"
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "In the five-step ML workflow, which step is the 'AI magic' and which steps are engineering?",
        qTr: "Beş adımlı ML iş akışında hangi adım 'yapay zekâ sihri'dir ve hangileri mühendisliktir?",
        a: "Only Step 3 (train a model) is 'AI magic.' Steps 1 (collect data), 2 (clean data — often the biggest job), 4 (evaluate and interpret), and 5 (deploy and monitor) are engineering.",
        aTr: "Yalnızca 3. Adım (model eğitme) 'yapay zekâ sihri'dir. 1. (veri toplama), 2. (veri temizleme — genellikle en büyük iş), 4. (değerlendirme ve yorumlama) ve 5. adımlar (devreye alma ve izleme) mühendisliktir."
      },
      {
        q: "A model scores 99% accuracy on training data but only 60% on unseen test data. What happened and why?",
        qTr: "Bir model eğitim verisinde %99, görülmemiş test verisinde ise yalnızca %60 doğruluk alıyor. Ne oldu ve neden?",
        a: "Overfitting happened. The model memorized the training examples instead of learning the general pattern — like a student who memorizes last year's exam answers but fails new questions.",
        aTr: "Aşırı öğrenme (overfitting) oldu. Model genel örüntüyü öğrenmek yerine eğitim örneklerini ezberledi — tıpkı geçen yılın sınav cevaplarını ezberleyip yeni sorularda kalan bir öğrenci gibi."
      },
      {
        q: "Why do engineers monitor a model even after deploying it?",
        qTr: "Mühendisler bir modeli devreye aldıktan sonra bile neden izlemeye devam eder?",
        a: "Because real-world data changes over time, so models can go stale and lose accuracy if nobody watches and updates them.",
        aTr: "Çünkü gerçek dünya verisi zamanla değişir; kimse takip edip güncellemezse modeller bayatlayabilir ve doğruluk kaybedebilir."
      }
    ]
  },
  {
    id: 3,
    shortTitle: "Neural Nets & Deep Learning",
    title: "Lesson 3: Artificial Neurons, Deep Learning & GPUs",
    subtitle: "How simple weighted neurons combine into deep layers, why 2012 changed everything, and honest limits.",
    slideRange: "Slides 12–16 (Week 11)",
    accent: "#7c3aed",
    mainTalk: [
      {
        en: "Awesome job making it to Lesson 3! Keep smiling and stay curious — because today we are talking about the superstar of modern AI: Neural Networks and Deep Learning! Remember in Lesson 2 when we fit a straight line with just two numbers, w and b? Well, now we are going to level up from one tiny line to millions of connected artificial neurons!",
        tr: "3. Derse ulaştığın için harika iş çıkardın! Gülümsemeye ve meraklı kalmaya devam et — çünkü bugün modern yapay zekânın süper starından bahsediyoruz: Sinir Ağları ve Derin Öğrenme! 2. Derste sadece w ve b gibi iki sayıyla düz bir doğru uydurduğumuzu hatırlıyor musun? İşte şimdi küçücük bir doğrudan milyonlarca birbirine bağlı yapay nörona seviye atlıyoruz!"
      },
      {
        en: "Let's start with just ONE artificial neuron. Picture inputs coming into it from the left: x1, x2, and x3. Each input gets multiplied by its own weight: w1, w2, and w3! Then the neuron adds them all up — sum! — and passes that total through an activation function f. That activation function decides how strongly the neuron \"fires\" and sends an output forward! And here is the single most important sentence on this slide: WEIGHTS ARE THE KNOWLEDGE! When you train the network, you are adjusting those weights!",
        tr: "Tek bir yapay nöronla başlayalım. Soldan ona giren girdileri hayal et: x1, x2 ve x3. Her girdi kendi ağırlığıyla çarpılır: w1, w2 ve w3! Sonra nöron hepsini toplar — toplam! — ve bu toplamı bir aktivasyon fonksiyonu f'den geçirir. O aktivasyon fonksiyonu nöronun ne kadar güçlü \"ateşleneceğine\" ve ileriye bir çıktı göndereceğine karar verir! Ve bu slayttaki en önemli tek cümle şudur: AĞIRLIKLAR BİLGİDİR! Ağı eğittiğinde, ayarladığın şey işte o ağırlıklardır!"
      },
      {
        en: "Now connect many of those artificial neurons together in layers, and boom — you have a Neural Network! First comes the Input Layer, where raw data enters. Next come the Hidden Layers in the middle. Finally comes the Output Layer, which gives the answer! Each connection between neurons has its own weight. And what makes it DEEP learning? Deep learning simply means a neural network with MANY hidden layers!",
        tr: "Şimdi o yapay nöronlardan birçoğunu katmanlar hâlinde birbirine bağla ve güm — elinde bir Sinir Ağı var! İlk olarak ham verinin girdiği Girdi Katmanı (Input Layer) gelir. Ardından ortada Gizli Katmanlar (Hidden Layers) bulunur. Son olarak da cevabı veren Çıktı Katmanı (Output Layer) gelir! Nöronlar arasındaki her bağlantının kendi ağırlığı vardır. Peki onu DERİN öğrenme yapan nedir? Derin öğrenme, basitçe ÇOK sayıda gizli katmanı olan bir sinir ağı demektir!"
      },
      {
        en: "Why are multiple hidden layers so magical? Because each layer builds on the layer before it! Imagine looking at a photo of a human face. The early layers detect super simple things, like tiny lines and edges! Then the middle layers combine those edges into shapes like curves, eyes, and noses. And the later layers combine eyes, noses, and mouths to recognize a complete face! Simple pieces first, complex meaning later!",
        tr: "Birden fazla gizli katman neden bu kadar büyülüdür? Çünkü her katman kendinden önceki katmanın üzerine inşa eder! Bir insan yüzü fotoğrafına baktığını hayal et. Erken katmanlar küçük çizgiler ve kenarlar gibi çok basit şeyleri algılar! Sonra orta katmanlar bu kenarları eğriler, gözler ve burunlar gibi şekillere dönüştürür. Daha sonraki katmanlar ise gözleri, burunları ve ağızları birleştirerek bütün bir yüzü tanır! Önce basit parçalar, sonra karmaşık anlam!"
      },
      {
        en: "Okay, how does a neural network actually LEARN? It follows four simple steps, over and over! Step 1: Show the network an example, and it makes a guess. Step 2: Compare its guess with the correct answer and measure the error! Step 3: Adjust every weight a tiny bit to reduce that error. Step 4: Repeat that process MILLIONS of times with tons of examples! Gradually, the error shrinks and the guesses get amazingly accurate!",
        tr: "Peki bir sinir ağı aslında nasıl ÖĞRENİR? Dört basit adımı tekrar tekrar izler! 1. Adım: Ağa bir örnek göster ve ağ bir tahmin yapsın. 2. Adım: Tahminini doğru cevapla karşılaştır ve hatayı ölç! 3. Adım: O hatayı azaltmak için her bir ağırlığı çok küçük bir miktar ayarla. 4. Adım: Bu süreci bir sürü örnekle MİLYONLARCA kez tekrarla! Yavaş yavaş hata küçülür ve tahminler inanılmaz derecede doğru hâle gelir!"
      },
      {
        en: "Here is a wonderful analogy to help you feel how training works! Imagine walking downhill in thick, heavy fog. You cannot see the bottom of the valley! So what do you do? You feel which way the ground slopes right under your feet, take one small step downhill, and repeat! Step by step, you reach the valley — the lowest point, which represents the smallest error! And if you hear big math words later, remember: gradient descent and backpropagation are the names for this exact downhill idea — but you do NOT need the heavy math today!",
        tr: "Eğitimin nasıl çalıştığını hissetmene yardımcı olacak harika bir benzetme! Yoğun ve kalın bir sis içinde yokuş aşağı yürüdüğünü hayal et. Vadinin dibini göremiyorsun! Peki ne yaparsın? Tam ayaklarının altındaki zeminin hangi yöne eğimli olduğunu hissedersin, yokuş aşağı küçük bir adım atarsın ve tekrarlarsın! Adım adım vadiye ulaşırsın — en küçük hatayı temsil eden en alçak noktaya! Ve ileride büyük matematik terimleri duyarsan unutma: gradyan inişi (gradient descent) ve geri yayılım (backpropagation) tam olarak bu yokuş aşağı inme fikrinin isimleridir — ama bugün ağır matematiğe ihtiyacın YOK!"
      },
      {
        en: "Wait a minute! Here is a super cool historical mystery: neural networks are NOT a new idea! People invented the basic idea all the way back in the 1950s! So why did deep learning suddenly take off after 2012? THREE big things changed at the right time! First: Data! The Internet, smartphones, and sensors produced huge labelled datasets that simply did not exist in the 1950s!",
        tr: "Bir dakika bekle! İşte çok havalı bir tarihî gizem: sinir ağları yeni bir fikir DEĞİLDİR! İnsanlar temel fikri ta 1950'lerde icat etti! Peki derin öğrenme neden 2012'den sonra aniden patlama yaptı? ÜÇ büyük şey tam doğru zamanda değişti! Birincisi: Veri! İnternet, akıllı telefonlar ve sensörler, 1950'lerde hiç var olmayan devasa etiketli veri kümeleri üretti!"
      },
      {
        en: "Second: Computing power — specifically GPUs! GPUs were originally built for video game graphics, right? Well, it turns out GPUs are PERFECT for the massive parallel arithmetic that neural networks need! (You will see why in your computer architecture course!) And third: Better algorithms and open tools! Improved training methods arrived alongside free, open-source libraries like PyTorch and TensorFlow! Remember this wise sentence from the slide: AI progress is as much a hardware and data story as an algorithm story!",
        tr: "İkincisi: Hesaplama gücü — özellikle GPU'lar! GPU'lar başlangıçta video oyunu grafikleri için üretilmişti, değil mi? Meğer GPU'lar sinir ağlarının ihtiyaç duyduğu devasa paralel aritmetik için MÜKEMMELMİŞ! (Bunun nedenini bilgisayar mimarisi dersinde göreceksin!) Ve üçüncüsü: Daha iyi algoritmalar ve açık araçlar! Gelişmiş eğitim yöntemleri, PyTorch ve TensorFlow gibi ücretsiz, açık kaynaklı kütüphanelerle birlikte geldi! Slayttaki bu bilge cümleyi unutma: yapay zekâ ilerlemesi, bir algoritma hikâyesi olduğu kadar bir donanım ve veri hikâyesidir!"
      },
      {
        en: "Look where neural networks shine in everyday practice today! For Images: face recognition, medical imaging like scanning X-rays, and self-driving car perception. For Speech: voice assistants and automatic subtitles. For Language: translation, chatbots, and text summarization. And for Creation: generating brand-new images, music, and code! They power almost every modern AI demo that makes you say \"Whoa!\"",
        tr: "Sinir ağlarının bugün günlük pratikte nerelerde parladığına bak! Görüntüler için: yüz tanıma, röntgen taramak gibi tıbbi görüntüleme ve sürücüsüz araç algısı. Konuşma için: sesli asistanlar ve otomatik altyazılar. Dil için: çeviri, sohbet botları ve metin özetleme. Ve Üretim için: yepyeni görüntüler, müzik ve kod oluşturma! Sana \"Vay be!\" dedirten neredeyse her modern yapay zekâ demosuna güç veriyorlar!"
      },
      {
        en: "Still, great engineers stay honest! Neural networks have TWO huge, honest limitations. Limitation number one: they are data-hungry — they need LOTS and lots of data to learn well. Limitation number two: they are hard to explain! Even the engineers who built a deep network often cannot say exactly why it gave one particular answer instead of another. Keep those two honest limits in your mind as we head into Lesson 4 on Large Language Models!",
        tr: "Yine de harika mühendisler dürüst kalır! Sinir ağlarının İKİ büyük, dürüst sınırlaması vardır. Birinci sınırlama: veriye açtırlar — iyi öğrenmek için ÇOK ama çok fazla veriye ihtiyaç duyarlar. İkinci sınırlama: açıklanmaları zordur! Derin bir ağı inşa eden mühendisler bile çoğu zaman ağın neden başka bir cevap yerine o belirli cevabı verdiğini tam olarak söyleyemezler. 4. Derste Büyük Dil Modellerine geçerken bu iki dürüst sınırı aklında tut!"
      }
    ],
    vocab: [
      {
        phrase: "activation function",
        simpleEn: "the math rule inside a neuron that decides how strongly it fires",
        examples: [
          "After multiplying inputs by weights and adding them up, the neuron applies an activation function.",
          "The activation function determines whether the neuron sends a weak signal or a strong signal forward."
        ],
        tr: "aktivasyon fonksiyonu"
      },
      {
        phrase: "weights are the knowledge",
        simpleEn: "what a neural network has learned is stored inside its connection weights",
        examples: [
          "When we say weights are the knowledge, we mean training improves the model by adjusting those weights.",
          "Without trained weights, a neural network is just random guesses because weights are the knowledge."
        ],
        tr: "ağırlıklar bilginin kendisidir"
      },
      {
        phrase: "hidden layers",
        simpleEn: "middle layers of neurons between the input and output layers",
        examples: [
          "A deep learning network has many hidden layers stacked between input and output.",
          "Early hidden layers find edges, while deeper hidden layers combine them into faces."
        ],
        tr: "gizli katmanlar"
      },
      {
        phrase: "measure the error",
        simpleEn: "calculate how far the network's guess is from the right answer",
        examples: [
          "In step two of learning, we compare the guess with the true label and measure the error.",
          "If we cannot measure the error, we do not know which way to adjust the weights."
        ],
        tr: "hatayı ölçmek"
      },
      {
        phrase: "walking downhill in thick fog",
        simpleEn: "the analogy for reducing error step by step without seeing the whole landscape",
        examples: [
          "Training feels like walking downhill in thick fog because you take small steps toward lower error.",
          "By feeling the slope like walking downhill in thick fog, the network reaches the valley of smallest error."
        ],
        tr: "yoğun sis içinde yokuş aşağı yürümek"
      },
      {
        phrase: "parallel arithmetic",
        simpleEn: "doing thousands of simple math calculations at the exact same time",
        examples: [
          "GPUs were made for graphics, so they excel at the parallel arithmetic neural networks require.",
          "Doing parallel arithmetic makes deep learning training much faster than running one step at a time."
        ],
        tr: "paralel aritmetik / eşzamanlı hesaplama"
      },
      {
        phrase: "open-source libraries",
        simpleEn: "free, shared software toolkits anyone can download and use",
        examples: [
          "PyTorch and TensorFlow are popular open-source libraries that helped deep learning grow.",
          "Thanks to open-source libraries, even first-year students can experiment with neural networks."
        ],
        tr: "açık kaynaklı kütüphaneler"
      },
      {
        phrase: "hardware and data story",
        simpleEn: "progress driven by faster chips and huge datasets, not only clever math",
        examples: [
          "Deep learning boomed after 2012 because AI is a hardware and data story, not just algorithms.",
          "Remember that fast GPUs and web-scale photos made AI a hardware and data story."
        ],
        tr: "donanım ve veri hikâyesi"
      },
      {
        phrase: "hard to explain",
        simpleEn: "difficult to give a clear human reason for why a system made a decision",
        examples: [
          "Deep neural networks are very powerful, but they are notoriously hard to explain.",
          "Doctors worry when a medical AI gives a warning that is hard to explain."
        ],
        tr: "açıklanması zor"
      }
    ],
    miniStory: {
      intro: "Here comes a fast Mini-Story about Yigit and his face-recognition network! Answer out loud with energy!",
      introTr: "İşte Yigit ve onun yüz tanıma ağı hakkında hızlı bir Mini-Hikâye! Enerjiyle yüksek sesle cevapla!",
      beats: [
        {
          type: "statement",
          en: "Yigit tried to build a deep neural network on his old 2005 laptop to recognize cat and human faces.",
          tr: "Yigit, kedi ve insan yüzlerini tanımak için eski 2005 model dizüstü bilgisayarında derin bir sinir ağı kurmaya çalıştı."
        },
        {
          type: "qa",
          q: "Did Yigit use a modern GPU or an old 2005 laptop?",
          qTr: "Yigit modern bir GPU mu kullandı, yoksa eski bir 2005 model dizüstü bilgisayar mı?",
          a: "He used an old 2005 laptop!",
          aTr: "Eski bir 2005 model dizüstü bilgisayar kullandı!"
        },
        {
          type: "statement",
          en: "Inside the network, early hidden layers looked for simple edges, while later layers combined them into eyes and faces.",
          tr: "Ağın içinde erken gizli katmanlar basit kenarları ararken, sonraki katmanlar bunları gözler ve yüzler hâlinde birleştirdi."
        },
        {
          type: "qa",
          q: "Did the early hidden layers detect full faces or simple edges?",
          qTr: "Erken gizli katmanlar tam yüzleri mi yoksa basit kenarları mı algıladı?",
          a: "They detected simple things like edges!",
          aTr: "Kenarlar gibi basit şeyleri algıladılar!"
        },
        {
          type: "statement",
          en: "On the first try, the network made a terrible guess, so Yigit measured the error and adjusted every weight a tiny bit.",
          tr: "İlk denemede ağ berbat bir tahmin yaptı, bu yüzden Yigit hatayı ölçtü ve her ağırlığı çok küçük bir miktar ayarladı."
        },
        {
          type: "qa",
          q: "After measuring the error, did Yigit delete the weights or adjust them a tiny bit?",
          qTr: "Hatayı ölçtükten sonra Yigit ağırlıkları sildi mi, yoksa çok küçük bir miktar ayarladı mı?",
          a: "He adjusted every weight a tiny bit to reduce the error!",
          aTr: "Hatayı azaltmak için her ağırlığı çok küçük bir miktar ayarladı!"
        },
        {
          type: "statement",
          en: "Because he only had a slow CPU instead of a GPU, repeating that step millions of times took forever!",
          tr: "Bir GPU yerine yalnızca yavaş bir CPU'su olduğu için, bu adımı milyonlarca kez tekrarlamak sonsuza kadar sürdü!"
        },
        {
          type: "qa",
          q: "Why are GPUs so helpful for training neural networks?",
          qTr: "GPU'lar sinir ağlarını eğitmek için neden bu kadar faydalıdır?",
          a: "Because GPUs are built for graphics and excel at massive parallel arithmetic!",
          aTr: "Çünkü GPU'lar grafikler için üretilmiştir ve devasa paralel aritmetikte harikadır!"
        },
        {
          type: "statement",
          en: "Yigit switched to a GPU, grabbed a huge labelled dataset, and used PyTorch — boom, training finished fast!",
          tr: "Yigit bir GPU'ya geçti, devasa bir etiketli veri kümesi aldı ve PyTorch kullandı — güm, eğitim hızlıca bitti!"
        },
        {
          type: "qa",
          q: "Name the three big changes that made deep learning take off after 2012!",
          qTr: "2012'den sonra derin öğrenmenin patlama yapmasını sağlayan üç büyük değişimi say!",
          a: "Huge data, powerful GPUs, and better algorithms with open tools like PyTorch and TensorFlow!",
          aTr: "Devasa veri, güçlü GPU'lar ve PyTorch ile TensorFlow gibi açık araçlarla daha iyi algoritmalar!"
        },
        {
          type: "statement",
          en: "Then Yigit's friend asked: \"Hey, why did your network suddenly call my backpack a cat?\"",
          tr: "Sonra Yigit'in arkadaşı sordu: \"Hey, ağın neden aniden sırt çantama kedi dedi?\""
        },
        {
          type: "qa",
          q: "Could Yigit easily explain why the deep network made that exact mistake?",
          qTr: "Yigit derin ağın neden tam olarak o hatayı yaptığını kolayca açıklayabildi mi?",
          a: "No! Deep neural networks are hard to explain, even for engineers!",
          aTr: "Hayır! Derin sinir ağlarını açıklamak mühendisler için bile zordur!"
        },
        {
          type: "statement",
          en: "Yigit nodded honestly: \"I know weights are the knowledge, but deep networks need lots of data and are hard to explain.\"",
          tr: "Yigit dürüstçe başını salladı: \"Ağırlıkların bilgi olduğunu biliyorum ama derin ağlar çok fazla veriye ihtiyaç duyar ve açıklanmaları zordur.\""
        },
        {
          type: "qa",
          q: "Where is a neural network's knowledge stored?",
          qTr: "Bir sinir ağının bilgisi nerede saklanır?",
          a: "In its weights! Weights are the knowledge!",
          aTr: "Ağırlıklarında! Ağırlıklar bilginin kendisidir!"
        },
        {
          type: "statement",
          en: "Yigit walked home grinning, feeling like a hiker who finally found the valley of smallest error in thick fog!",
          tr: "Yigit, yoğun siste sonunda en küçük hatanın olduğu vadiyi bulmuş bir yürüyüşçü gibi hissederek sırıta sırıta eve yürüdü!"
        }
      ]
    },
    pov: {
      intro: "Practice Past, Present, and Future naturally while reviewing neurons, deep learning, and the 2012 boom!",
      introTr: "Nöronları, derin öğrenmeyi ve 2012 patlamasını gözden geçirirken Geçmiş, Şimdiki ve Gelecek zamanı doğal olarak çalış!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "Researchers first [[invented]] the idea of artificial neurons back in the 1950s.",
              tr: "Araştırmacılar yapay nöron fikrini ilk kez ta 1950'lerde icat etti."
            },
            {
              en: "For decades, networks [[lacked]] enough data and fast hardware, so progress [[stayed]] slow.",
              tr: "On yıllar boyunca ağlar yeterli veri ve hızlı donanımdan yoksundu, bu yüzden ilerleme yavaş kaldı."
            },
            {
              en: "After 2012, the Internet and phones [[produced]] huge datasets, and GPUs [[sped up]] parallel arithmetic.",
              tr: "2012'den sonra İnternet ve telefonlar devasa veri kümeleri üretti ve GPU'lar paralel aritmetiği hızlandırdı."
            },
            {
              en: "Open-source tools like PyTorch and TensorFlow [[arrived]] and [[helped]] millions of developers train deep nets.",
              tr: "PyTorch ve TensorFlow gibi açık kaynaklı araçlar geldi ve milyonlarca geliştiricinin derin ağları eğitmesine yardım etti."
            },
            {
              en: "Each network [[guessed]] an answer, [[measured]] the error, and [[adjusted]] its weights millions of times.",
              tr: "Her ağ bir cevap tahmin etti, hatayı ölçtü ve ağırlıklarını milyonlarca kez ayarladı."
            },
            {
              en: "Slowly, those networks [[walked]] downhill into the valley of low error and [[transformed]] images, speech, and language.",
              tr: "Yavaş yavaş o ağlar düşük hata vadisine doğru yokuş aşağı yürüdü ve görüntü, konuşma ile dili dönüştürdü."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Inside an artificial neuron, inputs [[multiply]] by weights, [[add]] together, and [[pass]] through an activation function.",
              tr: "Bir yapay nöronun içinde girdiler ağırlıklarla çarpılır, birbirine eklenir ve bir aktivasyon fonksiyonundan geçer."
            },
            {
              en: "The weights [[hold]] all the network's knowledge, and training continuously [[adjusts]] them.",
              tr: "Ağırlıklar ağın tüm bilgisini tutar ve eğitim onları sürekli olarak ayarlar."
            },
            {
              en: "Early hidden layers [[detect]] simple edges, while later layers [[combine]] those shapes into eyes and faces.",
              tr: "Erken gizli katmanlar basit kenarları algılar, sonraki katmanlar ise o şekilleri gözler ve yüzler hâlinde birleştirir."
            },
            {
              en: "Like walking downhill in thick fog, training [[feels]] the slope and [[takes]] tiny steps toward lower error.",
              tr: "Yoğun siste yokuş aşağı yürümek gibi eğitim de eğimi hisseder ve daha düşük hataya doğru minik adımlar atar."
            },
            {
              en: "Today, deep networks [[power]] face recognition, medical imaging, voice assistants, and creative tools.",
              tr: "Bugün derin ağlar yüz tanımaya, tıbbi görüntülemeye, sesli asistanlara ve yaratıcı araçlara güç veriyor."
            },
            {
              en: "Even so, they [[require]] massive amounts of data and [[remain]] hard for engineers to explain.",
              tr: "Yine de devasa miktarda veri gerektiriyorlar ve mühendislerin açıklaması zor kalmaya devam ediyorlar."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "In future courses like computer architecture, you [[will see]] exactly why GPUs handle parallel arithmetic so fast.",
              tr: "Bilgisayar mimarisi gibi gelecek derslerde GPU'ların paralel aritmetiği neden bu kadar hızlı işlediğini tam olarak göreceksin."
            },
            {
              en: "One day, you [[will build]] a small deep network yourself using open-source tools like PyTorch or TensorFlow.",
              tr: "Bir gün PyTorch veya TensorFlow gibi açık kaynaklı araçlar kullanarak küçük bir derin ağı kendin inşa edeceksin."
            },
            {
              en: "When your network makes mistakes, it [[will measure]] the error and [[will adjust]] every weight step by step.",
              tr: "Ağın hatalar yaptığında hatayı ölçecek ve her ağırlığı adım adım ayarlayacak."
            },
            {
              en: "New medical and speech tools [[will keep helping]] doctors, drivers, and everyday users around the world.",
              tr: "Yeni tıbbi ve konuşma araçları dünya çapındaki doktorlara, sürücülere ve günlük kullanıcılara yardım etmeyi sürdürecek."
            },
            {
              en: "Researchers [[will search]] for smarter ways to train networks with less data and lower energy cost.",
              tr: "Araştırmacılar ağları daha az veri ve daha düşük enerji maliyetiyle eğitmenin daha akıllı yollarını arayacak."
            },
            {
              en: "Engineers [[will also work]] hard to make deep models easier to understand and explain.",
              tr: "Mühendisler ayrıca derin modelleri anlaması ve açıklaması daha kolay hâle getirmek için sıkı çalışacak."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "How does a single artificial neuron turn inputs into an output, and where is its knowledge stored?",
        qTr: "Tek bir yapay nöron girdileri çıktıya nasıl dönüştürür ve bilgisi nerede saklanır?",
        a: "Each input is multiplied by a weight, all results are added up, and the sum passes through an activation function f that decides how strongly the neuron fires. Its knowledge is stored in the weights.",
        aTr: "Her girdi bir ağırlıkla çarpılır, tüm sonuçlar toplanır ve toplam nöronun ne kadar güçlü ateşleneceğine karar veren aktivasyon fonksiyonu f'den geçer. Bilgisi ağırlıklarda saklanır."
      },
      {
        q: "Why did deep learning take off after 2012 even though neural networks started in the 1950s?",
        qTr: "Sinir ağları 1950'lerde başlamasına rağmen derin öğrenme neden 2012'den sonra patlama yaptı?",
        a: "Three things changed: huge labelled datasets from the Internet/phones/sensors, powerful GPUs good at parallel arithmetic, and better algorithms plus free open tools like PyTorch and TensorFlow.",
        aTr: "Üç şey değişti: İnternet/telefonlar/sensörlerden gelen devasa etiketli veri kümeleri, paralel aritmetikte iyi olan güçlü GPU'lar ve PyTorch ile TensorFlow gibi ücretsiz açık araçlarla daha iyi algoritmalar."
      },
      {
        q: "What are the two honest limitations of deep neural networks mentioned in the slides?",
        qTr: "Slaytlarda belirtilen derin sinir ağlarının iki dürüst sınırlaması nelerdir?",
        a: "They need huge amounts of data, and they are hard to explain — even engineers often cannot tell why the network produced a specific answer.",
        aTr: "Devasa miktarda veriye ihtiyaç duyarlar ve açıklanmaları zordur — mühendisler bile çoğu zaman ağın neden belirli bir cevabı ürettiğini söyleyemezler."
      }
    ]
  }
];
