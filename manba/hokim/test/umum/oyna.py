#!/usr/bin/env python3
# O'yin tepasidagi har bir tugma bosiladi, ochilgan oyna rasmga olinadi va yopiladi. Yopilmay qolgan oyna, yo'q tugma va oynadan toshgan yozuv aytiladi.
# OYIN=hk,ch,yp,tk,oq,tv,sq,bk,kf,sd,sf (sahifalar dist/ da), O=1280x720|390x844|844x390, TIL=uz|ru|en, PAPKA=/tmp/oyna, PORT=8777
import os, re
from playwright.sync_api import sync_playwright
E = os.environ.get; W, H = (int(x) for x in E("O", "1280x720").split("x")); T = min(W, H) < 500; OUT = E("PAPKA", "/tmp/oyna"); L = E("TIL", "uz"); os.makedirs(OUT, exist_ok=True); fail = 0
B = {"hk": ["data", "hamyon", "budjet", "notes", "doc", "hist", "exit"], "ch": ["rules", "notes", "hist", "exit"], "yp": ["siren", "body", "cam", "mz", "help", "exit"], "tk": ["belt", "cam", "mz", "help", "exit"]}
SHOWN = """()=>[...document.querySelectorAll('.md,.hk-side.on,.hk-ov:not([hidden]),.hk-ov2:not([hidden]),.ik-ov:not([hidden]),.mz-box')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed'&&!e.hidden).map(e=>e.className+' :: '+e.innerText.replace(/\\s+/g,' ').slice(0,90))"""
OVER = """()=>{const bad=[];for(const e of document.querySelectorAll('.md *,.hk-ov2 *')){if(e.offsetParent===null)continue;const t=e.textContent.trim().slice(0,40),r=e.getBoundingClientRect();if(!e.children.length&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflowX==='visible')bad.push(t);else if(r.right>innerWidth+2&&r.width>4)bad.push('chetdan: '+t)}return bad.slice(0,6)}"""
SHUT = r"(?i)yopish|tushunarli|закрыть|понятно|close|got it|qolish|yo.q|oʻyinga|davom et|остаться|stay|нет|no$|bekor|отмена|cancel|далее|дальше|next|×|✕"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"])
    for n in E("OYIN", "hk,ch,yp,tk,oq,tv,sq,bk,kf,sd,sf").split(","):
        c = b.new_context(viewport={"width": W, "height": H}, has_touch=T, is_mobile=T); g = c.new_page(); er = []; g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); g.on("console", lambda m: er.append(m.text[:250]) if m.type in ("error", "warning") and "404" not in m.text and "GL Driver" not in m.text and "GPU stall" not in m.text else None)
        g.add_init_script(f"localStorage.setItem('bilga-lang','{L}')"); g.goto(f"http://localhost:{E('PORT', '8777')}/{n}.html" + ("" if n in ("hk", "ch") else f"?sifat=low&lang={L}")); g.wait_for_selector(".md.start:not(.yuk)", timeout=200000); g.screenshot(path=f"{OUT}/{n}_0bosh.png", timeout=120000); g.eval_on_selector('[data-v="new"]', "e=>e.click()"); g.wait_for_timeout(3500)
        for q in range(3):
            v = [x for x in g.query_selector_all(".md button.pri, .md .acts button") if x.is_visible()]
            if v: g.screenshot(path=f"{OUT}/{n}_1kirish{q}.png", timeout=120000); v[0].click(); g.wait_for_timeout(2500)
        g.screenshot(path=f"{OUT}/{n}_2oyin.png", timeout=120000); before = g.evaluate(SHOWN)
        for a in B.get(n, ["help", "exit"]):
            e = [x for x in g.query_selector_all(".mz-b" if a == "mz" else f'[data-a="{a}"],[data-b="{a}"]') if x.is_visible()]
            if not e: print(n, a, "tugma ko'rinmaydi"); continue
            e[0].click(); g.wait_for_timeout(1300); s = [x for x in g.evaluate(SHOWN) if x not in before]; g.screenshot(path=f"{OUT}/{n}_3{a}.png", timeout=120000); ov = g.evaluate(OVER); how = "-"
            if s:
                q = [x for x in g.query_selector_all(".hk-ov2:not([hidden]) button,.hk-side.on button,.md button,.mz-box button") if x.is_visible()]; t = [(x.inner_text() or "").strip() or x.get_attribute("aria-label") or "" for x in q]; k = [i for i, v in enumerate(t) if re.match(SHUT, v)]
                if q: how = t[(k or [-1])[0]][:24]; q[(k or [-1])[0]].evaluate("e=>e.click()")
                else: how = "o'sha tugma"; e[0].evaluate("e=>e.click()")
                g.wait_for_timeout(900)
            left = [x for x in g.evaluate(SHOWN) if x not in before]; fail += bool(left) + bool(ov); print(n, a, "|", (s or ["oyna yo'q"])[0][:100], "| yopildi:", how, "|", "QOLDI " + left[0][:80] if left else "ok", "| toshgan:", ov or "yo'q", flush=True)
            if g.query_selector("#exited"): print(n, "o'yindan chiqdi" if a == "exit" else "KUTILMAGANDA CHIQIB KETDI"); fail += a != "exit"; break
        print(n, "xato", er or "yo'q", flush=True); fail += bool(er); c.close()
    b.close()
print("PASS" if not fail else "FAIL")
