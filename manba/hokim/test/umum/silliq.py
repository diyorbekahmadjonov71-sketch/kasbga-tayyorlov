#!/usr/bin/env python3
# Birinchi ko'rinishda qotish yo'qligi: bot o'yinni o'ynaydi, silliq.js esa videokartadan o'yin ichida birinchi marta so'ralgan narsalarni yozadi. Yangi sahna, xona, oyna,
# ko'zgu yoki odam boshlash oynasi yoki parda ortida tayyorlanmagan bo'lsa (isit.js: warm va rehearse), u bitta kadrda ko'p «pipeline» bo'lib chiqadi: FAIL.
# OYIN=yp,tk,hk,ch,oq,tv,sq,bk,kf,sd,sf (bo'sh bo'lsa, hammasi), VAQT=120 (har o'yinga soniya), CHEGARA=4 (bitta kadrda ko'pi bilan), PORT=8777.
# Avval test/pages/*.html ni dist/ ga ko'chirib, dist/ da python3 -m http.server 8777 ni oching.
import os, re, time
from playwright.sync_api import sync_playwright
E = os.environ.get; T = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); JS = open(os.path.join(T, "umum", "silliq.js")).read(); LIM = int(E("CHEGARA", "4")); SEC = float(E("VAQT", "120")); fail = []
# shahar o'yinlarida botning har bir qadami kadrlar sikli orqali yuradi, kamera ham almashib turadi
SIM = """h=>{LAG.pause();const G=window[h];let c=0,m=0;G.sim=(s,i={})=>{const k=G.keys;Object.assign(k,i);LAG.tag=(G.S.day+1)+'-kun '+((G.D&&(G.D.call||(G.D.order&&G.D.order.kind+' '+G.D.order.st)||G.D.phase))||'');for(let n=Math.max(1,Math.round(s*30));n>0;n--){if(++c%240===0&&G.setCam)G.setCam(m=(m+1)%2);LAG.step(33.3)}for(const q in i)k[q]=false}}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"])
    for n in E("OYIN", "yp,tk,hk,ch,oq,tv,sq,bk,kf,sd,sf").split(","):
        g = b.new_page(viewport={"width": 1280, "height": 720}); er = []; g.on("pageerror", lambda e: er.append(str(e)[:300])); city = {"yp": "YPG", "tk": "TKG"}.get(n); g.add_init_script(f"window.LAG_CLOCK={'true' if city else 'false'};" + JS)
        g.goto(f"http://localhost:{E('PORT', '8777')}/{n}.html" + ("?lang=uz" if city else "#fast" if n in ("hk", "ch") else "?fast&lang=uz")); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=200000); g.evaluate("LAG.start()")
        if city:
            g.evaluate(SIM, city); s = open(os.path.join(T, n, "bot.js" if n == "tk" else "hafta.py")).read(); m = re.search(r'BOT=r"""(.*?)"""(%\([^\n]*\))?', s, re.S); bot = eval("m.group(1)" + (m.group(2) or ""), {"m": m, "MODE": "good", "PICS": False, "OUT": "/tmp", "E": E}) if m else s
            g.eval_on_selector("[data-v=new]", "e=>e.click()"); g.evaluate(bot); done = "()=>!!BOT.end"
        elif n in ("hk", "ch"): g.evaluate("BOSAR()"); g.eval_on_selector("[data-v=new]", "e=>e.click()"); done = "()=>{BT.tick();return !!document.querySelector('#exited')}"
        else:
            for f in ([] if n == "sf" else ["umum"]) + [n]: g.add_script_tag(path=os.path.join(T, f, "bot.js"))
            g.eval_on_selector("[data-v=new]", "e=>e.click()"); g.evaluate("sf=>{if(sf)return BOT.start({yaxshi:1});const G=window[BOT_G];setInterval(()=>{LAG.tag=(G.S.day+1)+'-kun '+((G.D&&G.D.id)||'')},60);BOT.start({yaxshi:1,tez:true,stop:m=>/★|☆/.test(m.textContent)})}", n == "sf"); done = "()=>!!window.NATIJA||!BOT.on"
        t = time.time()
        while time.time() - t < SEC and not g.evaluate(done): g.wait_for_timeout(160)
        r = g.evaluate("()=>{LAG.pause();return LAG.report()}"); bad = r["max"] > LIM or er; print(f"{n}: {r['frames']} kadr, boshida {r['base']}, parda ortida {r['prep']}, o'yin ichida {r['late']} (bitta kadrda ko'pi {r['max']}), kech dasturlar {r['prog']}, 30 ms dan uzun ishlar {r['slow']}", "FAIL" if bad else "yaxshi", er[:3] or "", flush=True)
        for x in r["top"]:
            if x[0] > 1 or E("BATAFSIL"): print("    ", *x)
        fail += [n] if bad else []; g.close()
    b.close()
print("PASS" if not fail else "FAIL " + ",".join(fail))
