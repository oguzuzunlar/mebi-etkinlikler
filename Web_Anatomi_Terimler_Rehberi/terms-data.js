/* Web Anatomi Stüdyosu — Teknik Terimler Veri Kataloğu (43 Terim) */
/* file:// uyumluluğu için ES module yerine global namespace kullanılır. */

window.WEB_TERM_CATEGORIES = {
  all: { label: 'Tümü', color: '#818cf8' },
  browser: { label: 'Tarayıcı & SEO', color: '#38bdf8' },
  layout: { label: 'Yerleşim', color: '#34d399' },
  ui: { label: 'Arayüz', color: '#fbbf24' },
  css: { label: 'CSS', color: '#f472b6' },
  arch: { label: 'DOM & API', color: '#a78bfa' }
};

window.WEB_TERMS = [
  /* ===================== 1. TARAYICI, URL & SEO (4) ===================== */
  {
    id: 'favicon',
    termEn: 'Favicon & Tab Title',
    termTr: 'Site Simgesi ve Sekme Başlığı',
    tagHint: '<link rel="icon"> · <title>',
    category: 'browser',
    level: 'Temel',
    parentId: null,
    summary: 'Tarayıcı sekmesinde, yer imlerinde ve mobil ana ekranda görünen küçük site simgesi ile sayfanın resmî başlığını tanımlar.',
    explanation: 'Favicon, kullanıcının çok sayıda açık sekme arasında sitenizi anında tanımasını sağlar. Modern tarayıcılar keskin görünüm ve koyu/açık tema uyumu için inline veya harici SVG favicon dosyalarını destekler. <title> etiketi ise hem sekme başlığını hem de Google arama sonuçlarındaki mavi başlık satırını belirleyen en kritik SEO sinyallerinden biridir.',
    useCases: [
      'Çoklu sekme kullanımında marka kimliğini hızlıca ayırt etme.',
      'Arama motoru sonuç sayfalarında (SERP) tıklanabilir sayfa başlığı gösterme.',
      'Mobil cihazlara kısayol eklendiğinde uygulama simgesi sağlama (apple-touch-icon).'
    ],
    bestPractices: [
      'Başlık uzunluğunu 50–60 karakter aralığında tutarak kesilmesini önleyin.',
      'Vektörel SVG favicon ile birlikte eski tarayıcılar için PNG veya ICO yedeği tanımlayın.',
      'Her alt sayfa için benzersiz ve içeriği açıklayan bir <title> değeri üretin.'
    ],
    related: ['seo-meta', 'url-anatomy', 'brand-logo'],
    code: {
      html: `<head>
  <!-- Tarayıcı sekmesi ve Google sonuç başlığı -->
  <title>NovaWeb Akademi | Modern Web Geliştirme</title>

  <!-- Modern SVG Favicon (tema uyumlu) -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

  <!-- iOS ana ekran simgesi -->
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
</head>`,
      css: `/* Favicon doğrudan <head> içinde tanımlanır; simüle sekme görünümü */
.browser-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 8px 8px 0 0;
  background: #1e293b;
  color: #f8fafc;
}
.tab-favicon {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}`,
      js: `// Sekme başlığını ve favicon'u dinamik güncelleme (ör. okunmamış bildirim)
function setTabTitle(count) {
  const base = 'NovaWeb Akademi | Modern Web';
  document.title = count > 0 ? '(' + count + ') ' + base : base;
}

// Dinamik SVG favicon örneği
function setFaviconBadge(color) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
    + '<rect width="32" height="32" rx="8" fill="' + color + '"/></svg>';
  const link = document.querySelector('link[rel="icon"]');
  if (link) link.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
}`
    },
    propertiesGuide: [
      { prop: 'rel="icon"', values: 'icon | shortcut icon | apple-touch-icon', desc: 'Bağlantılı dosyanın sekme veya ana ekran simgesi olduğunu belirtir.' },
      { prop: 'type', values: 'image/svg+xml | image/png | image/x-icon', desc: 'Tarayıcıya simge dosyasının MIME türünü bildirir.' },
      { prop: 'sizes', values: '16x16 | 32x32 | 180x180 | any', desc: 'Simge çözünürlüğünü belirtir; SVG için any kullanılır.' },
      { prop: '<title>', values: 'Düz metin (50–60 karakter)', desc: 'HTML içermez; sekme, yer imi ve arama motoru başlığıdır.' }
    ],
    controls: [
      { type: 'color', label: 'Sekme Arka Planı', cssProp: 'backgroundColor', defaultVal: '#1e293b' },
      { type: 'color', label: 'Favicon Vurgu Rengi', cssProp: 'backgroundColor', targetSelector: '.tab-favicon-mark', defaultVal: '#6366f1' },
      { type: 'range', label: 'Favicon Köşe Yuvarlaklığı', cssProp: 'borderRadius', targetSelector: '.tab-favicon-mark', unit: 'px', min: 0, max: 10, step: 1, defaultVal: 4 },
      { type: 'range', label: 'Sekme Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 10, max: 15, step: 1, defaultVal: 12 }
    ]
  },
  {
    id: 'url-anatomy',
    termEn: 'URL Anatomy',
    termTr: 'URL Yapısı ve Bileşenleri',
    tagHint: 'https://domain/path?q=1#hash',
    category: 'browser',
    level: 'Temel',
    parentId: null,
    summary: 'Bir web kaynağının adresini oluşturan protokol, alt alan adı, alan adı, yol (path), sorgu parametreleri (query) ve çapa (hash) parçalarıdır.',
    explanation: 'URL (Uniform Resource Locator), tarayıcının hangi sunucuya, hangi protokolle ve hangi kaynak için istek göndereceğini belirler. HTTPS veriyi şifreler; alt alan adı (subdomain) servisi ayırır; path sunucudaki sayfayı/rotayı gösterir; query string (?anahtar=değer) filtreleme ve sıralama verisi taşır; hash (#bölüm) ise sayfa içi belirli bir id konumuna kaydırmayı sağlar.',
    useCases: [
      'REST API ve frontend yönlendirme (routing) ile sayfa durumunu paylaşılabilir kılma.',
      'Filtre ve arama terimlerini query parametresi olarak adres çubuğunda saklama.',
      'İçindekiler bağlantılarıyla sayfa içindeki belirli bölümlere (#bilesenler) doğrudan atlama.'
    ],
    bestPractices: [
      'Kullanıcı dostu ve okunabilir (slug) yollar kullanın: /kurslar/frontend.',
      'Query parametrelerinde şifre, token gibi hassas verileri asla taşımayın.',
      'Tüm üretim sitelerinde HTTPS protokolünü zorunlu kılın.'
    ],
    related: ['favicon', 'seo-meta', 'api-fetch', 'breadcrumb'],
    code: {
      html: `<!-- Sayfa içi çapa (#hash) ve parametreli bağlantı örneği -->
<a href="https://akademi.novaweb.dev/kurslar/frontend?seviye=temel#bilesenler">
  Temel Frontend Bileşenleri Kursuna Git
</a>`,
      css: `/* URL parçalarını renk kodlarıyla ayıran eğitim bileşeni */
.url-protocol { color: #34d399; } /* https:// */
.url-sub      { color: #38bdf8; } /* akademi. */
.url-domain   { color: #f8fafc; font-weight: 600; } /* novaweb.dev */
.url-path     { color: #fbbf24; } /* /kurslar/frontend */
.url-query    { color: #f472b6; } /* ?seviye=temel */
.url-hash     { color: #a78bfa; } /* #bilesenler */`,
      js: `// Modern URL API ile adres parçalarını güvenle ayrıştırma
const url = new URL('https://akademi.novaweb.dev/kurslar/frontend?seviye=temel&siralama=populer#bilesenler');

console.log(url.protocol); // "https:"
console.log(url.hostname); // "akademi.novaweb.dev"
console.log(url.pathname); // "/kurslar/frontend"
console.log(url.searchParams.get('seviye')); // "temel"
console.log(url.hash);     // "#bilesenler"

// Sayfayı yenilemeden query parametresi güncelleme
url.searchParams.set('sayfa', '2');
// window.history.replaceState({}, '', url);`
    },
    propertiesGuide: [
      { prop: 'protocol', values: 'https: | http:', desc: 'İletişim kuralıdır; HTTPS TLS şifrelemesi kullanır.' },
      { prop: 'hostname', values: 'akademi.novaweb.dev', desc: 'Sunucu adresini (alt alan adı + alan adı) belirtir.' },
      { prop: 'pathname', values: '/kurslar/frontend', desc: 'Kaynak yolunu (route) temsil eder.' },
      { prop: 'search (query)', values: '?anahtar=deger&a=b', desc: 'Filtre, sıralama veya sayfa gibi ek parametreleri taşır.' },
      { prop: 'hash', values: '#bilesenler', desc: 'Sayfa içi hedef elemanın id değeridir; sunucuya gönderilmez.' }
    ],
    controls: [
      { type: 'action', label: 'Query Parametresi', buttonText: 'Query Parametresini Değiştir', actionId: 'toggle-url-query' },
      { type: 'range', label: 'Adres Çubuğu Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 10, max: 15, step: 0.5, defaultVal: 12 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 24, step: 1, defaultVal: 8 },
      { type: 'color', label: 'Adres Çubuğu Zemini', cssProp: 'backgroundColor', defaultVal: '#0f172a' }
    ]
  },
  {
    id: 'viewport',
    termEn: 'Viewport & Breakpoints',
    termTr: 'Görünüm Alanı ve Duyarlı Kırılımlar',
    tagHint: '<meta name="viewport"> · @media',
    category: 'browser',
    level: 'Temel',
    parentId: null,
    summary: 'Kullanıcının web sayfasını gördüğü cihaz penceresinin görünür alanıdır; responsive tasarım kırılım noktaları (breakpoints) bu genişliğe göre yerleşimi uyarlar.',
    explanation: 'Mobil cihazlar <meta name="viewport" content="width=device-width, initial-scale=1"> etiketi olmadan siteyi masaüstü genişliğinde (genellikle 980px) çizip küçültür. Bu etiket sayesinde CSS pikselleri gerçek ekran genişliğiyle eşleşir ve @media (max-width: ...) sorgularıyla masaüstü, tablet (768px) ve mobil (390px) düzenleri oluşturulur.',
    useCases: [
      'Aynı HTML kodunu telefon, tablet ve masaüstünde okunabilir kılma.',
      'Mobil görünümde çok sütunlu ızgarayı tek sütuna dönüştürme.',
      'Tam ekran hero alanlarında 100svh/100dvh ile mobil tarayıcı çubuğuna uyum sağlama.'
    ],
    bestPractices: [
      'Önce mobil (mobile-first: min-width) yaklaşımıyla CSS yazarak gereksiz ezmeleri azaltın.',
      'user-scalable=no kullanmayın; görme güçlüğü çeken kullanıcıların yakınlaştırma hakkını koruyun.',
      'İçerik kırıldığı noktada breakpoint belirleyin; yalnızca belirli telefon modellerine göre sabitlemeyin.'
    ],
    related: ['css-grid', 'container', 'above-the-fold', 'lazy-image'],
    code: {
      html: `<head>
  <!-- Mobil cihazlarda doğru ölçeklendirme için zorunlu etiket -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>`,
      css: `/* Mobile-first duyarlı ızgara kırılım noktaları */
.grid {
  display: grid;
  grid-template-columns: 1fr; /* Mobil: 1 sütun */
  gap: 16px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr); /* Tablet: 2 sütun */
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr); /* Masaüstü: 3 sütun */
  }
}`,
      js: `// Pencere kırılımını JS ile dinleme (matchMedia)
const tabletQuery = window.matchMedia('(max-width: 768px)');
function handleViewport(e) {
  console.log(e.matches ? 'Mobil/Tablet düzeni' : 'Masaüstü düzeni');
}
tabletQuery.addEventListener('change', handleViewport);
handleViewport(tabletQuery);`
    },
    propertiesGuide: [
      { prop: 'width=device-width', values: 'device-width | sabit px', desc: 'Sayfa genişliğini cihazın mantıksal ekran genişliğine eşitler.' },
      { prop: 'initial-scale', values: '1.0', desc: 'İlk açılıştaki yakınlaştırma oranını belirler.' },
      { prop: '@media (min-width)', values: '640px | 768px | 1024px | 1280px', desc: 'Belirtilen genişlik ve üstünde geçerli CSS kurallarını uygular.' },
      { prop: '100dvh', values: 'vh | svh | dvh', desc: 'Mobil adres çubuğu açılıp kapandığında güncellenen dinamik yükseklik birimidir.' }
    ],
    controls: [
      { type: 'action', label: 'Masaüstü Görünüm', buttonText: 'Masaüstü (%100)', actionId: 'vp-desktop' },
      { type: 'action', label: 'Tablet Görünüm', buttonText: 'Tablet (768px)', actionId: 'vp-tablet' },
      { type: 'action', label: 'Mobil Görünüm', buttonText: 'Mobil (390px)', actionId: 'vp-mobile' }
    ]
  },
  {
    id: 'seo-meta',
    termEn: 'Meta Tags, SEO & Open Graph',
    termTr: 'Meta Etiketleri, SEO ve Sosyal Paylaşım',
    tagHint: '<meta name="description"> · og:title',
    category: 'browser',
    level: 'Orta',
    parentId: null,
    summary: 'Sayfa içinde görünmeyen ama arama motorlarına ve sosyal medya platformlarına sayfa hakkında yapılandırılmış bilgi veren <head> etiketleridir.',
    explanation: 'Meta etiketleri sayfanın özetini (description), karakter kodlamasını (UTF-8), indekslenme iznini (robots) ve asıl adresini (canonical) bildirir. Open Graph (og:*) ve Twitter Card etiketleri ise bağlantınız WhatsApp, LinkedIn veya X üzerinde paylaşıldığında görünecek başlık, açıklama ve önizleme görselini kontrol eder.',
    useCases: [
      'Arama motoru sonuçlarında kullanıcıyı çeken açıklama metni gösterme.',
      'Sosyal medyada link paylaşıldığında zengin önizleme kartı (görsel + başlık) üretme.',
      'Kopya içerik sorunlarını canonical etiketiyle tek ana URL üzerinde birleştirme.'
    ],
    bestPractices: [
      'meta description uzunluğunu 140–160 karakter civarında ve özgün tutun.',
      'og:image için 1200×630 px boyutunda yüksek kaliteli görsel sağlayın.',
      'Her HTML belgesinde <html lang="tr"> ve <meta charset="UTF-8"> bulundurun.'
    ],
    related: ['favicon', 'url-anatomy', 'typography', 'a11y-aria'],
    code: {
      html: `<head>
  <meta charset="UTF-8" />
  <meta name="description" content="43 etkileşimli örnekle modern web geliştirici terimlerini keşfedin." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://akademi.novaweb.dev/kurslar/frontend" />

  <!-- Open Graph (WhatsApp, LinkedIn, Facebook önizlemesi) -->
  <meta property="og:title" content="NovaWeb Akademi — Web Anatomi" />
  <meta property="og:description" content="HTML, CSS ve JS terimlerini canlı olarak inceleyin." />
  <meta property="og:image" content="https://akademi.novaweb.dev/og-cover.png" />
  <meta property="og:type" content="website" />
</head>`,
      css: `/* Meta etiketleri tarayıcı tuvalinde çizilmez;
   yalnızca rozet önizlemesinin görünümü stillendirilir. */
.seo-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 999px;
  padding: 2px 8px;
}`,
      js: `// Çalışma zamanında meta description okuma
const desc = document.querySelector('meta[name="description"]')?.content;
console.log('Sayfa açıklaması:', desc);`
    },
    propertiesGuide: [
      { prop: 'name="description"', values: '140–160 karakter özet', desc: 'Arama motoru sonuçlarında başlığın altında görünen özettir.' },
      { prop: 'name="robots"', values: 'index, follow | noindex, nofollow', desc: 'Arama motoru botlarının sayfayı dizine ekleyip eklemeyeceğini belirler.' },
      { prop: 'rel="canonical"', values: 'Tam URL', desc: 'Yinelenen sayfalar arasında resmî/asil URL adresini bildirir.' },
      { prop: 'property="og:image"', values: '1200×630 px görsel URL', desc: 'Sosyal medya paylaşım kartındaki kapak görselini belirler.' }
    ],
    controls: [
      { type: 'color', label: 'Rozet Yazı Rengi', cssProp: 'color', defaultVal: '#38bdf8' },
      { type: 'color', label: 'Rozet Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#38bdf8' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 2, max: 20, step: 1, defaultVal: 12 }
    ]
  },

  /* ===================== 2. YERLEŞİM & YAPI (10) ===================== */
  {
    id: 'announcement-bar',
    termEn: 'Announcement Bar',
    termTr: 'Duyuru Şeridi',
    tagHint: '<div role="region"> · top banner',
    category: 'layout',
    level: 'Temel',
    parentId: null,
    summary: 'Sayfanın en üstünde yer alan; kampanya, yeni özellik, bakım bildirimi veya önemli bağlantıları dikkat çekici biçimde gösteren ince yatay şerittir.',
    explanation: 'Announcement Bar genellikle navbar üstünde konumlanır ve yüksek kontrastlı bir arka plan rengiyle kullanıcının gözünü ilk anda yakalar. Kapatılabilir (dismissible) olması ve kullanıcının kapatma tercihinin localStorage veya sessionStorage içinde tutulması iyi bir UX pratiğidir.',
    useCases: [
      'Yeni sürüm veya canlı yayın duyurusunu tüm sayfalarda paylaşma.',
      'E-ticaret sitelerinde ücretsiz kargo veya indirim kodu gösterme.',
      'Sistem bakımı veya kesinti uyarısını geçici olarak yayınlama.'
    ],
    bestPractices: [
      'Yüksekliğini ince tutun (32–44px) ki Hero içeriği ekran dışına itilmesin.',
      'Arka plan ve metin arasında WCAG AA (en az 4.5:1) kontrast oranı sağlayın.',
      'Kapatma butonu koyarsanız aria-label="Duyuruyu kapat" ekleyin.'
    ],
    related: ['header-navbar', 'above-the-fold', 'web-storage'],
    code: {
      html: `<div class="announcement-bar" role="region" aria-label="Önemli duyuru">
  <span>Yeni: Canlı CSS Flexbox & Grid atölyesi kayıtları açıldı!</span>
  <a href="#kayit">Hemen İncele →</a>
</div>`,
      css: `.announcement-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 8px 16px;
  background: linear-gradient(90deg, #4f46e5, #0891b2);
  color: #ffffff;
  font-size: 13px;
  font-weight: 500;
}`,
      js: `// Kapatılan duyuruyu hatırlamak için sessionStorage kullanımı
const bar = document.querySelector('.announcement-bar');
if (sessionStorage.getItem('hideBanner') === '1') {
  bar.hidden = true;
}`
    },
    propertiesGuide: [
      { prop: 'role="region"', values: 'region | status', desc: 'Ekran okuyucular için bağımsız bir içerik bölgesi tanımlar.' },
      { prop: 'padding', values: '8px 16px', desc: 'Metnin şerit kenarlarına yapışmasını önleyen iç boşluktur.' },
      { prop: 'justify-content', values: 'center | space-between', desc: 'Duyuru metni ve aksiyon linkinin yatay hizalamasını belirler.' },
      { prop: 'font-size', values: '12px–14px', desc: 'Ana başlıktan baskın olmamak için kompakt boyut kullanılır.' }
    ],
    controls: [
      { type: 'color', label: 'Arka Plan Rengi', cssProp: 'background', defaultVal: '#4f46e5' },
      { type: 'color', label: 'Metin Rengi', cssProp: 'color', defaultVal: '#ffffff' },
      { type: 'range', label: 'Dikey İç Boşluk', cssProp: 'paddingBlock', unit: 'px', min: 4, max: 20, step: 1, defaultVal: 9 },
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 11, max: 16, step: 1, defaultVal: 12 }
    ]
  },
  {
    id: 'header-navbar',
    termEn: 'Header & Sticky Navbar',
    termTr: 'Üst Bilgi ve Sabit Gezinme Çubuğu',
    tagHint: '<header> · position: sticky',
    category: 'layout',
    level: 'Temel',
    parentId: null,
    summary: 'Logoyu, ana menü linklerini, arama kutusunu ve hesap araçlarını barındıran üst bölgedir; sticky olduğunda kaydırma sırasında tepede sabit kalır.',
    explanation: '<header> etiketi sayfanın tanıtım/gezinme başlığını semantik olarak tanımlar. CSS position: sticky; top: 0 kuralı, elemanın normal akışta yer kaplamaya devam etmesini sağlar ancak kullanıcı sayfayı aşağı kaydırdığında ekranın üst kenarına yapışır. Arka planda hafif saydamlık ve backdrop-filter: blur() kullanmak modern bir derinlik katar.',
    useCases: [
      'Uzun içerikli sayfalarda ana menüye ve aramaya her an erişim sağlama.',
      'Marka logosu, navigasyon, tema anahtarı ve kullanıcı profilini tek şeritte toplama.',
      'Mobil görünümde linkleri hamburger menüye dönüştürme.'
    ],
    bestPractices: [
      'z-index değeri vererek diğer kartların navbar üzerinde görünmesini engelleyin.',
      'Ana sayfada birden fazla <header> olabilir ama üst gezinme için tek bir ana başlık bandı kullanın.',
      'Yüksekliğini 56–72px aralığında tutarak içerik alanını daraltmayın.'
    ],
    related: ['brand-logo', 'nav-links', 'z-index-stack', 'glass-card'],
    code: {
      html: `<header class="navbar">
  <a class="brand" href="/">NovaWeb</a>
  <nav aria-label="Ana menü">...</nav>
  <div class="navbar-actions">...</div>
</header>`,
      css: `.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 24px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e2e8f0;
}`,
      js: `// Kaydırma sonrası navbar'a gölge ekleme
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('is-scrolled', window.scrollY > 12);
});`
    },
    propertiesGuide: [
      { prop: 'position', values: 'sticky | fixed | static', desc: 'sticky, kaydırmada top değerine gelince sabitlenir.' },
      { prop: 'top', values: '0px', desc: 'Sticky elemanın üst kenara ne kadar mesafede yapışacağını belirtir.' },
      { prop: 'z-index', values: '40–1000', desc: 'Kaydırılan kartların navbar üstüne çıkmasını önler.' },
      { prop: 'backdrop-filter', values: 'blur(8px) | blur(16px)', desc: 'Navbar arkasından geçen içeriği bulanıklaştırır.' }
    ],
    controls: [
      { type: 'select', label: 'Konumlandırma', cssProp: 'position', options: [{ label: 'sticky (Sabit)', value: 'sticky' }, { label: 'relative (Normal)', value: 'relative' }], defaultVal: 'sticky' },
      { type: 'range', label: 'Dikey İç Boşluk', cssProp: 'paddingBlock', unit: 'px', min: 6, max: 24, step: 1, defaultVal: 12 },
      { type: 'range', label: 'Alt Çizgi Kalınlığı', cssProp: 'borderBottomWidth', unit: 'px', min: 0, max: 4, step: 1, defaultVal: 1 },
      { type: 'color', label: 'Alt Çizgi Rengi', cssProp: 'borderBottomColor', defaultVal: '#e2e8f0' }
    ]
  },
  {
    id: 'brand-logo',
    termEn: 'Brand Logo & Inline SVG',
    termTr: 'Marka Logosu ve Satır İçi SVG',
    tagHint: '<svg viewBox="...">',
    category: 'layout',
    level: 'Temel',
    parentId: 'header-navbar',
    summary: 'Üst menünün solunda yer alan ve genellikle ana sayfaya dönen vektörel marka simgesi ile marka adıdır.',
    explanation: 'Logo için satır içi (inline) SVG kullanmak, retina ve 4K ekranlarda piksellenme olmadan mükemmel keskinlik sunar. Ayrıca ayrı bir HTTP isteği gerektirmez ve CSS ile fill/stroke renkleri karanlık temada kolayca değiştirilebilir. viewBox niteliği SVG’nin iç koordinat sistemini tanımlar.',
    useCases: [
      'Her ekranda keskin görünen marka simgesi ve tipografik logo (wordmark) gösterme.',
      'Karanlık/aydınlık tema değişiminde logo rengini currentColor ile otomatik uyarlama.',
      'Tek tıkla ana sayfaya dönüş bağlantısı sunma.'
    ],
    bestPractices: [
      'Dekoratif olmayan logo bağlantısına aria-label="NovaWeb Ana Sayfa" ekleyin.',
      'SVG simgesine sabit width/height vererek yüklenme sırasındaki kaymayı (CLS) önleyin.',
      'Logo için <h1> etiketini değil, <a> içinde <span> veya <svg> kullanın.'
    ],
    related: ['header-navbar', 'favicon', 'theme-toggle'],
    code: {
      html: `<a href="/" class="brand-logo" aria-label="NovaWeb Akademi Ana Sayfa">
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect width="32" height="32" rx="9" fill="#6366f1" />
    <path d="M9 22V10l14 12V10" stroke="#fff" stroke-width="2.6" stroke-linecap="round" />
  </svg>
  <span>NovaWeb</span>
</a>`,
      css: `.brand-logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-decoration: none;
  color: var(--demo-text);
}`,
      js: `// SVG rengini dinamik değiştirme
const logoRect = document.querySelector('.brand-logo svg rect');
if (logoRect) logoRect.setAttribute('fill', '#06b6d4');`
    },
    propertiesGuide: [
      { prop: 'viewBox', values: '0 0 32 32', desc: 'SVG iç çizim koordinat uzayını (minX minY width height) tanımlar.' },
      { prop: 'letter-spacing', values: '-0.02em | 0.04em', desc: 'Harfler arasındaki mesafeyi (tracking) ayarlar.' },
      { prop: 'stroke-linecap', values: 'round | butt | square', desc: 'Vektör çizgi uçlarının biçimini belirler.' },
      { prop: 'aria-hidden', values: 'true', desc: 'Dekoratif ikonu ekran okuyucudan gizleyerek tekrarı önler.' }
    ],
    controls: [
      { type: 'color', label: 'Yazı Rengi', cssProp: 'color', defaultVal: '#0f172a' },
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 14, max: 26, step: 1, defaultVal: 17 },
      { type: 'range', label: 'Harf Aralığı', cssProp: 'letterSpacing', unit: 'px', min: -2, max: 4, step: 0.5, defaultVal: -0.5 },
      { type: 'range', label: 'Simge–Yazı Boşluğu', cssProp: 'gap', unit: 'px', min: 4, max: 18, step: 1, defaultVal: 8 }
    ]
  },
  {
    id: 'nav-links',
    termEn: 'Navigation Links & Active State',
    termTr: 'Gezinme Bağlantıları ve Aktif Durum',
    tagHint: '<nav> · aria-current="page"',
    category: 'layout',
    level: 'Temel',
    parentId: 'header-navbar',
    summary: 'Sitenin ana bölümlerine yönlendiren bağlantılar grubudur; aktif sayfa görsel olarak ve aria-current="page" ile işaretlenir.',
    explanation: '<nav> etiketi arama motorlarına ve ekran okuyuculara bu bölgenin ana gezinme alanı olduğunu bildirir. Mevcut sayfayı temsil eden linke yalnızca farklı bir renk vermek yetmez; erişilebilirlik için aria-current="page" niteliği de eklenmelidir.',
    useCases: [
      'Ana sayfa, Eğitimler, Kaynaklar ve Hakkımızda gibi üst düzey sayfalara geçiş.',
      'Kullanıcıya o anda sitenin hangi bölümünde bulunduğunu net biçimde gösterme.',
      'Tek sayfa uygulamalarda (SPA) aktif sekme göstergesi oluşturma.'
    ],
    bestPractices: [
      'Ana menüde 4–6 adet kısa ve anlaşılır bağlantı tutarak bilişsel yükü azaltın.',
      'Bir sayfada birden fazla <nav> varsa her birine benzersiz aria-label verin.',
      'Klavye odağı için görünür :focus-visible halkası bırakın.'
    ],
    related: ['header-navbar', 'dropdown-menu', 'breadcrumb', 'a11y-aria'],
    code: {
      html: `<nav class="nav-links" aria-label="Ana gezinme">
  <a href="#kurslar" class="nav-link is-active" aria-current="page">Kurslar</a>
  <a href="#rehber" class="nav-link">Rehber</a>
  <a href="#sss" class="nav-link">SSS</a>
</nav>`,
      css: `.nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
}
.nav-link {
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  color: #475569;
  transition: background 160ms, color 160ms;
}
.nav-link:hover, .nav-link.is-active {
  background: rgba(99, 102, 241, 0.1);
  color: #4f46e5;
}`,
      js: `// Aktif menü bağlantısını güncelleme
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-link').forEach((el) => {
      el.classList.remove('is-active');
      el.removeAttribute('aria-current');
    });
    link.classList.add('is-active');
    link.setAttribute('aria-current', 'page');
  });
});`
    },
    propertiesGuide: [
      { prop: 'aria-current="page"', values: 'page | step | true', desc: 'Ekran okuyucuya bu bağlantının aktif sayfa olduğunu bildirir.' },
      { prop: 'gap', values: '4px–24px', desc: 'Bağlantılar arasındaki yatay boşluğu kontrol eder.' },
      { prop: 'text-decoration', values: 'none | underline', desc: 'Alt çizgiyi yönetir; hover durumunda açmak yaygındır.' },
      { prop: 'transition', values: '160ms ease', desc: 'Renk ve zemin değişimlerini yumuşak hale getirir.' }
    ],
    controls: [
      { type: 'range', label: 'Link Aralığı (gap)', cssProp: 'gap', unit: 'px', min: 2, max: 24, step: 2, defaultVal: 6 },
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 11, max: 16, step: 1, defaultVal: 13 },
      { type: 'select', label: 'Yazı Kalınlığı', cssProp: 'fontWeight', options: [{ label: '400 Normal', value: '400' }, { label: '500 Orta', value: '500' }, { label: '700 Kalın', value: '700' }], defaultVal: '500' }
    ]
  },
  {
    id: 'breadcrumb',
    termEn: 'Breadcrumb',
    termTr: 'Ekmek Kırıntısı Gezinme İzi',
    tagHint: '<nav aria-label="Breadcrumb"> · <ol>',
    category: 'layout',
    level: 'Temel',
    parentId: null,
    summary: 'Kullanıcının site hiyerarşisinde hangi konumda olduğunu (Ana Sayfa / Eğitimler / Modern Web) gösteren ve üst dizinlere hızlı dönüş sağlayan yoldur.',
    explanation: 'Breadcrumb özellikle e-ticaret, dokümantasyon ve eğitim platformları gibi çok seviyeli yapılarda kaybolmayı önler. Semantik olarak sıralı bir liste (<ol>) içinde kurulur ve son öğe mevcut sayfayı temsil ettiği için bağlantı değil metin olarak (aria-current="page") yazılır. Ayraçlar (/, ›) CSS ::before ile eklendiğinde ekran okuyucular tarafından gereksiz yere okunmaz.',
    useCases: [
      'Kategori > Alt Kategori > Ürün hiyerarşisini gösterme.',
      'Kullanıcının bir üst kategoriye tek tıkla dönmesini sağlama.',
      'Google arama sonuçlarında URL yerine hiyerarşik yol gösterme (Schema.org BreadcrumbList).'
    ],
    bestPractices: [
      'Ayraç karakterini HTML metni yerine CSS ::before ve aria-hidden mantığıyla ekleyin.',
      'Son öğeyi tıklanabilir bağlantı yapmayın; aria-current="page" kullanın.',
      'Mobil ekranlarda çok uzarsa yatay kaydırma veya kısaltma uygulayın.'
    ],
    related: ['nav-links', 'url-anatomy', 'a11y-aria'],
    code: {
      html: `<nav aria-label="Breadcrumb" class="breadcrumb">
  <ol>
    <li><a href="/">Ana Sayfa</a></li>
    <li><a href="/egitimler">Eğitimler</a></li>
    <li aria-current="page">Modern Web Geliştirme</li>
  </ol>
</nav>`,
      css: `.breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 8px;
  font-size: 12px;
  color: #64748b;
}
.breadcrumb li + li::before {
  content: '/';
  margin-right: 8px;
  opacity: 0.5;
}`,
      js: `// Yol dizisinden dinamik breadcrumb üretme örneği
function buildBreadcrumb(parts) {
  return parts.map((p, i) => i === parts.length - 1
    ? '<li aria-current="page">' + p.label + '</li>'
    : '<li><a href="' + p.href + '">' + p.label + '</a></li>'
  ).join('');
}`
    },
    propertiesGuide: [
      { prop: '<ol>', values: 'Sıralı liste', desc: 'Hiyerarşik bir sıra olduğu için <ul> yerine <ol> tercih edilir.' },
      { prop: 'li + li::before', values: 'content: "/" | "›"', desc: 'İlk öğe hariç her öğenin önüne ayraç ekler.' },
      { prop: 'flex-wrap', values: 'wrap | nowrap', desc: 'Dar ekranlarda öğelerin taşmadan alt satıra geçmesini sağlar.' },
      { prop: 'aria-current="page"', values: 'page', desc: 'Son öğenin mevcut konum olduğunu belirtir.' }
    ],
    controls: [
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 10, max: 15, step: 0.5, defaultVal: 12 },
      { type: 'range', label: 'Üst–Alt Boşluk', cssProp: 'paddingBlock', unit: 'px', min: 4, max: 20, step: 1, defaultVal: 10 },
      { type: 'color', label: 'Metin Rengi', cssProp: 'color', defaultVal: '#64748b' }
    ]
  },
  {
    id: 'above-the-fold',
    termEn: 'Above the Fold',
    termTr: 'İlk Ekran Alanı',
    tagHint: 'İlk görünüm · 100svh · LCP',
    category: 'layout',
    level: 'Orta',
    parentId: null,
    summary: 'Kullanıcının sayfayı hiç kaydırmadan (scroll yapmadan) ilk anda gördüğü ekran bölgesidir.',
    explanation: 'Terim gazete yayıncılığından (kat yerinin üstü) gelir. Web performansında bu alandaki en büyük metin veya görselin çizilme süresi LCP (Largest Contentful Paint) metriğini doğrudan etkiler. Değer önerisi, ana başlık ve birincil CTA butonu mutlaka bu bölgede net biçimde görünmelidir.',
    useCases: [
      'İlk 3 saniyede "Bu site ne sunar?" sorusunu yanıtlama.',
      'Birincil aksiyon butonunu kaydırma gerektirmeden erişilebilir kılma.',
      'Kritik görsellerde loading="lazy" KULLANMAYARAK LCP süresini iyileştirme.'
    ],
    bestPractices: [
      'Bu alandaki görsellere loading="eager" ve fetchpriority="high" verin.',
      'Çok büyük duyuru şeridi ve dev navbar ile ilk ekranı boğmayın.',
      'Kullanıcıyı aşağı kaydırmaya teşvik eden görsel devamlılık (peek) bırakın.'
    ],
    related: ['hero-section', 'viewport', 'cta-button', 'lazy-image'],
    code: {
      html: `<section class="above-the-fold">
  <!-- Kaydırmadan görünen ana değer önerisi -->
  <div class="hero-section">...</div>
</section>`,
      css: `.above-the-fold {
  /* Üstte kalan ekran yüksekliğini dengeli doldurur */
  min-height: 360px;
  padding: 20px 0 12px;
  border-bottom: 1px dashed rgba(99, 102, 241, 0.25);
}`,
      js: `// LCP (Largest Contentful Paint) ölçümü için PerformanceObserver
if ('PerformanceObserver' in window) {
  new PerformanceObserver((list) => {
    const entries = list.getEntries();
    const last = entries[entries.length - 1];
    console.log('LCP:', Math.round(last.startTime), 'ms');
  }).observe({ type: 'largest-contentful-paint', buffered: true });
}`
    },
    propertiesGuide: [
      { prop: 'min-height', values: '360px | 70svh | 100svh', desc: 'İlk ekranın minimum dikey alanını tanımlar.' },
      { prop: 'LCP', values: '< 2.5 sn (İyi)', desc: 'İlk ekrandaki en büyük içeriğin yüklenme hızı metriğidir.' },
      { prop: 'fetchpriority', values: 'high | low | auto', desc: 'Kritik hero görseline indirme önceliği verir.' },
      { prop: 'border-bottom', values: 'dashed / solid', desc: 'Eğitim görünümünde katlama çizgisini temsil eder.' }
    ],
    controls: [
      { type: 'range', label: 'Dikey İç Boşluk', cssProp: 'paddingBlock', unit: 'px', min: 8, max: 48, step: 2, defaultVal: 18 },
      { type: 'select', label: 'Kat Çizgisi Stili', cssProp: 'borderBottomStyle', options: [{ label: 'Kesikli (dashed)', value: 'dashed' }, { label: 'Düz (solid)', value: 'solid' }, { label: 'Gizli (none)', value: 'none' }], defaultVal: 'dashed' },
      { type: 'color', label: 'Kat Çizgisi Rengi', cssProp: 'borderBottomColor', defaultVal: '#6366f1' }
    ]
  },
  {
    id: 'hero-section',
    termEn: 'Hero Section',
    termTr: 'Ana Tanıtım Bölümü',
    tagHint: '<section class="hero"> · grid 2-col',
    category: 'layout',
    level: 'Temel',
    parentId: 'above-the-fold',
    summary: 'Sayfanın vitrin alanıdır; güçlü bir <h1> başlık, kısa açıklama, ana aksiyon butonları (CTA) ve destekleyici görsel/kart içerir.',
    explanation: 'Hero bölümü ziyaretçinin dikkatini çekip hedef aksiyona (kayıt ol, incele, satın al) yönlendiren en önemli pazarlama ve kullanıcı deneyimi bloğudur. Genellikle CSS Grid ile masaüstünde 2 sütun (solda metin+CTA, sağda görsel/vitrin kartı), tablet ve mobilde ise 1 sütun olacak şekilde tasarlanır.',
    useCases: [
      'Açılış sayfalarında (landing page) ürünün temel faydasını öne çıkarma.',
      'Birincil ve ikincil CTA butonlarıyla kullanıcı akışını başlatma.',
      'Hafif degrade veya radyal ışık efektleriyle görsel hiyerarşi oluşturma.'
    ],
    bestPractices: [
      'Başlığı tek bir net vaade odaklayın; 2 satırı geçmemeye çalışın.',
      'Hero içinde yalnızca bir adet baskın birincil CTA butonu kullanın.',
      'Koyu/açık tema geçişinde metin kontrastını her iki temada doğrulayın.'
    ],
    related: ['above-the-fold', 'typography', 'cta-button', 'glass-card'],
    code: {
      html: `<section class="hero-section">
  <div class="hero-copy">
    <span class="badge">Yeni Müfredat</span>
    <h1>Modern Web Arayüzlerini Görerek Öğrenin</h1>
    <p>43 teknik terimi canlı demo site üzerinde inceleyin ve kodlayın.</p>
    <div class="hero-actions">
      <button class="btn-primary">Eğitime Başla</button>
      <button class="btn-ghost">Müfredatı Gör</button>
    </div>
  </div>
  <div class="hero-visual">...</div>
</section>`,
      css: `.hero-section {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: 28px;
  padding: 36px 32px;
  border-radius: 20px;
  background: linear-gradient(135deg, #eef2ff 0%, #ecfeff 100%);
}`,
      js: `// Hero görünümüne yumuşak giriş animasyonu (IntersectionObserver ile)
const hero = document.querySelector('.hero-section');
hero?.animate(
  [{ opacity: 0.9, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
  { duration: 420, easing: 'ease-out' }
);`
    },
    propertiesGuide: [
      { prop: 'grid-template-columns', values: '1.2fr 0.8fr | 1fr', desc: 'Metin ve görsel sütunlarının oranını belirler.' },
      { prop: 'gap', values: '24px–48px', desc: 'İki sütun arasındaki nefes alma boşluğudur.' },
      { prop: 'padding', values: '32px–64px', desc: 'Hero içeriğinin kenarlardan uzaklığını ayarlar.' },
      { prop: 'border-radius', values: '16px–28px', desc: 'Kart biçimli hero bloklarında köşe yumuşaklığını sağlar.' }
    ],
    controls: [
      { type: 'range', label: 'İç Boşluk (padding)', cssProp: 'padding', unit: 'px', min: 16, max: 52, step: 2, defaultVal: 28 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 32, step: 2, defaultVal: 18 },
      { type: 'range', label: 'Sütun Boşluğu (gap)', cssProp: 'gap', unit: 'px', min: 12, max: 48, step: 2, defaultVal: 24 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#c7d2fe' }
    ]
  },
  {
    id: 'container',
    termEn: 'Container & Max-Width',
    termTr: 'Kapsayıcı ve Maksimum Genişlik',
    tagHint: 'max-width · margin: 0 auto',
    category: 'layout',
    level: 'Temel',
    parentId: null,
    summary: 'İçeriğin ultra geniş monitörlerde sonsuza kadar yayılıp okunmaz hale gelmesini engelleyen ve yatayda ortalayan sarmalayıcıdır.',
    explanation: 'Çok uzun satır uzunlukları (80+ karakter) göz yorgunluğuna yol açar. Container sınıfı max-width (ör. 1120px veya 1280px) ile genişliği sınırlar, margin-inline: auto ile sayfayı yatayda ortalar ve padding-inline ile mobil kenarlarda güvenli boşluk bırakır.',
    useCases: [
      'Masaüstü ve ultra-geniş ekranlarda tutarlı sayfa hizası sağlama.',
      'Tüm bölümleri aynı sol/sağ dikey eksene oturtma.',
      'Blog makalelerinde dar okuma genişliği (max-width: 68ch) oluşturma.'
    ],
    bestPractices: [
      'Sabit width: 1200px yerine width: 100%; max-width: 1200px kullanın.',
      'Mobil kenar boşlukları için padding-inline: clamp(16px, 4vw, 32px) tercih edin.',
      'Metin yoğun bloklarda okunabilirlik için 60–75 karakter satır genişliği hedefleyin.'
    ],
    related: ['css-grid', 'sidebar', 'box-model', 'viewport'],
    code: {
      html: `<div class="container">
  <main class="main-col">...</main>
  <aside class="sidebar">...</aside>
</div>`,
      css: `.container {
  width: 100%;
  max-width: 1120px;
  margin-inline: auto;
  padding-inline: 20px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 270px;
  gap: 24px;
}`,
      js: `// Kapsayıcının canlı piksel genişliğini ölçme
const el = document.querySelector('.container');
const observer = new ResizeObserver(([entry]) => {
  console.log('Container genişliği:', Math.round(entry.contentRect.width), 'px');
});
if (el) observer.observe(el);`
    },
    propertiesGuide: [
      { prop: 'max-width', values: '960px | 1120px | 1280px', desc: 'Kapsayıcının aşamayacağı üst genişlik sınırıdır.' },
      { prop: 'margin-inline: auto', values: 'auto', desc: 'Kalan yatay boşluğu sol ve sağa eşit paylaştırarak ortalar.' },
      { prop: 'padding-inline', values: '16px–32px', desc: 'Küçük ekranlarda içeriğin kenara değmesini önler.' },
      { prop: 'minmax(0, 1fr)', values: 'CSS Grid track', desc: 'İçerideki geniş kod/tablo bloklarının sütunu taşırmasını engeller.' }
    ],
    controls: [
      { type: 'range', label: 'Maksimum Genişlik', cssProp: 'maxWidth', unit: 'px', min: 560, max: 1200, step: 20, defaultVal: 1120 },
      { type: 'range', label: 'Yatay İç Boşluk', cssProp: 'paddingInline', unit: 'px', min: 4, max: 44, step: 2, defaultVal: 18 },
      { type: 'range', label: 'Ana–Yan Sütun Boşluğu', cssProp: 'gap', unit: 'px', min: 8, max: 44, step: 2, defaultVal: 20 }
    ]
  },
  {
    id: 'sidebar',
    termEn: 'Sidebar / Aside',
    termTr: 'Yan Sütun',
    tagHint: '<aside>',
    category: 'layout',
    level: 'Temel',
    parentId: 'container',
    summary: 'Ana içeriği tamamlayan yardımcı araçları, içindekiler listesini, filtreleri veya hızlı özet kartlarını barındıran ikincil sütundur.',
    explanation: '<aside> HTML5 etiketi, ana içerikle doğrudan ilgili olmayan ama tamamlayıcı nitelikteki blokları (yan menü, son yazılar, filtre paneli, reklam veya araç kutuları) semantik olarak ayırır. Mobil görünümde genellikle ana içeriğin altına iner.',
    useCases: [
      'Dokümantasyon sitelerinde içindekiler (Table of Contents) gösterme.',
      'E-ticaret ürün listelerinde kategori/fiyat filtreleme paneli barındırma.',
      'Kontrol panellerinde hızlı aksiyon ve bildirim kartları sunma.'
    ],
    bestPractices: [
      'İçerik sırası mobilde de mantıklı olacak şekilde HTML’de <main>’den sonra konumlandırın.',
      'Genişliğini 240–320px aralığında dengeli tutun.',
      'Sabit yan menü yapılacaksa align-self: start ile sticky davranışını etkinleştirin.'
    ],
    related: ['container', 'z-index-stack', 'header-navbar'],
    code: {
      html: `<aside class="sidebar" aria-label="Yardımcı araçlar">
  <div class="side-card">Katman Sırası Demosu</div>
  <div class="side-card">Modal & Bildirim Tetikleyici</div>
</aside>`,
      css: `.sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-self: start;
}`,
      js: `// Mobilde yan paneli açıp kapatma
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('is-open');
}`
    },
    propertiesGuide: [
      { prop: '<aside>', values: 'HTML5 Landmark', desc: 'Tamamlayıcı/yardımcı içeriği semantik olarak tanımlar.' },
      { prop: 'align-self: start', values: 'start | stretch', desc: 'Grid içinde uzamasını engelleyip sticky çalışmasını sağlar.' },
      { prop: 'flex-direction', values: 'column | row', desc: 'Yan kartları dikeyde üst üste dizer.' },
      { prop: 'gap', values: '12px–24px', desc: 'Yan panel kartları arasındaki boşluğu belirler.' }
    ],
    controls: [
      { type: 'range', label: 'Kart Aralığı (gap)', cssProp: 'gap', unit: 'px', min: 6, max: 30, step: 2, defaultVal: 14 },
      { type: 'range', label: 'İç Boşluk', cssProp: 'padding', unit: 'px', min: 0, max: 18, step: 2, defaultVal: 0 },
      { type: 'color', label: 'Zemin Rengi', cssProp: 'backgroundColor', defaultVal: 'transparent' }
    ]
  },
  {
    id: 'footer',
    termEn: 'Footer & Sitemap',
    termTr: 'Alt Bilgi ve Site Haritası',
    tagHint: '<footer>',
    category: 'layout',
    level: 'Temel',
    parentId: null,
    summary: 'Sayfanın en altında bulunan; telif hakkı, yasal belgeler, iletişim bilgileri ve kategori bağlantılarını (sitemap) toplayan kapanış bölümüdür.',
    explanation: '<footer> etiketi belgenin veya bölümün alt bilgisini tanımlar. İyi yapılandırılmış bir footer, üst menüde yer bulamayan gizlilik politikası, kullanım koşulları, kariyer ve destek bağlantılarını düzenli sütunlar halinde sunar ve kullanıcıya güven verir.',
    useCases: [
      'Site haritası linkleriyle SEO iç bağlantı ağını güçlendirme.',
      'Sosyal medya, e-posta ve telif hakkı bildirimlerini standart konumda sunma.',
      'Bülten aboneliği ve dil seçici gibi ikincil araçları barındırma.'
    ],
    bestPractices: [
      'Koyu/kontrastlı bir zeminle sayfanın bittiğini görsel olarak netleştirin.',
      'Link sütunlarını CSS Grid (repeat(auto-fit, minmax(150px, 1fr))) ile responsive yapın.',
      'Telif yılı güncel kalsın: new Date().getFullYear().'
    ],
    related: ['header-navbar', 'css-grid', 'nav-links'],
    code: {
      html: `<footer class="site-footer">
  <div class="footer-grid">
    <div><h4>NovaWeb</h4><p>Modern web mühendisliği platformu.</p></div>
    <div><h4>Kaynaklar</h4><a href="#">Rehber</a><a href="#">API</a></div>
    <div><h4>Yasal</h4><a href="#">Gizlilik</a><a href="#">Koşullar</a></div>
  </div>
  <p class="copyright">© 2026 NovaWeb Akademi</p>
</footer>`,
      css: `.site-footer {
  background: #0f172a;
  color: #cbd5e1;
  padding: 36px 24px 20px;
  border-top: 1px solid #1e293b;
}
.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 24px;
}`,
      js: `// Telif yılını otomatik güncelleme
const yearEl = document.querySelector('#copy-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();`
    },
    propertiesGuide: [
      { prop: '<footer>', values: 'HTML5 Landmark', desc: 'Sayfa veya bölüm sonu alt bilgi alanını işaretler.' },
      { prop: 'auto-fit + minmax', values: 'repeat(auto-fit, minmax(150px, 1fr))', desc: 'Ekran daraldığında sütunları otomatik alt satıra alır.' },
      { prop: 'padding', values: '32px 24px 20px', desc: 'Alt bilgi alanının iç ferahlığını belirler.' },
      { prop: 'border-top', values: '1px solid ...', desc: 'Gövde içeriği ile alt bilgiyi görsel olarak ayırır.' }
    ],
    controls: [
      { type: 'color', label: 'Arka Plan Rengi', cssProp: 'backgroundColor', defaultVal: '#0f172a' },
      { type: 'color', label: 'Metin Rengi', cssProp: 'color', defaultVal: '#cbd5e1' },
      { type: 'range', label: 'Üst–Alt Boşluk', cssProp: 'paddingBlock', unit: 'px', min: 14, max: 56, step: 2, defaultVal: 28 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 24, step: 2, defaultVal: 0 }
    ]
  },

  /* ===================== 3. CSS & GÖRSEL SİSTEM (7) ===================== */
  {
    id: 'css-grid',
    termEn: 'CSS Grid Layout',
    termTr: 'CSS Izgara Yerleşim Sistemi',
    tagHint: 'display: grid · fr · gap',
    category: 'css',
    level: 'Orta',
    parentId: 'container',
    summary: 'Hem satır hem sütun boyutunda (2 boyutlu) karmaşık ve esnek yerleşimler kurmayı sağlayan modern CSS düzen sistemidir.',
    explanation: 'Flexbox tek eksenli (satır ya da sütun) hizalama için idealken, CSS Grid tüm sayfa iskeletlerini, kart galerilerini ve kontrol panellerini aynı anda satır ve sütun bazında tanımlar. fr (fraction) birimi kalan alanı orantılı paylaştırır; gap özelliği margin karmaşası olmadan eşit boşluklar oluşturur.',
    useCases: [
      'Kart galerilerini ekran genişliğine göre otomatik sığdırma.',
      'Dashboard panellerinde ana alan, yan panel ve istatistik ızgaraları kurma.',
      'Media query bile yazmadan auto-fit + minmax() ile responsive grid üretme.'
    ],
    bestPractices: [
      'Kartların taşmaması için minmax(0, 1fr) kullanın.',
      'Eşit yükseklikli kartlar için varsayılan align-items: stretch davranışından yararlanın.',
      'Tüm sayfa iskeleti için Grid, küçük bileşen içi hizalama için Flexbox tercih edin.'
    ],
    related: ['flexbox', 'card-component', 'viewport', 'container'],
    code: {
      html: `<section class="card-grid">
  <article class="card">Kart 1</article>
  <article class="card">Kart 2</article>
  <article class="card">Kart 3</article>
</section>`,
      css: `.card-grid {
  display: grid;
  /* 3 eşit sütun veya otomatik responsive */
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}`,
      js: `// Sütun sayısını JS ile dinamik değiştirme
const grid = document.querySelector('.card-grid');
function setColumns(n) {
  grid.style.gridTemplateColumns = 'repeat(' + n + ', minmax(0, 1fr))';
}`
    },
    propertiesGuide: [
      { prop: 'display: grid', values: 'grid | inline-grid', desc: 'Elemanı 2 boyutlu ızgara kapsayıcısına dönüştürür.' },
      { prop: 'grid-template-columns', values: 'repeat(3, 1fr) | repeat(auto-fit, minmax(220px, 1fr))', desc: 'Sütun sayısını ve genişlik dağılımını belirler.' },
      { prop: 'gap', values: '12px | 16px 24px', desc: 'Satır ve sütunlar arası boşluğu tanımlar.' },
      { prop: 'fr birimi', values: '1fr, 2fr, 1.5fr', desc: 'Kalan boş alanı oranlı kesirler halinde sütunlara dağıtır.' }
    ],
    controls: [
      { type: 'select', label: 'Sütun Düzeni', cssProp: 'gridTemplateColumns', options: [{ label: '3 Sütun (Eşit)', value: 'repeat(3, minmax(0, 1fr))' }, { label: '2 Sütun (Eşit)', value: 'repeat(2, minmax(0, 1fr))' }, { label: '1 Sütun (Alt alta)', value: '1fr' }, { label: 'Asimetrik (1.4fr 1fr)', value: '1.4fr 1fr' }], defaultVal: 'repeat(3, minmax(0, 1fr))' },
      { type: 'range', label: 'Izgara Boşluğu (gap)', cssProp: 'gap', unit: 'px', min: 4, max: 32, step: 2, defaultVal: 14 },
      { type: 'select', label: 'Dikey Hizalama', cssProp: 'alignItems', options: [{ label: 'stretch (Eşit Boy)', value: 'stretch' }, { label: 'start (Üst)', value: 'start' }, { label: 'center (Orta)', value: 'center' }], defaultVal: 'stretch' }
    ]
  },
  {
    id: 'flexbox',
    termEn: 'Flexbox Layout',
    termTr: 'Esnek Kutu Düzeni',
    tagHint: 'display: flex · justify-content',
    category: 'css',
    level: 'Temel',
    parentId: 'container',
    summary: 'Elemanları tek bir eksende (yatay satır veya dikey sütun) hızlıca hizalamak, ortalamak ve boşluk dağıtmak için kullanılan CSS düzen modülüdür.',
    explanation: 'Flexbox bir kapsayıcıya display: flex verilerek etkinleşir. Ana eksen (flex-direction) boyunca hizalama justify-content ile, çapraz eksendeki hizalama ise align-items ile kontrol edilir. flex-wrap: wrap kuralı elemanlar sığmadığında taşmak yerine alt satıra inmelerini sağlar.',
    useCases: [
      'Navbar içindeki logo, link ve butonları aynı dikey ortada hizalama.',
      'Filtre çipleri veya etiket bulutunu esnek biçimde satırlara sarma.',
      'Bir öğeyi dikey ve yatay olarak tam merkeze alma (center / center).'
    ],
    bestPractices: [
      'Buton veya etiket gruplarında flex-wrap: wrap eklemeyi unutmayın.',
      'Aralık için child margin yerine kapsayıcıda gap kullanın.',
      'Ana eksende taşan metinlerde flex item’a min-width: 0 verin.'
    ],
    related: ['css-grid', 'header-navbar', 'badge-pill'],
    code: {
      html: `<div class="flex-toolbar">
  <span class="chip">Tümü</span>
  <span class="chip">HTML</span>
  <span class="chip">CSS</span>
  <span class="chip">JavaScript</span>
</div>`,
      css: `.flex-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}`,
      js: `// Flex yönünü çalışma zamanında değiştirme
const bar = document.querySelector('.flex-toolbar');
bar.style.justifyContent = 'center';`
    },
    propertiesGuide: [
      { prop: 'justify-content', values: 'flex-start | center | space-between | space-around', desc: 'Ana eksen (yatayda satır) boyunca elemanları dağıtır.' },
      { prop: 'align-items', values: 'stretch | flex-start | center | flex-end', desc: 'Çapraz eksen (dikeyde satır) boyunca hizalar.' },
      { prop: 'flex-wrap', values: 'nowrap | wrap', desc: 'Sığmayan elemanların yeni satıra geçip geçmeyeceğini belirler.' },
      { prop: 'flex-direction', values: 'row | column | row-reverse', desc: 'Ana eksenin yönünü tanımlar.' }
    ],
    controls: [
      { type: 'select', label: 'Yatay Hizalama (justify-content)', cssProp: 'justifyContent', options: [{ label: 'space-between', value: 'space-between' }, { label: 'flex-start (Sol)', value: 'flex-start' }, { label: 'center (Orta)', value: 'center' }, { label: 'flex-end (Sağ)', value: 'flex-end' }, { label: 'space-evenly', value: 'space-evenly' }], defaultVal: 'space-between' },
      { type: 'select', label: 'Satır Yönü (flex-direction)', cssProp: 'flexDirection', options: [{ label: 'row (Yatay)', value: 'row' }, { label: 'row-reverse (Ters)', value: 'row-reverse' }, { label: 'column (Dikey)', value: 'column' }], defaultVal: 'row' },
      { type: 'range', label: 'Eleman Aralığı (gap)', cssProp: 'gap', unit: 'px', min: 2, max: 28, step: 2, defaultVal: 8 }
    ]
  },
  {
    id: 'box-model',
    termEn: 'CSS Box Model',
    termTr: 'CSS Kutu Modeli',
    tagHint: 'content · padding · border · margin',
    category: 'css',
    level: 'Temel',
    parentId: 'card-component',
    summary: 'Web sayfasındaki her HTML elemanının içten dışa Content (İçerik), Padding (İç Boşluk), Border (Kenarlık) ve Margin (Dış Boşluk) katmanlarından oluşan temel geometri modelidir.',
    explanation: 'Tarayıcı her öğeyi bir dikdörtgen kutu olarak hesaplar. Varsayılan content-box modelinde padding ve border genişliğe eklenerek sürpriz taşmalara neden olur. Bu yüzden modern tüm projelerde *, *::before, *::after { box-sizing: border-box; } kuralı kullanılır; böylece tanımlanan width değeri padding ve border dahil toplam genişlik olur.',
    useCases: [
      'Kartların ve butonların iç nefes alma alanını (padding) ayarlama.',
      'İki komşu bölüm arasındaki mesafeyi (margin) kontrol etme.',
      'Arayüz hizalama hatalarını DevTools kutu modeli şemasıyla teşhis etme.'
    ],
    bestPractices: [
      'Projeye her zaman * { box-sizing: border-box; } sıfırlamasıyla başlayın.',
      'Dikey margin çakışmalarını (margin collapse) önlemek için Flex/Grid gap kullanın.',
      'Röntgen (Box & Grid) modunu açarak tüm sayfadaki kutu sınırlarını inceleyin.'
    ],
    related: ['container', 'card-component', 'css-grid'],
    code: {
      html: `<div class="box-demo">
  İçerik Alanı (Content)
</div>`,
      css: `*, *::before, *::after {
  box-sizing: border-box; /* Önerilen evrensel ayar */
}

.box-demo {
  padding: 14px;        /* İç boşluk (zemin rengini alır) */
  border: 3px solid #6366f1; /* Kenarlık */
  margin: 10px;         /* Dış boşluk (komşudan uzaklaştırır) */
  border-radius: 10px;
}`,
      js: `// Bir elemanın hesaplanmış kutu değerlerini okuma
const box = document.querySelector('.box-demo');
const cs = getComputedStyle(box);
console.log({
  padding: cs.padding,
  border: cs.borderWidth,
  margin: cs.margin,
  boxSizing: cs.boxSizing
});`
    },
    propertiesGuide: [
      { prop: 'padding', values: '12px | 10px 20px', desc: 'İçerik ile kenarlık arasındaki iç boşluktur; arka plan rengini gösterir.' },
      { prop: 'border', values: '2px solid #6366f1', desc: 'Padding’i saran çerçeve kalınlığı, stili ve rengidir.' },
      { prop: 'margin', values: '8px | 0 auto', desc: 'Kutuyu diğer elemanlardan ayıran saydam dış boşluktur.' },
      { prop: 'box-sizing', values: 'border-box | content-box', desc: 'Genişliğe padding ve border’ın dahil edilip edilmeyeceğini belirler.' }
    ],
    controls: [
      { type: 'range', label: 'Padding (İç Boşluk)', cssProp: 'padding', unit: 'px', min: 2, max: 32, step: 2, defaultVal: 14 },
      { type: 'range', label: 'Border (Kenarlık Kalınlığı)', cssProp: 'borderWidth', unit: 'px', min: 0, max: 12, step: 1, defaultVal: 3 },
      { type: 'range', label: 'Margin (Dış Boşluk)', cssProp: 'margin', unit: 'px', min: 0, max: 24, step: 2, defaultVal: 6 },
      { type: 'color', label: 'Border Rengi', cssProp: 'borderColor', defaultVal: '#6366f1' }
    ]
  },
  {
    id: 'typography',
    termEn: 'Typography & Heading Hierarchy',
    termTr: 'Tipografi ve Başlık Hiyerarşisi',
    tagHint: '<h1>–<h6> · clamp() · line-height',
    category: 'css',
    level: 'Temel',
    parentId: 'hero-section',
    summary: 'Sayfadaki yazı tipi ailesi, boyut ölçeği, satır yüksekliği ve anlamsal başlık düzeylerinin (<h1>’den <h6>’ya) düzenli sistemidir.',
    explanation: 'İyi tipografi metni okunabilir ve taranabilir kılar. Anlamsal olarak her sayfada ana konuyu temsil eden bir <h1> bulunmalı ve alt başlıklar seviye atlamadan (h1 → h2 → h3) sıralanmalıdır. CSS clamp(min, preferred, max) fonksiyonu ile başlık boyutları media query yazmadan ekran boyutuna akıcı biçimde ölçeklenir.',
    useCases: [
      'Kullanıcının gözünü önce ana başlığa, sonra açıklamaya ve butona yönlendirme.',
      'Akıcı (fluid) başlık boyutlarıyla mobil ve masaüstü uyumu sağlama.',
      'Satır aralığı (line-height: 1.5–1.7) ile uzun paragrafları rahat okutma.'
    ],
    bestPractices: [
      'Başlık boyutunu küçültmek için <h4> yerine CSS font-size kullanın; hiyerarşiyi bozmayın.',
      'Gövde metinlerinde en az 14–16px font boyutu ve 1.5+ line-height koruyun.',
      'Koyu/açık tema için metin kontrast oranını minimum 4.5:1 tutun.'
    ],
    related: ['hero-section', 'seo-meta', 'a11y-aria'],
    code: {
      html: `<h1 class="hero-title">Modern Web Arayüzlerini Görerek Öğrenin</h1>
<p class="hero-lead">Her bileşene tıklayın; HTML, CSS ve JS yapısını canlı keşfedin.</p>`,
      css: `.hero-title {
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
}
.hero-lead {
  font-size: 15px;
  line-height: 1.6;
  color: #475569;
}`,
      js: `// Web fontların yüklenmesini bekleme (FOUT kontrolü)
document.fonts.ready.then(() => {
  console.log('Tüm fontlar hazır:', document.fonts.size);
});`
    },
    propertiesGuide: [
      { prop: 'font-size', values: 'clamp(1.75rem, 3.2vw, 2.75rem)', desc: 'Ekran genişliğine göre akıcı ölçeklenen yazı boyutudur.' },
      { prop: 'line-height', values: '1.15 (başlık) | 1.6 (gövde)', desc: 'Satırlar arasındaki dikey boşluğu oran olarak ayarlar.' },
      { prop: 'letter-spacing', values: '-0.025em | 0 | 0.05em', desc: 'Büyük başlıklarda hafif negatif değer daha derli toplu görünür.' },
      { prop: 'font-weight', values: '400 | 600 | 700 | 800', desc: 'Yazının incelik/kalınlık düzeyini belirler.' }
    ],
    controls: [
      { type: 'range', label: 'Başlık Boyutu', cssProp: 'fontSize', unit: 'px', min: 20, max: 44, step: 1, defaultVal: 29 },
      { type: 'range', label: 'Satır Yüksekliği', cssProp: 'lineHeight', unit: '', min: 1.0, max: 1.8, step: 0.05, defaultVal: 1.18 },
      { type: 'range', label: 'Harf Aralığı', cssProp: 'letterSpacing', unit: 'px', min: -2, max: 4, step: 0.5, defaultVal: -0.5 },
      { type: 'select', label: 'Kalınlık (font-weight)', cssProp: 'fontWeight', options: [{ label: '400 Normal', value: '400' }, { label: '600 Yarı Kalın', value: '600' }, { label: '800 Ekstra Kalın', value: '800' }], defaultVal: '800' }
    ]
  },
  {
    id: 'theme-toggle',
    termEn: 'Dark/Light Theme & CSS Variables',
    termTr: 'Tema Değiştirici ve CSS Değişkenleri',
    tagHint: ':root · --var · data-theme',
    category: 'css',
    level: 'Orta',
    parentId: 'header-navbar',
    summary: 'Renk, boşluk ve köşe yarıçapı gibi tasarım belirteçlerini (design tokens) CSS özel değişkenleriyle yönetip Aydınlık/Karanlık tema geçişi sağlar.',
    explanation: 'CSS Custom Properties (--demo-bg gibi) tek bir noktadan yüzlerce bileşenin rengini güncellemenize izin verir. Karanlık tema etkinleştiğinde yalnızca kapsayıcı sınıf veya data-theme niteliği değişir ve tüm değişkenler yeni değerlerini devralır. Kullanıcının tercihi localStorage ile saklanıp prefers-color-scheme medya sorgusuyla ilk açılışta okunur.',
    useCases: [
      'Aydınlık ve karanlık tema arasında tek tıkla akıcı geçiş.',
      'Marka rengi değiştiğinde tüm projeyi tek satır CSS ile güncelleme.',
      'Yüksek kontrast (high-contrast) erişilebilirlik modu oluşturma.'
    ],
    bestPractices: [
      'Renkleri doğrudan #000/#fff yerine anlamsal değişkenlerle adlandırın (--surface, --text-muted).',
      'Karanlık temada saf siyah (#000) yerine koyu arduvaz (#0b1120) tonları gözü daha az yorar.',
      'İlk tercih için window.matchMedia("(prefers-color-scheme: dark)") değerini kontrol edin.'
    ],
    related: ['web-storage', 'glass-card', 'brand-logo'],
    code: {
      html: `<button id="themeBtn" type="button" aria-label="Temayı değiştir" aria-pressed="false">
  🌙 Tema
</button>`,
      css: `:root {
  --demo-bg: #f8fafc;
  --demo-surface: #ffffff;
  --demo-text: #0f172a;
}
.demo-site.demo-dark {
  --demo-bg: #0f172a;
  --demo-surface: #1e293b;
  --demo-text: #f1f5f9;
}`,
      js: `// Demo site temasını değiştir ve tercihi sakla
const site = document.querySelector('.demo-site');
function toggleTheme() {
  const isDark = site.classList.toggle('demo-dark');
  localStorage.setItem('demo-theme', isDark ? 'dark' : 'light');
}`
    },
    propertiesGuide: [
      { prop: '--degisken', values: 'CSS Custom Property', desc: 'var(--degisken) ile alt elemanlarda yeniden kullanılabilen değerdir.' },
      { prop: ':root', values: 'Kök seçici', desc: 'Global tasarım belirteçlerinin tanımlandığı en üst katmandır.' },
      { prop: 'prefers-color-scheme', values: 'dark | light', desc: 'Kullanıcının işletim sistemi tema tercihini sorgular.' },
      { prop: 'aria-pressed', values: 'true | false', desc: 'Aç/kapa butonunun aktif durumunu ekran okuyucuya bildirir.' }
    ],
    controls: [
      { type: 'action', label: 'Canlı Tema Geçişi', buttonText: 'Aydınlık / Karanlık Değiştir', actionId: 'toggle-demo-theme' },
      { type: 'range', label: 'Buton Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 24, step: 1, defaultVal: 999 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#cbd5e1' }
    ]
  },
  {
    id: 'glass-card',
    termEn: 'Glassmorphism & Backdrop Filter',
    termTr: 'Cam Efekti ve Derinlik Gölgeleri',
    tagHint: 'backdrop-filter: blur() · box-shadow',
    category: 'css',
    level: 'Orta',
    parentId: 'hero-section',
    summary: 'Yarı saydam yüzey, arka plan bulanıklığı, ince ışık kenarlığı ve yumuşak gölgelerle cam benzeri katmanlı derinlik oluşturan görsel tekniktir.',
    explanation: 'Glassmorphism (frosted glass) etkisi için elemanın background değeri yarı saydam (rgba) olmalı ve arkasındaki degrade veya görsel backdrop-filter: blur() ile bulanıklaştırılmalıdır. Görünürlüğü artırmak için 1px yarı saydam beyaz kenarlık (border) ve katmanlı box-shadow eklenir.',
    useCases: [
      'Hero vitrin kartları ve canlı istatistik panelleri.',
      'Sabit üst menü (sticky navbar) arkasından geçen içeriği yumuşatma.',
      'Modal dialog ve bildirim baloncuklarına modern derinlik kazandırma.'
    ],
    bestPractices: [
      'Bulanıklık efektini çok fazla büyük elemanda kullanmayın; GPU tüketimini artırır.',
      'Metnin her zaman okunabilir kalması için arka plan opaklığını en az 0.65 civarı tutun.',
      'Backdrop-filter desteklemeyen eski tarayıcılar için okunabilir fallback rengi bırakın.'
    ],
    related: ['hero-section', 'header-navbar', 'z-index-stack'],
    code: {
      html: `<div class="glass-card">
  <h3>Canlı Ders İstatistiği</h3>
  <p>43 Terim · 100% İnteraktif</p>
</div>`,
      css: `.glass-card {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.65);
  border-radius: 18px;
  box-shadow: 0 18px 40px -15px rgba(15, 23, 42, 0.18);
}`,
      js: `// Blur şiddetini kaydırıcıyla anlık güncelleme
const card = document.querySelector('.glass-card');
function setBlur(px) {
  card.style.backdropFilter = 'blur(' + px + 'px)';
}`
    },
    propertiesGuide: [
      { prop: 'backdrop-filter', values: 'blur(12px) saturate(140%)', desc: 'Elemanın arkasında kalan piksellere filtre uygular.' },
      { prop: 'rgba() background', values: 'rgba(255,255,255,0.72)', desc: 'Cam etkisinin çalışması için saydamlık sağlayan zemin rengidir.' },
      { prop: 'box-shadow', values: 'x y blur spread color', desc: 'Elemanın sayfadan ne kadar yüksekte durduğu algısını verir.' },
      { prop: 'border', values: '1px solid rgba(255,255,255,.65)', desc: 'Cam kenarındaki ışık kırılmasını taklit eder.' }
    ],
    controls: [
      { type: 'range', label: 'Bulanıklık (blur)', cssProp: 'backdropFilterBlur', unit: 'px', min: 0, max: 28, step: 2, defaultVal: 14 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 32, step: 2, defaultVal: 16 },
      { type: 'range', label: 'İç Boşluk', cssProp: 'padding', unit: 'px', min: 10, max: 36, step: 2, defaultVal: 18 },
      { type: 'range', label: 'Opaklık', cssProp: 'opacity', unit: '', min: 0.4, max: 1.0, step: 0.05, defaultVal: 1.0 }
    ]
  },
  {
    id: 'z-index-stack',
    termEn: 'Z-Index & Stacking Context',
    termTr: 'Katman Sırası ve Yığın Bağlamı',
    tagHint: 'z-index · position · isolation',
    category: 'css',
    level: 'İleri',
    parentId: 'sidebar',
    summary: 'Üst üste binen öğelerin ekranda hangisinin önde, hangisinin arkada çizileceğini (Z eksenini) kontrol eden katman sistemidir.',
    explanation: 'z-index yalnızca static olmayan (relative, absolute, fixed, sticky) veya flex/grid child öğelerinde etkilidir. Bir öğe opacity < 1, transform, filter veya isolation: isolate aldığında yeni bir "stacking context" (yığın bağlamı) oluşturur; bu bağlam içindeki bir z-index: 9999, dışarıdaki daha yüksek bir üst katmanın önüne geçemez.',
    useCases: [
      'Dropdown menülerin, tooltip ve modal pencerelerin her şeyin üstünde görünmesi.',
      'Üst üste binen kart veya avatar yığınlarını (stacked avatars) sıralama.',
      'Sabit navbar ile kaydırılan içerik çakışmalarını önleme.'
    ],
    bestPractices: [
      'z-index: 999999 yerine düzenli katman ölçeği tanımlayın (10: base, 40: navbar, 60: dropdown, 100: modal, 120: toast).',
      'İzole bileşenler için isolation: isolate kullanarak dış katman sızıntılarını önleyin.',
      'z-index çalışmıyorsa üst ebeveynlerde transform/opacity/overflow olup olmadığını kontrol edin.'
    ],
    related: ['header-navbar', 'modal-dialog', 'toast-notification', 'dropdown-menu'],
    code: {
      html: `<div class="stack-demo">
  <div class="stack-layer layer-a">Katman A (z:1)</div>
  <div class="stack-layer layer-b">Katman B (z:2)</div>
  <div class="stack-layer layer-c">Katman C (z:3)</div>
</div>`,
      css: `.stack-demo {
  position: relative;
  height: 112px;
  isolation: isolate; /* Kendi yığın bağlamını kurar */
}
.stack-layer { position: absolute; border-radius: 10px; }
.layer-a { top: 6px;  left: 6px;  z-index: 1; }
.layer-b { top: 28px; left: 32px; z-index: 2; }
.layer-c { top: 50px; left: 58px; z-index: 3; }`,
      js: `// Tıklanan katmanı en öne getirme
let topZ = 3;
document.querySelectorAll('.stack-layer').forEach((el) => {
  el.addEventListener('click', () => {
    el.style.zIndex = ++topZ;
  });
});`
    },
    propertiesGuide: [
      { prop: 'z-index', values: 'auto | tam sayı (1, 10, 100)', desc: 'Aynı yığın bağlamındaki öğelerin ön–arka sırasını belirler.' },
      { prop: 'isolation', values: 'isolate | auto', desc: 'Yeni bir yığın bağlamı açarak alt z-index değerlerini içeride hapseder.' },
      { prop: 'position', values: 'relative | absolute | fixed | sticky', desc: 'z-index değerinin etkinleşmesi için çoğunlukla gereklidir.' },
      { prop: 'transform', values: 'translate() | scale()', desc: 'Yan etki olarak yeni bir stacking context oluşturur.' }
    ],
    controls: [
      { type: 'range', label: 'Katman A z-index', cssProp: 'zIndex', targetSelector: '.stack-layer-a', unit: '', min: 1, max: 5, step: 1, defaultVal: 1 },
      { type: 'range', label: 'Katman B z-index', cssProp: 'zIndex', targetSelector: '.stack-layer-b', unit: '', min: 1, max: 5, step: 1, defaultVal: 2 },
      { type: 'range', label: 'Katman C z-index', cssProp: 'zIndex', targetSelector: '.stack-layer-c', unit: '', min: 1, max: 5, step: 1, defaultVal: 3 }
    ]
  },

  /* ===================== 4. ARAYÜZ BİLEŞENLERİ (18) ===================== */
  {
    id: 'dropdown-menu',
    termEn: 'Dropdown Menu',
    termTr: 'Açılır Menü',
    tagHint: 'aria-expanded · aria-haspopup',
    category: 'ui',
    level: 'Orta',
    parentId: 'header-navbar',
    summary: 'Tıklandığında altında ikincil seçenekler listesi açan ve navbar alanından tasarruf sağlayan kompakt gezinme bileşenidir.',
    explanation: 'Dropdown menü tetikleyici butonda aria-expanded="true/false" ve aria-haspopup="menu" nitelikleriyle durumunu ekran okuyuculara bildirir. Menü açıldığında dışarıya tıklanarak veya Escape tuşuna basılarak kapanması standart bir kullanıcı beklentisidir.',
    useCases: [
      'Navbar’da "Kaynaklar" altında Dokümantasyon, Örnekler ve Topluluk linklerini gruplama.',
      'Profil menüsünde Ayarlar, Faturalandırma ve Çıkış Yap seçeneklerini toplama.',
      'Tablo satırlarında "Diğer İşlemler (...)" listesi sunma.'
    ],
    bestPractices: [
      'Yalnızca :hover ile açmayın; dokunmatik cihazlarda ve klavyeyle tıklanabilir yapın.',
      'Menü listesine yüksek z-index vererek sayfa içeriğinin altında kalmasını önleyin.',
      'Escape tuşu ve dışarı tıklama (click outside) ile kapatmayı mutlaka destekleyin.'
    ],
    related: ['nav-links', 'z-index-stack', 'a11y-aria'],
    code: {
      html: `<div class="dropdown">
  <button class="dd-trigger" aria-expanded="false" aria-haspopup="true">
    Kaynaklar ▾
  </button>
  <ul class="dd-menu" role="menu" hidden>
    <li><a role="menuitem" href="#rehber">CSS Rehberi</a></li>
    <li><a role="menuitem" href="#sablonlar">Şablonlar</a></li>
  </ul>
</div>`,
      css: `.dropdown { position: relative; }
.dd-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 180px;
  z-index: 60;
  border-radius: 12px;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.16);
}`,
      js: `// Dropdown aç/kapa ve dışarı tıklamayla kapatma
const trigger = document.querySelector('.dd-trigger');
const menu = document.querySelector('.dd-menu');
trigger.addEventListener('click', () => {
  const open = trigger.getAttribute('aria-expanded') === 'true';
  trigger.setAttribute('aria-expanded', String(!open));
  menu.hidden = open;
});`
    },
    propertiesGuide: [
      { prop: 'aria-expanded', values: 'true | false', desc: 'Açılır menünün şu anda açık olup olmadığını bildirir.' },
      { prop: 'position: absolute', values: 'top: calc(100% + 8px)', desc: 'Menüyü tetikleyici butonun hemen altında konumlandırır.' },
      { prop: 'hidden', values: 'boolean attribute', desc: 'Kapalıyken menüyü hem görsel hem ekran okuyucudan gizler.' },
      { prop: 'z-index', values: '60+', desc: 'Menünün hero veya kartlar üstünde görünmesini garantiler.' }
    ],
    controls: [
      { type: 'action', label: 'Menü Durumu', buttonText: 'Açılır Menüyü Aç / Kapat', actionId: 'toggle-demo-dropdown' },
      { type: 'range', label: 'Menü Köşe Yuvarlaklığı', cssProp: 'borderRadius', targetSelector: '.demo-dd-panel', unit: 'px', min: 4, max: 20, step: 1, defaultVal: 10 },
      { type: 'range', label: 'Menü Genişliği', cssProp: 'minWidth', targetSelector: '.demo-dd-panel', unit: 'px', min: 140, max: 260, step: 10, defaultVal: 175 }
    ]
  },
  {
    id: 'search-bar',
    termEn: 'Search Input & Debounce',
    termTr: 'Arama Çubuğu ve Gecikmeli İstek',
    tagHint: '<input type="search"> · debounce',
    category: 'ui',
    level: 'Orta',
    parentId: 'header-navbar',
    summary: 'Kullanıcının site içi içerikleri anahtar kelimeyle filtrelemesini sağlayan arama alanıdır; debounce ile her tuşta gereksiz istek atılması önlenir.',
    explanation: '<input type="search"> tarayıcıya özel temizleme (×) ve mobil klavyede "Ara" tuşu desteği sunar. Kullanıcı "javascript" yazarken her harfte API’ye istek atmak yerine "debounce" tekniği kullanılır: kullanıcı yazmayı bıraktıktan belirli bir süre (ör. 250–300ms) sonra tek bir sorgu çalıştırılır.',
    useCases: [
      'Dokümantasyon veya e-ticaret sitelerinde anlık ürün/terim arama.',
      'Ctrl+K / Cmd+K klavye kısayoluyla hızlı komut paleti açma.',
      'Tablo ve liste verilerini istemci tarafında filtreleme.'
    ],
    bestPractices: [
      'Placeholder metni <label> yerine geçmez; aria-label="Kurs veya konu ara" ekleyin.',
      'Ağ aramalarında mutlaka 250–400ms debounce ve AbortController kullanın.',
      'Sonuç bulunamadığında kullanıcıya yardımcı bir boş durum (empty state) mesajı gösterin.'
    ],
    related: ['form-validation', 'api-fetch', 'a11y-aria'],
    code: {
      html: `<form role="search" class="search-bar">
  <label for="site-search" class="sr-only">İçerik ara</label>
  <input id="site-search" type="search" placeholder="Kurs veya terim ara..." />
</form>`,
      css: `.search-bar input {
  width: 100%;
  padding: 7px 12px 7px 32px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  font-size: 13px;
  outline: none;
}
.search-bar input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.18);
}`,
      js: `// Performanslı debounce yardımcı fonksiyonu
function debounce(fn, delay = 250) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
const onSearch = debounce((q) => console.log('Aranan:', q), 300);`
    },
    propertiesGuide: [
      { prop: 'type="search"', values: 'search | text', desc: 'Semantik arama alanıdır; mobil klavyede Ara butonu gösterir.' },
      { prop: 'role="search"', values: 'HTML Landmark', desc: 'Ekran okuyucuların arama bölgesine doğrudan atlamasını sağlar.' },
      { prop: 'debounce', values: '250ms–400ms', desc: 'Art arda gelen input olaylarını tek bir çağrıya indirger.' },
      { prop: 'box-shadow focus', values: '0 0 0 3px ...', desc: 'Klavye odağında belirgin görsel geri bildirim verir.' }
    ],
    controls: [
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 2, max: 24, step: 1, defaultVal: 999 },
      { type: 'range', label: 'Genişlik', cssProp: 'width', unit: 'px', min: 130, max: 280, step: 10, defaultVal: 185 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#cbd5e1' }
    ]
  },
  {
    id: 'avatar-profile',
    termEn: 'Avatar & Status Dot',
    termTr: 'Profil Resmi ve Durum Noktası',
    tagHint: 'aspect-ratio: 1/1 · border-radius: 50%',
    category: 'ui',
    level: 'Temel',
    parentId: 'header-navbar',
    summary: 'Kullanıcıyı veya hesabı temsil eden dairesel küçük görsel/baş harf rozetidir; köşesindeki nokta çevrimiçi durumunu gösterir.',
    explanation: 'Avatar bileşeni kare oranda (aspect-ratio: 1/1) ve border-radius: 50% ile daire şeklinde çizilir. Gerçek fotoğraf yüklenemediğinde baş harfleri (ör. "OA") gösteren bir fallback katmanı koymak profesyonel bir detaydır. Durum noktası position: absolute ile sağ alt köşeye yerleştirilir ve zemin rengiyle aynı border verilerek keskin ayrım sağlanır.',
    useCases: [
      'Üst çubukta oturum açmış kullanıcı hesabını gösterme.',
      'Yorum ve mesajlaşma listelerinde göndericiyi görselleştirme.',
      'Proje ekiplerinde üst üste binmiş avatar grubu (avatar stack) oluşturma.'
    ],
    bestPractices: [
      'Fotoğraf avatarlarda kırpma bozulmasını önlemek için object-fit: cover kullanın.',
      'Çevrimiçi durumu yalnızca renkle değil, ekran okuyucu metniyle (aria-label) de belirtin.',
      'Yedek baş harf gösterimiyle kırık görsel simgesini engelleyin.'
    ],
    related: ['header-navbar', 'lazy-image', 'badge-pill'],
    code: {
      html: `<div class="avatar" aria-label="Oğuz (Çevrimiçi)">
  <span>OA</span>
  <i class="status-dot" aria-hidden="true"></i>
</div>`,
      css: `.avatar {
  position: relative;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #06b6d4);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 12px;
}
.status-dot {
  position: absolute;
  right: 0; bottom: 0;
  width: 10px; height: 10px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #fff;
}`,
      js: `// İsimden baş harf (initials) üretme
function getInitials(fullName) {
  return fullName.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
}`
    },
    propertiesGuide: [
      { prop: 'border-radius: 50%', values: '50% | 8px (squircle)', desc: 'Kare kutuyu tam daireye çevirir.' },
      { prop: 'display: grid; place-items: center', values: 'grid shorthand', desc: 'Baş harfleri hem yatay hem dikeyde ortalar.' },
      { prop: 'position: absolute', values: 'right: 0; bottom: 0', desc: 'Durum noktasını avatarın sağ alt köşesine sabitler.' },
      { prop: 'object-fit: cover', values: 'cover | contain', desc: 'Fotoğrafın en-boy oranını bozmadan daireye doldurur.' }
    ],
    controls: [
      { type: 'range', label: 'Boyut (width/height)', cssProp: 'avatarSize', unit: 'px', min: 26, max: 52, step: 2, defaultVal: 34 },
      { type: 'range', label: 'Köşe Yuvarlaklığı (%)', cssProp: 'borderRadius', unit: '%', min: 10, max: 50, step: 5, defaultVal: 50 },
      { type: 'color', label: 'Durum Noktası Rengi', cssProp: 'backgroundColor', targetSelector: '.demo-status-dot', defaultVal: '#22c55e' }
    ]
  },
  {
    id: 'badge-pill',
    termEn: 'Badge / Pill / Chip',
    termTr: 'Rozet ve Etiket',
    tagHint: 'border-radius: 9999px',
    category: 'ui',
    level: 'Temel',
    parentId: 'hero-section',
    summary: 'Durum, kategori, seviye veya "Yeni" gibi kısa meta bilgileri öne çıkaran hap biçimli (pill) kompakt etikettir.',
    explanation: 'Rozetler (badge/pill) yüksek köşe yarıçapı (9999px) sayesinde tam yuvarlatılmış kenarlara sahiptir. Genellikle arka planı yumuşak pastel/saydam tonda, yazısı ise aynı rengin koyu/canlı tonunda seçilerek dikkat dağıtmayan ama hızlı taranan bir vurgu elde edilir.',
    useCases: [
      'Hero başlığının üstünde "Yeni Müfredat" veya sürüm bilgisi (v2.4) duyurma.',
      'Sipariş/görev durumlarını renkle sınıflandırma (Tamamlandı, Beklemede).',
      'Kurs kartlarında seviye (Temel/İleri) veya teknoloji etiketleri gösterme.'
    ],
    bestPractices: [
      'Rozet metinlerini 1–2 kelimeyle sınırlayın.',
      'Tıklanabilir filtre çiplerinde <span> yerine <button> kullanın.',
      'white-space: nowrap ile metnin dar alanlarda iki satıra kırılmasını önleyin.'
    ],
    related: ['hero-section', 'flexbox', 'avatar-profile'],
    code: {
      html: `<span class="badge-pill">✨ Yeni: İnteraktif CSS Atölyesi</span>`,
      css: `.badge-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  color: #4f46e5;
  background: rgba(99, 102, 241, 0.12);
  border: 1px solid rgba(99, 102, 241, 0.25);
  white-space: nowrap;
}`,
      js: `// Rozet sayısını güncelleme
const badge = document.querySelector('.badge-pill');
if (badge) badge.textContent = '✨ 43 Canlı Terim';`
    },
    propertiesGuide: [
      { prop: 'border-radius', values: '9999px | 6px', desc: 'Tam hap (pill) görünümü için yükseklikten büyük değer verilir.' },
      { prop: 'display: inline-flex', values: 'inline-flex', desc: 'İkon ile metni aynı satırda ve dikey ortada hizalar.' },
      { prop: 'white-space', values: 'nowrap', desc: 'Rozetin istemeden 2 satıra bölünmesini engeller.' },
      { prop: 'padding', values: '4px 12px', desc: 'Yatayda biraz daha geniş tutularak dengeli oran elde edilir.' }
    ],
    controls: [
      { type: 'color', label: 'Yazı Rengi', cssProp: 'color', defaultVal: '#4f46e5' },
      { type: 'color', label: 'Zemin Rengi', cssProp: 'backgroundColor', defaultVal: '#eef2ff' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 2, max: 30, step: 2, defaultVal: 24 },
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 10, max: 16, step: 1, defaultVal: 12 }
    ]
  },
  {
    id: 'cta-button',
    termEn: 'CTA Button (Call to Action)',
    termTr: 'Birincil Eylem Butonu',
    tagHint: '<button> · Primary Action',
    category: 'ui',
    level: 'Temel',
    parentId: 'hero-section',
    summary: 'Kullanıcıyı sayfanın asıl hedefine (Kayıt Ol, Satın Al, Hemen Başla) yönlendiren en yüksek görsel öncelikli butondur.',
    explanation: 'Call to Action (CTA) butonu yüksek kontrastlı marka rengi, belirgin iç boşluğu ve mikro etkileşimli hover/active durumlarıyla sayfadaki diğer tüm linklerden ayrılır. Gerçek bir eylem tetiklediği için <div> değil mutlaka <button type="button"> (veya yeni sayfaya gidiyorsa <a>) etiketiyle kodlanmalıdır.',
    useCases: [
      'Hero bölümünde ücretsiz deneme veya kurs başlatma.',
      'Ödeme adımlarında "Siparişi Tamamla" onayı.',
      'Formların en altında ana gönderim eylemi.'
    ],
    bestPractices: [
      'Eylem odaklı fiiller kullanın: "Gönder" yerine "Hemen Kayıt Ol".',
      'Minimum 44×44px dokunma hedefi (touch target) mobil kullanılabilirlik için önemlidir.',
      'Aynı görünüm içinde birden fazla birincil CTA yarıştırmayın.'
    ],
    related: ['secondary-button', 'hero-section', 'form-validation', 'a11y-aria'],
    code: {
      html: `<button type="button" class="cta-btn">
  Ücretsiz Başla →
</button>`,
      css: `.cta-btn {
  padding: 12px 22px;
  border: none;
  border-radius: 10px;
  background: #4f46e5;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.55);
  transition: transform 150ms ease, filter 150ms ease;
}
.cta-btn:hover { transform: translateY(-2px); filter: brightness(1.06); }
.cta-btn:active { transform: translateY(0); }`,
      js: `// Tıklamada yükleniyor durumu ve çift tıklama önleme
btn.addEventListener('click', async () => {
  btn.disabled = true;
  btn.textContent = 'Hazırlanıyor...';
  await new Promise((r) => setTimeout(r, 800));
  btn.textContent = 'Ücretsiz Başla →';
  btn.disabled = false;
});`
    },
    propertiesGuide: [
      { prop: 'cursor: pointer', values: 'pointer | not-allowed', desc: 'Öğenin tıklanabilir olduğunu işaretçiyle belli eder.' },
      { prop: 'padding', values: '12px 22px', desc: 'Butonun rahat tıklanabilir alanını (touch target) belirler.' },
      { prop: 'border-radius', values: '6px | 10px | 999px', desc: 'Marka diline göre keskin, yumuşak veya hap biçim verir.' },
      { prop: 'transition', values: 'transform 150ms ease', desc: 'Üzerine gelindiğinde akıcı mikro hareket sağlar.' }
    ],
    controls: [
      { type: 'color', label: 'Arka Plan Rengi', cssProp: 'backgroundColor', defaultVal: '#4f46e5' },
      { type: 'color', label: 'Yazı Rengi', cssProp: 'color', defaultVal: '#ffffff' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 30, step: 2, defaultVal: 10 },
      { type: 'range', label: 'Yatay İç Boşluk', cssProp: 'paddingInline', unit: 'px', min: 10, max: 44, step: 2, defaultVal: 20 },
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 12, max: 18, step: 1, defaultVal: 13 }
    ]
  },
  {
    id: 'secondary-button',
    termEn: 'Ghost Button & Pseudo-Classes',
    termTr: 'İkincil Buton ve Sözde Sınıflar',
    tagHint: ':hover · :focus-visible · :active',
    category: 'ui',
    level: 'Temel',
    parentId: 'hero-section',
    summary: 'Birincil CTA yanında alternatif eylem (İncele, İptal, Demo) sunan şeffaf/çerçeveli buton ve fare/klavye durumlarını yöneten CSS sözde sınıflarıdır.',
    explanation: 'Ghost veya outline butonlar şeffaf arka plan ve ince kenarlıkla görsel olarak geri planda kalarak ana CTA’yı öne çıkarır. CSS sözde sınıfları (pseudo-classes) JavaScript yazmadan etkileşim durumlarını tanımlar: :hover (üzerine gelme), :active (basılı tutma), :focus-visible (klavyeyle odaklanma) ve :disabled (devre dışı).',
    useCases: [
      'Hero alanında "Eğitime Başla" yanında "Müfredatı Gör" seçeneği sunma.',
      'Modal pencerelerde "Kaydet" yanında "Vazgeç" aksiyonu sağlama.',
      'Klavye kullanıcıları için :focus-visible ile yüksek kontrastlı odak halkası çizme.'
    ],
    bestPractices: [
      'outline: none yazacaksanız yerine mutlaka görünür bir :focus-visible stili koyun.',
      'İkincil butonun kenarlığı arka plandan rahat ayrılmalıdır.',
      'Hover değişimlerini 120–200ms transition ile yumuşatın.'
    ],
    related: ['cta-button', 'tooltip-trigger', 'a11y-aria'],
    code: {
      html: `<button type="button" class="btn-ghost">
  Müfredatı İncele
</button>`,
      css: `.btn-ghost {
  padding: 11px 20px;
  border-radius: 10px;
  border: 1.5px solid #cbd5e1;
  background: transparent;
  color: #1e293b;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 150ms, background 150ms;
}
.btn-ghost:hover { background: rgba(99, 102, 241, 0.08); border-color: #6366f1; }
.btn-ghost:focus-visible { outline: 3px solid rgba(99, 102, 241, 0.45); outline-offset: 2px; }`,
      js: `// Klavye odağını test etmek için programatik odaklanma
document.querySelector('.btn-ghost')?.focus();`
    },
    propertiesGuide: [
      { prop: ':hover', values: 'Pseudo-class', desc: 'Fare imleci elemanın üzerindeyken aktif olur.' },
      { prop: ':focus-visible', values: 'Pseudo-class', desc: 'Yalnızca klavye odağında (Tab) odak halkası göstermeyi sağlar.' },
      { prop: ':active', values: 'Pseudo-class', desc: 'Fareye basılı tutulan veya Enter’a basılan anda uygulanır.' },
      { prop: 'outline-offset', values: '2px–4px', desc: 'Odak çerçevesini buton kenarından dışarı ayırır.' }
    ],
    controls: [
      { type: 'color', label: 'Kenarlık Rengi', cssProp: 'borderColor', defaultVal: '#cbd5e1' },
      { type: 'range', label: 'Kenarlık Kalınlığı', cssProp: 'borderWidth', unit: 'px', min: 1, max: 4, step: 0.5, defaultVal: 1.5 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 28, step: 2, defaultVal: 10 }
    ]
  },
  {
    id: 'tooltip-trigger',
    termEn: 'Tooltip',
    termTr: 'İpucu Balonu',
    tagHint: 'role="tooltip" · aria-describedby',
    category: 'ui',
    level: 'Orta',
    parentId: 'hero-section',
    summary: 'Üzerine gelindiğinde veya odaklanıldığında kısa yardımcı açıklama gösteren küçük yüzen bilgi balonudur.',
    explanation: 'Tooltip, arayüzü metne boğmadan ikonların veya teknik kısaltmaların ne anlama geldiğini açıklar. HTML title niteliği gecikmeli ve stillendirilemez olduğu için geliştiriciler genellikle CSS/JS tabanlı özel tooltip bileşeni kullanır ve tetikleyiciyi aria-describedby ile baloncuğa bağlar.',
    useCases: [
      'Yalnızca ikon içeren araç çubuğu butonlarının işlevini açıklama.',
      'Kısaltma veya metriklerin (ör. LCP, CLS) hesaplama tanımını gösterme.',
      'Form alanlarındaki bilgi (?) ikonlarında kural detayı sunma.'
    ],
    bestPractices: [
      'Tooltip içine tıklanabilir link veya kritik bilgi koymayın (dokunmatik ekranda gizlenir).',
      'Hem :hover hem :focus-within durumunda görünür olmasını sağlayın.',
      'Ekran kenarlarından taşmayacak şekilde konumlandırın.'
    ],
    related: ['secondary-button', 'modal-dialog', 'a11y-aria'],
    code: {
      html: `<span class="tooltip-wrap">
  <button type="button" class="tip-btn" aria-describedby="tip-1">?</button>
  <span id="tip-1" class="tooltip-bubble" role="tooltip">
    Ücret gerekmez; tüm kodlar tarayıcıda çalışır.
  </span>
</span>`,
      css: `.tooltip-wrap { position: relative; display: inline-flex; }
.tooltip-bubble {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  opacity: 0; pointer-events: none;
  background: #0f172a; color: #fff;
  padding: 6px 10px; border-radius: 8px;
  font-size: 11px; white-space: nowrap;
  transition: opacity 160ms, transform 160ms;
}
.tooltip-wrap:hover .tooltip-bubble,
.tooltip-wrap:focus-within .tooltip-bubble {
  opacity: 1; transform: translateX(-50%) translateY(0);
}`,
      js: `// Escape tuşuyla aktif tooltip kapatma (WCAG 1.4.13)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.activeElement?.blur();
});`
    },
    propertiesGuide: [
      { prop: 'role="tooltip"', values: 'ARIA role', desc: 'Balonu yardımcı açıklama bileşeni olarak tanımlar.' },
      { prop: 'aria-describedby', values: 'id referansı', desc: 'Tetikleyici butonu tooltip metnine bağlar.' },
      { prop: 'pointer-events: none', values: 'none | auto', desc: 'Gizli tooltip’in alttaki öğelere tıklamayı engellemesini önler.' },
      { prop: 'translateX(-50%)', values: 'transform', desc: 'Balonu tetikleyicinin yatay merkezine oturtur.' }
    ],
    controls: [
      { type: 'color', label: 'Balon Arka Planı', cssProp: 'backgroundColor', targetSelector: '.demo-tooltip-bubble', defaultVal: '#0f172a' },
      { type: 'range', label: 'Balon Köşe Yuvarlaklığı', cssProp: 'borderRadius', targetSelector: '.demo-tooltip-bubble', unit: 'px', min: 2, max: 16, step: 1, defaultVal: 8 },
      { type: 'range', label: 'Balon Yazı Boyutu', cssProp: 'fontSize', targetSelector: '.demo-tooltip-bubble', unit: 'px', min: 10, max: 14, step: 1, defaultVal: 11 }
    ]
  },
  {
    id: 'card-component',
    termEn: 'Card Component',
    termTr: 'Kart Bileşeni',
    tagHint: '<article class="card">',
    category: 'ui',
    level: 'Temel',
    parentId: 'css-grid',
    summary: 'İlişkili bilgi grubunu (görsel, başlık, kısa açıklama, etiket ve aksiyon) tek bir çerçeveli yüzeyde toplayan modüler arayüz birimidir.',
    explanation: 'Kartlar modern web tasarımının yapı taşlarıdır; CSS Grid veya Flexbox içinde kolayca yeniden dizilir. <article> etiketi kendi başına anlam taşıyan her bir kart için semantik olarak uygundur. Kart içinde display: flex; flex-direction: column ve alt butona margin-top: auto vermek farklı uzunluktaki metinlerde bile tüm butonları aynı alt hizaya getirir.',
    useCases: [
      'Ürün, kurs, blog yazısı veya haber listeleri.',
      'Dashboard üzerindeki KPI / özet metrik kutuları.',
      'Fiyatlandırma planlarını yan yana karşılaştırma.'
    ],
    bestPractices: [
      'Bir kartta çok fazla aksiyon yığmayın; 1 ana odak ve 1–2 meta bilgi yeterlidir.',
      'Kart başlıkları arasında düzenli tipografi ve boşluk (padding) kullanın.',
      'Hover gölgesini abartmadan yumuşak translateY(-3px) ile geri bildirim verin.'
    ],
    related: ['css-grid', 'lazy-image', 'box-model', 'progress-bar'],
    code: {
      html: `<article class="card">
  <img src="kurs.svg" alt="HTML & CSS eğitimi" />
  <div class="card-body">
    <h3>HTML & CSS Temelleri</h3>
    <p>Anlamsal yapı ve modern yerleşim teknikleri.</p>
    <a class="card-link" href="#detay">İncele →</a>
  </div>
</article>`,
      css: `.card {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  transition: transform 180ms ease, box-shadow 180ms ease;
}
.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px -10px rgba(15, 23, 42, 0.16);
}`,
      js: `// Tüm kartlarda alt bağlantıyı hizalamak için CSS margin-top: auto yeterlidir;
// tıklanabilir kart erişilebilirliği için JS:
document.querySelectorAll('.card').forEach((card) => {
  card.style.cursor = 'pointer';
});`
    },
    propertiesGuide: [
      { prop: 'overflow: hidden', values: 'hidden | visible', desc: 'Üst görselin kartın yuvarlak köşelerinden taşmasını keser.' },
      { prop: 'border-radius', values: '10px–20px', desc: 'Kartın köşe yumuşaklığını tanımlar.' },
      { prop: 'box-shadow', values: '0 4px 12px rgba(...)', desc: 'Zeminle kart arasında hafif yükseklik hissi oluşturur.' },
      { prop: 'flex-direction: column', values: 'column', desc: 'İçeriği yukarıdan aşağı dizer ve alt aksiyonu hizalar.' }
    ],
    controls: [
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 28, step: 2, defaultVal: 14 },
      { type: 'range', label: 'İç Boşluk', cssProp: 'padding', unit: 'px', min: 8, max: 28, step: 2, defaultVal: 14 },
      { type: 'range', label: 'Çerçeve Kalınlığı', cssProp: 'borderWidth', unit: 'px', min: 0, max: 4, step: 1, defaultVal: 1 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#e2e8f0' }
    ]
  },
  {
    id: 'lazy-image',
    termEn: 'Responsive Image & Lazy Loading',
    termTr: 'Duyarlı Görsel ve Tembel Yükleme',
    tagHint: '<img> · alt · object-fit · loading="lazy"',
    category: 'ui',
    level: 'Orta',
    parentId: 'card-component',
    summary: 'Görselleri oran bozmadan farklı ekranlara sığdıran (object-fit, aspect-ratio), erişilebilirliğini sağlayan (alt) ve ekran dışındayken geç yükleyen teknikler bütünüdür.',
    explanation: 'loading="lazy" özelliği tarayıcıya ekranın altındaki görselleri kullanıcı oraya yaklaşana kadar indirmemesini söyler; bu da ilk açılış hızını belirgin artırır. aspect-ratio ve width/height nitelikleri ise görsel yüklenirken sayfanın aşağı zıplamasını (CLS - Cumulative Layout Shift) engeller.',
    useCases: [
      'Uzun galerilerde ve bloglarda bant genişliğinden tasarruf etme.',
      'Farklı boyutlardaki kapak fotoğraflarını tek tip kart oranında (16/9) kırpma.',
      'Ekran okuyucu ve SEO için her görsele açıklayıcı alt metin verme.'
    ],
    bestPractices: [
      'Hero (Above the Fold) görsellerinde loading="lazy" kullanmayın; LCP süresini yavaşlatır.',
      'Her anlamlı görselde kısa ve açıklayıcı alt="" metni yazın.',
      'En-boy oranını korumak için aspect-ratio: 16 / 9 ve object-fit: cover kullanın.'
    ],
    related: ['card-component', 'above-the-fold', 'skeleton-loader', 'a11y-aria'],
    code: {
      html: `<img
  src="kapak.webp"
  alt="HTML, CSS ve JavaScript modül diyagramı"
  width="640"
  height="360"
  loading="lazy"
  decoding="async"
  class="cover-img"
/>`,
      css: `.cover-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 10px;
  display: block;
}`,
      js: `// Görsel yüklenemediğinde yedek (fallback) davranış
img.addEventListener('error', () => {
  img.alt = 'Görsel yüklenemedi';
  img.classList.add('is-broken');
});`
    },
    propertiesGuide: [
      { prop: 'loading="lazy"', values: 'lazy | eager', desc: 'Görsel görünür alana yaklaştığında indirilir.' },
      { prop: 'alt', values: 'Açıklayıcı metin', desc: 'Görsel yüklenmezse gösterilir ve ekran okuyucu tarafından okunur.' },
      { prop: 'object-fit', values: 'cover | contain | fill', desc: 'Görselin kutu içine kırpılarak mı yoksa tamamen sığarak mı oturacağını belirler.' },
      { prop: 'aspect-ratio', values: '16 / 9 | 4 / 3 | 1 / 1', desc: 'Görsel yüklenmeden önce doğru yüksekliği rezerve eder (CLS=0).' }
    ],
    controls: [
      { type: 'select', label: 'En–Boy Oranı', cssProp: 'aspectRatio', options: [{ label: '16 / 9 (Geniş)', value: '16 / 9' }, { label: '4 / 3 (Standart)', value: '4 / 3' }, { label: '21 / 9 (Sinema)', value: '21 / 9' }, { label: '1 / 1 (Kare)', value: '1 / 1' }], defaultVal: '16 / 9' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 24, step: 2, defaultVal: 10 },
      { type: 'range', label: 'Opaklık', cssProp: 'opacity', unit: '', min: 0.3, max: 1, step: 0.05, defaultVal: 1 }
    ]
  },
  {
    id: 'skeleton-loader',
    termEn: 'Skeleton Loader & Shimmer',
    termTr: 'İskelet Yükleyici ve Parlama Efekti',
    tagHint: '@keyframes · linear-gradient',
    category: 'ui',
    level: 'Orta',
    parentId: 'card-component',
    summary: 'Veri sunucudan gelirken boş ekran veya sıkıcı dönen simge yerine içeriğin yaklaşık şeklini gösteren animasyonlu yer tutucudur.',
    explanation: 'Skeleton ekranlar algılanan bekleme süresini (perceived performance) kısaltır ve gerçek içerik geldiğinde sayfa düzeninin kaymasını (layout shift) önler. CSS @keyframes ve kayan linear-gradient arka planıyla hafif bir parlama (shimmer) efekti oluşturulur.',
    useCases: [
      'API isteği beklerken sosyal medya akışı veya ürün kartı taslağı gösterme.',
      'Dashboard grafik ve tablo verileri yüklenirken yapıyı koruma.',
      'Yavaş bağlantılarda kullanıcıya "sayfa aktif olarak yükleniyor" güveni verme.'
    ],
    bestPractices: [
      'Yükleyici kapsayıcısına aria-busy="true" verin; veri gelince kaldırın.',
      'prefers-reduced-motion: reduce tercihi olan kullanıcılar için shimmer animasyonunu durdurun.',
      'Skeleton şeklini gerçek içeriğin boyutuna mümkün olduğunca yakın tasarlayın.'
    ],
    related: ['api-fetch', 'progress-bar', 'card-component'],
    code: {
      html: `<div class="skeleton-card" aria-busy="true" aria-label="İçerik yükleniyor">
  <div class="sk-line sk-img"></div>
  <div class="sk-line sk-title"></div>
  <div class="sk-line sk-text"></div>
</div>`,
      css: `.sk-line {
  border-radius: 8px;
  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite linear;
}
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}`,
      js: `// Gerçek veri gelince iskelet sınıfını kaldırıp içeriği göster
function finishLoading(container, html) {
  container.setAttribute('aria-busy', 'false');
  container.innerHTML = html;
}`
    },
    propertiesGuide: [
      { prop: '@keyframes', values: '0% → 100%', desc: 'Zaman içindeki animasyon adımlarını tanımlar.' },
      { prop: 'background-size', values: '200% 100%', desc: 'Degrade bandının kayabilmesi için alandan geniş yapılır.' },
      { prop: 'aria-busy="true"', values: 'true | false', desc: 'Bölgenin yüklenme sürecinde olduğunu ekran okuyucuya bildirir.' },
      { prop: 'animation-duration', values: '1.2s–2s', desc: 'Parlama geçişinin hızını belirler.' }
    ],
    controls: [
      { type: 'action', label: 'Yükleme Simülasyonu', buttonText: 'Skeleton / Gerçek Veri Değiştir', actionId: 'toggle-skeleton' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 2, max: 20, step: 2, defaultVal: 14 },
      { type: 'range', label: 'İç Boşluk', cssProp: 'padding', unit: 'px', min: 8, max: 26, step: 2, defaultVal: 14 }
    ]
  },
  {
    id: 'progress-bar',
    termEn: 'Progress Bar',
    termTr: 'İlerleme Çubuğu',
    tagHint: 'role="progressbar" · aria-valuenow',
    category: 'ui',
    level: 'Temel',
    parentId: 'card-component',
    summary: 'Bir görevin, kursun veya dosya yüklemesinin yüzde kaç tamamlandığını görsel çubukla ifade eden bileşendir.',
    explanation: 'İlerleme çubuğu iki katmandan oluşur: arka ray (track) ve genişliği yüzdeyle güncellenen dolgu (fill). Semantik olarak HTML <progress> etiketi veya ARIA role="progressbar", aria-valuemin="0", aria-valuemax="100", aria-valuenow="..." nitelikleri kullanılarak erişilebilir hale getirilir.',
    useCases: [
      'Online eğitim platformlarında kurs tamamlama oranını gösterme.',
      'Dosya yükleme ve çok adımlı form süreçlerinde ilerlemeyi bildirme.',
      'Sayfa okuma çubuğu (reading progress indicator).'
    ],
    bestPractices: [
      'Renkli çubuğun yanında yüzdelik sayısal değeri de gösterin.',
      'Dolgu genişlik değişimini transition: width 300ms ease ile yumuşatın.',
      'ARIA değerlerini görsel genişlikle aynı anda güncelleyin.'
    ],
    related: ['skeleton-loader', 'card-component', 'a11y-aria'],
    code: {
      html: `<div class="progress-track" role="progressbar"
     aria-label="Kurs ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68">
  <div class="progress-fill" style="width: 68%;"></div>
</div>`,
      css: `.progress-track {
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #4f46e5, #06b6d4);
  transition: width 320ms ease;
}`,
      js: `// İlerlemeyi güvenli aralıkta (0–100) güncelleme
function setProgress(track, value) {
  const pct = Math.max(0, Math.min(100, value));
  track.setAttribute('aria-valuenow', String(pct));
  track.querySelector('.progress-fill').style.width = pct + '%';
}`
    },
    propertiesGuide: [
      { prop: 'role="progressbar"', values: 'ARIA role', desc: 'İlerleme göstergesi olarak semantik anlam kazandırır.' },
      { prop: 'aria-valuenow', values: '0–100', desc: 'Güncel ilerleme değerini ekran okuyucuya bildirir.' },
      { prop: 'overflow: hidden', values: 'hidden', desc: 'Dolgunun yuvarlak ray dışına taşmasını engeller.' },
      { prop: 'transition: width', values: '300ms ease', desc: 'Değer değişimini akıcı animasyonla gösterir.' }
    ],
    controls: [
      { type: 'range', label: 'Tamamlanma Yüzdesi', cssProp: 'progressPct', targetSelector: '.demo-progress-fill', unit: '%', min: 5, max: 100, step: 1, defaultVal: 68 },
      { type: 'range', label: 'Çubuk Kalınlığı', cssProp: 'height', unit: 'px', min: 4, max: 20, step: 1, defaultVal: 9 },
      { type: 'color', label: 'Dolgu Rengi', cssProp: 'background', targetSelector: '.demo-progress-fill', defaultVal: '#4f46e5' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 16, step: 1, defaultVal: 10 }
    ]
  },
  {
    id: 'tabs-component',
    termEn: 'Tabs Component',
    termTr: 'Sekmeler ve Panel Geçişi',
    tagHint: 'role="tablist" · aria-selected',
    category: 'ui',
    level: 'Orta',
    parentId: 'container',
    summary: 'Aynı alan içinde birden fazla içerik grubunu (Genel Bakış, Müfredat, Kaynaklar) tek seferde birini göstererek düzenleyen geçiş bileşenidir.',
    explanation: 'Tabs yapısı sayfayı aşırı uzatmadan zengin içeriği düzenli tutar. Erişilebilirlik standardına göre sekme başlıkları role="tablist" kapsayıcısında role="tab" olarak yer alır; seçili sekme aria-selected="true" alır ve ilgili role="tabpanel" bölümünü görünür kılar.',
    useCases: [
      'Ürün sayfalarında Açıklama / Teknik Özellikler / Yorumlar geçişi.',
      'Kod örneklerinde HTML / CSS / JavaScript sekmeleri (bu uygulamada olduğu gibi!).',
      'Profil ayarlarını kategoriye göre ayırma.'
    ],
    bestPractices: [
      'Sayfa yüklendiğinde yalnızca bir sekme aktif olmalı, diğer paneller hidden ile gizlenmelidir.',
      'Sekme başlıklarını kısa tutun (1–2 kelime).',
      'İleri düzey erişilebilirlikte sol/sağ ok tuşlarıyla sekmeler arası geçiş destekleyin.'
    ],
    related: ['accordion', 'a11y-aria', 'nav-links'],
    code: {
      html: `<div class="tabs">
  <div role="tablist" aria-label="Kurs detayları">
    <button role="tab" aria-selected="true" data-tab="genel">Genel Bakış</button>
    <button role="tab" aria-selected="false" data-tab="mufredat">Müfredat</button>
  </div>
  <div role="tabpanel" data-panel="genel">...</div>
  <div role="tabpanel" data-panel="mufredat" hidden>...</div>
</div>`,
      css: `[role="tablist"] {
  display: flex;
  gap: 6px;
  border-bottom: 1px solid #e2e8f0;
}
[role="tab"][aria-selected="true"] {
  color: #4f46e5;
  border-bottom: 2px solid #4f46e5;
}`,
      js: `// Sekme tıklamasında aktif durum ve panel görünürlüğünü güncelleme
tabs.forEach((btn) => btn.addEventListener('click', () => {
  const id = btn.dataset.tab;
  tabs.forEach((t) => t.setAttribute('aria-selected', String(t === btn)));
  panels.forEach((p) => { p.hidden = p.dataset.panel !== id; });
}));`
    },
    propertiesGuide: [
      { prop: 'role="tablist"', values: 'ARIA role', desc: 'Sekme butonlarını gruplayan üst kapsayıcıdır.' },
      { prop: 'aria-selected', values: 'true | false', desc: 'Aktif sekmeyi bildirir ve CSS seçicisi olarak kullanılabilir.' },
      { prop: 'role="tabpanel"', values: 'ARIA role', desc: 'Seçili sekmeye ait içerik bölgesini tanımlar.' },
      { prop: 'hidden', values: 'boolean', desc: 'Pasif panelleri DOM’dan silmeden gizler.' }
    ],
    controls: [
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 0, max: 24, step: 2, defaultVal: 14 },
      { type: 'range', label: 'İç Boşluk', cssProp: 'padding', unit: 'px', min: 8, max: 28, step: 2, defaultVal: 16 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#e2e8f0' }
    ]
  },
  {
    id: 'accordion',
    termEn: 'Accordion / FAQ',
    termTr: 'Açılır Kapanır Liste',
    tagHint: '<details> · <summary>',
    category: 'ui',
    level: 'Temel',
    parentId: 'container',
    summary: 'Başlığa tıklandığında ilgili içeriği dikeyde açıp kapatan, özellikle SSS (Sıkça Sorulan Sorular) bölümlerinde kullanılan bileşendir.',
    explanation: 'Modern HTML5’te JavaScript bile yazmadan yerleşik <details> ve <summary> etiketleriyle erişilebilir bir akordiyon kurulabilir! Tarayıcı klavye desteğini, Enter/Space etkileşimini ve açık/kapalı durumunu (open niteliği) otomatik yönetir. <details name="faq"> kullanıldığında aynı grupta tek bir öğe açık kalır.',
    useCases: [
      'Sıkça Sorulan Sorular (SSS) listeleri.',
      'Mobil ekranlarda uzun filtre gruplarını daraltma.',
      'Müfredat haftalarının ders içeriklerini gizleyip açma.'
    ],
    bestPractices: [
      'Özel div+click yerine mümkünse yerel <details>/<summary> veya button+aria-expanded kullanın.',
      'Açılış yönünü belirten küçük bir chevron (▾) ikonunu açık durumda 180° döndürün.',
      'Başlık metinleri net soru veya konu başlığı olmalıdır.'
    ],
    related: ['tabs-component', 'dropdown-menu', 'a11y-aria'],
    code: {
      html: `<details class="acc-item" open>
  <summary>Bu uygulama internetsiz çalışır mı?</summary>
  <p>Evet! Tüm HTML, CSS ve JS dosyaları tamamen yereldir.</p>
</details>`,
      css: `.acc-item {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px 14px;
}
.acc-item summary {
  cursor: pointer;
  font-weight: 600;
  list-style: none;
}
.acc-item[open] summary { color: #4f46e5; }`,
      js: `// Tüm akordiyonları aç veya kapat
function setAllDetails(open) {
  document.querySelectorAll('.acc-item').forEach((d) => { d.open = open; });
}`
    },
    propertiesGuide: [
      { prop: '<details>', values: 'open (boolean attribute)', desc: 'Yerel HTML5 açılır–kapanır içerik kapsayıcısıdır.' },
      { prop: '<summary>', values: 'İlk çocuk etiket', desc: 'Tıklanabilir başlık alanını oluşturur; yerleşik klavye desteğine sahiptir.' },
      { prop: '[open]', values: 'CSS attribute selector', desc: 'Açık durumdaki stil ve ok dönüş animasyonunu tetikler.' },
      { prop: 'name', values: 'ortak grup adı', desc: 'Aynı name değerine sahip details öğelerini birbirine bağlar.' }
    ],
    controls: [
      { type: 'action', label: 'Tümünü Aç / Kapat', buttonText: 'Hepsini Aç / Kapat', actionId: 'toggle-all-accordion' },
      { type: 'range', label: 'Bölüm Boşluğu (gap)', cssProp: 'gap', unit: 'px', min: 4, max: 20, step: 2, defaultVal: 8 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 22, step: 2, defaultVal: 14 }
    ]
  },
  {
    id: 'form-validation',
    termEn: 'Form, Input & Validation',
    termTr: 'Form, Girdi ve Doğrulama',
    tagHint: '<form> · <label> · :invalid',
    category: 'ui',
    level: 'Orta',
    parentId: 'container',
    summary: 'Kullanıcıdan veri toplayan ve gönderimden önce verinin biçimini (e-posta, minimum uzunluk, zorunlu alan) kontrol eden etkileşimli bileşendir.',
    explanation: 'Her <input> elemanı bir <label for="id"> ile eşleştirilmelidir; bu sayede etikete tıklanınca kutuya odaklanılır ve ekran okuyucu alanın amacını söyler. HTML5 required, type="email", minlength nitelikleri tarayıcı düzeyinde doğrulama sağlarken, JavaScript özel hata mesajlarıyla kullanıcı deneyimini iyileştirir.',
    useCases: [
      'Giriş (login), kayıt (signup) ve iletişim formları.',
      'Bülten aboneliği ve geri bildirim gönderimi.',
      'Ödeme ve adres bilgisi toplama.'
    ],
    bestPractices: [
      'Asla istemci tarafı doğrulamasına (JS) tek başına güvenmeyin; sunucuda tekrar doğrulayın.',
      'Hataları yalnızca kırmızı çerçeveyle değil, açıklayıcı metinle de bildirin.',
      'Doğru autocomplete nitelikleri (email, current-password) verin.'
    ],
    related: ['search-bar', 'toggle-switch', 'cta-button', 'a11y-aria'],
    code: {
      html: `<form id="signupForm" novalidate>
  <label for="email">E-posta</label>
  <input id="email" type="email" required placeholder="ornek@alan.com" />
  <span class="error-msg" role="alert"></span>
  <button type="submit">Kayıt Ol</button>
</form>`,
      css: `input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.16);
}
input.is-invalid {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.04);
}`,
      js: `form.addEventListener('submit', (e) => {
  e.preventDefault();
  const valid = emailInput.validity.valid;
  if (!valid) {
    errorEl.textContent = 'Lütfen geçerli bir e-posta adresi girin.';
  } else {
    errorEl.textContent = 'Doğrulama başarılı!';
  }
});`
    },
    propertiesGuide: [
      { prop: '<label for="id">', values: 'input id referansı', desc: 'Etiketi ilgili girdi alanına bağlar (erişilebilirlik zorunluluğu).' },
      { prop: 'type="email"', values: 'email | password | url | number', desc: 'Mobil klavye düzenini ve yerleşik biçim kontrolünü etkinleştirir.' },
      { prop: 'required / minlength', values: 'boolean / sayı', desc: 'Boş bırakma veya kısa giriş denemesini yakalar.' },
      { prop: 'role="alert"', values: 'ARIA live region', desc: 'Hata mesajı göründüğünde ekran okuyucunun anında okumasını sağlar.' }
    ],
    controls: [
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 2, max: 24, step: 2, defaultVal: 14 },
      { type: 'range', label: 'Form İç Boşluğu', cssProp: 'padding', unit: 'px', min: 10, max: 30, step: 2, defaultVal: 16 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#e2e8f0' }
    ]
  },
  {
    id: 'toggle-switch',
    termEn: 'Toggle Switch',
    termTr: 'Aç / Kapa Anahtarı',
    tagHint: '<input type="checkbox" role="switch">',
    category: 'ui',
    level: 'Temel',
    parentId: 'form-validation',
    summary: 'İkili bir ayarı (Açık/Kapalı, Bildirimler, Karanlık Mod) anında değiştirmeye yarayan kayar anahtar bileşenidir.',
    explanation: 'Klasik checkbox görsel olarak modern bir kayar anahtara dönüştürülür. Gerçek bir <input type="checkbox" role="switch"> gizlice korunup CSS :checked + .track::before seçicisiyle yuvarlak düğme (thumb) sağa kaydırıldığında hem fareyle hem klavyeyle (Space tuşu) mükemmel çalışır.',
    useCases: [
      'Ayarlar sayfasında e-posta/push bildirimlerini anında açıp kapama.',
      'Aylık / Yıllık fiyatlandırma görünümü değiştirme.',
      'Çerez tercihlerinde analitik iznini yönetme.'
    ],
    bestPractices: [
      'Etkisi hemen gerçekleşen ayarlarda Switch, "Kaydet" butonuna bağlı formlarda Checkbox kullanın.',
      'Switch durumunu yalnızca renkle değil, topuzun sağ/sol konumuyla da net gösterin.',
      'Kontrolü <label> içine alarak geniş tıklama alanı oluşturun.'
    ],
    related: ['form-validation', 'theme-toggle', 'a11y-aria'],
    code: {
      html: `<label class="switch">
  <input type="checkbox" role="switch" checked />
  <span class="switch-track"></span>
  <span>Haftalık e-posta özeti</span>
</label>`,
      css: `.switch input { position: absolute; opacity: 0; }
.switch-track {
  position: relative; width: 40px; height: 22px;
  border-radius: 999px; background: #cbd5e1;
  transition: background 180ms;
}
.switch-track::before {
  content: ''; position: absolute;
  top: 3px; left: 3px; width: 16px; height: 16px;
  border-radius: 50%; background: #fff;
  transition: transform 180ms;
}
.switch input:checked + .switch-track { background: #4f46e5; }
.switch input:checked + .switch-track::before { transform: translateX(18px); }`,
      js: `switchInput.addEventListener('change', (e) => {
  console.log('Bildirim durumu:', e.target.checked ? 'Açık' : 'Kapalı');
});`
    },
    propertiesGuide: [
      { prop: 'role="switch"', values: 'ARIA role', desc: 'Checkbox’ı ekran okuyucuda "açma/kapama anahtarı" olarak tanıtır.' },
      { prop: ':checked + .track', values: 'Bitişik kardeş seçici', desc: 'Input işaretliyken yanındaki görsel rayın rengini değiştirir.' },
      { prop: 'translateX()', values: '18px', desc: 'Topuzu donanım hızlandırmalı biçimde sağa kaydırır.' },
      { prop: 'opacity: 0', values: 'sr-only yaklaşımı', desc: 'display: none yerine kullanıldığı için klavye odağı korunur.' }
    ],
    controls: [
      { type: 'action', label: 'Anahtar Durumu', buttonText: 'Anahtarı Aç / Kapat', actionId: 'toggle-demo-switch' },
      { type: 'range', label: 'Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 11, max: 16, step: 1, defaultVal: 13 },
      { type: 'range', label: 'Eleman Aralığı', cssProp: 'gap', unit: 'px', min: 6, max: 20, step: 2, defaultVal: 10 }
    ]
  },
  {
    id: 'pagination',
    termEn: 'Pagination',
    termTr: 'Sayfalama',
    tagHint: '<nav aria-label="Sayfalama">',
    category: 'ui',
    level: 'Temel',
    parentId: 'container',
    summary: 'Çok sayıda içerik kaydını yönetilebilir sayfalara bölerek Önceki / 1 2 3 / Sonraki kontrolleriyle gezinme sağlar.',
    explanation: 'Binlerce ürün veya makaleyi tek seferde DOM’a basmak performansı düşürür. Pagination veriyi dilimlere (limit & offset veya cursor) ayırarak hem sunucu yükünü hem tarayıcı belleğini korur. Aktif sayfa butonu aria-current="page" niteliğiyle işaretlenir.',
    useCases: [
      'Arama sonuçları ve ürün kataloglarında sayfa geçişi.',
      'Yönetim paneli veri tablolarında kayıt listeleme.',
      'Blog arşivlerinde önceki/sonraki yazı sayfalarına ulaşma.'
    ],
    bestPractices: [
      'İlk sayfada "Önceki", son sayfada "Sonraki" butonunu disabled yapın.',
      'Sayfa numarasını URL query parametresiyle (?sayfa=2) eşitleyerek paylaşılabilir kılın.',
      'Aktif sayfa numarasını belirgin kontrast ve aria-current="page" ile işaretleyin.'
    ],
    related: ['url-anatomy', 'api-fetch', 'nav-links'],
    code: {
      html: `<nav class="pagination" aria-label="Sayfalama">
  <button disabled>‹ Önceki</button>
  <button class="is-active" aria-current="page">1</button>
  <button>2</button>
  <button>3</button>
  <button>Sonraki ›</button>
</nav>`,
      css: `.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.pagination button.is-active {
  background: #4f46e5;
  color: #fff;
  border-color: #4f46e5;
}`,
      js: `// Aktif sayfa state yönetimi
let currentPage = 1;
function goToPage(page) {
  currentPage = page;
  console.log('İstek: /api/kurslar?page=' + page + '&limit=12');
}`
    },
    propertiesGuide: [
      { prop: 'aria-current="page"', values: 'page', desc: 'Aktif sayfa numarasını ekran okuyucuya bildirir.' },
      { prop: 'disabled', values: 'boolean', desc: 'İlk/son sayfada geçersiz yön butonunu devre dışı bırakır.' },
      { prop: 'limit / offset', values: 'API query params', desc: 'Sunucudan yalnızca ilgili dilimin getirilmesini sağlar.' },
      { prop: 'gap', values: '4px–10px', desc: 'Sayfa numaraları arasındaki dokunma aralığını korur.' }
    ],
    controls: [
      { type: 'range', label: 'Buton Aralığı (gap)', cssProp: 'gap', unit: 'px', min: 2, max: 18, step: 2, defaultVal: 6 },
      { type: 'select', label: 'Hizalama', cssProp: 'justifyContent', options: [{ label: 'Ortala (center)', value: 'center' }, { label: 'Sola Yasla (flex-start)', value: 'flex-start' }, { label: 'Sağa Yasla (flex-end)', value: 'flex-end' }], defaultVal: 'center' },
      { type: 'range', label: 'Dış Üst Boşluk', cssProp: 'paddingBlock', unit: 'px', min: 4, max: 20, step: 2, defaultVal: 8 }
    ]
  },
  {
    id: 'modal-dialog',
    termEn: 'Modal / Dialog & Backdrop',
    termTr: 'Açılır Pencere ve Arka Perde',
    tagHint: '<dialog> · role="dialog" · aria-modal',
    category: 'ui',
    level: 'İleri',
    parentId: 'sidebar',
    summary: 'Arka plandaki sayfayı karartarak (backdrop) kullanıcının odağını tek bir kritik işleme, onay mesajına veya forma kilitleyen üst katman penceresidir.',
    explanation: 'Modal pencere z-index ölçeğinde navbar ve dropdown’ların üstünde yer alır. Modern HTML5 <dialog> etiketi showModal() metoduyla çağrıldığında arka perde (::backdrop), Escape tuşuyla kapatma ve odak tuzağı (focus trap) davranışlarını yerel olarak sağlar. Arka plana tıklayınca kapanması sık kullanılan bir UX kolaylığıdır.',
    useCases: [
      'Geri alınamayan silme işlemlerinde onay alma.',
      'Sayfadan ayrılmadan hızlı giriş/kayıt veya düzenleme formu açma.',
      'Görsel galerilerinde büyük önizleme (lightbox) gösterme.'
    ],
    bestPractices: [
      'Modalı nadiren ve gerçekten odak gerektiren işlemlerde kullanın; aksi halde normal sayfa açın.',
      'Escape tuşuyla kapatmayı ve kapatılınca odağın açan butona dönmesini sağlayın.',
      'Mutlaka görünür bir kapatma (×) butonu bulundurun.'
    ],
    related: ['z-index-stack', 'toast-notification', 'a11y-aria'],
    code: {
      html: `<dialog id="confirmModal" aria-labelledby="modalTitle">
  <h3 id="modalTitle">Kaydı Onayla</h3>
  <p>Bu derse devam etmek istiyor musunuz?</p>
  <button id="closeModal">Kapat</button>
</dialog>`,
      css: `dialog::backdrop {
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(4px);
}
dialog {
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  padding: 24px;
  max-width: 440px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
}`,
      js: `const modal = document.querySelector('#confirmModal');
openBtn.addEventListener('click', () => modal.showModal());
closeBtn.addEventListener('click', () => modal.close());`
    },
    propertiesGuide: [
      { prop: 'role="dialog"', values: 'dialog | alertdialog', desc: 'Ekran okuyucuya pencere rolünü bildirir.' },
      { prop: 'aria-modal="true"', values: 'true', desc: 'Arka plandaki içeriğin geçici olarak etkisiz olduğunu bildirir.' },
      { prop: '::backdrop', values: 'CSS pseudo-element', desc: 'Modalın arkasındaki karartılmış perdeyi stillendirir.' },
      { prop: 'z-index', values: '100+', desc: 'Diğer tüm sayfa bileşenlerinin önünde durmasını sağlar.' }
    ],
    controls: [
      { type: 'action', label: 'Canlı Demo', buttonText: 'Demo Modalı Aç', actionId: 'open-demo-modal' },
      { type: 'range', label: 'Kart Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 24, step: 2, defaultVal: 14 },
      { type: 'color', label: 'Buton Rengi', cssProp: 'backgroundColor', targetSelector: '.demo-open-modal-btn', defaultVal: '#4f46e5' }
    ]
  },
  {
    id: 'toast-notification',
    termEn: 'Toast / Snackbar',
    termTr: 'Anlık Bildirim Balonu',
    tagHint: 'role="status" · aria-live="polite"',
    category: 'ui',
    level: 'Orta',
    parentId: 'sidebar',
    summary: 'Kullanıcının iş akışını kesmeden köşede kısa süreli belirip kendiliğinden kaybolan bildirim mesajıdır.',
    explanation: 'Modal’ın aksine toast bildirimi sayfanın kalanını kilitlemez. Genellikle "Kopyalandı", "Ayarlar kaydedildi" veya "Bağlantı hatası" gibi geçici geri bildirimler için kullanılır. Ekran okuyucuların bildirimi fark edebilmesi için kapsayıcıda aria-live="polite" ve role="status" bulunmalıdır.',
    useCases: [
      'Kod kopyalandığında "Panoya kopyalandı" onayı verme.',
      'Kayıt veya silme işlemi sonrasında kısa durum bildirimi gösterme.',
      'İnternet kesildiğinde veya API hatası oluştuğunda uyarı sunma.'
    ],
    bestPractices: [
      'Toast içine kritik uzun hata metinleri koymayın; otomatik kapanınca kaybolur.',
      '3–5 saniye sonra otomatik kapatın, fare üzerindeyse süreyi durdurun.',
      'En yüksek katmanda (z-index: 120+) ve köşede (sağ alt/üst) konumlandırın.'
    ],
    related: ['modal-dialog', 'z-index-stack', 'a11y-aria'],
    code: {
      html: `<div class="toast-stack" role="status" aria-live="polite" aria-atomic="true"></div>`,
      css: `.toast-stack {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 120;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.toast-item {
  background: #0f172a;
  color: #f8fafc;
  padding: 10px 16px;
  border-radius: 10px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
}`,
      js: `function showToast(msg, ms = 2800) {
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), ms);
}`
    },
    propertiesGuide: [
      { prop: 'aria-live="polite"', values: 'polite | assertive', desc: 'Dinamik eklenen mesajı ekran okuyucuya uygun anda okutur.' },
      { prop: 'position: fixed', values: 'right / bottom', desc: 'Sayfa kaydırılsa da köşede sabit kalmasını sağlar.' },
      { prop: 'z-index', values: '120+', desc: 'Modal dahil her bileşenin üstünde görünebilir.' },
      { prop: 'setTimeout()', values: '2500–4500ms', desc: 'Bildirimin belirli süre sonra DOM’dan temizlenmesini sağlar.' }
    ],
    controls: [
      { type: 'action', label: 'Bildirimi Test Et', buttonText: 'Toast Bildirimi Gönder', actionId: 'send-demo-toast' },
      { type: 'range', label: 'Buton Köşe Yuvarlaklığı', cssProp: 'borderRadius', targetSelector: '.demo-toast-btn', unit: 'px', min: 2, max: 24, step: 2, defaultVal: 9 },
      { type: 'color', label: 'Buton Rengi', cssProp: 'backgroundColor', targetSelector: '.demo-toast-btn', defaultVal: '#0891b2' }
    ]
  },
  {
    id: 'a11y-aria',
    termEn: 'Accessibility (a11y) & ARIA',
    termTr: 'Erişilebilirlik ve ARIA Nitelikleri',
    tagHint: 'aria-label · WCAG AA · Focus',
    category: 'ui',
    level: 'İleri',
    parentId: 'sidebar',
    summary: 'Web sitelerinin ekran okuyucu, klavye, büyüteç ve renk körlüğü desteğiyle tüm kullanıcılar tarafından kullanılabilir olmasını sağlayan standartlar bütünüdür.',
    explanation: '"a11y" kısaltması "accessibility" kelimesinde a ve y arasındaki 11 harften gelir. Altın kural: Önce doğru anlamsal HTML5 etiketi kullan (<button>, <nav>, <main>, <label>). Yerel HTML’in yetersiz kaldığı özel bileşenlerde (tabs, dialog, toast, combobox) ARIA nitelikleriyle rol, durum ve isim bilgisi eklenir.',
    useCases: [
      'Fare kullanamayan kullanıcıların Tab/Enter/Space ile tüm sitede gezinebilmesi.',
      'Görme engelli kullanıcıların ekran okuyucuyla form ve menüleri anlayabilmesi.',
      'WCAG AA kontrast oranıyla (4.5:1) güneş ışığında bile okunabilirlik sağlama.'
    ],
    bestPractices: [
      'Kötü ARIA, hiç ARIA olmamasından daha kötüdür; yerel etiketleri tercih edin.',
      'Odak sırasını bozan pozitif tabindex (tabindex="5") kullanmayın.',
      'Yalnızca ikon içeren butonlarda mutlaka aria-label tanımlayın.'
    ],
    related: ['nav-links', 'form-validation', 'modal-dialog', 'seo-meta'],
    code: {
      html: `<!-- İyi örnek: Semantik buton + ekran okuyucu etiketi -->
<button type="button" aria-label="Menüyü aç" aria-expanded="false">
  <svg aria-hidden="true">...</svg>
</button>

<!-- Kaçınılması gereken: Klavye ve ekran okuyucu erişimi yok -->
<!-- <div onclick="openMenu()">☰</div> -->`,
      css: `/* Klavye kullanıcıları için görünür odak halkası */
:focus-visible {
  outline: 3px solid #22d3ee;
  outline-offset: 2px;
}

/* Görsel olarak gizli ama ekran okuyucuya açık metin */
.sr-only {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip: rect(0, 0, 0, 0);
}`,
      js: `// Klavye kısayolu veya odak yönetimi
document.querySelector('#a11yFocusBtn')?.focus();`
    },
    propertiesGuide: [
      { prop: 'aria-label', values: 'Metin', desc: 'Görünür metni olmayan ikon butonlara erişilebilir isim verir.' },
      { prop: 'aria-hidden="true"', values: 'true | false', desc: 'Süsleme amaçlı ikonları ekran okuyucudan gizler.' },
      { prop: 'WCAG AA Kontrast', values: '≥ 4.5:1 (normal) | ≥ 3:1 (büyük)', desc: 'Metin ve arka plan arasındaki minimum okunabilirlik oranıdır.' },
      { prop: ':focus-visible', values: 'Pseudo-class', desc: 'Klavye odak göstergesini yalnızca gerektiğinde çizer.' }
    ],
    controls: [
      { type: 'action', label: 'Klavye Odağı Testi', buttonText: 'Odak Halkasını Test Et', actionId: 'test-a11y-focus' },
      { type: 'range', label: 'Kart İç Boşluğu', cssProp: 'padding', unit: 'px', min: 10, max: 28, step: 2, defaultVal: 14 },
      { type: 'color', label: 'Çerçeve Rengi', cssProp: 'borderColor', defaultVal: '#22c55e' }
    ]
  },

  /* ===================== 5. DOM, API & ALTYAPI (3) ===================== */
  {
    id: 'dom-tree',
    termEn: 'DOM & Semantic HTML5',
    termTr: 'Belge Nesne Modeli ve Anlamsal HTML',
    tagHint: 'document.querySelector() · Tree',
    category: 'arch',
    level: 'Temel',
    parentId: null,
    summary: 'Tarayıcının HTML kodunu bellekte oluşturduğu canlı ağaç (tree) yapısıdır; JavaScript bu ağaç üzerinden sayfayı okur ve günceller.',
    explanation: 'HTML dosyası indirildiğinde tarayıcı onu node (düğüm) hiyerarşisine çevirir: document → html → body → header / main / footer. Anlamsal HTML5 etiketleri (her şeyi <div> yapmak yerine doğru etiket seçmek) hem SEO hem erişilebilirlik hem de kod okunabilirliği açısından kritik önem taşır. JavaScript DOM API ile öğe seçer, sınıf ekler veya içerik değiştirir.',
    useCases: [
      'Kullanıcı etkileşiminde sayfayı yenilemeden metin, sınıf veya liste güncelleme.',
      'Event Delegation ile yüzlerce liste öğesini tek bir dinleyiciyle yönetme.',
      'DevTools Elements sekmesinde canlı ağaç ve stil incelemesi yapma.'
    ],
    bestPractices: [
      'Toplu DOM eklemelerinde DocumentFragment veya tek innerHTML/append kullanın.',
      'İçerik eklerken güvenilmeyen kullanıcı metninde innerHTML yerine textContent kullanarak XSS önleyin.',
      'Anlamlı iskelet için header, nav, main, article, aside, footer etiketlerini seçin.'
    ],
    related: ['api-fetch', 'web-storage', 'a11y-aria'],
    code: {
      html: `<ul class="dom-tree-view">
  <li>&lt;html lang="tr"&gt;
    <ul>
      <li>&lt;header&gt; ... &lt;/header&gt;</li>
      <li>&lt;main&gt; ... &lt;/main&gt;</li>
      <li>&lt;footer&gt; ... &lt;/footer&gt;</li>
    </ul>
  </li>
</ul>`,
      css: `.dom-tree-view {
  font-family: 'Consolas', monospace;
  font-size: 12px;
  line-height: 1.65;
  color: #38bdf8;
}`,
      js: `// DOM düğümü seçme, oluşturma ve güvenli metin atama
const list = document.querySelector('.dom-tree-view');
const item = document.createElement('li');
item.textContent = '<section> Dinamik Eklendi </section>';
list.appendChild(item);`
    },
    propertiesGuide: [
      { prop: 'querySelector()', values: 'CSS seçicisi', desc: 'Eşleşen ilk DOM elemanını döndürür.' },
      { prop: 'textContent', values: 'Düz metin', desc: 'HTML çalıştırmadığı için XSS saldırılarına karşı güvenlidir.' },
      { prop: 'classList.toggle()', values: 'sınıf adı', desc: 'Sınıf varsa kaldırır, yoksa ekler.' },
      { prop: 'Event Delegation', values: 'e.target.closest()', desc: 'Olayları üst kapsayıcıda yakalayarak bellek tasarrufu sağlar.' }
    ],
    controls: [
      { type: 'action', label: 'Canlı DOM Ekle', buttonText: 'Yeni <node> Ekle', actionId: 'append-dom-node' },
      { type: 'range', label: 'Kod Yazı Boyutu', cssProp: 'fontSize', unit: 'px', min: 10, max: 16, step: 0.5, defaultVal: 12 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 24, step: 2, defaultVal: 14 }
    ]
  },
  {
    id: 'api-fetch',
    termEn: 'REST API, Fetch & JSON',
    termTr: 'REST API İsteği ve JSON Verisi',
    tagHint: 'fetch() · async/await · HTTP 200',
    category: 'arch',
    level: 'İleri',
    parentId: null,
    summary: 'Ön yüz (frontend) ile sunucu (backend) arasında HTTP metotlarıyla (GET, POST, PUT, DELETE) genellikle JSON formatında veri alışverişini sağlar.',
    explanation: 'Modern tarayıcılar yerleşik fetch() API ile asenkron ağ istekleri yapar. async/await sözdizimi kodu okunabilir tutar. HTTP durum kodları yanıtın sonucunu bildirir: 200 OK (Başarılı), 201 Created (Oluşturuldu), 400 Bad Request (İstemci hatası), 401 Unauthorized (Yetkisiz), 404 Not Found (Bulunamadı), 500 Server Error (Sunucu hatası).',
    useCases: [
      'Sayfa yenilemeden sunucudan güncel kurs, ürün veya kullanıcı listesi çekme.',
      'Form verilerini POST isteğiyle veritabanına kaydetme.',
      'Üçüncü parti servislere (hava durumu, harita, ödeme) bağlanma.'
    ],
    bestPractices: [
      'fetch() 404/500 hatalarında reject etmez; mutlaka if (!res.ok) throw new Error(...) kontrol edin.',
      'İstek sürerken yüklenme (skeleton/spinner) gösterin, hata olursa anlaşılır mesaj verin.',
      'API anahtarlarını (secret key) asla frontend JavaScript koduna gömmeyin.'
    ],
    related: ['skeleton-loader', 'search-bar', 'pagination', 'web-storage'],
    code: {
      html: `<button id="fetchBtn" type="button">GET /api/v1/kurslar</button>
<pre id="apiOutput" class="api-pre">// Yanıt bekleniyor...</pre>`,
      css: `.api-pre {
  background: #0b1120;
  color: #a7f3d0;
  padding: 12px;
  border-radius: 10px;
  font-family: monospace;
  font-size: 11.5px;
  overflow-x: auto;
}`,
      js: `async function loadCourses() {
  try {
    const res = await fetch('/api/v1/kurslar?limit=3');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error('İstek hatası:', err.message);
  }
}`
    },
    propertiesGuide: [
      { prop: 'GET / POST / PUT / DELETE', values: 'HTTP metodu', desc: 'Okuma, oluşturma, güncelleme ve silme işlemlerini ifade eder.' },
      { prop: 'res.ok', values: 'true (200–299) | false', desc: 'HTTP yanıtının başarılı aralıkta olup olmadığını kontrol eder.' },
      { prop: 'res.json()', values: 'Promise<Object>', desc: 'JSON metnini JavaScript nesnesine dönüştürür.' },
      { prop: 'try / catch', values: 'Hata yakalama', desc: 'Ağ kopması veya sunucu hatasında uygulamanın çökmesini önler.' }
    ],
    controls: [
      { type: 'action', label: 'Simüle İstek At', buttonText: 'GET İsteğini Gönder (Mock)', actionId: 'simulate-api-fetch' },
      { type: 'range', label: 'Kart İç Boşluğu', cssProp: 'padding', unit: 'px', min: 10, max: 28, step: 2, defaultVal: 16 },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 24, step: 2, defaultVal: 14 }
    ]
  },
  {
    id: 'web-storage',
    termEn: 'Web Storage & Cookies',
    termTr: 'Tarayıcı Depolama (localStorage)',
    tagHint: 'localStorage · sessionStorage · Cookie',
    category: 'arch',
    level: 'Orta',
    parentId: null,
    summary: 'Kullanıcı tercihlerini (tema, dil, keşif ilerlemesi) tarayıcı tarafında anahtar–değer çiftleri olarak saklama mekanizmalarıdır.',
    explanation: 'localStorage verileri tarayıcı kapatılsa bile saklar (~5 MB). sessionStorage yalnızca o sekme açıkken yaşar. Cookie ise küçük (~4 KB) verileri her HTTP isteğinde sunucuya otomatik gönderir (HttpOnly + Secure bayraklarıyla oturum yönetimi için idealdir). Nesne saklamak için JSON.stringify ve okurken JSON.parse kullanılır.',
    useCases: [
      'Aydınlık/karanlık tema tercihini ziyaretler arasında hatırlama.',
      'Sepet taslağı veya yarım kalmış form bilgisini kaybetmeme.',
      'Bu uygulamada keşfettiğiniz terim sayısını tarayıcıda koruma!'
    ],
    bestPractices: [
      'localStorage içinde şifre veya hassas kişisel veri saklamayın (JS ile okunabilir).',
      'Gizli mod veya kota dolu hatalarına karşı try/catch kullanın.',
      'Oturum token’ları için sunucu tarafında HttpOnly + SameSite cookie tercih edin.'
    ],
    related: ['theme-toggle', 'announcement-bar', 'api-fetch'],
    code: {
      html: `<div class="storage-box">
  <input id="stKey" placeholder="Anahtar (örn: tema)" />
  <input id="stVal" placeholder="Değer (örn: koyu)" />
  <button id="stSave">Kaydet</button>
</div>`,
      css: `.storage-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
}`,
      js: `// localStorage yazma, okuma ve silme (JSON ile)
localStorage.setItem('nova_prefs', JSON.stringify({ theme: 'dark', lang: 'tr' }));

const prefs = JSON.parse(localStorage.getItem('nova_prefs') || '{}');
console.log(prefs.theme); // "dark"

localStorage.removeItem('nova_prefs');`
    },
    propertiesGuide: [
      { prop: 'localStorage', values: '~5 MB, kalıcı', desc: 'Kullanıcı temizleyene kadar sekme ve yeniden başlatmalarda korunur.' },
      { prop: 'sessionStorage', values: '~5 MB, sekme ömürlü', desc: 'Yalnızca mevcut tarayıcı sekmesi açık olduğu sürece saklanır.' },
      { prop: 'Cookie (HttpOnly)', values: '~4 KB, sunucu iletimi', desc: 'Her istekte sunucuya gider; HttpOnly XSS erişimini engeller.' },
      { prop: 'JSON.stringify/parse', values: 'Serileştirme', desc: 'Web Storage yalnızca string sakladığı için nesne dönüşümünde gerekir.' }
    ],
    controls: [
      { type: 'action', label: 'Örnek Veri Yaz', buttonText: 'localStorage’a Kaydet', actionId: 'save-demo-storage' },
      { type: 'action', label: 'Örnek Veriyi Sil', buttonText: 'Demo Anahtarını Temizle', actionId: 'clear-demo-storage' },
      { type: 'range', label: 'Köşe Yuvarlaklığı', cssProp: 'borderRadius', unit: 'px', min: 4, max: 24, step: 2, defaultVal: 14 }
    ]
  }
];
