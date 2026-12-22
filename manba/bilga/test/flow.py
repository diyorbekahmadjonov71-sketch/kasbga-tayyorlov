# Full browser walk through the Bilga demo: student, firm mentor, administrator.
import sys, time, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8766/index.html"
SHOTS = "/home/claude/bilga/test/shots"
import os; os.makedirs(SHOTS, exist_ok=True)
errs = []
LONG = "Men agronomiya yo'nalishida o'qiyman va suv tejash texnologiyalariga qiziqaman. Bu dasturda fermer bilan ishlashni o'rganmoqchiman, chunki oilamiz ham bog'dorchilik bilan shug'ullanadi va men amaliy tajriba olishni xohlayman. Natijani raqamlar bilan ko'rsataman va xulosa yozaman."
def run():
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = b.new_page(viewport={"width": 1280, "height": 900})
        pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)))
        pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" and "fonts" not in m.text else None)
        pg.on("dialog", lambda d: d.accept())
        def goto(h): pg.evaluate(f"location.hash={json.dumps(h)}"); pg.wait_for_timeout(350)
        def shot(n, full=False): pg.screenshot(path=f"{SHOTS}/{n}.png", full_page=full)
        def h1(): return pg.locator("main h1").first.inner_text()
        pg.goto(BASE); pg.wait_for_selector(".hs", timeout=20000); shot("01-home")
        # --- student registers
        goto("#/royxat"); shot("01b-royxat1")
        pg.fill("#r_ism", "Jasur"); pg.fill("#r_fam", "Toshmatov"); pg.fill("#r_em", "jasur@bilga.demo"); pg.fill("#r_pw", "parol12345")
        pg.click("#reg button[type=submit]"); pg.wait_for_selector("#r_uni", timeout=5000)
        pg.fill("#r_uni", "Samarqand davlat universiteti"); pg.fill("#r_maj", "Agronomiya"); pg.select_option("#r_kurs", "3"); pg.select_option("#r_vil", "Surxondaryo viloyati"); shot("01c-royxat2")
        pg.click("#reg button[type=submit]"); pg.wait_for_selector("#r_ok", timeout=5000)
        pg.check("input[name=r_int][value=biznes]"); pg.check("#r_con")
        pg.click("#reg button[type=submit]"); pg.wait_for_timeout(300)
        print("consent error:", pg.locator("#er").inner_text())
        pg.click("[data-a=rgback]"); pg.wait_for_selector("#r_uni"); print("kept on back:", pg.input_value("#r_uni")); pg.click("#reg button[type=submit]"); pg.wait_for_selector("#r_ok")
        print("interest kept:", pg.is_checked("input[name=r_int][value=biznes]"))
        pg.check("#r_ok"); pg.click("#reg button[type=submit]"); pg.wait_for_selector("text=Xush kelibsiz", timeout=10000)
        shot("02-tavsiya")
        first = pg.locator(".pc h3").first.inner_text(); print("top recommendation:", first)
        goto("#/dastur/p_agro"); shot("03-dastur")
        pg.click("[data-a=apply]"); pg.wait_for_selector("#tk", timeout=8000); print("after apply:", pg.evaluate("location.hash"))
        pg.fill("#ans", LONG); pg.click("#send"); pg.wait_for_timeout(500); shot("04-sent")
        goto("#/ish/" + pg.evaluate("location.hash.split('/')[2]")); shot("05-workspace", True)
        enr = pg.evaluate("location.hash.split('/')[2]")
        goto(f"#/ish/{enr}/1"); pg.fill("#ans", "3,11"); pg.click("[data-a=answer]"); pg.wait_for_timeout(400)
        print("num feedback:", pg.locator(".fb").first.inner_text()[:40])
        goto(f"#/ish/{enr}/2"); pg.click("label.opt >> nth=0"); pg.click("[data-a=answer]"); pg.wait_for_timeout(400)
        goto(f"#/ish/{enr}/3"); pg.fill("#ans", LONG); pg.click("#send"); pg.wait_for_timeout(400)
        goto(f"#/ish/{enr}/4"); pg.fill("#ans", LONG); pg.click("#send"); pg.wait_for_timeout(400); shot("06-task-pending")
        goto("#/kabinet"); shot("07-kabinet", True)
        goto("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(400)
        # --- firm mentor reviews
        goto("#/sinov"); pg.click("[data-em='agro@bilga.demo']"); pg.wait_for_selector("text=Tekshirish navbati", timeout=8000); shot("08-firm-home", True)
        goto("#/boshqaruv/tekshiruv"); n = pg.locator("main a.btn.pri").count(); print("queue:", n)
        if not n: print(pg.locator("main").inner_text()[:600]); shot("err-queue", True)
        for k in range(3):
            if k == 0: pg.locator("main a.btn.pri").first.click()
            pg.wait_for_selector("#rev", timeout=6000)
            boxes = pg.locator("#rev [data-r]"); 
            for j in range(boxes.count() - (1 if k == 1 else 0)): boxes.nth(j).check()
            if k == 0: shot("09-review", True)
            pg.fill("#rv_c", "Yaxshi ish, raqamlar bilan asoslangan."); pg.click("#rev button[type=submit]"); pg.wait_for_timeout(600)
        goto("#/boshqaruv/nomzodlar"); shot("10-candidates")
        pg.click("a[href^='#/boshqaruv/ish/'] >> nth=0"); pg.wait_for_selector("#inv"); pg.click("#inv button"); pg.wait_for_timeout(500); shot("11-invited")
        goto("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(300)
        # --- student sees result
        goto("#/kirish"); pg.fill("#l_em", "jasur@bilga.demo"); pg.fill("#l_pw", "parol12345"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(700)
        print("unread bell:", pg.locator(".bell b").inner_text() if pg.locator(".bell b").count() else 0)
        goto(f"#/ish/{enr}"); shot("12-done", True)
        cert = pg.locator("a:has-text('Sertifikat')").first.get_attribute("href"); print("cert:", cert)
        goto(cert); shot("13-cert")
        goto("#/profil"); pg.wait_for_selector(".pass"); shot("14-profile", True)
        goto("#/xabarlar"); shot("15-notes")
        goto("#/keys/budjet/1"); pg.fill("#ans", "9"); pg.click("[data-a=answer]"); pg.wait_for_timeout(400); print("case:", pg.locator(".fb").first.inner_text()[:30])
        goto("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(300)
        # --- admin adds a firm, firm employee joins, builds a program, admin approves
        goto("#/sinov"); pg.click("[data-em='admin@bilga.demo']"); pg.wait_for_timeout(700); shot("16-admin")
        goto("#/admin/firmalar"); pg.fill("#n_n", "Ipak Yo'li Kompyuter"); pg.fill("#n_k", "IT kompaniya"); pg.check("input[name=n_f][value=it]")
        pg.fill("#n_a", "Dasturiy ta'minot va ma'lumotlar tahlili."); pg.fill("#n_no", "17/2026"); pg.fill("#n_d", "2026-12-17"); pg.fill("#n_u", "2027-12-17")
        pg.click("#fnew button"); pg.wait_for_selector(".code-big"); code = pg.locator(".code-big").first.inner_text(); print("code:", code); shot("17-code")
        goto("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(300)
        goto("#/firma-royxat"); pg.fill("#f_code", code.lower()); pg.fill("#f_ism", "Dilshod"); pg.fill("#f_fam", "Rahimov"); pg.fill("#f_pos", "HR"); pg.fill("#f_em", "hr@ipak.uz"); pg.fill("#f_pw", "parol12345")
        pg.click("#freg button[type=submit]"); pg.wait_for_selector("text=Tekshirish navbati", timeout=8000)
        goto("#/boshqaruv/dastur/yangi"); pg.fill("#e_t", "Ma'lumotlar tahlili stajirovkasi"); pg.fill("#e_a", "Uch haftada real ma'lumotlar bilan ishlash, hisobot va taqdimot tayyorlash.")
        pg.click("[data-a=tpl]"); pg.wait_for_timeout(400); print("tasks after template:", pg.locator("fieldset.tk").count())
        pg.click("[data-a=tadd]"); pg.wait_for_timeout(300); last = pg.locator("fieldset.tk").last
        last.locator("[data-f=qk]").select_option("num"); pg.wait_for_timeout(300); last = pg.locator("fieldset.tk").last
        last.locator("[data-f=t]").fill("Konversiya"); last.locator("[data-f=brief]").fill("1000 tashrifdan 37 tasi xarid qildi."); last.locator("[data-f=qp]").fill("Konversiya necha foiz?"); last.locator("[data-f=a]").fill("3,7"); last.locator("[data-f=unit]").fill("%")
        last.locator("[data-a=madd][data-k=table]").click(); pg.wait_for_timeout(300); last = pg.locator("fieldset.tk").last
        last.locator("[data-m=grid]").fill("Ko'rsatkich; Qiymat\nTashriflar; 1000\nXaridlar; 37"); shot("18-editor", True)
        pg.click("#ed button[type=submit]"); pg.wait_for_timeout(700); print("after save:", pg.evaluate("location.hash"), pg.locator("#er").inner_text() if pg.locator("#er").count() else "")
        pg.click("[data-a=psubmit]"); pg.wait_for_timeout(500)
        goto("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(300)
        goto("#/sinov"); pg.click("[data-em='admin@bilga.demo']"); pg.wait_for_timeout(600)
        goto("#/admin/moderatsiya"); shot("19-moderation"); pg.click("form[data-mod] button[data-ok='1']"); pg.wait_for_timeout(500)
        goto("#/firmalar"); pg.select_option("#ff_f", "it"); pg.wait_for_timeout(400); print("IT programs:", pg.locator(".pgrid").first.locator("h3").all_inner_texts())
        goto("#/sozlamalar"); pg.click("[data-a=out]"); pg.wait_for_timeout(300)
        # --- the sample student on a phone
        m = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2); m.on("pageerror", lambda e: errs.append("m pageerror: " + str(e)))
        m.goto(BASE + "#/sinov"); m.wait_for_selector("[data-em]"); m.click("[data-em='talaba@bilga.demo']"); m.wait_for_timeout(800)
        m.screenshot(path=f"{SHOTS}/20-m-kabinet.png", full_page=True); print("m scrollW:", m.evaluate("document.documentElement.scrollWidth"))
        m.evaluate("location.hash='#/profil'"); m.wait_for_timeout(600); m.screenshot(path=f"{SHOTS}/21-m-profile.png", full_page=True); print("m scrollW profile:", m.evaluate("document.documentElement.scrollWidth"))
        b.close()
run()
print("ERRORS:", errs or "none")
