#!/usr/bin/env python3
# Kunning o'rtasida chiqib ketib, qaytib kirish: bot kunning bir nechta vaziyatini o'ynaydi (S.mid saqlanadi), sahifa qayta ochiladi,
# «Davom ettirish (1-kun)» bosiladi va o'yin keyingi vaziyatdan davom etadi, kun oxirigacha o'ynaladi: natija avvalgisi bilan qo'shiladi.
# OYIN=oq|tv|sq|bk|kf|sd|sf, NECHTA=2 (nechta vaziyatdan keyin chiqiladi), TIL=uz, O=480x270, PORT=8777. Avval test/pages/<OYIN>.html ni dist/ ga ko'chiring.
import os, time, json
from playwright.sync_api import sync_playwright
E = os.environ.get; N = E("OYIN", "oq"); L = E("TIL", "uz"); K = int(E("NECHTA", "2")); W, H = (int(x) for x in E("O", "480x270").split("x")); HERE = os.path.dirname(os.path.abspath(__file__)); err = []
G_ = "window[window.BOT_G||'SFG']"
def boot(g):
    g.goto(f"http://localhost:{E('PORT', '8777')}/{N}.html?fast&lang={L}"); g.wait_for_selector(".md.start:not(.yuk)", timeout=120000)
    for f in ((os.path.join(HERE, "bot.js"),) if N != "sf" else ()) + (os.path.join(HERE, "..", N, "bot.js"),): g.add_script_tag(path=f)
def play(g, done, sec=400):
    g.evaluate("()=>{const G=" + G_ + ";G.turbo=6;G.mute=true;BOT.start({yaxshi:1,tez:true,stop:m=>/★|☆/.test(m.textContent)})}"); t = time.time()
    while time.time() - t < sec:
        r = g.evaluate("()=>{const G=" + G_ + ";BOT.log.splice(0);return {on:BOT.on,day:G.S.day,mid:G.S.mid||null}}")
        if done(r) or not r["on"]: return r
        g.wait_for_timeout(150)
    return None
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"])
    c = b.new_context(viewport={"width": W, "height": H}); g = c.new_page()
    g.on("pageerror", lambda e: err.append(str(e)[:400])); g.on("console", lambda m: err.append(m.text[:400]) if m.type in ("error", "warning") and "GPU stall" not in m.text and "404" not in m.text else None)
    boot(g); g.eval_on_selector('[data-v="new"]', "e=>e.click()")
    r1 = play(g, lambda r: r["mid"] and r["mid"]["k"] >= K)
    m1 = g.evaluate("()=>{const S=" + G_ + ".S;return JSON.stringify({m:S.m,mid:S.mid})}"); mid = json.loads(m1)["mid"]
    g.evaluate("()=>BOT.stop()"); g.wait_for_timeout(300); g.reload(); boot(g)
    keyin = g.eval_on_selector_all('.md.start [data-v]', "l=>l.map(e=>e.dataset.v+':'+e.innerText.trim())"); has = g.query_selector('[data-v="cont"]')
    print(N, "chiqishdan oldin:", mid and {"k": mid["k"], "ok": mid["D"]["ok"], "soat": mid["D"]["t"]}, "| qayta ochilganda:", keyin)
    ok = False
    if has:
        g.eval_on_selector('[data-v="cont"]', "e=>e.click()"); g.wait_for_timeout(1500)
        r2 = play(g, lambda r: r["day"] >= 1)
        kun = g.evaluate("()=>{const S=" + G_ + ".S;return JSON.stringify({day:S.day,res:(S.days||[])[0]||null,mid:S.mid||null})}"); kun = json.loads(kun)
        print("kun oxiri:", kun)
        tot = lambda d: d.get("ok", 0) + d.get("part", 0) + d.get("bad", 0); ok = kun["day"] == 1 and kun["res"] and tot(kun["res"]) >= tot(mid["D"]) and not kun["mid"]
    print("xatolar", err or "yo'q"); print("PASS" if has and ok and not err and mid and mid["k"] >= K else "FAIL"); b.close()
