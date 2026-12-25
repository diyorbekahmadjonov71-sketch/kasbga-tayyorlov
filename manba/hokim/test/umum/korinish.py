#!/usr/bin/env python3
# shhafta.js dvigatelidagi kasb o'yinlari: har bir vaziyatni bot o'ynaydi va har yangi holatda rasm oladi, oxirida hammasini bitta varaqqa yig'adi.
# OYIN=oq (test/<OYIN>/bot.js va dist/<OYIN>.html), VAZIYAT=dars1,sardor (bo'sh bo'lsa hammasi), UY=1 (kechqurunlar ham), O=1280x720 | 390x844 | 844x390, TIL=uz|ru|en, AYOL=1, YAXSHI=1, SIFAT=high|mid|low, PAPKA=/tmp/oq_rasm
import os, sys, time, math
from playwright.sync_api import sync_playwright
from PIL import Image
E = os.environ.get; N = E("OYIN", "oq"); W, H = (int(x) for x in E("O", "1280x720").split("x")); T = W < 700 or H < 500; P = E("PAPKA", f"/tmp/{N}_rasm"); HERE = os.path.dirname(os.path.abspath(__file__)); os.makedirs(P, exist_ok=True); err = []
SIM = """()=>{window.SIM=async(s)=>{const G=window[BOT_G];G.mute=true;G.turbo=30;const t=G.simT+s,t0=performance.now();while(G.simT<t&&performance.now()-t0<30000)await new Promise(r=>setTimeout(r,4));G.turbo=6;return G.simT}}"""
KENG = """()=>{const e=[...document.querySelectorAll('.ik-top,.ik-talk,.ik-tool,.md,.ik-goal,.ik-act')].filter(x=>x.offsetParent&&(x.scrollWidth>x.clientWidth+1||x.getBoundingClientRect().right>innerWidth+1||x.getBoundingClientRect().left<-1)).map(x=>x.className);const t=document.querySelector('.ik-talk');const o=t&&!t.hidden?t.scrollHeight-t.clientHeight:0;return (e.length?'KENGAYGAN: '+e+' ':'')+(o>2?'aylanadi '+o+' ':'')+(t&&!t.hidden?Math.round(t.getBoundingClientRect().height/innerHeight*100)+'%':'')}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]); g = b.new_context(viewport={"width": W, "height": H}, has_touch=T, is_mobile=T).new_page()
    g.on("pageerror", lambda e: (err.append(str(e)), print("XATO", str(e)[:900]))); g.on("console", lambda m: (err.append(m.text), print(m.type, m.text[:900])) if m.type in ("error", "warning") and "GPU stall" not in m.text and "404" not in m.text else None)
    g.goto(f"http://localhost:{E('PORT', '8777')}/{N}.html?order&fast&lang={E('TIL', 'uz')}" + ("&touch" if T else "") + (f"&sifat={E('SIFAT')}" if E("SIFAT") else "")); g.wait_for_selector(".md.start:not(.yuk)", timeout=120000)
    for f in (os.path.join(HERE, "bot.js"), os.path.join(HERE, "..", N, "bot.js")): g.add_script_tag(path=f)
    g.evaluate(SIM); want = [x for x in E("VAZIYAT", "").split(",") if x]; days = g.evaluate("()=>window[BOT_G].C.DAYS.map(d=>d.ev)"); allp = []
    if E("AYOL"): g.evaluate("()=>{window[BOT_G].S.ayol=true;if(window[BOT_G].me){window[BOT_G].me.remove();window[BOT_G].me=null}}")
    def rasm(n):
        g.evaluate("()=>SIM(1.6)"); r = g.evaluate("()=>{const G=window[BOT_G];G.mute=false;if(G.home){G.homeShot();const r=G.renderer.info.render;G.mute=true;return [r.calls,Math.round(r.triangles/1000)]}const r=G.snap();G.mute=true;return [r.calls,Math.round(r.triangles/1000)]}"); f = f"{P}/{n}.jpg"; g.screenshot(path=f, type="jpeg", quality=88); allp.append(f); print(n, r, g.evaluate(KENG), flush=True)
    def play(js, name, lim=260):
        g.evaluate(js); g.evaluate("y=>{const G=window[BOT_G];G.mute=true;G.turbo=6;BOT.start({rasm:true,yaxshi:y,tez:true})}", float(E("YAXSHI", "1"))); t = time.time(); last = t; k = 0
        while time.time() - t < lim:
            if g.evaluate("()=>window.TUGADI"): break
            if g.evaluate("()=>BOT.wait"): k += 1; last = time.time(); s = g.evaluate("()=>BOT.log[BOT.log.length-1][2]"); print("   ", s[:120]); rasm(f"{name}_{k:02d}"); g.evaluate("()=>BOT.next()")
            elif time.time() - last > 45: print("TO'XTAB QOLDI", g.evaluate("()=>{const G=window[BOT_G];return [G.mode,G.me&&[G.me.x,G.me.z],document.querySelector('.ik-talk').innerText.slice(0,200)]}")); rasm(f"{name}_qotdi"); break
            g.wait_for_timeout(30)
        g.evaluate("()=>{BOT.stop();window[BOT_G].mute=true}"); print(name, "tugadi" if g.evaluate("()=>window.TUGADI") else "TUGAMADI", f"{time.time()-t:.0f} s", flush=True)
    for d, evs in enumerate(days):
        for c in evs:
            if want and c not in want: continue
            play(f"""async()=>{{const G=window[BOT_G];window.TUGADI=0;G.U.close();G.S.day={d};G.startDay();G.U.me(null,G.UI.title,[0,1,2].map(()=>(G.U.li===2?"Day {d+1}":"{d+1}"+G.t_(G.UI.day))+" · "+G.t_(G.UI.days[{d}])));await G.C.morning(G,G.C.DAYS[{d}]);if(G.C.CASES["{c}"].at)G.till(G.C.CASES["{c}"].at);G.D.id="{c}";G.run("{c}").then(()=>{{window.TUGADI=1}}).catch(e=>{{console.error("VAZIYAT {c}: "+e.stack);window.TUGADI=1}});}}""", f"{d+1}_{c}")
        if E("UY") and (not want or f"uy{d}" in want or "uy" in want): play(f"""()=>{{const G=window[BOT_G];window.TUGADI=0;G.U.close();G.S.day={d};G.startDay();G.D.id="uy";G.evening({d}).then(()=>{{window.TUGADI=1}}).catch(e=>{{console.error("UY: "+e.stack);window.TUGADI=1}});}}""", f"{d+1}_uy")
    b.close()
w = 480 if W > H else 260; h = round(w * H / W); cols = 4 if W > H else 7
for k in range(0, len(allp), cols * 5):
    l = allp[k:k + cols * 5]; o = Image.new("RGB", (cols * w, math.ceil(len(l) / cols) * h))
    for i, f in enumerate(l): o.paste(Image.open(f).resize((w, h)), ((i % cols) * w, (i // cols) * h))
    o.save(f"{P}/varaq{k // (cols * 5) + 1}.jpg", quality=86)
print("rasmlar", len(allp), "xatolar", len(err))
