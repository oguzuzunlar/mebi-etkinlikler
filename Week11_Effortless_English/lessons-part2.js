window.EE_LESSONS_PART2 = [
  {
    id: 4,
    shortTitle: "Large Language Models",
    title: "Lesson 4: Large Language Models, Tokens & Attention",
    subtitle: "How modern LLMs predict one token at a time, why attention matters, and where hallucinations come from.",
    slideRange: "Slides 17–23 (Week 11)",
    accent: "#059669",
    mainTalk: [
      {
        en: "Woohoo! Welcome to Lesson 4! Take a big breath, smile wide, and get excited — because today we are opening the black box of Large Language Models, or LLMs! You already know their famous names: GPT, Claude, Gemini, and Llama. But what actually IS an LLM underneath all the hype? It is a VERY large neural network trained to do ONE simple job: predict the next token in a piece of text! That's it! It is trained on huge amounts of text — books, websites, and code — and modern LLMs have BILLIONS of weights, which we call parameters!",
        tr: "Yaşasın! 4. Derse hoş geldin! Derin bir nefes al, kocaman gülümse ve heyecanlan — çünkü bugün Büyük Dil Modellerinin, yani LLM'lerin kara kutusunu açıyoruz! Ünlü isimlerini zaten biliyorsun: GPT, Claude, Gemini ve Llama. Peki tüm bu heyecanın altında bir LLM aslında NEDİR? Tek bir basit işi yapmak üzere eğitilmiş ÇOK büyük bir sinir ağıdır: bir metindeki bir sonraki tokeni tahmin etmek! Hepsi bu! Devasa miktarda metin üzerinde eğitilir — kitaplar, web siteleri ve kod — ve modern LLM'lerin parametre dediğimiz MİLYARLARCA ağırlığı vardır!"
      },
      {
        en: "Pause for a second and enjoy this surprising fact! Answering questions, translating languages, summarizing notes, and even writing code — ALL of that emerges from one simple question asked at enormous scale: \"What is the most likely next piece of text?\" Wild, right? Just by getting super good at guessing what comes next across billions of parameters, astonishing abilities pop right out!",
        tr: "Bir saniye dur ve bu şaşırtıcı gerçeğin tadını çıkar! Soruları cevaplamak, dilleri çevirmek, notları özetlemek ve hatta kod yazmak — tüm bunlar devasa ölçekte sorulan tek bir basit sorudan ortaya çıkar: \"Bir sonraki en olası metin parçası nedir?\" İnanılmaz, değil mi? Sadece milyarlarca parametre boyunca sıradakini tahmin etmekte süper iyi hâle gelerek şaşırtıcı yetenekler kendiliğinden çıkıveriyor!"
      },
      {
        en: "Okay, let's talk about what the model actually reads: TOKENS! A token is a chunk of text — it can be a whole word, part of a word, or even punctuation! Here is a mind-bending truth: the model NEVER sees letters directly! Text gets sliced into tokens, and every token is turned into a number, called an ID! Look at the sentence: \"Computer engineering is fun!\" One model might split it into 5 tokens: Computer, engineering, is, fun, and the exclamation mark! (And remember, every model splits text slightly differently!)",
        tr: "Tamam, modelin aslında ne okuduğundan konuşalım: TOKENLER! Token bir metin parçasıdır — tam bir kelime, bir kelimenin parçası ve hatta bir noktalama işareti olabilir! İşte zihin açıcı bir gerçek: model harfleri ASLA doğrudan görmez! Metin tokenlere dilimlenir ve her token ID adı verilen bir sayıya dönüştürülür! Şu cümleye bak: \"Computer engineering is fun!\" Bir model bunu 5 tokene bölebilir: Computer, engineering, is, fun ve ünlem işareti! (Ve unutma, her model metni biraz farklı böler!)"
      },
      {
        en: "Here is a super handy rule of thumb for English tokens: 1 token is roughly 4 characters, or about three-quarters of a word! And listen up, Turkish speakers — this is super practical! Turkish words are usually split into MORE tokens than English words because Turkish builds long words with lots of suffixes! And why should you care about tokens? Because input length, output length, and PRICE are ALL measured in tokens!",
        tr: "İngilizce tokenler için çok kullanışlı bir pratik kural: 1 token kabaca 4 karakterdir, yani bir kelimenin yaklaşık dörtte üçüdür! Ve kulak verin Türkçe konuşanlar — bu çok pratik bir bilgi! Türkçe kelimeler, Türkçe bol ekli uzun kelimeler kurduğu için genellikle İngilizce kelimelerden DAHA FAZLA tokene bölünür! Peki tokenleri neden önemsemelisin? Çünkü girdi uzunluğu, çıktı uzunluğu ve FİYAT tamamen token cinsinden ölçülür!"
      },
      {
        en: "Now watch next-token prediction in action! Suppose the prompt says: \"The cat sat on the ...\" What does the model do? It calculates probabilities for possible next tokens! For example, maybe \"mat\" gets 41%, \"sofa\" gets 22%, \"floor\" gets 18%, and \"roof\" gets 4%. Then the model picks ONE token — usually a likely one, with a sprinkle of randomness — appends it to the sentence, and repeats! One single token at a time! And guess what that randomness explains? It explains why asking the EXACT same question twice can give you two different answers!",
        tr: "Şimdi sonraki token tahminini iş başında izle! Diyelim ki istem (prompt) şöyle diyor: \"The cat sat on the ...\" Model ne yapar? Olası sonraki tokenler için olasılıklar hesaplar! Örneğin belki \"mat\" (paspas) %41, \"sofa\" (kanepe) %22, \"floor\" (yer) %18 ve \"roof\" (çatı) %4 alır. Sonra model BİR token seçer — genellikle olası bir tanesini, biraz rastgelelikle — cümleye ekler ve tekrarlar! Her seferinde tek bir token! Ve o rastgeleliğin neyi açıkladığını bil bakalım? BİREBİR aynı soruyu iki kez sormanın neden sana iki farklı cevap verebildiğini açıklar!"
      },
      {
        en: "Now let's meet the architecture behind almost ALL modern LLMs: the Transformer, published in 2017! What is the Transformer's genius secret trick? One word: ATTENTION! When the model reads a word, attention lets it look at ALL the other words in the sentence and decide which ones really matter! Look at this awesome example: \"The animal didn't cross the street because it was too tired.\" Attention helps the model link the word \"it\" to \"animal\" — NOT to \"street\"! Plus, Transformers process many tokens in parallel, which is ANOTHER big reason GPUs matter so much!",
        tr: "Şimdi neredeyse TÜM modern LLM'lerin arkasındaki mimariyle tanışalım: 2017'de yayımlanan Transformer! Transformer'ın dahiyane gizli numarası nedir? Tek kelime: DİKKAT (ATTENTION)! Model bir kelimeyi okuduğunda, dikkat mekanizması cümledeki diğer TÜM kelimelere bakmasını ve hangilerinin gerçekten önemli olduğuna karar vermesini sağlar! Şu harika örneğe bak: \"The animal didn't cross the street because it was too tired.\" (Hayvan caddeyi geçmedi çünkü çok yorgundu.) Dikkat mekanizması, modelin \"it\" (o) kelimesini \"street\" (cadde) ile DEĞİL, \"animal\" (hayvan) ile bağlamasına yardım eder! Ayrıca Transformer'lar birçok tokeni paralel olarak işler — ki bu GPU'ların bu kadar önemli olmasının BİR DİĞER büyük sebebidir!"
      },
      {
        en: "How do companies actually train an LLM? In THREE big stages! Stage 1 is Pre-training: the model reads an enormous mountain of text and learns to predict the next token. This stage costs HUGE amounts of computing power and electricity! Stage 2 is Fine-tuning: engineers train it further on examples of good answers and helpful instructions. Stage 3 is Human feedback: real people rate answers, nudging the model toward helpful and safe behavior!",
        tr: "Şirketler bir LLM'i aslında nasıl eğitir? ÜÇ büyük aşamada! 1. Aşama Ön eğitimdir (Pre-training): model devasa bir metin dağı okur ve bir sonraki tokeni tahmin etmeyi öğrenir. Bu aşama DEVASA miktarda hesaplama gücü ve elektrik tüketir! 2. Aşama İnce ayardır (Fine-tuning): mühendisler modeli iyi cevaplar ve faydalı talimat örnekleriyle daha da eğitir. 3. Aşama ise İnsan geri bildirimidir (Human feedback): gerçek insanlar cevapları puanlayarak modeli faydalı ve güvenli davranışa doğru yönlendirir!"
      },
      {
        en: "STOP and underline this next sentence in bright neon marker! An LLM does NOT look facts up in a database! Read that again! Its \"knowledge\" is just statistical patterns stored inside its weights — and those weights are frozen at the end of training, creating a \"knowledge cutoff\" date! Anything that happened after that cutoff? The model simply does not know it unless you give it new information!",
        tr: "DUR ve bu sonraki cümlenin altını parlak fosforlu kalemle çiz! Bir LLM olguları bir veritabanında ARAMAZ! Bunu tekrar oku! Onun \"bilgisi\", ağırlıklarının içinde saklanan yalnızca istatistiksel örüntülerdir — ve o ağırlıklar eğitimin sonunda dondurulur, böylece bir \"bilgi kesim tarihi\" (knowledge cutoff) oluşur! O kesim tarihinden sonra olan herhangi bir şey mi? Sen ona yeni bilgi vermedikçe model onu basitçe bilmez!"
      },
      {
        en: "Let's talk about two practical terms you use every time you open a chatbot: the Context Window and Prompts! The context window is the maximum number of tokens the model can hold in mind at once: your prompt, the conversation so far, AND its answer. Anything that falls outside that context window is simply forgotten! And how do you write a good prompt? Remember Week 1: Context + Constraints + Expected Output! Then iterate — refine your prompt, give examples, and verify the result! A prompt is really a program written in natural language, and just like any program, it needs testing!",
        tr: "Bir sohbet botunu her açtığında kullandığın iki pratik terimden konuşalım: Bağlam Penceresi (Context Window) ve İstemler (Prompts)! Bağlam penceresi, modelin aynı anda aklında tutabileceği maksimum token sayısıdır: senin istemin, şu ana kadarki konuşma VE onun cevabı. O bağlam penceresinin dışına düşen her şey basitçe unutulur! Peki iyi bir istem nasıl yazılır? 1. Haftayı hatırla: Bağlam + Kısıtlamalar + Beklenen Çıktı! Sonra yinele — istemini iyileştir, örnekler ver ve sonucu doğrula! Bir istem aslında doğal dille yazılmış bir programdır ve tıpkı herhangi bir program gibi test edilmeye ihtiyaç duyar!"
      },
      {
        en: "Finally, let's be smart, skeptical engineers about what LLMs get WRONG! First: Hallucination! That means fluent, super confident text that is completely FALSE — invented facts, fake sources, even fake code libraries that do not exist! Second: No real understanding — it predicts plausible text, it does NOT check whether it is true! Third: Outdated knowledge beyond its cutoff. Fourth: Inconsistent answers when you slightly tweak your question. Fifth: Privacy! Whatever you paste might be stored — so NEVER paste passwords, API keys, or personal data! Golden rule: treat LLM output as a draft from a fast but unreliable assistant. YOU are responsible for checking it!",
        tr: "Son olarak, LLM'lerin neleri YANLIŞ yaptığı konusunda akıllı ve şüpheci mühendisler olalım! Birincisi: Halüsinasyon (Hallucination)! Bu, tamamen YANLIŞ olan akıcı ve aşırı kendinden emin metin demektir — uydurma olgular, sahte kaynaklar, hatta var olmayan sahte kod kütüphaneleri! İkincisi: Gerçek anlama yoktur — mantıklı görünen metni tahmin eder, doğru olup olmadığını KONTROL ETMEZ! Üçüncüsü: Kesim tarihinin ötesinde güncelliğini yitirmiş bilgi. Dördüncüsü: Sorunu biraz değiştirdiğinde tutarsız cevaplar. Beşincisi: Gizlilik! Yapıştırdığın her şey saklanabilir — bu yüzden ASLA şifre, API anahtarı veya kişisel veri yapıştırma! Altın kural: LLM çıktısını hızlı ama güvenilmez bir asistanın taslağı gibi gör. Onu kontrol etmekten SEN sorumlusun!"
      }
    ],
    vocab: [
      {
        phrase: "rule of thumb",
        simpleEn: "a simple, practical estimate that is roughly right most of the time",
        examples: [
          "A handy rule of thumb in English is that one token is about four characters.",
          "As a rule of thumb, Turkish words usually need more tokens than English words."
        ],
        tr: "pratik kural / kabaca ölçü"
      },
      {
        phrase: "next-token prediction",
        simpleEn: "guessing the single most likely next word chunk or symbol in a sequence",
        examples: [
          "Large language models are trained mainly to master next-token prediction.",
          "Surprisingly, coding and translation emerge from next-token prediction at huge scale."
        ],
        tr: "sonraki token tahmini"
      },
      {
        phrase: "look facts up in a database",
        simpleEn: "search a stored table of exact verified entries to retrieve an answer",
        examples: [
          "An LLM does not look facts up in a database; it uses patterns saved in its weights.",
          "People make mistakes when they assume a chatbot can look facts up in a database like SQL."
        ],
        tr: "olguları bir veritabanında aramak"
      },
      {
        phrase: "knowledge cutoff",
        simpleEn: "the date when a model's training stopped and its built-in knowledge froze",
        examples: [
          "Because of its knowledge cutoff, the model cannot know news that happened last week.",
          "Always check the model's knowledge cutoff before asking about recent software versions."
        ],
        tr: "bilgi kesim tarihi"
      },
      {
        phrase: "context window",
        simpleEn: "the maximum number of tokens a language model can read and remember at once",
        examples: [
          "Your prompt, chat history, and the reply all have to fit inside the context window.",
          "Once a long conversation leaves the context window, earlier messages are forgotten."
        ],
        tr: "bağlam penceresi"
      },
      {
        phrase: "natural language",
        simpleEn: "everyday human language like English or Turkish, rather than formal code",
        examples: [
          "A prompt is like a program written in natural language, so you must test and refine it.",
          "Voice assistants turn spoken natural language into actions on your phone."
        ],
        tr: "doğal dil"
      },
      {
        phrase: "plausible text",
        simpleEn: "writing that sounds smooth and believable, even when it might be wrong",
        examples: [
          "Because an LLM predicts plausible text, a hallucination often sounds very convincing.",
          "Never confuse fluent, plausible text with verified scientific truth."
        ],
        tr: "kulağa mantıklı gelen metin"
      },
      {
        phrase: "fast but unreliable assistant",
        simpleEn: "a helper that works quickly yet makes mistakes that you must double-check",
        examples: [
          "Treat every chatbot answer like a draft from a fast but unreliable assistant.",
          "A smart engineer uses AI like a fast but unreliable assistant and verifies every line."
        ],
        tr: "hızlı ama güvenilmez asistan"
      },
      {
        phrase: "process many tokens in parallel",
        simpleEn: "handle lots of text chunks at the exact same time instead of one by one",
        examples: [
          "Transformers can process many tokens in parallel, which makes training much faster on GPUs.",
          "Because older models struggled to process many tokens in parallel, Transformers replaced them."
        ],
        tr: "birçok tokeni paralel olarak işlemek"
      }
    ],
    miniStory: {
      intro: "Get ready for a speedy Mini-Story about Nehir and her late-night essay chatbot! Shout out the answers right away!",
      introTr: "Nehir ve gece yarısı makale sohbet botu hakkında hızlı bir Mini-Hikâye'ye hazır ol! Cevapları hemen yüksek sesle söyle!",
      beats: [
        {
          type: "statement",
          en: "At midnight, Nehir asked an LLM to write references for her history paper using a lazy one-line prompt.",
          tr: "Gece yarısı Nehir, tembel bir tek satırlık istemle bir LLM'den tarih ödevi için kaynakça yazmasını istedi."
        },
        {
          type: "qa",
          q: "Did Nehir include context, constraints, and expected output in her first prompt?",
          qTr: "Nehir ilk isteminde bağlam, kısıtlamalar ve beklenen çıktıya yer verdi mi?",
          a: "No! She used a lazy one-line prompt!",
          aTr: "Hayır! Tembel bir tek satırlık istem kullandı!"
        },
        {
          type: "statement",
          en: "The chatbot instantly replied with three fluent, confident book titles and fake page numbers — total hallucination!",
          tr: "Sohbet botu anında üç akıcı, kendinden emin kitap başlığı ve sahte sayfa numarasıyla cevap verdi — tam bir halüsinasyon!"
        },
        {
          type: "qa",
          q: "Were the three book references real, or were they hallucinations?",
          qTr: "Üç kitap kaynağı gerçek miydi, yoksa halüsinasyon muydu?",
          a: "They were total hallucinations — fluent, confident, and completely false!",
          aTr: "Tam bir halüsinasyondu — akıcı, kendinden emin ve tamamen yanlış!"
        },
        {
          type: "statement",
          en: "Nehir asked the exact same question again, and this time the bot gave two completely different fake books!",
          tr: "Nehir birebir aynı soruyu tekrar sordu ve bu sefer bot tamamen farklı iki sahte kitap verdi!"
        },
        {
          type: "qa",
          q: "Why did asking the exact same question give a different answer?",
          qTr: "Birebir aynı soruyu sormak neden farklı bir cevap verdi?",
          a: "Because next-token prediction uses some randomness when picking the next token!",
          aTr: "Çünkü sonraki token tahmini, sıradaki tokeni seçerken biraz rastgelelik kullanır!"
        },
        {
          type: "statement",
          en: "She gasped and realized the LLM wasn't looking books up in a library database — it was predicting plausible tokens!",
          tr: "Nehir şaşkınlıkla nefesini tuttu ve LLM'in kitapları bir kütüphane veritabanında aramadığını, mantıklı görünen tokenler tahmin ettiğini fark etti!"
        },
        {
          type: "qa",
          q: "Does an LLM look facts up in a database?",
          qTr: "Bir LLM olguları bir veritabanında arar mı?",
          a: "No! Its knowledge is statistical patterns stored in its weights!",
          aTr: "Hayır! Onun bilgisi ağırlıklarında saklanan istatistiksel örüntülerdir!"
        },
        {
          type: "statement",
          en: "Next, Nehir pasted a Turkish paragraph into the chat and noticed it used way more tokens than an English paragraph!",
          tr: "Sonra Nehir sohbete Türkçe bir paragraf yapıştırdı ve bunun İngilizce bir paragraftan çok daha fazla token kullandığını fark etti!"
        },
        {
          type: "qa",
          q: "Which language usually splits into more tokens: English or Turkish?",
          qTr: "Genellikle hangi dil daha fazla tokene bölünür: İngilizce mi Türkçe mi?",
          a: "Turkish words are usually split into more tokens than English words!",
          aTr: "Türkçe kelimeler genellikle İngilizce kelimelerden daha fazla tokene bölünür!"
        },
        {
          type: "statement",
          en: "Then she almost pasted her school password and API key into the chat, until her roommate shouted, \"STOP!\"",
          tr: "Ardından neredeyse okul şifresini ve API anahtarını sohbete yapıştırıyordu ki oda arkadaşı \"DUR!\" diye bağırdı."
        },
        {
          type: "qa",
          q: "Should you ever paste passwords, API keys, or personal data into a chatbot?",
          qTr: "Bir sohbet botuna asla şifre, API anahtarı veya kişisel veri yapıştırmalı mısın?",
          a: "Never! What you paste may be stored!",
          aTr: "Asla! Yapıştırdığın şeyler saklanabilir!"
        },
        {
          type: "statement",
          en: "Nehir rewrote her prompt with context, constraints, and expected output, then checked every single source in the real library.",
          tr: "Nehir istemini bağlam, kısıtlamalar ve beklenen çıktıyla yeniden yazdı, sonra da her bir kaynağı gerçek kütüphaneden kontrol etti."
        },
        {
          type: "qa",
          q: "How should you treat every LLM output?",
          qTr: "Her LLM çıktısına nasıl yaklaşmalısın?",
          a: "As a draft from a fast but unreliable assistant — you are responsible for checking it!",
          aTr: "Hızlı ama güvenilmez bir asistanın taslağı olarak — onu kontrol etmekten sen sorumlusun!"
        },
        {
          type: "statement",
          en: "Nehir submitted a verified, honest paper, protected her passwords, and laughed at how smartly she finally used LLMs!",
          tr: "Nehir doğrulanmış, dürüst bir ödev teslim etti, şifrelerini korudu ve sonunda LLM'leri ne kadar akıllıca kullandığına güldü!"
        }
      ]
    },
    pov: {
      intro: "Review LLMs, tokens, Transformers, and training stages in Past, Present, and Future! Watch the verb markers closely!",
      introTr: "LLM'leri, tokenleri, Transformer'ları ve eğitim aşamalarını Geçmiş, Şimdiki ve Gelecek zamanda gözden geçir! Fiil işaretlerine dikkat et!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In 2017, researchers [[published]] the Transformer architecture and [[introduced]] the attention mechanism.",
              tr: "2017'de araştırmacılar Transformer mimarisini yayımladı ve dikkat mekanizmasını tanıttı."
            },
            {
              en: "During pre-training, the model [[read]] enormous collections of books, websites, and code.",
              tr: "Ön eğitim sırasında model devasa kitap, web sitesi ve kod koleksiyonlarını okudu."
            },
            {
              en: "Next, engineers [[fine-tuned]] the system with examples of helpful answers and clear instructions.",
              tr: "Ardından mühendisler sistemi faydalı cevaplar ve net talimat örnekleriyle ince ayar yaptı."
            },
            {
              en: "Human reviewers [[rated]] responses and [[nudged]] the model toward safer, more useful behavior.",
              tr: "İnsan değerlendiriciler yanıtları puanladı ve modeli daha güvenli, daha yararlı davranışa yönlendirdi."
            },
            {
              en: "When training [[finished]], the model's weights [[froze]] at a specific knowledge cutoff date.",
              tr: "Eğitim bittiğinde, modelin ağırlıkları belirli bir bilgi kesim tarihinde dondu."
            },
            {
              en: "Later, the chatbot [[hallucinated]] a fake book title because it [[predicted]] plausible text without checking facts.",
              tr: "Sonrasında sohbet botu sahte bir kitap başlığı uydurdu çünkü olguları kontrol etmeden mantıklı metin tahmin etti."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "Before reading a sentence, an LLM [[cuts]] the text into tokens and [[converts]] every token into a number ID.",
              tr: "Bir cümleyi okumadan önce bir LLM metni tokenlere böler ve her tokeni sayısal bir ID'ye dönüştürür."
            },
            {
              en: "One token typically [[equals]] about four English characters, while Turkish words usually [[split]] into more tokens.",
              tr: "Bir token tipik olarak yaklaşık dört İngilizce karaktere denktir, Türkçe kelimeler ise genellikle daha fazla tokene bölünür."
            },
            {
              en: "Using attention, the model [[looks]] at every other word in the sentence and [[links]] pronouns like \"it\" to the right noun.",
              tr: "Dikkat mekanizmasını kullanarak model cümledeki diğer her kelimeye bakar ve \"it\" gibi zamirleri doğru isme bağlar."
            },
            {
              en: "Then it [[predicts]] probabilities for the next token, [[picks]] one with some randomness, and [[repeats]].",
              tr: "Sonra bir sonraki token için olasılıkları tahmin eder, biraz rastgelelikle birini seçer ve tekrarlar."
            },
            {
              en: "The context window [[limits]] how many tokens the model [[holds]] at once; older text simply drops off.",
              tr: "Bağlam penceresi modelin aynı anda kaç token tuttuğunu sınırlar; daha eski metin basitçe düşer."
            },
            {
              en: "Because chatbots [[lack]] real understanding, careful users [[verify]] every fact and [[protect]] their private data.",
              tr: "Sohbet botları gerçek anlamadan yoksun olduğundan, dikkatli kullanıcılar her olguyu doğrular ve özel verilerini korur."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "From now on, you [[will write]] structured prompts with context, constraints, and expected output.",
              tr: "Bundan sonra bağlam, kısıtlamalar ve beklenen çıktı içeren yapılandırılmış istemler yazacaksın."
            },
            {
              en: "Whenever a prompt fails, you [[will iterate]] by refining instructions, adding examples, and testing again.",
              tr: "Bir istem başarısız olduğunda talimatları iyileştirerek, örnekler ekleyerek ve tekrar test ederek yineleyeceksin."
            },
            {
              en: "When an AI cites a paper or code library, you [[will double-check]] that it actually exists.",
              tr: "Bir yapay zekâ bir makale veya kod kütüphanesi gösterdiğinde, onun gerçekten var olup olmadığını kontrol edeceksin."
            },
            {
              en: "You [[will never paste]] passwords, keys, or private student records into public chatbot windows.",
              tr: "Herkese açık sohbet botu pencerelerine asla şifre, anahtar veya özel öğrenci kayıtları yapıştırmayacaksın."
            },
            {
              en: "Future LLMs [[will support]] larger context windows and [[will handle]] Turkish tokenization even more efficiently.",
              tr: "Gelecekteki LLM'ler daha büyük bağlam pencerelerini destekleyecek ve Türkçe tokenleştirme işlemini çok daha verimli yürütecek."
            },
            {
              en: "Even as models improve, you [[will treat]] every answer as a draft and [[will stay]] responsible for the final result.",
              tr: "Modeller gelişse bile her cevabı bir taslak olarak göreceksin ve nihai sonuçtan sorumlu kalacaksın."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "What is a token in an LLM, and why does tokenization matter for Turkish users?",
        qTr: "Bir LLM'de token nedir ve tokenleştirme Türkçe kullanıcılar için neden önemlidir?",
        a: "A token is a chunk of text (a word, part of a word, or punctuation) mapped to a numeric ID. In English, 1 token ≈ 4 characters ≈ 3/4 of a word, while Turkish words usually split into more tokens — affecting context length and cost.",
        aTr: "Token, sayısal bir ID ile eşlenen bir metin parçasıdır (kelime, kelime parçası veya noktalama). İngilizcede 1 token ≈ 4 karakter ≈ kelimenin 3/4'ü iken, Türkçe kelimeler genellikle daha fazla tokene bölünür — bu da bağlam uzunluğunu ve maliyeti etkiler."
      },
      {
        q: "Explain the attention mechanism using the sentence 'The animal didn't cross the street because it was too tired.'",
        qTr: "'The animal didn't cross the street because it was too tired.' cümlesini kullanarak dikkat (attention) mekanizmasını açıkla.",
        a: "Attention lets the Transformer inspect all other words in the sentence to decide which matter most. Here, it helps link the pronoun 'it' to 'animal' instead of 'street.'",
        aTr: "Dikkat mekanizması, Transformer'ın hangilerinin en önemli olduğuna karar vermek için cümledeki diğer tüm kelimeleri incelemesini sağlar. Burada 'it' zamirini 'street' yerine 'animal' ile bağlamaya yardımcı olur."
      },
      {
        q: "Name the three stages of training an LLM, and explain what a hallucination is.",
        qTr: "Bir LLM eğitiminin üç aşamasını say ve halüsinasyonun ne olduğunu açıkla.",
        a: "1) Pre-training (predict next token on huge text), 2) Fine-tuning (good answers and instructions), and 3) Human feedback (rating for helpful and safe behavior). A hallucination is fluent, confident text that is false — such as invented facts, sources, or code libraries.",
        aTr: "1) Ön eğitim (devasa metinde sonraki token tahmini), 2) İnce ayar (iyi cevaplar ve talimatlar) ve 3) İnsan geri bildirimi (faydalı ve güvenli davranış için puanlama). Halüsinasyon, uydurma olgular, kaynaklar veya kod kütüphaneleri gibi yanlış olan akıcı ve kendinden emin metindir."
      }
    ]
  },
  {
    id: 5,
    shortTitle: "Bias, Profession & Society",
    title: "Lesson 5: Bias, Fairness, Engineering & Society",
    subtitle: "Why garbage in means garbage out, why fundamentals still matter, and Week 11's hands-on checks.",
    slideRange: "Slides 24–33 (Week 11)",
    accent: "#dc2626",
    mainTalk: [
      {
        en: "Hey superstar! Welcome to the final lesson of Week 11 — Lesson 5! You have come so far! Today we zoom out from the math and tokens to the big HUMAN questions: bias, fairness, the engineering profession, and society! Start with one unforgettable rule: GARBAGE IN, GARBAGE OUT! A model learns whatever patterns sit inside its data — including unfair patterns! No matter how clever your algorithm is, if you train it on biased data, it will produce biased results!",
        tr: "Selam süper star! 11. Haftanın son dersine — 5. Derse — hoş geldin! Çok yol katettin! Bugün matematik ve tokenlerden büyük İNSANÎ sorulara uzaklaşıyoruz: önyargı, adalet, mühendislik mesleği ve toplum! Unutulmaz tek bir kuralla başla: ÇÖP GİRERSE ÇÖP ÇIKAR (Garbage in, garbage out)! Bir model verisinin içinde hangi örüntüler varsa onları öğrenir — adaletsiz örüntüler dâhil! Algoritman ne kadar zeki olursa olsun, onu önyargılı veriyle eğitirsen önyargılı sonuçlar üretir!"
      },
      {
        en: "These are NOT imaginary stories — look at two famous real-world cases from 2018! First, a company's experimental recruiting tool was trained on past hiring decisions, and it learned to penalize résumés that mentioned women! That project was abandoned after it was reported in 2018. Second, the \"Gender Shades\" study in 2018 discovered that commercial face recognition systems made FAR more errors on darker-skinned women than on lighter-skinned men! Why? The training data was unbalanced! Remember: the model is NOT \"prejudiced\" like a person — it faithfully copies the world it was shown!",
        tr: "Bunlar hayalî hikâyeler DEĞİL — 2018'den iki ünlü gerçek dünya vakasına bak! Birincisi, bir şirketin deneysel işe alım aracı geçmiş işe alım kararlarıyla eğitildi ve kadınlardan bahseden özgeçmişleri cezalandırmayı öğrendi! Bu proje 2018'de haber olduktan sonra terk edildi. İkincisi, 2018'deki \"Gender Shades\" çalışması, ticari yüz tanıma sistemlerinin koyu tenli kadınlarda açık tenli erkeklere göre ÇOK daha fazla hata yaptığını ortaya çıkardı! Neden? Eğitim verisi dengesizdi! Unutma: model bir insan gibi \"önyargılı\" DEĞİLDİR — ona gösterilen dünyayı sadakatle kopyalar!"
      },
      {
        en: "So where does bias come from? Four main sources! One: data that does not represent everyone. Two: history — past human decisions were unfair. Three: poor labels or poor measurements. Four: choosing the wrong goal to optimize! And what can WE do as engineers? Four smart responses! One: collect balanced, representative data. Two: test the model separately for each group. Three: keep a human in the loop for important decisions! Four: document your choices and be transparent! Underline this truth: FAIRNESS is an engineering requirement, just like speed or security!",
        tr: "Peki önyargı nereden gelir? Dört ana kaynak! Bir: herkesi temsil etmeyen veri. İki: tarih — geçmiş insan kararları adaletsizdi. Üç: kötü etiketler veya kötü ölçümler. Dört: optimize edilecek yanlış hedefi seçmek! Peki mühendisler olarak BİZ ne yapabiliriz? Dört akıllı yanıt! Bir: dengeli, temsil edici veri topla. İki: modeli her grup için ayrı ayrı test et. Üç: önemli kararlarda döngünün içinde bir insan tut (human in the loop)! Dört: seçimlerini belgele ve şeffaf ol! Bu gerçeğin altını çiz: ADALET, tıpkı hız veya güvenlik gibi bir mühendislik gereksinimidir!"
      },
      {
        en: "Now let's answer the question every student whispers in the hallway: \"Will AI replace software engineers?\" Look carefully at BOTH sides! AI is awesome at helping with boilerplate code, finding syntax and examples, explaining error messages, and drafting documentation and tests. It saves you tons of boring typing! But engineers remain ESSENTIAL for defining the right problem, making design and architecture decisions, verifying that code is correct and safe, and taking responsibility and ethics seriously!",
        tr: "Şimdi her öğrencinin koridorda fısıldadığı soruyu cevaplayalım: \"Yapay zekâ yazılım mühendislerinin yerini alacak mı?\" İKİ tarafa da dikkatlice bak! Yapay zekâ; kalıp (boilerplate) kodlarda, sözdizimi ve örnek bulmada, hata mesajlarını açıklamada ve dokümantasyon ile test taslağı hazırlamada harikadır. Seni bir sürü sıkıcı yazma işinden kurtarır! Ama mühendisler doğru problemi tanımlamada, tasarım ve mimari kararlarında, kodun doğru ve güvenli olduğunu doğrulamada ve sorumluluk ile etiği ciddiye almada VAZGEÇİLMEZ olmaya devam eder!"
      },
      {
        en: "Listen to this warning — it is pure wisdom for every computer engineering student! A student who cannot read and check code cannot check an AI's code either! So fundamentals matter MORE now, not less! Learn how systems work, learn how to read code carefully, learn how to spot bugs, and then AI becomes your superpower instead of a crutch!",
        tr: "Şu uyarıyı dinle — her bilgisayar mühendisliği öğrencisi için tam bir bilgelik! Kod okuyamayan ve kontrol edemeyen bir öğrenci, yapay zekânın kodunu da kontrol edemez! Yani temeller şimdi daha az değil, DAHA ÇOK önemli! Sistemlerin nasıl çalıştığını öğren, kodu dikkatlice okumayı öğren, hataları yakalamayı öğren; o zaman yapay zekâ bir koltuk değneği değil, senin süper gücün olur!"
      },
      {
        en: "Zoom out even further to AI and Society! There are SIX huge questions every engineer must ask: Privacy — whose data trained the model, and did they agree? Misinformation — deepfakes and convincing fake text at massive scale. Work — which jobs change, and who helps people adapt? Energy — training and running giant models uses a LOT of electricity! Copyright — can models be trained on other people's creative work? And Accountability — when an AI system causes harm, WHO is responsible? We will return to all six questions in Week 15: ethics, law, and society!",
        tr: "Yapay Zekâ ve Toplum açısından biraz daha uzaklaşalım! Her mühendisin sorması gereken ALTI büyük soru vardır: Gizlilik — modeli kimin verisi eğitti ve onay verdiler mi? Yanlış bilgi (Dezenformasyon) — devasa ölçekte deepfake'ler ve ikna edici sahte metinler. İş gücü — hangi işler değişiyor ve insanların uyum sağlamasına kim yardım ediyor? Enerji — dev modelleri eğitmek ve çalıştırmak ÇOK fazla elektrik tüketiyor! Telif hakkı — modeller başkalarının yaratıcı eserleriyle eğitilebilir mi? Ve Hesap verebilirlik — bir yapay zekâ sistemi zarara yol açtığında KİM sorumlu? Bu altı sorunun hepsine 15. Haftada geri döneceğiz: etik, hukuk ve toplum!"
      },
      {
        en: "Now let's review the two fun hands-on classroom activities from the slides! Activity 1 is \"Teach a Machine\" using Google Teachable Machine right in your browser, with zero installation! You start an Image Project, create 2 classes — like a pen and a phone — record about 30 webcam samples of each, click Train, and test the live preview! Then comes the best part: BREAK IT! Change the lighting, change the background, or show a totally new object! Notice when it fails — that teaches you firsthand how sensitive models are to training data!",
        tr: "Şimdi slaytlardaki iki eğlenceli uygulamalı sınıf etkinliğini gözden geçirelim! 1. Etkinlik, hiç kurulum olmadan doğrudan tarayıcında Google Teachable Machine kullanan \"Bir Makineye Öğret\" etkinliği! Bir Görüntü Projesi başlatırsın, 2 sınıf oluşturursun — kalem ve telefon gibi — her birinden yaklaşık 30 web kamerası örneği kaydedersin, Eğit'e (Train) tıklarsın ve canlı önizlemeyi test edersin! Sonra en iyi kısım gelir: ONU BOZ! Işığı değiştir, arka planı değiştir veya tamamen yeni bir nesne göster! Ne zaman başarısız olduğuna dikkat et — bu sana modellerin eğitim verisine ne kadar duyarlı olduğunu birinci elden öğretir!"
      },
      {
        en: "Activity 2 is a 5-minute experiment: \"LLMs and Truth\"! Pick any chatbot and ask about something obscure that you can personally verify — like a small town or a local event! Then ask for sources and check whether those sources actually exist! Finally, ask the exact same question twice and compare: are the answers identical? Seeing where a chatbot sounds totally confident yet turns out completely wrong is a lesson you will NEVER forget!",
        tr: "2. Etkinlik 5 dakikalık bir deney: \"LLM'ler ve Gerçek\"! Herhangi bir sohbet botu seç ve kişisel olarak doğrulayabileceğin az bilinen bir şey sor — küçük bir kasaba veya yerel bir etkinlik gibi! Sonra kaynak iste ve o kaynakların gerçekten var olup olmadığını kontrol et! Son olarak birebir aynı soruyu iki kez sor ve karşılaştır: cevaplar aynı mı? Bir sohbet botunun nerede tamamen kendinden emin göründüğünü ama tamamen yanlış çıktığını görmek ASLA unutmayacağın bir derstir!"
      },
      {
        en: "And don't forget the four core \"Check Your Understanding\" questions! One: in ML, where do rules come from? Learned from data! Two: 99% on training data and 60% on new data? Overfitting! Three: what is a token in an LLM? A chunk of text turned into a number — the model's basic unit! Four: a hiring model favors one group — most likely cause? Biased training data — garbage in, garbage out! Nail those four and you are golden!",
        tr: "Ve dört temel \"Anladığını Kontrol Et\" sorusunu unutma! Bir: ML'de kurallar nereden gelir? Veriden öğrenilir! İki: Eğitim verisinde %99, yeni veride %60? Aşırı öğrenme (Overfitting)! Üç: LLM'de token nedir? Sayıya dönüştürülmüş bir metin parçası — modelin temel birimi! Dört: Bir işe alım modeli bir grubu kayırıyor — en olası sebep? Önyargılı eğitim verisi — çöp girerse çöp çıkar! Bu dördünü kaptın mı tamamdır!"
      },
      {
        en: "If you want to explore more after class, check out the recommended resources: Brookshear Chapter 11 on Artificial Intelligence, 3Blue1Brown's visual Neural Networks series, the free Elements of AI course from the University of Helsinki, Google Teachable Machine and TensorFlow Playground in the browser, and fast.ai later on! And get excited for next week — Week 12 is Software Engineering: the development life cycle, Agile and Scrum, testing, CI/CD, and AI-assisted coding! High five! You crushed Week 11!",
        tr: "Dersten sonra daha fazlasını keşfetmek istersen önerilen kaynaklara göz at: Brookshear 11. Bölüm (Yapay Zekâ), 3Blue1Brown'ın görsel Sinir Ağları serisi, Helsinki Üniversitesinin ücretsiz Elements of AI kursu, tarayıcıda Google Teachable Machine ve TensorFlow Playground ve ilerisi için fast.ai! Ve gelecek hafta için heyecanlan — 12. Hafta Yazılım Mühendisliği: geliştirme yaşam döngüsü, Agile ve Scrum, test etme, CI/CD ve yapay zekâ destekli kodlama! Çak bir beşlik! 11. Haftayı harika bitirdin!"
      }
    ],
    vocab: [
      {
        phrase: "garbage in, garbage out",
        simpleEn: "if you train a system on bad or biased data, you get bad or biased results",
        examples: [
          "The hiring tool failed because of garbage in, garbage out: its past data was unfair.",
          "Even the smartest algorithm obeys garbage in, garbage out when fed poor data."
        ],
        tr: "çöp girerse çöp çıkar"
      },
      {
        phrase: "faithfully copies the world",
        simpleEn: "learns and repeats both the good and unfair patterns present in its data",
        examples: [
          "An AI is not secretly prejudiced; it faithfully copies the world it was shown in the dataset.",
          "When society has unfair records, a model trained on them faithfully copies the world."
        ],
        tr: "dünyayı sadakatle kopyalar"
      },
      {
        phrase: "balanced, representative data",
        simpleEn: "training examples that fairly include every group who will be affected",
        examples: [
          "Face recognition systems need balanced, representative data so accuracy is fair for everyone.",
          "One key way to fight bias is to collect balanced, representative data from the start."
        ],
        tr: "dengeli, temsil edici veri"
      },
      {
        phrase: "human in the loop",
        simpleEn: "keeping a real person involved to review and approve important AI decisions",
        examples: [
          "For hiring or medical decisions, engineers should always keep a human in the loop.",
          "Having a human in the loop helps catch unfair or dangerous mistakes before harm happens."
        ],
        tr: "döngünün içinde insan (insan denetimi)"
      },
      {
        phrase: "engineering requirement",
        simpleEn: "a mandatory quality goal that engineers must design, test, and verify",
        examples: [
          "Fairness is not an extra bonus — it is an engineering requirement, just like speed or security.",
          "Treat bias testing as a core engineering requirement before launching any product."
        ],
        tr: "mühendislik gereksinimi"
      },
      {
        phrase: "boilerplate code",
        simpleEn: "standard, repetitive setup code that appears in almost every software project",
        examples: [
          "AI coding assistants are great at generating boilerplate code so engineers can focus on design.",
          "Let the tool draft your boilerplate code, but always review every line yourself."
        ],
        tr: "kalıp / tekrarlanan kod"
      },
      {
        phrase: "fundamentals matter more",
        simpleEn: "core skills like reading code and thinking clearly become even more valuable with AI",
        examples: [
          "Because you must verify AI-generated programs, fundamentals matter more today, not less.",
          "Strong CS students realize fundamentals matter more whenever automated tools get faster."
        ],
        tr: "temeller daha çok önem taşır"
      },
      {
        phrase: "change the lighting",
        simpleEn: "make the room brighter or darker to test whether a vision model breaks",
        examples: [
          "In Google Teachable Machine, try to break your model when you change the lighting or background.",
          "If your classifier fails right after you change the lighting, your training samples lacked variety."
        ],
        tr: "ışığı / aydınlatmayı değiştirmek"
      },
      {
        phrase: "causes harm",
        simpleEn: "hurts someone unfairly, dangerously, or financially in the real world",
        examples: [
          "Accountability asks a tough question: when an AI system causes harm, who is responsible?",
          "Engineers test carefully before release to reduce the risk that software causes harm."
        ],
        tr: "zarara yol açar"
      }
    ],
    miniStory: {
      intro: "Last Mini-Story of Week 11! It's about Ozan and a tricky classroom webcam model! Jump in and answer out loud!",
      introTr: "11. Haftanın son Mini-Hikâyesi! Ozan ve hınzır bir sınıf web kamerası modeli hakkında! Katıl ve yüksek sesle cevapla!",
      beats: [
        {
          type: "statement",
          en: "Ozan built a pen-versus-phone classifier in Google Teachable Machine using thirty webcam samples of each.",
          tr: "Ozan, Google Teachable Machine'de her birinden otuzar web kamerası örneği kullanarak bir kaleme-karşı-telefon sınıflandırıcısı yaptı."
        },
        {
          type: "qa",
          q: "Did Ozan record thirty samples of each class or three thousand samples?",
          qTr: "Ozan her sınıf için otuz örnek mi kaydetti, yoksa üç bin örnek mi?",
          a: "He recorded about thirty webcam samples of each!",
          aTr: "Her birinden yaklaşık otuz web kamerası örneği kaydetti!"
        },
        {
          type: "statement",
          en: "He clicked Train and held up his pen under the bright desk lamp — 98% pen! Ozan cheered!",
          tr: "Eğit'e tıkladı ve kalemini parlak masa lambasının altında tuttu — %98 kalem! Ozan sevinçle bağırdı!"
        },
        {
          type: "qa",
          q: "Did the model work well under the bright desk lamp?",
          qTr: "Model parlak masa lambasının altında iyi çalıştı mı?",
          a: "Yes! It predicted 98% pen!",
          aTr: "Evet! %98 kalem tahmin etti!"
        },
        {
          type: "statement",
          en: "Then his classmate turned off the lamp to break the model — suddenly Ozan's pen became a \"phone\"!",
          tr: "Sonra sınıf arkadaşı modeli bozmak için lambayı kapattı — aniden Ozan'ın kalemi bir \"telefon\" oldu!"
        },
        {
          type: "qa",
          q: "What happened when the lighting changed?",
          qTr: "Işık değiştiğinde ne oldu?",
          a: "The model broke and called Ozan's pen a phone!",
          aTr: "Model bozuldu ve Ozan'ın kalemine telefon dedi!"
        },
        {
          type: "statement",
          en: "Ozan laughed: \"Whoa! Just like garbage in, garbage out — all my training photos had the exact same lighting!\"",
          tr: "Ozan güldü: \"Vay be! Tıpkı çöp girerse çöp çıkar gibi — tüm eğitim fotoğraflarım birebir aynı ışıktaydı!\""
        },
        {
          type: "qa",
          q: "What phrase describes getting bad results from unbalanced or biased data?",
          qTr: "Dengesiz veya önyargılı veriden kötü sonuç almayı hangi ifade tanımlar?",
          a: "Garbage in, garbage out!",
          aTr: "Çöp girerse çöp çıkar (Garbage in, garbage out)!"
        },
        {
          type: "statement",
          en: "That reminded Ozan of two famous 2018 cases: a hiring tool that penalized résumés mentioning women, and the Gender Shades study!",
          tr: "Bu, Ozan'a 2018'deki iki ünlü vakayı hatırlattı: kadınlardan bahseden özgeçmişleri cezalandıran işe alım aracı ve Gender Shades çalışması!"
        },
        {
          type: "qa",
          q: "Which group experienced far more errors in the 2018 Gender Shades face recognition study?",
          qTr: "2018 Gender Shades yüz tanıma çalışmasında hangi grup çok daha fazla hata yaşadı?",
          a: "Darker-skinned women, because the training data was unbalanced!",
          aTr: "Koyu tenli kadınlar, çünkü eğitim verisi dengesizdi!"
        },
        {
          type: "statement",
          en: "Ozan realized fairness is an engineering requirement just like speed or security — so you must test separately for each group!",
          tr: "Ozan adaletin tıpkı hız veya güvenlik gibi bir mühendislik gereksinimi olduğunu fark etti — bu yüzden her grup için ayrı ayrı test etmelisin!"
        },
        {
          type: "qa",
          q: "Who should stay in the loop for important AI decisions like hiring?",
          qTr: "İşe alım gibi önemli yapay zekâ kararlarında döngünün içinde kim kalmalıdır?",
          a: "A human should always stay in the loop!",
          aTr: "Döngünün içinde her zaman bir insan kalmalıdır!"
        },
        {
          type: "statement",
          en: "After class, someone asked Ozan: \"Will AI replace us engineers?\" Ozan shook his head with a big confident smile.",
          tr: "Dersten sonra biri Ozan'a sordu: \"Yapay zekâ biz mühendislerin yerini alacak mı?\" Ozan kendinden emin büyük bir gülümsemeyle başını iki yana salladı."
        },
        {
          type: "qa",
          q: "Why do engineering fundamentals still matter even when AI writes boilerplate code?",
          qTr: "Yapay zekâ kalıp kod yazsa bile mühendislik temelleri neden hâlâ önemlidir?",
          a: "Because if you cannot read and check code, you cannot check an AI's code either!",
          aTr: "Çünkü kodu okuyup kontrol edemiyorsan, yapay zekânın kodunu da kontrol edemezsin!"
        },
        {
          type: "statement",
          en: "Ozan saved his project, committed to testing fairly and keeping humans accountable, and walked out ready for Week 12!",
          tr: "Ozan projesini kaydetti, adil test yapmaya ve insanları sorumlu tutmaya söz verdi ve 12. Haftaya hazır olarak dışarı çıktı!"
        }
      ]
    },
    pov: {
      intro: "Finish Week 11 strong by hearing the bias, profession, and society story in Past, Present, and Future!",
      introTr: "Önyargı, meslek ve toplum hikâyesini Geçmiş, Şimdiki ve Gelecek zamanda dinleyerek 11. Haftayı güçlü bir şekilde bitir!",
      tenses: {
        past: {
          label: "Past Tense",
          trLabel: "Geçmiş Zaman",
          segments: [
            {
              en: "In 2018, news reports [[revealed]] that an experimental hiring tool [[penalized]] résumés mentioning women.",
              tr: "2018'de haberler deneysel bir işe alım aracının kadınlardan bahseden özgeçmişleri cezalandırdığını ortaya çıkardı."
            },
            {
              en: "The company [[trained]] that tool on past hiring decisions, so it [[copied]] unfair historical patterns and they [[abandoned]] it.",
              tr: "Şirket o aracı geçmiş işe alım kararlarıyla eğitti, bu yüzden adaletsiz tarihî örüntüleri kopyaladı ve projeyi terk ettiler."
            },
            {
              en: "That same year, the Gender Shades study [[found]] far higher error rates on darker-skinned women in face recognition.",
              tr: "Aynı yıl Gender Shades çalışması yüz tanımada koyu tenli kadınlarda çok daha yüksek hata oranları buldu."
            },
            {
              en: "Unbalanced training data [[caused]] those gaps because the models simply [[mirrored]] what they saw.",
              tr: "Dengesiz eğitim verisi bu uçurumlara yol açtı çünkü modeller sadece gördüklerini yansıttı."
            },
            {
              en: "In class, we [[built]] a small webcam classifier and [[broke]] it simply by changing the lighting.",
              tr: "Derste küçük bir web kamerası sınıflandırıcısı kurduk ve sadece ışığı değiştirerek onu bozduk."
            },
            {
              en: "We also [[tested]] a chatbot on an obscure fact and [[discovered]] how confidently it could sound wrong.",
              tr: "Ayrıca az bilinen bir olgu üzerinde bir sohbet botunu test ettik ve ne kadar kendinden emin biçimde yanlış olabileceğini keşfettik."
            }
          ]
        },
        present: {
          label: "Present Tense",
          trLabel: "Geniş / Şimdiki Zaman",
          segments: [
            {
              en: "AI models never [[become]] \"prejudiced\" on their own; they faithfully [[copy]] patterns inside their training data.",
              tr: "Yapay zekâ modelleri kendi kendine asla \"önyargılı\" olmaz; eğitim verilerindeki örüntüleri sadakatle kopyalarlar."
            },
            {
              en: "Good engineers [[collect]] balanced, representative data and [[test]] accuracy separately for every group.",
              tr: "İyi mühendisler dengeli, temsil edici veri toplar ve doğruluğu her grup için ayrı ayrı test eder."
            },
            {
              en: "Teams [[keep]] a human in the loop for high-stakes choices and [[document]] their decisions transparently.",
              tr: "Ekipler yüksek riskli seçimlerde döngünün içinde bir insan tutar ve kararlarını şeffafça belgeler."
            },
            {
              en: "Today, AI tools [[draft]] boilerplate code, [[explain]] errors, and [[suggest]] syntax examples quickly.",
              tr: "Bugün yapay zekâ araçları kalıp kod yazar, hataları açıklar ve hızla sözdizimi örnekleri önerir."
            },
            {
              en: "Yet engineers still [[define]] the right problem, [[design]] system architecture, and [[verify]] correctness and safety.",
              tr: "Yine de mühendisler hâlâ doğru problemi tanımlar, sistem mimarisini tasarlar ve doğruluk ile güvenliği doğrular."
            },
            {
              en: "Across society, debates [[continue]] over privacy, deepfakes, jobs, energy use, copyright, and accountability.",
              tr: "Toplum genelinde gizlilik, deepfake'ler, işler, enerji kullanımı, telif hakkı ve hesap verebilirlik üzerine tartışmalar sürüyor."
            }
          ]
        },
        future: {
          label: "Future Tense",
          trLabel: "Gelecek Zaman",
          segments: [
            {
              en: "Next week in Week 12, we [[will study]] Software Engineering, including Agile, Scrum, testing, and CI/CD.",
              tr: "Önümüzdeki hafta 12. Haftada Agile, Scrum, test etme ve CI/CD dâhil Yazılım Mühendisliğini çalışacağız."
            },
            {
              en: "Later in Week 15, we [[will return]] to ethics, law, and society to examine AI accountability more deeply.",
              tr: "İleride 15. Haftada yapay zekâ hesap verebilirliğini daha derinlemesine incelemek için etik, hukuk ve topluma geri döneceğiz."
            },
            {
              en: "In your engineering career, you [[will treat]] fairness as a core requirement just like speed and security.",
              tr: "Mühendislik kariyerinde adaleti tıpkı hız ve güvenlik gibi temel bir gereksinim olarak göreceksin."
            },
            {
              en: "You [[will use]] AI assistants to speed up routine work, while you [[will keep]] verifying every critical line.",
              tr: "Rutin işleri hızlandırmak için yapay zekâ asistanlarını kullanacaksın, bu sırada her kritik satırı doğrulamaya devam edeceksin."
            },
            {
              en: "Because you [[will master]] the fundamentals, AI tools [[will make]] you stronger instead of redundant.",
              tr: "Temellerde ustalaşacağın için, yapay zekâ araçları seni gereksiz değil daha güçlü kılacak."
            },
            {
              en: "And when you design future systems, you [[will test]] fairly, [[protect]] privacy, and [[stay]] accountable for real people.",
              tr: "Ve gelecekteki sistemleri tasarlarken adilce test edecek, gizliliği koruyacak ve gerçek insanlar için hesap verebilir kalacaksın."
            }
          ]
        }
      }
    },
    quickCheck: [
      {
        q: "A hiring model consistently favors one group of applicants. What is the most likely cause, and give one real 2018 example.",
        qTr: "Bir işe alım modeli tutarlı olarak bir başvuru grubunu kayırıyor. En olası sebep nedir ve 2018'den gerçek bir örnek ver.",
        a: "Biased or unbalanced training data — garbage in, garbage out. For example, in 2018 an experimental recruiting tool trained on past hiring decisions learned to penalize résumés mentioning women (and was abandoned). Similarly, the 2018 Gender Shades study showed higher face-recognition errors on darker-skinned women due to unbalanced data.",
        aTr: "Önyargılı veya dengesiz eğitim verisi — çöp girerse çöp çıkar. Örneğin 2018'de geçmiş işe alım kararlarıyla eğitilen deneysel bir işe alım aracı, kadınlardan bahseden özgeçmişleri cezalandırmayı öğrendi (ve terk edildi). Benzer şekilde 2018 Gender Shades çalışması, dengesiz veri yüzünden koyu tenli kadınlarda daha yüksek yüz tanıma hataları gösterdi."
      },
      {
        q: "Name four things engineers can do to reduce bias and build fairer AI systems.",
        qTr: "Mühendislerin önyargıyı azaltmak ve daha adil yapay zekâ sistemleri kurmak için yapabileceği dört şeyi say.",
        a: "1) Collect balanced, representative data, 2) test the model separately for each group, 3) keep a human in the loop for important decisions, and 4) document choices and be transparent. Fairness is an engineering requirement like speed or security.",
        aTr: "1) Dengeli ve temsil edici veri toplamak, 2) modeli her grup için ayrı ayrı test etmek, 3) önemli kararlarda döngünün içinde bir insan tutmak ve 4) seçimleri belgeleyip şeffaf olmak. Adalet, hız veya güvenlik gibi bir mühendislik gereksinimidir."
      },
      {
        q: "List three tasks AI helps engineers with and three tasks where engineers remain essential.",
        qTr: "Yapay zekânın mühendislere yardım ettiği üç görevi ve mühendislerin vazgeçilmez kaldığı üç görevi sırala.",
        a: "AI helps with boilerplate code, finding syntax/examples, explaining errors, and drafting documentation/tests. Engineers remain essential for defining the right problem, design and architecture decisions, verifying correctness and safety, and responsibility and ethics.",
        aTr: "Yapay zekâ kalıp kod, sözdizimi/örnek bulma, hata açıklama ve dokümantasyon/test taslağı oluşturmada yardım eder. Mühendisler doğru problemi tanımlama, tasarım ve mimari kararları, doğruluk ve güvenliği doğrulama ve sorumluluk ile etik konularında vazgeçilmez kalır."
      }
    ]
  }
];
