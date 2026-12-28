# Povorotnik, antiradar va yoqilg'i katakchasi: taksida va YPX'da. Rasmlar OUT (/tmp/tk) da.
# Oldin: node build-taksi.mjs va node build-ypx.mjs, test/pages/*.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777.
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *

# kamera oldiga qo'yish: svetoforli chorrahaga olib boradigan ko'chada, to'xtash chizig'idan 180 m oldin, chorrahaga qarab
JOY = """(G => { const M = G.M, o = {}; for (const c of M.C) { if (!c.lit) continue; for (const w of c.app) { const e = w.e, d = w.dir, s = w.s - 180 * d; if (e.inner || e.len < 240 || s < 5 || s > e.len - 5) continue;
  M.at(e, s, o); const h = Math.atan2(o.dx * d, o.dz * d), x = o.x - Math.cos(h) * (e.one ? 0 : 2.2) * 0, z = o.z; G.car.set(x, z, h, 0); G.car.u = G.car.v = G.car.r = 0; return [c.cx, c.cz]; } } return null; })"""

def taksi(p):
    b, g, er = ochish(p); ok = []
    # 1) birinchi buyurtma darrov keladi, shoxobchaga majburan yuborilmaydi
    kel = kut(g, "!!TKG.D.offer", 30); print("birinchi buyurtma keldi:", kel, "goal:", g.evaluate("TKG.goal"), "fuelNav:", g.evaluate("!!TKG.D.fuelNav")); ok.append(kel and not g.evaluate("!!TKG.D.fuelNav"))
    g.evaluate("TKG.accept()"); g.evaluate("TKG.sim(.5)")
    # 2) yoqilg'i katakchasi: km ko'rinadi; bosilsa eng yaqin shoxobcha, yana bosilsa buyurtma yo'liga qaytadi
    km = g.evaluate("[document.querySelector('.tk-gas b').textContent, TKG.rangeKm()]"); print("yoqilg'i yetadi:", km); ok.append(km[0].endswith("km") and km[1] > 20)
    g.click(".tk-gas"); g.evaluate("TKG.sim(1.3)"); a = g.evaluate("[!!TKG.D.fuelNav, TKG.goal && TKG.D.fuelNav && TKG.goal.px === TKG.D.fuelNav.x, document.querySelector('.tk-gas').classList.contains('on'), !document.querySelector('.tk-nav').hidden]"); print("shoxobchaga yo'l:", a); ok.append(all(a))
    g.screenshot(path=f"{OUT}/r1-shoxobcha.png")
    g.click(".tk-gas"); g.evaluate("TKG.sim(.3)"); a = g.evaluate("[!TKG.D.fuelNav, TKG.goal && TKG.goal.px === TKG.D.order.from.x]"); print("buyurtmaga qaytdi:", a); ok.append(all(a))
    # 3) shoxobchaga borib quyilgach, yo'l yana buyurtmaga
    yoqilgi(g, "first-child", majbur=True); a = g.evaluate("[!TKG.D.fuelNav, TKG.goal && TKG.goal.px === TKG.D.order.from.x, TKG.rangeKm()]"); print("quyilgandan keyin:", a); ok.append(a[0] and a[1] and a[2] > km[1])
    # 4) povorotnik: tugma, chiroq yonib-o'chadi, burilgach o'zi o'chadi
    g.keyboard.press("Comma"); f = []
    for _ in range(12): g.evaluate("TKG.sim(.1)"); f.append(g.evaluate("TKG.car.tl * 10 + (TKG.car.tlOn ? 1 : 0)"))
    print("chap povorotnik:", f); ok.append(set(f) == {10, 11})
    g.evaluate("TKG.setCam(0)"); g.evaluate("TKG.sim(.02)"); g.evaluate("TKG.blink.on = true; TKG.blink.t = 0; TKG.car.tlOn = true")
    g.evaluate("TKG.camAt = [[TKG.car.x - Math.sin(TKG.car.h) * 5.2 + Math.cos(TKG.car.h) * 2.4, 1.6, TKG.car.z - Math.cos(TKG.car.h) * 5.2 - Math.sin(TKG.car.h) * 2.4], [TKG.car.x, .8, TKG.car.z], 40]"); rasm(g, "r2-povorot-orqa")
    g.evaluate("TKG.camAt = [[TKG.car.x + Math.sin(TKG.car.h) * 5.2 + Math.cos(TKG.car.h) * 2.4, 1.6, TKG.car.z + Math.cos(TKG.car.h) * 5.2 - Math.sin(TKG.car.h) * 2.4], [TKG.car.x, .8, TKG.car.z], 40]"); rasm(g, "r3-povorot-old"); g.evaluate("TKG.camAt = null")
    g.evaluate("TKG.car.h += 1.3; TKG.car.steer = 0"); g.evaluate("TKG.sim(.2)"); a = g.evaluate("[TKG.blink.side, TKG.car.tl]"); print("burilgandan keyin:", a); ok.append(a == [0, 0])
    g.keyboard.press("Period"); g.evaluate("TKG.sim(.2)"); g.keyboard.press("Period"); g.evaluate("TKG.sim(.2)"); a = g.evaluate("TKG.blink.side"); print("o'ng yoqib-o'chirildi:", a); ok.append(a == 0)
    # 5) antiradar: kameraga 180 m qolganda ko'rsatadi, yaqinlashganda masofa kamayadi
    j = g.evaluate(JOY + "(TKG)"); g.evaluate("TKG.sim(.6)"); r = g.evaluate("[!document.querySelector('.tk-rad').hidden, document.querySelector('.tk-rad b').textContent, TKG.radar.d]"); print("kamera:", j, r); ok.append(r[0] and 150 < r[2] < 200)
    rasm(g, "r4-antiradar"); g.evaluate("TKG.sim(4, {gas: true})"); r2 = g.evaluate("[TKG.radar.d, document.querySelector('.tk-rad b').textContent, Math.round(Math.abs(TKG.car.u) * 3.6)]"); print("4 s gazdan keyin:", r2); ok.append(r2[0] < r[2] - 20); g.evaluate("TKG.sim(.1, {gas: false})")
    g.evaluate("TKG.car.u = 26"); g.evaluate("TKG.sim(.3)"); a = g.evaluate("document.querySelector('.tk-rad').classList.contains('over')"); print("tezlik oshganda qizil:", a); ok.append(a); g.evaluate("TKG.car.u = 0")
    g.evaluate("TKG.blink.set(1)")
    g.evaluate("TKG.setCam(1)"); g.evaluate("TKG.sim(.3)"); rasm(g, "r5-kabina"); g.evaluate("TKG.setCam(0)")
    b.close()
    # 6) yotiq telefon: tugmalar sig'adi
    b, g, er2 = ochish(p, 844, 390, "lang=ru&fast&touch"); g.evaluate("TKG.sim(.5)"); g.click(".tk-tl[data-tl='2']"); g.evaluate("TKG.sim(.1)"); ok.append(g.evaluate("TKG.blink.side") == 2); g.evaluate(JOY + "(TKG)"); g.evaluate("TKG.sim(.6)"); rasm(g, "r6-telefon")
    box = g.evaluate("""[...document.querySelectorAll('.tk-tl,.tk-gas,.tk-rad,.tk-touch button,.tk-spd,.tk-lim')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [e.className || e.dataset.k, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; })"""); print("telefon:", box)
    over = [(a[0], c[0]) for i, a in enumerate(box) for c in box[i + 1:] if a[1] < c[3] and c[1] < a[3] and a[2] < c[4] and c[2] < a[4]]; print("ustma-ust:", over); ok.append(not over and all(q[3] <= 844 and q[4] <= 390 for q in box))
    b.close()
    b, g, er3 = ochish(p, 390, 844, "lang=uz&fast&touch"); g.evaluate("TKG.sim(.5)"); rasm(g, "r7-tik"); w = g.evaluate("document.documentElement.scrollWidth"); ok.append(w <= 390); b.close()
    return ok, er + er2 + er3

