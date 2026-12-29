#!/usr/bin/env python3
# Pauza (src/pauza.js) hamma o'yinda: yuqoridagi «Pauza» tugmasi va P tugmasi o'yinni to'xtatadi, P, Esc yoki «Davom ettirish» davom ettiradi.
# To'xtaganda ekran qimirlamasligi kerak (ikki rasm bir xil), aytilayotgan gap yo'qolmasligi kerak (xona o'yinlari), o'yindan chiqilganda pauza oynasi sahifada qolmasligi kerak.
# Avval: cd docs && python3 -m http.server 8766. PORT=8766, IDS=hokim,sudya,... (bo'sh bo'lsa, hammasi), O=844x390 (oyna o'lchami).
import os, hashlib
from playwright.sync_api import sync_playwright
E = os.environ.get; IDS = E("IDS", "hokim,sudya,talim,oqituvchi,shifokor,chegarachi,soliq,bank,tadbirkor,taksi,ypx").split(","); bad = []
W, H = map(int, E("O", "1280x800").split("x"))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=E("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"])
    c = b.new_context(viewport={"width": W, "height": H}); c.add_init_script("localStorage.setItem('mnj-til', '1')"); g = c.new_page(); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300]))
    g.goto(f"http://localhost:{E('PORT', '8766')}/oyinlar/index.html"); g.wait_for_timeout(1500)
    vis = lambda: g.evaluate("()=>{const e=document.querySelector('.pz-ov');return !!e&&!e.hidden}")
    shot = lambda: hashlib.md5(g.screenshot(timeout=120000)).hexdigest()
    for i in IDS:
        g.evaluate("id=>{const b=document.createElement('button');b.dataset.a='pick';b.dataset.v=id;document.getElementById('app').appendChild(b);b.click();b.remove()}", i)
        while not g.evaluate("()=>!!document.querySelector('.md.start:not(.yuk)')"): g.wait_for_timeout(100)
        g.evaluate("()=>{document.querySelector('[data-v=\"new\"]').click()}"); g.wait_for_timeout(2500)
        gap = lambda: g.evaluate("()=>{const e=document.querySelector('.ik-sub');return e?(e.hidden?'':e.textContent):null}")
        for q in range(2):
            g.evaluate("()=>{const e=document.querySelector('.md button.pri');if(e&&e.offsetParent)e.click()}")
            for k in range(20 if q or gap() is None else 60):  # xona o'yinlari: kimdir gapirayotganda to'xtatiladi
                if gap(): break
                g.wait_for_timeout(100)
            if gap(): break
        res = []; gp = gap()
        btn = g.evaluate("()=>{const e=[...document.querySelectorAll('[data-a=\"pause\"],[data-b=\"pause\"]')].filter(x=>x.offsetParent)[0];if(!e)return null;const r=e.getBoundingClientRect();const ok=r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.left>=-1;e.click();return [e.textContent,ok]}")
        g.wait_for_timeout(400)
        if not btn: res.append("tugma yo'q")
        elif not btn[1]: res.append(f"tugma ekrandan chiqib ketgan ({btn[0]})")
        if not vis(): res.append("tugma bosilganda pauza ochilmadi")
        a = shot(); g.wait_for_timeout(2000); z = shot()
        if a != z: res.append("pauzada ekran qimirladi")
        if gp: g.wait_for_timeout(3500); (gap() == gp) or res.append("pauzada gap yo'qoldi")
        g.keyboard.press("p"); g.wait_for_timeout(400)
        if vis(): res.append("P bilan davom etmadi")
        g.keyboard.press("p"); g.wait_for_timeout(400)
        if not vis(): res.append("P bilan to'xtamadi")
        g.keyboard.press("Escape"); g.wait_for_timeout(400)
        if vis(): res.append("Esc bilan davom etmadi")
        g.keyboard.press("p"); g.wait_for_timeout(300); g.click(".pz-ov button"); g.wait_for_timeout(300)
        if vis(): res.append("«Davom ettirish» ishlamadi")
        if i == IDS[0] or E("RASM"): g.keyboard.press("p"); g.wait_for_timeout(500); g.screenshot(path=f"/tmp/pauza_{i}.png"); g.keyboard.press("p"); g.wait_for_timeout(300)
        g.evaluate("()=>{const e=[...document.querySelectorAll('[data-a=\"exit\"],[data-b=\"exit\"]')].filter(x=>x.offsetParent)[0];if(e)e.click()}"); g.wait_for_timeout(1200)
        if g.evaluate("()=>document.querySelectorAll('.pz-ov').length"): res.append("chiqqandan keyin pauza oynasi qoldi")
        g.keyboard.press("p"); g.wait_for_timeout(300)
        if vis(): res.append("menyuda P pauza ochdi")
        print(f"{i:11s} tugma «{btn[0] if btn else '-'}»" + (" gap bor" if gp else ""), "yaxshi" if not res and not er else res + er[-2:], flush=True); bad += [i + ": " + x for x in res + er]; er.clear()
    b.close()
print("PASS" if not bad else "FAIL")
