# Katta xarita sinovi (taksi va YPX): kichik xarita, tugma, N, kabinadagi ekran bilan ochilishi; ochiq turganda o'yin to'xtashi; surish, kattalashtirish, yopilish.
# Jarima yozuvi xarita ochiq turganda yo'qolib qolmasligi ham tekshiriladi (taksi).
# Oldin: tk.html va yp.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777. Ishga tushirish: OYIN=tk,yp O=1280x720,390x844,844x390 python3 test/umum/xarita.py
import os, sys, time
from playwright.sync_api import sync_playwright
PORT = os.environ.get("PORT", "8777"); OUT = os.environ.get("OUT", "/tmp/xarita"); os.makedirs(OUT, exist_ok=True)
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
OYIN = os.environ.get("OYIN", "tk,yp").split(","); EKRAN = [tuple(map(int, o.split("x"))) for o in os.environ.get("O", "1280x720,390x844,844x390").split(",")]
GL = {"tk": "TKG", "yp": "YPG"}; TIL = {1280: "uz", 390: "ru", 844: "en"}; hammasi = True

with sync_playwright() as p:
    for oyin in OYIN:
        for w, h in EKRAN:
            G = GL[oyin]; tel = w < 1000; til = TIL.get(w, "uz"); b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=ARGS)
            c = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if tel else 1, has_touch=tel, is_mobile=tel); g = c.new_page(); er = []; N = {}
            g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:400])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else 0)
            g.goto(f"http://localhost:{PORT}/{oyin}.html?lang={til}&fast" + ("&touch&sifat=low" if tel else "")); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000); J = g.evaluate; J(f"{G}.mute=true")
            bos = lambda q: (g.tap if tel else g.click)(q); at = lambda: J(f"{G}.bigMap.at"); ochiq = lambda: J(f"{G}.bigMap.on")
            def kut(shart, sek=60):
                for _ in range(int(sek / .1)):
                    if J(shart): return True
                    J(f"{G}.sim(.1)"); g.wait_for_timeout(5)
                return False
            N["boshlash oynasida ochilmaydi"] = not J(f"({G}.bigMap.open(), {G}.bigMap.on)")
            bos("[data-v=new]"); kut("!!document.querySelector('[data-v=go]')"); bos("[data-v=go]"); kut(f"!{G}.busy", 90)
            if oyin == "tk":
                J("(()=>{ for(let i=0;i<14&&!(TKG.D.offer&&TKG.D.offer.toPick>700&&TKG.D.offer.toPick<2500);i++) TKG.D.offer=TKG.offerOf('std'); TKG.accept(); TKG.sim(1.5); })()")
            else: N["smena ko'cha chetida boshlanadi"] = J("(()=>{ const n=YPG.M.near(YPG.car.x,YPG.car.z,30); return !n.e.inner && n.s>20 && n.s<n.e.len-20 && Math.abs(n.side)<n.e.w/2; })()"); J("(()=>{ YPG.D.gap=0; for(let i=0;i<60&&!YPG.goal;i++) YPG.sim(.5); YPG.sim(1.5); })()") if J("'goal' in YPG") else J("YPG.sim(6)")
            J(f"{G}.shotNow()"); g.screenshot(path=f"{OUT}/{oyin}_{w}_kichik.png")
            # kichik xaritaning o'ziga bosish
            bos(".tk-map"); N["kichik xaritaga bosilsa ochiladi"] = ochiq(); J(f"{G}.bigMap.finish()"); a = at(); g.screenshot(path=f"{OUT}/{oyin}_{w}_katta.png")
            N["butun shahar chizilgan"] = a["wait"] == 0 and sum(a["tiles"]) >= 0
            # o'yin to'xtab turadi: kadrlar yursa ham vaqt o'tmaydi, mashina joyida
            s0 = J(f"[{G}.simT, {G}.car.x, {G}.car.z]"); J(f"{G}.mute=false"); g.wait_for_timeout(500); g.keyboard.press("w") if not tel else 0; s1 = J(f"[{G}.simT, {G}.car.x, {G}.car.z]"); J(f"{G}.mute=true"); N["o'yin to'xtab turadi"] = s0 == s1
            # surish (yaqinroqdan: butun shahar sig'ib turganda xarita surilmaydi)
            bos("[data-z=me]"); g.wait_for_timeout(450)
            s = c.new_cdp_session(g); X, Y = w * .45, h * .55; a0 = at(); o = J(f"[({G}.M.R0[0]+{G}.M.R0[2])/2, ({G}.M.R0[1]+{G}.M.R0[3])/2]"); ux, uy = (6 if a0["cx"] > o[0] else -6), (4 if a0["cz"] > o[1] else -4)  # xaritaning o'rtasiga qarab suriladi: chetida to'xtaydi
            if tel:
                T = lambda t, l: s.send("Input.dispatchTouchEvent", {"type": t, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(l)]})
                T("touchStart", [(X, Y)]); [T("touchMove", [(X + i * ux, Y + i * uy)]) for i in range(1, 9)]; T("touchEnd", []); g.wait_for_timeout(150); a1 = at()
                T("touchStart", [(X - 40, Y), (X + 40, Y)]); [T("touchMove", [(X - 40 - i * 5, Y), (X + 40 + i * 5, Y)]) for i in range(1, 9)]; T("touchEnd", []); g.wait_for_timeout(150); a2 = at(); kerak = min(2.4, a1["k"] * 2) / a1["k"]
            else:
                g.mouse.move(X, Y); g.mouse.down(); [g.mouse.move(X + i * ux, Y + i * uy) for i in range(1, 9)]; g.mouse.up(); g.wait_for_timeout(150); a1 = at()
                g.mouse.wheel(0, -200); g.wait_for_timeout(150); a2 = at(); kerak = min(2.4, a1["k"] * 1.6487) / a1["k"]
            N["surish barmoqqa teng"] = abs((a0["cx"] - a1["cx"]) * a0["k"] - 8 * ux) < 3 and abs((a0["cz"] - a1["cz"]) * a0["k"] - 8 * uy) < 3; N["kattalashtirish"] = abs(a2["k"] / a1["k"] / kerak - 1) < .06
            bos("[data-z=out]"); g.wait_for_timeout(450); N["− tugmasi"] = at()["k"] < a2["k"]; bos("[data-z=me]"); g.wait_for_timeout(450); q = at(); m = J(f"[{G}.car.x, {G}.car.z]"); R = J(f"{G}.M.R0"); joy = lambda c, m, lo, hi, y: abs(c - m) < 90 / q["k"] or (m > c and c + y / q["k"] > hi) or (m < c and c - y / q["k"] < lo)  # mashina shahar chetida bo'lsa, xarita chetida to'xtaydi
            N["mening joyim"] = joy(q["cx"], m[0], R[0], R[2], w / 2) and joy(q["cz"], m[1], R[1], R[3], h / 2)
            bos("[data-z=all]"); g.wait_for_timeout(450)
            for _ in range(12): bos("[data-z=out]"); g.wait_for_timeout(60)
            g.wait_for_timeout(350); N["butun shahar sig'adi"] = at()["k"] <= at()["kMin"] * 1.02; J(f"{G}.bigMap.finish()"); g.screenshot(path=f"{OUT}/{oyin}_{w}_shahar.png")
            bos(".kx-x"); N["yopiladi, xotira bo'shaydi"] = not ochiq() and at()["px"] == 0
            t0 = J(f"{G}.simT"); J(f"{G}.sim(.5)"); N["o'yin davom etadi"] = J(f"{G}.simT") > t0
            if oyin == "tk":  # jarima yozuvi xarita ochiq turgan vaqtda sarflanmaydi: yopilgandan keyin ham o'qisa bo'ladi, keyin o'zi ketadi
                K = "(()=>{ const e=document.querySelector('.tk-toasts > div'); return e ? +getComputedStyle(e).opacity : -1; })()"
                J("(document.querySelector('.tk-toasts').innerHTML='', TKG.fine('red'))"); g.wait_for_timeout(700); J("TKG.bigMap.open()"); g.wait_for_timeout(5500); J("TKG.bigMap.close()"); g.wait_for_timeout(100); N["yozuv xarita ostida yo'qolmaydi"] = J(K) > .9; g.wait_for_timeout(4600); N["yozuv keyin ketadi"] = J(K) == -1
            # kabinadan: tugma va mashinaning o'z ekrani
            J(f"{G}.setCam ? {G}.setCam(1) : 0"); J(f"{G}.sim(.2)"); J(f"{G}.shotNow()"); g.screenshot(path=f"{OUT}/{oyin}_{w}_kabina.png"); bos(".tk-mx"); N["kabinadagi tugma"] = ochiq(); J(f"{G}.bigMap.close()")
            e = J(f"""(()=>{{ const G={G}, m=(G.taxi||G.W.patrol).screen, cv=document.querySelector('.hk-cv'), r=cv.getBoundingClientRect(); m.geometry.computeBoundingBox(); const v=m.geometry.boundingBox.min.clone().add(m.geometry.boundingBox.max).multiplyScalar(.5).applyMatrix4(m.matrixWorld).project(G.cam); return [r.left+(v.x+1)/2*r.width, r.top+(1-v.y)/2*r.height]; }})()""")
            if 0 < e[0] < w and 0 < e[1] < h: (g.touchscreen.tap if tel else g.mouse.click)(*e); N["mashina ekraniga bosilsa ochiladi"] = ochiq(); J(f"{G}.bigMap.close()")
            if not tel:
                g.keyboard.press("n"); o1 = ochiq(); g.keyboard.press("p"); o2 = ochiq() and J("document.querySelector('.pz-ov').hidden"); x0 = at()["cx"]; g.keyboard.press("ArrowLeft" if x0 > o[0] else "ArrowRight"); o3 = abs(at()["cx"] - x0) > 1; g.keyboard.press("n"); o4 = not ochiq(); g.keyboard.press("n"); g.keyboard.press("Escape"); o5 = not ochiq() and J("document.querySelector('.hk-ov').hidden"); N["N, P, strelka, Esc"] = [o1, o2, o3, o4, o5] == [True] * 5
                g.keyboard.press("p"); N["pauza keyin ham ishlaydi"] = not J("document.querySelector('.pz-ov').hidden"); g.keyboard.press("n"); N["pauzada xarita ochilmaydi"] = not ochiq(); g.keyboard.press("p")
            J(f"{G}.setCam ? {G}.setCam(0) : 0"); ok = all(N.values()) and not er; hammasi &= ok; print(oyin, f"{w}x{h}", til, "->", "yaxshi" if ok else "XATO", "" if ok else [k for k, v in N.items() if not v], er[:4], flush=True); b.close()
print("PASS" if hammasi else "FAIL"); sys.exit(0 if hammasi else 1)
