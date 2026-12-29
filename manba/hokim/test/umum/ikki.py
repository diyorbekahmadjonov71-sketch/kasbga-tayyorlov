#!/usr/bin/env python3
# Yig'ilgan saytda (docs/) hamma o'yin ikki martadan ochilib yopiladi, bitta sahifaning o'zida: xato, ochilish vaqti va xotira. Ikkinchi aylanada xotira
# birinchisidagidan sezilarli oshmasligi kerak (o'yindan chiqilganda undan hech narsa qolmaydi: src/yop.js).
# Tashriflar hisoblagichi (gc.zgo.at) sinovda bo'sh skript bilan almashtiriladi. Avval: cd docs && python3 -m http.server 8766. PORT=8766, IDS=hokim,sudya,... (bo'sh bo'lsa, hammasi). Rasm: /tmp/ikki.jpg
import os, time
from playwright.sync_api import sync_playwright
from PIL import Image
E = os.environ.get; IDS = E("IDS", "hokim,sudya,talim,oqituvchi,shifokor,chegarachi,soliq,bank,tadbirkor,taksi,ypx").split(","); F = []; bad = []; mem = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]); c = b.new_context(viewport={"width": 900, "height": 560}); c.add_init_script("localStorage.setItem('mnj-til', '1')"); c.route("**/gc.zgo.at/**", lambda r: r.fulfill(status=200, content_type="application/javascript", body="")); g = c.new_page(); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); g.on("console", lambda m: er.append(m.text[:200]) if m.type in ("error", "warning") and "404" not in m.text and "GPU stall" not in m.text and "GL Driver" not in m.text and "open-meteo" not in (m.location or {}).get("url", "") else None)  # Toshkent ob-havosi (shvaqt.js): sinov mashinasida internet yo'q, o'yin kunlik rejaga qaytadi
    g.goto(f"http://localhost:{E('PORT', '8766')}/oyinlar/index.html"); g.wait_for_timeout(1500); cdp = c.new_cdp_session(g)
    for r in (1, 2):
        for i in IDS:
            t = time.time(); g.evaluate("id=>{const b=document.createElement('button');b.dataset.a='pick';b.dataset.v=id;document.getElementById('app').appendChild(b);b.click();b.remove()}", i)
            while not g.evaluate("()=>!!document.querySelector('.md.start:not(.yuk)')"): g.wait_for_timeout(100)
            t = time.time() - t; g.evaluate("()=>{document.querySelector('[data-v=\"new\"]').click()}"); g.wait_for_timeout(2500)
            for q in range(2): g.evaluate("()=>{const e=document.querySelector('.md button.pri');if(e&&e.offsetParent)e.click()}"); g.wait_for_timeout(2200)
            if r == 2: f = f"/tmp/ikki_{i}.png"; g.screenshot(path=f, timeout=120000); F.append(f)
            g.evaluate("()=>{const e=[...document.querySelectorAll('[data-a=\"exit\"],[data-b=\"exit\"]')].filter(x=>x.offsetParent)[0];if(e)e.click()}"); g.wait_for_timeout(1200)
            cdp.send("HeapProfiler.collectGarbage"); m = cdp.send("Runtime.getHeapUsage"); m = m["usedSize"] / 1e6 + m.get("backingStorageSize", 0) / 1e6; home = g.evaluate("()=>!!document.querySelector('.mnj')"); mem[r] = m
            print(r, f"{i:11s} ochildi {t:.1f} s, xotira {m:.0f} MB, bosh sahifa {home}", er[-2:] or "", flush=True); bad += er + ([] if home else [i + ": bosh sahifaga qaytmadi"]); er.clear()
    b.close()
S = Image.new("RGB", (4 * 454, (len(F) + 3) // 4 * 284), "white")
for i, f in enumerate(F): S.paste(Image.open(f).convert("RGB").resize((450, 280), Image.LANCZOS), ((i % 4) * 454, (i // 4) * 284))
S.save("/tmp/ikki.jpg", quality=88); print(f"birinchi aylana oxirida {mem[1]:.0f} MB, ikkinchisida {mem[2]:.0f} MB"); print("PASS" if not bad and mem[2] < mem[1] + 25 else "FAIL")
