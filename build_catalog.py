import os, re, html
from datetime import datetime

ROOT = os.path.dirname(os.path.abspath(__file__))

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

cards = []
for folder, title, mtime in items:
    cards.append(f"""
      <a class="card" href="./{html.escape(folder)}/">
        <div class="card-title">{html.escape(title)}</div>
        <div class="card-meta"><span>{html.escape(folder)}</span><span>{mtime}</span></div>
      </a>""")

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
    .wrap {{ max-width: 980px; margin: 0 auto; }}
    h1 {{ margin: 0 0 6px; font-size: 26px; }}
    header p {{ margin: 0; color: #cbd5e1; font-size: 14px; }}
    main {{ padding: 24px 20px 48px; }}
    .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 16px; }}
    .card {{ display: flex; flex-direction: column; justify-content: space-between; gap: 12px; background: #fff; border: 1px solid #cbd5e1; border-radius: 14px; padding: 18px; text-decoration: none; color: inherit; box-shadow: 0 4px 12px rgba(15,23,42,.05); transition: transform .15s, border-color .15s, box-shadow .15s; }}
    .card:hover {{ transform: translateY(-3px); border-color: #2563eb; box-shadow: 0 10px 24px rgba(37,99,235,.14); }}
    .card-title {{ font-size: 17px; font-weight: 700; color: #1e3a8a; line-height: 1.35; }}
    .card-meta {{ display: flex; justify-content: space-between; font-size: 12px; color: #64748b; gap: 8px; }}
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
print(f"CATALOG_UPDATED: {len(items)} items")
