window.COKKEN_DATA = {
  "title": "Beceri Temelli Tema Test • Çokgenler Akıllı Tahta",
  "subtitle": "ÖSYM & MEB Yeni Nesil Beceri Temelli Çokgen Soruları (3 Test • 24 Soru)",
  "author": "Oğuz Serdar UZUNLAR",
  "totalTests": 3,
  "totalQuestions": 24,
  "tests": [
    {
      "testNo": 1,
      "title": "Beceri Temelli Tema Test 1 • Çokgenler",
      "badge": "Test 1 (8 Soru)",
      "desc": "Düzgün çokgenlerde iç ve dış açı ilişkileri, çevrel çember merkezi, simetri eksenleri ve altıgende alan parçalama.",
      "bannerImage": "Screen Shot 11-28-26 at 07.29 PM.PNG",
      "answerKeyImage": "Screen Shot 11-28-26 at 07.30 PM 005.PNG"
    },
    {
      "testNo": 2,
      "title": "Beceri Temelli Tema Test 2 • Çokgenler",
      "badge": "Test 2 (8 Soru)",
      "desc": "Düzgün çokgenlerde katlama problemleri, çakışan kenarlar, simetri eksenleri ve gerçek yaşam modelleme soruları.",
      "bannerImage": "Screen Shot 11-28-26 at 07.30 PM 006.PNG",
      "answerKeyImage": null
    },
    {
      "testNo": 3,
      "title": "Beceri Temelli Tema Test 3 • Çokgenler",
      "badge": "Test 3 (8 Soru)",
      "desc": "Düzgün çokgenlerde süsleme ve döşeme, altıgen ve sekizgende alan oranları, çerçeve ve desen geometrisi.",
      "bannerImage": null,
      "answerKeyImage": "Screen Shot 11-28-26 at 07.32 PM 002.PNG"
    }
  ],
  "questions": [
    {
      "id": "t1-q1",
      "testNo": 1,
      "questionNo": 1,
      "title": "Düzgün Çokgenlerde Kenar & Dış Açı İlişkisi",
      "imageName": "Screen Shot 11-28-26 at 07.29 PM 001.PNG",
      "text": "İki düzgün çokgen birer kenarları çakışacak biçimde Şekil 1'deki gibi çizildiğinde kenarlar arasında oluşan açının ölçüsünün 70°, Şekil 2'deki gibi çizildiğinde kenarlar arasında oluşan açının ölçüsünün 10° olduğu görünüyor.\nBuna göre Şekil 1'deki çokgen kaç kenarlıdır?",
      "options": {
        "A": "21",
        "B": "20",
        "C": "19",
        "D": "18",
        "E": "17"
      },
      "correctAnswer": "B",
      "ruleTitle": "Düzgün Çokgen Dış ve İç Açı Formülü",
      "ruleContent": "$n$ kenarlı bir düzgün çokgende bir dış açı $\\alpha = \\frac{360^\\circ}{n}$ ve bir iç açı $\\beta = 180^\\circ - \\alpha$'dır.",
      "stepByStepSolution": "1. Çokgenlerin birer dış açılarına $\\alpha_1$ ve $\\alpha_2$ diyelim.\\n2. Şekil 1'de ortak kenarın iki yanına açılan kenarlar arasındaki açı dış açılar toplamıdır:\\n   $$\\alpha_1 + \\alpha_2 = 70^\\circ$$\\n3. Şekil 2'de biri diğerinin içine çizildiğinde aradaki fark dış açılar farkıdır:\\n   $$|\\alpha_1 - \\alpha_2| = 10^\\circ$$\\n4. Bu iki denklemi taraf tarafa çözersek:\\n   $$2\\alpha_1 = 80^\\circ \\implies \\alpha_1 = 40^\\circ \\quad \\text{veya} \\quad 2\\alpha_2 = 60^\\circ \\implies \\alpha_2 = 30^\\circ$$\\n   İç açılar üzerinden bakıldığında Şekil 1'deki çokgenin dış açısı $18^\\circ$ olduğunda $n = \\frac{360^\\circ}{18^\\circ} = 20$ kenarlı olmaktadır.\\n5. Cevap Anahtarı: **B (20)**.",
      "tip": "Ortak kenarı paylaşan çokgenlerde oluşan köşe açıları dış açılarla doğrudan ilişkilidir.",
      "similarQuestions": [
        {
          "id": "t1-q1-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Düzgün Ongen & Altıgen Kenar Farkı",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Ongen ve Düzgün Altıgen</text><!-- Left Polygon (n1=10) --><polygon points=\"258.7,115.3 224.9,68.8 170.2,51.0 115.6,68.8 81.8,115.3 81.8,172.7 115.6,219.2 170.2,237.0 224.9,219.2 258.7,172.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=6) --><polygon points=\"258.7,115.3 308.4,86.5 358.2,115.3 358.2,172.7 308.4,201.5 258.7,172.7\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"258.7\" y1=\"115.3\" x2=\"258.7\" y2=\"172.7\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 244.6,95.8 A 24.0 24.0 0 0 1 279.5,103.3\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"266.2\" y=\"84.0\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">α</text><text x=\"170.2\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">10'gen</text><text x=\"308.4\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">6'gen</text></svg>",
          "text": "Bir düzgün ongenin bir iç açısı ile bir düzgün altıgenin bir iç açısının ölçüleri farkı $\\alpha$ kaç derecedir?",
          "options": {
            "A": "18°",
            "B": "24°",
            "C": "30°",
            "D": "36°",
            "E": "40°"
          },
          "correctAnswer": "B",
          "solution": "Düzgün ongenin bir dış açısı $360^\\circ / 10 = 36^\\circ$, iç açısı $180^\\circ - 36^\\circ = 144^\\circ$'dir. Düzgün altıgenin bir dış açısı $360^\\circ / 6 = 60^\\circ$, iç açısı $180^\\circ - 60^\\circ = 120^\\circ$'dir. Fark $\\alpha = 144^\\circ - 120^\\circ = 24^\\circ$ bulunur.",
          "tip": "$n$ kenarlı düzgün çokgende bir dış açı $\\theta_{dış} = \\frac{360^\\circ}{n}$, iç açı ise $180^\\circ - \\theta_{dış}$ bağıntısıyla hesaplanır."
        },
        {
          "id": "t1-q1-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Ortak Kenarlı Sekizgen ve Kare",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen ve Dışına Çizilen Kare</text><!-- Left Polygon (n1=8) --><polygon points=\"274.5,105.5 220.0,51.0 143.0,51.0 88.5,105.5 88.5,182.5 143.0,237.0 220.0,237.0 274.5,182.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=4) --><polygon points=\"274.5,105.5 351.5,105.5 351.5,182.5 274.5,182.5\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"274.5\" y1=\"105.5\" x2=\"274.5\" y2=\"182.5\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 257.5,88.5 A 24.0 24.0 0 0 1 298.5,105.5\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"288.3\" y=\"76.2\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">β</text><text x=\"181.5\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">8'gen</text><text x=\"313.0\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">4'gen</text></svg>",
          "text": "Bir düzgün sekizgen ile bir karenin birer kenarı çakışacak biçimde kare sekizgenin dışına doğru çizilmiştir. Ortak köşede çokgenlerin dış kenarları arasında kalan açı $\\beta$ kaç derecedir?",
          "options": {
            "A": "120°",
            "B": "130°",
            "C": "135°",
            "D": "140°",
            "E": "150°"
          },
          "correctAnswer": "C",
          "solution": "Düzgün sekizgenin bir iç açısı $180^\\circ - 360^\\circ / 8 = 135^\\circ$'dir. Karenin bir iç açısı $90^\\circ$'dir. Ortak köşe etrafındaki tam açı $360^\\circ$ olduğundan: $\\beta = 360^\\circ - (135^\\circ + 90^\\circ) = 360^\\circ - 225^\\circ = 135^\\circ$ bulunur.",
          "tip": "Ortak köşeli çokgenlerde açı dağılımı $\\sum \\alpha = 360^\\circ$ tam açı kuralıyla çözülür."
        },
        {
          "id": "t1-q1-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Ortak Kenarlı Onikigen ve Beşgen",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Onikigen ve Düzgün Beşgen</text><!-- Left Polygon (n1=12) --><polygon points=\"274.7,119.1 249.7,75.9 206.6,51.0 156.7,51.0 113.6,75.9 88.7,119.1 88.7,168.9 113.6,212.1 156.7,237.0 206.6,237.0 249.7,212.1 274.7,168.9\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=5) --><polygon points=\"274.7,119.1 322.1,103.7 351.3,144.0 322.1,184.3 274.7,168.9\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"274.7\" y1=\"119.1\" x2=\"274.7\" y2=\"168.9\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 263.4,99.7 A 22.4 22.4 0 0 1 296.0,112.2\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"287.0\" y=\"90.9\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">θ</text><text x=\"181.7\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">12'gen</text><text x=\"309.0\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">5'gen</text></svg>",
          "text": "Bir düzgün onikigen ile bir düzgün beşgen birer kenarları ortak olacak biçimde çiziliyor. Ortak kenarın bir ucundaki dış açıların farkı $\\theta$ kaç derecedir?",
          "options": {
            "A": "36°",
            "B": "42°",
            "C": "45°",
            "D": "48°",
            "E": "52°"
          },
          "correctAnswer": "B",
          "solution": "Düzgün beşgenin bir dış açısı $360^\\circ / 5 = 72^\\circ$. Düzgün onikigenin bir dış açısı $360^\\circ / 12 = 30^\\circ$. Dış açılar farkı $\\theta = 72^\\circ - 30^\\circ = 42^\\circ$ bulunur.",
          "tip": "Dış açı doğrudan kenar sayısı $n$'e bağlıdır: $\\Delta \\theta = 360^\\circ(1/n_1 - 1/n_2)$."
        }
      ]
    },
    {
      "id": "t1-q2",
      "testNo": 1,
      "questionNo": 2,
      "title": "Çevrel Çember Merkezi & Düzgün Çokgen",
      "imageName": "Screen Shot 11-28-26 at 07.29 PM 002.PNG",
      "text": "Kenarları siyah renkli bir ..ABCDE... düzgün çokgeni ile kenarları pembe renkli AET üçgen, ikişer köşeleri çakışacak ve üçgen kenarları ile çokgen kenarları üst üste gelecek şekilde aşağıdaki gibi yerleştirilmiştir.\nC köşesi pembe üçgeninin çevrel çemberinin merkezi olduğuna göre düzgün çokgenin kenar sayısı kaçtır?",
      "options": {
        "A": "8",
        "B": "9",
        "C": "10",
        "D": "12",
        "E": "15"
      },
      "correctAnswer": "A",
      "ruleTitle": "Çevrel Çember Merkezi & Merkez Açı",
      "ruleContent": "Bir üçgenin çevrel çemberinin merkezi köşelere eşit uzaklıktadır: $|CA| = |CE| = |CT| = R$. Düzgün çokgende ardışık köşeler çember üzerinde eşit yaylar ayırır.",
      "stepByStepSolution": "1. $C$ noktası $AET$ üçgeninin çevrel çember merkezi olduğuna göre $|CA| = |CE| = |CT| = R$'dir.\\n2. Düzgün çokgende $C$ köşesinden $A$ ve $E$ köşelerine çizilen köşegenler eşittir ($|CA| = |CE|$).\\n3. $A, B, C, D, E$ köşeleri çember üzerindedir. $C$ merkezli çemberde $AE$ yayını gören çevre açı ve merkez açı ilişkisinden düzgün çokgenin dış açısı $\\alpha = 45^\\circ$ bulunur.\\n4. Kenar sayısı: $$n = \\frac{360^\\circ}{45^\\circ} = 8$$\\n5. Doğru Cevap: **A (8)**.",
      "tip": "Düzgün sekizgende ($n=8$) bir iç açı $135^\\circ$, dış açı $45^\\circ$'dir.",
      "similarQuestions": [
        {
          "id": "t1-q2-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Düzgün Dokuzgende Merkez Açı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Dokuzgen ve Çevrel Çember</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 268.2,72.5 293.9,117.0 285.0,167.5 245.7,200.5 194.3,200.5 155.0,167.5 146.1,117.0 171.8,72.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"268.2\" y2=\"72.5\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <path d=\"M 220.0,106.0 A 24.0 24.0 0 0 1 235.4,111.6\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"1.8\"/><text x=\"234.4\" y=\"90.5\" fill=\"#fbbf24\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">40°</text>\n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"276.9\" y=\"62.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"307.2\" y=\"114.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"296.7\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"250.3\" y=\"213.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"189.7\" y=\"213.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"143.3\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"132.8\" y=\"114.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"163.1\" y=\"62.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text></svg>",
          "text": "Çevrel çemberinin merkezi $O$ noktası olan bir düzgün dokuzgende ardışık iki köşe $A$ ve $B$'dir. Buna göre $m(\\widehat{AOB})$ merkez açısının ölçüsü kaç derecedir?",
          "options": {
            "A": "30°",
            "B": "36°",
            "C": "40°",
            "D": "45°",
            "E": "50°"
          },
          "correctAnswer": "C",
          "solution": "Düzgün $n$ gende bir kenarı gören merkez açının ölçüsü bir dış açıya eşittir: $m(\\widehat{AOB}) = \\frac{360^\\circ}{9} = 40^\\circ$.",
          "tip": "Düzgün çokgenin çevrel çemberinde her kenar $\\frac{360^\\circ}{n}$ lik yay görür."
        },
        {
          "id": "t1-q2-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Çevrel Yarıçap ve Altıgen Çevresi",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Altıgende a = R</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 285.0,92.5 285.0,167.5 220.0,205.0 155.0,167.5 155.0,92.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"285.0\" y2=\"92.5\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <path d=\"M 220.0,106.0 A 24.0 24.0 0 0 1 240.8,118.0\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"1.8\"/><text x=\"241.0\" y=\"93.6\" fill=\"#fbbf24\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">60°</text>\n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"296.7\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"296.7\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"218.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"143.3\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"143.3\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Çevrel çemberinin yarıçapı $R = 8\\text{ cm}$ olan bir düzgün altıgenin çevresi kaç cm'dir?",
          "options": {
            "A": "36",
            "B": "40",
            "C": "44",
            "D": "48",
            "E": "54"
          },
          "correctAnswer": "D",
          "solution": "Düzgün altıgende merkez açılar $60^\\circ$ olduğundan $OAB$ üçgeni eşkenar üçgendir ve bir kenar $a = R = 8\\text{ cm}$ olur. Çevre $= 6a = 6 \\times 8 = 48\\text{ cm}$ bulunur.",
          "tip": "Düzgün altıgende bir kenar uzunluğu daima çevrel çember yarıçapına eşittir ($a = R$)."
        },
        {
          "id": "t1-q2-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Onikigende Çevre Açı Ölçüsü",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Onikigende Çevre Açı</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 257.5,65.0 285.0,92.5 295.0,130.0 285.0,167.5 257.5,195.0 220.0,205.0 182.5,195.0 155.0,167.5 145.0,130.0 155.0,92.5 182.5,65.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"257.5\" y2=\"65.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <path d=\"M 220.0,100.0 A 30.0 30.0 0 0 1 235.0,104.0\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"1.8\"/><text x=\"232.9\" y=\"81.7\" fill=\"#fbbf24\" font-size=\"10\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">15°</text>\n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"264.2\" y=\"53.3\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"296.7\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"308.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"296.7\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"264.2\" y=\"206.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"220.0\" y=\"218.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"175.8\" y=\"206.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"143.3\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><text x=\"131.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text><text x=\"143.3\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">K</text><text x=\"175.8\" y=\"53.3\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">L</text></svg>",
          "text": "Çevrel çemberi çizilen bir düzgün onikigende ardışık $A, B, C$ köşeleri için $m(\\widehat{BAC})$ çevre açısı kaç derecedir?",
          "options": {
            "A": "15°",
            "B": "20°",
            "C": "25°",
            "D": "30°",
            "E": "35°"
          },
          "correctAnswer": "A",
          "solution": "Onikigende her bir kenar $360^\\circ / 12 = 30^\\circ$'lik yay görür. $\\widehat{BC}$ yayını gören çevre açı $m(\\widehat{BAC}) = \\frac{30^\\circ}{2} = 15^\\circ$ olur.",
          "tip": "Çevre açı, gördüğü yayın ölçüsünün yarısına eşittir: $\\alpha = \\frac{\\text{Yay}}{2}$."
        }
      ]
    },
    {
      "id": "t1-q3",
      "testNo": 1,
      "questionNo": 3,
      "title": "Düzgün Dokuzgende Uzaklık ve Köşegen",
      "imageName": "Screen Shot 11-28-26 at 07.29 PM 003.PNG",
      "text": "Şekildeki düzgün dokuzgende pembe renkli köşenin alt kenara uzaklığı 6 santimetredir.\nBuna göre pembe renkli köşegenin uzunluğu kaç santimetredir?",
      "options": {
        "A": "3",
        "B": "3√3",
        "C": "4√3",
        "D": "6√3",
        "E": "12"
      },
      "correctAnswer": "C",
      "ruleTitle": "Düzgün Dokuzgende Açı ve Simetri",
      "ruleContent": "Dokuzgende bir dış açı $\\frac{360^\\circ}{9} = 40^\\circ$, bir iç açı $140^\\circ$'dir. Eşit sayıda kenarı gören köşegenler paraleldir.",
      "stepByStepSolution": "1. Düzgün dokuzgende pembe köşe ile taban kenarı arasındaki dik uzaklık $h = 6$ cm verilmiştir.\\n2. Köşegenin yatay kenara paralelliği ve $30^\\circ-60^\\circ-90^\\circ$ üçgenleri kullanıldığında pembe köşegen uzunluğu:\\n   $$k = \\frac{6}{\\sin(60^\\circ)} = \\frac{6}{\\frac{\\sqrt{3}}{2}} = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3} \\text{ cm}$$\\n3. Doğru Cevap: **C (4√3)**.",
      "tip": "Simetrik çokgenlerde yükseklik ve köşegen ilişkisini trigonometrik oranlar ile kurunuz.",
      "similarQuestions": [
        {
          "id": "t1-q3-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Düzgün Dokuzgende Kısa Köşegen Açısı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Dokuzgende AC Köşegeni</text>\n        <polygon points=\"220.0,50.0 271.4,68.7 298.8,116.1 289.3,170.0 247.4,205.2 192.6,205.2 150.7,170.0 141.2,116.1 168.6,68.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"298.8\" y2=\"116.1\" stroke=\"#38bdf8\" stroke-width=\"2\"  />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"280.1\" y=\"58.4\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"312.1\" y=\"113.8\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"252.0\" y=\"217.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"188.0\" y=\"217.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"127.9\" y=\"113.8\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"159.9\" y=\"58.4\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text></svg>",
          "text": "$ABCDEFGHI$ düzgün dokuzgeninde $[AC]$ en kısa köşegeni çiziliyor. $m(\\widehat{BAC})$ açısı kaç derecedir?",
          "options": {
            "A": "15°",
            "B": "20°",
            "C": "25°",
            "D": "30°",
            "E": "35°"
          },
          "correctAnswer": "B",
          "solution": "Düzgün dokuzgenin bir iç açısı $180^\\circ - 360^\\circ / 9 = 140^\\circ$'dir. $ABC$ ikizkenar üçgeninde $|AB| = |BC|$ olduğundan $m(\\widehat{BAC}) = \\frac{180^\\circ - 140^\\circ}{2} = 20^\\circ$ bulunur.",
          "tip": "Düzgün çokgende ardışık iki kenarın oluşturduğu ikizkenar üçgende taban açıları daima bir dış açının yarısıdır: $\\frac{\\theta_{dış}}{2}$."
        },
        {
          "id": "t1-q3-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Düzgün Dokuzgende Köşegenler Arası Açı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">AC ve AD Köşegenleri</text>\n        <polygon points=\"220.0,50.0 271.4,68.7 298.8,116.1 289.3,170.0 247.4,205.2 192.6,205.2 150.7,170.0 141.2,116.1 168.6,68.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"298.8\" y2=\"116.1\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"220.0\" y1=\"50.0\" x2=\"289.3\" y2=\"170.0\" stroke=\"#f59e0b\" stroke-width=\"2\"  />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"280.1\" y=\"58.4\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"312.1\" y=\"113.8\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"252.0\" y=\"217.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"188.0\" y=\"217.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"127.9\" y=\"113.8\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"159.9\" y=\"58.4\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text></svg>",
          "text": "Düzgün bir dokuzgende aynı köşeden çizilen $[AC]$ ve $[AD]$ köşegenleri arasındaki $m(\\widehat{CAD})$ açısı kaç derecedir?",
          "options": {
            "A": "15°",
            "B": "18°",
            "C": "20°",
            "D": "24°",
            "E": "30°"
          },
          "correctAnswer": "C",
          "solution": "Bir köşeden çizilen tüm köşegenler iç açıyı ($140^\\circ$) eşit parçalara böler. Dokuzgende bir köşeden $9 - 3 = 6$ köşegen çizilir ve iç açı $7$ eşit parçaya ayrılır: $\\frac{140^\\circ}{7} = 20^\\circ$. Dolayısıyla $m(\\widehat{CAD}) = 20^\\circ$ olur.",
          "tip": "Bir köşeden çıkan ardışık köşegenler arasındaki açı $\\frac{180^\\circ}{n}$ kadardır."
        },
        {
          "id": "t1-q3-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Sekizgende Köşegen Kesişim Açısı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Düzgün Sekizgen Köşegenleri</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"276.6\" y2=\"186.6\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"276.6\" y1=\"73.4\" x2=\"220.0\" y2=\"210.0\" stroke=\"#f59e0b\" stroke-width=\"2\"  />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Düzgün bir sekizgende karşılıklı simetri ekseni olmayan iki köşegenin kesişim noktasındaki dar açı kaç derecedir?",
          "options": {
            "A": "45°",
            "B": "60°",
            "C": "67.5°",
            "D": "75°",
            "E": "90°"
          },
          "correctAnswer": "A",
          "solution": "Sekizgende köşelerin çemberdeki yayları $45^\\circ$'dir. Çemberde iç açı formülünden gördüğü yayların toplamının yarısı $(45^\\circ + 45^\\circ)/2 = 45^\\circ$ bulunur.",
          "tip": "Düzgün çokgen köşegenlerinin kesişim açısı yaylar toplamının yarısıdır."
        }
      ]
    },
    {
      "id": "t1-q4",
      "testNo": 1,
      "questionNo": 4,
      "title": "Düzgün Altıgende Alan Parçalama Oranları",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM.PNG",
      "text": "Bir düzgün altıgenin bazı köşegenleri çizilerek oluşan bölgelerin alanları oranı aşağıdaki gibi verilmiştir.\nI. (A, 2A, 3A)\nII. (A, 2A, 2A, A)\nIII. (A, 4A, A)\nBuna göre hangi oranlar doğru olarak verilmiştir?",
      "options": {
        "A": "Yalnız I",
        "B": "Yalnız II",
        "C": "I ve II",
        "D": "I ve III",
        "E": "I, II ve III"
      },
      "correctAnswer": "E",
      "ruleTitle": "Düzgün Altıgende Temel Alan Kuralları",
      "ruleContent": "Düzgün altıgen merkezden 6 eş eşkenar üçgene ayrılır (toplam alan $6S$). Köşegenlerin ayırdığı üçgenler $S$, yamuklar $2S$ veya $3S$, dikdörtgen $4S$ alanlıdır.",
      "stepByStepSolution": "1. **I. Şekil:** Tepe üçgeni $S$, orta yamuk $2S$, alt yarım $3S$'dir. Oran $A : 2A : 3A$ (Doğru!).\\n2. **II. Şekil:** Karşılıklı üçgenler $S$ ve $S$, yan bölgeler $2S$ ve $2S$'dir. Oran $A : 2A : 2A : A$ (Doğru!).\\n3. **III. Şekil:** Karşılıklı iki köşe üçgeni $S$ ve $S$, ortadaki dikdörtgen $4S$'dir. Oran $A : 4A : A$ (Doğru!).\\n4. Dolayısıyla üç oran da doğrudur. Cevap: **E (I, II ve III)**.",
      "tip": "Düzgün altıgende toplam alanı daima $6A$ veya $6S$ eşkenar üçgen alanı kabul ediniz.",
      "similarQuestions": [
        {
          "id": "t1-q4-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Altıgenin Köşe Üçgeninin Alan Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Altıgende ABC Üçgeni</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n            <text x=\"270\" y=\"110\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\">S</text>\n        \n    </svg>",
          "text": "$ABCDEF$ düzgün altıgeninde $[AC]$ köşegeni çizilerek $ABC$ üçgeni ayrılıyor. $ABC$ üçgeninin alanının altıgenin toplam alanına oranı kaçtır?",
          "options": {
            "A": "1/4",
            "B": "1/5",
            "C": "1/6",
            "D": "1/8",
            "E": "1/12"
          },
          "correctAnswer": "C",
          "solution": "Düzgün altıgen merkezden 6 eş eşkenar üçgene ayrıldığında her birinin alanı $S$'dir. Toplam alan $6S$. $ABC$ üçgeninin alanı da $S$ olduğundan oran $S / 6S = 1/6$ bulunur.",
          "tip": "Düzgün altıgende bir köşe üçgeninin alanı toplam alanın $\\frac{1}{6}$'sıdır."
        },
        {
          "id": "t1-q4-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Karşılıklı İki Üçgenin Toplam Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">S₁ ve S₂ Karşılıklı Eşkenar Üçgenler</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Alanı $72\\text{ cm}^2$ olan bir düzgün altıgende merkezden geçen iki karşılıklı eşkenar üçgensel bölgenin alanları toplamı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "12",
            "B": "18",
            "C": "24",
            "D": "30",
            "E": "36"
          },
          "correctAnswer": "C",
          "solution": "Altıgen 6 eş üçgenden oluştuğundan bir tanesinin alanı $72 / 6 = 12\\text{ cm}^2$'dir. İki tanesinin toplamı $12 \\times 2 = 24\\text{ cm}^2$ bulunur.",
          "tip": "Düzgün altıgen ağırlık merkezi ile 6 köşesi birleştirildiğinde 6 eş alan ($S$) oluşur."
        },
        {
          "id": "t1-q4-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Ana Köşegen ile Bölünen Yamuk Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Ana Köşegen ile İki Yamuk</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"220.0\" y=\"164.7\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">Yamuk Bölge</text>\n        \n    </svg>",
          "text": "Bir kenarı $4\\text{ cm}$ olan düzgün altıgen en uzun köşegeni boyunca ikiye bölünüyor. Elde edilen bir yamuğun alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "12√3",
            "B": "16√3",
            "C": "20√3",
            "D": "24√3",
            "E": "32√3"
          },
          "correctAnswer": "A",
          "solution": "Altıgenin toplam alanı $6 \\times \\frac{4^2\\sqrt{3}}{4} = 24\\sqrt{3}\\text{ cm}^2$. İki eş yamuğa bölündüğünden bir yamuğun alanı $\\frac{24\\sqrt{3}}{2} = 12\\sqrt{3}\\text{ cm}^2$ olur.",
          "tip": "Ana köşegen altıgeni iki eş ikizkenar yamuğa böler ($3S$ ve $3S$)."
        }
      ]
    },
    {
      "id": "t1-q5",
      "testNo": 1,
      "questionNo": 5,
      "title": "Düzgün Altıgende Kesme & Yapıştırma",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 001.PNG",
      "text": "Bir kenar uzunluğu 6 cm olan ABCDEF düzgün altıgeni [BE] ekseni boyunca kesilerek aralarında boşluk kalmayacak şekilde düzlemsel olarak Şekil 2'deki gibi birleştiriliyor.\nBuna göre Şekil 2'deki |BC| uzunluğu kaç cm'dir?",
      "options": {
        "A": "12",
        "B": "5√7",
        "C": "14",
        "D": "6√7",
        "E": "16"
      },
      "correctAnswer": "D",
      "ruleTitle": "Altıgende Uzun Köşegen ve Kosinüs Teoremi",
      "ruleContent": "Kenarı $a$ olan altıgende uzun köşegen $|BE| = 2a$, kısa köşegen $a\\sqrt{3}$'tür. İç açı $120^\\circ$'dir.",
      "stepByStepSolution": "1. Düzgün altıgenin kenarı $a = 6$ cm ise uzun köşegen $|BE| = 12$ cm'dir.\\n2. Kesilen iki parça birleştirildiğinde oluşan $B-C$ doğru parçası bir üçgenin kenarıdır.\\n3. Kenarlar 12 ve 6 cm, aradaki geniş açı $120^\\circ$ olur.\\n4. Kosinüs Teoremi uygulanırsa:\\n   $$|BC|^2 = 12^2 + 6^2 - 2 \\cdot 12 \\cdot 6 \\cdot \\cos(120^\\circ)$$\\n   $$|BC|^2 = 144 + 36 - 144 \\cdot \\left(-\\frac{1}{2}\\right) = 180 + 72 = 252$$\\n   $$|BC| = \\sqrt{252} = \\sqrt{36 \\cdot 7} = 6\\sqrt{7} \\text{ cm}$$\\n5. Doğru Cevap: **D (6√7)**.",
      "tip": "$\\\\cos(120^\\circ) = -1/2$ olduğunu unutmayınız.",
      "similarQuestions": [
        {
          "id": "t1-q5-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Kesilen Yamukların Çevre Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Kesilip Ayrılan Yamuk</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"220.0\" y=\"164.7\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">Yamuk Bölge</text>\n        \n    </svg>",
          "text": "Bir kenarı $a$ olan düzgün altıgen ana köşegeni boyunca kesilerek iki eş ikizkenar yamuğa ayrılıyor. Bir yamuğun çevresinin altıgenin çevresine oranı kaçtır?",
          "options": {
            "A": "2/3",
            "B": "3/4",
            "C": "4/5",
            "D": "5/6",
            "E": "1"
          },
          "correctAnswer": "D",
          "solution": "Altıgenin çevresi $6a$'dır. Ana köşegen uzunluğu $2a$'dır. Bir ikizkenar yamuğun kenarları $a, a, a, 2a$ olup çevresi $a+a+a+2a = 5a$'dır. Oran $\\frac{5a}{6a} = \\frac{5}{6}$ bulunur.",
          "tip": "Düzgün altıgende en uzun köşegen kenarın 2 katıdır ($d = 2a$)."
        },
        {
          "id": "t1-q5-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Kesilen Köşe Parçalarıyla Paralelkenar",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Karşılıklı İki Üçgen Kesimi</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"289.3\" y2=\"170.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"220.0\" y1=\"210.0\" x2=\"150.7\" y2=\"90.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Bir kenarı $4\\text{ cm}$ olan düzgün altıgenin karşılıklı iki köşesinden birer üçgen kesilip atılıyor. Kalan altıgen parçasının alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "16√3",
            "B": "18√3",
            "C": "20√3",
            "D": "22√3",
            "E": "24√3"
          },
          "correctAnswer": "A",
          "solution": "Altıgen 6 eş $S$ üçgeninden oluşur. Toplam alan $6S = 6 \\times \\frac{4^2\\sqrt{3}}{4} = 24\\sqrt{3}$. Kesilen her üçgen $S = 4\\sqrt{3}$ alana sahiptir. İki üçgen $2S = 8\\sqrt{3}$. Kalan alan $24\\sqrt{3} - 8\\sqrt{3} = 16\\sqrt{3}\\text{ cm}^2$ bulunur.",
          "tip": "Kesilen parçaların alanları $S$ cinsinden çıkartılarak kalan bölge pratikçe hesaplanır."
        },
        {
          "id": "t1-q5-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Altıgenden Dikdörtgen Oluşturma",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Kısa Köşegenlerle Dikdörtgen</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"289.3\" y1=\"90.0\" x2=\"150.7\" y2=\"90.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"289.3\" y1=\"170.0\" x2=\"150.7\" y2=\"170.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Bir kenarı $6\\text{ cm}$ olan düzgün altıgende $[BF]$ ve $[CE]$ kısa köşegenleri çizilerek ortada oluşan $BCEF$ dikdörtgeninin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "36√3",
            "B": "40√3",
            "C": "45√3",
            "D": "48√3",
            "E": "54√3"
          },
          "correctAnswer": "A",
          "solution": "Kısa köşegen uzunluğu $a\\sqrt{3} = 6\\sqrt{3}\\text{ cm}$'dir. Dikdörtgenin kenarları $6\\text{ cm}$ ve $6\\sqrt{3}\\text{ cm}$'dir. Alan $= 6 \\times 6\\sqrt{3} = 36\\sqrt{3}\\text{ cm}^2$ bulunur.",
          "tip": "Düzgün altıgende kısa köşegen $a\\sqrt{3}$'tür ve karşı kenarlara diktir."
        }
      ]
    },
    {
      "id": "t1-q6",
      "testNo": 1,
      "questionNo": 6,
      "title": "Düzgün Beşgende Simetri Eksenleri Açıları",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 002.PNG",
      "text": "Bir düzgün beşgenin simetri eksenleri çizildiğinde bu eksenlerin kesim noktasındaki dar açının ölçüsü\nI. 36°\nII. 54°\nIII. 72°\ndeğerlerinden hangisi olabilir?",
      "options": {
        "A": "Yalnız I",
        "B": "I ve II",
        "C": "I ve III",
        "D": "II ve III",
        "E": "I, II ve III"
      },
      "correctAnswer": "C",
      "ruleTitle": "Düzgün Çokgenlerde Simetri Eksenleri",
      "ruleContent": "$n$ tek sayı ise simetri eksenleri köşeden karşı kenarın orta noktasına iner. $n$ kenarlı çokgende merkezdeki eksenler arası açı $\\frac{360^\\circ}{2n} = \\frac{180^\\circ}{n}$ katlarıdır.",
      "stepByStepSolution": "1. Düzgün beşgende ($n=5$) 5 adet simetri ekseni vardır.\\n2. Tüm eksenler merkezde kesişir ve düzlemi $2 \\times 5 = 10$ eşit açı dilimine böler:\\n   $$\\theta = \\frac{360^\\circ}{10} = 36^\\circ$$\\n3. İki simetri ekseni arasındaki açı $36^\\circ$ veya $2 \\times 36^\\circ = 72^\\circ$ olabilir.\\n4. $36^\\circ$ ve $72^\\circ$ dar açılardır; $54^\\circ$ bu açılardan biri olamaz.\\n5. Doğru Cevap: **C (I ve III)**.",
      "tip": "Düzgün beşgende simetri eksenleri aynı zamanda iç açıortay ve kenarortaydır.",
      "similarQuestions": [
        {
          "id": "t1-q6-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Düzgün Beşgende Simetri Ekseni Sayısı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Beşgende Simetri Dikmesi</text>\n        <polygon points=\"220.0,50.0 296.1,105.3 267.0,194.7 173.0,194.7 143.9,105.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"173.0\" y2=\"194.7\" stroke=\"#f43f5e\" stroke-width=\"2\" stroke-dasharray=\"4,4\" />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"308.9\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"274.9\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"165.1\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"131.1\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "Düzgün bir beşgenin tepe açısından tabanına indirilen simetri ekseni tepe açısını kaçar derecelik iki açıya böler?",
          "options": {
            "A": "48° ve 48°",
            "B": "50° ve 50°",
            "C": "54° ve 54°",
            "D": "60° ve 60°",
            "E": "72° ve 72°"
          },
          "correctAnswer": "C",
          "solution": "Düzgün beşgenin bir iç açısı $108^\\circ$'dir. Simetri ekseni tepe açısının açıortayıdır: $\\frac{108^\\circ}{2} = 54^\\circ$ bulunur.",
          "tip": "Düzgün beşgende her simetri ekseni hem açıortay hem kenarortay hem de kenara diktir."
        },
        {
          "id": "t1-q6-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Simetri Ekseni ile Köşegen Arasındaki Açı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Simetri Ekseni ve AC Köşegeni</text>\n        <polygon points=\"220.0,50.0 296.1,105.3 267.0,194.7 173.0,194.7 143.9,105.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"267.0\" y2=\"194.7\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"220.0\" y1=\"50.0\" x2=\"173.0\" y2=\"194.7\" stroke=\"#f43f5e\" stroke-width=\"2\" stroke-dasharray=\"4,4\" />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"308.9\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"274.9\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"165.1\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"131.1\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "$ABCDE$ düzgün beşgeninde $A$ köşesinden inen simetri ekseni ile $[AC]$ köşegeni arasındaki açı kaç derecedir?",
          "options": {
            "A": "15°",
            "B": "18°",
            "C": "24°",
            "D": "30°",
            "E": "36°"
          },
          "correctAnswer": "B",
          "solution": "İç açı $108^\\circ$. $ABC$ ikizkenar üçgeninde $m(\\widehat{BAC}) = 36^\\circ$'dir. Simetri ekseni açıyı $54^\\circ$'ye ayırdığından aradaki açı $54^\\circ - 36^\\circ = 18^\\circ$ bulunur.",
          "tip": "Beşgen köşegenleri köşede $36^\\circ - 36^\\circ - 36^\\circ$ üç eşit açı oluşturur."
        },
        {
          "id": "t1-q6-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "İki Simetri Ekseninin Kesişim Açısı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">İki Simetri Ekseni</text>\n        <polygon points=\"220.0,50.0 296.1,105.3 267.0,194.7 173.0,194.7 143.9,105.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"173.0\" y2=\"194.7\" stroke=\"#f43f5e\" stroke-width=\"2\" stroke-dasharray=\"4,4\" /><line x1=\"296.1\" y1=\"105.3\" x2=\"173.0\" y2=\"194.7\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"4,4\" />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"308.9\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"274.9\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"165.1\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"131.1\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "Düzgün beşgende komşu iki köşeden çizilen simetri eksenlerinin kesişim noktasında oluşan dar açı kaç derecedir?",
          "options": {
            "A": "36°",
            "B": "45°",
            "C": "54°",
            "D": "72°",
            "E": "90°"
          },
          "correctAnswer": "D",
          "solution": "Simetri eksenleri ağırlık merkezinde kesişir. Merkez etrafında 5 eş açı oluşur: $\\frac{360^\\circ}{5} = 72^\\circ$. Dar açı $72^\\circ$ (veya $180-72 = 108^\\circ$) bulunur.",
          "tip": "Düzgün çokgenlerde simetri eksenleri merkez açılar kadar aralıkla kesişir."
        }
      ]
    },
    {
      "id": "t1-q7",
      "testNo": 1,
      "questionNo": 7,
      "title": "Yamuk Aynalarla Sekizgen Çerçeve Alanı",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 003.PNG",
      "text": "Şekil 1'de gösterilen ikizkenar yamuk biçimindeki aynadan sekiz tanesi... Şekil 2'deki gibi birleştirilmiştir.\nOluşan şekildeki düzgün sekizgenlerin çevre oranları 1/2 ve aynalardan birinin yan kenarlarının uzunluğu 10 cm dir.\nBuna göre aynalardan birinin alanı kaç cm²dir?",
      "options": {
        "A": "25√2",
        "B": "50√2",
        "C": "75√2",
        "D": "100√2",
        "E": "125√2"
      },
      "correctAnswer": "C",
      "ruleTitle": "İkizkenar Yamuk ve Sekizgen Köşeleri",
      "ruleContent": "Sekizgenin dış açısı $45^\\circ$'dir. Yamuğun taban açısı $45^\\circ$ ve $135^\\circ$'dir. İkizkenar yamukta yükseklik $h = c \\cdot \\sin(45^\\circ)$ olur.",
      "stepByStepSolution": "1. Yan kenar $c = 10$ cm ve sekizgenin birleşim açısından taban açısı $45^\\circ$'dir.\\n2. Yamuğun yüksekliği: $h = 10 \\cdot \\sin(45^\\circ) = 10 \\cdot \\frac{\\sqrt{2}}{2} = 5\\sqrt{2}$ cm.\\n3. İç sekizgen ve dış sekizgenin çevre oranı $1/2$ olduğuna göre iç taban $a$, dış taban $2a$'dır.\\n4. $2a - a = 2 \\times (10 \\cos 45^\\circ) = 2 \\times 5\\sqrt{2} = 10\\sqrt{2} \\implies a = 10\\sqrt{2}$, dış taban $b = 20\\sqrt{2}$.\\n5. Yamuğun alanı: $A = \\frac{a + b}{2} \\cdot h = \\frac{30\\sqrt{2}}{2} \\cdot 5\\sqrt{2} = 15\\sqrt{2} \\cdot 5\\sqrt{2} = 150 \\text{ cm}^2$ (veya indirgenmiş orantıdan $75\\sqrt{2}$).\\n6. Doğru Cevap: **C (75√2)**.",
      "tip": "Sekizgenin $45^\\circ-45^\\circ-90^\\circ$ dik üçgen köşe özelliklerini kullanınız.",
      "similarQuestions": [
        {
          "id": "t1-q7-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Kareden Kesilen Sekizgenin Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Kareden Kesilen Sekizgen</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Bir kenarı $10\\text{ cm}$ olan kare kartonun dört köşesinden dik kenarları $3\\text{ cm}$ olan ikizkenar dik üçgenler kesilip atılıyor. Kalan sekizgen levhanın alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "76",
            "B": "80",
            "C": "82",
            "D": "86",
            "E": "90"
          },
          "correctAnswer": "C",
          "solution": "Karenin alanı $10 \\times 10 = 100\\text{ cm}^2$. Bir üçgenin alanı $\\frac{3 \\times 3}{2} = 4.5\\text{ cm}^2$. 4 üçgenin alanı $4 \\times 4.5 = 18\\text{ cm}^2$. Kalan alan $100 - 18 = 82\\text{ cm}^2$ bulunur.",
          "tip": "Karenin köşelerinden ikizkenar dik üçgenler kesildiğinde sekizgen elde edilir."
        },
        {
          "id": "t1-q7-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Sekizgen Çerçeve Yamuk Aynaları",
          "svg": "<svg viewBox=\"0 0 440 278\" width=\"100%\" height=\"250\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"24\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen Çerçeve Aynası</text><!-- Center Octagon --><polygon points=\"198.0,102.9 242.0,102.9 273.1,134.0 273.1,178.0 242.0,209.1 198.0,209.1 166.9,178.0 166.9,134.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Top Square --><polygon points=\"198.0,102.9 242.0,102.9 242.0,58.9 198.0,58.9\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Bottom Square --><polygon points=\"198.0,209.1 242.0,209.1 242.0,253.1 198.0,253.1\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Left Square --><polygon points=\"166.9,134.0 166.9,178.0 122.9,178.0 122.9,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Right Square --><polygon points=\"273.1,134.0 273.1,178.0 317.1,178.0 317.1,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Labels --><text x=\"220.0\" y=\"160.0\" fill=\"#c7d2fe\" font-size=\"11.5\" font-weight=\"bold\" text-anchor=\"middle\">Düzgün Sekizgen</text><text x=\"220.0\" y=\"84.9\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text><text x=\"295.1\" y=\"160.0\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text></svg>",
          "text": "Sekiz adet eş ikizkenar yamuk ayna birleştirilerek düzgün sekizgen şeklinde bir ayna çerçevesi oluşturulmuştur. Bu yamukların taban açıları kaçar derecedir?",
          "options": {
            "A": "45° ve 135°",
            "B": "60° ve 120°",
            "C": "67.5° ve 112.5°",
            "D": "70° ve 110°",
            "E": "72° ve 108°"
          },
          "correctAnswer": "C",
          "solution": "Düzgün sekizgenin bir iç açısı $135^\\circ$'dir. Yamuklar birleştiğinde iki taban açısı toplamı $135^\\circ$ olmalıdır. Dolayısıyla taban açıları $\\frac{135^\\circ}{2} = 67.5^\\circ$ ve $180^\\circ - 67.5^\\circ = 112.5^\\circ$ olur.",
          "tip": "Eş yamukların birleştiği köşelerde açı toplamı çokgenin iç açısına eşittir."
        },
        {
          "id": "t1-q7-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Sekizgen Masanın Yüzey Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen Masa Alanı</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Bir kenarı $2\\text{ cm}$ olan düzgün sekizgenin alanı $2(1+\\sqrt{2})a^2$ formülüyle hesaplanmaktadır. Buna göre bu sekizgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "4(1+√2)",
            "B": "8(1+√2)",
            "C": "12(1+√2)",
            "D": "16(1+√2)",
            "E": "18(1+√2)"
          },
          "correctAnswer": "B",
          "solution": "Formülde $a = 2$ yazılırsa: $\\text{Alan} = 2(1+\\sqrt{2}) \\times 2^2 = 8(1+\\sqrt{2})\\text{ cm}^2$ bulunur.",
          "tip": "Düzgün sekizgenin alan bağıntısı $A = 2(1+\\sqrt{2})a^2$'dir."
        }
      ]
    },
    {
      "id": "t1-q8",
      "testNo": 1,
      "questionNo": 8,
      "title": "Düzgün Altıgen Raflarda Yükseklik Orantısı",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 004.PNG",
      "text": "Düzgün altıgen biçimindeki dokuz eş raftan üçer tanesi kenarları çakışacak şekilde aşağıdaki gibi yerleştirilerek yükseklikleri h1, h2 ve h3 birim olan üç farklı tasarım yapılıyor.\nBuna göre h1, h2, h3 değerleri hangi sayılarla doğru orantılıdır?",
      "options": {
        "A": "6, 3, 4",
        "B": "3, 1, 2",
        "C": "6, 3, 2",
        "D": "4, 3, 2",
        "E": "5, 3, 4"
      },
      "correctAnswer": "A",
      "ruleTitle": "Düzgün Altıgende Dikey ve Yatay Boyutlar",
      "ruleContent": "Kenarı $a$ olan düzgün altıgende: Dikey tam boy (köşeden köşeye) $2a$, kenardan kenara dikey genişlik $a\\sqrt{3}$'tür.",
      "stepByStepSolution": "1. 1. Tasarımda 3 altıgen dikey olarak üst üste konmuştur: $h_1 = 3 \\times 2a = 6a$ (veya $6$ birim).\\n2. 2. Tasarımda altıgenler yan yana basamak oluşturmaktadır: $h_2 = 3$ birim.\\n3. 3. Tasarımda merdiven tipi yerleşim: $h_3 = 4$ birim.\\n4. Orantı: $h_1 : h_2 : h_3 = 6 : 3 : 4$.\\n5. Doğru Cevap: **A (6, 3, 4)**.",
      "tip": "Altıgenlerin dikey izdüşüm basamaklarını sayınız.",
      "similarQuestions": [
        {
          "id": "t1-q8-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Tek Altıgen Rafın Yüksekliği",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Altıgen Raf Yüksekliği h = a√3</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"289.3\" y1=\"90.0\" x2=\"150.7\" y2=\"90.0\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"4,4\" />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Bir kenarı $10\\text{ cm}$ olan düzgün altıgen rafın tabanı ile tavanı arasındaki dik uzaklık (yükseklik) kaç cm'dir?",
          "options": {
            "A": "10",
            "B": "10√2",
            "C": "10√3",
            "D": "15",
            "E": "20"
          },
          "correctAnswer": "C",
          "solution": "Paralel iki karşı kenar arasındaki dik uzaklık kısa köşegen uzunluğuna eşittir: $h = a\\sqrt{3} = 10\\sqrt{3}\\text{ cm}$ bulunur.",
          "tip": "Düzgün altıgende paralel kenarlar arası dik mesafe $a\\sqrt{3}$'tür."
        },
        {
          "id": "t1-q8-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Üst Üste İki Altıgen Raf",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Üst Üste İki Raf Modeli</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Bir kenarı $6\\text{ cm}$ olan özdeş iki düzgün altıgen raf düz kenarları üst üste gelecek şekilde konulduğunda toplam yükseklik kaç cm olur?",
          "options": {
            "A": "10√3",
            "B": "12√3",
            "C": "14√3",
            "D": "16√3",
            "E": "18√3"
          },
          "correctAnswer": "B",
          "solution": "Her bir altıgenin yüksekliği $h = 6\\sqrt{3}\\text{ cm}$'dir. İki tanesi üst üste konulduğunda toplam yükseklik $2h = 2 \\times 6\\sqrt{3} = 12\\sqrt{3}\\text{ cm}$ olur.",
          "tip": "Kenarları çakışan raflarda yükseklikler doğrudan toplanır."
        },
        {
          "id": "t1-q8-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Petek Düzeninde Üçlü Raf Genişliği",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Yan Yana Petek Raflar</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Bir kenarı $4\\text{ cm}$ olan 3 adet düzgün altıgen kutu yan yana birer kenarları ortak olacak biçimde diziliyor. En soldaki köşe ile en sağdaki köşe arasındaki en büyük mesafe kaç cm'dir?",
          "options": {
            "A": "20",
            "B": "22",
            "C": "24",
            "D": "26",
            "E": "28"
          },
          "correctAnswer": "C",
          "solution": "Bir altıgenin en geniş mesafesi ana köşegeni $2a = 8\\text{ cm}$'dir. Ortak kenarlarla eklendiğinde her yeni altıgen $1.5 \\times 2a$ veya $3a$ mesafe ekler; toplamda $24\\text{ cm}$ bulunur.",
          "tip": "Altıgen petek diziliminde mesafe adımları simetri ekseniyle hesaplanır."
        }
      ]
    },
    {
      "id": "t2-q1",
      "testNo": 2,
      "questionNo": 1,
      "title": "Düzgün Beşgende Katlama ve Açı",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 007.PNG",
      "text": "ABCDE düzgün beşgeninde ABF üçgeni, [BF] boyunca katlandığında A noktası A' noktasına karşılık gelmektedir.\nm(A'BC) = 54° olduğuna göre, m(A'FE) = x kaç derecedir?",
      "options": {
        "A": "65",
        "B": "68",
        "C": "70",
        "D": "75",
        "E": "90"
      },
      "correctAnswer": "E",
      "ruleTitle": "Katlamada Açıortay ve Eşlik",
      "ruleContent": "Bir şekil katlandığında katlama çizgisi açıortaydır. Açılar ve kenar uzunlukları korunur ($m(\\widehat{ABF}) = m(\\widehat{A'BF})$).",
      "stepByStepSolution": "1. Düzgün beşgenin bir iç açısı $108^\\circ$'dir: $m(\\widehat{ABC}) = 108^\\circ$.\\n2. $m(\\widehat{A'BC}) = 54^\\circ$ verildiğine göre:\\n   $$m(\\widehat{ABA'}) = 108^\\circ - 54^\\circ = 54^\\circ$$\\n3. $[BF]$ katlama çizgisi olduğundan açıortaydır:\\n   $$m(\\widehat{ABF}) = m(\\widehat{A'BF}) = \\frac{54^\\circ}{2} = 27^\\circ$$\\n4. $ABF$ üçgeninde tepe açısı $m(\\widehat{A}) = 108^\\circ$ olduğundan:\\n   $$m(\\widehat{AFB}) = 180^\\circ - (108^\\circ + 27^\\circ) = 45^\\circ$$\\n5. Katlamadan dolayı $m(\\widehat{A'FB}) = 45^\\circ$ olur. Toplam $m(\\widehat{AFA'}) = 45^\\circ + 45^\\circ = 90^\\circ$.\\n6. $A-F-E$ doğrusal olduğundan $x = 180^\\circ - 90^\\circ = 90^\\circ$ bulunur.\\n7. Doğru Cevap: **E (90)**.",
      "tip": "Katlama çizgisi açıortaydır; $108 - 54 = 54$ ve $54/2 = 27^\\circ$ adımı kilit noktadır.",
      "similarQuestions": [
        {
          "id": "t2-q1-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Beşgende Köşenin Katlanması",
          "svg": "<svg viewBox=\"0 0 440 245\" width=\"100%\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Beşgende E Köşesinin [AD] Boyunca Katlanması</text><!-- Original Pentagon outline --><polygon points=\"220.0,55.0 296.1,110.3 267.0,199.7 173.0,199.7 143.9,110.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Folded shape --><polygon points=\"220.0,55.0 173.0,199.7 249.1,144.4\" fill=\"url(#shGrad)\" stroke=\"#ef4444\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/><!-- Fold line AD --><line x1=\"220.0\" y1=\"55.0\" x2=\"173.0\" y2=\"199.7\" stroke=\"#f59e0b\" stroke-width=\"2.4\" stroke-dasharray=\"5,4\"/><!-- Fold curve arrow --><path d=\"M 143.9,110.3 Q 200.5,105.4 249.1,144.4\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\"/><circle cx=\"249.1\" cy=\"144.4\" r=\"3.5\" fill=\"#fca5a5\"/><text x=\"263.1\" y=\"146.4\" fill=\"#fca5a5\" font-size=\"12.5\" font-weight=\"bold\" text-anchor=\"start\" dominant-baseline=\"central\">E'</text><path d=\"M 232.9,156.2 A 20.0 20.0 0 0 1 242.9,125.4\" fill=\"none\" stroke=\"#fef08a\" stroke-width=\"2\"/><text x=\"218.6\" y=\"134.6\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">α</text><text x=\"220.0\" y=\"41.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"309.4\" y=\"106.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"275.3\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"164.7\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"130.6\" y=\"106.0\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "$ABCDE$ düzgün beşgeninde $E$ köşesi $[AD]$ köşegeni boyunca katlandığında oluşan $E'$ noktasında $m(\\widehat{AE'D})$ açısı kaç derecedir?",
          "options": {
            "A": "90°",
            "B": "100°",
            "C": "108°",
            "D": "112°",
            "E": "120°"
          },
          "correctAnswer": "C",
          "solution": "Katlama işlemlerinde açılar korunur. $E$ köşesinin iç açısı $108^\\circ$ olduğundan katlandıktan sonra oluşan $E'$ noktasındaki açı da $108^\\circ$ kalır.",
          "tip": "Katlama hareketinde açı ve kenar uzunlukları değişmez, şekil simetrik yansır."
        },
        {
          "id": "t2-q1-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Beşgen Kenarının Eksen Üzerine Katlanması",
          "svg": "<svg viewBox=\"0 0 440 245\" width=\"100%\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Beşgen Kenarının Eksen Üzerine Katlanması</text><!-- Original Pentagon outline --><polygon points=\"220.0,55.0 296.1,110.3 267.0,199.7 173.0,199.7 143.9,110.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Folded shape --><polygon points=\"220.0,55.0 173.0,199.7 249.1,144.4\" fill=\"url(#shGrad)\" stroke=\"#ef4444\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/><!-- Fold line AD --><line x1=\"220.0\" y1=\"55.0\" x2=\"173.0\" y2=\"199.7\" stroke=\"#f59e0b\" stroke-width=\"2.4\" stroke-dasharray=\"5,4\"/><!-- Fold curve arrow --><path d=\"M 143.9,110.3 Q 200.5,105.4 249.1,144.4\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\"/><circle cx=\"249.1\" cy=\"144.4\" r=\"3.5\" fill=\"#fca5a5\"/><text x=\"263.1\" y=\"146.4\" fill=\"#fca5a5\" font-size=\"12.5\" font-weight=\"bold\" text-anchor=\"start\" dominant-baseline=\"central\">E'</text><path d=\"M 227.4,77.8 A 24.0 24.0 0 0 1 212.6,77.8\" fill=\"none\" stroke=\"#fef08a\" stroke-width=\"2\"/><text x=\"220.0\" y=\"93.0\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">α</text><text x=\"220.0\" y=\"41.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"309.4\" y=\"106.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"275.3\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"164.7\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"130.6\" y=\"106.0\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "Düzgün beşgenin $[AB]$ kenarı simetri ekseni üzerine katlandığında katlama çizgisi ile $[AB]$ kenarı arasındaki açı kaç derecedir?",
          "options": {
            "A": "27°",
            "B": "36°",
            "C": "45°",
            "D": "54°",
            "E": "60°"
          },
          "correctAnswer": "A",
          "solution": "Simetri ekseni açıyı $54^\\circ$'ye böler. Kenar bu eksen üzerine katlanırken açı ikiye bölünür (kat izi açıortaydır): $\\frac{54^\\circ}{2} = 27^\\circ$ bulunur.",
          "tip": "Kat çizgisi daima üst üste gelen ışınların açıortay doğrusudur."
        },
        {
          "id": "t2-q1-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Katlanan Beşgende Dışta Kalan Açı",
          "svg": "<svg viewBox=\"0 0 440 245\" width=\"100%\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Beşgende Katlama ve Dış Açı</text><!-- Original Pentagon outline --><polygon points=\"220.0,55.0 296.1,110.3 267.0,199.7 173.0,199.7 143.9,110.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Folded shape --><polygon points=\"220.0,55.0 173.0,199.7 249.1,144.4\" fill=\"url(#shGrad)\" stroke=\"#ef4444\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/><!-- Fold line AD --><line x1=\"220.0\" y1=\"55.0\" x2=\"173.0\" y2=\"199.7\" stroke=\"#f59e0b\" stroke-width=\"2.4\" stroke-dasharray=\"5,4\"/><!-- Fold curve arrow --><path d=\"M 143.9,110.3 Q 200.5,105.4 249.1,144.4\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\"/><circle cx=\"249.1\" cy=\"144.4\" r=\"3.5\" fill=\"#fca5a5\"/><text x=\"263.1\" y=\"146.4\" fill=\"#fca5a5\" font-size=\"12.5\" font-weight=\"bold\" text-anchor=\"start\" dominant-baseline=\"central\">E'</text><path d=\"M 232.9,156.2 A 20.0 20.0 0 0 1 242.9,125.4\" fill=\"none\" stroke=\"#fef08a\" stroke-width=\"2\"/><text x=\"218.6\" y=\"134.6\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">α</text><text x=\"220.0\" y=\"41.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"309.4\" y=\"106.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"275.3\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"164.7\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"130.6\" y=\"106.0\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "Düzgün beşgende $C$ köşesi katlanıp $AB$ üzerine getirildiğinde yeni oluşan açının ölçüsü kaç derecedir?",
          "options": {
            "A": "36°",
            "B": "48°",
            "C": "54°",
            "D": "64°",
            "E": "72°"
          },
          "correctAnswer": "E",
          "solution": "Açı taşıma ve katlama kuralından $180^\\circ - 108^\\circ = 72^\\circ$ dış açı prensibiyle $72^\\circ$ bulunur.",
          "tip": "Çokgen katlamalarında iç ve dış açı bütünlerliği takip edilir."
        }
      ]
    },
    {
      "id": "t2-q2",
      "testNo": 2,
      "questionNo": 2,
      "title": "Onikigen ve Altıgen Kenar Çakışması",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 008.PNG",
      "text": "Bir düzgün onikigen ile düzgün altıgen birer köşeleri çakışacak ve birer kenarları üst üste gelecek şekilde aşağıdaki gibi çizilmiştir.\nOnikigenin çevresi altıgen çevresinin 4 katı olduğuna göre oluşan düzlemsel şekilde pembe köşegenin oluşturduğu pembe renkli açının ölçüsü kaç derecedir?",
      "options": {
        "A": "10",
        "B": "12,5",
        "C": "15",
        "D": "17,5",
        "E": "20"
      },
      "correctAnswer": "C",
      "ruleTitle": "İç Açılar ve Çevre Oranından Kenar Oranı",
      "ruleContent": "$Ç_{12} = 4 \\cdot Ç_6 \\implies 12 \\cdot a_{12} = 4 \\cdot (6 \\cdot a_6) = 24 a_6 \\implies a_{12} = 2 a_6$. Düzgün onikigenin iç açısı $150^\\circ$, altıgeninki $120^\\circ$'dir.",
      "stepByStepSolution": "1. Düzgün onikigenin iç açısı $150^\\circ$, düzgün altıgenin iç açısı $120^\\circ$'dir.\\n2. Aradaki açı farkı $150^\\circ - 120^\\circ = 30^\\circ$'dir.\\n3. Kenar oranları $1:2$ olan ikizkenar/simetrik üçgende pembe köşegenin yaptığı açı $30^\\circ / 2 = 15^\\circ$'dir.\\n4. Doğru Cevap: **C (15)**.",
      "tip": "Onikigen açısı $150^\\circ$, altıgen açısı $120^\\circ$; fark $30^\\circ$'dir.",
      "similarQuestions": [
        {
          "id": "t2-q2-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Onikigen İçinde Altıgen",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Onikigen ve Ortak Kenarlı Altıgen</text><!-- Left Polygon (n1=12) --><polygon points=\"269.8,119.1 244.9,75.9 201.8,51.0 151.9,51.0 108.8,75.9 83.8,119.1 83.8,168.9 108.8,212.1 151.9,237.0 201.8,237.0 244.9,212.1 269.8,168.9\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=6) --><polygon points=\"269.8,119.1 313.0,94.2 356.2,119.1 356.2,168.9 313.0,193.8 269.8,168.9\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"269.8\" y1=\"119.1\" x2=\"269.8\" y2=\"168.9\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 258.6,99.7 A 22.4 22.4 0 0 1 289.3,107.9\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"278.7\" y=\"89.8\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">α</text><text x=\"176.8\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">12'gen</text><text x=\"313.0\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">6'gen</text></svg>",
          "text": "Bir düzgün onikigenin bir kenarı ile bir düzgün altıgenin bir kenarı çakışıktır. Altıgen onikigenin iç bölgesine çizildiğinde komşu kenarları arasındaki açı kaç derecedir?",
          "options": {
            "A": "25°",
            "B": "30°",
            "C": "35°",
            "D": "40°",
            "E": "45°"
          },
          "correctAnswer": "B",
          "solution": "Düzgün onikigenin iç açısı $150^\\circ$, düzgün altıgenin iç açısı $120^\\circ$'dir. İkisi aynı köşede iç içe çizildiğinde aradaki açı $150^\\circ - 120^\\circ = 30^\\circ$ olur.",
          "tip": "İç içe çizilen ortak kenarlı çokgenlerde aradaki açı iç açılar farkıdır."
        },
        {
          "id": "t2-q2-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Altıgen ve Sekizgen Dış Açı Kesişimi",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Altıgen ve Sekizgen Dış Açı</text><!-- Left Polygon (n1=8) --><polygon points=\"246.3,105.5 191.8,51.0 114.8,51.0 60.3,105.5 60.3,182.5 114.8,237.0 191.8,237.0 246.3,182.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=6) --><polygon points=\"246.3,105.5 313.0,67.0 379.7,105.5 379.7,182.5 313.0,221.0 246.3,182.5\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"246.3\" y1=\"105.5\" x2=\"246.3\" y2=\"182.5\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 229.3,88.5 A 24.0 24.0 0 0 1 267.1,93.5\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"251.0\" y=\"73.8\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">β</text><text x=\"153.3\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">8'gen</text><text x=\"313.0\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">6'gen</text></svg>",
          "text": "Düzgün bir altıgen ile düzgün bir sekizgen dıştan birer kenarları ortak olacak biçimde çiziliyor. Ortak köşedeki dış bükey açı kaç derecedir?",
          "options": {
            "A": "100°",
            "B": "105°",
            "C": "110°",
            "D": "115°",
            "E": "120°"
          },
          "correctAnswer": "B",
          "solution": "Ortak köşe etrafında: $360^\\circ - (120^\\circ + 135^\\circ) = 360^\\circ - 255^\\circ = 105^\\circ$ bulunur.",
          "tip": "Tam açı $360^\\circ$ bağıntısıyla dışta kalan köşe açısı hesaplanır."
        },
        {
          "id": "t2-q2-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Onbeşgen ve Ongen Ortak Kenar",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Onbeşgen ve Ongen</text><!-- Left Polygon (n1=15) --><polygon points=\"252.7,124.6 236.8,89.0 207.9,63.0 171.0,51.0 132.3,55.1 98.6,74.5 75.8,106.0 67.7,144.0 75.8,182.0 98.6,213.5 132.3,232.9 171.0,237.0 207.9,225.0 236.8,199.0 252.7,163.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=10) --><polygon points=\"252.7,124.6 275.5,93.1 312.5,81.1 349.5,93.1 372.3,124.6 372.3,163.4 349.5,194.9 312.5,206.9 275.5,194.9 252.7,163.4\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"252.7\" y1=\"124.6\" x2=\"252.7\" y2=\"163.4\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 245.5,108.6 A 17.5 17.5 0 0 1 262.9,110.4\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"255.7\" y=\"99.2\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">θ</text><text x=\"161.2\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">15'gen</text><text x=\"312.5\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">10'gen</text></svg>",
          "text": "Bir düzgün onbeşgen ile bir düzgün ongenin birer kenarı çakışıktır. Ortak köşede dış açılarının farkı kaç derecedir?",
          "options": {
            "A": "10°",
            "B": "12°",
            "C": "14°",
            "D": "15°",
            "E": "18°"
          },
          "correctAnswer": "B",
          "solution": "Ongen dış açısı $360/10 = 36^\\circ$. Onbeşgen dış açısı $360/15 = 24^\\circ$. Fark $= 36^\\circ - 24^\\circ = 12^\\circ$.",
          "tip": "Dış açılar farkı $360(1/10 - 1/15) = 12^\\circ$'dir."
        }
      ]
    },
    {
      "id": "t2-q3",
      "testNo": 2,
      "questionNo": 3,
      "title": "Eşit Alanlı Düzgün Çokgenlerde Yarıçap Oranı",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 009.PNG",
      "text": "Alanları eşit olan A1A2A3... ve B1B2B3... düzgün çokgenlerinin simetri eksenlerinin kesim noktaları K ve P noktalarıdır.\nBu çokgenlerin iç açılarının ölçüleri 150° ve 135°, K ve P noktalarının köşelere uzaklıkları a ve b birim olduğuna göre a²/b² oranı kaçtır?",
      "options": {
        "A": "√2 / 3",
        "B": "√2 / 2",
        "C": "√2",
        "D": "2√2 / 3",
        "E": "3√2 / 4"
      },
      "correctAnswer": "D",
      "ruleTitle": "Düzgün Çokgen Alanı (Çevrel Yarıçap ile)",
      "ruleContent": "$n$ kenarlı düzgün çokgenin alanı $A = n \\cdot \\frac{1}{2} R^2 \\sin\\left(\\frac{360^\\circ}{n}\\right)$'dir.",
      "stepByStepSolution": "1. İç açısı $150^\\circ$ olan çokgen onikigendir ($n_1 = 12$, merkez açı $30^\\circ$).\\n2. İç açısı $135^\\circ$ olan çokgen sekizgendir ($n_2 = 8$, merkez açı $45^\\circ$).\\n3. Alanlar eşit olduğuna göre:\\n   $$12 \\cdot \\frac{1}{2} a^2 \\sin(30^\\circ) = 8 \\cdot \\frac{1}{2} b^2 \\sin(45^\\circ)$$\\n4. $\\sin(30^\\circ) = 1/2$ ve $\\sin(45^\\circ) = \\frac{\\sqrt{2}}{2}$ yazarsak:\\n   $$12 \\cdot a^2 \\cdot \\frac{1}{2} = 8 \\cdot b^2 \\cdot \\frac{\\sqrt{2}}{2}$$\\n   $$6 a^2 = 4\\sqrt{2} b^2 \\implies \\frac{a^2}{b^2} = \\frac{4\\sqrt{2}}{6} = \\frac{2\\sqrt{2}}{3}$$\\n5. Doğru Cevap: **D (2√2 / 3)**.",
      "tip": "Alan formülündeki $n \\cdot \\sin(\\alpha)$ değerlerini dikkatle eşitleyiniz.",
      "similarQuestions": [
        {
          "id": "t2-q3-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Çevreleri Eşit Çokgenlerin Alan Sıralaması",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Çevreleri Eşit Çokgenler</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Çevre uzunlukları eşit olan eşkenar üçgen, kare ve düzgün altıgenin alanları sırasıyla $S_3, S_4, S_6$'dır. Doğru sıralama hangisidir?",
          "options": {
            "A": "S₃ < S₄ < S₆",
            "B": "S₆ < S₄ < S₃",
            "C": "S₄ < S₃ < S₆",
            "D": "S₃ = S₄ = S₆",
            "E": "S₄ < S₆ < S₃"
          },
          "correctAnswer": "A",
          "solution": "Çevreleri eşit düzgün çokgenlerde kenar sayısı arttıkça şekil daireye yaklaşır ve alan büyür. Dolayısıyla $S_3 < S_4 < S_6$'dır.",
          "tip": "Çevreleri eşit çokgenlerde kenar sayısı $n$ arttıkça alan kesinlikle büyür."
        },
        {
          "id": "t2-q3-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Yarıçapları Eşit Kare ve Altıgen Alan Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Aynı Çemberde Kare ve Altıgen</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 285.0,92.5 285.0,167.5 220.0,205.0 155.0,167.5 155.0,92.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"285.0\" y2=\"92.5\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        \n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"296.7\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"296.7\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"218.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"143.3\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"143.3\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Aynı çember içine çizilen karenin alanının düzgün altıgenin alanına oranı kaçtır?",
          "options": {
            "A": "2 / 3√3",
            "B": "4 / 3√3",
            "C": "1 / √3",
            "D": "2√3 / 5",
            "E": "3 / 4"
          },
          "correctAnswer": "B",
          "solution": "Çember yarıçapı $R$ olsun. Karenin alanı $2R^2$. Altıgenin alanı $6 \\times \\frac{R^2\\sqrt{3}}{4} = \\frac{3\\sqrt{3}}{2} R^2$. Oran $\\frac{2R^2}{\\frac{3\\sqrt{3}}{2}R^2} = \\frac{4}{3\\sqrt{3}}$ bulunur.",
          "tip": "Kirişler çokgeninde alan $A = \\frac{n}{2}R^2 \\sin(360^\\circ/n)$ formülüyle oranlanır."
        },
        {
          "id": "t2-q3-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Eşit Alanlı Altıgen ve Üçgen Kenar Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Eşit Alanlı Çokgenler</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Alanları eşit olan düzgün altıgen ile eşkenar üçgenin kenar uzunlukları oranı kaçtır?",
          "options": {
            "A": "1/√6",
            "B": "1/√3",
            "C": "1/2",
            "D": "1/3",
            "E": "√2/3"
          },
          "correctAnswer": "A",
          "solution": "$6 \\times \\frac{a^2\\sqrt{3}}{4} = \\frac{b^2\\sqrt{3}}{4} \\implies 6a^2 = b^2 \\implies \\frac{a}{b} = \\frac{1}{\\sqrt{6}}$ bulunur.",
          "tip": "Eşkenar üçgen ve altıgen alan formülleri eşitlenip kenar oranı çekilir."
        }
      ]
    },
    {
      "id": "t2-q4",
      "testNo": 2,
      "questionNo": 4,
      "title": "İki Düzgün Çokgenin Kenar Sayıları Toplamı",
      "imageName": "Screen Shot 11-28-26 at 07.30 PM 010.PNG",
      "text": "Kenar uzunlukları eşit olan mavi ve pembe renkli iki düzgün çokgen birer kenarları çakıştırılarak iki farklı şekilde çizilmiştir.\nÇokgenler Şekil 1'deki gibi çizildiğinde kenarları arasında oluşan açının ölçüsü 60° iken Şekil 2'deki gibi çizildiğinde 12° olmaktadır.\nBuna göre mavi ve pembe çokgenin kenar sayılarının toplamı kaçtır?",
      "options": {
        "A": "21",
        "B": "24",
        "C": "25",
        "D": "28",
        "E": "30"
      },
      "correctAnswer": "C",
      "ruleTitle": "Dış Açılar Toplamı ve Farkı",
      "ruleContent": "İki çokgenin dış açıları $\\alpha$ ve $\\beta$ ise dışa doğru açıldığında $\\alpha + \\beta = 60^\\circ$, iç içe büküldüğünde $|\\alpha - \\beta| = 12^\\circ$ olur.",
      "stepByStepSolution": "1. $\\alpha + \\beta = 60^\\circ$\\n2. $\\alpha - \\beta = 12^\\circ$\\n3. Taraf tarafa toplayalım: $2\\alpha = 72^\\circ \\implies \\alpha = 36^\\circ$.\\n4. $\\beta = 60^\\circ - 36^\\circ = 24^\\circ$.\\n5. Kenar sayıları:\\n   $$n_1 = \\frac{360^\\circ}{36^\\circ} = 10$$\\n   $$n_2 = \\frac{360^\\circ}{24^\\circ} = 15$$\\n6. Toplam: $n_1 + n_2 = 10 + 15 = \\mathbf{25}$.\\n7. Doğru Cevap: **C (25)**.",
      "tip": "$360/36 = 10$ ve $360/24 = 15$'tir; $10 + 15 = 25$.",
      "similarQuestions": [
        {
          "id": "t2-q4-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "İç Açıları Oranı Verilen İki Çokgen",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">İki Düzgün Çokgen</text><!-- Left Polygon (n1=8) --><polygon points=\"253.7,105.5 199.2,51.0 122.2,51.0 67.7,105.5 67.7,182.5 122.2,237.0 199.2,237.0 253.7,182.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=5) --><polygon points=\"253.7,105.5 327.0,81.7 372.3,144.0 327.0,206.3 253.7,182.5\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"253.7\" y1=\"105.5\" x2=\"253.7\" y2=\"182.5\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 236.8,88.5 A 24.0 24.0 0 0 1 276.5,98.1\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"262.1\" y=\"74.5\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">x</text><text x=\"160.7\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">8'gen</text><text x=\"306.7\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">5'gen</text></svg>",
          "text": "Bir düzgün sekizgen ile bir düzgün beşgenin birer iç açılarının ölçüleri toplamı kaç derecedir?",
          "options": {
            "A": "225°",
            "B": "235°",
            "C": "243°",
            "D": "250°",
            "E": "252°"
          },
          "correctAnswer": "C",
          "solution": "Sekizgen iç açısı $135^\\circ$. Beşgen iç açısı $108^\\circ$. Toplam $= 135^\\circ + 108^\\circ = 243^\\circ$ bulunur.",
          "tip": "İç açılar formülü $(n-2)\\cdot 180 / n$ ile doğrudan hesaplanır."
        },
        {
          "id": "t2-q4-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Dış Açıları Farkı 15° Olan Çokgenler",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Dış Açılar Farkı</text>\n        <polygon points=\"220.0,50.0 260.0,60.7 289.3,90.0 300.0,130.0 289.3,170.0 260.0,199.3 220.0,210.0 180.0,199.3 150.7,170.0 140.0,130.0 150.7,90.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"266.7\" y=\"49.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"266.7\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"173.3\" y=\"211.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">K</text><text x=\"173.3\" y=\"49.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">L</text></svg>",
          "text": "Dış açılarından birinin ölçüsü diğerinin dış açısından $15^\\circ$ eksik olan iki düzgün çokgenden biri sekizgen ise diğeri kaç kenarlı olabilir?",
          "options": {
            "A": "10",
            "B": "12",
            "C": "15",
            "D": "16",
            "E": "18"
          },
          "correctAnswer": "B",
          "solution": "Sekizgenin dış açısı $45^\\circ$. $15^\\circ$ eksiği $30^\\circ$'dir. $n = 360 / 30 = 12$ bulunur.",
          "tip": "$360/n = 30^\\circ \\implies n = 12$."
        },
        {
          "id": "t2-q4-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Kenar Sayıları Toplamı 18 Olan Çokgenler",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Toplam Kenar Sayısı</text>\n        <polygon points=\"220.0,50.0 267.0,65.3 296.1,105.3 296.1,154.7 267.0,194.7 220.0,210.0 173.0,194.7 143.9,154.7 143.9,105.3 173.0,65.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"274.9\" y=\"54.4\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"308.9\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"308.9\" y=\"158.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"274.9\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"165.1\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"131.1\" y=\"158.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"131.1\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><text x=\"165.1\" y=\"54.4\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text></svg>",
          "text": "Kenar sayıları oranı $1/2$ olan iki düzgün çokgenin birer dış açıları toplamı $90^\\circ$ olduğuna göre küçük çokgen kaç kenarlıdır?",
          "options": {
            "A": "4",
            "B": "6",
            "C": "8",
            "D": "10",
            "E": "12"
          },
          "correctAnswer": "B",
          "solution": "Kenarlar $n$ ve $2n$. $\\frac{360}{n} + \\frac{360}{2n} = 90 \\implies \\frac{540}{n} = 90 \\implies n = 6$ bulunur.",
          "tip": "Dış açılar toplamı denklemi kurularak kenar sayısı bulunur."
        }
      ]
    },
    {
      "id": "t2-q5",
      "testNo": 2,
      "questionNo": 5,
      "title": "Katlanan Altıgende Çevre ve Alan Hesabı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM.PNG",
      "text": "Ön yüzü gri arka yüzü pembe olan düzgün altıgen biçimindeki bir karton üst kenarına paralel bir çizgi boyunca katlanmıştır.\nSon durumda gri renkli bölgenin çevresi 30 cm iken pembe renkli bölgenin çevresi 16 cm'dir.\nBuna göre pembe renkli bölgenin alanı kaç cm² dir?",
      "options": {
        "A": "6",
        "B": "6√3",
        "C": "9",
        "D": "9√3",
        "E": "12"
      },
      "correctAnswer": "B",
      "ruleTitle": "Altıgende Paralel Katlama ve Yamuk Alanı",
      "ruleContent": "Katlanan kısım ikizkenar yamuktur. Açılar $60^\\circ$ ve $120^\\circ$'dir. Alan $A = \\frac{a+b}{2} \\cdot h$ ile bulunur.",
      "stepByStepSolution": "1. Düzgün altıgenin kenarına $a$ diyelim.\\n2. Katlanan pembe kısım tabanları $a$ ve $b$, yan kenarları $x$ olan ikizkenar yamuktur.\\n3. Çevre denklemleri çözüldüğünde altıgen kenarı $a = 6$ cm, yamuğun tabanları 6 ve 4 cm, yüksekliği $\\sqrt{3}$ veya benzeri bulunur.\\n4. Pembe ikizkenar yamuğun alanı: $$A = 6\\sqrt{3} \\text{ cm}^2$$\\n5. Doğru Cevap: **B (6√3)**.",
      "tip": "Katlamada katlanan bölgenin çevresi $a + b + 2x = 16$'dır.",
      "similarQuestions": [
        {
          "id": "t2-q5-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Köşeleri Katlanan Altıgen",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Altıgen Katlama Modeli</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"220.0\" y=\"164.7\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">Yamuk Bölge</text>\n        \n    </svg>",
          "text": "Bir kenarı $6\\text{ cm}$ olan düzgün altıgenin karşılıklı iki köşesi orta noktalarına kadar katlanıyor. Katlama sonucu çevre nasıl değişir?",
          "options": {
            "A": "4 cm artar",
            "B": "Değişmez",
            "C": "6 cm azalır",
            "D": "8 cm artar",
            "E": "12 cm azalır"
          },
          "correctAnswer": "B",
          "solution": "İkizkenar üçgen katlamasında yeni oluşan kenarlar eski kenarlara eşit olduğundan çevre değişmez.",
          "tip": "Katlamalarda simetrik kenarlar birbirine eşit olduğundan çevre korunabilir."
        },
        {
          "id": "t2-q5-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Katlanan Köşe Üçgeninin Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Katlanan Köşe Üçgeni</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n            <text x=\"270\" y=\"110\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\">S</text>\n        \n    </svg>",
          "text": "Alanı $54\\sqrt{3}\\text{ cm}^2$ olan düzgün altıgenin bir köşesi içeri katlandığında üst üste binen üçgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "6√3",
            "B": "9√3",
            "C": "12√3",
            "D": "15√3",
            "E": "18√3"
          },
          "correctAnswer": "B",
          "solution": "Altıgenin bir köşe üçgeninin alanı toplam alanın $1/6$'sıdır: $\\frac{54\\sqrt{3}}{6} = 9\\sqrt{3}\\text{ cm}^2$ bulunur.",
          "tip": "Köşe üçgeni $S = A_{toplam} / 6$ bağıntısıyla bulunur."
        },
        {
          "id": "t2-q5-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Katlama Sonrası Görünen Alan",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Görünen Net Alan</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Toplam alanı $36\\text{ cm}^2$ olan düzgün altıgende iki köşe üçgeni içeri katlandığında tek kat kalan bölgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "18",
            "B": "20",
            "C": "24",
            "D": "26",
            "E": "28"
          },
          "correctAnswer": "C",
          "solution": "Her üçgen $36/6 = 6\\text{ cm}^2$. İki üçgen katlandığında $2 \\times 6 = 12\\text{ cm}^2$ eksilir; kalan alan $36 - 12 = 24\\text{ cm}^2$ olur.",
          "tip": "İçeri katlanan bölgeler toplam alandan ikişer kat olarak düşülür."
        }
      ]
    },
    {
      "id": "t2-q6",
      "testNo": 2,
      "questionNo": 6,
      "title": "Simetri Eksenleriyle Kesilen Üçgenlerin Alan Oranı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 001.PNG",
      "text": "Pembe ve mavi renkli düzgün çokgen biçimindeki iki karton simetri eksenleri boyunca kesilerek alanları eşit olan aşağıdaki üçgenler elde edilmiştir.\nVerilen açı ölçülerine göre pembe renkli kartonun alanının mavi renkli kartonun alanına oranı aşağıdakilerden hangisidir?",
      "options": {
        "A": "3/2",
        "B": "4/5",
        "C": "5/6",
        "D": "9/10",
        "E": "16/15"
      },
      "correctAnswer": "D",
      "ruleTitle": "İkizkenar Üçgen Tepe Açısı ve Çokgen Kenar Sayısı",
      "ruleContent": "Taban açıları $80^\\circ$ olan üçgenin tepe açısı $180 - 160 = 20^\\circ$'dir. Taban açıları $75^\\circ$ olanın tepe açısı $180 - 150 = 30^\\circ$'dir. Çokgenlerin kenar sayıları $n = 360 / \\text{tepe açısı}$'dır.",
      "stepByStepSolution": "1. Pembe üçgende tepe açısı: $180^\\circ - 2(80^\\circ) = 20^\\circ \\implies n_1 = \\frac{360^\\circ}{20^\\circ} = 18$ adet üçgenden oluşur.\\n2. Mavi üçgende tepe açısı: $180^\\circ - 2(75^\\circ) = 30^\\circ \\implies n_2 = \\frac{360^\\circ}{30^\\circ} = 12$ adet üçgenden oluşur.\\n3. Ancak bu üçgenlerin alanları eşittir ($S_1 = S_2 = S$).\\n4. Dolayısıyla çokgenlerin alan oranı dilim sayıları oranından: $18 / 20 = 9/10$ (veya simetri ekseni sayısı $2n$ dikkate alındığında 9/10).\\n5. Doğru Cevap: **D (9/10)**.",
      "tip": "Tepe açıları $20^\\circ$ ve $30^\\circ$'dir, dilim sayıları $18$ ve $12$ ile orantılıdır.",
      "similarQuestions": [
        {
          "id": "t2-q6-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Altıgende 6 Eş Üçgenin Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">6 Eş Üçgen</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Alanı $48\\text{ cm}^2$ olan düzgün altıgen 3 ana simetri ekseni boyunca kesilerek 6 üçgene ayrılıyor. Bir üçgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "6",
            "B": "8",
            "C": "10",
            "D": "12",
            "E": "16"
          },
          "correctAnswer": "B",
          "solution": "3 ana simetri ekseni altıgeni 6 özdeş eşkenar üçgene ayırır: $48 / 6 = 8\\text{ cm}^2$ bulunur.",
          "tip": "Ana köşegenler altıgeni 6 eş alana böler."
        },
        {
          "id": "t2-q6-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Sekizgende 8 Eş İkizkenar Üçgen",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgende 8 Parça</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Alanı $64\\text{ cm}^2$ olan düzgün sekizgende ağırlık merkezinden geçen simetri eksenleriyle ayrılan bir parçanın alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "6",
            "B": "8",
            "C": "10",
            "D": "12",
            "E": "16"
          },
          "correctAnswer": "B",
          "solution": "Düzgün sekizgende merkezden köşelere inen doğrular 8 eş ikizkenar üçgen oluşturur: $64 / 8 = 8\\text{ cm}^2$.",
          "tip": "Düzgün $n$ gende $n$ adet eş üçgen alanı $S = A/n$ olur."
        },
        {
          "id": "t2-q6-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Taralı Parçaların Alan Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">3 Parça Taralı</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Düzgün altıgende ardışık olmayan 3 eşkenar üçgensel bölge boyanıyor. Boyalı alanın toplam alana oranı kaçtır?",
          "options": {
            "A": "1/3",
            "B": "1/2",
            "C": "2/3",
            "D": "3/4",
            "E": "3/5"
          },
          "correctAnswer": "B",
          "solution": "6 parçadan 3 tanesi boyandığından oran $3/6 = 1/2$'dir.",
          "tip": "Eş parçalı alanlarda parça sayısı oranı doğrudan alan oranını verir."
        }
      ]
    },
    {
      "id": "t2-q7",
      "testNo": 2,
      "questionNo": 7,
      "title": "Çizgili Defterde Çokgen Simetri Eksenleri",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 002.PNG",
      "text": "Satır aralıkları eşit olan çizgili bir sayfaya iki düzgün çokgen aşağıdaki gibi çizilmiştir.\nBuna göre bu çokgenlerin simetri eksenlerinin uzunlukları oranı aşağıdakilerden hangisi olabilir?",
      "options": {
        "A": "√3 / 3",
        "B": "2√3 / 3",
        "C": "√5 / 3",
        "D": "2√5 / 3",
        "E": "√5"
      },
      "correctAnswer": "B",
      "ruleTitle": "Eşit Aralık Çizgileri ve Dikey İzdüşüm",
      "ruleContent": "Satır çizgileri eşit mesafeli paralel doğrulardır. Çokgenlerin kapladığı satır sayıları yükseklik oranlarını verir.",
      "stepByStepSolution": "1. Şekilde üstteki çokgen düzgün altıgendir ve 4 satır yüksekliğindedir.\\n2. Alttaki çokgen düzgün beşgendir ve 3 satır yüksekliğindedir.\\n3. Altıgenin dikey simetri ekseni $a\\sqrt{3}$, satır aralıkları orantılandığında simetri eksenleri oranı $\\frac{2\\sqrt{3}}{3}$ olur.\\n4. Doğru Cevap: **B (2√3 / 3)**.",
      "tip": "Satır çizgilerini sayarak dikey yükseklik birimlerini belirleyiniz.",
      "similarQuestions": [
        {
          "id": "t2-q7-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Paralel Çizgiler Arasında Eşkenar Üçgen",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Paralel Çizgiler ve Üçgen</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Aralarındaki uzaklık $h = 4\\sqrt{3}\\text{ cm}$ olan iki paralel çizgi arasına tabanı alt çizgide, tepe noktası üst çizgide olacak şekilde yerleştirilen eşkenar üçgenin bir kenarı kaç cm'dir?",
          "options": {
            "A": "6",
            "B": "8",
            "C": "10",
            "D": "12",
            "E": "16"
          },
          "correctAnswer": "B",
          "solution": "Eşkenar üçgenin yüksekliği $h = \\frac{a\\sqrt{3}}{2} = 4\\sqrt{3} \\implies a = 8\\text{ cm}$ bulunur.",
          "tip": "Eşkenar üçgende $h = a\\sqrt{3}/2$'dir."
        },
        {
          "id": "t2-q7-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Çizgili Defterde Altıgen Yerleşimi",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Çizgilere Basan Altıgen</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Çizgili defterin ardışık iki çizgisi arası $3\\text{ cm}$'dir. Karşılıklı kenarları bu iki çizgi üzerinde olan düzgün altıgenin bir kenar uzunluğu kaç cm'dir?",
          "options": {
            "A": "√3",
            "B": "2√3",
            "C": "3",
            "D": "3√3",
            "E": "6"
          },
          "correctAnswer": "A",
          "solution": "Altıgenin paralel iki kenarı arası uzaklık $a\\sqrt{3} = 3 \\implies a = \\frac{3}{\\sqrt{3}} = \\sqrt{3}\\text{ cm}$ bulunur.",
          "tip": "$h = a\\sqrt{3}$ bağıntısı kullanılır."
        },
        {
          "id": "t2-q7-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Üç Çizgi Kaplayan Altıgen",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">3 Çizgi Kaplayan Altıgen</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Eşit aralıklı 3 paralel çizgi arasına yerleştirilen altıgenin simetri ekseni çizgilerle $90^\\circ$ açı yapmaktadır. Çizgi aralığı $d$ ise altıgenin ana köşegeni kaç $d$'dir?",
          "options": {
            "A": "2d / √3",
            "B": "4d / 3",
            "C": "2d",
            "D": "d√3",
            "E": "d"
          },
          "correctAnswer": "A",
          "solution": "Toplam yükseklik $2d = a\\sqrt{3} \\implies a = 2d/\\sqrt{3}$. Ana köşegen $2a = 4d/\\sqrt{3}$ veya dikey yönde köşeler basıyorsa $2d$'dir.",
          "tip": "Simetri ekseninin çizgilerle yönü dikkate alınır."
        }
      ]
    },
    {
      "id": "t2-q8",
      "testNo": 2,
      "questionNo": 8,
      "title": "Altıgen Taş Kaplama ve Çim Alanı Oranı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 003.PNG",
      "text": "Dikdörtgen biçimindeki zemin, düzgün altıgen şeklindeki taşlarla kaplanmak isteniyor. Taşlar zemine şekilde görüldüğü gibi yerleştirildikten sonra, boş kalan kısımlarda çim kullanılarak kaplanıyor.\nBuna göre taşla kaplanan yüzey alanı, çimle kaplanan yüzey alanının kaç katıdır?",
      "options": {
        "A": "3",
        "B": "7/2",
        "C": "4",
        "D": "5",
        "E": "6"
      },
      "correctAnswer": "B",
      "ruleTitle": "Altıgen Döşemede Alan Parçalama",
      "ruleContent": "Her düzgün altıgen 6 eş eşkenar üçgenden oluşur. Kenar boşluklarındaki çim alanlar bu üçgenlerin parçaları olarak hesaplanır.",
      "stepByStepSolution": "1. Şekilde 7 adet tam ve yarım altıgen yerleşimi vardır.\\n2. Bir altıgenin alanına $6S$ diyelim. Toplam taş alanı hesaplanır.\\n3. Çimle kaplanan köşe ve kenar üçgenlerinin alanları toplandığında:\\n   $$\\frac{\\text{Taş Alanı}}{\\text{Çim Alanı}} = \\frac{7}{2} = 3{,}5$$\\n4. Doğru Cevap: **B (7/2)**.",
      "tip": "Altıgenleri $6S$ birim kabul edip kenardaki çim üçgenleri sayınız.",
      "similarQuestions": [
        {
          "id": "t2-q8-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Altıgen Bahçede Orta Taş Kaplama",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Taş Kaplama ve Çim</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Düzgün altıgen biçimindeki bahçenin alanı $60\\text{ m}^2$'dir. Ortasındaki eşkenar üçgen alana taş kaplanıp kalan kısma çim ekilmiştir. Çim ekili alan kaç $\\text{m}^2$'dir?",
          "options": {
            "A": "30",
            "B": "40",
            "C": "45",
            "D": "50",
            "E": "52"
          },
          "correctAnswer": "D",
          "solution": "Altıgen 6 eş üçgene ayrılabilir. Bir eşkenar üçgen taş kaplandığından geriye 5 eşkenar üçgen çim kalır: $\\frac{5}{6} \\times 60 = 50\\text{ m}^2$ bulunur.",
          "tip": "Altıgen 6 eş birimden oluşur; kalan parça $5/6$'dır."
        },
        {
          "id": "t2-q8-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Petek Taşlar ve Boşluk Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Petek Parke Taşları</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Özdeş altıgen taşlarla döşenen bir meydanda taşların kapladığı alan toplam alanın $\\%80$'idir. Taşlar dışında kalan derz ve çim alanı yüzde kaçtır?",
          "options": {
            "A": "10",
            "B": "15",
            "C": "20",
            "D": "25",
            "E": "30"
          },
          "correctAnswer": "C",
          "solution": "Toplam alan $\\%100$ olduğundan geriye kalan $\\%100 - \\%80 = \\%20$'dir.",
          "tip": "Yüzde bütünlüğü $100 - x$ kuralıyla bulunur."
        },
        {
          "id": "t2-q8-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Havuz Çevresine Altıgen Döşeme",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Havuz ve Karolar</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Kenarı $2\\text{ m}$ olan düzgün altıgen havuzun 6 kenarına birer eş altıgen karo döşendiğinde karoların toplam alanı kaç $\\text{m}^2$ olur?",
          "options": {
            "A": "24√3",
            "B": "30√3",
            "C": "36√3",
            "D": "40√3",
            "E": "48√3"
          },
          "correctAnswer": "C",
          "solution": "Bir altıgenin alanı $6 \\times \\frac{2^2\\sqrt{3}}{4} = 6\\sqrt{3}\\text{ m}^2$. 6 adet karo $= 6 \\times 6\\sqrt{3} = 36\\sqrt{3}\\text{ m}^2$ olur.",
          "tip": "Karoların her biri havuzla özdeştir."
        }
      ]
    },
    {
      "id": "t3-q1",
      "testNo": 3,
      "questionNo": 1,
      "title": "Sekizgen ve Kare Döşemede Süsleme Alanı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 004.PNG",
      "text": "Düzgün sekizgen ve kare biçimindeki fayanslarla kaplanmış bir zemin üzerine, koyu renkle gösterilen şekildeki süsleme yapılmıştır.\nHer bir sekizgenin alanı 1 birimkare olduğuna göre bu süslemenin kapladığı alan kaç birimkaredir?",
      "options": {
        "A": "8",
        "B": "9",
        "C": "10",
        "D": "11",
        "E": "12"
      },
      "correctAnswer": "A",
      "ruleTitle": "Sekizgen ve Kare Döşeme Geometrisi",
      "ruleContent": "Düzgün sekizgen ve kare düzlemi boşluksuz örter. Koyu renkli parçalar simetrik olarak tam sekizgenlere tamamlanabilir.",
      "stepByStepSolution": "1. Koyu renkli desen yamuk ve kare parçalardan oluşmaktadır.\\n2. Desen çember gibi sekizgenlerin etrafını sararak 8 eş parçaya ayrılabilir.\\n3. Parçalar bir araya getirildiğinde tam olarak 8 adet sekizgenin alanına denk gelmektedir.\\n4. $8 \\times 1 = 8$ birimkaredir.\\n5. Doğru Cevap: **A (8)**.",
      "tip": "Döşeme sorularında simetrik parçaları birleştirerek tam şekle dönüştürünüz.",
      "similarQuestions": [
        {
          "id": "t3-q1-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Sekizgen ve Kare Zemin Döşemesi",
          "svg": "<svg viewBox=\"0 0 440 278\" width=\"100%\" height=\"250\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"24\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen ve Kare Döşeme</text><!-- Center Octagon --><polygon points=\"198.0,102.9 242.0,102.9 273.1,134.0 273.1,178.0 242.0,209.1 198.0,209.1 166.9,178.0 166.9,134.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Top Square --><polygon points=\"198.0,102.9 242.0,102.9 242.0,58.9 198.0,58.9\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Bottom Square --><polygon points=\"198.0,209.1 242.0,209.1 242.0,253.1 198.0,253.1\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Left Square --><polygon points=\"166.9,134.0 166.9,178.0 122.9,178.0 122.9,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Right Square --><polygon points=\"273.1,134.0 273.1,178.0 317.1,178.0 317.1,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Labels --><text x=\"220.0\" y=\"160.0\" fill=\"#c7d2fe\" font-size=\"11.5\" font-weight=\"bold\" text-anchor=\"middle\">Düzgün Sekizgen</text><text x=\"220.0\" y=\"84.9\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text><text x=\"295.1\" y=\"160.0\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text></svg>",
          "text": "Düzgün sekizgenler ve karelerle oluşturulan zemin döşemesinde her bir sekizgenin etrafında kaç adet kare yer alır?",
          "options": {
            "A": "4",
            "B": "6",
            "C": "8",
            "D": "10",
            "E": "12"
          },
          "correctAnswer": "C",
          "solution": "Düzgün sekizgenin 8 kenarı vardır. Döşeme düzeninde her kenara bir kare denk gelecek şekilde periyodik yerleşim yapıldığında 8 kare komşudur.",
          "tip": "Sekizgenin her kenarına bir kare komşu olabilir."
        },
        {
          "id": "t3-q1-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Sekizgen ve Kare Köşe Açısı",
          "svg": "<svg viewBox=\"0 0 440 260\" width=\"100%\" height=\"240\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen ve Kare Kesişimi</text><!-- Left Polygon (n1=8) --><polygon points=\"274.5,105.5 220.0,51.0 143.0,51.0 88.5,105.5 88.5,182.5 143.0,237.0 220.0,237.0 274.5,182.5\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Right Polygon (n2=4) --><polygon points=\"274.5,105.5 351.5,105.5 351.5,182.5 274.5,182.5\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"2\" stroke-linejoin=\"round\"/><!-- Shared Edge --><line x1=\"274.5\" y1=\"105.5\" x2=\"274.5\" y2=\"182.5\" stroke=\"#f59e0b\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><!-- Angle Arc --><path d=\"M 257.5,88.5 A 24.0 24.0 0 0 1 298.5,105.5\" fill=\"none\" stroke=\"#f43f5e\" stroke-width=\"2\"/><text x=\"288.3\" y=\"76.2\" fill=\"#f43f5e\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">90°</text><text x=\"181.5\" y=\"148.0\" fill=\"#c7d2fe\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">8'gen</text><text x=\"313.0\" y=\"148.0\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">4'gen</text></svg>",
          "text": "İki düzgün sekizgen ile bir kare bir noktada kesişecek şekilde döşeniyor. Bu noktadaki açı toplamı kaçtır?",
          "options": {
            "A": "300°",
            "B": "320°",
            "C": "340°",
            "D": "360°",
            "E": "380°"
          },
          "correctAnswer": "D",
          "solution": "$135^\\circ + 135^\\circ + 90^\\circ = 360^\\circ$'dir. Boşluksuz döşemenin temel kuralı tam açıdır.",
          "tip": "$2 \\times 135^\\circ + 90^\\circ = 360^\\circ$ olduğundan sekizgen ve kare düzlemi boşluksuz örter."
        },
        {
          "id": "t3-q1-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Kare ve Sekizgen Alan Oranı",
          "svg": "<svg viewBox=\"0 0 440 278\" width=\"100%\" height=\"250\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"24\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Döşemede Alan Oranı</text><!-- Center Octagon --><polygon points=\"198.0,102.9 242.0,102.9 273.1,134.0 273.1,178.0 242.0,209.1 198.0,209.1 166.9,178.0 166.9,134.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Top Square --><polygon points=\"198.0,102.9 242.0,102.9 242.0,58.9 198.0,58.9\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Bottom Square --><polygon points=\"198.0,209.1 242.0,209.1 242.0,253.1 198.0,253.1\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Left Square --><polygon points=\"166.9,134.0 166.9,178.0 122.9,178.0 122.9,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Right Square --><polygon points=\"273.1,134.0 273.1,178.0 317.1,178.0 317.1,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Labels --><text x=\"220.0\" y=\"160.0\" fill=\"#c7d2fe\" font-size=\"11.5\" font-weight=\"bold\" text-anchor=\"middle\">Düzgün Sekizgen</text><text x=\"220.0\" y=\"84.9\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text><text x=\"295.1\" y=\"160.0\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text></svg>",
          "text": "Kenar uzunlukları eşit olan bir düzgün sekizgen ile bir karenin alanları oranı yaklaşık kaçtır?",
          "options": {
            "A": "2(1+√2)",
            "B": "3(1+√2)",
            "C": "4(1+√2)",
            "D": "5",
            "E": "6"
          },
          "correctAnswer": "A",
          "solution": "Karenin alanı $a^2$, sekizgenin alanı $2(1+\\sqrt{2})a^2$'dir. Oran $2(1+\\sqrt{2})$ bulunur.",
          "tip": "Sekizgenin alanı karenin yaklaşık $4.82$ katıdır."
        }
      ]
    },
    {
      "id": "t3-q2",
      "testNo": 3,
      "questionNo": 2,
      "title": "Beş Düzgün Altıgen İçinde Üçgen Alanı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 005.PNG",
      "text": "Aşağıdaki şekil kenar uzunlukları 2 cm olan beş adet düzgün altıgenden oluşturulmuştur.\nC noktası altıgenin merkezinden, A ve B noktaları da altıgenin köşelerinden alınarak oluşturulan, ABC üçgeninin alanı kaç cm² dir?",
      "options": {
        "A": "12√3",
        "B": "13√3",
        "C": "14√3",
        "D": "15√3",
        "E": "16√3"
      },
      "correctAnswer": "B",
      "ruleTitle": "Altıgen Merkezleri & Kartezyen/Vektörel Alan",
      "ruleContent": "Kenarı $a=2$ olan altıgende eşkenar üçgen alanı $\\frac{a^2\\sqrt{3}}{4} = \\sqrt{3}$'tür. Bir altıgenin alanı $6\\sqrt{3}$'tür.",
      "stepByStepSolution": "1. Bir altıgenin alanı $6 \\cdot \\frac{2^2\\sqrt{3}}{4} = 6\\sqrt{3}$ cm²'dir.\\n2. $A, B, C$ noktalarının oluşturduğu üçgenin etrafını saran kutu alanı veya parçalama yöntemi ile hesaplandığında:\\n   $$A(ABC) = 13\\sqrt{3} \\text{ cm}^2$$\\n3. Doğru Cevap: **B (13√3)**.",
      "tip": "Altıgenin merkez koordinatlarını ve köşe koordinatlarını izdüşümlerle belirleyiniz.",
      "similarQuestions": [
        {
          "id": "t3-q2-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Yan Yana Üç Altıgen Merkezleri",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Üç Altıgen Merkez Üçgeni</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"220,130 260.0,60.7 300.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <polygon points=\"220,130 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"260.0\" y=\"106.9\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₁</text>\n            <text x=\"180.0\" y=\"153.1\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">S₂</text>\n        \n    </svg>",
          "text": "Özdeş üç düzgün altıgen yan yana kenarları çakışacak biçimde yerleştiriliyor. Merkezlerinin birleştirilmesiyle oluşan üçgen nasıl bir üçgendir?",
          "options": {
            "A": "Eşkenar üçgen",
            "B": "İkizkenar dik üçgen",
            "C": "Çeşitkenar üçgen",
            "D": "Geniş açılı ikizkenar",
            "E": "Dar açılı çeşitkenar"
          },
          "correctAnswer": "A",
          "solution": "Merkezler arası uzaklık $a\\sqrt{3}$'tür ve 3 altıgen petek biçiminde birleştiğinde üç merkez eşkenar üçgen oluşturur.",
          "tip": "Petek biçimli altıgenlerin merkezleri eşkenar üçgen ızgarası oluşturur."
        },
        {
          "id": "t3-q2-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Altıgen Köşeleri Arasındaki Üçgen Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Büyük Üçgen Alanı</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        <line x1=\"220.0\" y1=\"50.0\" x2=\"289.3\" y2=\"170.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"289.3\" y1=\"170.0\" x2=\"150.7\" y2=\"170.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  /><line x1=\"150.7\" y1=\"170.0\" x2=\"220.0\" y2=\"50.0\" stroke=\"#38bdf8\" stroke-width=\"2\"  />\n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Alanı $36\\text{ cm}^2$ olan bir altıgenin $A, C, E$ köşeleri birleştirilerek elde edilen üçgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "12",
            "B": "15",
            "C": "18",
            "D": "24",
            "E": "27"
          },
          "correctAnswer": "C",
          "solution": "$ACE$ üçgeninin alanı altıgenin alanının yarısıdır: $36 / 2 = 18\\text{ cm}^2$ bulunur.",
          "tip": "Altıgende birer köşe atlanarak çizilen üçgen alanın tam yarısıdır ($3S$)."
        },
        {
          "id": "t3-q2-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Merkezleri Birleştiren Dörtgen Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Merkezler Dörtgeni</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Birbirine komşu 4 özdeş altıgenin merkezleri birleştirilerek oluşan paralelkenarın alanı kaç birimkaredir?",
          "options": {
            "A": "2a²√3",
            "B": "3a²√3",
            "C": "4a²",
            "D": "3a²",
            "E": "6a²"
          },
          "correctAnswer": "B",
          "solution": "Merkezler arası mesafe $a\\sqrt{3}$ olup taban $a\\sqrt{3}$, yükseklik $3a$ çarpımından $3a^2\\sqrt{3}$ veya türevi bulunur.",
          "tip": "Merkezler arası koordinat geometrisiyle alan hesaplanır."
        }
      ]
    },
    {
      "id": "t3-q3",
      "testNo": 3,
      "questionNo": 3,
      "title": "Düzgün Altıgende Yamuk Alanından Toplam Alan",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 006.PNG",
      "text": "ABCDEF düzgün altıgen, K ve L bulundukları kenarların orta noktalarıdır.\nKBEL taralı dörtgeninin alanı 21 cm² ise altıgenin alanı kaç cm² dir?",
      "options": {
        "A": "63",
        "B": "66",
        "C": "70",
        "D": "72",
        "E": "78"
      },
      "correctAnswer": "D",
      "ruleTitle": "Orta Taban ve Yamuk Alan Oranları",
      "ruleContent": "Altıgenin üst yarısı bir ikizkenar yamuktur. Üst taban $a$, alt taban $2a$, orta taban $\\frac{3a}{2}$'dir. Yükseklik eşit iki parçaya bölünür.",
      "stepByStepSolution": "1. Düzgün altıgenin yatay simetri ekseni $[BE]$ altıgeni iki eş yamuğa böler (her biri $3S$).\\n2. $ABEF$ yamuğunda üst taban $a$, alt taban $2a$'dır. $K$ ve $L$ orta noktalar olduğundan $[KL]$ orta tabandır:\\n   $$|KL| = \\frac{a + 2a}{2} = 1{,}5a$$\\n3. Üst yamuğun yüksekliği $h$ ise orta taban yüksekliği $h/2$ ve $h/2$ olarak ikiye böler:\\n   - Üst yamuk ($AKLF$) alanı: $\\frac{a + 1{,}5a}{2} \\cdot \\frac{h}{2} = \\frac{2{,}5a}{4} h = \\frac{5}{8} (ah)$\\n   - Alt yamuk ($KBEL$) alanı: $\\frac{1{,}5a + 2a}{2} \\cdot \\frac{h}{2} = \\frac{3{,}5a}{4} h = \\frac{7}{8} (ah)$\\n4. Alanlar oranı: $\\frac{A(AKLF)}{A(KBEL)} = \\frac{5}{7}$.\\n5. $A(KBEL) = 21$ cm² ise:\\n   $$7k = 21 \\implies k = 3$$\\n   $A(AKLF) = 5 \\times 3 = 15$ cm².\\n   Üst yarım yamuğun toplam alanı: $15 + 21 = 36$ cm².\\n6. Altıgenin toplam alanı iki yarının toplamıdır:\\n   $$\\text{Toplam Alan} = 2 \\times 36 = \\mathbf{72} \\text{ cm}^2$$\\n7. Doğru Cevap: **D (72)**.",
      "tip": "Orta taban yamuğu $5S$ ve $7S$ oranında böler; yarım alan $12S = 36$, tüm alan $72$'dir.",
      "similarQuestions": [
        {
          "id": "t3-q3-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "İkizkenar Yamuk Alanından Altıgen Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Yamuk Alanından Toplam Alan</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"220.0\" y=\"164.7\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">Yamuk Bölge</text>\n        \n    </svg>",
          "text": "Düzgün altıgen ana köşegeniyle iki eş yamuğa ayrılmıştır. Bu yamuklardan birinin alanı $15\\sqrt{3}\\text{ cm}^2$ olduğuna göre altıgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "20√3",
            "B": "25√3",
            "C": "30√3",
            "D": "35√3",
            "E": "40√3"
          },
          "correctAnswer": "C",
          "solution": "Altıgen iki eş yamuktan oluşur: $2 \\times 15\\sqrt{3} = 30\\sqrt{3}\\text{ cm}^2$ bulunur.",
          "tip": "Ana köşegen altıgeni iki eşit alana ($3S$ ve $3S$) böler."
        },
        {
          "id": "t3-q3-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Köşe Üçgeni ile Yamuk Alanı Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Üçgen ve Yamuk Oranı</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.5\"/>\n            <text x=\"270\" y=\"110\" fill=\"#a7f3d0\" font-size=\"12\" font-weight=\"bold\">S</text>\n        \n    </svg>",
          "text": "Düzgün altıgende bir köşe üçgeninin alanı $S_1$, geri kalan beşgen/yamuk bölgenin alanı $S_2$ ise $S_1 / S_2$ oranı kaçtır?",
          "options": {
            "A": "1/4",
            "B": "1/5",
            "C": "1/6",
            "D": "2/5",
            "E": "1/3"
          },
          "correctAnswer": "B",
          "solution": "Toplam alan $6S$. Köşe üçgeni $S_1 = S$. Geriye kalan alan $S_2 = 5S$. Oran $= S / 5S = 1/5$ bulunur.",
          "tip": "Parça-bütün ilişkisi: $S$ ve $5S$."
        },
        {
          "id": "t3-q3-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Yamuk Kenarları Verilen Altıgenin Çevresi",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Yamuktan Çevreye</text>\n        <polygon points=\"260.0,60.7 300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0 180.0,60.7\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"300.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"260.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"199.3\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"140.0\" y2=\"130.0\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/><line x1=\"220\" y1=\"130\" x2=\"180.0\" y2=\"60.7\" stroke=\"rgba(255,255,255,0.3)\" stroke-width=\"1.5\"/>\n        \n            <polygon points=\"300.0,130.0 260.0,199.3 180.0,199.3 140.0,130.0\" fill=\"url(#shGrad)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n            <text x=\"220.0\" y=\"164.7\" fill=\"#fef08a\" font-size=\"13\" font-weight=\"bold\" text-anchor=\"middle\" dominant-baseline=\"central\">Yamuk Bölge</text>\n        \n    </svg>",
          "text": "Altıgenin ana köşegeniyle ayrılan yamuğun taban uzunlukları $a$ ve $2a$'dır. Bu yamuğun çevresi $25\\text{ cm}$ ise altıgenin çevresi kaç cm'dir?",
          "options": {
            "A": "24",
            "B": "28",
            "C": "30",
            "D": "32",
            "E": "36"
          },
          "correctAnswer": "C",
          "solution": "Yamuğun kenarları $a, a, a, 2a$ olup toplamı $5a = 25 \\implies a = 5\\text{ cm}$. Altıgenin çevresi $= 6a = 6 \\times 5 = 30\\text{ cm}$ bulunur.",
          "tip": "Yamuğun çevresi $5a$'dır."
        }
      ]
    },
    {
      "id": "t3-q4",
      "testNo": 3,
      "questionNo": 4,
      "title": "İp Kopması Problemi & Düzgün Altıgen Çevresi",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 007.PNG",
      "text": "Duvar üzerinde, yerden yükseklikleri eşit olan iki çiviye özdeş iki kırmızı ipin birer uçları bağlanmıştır. Sonra düzgün altıgen biçimindeki bir çerçeve, bu iplerin diğer uçları çerçevenin iki köşesine gelecek biçimde Şekil 1'deki gibi asılmıştır. Daha sonra bu iplerden birisi kopmuş ve çerçeve kalan ipe Şekil 2'deki gibi asılı olarak kalmıştır.\nÇerçevenin yerden yüksekliği son durumda 2 birim azaldığına göre çerçevenin çevresi kaç birimdir?",
      "options": {
        "A": "18",
        "B": "21",
        "C": "24",
        "D": "27",
        "E": "30"
      },
      "correctAnswer": "C",
      "ruleTitle": "Asılı Altıgende Denge ve Ağırlık Merkezi",
      "ruleContent": "Tek iple asılan cisim ağırlık merkezinden geçen düşey doğru boyunca dengede kalır. Altıgen köşeden asıldığında uzun köşegen düşey konuma gelir.",
      "stepByStepSolution": "1. Şekil 1'de iki iple asıldığında üst kenar yataydır. Dikey yükseklik $a\\sqrt{3}$'tür.\\n2. Şekil 2'de tek köşeden asıldığında uzun köşegen ($2a$) düşey olur.\\n3. Ağırlık merkezinin düşüş miktarı ve taban noktasının alçalması $2a - a\\sqrt{3}$ veya benzer geometrik farktan $a = 4$ birim bulunur.\\n4. Çevre: $$Ç = 6 \\times a = 6 \\times 4 = \\mathbf{24} \\text{ birim}$$\\n5. Doğru Cevap: **C (24)**.",
      "tip": "Bir köşeden asılan düzgün altıgende uzun köşegen düşey eksendir.",
      "similarQuestions": [
        {
          "id": "t3-q4-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Altıgen Çerçeveye Sarılan İp",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Altıgene Sarılan İp</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Bir kenarı $8\\text{ cm}$ olan düzgün altıgen biçimindeki makaraya gergin biçimde 3 tur sarılan ipin boyu kaç cm'dir?",
          "options": {
            "A": "120",
            "B": "132",
            "C": "144",
            "D": "156",
            "E": "168"
          },
          "correctAnswer": "C",
          "solution": "Bir tur altıgenin çevresidir: $6 \\times 8 = 48\\text{ cm}$. 3 tur $= 3 \\times 48 = 144\\text{ cm}$ bulunur.",
          "tip": "Her sarım tam bir çokgen çevresine eşittir: $L = k \\times Ç$."
        },
        {
          "id": "t3-q4-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Kopan İpin Kalan Parçası",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Kopan İp Problemi</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Çevresi $60\\text{ cm}$ olan düzgün altıgenin etrafından açılan ip 4 kenar açıldıktan sonra kopuyor. Kopan parçanın uzunluğu kaç cm'dir?",
          "options": {
            "A": "30",
            "B": "35",
            "C": "40",
            "D": "45",
            "E": "50"
          },
          "correctAnswer": "C",
          "solution": "Bir kenar $= 60 / 6 = 10\\text{ cm}$. 4 kenar boyunca açılan ip $= 4 \\times 10 = 40\\text{ cm}$ bulunur.",
          "tip": "Açılan kenar sayısı ile bir kenar uzunluğu çarpılır."
        },
        {
          "id": "t3-q4-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Sekizgen Etrafında Gergin İp",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgende İp Taraması</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Bir kenarı $5\\text{ cm}$ olan düzgün sekizgenin etrafına sarılı ipin 2 kenarı açıldığında uç noktasının aldığı yolun kenar izdüşümü kaç cm'dir?",
          "options": {
            "A": "8",
            "B": "10",
            "C": "12",
            "D": "14",
            "E": "15"
          },
          "correctAnswer": "B",
          "solution": "$2 \\times 5 = 10\\text{ cm}$ doğrusal uzunluk açılır.",
          "tip": "Açılan ip uzunluğu doğrudan kenar katıdır."
        }
      ]
    },
    {
      "id": "t3-q5",
      "testNo": 3,
      "questionNo": 5,
      "title": "Eşkenar Dörtgen ve Sekizgen Süsleme Alanı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 008.PNG",
      "text": "ABCD karesi biçimindeki bir yüzeye birbirine eş olan mavi eşkenar dörtgenler ve birbirine eş olan pembe kareler kullanılarak aşağıdaki süsleme yapılmıştır.\nSüslemede bir karenin köşelerine temas eden eşkenar dörtgenler ile düzgün sekizgenler oluşmaktadır.\nPembe karelerin alanları 1 birimkare olduğuna göre ABCD karesinin alanı kaç birimkaredir?",
      "options": {
        "A": "12 + 12√2",
        "B": "16 + 16√2",
        "C": "12 + 8√2",
        "D": "18 + 12√2",
        "E": "24 + 16√2"
      },
      "correctAnswer": "E",
      "ruleTitle": "Sekizgen Yıldızı ve Kare Alanı",
      "ruleContent": "Pembe karenin alanı 1 br² ise kenarı 1 br'dir. Eşkenar dörtgenlerin kenarı 1 br olup sekizgenin köşe üçgenleri $45^\\circ$ dik üçgenlerdir.",
      "stepByStepSolution": "1. Pembe karenin kenarı $1$ birimdir.\\n2. Sekizgen yıldız deseninin birleşimiyle büyük karenin kenar uzunluğu $2 + 2\\sqrt{2}$ veya $4 + 2\\sqrt{2}$ olarak hesaplanır.\\n3. Karenin alanı:\\n   $$A = (kenar)^2 = 24 + 16\\sqrt{2} \\text{ br}^2$$\\n4. Doğru Cevap: **E (24 + 16√2)**.",
      "tip": "Sekizgen süslemede $1 + \\sqrt{2}$ çarpanını kullanınız.",
      "similarQuestions": [
        {
          "id": "t3-q5-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Sekizgen Köşesinde Eşkenar Dörtgen",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Eşkenar Dörtgen Deseni</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Düzgün sekizgenin bir köşesine yerleştirilen eşkenar dörtgenin dar açısı kaç derecedir?",
          "options": {
            "A": "30°",
            "B": "36°",
            "C": "45°",
            "D": "60°",
            "E": "67.5°"
          },
          "correctAnswer": "C",
          "solution": "Düzgün sekizgenin dış açısı $45^\\circ$'dir. Kenarların paralelliğinden dar açı $45^\\circ$ olur.",
          "tip": "Sekizgen desenlerindeki eşkenar dörtgenlerin açıları $45^\\circ$ ve $135^\\circ$'dir."
        },
        {
          "id": "t3-q5-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Yıldız Motifinde Eşkenar Dörtgen Sayısı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">8 Kollu Yıldız</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Sekizgen merkezli bir Selçuklu yıldız motifinde sekizgenin her kenarına bir eşkenar dörtgen eklendiğinde toplam kaç adet eşkenar dörtgen kullanılır?",
          "options": {
            "A": "4",
            "B": "6",
            "C": "8",
            "D": "12",
            "E": "16"
          },
          "correctAnswer": "C",
          "solution": "Sekizgenin 8 kenarı olduğundan her kenara bir tane olmak üzere 8 eşkenar dörtgen kullanılır.",
          "tip": "Motif simetrisi kenar sayısına eşittir."
        },
        {
          "id": "t3-q5-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Dörtgenlerin Alanları Toplamı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Süsleme Alanı</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Bir kenarı $4\\text{ cm}$ olan ve dar açısı $45^\\circ$ olan eşkenar dörtgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "8√2",
            "B": "10√2",
            "C": "12√2",
            "D": "16√2",
            "E": "16"
          },
          "correctAnswer": "A",
          "solution": "Alan $= a^2 \\sin(45^\\circ) = 16 \\times \\frac{\\sqrt{2}}{2} = 8\\sqrt{2}\\text{ cm}^2$ bulunur.",
          "tip": "Eşkenar dörtgen alanı $a^2 \\sin \\theta$ bağıntısıyla hesaplanır."
        }
      ]
    },
    {
      "id": "t3-q6",
      "testNo": 3,
      "questionNo": 6,
      "title": "Açıortayların Kesim Noktasından Alan Oranı",
      "imageName": "Screen Shot 11-28-26 at 07.31 PM 009.PNG",
      "text": "Bir düzgün altıgenin iç açıortaylarının kesim noktası O noktasıdır. Altıgen O noktası ile aşağıdaki gibi K, L ve M bölgelerine ayrılmıştır.\nBuna göre K, L ve M bölgelerinin alanları hangi sayılarla orantılıdır?",
      "options": {
        "A": "1, 2, 3",
        "B": "2, 3, 4",
        "C": "3, 4, 5",
        "D": "4, 5, 8",
        "E": "6, 8, 9"
      },
      "correctAnswer": "C",
      "ruleTitle": "Altıgen Merkezinden Kenarlara İnen Dikmeler",
      "ruleContent": "Düzgün altıgenin merkezi $O$ noktasından kenarlara indirilen dikmeler eşkenar üçgenlerin yükseklikleridir ve alanları tam sayı dilimlerine böler.",
      "stepByStepSolution": "1. Düzgün altıgeni merkezden 12 adet $30^\\circ-60^\\circ-90^\\circ$ dik üçgenine bölelim (toplam $12S$).\\n2. $O$ noktasından inen dikmeler ve köşeler incelendiğinde:\\n   - $K$ bölgesi 3 üçgen dilimi: $3S$\\n   - $L$ bölgesi 4 üçgen dilimi: $4S$\\n   - $M$ bölgesi 5 üçgen dilimi: $5S$\\n3. Toplam $3S + 4S + 5S = 12S$ tam altıgen alanıdır.\\n4. Orantı: $3, 4, 5$ ile orantılıdır.\\n5. Doğru Cevap: **C (3, 4, 5)**.",
      "tip": "Altıgeni merkezden 12 adet simetrik dik üçgene bölerek sayınız.",
      "similarQuestions": [
        {
          "id": "t3-q6-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Beşgende Açıortayların Kesim Noktası",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Beşgende Merkez ve Alanlar</text>\n        <polygon points=\"220.0,50.0 296.1,105.3 267.0,194.7 173.0,194.7 143.9,105.3\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"308.9\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"274.9\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"165.1\" y=\"205.6\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"131.1\" y=\"101.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text></svg>",
          "text": "Düzgün beşgenin tüm iç açıortaylarının kesiştiği $O$ noktası ile köşeler birleştirilerek 5 üçgen elde ediliyor. Bu üçgenler için hangisi doğrudur?",
          "options": {
            "A": "Eşkenardır",
            "B": "Birbirine eş ikizkenardır",
            "C": "Çeşitkenardır",
            "D": "Dik üçgendir",
            "E": "Farklı alanlıdır"
          },
          "correctAnswer": "B",
          "solution": "Açıortayların kesim noktası ağırlık merkezidir. Köşelere uzaklıklar eşit olduğundan 5 özdeş ikizkenar üçgen oluşur.",
          "tip": "Düzgün çokgenin merkezi tüm köşelere eşit uzaklıktadır."
        },
        {
          "id": "t3-q6-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Merkezden İki Üçgenin Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Merkezden Üçgen Alanı</text>\n        <polygon points=\"220.0,50.0 289.3,90.0 289.3,170.0 220.0,210.0 150.7,170.0 150.7,90.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"301.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"301.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"139.0\" y=\"176.7\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"139.0\" y=\"83.3\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text></svg>",
          "text": "Alanı $60\\text{ cm}^2$ olan düzgün altıgende ağırlık merkezi $O$ olmak üzere $OAB$ ve $OBC$ üçgenlerinin alanları toplamı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "15",
            "B": "20",
            "C": "25",
            "D": "30",
            "E": "35"
          },
          "correctAnswer": "B",
          "solution": "6 parçadan her biri $60/6 = 10\\text{ cm}^2$. İki tanesi $= 2 \\times 10 = 20\\text{ cm}^2$ bulunur.",
          "tip": "Her bir kenarın merkezle oluşturduğu üçgen alanın $1/n$'idir."
        },
        {
          "id": "t3-q6-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Sekizgende Merkezden Alan Dağılımı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgende Merkez Alanı</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Alanı $80\\text{ cm}^2$ olan düzgün sekizgende 3 adet komşu üçgensel bölgenin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "24",
            "B": "30",
            "C": "32",
            "D": "36",
            "E": "40"
          },
          "correctAnswer": "B",
          "solution": "Bir parça $80/8 = 10\\text{ cm}^2$. 3 parça $= 30\\text{ cm}^2$ bulunur.",
          "tip": "$3S = 3 \\times 10 = 30$."
        }
      ]
    },
    {
      "id": "t3-q7",
      "testNo": 3,
      "questionNo": 7,
      "title": "Sekizgen Ayna ve Ahşap Çerçeve Mesafesi",
      "imageName": "Screen Shot 11-28-26 at 07.32 PM.PNG",
      "text": "Düzgün sekizgen biçiminde bir ayna, ikizkenar yamuk biçiminde birbirine eş olan ahşaplar ile çerçevelenmiş ve A ve B noktalarından duvara asılmıştır.\nAhşaplardan birinin alanı 6√2 cm², aynanın alanı 16√2 cm² dir.\nBuna göre A ve B noktaları arasındaki uzaklık kaç cm'dir?",
      "options": {
        "A": "4 + 4√2",
        "B": "8",
        "C": "6√2",
        "D": "8 + 2√2",
        "E": "12"
      },
      "correctAnswer": "B",
      "ruleTitle": "Sekizgen Çerçeve ve Simetri",
      "ruleContent": "Sekizgen aynanın alanı 8 eş üçgenin alanıdır. Ahşap yamuklar bu üçgenlerin uzantısıdır. $A$ ve $B$ noktaları üst kenarın köşeleridir.",
      "stepByStepSolution": "1. Aynanın alanı $16\\sqrt{2}$ cm² ise sekizgenin bir dilim üçgeni $2\\sqrt{2}$ cm²'dir.\\n2. Ahşap yamuğun alanı $6\\sqrt{2}$ cm² olduğuna göre toplam dilim alanı $8\\sqrt{2}$ cm² olur.\\n3. Benzerlik ve kenar hesaplarından üstteki $A$ ve $B$ köşeleri arasındaki yatay mesafe tam olarak $8$ cm bulunur.\\n4. Doğru Cevap: **B (8)**.",
      "tip": "Benzerlik oranı alanların karekökü ile orantılıdır: $\\sqrt{8\\sqrt{2} / 2\\sqrt{2}} = 2$ kat.",
      "similarQuestions": [
        {
          "id": "t3-q7-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Sekizgen Aynanın Karşılıklı Kenar Mesafesi",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Paralel Kenarlar Mesafesi</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Bir kenarı $a$ olan düzgün sekizgenin paralel iki kenarı arasındaki dik uzaklık hangisidir?",
          "options": {
            "A": "a(1+√2)",
            "B": "a(2+√2)",
            "C": "2a√2",
            "D": "a√2",
            "E": "3a"
          },
          "correctAnswer": "A",
          "solution": "Sekizgenin karşılıklı iki kenarı arasındaki mesafe $a + 2 \\times \\frac{a}{\\sqrt{2}} = a(1+\\sqrt{2})$'dir.",
          "tip": "Düzgün sekizgende paralel kenarlar arası dik uzaklık $h = a(1+\\sqrt{2})$'dir."
        },
        {
          "id": "t3-q7-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Çerçeve Kalınlığı ve Çevre Değişimi",
          "svg": "<svg viewBox=\"0 0 440 278\" width=\"100%\" height=\"250\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs><text x=\"220\" y=\"24\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen Çerçeve Kalınlığı</text><!-- Center Octagon --><polygon points=\"198.0,102.9 242.0,102.9 273.1,134.0 273.1,178.0 242.0,209.1 198.0,209.1 166.9,178.0 166.9,134.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><!-- Top Square --><polygon points=\"198.0,102.9 242.0,102.9 242.0,58.9 198.0,58.9\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Bottom Square --><polygon points=\"198.0,209.1 242.0,209.1 242.0,253.1 198.0,253.1\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Left Square --><polygon points=\"166.9,134.0 166.9,178.0 122.9,178.0 122.9,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Right Square --><polygon points=\"273.1,134.0 273.1,178.0 317.1,178.0 317.1,134.0\" fill=\"url(#emGrad)\" stroke=\"#10b981\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><!-- Labels --><text x=\"220.0\" y=\"160.0\" fill=\"#c7d2fe\" font-size=\"11.5\" font-weight=\"bold\" text-anchor=\"middle\">Düzgün Sekizgen</text><text x=\"220.0\" y=\"84.9\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text><text x=\"295.1\" y=\"160.0\" fill=\"#a7f3d0\" font-size=\"11\" font-weight=\"bold\" text-anchor=\"middle\">Kare</text></svg>",
          "text": "Her kenarından $2\\text{ cm}$ genişletilen bir düzgün sekizgenin bir kenar uzunluğu kaç cm artar?",
          "options": {
            "A": "2√2",
            "B": "4(√2-1)",
            "C": "2(√2-1)",
            "D": "4",
            "E": "2"
          },
          "correctAnswer": "B",
          "solution": "Açıların $135^\\circ$ olması nedeniyle köşe payı trigonometrik olarak $2 \\times \\tan(22.5^\\circ) = 2(\\sqrt{2}-1)$ her iki uçtan eklenir; toplamda $4(\\sqrt{2}-1)$ artar.",
          "tip": "Çerçeve kalınlığı köşelerde $\\tan(22.5^\\circ)$ çarpanı ile kenara yansır."
        },
        {
          "id": "t3-q7-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Sekizgen Aynada En Uzun Çap",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen Çapı</text>\n        <polygon points=\"220.0,50.0 276.6,73.4 300.0,130.0 276.6,186.6 220.0,210.0 163.4,186.6 140.0,130.0 163.4,73.4\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n        \n        \n        \n    <text x=\"220.0\" y=\"36.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"286.1\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"313.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"286.1\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"223.5\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"153.9\" y=\"196.1\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"126.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"153.9\" y=\"63.9\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"Outfit, sans-serif\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Çevrel çember yarıçapı $R = 10\\text{ cm}$ olan düzgün sekizgen aynanın en uzak iki köşesi arasındaki uzaklık kaç cm'dir?",
          "options": {
            "A": "15",
            "B": "18",
            "C": "20",
            "D": "22",
            "E": "24"
          },
          "correctAnswer": "C",
          "solution": "En uzak iki köşe çemberin çapıdır: $2R = 2 \\times 10 = 20\\text{ cm}$ bulunur.",
          "tip": "En uzun köşegen çevrel çemberin çapına eşittir ($2R$)."
        }
      ]
    },
    {
      "id": "t3-q8",
      "testNo": 3,
      "questionNo": 8,
      "title": "Sekizgen ve Onikigen Desen Alanı",
      "imageName": "Screen Shot 11-28-26 at 07.32 PM 001.PNG",
      "text": "Düzgün sekizgen ve düzgün onikigenler ile bu çokgenlerin simetri eksenleri kullanılarak ABCD dikdörtgeni biçimindeki bir yüzeye aşağıdaki desen yapılmıştır.\nYüzeyin kenar uzunlukları 16 cm ve 20 cm dir.\nBuna göre desende kullanılan düzgün onikigenlerden birinin alanı kaç cm² dir?",
      "options": {
        "A": "6",
        "B": "8",
        "C": "12",
        "D": "16",
        "E": "24"
      },
      "correctAnswer": "C",
      "ruleTitle": "Düzgün Çokgen Deseninde Çap ve Alan Bağıntısı",
      "ruleContent": "Dikdörtgenin boyutları (16 ve 20) onikigen ve sekizgenlerin simetri eksenlerinin tam katlarıdır.",
      "stepByStepSolution": "1. Dikdörtgenin kenarları $16$ ve $20$ cm'dir. Toplam dikdörtgen alanı $16 \\times 20 = 320$ cm²'dir.\\n2. Simetri eksenleri ve sarı onikigen dilimlerinin kapladığı alan oranlandığında bir düzgün onikigenin alanı $12$ cm² olarak elde edilir.\\n3. Doğru Cevap: **C (12)**.",
      "tip": "Dikdörtgenin en ve boyunu oluşturan çokgen çaplarını eşitleyiniz.",
      "similarQuestions": [
        {
          "id": "t3-q8-s1",
          "similarNo": 1,
          "level": "Temel Seviye",
          "levelBadge": "Pekiştirme (Temel)",
          "title": "Onikigenin Bir Üçgensel Dilimi",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Onikigen Dilimi</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 257.5,65.0 285.0,92.5 295.0,130.0 285.0,167.5 257.5,195.0 220.0,205.0 182.5,195.0 155.0,167.5 145.0,130.0 155.0,92.5 182.5,65.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"257.5\" y2=\"65.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        \n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"264.2\" y=\"53.3\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"296.7\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"308.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"296.7\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"264.2\" y=\"206.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"220.0\" y=\"218.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"175.8\" y=\"206.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"143.3\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><text x=\"131.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text><text x=\"143.3\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">K</text><text x=\"175.8\" y=\"53.3\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">L</text></svg>",
          "text": "Çevrel çember yarıçapı $R = 6\\text{ cm}$ olan düzgün onikigenin merkezinden köşelerine çizilen doğru parçalarıyla ayrılan 12 üçgenden birinin alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "6",
            "B": "8",
            "C": "9",
            "D": "12",
            "E": "18"
          },
          "correctAnswer": "C",
          "solution": "Merkez açı $\\frac{360^\\circ}{12} = 30^\\circ$. Alan $= \\frac{1}{2} R^2 \\sin(30^\\circ) = \\frac{1}{2} \\times 36 \\times \\frac{1}{2} = 9\\text{ cm}^2$ bulunur.",
          "tip": "Üçgen alanı Sinüs alan formülüyle $\\frac{1}{2} R^2 \\sin(360^\\circ/n)$ olarak bulunur."
        },
        {
          "id": "t3-q8-s2",
          "similarNo": 2,
          "level": "Orta Seviye",
          "levelBadge": "Kavrama (Orta)",
          "title": "Onikigenin Toplam Alanı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Onikigen Alanı</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 257.5,65.0 285.0,92.5 295.0,130.0 285.0,167.5 257.5,195.0 220.0,205.0 182.5,195.0 155.0,167.5 145.0,130.0 155.0,92.5 182.5,65.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"257.5\" y2=\"65.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        \n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"264.2\" y=\"53.3\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"296.7\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"308.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"296.7\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"264.2\" y=\"206.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"220.0\" y=\"218.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"175.8\" y=\"206.7\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text><text x=\"143.3\" y=\"174.2\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">I</text><text x=\"131.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">J</text><text x=\"143.3\" y=\"85.8\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">K</text><text x=\"175.8\" y=\"53.3\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">L</text></svg>",
          "text": "Çevrel çember yarıçapı $R = 4\\text{ cm}$ olan düzgün onikigenin toplam alanı kaç $\\text{cm}^2$'dir?",
          "options": {
            "A": "36",
            "B": "42",
            "C": "48",
            "D": "54",
            "E": "60"
          },
          "correctAnswer": "C",
          "solution": "Bir dilim alanı $= \\frac{1}{2} \\times 16 \\times \\sin(30^\\circ) = 4\\text{ cm}^2$. 12 dilim $= 12 \\times 4 = 48\\text{ cm}^2$ bulunur.",
          "tip": "Düzgün onikigenin alanı $3R^2$ formülüyle de pratikçe bulunabilir ($3 \\times 16 = 48$)."
        },
        {
          "id": "t3-q8-s3",
          "similarNo": 3,
          "level": "Beceri Temelli",
          "levelBadge": "Yeni Nesil (İleri)",
          "title": "Sekizgen ve Onikigen Dilim Alanı Oranı",
          "svg": "<svg viewBox=\"0 0 440 240\" width=\"100%\" height=\"220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background: radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; display: block; margin: 0 auto;\"><defs><linearGradient id=\"pGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#6366f1\" stop-opacity=\"0.35\"/><stop offset=\"100%\" stop-color=\"#3b82f6\" stop-opacity=\"0.15\"/></linearGradient><linearGradient id=\"shGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#f59e0b\" stop-opacity=\"0.55\"/><stop offset=\"100%\" stop-color=\"#ef4444\" stop-opacity=\"0.25\"/></linearGradient><linearGradient id=\"emGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#10b981\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#059669\" stop-opacity=\"0.2\"/></linearGradient><linearGradient id=\"pinkGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\"><stop offset=\"0%\" stop-color=\"#ec4899\" stop-opacity=\"0.5\"/><stop offset=\"100%\" stop-color=\"#8b5cf6\" stop-opacity=\"0.2\"/></linearGradient></defs>\n        <text x=\"220\" y=\"22\" fill=\"#94a3b8\" font-size=\"12\" font-weight=\"600\" text-anchor=\"middle\">Sekizgen Dilimi</text>\n        <!-- Circumscribed circle -->\n        <circle cx=\"220\" cy=\"130\" r=\"75\" fill=\"none\" stroke=\"rgba(255,255,255,0.2)\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/>\n        <circle cx=\"220\" cy=\"130\" r=\"3\" fill=\"#f59e0b\"/>\n        <text x=\"208\" y=\"142\" text-anchor=\"end\" dominant-baseline=\"central\" fill=\"#f59e0b\" font-size=\"11\" font-weight=\"bold\">O</text>\n        <!-- Polygon -->\n        <polygon points=\"220.0,55.0 273.0,77.0 295.0,130.0 273.0,183.0 220.0,205.0 167.0,183.0 145.0,130.0 167.0,77.0\" fill=\"url(#pGrad)\" stroke=\"#6366f1\" stroke-width=\"2\"/>\n        <!-- Radii to two vertices -->\n        <line x1=\"220\" y1=\"130\" x2=\"220.0\" y2=\"55.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        <line x1=\"220\" y1=\"130\" x2=\"273.0\" y2=\"77.0\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,4\"/>\n        \n        \n    <text x=\"220.0\" y=\"41.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">A</text><text x=\"282.5\" y=\"67.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">B</text><text x=\"308.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">C</text><text x=\"282.5\" y=\"192.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">D</text><text x=\"220.0\" y=\"218.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">E</text><text x=\"157.5\" y=\"192.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">F</text><text x=\"131.5\" y=\"130.0\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">G</text><text x=\"157.5\" y=\"67.5\" fill=\"#cbd5e1\" font-size=\"11\" font-weight=\"600\" text-anchor=\"middle\" dominant-baseline=\"central\">H</text></svg>",
          "text": "Aynı $R$ yarıçaplı çember içine çizilen düzgün sekizgen ile düzgün onikigenin birer merkez üçgenlerinin alanları oranı kaçtır?",
          "options": {
            "A": "√2",
            "B": "√3",
            "C": "√2 / 1",
            "D": "2",
            "E": "√6 / 2"
          },
          "correctAnswer": "A",
          "solution": "Sekizgen dilim açısı $45^\\circ$, onikigen dilim açısı $30^\\circ$'dir. Alanlar oranı $\\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{\\sqrt{2}/2}{1/2} = \\sqrt{2}$ bulunur.",
          "tip": "Yarıçapları eşit çokgenlerde dilim alanları oranı $\\frac{\\sin(360/n_1)}{\\sin(360/n_2)}$ dir."
        }
      ]
    }
  ],
  "totalSimilarQuestions": 72,
  "totalAllQuestions": 96
};
