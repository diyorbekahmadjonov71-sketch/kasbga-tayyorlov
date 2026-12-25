#!/usr/bin/env python3
# shhafta.js dvigatelidagi kasb o'yini: boshlash oynasi, yo'riqnoma, kun boshi, yo'lak (klaviatura bilan yurish), kun hisoboti va hafta yakuni ekranlari. OYIN, O, TIL, AYOL, PAPKA — korinish.py dagidek.
import os, time
from playwright.sync_api import sync_playwright
E = os.environ.get; N = E("OYIN", "oq"); W, H = (int(x) for x in E("O", "1280x720").split("x")); T = W < 700 or H < 500; P = E("PAPKA", f"/tmp/{N}_ekran"); HERE = os.path.dirname(os.path.abspath(__file__)); os.makedirs(P, exist_ok=True); err = []
KENG = """()=>{const m=document.querySelector('.ik-ov:not([hidden]) .md');const e=[...document.querySelectorAll('.ik-top,.ik-talk,.ik-goal,.ik-act,.md,.md *')].filter(x=>x.offsetParent&&(x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).overflowX!=='visible'||x.getBoundingClientRect().right>innerWidth+1)).map(x=>x.className||x.tagName);return (e.length?'KENGAYGAN: '+e.slice(0,4)+' ':'')+(m?'oyna '+Math.round(m.getBoundingClientRect().height)+'/'+innerHeight+(m.scrollHeight>m.clientHeight+2?' aylanadi '+(m.scrollHeight-m.clientHeight):''):'')}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]); g = b.new_context(viewport={"width": W, "height": H}, has_touch=T, is_mobile=T).new_page()
    g.on("pageerror", lambda e: (err.append(str(e)), print("XATO", str(e)[:900]))); g.on("console", lambda m: (err.append(m.text), print(m.type, m.text[:900])) if m.type in ("error", "warning") and "GPU stall" not in m.text and "404" not in m.text else None)
    g.goto(f"http://localhost:{E('PORT', '8777')}/{N}.html?lang={E('TIL', 'uz')}" + ("&touch" if T else "")); g.wait_for_selector(".md.start:not(.yuk)", timeout=120000)
    for f in (os.path.join(HERE, "bot.js"), os.path.join(HERE, "..", N, "bot.js")): g.add_script_tag(path=f)
    def rasm(n, snap=True):
        g.wait_for_timeout(500)
        if snap: g.evaluate("()=>window[BOT_G].snap()")
        g.screenshot(path=f"{P}/{n}.jpg", type="jpeg", quality=88); print(n, g.evaluate(KENG), flush=True)
    click = lambda s: g.eval_on_selector(s, "e=>e.click()")
    rasm("1_bosh")
    if E("AYOL"): click('[data-v="gf"]'); rasm("1_bosh_ayol")
    click('[data-v="new"]'); g.wait_for_selector('.md [data-v="go"]'); rasm("2_kun"); click('.md [data-v="help"]'); rasm("3_yoriqnoma"); click('.md [data-v]'); g.wait_for_timeout(1500); rasm("4_yolak")
    # a real key is held: does he walk, does the camera follow?
    x0 = g.evaluate("()=>{const m=window[BOT_G].me;return [m.x,m.z]}"); g.keyboard.down("w"); g.wait_for_timeout(4200); g.keyboard.up("w"); x1 = g.evaluate("()=>{const m=window[BOT_G].me;return [m.x,m.z]}"); print("yurdi", [round(v, 2) for v in x0], "->", [round(v, 2) for v in x1]); rasm("5_yurish")
    g.evaluate("()=>{const G=window[BOT_G];G.S.ok=17;G.S.part=2;G.S.bad=1;G.S.hand=[7,8];BOT.start({tez:true})}"); t = time.time()
    while time.time() - t < 60 and g.evaluate("()=>window[BOT_G].mode==='walk'"): g.wait_for_timeout(60)
    g.evaluate("()=>BOT.stop()"); rasm("6_birinchi_ish")
    print("xatolar", len(err)); b.close()
