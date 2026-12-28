# Haydovchining boshqa tugmalari (shradar.js, createAids): avariya chirog'i, faralar, signal, kruiz-kontrol, yo'lga qaytish. Taksi va YPX.
# Oldin: node build-taksi.mjs va node build-ypx.mjs, test/pages/*.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777. Rasmlar OUT (/tmp/tk) da.
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
# kamera oldiga qo'yish (radar.py dagi kabi): svetoforli chorrahaga olib boradigan ko'chada, to'xtash chizig'idan 180 m oldin
JOY = """(G => { const M = G.M, o = {}; for (const c of M.C) { if (!c.lit) continue; for (const w of c.app) { const e = w.e, d = w.dir, s = w.s - 180 * d; if (e.inner || e.len < 240 || s < 5 || s > e.len - 5) continue;
  M.at(e, s, o); const h = Math.atan2(o.dx * d, o.dz * d), x = o.x - Math.cos(h) * (e.one ? 0 : 2.2) * 0, z = o.z; G.car.set(x, z, h, 0); G.car.u = G.car.v = G.car.r = 0; return [c.cx, c.cz]; } } return null; })"""

def tekshir(g, G, ok, nom):
    # spidometr qatori o'rtadagi sariq tugmaga tegmaydi
    g.evaluate(f"(() => {{ const a = document.querySelector('.tk-act'); a.hidden = false; a.textContent = 'Qabul (E)'; }})()")
    box = g.evaluate("""[...document.querySelectorAll('.tk-dash > *, .tk-act')].filter(e => e.offsetParent && !e.classList.contains('tk-aids')).map(e => { const r = e.getBoundingClientRect(); return [e.className, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; })""")
    acts = [q for q in box if q[0] == 'tk-act']; act = acts[0] if acts else [0, 0, 0, 0, 0]; hit = [q[0] for q in box if q[0] != 'tk-act' and q[1] < act[3] and act[1] < q[3] and q[2] < act[4] and act[2] < q[4]]; print(nom, "sariq tugmaga tegadi:", hit, "" if acts else "(sariq tugma ko'rinmaydi)"); ok.append(not hit)
    # avariya: ikkala chiroq yonib-o'chadi va burilgandan keyin ham o'chmaydi
    g.keyboard.press("Slash"); f = []
    for _ in range(10): g.evaluate(f"{G}.sim(.1)"); f.append(g.evaluate(f"{G}.car.tl * 10 + ({G}.car.tlOn ? 1 : 0)"))
    g.evaluate(f"{G}.car.h += 1.4; {G}.car.steer = 0"); g.evaluate(f"{G}.sim(.3)"); a = g.evaluate(f"{G}.blink.side"); print(nom, "avariya:", f, "burilgandan keyin", a); ok.append(set(f) == {30, 31} and a == 3)
    g.keyboard.press("Slash"); g.evaluate(f"{G}.sim(.1)"); ok.append(g.evaluate(f"{G}.blink.side") == 0)
    # faralar: avto -> yoqiq -> o'chiq -> avto
    m = []
    for _ in range(3): g.keyboard.press("KeyF"); g.evaluate(f"{G}.sim(.05)"); m.append(g.evaluate(f"{G}.car.lamp"))
    print(nom, "faralar:", m); ok.append(m == [1, 2, 0])
    # kruiz: 20 km/soatdan past yoqilmaydi; tezlikni ushlab turadi; tormoz o'chiradi
    g.keyboard.press("KeyI"); g.evaluate(f"{G}.sim(.05)"); ok.append(g.evaluate(f"{G}.aids.cruise") == 0)
    # uzun to'g'ri ko'chada, chorrahagacha 180 m: 50 km/soatda yoqiladi, 2 soniyadan keyin ham shu tezlik
    g.evaluate(JOY + f"({G})"); g.evaluate(f"(() => {{ const c = {G}.car; c.u = 14; }})()"); g.evaluate(f"{G}.sim(.1)")
    v0 = g.evaluate(f"Math.abs({G}.car.u) * 3.6"); g.keyboard.press("KeyI"); g.evaluate(f"{G}.sim(.05)"); c = g.evaluate(f"{G}.aids.cruise")
    g.evaluate(f"{G}.sim(2.5)"); v1 = g.evaluate(f"Math.abs({G}.car.u) * 3.6"); cr = g.evaluate("[!document.querySelector('.tk-cr').hidden, document.querySelector('.tk-cr').textContent]")
    print(nom, f"kruiz: {v0:.0f} km/soatda yoqildi ({c}), 2,5 s dan keyin {v1:.0f}", cr); ok.append(c > 0 and abs(v1 - c) < 6 and cr[0])
    g.evaluate(f"{G}.shotNow && {G}.shotNow()"); g.screenshot(path=f"{OUT}/y-{nom}-kruiz.png")
    g.evaluate(f"{G}.sim(.3, {{brake: true}})"); a = g.evaluate(f"{G}.aids.cruise"); print(nom, "tormozdan keyin kruiz:", a); ok.append(a == 0)
    g.evaluate(f"{G}.sim(4, {{brake: true}})")
    # signal: H bosib turilganda yangraydi
    g.keyboard.down("KeyH"); g.evaluate(f"{G}.sim(.2)"); h1 = g.evaluate(f"{G}.aids.hornOn"); g.keyboard.up("KeyH"); g.evaluate(f"{G}.sim(.2)"); h2 = g.evaluate(f"{G}.aids.hornOn"); print(nom, "signal:", h1, h2); ok.append(h1 and not h2)
    # panel: «⋯» ochadi, tugmalar ishlaydi
    g.click(".tk-more"); vis = g.evaluate("!document.querySelector('.tk-aids').hidden"); g.evaluate(f"{G}.shotNow && {G}.shotNow()"); g.screenshot(path=f"{OUT}/y-{nom}-panel.png"); g.click(".tk-aids [data-a=lamp]"); g.evaluate(f"{G}.sim(.05)"); a = g.evaluate(f"[{G}.car.lamp, document.querySelector('.tk-aids').hidden]"); print(nom, "panel:", vis, a); ok.append(vis and a == [1, True])
    # yo'lga qaytish: yo'ldan chetga surilgan mashina yo'lga qaytadi
    g.evaluate(f"(() => {{ const c = {G}.car; c.set(c.x + Math.cos(c.h) * 14, c.z - Math.sin(c.h) * 14, c.h); c.u = c.v = c.r = 0; }})()"); g.evaluate(f"{G}.sim(.2)"); x0 = g.evaluate(f"[{G}.car.x, {G}.car.z]")
    g.keyboard.press("KeyT"); g.evaluate(f"{G}.sim(.5)"); x1 = g.evaluate(f"[{G}.car.x, {G}.car.z]"); print(nom, "yo'lga qaytish:", x0, "->", x1); ok.append(abs(x0[0] - x1[0]) + abs(x0[1] - x1[1]) > .5)

