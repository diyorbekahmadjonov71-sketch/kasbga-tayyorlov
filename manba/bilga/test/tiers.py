# Browser walk through the level system: rules page, catalog filter, exam, grading, results, Pro access, talent pool.
import re
from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8766/"; S = "/home/claude/bilga/test/shots"; errs = []
with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    ctx = br.new_context(viewport={"width": 1360, "height": 900}); pg = ctx.new_page()
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text)); pg.on("dialog", lambda d: d.accept())
    def go(h, sel=None, w=500):
        pg.goto(B + h);
        if sel: pg.wait_for_selector(sel, timeout=15000)
        else: pg.wait_for_timeout(w)
    def login(em):
        go("#/kirish", "#log"); pg.fill("#l_em", em); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
    def logout():
        pg.evaluate("localStorage.removeItem('bilga-token')")
    go("", ".hs"); print("home ladder:", pg.locator(".tl3 li").count(), "| chips on cards:", pg.locator(".pc .tier").count())
    pg.locator(".tl3").screenshot(path=f"{S}/t-ladder.png")
    go("#/bosqichlar", ".wts"); print("rules weights rows:", pg.locator(".wts li").count()); pg.screenshot(path=f"{S}/t-rules.png", full_page=True)
    go("#/firmalar", ".soon2"); print("guest catalog empty:", pg.locator(".pc").count() == 0)
    login("talaba@bilga.demo")
    go("#/firmalar", ".pc"); pg.select_option("#ff_t", "pro"); pg.wait_for_timeout(500); print("pro filter:", [t.inner_text() for t in pg.locator(".pc h3").all()])
    go("#/firmalar?bosqich=advanced", ".pc"); print("advanced via link:", pg.locator(".pc").count())
    # Madina takes the Pro exam
    login("talaba@bilga.demo"); go("#/kabinet", ".paths"); pg.locator(".paths").screenshot(path=f"{S}/t-path.png")
    print("path cells:", [c.inner_text().replace("\n", " ")[:70] for c in pg.locator(".path").first.locator("li").all()])
    pg.click("text=Kirish sinovi"); pg.wait_for_selector("#xstart"); pg.screenshot(path=f"{S}/t-start.png", full_page=True)
    pg.click("#xstart button[type=submit]"); pg.wait_for_timeout(300); print("no pledge:", pg.locator("#er").inner_text())
    pg.check("#xs_ok"); pg.click("#xstart button[type=submit]"); pg.wait_for_selector("#exam"); pg.wait_for_timeout(1200)
    print("timer:", pg.locator("#tmr b").inner_text(), "| inputs:", pg.locator("#exam [id^=xn]").count())
    pg.fill("#xn0", "12,5"); pg.fill("#xn1", "3")
    pg.locator("#xtxt").fill("Daromad kamaysa, qarz yuki oshadi va bank chegarasiga yaqinlashadi. " * 6)
    pg.evaluate("""() => { const t = document.getElementById('xtxt'); const dt = new DataTransfer(); dt.setData('text/plain', 'nusxa matn'); t.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true })); }""")
    pg.screenshot(path=f"{S}/t-exam.png", full_page=True)
    pg.reload(); pg.wait_for_selector("#exam"); print("draft kept after reload:", pg.input_value("#xn0"))
    pg.click("#exam button[type=submit]"); pg.wait_for_timeout(1200); print("after send:", pg.locator(".fb.ok b").first.inner_text())
    madExam = pg.url.split("/")[-1]
    # bank mentor grades blind
    logout(); login("bank@bilga.demo"); go("#/boshqaruv/tekshiruv", ".cs"); print("firm exam link:", pg.locator("a.cs[href='#/baholash']").inner_text().replace("\n", " "))
    go("#/baholash", "table"); rows = pg.locator("tbody tr").count(); print("queue rows:", rows, "| names hidden:", all(re.match(r"N-", r.inner_text()) for r in pg.locator("tbody td:first-child b").all()))
    for k in range(rows):
        go("#/baholash", "table"); pg.locator("tbody a.btn").first.click(); pg.wait_for_selector("form[data-grade]")
        if k == 0: pg.screenshot(path=f"{S}/t-grade.png", full_page=True); print("signals:", pg.locator("text=Sahifadan chiqish").inner_text()[:90])
        for c in pg.locator("[data-gr]").all()[:3]: c.check()
        pg.fill("[data-cm]", "O'z raqamlaringizga tayangansiz, xulosa aniq."); pg.click("form[data-grade] button[type=submit]"); pg.wait_for_timeout(700)
    go("#/baholash", ".empty"); print("queue empty:", pg.locator(".empty").inner_text())
    # admin closes, computes, announces
    logout(); login("admin@bilga.demo"); go("#/admin/qabul", "table"); print("rounds:", pg.locator("tbody tr").count())
    go("#/admin/qabul/r_bank_pro", ".acts"); pg.click("[data-a=rclose]"); pg.wait_for_timeout(800)
    pg.click("[data-a=rcomp]"); pg.wait_for_timeout(800); print("toast:", pg.locator("#toast").inner_text())
    pg.screenshot(path=f"{S}/t-round.png", full_page=True)
    pg.click("[data-a=rann]"); pg.wait_for_timeout(800); print("status:", pg.locator(".band.tight p.muted").first.inner_text()[:60])
    # Madina sees her result
    logout(); login("talaba@bilga.demo"); go("#/qabul/" + madExam, ".resbox"); print("Madina result:", pg.locator(".resbox h2").inner_text(), pg.locator(".resbox .big b").inner_text())
    pg.screenshot(path=f"{S}/t-result.png", full_page=True)
    # Sardor: admitted, joins Pro program, joins talent pool
    logout(); login("sardor@bilga.demo"); go("#/kabinet", ".paths"); print("Sardor pro cell:", pg.locator(".path").first.locator("li").nth(1).inner_text().replace("\n", " ")[:80])
    pg.check("#poolq"); pg.wait_for_timeout(500)
    go("#/dastur/p_bank_pro", "#dsCta"); print("Sardor CTA:", pg.locator("#dsCta").inner_text()[:40])
    pg.click("[data-a=apply]"); pg.wait_for_timeout(900); print("joined ->", pg.url.split("#")[1])
    # firm talent pool
    logout(); login("bank@bilga.demo"); go("#/boshqaruv/bazasi", ".pool"); print("pool cards:", pg.locator(".pcand").count())
    pg.click("[data-a=pinv]"); pg.wait_for_selector("form[data-pinv]"); pg.click("form[data-pinv] button[type=submit]"); pg.wait_for_timeout(700); print("invited:", pg.locator(".pcand").first.inner_text()[-20:])
    pg.screenshot(path=f"{S}/t-pool.png", full_page=True)
    # mobile
    m = br.new_page(viewport={"width": 390, "height": 844}); m.on("pageerror", lambda e: errs.append(str(e)))
    for r in ["", "#/bosqichlar"]:
        m.goto(B + r); m.wait_for_timeout(700); print("mobile", r or "home", m.evaluate("document.documentElement.scrollWidth"))
    m.goto(B + "#/bosqichlar"); m.wait_for_timeout(500); m.screenshot(path=f"{S}/t-rules-m.png", full_page=True)
    print("ERRORS:", errs or "none")
