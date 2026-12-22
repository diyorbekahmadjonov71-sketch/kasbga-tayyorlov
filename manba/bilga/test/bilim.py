# Knowledge section, external certificates with QR reading, Bilga review, firm requirement on an Advanced programme.
from playwright.sync_api import sync_playwright
import os
B = "http://localhost:8766/index.html"; S = "/home/claude/bilga/test/shots"; os.makedirs(S, exist_ok=True)
errs = []
def login(pg, em):
    pg.evaluate("localStorage.removeItem(\u0027bilga-token\u0027)"); pg.goto(B + "#/kirish"); pg.reload(); pg.wait_for_selector("#log")
    pg.fill("#l_em", em); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    pg = b.new_page(viewport={"width": 1366, "height": 900}); pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B + "#/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(1200)
    pg.goto(B + "#/bilim"); pg.wait_for_selector(".kgrid"); print("bilim cards:", pg.locator(".kc").count(), "| ads:", pg.locator(".kad").count()); pg.screenshot(path=f"{S}/k1-bilim.png", full_page=True)
    pg.goto(B + "#/bilim?soha=it"); pg.wait_for_timeout(400); print("it filter:", pg.locator(".kc h2").all_inner_texts())
    login(pg, "talaba@bilga.demo")
    pg.goto(B + "#/dastur/p_bank_adv"); pg.wait_for_selector(".reqbox"); print("reqbox:", pg.locator(".reqbox li").all_inner_texts()); pg.screenshot(path=f"{S}/k2-req.png")
    pg.goto(B + "#/sertifikatlarim?cred=aws_ccp"); pg.wait_for_selector("#xcadd")
    pg.set_input_files("#xc_f", "/home/claude/bilga/work/test-cert.png"); pg.wait_for_function("document.getElementById(\u0027xc_qs\u0027).textContent.includes(\u0027QR\u0027)", timeout=15000); pg.wait_for_timeout(300)
    print("qr status:", pg.inner_text("#xc_qs"), "| link:", pg.input_value("#xc_l"))
    pg.screenshot(path=f"{S}/k3-add.png")
    pg.click("#xcadd button[type=submit]"); pg.wait_for_timeout(900); print("my certs:", pg.locator(".xci").all_inner_texts())
    login(pg, "admin@bilga.demo")
    pg.goto(B + "#/admin/sertifikatlar"); pg.wait_for_selector(".xcq"); print("queue:", pg.locator(".xcr").count()); pg.screenshot(path=f"{S}/k4-admin.png", full_page=True)
    # approve the AWS one (has the QR), reject one without a reason first
    card = pg.locator(".xcr", has_text="AWS"); card.locator("button[value=no]").click(); pg.wait_for_timeout(500); print("reject w/o reason:", card.locator("[data-er]").inner_text())
    card.locator("button[value=ok]").click(); pg.wait_for_timeout(900); print("queue after approve:", pg.locator(".xcr").count())
    pg.goto(B + "#/admin/reklama"); pg.wait_for_selector("#adf"); pg.fill("#ad_n", "Test o\u0027quv markazi"); pg.fill("#ad_t", "ACCA BT va MA bo\u0027yicha kurslar"); pg.fill("#ad_u", "https://example.uz"); pg.check(".xcf input[value=acca_bt]"); pg.click("#adf button[type=submit]"); pg.wait_for_timeout(800); print("ads:", pg.locator(".xci").count())
    login(pg, "bank@bilga.demo"); pg.goto(B + "#/boshqaruv/dastur/p_bank_adv"); pg.wait_for_selector("#ed"); print("firm req boxes:", pg.locator("#e_req input:checked").count(), "visible:", pg.is_visible("#e_req")); pg.screenshot(path=f"{S}/k5-firm.png")
    login(pg, "talaba@bilga.demo"); pg.goto(B + "#/profil"); pg.wait_for_timeout(800); print("profile pills:", pg.locator(".xpill").all_inner_texts())
    print("ERRORS:", errs or "none")
    b.close()
