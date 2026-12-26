# YPX: kunning o'rtasida chiqib ketib qaytish. 1-kunning birinchi chaqiruvi tugaydi (S.mid saqlanadi), sahifa qayta ochiladi,
# «Davom ettirish (1-kun)» bosiladi: kunning natijasi va soati o'sha-o'sha, keyingi chaqiruv 2-chaqiruv bo'ladi. python3 test/yp/yarim.py
import os, json
from playwright.sync_api import sync_playwright
PORT = os.environ.get("PORT", "8777"); ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS); g = b.new_page(viewport={"width": 1280, "height": 720}); er = []
    g.on("pageerror", lambda e: er.append(str(e)[:300])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else 0)
    def boot(btn):
        g.goto("http://localhost:" + PORT + "/yp.html?lang=uz&fast"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=200000); g.evaluate("YPG.mute=true")
        keys = g.eval_on_selector_all(".md.start [data-v]", "l=>l.map(e=>e.dataset.v+':'+e.innerText.trim())")
        if not g.query_selector(f"[data-v={btn}]"): return keys, False
        g.click(f"[data-v={btn}]")
        for _ in range(200):
            g.evaluate("YPG.sim(.1)")
            if g.query_selector("[data-v=go]"): break
        g.click("[data-v=go]")
        for _ in range(120):
            g.evaluate("YPG.sim(.3)")
            if not g.evaluate("YPG.busy"): break
        return keys, True
    boot("new")
    for _ in range(300):
        if g.evaluate("YPG.D.call"): break
        g.evaluate("YPG.sim(.5)")
    c1 = g.evaluate("YPG.D.call"); g.evaluate("YPG.D.stops = 2; YPG.D.helped = 1; YPG.finish()")  # the first call is over (the bot's driving is not tested here)
    mid = g.evaluate("JSON.parse(localStorage.getItem('kasb-ypx-v1')).mid"); print("1-chaqiruv:", c1, "| saqlandi:", mid and {"k": mid["D"]["k"], "to'xtatish": mid["D"]["stops"], "soat": round(mid["D"]["t"])})
    keys, has = boot("cont"); print("qayta ochilganda:", keys); ok = False
    if has:
        d = g.evaluate("({k: YPG.D.k, stops: YPG.D.stops, helped: YPG.D.helped, t: Math.round(YPG.D.t)})"); print("davom etganda:", d)
        for _ in range(300):
            if g.evaluate("YPG.D.call"): break
            g.evaluate("YPG.sim(.5)")
        c2 = g.evaluate("[YPG.D.k, YPG.D.call]"); print("keyingi chaqiruv:", c2)
        ok = d["k"] == mid["D"]["k"] == 0 and d["stops"] == 2 and d["helped"] == 1 and c2[0] == 1 and c2[1] != c1
    print("xatolar:", er[:10]); print("PASS" if has and ok and not er else "FAIL"); b.close()
