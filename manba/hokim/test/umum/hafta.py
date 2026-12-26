#!/usr/bin/env python3
# shhafta.js dvigatelidagi kasb o'yini: bot butun haftani boshidan oxirigacha o'ynaydi. Avval test/pages/<OYIN>.html ni dist/ ga ko'chirib, dist/ da http.server 8777 ni oching.
# OYIN=oq, YAXSHI=1 (hammasi to'g'ri) | 0.6 (aralash) | 0 (hammasi xato), TIL=uz|ru|en, AYOL=1, KUN=0..4 (qaysi kundan), O=480x270 (ekran), SIFAT=low|mid|high, BATAFSIL=1
import os, time, json
from playwright.sync_api import sync_playwright
E = os.environ.get; N = E("OYIN", "oq"); Y, L, K = float(E("YAXSHI", "1")), E("TIL", "uz"), E("KUN", "0"); W, H = (int(x) for x in E("O", "480x270").split("x")); T = W < 700 and H > W; HERE = os.path.dirname(os.path.abspath(__file__)); err = []; ok = True
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]); g = b.new_context(viewport={"width": W, "height": H}, has_touch=T).new_page()
    g.on("pageerror", lambda e: (err.append(str(e)), print("XATO", str(e)[:900]))); g.on("console", lambda m: (err.append(m.text), print(m.type, m.text[:900])) if m.type in ("error", "warning") and "GPU stall" not in m.text and "404" not in m.text else None)
    g.goto(f"http://localhost:{E('PORT', '8777')}/{N}.html?fast&lang={L}&kun={K}" + (f"&sifat={E('SIFAT')}" if E("SIFAT") else "")); g.wait_for_selector(".md.start:not(.yuk)", timeout=120000)
    for f in (os.path.join(HERE, "bot.js"), os.path.join(HERE, "..", N, "bot.js")): g.add_script_tag(path=f)
    if E("AYOL"): g.eval_on_selector('[data-v="gf"]', "e=>e.click()"); g.wait_for_selector('[data-v="gf"][aria-pressed="true"]')
    g.eval_on_selector('[data-v="new"]', "e=>e.click()"); g.evaluate("y=>{const G=window[BOT_G];G.turbo=6;G.mute=true;BOT.start({yaxshi:y,tez:true,stop:m=>/★|☆/.test(m.textContent)})}", Y); t = time.time(); n = 0; last = t; day = -1
    while time.time() - t < float(E("VAQT", "900")):
        r = g.evaluate("()=>{const G=window[BOT_G],l=BOT.log.splice(0);return {l,on:BOT.on,day:G.S.day,m:G.S.m,mode:G.mode}}")
        if r["day"] != day: day = r["day"]; print(f"--- kun {day+1}  {time.time()-t:.0f} s  {json.dumps({k: round(v) for k, v in r['m'].items()})}", flush=True)
        for s in r["l"]:
            n += 1; last = time.time()
            if E("BATAFSIL"): print(s[0], s[1], s[2][:110])
        if not r["on"]: break
        if time.time() - last > 60: print("TO'XTAB QOLDI", g.evaluate("()=>{const G=window[BOT_G];return [G.D.id,G.mode,document.querySelector('.ik-talk').innerText.slice(0,200),document.querySelector('.ik-tool').innerText.slice(0,200),G.me&&[G.me.x,G.me.z],G.spots.map(s=>[s.x,s.z,s.r]),G.U.modalOpen]}")); g.evaluate("()=>{window[BOT_G].mute=false}"); g.wait_for_timeout(1500); g.screenshot(path=f"/tmp/{N}_qotdi.png"); ok = False; break
        g.wait_for_timeout(250)
    g.evaluate("()=>{window[BOT_G].turbo=1;window[BOT_G].mute=false}"); g.wait_for_timeout(1500)  # yakun oynasi ortidagi manzara ham xatosiz chizilishi kerak
    txt = g.evaluate("()=>{const m=document.querySelector('.ik-ov:not([hidden]) .md');return m?m.innerText:''}"); print(txt[:700]); print("natija", g.evaluate("()=>JSON.stringify(window.NATIJA)"), "holatlar", n, f"{time.time()-t:.0f} s", g.evaluate("()=>{const S=window[BOT_G].S;return JSON.stringify({ok:S.ok,part:S.part,bad:S.bad,hand:S.hand,fam:S.fam,pora:S.pora})}")); print("PASS" if ok and not err and g.evaluate("()=>!!window.NATIJA") else "FAIL"); b.close()
