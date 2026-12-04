window.BOLUM_01_DATA = {
  "title": "Navigasyon • 12. Sınıf Trigonometri Soru Çözüm & Akıllı Tahta",
  "subtitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
  "author": "Oğuz Serdar UZUNLAR",
  "totalExamples": 21,
  "totalQuestions": 84,
  "sections": [
    {
      "id": "01",
      "title": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "examplesCount": 21
    }
  ],
  "examples": [
    {
      "exampleNo": 1,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Özel Açıların Toplam–Fark ile Hesaplanması (15° ve 75°)",
      "page": 1,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$\n**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "**a)** $\\sin 15^\\circ$ &emsp; **b)** $\\tan 75^\\circ$\nifadelerinin eşitini bulunuz.",
      "originalSolution": "**a)** $\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ) = \\sin 45^\\circ \\cos 30^\\circ - \\cos 45^\\circ \\sin 30^\\circ = \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{\\sqrt{3}}{2} - \\dfrac{\\sqrt{2}}{2}\\cdot\\dfrac{1}{2} = \\mathbf{\\dfrac{\\sqrt{6}-\\sqrt{2}}{4}}$.\n**b)** $\\tan 75^\\circ = \\tan(45^\\circ + 30^\\circ) = \\dfrac{1 + \\frac{\\sqrt{3}}{3}}{1 - \\frac{\\sqrt{3}}{3}} = \\dfrac{3+\\sqrt{3}}{3-\\sqrt{3}} = \\mathbf{2+\\sqrt{3}}$.",
      "questions": [
        {
          "id": "t01-ex1-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\cos 15^\\circ$ değerini $\\cos(45^\\circ - 30^\\circ)$ açılımıyla bulunuz.",
          "finalAnswer": "$\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$",
          "acceptedAnswers": [
            "(√6+√2)/4"
          ],
          "solution": "$\\cos(45^\\circ-30^\\circ)=\\cos 45^\\circ\\cos 30^\\circ+\\sin 45^\\circ\\sin 30^\\circ=\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$.",
          "tip": "$\\cos(a-b)$ açılımında ara işaret artıdır.",
          "trap": "Kosinüste aradaki işareti eksi yazmayınız."
        },
        {
          "id": "t01-ex1-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\tan 15^\\circ$ ifadesinin eşiti nedir?",
          "finalAnswer": "$2-\\sqrt{3}$",
          "acceptedAnswers": [
            "2-√3"
          ],
          "solution": "$\\tan(45^\\circ-30^\\circ)=\\dfrac{1-\\frac{1}{\\sqrt{3}}}{1+\\frac{1}{\\sqrt{3}}}=\\dfrac{\\sqrt{3}-1}{\\sqrt{3}+1}=\\mathbf{2-\\sqrt{3}}$.",
          "tip": "Paydayı eşleniği $\\sqrt{3}-1$ ile çarpınız.",
          "trap": "$\\tan 15^\\circ < 1$ olduğundan sonuç $2-\\sqrt{3} \\approx 0{,}27$ olmalıdır."
        },
        {
          "id": "t01-ex1-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin 75^\\circ \\cdot \\cos 75^\\circ$ çarpımı kaçtır?",
          "finalAnswer": "$\\dfrac{1}{4}$",
          "acceptedAnswers": [
            "1/4",
            "0.25"
          ],
          "solution": "$\\sin 75^\\circ = \\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$, $\\cos 75^\\circ = \\dfrac{\\sqrt{6}-\\sqrt{2}}{4}$. Çarpım: $\\dfrac{6-2}{16}=\\mathbf{\\dfrac{1}{4}}$.",
          "tip": "İki kare farkı $(a+b)(a-b)=a^2-b^2$ kullanınız.",
          "trap": "Paydayı $4 \\cdot 4 = 16$ yapmayı unutmayınız."
        },
        {
          "id": "t01-ex1-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\tan 75^\\circ + \\cot 75^\\circ$ toplamının değeri kaçtır?",
          "finalAnswer": "$4$",
          "acceptedAnswers": [
            "4"
          ],
          "solution": "$\\tan 75^\\circ = 2+\\sqrt{3}$ ve $\\cot 75^\\circ = \\tan 15^\\circ = 2-\\sqrt{3}$. Toplam: $(2+\\sqrt{3})+(2-\\sqrt{3})=\\mathbf{4}$.",
          "tip": "Tümler açılarda $\\cot 75^\\circ = \\tan 15^\\circ$ eşliğini kullanınız.",
          "trap": "Köklü terimler birbirini götürür."
        }
      ]
    },
    {
      "exampleNo": 2,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Geniş Açıların Toplam–Fark ile Hesaplanması (105°)",
      "page": 1,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\cos 105^\\circ$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$\\cos 105^\\circ = \\cos(60^\\circ + 45^\\circ) = \\cos 60^\\circ\\cos 45^\\circ - \\sin 60^\\circ\\sin 45^\\circ = \\dfrac{1}{2}\\cdot\\dfrac{\\sqrt{2}}{2} - \\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{\\sqrt{2}}{2} = \\mathbf{\\dfrac{\\sqrt{2}-\\sqrt{6}}{4}}$.",
      "questions": [
        {
          "id": "t01-ex2-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 105^\\circ$ ifadesinin eşitini bulunuz.",
          "finalAnswer": "$\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$",
          "acceptedAnswers": [
            "(√6+√2)/4"
          ],
          "solution": "$\\sin(60^\\circ+45^\\circ)=\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{\\sqrt{2}}{2}+\\dfrac{1}{2}\\cdot\\dfrac{\\sqrt{2}}{2}=\\mathbf{\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}}$.",
          "tip": "II. bölgede sinüs pozitiftir.",
          "trap": "İşareti eksi yapmayınız."
        },
        {
          "id": "t01-ex2-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\tan 105^\\circ$ değeri kaçtır?",
          "finalAnswer": "$-2-\\sqrt{3}$",
          "acceptedAnswers": [
            "-2-√3"
          ],
          "solution": "$\\tan(60^\\circ+45^\\circ)=\\dfrac{\\sqrt{3}+1}{1-\\sqrt{3}}=\\mathbf{-2-\\sqrt{3}}$.",
          "tip": "II. bölgede tanjant negatiftir.",
          "trap": "Paydadaki $1-\\sqrt{3}$ ifadesi negatiftir, işarete dikkat ediniz."
        },
        {
          "id": "t01-ex2-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos 105^\\circ + \\sin 15^\\circ$ toplamı kaçtır?",
          "finalAnswer": "$0$",
          "acceptedAnswers": [
            "0"
          ],
          "solution": "$\\cos 105^\\circ = \\dfrac{\\sqrt{2}-\\sqrt{6}}{4}$ ve $\\sin 15^\\circ = \\dfrac{\\sqrt{6}-\\sqrt{2}}{4}$. Toplam $\\mathbf{0}$.",
          "tip": "$\\cos(90^\\circ+15^\\circ)=-\\sin 15^\\circ$ indirgemesiyle de anında 0 görülür.",
          "trap": "İşaretlerin zıt olduğuna dikkat ediniz."
        },
        {
          "id": "t01-ex2-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos 165^\\circ$ ifadesinin eşitini bulunuz.",
          "finalAnswer": "$-\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}$",
          "acceptedAnswers": [
            "-(√6+√2)/4"
          ],
          "solution": "$\\cos 165^\\circ = -\\cos 15^\\circ = \\mathbf{-\\dfrac{\\sqrt{6}+\\sqrt{2}}{4}}$.",
          "tip": "Önce $180^\\circ - 15^\\circ$ indirgemesi yapınız.",
          "trap": "II. bölgede kosinüs eksidir."
        }
      ]
    },
    {
      "exampleNo": 3,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Sinüs Toplam Formülünü Tersten Okuma",
      "page": 2,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\sin 25^\\circ \\cdot \\cos 5^\\circ + \\cos 25^\\circ \\cdot \\sin 5^\\circ$\nifadesinin eşitini bulunuz.",
      "originalSolution": "$\\sin(25^\\circ + 5^\\circ) = \\sin 30^\\circ = \\mathbf{\\dfrac{1}{2}}$.",
      "questions": [
        {
          "id": "t01-ex3-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 40^\\circ \\cdot \\cos 5^\\circ + \\cos 40^\\circ \\cdot \\sin 5^\\circ$ ifadesi kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{2}}{2}$",
          "acceptedAnswers": [
            "√2/2"
          ],
          "solution": "$\\sin(40^\\circ+5^\\circ)=\\sin 45^\\circ=\\mathbf{\\dfrac{\\sqrt{2}}{2}}$.",
          "tip": "sin·cos + cos·sin kalıbı $\\sin(a+b)$'dir.",
          "trap": "Açıları toplayınız."
        },
        {
          "id": "t01-ex3-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin 70^\\circ \\cdot \\cos 10^\\circ - \\cos 70^\\circ \\cdot \\sin 10^\\circ$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{3}}{2}$",
          "acceptedAnswers": [
            "√3/2"
          ],
          "solution": "$\\sin(70^\\circ-10^\\circ)=\\sin 60^\\circ=\\mathbf{\\dfrac{\\sqrt{3}}{2}}$.",
          "tip": "Arada eksi varsa $\\sin(a-b)$ olur.",
          "trap": "$70^\\circ - 10^\\circ = 60^\\circ$."
        },
        {
          "id": "t01-ex3-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos 42^\\circ \\cdot \\cos 18^\\circ - \\sin 42^\\circ \\cdot \\sin 18^\\circ$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "$\\cos(42^\\circ+18^\\circ)=\\cos 60^\\circ=\\mathbf{\\dfrac{1}{2}}$.",
          "tip": "cos·cos − sin·sin kalıbı $\\cos(a+b)$'dir!",
          "trap": "Kosinüste eksi işareti toplama dönüşür."
        },
        {
          "id": "t01-ex3-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos 80^\\circ \\cdot \\cos 35^\\circ + \\sin 80^\\circ \\cdot \\sin 35^\\circ$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{2}}{2}$",
          "acceptedAnswers": [
            "√2/2"
          ],
          "solution": "$\\cos(80^\\circ-35^\\circ)=\\cos 45^\\circ=\\mathbf{\\dfrac{\\sqrt{2}}{2}}$.",
          "tip": "cos·cos + sin·sin kalıbı $\\cos(a-b)$'dir.",
          "trap": "Kosinüste artı işareti farka dönüşür."
        }
      ]
    },
    {
      "exampleNo": 4,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Kesirli İfadelerde Toplam–Fark Sadeleştirmesi",
      "page": 2,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\dfrac{\\sin 10^\\circ \\cdot \\cos 40^\\circ + \\cos 10^\\circ \\cdot \\sin 40^\\circ}{\\cos 50^\\circ \\cdot \\cos 10^\\circ + \\sin 50^\\circ \\cdot \\sin 10^\\circ}$\nifadesinin eşitini bulunuz.",
      "originalSolution": "Pay: $\\sin(10^\\circ+40^\\circ)=\\sin 50^\\circ$.\nPayda: $\\cos(50^\\circ-10^\\circ)=\\cos 40^\\circ$.\n$50^\\circ+40^\\circ=90^\\circ \\implies \\sin 50^\\circ = \\cos 40^\\circ$ olduğundan sonuç $\\mathbf{1}$'dir.",
      "questions": [
        {
          "id": "t01-ex4-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{\\sin 20^\\circ \\cos 15^\\circ + \\cos 20^\\circ \\sin 15^\\circ}{\\cos 70^\\circ \\cos 15^\\circ + \\sin 70^\\circ \\sin 15^\\circ}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\sin 35^\\circ$, payda $\\cos 55^\\circ = \\sin 35^\\circ$. Oran $\\mathbf{1}$.",
          "tip": "Tümler açılarda $\\sin\\alpha = \\cos(90^\\circ-\\alpha)$ olur.",
          "trap": "Paydadaki işaret artı olduğu için fark alınız."
        },
        {
          "id": "t01-ex4-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{\\sin 55^\\circ \\cos 25^\\circ - \\cos 55^\\circ \\sin 25^\\circ}{\\cos 20^\\circ \\cos 40^\\circ - \\sin 20^\\circ \\sin 40^\\circ}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\sin 30^\\circ = \\frac{1}{2}$, payda $\\cos 60^\\circ = \\frac{1}{2}$. Sonuç $\\mathbf{1}$.",
          "tip": "Payı ve paydayı ayrı ayrı toparlayınız.",
          "trap": "Paydada eksi işareti açıları toplar ($20+40=60$)."
        },
        {
          "id": "t01-ex4-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{\\sin 40^\\circ \\cos 20^\\circ + \\cos 40^\\circ \\sin 20^\\circ}{\\cos 40^\\circ \\cos 20^\\circ - \\sin 40^\\circ \\sin 20^\\circ}$ kaçtır?",
          "finalAnswer": "$\\sqrt{3}$",
          "acceptedAnswers": [
            "√3"
          ],
          "solution": "$\\dfrac{\\sin 60^\\circ}{\\cos 60^\\circ} = \\tan 60^\\circ = \\mathbf{\\sqrt{3}}$.",
          "tip": "Pay $\\sin 60^\\circ$, payda $\\cos 60^\\circ$ olur.",
          "trap": "$\\tan 60^\\circ = \\sqrt{3}$ değerini karıştırmayınız."
        },
        {
          "id": "t01-ex4-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{\\sin 70^\\circ \\cos 10^\\circ - \\cos 70^\\circ \\sin 10^\\circ}{\\cos 50^\\circ \\cos 20^\\circ + \\sin 50^\\circ \\sin 20^\\circ}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\sin 60^\\circ$, payda $\\cos 30^\\circ = \\sin 60^\\circ$. Sonuç $\\mathbf{1}$.",
          "tip": "$60^\\circ + 30^\\circ = 90^\\circ$ tümler ilişkisini görünüz.",
          "trap": "İşaretleri dikkatli kontrol ediniz."
        }
      ]
    },
    {
      "exampleNo": 5,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "İndirgeme ile Gizlenmiş Toplam–Fark İfadeleri",
      "page": 3,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\sin 20^\\circ \\cdot \\cos 40^\\circ + \\cos 50^\\circ \\cdot \\sin 110^\\circ$\nifadesinin eşitini bulunuz.",
      "originalSolution": "$\\cos 50^\\circ = \\sin 40^\\circ$ ve $\\sin 110^\\circ = \\sin(90^\\circ+20^\\circ) = \\cos 20^\\circ$.\nYerine yazılınca: $\\sin 20^\\circ\\cos 40^\\circ + \\cos 20^\\circ\\sin 40^\\circ = \\sin(20^\\circ+40^\\circ) = \\sin 60^\\circ = \\mathbf{\\dfrac{\\sqrt{3}}{2}}$.",
      "questions": [
        {
          "id": "t01-ex5-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 10^\\circ \\cos 20^\\circ + \\cos 70^\\circ \\sin 100^\\circ$ ifadesi kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "$\\cos 70^\\circ = \\sin 20^\\circ$, $\\sin 100^\\circ = \\cos 10^\\circ$. İfade $\\sin(10^\\circ+20^\\circ)=\\sin 30^\\circ=\\mathbf{\\dfrac{1}{2}}$.",
          "tip": "$\\sin(90^\\circ+\\alpha)=\\cos\\alpha$ dönüşümünü kullanınız.",
          "trap": "II. bölgede sinüs pozitiftir, işaret değişmez."
        },
        {
          "id": "t01-ex5-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cos 25^\\circ \\cos 20^\\circ - \\sin 155^\\circ \\cos 70^\\circ$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{2}}{2}$",
          "acceptedAnswers": [
            "√2/2"
          ],
          "solution": "$\\sin 155^\\circ = \\sin 25^\\circ$, $\\cos 70^\\circ = \\sin 20^\\circ$. İfade $\\cos(25^\\circ+20^\\circ)=\\cos 45^\\circ=\\mathbf{\\dfrac{\\sqrt{2}}{2}}$.",
          "tip": "Bütünler açıda $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$.",
          "trap": "Tümler dönüşümde $70^\\circ \\to 20^\\circ$."
        },
        {
          "id": "t01-ex5-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin 35^\\circ \\cos 10^\\circ + \\sin 125^\\circ \\cos 80^\\circ$ kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{2}}{2}$",
          "acceptedAnswers": [
            "√2/2"
          ],
          "solution": "$\\sin 125^\\circ = \\cos 35^\\circ$, $\\cos 80^\\circ = \\sin 10^\\circ$. Toplam $\\sin(35^\\circ+10^\\circ)=\\sin 45^\\circ=\\mathbf{\\dfrac{\\sqrt{2}}{2}}$.",
          "tip": "Önce büyük açıları dar açıya çeviriniz.",
          "trap": "$125^\\circ = 90^\\circ + 35^\\circ$."
        },
        {
          "id": "t01-ex5-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos 140^\\circ \\cdot \\cos 20^\\circ + \\sin 40^\\circ \\cdot \\sin 20^\\circ$ ifadesinin eşiti nedir?",
          "finalAnswer": "$-\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "-1/2",
            "-0.5"
          ],
          "solution": "$\\cos 140^\\circ = -\\cos 40^\\circ$ olduğundan ifade $-(\\cos 40^\\circ\\cos 20^\\circ - \\sin 40^\\circ\\sin 20^\\circ) = -\\cos(40^\\circ+20^\\circ) = -\\cos 60^\\circ = \\mathbf{-\\dfrac{1}{2}}$.",
          "tip": "$\\cos 140^\\circ = -\\cos 40^\\circ$ işaretine dikkat ediniz.",
          "trap": "Önce eksi parantezine alınız."
        }
      ]
    },
    {
      "exampleNo": 6,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Tanjant Toplam–Fark Formülünde İşaret Düzenleme",
      "page": 3,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "$\\dfrac{\\tan 40^\\circ + \\tan 20^\\circ}{\\tan 40^\\circ \\cdot \\tan 20^\\circ - 1}$\nifadesinin eşitini bulunuz.",
      "originalSolution": "Payda $1 - \\tan 40^\\circ\\tan 20^\\circ$ ifadesinin eksilisidir:\n$$\\dfrac{\\tan 40^\\circ + \\tan 20^\\circ}{-(1 - \\tan 40^\\circ\\tan 20^\\circ)} = -\\tan(40^\\circ+20^\\circ) = -\\tan 60^\\circ = \\mathbf{-\\sqrt{3}}.$$",
      "questions": [
        {
          "id": "t01-ex6-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{\\tan 25^\\circ + \\tan 20^\\circ}{1 - \\tan 25^\\circ \\tan 20^\\circ}$ ifadesi kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\tan(25^\\circ+20^\\circ)=\\tan 45^\\circ=\\mathbf{1}$.",
          "tip": "Doğrudan $\\tan(a+b)$ kalıbıdır.",
          "trap": "Paydada $1 - \\tan a\\tan b$ sırasına dikkat ediniz."
        },
        {
          "id": "t01-ex6-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{\\tan 70^\\circ - \\tan 10^\\circ}{1 + \\tan 70^\\circ \\tan 10^\\circ}$ kaçtır?",
          "finalAnswer": "$\\sqrt{3}$",
          "acceptedAnswers": [
            "√3"
          ],
          "solution": "$\\tan(70^\\circ-10^\\circ)=\\tan 60^\\circ=\\mathbf{\\sqrt{3}}$.",
          "tip": "Doğrudan $\\tan(a-b)$ kalıbıdır.",
          "trap": "Açıları çıkarınız: $70-10=60$."
        },
        {
          "id": "t01-ex6-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{\\tan 35^\\circ + \\tan 10^\\circ}{\\tan 35^\\circ \\tan 10^\\circ - 1}$ kaçtır?",
          "finalAnswer": "$-1$",
          "acceptedAnswers": [
            "-1"
          ],
          "solution": "$-\\tan(35^\\circ+10^\\circ) = -\\tan 45^\\circ = \\mathbf{-1}$.",
          "tip": "Paydadaki sıra ters olduğu için başa eksi gelir.",
          "trap": "Eksi işaretini unutmayınız!"
        },
        {
          "id": "t01-ex6-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\tan 20^\\circ + \\tan 25^\\circ + \\tan 20^\\circ \\cdot \\tan 25^\\circ$ işleminin sonucu kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\tan(20^\\circ+25^\\circ)=\\tan 45^\\circ=1 \\implies \\dfrac{\\tan 20^\\circ+\\tan 25^\\circ}{1-\\tan 20^\\circ\\tan 25^\\circ}=1 \\implies \\tan 20^\\circ+\\tan 25^\\circ+\\tan 20^\\circ\\tan 25^\\circ = \\mathbf{1}$.",
          "tip": "İçler–dışlar çarpımı ile kalıbı hemen görünüz.",
          "trap": "Toplamları $45^\\circ$ olan her iki açı için bu ifade daima $1$'dir!"
        }
      ]
    },
    {
      "exampleNo": 7,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Dik Üçgen Yardımıyla Toplam–Fark Hesabı",
      "page": 4,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$x$ ve $y$ dar açı olmak üzere,\n$$\\sin x = \\dfrac{3}{5}, \\quad \\sin y = \\dfrac{5}{13}$$\nolduğuna göre, $\\cos(x+y)$ değerini bulunuz.",
      "originalSolution": "$x$ ve $y$ dar açı olduğundan 3-4-5 ve 5-12-13 dik üçgenlerinden $\\cos x = \\dfrac{4}{5}$, $\\cos y = \\dfrac{12}{13}$ bulunur.\n$$\\cos(x+y) = \\cos x\\cos y - \\sin x\\sin y = \\dfrac{4}{5}\\cdot\\dfrac{12}{13} - \\dfrac{3}{5}\\cdot\\dfrac{5}{13} = \\dfrac{48-15}{65} = \\mathbf{\\dfrac{33}{65}}.$$",
      "questions": [
        {
          "id": "t01-ex7-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$x, y$ dar açı, $\\sin x = \\frac{3}{5}$ ve $\\sin y = \\frac{5}{13}$ ise $\\sin(x+y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{56}{65}$",
          "acceptedAnswers": [
            "56/65"
          ],
          "solution": "$\\sin(x+y)=\\frac{3}{5}\\cdot\\frac{12}{13}+\\frac{4}{5}\\cdot\\frac{5}{13}=\\dfrac{36+20}{65}=\\mathbf{\\dfrac{56}{65}}$.",
          "tip": "3-4-5 ve 5-12-13 üçgenlerini kullanınız.",
          "trap": "Çarpımları doğru eşleştiriniz."
        },
        {
          "id": "t01-ex7-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$x, y$ dar açı, $\\cos x = \\frac{4}{5}$ ve $\\cos y = \\frac{8}{17}$ ise $\\cos(x-y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{77}{85}$",
          "acceptedAnswers": [
            "77/85"
          ],
          "solution": "$\\sin x = \\frac{3}{5}$, $\\sin y = \\frac{15}{17}$. $\\cos(x-y)=\\frac{4}{5}\\cdot\\frac{8}{17}+\\frac{3}{5}\\cdot\\frac{15}{17}=\\dfrac{32+45}{85}=\\mathbf{\\dfrac{77}{85}}$.",
          "tip": "8-15-17 dik üçgenini hatırlayınız.",
          "trap": "$\\cos(x-y)$'de aradaki işaret artıdır."
        },
        {
          "id": "t01-ex7-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$x$ dar açı, $y$ II. bölge açısı ve $\\sin x = \\frac{3}{5}$, $\\sin y = \\frac{5}{13}$ ise $\\cos(x+y)$ kaçtır?",
          "finalAnswer": "$-\\dfrac{63}{65}$",
          "acceptedAnswers": [
            "-63/65"
          ],
          "solution": "$\\cos x = \\frac{4}{5}$, $y$ II. bölgede olduğundan $\\cos y = -\\frac{12}{13}$. $\\cos(x+y) = \\frac{4}{5}(-\\frac{12}{13}) - \\frac{3}{5}\\cdot\\frac{5}{13} = \\mathbf{-\\dfrac{63}{65}}$.",
          "tip": "Bölge işaretine mutlaka bakınız!",
          "trap": "$y$ II. bölgede iken $\\cos y$ negatiftir."
        },
        {
          "id": "t01-ex7-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$x, y$ dar açı, $\\tan x = \\frac{3}{4}$ ve $\\tan y = \\frac{5}{12}$ ise $\\sin(x-y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{16}{65}$",
          "acceptedAnswers": [
            "16/65"
          ],
          "solution": "$\\sin x=\\frac{3}{5}, \\cos x=\\frac{4}{5}, \\sin y=\\frac{5}{13}, \\cos y=\\frac{12}{13}$. $\\sin(x-y)=\\frac{36-20}{65}=\\mathbf{\\dfrac{16}{65}}$.",
          "tip": "Önce sin ve cos değerlerini dik üçgenden okuyunuz.",
          "trap": "Sırayı karıştırmayınız: $\\sin x\\cos y - \\cos x\\sin y$."
        }
      ]
    },
    {
      "exampleNo": 8,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Tanjant Fark Formülünden Bilinmeyen Açıyı Bulma",
      "page": 4,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "$\\tan x = \\dfrac{1}{2}, \\quad \\tan(x - y) = 4$\nolduğuna göre, $\\cot y$ değerini bulunuz.",
      "originalSolution": "$y = x - (x - y)$ yazarak $\\tan y$'yi doğrudan bulabiliriz:\n$$\\tan y = \\tan\\bigl(x - (x-y)\\bigr) = \\dfrac{\\frac{1}{2} - 4}{1 + \\frac{1}{2}\\cdot 4} = \\dfrac{-\\frac{7}{2}}{3} = -\\dfrac{7}{6} \\implies \\cot y = \\mathbf{-\\dfrac{6}{7}}.$$",
      "questions": [
        {
          "id": "t01-ex8-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\tan x = 2$ ve $\\tan(x+y) = 5$ ise $\\tan y$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{11}$",
          "acceptedAnswers": [
            "3/11"
          ],
          "solution": "$y=(x+y)-x \\implies \\tan y = \\dfrac{5-2}{1+5\\cdot 2} = \\mathbf{\\dfrac{3}{11}}$.",
          "tip": "$y = (x+y) - x$ şeklinde yazmak denklem çözmekten çok daha hızlıdır!",
          "trap": "İşaretlere dikkat ediniz."
        },
        {
          "id": "t01-ex8-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\tan x = \\frac{1}{3}$ ve $\\tan(x-y) = 2$ ise $\\cot y$ kaçtır?",
          "finalAnswer": "$-\\dfrac{1}{1}$",
          "acceptedAnswers": [
            "-1"
          ],
          "solution": "$\\tan y = \\dfrac{\\frac{1}{3}-2}{1+\\frac{2}{3}} = \\dfrac{-5/3}{5/3} = -1 \\implies \\cot y = \\mathbf{-1}$.",
          "tip": "$y = x - (x-y)$ özdeşliğini kullanınız.",
          "trap": "Son adımda $\\tan y$'yi ters çevirip $\\cot y$ almayı unutmayınız."
        },
        {
          "id": "t01-ex8-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cot x = 3$ ve $\\tan(x+y) = 2$ ise $\\tan y$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\tan x = \\frac{1}{3}$. $\\tan y = \\dfrac{2 - \\frac{1}{3}}{1 + 2\\cdot\\frac{1}{3}} = \\dfrac{5/3}{5/3} = \\mathbf{1}$.",
          "tip": "Önce $\\cot x = 3 \\implies \\tan x = 1/3$ yazınız.",
          "trap": "$\\cot$ ile $\\tan$'ı karıştırmayınız."
        },
        {
          "id": "t01-ex8-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\tan(x+y) = 3$ ve $\\tan(x-y) = 2$ ise $\\tan(2y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{7}$",
          "acceptedAnswers": [
            "1/7"
          ],
          "solution": "$2y = (x+y)-(x-y) \\implies \\tan(2y)=\\dfrac{3-2}{1+3\\cdot 2}=\\mathbf{\\dfrac{1}{7}}$.",
          "tip": "Açıyı verilen iki açının farkı olarak yazınız.",
          "trap": "Paydada $1 + 6 = 7$ olur."
        }
      ]
    },
    {
      "exampleNo": 9,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Kare Alıp Toplama ile Toplam–Fark Bulma",
      "page": 5,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\sin x + \\cos y = \\dfrac{1}{2}$\n$\\cos x + \\sin y = \\dfrac{1}{3}$\nolduğuna göre, $\\sin(x+y)$ değerini bulunuz.",
      "originalSolution": "Her iki eşitliğin karesini alıp taraf tarafa toplayalım:\n$(\\sin^2 x + \\cos^2 x) + (\\cos^2 y + \\sin^2 y) + 2(\\sin x\\cos y + \\cos x\\sin y) = \\dfrac{1}{4} + \\dfrac{1}{9}$\n$2 + 2\\sin(x+y) = \\dfrac{13}{36} \\implies 2\\sin(x+y) = -\\dfrac{59}{36} \\implies \\sin(x+y) = \\mathbf{-\\dfrac{59}{72}}$.",
      "questions": [
        {
          "id": "t01-ex9-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin x + \\cos y = 1$ ve $\\cos x + \\sin y = 1$ ise $\\sin(x+y)$ kaçtır?",
          "finalAnswer": "$0$",
          "acceptedAnswers": [
            "0"
          ],
          "solution": "Kareler toplamı: $2 + 2\\sin(x+y) = 1 + 1 = 2 \\implies \\sin(x+y) = \\mathbf{0}$.",
          "tip": "$\\sin^2 x + \\cos^2 x = 1$ özdeşliği toplamı $2$'ye indirir.",
          "trap": "İki kat çarpımı ($2\\sin(x+y)$) unutmayınız."
        },
        {
          "id": "t01-ex9-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin x + \\sin y = 1$ ve $\\cos x + \\cos y = \\sqrt{2}$ ise $\\cos(x-y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "Kareler toplamı: $2 + 2(\\cos x\\cos y + \\sin x\\sin y) = 1 + 2 = 3 \\implies 2\\cos(x-y)=1 \\implies \\mathbf{\\dfrac{1}{2}}$.",
          "tip": "Burada çapraz terimler $\\cos(x-y)$ oluşturur!",
          "trap": "$\\cos(x+y)$ değil $\\cos(x-y)$ olduğuna dikkat ediniz."
        },
        {
          "id": "t01-ex9-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin x - \\cos y = \\frac{1}{2}$ ve $\\cos x - \\sin y = \\frac{\\sqrt{3}}{2}$ ise $\\sin(x+y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "$2 - 2\\sin(x+y) = \\frac{1}{4} + \\frac{3}{4} = 1 \\implies 2\\sin(x+y) = 1 \\implies \\mathbf{\\dfrac{1}{2}}$.",
          "tip": "Arada eksi varken kareler toplamında $-2\\sin(x+y)$ gelir.",
          "trap": "İşareti eksi almayı unutmayınız."
        },
        {
          "id": "t01-ex9-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos x - \\cos y = \\frac{1}{2}$ ve $\\sin x + \\sin y = \\frac{1}{2}$ ise $\\cos(x+y)$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "3/4",
            "0.75"
          ],
          "solution": "$2 - 2\\cos x\\cos y + 2\\sin x\\sin y = \\frac{1}{2} \\implies 2 - 2\\cos(x+y) = \\frac{1}{2} \\implies \\cos(x+y) = \\mathbf{\\dfrac{3}{4}}$.",
          "tip": "$-2\\cos x\\cos y + 2\\sin x\\sin y = -2\\cos(x+y)$ eşliğine dikkat ediniz.",
          "trap": "Birinde eksi diğerinde artı varsa $\\cos(x+y)$ çıkar."
        }
      ]
    },
    {
      "exampleNo": 10,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "45° İçeren Tanjant Toplam–Fark İfadeleri",
      "page": 5,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "$\\cot x = m$ olmak üzere,\n$$\\tan(45^\\circ - x)$$\nifadesinin $m$ türünden eşitini bulunuz.",
      "originalSolution": "$\\cot x = m \\implies \\tan x = \\dfrac{1}{m}$.\n$$\\tan(45^\\circ - x) = \\dfrac{\\tan 45^\\circ - \\tan x}{1 + \\tan 45^\\circ\\tan x} = \\dfrac{1 - \\frac{1}{m}}{1 + \\frac{1}{m}} = \\mathbf{\\dfrac{m-1}{m+1}}.$$",
      "questions": [
        {
          "id": "t01-ex10-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\tan x = 3$ ise $\\tan(45^\\circ + x)$ kaçtır?",
          "finalAnswer": "$-2$",
          "acceptedAnswers": [
            "-2"
          ],
          "solution": "$\\dfrac{1+3}{1-3} = \\dfrac{4}{-2} = \\mathbf{-2}$.",
          "tip": "$\\tan 45^\\circ = 1$ olduğunu yerine koyunuz.",
          "trap": "Paydada $1 - 3 = -2$ işaretine dikkat ediniz."
        },
        {
          "id": "t01-ex10-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cot x = 4$ ise $\\tan(45^\\circ - x)$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{5}$",
          "acceptedAnswers": [
            "3/5",
            "0.6"
          ],
          "solution": "$\\dfrac{m-1}{m+1} = \\dfrac{4-1}{4+1} = \\mathbf{\\dfrac{3}{5}}$.",
          "tip": "Pay ve paydayı $m$ ile genişletiniz.",
          "trap": "$\\tan x = 1/4$ kullanınız."
        },
        {
          "id": "t01-ex10-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\tan(45^\\circ + x) = 5$ olduğuna göre $\\cot x$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{2}$",
          "acceptedAnswers": [
            "3/2",
            "1.5"
          ],
          "solution": "$\\dfrac{1+\\tan x}{1-\\tan x} = 5 \\implies 1+\\tan x = 5 - 5\\tan x \\implies 6\\tan x = 4 \\implies \\tan x = \\frac{2}{3} \\implies \\cot x = \\mathbf{\\dfrac{3}{2}}$.",
          "tip": "İçler–dışlar çarpımı ile önce $\\tan x$'i bulunuz.",
          "trap": "Sorunun $\\cot x$'i sorduğuna dikkat ediniz."
        },
        {
          "id": "t01-ex10-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{\\cos x - \\sin x}{\\cos x + \\sin x}$ ifadesinin $\\tan(45^\\circ - x)$ cinsinden eşiti nedir?",
          "finalAnswer": "$\\tan(45^\\circ - x)$",
          "acceptedAnswers": [
            "tan(45-x)",
            "tan(45°-x)"
          ],
          "solution": "Pay ve paydayı $\\cos x$'e bölersek $\\dfrac{1 - \\tan x}{1 + \\tan x} = \\mathbf{\\tan(45^\\circ - x)}$.",
          "tip": "Pay ve paydayı $\\cos x$'e bölme tekniği çok sık çıkar!",
          "trap": "İşaret sırasına dikkat ediniz."
        }
      ]
    },
    {
      "exampleNo": 11,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "45° İçeren Sinüs–Kosinüs Açılımları",
      "page": 6,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\cos(45^\\circ + x) = \\dfrac{\\sqrt{2}}{6}$\nolduğuna göre, $\\cos x - \\sin x$ farkı kaçtır?",
      "originalSolution": "$\\cos(45^\\circ + x) = \\cos 45^\\circ\\cos x - \\sin 45^\\circ\\sin x = \\dfrac{\\sqrt{2}}{2}(\\cos x - \\sin x) = \\dfrac{\\sqrt{2}}{6}$.\nHer iki taraf $\\dfrac{\\sqrt{2}}{2}$ ile bölünürse $\\cos x - \\sin x = \\mathbf{\\dfrac{1}{3}}$.",
      "questions": [
        {
          "id": "t01-ex11-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin(45^\\circ + x) = \\dfrac{\\sqrt{2}}{4}$ ise $\\cos x + \\sin x$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "$\\frac{\\sqrt{2}}{2}(\\cos x + \\sin x) = \\frac{\\sqrt{2}}{4} \\implies \\cos x + \\sin x = \\mathbf{\\dfrac{1}{2}}$.",
          "tip": "$\\sin 45^\\circ = \\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ ortak parantezini kullanınız.",
          "trap": "Paydadaki 2'yi karşıya çarpı olarak atınız."
        },
        {
          "id": "t01-ex11-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cos(45^\\circ - x) = \\dfrac{\\sqrt{2}}{5}$ ise $\\cos x + \\sin x$ kaçtır?",
          "finalAnswer": "$\\dfrac{2}{5}$",
          "acceptedAnswers": [
            "2/5",
            "0.4"
          ],
          "solution": "$\\frac{\\sqrt{2}}{2}(\\cos x + \\sin x) = \\frac{\\sqrt{2}}{5} \\implies \\cos x + \\sin x = \\mathbf{\\dfrac{2}{5}}$.",
          "tip": "$\\cos(45^\\circ-x)$ açılımında arada artı vardır.",
          "trap": "$\\sqrt{2}$'ler sadeleşir."
        },
        {
          "id": "t01-ex11-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos(45^\\circ + x) = \\dfrac{\\sqrt{2}}{4}$ ise $\\sin x \\cdot \\cos x$ çarpımı kaçtır?",
          "finalAnswer": "$\\dfrac{3}{8}$",
          "acceptedAnswers": [
            "3/8",
            "0.375"
          ],
          "solution": "$\\cos x - \\sin x = \\frac{1}{2}$. Karesi: $1 - 2\\sin x\\cos x = \\frac{1}{4} \\implies \\sin x\\cos x = \\mathbf{\\dfrac{3}{8}}$.",
          "tip": "Önce $\\cos x - \\sin x$'i bulup karesini alınız.",
          "trap": "$(\\cos x - \\sin x)^2 = 1 - 2\\sin x\\cos x$."
        },
        {
          "id": "t01-ex11-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\sin(x - 45^\\circ) = \\dfrac{1}{\\sqrt{2}}$ ise $\\sin x - \\cos x$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\frac{\\sqrt{2}}{2}(\\sin x - \\cos x) = \\frac{\\sqrt{2}}{2} \\implies \\sin x - \\cos x = \\mathbf{1}$.",
          "tip": "$\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ eşliğini kullanınız.",
          "trap": "İşaret sırasına ($\\sin x - \\cos x$) dikkat ediniz."
        }
      ]
    },
    {
      "exampleNo": 12,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Üçgende İç Açılar Toplamı (A+B+C = 180°) ve Tanjant",
      "page": 6,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "Bir $ABC$ üçgeninde\n$$\\tan\\widehat{A} = \\dfrac{1}{5}, \\quad \\tan\\widehat{B} = \\dfrac{3}{4}$$\nolduğuna göre, $\\cot\\widehat{C}$ kaçtır?",
      "originalSolution": "$A + B + C = 180^\\circ \\implies C = 180^\\circ - (A+B) \\implies \\tan C = -\\tan(A+B)$.\n$\\tan(A+B) = \\dfrac{\\frac{1}{5}+\\frac{3}{4}}{1 - \\frac{1}{5}\\cdot\\frac{3}{4}} = \\dfrac{19/20}{17/20} = \\dfrac{19}{17}$.\nBuradan $\\tan C = -\\dfrac{19}{17} \\implies \\cot C = \\mathbf{-\\dfrac{17}{19}}$.",
      "questions": [
        {
          "id": "t01-ex12-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Bir $ABC$ üçgeninde $\\tan A = 2$ ve $\\tan B = 3$ ise $\\tan C$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\tan(A+B)=\\dfrac{2+3}{1-6}=-1 \\implies \\tan C = -(-1) = \\mathbf{1}$.",
          "tip": "$\\tan C = -\\tan(A+B)$ formülünde iki eksi artı yapar!",
          "trap": "İşareti eksi bırakmayınız ($C = 45^\\circ$)."
        },
        {
          "id": "t01-ex12-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Bir $ABC$ üçgeninde $\\tan A = \\frac{1}{2}$ ve $\\tan B = \\frac{1}{3}$ ise $m(\\widehat{C})$ kaç derecedir?",
          "finalAnswer": "$135^\\circ$",
          "acceptedAnswers": [
            "135",
            "135°"
          ],
          "solution": "$\\tan(A+B) = \\dfrac{1/2+1/3}{1-1/6} = 1 \\implies A+B = 45^\\circ \\implies C = 180^\\circ - 45^\\circ = \\mathbf{135^\\circ}$.",
          "tip": "$\\tan(A+B)=1$ ise $A+B=45^\\circ$'dir.",
          "trap": "$C$'yi $45^\\circ$ değil $135^\\circ$ alınız!"
        },
        {
          "id": "t01-ex12-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Bir $ABC$ üçgeninde $\\tan A = 1$ ve $\\tan B = 2$ ise $\\cot C$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{3}$",
          "acceptedAnswers": [
            "1/3"
          ],
          "solution": "$\\tan(A+B) = \\dfrac{1+2}{1-2} = -3 \\implies \\tan C = 3 \\implies \\cot C = \\mathbf{\\dfrac{1}{3}}$.",
          "tip": "Önce $\\tan C$'yi bulup sonra tersini alınız.",
          "trap": "$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$ özdeşliğini de kullanabilirsiniz!"
        },
        {
          "id": "t01-ex12-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Bir $ABC$ üçgeninde $\\tan A + \\tan B + \\tan C = 6$ ve $\\tan A = 2$ ise $\\tan B \\cdot \\tan C$ kaçtır?",
          "finalAnswer": "$3$",
          "acceptedAnswers": [
            "3"
          ],
          "solution": "Üçgende $\\tan A + \\tan B + \\tan C = \\tan A \\cdot \\tan B \\cdot \\tan C$ olduğundan $6 = 2 \\cdot \\tan B\\tan C \\implies \\tan B\\tan C = \\mathbf{3}$.",
          "tip": "Üçgende toplam = çarpım özdeşliği $\\tan(A+B)=-\\tan C$'den gelir!",
          "trap": "Bunu ezberlemeden 1 satırda türetebilirsiniz."
        }
      ]
    },
    {
      "exampleNo": 13,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Radyan Cinsinden Verilen Açılarda Toplam–Fark ve Tümlerlik",
      "page": 7,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$20x = \\pi$ olmak üzere,\n$$\\dfrac{\\sin 5x \\cdot \\cos 2x + \\cos 5x \\cdot \\sin 2x}{\\cos 3x}$$\nifadesinin eşitini bulunuz.",
      "originalSolution": "Pay: $\\sin(5x + 2x) = \\sin 7x$.\n$20x = \\pi \\implies 10x = \\dfrac{\\pi}{2}$ olduğundan $7x + 3x = \\dfrac{\\pi}{2}$ (tümler açılar!).\nDolayısıyla $\\sin 7x = \\cos 3x \\implies \\dfrac{\\sin 7x}{\\cos 3x} = \\mathbf{1}$.",
      "questions": [
        {
          "id": "t01-ex13-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$12x = \\pi$ olmak üzere $\\dfrac{\\sin 4x\\cos x + \\cos 4x\\sin x}{\\cos x}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\sin 5x$. $6x = \\frac{\\pi}{2} \\implies 5x + x = \\frac{\\pi}{2} \\implies \\sin 5x = \\cos x$. Sonuç $\\mathbf{1}$.",
          "tip": "Her zaman $\\frac{\\pi}{2}$'ye karşılık gelen $kx$ değerini yazınız.",
          "trap": "$12x=\\pi \\implies 6x = \\pi/2$."
        },
        {
          "id": "t01-ex13-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$16x = \\pi$ olmak üzere $\\dfrac{\\cos 5x\\cos 2x - \\sin 5x\\sin 2x}{\\sin x}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\cos 7x$. $8x = \\frac{\\pi}{2} \\implies 7x + x = \\frac{\\pi}{2} \\implies \\cos 7x = \\sin x$. Sonuç $\\mathbf{1}$.",
          "tip": "Paydaki işaret eksi olduğundan $\\cos(5x+2x)=\\cos 7x$ olur.",
          "trap": "İşaretleri karıştırmayınız."
        },
        {
          "id": "t01-ex13-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$18x = \\pi$ olmak üzere $\\dfrac{\\sin 11x\\cos 4x - \\cos 11x\\sin 4x}{\\cos 2x}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\sin 7x$. $9x = \\frac{\\pi}{2} \\implies 7x + 2x = \\frac{\\pi}{2} \\implies \\sin 7x = \\cos 2x$. Sonuç $\\mathbf{1}$.",
          "tip": "$11x - 4x = 7x$ ve $7x + 2x = 9x = \\pi/2$.",
          "trap": "Paydaki fark formülüne dikkat ediniz."
        },
        {
          "id": "t01-ex13-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$10x = \\pi$ olmak üzere $\\dfrac{\\sin 6x\\cos x + \\cos 6x\\sin x}{\\sin 3x}$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "Pay $\\sin 7x$. $7x + 3x = 10x = \\pi$ (bütünler açılar!) $\\implies \\sin 7x = \\sin 3x$. Sonuç $\\mathbf{1}$.",
          "tip": "Toplamları $\\pi$ olan açıların sinüsleri eşittir!",
          "trap": "Kosinüste bütünler açılar zıt işaretli, sinüste aynı işaretlidir."
        }
      ]
    },
    {
      "exampleNo": 14,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Açıları Toplayıp Çıkararak Hedef Açıyı Oluşturma",
      "page": 7,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "$\\cot(m - n) = 5$\n$\\cot(m + n) = 7$\nolduğuna göre, $\\cot(2m)$ kaçtır?",
      "originalSolution": "$2m = (m - n) + (m + n)$ olduğundan kotanjant toplam formülü uygulanır:\n$$\\cot(2m) = \\dfrac{\\cot(m-n)\\cdot\\cot(m+n) - 1}{\\cot(m-n) + \\cot(m+n)} = \\dfrac{5\\cdot 7 - 1}{5 + 7} = \\dfrac{34}{12} = \\mathbf{\\dfrac{17}{6}}.$$",
      "questions": [
        {
          "id": "t01-ex14-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\cot(m-n) = 5$ ve $\\cot(m+n) = 7$ ise $\\cot(2n)$ kaçtır?",
          "finalAnswer": "$-18$",
          "acceptedAnswers": [
            "-18"
          ],
          "solution": "$2n = (m+n)-(m-n) \\implies \\cot(2n) = \\dfrac{7\\cdot 5 + 1}{5 - 7} = \\dfrac{36}{-2} = \\mathbf{-18}$.",
          "tip": "$\\cot(a-b)=\\frac{\\cot a\\cot b + 1}{\\cot b - \\cot a}$ formülünde payda sırasına dikkat ediniz!",
          "trap": "Payda $\\cot b - \\cot a$'dır, $\\cot a - \\cot b$ değil!"
        },
        {
          "id": "t01-ex14-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\tan(a+b) = 4$ ve $\\tan(a-b) = 2$ ise $\\tan(2a)$ kaçtır?",
          "finalAnswer": "$-\\dfrac{6}{7}$",
          "acceptedAnswers": [
            "-6/7"
          ],
          "solution": "$2a = (a+b)+(a-b) \\implies \\tan(2a) = \\dfrac{4+2}{1-4\\cdot 2} = \\mathbf{-\\dfrac{6}{7}}$.",
          "tip": "Verilen iki açıyı toplayınca $b$'ler yok olur.",
          "trap": "Paydada $1 - 8 = -7$."
        },
        {
          "id": "t01-ex14-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cot(x+y) = 3$ ve $\\cot(x-y) = 2$ ise $\\tan(2x)$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\cot(2x) = \\dfrac{3\\cdot 2 - 1}{3 + 2} = \\dfrac{5}{5} = 1 \\implies \\tan(2x) = \\mathbf{1}$.",
          "tip": "İsterseniz $\\tan(x+y)=\\frac{1}{3}, \\tan(x-y)=\\frac{1}{2}$ ile de çözebilirsiniz.",
          "trap": "Sonucun $\\tan(2x)$ istendiğine dikkat ediniz."
        },
        {
          "id": "t01-ex14-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\tan(2x - y) = 3$ ve $\\tan(x + y) = 2$ ise $\\cot(3x)$ kaçtır?",
          "finalAnswer": "$-1$",
          "acceptedAnswers": [
            "-1"
          ],
          "solution": "$3x = (2x-y)+(x+y) \\implies \\tan(3x) = \\dfrac{3+2}{1-6} = -1 \\implies \\cot(3x) = \\mathbf{-1}$.",
          "tip": "İki açıyı toplayınca $y$'lerin yok olduğunu görünüz.",
          "trap": "$\\cot = 1/\\tan$."
        }
      ]
    },
    {
      "exampleNo": 15,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "a·sin x + b·cos x Tipi İfadeleri Tek Fonksiyona Çevirme (√3 Katsayısı)",
      "page": 8,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "$\\dfrac{\\sin 5^\\circ + \\sqrt{3} \\cdot \\cos 5^\\circ}{\\cos 25^\\circ}$\nifadesinin eşitini bulunuz.",
      "originalSolution": "Payı $2$ parantezine alalım ($\\frac{1}{2}=\\cos 60^\\circ$, $\\frac{\\sqrt{3}}{2}=\\sin 60^\\circ$):\n$$\\dfrac{2\\left(\\frac{1}{2}\\sin 5^\\circ + \\frac{\\sqrt{3}}{2}\\cos 5^\\circ\\right)}{\\cos 25^\\circ} = \\dfrac{2\\sin(5^\\circ + 60^\\circ)}{\\cos 25^\\circ} = \\dfrac{2\\sin 65^\\circ}{\\cos 25^\\circ} = \\mathbf{2}.$$",
      "questions": [
        {
          "id": "t01-ex15-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{\\sqrt{3}\\sin 10^\\circ + \\cos 10^\\circ}{\\sin 40^\\circ}$ ifadesi kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\dfrac{2(\\cos 30^\\circ\\sin 10^\\circ + \\sin 30^\\circ\\cos 10^\\circ)}{\\sin 40^\\circ} = \\dfrac{2\\sin 40^\\circ}{\\sin 40^\\circ} = \\mathbf{2}$.",
          "tip": "$\\sqrt{3} = \\tan 60^\\circ = \\frac{\\sin 60^\\circ}{\\cos 60^\\circ}$ yazmak da aynı sonucu verir!",
          "trap": "Baştaki $2$ çarpanını unutmayınız."
        },
        {
          "id": "t01-ex15-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{\\sin 20^\\circ + \\cos 20^\\circ}{\\sin 65^\\circ}$ değeri kaçtır?",
          "finalAnswer": "$\\sqrt{2}$",
          "acceptedAnswers": [
            "√2"
          ],
          "solution": "$\\dfrac{\\sqrt{2}(\\frac{\\sqrt{2}}{2}\\sin 20^\\circ + \\frac{\\sqrt{2}}{2}\\cos 20^\\circ)}{\\sin 65^\\circ} = \\dfrac{\\sqrt{2}\\sin 65^\\circ}{\\sin 65^\\circ} = \\mathbf{\\sqrt{2}}$.",
          "tip": "Katsayılar $1$ ve $1$ ise $\\sqrt{1^2+1^2}=\\sqrt{2}$ parantezine alınır.",
          "trap": "$\\frac{\\sqrt{2}}{2}=\\cos 45^\\circ=\\sin 45^\\circ$."
        },
        {
          "id": "t01-ex15-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{\\sqrt{3}\\cos 15^\\circ - \\sin 15^\\circ}{\\cos 45^\\circ}$ kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\dfrac{2(\\cos 30^\\circ\\cos 15^\\circ - \\sin 30^\\circ\\sin 15^\\circ)}{\\cos 45^\\circ} = \\dfrac{2\\cos 45^\\circ}{\\cos 45^\\circ} = \\mathbf{2}$.",
          "tip": "Kosinüs toplam açılımında aradaki işaret eksidir.",
          "trap": "$30^\\circ + 15^\\circ = 45^\\circ$."
        },
        {
          "id": "t01-ex15-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{\\sin 12^\\circ - \\sqrt{3}\\cos 12^\\circ}{\\sin 48^\\circ}$ ifadesi kaçtır?",
          "finalAnswer": "$-2$",
          "acceptedAnswers": [
            "-2"
          ],
          "solution": "$\\dfrac{2\\sin(12^\\circ-60^\\circ)}{\\sin 48^\\circ} = \\dfrac{2\\sin(-48^\\circ)}{\\sin 48^\\circ} = \\mathbf{-2}$.",
          "tip": "$\\sin(-\\alpha) = -\\sin\\alpha$ tek fonksiyon özelliğini kullanınız.",
          "trap": "Eksi işaretini gözden kaçırmayınız!"
        }
      ]
    },
    {
      "exampleNo": 16,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Birim Kareli Zeminde Toplam–Fark Uygulaması",
      "page": 8,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 240 165\" width=\"220\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><g stroke=\"#38bdf8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"><line x1=\"30\" y1=\"25\" x2=\"210\" y2=\"25\"/><line x1=\"30\" y1=\"80\" x2=\"210\" y2=\"80\"/><line x1=\"30\" y1=\"135\" x2=\"210\" y2=\"135\"/><line x1=\"30\" y1=\"25\" x2=\"30\" y2=\"135\"/><line x1=\"90\" y1=\"25\" x2=\"90\" y2=\"135\"/><line x1=\"150\" y1=\"25\" x2=\"150\" y2=\"135\"/><line x1=\"210\" y1=\"25\" x2=\"210\" y2=\"135\"/></g><polyline points=\"30,135 150,25 210,135\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 134,40 A 22,22 0 0,0 160,44\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><text x=\"142\" y=\"57\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">x</text><text x=\"24\" y=\"152\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"146\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"206\" y=\"152\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>Birim karelerden oluşan şekilde $m(\\widehat{ABC}) = x$ olduğuna göre, $\\cot x$ değerini bulunuz.",
      "originalSolution": "$B$ köşesinden $AC$ tabanına inilen dikme $x$ açısını $\\alpha$ ve $\\beta$ olarak ikiye böler ($x = \\alpha + \\beta$).\nSol dik üçgende $\\tan\\alpha = \\dfrac{2}{2} = 1$, sağ dik üçgende $\\tan\\beta = \\dfrac{1}{2}$.\n$$\\tan x = \\tan(\\alpha+\\beta) = \\dfrac{1 + \\frac{1}{2}}{1 - 1\\cdot\\frac{1}{2}} = \\dfrac{3/2}{1/2} = 3 \\implies \\cot x = \\mathbf{\\dfrac{1}{3}}.$$",
      "questions": [
        {
          "id": "t01-ex16-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Birim kareli zeminde $x = \\alpha + \\beta$ açısı için $\\tan\\alpha = 1$ ve $\\tan\\beta = \\frac{1}{3}$ ise $\\tan x$ kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\tan(\\alpha+\\beta)=\\dfrac{1+1/3}{1-1/3}=\\dfrac{4/3}{2/3}=\\mathbf{2}$.",
          "tip": "Açıyı dik üçgenlerin içine gelecek şekilde bölünüz.",
          "trap": "Pay ve paydayı $3$ ile genişletmek işlemi hızlandırır."
        },
        {
          "id": "t01-ex16-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Örnek 16'daki birim kareli şekil $3\\times 3$ olsaydı ($|BH|=3, |AH|=2, |HC|=1$), $\\tan x$ kaç olurdu?",
          "finalAnswer": "$\\dfrac{9}{7}$",
          "acceptedAnswers": [
            "9/7"
          ],
          "solution": "$\\tan\\alpha=\\frac{2}{3}, \\tan\\beta=\\frac{1}{3} \\implies \\tan x = \\dfrac{2/3+1/3}{1-2/9}=\\dfrac{1}{7/9}=\\mathbf{\\dfrac{9}{7}}$.",
          "tip": "Karşı/Komşu oranlarını dikme ayağından okuyunuz.",
          "trap": "Yüksekliği komşu kenar olarak alınız."
        },
        {
          "id": "t01-ex16-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Birim kareli zeminde $A(0,0), B(3,2), C(4,0)$ noktaları için $\\tan(\\widehat{ABC})$ kaçtır?",
          "finalAnswer": "$8$",
          "acceptedAnswers": [
            "8"
          ],
          "solution": "$|BH|=2, |AH|=3, |HC|=1 \\implies \\tan\\alpha=\\frac{3}{2}, \\tan\\beta=\\frac{1}{2}$. $\\tan x = \\dfrac{3/2+1/2}{1-3/4}=\\dfrac{2}{1/4}=\\mathbf{8}$.",
          "tip": "Köşe koordinatlarından yatay ve düşey uzunlukları çıkarınız.",
          "trap": "$1 - \\frac{3}{4} = \\frac{1}{4}$."
        },
        {
          "id": "t01-ex16-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 16'daki şekilde $\\sin x$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{3\\sqrt{10}}{10}$",
          "acceptedAnswers": [
            "3√10/10",
            "3/√10"
          ],
          "solution": "$\\tan x = 3$ olduğundan dik kenarları $3$ ve $1$, hipotenüsü $\\sqrt{10}$ olan üçgenden $\\sin x = \\dfrac{3}{\\sqrt{10}} = \\mathbf{\\dfrac{3\\sqrt{10}}{10}}$.",
          "tip": "Önce $\\tan x$'i bulup dik üçgen çiziniz.",
          "trap": "$x$ dar açı olduğundan sinüs pozitiftir."
        }
      ]
    },
    {
      "exampleNo": 17,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Kare İçinde Köşegen Açısı (45°) ile Fark Formülü",
      "page": 9,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 210 185\" width=\"195\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"25\" width=\"130\" height=\"130\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"30\" y1=\"155\" x2=\"160\" y2=\"25\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"30\" y1=\"155\" x2=\"160\" y2=\"101\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M 55,130 A 35,35 0 0,1 63,141\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"64\" y=\"138\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">x</text><text x=\"22\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"157\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"157\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"22\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"168\" y=\"105\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">E</text><text x=\"168\" y=\"68\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">7</text><text x=\"168\" y=\"133\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">5</text></svg></div>Şekilde $ABCD$ kare, $m(\\widehat{CAE}) = x$, $|BE| = 5\\text{ br}$, $|EC| = 7\\text{ br}$ olduğuna göre, $\\tan x$ değerini bulunuz.",
      "originalSolution": "Karenin bir kenarı $|AB| = |BC| = 5 + 7 = 12\\text{ br}$. Köşegen $AC$ olduğu için $m(\\widehat{CAB}) = 45^\\circ$.\n$m(\\widehat{EAB}) = \\alpha$ dersek $\\tan\\alpha = \\dfrac{5}{12}$ ve $x = 45^\\circ - \\alpha$ olur.\n$$\\tan x = \\tan(45^\\circ - \\alpha) = \\dfrac{1 - \\frac{5}{12}}{1 + \\frac{5}{12}} = \\dfrac{7/12}{17/12} = \\mathbf{\\dfrac{7}{17}}.$$",
      "questions": [
        {
          "id": "t01-ex17-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Bir $ABCD$ karesinde $E \\in [BC]$, $|BE|=3$, $|EC|=5$ ise $\\tan(\\widehat{CAE})$ kaçtır?",
          "finalAnswer": "$\\dfrac{5}{11}$",
          "acceptedAnswers": [
            "5/11"
          ],
          "solution": "Kenar $8$, $\\tan\\alpha=\\frac{3}{8}$, $\\tan(45^\\circ-\\alpha)=\\dfrac{1-3/8}{1+3/8}=\\mathbf{\\dfrac{5}{11}}$.",
          "tip": "Karede köşegen $45^\\circ$ açıortaydır.",
          "trap": "$|AB|=|BE|+|EC|$ toplamını doğru alınız."
        },
        {
          "id": "t01-ex17-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Bir $ABCD$ karesinde $E \\in [BC]$, $|BE|=1$, $|EC|=2$ ise $\\cot(\\widehat{CAE})$ kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\tan\\alpha=\\frac{1}{3} \\implies \\tan x = \\dfrac{1-1/3}{1+1/3}=\\frac{1}{2} \\implies \\cot x = \\mathbf{2}$.",
          "tip": "Önce $\\tan x$'i bulup tersini alınız.",
          "trap": "$\\tan x$ yerine $\\cot x$ istendiğine dikkat ediniz."
        },
        {
          "id": "t01-ex17-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Bir $ABCD$ karesinde $E \\in [BC]$ ve $\\tan(\\widehat{CAE}) = \\frac{1}{3}$ olduğuna göre $\\dfrac{|BE|}{|EC|}$ oranı kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\dfrac{1-\\tan\\alpha}{1+\\tan\\alpha}=\\frac{1}{3} \\implies \\tan\\alpha = \\frac{1}{2} \\implies |BE|=\\frac{a}{2}, |EC|=\\frac{a}{2} \\implies \\mathbf{1}$.",
          "tip": "Karenin kenarına $a$ deyip $\\tan\\alpha = |BE|/a$ yazınız.",
          "trap": "$|EC| = a - |BE|$."
        },
        {
          "id": "t01-ex17-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 17'deki karede $\\sin x$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{7\\sqrt{2}}{26}$",
          "acceptedAnswers": [
            "7√2/26"
          ],
          "solution": "$|AE|=13$ (5-12-13), $|AC|=12\\sqrt{2}$. Veya $\\tan x=\\frac{7}{17} \\implies \\text{hip}=\\sqrt{49+289}=\\sqrt{338}=13\\sqrt{2} \\implies \\sin x = \\dfrac{7}{13\\sqrt{2}}=\\mathbf{\\dfrac{7\\sqrt{2}}{26}}$.",
          "tip": "$\\sqrt{338} = \\sqrt{169\\cdot 2} = 13\\sqrt{2}$ sadeleştirmesi çok şıktır!",
          "trap": "Paydayı rasyonelleştiriniz."
        }
      ]
    },
    {
      "exampleNo": 18,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Dik Yamukta Doğru Açı (180°) ve Özel Dik Üçgenlerle Sinüs",
      "page": 9,
      "ruleSummary": "**Sinüs ve Kosinüs Toplam–Fark Formülleri:**\n$\\sin(a + b) = \\sin a \\cdot \\cos b + \\cos a \\cdot \\sin b$\n$\\sin(a - b) = \\sin a \\cdot \\cos b - \\cos a \\cdot \\sin b$\n$\\cos(a + b) = \\cos a \\cdot \\cos b - \\sin a \\cdot \\sin b$\n$\\cos(a - b) = \\cos a \\cdot \\cos b + \\sin a \\cdot \\sin b$",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 230 185\" width=\"210\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"35,25 85,25 195,155 35,155\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"62\" x2=\"85\" y2=\"25\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><line x1=\"35\" y1=\"62\" x2=\"195\" y2=\"155\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"25\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/><rect x=\"35\" y=\"145\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/><path d=\"M 52,49 A 22,22 0 0,1 54,73\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"60\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">α</text><text x=\"28\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"82\" y=\"18\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"18\" y=\"66\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">E</text><text x=\"28\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"193\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"56\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">4</text><text x=\"20\" y=\"47\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">3</text><text x=\"20\" y=\"112\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">8</text><text x=\"112\" y=\"172\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">15</text></svg></div>Şekilde $[AD] \\perp [DC]$, $[AD] \\perp [AB]$, $m(\\widehat{BEC}) = \\alpha$, $|ED|=3$, $|DC|=4$, $|EA|=8$, $|AB|=15$ br olduğuna göre, $\\sin\\alpha$ değerini bulunuz.",
      "originalSolution": "$\\triangle EDC$ 3-4-5 dik üçgeni ($\\sin\\beta=\\frac{4}{5}, \\cos\\beta=\\frac{3}{5}$) ve $\\triangle EAB$ 8-15-17 dik üçgeni ($\\sin\\theta=\\frac{15}{17}, \\cos\\theta=\\frac{8}{17}$).\n$E$ köşesinde doğru açı: $\\alpha + \\beta + \\theta = 180^\\circ \\implies \\sin\\alpha = \\sin(\\beta+\\theta)$.\n$$\\sin\\alpha = \\dfrac{4}{5}\\cdot\\dfrac{8}{17} + \\dfrac{3}{5}\\cdot\\dfrac{15}{17} = \\dfrac{32 + 45}{85} = \\mathbf{\\dfrac{77}{85}}.$$",
      "questions": [
        {
          "id": "t01-ex18-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Örnek 18'deki şekilde $\\cos\\alpha$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{36}{85}$",
          "acceptedAnswers": [
            "36/85"
          ],
          "solution": "$\\cos\\alpha = -\\cos(\\beta+\\theta) = -(\\frac{3}{5}\\cdot\\frac{8}{17} - \\frac{4}{5}\\cdot\\frac{15}{17}) = -(\\frac{24-60}{85}) = \\mathbf{\\dfrac{36}{85}}$.",
          "tip": "$\\cos(180^\\circ - (\\beta+\\theta)) = -\\cos(\\beta+\\theta)$ işaretine dikkat ediniz!",
          "trap": "Öndeki eksi işareti sonucu pozitif yapar ($\\alpha$ dar açıdır!)."
        },
        {
          "id": "t01-ex18-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Aynı dik yamukta $|ED|=3, |DC|=4, |EA|=5, |AB|=12$ olsaydı $\\sin\\alpha$ kaç olurdu?",
          "finalAnswer": "$\\dfrac{56}{65}$",
          "acceptedAnswers": [
            "56/65"
          ],
          "solution": "$\\sin(\\beta+\\theta)=\\frac{4}{5}\\cdot\\frac{5}{13}+\\frac{3}{5}\\cdot\\frac{12}{13}=\\dfrac{20+36}{65}=\\mathbf{\\dfrac{56}{65}}$.",
          "tip": "3-4-5 ve 5-12-13 üçgenlerini kullanınız.",
          "trap": "Bütünler açıda $\\sin(180^\\circ-x)=\\sin x$."
        },
        {
          "id": "t01-ex18-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Örnek 18'de $\\triangle BEC$'nin alanı kaç $\\text{br}^2$'dir?",
          "finalAnswer": "$\\dfrac{77}{2}$",
          "acceptedAnswers": [
            "77/2",
            "38.5"
          ],
          "solution": "$|EC|=5, |EB|=17$. $\\text{Alan} = \\frac{1}{2}\\cdot 5\\cdot 17\\cdot \\sin\\alpha = \\frac{85}{2}\\cdot\\frac{77}{85} = \\mathbf{\\dfrac{77}{2}}$.",
          "tip": "Sinüslü alan formülü $\\frac{1}{2}|EC|\\cdot|EB|\\cdot\\sin\\alpha$ ile 85'ler sadeleşir!",
          "trap": "Yamuk alanından iki dik üçgeni çıkararak da sağlamasını yapabilirsiniz."
        },
        {
          "id": "t01-ex18-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 18'de $\\tan\\alpha$ kaçtır?",
          "finalAnswer": "$\\dfrac{77}{36}$",
          "acceptedAnswers": [
            "77/36"
          ],
          "solution": "$\\sin\\alpha=\\frac{77}{85}, \\cos\\alpha=\\frac{36}{85} \\implies \\tan\\alpha = \\mathbf{\\dfrac{77}{36}}$.",
          "tip": "Veya $-\\tan(\\beta+\\theta) = -\\dfrac{4/3+15/8}{1-60/24}=\\dfrac{77}{36}$.",
          "trap": "Paydada $1 - 5/2 = -3/2$ negatiftir, öndeki eksiyle artı olur."
        }
      ]
    },
    {
      "exampleNo": 19,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "İki Dik Üçgende Dış Açı Özelliği ile Fark Formülü",
      "page": 10,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 220 185\" width=\"205\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><polyline points=\"35,22 35,155 190,155\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"22\" x2=\"112\" y2=\"155\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"35\" y1=\"88\" x2=\"190\" y2=\"155\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"35\" y=\"145\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/><text x=\"28\" y=\"16\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"18\" y=\"92\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">E</text><text x=\"28\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"108\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"188\" y=\"172\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"90\" y=\"106\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"100\" y=\"131\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">x</text></svg></div>Şekilde $ABC$ ve $BED$ dik üçgen, $m(\\widehat{CFD}) = x$, $|AE| = |EB| = |BC| = |CD|$ olduğuna göre, $\\cot x$ kaçtır?",
      "originalSolution": "Eşit parçalara $1$ diyelim: $|AB|=2, |BC|=1, |EB|=1, |BD|=2$.\n$\\triangle ABC$'de $m(\\widehat{ACB}) = \\alpha \\implies \\tan\\alpha = \\dfrac{2}{1} = 2$.\n$\\triangle EBD$'de $m(\\widehat{EDB}) = \\beta \\implies \\tan\\beta = \\dfrac{1}{2}$.\n$\\triangle FCD$'de dış açı: $\\alpha = x + \\beta \\implies x = \\alpha - \\beta$.\n$$\\tan x = \\tan(\\alpha-\\beta) = \\dfrac{2 - \\frac{1}{2}}{1 + 2\\cdot\\frac{1}{2}} = \\dfrac{3/2}{2} = \\dfrac{3}{4} \\implies \\cot x = \\mathbf{\\dfrac{4}{3}}.$$",
      "questions": [
        {
          "id": "t01-ex19-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Örnek 19'daki şekilde $\\sin x$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{3}{5}$",
          "acceptedAnswers": [
            "3/5",
            "0.6"
          ],
          "solution": "$\\tan x = \\frac{3}{4}$ olduğundan 3-4-5 üçgeninden $\\sin x = \\mathbf{\\dfrac{3}{5}}$.",
          "tip": "Dış açı özelliğiyle $x = \\alpha - \\beta$ yazınız.",
          "trap": "3-4-5 üçgenini kullanınız."
        },
        {
          "id": "t01-ex19-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Aynı şekilde $|AE|=|EB|=2$ ve $|BC|=|CD|=1$ olsaydı $\\tan x$ kaç olurdu?",
          "finalAnswer": "$\\dfrac{3}{5}$",
          "acceptedAnswers": [
            "3/5",
            "0.6"
          ],
          "solution": "$\\tan\\alpha=\\frac{4}{1}=4$, $\\tan\\beta=\\frac{2}{2}=1$. $\\tan x = \\dfrac{4-1}{1+4\\cdot 1}=\\mathbf{\\dfrac{3}{5}}$.",
          "tip": "Her iki dik üçgenden $\\tan\\alpha$ ve $\\tan\\beta$'yı okuyunuz.",
          "trap": "$x = \\alpha - \\beta$."
        },
        {
          "id": "t01-ex19-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Aynı şekilde $|AE|=2, |EB|=1, |BC|=1, |CD|=2$ ise $\\tan x$ kaçtır?",
          "finalAnswer": "$\\dfrac{4}{3}$",
          "acceptedAnswers": [
            "4/3"
          ],
          "solution": "$\\tan\\alpha=\\frac{3}{1}=3$, $\\tan\\beta=\\frac{1}{3}$. $\\tan x = \\dfrac{3-1/3}{1+1}=\\dfrac{8/3}{2}=\\mathbf{\\dfrac{4}{3}}$.",
          "tip": "$|AB|=3$ ve $|BD|=3$ olduğunu görünüz.",
          "trap": "Paydada $1 + 3\\cdot\\frac{1}{3} = 2$ olur."
        },
        {
          "id": "t01-ex19-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 19'da $m(\\widehat{EFB})$ açısının tanjantı nedir?",
          "finalAnswer": "$-\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "-3/4"
          ],
          "solution": "$m(\\widehat{EFC}) = 180^\\circ - x$ (bütünler açı) olduğundan $\\tan(180^\\circ-x) = -\\tan x = \\mathbf{-\\dfrac{3}{4}}$.",
          "tip": "Geniş açının tanjantı dar bütünlerinin eksilisidir.",
          "trap": "İşaret hatası yapmayınız."
        }
      ]
    },
    {
      "exampleNo": 20,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Dik Üçgende Yükseklik ve Doğru Açı ile Toplam–Fark",
      "page": 10,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 235 175\" width=\"215\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"25,148 195,148 195,22\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"93\" y1=\"148\" x2=\"195\" y2=\"22\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"93\" y1=\"148\" x2=\"68\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"185\" y=\"138\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.3\"/><text x=\"193\" y=\"16\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"18\" y=\"164\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"88\" y=\"164\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"193\" y=\"164\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"53\" y=\"110\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">E</text><text x=\"90\" y=\"128\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">x</text><text x=\"55\" y=\"162\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">2</text><text x=\"142\" y=\"162\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">3</text><text x=\"204\" y=\"88\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">4</text></svg></div>Şekilde $ABC$ üçgen, $m(\\widehat{ADE}) = x$, $[AC] \\perp [CB]$, $[DE] \\perp [AB]$, $|BD|=2$, $|DC|=3$, $|AC|=4$ br olduğuna göre, $\\tan x$ kaçtır?",
      "originalSolution": "$\\triangle ADC$'de $m(\\widehat{ADC})=\\alpha \\implies \\tan\\alpha = \\dfrac{4}{3}$.\n$\\triangle ABC$'de $|BC|=5, |AC|=4 \\implies \\tan B = \\dfrac{4}{5}$.\n$\\triangle BDE$'de $m(\\widehat{BDE})=\\beta = 90^\\circ - B \\implies \\tan\\beta = \\cot B = \\dfrac{5}{4}$.\n$D$ noktasında doğru açı: $\\alpha + \\beta + x = 180^\\circ \\implies \\tan x = -\\tan(\\alpha+\\beta)$.\n$$\\tan x = -\\dfrac{\\frac{4}{3}+\\frac{5}{4}}{1 - \\frac{4}{3}\\cdot\\frac{5}{4}} = -\\dfrac{31/12}{-8/12} = \\mathbf{\\dfrac{31}{8}}.$$",
      "questions": [
        {
          "id": "t01-ex20-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Örnek 20'deki şekilde $\\tan(\\widehat{BDE})$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{5}{4}$",
          "acceptedAnswers": [
            "5/4",
            "1.25"
          ],
          "solution": "$\\triangle BDE \\sim \\triangle BAC$ olduğundan $\\tan(\\widehat{BDE}) = \\cot B = \\dfrac{|BC|}{|AC|} = \\mathbf{\\dfrac{5}{4}}$.",
          "tip": "Benzer dik üçgenlerde açı taşımayı kullanınız.",
          "trap": "$|BC| = 2 + 3 = 5$."
        },
        {
          "id": "t01-ex20-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Aynı şekilde $|BD|=1, |DC|=3, |AC|=4$ olsaydı $\\tan x$ kaç olurdu?",
          "finalAnswer": "$7$",
          "acceptedAnswers": [
            "7"
          ],
          "solution": "$\\tan\\alpha = \\frac{4}{3}$, $|BC|=4 \\implies \\tan B = 1 \\implies \\tan\\beta = 1$. $\\tan x = -\\dfrac{4/3+1}{1-4/3} = -\\dfrac{7/3}{-1/3} = \\mathbf{7}$.",
          "tip": "İkizkenar dik üçgende $B = 45^\\circ$ olur!",
          "trap": "Paydada $1 - \\frac{4}{3} = -\\frac{1}{3}$ negatiftir."
        },
        {
          "id": "t01-ex20-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Aynı şekilde $|BD|=3, |DC|=3, |AC|=3$ ise $\\tan x$ kaçtır?",
          "finalAnswer": "$3$",
          "acceptedAnswers": [
            "3"
          ],
          "solution": "$\\tan\\alpha=1$, $|BC|=6 \\implies \\tan B=\\frac{1}{2} \\implies \\tan\\beta=2$. $\\tan x = -\\dfrac{1+2}{1-2} = \\mathbf{3}$.",
          "tip": "Önce $\\tan\\alpha$ ve $\\tan\\beta$'yı ayrı ayrı yazınız.",
          "trap": "Öndeki eksi işareti unutulmamalıdır."
        },
        {
          "id": "t01-ex20-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 20'de $\\cot x$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{8}{31}$",
          "acceptedAnswers": [
            "8/31"
          ],
          "solution": "$\\tan x = \\dfrac{31}{8} \\implies \\cot x = \\mathbf{\\dfrac{8}{31}}$.",
          "tip": "$\\cot x = 1/\\tan x$.",
          "trap": "Ters çevirirken işareti değiştirmeyiniz."
        }
      ]
    },
    {
      "exampleNo": 21,
      "section": "01",
      "sectionTitle": "Bölüm 01: Trigonometrik Toplam ve Fark Formülleri",
      "sectionShort": "Bölüm 01",
      "topic": "Kare İçinde 90° Tamamlama ile Kotanjant Hesabı",
      "page": 11,
      "ruleSummary": "**Tanjant ve Kotanjant Toplam–Fark Formülleri:**\n$\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a \\cdot \\tan b}, \\quad \\tan(a - b) = \\dfrac{\\tan a - \\tan b}{1 + \\tan a \\cdot \\tan b}$\n$\\cot(a + b) = \\dfrac{\\cot a \\cdot \\cot b - 1}{\\cot a + \\cot b}, \\quad \\cot(a - b) = \\dfrac{\\cot a \\cdot \\cot b + 1}{\\cot b - \\cot a}$\n$\\cot(a \\pm b) = \\dfrac{1}{\\tan(a \\pm b)}$",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 210 185\" width=\"195\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"28\" width=\"130\" height=\"130\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"30\" y1=\"158\" x2=\"117\" y2=\"28\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"30\" y1=\"158\" x2=\"160\" y2=\"115\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M 48,131 A 32,32 0 0,1 60,148\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"61\" y=\"140\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">x</text><text x=\"22\" y=\"175\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"157\" y=\"175\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"157\" y=\"21\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"22\" y=\"21\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">D</text><text x=\"112\" y=\"21\" font-size=\"13\" font-weight=\"700\" fill=\"#0284c7\">F</text><text x=\"168\" y=\"119\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">E</text><text x=\"136\" y=\"21\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">1</text><text x=\"168\" y=\"143\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">1</text><text x=\"92\" y=\"175\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">3</text></svg></div>Şekilde $ABCD$ kare, $m(\\widehat{FAE}) = x$, $|BE| = |FC| = 1\\text{ br}$, $|AB| = 3\\text{ br}$ olduğuna göre, $\\cot x$ kaçtır?",
      "originalSolution": "$|DF| = 3 - 1 = 2$, $|AD| = 3 \\implies m(\\widehat{DAF}) = \\alpha$ için $\\tan\\alpha = \\dfrac{2}{3}$.\n$|BE| = 1, |AB| = 3 \\implies m(\\widehat{EAB}) = \\beta$ için $\\tan\\beta = \\dfrac{1}{3}$.\n$A$ köşesi $90^\\circ$ olduğundan $x = 90^\\circ - (\\alpha+\\beta) \\implies \\cot x = \\tan(\\alpha+\\beta)$.\n$$\\cot x = \\dfrac{\\frac{2}{3} + \\frac{1}{3}}{1 - \\frac{2}{3}\\cdot\\frac{1}{3}} = \\dfrac{1}{7/9} = \\mathbf{\\dfrac{9}{7}}.$$",
      "questions": [
        {
          "id": "t01-ex21-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Bir $ABCD$ karesinde $|AB|=4$, $|BE|=1$, $|FC|=2$ ise $\\cot(\\widehat{FAE})$ kaçtır?",
          "finalAnswer": "$\\dfrac{6}{7}$",
          "acceptedAnswers": [
            "6/7"
          ],
          "solution": "$\\tan\\alpha=\\frac{2}{4}=\\frac{1}{2}$, $\\tan\\beta=\\frac{1}{4}$. $\\cot x = \\tan(\\alpha+\\beta) = \\dfrac{1/2+1/4}{1-1/8} = \\dfrac{6/8}{7/8} = \\mathbf{\\dfrac{6}{7}}$.",
          "tip": "$x + \\alpha + \\beta = 90^\\circ \\implies \\cot x = \\tan(\\alpha+\\beta)$ çok pratiktir!",
          "trap": "$|DF| = |DC| - |FC|$ uzunluğunu doğru bulunuz."
        },
        {
          "id": "t01-ex21-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Bir $ABCD$ karesinde $E$ ve $F$ kenarların orta noktaları ise $\\tan(\\widehat{FAE})$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "3/4",
            "0.75"
          ],
          "solution": "$\\tan\\alpha=\\frac{1}{2}, \\tan\\beta=\\frac{1}{2} \\implies \\cot x = \\dfrac{1/2+1/2}{1-1/4} = \\frac{4}{3} \\implies \\tan x = \\mathbf{\\dfrac{3}{4}}$.",
          "tip": "Önce $\\cot x$'i bulup sonra tersini alınız.",
          "trap": "$\\tan x$ ile $\\cot x$'i karıştırmayınız."
        },
        {
          "id": "t01-ex21-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Bir $ABCD$ karesinde $|AB|=6$, $|BE|=2$, $|FC|=3$ ise $m(\\widehat{FAE})$ kaç derecedir?",
          "finalAnswer": "$45^\\circ$",
          "acceptedAnswers": [
            "45",
            "45°"
          ],
          "solution": "$\\tan\\alpha=\\frac{3}{6}=\\frac{1}{2}$, $\\tan\\beta=\\frac{2}{6}=\\frac{1}{3} \\implies \\cot x = \\dfrac{1/2+1/3}{1-1/6} = 1 \\implies x = \\mathbf{45^\\circ}$.",
          "tip": "$\\tan\\alpha=1/2$ ve $\\tan\\beta=1/3$ ikilisinin toplamı daima $45^\\circ$'dir!",
          "trap": "$90^\\circ - 45^\\circ = 45^\\circ$."
        },
        {
          "id": "t01-ex21-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 21'deki karede $\\sin x$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{7\\sqrt{130}}{130}$",
          "acceptedAnswers": [
            "7√130/130",
            "7/√130"
          ],
          "solution": "$\\cot x = \\frac{9}{7} \\implies \\tan x = \\frac{7}{9}$. Hipotenüs $\\sqrt{49+81}=\\sqrt{130} \\implies \\sin x = \\dfrac{7}{\\sqrt{130}} = \\mathbf{\\dfrac{7\\sqrt{130}}{130}}$.",
          "tip": "Dik üçgende karşı $=7$, komşu $=9$ alınır.",
          "trap": "Paydayı kökten kurtarınız."
        }
      ]
    }
  ]
};
