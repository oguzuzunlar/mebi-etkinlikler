import os, re, html, json
from urllib.parse import quote
from datetime import datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
PORTAL_FOLDER = "MAT.11.3.3_Sanal_MEBI_Sinav_Portali"

def get_title(index_path, fallback):
    try:
        txt = open(index_path, encoding="utf-8", errors="ignore").read(4096)
        m = re.search(r"<title>(.*?)</title>", txt, re.I | re.S)
        if m:
            t = re.sub(r"\s+", " ", m.group(1)).strip()
            if t:
                return t
    except Exception:
        pass
    return fallback.replace("_", " ").replace("-", " ")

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
        items.append((name, get_title(idx, name), mtime))

# Write catalog.json for the Virtual MEBI Portal single-exam selector
catalog_data = [
    {"folder": folder, "title": title, "mtime": mtime}
    for folder, title, mtime in items
    if folder != PORTAL_FOLDER
]
with open(os.path.join(ROOT, "catalog.json"), "w", encoding="utf-8") as cf:
    json.dump(catalog_data, cf, ensure_ascii=False, indent=2)

cards = []
for folder, title, mtime in items:
    direct_href = f"./{quote(folder)}/"
    if folder == PORTAL_FOLDER:
        actions_html = f'<div class="card-actions"><a class="btn-mebi full" href="{direct_href}">Sanal MEBİ Portalını Aç ➔</a></div>'
    else:
        mebi_href = f"./{PORTAL_FOLDER}/?sinav={quote(folder)}"
        actions_html = (
            f'<div class="card-actions">'
            f'<a class="btn-open" href="{direct_href}">Doğrudan Aç</a>'
            f'<a class="btn-mebi" href="{mebi_href}">MEBİ\'de Test Et</a>'
            f'</div>'
        )
    cards.append(f"""
      <article class="card">
        <div>
          <a class="card-title-link" href="{direct_href}">{html.escape(title)}</a>
          <div class="card-meta"><span>{html.escape(folder)}</span><span>{mtime}</span></div>
        </div>
        {actions_html}
      </article>""")

now = datetime.fromtimestamp(latest_ts).strftime("%d.%m.%Y %H:%M") if latest_ts else "—"
page = f"""<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>MEBİ Matematik — Etkileşimli Uygulamalar ve Sınavlar</title>
  <style>
    * {{ box-sizing: border-box; }}
    body {{ margin: 0; font-family: "Segoe UI", system-ui, sans-serif; background: #f1f5f9; color: #0f172a; }}
    header {{ background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; padding: 28px 20px; }}
    .wrap {{ max-width: 1020px; margin: 0 auto; }}
    h1 {{ margin: 0 0 6px; font-size: 26px; }}
    header p {{ margin: 0; color: #cbd5e1; font-size: 14px; }}
    main {{ padding: 24px 20px 48px; }}
    .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; }}
    .card {{ display: flex; flex-direction: column; justify-content: space-between; gap: 14px; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 18px; color: inherit; box-shadow: 0 4px 12px rgba(15,23,42,.05); transition: transform .15s, border-color .15s, box-shadow .15s; }}
    .card:hover {{ transform: translateY(-2px); border-color: #2563eb; box-shadow: 0 10px 24px rgba(37,99,235,.12); }}
    .card-title-link {{ display: block; font-size: 16.5px; font-weight: 700; color: #1e3a8a; line-height: 1.35; text-decoration: none; margin-bottom: 8px; }}
    .card-title-link:hover {{ text-decoration: underline; }}
    .card-meta {{ display: flex; justify-content: space-between; font-size: 12px; color: #64748b; gap: 8px; word-break: break-all; }}
    .card-actions {{ display: flex; gap: 8px; padding-top: 10px; border-top: 1px solid #e2e8f0; }}
    .btn-open, .btn-mebi {{ flex: 1; text-align: center; padding: 8px 10px; border-radius: 9px; font-size: 13px; font-weight: 700; text-decoration: none; transition: background .15s, border-color .15s; }}
    .btn-open {{ background: #f8fafc; color: #0f172a; border: 1px solid #cbd5e1; }}
    .btn-open:hover {{ background: #e2e8f0; }}
    .btn-mebi {{ background: #0f4c81; color: #ffffff; border: 1px solid #0f4c81; }}
    .btn-mebi:hover {{ background: #0a365c; }}
    .btn-mebi.full {{ flex: 1 1 100%; }}
    .empty {{ background: #fff; border: 1px dashed #94a3b8; border-radius: 12px; padding: 24px; text-align: center; color: #475569; }}
  </style>
</head>
<body>
  <header><div class="wrap">
    <h1>MEBİ Matematik — Etkileşimli Uygulamalar</h1>
    <p>Toplam {len(items)} içerik &nbsp;·&nbsp; Son güncelleme: {now}</p>
  </div></header>
  <main><div class="wrap">
    <div class="grid">{''.join(cards) if cards else '<div class="empty">Henüz içerik eklenmedi.</div>'}</div>
  </div></main>
</body>
</html>
"""

with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as f:
    f.write(page)
print(f"CATALOG_UPDATED: {len(items)} items (catalog.json: {len(catalog_data)} entries)")
