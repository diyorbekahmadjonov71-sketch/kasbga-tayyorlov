# Vacancies: real outside listings with source links, search, a firm's own vacancy with applications, admin's outside vacancy, old-store upgrade.
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8766/index.html"
S = "/home/claude/bilga/test/shots"; errs = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1280, "height": 900}); pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("dialog", lambda d: d.accept())
    go = lambda h: (pg.evaluate(f"location.hash={json.dumps(h)}"), pg.wait_for_timeout(450))
    def login(em):
        go("#/kirish"); pg.fill("#l_em", em); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
    def logout():
        go("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(300)
    pg.goto(BASE); pg.wait_for_selector(".hs", timeout=20000); pg.wait_for_timeout(300)
    print("demo banner:", pg.locator("#demoBar").count(), "| h1:", pg.locator("h1").first.inner_text())
    print("employers:", pg.locator(".wall li").all_inner_texts()[:5])
    pg.screenshot(path=f"{S}/h1-home.png", full_page=True)
    go("#/biz-haqimizda"); pg.screenshot(path=f"{S}/h2-about.png", full_page=True)
    go("#/ishlar"); print("jobs:", pg.locator(".jr").count()); pg.screenshot(path=f"{S}/h3-jobs.png", full_page=True)
    pg.click("button[data-jk=it]"); pg.wait_for_timeout(400); print("IT interest:", pg.locator(".jr").count())
    pg.select_option("#jf_t", "remote"); pg.wait_for_timeout(300); print("remote:", pg.locator(".jr").count()); pg.click("[data-a=jfclear]"); pg.wait_for_timeout(300); pg.click("button[data-jk=it]"); pg.wait_for_timeout(300)
    go("#/vakansiya/x_1"); print("source link:", pg.locator(".side a.btn.pri").get_attribute("href")); pg.screenshot(path=f"{S}/h4-job.png", full_page=True)
    login("it@bilga.demo"); go("#/boshqaruv/vakansiya/yangi"); pg.fill("#jb_t", "Kichik backend dasturchi"); pg.fill("#jb_a", "To'lov xizmati jamoasida API va ma'lumotlar bazasi bilan ishlash, mentor biriktiriladi."); pg.select_option("#jb_pr", "p_it")
    pg.click("#jedit button[type=submit]"); pg.wait_for_timeout(500); jid = pg.locator("a[href^='#/boshqaruv/arizalar/']").first.get_attribute("href").split("/")[-1]; print("firm job:", jid); logout()
    login("talaba@bilga.demo"); go(f"#/vakansiya/{jid}"); pg.fill("#ja_n", "Python bilan ishlaganman."); pg.click("#japp button[type=submit]"); pg.wait_for_timeout(400); print("applied:", pg.locator(".side .st").first.inner_text()); logout()
    login("it@bilga.demo"); go(f"#/boshqaruv/arizalar/{jid}"); pg.click("[data-a=appset][data-st=suhbat]"); pg.wait_for_timeout(400); print("firm set:", pg.locator(".cs.ap .st").first.inner_text()); logout()
    login("talaba@bilga.demo"); go("#/xabarlar"); print("note:", pg.locator(".notes b").first.inner_text()); go("#/profil"); print("work tab:", pg.locator(".pd3 .tab").first.inner_text()); logout()
    login("admin@bilga.demo"); go("#/admin/ishlar")
    pg.fill("#jb_org", "Test firma"); pg.fill("#jb_t", "Ma'lumotlar tahlilchisi (stajyor)"); pg.fill("#jb_u", "ftp://x"); pg.fill("#jb_a", "Savdo ma'lumotlarini tahlil qilish va haftalik hisobot tayyorlash bo'yicha stajirovka."); pg.click("#jargos button[type=submit]"); pg.wait_for_timeout(300)
    print("bad url:", pg.locator("#er").inner_text())
    pg.fill("#jb_u", "https://example.uz/jobs/1"); pg.click("#jargos button[type=submit]"); pg.wait_for_timeout(500); print("admin jobs:", pg.locator("tbody tr").count())
    pg.evaluate("(() => { const s = JSON.parse(localStorage.getItem('bilga-v5')); s.v = 2; s.jobs = { j_bank: { id: 'j_bank', src: 'firm', firmId: 'f_bank', demo: true, status: 'open', t: 'x', kind: 'ish', format: 'ofis', field: 'bank', region: 'Toshkent shahri', about: 'x', created: 1 } }; localStorage.setItem('bilga-v5', JSON.stringify(s)); })()")
    pg.reload(); pg.wait_for_timeout(900); go("#/ishlar"); print("after upgrade:", pg.locator(".jr").count())
    m = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2); m.on("pageerror", lambda e: errs.append(str(e)))
    m.goto(BASE); m.wait_for_selector(".hs"); m.wait_for_timeout(300); m.screenshot(path=f"{S}/h5-m-home.png", full_page=True); print("m scrollW", m.evaluate("document.documentElement.scrollWidth"))
    m.evaluate("location.hash='#/ishlar'"); m.wait_for_timeout(500); m.screenshot(path=f"{S}/h6-m-jobs.png", full_page=True); print("m scrollW jobs", m.evaluate("document.documentElement.scrollWidth"))
    b.close()
print("ERRORS:", errs or "none")
