#!/usr/bin/env python3
# Saqlangan haftani davom ettirish: bot 1-kunni o'ynaydi, sahifa qayta ochiladi, «Davom ettirish» bosiladi va o'sha joydan 2-kun o'ynaladi.
# OYIN=oq|tv|sq|bk|kf|sd|sf, TIL=uz|ru|en, O=480x270, PORT=8777, AYOL=1. Rasm: /tmp/davom_<OYIN>.png
import os, time, json
from playwright.sync_api import sync_playwright
E = os.environ.get; N = E("OYIN", "oq"); L = E("TIL", "uz"); W, H = (int(x) for x in E("O", "480x270").split("x")); T = W < 700 and H > W; HERE = os.path.dirname(os.path.abspath(__file__)); err = []
def boot(g, q=""):
    g.goto(f"http://localhost:{E('PORT', '8777')}/{N}.html?fast&lang={L}{q}"); g.wait_for_selector(".md.start:not(.yuk)", timeout=120000)
    for f in ((os.path.join(HERE, "bot.js"),) if N != "sf" else ()) + (os.path.join(HERE, "..", N, "bot.js"),): g.add_script_tag(path=f)
def play(g, until, sec=300):
    g.evaluate("()=>{const G=window[window.BOT_G||'SFG'];G.turbo=6;G.mute=true;BOT.start({yaxshi:1,tez:true,stop:m=>/★|☆/.test(m.textContent)})}"); t = time.time()
    while time.time() - t < sec:
        r = g.evaluate("()=>{const G=window[window.BOT_G||'SFG'];BOT.log.splice(0);return {on:BOT.on,day:G.S.day}}")
        if r["day"] >= until or not r["on"]: return r["day"]
        g.wait_for_timeout(150)
    return -1
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]); c = b.new_context(viewport={"width": W, "height": H}, has_touch=T, is_mobile=T); g = c.new_page()
    g.on("pageerror", lambda e: err.append(str(e)[:400])); g.on("console", lambda m: err.append(m.text[:400]) if m.type in ("error", "warning") and "GPU stall" not in m.text and "404" not in m.text else None)
    boot(g); bosh = g.eval_on_selector_all('.md.start [data-v]', "l=>l.map(e=>e.dataset.v+':'+e.innerText.trim())")
    if E("AYOL"): g.eval_on_selector('[data-v="gf"]', "e=>e.click()"); g.wait_for_timeout(200)
    g.eval_on_selector('[data-v="new"]', "e=>e.click()"); d1 = play(g, 1); m1 = g.evaluate("()=>{const G=window[window.BOT_G||'SFG'],S=G.S;return JSON.stringify({day:S.day,m:S.m,ok:S.ok,days:(S.days||[]).length,ayol:S.ayol,fam:S.fam})}")
    g.wait_for_timeout(400); g.reload(); boot(g); keyin = g.eval_on_selector_all('.md.start [data-v]', "l=>l.map(e=>e.dataset.v+':'+e.innerText.trim())"); g.screenshot(path=f"/tmp/davom_{N}.png")
    has = g.query_selector('[data-v="cont"]'); print(N, "birinchi ochilish:", bosh, "| qayta ochilish:", keyin)
    if has: g.eval_on_selector('[data-v="cont"]', "e=>e.click()"); g.wait_for_timeout(1500); m2 = g.evaluate("()=>{const G=window[window.BOT_G||'SFG'],S=G.S;return JSON.stringify({day:S.day,m:S.m,ok:S.ok,days:(S.days||[]).length,ayol:S.ayol,fam:S.fam})}"); d2 = play(g, 2); print("saqlangan", m1); print("davom    ", m2, "| 2-kun tugadi:", d2 == 2)
    print("xatolar", err or "yo'q"); print("PASS" if has and not err and d1 == 1 and json.loads(m1)["m"] == json.loads(m2)["m"] and d2 == 2 else "FAIL"); b.close()
