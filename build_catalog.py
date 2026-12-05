import os, re, html, json
from urllib.parse import quote
from datetime import datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
PORTAL_FOLDER = "MAT.11.3.3_Sanal_MEBI_Sinav_Portali"

def extract_info(index_path, fallback):
    title = fallback.replace("_", " ").replace("-", " ")
    snippet = ""
    try:
        raw = open(index_path, encoding="utf-8", errors="ignore").read(45000)
        m = re.search(r"<title>(.*?)</title>", raw, re.I | re.S)
        if m:
            t = re.sub(r"\s+", " ", m.group(1)).strip()
            if t:
                title = t
        # Extract lightweight visible text keywords (strip style/script/svg/tags)
        clean = re.sub(r"<style[\s\S]*?</style>", " ", raw, flags=re.I)
        clean = re.sub(r"<script[\s\S]*?</script>", " ", clean, flags=re.I)
        clean = re.sub(r"<svg[\s\S]*?</svg>", " ", clean, flags=re.I)
        clean = re.sub(r"<[^>]+>", " ", clean)
        clean = html.unescape(re.sub(r"\s+", " ", clean)).strip()
        snippet = clean[:280]
    except Exception:
        pass
    return title, snippet

def classify_item(folder, title):
    combo = f"{folder} {title}".lower()
    if folder == PORTAL_FOLDER:
        cat = "portal"
    elif any(k in combo for k in ["basamak", "degerlendirme", "değerlendirme", "sinav", "sınav", "quiz", "test"]):
        cat = "sinav"
    elif any(k in combo for k in ["oyun", "rotasi", "rotası", "balik", "balık", "kus", "kuş", "macera", "labirent", "yarisma", "yarışma"]):
        cat = "oyun"
    else:
        cat = "etkinlik"

    grade = ""
    gm = re.search(r"(?:^|[^0-9])(9|10|11|12)(?:\.[0-9]|[\._\s-]*(?:sinif|sınıf))", combo)
    if gm:
        grade = gm.group(1)

    is_slide = "slayt" in combo
    return cat, grade, is_slide

items = []
latest_ts = 0.0
for name in sorted(os.listdir(ROOT)):
    full = os.path.join(ROOT, name)
    if name.startswith(".") or not os.path.isdir(full):
        continue
    idx = os.path.join(full, "index.html")
    if os.path.isfile(idx):
        ts = os.path.getmtime(idx)
        latest_ts = max(latest_ts, ts)
        mtime = datetime.fromtimestamp(ts).strftime("%d.%m.%Y %H:%M")
        title, snippet = extract_info(idx, name)
        cat, grade, is_slide = classify_item(name, title)
        items.append({
            "folder": name,
            "title": title,
            "mtime": mtime,
            "ts": int(ts),
            "cat": cat,
            "grade": grade,
            "slide": is_slide,
            "snippet": snippet,
            "is_portal": name == PORTAL_FOLDER
        })

# Write catalog.json for the Virtual MEBI Portal single-exam selector
catalog_data = [
    {
        "folder": it["folder"],
        "title": it["title"],
        "mtime": it["mtime"],
        "cat": it["cat"],
        "grade": it["grade"]
    }
    for it in items
    if not it["is_portal"]
]
with open(os.path.join(ROOT, "catalog.json"), "w", encoding="utf-8") as cf:
    json.dump(catalog_data, cf, ensure_ascii=False, indent=2)

# Sort default by newest first (portal pinned at top)
items_sorted = sorted(items, key=lambda x: (0 if x["is_portal"] else 1, -x["ts"], x["title"].lower()))
items_json = json.dumps(items_sorted, ensure_ascii=False)

now = datetime.fromtimestamp(latest_ts).strftime("%d.%m.%Y %H:%M") if latest_ts else "—"

