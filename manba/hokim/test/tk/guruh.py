# Guruh bilan o'ynash (guruh.js), Firebase'siz: ?guruh=local da bir brauzerdagi ikki oyna BroadcastChannel orqali bir-birini ko'radi.
# Ali guruh ochadi, Vali kod bilan qo'shiladi, Ali seshanbani tanlab boshlaydi, Sardor boshlangandan keyin qo'shiladi; pul yig'iladi, reyting ikkala oynada; kun oxirida guruh natijasi; haftalik saqlash tegilmagan.
# Oldin: node build-taksi.mjs, test/pages/tk.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777. Rasmlar OUT (/tmp/tk) da: g1-..., g2-...
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
fails = []
def check(ok, what):
    print(("OK   " if ok else "XATO ") + what)
    if not ok: fails.append(what)
def until(g, cond, sec=60):
    for _ in range(int(sec * 5)):
        if g.evaluate(cond): return True
        g.wait_for_timeout(200)
    return False
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=ARGS); ctx = b.new_context(viewport={"width": 1280, "height": 720}); er = []
    pages = []
    for nm in ["Ali", "Vali"]:
        g = ctx.new_page(); g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); g.goto(f"http://localhost:{PORT}/tk.html?lang=uz&fast&guruh=local")
        g.wait_for_selector(".md.start:not(.yuk) [data-v=xona]", timeout=300000); g.evaluate("TKG.mute=true"); pages.append(g)
    A, B = pages
    A.click("[data-v=xona]"); A.fill("#gr-n", "Ali"); A.click("[data-v=make]"); A.wait_for_selector(".gr-code", timeout=20000); code = A.inner_text(".gr-code").strip(); print("kod:", code)
    check(len(code) == 5, "guruh kodi 5 belgi")
    B.click("[data-v=xona]"); B.fill("#gr-n", "<Vali>"); B.fill("#gr-c", code.lower()); B.click("[data-v=join]")  # brackets go, small letters are fine
    B.wait_for_selector(".gr-code", timeout=20000)
    check(until(A, "document.querySelectorAll('.gr-pl li').length===2", 10), "Ali xonada ikki o'yinchini ko'radi")
    check(until(B, "document.querySelectorAll('.gr-pl li').length===2", 10), "Vali xonada ikki o'yinchini ko'radi")
    check(B.query_selector("[data-s]") is None, "Vali boshlay olmaydi (boshlovchi Ali)")
    A.bring_to_front(); A.screenshot(path=f"{OUT}/g1-xona.png")
    A.click(".gr-days [data-d='1']"); A.click("[data-s]")
    for g in (A, B):
        g.bring_to_front(); ok = kut(g, "!!document.querySelector('.md [data-v=go]')", 30); check(ok, "kun kartochkasi chiqdi")
        if not ok: print("  oyna:", g.evaluate("[document.querySelector('.hk-ov').hidden, document.querySelector('.hk-ov').innerText.slice(0,200), TKG.simT]"))  # the game moves only when sim() is called (TKG.mute)
    for g in (A, B):
        g.bring_to_front(); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60)
        d = g.evaluate("({ day: TKG.S.day, wx: TKG.W.wx.kind })"); check(d["day"] == 1 and d["wx"] == "rain", f"seshanba, yomg'ir: {d}")
    # a third player who comes after the host has started goes straight into the day (before: the room window froze and «Leave» did nothing)
    C = ctx.new_page(); C.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); C.goto(f"http://localhost:{PORT}/tk.html?lang=uz&fast&guruh=local")
    C.wait_for_selector(".md.start:not(.yuk) [data-v=xona]", timeout=300000); C.evaluate("TKG.mute=true"); C.bring_to_front()
    C.click("[data-v=xona]"); C.fill("#gr-n", "Sardor"); C.fill("#gr-c", code); C.click("[data-v=join]")
    ok = kut(C, "!!document.querySelector('.md [data-v=go]')", 40); check(ok, "kech qo'shilgan o'yinchi to'g'ri kunga kiradi")
    if not ok: print("  oyna:", C.evaluate("document.querySelector('.hk-ov').innerText.slice(0,200)"))
    C.click("[data-v=go]"); kut(C, "!TKG.busy", 60); C.evaluate("void TKG.end()"); C.wait_for_timeout(800); C.close()  # Sardor finishes with 0 so's
    A.evaluate("TKG.D.gross += 150000; TKG.D.trips += 2"); B.evaluate("TKG.D.gross += 60000; TKG.D.trips += 1")
    for g in (A, B):
        check(until(g, "(()=>{ const r=[...document.querySelectorAll('.gr-b li b')].map(x=>x.textContent); return r.length===3 && r[0]==='Ali'; })()", 15), "reytingda Ali birinchi (uch kishi)")
    vb = B.evaluate("[...document.querySelectorAll('.gr-b li b')].map(x=>x.textContent)"); print("reyting:", vb); check("Vali" in vb, "taxallusdan < > olib tashlangan")
    A.bring_to_front(); A.evaluate("TKG.shotNow(false)"); A.screenshot(path=f"{OUT}/g2-oyinda.png")
    A.bring_to_front(); A.evaluate("void TKG.end()"); A.wait_for_selector("[data-v=grp]", timeout=20000); A.click("[data-v=grp]"); A.wait_for_selector(".gr-r tr", timeout=20000)
    check(A.inner_text(".gr-st") != "", "Vali hali haydayapti: natija yangilanib turadi")
    B.bring_to_front(); B.evaluate("void TKG.end()"); B.wait_for_selector("[data-v=grp]", timeout=20000); B.click("[data-v=grp]"); B.wait_for_selector(".gr-r tr", timeout=20000)
    check(until(A, "document.querySelector('.gr-st').textContent===''", 15), "hamma tugatgach natija yakuniy")
    A.bring_to_front(); A.screenshot(path=f"{OUT}/g3-natija.png")
    check(A.evaluate("localStorage.getItem('kasb-taksi-v2')") is None, "haftalik saqlash tegilmagan")
    A.click("[data-v=exit]"); check(until(A, "!document.querySelector('.gr-b')", 10), "chiqishda reyting olib tashlandi")
    print("xatolar:", er[:5]); b.close(); sys.exit(1 if fails or er else 0)
