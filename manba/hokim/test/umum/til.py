# Uch tilli hikoyali o'yinlar (chegarachi, hokim): sahnalarni tanlangan tilda bosib o'tadi, ekranda o'zbekcha qolib ketgan so'zni, tarjimasi yo'q matnni va xatolarni yig'adi.
# Yig'ilgan o'yin turgan papkada `python3 -m http.server 8777` (test/pages/*.html ham o'sha yerda). Ishlatish: python3 test/umum/til.py ch ru cg_attest,ct_kinolog 11 nom [eni bo'yi har_nechta_qadamda_rasm]
# OYIN: ch (cscene.html) yoki hk (scene.html). AYOL=1 ayol qahramon. Rasmlar /tmp/til-rasm/ ga yoziladi.
import sys, os, re, json
os.makedirs("/tmp/til-rasm", exist_ok=True)
from playwright.sync_api import sync_playwright
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
game, lang, scene, m, name = sys.argv[1:6]; W = int(sys.argv[6]) if len(sys.argv) > 6 else 1280; H = int(sys.argv[7]) if len(sys.argv) > 7 else 720; every = int(sys.argv[8]) if len(sys.argv) > 8 else 0
PAGE, G = {"ch": ("cscene.html", "CG"), "hk": ("scene.html", "HK")}[game]; PORT = os.environ.get("PORT", "8777"); AYOL = os.environ.get("AYOL", "0")
OK = re.compile(r"^(E-notarius|MRZ|notarius|E-Gate|Gate|Kun|uz|gov|president|advice|Spot|Daryo|Good|evening|Business|trip|Please|quickly|EPS|IMRS|CAM|PASSPORT|km|kWh)$", re.I)
UZW = re.compile(r"[ʻʼ]|\b(va|bilan|uchun|emas|kerak|bo'ladi|yo'q|nima|qanday|hokim|mahalla raisi|so'm|yil|oy|bugun|siz|men|bu|shu|lekin|ham)\b", re.I)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS); er = []; left = {}
    g = b.new_page(viewport={"width": W, "height": H}, has_touch=W < 900); g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); g.on("console", lambda x: er.append(x.text[:200]) if x.type == "error" and "404" not in x.text else 0)
    g.add_init_script(f"try{{localStorage.setItem('bilga-lang','{lang}')}}catch(e){{}}")
    g.goto(f"http://localhost:{PORT}/{PAGE}#scene={scene}&m={m}&fast=1&ayol={AYOL}"); g.wait_for_function("window.READY", timeout=300000)
    steps = n = 0
    def look():
        t = g.evaluate("""() => { const r = document.querySelector('.hk'); if (!r) return ''; const o = []; const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); let x; while ((x = w.nextNode())) { const p = x.parentElement; if (p.closest('style,script,.mrz')) continue; if (p.closest('[hidden]')) continue; const s = x.data.trim(); if (s) o.push(s); } return o.join('\\n'); }""")
        for ln in t.split("\n"):
            if lang == "ru":
                for q in re.findall(r"[A-Za-zʻʼ'‘’-]{3,}", ln):
                    if not OK.match(q) and not re.fullmatch(r"[A-Z][A-Z'ʻʼ-]+", q): left.setdefault(q, ln[:110])
            elif UZW.search(ln): left.setdefault(ln[:60], ln[:110])
    for i in range(6000):
        g.wait_for_timeout(60)
        if g.evaluate("!!window.SCENE_DONE"): break
        el = None
        for sel in [".hk-ov:not([hidden]) .md [data-v]", ".cg-desk:not([hidden]) .cg-act button", ".hk-ch:not([hidden]) .op", ".hk-next:not([hidden])"]:
            loc = g.locator(sel)
            if loc.count(): el = loc; break
        if el is None: continue
        steps += 1; look()
        if game == "ch" and g.locator(".cg-desk:not([hidden]) .cg-tools button:not(:disabled)").count() > 1:
            for k in ["maqsad", "qayerda", "qachon", "db"]:
                try: g.locator(f'.cg-tools [data-c="{k}"]:not(:disabled)').click(force=True, timeout=1500); g.wait_for_timeout(60)
                except Exception: pass
            look()
        if every and steps % every == 0: g.wait_for_timeout(900); g.screenshot(path=f"/tmp/til-rasm/{name}{n:02d}.png"); n += 1
        try: (el.first if el.count() == 1 else el.nth(steps % el.count())).click(force=True, timeout=60000)
        except Exception as e: er.append("CLICK " + str(e)[:120])
    miss = g.evaluate(f"window.{G} && window.{G}.TL ? [...window.{G}.TL.miss] : []")
    print(name, lang, "qadam", steps, "rasm", n, "tugadi", g.evaluate("!!window.SCENE_DONE"), "xato", er[:6]); print("  tarjimasi yo'q:", json.dumps(miss, ensure_ascii=False)[:1500]); print("  qolib ketgan:", json.dumps(left, ensure_ascii=False)[:2500]); b.close()