page = f"""<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>MEBİ Matematik — Etkileşimli Uygulamalar ve Sınavlar</title>
  <style>
    :root {{
      --bg: #f1f5f9;
      --surface: #ffffff;
      --surface-soft: #f8fafc;
      --border: #cbd5e1;
      --text: #0f172a;
      --text-muted: #64748b;
      --primary: #0f4c81;
      --primary-hover: #0a365c;
      --primary-light: #e0f2fe;
      --accent: #2563eb;
      --chip-bg: #ffffff;
    }}
    body.dark {{
      --bg: #0b1120;
      --surface: #111827;
      --surface-soft: #1e293b;
      --border: #334155;
      --text: #f1f5f9;
      --text-muted: #94a3b8;
      --primary: #38bdf8;
      --primary-hover: #7dd3fc;
      --primary-light: #0c4a6e;
      --accent: #38bdf8;
      --chip-bg: #1e293b;
    }}
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; font-family: "Segoe UI", system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); }}
    header {{ background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; padding: 24px 20px 22px; }}
    .wrap {{ max-width: 1080px; margin: 0 auto; }}
    .head-row {{ display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; flex-wrap: wrap; }}
    h1 {{ margin: 0 0 6px; font-size: 25px; letter-spacing: -0.01em; }}
    header p {{ margin: 0; color: #cbd5e1; font-size: 14px; }}
    .theme-btn {{ background: rgba(255,255,255,0.14); color: #fff; border: 1px solid rgba(255,255,255,0.28); border-radius: 10px; padding: 8px 12px; font-size: 14px; font-weight: 700; cursor: pointer; }}
    .theme-btn:hover {{ background: rgba(255,255,255,0.24); }}

    /* Search & Filter Toolbar */
    .toolbar {{ background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 30; padding: 14px 20px; box-shadow: 0 4px 16px rgba(15,23,42,0.06); }}
    .search-row {{ display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }}
    .search-box {{ position: relative; flex: 1 1 320px; }}
    .search-box input {{ width: 100%; padding: 11px 38px 11px 40px; border-radius: 11px; border: 1.5px solid var(--border); background: var(--surface-soft); color: var(--text); font-size: 15px; font-weight: 600; }}
    .search-box input:focus {{ outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,0.16); }}
    .search-ico {{ position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--text-muted); font-size: 16px; pointer-events: none; }}
    .clear-btn {{ position: absolute; right: 9px; top: 50%; transform: translateY(-50%); border: none; background: transparent; color: var(--text-muted); font-size: 16px; font-weight: 800; cursor: pointer; padding: 4px 7px; border-radius: 6px; display: none; }}
    .clear-btn.show {{ display: block; }}
    .clear-btn:hover {{ background: var(--border); color: var(--text); }}

    .sort-select {{ padding: 11px 12px; border-radius: 11px; border: 1.5px solid var(--border); background: var(--surface-soft); color: var(--text); font-size: 14px; font-weight: 700; cursor: pointer; }}

    .chips-row {{ display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 11px; flex-wrap: wrap; }}
    .chips {{ display: flex; gap: 7px; flex-wrap: wrap; }}
    .chip {{ padding: 6px 12px; border-radius: 999px; border: 1.5px solid var(--border); background: var(--chip-bg); color: var(--text); font-size: 13px; font-weight: 700; cursor: pointer; transition: all .14s; }}
    .chip:hover {{ border-color: var(--accent); }}
    .chip.active {{ background: var(--primary); border-color: var(--primary); color: #ffffff; }}
    body.dark .chip.active {{ color: #082f49; }}
    .result-count {{ font-size: 13px; font-weight: 700; color: var(--text-muted); }}

    main {{ padding: 22px 20px 54px; }}
    .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }}
    .card {{ display: flex; flex-direction: column; justify-content: space-between; gap: 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 17px; color: inherit; box-shadow: 0 4px 12px rgba(15,23,42,.05); transition: transform .15s, border-color .15s, box-shadow .15s; }}
    .card:hover {{ transform: translateY(-2px); border-color: var(--accent); box-shadow: 0 10px 24px rgba(37,99,235,.12); }}
    .card.portal-card {{ border: 2px solid var(--primary); background: linear-gradient(180deg, var(--primary-light), var(--surface)); }}
    .card-badges {{ display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }}
    .tag {{ display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 11.5px; font-weight: 800; letter-spacing: 0.01em; }}
    .tag-sinav {{ background: #dbeafe; color: #1d4ed8; }}
    .tag-oyun {{ background: #dcfce7; color: #15803d; }}
    .tag-etkinlik {{ background: #f3e8ff; color: #7e22ce; }}
    .tag-portal {{ background: #0f4c81; color: #ffffff; }}
    .tag-grade {{ background: var(--surface-soft); color: var(--text-muted); border: 1px solid var(--border); }}
    body.dark .tag-sinav {{ background: #1e3a8a; color: #93c5fd; }}
    body.dark .tag-oyun {{ background: #14532d; color: #86efac; }}
    body.dark .tag-etkinlik {{ background: #581c87; color: #e9d5ff; }}

    .card-title-link {{ display: block; font-size: 16px; font-weight: 700; color: var(--primary); line-height: 1.35; text-decoration: none; margin-bottom: 7px; }}
    .card-title-link:hover {{ text-decoration: underline; }}
    .card-meta {{ display: flex; justify-content: space-between; font-size: 12px; color: var(--text-muted); gap: 8px; word-break: break-all; }}
    .card-actions {{ display: flex; gap: 8px; padding-top: 10px; border-top: 1px solid var(--border); }}
    .btn-open, .btn-mebi {{ flex: 1; text-align: center; padding: 8px 10px; border-radius: 9px; font-size: 13px; font-weight: 700; text-decoration: none; transition: background .15s, border-color .15s; }}
    .btn-open {{ background: var(--surface-soft); color: var(--text); border: 1px solid var(--border); }}
    .btn-open:hover {{ border-color: var(--accent); }}
    .btn-mebi {{ background: var(--primary); color: #ffffff; border: 1px solid var(--primary); }}
    body.dark .btn-mebi {{ color: #082f49; }}
    .btn-mebi:hover {{ background: var(--primary-hover); }}
    .btn-mebi.full {{ flex: 1 1 100%; }}
    .empty {{ grid-column: 1 / -1; background: var(--surface); border: 1.5px dashed var(--border); border-radius: 14px; padding: 34px 20px; text-align: center; color: var(--text-muted); font-size: 15px; font-weight: 600; }}
  </style>
</head>
<body>
  <header>
    <div class="wrap head-row">
      <div>
        <h1>MEBİ Matematik — Etkileşimli Uygulamalar ve Sınavlar</h1>
        <p>Toplam {len(items)} içerik &nbsp;·&nbsp; Son güncelleme: {now}</p>
      </div>
      <button type="button" class="theme-btn" id="themeBtn" aria-label="Gece veya gündüz temasını değiştir">🌙 Gece Modu</button>
    </div>
  </header>

  <section class="toolbar" aria-label="Arama ve filtreleme">
    <div class="wrap">
      <div class="search-row">
        <div class="search-box">
          <span class="search-ico" aria-hidden="true">🔍</span>
          <input type="search" id="searchInput" placeholder="Kelime ile ara... (ör. 11.3.3, üstel, trigonometri, slayt, oyun, yay, türbin)" autocomplete="off" aria-label="Uygulama ve sınavlarda kelime ara" />
          <button type="button" class="clear-btn" id="clearSearchBtn" aria-label="Aramayı temizle">✕</button>
        </div>
        <select id="sortSelect" class="sort-select" aria-label="Sıralama seçimi">
          <option value="newest">Sırala: En Yeni</option>
          <option value="az">Sırala: A → Z</option>
          <option value="za">Sırala: Z → A</option>
        </select>
      </div>

      <div class="chips-row">
        <div class="chips" id="filterChips" role="group" aria-label="Kategori filtresi">
          <button type="button" class="chip active" data-filter="all">Tümü</button>
          <button type="button" class="chip" data-filter="sinav">Sınavlar</button>
          <button type="button" class="chip" data-filter="oyun">Oyunlar</button>
          <button type="button" class="chip" data-filter="etkinlik">Etkinlikler</button>
          <button type="button" class="chip" data-filter="grade:11">11. Sınıf</button>
          <button type="button" class="chip" data-filter="grade:10">10. Sınıf</button>
          <button type="button" class="chip" data-filter="slide">Slayt</button>
        </div>
        <div class="result-count" id="resultCount" role="status" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <main>
    <div class="wrap">
      <div class="grid" id="cardsGrid"></div>
    </div>
  </main>

  <script>
    (function () {{
      "use strict";
      const PORTAL_FOLDER = "{PORTAL_FOLDER}";
      const ITEMS = {items_json};

      const searchInput = document.getElementById("searchInput");
      const clearSearchBtn = document.getElementById("clearSearchBtn");
      const sortSelect = document.getElementById("sortSelect");
      const filterChips = document.getElementById("filterChips");
      const resultCount = document.getElementById("resultCount");
      const cardsGrid = document.getElementById("cardsGrid");
      const themeBtn = document.getElementById("themeBtn");

      let activeFilter = "all";
      let dark = false;

      // Turkish-friendly normalization so "ustel" matches "Üstel", "sinav" matches "Sınav"
      function normTR(str) {{
        return String(str || "")
          .toLocaleLowerCase("tr-TR")
          .replace(/ı/g, "i")
          .replace(/İ/g, "i")
          .replace(/ğ/g, "g")
          .replace(/ü/g, "u")
          .replace(/ş/g, "s")
          .replace(/ö/g, "o")
          .replace(/ç/g, "c")
          .replace(/â/g, "a");
      }}

      function escHtml(s) {{
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }}

      ITEMS.forEach((it) => {{
        it._haystack = normTR(it.title + " " + it.folder + " " + it.snippet + " " + it.cat + " " + (it.grade ? it.grade + ". sinif" : ""));
      }});

      const CAT_LABELS = {{
        portal: "MEBİ Portalı",
        sinav: "Sınav",
        oyun: "Oyun",
        etkinlik: "Etkinlik"
      }};

      function matchesFilter(it) {{
        if (activeFilter === "all") return true;
        if (activeFilter === "slide") return Boolean(it.slide);
        if (activeFilter.startsWith("grade:")) return it.grade === activeFilter.split(":")[1];
        return it.cat === activeFilter;
      }}

      function render() {{
        const q = normTR(searchInput.value.trim());
        const tokens = q ? q.split(/\\s+/).filter(Boolean) : [];
        clearSearchBtn.classList.toggle("show", searchInput.value.length > 0);

        let filtered = ITEMS.filter((it) => {{
          if (!matchesFilter(it)) return false;
          if (tokens.length === 0) return true;
          return tokens.every((t) => it._haystack.includes(t));
        }});

        const sortMode = sortSelect.value;
        filtered = filtered.slice().sort((a, b) => {{
          if (sortMode === "az") return a.title.localeCompare(b.title, "tr");
          if (sortMode === "za") return b.title.localeCompare(a.title, "tr");
          if (a.is_portal !== b.is_portal) return a.is_portal ? -1 : 1;
          return (b.ts - a.ts) || a.title.localeCompare(b.title, "tr");
        }});

        resultCount.textContent = `${{ITEMS.length}} içerikten ${{filtered.length}} sonuç gösteriliyor`;

        if (filtered.length === 0) {{
          cardsGrid.innerHTML = '<div class="empty">Aradığınız kritere uygun içerik bulunamadı. Farklı bir kelime deneyebilir veya filtreyi sıfırlayabilirsiniz.</div>';
          return;
        }}

        cardsGrid.innerHTML = filtered.map((it) => {{
          const directHref = "./" + encodeURIComponent(it.folder) + "/";
          const mebiHref = "./" + PORTAL_FOLDER + "/?sinav=" + encodeURIComponent(it.folder);
          const badges = [
            `<span class="tag tag-${{it.cat}}">${{CAT_LABELS[it.cat] || "Etkinlik"}}</span>`,
            it.grade ? `<span class="tag tag-grade">${{it.grade}}. Sınıf</span>` : "",
            it.slide ? `<span class="tag tag-grade">Slayt</span>` : ""
          ].filter(Boolean).join("");

          const actions = it.is_portal
            ? `<div class="card-actions"><a class="btn-mebi full" href="${{directHref}}">Sanal MEBİ Portalını Aç ➔</a></div>`
            : `<div class="card-actions"><a class="btn-open" href="${{directHref}}">Doğrudan Aç</a><a class="btn-mebi" href="${{mebiHref}}">MEBİ'de Test Et</a></div>`;

          return `
            <article class="card ${{it.is_portal ? "portal-card" : ""}}">
              <div>
                <div class="card-badges">${{badges}}</div>
                <a class="card-title-link" href="${{directHref}}">${{escHtml(it.title)}}</a>
                <div class="card-meta"><span>${{escHtml(it.folder)}}</span><span>${{escHtml(it.mtime)}}</span></div>
              </div>
              ${{actions}}
            </article>`;
        }}).join("");
      }}

      searchInput.addEventListener("input", render);
      sortSelect.addEventListener("change", render);
      clearSearchBtn.addEventListener("click", () => {{
        searchInput.value = "";
        searchInput.focus();
        render();
      }});

      filterChips.querySelectorAll(".chip").forEach((btn) => {{
        btn.addEventListener("click", () => {{
          filterChips.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          activeFilter = btn.dataset.filter;
          render();
        }});
      }});

      document.addEventListener("keydown", (e) => {{
        if (e.key === "/" && document.activeElement !== searchInput) {{
          e.preventDefault();
          searchInput.focus();
        }}
      }});

      themeBtn.addEventListener("click", () => {{
        dark = !dark;
        document.body.classList.toggle("dark", dark);
        themeBtn.textContent = dark ? "☀️ Gündüz Modu" : "🌙 Gece Modu";
      }});

      render();
    }})();
  </script>
</body>
</html>
"""

with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as f:
    f.write(page)
print(f"CATALOG_UPDATED: {len(items)} items (searchable catalog.json: {len(catalog_data)} entries)")
