# YPX: haqiqiy klaviatura va telefon tugmalari bilan haydash, sirena, bodikamera, kamera. dist/ da server 8777, keyin: python3 test/yp/tugma.py [papka]
import sys
from playwright.sync_api import sync_playwright
PORT = __import__("os").environ.get("PORT", "8777")
out = sys.argv[1] if len(sys.argv) > 1 else "/tmp"
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS); ok = True
    for name, o in (("kompyuter", dict(viewport=dict(width=1280, height=720))), ("telefon", dict(viewport=dict(width=390, height=844), has_touch=True, is_mobile=True, device_scale_factor=1)), ("telefon-yotiq", dict(viewport=dict(width=844, height=390), has_touch=True, is_mobile=True, device_scale_factor=1))):
        g = b.new_context(**o).new_page(); er = []; T = name != "kompyuter"
        g.on("pageerror", lambda e: er.append(str(e)[:300])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else 0)
        g.goto("http://localhost:" + PORT + "/yp.html?lang=uz" + ("&touch&sifat=low" if T else "")); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=200000); g.evaluate("YPG.mute=true"); (g.tap if T else g.click)("[data-v=new]")
        for _ in range(200):
            g.evaluate("YPG.sim(.1)"); g.wait_for_timeout(20)
            if g.query_selector("[data-v=go]"): break
        (g.tap if T else g.click)("[data-v=go]")
        for _ in range(80):
            g.evaluate("YPG.sim(.3)"); g.wait_for_timeout(30)
            if not g.evaluate("YPG.busy"): break
        i = lambda: g.evaluate("(()=>{const c=YPG.car;return [c.x,c.z,c.u,c.h].map(v=>+v.toFixed(2))})()"); S = lambda t: g.evaluate(f"YPG.sim({t})"); on = lambda q: g.evaluate("q=>document.querySelector(q).getAttribute('aria-pressed')||document.querySelector(q).className", q); r = {}
        # joy: keng va bo'sh yo'l
        g.evaluate("(()=>{const G=YPG;G.traffic.cars.slice().forEach(c=>G.traffic.remove(c));G.traffic.max=0;const n=G.M.near(1690,700,200,e=>!e.inner&&!e.prof&&e.cls===0&&e.len>160&&e.w>9),e=n.e,L=G.net.lane(e,1,0),q=G.net.lanePos(L,20);G.car.set(q.x,q.z,Math.atan2(q.dx,q.dz));G.chase.first=true})()"); S(.5); r["boshi"] = i()
        if not T:
            g.keyboard.down("w"); S(4); r["gaz"] = i(); g.keyboard.down("a"); S(.5); g.keyboard.up("a"); r["chapga"] = i(); g.keyboard.down("ArrowRight"); S(.8); g.keyboard.up("ArrowRight"); r["o'ngga"] = i(); g.keyboard.up("w"); g.keyboard.down("Space"); S(3); g.keyboard.up("Space"); r["qo'l tormozi"] = i()
            s0 = g.evaluate("YPG.siren"); g.keyboard.press("l"); g.wait_for_timeout(120); s1 = g.evaluate("YPG.siren"); g.keyboard.press("l"); b0 = g.evaluate("YPG.S.body"); g.keyboard.press("k"); g.wait_for_timeout(120); b1 = g.evaluate("YPG.S.body")
            g.keyboard.press("c"); S(.3); g.evaluate("YPG.shotNow()"); g.wait_for_timeout(300); g.screenshot(path=f"{out}/tugma-kabina.png"); cab = g.evaluate("YPG.look!==undefined&&document.querySelector('.yp').className"); g.keyboard.press("c"); S(.3); print("  sirena", s0, "->", s1, " bodikamera", b0, "->", b1, " kabina:", cab); ok &= s0 != s1 and b0 != b1
        else:
            q = lambda k: g.locator(f".tk-touch [data-k={k}]").first; dn = lambda k, n: q(k).dispatch_event("pointerdown", {"pointerId": n}); up = lambda k, n: q(k).dispatch_event("pointerup", {"pointerId": n})
            dn("gas", 1); S(4); r["gaz"] = i(); dn("left", 2); S(.5); up("left", 2); r["chapga"] = i(); dn("right", 2); S(.8); up("right", 2); r["o'ngga"] = i(); up("gas", 1); dn("brake", 3); S(2.2); up("brake", 3); r["qo'l tormozi"] = i()
            s0 = g.evaluate("YPG.siren"); g.tap("[data-a=siren]"); g.wait_for_timeout(150); s1 = g.evaluate("YPG.siren"); g.tap("[data-a=siren]"); b0 = g.evaluate("YPG.S.body"); g.tap("[data-a=body]"); g.wait_for_timeout(150); b1 = g.evaluate("YPG.S.body"); print("  sirena", s0, "->", s1, " bodikamera", b0, "->", b1); ok &= s0 != s1 and b0 != b1
        dh = lambda a, c: (r[c][3] - r[a][3] + 3.14159) % 6.28318 - 3.14159; good = r["gaz"][2] > 6 and dh("gaz", "chapga") > .01 and dh("chapga", "o'ngga") < -.02 and abs(r["qo'l tormozi"][2]) < r["o'ngga"][2] * .6 and not er; ok &= good
        print(name, r, "\n  xato", er, "->", "yaxshi" if good else "XATO"); g.evaluate("YPG.shotNow()"); g.wait_for_timeout(200); g.screenshot(path=f"{out}/tugma-{name}.png"); g.close()
    print("PASS" if ok else "FAIL"); b.close()