def ypx_och(p, w=1280, h=720, q="lang=uz&fast"):
    b = p.chromium.launch(executable_path=CHROME, args=ARGS); g = b.new_page(viewport={"width": w, "height": h}); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:500])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else 0)
    g.goto("http://localhost:" + PORT + "/yp.html?" + q); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000); g.evaluate("YPG.mute=true"); g.click("[data-v=new]")
    for _ in range(400):
        if g.evaluate("!!YPG.D && YPG.running && !YPG.busy && document.querySelector('.hk-ov').hidden"): break
        if g.evaluate("!!document.querySelector('.hk-ov:not([hidden]) [data-v=go]')"): g.click(".hk-ov [data-v=go]")
        g.evaluate("YPG.sim(.1)")
    return b, g, er

with sync_playwright() as p:
    ok = []
    b, g, er = ochish(p); g.evaluate("TKG.sim(.5)"); tekshir(g, "TKG", ok, "taksi"); b.close()
    b, g, er2 = ochish(p, 844, 390, "lang=ru&fast&touch"); g.evaluate("TKG.sim(.5)"); g.click(".tk-more"); rasm(g, "y-taksi-telefon")
    box = g.evaluate("""[...document.querySelectorAll('.tk-aids button,.tk-touch button,.tk-act,.tk-more,.tk-gas,.tk-spd,.tk-lim,.tk-tl')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [e.dataset.a || e.dataset.k || e.className, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; })""")
    over = [(a[0], c[0]) for i, a in enumerate(box) for c in box[i + 1:] if a[1] < c[3] and c[1] < a[3] and a[2] < c[4] and c[2] < a[4]]; print("telefon ustma-ust:", over); ok.append(not over and all(q[1] >= 0 and q[2] >= 0 and q[3] <= 844 and q[4] <= 390 for q in box)); b.close()
    b, g, er3 = ochish(p, 390, 844, "lang=uz&fast&touch"); g.evaluate("TKG.sim(.5)"); g.click(".tk-more"); rasm(g, "y-taksi-tik")
    box = g.evaluate("""[...document.querySelectorAll('.tk-aids button')].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; })"""); print("tik telefon:", box); ok.append(all(q[0] >= 0 and q[1] <= 390 for q in box)); b.close()
    b, g, er4 = ypx_och(p); tekshir(g, "YPG", ok, "ypx"); b.close()
    print(ok); print("xatolar:", (er + er2 + er3 + er4)[:8]); sys.exit(0 if all(ok) and not (er + er2 + er3 + er4) else 1)