def ypx(p):
    b = p.chromium.launch(executable_path=CHROME, args=ARGS); g = b.new_page(viewport={"width": 1280, "height": 720}); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:500])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else 0)
    g.goto("http://localhost:" + PORT + "/yp.html?lang=uz&fast"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000); g.evaluate("YPG.mute=true"); ok = []
    g.click("[data-v=new]")
    for _ in range(400):
        if g.evaluate("!!YPG.D && YPG.running && !YPG.busy && document.querySelector('.hk-ov').hidden"): break
        if g.evaluate("!!document.querySelector('.hk-ov:not([hidden]) [data-v=go]')"): g.click(".hk-ov [data-v=go]")
        g.evaluate("YPG.sim(.1)")
    g.keyboard.press("BracketLeft"); f = []
    for _ in range(12): g.evaluate("YPG.sim(.1)"); f.append(g.evaluate("YPG.car.tl * 10 + (YPG.car.tlOn ? 1 : 0)"))
    print("YPX chap povorotnik:", f); ok.append(set(f) == {10, 11})
    j = g.evaluate(JOY + "(YPG)"); g.evaluate("YPG.sim(.6)"); r = g.evaluate("[!document.querySelector('.tk-rad').hidden, document.querySelector('.tk-rad b').textContent, YPG.radar.d]"); print("YPX kamera:", j, r); ok.append(r[0] and 150 < r[2] < 200)
    g.evaluate("YPG.blink.on = true; YPG.car.tlOn = true"); g.evaluate("YPG.shotNow && YPG.shotNow()"); g.screenshot(path=f"{OUT}/r8-ypx.png")
    g.evaluate("YPG.camAt = [[YPG.car.x - Math.sin(YPG.car.h) * 5.2 + Math.cos(YPG.car.h) * 2.4, 1.6, YPG.car.z - Math.cos(YPG.car.h) * 5.2 - Math.sin(YPG.car.h) * 2.4], [YPG.car.x, .8, YPG.car.z], 40]"); g.evaluate("YPG.shotNow && YPG.shotNow()"); g.screenshot(path=f"{OUT}/r9-ypx-orqa.png"); g.evaluate("YPG.camAt = null")
    b.close(); return ok, er

with sync_playwright() as p:
    ok, er = taksi(p); ok2, er2 = ypx(p)
    print("taksi:", ok, "YPX:", ok2); print("xatolar:", (er + er2)[:10]); sys.exit(0 if all(ok + ok2) and not er + er2 else 1)
