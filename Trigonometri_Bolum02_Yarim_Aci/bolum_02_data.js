window.BOLUM_02_DATA = {
  "title": "Navigasyon • 12. Sınıf Trigonometri Soru Çözüm & Akıllı Tahta",
  "subtitle": "Bölüm 02: Yarım Açı Formülleri",
  "author": "Oğuz Serdar UZUNLAR",
  "totalExamples": 23,
  "totalQuestions": 92,
  "sections": [
    {
      "id": "02",
      "title": "Bölüm 02: Yarım Açı Formülleri",
      "examplesCount": 23
    }
  ],
  "examples": [
    {
      "exampleNo": 1,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Dik Üçgen Yardımıyla sin2x ve cos2x Hesabı",
      "page": 1,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Tanjant ve Kotanjant Yarım Açı Formülleri:**\n$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x}, \\quad \\cot 2x = \\dfrac{1}{\\tan 2x} = \\dfrac{\\cot^2 x - 1}{2\\cot x}$\n**Pratik Geçiş:** $\\tan x = \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{1 - \\cos 2x}{\\sin 2x}$",
      "originalProblem": "$0 < x < \\dfrac{\\pi}{4}$ olmak üzere, $\\tan x = \\dfrac{3}{4}$ olduğuna göre,\n**a)** $\\sin 2x$ &emsp; **b)** $\\cos 2x$\ndeğerlerini bulunuz.",
      "originalSolution": "3-4-5 dik üçgeninden $\\sin x = \\dfrac{3}{5}$ ve $\\cos x = \\dfrac{4}{5}$ olur.\n**a)** $\\sin 2x = 2\\sin x\\cos x = 2\\cdot\\dfrac{3}{5}\\cdot\\dfrac{4}{5} = \\mathbf{\\dfrac{24}{25}}$.\n**b)** $\\cos 2x = \\cos^2 x - \\sin^2 x = \\dfrac{16}{25} - \\dfrac{9}{25} = \\mathbf{\\dfrac{7}{25}}$.",
      "questions": [
        {
          "id": "t02-ex1-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$0 < x < \\dfrac{\\pi}{2}$ ve $\\sin x = \\dfrac{3}{5}$ olduğuna göre $\\sin 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{24}{25}$",
          "acceptedAnswers": [
            "24/25"
          ],
          "solution": "$\\cos x = \\dfrac{4}{5} \\implies \\sin 2x = 2\\cdot\\dfrac{3}{5}\\cdot\\dfrac{4}{5} = \\mathbf{\\dfrac{24}{25}}$.",
          "tip": "3-4-5 üçgeninden $\\cos x$'i bulunuz.",
          "trap": "$\\sin 2x = 2\\sin x$ değildir!"
        },
        {
          "id": "t02-ex1-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$0 < x < \\dfrac{\\pi}{2}$ ve $\\tan x = \\dfrac{5}{12}$ olduğuna göre $\\sin 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{120}{169}$",
          "acceptedAnswers": [
            "120/169"
          ],
          "solution": "5-12-13 üçgeninden $\\sin x=\\frac{5}{13}, \\cos x=\\frac{12}{13} \\implies \\sin 2x = 2\\cdot\\frac{5}{13}\\cdot\\frac{12}{13} = \\mathbf{\\dfrac{120}{169}}$.",
          "tip": "5-12-13 özel üçgenini kullanınız.",
          "trap": "Paydayı $13^2 = 169$ almayı unutmayınız."
        },
        {
          "id": "t02-ex1-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$0 < x < \\dfrac{\\pi}{2}$ ve $\\cot x = \\dfrac{8}{15}$ olduğuna göre $\\cos 2x$ kaçtır?",
          "finalAnswer": "$-\\dfrac{161}{289}$",
          "acceptedAnswers": [
            "-161/289"
          ],
          "solution": "8-15-17 üçgeninden $\\cos x=\\frac{8}{17}, \\sin x=\\frac{15}{17} \\implies \\cos 2x = \\frac{64-225}{289} = \\mathbf{-\\dfrac{161}{289}}$.",
          "tip": "$x > 45^\\circ$ olduğu için $2x > 90^\\circ$ ve $\\cos 2x < 0$ çıkar.",
          "trap": "Sırayı $\\cos^2 x - \\sin^2 x$ olarak koruyunuz."
        },
        {
          "id": "t02-ex1-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$0 < x < \\dfrac{\\pi}{4}$ ve $\\tan x = \\dfrac{1}{2}$ ise $\\sin 2x + \\cos 2x$ toplamı kaçtır?",
          "finalAnswer": "$\\dfrac{7}{5}$",
          "acceptedAnswers": [
            "7/5",
            "1.4"
          ],
          "solution": "$\\sin x=\\frac{1}{\\sqrt{5}}, \\cos x=\\frac{2}{\\sqrt{5}} \\implies \\sin 2x=\\frac{4}{5}, \\cos 2x=\\frac{3}{5}$. Toplam $= \\mathbf{\\dfrac{7}{5}}$.",
          "tip": "Hipotenüs $\\sqrt{1^2+2^2}=\\sqrt{5}$ olur.",
          "trap": "Kareleri alırken $\\sqrt{5}$ kökten kurtulur."
        }
      ]
    },
    {
      "exampleNo": 2,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Tek Oran Verildiğinde cos2x Hesabı",
      "page": 1,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$",
      "originalProblem": "$\\cos x = -\\dfrac{12}{13}$ olduğuna göre, $\\cos 2x$ değerini bulunuz.",
      "originalSolution": "$\\cos 2x = 2\\cos^2 x - 1 = 2\\cdot\\left(-\\dfrac{12}{13}\\right)^2 - 1 = 2\\cdot\\dfrac{144}{169} - 1 = \\dfrac{288 - 169}{169} = \\mathbf{\\dfrac{119}{169}}$.",
      "questions": [
        {
          "id": "t02-ex2-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\cos x = \\dfrac{3}{5}$ olduğuna göre $\\cos 2x$ kaçtır?",
          "finalAnswer": "$-\\dfrac{7}{25}$",
          "acceptedAnswers": [
            "-7/25"
          ],
          "solution": "$\\cos 2x = 2\\left(\\dfrac{3}{5}\\right)^2 - 1 = \\dfrac{18}{25} - 1 = \\mathbf{-\\dfrac{7}{25}}$.",
          "tip": "$\\cos x$ verilmişse doğrudan $2\\cos^2 x - 1$ kullanınız.",
          "trap": "Bölge bilgisi $\\cos 2x$ için gerekmez çünkü kare alınır."
        },
        {
          "id": "t02-ex2-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin x = -\\dfrac{2}{3}$ olduğuna göre $\\cos 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{9}$",
          "acceptedAnswers": [
            "1/9"
          ],
          "solution": "$\\cos 2x = 1 - 2\\sin^2 x = 1 - 2\\cdot\\dfrac{4}{9} = \\mathbf{\\dfrac{1}{9}}$.",
          "tip": "$\\sin x$ verilmişse $1 - 2\\sin^2 x$ en kısa yoldur.",
          "trap": "Negatif sayının karesi pozitiftir."
        },
        {
          "id": "t02-ex2-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos x = -\\dfrac{\\sqrt{3}}{3}$ olduğuna göre $\\cos 2x$ kaçtır?",
          "finalAnswer": "$-\\dfrac{1}{3}$",
          "acceptedAnswers": [
            "-1/3"
          ],
          "solution": "$\\cos 2x = 2\\cdot\\dfrac{3}{9} - 1 = \\dfrac{2}{3} - 1 = \\mathbf{-\\dfrac{1}{3}}$.",
          "tip": "$\\cos^2 x = \\frac{1}{3}$ olur.",
          "trap": "2 ile çarpmayı unutmayınız."
        },
        {
          "id": "t02-ex2-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\sin\\left(\\dfrac{x}{2}\\right) = \\dfrac{1}{4}$ olduğuna göre $\\cos x$ kaçtır?",
          "finalAnswer": "$\\dfrac{7}{8}$",
          "acceptedAnswers": [
            "7/8",
            "0.875"
          ],
          "solution": "$\\cos x = 1 - 2\\sin^2\\left(\\dfrac{x}{2}\\right) = 1 - 2\\cdot\\dfrac{1}{16} = \\mathbf{\\dfrac{7}{8}}$.",
          "tip": "$x$ açısı $\\frac{x}{2}$ açısının 2 katıdır.",
          "trap": "Yarım açı sadece $2x$ ile $x$ arasında değil, $x$ ile $x/2$ arasında da geçerlidir."
        }
      ]
    },
    {
      "exampleNo": 3,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Tanjant ve Kotanjant Yarım Açı Formülü",
      "page": 2,
      "ruleSummary": "**Tanjant ve Kotanjant Yarım Açı Formülleri:**\n$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x}, \\quad \\cot 2x = \\dfrac{1}{\\tan 2x} = \\dfrac{\\cot^2 x - 1}{2\\cot x}$\n**Pratik Geçiş:** $\\tan x = \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{1 - \\cos 2x}{\\sin 2x}$",
      "originalProblem": "$\\tan x = \\dfrac{5}{9}$ olduğuna göre, $\\tan 2x$ değerini bulunuz.",
      "originalSolution": "$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x} = \\dfrac{2\\cdot\\frac{5}{9}}{1 - \\frac{25}{81}} = \\dfrac{\\frac{10}{9}}{\\frac{56}{81}} = \\dfrac{10}{9}\\cdot\\dfrac{81}{56} = \\mathbf{\\dfrac{45}{28}}$.",
      "questions": [
        {
          "id": "t02-ex3-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\tan x = \\dfrac{1}{3}$ olduğuna göre $\\tan 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "3/4",
            "0.75"
          ],
          "solution": "$\\tan 2x = \\dfrac{2/3}{1 - 1/9} = \\dfrac{2/3}{8/9} = \\mathbf{\\dfrac{3}{4}}$.",
          "tip": "Payda $1 - \\tan^2 x$ olarak alınır.",
          "trap": "Paydadaki işareti artı yapmayınız."
        },
        {
          "id": "t02-ex3-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\tan x = 2$ olduğuna göre $\\tan 2x$ kaçtır?",
          "finalAnswer": "$-\\dfrac{4}{3}$",
          "acceptedAnswers": [
            "-4/3"
          ],
          "solution": "$\\tan 2x = \\dfrac{2\\cdot 2}{1 - 4} = \\mathbf{-\\dfrac{4}{3}}$.",
          "tip": "$1 - 4 = -3$ negatif çıkar.",
          "trap": "İşareti ihmal etmeyiniz."
        },
        {
          "id": "t02-ex3-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cot x = 3$ olduğuna göre $\\cot 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{4}{3}$",
          "acceptedAnswers": [
            "4/3"
          ],
          "solution": "$\\cot 2x = \\dfrac{\\cot^2 x - 1}{2\\cot x} = \\dfrac{9 - 1}{6} = \\mathbf{\\dfrac{4}{3}}$.",
          "tip": "Ya da $\\tan x = \\frac{1}{3}$ alıp $\\tan 2x = \\frac{3}{4}$ tersini alabilirsiniz.",
          "trap": "$\\cot 2x$ formülünde pay $\\cot^2 x - 1$'dir."
        },
        {
          "id": "t02-ex3-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{2\\tan 22{,}5^\\circ}{1 - \\tan^2 22{,}5^\\circ}$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "İfade $\\tan(2\\cdot 22{,}5^\\circ) = \\tan 45^\\circ = \\mathbf{1}$ olur.",
          "tip": "Formülü tersten okuyunuz.",
          "trap": "Açı 2 katına çıkar: $2\\cdot 22{,}5^\\circ = 45^\\circ$."
        }
      ]
    },
    {
      "exampleNo": 4,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "(sin x ± cos x)² Özdeşliği ile sin2x Bulma",
      "page": 2,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Önemli Özdeşlik:** $(\\sin x \\pm \\cos x)^2 = 1 \\pm \\sin 2x$",
      "originalProblem": "$\\sin x + \\cos x = \\dfrac{1}{2}$ olduğuna göre, $\\sin 2x$ değerini bulunuz.",
      "originalSolution": "Her iki tarafın karesini alalım:\n$(\\sin x + \\cos x)^2 = \\dfrac{1}{4} \\implies \\sin^2 x + 2\\sin x\\cos x + \\cos^2 x = \\dfrac{1}{4}$\n$1 + \\sin 2x = \\dfrac{1}{4} \\implies \\sin 2x = \\dfrac{1}{4} - 1 = \\mathbf{-\\dfrac{3}{4}}$.",
      "questions": [
        {
          "id": "t02-ex4-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin x - \\cos x = \\dfrac{1}{3}$ olduğuna göre $\\sin 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{8}{9}$",
          "acceptedAnswers": [
            "8/9"
          ],
          "solution": "$1 - \\sin 2x = \\dfrac{1}{9} \\implies \\sin 2x = 1 - \\dfrac{1}{9} = \\mathbf{\\dfrac{8}{9}}$.",
          "tip": "Kare alınca ortadaki terim $-\\sin 2x$ olur.",
          "trap": "İşarete dikkat: $1 - \\sin 2x = \\frac{1}{9}$."
        },
        {
          "id": "t02-ex4-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin x + \\cos x = \\dfrac{4}{3}$ olduğuna göre $\\sin 2x$ kaçtır?",
          "finalAnswer": "$\\dfrac{7}{9}$",
          "acceptedAnswers": [
            "7/9"
          ],
          "solution": "$1 + \\sin 2x = \\dfrac{16}{9} \\implies \\sin 2x = \\mathbf{\\dfrac{7}{9}}$.",
          "tip": "$\\sin^2 x + \\cos^2 x = 1$ dönüşümünü hemen yazınız.",
          "trap": "Sağ tarafın da karesini almayı unutmayınız."
        },
        {
          "id": "t02-ex4-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin x - \\cos x = \\dfrac{1}{2}$ olduğuna göre $\\sin 4x$ pozitif değeri nedir? ($2x$ dar açı)",
          "finalAnswer": "$\\dfrac{3\\sqrt{7}}{8}$",
          "acceptedAnswers": [
            "3√7/8"
          ],
          "solution": "$1 - \\sin 2x = \\frac{1}{4} \\implies \\sin 2x = \\frac{3}{4}$. $\\cos 2x = \\frac{\\sqrt{7}}{4} \\implies \\sin 4x = 2\\cdot\\frac{3}{4}\\cdot\\frac{\\sqrt{7}}{4} = \\mathbf{\\dfrac{3\\sqrt{7}}{8}}$.",
          "tip": "Önce $\\sin 2x$, sonra yarım açı ile $\\sin 4x$ bulunur.",
          "trap": "$\\cos 2x = \\sqrt{1 - 9/16} = \\frac{\\sqrt{7}}{4}$."
        },
        {
          "id": "t02-ex4-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\sin x + \\cos x = \\dfrac{1}{3}$ ise $\\sin^3 x + \\cos^3 x$ toplamı kaçtır?",
          "finalAnswer": "$\\dfrac{13}{27}$",
          "acceptedAnswers": [
            "13/27"
          ],
          "solution": "$\\sin 2x = -\\frac{8}{9} \\implies \\sin x\\cos x = -\\frac{4}{9}$. $\\sin^3 x + \\cos^3 x = (\\sin x+\\cos x)(1 - \\sin x\\cos x) = \\frac{1}{3}\\left(1 + \\frac{4}{9}\\right) = \\mathbf{\\dfrac{13}{27}}$.",
          "tip": "Küp toplamı: $a^3+b^3=(a+b)(a^2-ab+b^2)$.",
          "trap": "$\\sin x\\cos x = \\frac{\\sin 2x}{2}$ olarak bölmeyi unutmayınız."
        }
      ]
    },
    {
      "exampleNo": 5,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "İki Kare Farkı ile cos2x'e Dönüşüm",
      "page": 2,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Çarpanlara Ayırma:** $\\cos^4 x - \\sin^4 x = (\\cos^2 x - \\sin^2 x)(\\cos^2 x + \\sin^2 x) = \\cos 2x$",
      "originalProblem": "$\\cos^4 15^\\circ - \\sin^4 15^\\circ$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$\\cos^4 15^\\circ - \\sin^4 15^\\circ = (\\cos^2 15^\\circ - \\sin^2 15^\\circ)(\\underbrace{\\cos^2 15^\\circ + \\sin^2 15^\\circ}_{1}) = \\cos(2\\cdot 15^\\circ) = \\cos 30^\\circ = \\mathbf{\\dfrac{\\sqrt{3}}{2}}$.",
      "questions": [
        {
          "id": "t02-ex5-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\cos^2 22{,}5^\\circ - \\sin^2 22{,}5^\\circ$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{2}}{2}$",
          "acceptedAnswers": [
            "√2/2"
          ],
          "solution": "$\\cos(2\\cdot 22{,}5^\\circ) = \\cos 45^\\circ = \\mathbf{\\dfrac{\\sqrt{2}}{2}}$.",
          "tip": "Doğrudan $\\cos 2x$ formülüdür.",
          "trap": "Açı iki katına çıkar."
        },
        {
          "id": "t02-ex5-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin^4 15^\\circ - \\cos^4 15^\\circ$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$-\\dfrac{\\sqrt{3}}{2}$",
          "acceptedAnswers": [
            "-√3/2"
          ],
          "solution": "$-(\\cos^2 15^\\circ - \\sin^2 15^\\circ) = -\\cos 30^\\circ = \\mathbf{-\\dfrac{\\sqrt{3}}{2}}$.",
          "tip": "Terimler yer değiştirdiği için başına eksi gelir.",
          "trap": "$\\sin^2 x - \\cos^2 x = -\\cos 2x$."
        },
        {
          "id": "t02-ex5-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos^4\\dfrac{\\pi}{12} - \\sin^4\\dfrac{\\pi}{12} + 2\\sin^2 15^\\circ$ kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\cos 30^\\circ + (1 - \\cos 30^\\circ) = \\mathbf{1}$.",
          "tip": "$\\frac{\\pi}{12} = 15^\\circ$ ve $2\\sin^2 15^\\circ = 1 - \\cos 30^\\circ$.",
          "trap": "Radyanı dereceye çevirip sadeleştiriniz."
        },
        {
          "id": "t02-ex5-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos^4\\dfrac{\\pi}{8} + \\sin^4\\dfrac{\\pi}{8}$ toplamının değeri kaçtır?",
          "finalAnswer": "$\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "3/4",
            "0.75"
          ],
          "solution": "$(\\cos^2\\frac{\\pi}{8}+\\sin^2\\frac{\\pi}{8})^2 - 2\\sin^2\\frac{\\pi}{8}\\cos^2\\frac{\\pi}{8} = 1 - \\frac{1}{2}\\sin^2\\frac{\\pi}{4} = 1 - \\frac{1}{4} = \\mathbf{\\dfrac{3}{4}}$.",
          "tip": "$a^4+b^4 = (a^2+b^2)^2 - 2a^2b^2$ kullanınız.",
          "trap": "$2\\sin^2 x\\cos^2 x = \\frac{1}{2}\\sin^2 2x$ olur."
        }
      ]
    },
    {
      "exampleNo": 6,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "sin x · cos x Çarpımını sin2x ile Hesaplama",
      "page": 3,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Pratik:** $\\sin x \\cdot \\cos x = \\dfrac{\\sin 2x}{2}$",
      "originalProblem": "$\\sin 15^\\circ \\cdot \\cos 15^\\circ$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$\\sin 15^\\circ \\cdot \\cos 15^\\circ = \\dfrac{2\\sin 15^\\circ\\cos 15^\\circ}{2} = \\dfrac{\\sin 30^\\circ}{2} = \\dfrac{1/2}{2} = \\mathbf{\\dfrac{1}{4}}$.",
      "questions": [
        {
          "id": "t02-ex6-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$2\\sin 22{,}5^\\circ \\cdot \\cos 22{,}5^\\circ$ kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{2}}{2}$",
          "acceptedAnswers": [
            "√2/2"
          ],
          "solution": "$\\sin(2\\cdot 22{,}5^\\circ) = \\sin 45^\\circ = \\mathbf{\\dfrac{\\sqrt{2}}{2}}$.",
          "tip": "Başında 2 katsayısı zaten var.",
          "trap": "Sonucu tekrar 2'ye bölmeyiniz."
        },
        {
          "id": "t02-ex6-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin 75^\\circ \\cdot \\cos 75^\\circ$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{4}$",
          "acceptedAnswers": [
            "1/4",
            "0.25"
          ],
          "solution": "$\\dfrac{\\sin 150^\\circ}{2} = \\dfrac{1/2}{2} = \\mathbf{\\dfrac{1}{4}}$.",
          "tip": "$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.",
          "trap": "II. bölgede sinüs pozitiftir."
        },
        {
          "id": "t02-ex6-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin\\dfrac{\\pi}{12} \\cdot \\cos\\dfrac{\\pi}{12} \\cdot \\cos\\dfrac{\\pi}{6}$ çarpımı kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{3}}{8}$",
          "acceptedAnswers": [
            "√3/8"
          ],
          "solution": "$\\frac{1}{2}\\sin\\frac{\\pi}{6}\\cos\\frac{\\pi}{6} = \\frac{1}{4}\\sin\\frac{\\pi}{3} = \\mathbf{\\dfrac{\\sqrt{3}}{8}}$.",
          "tip": "Yarım açıyı iki kez art arda uygulayınız.",
          "trap": "Her adımda bir $1/2$ çarpanı gelir."
        },
        {
          "id": "t02-ex6-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$8\\sin 15^\\circ \\cdot \\cos 15^\\circ \\cdot \\cos 30^\\circ \\cdot \\cos 60^\\circ$ çarpımı kaçtır?",
          "finalAnswer": "$\\dfrac{\\sqrt{3}}{2}$",
          "acceptedAnswers": [
            "√3/2"
          ],
          "solution": "$4\\sin 30^\\circ\\cos 30^\\circ\\cos 60^\\circ = 2\\sin 60^\\circ\\cos 60^\\circ = \\sin 120^\\circ = \\mathbf{\\dfrac{\\sqrt{3}}{2}}$.",
          "tip": "8'i $2\\cdot 2\\cdot 2$ şeklinde her adıma dağıtınız.",
          "trap": "$\\sin 120^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$."
        }
      ]
    },
    {
      "exampleNo": 7,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "2x Açısından Yarım Açıya (x) Geçiş (Geometrik / Formül)",
      "page": 3,
      "ruleSummary": "**Tanjant ve Kotanjant Yarım Açı Formülleri:**\n$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x}, \\quad \\cot 2x = \\dfrac{1}{\\tan 2x} = \\dfrac{\\cot^2 x - 1}{2\\cot x}$\n**Pratik Geçiş:** $\\tan x = \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{1 - \\cos 2x}{\\sin 2x}$",
      "originalProblem": "$x \\in \\left(0, \\dfrac{\\pi}{4}\\right)$ olmak üzere, $\\sin 2x = \\dfrac{5}{13}$ olduğuna göre, $\\tan x$ değerini bulunuz.",
      "originalSolution": "$2x \\in \\left(0, \\dfrac{\\pi}{2}\\right)$ olduğundan 5-12-13 üçgeninden $\\cos 2x = \\dfrac{12}{13}$ olur.\nPratik formülle (veya ikizkenar dik üçgen uzatarak):\n$$\\tan x = \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{5/13}{1 + 12/13} = \\dfrac{5}{25} = \\mathbf{\\dfrac{1}{5}}.$$",
      "questions": [
        {
          "id": "t02-ex7-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$x \\in \\left(0, \\dfrac{\\pi}{4}\\right)$ ve $\\sin 2x = \\dfrac{3}{5}$ olduğuna göre $\\tan x$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{3}$",
          "acceptedAnswers": [
            "1/3"
          ],
          "solution": "$\\cos 2x = \\frac{4}{5} \\implies \\tan x = \\dfrac{3/5}{1 + 4/5} = \\dfrac{3}{9} = \\mathbf{\\dfrac{1}{3}}$.",
          "tip": "Dik üçgenin komşu kenarını hipotenüs kadar uzatarak $x$ açısı elde edilebilir.",
          "trap": "$\\tan x = \\frac{\\text{karşı}}{\\text{komşu} + \\text{hipotenüs}} = \\frac{3}{4+5} = \\frac{1}{3}$."
        },
        {
          "id": "t02-ex7-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$x \\in \\left(0, \\dfrac{\\pi}{4}\\right)$ ve $\\cos 2x = \\dfrac{7}{25}$ olduğuna göre $\\tan x$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "3/4",
            "0.75"
          ],
          "solution": "$\\sin 2x = \\frac{24}{25} \\implies \\tan x = \\dfrac{24}{25+7} = \\dfrac{24}{32} = \\mathbf{\\dfrac{3}{4}}$.",
          "tip": "7-24-25 özel üçgenini kullanınız.",
          "trap": "Kesri sadeleştirmeyi unutmayınız."
        },
        {
          "id": "t02-ex7-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$x \\in \\left(0, \\dfrac{\\pi}{4}\\right)$ ve $\\tan 2x = \\dfrac{8}{15}$ olduğuna göre $\\cot x$ kaçtır?",
          "finalAnswer": "$4$",
          "acceptedAnswers": [
            "4"
          ],
          "solution": "8-15-17 üçgeninde $\\tan x = \\dfrac{8}{15+17} = \\dfrac{8}{32} = \\dfrac{1}{4} \\implies \\cot x = \\mathbf{4}$.",
          "tip": "Önce $\\tan x$'i bulup tersini alınız.",
          "trap": "$\\cot x$ sorulduğunu gözden kaçırmayınız."
        },
        {
          "id": "t02-ex7-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\tan 22{,}5^\\circ$ değerini $\\sin 45^\\circ$ ve $\\cos 45^\\circ$ kullanarak bulunuz.",
          "finalAnswer": "$\\sqrt{2}-1$",
          "acceptedAnswers": [
            "√2-1"
          ],
          "solution": "$\\tan 22{,}5^\\circ = \\dfrac{1 - \\cos 45^\\circ}{\\sin 45^\\circ} = \\dfrac{1 - \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{2}}{2}} = \\dfrac{2-\\sqrt{2}}{\\sqrt{2}} = \\mathbf{\\sqrt{2}-1}$.",
          "tip": "$\\tan x = \\frac{1 - \\cos 2x}{\\sin 2x}$ özdeşliği çok hızlıdır.",
          "trap": "Paydayı kökten kurtarınız."
        }
      ]
    },
    {
      "exampleNo": 8,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Tümler Açı + cos2x ile Parametrik (m Türünden) İfade",
      "page": 3,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**İpucu:** Tümler açılarda $\\cos(90^\\circ - \\alpha) = \\sin\\alpha$ dönüşümüyle yarım açı ilişkisi ortaya çıkar.",
      "originalProblem": "$\\cos 65^\\circ = m$ olduğuna göre, $\\sin 40^\\circ$'nin $m$ türünden eşitini bulunuz.",
      "originalSolution": "Tümler açılardan $\\cos 65^\\circ = \\sin 25^\\circ = m$ ve $\\sin 40^\\circ = \\cos 50^\\circ$ olur.\n$50^\\circ = 2\\cdot 25^\\circ$ olduğundan:\n$$\\sin 40^\\circ = \\cos 50^\\circ = 1 - 2\\sin^2 25^\\circ = \\mathbf{1 - 2m^2}.$$",
      "questions": [
        {
          "id": "t02-ex8-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 20^\\circ = a$ olduğuna göre $\\cos 40^\\circ$'nin $a$ türünden eşiti nedir?",
          "finalAnswer": "$1 - 2a^2$",
          "acceptedAnswers": [
            "1-2a^2"
          ],
          "solution": "$\\cos 40^\\circ = 1 - 2\\sin^2 20^\\circ = \\mathbf{1 - 2a^2}$.",
          "tip": "$\\cos 2x = 1 - 2\\sin^2 x$ kullanınız.",
          "trap": "İşaret eksi: $1 - 2a^2$."
        },
        {
          "id": "t02-ex8-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin 70^\\circ = k$ olduğuna göre $\\cos 40^\\circ$'nin $k$ türünden eşiti nedir?",
          "finalAnswer": "$2k^2 - 1$",
          "acceptedAnswers": [
            "2k^2-1"
          ],
          "solution": "$\\sin 70^\\circ = \\cos 20^\\circ = k \\implies \\cos 40^\\circ = 2\\cos^2 20^\\circ - 1 = \\mathbf{2k^2 - 1}$.",
          "tip": "$70^\\circ + 20^\\circ = 90^\\circ$ tümlerliğini kullanınız.",
          "trap": "$2k^2-1$ ile $1-2k^2$'yi karıştırmayınız."
        },
        {
          "id": "t02-ex8-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos 55^\\circ = m$ olduğuna göre $\\sin 20^\\circ$'nin $m$ türünden eşiti nedir?",
          "finalAnswer": "$1 - 2m^2$",
          "acceptedAnswers": [
            "1-2m^2"
          ],
          "solution": "$\\cos 55^\\circ = \\sin 35^\\circ = m$ ve $\\sin 20^\\circ = \\cos 70^\\circ = 1 - 2\\sin^2 35^\\circ = \\mathbf{1 - 2m^2}$.",
          "tip": "Hem $55^\\circ$'yi hem $20^\\circ$'yi $90^\\circ$'ye tamamlayınız ($35^\\circ$ ve $70^\\circ$).",
          "trap": "İki kez tümler dönüşüm gerekir."
        },
        {
          "id": "t02-ex8-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos 140^\\circ$'nin $\\sin 20^\\circ = m$ türünden eşiti nedir?",
          "finalAnswer": "$2m^2 - 1$",
          "acceptedAnswers": [
            "2m^2-1"
          ],
          "solution": "$\\cos 140^\\circ = -\\cos 40^\\circ = -(1 - 2m^2) = \\mathbf{2m^2 - 1}$.",
          "tip": "Önce $180^\\circ - 40^\\circ$ indirgemesi yapınız.",
          "trap": "II. bölgede kosinüs eksidir."
        }
      ]
    },
    {
      "exampleNo": 9,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Zincirleme Sinüs Yarım Açı Çarpımları",
      "page": 4,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$",
      "originalProblem": "$\\sin 40^\\circ = m$ olduğuna göre, $\\sin 10^\\circ \\cdot \\cos 20^\\circ \\cdot \\sin 80^\\circ$ ifadesinin $m$ türünden eşitini bulunuz.",
      "originalSolution": "$\\sin 80^\\circ = \\cos 10^\\circ$ yazalım:\n$$(\\sin 10^\\circ\\cos 10^\\circ)\\cdot\\cos 20^\\circ = \\dfrac{1}{2}\\sin 20^\\circ\\cos 20^\\circ = \\dfrac{1}{4}\\sin 40^\\circ = \\mathbf{\\dfrac{m}{4}}.$$",
      "questions": [
        {
          "id": "t02-ex9-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 80^\\circ = a$ ise $\\sin 20^\\circ \\cdot \\cos 20^\\circ \\cdot \\cos 40^\\circ$ çarpımının $a$ türünden eşiti nedir?",
          "finalAnswer": "$\\dfrac{a}{4}$",
          "acceptedAnswers": [
            "a/4"
          ],
          "solution": "$\\frac{1}{2}\\sin 40^\\circ\\cos 40^\\circ = \\frac{1}{4}\\sin 80^\\circ = \\mathbf{\\dfrac{a}{4}}$.",
          "tip": "İki kez $\\sin\\alpha\\cos\\alpha = \\frac{1}{2}\\sin 2\\alpha$ uygulayınız.",
          "trap": "Her adımda paydaya 2 çarpanı gelir."
        },
        {
          "id": "t02-ex9-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cos 10^\\circ \\cdot \\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\sin 10^\\circ$ çarpımının $\\sin 80^\\circ = k$ türünden eşiti nedir?",
          "finalAnswer": "$\\dfrac{k}{8}$",
          "acceptedAnswers": [
            "k/8"
          ],
          "solution": "$\\frac{1}{2}\\sin 20^\\circ\\cos 20^\\circ\\cos 40^\\circ = \\frac{1}{4}\\sin 40^\\circ\\cos 40^\\circ = \\frac{1}{8}\\sin 80^\\circ = \\mathbf{\\dfrac{k}{8}}$.",
          "tip": "3 kez yarım açı uygulandığı için $2^3 = 8$'e bölünür.",
          "trap": "Adım sayısını doğru sayınız."
        },
        {
          "id": "t02-ex9-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin 12^\\circ \\cdot \\cos 24^\\circ \\cdot \\sin 78^\\circ$ çarpımının $\\sin 48^\\circ = t$ türünden eşiti nedir?",
          "finalAnswer": "$\\dfrac{t}{4}$",
          "acceptedAnswers": [
            "t/4"
          ],
          "solution": "$\\sin 78^\\circ = \\cos 12^\\circ \\implies \\frac{1}{2}\\sin 24^\\circ\\cos 24^\\circ = \\frac{1}{4}\\sin 48^\\circ = \\mathbf{\\dfrac{t}{4}}$.",
          "tip": "$78^\\circ$ ile $12^\\circ$ tümlerdir.",
          "trap": "Tümler eşliği görmeden işlem uzar."
        },
        {
          "id": "t02-ex9-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 80^\\circ$ çarpımının sayısal değeri kaçtır?",
          "finalAnswer": "$\\dfrac{1}{8}$",
          "acceptedAnswers": [
            "1/8",
            "0.125"
          ],
          "solution": "Pay ve paydayı $2\\sin 20^\\circ$ ile çarpalım: $\\dfrac{\\sin 40^\\circ\\cos 40^\\circ\\cos 80^\\circ}{2\\sin 20^\\circ} = \\dfrac{\\sin 160^\\circ}{8\\sin 20^\\circ} = \\mathbf{\\dfrac{1}{8}}$.",
          "tip": "$\\sin 160^\\circ = \\sin 20^\\circ$ sadeleşir!",
          "trap": "En küçük açının sinüsüyle çarpıp bölmek standart tekniktir."
        }
      ]
    },
    {
      "exampleNo": 10,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Denklemde İçler-Dışlar Çarpımıyla sin4x Bulma",
      "page": 4,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$",
      "originalProblem": "$\\cos x \\cdot \\cos 2x = \\dfrac{1}{18\\cdot \\sin x}$ olduğuna göre, $\\sin 4x$ değerini bulunuz.",
      "originalSolution": "İçler-dışlar çarpımı yapalım:\n$\\sin x\\cos x\\cos 2x = \\dfrac{1}{18} \\implies \\dfrac{1}{2}\\sin 2x\\cos 2x = \\dfrac{1}{18} \\implies \\dfrac{1}{4}\\sin 4x = \\dfrac{1}{18}$\n$$\\sin 4x = \\dfrac{4}{18} = \\mathbf{\\dfrac{2}{9}}.$$",
      "questions": [
        {
          "id": "t02-ex10-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\cos x \\cdot \\cos 2x = \\dfrac{1}{12\\sin x}$ olduğuna göre $\\sin 4x$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{3}$",
          "acceptedAnswers": [
            "1/3"
          ],
          "solution": "$\\frac{1}{4}\\sin 4x = \\frac{1}{12} \\implies \\sin 4x = \\frac{4}{12} = \\mathbf{\\dfrac{1}{3}}$.",
          "tip": "$\\sin x$'i sol tarafa çarpım olarak alınız.",
          "trap": "İki yarım açı adımı toplam $1/4$ katsayısı getirir."
        },
        {
          "id": "t02-ex10-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin x \\cdot \\cos x \\cdot \\cos 2x = \\dfrac{1}{8}$ olduğuna göre $\\sin 4x$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "$\\frac{1}{4}\\sin 4x = \\frac{1}{8} \\implies \\sin 4x = \\mathbf{\\dfrac{1}{2}}$.",
          "tip": "Her iki tarafı 4 ile çarpınız.",
          "trap": "4 ile bölmek değil çarpmak gerekir."
        },
        {
          "id": "t02-ex10-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\cos x \\cdot \\cos 2x \\cdot \\cos 4x = \\dfrac{1}{16\\sin x}$ olduğuna göre $\\sin 8x$ kaçtır?",
          "finalAnswer": "$\\dfrac{1}{2}$",
          "acceptedAnswers": [
            "1/2",
            "0.5"
          ],
          "solution": "$\\sin x\\cos x\\cos 2x\\cos 4x = \\frac{1}{8}\\sin 8x = \\frac{1}{16} \\implies \\sin 8x = \\mathbf{\\dfrac{1}{2}}$.",
          "tip": "3 adımda $1/8\\sin 8x$ elde edilir.",
          "trap": "$2^3 = 8$ katsayısına dikkat ediniz."
        },
        {
          "id": "t02-ex10-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos x \\cdot \\cos 2x = \\dfrac{1}{8\\sin x}$ denklemini sağlayan en küçük pozitif $x$ açısı kaç derecedir?",
          "finalAnswer": "$7{,}5^\\circ$",
          "acceptedAnswers": [
            "7.5",
            "7,5",
            "7.5°"
          ],
          "solution": "$\\frac{1}{4}\\sin 4x = \\frac{1}{8} \\implies \\sin 4x = \\frac{1}{2} \\implies 4x = 30^\\circ \\implies x = \\mathbf{7{,}5^\\circ}$.",
          "tip": "$\\sin 4x = 1/2$ için en küçük pozitif $4x = 30^\\circ$.",
          "trap": "$30^\\circ$'yi 4'e bölmeyi unutmayınız."
        }
      ]
    },
    {
      "exampleNo": 11,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Köklü İfadelerde 1 ± sin2x Tam Karesi ve Bölge İşareti",
      "page": 4,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Tam Kare:** $1 \\pm \\sin 2x = (\\sin x \\pm \\cos x)^2 \\implies \\sqrt{1 \\pm \\sin 2x} = |\\sin x \\pm \\cos x|$",
      "originalProblem": "$x \\in \\left(\\dfrac{3\\pi}{2}, 2\\pi\\right)$ olmak üzere, $\\sqrt{1 - \\sin 2x}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$\\sqrt{1 - \\sin 2x} = \\sqrt{\\cos^2 x - 2\\sin x\\cos x + \\sin^2 x} = |\\cos x - \\sin x|$.\n$x$ IV. bölgede olduğundan $\\cos x > 0$ ve $\\sin x < 0 \\implies \\cos x - \\sin x > 0$.\nMutlak değer aynen çıkar: $\\mathbf{\\cos x - \\sin x}$.",
      "questions": [
        {
          "id": "t02-ex11-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$x \\in \\left(0, \\dfrac{\\pi}{2}\\right)$ için $\\sqrt{1 + \\sin 2x}$ ifadesinin eşiti nedir?",
          "finalAnswer": "$\\sin x + \\cos x$",
          "acceptedAnswers": [
            "sinx+cosx",
            "cosx+sinx"
          ],
          "solution": "I. bölgede $\\sin x > 0, \\cos x > 0 \\implies |\\sin x + \\cos x| = \\mathbf{\\sin x + \\cos x}$.",
          "tip": "$1 = \\sin^2 x + \\cos^2 x$ yazınız.",
          "trap": "Karekökten çıkarken daima mutlak değer koyunuz."
        },
        {
          "id": "t02-ex11-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$x \\in \\left(0, \\dfrac{\\pi}{4}\\right)$ için $\\sqrt{1 - \\sin 2x}$ ifadesinin eşiti nedir?",
          "finalAnswer": "$\\cos x - \\sin x$",
          "acceptedAnswers": [
            "cosx-sinx"
          ],
          "solution": "$0 < x < 45^\\circ$ aralığında $\\cos x > \\sin x \\implies |\\cos x - \\sin x| = \\mathbf{\\cos x - \\sin x}$.",
          "tip": "$45^\\circ$'den küçük açılarda kosinüs sinüsten büyüktür.",
          "trap": "$\\sin x - \\cos x$ bu aralıkta negatiftir!"
        },
        {
          "id": "t02-ex11-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$x \\in \\left(\\dfrac{\\pi}{4}, \\dfrac{\\pi}{2}\\right)$ için $\\sqrt{1 - \\sin 2x}$ ifadesinin eşiti nedir?",
          "finalAnswer": "$\\sin x - \\cos x$",
          "acceptedAnswers": [
            "sinx-cosx"
          ],
          "solution": "$45^\\circ < x < 90^\\circ$ aralığında $\\sin x > \\cos x \\implies |\\sin x - \\cos x| = \\mathbf{\\sin x - \\cos x}$.",
          "tip": "$x = 60^\\circ$ gibi bir test değeriyle işareti kontrol ediniz.",
          "trap": "Sınır $45^\\circ$ noktasında büyük olan değişir."
        },
        {
          "id": "t02-ex11-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$x \\in \\left(\\pi, \\dfrac{5\\pi}{4}\\right)$ için $\\sqrt{1 + \\sin 2x} + \\sqrt{1 - \\sin 2x}$ toplamı nedir?",
          "finalAnswer": "$-2\\cos x$",
          "acceptedAnswers": [
            "-2cosx"
          ],
          "solution": "III. bölgede $\\sin x < 0, \\cos x < 0$ ve $\\cos x < \\sin x$. $|\\sin x+\\cos x| = -\\sin x - \\cos x$, $|\\sin x - \\cos x| = \\sin x - \\cos x$. Toplam $= \\mathbf{-2\\cos x}$.",
          "tip": "$x = 200^\\circ$ alarak $\\sin 200^\\circ \\approx -0{,}34, \\cos 200^\\circ \\approx -0{,}94$ karşılaştırınız.",
          "trap": "Negatif sayılarda mutlak değeri büyük olan daha küçüktür."
        }
      ]
    },
    {
      "exampleNo": 12,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "1 − cos2x ve 1 + cos2x ile Kesirli Sadeleştirme",
      "page": 5,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**1'i Yok Etme Kuralı:**\n$1 - \\cos 2x = 2\\sin^2 x, \\qquad 1 + \\cos 2x = 2\\cos^2 x$",
      "originalProblem": "$\\dfrac{1 - \\cos 2x}{\\tan x} + \\dfrac{1 + \\cos 2x}{\\cot x}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$1 - \\cos 2x = 2\\sin^2 x$ ve $1 + \\cos 2x = 2\\cos^2 x$ yazalım:\n$$\\dfrac{2\\sin^2 x}{\\sin x / \\cos x} + \\dfrac{2\\cos^2 x}{\\cos x / \\sin x} = 2\\sin x\\cos x + 2\\cos x\\sin x = \\sin 2x + \\sin 2x = \\mathbf{2\\sin 2x}.$$",
      "questions": [
        {
          "id": "t02-ex12-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{1 - \\cos 2x}{\\sin 2x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$\\tan x$",
          "acceptedAnswers": [
            "tanx"
          ],
          "solution": "$\\dfrac{2\\sin^2 x}{2\\sin x\\cos x} = \\dfrac{\\sin x}{\\cos x} = \\mathbf{\\tan x}$.",
          "tip": "Paydaki 1'i yok eden $1 - 2\\sin^2 x$ açılımını seçiniz.",
          "trap": "2'ler ve birer $\\sin x$ sadeleşir."
        },
        {
          "id": "t02-ex12-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{1 + \\cos 2x}{\\sin 2x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$\\cot x$",
          "acceptedAnswers": [
            "cotx"
          ],
          "solution": "$\\dfrac{2\\cos^2 x}{2\\sin x\\cos x} = \\dfrac{\\cos x}{\\sin x} = \\mathbf{\\cot x}$.",
          "tip": "Paydaki $+1$'i yok etmek için $2\\cos^2 x - 1$ kullanınız.",
          "trap": "İşaretlere dikkat ediniz."
        },
        {
          "id": "t02-ex12-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{1 - \\cos 2x}{1 + \\cos 2x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$\\tan^2 x$",
          "acceptedAnswers": [
            "tan^2x"
          ],
          "solution": "$\\dfrac{2\\sin^2 x}{2\\cos^2 x} = \\mathbf{\\tan^2 x}$.",
          "tip": "Her iki yerde de 1'leri yok ediniz.",
          "trap": "Kareyi unutmayınız."
        },
        {
          "id": "t02-ex12-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{\\sin 2x + \\sin x}{1 + \\cos 2x + \\cos x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$\\tan x$",
          "acceptedAnswers": [
            "tanx"
          ],
          "solution": "$\\dfrac{\\sin x(2\\cos x + 1)}{2\\cos^2 x + \\cos x} = \\dfrac{\\sin x(2\\cos x + 1)}{\\cos x(2\\cos x + 1)} = \\mathbf{\\tan x}$.",
          "tip": "Payda ve payı ortak paranteze alınız.",
          "trap": "$1 + \\cos 2x = 2\\cos^2 x$ yazıldığında ortak çarpan hemen görünür."
        }
      ]
    },
    {
      "exampleNo": 13,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Yarım Açı Değerlerinin Rasyonellik Analizi",
      "page": 5,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$",
      "originalProblem": "$\\cos x = \\dfrac{\\sqrt{7}}{4}$ olduğuna göre,\n**I)** $\\sin x$ &emsp; **II)** $\\sin 2x$ &emsp; **III)** $\\cos 2x$\ndeğerlerinden hangilerinin bir rasyonel sayıya eşit olduğunu bulunuz.",
      "originalSolution": "$\\sin^2 x = 1 - \\dfrac{7}{16} = \\dfrac{9}{16} \\implies \\sin x = \\pm\\dfrac{3}{4}$ (**I. Rasyonel**).\n$\\sin 2x = 2\\sin x\\cos x = \\pm\\dfrac{3\\sqrt{7}}{8}$ (**II. İrrasyonel**).\n$\\cos 2x = 2\\cos^2 x - 1 = 2\\cdot\\dfrac{7}{16} - 1 = -\\dfrac{1}{8}$ (**III. Rasyonel**).\nDoğru cevap: **I ve III**.",
      "questions": [
        {
          "id": "t02-ex13-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin x = \\dfrac{\\sqrt{5}}{3}$ olduğuna göre $\\cos 2x$ rasyonel midir? Değerini bulunuz.",
          "finalAnswer": "Evet, $-\\dfrac{1}{9}$",
          "acceptedAnswers": [
            "-1/9",
            "Evet"
          ],
          "solution": "$\\cos 2x = 1 - 2\\cdot\\dfrac{5}{9} = \\mathbf{-\\dfrac{1}{9}}$ (rasyonel).",
          "tip": "$\\cos 2x$ sadece $\\sin^2 x$'e bağlıdır.",
          "trap": "Kare alınınca kök kaybolur."
        },
        {
          "id": "t02-ex13-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\sin x = \\dfrac{\\sqrt{5}}{3}$ olduğuna göre $\\cos x$ rasyonel midir? Pozitif değerini bulunuz.",
          "finalAnswer": "Evet, $\\dfrac{2}{3}$",
          "acceptedAnswers": [
            "2/3",
            "Evet"
          ],
          "solution": "$\\cos^2 x = 1 - \\frac{5}{9} = \\frac{4}{9} \\implies \\cos x = \\mathbf{\\dfrac{2}{3}}$ (rasyonel).",
          "tip": "$3^2 - (\\sqrt{5})^2 = 4$ tam karedir!",
          "trap": "Tam kare çıkıp çıkmadığını kontrol ediniz."
        },
        {
          "id": "t02-ex13-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\tan x = \\sqrt{2}$ olduğuna göre $\\sin 2x$, $\\cos 2x$, $\\tan 2x$ değerlerinden hangisi rasyoneldir?",
          "finalAnswer": "Yalnız $\\cos 2x$",
          "acceptedAnswers": [
            "cos2x",
            "Yalnız cos2x"
          ],
          "solution": "$\\cos^2 x = \\frac{1}{3} \\implies \\cos 2x = -\\frac{1}{3}$ (rasyonel); $\\sin 2x = \\frac{2\\sqrt{2}}{3}$ ve $\\tan 2x = -2\\sqrt{2}$ (irrasyonel).",
          "tip": "$\\tan x = \\sqrt{2}$ iken $\\tan^2 x = 2$ rasyoneldir.",
          "trap": "$\\cos 2x = \\frac{1-\\tan^2 x}{1+\\tan^2 x}$ her zaman rasyonel çıkar."
        },
        {
          "id": "t02-ex13-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\cos x = \\dfrac{\\sqrt{3}}{2}$ iken $\\sin 2x$ ve $\\cos 2x$ değerlerinden hangileri rasyoneldir?",
          "finalAnswer": "Yalnız $\\cos 2x$",
          "acceptedAnswers": [
            "cos2x",
            "Yalnız cos2x"
          ],
          "solution": "$x = 30^\\circ$ için $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ (irrasyonel), $\\cos 60^\\circ = \\frac{1}{2}$ (rasyonel).",
          "tip": "Özel açı ($30^\\circ$) olduğunu fark etmek işlemi kısaltır.",
          "trap": "İkisi de rasyonel sanmayınız."
        }
      ]
    },
    {
      "exampleNo": 14,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Tümler Açı ve sin2x ile Köklü Parametrik İfade",
      "page": 5,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$",
      "originalProblem": "$\\sin 20^\\circ = m$ olduğuna göre, $\\cos 50^\\circ$'nin $m$ türünden eşitini bulunuz.",
      "originalSolution": "$\\cos 50^\\circ = \\sin 40^\\circ = 2\\sin 20^\\circ\\cos 20^\\circ$.\n$20^\\circ$ I. bölgede olduğundan $\\cos 20^\\circ = \\sqrt{1 - \\sin^2 20^\\circ} = \\sqrt{1 - m^2}$.\n$$\\cos 50^\\circ = \\mathbf{2m\\sqrt{1 - m^2}}.$$",
      "questions": [
        {
          "id": "t02-ex14-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 15^\\circ = a$ olduğuna göre $\\sin 30^\\circ$'nin $a$ türünden eşiti nedir?",
          "finalAnswer": "$2a\\sqrt{1 - a^2}$",
          "acceptedAnswers": [
            "2a√(1-a^2)"
          ],
          "solution": "$\\sin 30^\\circ = 2\\sin 15^\\circ\\cos 15^\\circ = \\mathbf{2a\\sqrt{1 - a^2}}$.",
          "tip": "$\\cos 15^\\circ = \\sqrt{1-a^2}$ yazınız.",
          "trap": "2 çarpanını unutmayınız."
        },
        {
          "id": "t02-ex14-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cos 25^\\circ = k$ olduğuna göre $\\cos 40^\\circ$'nin $k$ türünden eşiti nedir?",
          "finalAnswer": "$2k\\sqrt{1 - k^2}$",
          "acceptedAnswers": [
            "2k√(1-k^2)"
          ],
          "solution": "$\\cos 40^\\circ = \\sin 50^\\circ = 2\\sin 25^\\circ\\cos 25^\\circ = \\mathbf{2k\\sqrt{1 - k^2}}$.",
          "tip": "$40^\\circ + 50^\\circ = 90^\\circ$ tümlerliğini kullanınız.",
          "trap": "$\\sin 25^\\circ = \\sqrt{1-k^2}$ pozitif alınır."
        },
        {
          "id": "t02-ex14-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\sin 70^\\circ = p$ olduğuna göre $\\cos 50^\\circ$'nin $p$ türünden eşiti nedir?",
          "finalAnswer": "$2p\\sqrt{1 - p^2}$",
          "acceptedAnswers": [
            "2p√(1-p^2)"
          ],
          "solution": "$\\sin 70^\\circ = \\cos 20^\\circ = p$, $\\cos 50^\\circ = \\sin 40^\\circ = 2\\sin 20^\\circ\\cos 20^\\circ = \\mathbf{2p\\sqrt{1 - p^2}}$.",
          "tip": "Her iki açıyı da $20^\\circ$ ve $40^\\circ$'ye dönüştürünüz.",
          "trap": "Tümler açılarda sinüs ile kosinüs yer değiştirir."
        },
        {
          "id": "t02-ex14-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\sin 10^\\circ = m$ olduğuna göre $\\tan 20^\\circ$'nin $m$ türünden eşiti nedir?",
          "finalAnswer": "$\\dfrac{2m\\sqrt{1 - m^2}}{1 - 2m^2}$",
          "acceptedAnswers": [
            "2m√(1-m^2)/(1-2m^2)"
          ],
          "solution": "$\\sin 20^\\circ = 2m\\sqrt{1-m^2}$ ve $\\cos 20^\\circ = 1 - 2m^2 \\implies \\tan 20^\\circ = \\mathbf{\\dfrac{2m\\sqrt{1 - m^2}}{1 - 2m^2}}$.",
          "tip": "$\\tan 20^\\circ = \\frac{\\sin 20^\\circ}{\\cos 20^\\circ}$ oranını yazınız.",
          "trap": "Paydada $1 - 2m^2$ gelir."
        }
      ]
    },
    {
      "exampleNo": 15,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Payda Eşitleme + Toplam–Fark & Yarım Açı Sentezi",
      "page": 6,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Toplam–Fark Sentezi:** $\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$",
      "originalProblem": "$\\dfrac{\\sin 42^\\circ}{\\sin 14^\\circ} + \\dfrac{\\cos 42^\\circ}{\\cos 14^\\circ}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "Payda eşitleyelim:\n$$\\dfrac{\\sin 42^\\circ\\cos 14^\\circ + \\cos 42^\\circ\\sin 14^\\circ}{\\sin 14^\\circ\\cos 14^\\circ} = \\dfrac{\\sin(42^\\circ + 14^\\circ)}{\\frac{1}{2}\\sin 28^\\circ} = \\dfrac{\\sin 56^\\circ}{\\frac{1}{2}\\sin 28^\\circ} = \\dfrac{2\\sin 28^\\circ\\cos 28^\\circ}{\\frac{1}{2}\\sin 28^\\circ} = \\mathbf{4\\cos 28^\\circ}.$$",
      "questions": [
        {
          "id": "t02-ex15-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{\\sin 36^\\circ}{\\sin 12^\\circ} - \\dfrac{\\cos 36^\\circ}{\\cos 12^\\circ}$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\dfrac{\\sin(36^\\circ-12^\\circ)}{\\frac{1}{2}\\sin 24^\\circ} = \\dfrac{\\sin 24^\\circ}{\\frac{1}{2}\\sin 24^\\circ} = \\mathbf{2}$.",
          "tip": "Payda eşitleyince pay $\\sin(36^\\circ-12^\\circ)=\\sin 24^\\circ$ olur!",
          "trap": "Paydadaki $1/2$ yukarı 2 olarak çıkar."
        },
        {
          "id": "t02-ex15-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{\\sin 3x}{\\sin x} - \\dfrac{\\cos 3x}{\\cos x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\dfrac{\\sin(3x-x)}{\\sin x\\cos x} = \\dfrac{\\sin 2x}{\\frac{1}{2}\\sin 2x} = \\mathbf{2}$.",
          "tip": "$x$'ten bağımsız sabit 2 çıkar!",
          "trap": "Genel kural: $\\frac{\\sin 3x}{\\sin x} - \\frac{\\cos 3x}{\\cos x} = 2$."
        },
        {
          "id": "t02-ex15-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{\\sin 3x}{\\sin x} + \\dfrac{\\cos 3x}{\\cos x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$4\\cos 2x$",
          "acceptedAnswers": [
            "4cos2x"
          ],
          "solution": "$\\dfrac{\\sin 4x}{\\frac{1}{2}\\sin 2x} = \\dfrac{2\\sin 2x\\cos 2x}{\\frac{1}{2}\\sin 2x} = \\mathbf{4\\cos 2x}$.",
          "tip": "Örnek 15'in genel halidir ($x = 14^\\circ$).",
          "trap": "Katsayı $2 / (1/2) = 4$ olur."
        },
        {
          "id": "t02-ex15-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{\\sin 45^\\circ}{\\sin 15^\\circ} + \\dfrac{\\cos 45^\\circ}{\\cos 15^\\circ}$ ifadesinin sayısal değeri kaçtır?",
          "finalAnswer": "$2\\sqrt{3}$",
          "acceptedAnswers": [
            "2√3"
          ],
          "solution": "$4\\cos(2\\cdot 15^\\circ) = 4\\cos 30^\\circ = 4\\cdot\\dfrac{\\sqrt{3}}{2} = \\mathbf{2\\sqrt{3}}$.",
          "tip": "Bir önceki sorudaki $4\\cos 2x$ sonucunu $x=15^\\circ$ için uygulayınız.",
          "trap": "Sayısal değerini sadeleştiriniz."
        }
      ]
    },
    {
      "exampleNo": 16,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Tümler Açı İlişkisiyle Kesirli Yarım Açı Sadeleştirme",
      "page": 6,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Kosinüs Toplam:** $\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b$",
      "originalProblem": "$\\dfrac{\\pi}{2} = 11x$ olmak üzere, $\\dfrac{\\cos 2x}{\\sin 3x} - \\dfrac{\\sin 2x}{\\cos 3x}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "Payda eşitleyelim:\n$$\\dfrac{\\cos 2x\\cos 3x - \\sin 2x\\sin 3x}{\\sin 3x\\cos 3x} = \\dfrac{\\cos(2x+3x)}{\\frac{1}{2}\\sin 6x} = \\dfrac{2\\cos 5x}{\\sin 6x}.$$\n$5x + 6x = 11x = \\dfrac{\\pi}{2}$ olduğundan $\\cos 5x = \\sin 6x \\implies$ sonuç $= \\mathbf{2}$.",
      "questions": [
        {
          "id": "t02-ex16-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$7x = \\dfrac{\\pi}{2}$ olmak üzere $\\dfrac{\\cos x}{\\sin 2x} - \\dfrac{\\sin x}{\\cos 2x}$ kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\dfrac{\\cos 3x}{\\frac{1}{2}\\sin 4x} = \\dfrac{2\\cos 3x}{\\sin 4x} = \\mathbf{2}$ ($3x+4x=7x=\\frac{\\pi}{2}$).",
          "tip": "Pay $\\cos(x+2x)=\\cos 3x$, payda $\\frac{1}{2}\\sin 4x$ olur.",
          "trap": "Tümler açıların sinüsü kosinüsüne eşittir."
        },
        {
          "id": "t02-ex16-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$15x = \\dfrac{\\pi}{2}$ olmak üzere $\\dfrac{\\cos 3x}{\\sin 4x} - \\dfrac{\\sin 3x}{\\cos 4x}$ kaçtır?",
          "finalAnswer": "$2$",
          "acceptedAnswers": [
            "2"
          ],
          "solution": "$\\dfrac{2\\cos 7x}{\\sin 8x} = \\mathbf{2}$ çünkü $7x + 8x = 15x = \\frac{\\pi}{2}$.",
          "tip": "Payda eşitleyince $\\cos 7x$ ve $\\sin 8x$ oluşur.",
          "trap": "Paydadaki $1/2$'yi yukarı 2 olarak çıkarmayı unutmayınız."
        },
        {
          "id": "t02-ex16-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$9x = \\dfrac{\\pi}{2}$ olmak üzere $\\dfrac{\\cos 2x}{\\sin 4x} + \\dfrac{\\sin 2x}{\\cos 4x}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$\\dfrac{2\\cos 2x}{\\cos x}$",
          "acceptedAnswers": [
            "2cos2x/cosx"
          ],
          "solution": "Pay $\\cos(4x-2x) = \\cos 2x$, payda $\\frac{1}{2}\\sin 8x$. $8x+x=9x=\\frac{\\pi}{2}$ olduğundan $\\sin 8x = \\cos x \\implies \\mathbf{\\dfrac{2\\cos 2x}{\\cos x}}$.",
          "tip": "Aradaki işaret $+$ ise $\\cos(a-b)$ çıkar.",
          "trap": "İşareti dikkatle kontrol ediniz."
        },
        {
          "id": "t02-ex16-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$11x = \\pi$ olmak üzere $\\dfrac{\\cos 2x}{\\sin 3x} - \\dfrac{\\sin 2x}{\\cos 3x}$ ifadesinin $\\cot 5x$ türünden eşiti nedir?",
          "finalAnswer": "$2\\cot 5x$",
          "acceptedAnswers": [
            "2cot5x"
          ],
          "solution": "$\\dfrac{2\\cos 5x}{\\sin 6x}$. $5x+6x = 11x = \\pi \\implies \\sin 6x = \\sin 5x \\implies \\dfrac{2\\cos 5x}{\\sin 5x} = \\mathbf{2\\cot 5x}$.",
          "tip": "Bütünler açılarda ($\\pi$) sinüsler eşittir: $\\sin 6x = \\sin 5x$.",
          "trap": "$\\pi/2$ yerine $\\pi$ verildiğine dikkat ediniz!"
        }
      ]
    },
    {
      "exampleNo": 17,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "1 + cos2x ve Tümler Yarım Açı Sadeleştirmesi",
      "page": 6,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$",
      "originalProblem": "$\\dfrac{1 + \\cos 80^\\circ}{\\cos 65^\\circ \\cdot \\cos 25^\\circ}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "Pay: $1 + \\cos 80^\\circ = 2\\cos^2 40^\\circ$.\nPayda: $\\cos 65^\\circ = \\sin 25^\\circ \\implies \\sin 25^\\circ\\cos 25^\\circ = \\dfrac{1}{2}\\sin 50^\\circ = \\dfrac{1}{2}\\cos 40^\\circ$.\n$$\\dfrac{2\\cos^2 40^\\circ}{\\frac{1}{2}\\cos 40^\\circ} = \\mathbf{4\\cos 40^\\circ}.$$",
      "questions": [
        {
          "id": "t02-ex17-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{1 + \\cos 60^\\circ}{\\cos 75^\\circ \\cdot \\cos 15^\\circ}$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$6$",
          "acceptedAnswers": [
            "6"
          ],
          "solution": "Pay: $2\\cos^2 30^\\circ = \\frac{3}{2}$. Payda: $\\sin 15^\\circ\\cos 15^\\circ = \\frac{1}{4}$. Oran $= \\frac{3/2}{1/4} = \\mathbf{6}$.",
          "tip": "$\\cos 75^\\circ = \\sin 15^\\circ$ dönüşümünü yapınız.",
          "trap": "Paydadaki $1/4$ yukarı 4 olarak çıkar."
        },
        {
          "id": "t02-ex17-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{1 - \\cos 40^\\circ}{\\sin 70^\\circ \\cdot \\sin 20^\\circ}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$2\\tan 20^\\circ$",
          "acceptedAnswers": [
            "2tan20°",
            "2tan20"
          ],
          "solution": "Pay: $2\\sin^2 20^\\circ$. Payda: $\\cos 20^\\circ\\sin 20^\\circ$. Oran: $\\dfrac{2\\sin^2 20^\\circ}{\\sin 20^\\circ\\cos 20^\\circ} = \\mathbf{2\\tan 20^\\circ}$.",
          "tip": "$\\sin 70^\\circ = \\cos 20^\\circ$ yazınca doğrudan $\\sin 20^\\circ$ sadeleşir!",
          "trap": "Fazladan $\\sin 40^\\circ$'ye çevirmeye gerek kalmaz."
        },
        {
          "id": "t02-ex17-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{1 + \\cos 50^\\circ}{\\cos 65^\\circ \\cdot \\sin 65^\\circ}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$2\\cot 25^\\circ$",
          "acceptedAnswers": [
            "2cot25°",
            "2cot25"
          ],
          "solution": "Pay: $2\\cos^2 25^\\circ$. Payda: $\\cos 65^\\circ = \\sin 25^\\circ, \\sin 65^\\circ = \\cos 25^\\circ \\implies \\dfrac{2\\cos^2 25^\\circ}{\\sin 25^\\circ\\cos 25^\\circ} = \\mathbf{2\\cot 25^\\circ}$.",
          "tip": "Paydayı $25^\\circ$'ye çeviriniz: $\\sin 25^\\circ\\cos 25^\\circ$.",
          "trap": "Tek sadeleştirme ile $2\\cot 25^\\circ$ çıkar."
        },
        {
          "id": "t02-ex17-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{1 + \\cos 70^\\circ}{\\sin 55^\\circ \\cdot \\sin 35^\\circ}$ ifadesinin eşiti nedir?",
          "finalAnswer": "$2\\cot 35^\\circ$",
          "acceptedAnswers": [
            "2cot35°",
            "2cot35"
          ],
          "solution": "Pay: $2\\cos^2 35^\\circ$. Payda: $\\cos 35^\\circ\\sin 35^\\circ$. Oran $= \\mathbf{2\\cot 35^\\circ}$.",
          "tip": "$\\sin 55^\\circ = \\cos 35^\\circ$ yazınız.",
          "trap": "Birer $\\cos 35^\\circ$ sadeleşir."
        }
      ]
    },
    {
      "exampleNo": 18,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "√3 Katsayılı Kesirli İfade (Toplam–Fark + Yarım Açı)",
      "page": 7,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Klasik Kalıp:** $\\sqrt{3} = \\tan 60^\\circ = \\dfrac{\\sin 60^\\circ}{\\cos 60^\\circ}$ veya $\\frac{1}{2} = \\sin 30^\\circ, \\frac{\\sqrt{3}}{2} = \\cos 30^\\circ$.",
      "originalProblem": "$\\dfrac{1}{\\sin 10^\\circ} - \\dfrac{\\sqrt{3}}{\\cos 10^\\circ}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "Payda eşitleyip payı $2$ parantezine alalım:\n$$\\dfrac{\\cos 10^\\circ - \\sqrt{3}\\sin 10^\\circ}{\\sin 10^\\circ\\cos 10^\\circ} = \\dfrac{2\\left(\\frac{1}{2}\\cos 10^\\circ - \\frac{\\sqrt{3}}{2}\\sin 10^\\circ\\right)}{\\frac{1}{2}\\sin 20^\\circ} = \\dfrac{2(\\sin 30^\\circ\\cos 10^\\circ - \\cos 30^\\circ\\sin 10^\\circ)}{\\frac{1}{2}\\sin 20^\\circ} = \\dfrac{2\\sin 20^\\circ}{\\frac{1}{2}\\sin 20^\\circ} = \\mathbf{4}.$$",
      "questions": [
        {
          "id": "t02-ex18-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{\\sqrt{3}}{\\sin 20^\\circ} - \\dfrac{1}{\\cos 20^\\circ}$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$4$",
          "acceptedAnswers": [
            "4"
          ],
          "solution": "$\\dfrac{2(\\sin 60^\\circ\\cos 20^\\circ - \\cos 60^\\circ\\sin 20^\\circ)}{\\frac{1}{2}\\sin 40^\\circ} = \\dfrac{2\\sin 40^\\circ}{\\frac{1}{2}\\sin 40^\\circ} = \\mathbf{4}$.",
          "tip": "$\\frac{\\sqrt{3}}{2} = \\sin 60^\\circ$ ve $\\frac{1}{2} = \\cos 60^\\circ$ yazınız.",
          "trap": "$60^\\circ - 20^\\circ = 40^\\circ$ paydadaki $\\sin 40^\\circ$ ile sadeleşir!"
        },
        {
          "id": "t02-ex18-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{\\sqrt{3}}{\\cos 10^\\circ} - \\dfrac{1}{\\sin 10^\\circ}$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$-4$",
          "acceptedAnswers": [
            "-4"
          ],
          "solution": "Örnek 18'in tam ters işaretlisidir: $\\mathbf{-4}$.",
          "tip": "Eksi parantezine alarak Örnek 18'e benzetiniz.",
          "trap": "İşaret değişimine dikkat ediniz."
        },
        {
          "id": "t02-ex18-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{\\sqrt{3}}{\\sin 20^\\circ} + \\dfrac{1}{\\cos 20^\\circ}$ ifadesinin en sade hali nedir?",
          "finalAnswer": "$8\\cos 40^\\circ$",
          "acceptedAnswers": [
            "8cos40°",
            "8cos40"
          ],
          "solution": "$\\dfrac{2\\sin(60^\\circ+20^\\circ)}{\\frac{1}{2}\\sin 40^\\circ} = \\dfrac{4\\sin 80^\\circ}{\\sin 40^\\circ} = \\mathbf{8\\cos 40^\\circ}$.",
          "tip": "$\\sin 80^\\circ = 2\\sin 40^\\circ\\cos 40^\\circ$ yazınız.",
          "trap": "Katsayı $4\\cdot 2 = 8$ olur."
        },
        {
          "id": "t02-ex18-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\csc 10^\\circ - \\sqrt{3}\\sec 10^\\circ$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$4$",
          "acceptedAnswers": [
            "4"
          ],
          "solution": "$\\csc 10^\\circ = \\frac{1}{\\sin 10^\\circ}$ ve $\\sec 10^\\circ = \\frac{1}{\\cos 10^\\circ}$ olduğundan Örnek 18 ile birebir aynıdır: $\\mathbf{4}$.",
          "tip": "$\\csc$ ve $\\sec$ tanımlarını yazınız.",
          "trap": "$\\sec = 1/\\cos$, $\\csc = 1/\\sin$ karıştırmayınız."
        }
      ]
    },
    {
      "exampleNo": 19,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "18°–36°–72° Altın Oran Açılarıyla Yarım Açı Zinciri",
      "page": 7,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Özel Teknik:** $\\cos 36^\\circ \\cdot \\sin 18^\\circ$ ifadesini $2\\cos 18^\\circ$ ile çarpıp bölerek $\\sin 72^\\circ = \\cos 18^\\circ$ sadeleştirmesi elde edilir!",
      "originalProblem": "$\\dfrac{1}{\\cos 36^\\circ \\cdot \\sin 18^\\circ}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "Pay ve paydayı $2\\cos 18^\\circ$ ile çarpalım:\n$$\\dfrac{2\\cos 18^\\circ}{\\cos 36^\\circ \\cdot (2\\sin 18^\\circ\\cos 18^\\circ)} = \\dfrac{2\\cos 18^\\circ}{\\cos 36^\\circ\\sin 36^\\circ} = \\dfrac{4\\cos 18^\\circ}{\\sin 72^\\circ} = \\dfrac{4\\cos 18^\\circ}{\\cos 18^\\circ} = \\mathbf{4}.$$",
      "questions": [
        {
          "id": "t02-ex19-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin 18^\\circ \\cdot \\cos 36^\\circ$ çarpımının değeri kaçtır?",
          "finalAnswer": "$\\dfrac{1}{4}$",
          "acceptedAnswers": [
            "1/4",
            "0.25"
          ],
          "solution": "Örnek 19'un çarpmaya göre tersidir: $\\mathbf{\\dfrac{1}{4}}$.",
          "tip": "Pay ve paydayı $2\\cos 18^\\circ$ ile çarpınız.",
          "trap": "$\\sin 72^\\circ = \\cos 18^\\circ$ sadeleşir."
        },
        {
          "id": "t02-ex19-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cos 36^\\circ \\cdot \\cos 72^\\circ$ çarpımı kaçtır?",
          "finalAnswer": "$\\dfrac{1}{4}$",
          "acceptedAnswers": [
            "1/4",
            "0.25"
          ],
          "solution": "$\\cos 72^\\circ = \\sin 18^\\circ$ olduğundan $\\cos 36^\\circ\\sin 18^\\circ = \\mathbf{\\dfrac{1}{4}}$.",
          "tip": "$72^\\circ$ ile $18^\\circ$ tümlerdir.",
          "trap": "Sonuç yine $1/4$ çıkar."
        },
        {
          "id": "t02-ex19-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{1}{\\sin 18^\\circ \\cdot \\cos 36^\\circ} + 2$ işleminin sonucu kaçtır?",
          "finalAnswer": "$6$",
          "acceptedAnswers": [
            "6"
          ],
          "solution": "$4 + 2 = \\mathbf{6}$.",
          "tip": "Kesrin değeri $4$'tür.",
          "trap": "Toplamayı unutmayınız."
        },
        {
          "id": "t02-ex19-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\sin 54^\\circ \\cdot \\sin 18^\\circ$ çarpımının değeri kaçtır?",
          "finalAnswer": "$\\dfrac{1}{4}$",
          "acceptedAnswers": [
            "1/4",
            "0.25"
          ],
          "solution": "$\\sin 54^\\circ = \\cos 36^\\circ \\implies \\cos 36^\\circ\\sin 18^\\circ = \\mathbf{\\dfrac{1}{4}}$.",
          "tip": "$54^\\circ + 36^\\circ = 90^\\circ$ tümlerliğini kullanınız.",
          "trap": "Farklı görünse de aynı $18^\\circ$–$36^\\circ$ kalıbıdır."
        }
      ]
    },
    {
      "exampleNo": 20,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "sin2x / (1 − cos2x) = cot x Kalıbı",
      "page": 7,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Hızlı Kalıplar:**\n$\\dfrac{\\sin 2x}{1 - \\cos 2x} = \\cot x, \\qquad \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\tan x$",
      "originalProblem": "$\\dfrac{\\sin 26^\\circ}{1 - \\cos 26^\\circ}$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$\\dfrac{\\sin 26^\\circ}{1 - \\cos 26^\\circ} = \\dfrac{2\\sin 13^\\circ\\cos 13^\\circ}{1 - (1 - 2\\sin^2 13^\\circ)} = \\dfrac{2\\sin 13^\\circ\\cos 13^\\circ}{2\\sin^2 13^\\circ} = \\dfrac{\\cos 13^\\circ}{\\sin 13^\\circ} = \\mathbf{\\cot 13^\\circ}$.",
      "questions": [
        {
          "id": "t02-ex20-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\dfrac{\\sin 40^\\circ}{1 - \\cos 40^\\circ}$ ifadesinin eşiti nedir?",
          "finalAnswer": "$\\cot 20^\\circ$",
          "acceptedAnswers": [
            "cot20°",
            "cot20"
          ],
          "solution": "$\\dfrac{2\\sin 20^\\circ\\cos 20^\\circ}{2\\sin^2 20^\\circ} = \\mathbf{\\cot 20^\\circ}$.",
          "tip": "Açı yarıya iner: $40^\\circ \\to 20^\\circ$.",
          "trap": "Paydada eksi varsa $\\cot$, artı varsa $\\tan$ çıkar."
        },
        {
          "id": "t02-ex20-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\dfrac{\\sin 50^\\circ}{1 + \\cos 50^\\circ}$ ifadesinin eşiti nedir?",
          "finalAnswer": "$\\tan 25^\\circ$",
          "acceptedAnswers": [
            "tan25°",
            "tan25"
          ],
          "solution": "$\\dfrac{2\\sin 25^\\circ\\cos 25^\\circ}{2\\cos^2 25^\\circ} = \\mathbf{\\tan 25^\\circ}$.",
          "tip": "$1 + \\cos 50^\\circ = 2\\cos^2 25^\\circ$ yazınız.",
          "trap": "$\\tan$ ile $\\cot$'u karıştırmayınız."
        },
        {
          "id": "t02-ex20-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\dfrac{\\sin 60^\\circ}{1 - \\cos 60^\\circ}$ ifadesinin sayısal değeri kaçtır?",
          "finalAnswer": "$\\sqrt{3}$",
          "acceptedAnswers": [
            "√3"
          ],
          "solution": "$\\cot 30^\\circ = \\mathbf{\\sqrt{3}}$.",
          "tip": "Doğrudan $\\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$ ile de doğrulanır.",
          "trap": "Hızlı kalıp her açıda geçerlidir."
        },
        {
          "id": "t02-ex20-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\dfrac{\\sin 20^\\circ}{1 - \\cos 20^\\circ} \\cdot \\tan 10^\\circ$ çarpımı kaçtır?",
          "finalAnswer": "$1$",
          "acceptedAnswers": [
            "1"
          ],
          "solution": "$\\cot 10^\\circ \\cdot \\tan 10^\\circ = \\mathbf{1}$.",
          "tip": "Kesir $\\cot 10^\\circ$ olur.",
          "trap": "$\\tan x \\cdot \\cot x = 1$."
        }
      ]
    },
    {
      "exampleNo": 21,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Ters Trigonometrik Fonksiyonlarda Yarım Açı",
      "page": 8,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Tanjant ve Kotanjant Yarım Açı Formülleri:**\n$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x}, \\quad \\cot 2x = \\dfrac{1}{\\tan 2x} = \\dfrac{\\cot^2 x - 1}{2\\cot x}$\n**Pratik Geçiş:** $\\tan x = \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{1 - \\cos 2x}{\\sin 2x}$\n**Yöntem:** $\\arcsin(\\dots) = \\theta$ veya $\\arccos(\\dots) = \\theta$ dönüşümü yapıp dik üçgen çiziniz.",
      "originalProblem": "$\\tan\\left(2\\arcsin\\dfrac{2}{\\sqrt{13}}\\right)$ ifadesinin eşitini bulunuz.",
      "originalSolution": "$\\arcsin\\dfrac{2}{\\sqrt{13}} = \\theta$ diyelim. $\\sin\\theta = \\dfrac{2}{\\sqrt{13}}$ olur.\nDik üçgende komşu kenar $= \\sqrt{13 - 4} = 3 \\implies \\tan\\theta = \\dfrac{2}{3}$.\n$$\\tan 2\\theta = \\dfrac{2\\cdot\\frac{2}{3}}{1 - \\frac{4}{9}} = \\dfrac{4/3}{5/9} = \\mathbf{\\dfrac{12}{5}}.$$",
      "questions": [
        {
          "id": "t02-ex21-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "$\\sin\\left(2\\arcsin\\dfrac{3}{5}\\right)$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$\\dfrac{24}{25}$",
          "acceptedAnswers": [
            "24/25"
          ],
          "solution": "$\\theta = \\arcsin\\frac{3}{5} \\implies \\sin\\theta = \\frac{3}{5}, \\cos\\theta = \\frac{4}{5} \\implies \\sin 2\\theta = \\mathbf{\\dfrac{24}{25}}$.",
          "tip": "$\\arcsin\\frac{3}{5} = \\theta$ diyerek $\\sin 2\\theta$'yı bulunuz.",
          "trap": "$\\sin(2\\arcsin x) \\ne 2x$!"
        },
        {
          "id": "t02-ex21-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "$\\cos\\left(2\\arccos\\dfrac{2}{3}\\right)$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$-\\dfrac{1}{9}$",
          "acceptedAnswers": [
            "-1/9"
          ],
          "solution": "$\\cos\\theta = \\frac{2}{3} \\implies \\cos 2\\theta = 2\\cdot\\frac{4}{9} - 1 = \\mathbf{-\\dfrac{1}{9}}$.",
          "tip": "Dik üçgen çizmeye bile gerek yok: $2\\cos^2\\theta - 1$.",
          "trap": "Karesini doğru alınız."
        },
        {
          "id": "t02-ex21-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "$\\tan\\left(2\\arctan\\dfrac{1}{4}\\right)$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$\\dfrac{8}{15}$",
          "acceptedAnswers": [
            "8/15"
          ],
          "solution": "$\\tan\\theta = \\frac{1}{4} \\implies \\tan 2\\theta = \\dfrac{2/4}{1 - 1/16} = \\dfrac{1/2}{15/16} = \\mathbf{\\dfrac{8}{15}}$.",
          "tip": "Doğrudan $\\tan 2\\theta$ formülünü uygulayınız.",
          "trap": "Kesri ters çevirip çarpmaya dikkat ediniz."
        },
        {
          "id": "t02-ex21-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "$\\sin\\left(2\\arccos\\left(-\\dfrac{1}{3}\\right)\\right)$ ifadesinin değeri kaçtır?",
          "finalAnswer": "$-\\dfrac{4\\sqrt{2}}{9}$",
          "acceptedAnswers": [
            "-4√2/9"
          ],
          "solution": "$\\theta \\in (\\frac{\\pi}{2}, \\pi)$ olduğundan $\\cos\\theta = -\\frac{1}{3}$ ve $\\sin\\theta = +\\frac{2\\sqrt{2}}{3}$. $\\sin 2\\theta = 2\\cdot\\frac{2\\sqrt{2}}{3}\\cdot\\left(-\\frac{1}{3}\\right) = \\mathbf{-\\dfrac{4\\sqrt{2}}{9}}$.",
          "tip": "$\\arccos(-)$ II. bölgededir; sinüs pozitif, kosinüs negatiftir.",
          "trap": "Sonucun işaretini eksi almayı unutmayınız."
        }
      ]
    },
    {
      "exampleNo": 22,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Dik Üçgende Muhteşem Üçlü ile Yarım Açı Uygulaması",
      "page": 8,
      "ruleSummary": "**Sinüs ve Kosinüs Yarım Açı Formülleri:**\n$\\sin 2x = 2 \\cdot \\sin x \\cdot \\cos x$\n$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$\n**Geometri Bağlantısı:** Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısına eşittir (**Muhteşem Üçlü**). İkizkenar üçgende dış açı taban açısının 2 katıdır ($\\alpha = 2x$).",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 260 155\" width=\"240\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"24,132 232,132 162,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"162\" y1=\"24\" x2=\"128\" y2=\"132\" stroke=\"#0284c7\" stroke-width=\"2\"/><path d=\"M 152,39 L 160,44 L 168,33\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><circle cx=\"159\" cy=\"36\" r=\"1.4\" fill=\"#0f172a\"/><path d=\"M 134,113 A 20,20 0 0,1 148,132\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><text x=\"147\" y=\"123\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">α</text><line x1=\"72\" y1=\"127\" x2=\"77\" y2=\"137\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"77\" y1=\"127\" x2=\"82\" y2=\"137\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"176\" y1=\"127\" x2=\"181\" y2=\"137\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"181\" y1=\"127\" x2=\"186\" y2=\"137\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"159\" y=\"17\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"12\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"123\" y=\"148\" font-size=\"13\" font-weight=\"700\" fill=\"#0284c7\">D</text><text x=\"236\" y=\"142\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>Şekilde $ABC$ üçgen, $[AB] \\perp [AC]$, $m(\\widehat{ADC}) = \\alpha$, $|BD| = |DC|$, $\\sin(\\widehat{BAD}) = \\dfrac{7}{10}$ olduğuna göre, $\\cos\\alpha$ değerini bulunuz.",
      "originalSolution": "$ABC$ dik üçgeninde $|BD|=|DC|$ olduğundan **muhteşem üçlü** gereği $|AD| = |BD| = |DC|$ olur.\n$ABD$ ikizkenar üçgeninde $m(\\widehat{BAD}) = m(\\widehat{ABD}) = x$ dersek, dış açı teoreminden:\n$$\\alpha = x + x = 2x.$$\n$$\\cos\\alpha = \\cos 2x = 1 - 2\\sin^2 x = 1 - 2\\left(\\dfrac{7}{10}\\right)^2 = 1 - \\dfrac{98}{100} = \\mathbf{\\dfrac{1}{50}}.$$",
      "questions": [
        {
          "id": "t02-ex22-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Bir $ABC$ dik üçgeninde $[AB]\\perp[AC]$, $|BD|=|DC|$ ve $\\sin(\\widehat{BAD}) = \\dfrac{3}{5}$ ise $\\cos(\\widehat{ADC})$ kaçtır?",
          "finalAnswer": "$\\dfrac{7}{25}$",
          "acceptedAnswers": [
            "7/25"
          ],
          "solution": "Muhteşem üçlüden $\\alpha = 2x \\implies \\cos\\alpha = 1 - 2\\cdot\\dfrac{9}{25} = \\mathbf{\\dfrac{7}{25}}$.",
          "tip": "$|AD|=|BD|=|DC|$ eşitliğini şekil üzerinde işaretleyiniz.",
          "trap": "Dış açı $2x$ olur."
        },
        {
          "id": "t02-ex22-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Aynı dik üçgende $\\cos(\\widehat{ABD}) = \\dfrac{4}{5}$ olduğuna göre $\\sin(\\widehat{ADC})$ kaçtır?",
          "finalAnswer": "$\\dfrac{24}{25}$",
          "acceptedAnswers": [
            "24/25"
          ],
          "solution": "$\\sin x = \\frac{3}{5}, \\cos x = \\frac{4}{5} \\implies \\sin 2x = 2\\cdot\\frac{3}{5}\\cdot\\frac{4}{5} = \\mathbf{\\dfrac{24}{25}}$.",
          "tip": "$\\widehat{ABD} = x$ iken $\\widehat{ADC} = 2x$'tir.",
          "trap": "$\\sin 2x$ formülünü kullanınız."
        },
        {
          "id": "t02-ex22-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Bir $ABC$ dik üçgeninde $[AB]\\perp[AC]$, $|BD|=|DC|$ ve $\\tan(\\widehat{BAD}) = \\dfrac{1}{2}$ ise $\\tan(\\widehat{ADC})$ kaçtır?",
          "finalAnswer": "$\\dfrac{4}{3}$",
          "acceptedAnswers": [
            "4/3"
          ],
          "solution": "$\\tan\\alpha = \\tan 2x = \\dfrac{2(1/2)}{1 - 1/4} = \\mathbf{\\dfrac{4}{3}}$.",
          "tip": "Yine $\\alpha = 2x$ olduğundan doğrudan $\\tan 2x$ uygulanır.",
          "trap": "Payda $1 - \\tan^2 x$."
        },
        {
          "id": "t02-ex22-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Bir $ABC$ dik üçgeninde $[AB]\\perp[AC]$, $|BD|=|DC|$ ve $\\cos(\\widehat{ADC}) = \\dfrac{7}{25}$ ise $\\sin(\\widehat{ACB})$ kaçtır?",
          "finalAnswer": "$\\dfrac{4}{5}$",
          "acceptedAnswers": [
            "4/5",
            "0.8"
          ],
          "solution": "$\\cos 2x = \\frac{7}{25} \\implies 2\\cos^2 x - 1 = \\frac{7}{25} \\implies \\cos x = \\frac{4}{5}$. $m(\\widehat{ACB}) = 90^\\circ - x \\implies \\sin(\\widehat{ACB}) = \\cos x = \\mathbf{\\dfrac{4}{5}}$.",
          "tip": "$\\widehat{B} + \\widehat{C} = 90^\\circ$ tümlerliğini kullanınız.",
          "trap": "$\\sin C = \\cos B = \\cos x$ olur."
        }
      ]
    },
    {
      "exampleNo": 23,
      "section": "02",
      "sectionTitle": "Bölüm 02: Yarım Açı Formülleri",
      "sectionShort": "Bölüm 02",
      "topic": "Çemberde Teğet ve Merkez Açı ile Yarım Açı Uygulaması",
      "page": 8,
      "ruleSummary": "**Tanjant ve Kotanjant Yarım Açı Formülleri:**\n$\\tan 2x = \\dfrac{2\\tan x}{1 - \\tan^2 x}, \\quad \\cot 2x = \\dfrac{1}{\\tan 2x} = \\dfrac{\\cot^2 x - 1}{2\\cot x}$\n**Pratik Geçiş:** $\\tan x = \\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{1 - \\cos 2x}{\\sin 2x}$\n**Çember Özelliği:** Merkezden teğet değme noktasına çizilen yarıçap teğete diktir ($[OT]\\perp[AT]$). Aynı yayı gören merkez açı çevre açının 2 katıdır ($m(\\widehat{AOT}) = 2\\alpha$).",
      "originalProblem": "<div style=\"margin:8px 0;text-align:center;\"><svg viewBox=\"0 0 265 170\" width=\"245\" style=\"background:#ffffff;border-radius:8px;padding:6px;border:1px solid #cbd5e1;\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"155\" cy=\"95\" r=\"56\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"155\" cy=\"95\" r=\"2.5\" fill=\"#0f172a\"/><line x1=\"48\" y1=\"95\" x2=\"211\" y2=\"95\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"48\" y1=\"95\" x2=\"145\" y2=\"22\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"121\" y1=\"50\" x2=\"211\" y2=\"95\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"121\" cy=\"50\" r=\"2.6\" fill=\"#dc2626\"/><path d=\"M 188,83 A 25,25 0 0,0 186,95\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><text x=\"174\" y=\"91\" font-size=\"13\" font-weight=\"700\" fill=\"#0284c7\">α</text><text x=\"36\" y=\"106\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"90\" y=\"110\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"150\" y=\"112\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">O</text><text x=\"216\" y=\"100\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"108\" y=\"45\" font-size=\"13\" font-weight=\"700\" fill=\"#dc2626\">T</text><text x=\"70\" y=\"109\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">1</text><text x=\"123\" y=\"109\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">4</text></svg></div>Şekildeki $O$ merkezli çemberde $m(\\widehat{ACT}) = \\alpha$, $[AT]$ teğet, $|AB| = 1\\text{ br}$, $|BO| = 4\\text{ br}$ olduğuna göre, $\\tan\\alpha$ değerini bulunuz.",
      "originalSolution": "Çemberin yarıçapı $r = |BO| = |OT| = |OC| = 4\\text{ br}$'dir. $|AO| = 1 + 4 = 5\\text{ br}$.\n$[OT] \\perp [AT]$ olduğundan $ATO$ dik üçgeninde $|AT| = \\sqrt{5^2 - 4^2} = 3\\text{ br}$ olur.\n$OTC$ ikizkenar üçgeninden dış açı $m(\\widehat{AOT}) = 2\\alpha \\implies \\sin 2\\alpha = \\dfrac{3}{5}, \\cos 2\\alpha = \\dfrac{4}{5}$.\n$$\\tan\\alpha = \\dfrac{\\sin 2\\alpha}{1 + \\cos 2\\alpha} = \\dfrac{3/5}{1 + 4/5} = \\dfrac{3}{9} = \\mathbf{\\dfrac{1}{3}}.$$",
      "questions": [
        {
          "id": "t02-ex23-q1",
          "level": 1,
          "levelTitle": "Seviye 1 • Kolay (Temel Kavrama)",
          "text": "Şekildeki çemberde $|AB|=1$, $|BO|=4$ iken $\\tan 2\\alpha$ değeri kaçtır?",
          "finalAnswer": "$\\dfrac{3}{4}$",
          "acceptedAnswers": [
            "3/4",
            "0.75"
          ],
          "solution": "$ATO$ 3-4-5 dik üçgeninde $\\tan 2\\alpha = \\dfrac{|AT|}{|OT|} = \\mathbf{\\dfrac{3}{4}}$.",
          "tip": "$[OT]$ yarıçapını çizince dik üçgen oluşur.",
          "trap": "Merkez açı $2\\alpha$ olur."
        },
        {
          "id": "t02-ex23-q2",
          "level": 2,
          "levelTitle": "Seviye 2 • Kolay-Orta (Pekiştirme)",
          "text": "Aynı çember düzeninde $|AB| = 8\\text{ br}$, $|BO| = 5\\text{ br}$ olduğuna göre $\\tan\\alpha$ kaçtır?",
          "finalAnswer": "$\\dfrac{2}{3}$",
          "acceptedAnswers": [
            "2/3"
          ],
          "solution": "$|OT|=5, |AO|=13 \\implies |AT|=12$ (5-12-13 üçgeni). $\\tan\\alpha = \\dfrac{12}{5 + 13} = \\dfrac{12}{18} = \\mathbf{\\dfrac{2}{3}}$.",
          "tip": "Dikkat: $BTC$ veya $ATC$ dik üçgeninde $\\tan\\alpha = \\frac{|AT|}{|OT|+|AO|}$ pratik formülü çalışır!",
          "trap": "Yarıçap $|OC| = |OT|$ olduğu için $|AO| + |OC|$ değil, $\\frac{\\sin 2\\alpha}{1+\\cos 2\\alpha} = \\frac{|AT|}{|AO|+|OT|}$."
        },
        {
          "id": "t02-ex23-q3",
          "level": 3,
          "levelTitle": "Seviye 3 • Orta (Standart Sınav Seviyesi)",
          "text": "Aynı çember düzeninde $|AB| = 9\\text{ br}$, $|BO| = 8\\text{ br}$ olduğuna göre $\\tan\\alpha$ kaçtır?",
          "finalAnswer": "$\\dfrac{3}{5}$",
          "acceptedAnswers": [
            "3/5",
            "0.6"
          ],
          "solution": "$|OT|=8, |AO|=17 \\implies |AT|=15$ (8-15-17 üçgeni). $\\tan\\alpha = \\dfrac{15}{8 + 17} = \\dfrac{15}{25} = \\mathbf{\\dfrac{3}{5}}$.",
          "tip": "8-15-17 özel üçgenini kullanınız.",
          "trap": "Kesri en sade hale getiriniz."
        },
        {
          "id": "t02-ex23-q4",
          "level": 4,
          "levelTitle": "Seviye 4 • Orta-Zor (Yeni Nesil & Uygulama)",
          "text": "Örnek 23'teki çemberde $|CT|$ kirişinin uzunluğu kaç birimdir?",
          "finalAnswer": "$\\dfrac{12\\sqrt{10}}{5}$",
          "acceptedAnswers": [
            "12√10/5"
          ],
          "solution": "$\\tan\\alpha = \\frac{1}{3} \\implies \\cos\\alpha = \\frac{3}{\\sqrt{10}}$. $BTC$ dik üçgeninde hipotenüs çap $|BC|=8 \\implies |CT| = 8\\cos\\alpha = \\dfrac{24}{\\sqrt{10}} = \\mathbf{\\dfrac{12\\sqrt{10}}{5}}$.",
          "tip": "Çapı gören çevre açı $90^\\circ$ ($m(\\widehat{BTC})=90^\\circ$) olur!",
          "trap": "Çap $2r = 8$ birimdir."
        }
      ]
    }
  ]
};
