# Chegarachi sahnalarini bosib o'tadi va xatolarni yig'adi. dist/ da: python3 -m http.server 8777. Ishlatish: python3 test/ch/sahna.py cg_attest,ct_kinolog 11 nom [eni bo'yi har_nechta_qadamda_rasm]
# Rasmlar /tmp/cg/ ga yoziladi.
import sys, os
os.makedirs("/tmp/cg", exist_ok=True)
from playwright.sync_api import sync_playwright
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
scene, m, name = sys.argv[1], sys.argv[2], sys.argv[3]; W = int(sys.argv[4]) if len(sys.argv) > 4 else 1280; H = int(sys.argv[5]) if len(sys.argv) > 5 else 720; every = int(sys.argv[6]) if len(sys.argv) > 6 else 5
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS); er = []
    g = b.new_page(viewport={"width": W, "height": H}); g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); g.on("console", lambda x: er.append(x.text[:200]) if x.type == "error" and "404" not in x.text else 0)
    g.goto(f"http://localhost:8777/cscene.html#scene={scene}&m={m}&fast=1"); g.wait_for_function("window.READY", timeout=240000)
    steps = 0; n = 0
    for i in range(3000):
        g.wait_for_timeout(120)
        if g.evaluate("!!window.SCENE_DONE"): break
        el = None
        for sel in [".hk-ov:not([hidden]) .md [data-v]", ".cg-desk:not([hidden]) .cg-act button", ".hk-ch:not([hidden]) .op", ".hk-next:not([hidden])"]:
            loc = g.locator(sel)
            if loc.count(): el = loc; break
        if el is None: continue
        steps += 1
        if steps % every == 0: g.wait_for_timeout(1300); g.screenshot(path=f"/tmp/cg/{name}{n:02d}.png"); n += 1
        try: (el.first if el.count() == 1 else el.nth(steps % el.count())).click(force=True, timeout=60000)
        except Exception as e: er.append("CLICK " + str(e)[:120])
    print(name, "steps", steps, "shots", n, "done", g.evaluate("!!window.SCENE_DONE"), "errors", er[:8]); b.close()
