# Taksi buyurtma kartasi (yo'lovchining istagi, «Mijoz kutadi» sanog'i, «Band | Bo'sh»), martaba (tajriba ballari, daraja, maqsadlar)
# va Toshkent ob-havosi va vaqti (shvaqt.js; Open-Meteo javobi sinovda soxta). Taksi va YPX.
# Oldin: node build-taksi.mjs va node build-ypx.mjs, test/pages/*.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777. Rasmlar OUT (/tmp/tk) da.
import sys, json, time; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *

def meteo(code, temp, t="2026-12-28T22:45"):
    return lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"current": {"time": t, "temperature_2m": temp, "weather_code": code}}))

def och(p, sahifa, q, javob, w=1280, h=720):
    b = p.chromium.launch(executable_path=CHROME, args=ARGS); g = b.new_page(viewport={"width": w, "height": h}); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:500])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text and "open-meteo" not in m.text and "500" not in m.text else 0)
    g.route("**/api.open-meteo.com/**", javob); g.goto(f"http://localhost:{PORT}/{sahifa}?{q}"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000)
    return b, g, er

def toshkent_soati():
    m = (time.time() / 60 + 300) % 1440; return int(m // 60), int(m % 60)

with sync_playwright() as p:
    ok = []
    # 1) taksi, Toshkentda qor: kun oynasida Open-Meteo yozuvi, o'yinda qor, soat Toshkentniki
    b, g, er = och(p, "tk.html", "lang=uz&fast&toshkent=1", meteo(73, -3.2)); g.evaluate("TKG.mute=true")
    a = g.evaluate("document.querySelector('.md.start .opt').getAttribute('aria-pressed')"); print("boshlash oynasida tugma:", a); ok.append(a == "true")
    g.wait_for_timeout(500); g.screenshot(path=f"{OUT}/k-boshlash.png")
    g.click("[data-v=new]"); kut(g, "!!document.querySelector('[data-v=go]')", 20); txt = g.inner_text(".md"); print("kun oynasi:", [l for l in txt.split("\n") if "Open-Meteo" in l]); ok.append("Toshkentda hozir (Open-Meteo, 22:45): −3 °C, qor." in txt)
    g.screenshot(path=f"{OUT}/k-kun.png"); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60)
    hh, mm = toshkent_soati(); d = g.inner_text(".tk-date"); print("ob-havo:", g.evaluate("TKG.W.wx.kind"), "soat:", d, f"(Toshkentda {hh:02d}:{mm:02d})"); ok.append(g.evaluate("TKG.W.wx.kind") == "snow" and f"{hh:02d}:" in d)
    # 2) buyurtma kartasi: «Band | Bo'sh»
    kut(g, "!!TKG.D.offer", 40); ok.append(bool(g.query_selector(".tk-ph-b .bz"))); g.click(".tk-ph-b [data-a=busy]"); g.evaluate("TKG.sim(.2)")
    a = g.evaluate("[!!TKG.D.offline, !TKG.D.offer, document.querySelector('.tk-ph-b').innerText]"); print("band:", a[:2], a[2][:60]); ok.append(a[0] and a[1] and "bandsiz" in a[2])
    g.evaluate("TKG.sim(25)"); ok.append(g.evaluate("!TKG.D.offer")); g.click(".tk-ph-b [data-a=free]"); kel = kut(g, "!!TKG.D.offer", 20); print("bo'sh: buyurtma keldi", kel); ok.append(kel)
    # 3) istak va «Mijoz kutadi» sanog'i
    g.evaluate("TKG.D.offer.wish = 'smooth'"); g.evaluate("TKG.accept()"); g.evaluate("TKG.sim(.3)"); w = g.inner_text(".tk-ph-b .wi"); e1 = g.inner_text(".tk-eta"); g.evaluate("TKG.sim(3)"); e2 = g.inner_text(".tk-eta")
    print("istak:", w, "mijoz kutadi:", e1, "->", e2); ok.append(w == "Silliq haydang" and e1 != e2 and ":" in e1); rasm(g, "k-buyurtma")
    xp0 = g.evaluate("TKG.career.xp")
    for _ in range(300):
        g.evaluate("TKG.sim(.2)")
        if g.evaluate("TKG.talkOpen"): g.click(".yp-talk [data-i='0']"); continue
        if g.evaluate("TKG.busy || TKG.modalOpen"): continue
        if not g.evaluate("TKG.D.order"): break
        g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.4)")
        if g.evaluate("(TKG.action()||[])[0]"): g.evaluate("TKG.act()")
    tst = g.inner_text(".tk-toasts"); xp1 = g.evaluate("TKG.career.xp"); print("safar tugadi:", tst.replace("\n", " | ")[:300]); print("tajriba:", xp0, "->", xp1)
    ok.append(("Istak bajarildi" in tst or "Istak bajarilmadi" in tst) and xp1 >= xp0 + 30 and "Maqsad bajarildi" in tst)
    # 4) martaba: daraja oshadi, oyna ochiladi
    for _ in range(4): g.evaluate("TKG.career.ride({ r: 5, wishOk: true })")
    g.evaluate("TKG.drawTop()"); chip = g.inner_text(".tk-lv"); lv = g.evaluate("TKG.career.level + 1"); print("daraja:", chip, g.evaluate("TKG.career.xp")); ok.append(lv >= 2 and chip.startswith(f"{lv}-daraja"))
    g.click(".tk-lv"); g.wait_for_selector(".md h2"); g.wait_for_timeout(700); h2 = g.inner_text(".md h2"); print("martaba oynasi:", h2); ok.append(f"{lv}-daraja" in h2 and len(g.query_selector_all(".md table tr")) >= 10); g.screenshot(path=f"{OUT}/k-martaba.png"); g.click(".md [data-v=ok]")
    b.close()
    # 5) Open-Meteo javob bermasa: kunlik reja (dushanba ochiq havo)
    b, g, er2 = och(p, "tk.html", "lang=ru&fast&toshkent=1", lambda r: r.fulfill(status=500, body="x")); g.evaluate("TKG.mute=true")
    g.click("[data-v=new]"); kut(g, "!!document.querySelector('[data-v=go]')", 20); txt = g.inner_text(".md"); print("javobsiz:", [l for l in txt.split("\n") if "Ташкент" in l]); ok.append("Не удалось узнать погоду в Ташкенте" in txt)
    g.click("[data-v=go]"); kut(g, "!TKG.busy", 60); ok.append(g.evaluate("TKG.W.wx.kind") == ""); b.close()
    # 6) tugma o'chirilsa: kunlik reja va o'yin soati
    b, g, er3 = och(p, "tk.html", "lang=en&fast&toshkent=1", meteo(61, 4)); g.evaluate("TKG.mute=true"); g.click(".md.start .opt"); ok.append(g.evaluate("document.querySelector('.md.start .opt').getAttribute('aria-pressed')") == "false")
    g.click("[data-v=new]"); kut(g, "!!document.querySelector('[data-v=go]')", 20); txt = g.inner_text(".md"); ok.append("Open-Meteo" not in txt); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60); d = g.inner_text(".tk-date"); print("o'chiq:", d); ok.append("08:0" in d)
    b.close()
    # 7) yotiq telefon: buyurtma kartasi rul tugmalaridan yuqorida tugaydi (buyurtma paytida «Band | Bo'sh» yashirin, rad etilgach yana chiqadi), daraja ko'rinadi
    b, g, er4 = och(p, "tk.html", "lang=uz&fast&touch", meteo(3, 2), 844, 390); g.evaluate("TKG.mute=true"); g.click("[data-v=new]"); kut(g, "!!document.querySelector('[data-v=go]')", 20); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60); kut(g, "!!TKG.D.offer", 40); rasm(g, "k-telefon")
    box = g.evaluate("""[...document.querySelectorAll('.tk-ph-b .bz button,.tk-ph-b .bt button,.tk-lv')].map(e => { const r = e.getBoundingClientRect(); return [e.dataset.a || e.className, Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), r.width > 0]; })"""); print("telefon:", box); rul = g.evaluate("document.querySelector('.tk-touch .l').getBoundingClientRect().top"); kor = {q[0]: q for q in box if q[5]}; ok.append({"no", "yes"} <= set(kor) and "busy" not in kor and all(q[3] <= 844 and q[4] <= rul for q in kor.values())); g.evaluate("TKG.decline()"); g.evaluate("TKG.sim(.2)"); print("rad etilgach:", bz := g.evaluate("[...document.querySelectorAll('.tk-ph-b .bz button')].map(e => e.getBoundingClientRect()).map(r => r.width > 0 && r.bottom <= " + str(rul) + ")")); ok.append(len(bz) == 2 and all(bz)); b.close()
    # 8) YPX, Toshkentda yomg'ir
    b, g, er5 = och(p, "yp.html", "lang=uz&fast&toshkent=1", meteo(63, 6.4)); g.evaluate("YPG.mute=true"); g.click("[data-v=new]")
    for _ in range(400):
        if g.evaluate("!!document.querySelector('.hk-ov:not([hidden]) [data-v=go]')"): break
        g.evaluate("YPG.sim(.1)")
    txt = g.inner_text(".md"); ok.append("Toshkentda hozir (Open-Meteo, 22:45): 6 °C, yomg'ir." in txt); g.click(".hk-ov [data-v=go]")
    for _ in range(300):
        if g.evaluate("!!YPG.D && YPG.running && !YPG.busy"): break
        g.evaluate("YPG.sim(.1)")
    print("YPX ob-havo:", g.evaluate("YPG.wxKind")); ok.append(g.evaluate("YPG.wxKind") == "rain"); b.close()
    print(ok); print("xatolar:", (er + er2 + er3 + er4 + er5)[:8]); sys.exit(0 if all(ok) and not (er + er2 + er3 + er4 + er5) else 1)
