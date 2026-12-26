#!/usr/bin/env python3
# Shifokor o'yini: asosiy ekranlarning rasmlari. O=1280x720 (yoki 390x844, 844x390), TIL=uz|ru|en, AYOL=1, FAQAT=bosh,zal,... ; natija: PAPKA (/tmp/sf_rasm)
import os, sys, time
from playwright.sync_api import sync_playwright
E = os.environ.get; W, H = (int(x) for x in E("O", "1280x720").split("x")); T = W < 700 or H < 500; P = E("PAPKA", "/tmp/sf_rasm"); ONLY = set(E("FAQAT", "").split(",")) - {""}; HERE = os.path.dirname(os.path.abspath(__file__)); os.makedirs(P, exist_ok=True); err = []
# nomi, kun, vaziyat, qaysi holatda to'xtash (JS sharti)
Q = "document.querySelector"; TALK = f"{Q}('.ik-talk [data-i]')"
SAHNA = [("bemor", 0, "infarkt", f"{Q}('.ik-tabs')"), ("bosim", 0, "infarkt", "SFG.T.bp&&SFG.T.bp.st==='fall'"), ("opka", 0, "infarkt", "SFG.T.lungs&&SFG.T.k>2"), ("ekg", 0, "infarkt", f"SFG.T.ecg&&{Q}('.ik-tool [data-a]')"), ("natija", 0, "infarkt", f"{Q}('.les')"), ("ona_bola", 0, "shamol", f"{Q}('.ik-tabs')"), ("hujjat", 1, "malumot", f"{Q}('.doc')"), ("insult", 1, "insult", f"{Q}('[data-i=\"q1\"][disabled]')"), ("homila", 2, "homila", f"{Q}('.ik-tabs')"), ("shok", 3, "shok", f"{Q}('.vit')"), ("vazn", 3, "vazn", f"{Q}('.ik-os.two')&&!{Q}('.ik-tabs')"), ("reanim", 4, "reanim", "SFG.T.cpr&&SFG.T.cpr.k>12"), ("gaz", 4, "isgazi", f"{Q}('[data-i=\"q2\"][disabled]')"), ("gul", 4, "rahmat", TALK)]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"])
    def ochish(kun):
        g = b.new_context(viewport={"width": W, "height": H}, has_touch=T, is_mobile=T).new_page(); g.on("pageerror", lambda e: (err.append(str(e)), print("XATO", str(e)[:600]))); g.on("console", lambda m: (err.append(m.text), print(m.type, m.text[:400])) if m.type in ("error", "warning") and "GPU stall" not in m.text and "404" not in m.text else None); g.goto(f"http://localhost:{E('PORT', '8777')}/sf.html?order&kun={kun}&lang={E('TIL', 'uz')}" + ("&touch" if T else "")); g.wait_for_selector(".md.start:not(.yuk)", timeout=120000); g.add_script_tag(path=os.path.join(HERE, "bot.js")); return g
    def rasm(g, n, snap=True):
        g.wait_for_timeout(350)
        c = g.evaluate("()=>{const r=SFG.snap();return `${r.calls} chizish, ${Math.round(r.triangles/1000)} ming uchburchak`}") if snap else ""
        g.screenshot(path=f"{P}/{n}.png"); print(n, g.evaluate("()=>{const e=[...document.querySelectorAll('.ik-top,.ik-talk,.ik-tool,.md,.ik-goal')].filter(x=>x.offsetParent&&x.scrollWidth>x.clientWidth+1).map(x=>x.className);return e.length?'KENGAYGAN: '+e:'ok'}"), c, flush=True)
    def bosh(g):
        if E("AYOL"): g.eval_on_selector('[data-v="gf"]', "e=>e.click()"); g.wait_for_timeout(300)
        g.eval_on_selector('[data-v="new"]', "e=>e.click()"); g.wait_for_selector('.md [data-v="go"]')
    if not ONLY or ONLY & {"bosh", "zal", "yordam"}:
        g = ochish(0); rasm(g, "bosh"); bosh(g); rasm(g, "kun"); g.eval_on_selector('[data-v="help"]', "e=>e.click()"); rasm(g, "yordam"); g.eval_on_selector('.md [data-v]', "e=>e.click()"); rasm(g, "zal"); g.context.close()
    g = None; last = None
    for n, kun, case, stop in SAHNA:
        if ONLY and n not in ONLY: continue
        if (kun, case) != last:
            if g: g.context.close()
            g = ochish(kun); bosh(g); g.eval_on_selector('.md [data-v="go"]', "e=>e.click()"); g.wait_for_timeout(200); g.evaluate("c=>{SFG.D.busy=0;SFG.D.nurse.put(-8.4,.8,0);if(SFG.me)SFG.me.p.on=false;SFG.S.infarkt=1;SFG.S.bp=0;window.R=SFG.run(c).catch(e=>console.error(e.stack))}", case); last = (kun, case)
        g.evaluate("()=>{SFG.turbo=3;BOT.start({yaxshi:1})}"); t = time.time()
        while time.time() - t < 90 and not g.evaluate("s=>!!eval(s)", stop): g.wait_for_timeout(40)
        g.evaluate("()=>{BOT.stop();SFG.turbo=1}"); g.wait_for_timeout(900); rasm(g, n)
    if g: g.context.close()
    print("xatolar", len(err)); b.close()
