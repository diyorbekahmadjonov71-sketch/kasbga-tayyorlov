# Collects every text the interface shows (all roles, main pages) for translation work.
import json, re, sys
from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8766/"; seen = {}
JS = """() => { const out = []; const skip = n => n.closest && n.closest('script,style,textarea,[translate=no]');
 const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
 while ((n = w.nextNode())) { const p = n.parentElement; if (!p || skip(p)) continue; const t = n.nodeValue.replace(/\\s+/g, ' ').trim(); if (t) out.push(t); }
 document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e => ['placeholder','aria-label','title'].forEach(a => { const v = e.getAttribute(a); if (v && v.trim()) out.push(v.trim()); }));
 return out; }"""
with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome"); pg = br.new_page(viewport={"width": 1360, "height": 900}); pg.on("dialog", lambda d: d.dismiss())
    def grab(h, wait=700):
        pg.goto(B + h); pg.wait_for_timeout(wait)
        for t in pg.evaluate(JS): seen[t] = seen.get(t, 0) + 1
    def login(em):
        pg.evaluate("localStorage.removeItem('bilga-token')"); pg.goto(B + "#/kirish"); pg.wait_for_selector("#log"); pg.fill("#l_em", em); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
    guest = ["", "#/firmalar", "#/bosqichlar", "#/ishlar", "#/keyslar", "#/biz-haqimizda", "#/hamkorlar", "#/oyinlar", "#/sohalar", "#/tekshir", "#/kirish", "#/royxat", "#/firma-royxat", "#/sinov", "#/dastur/p_bank", "#/dastur/p_bank_pro", "#/firma/f_bank", "#/vakansiya/x_1", "#/keys/kredit", "#/soha/bank", "#/nope"]
    from_data = json.load(open("/tmp/ids.json"))
    for h in guest + ["#/keys/" + c for c in from_data["cases"]] + ["#/soha/" + f for f in from_data["fields"]] + ["#/dastur/" + x for x in from_data["progs"]] + ["#/vakansiya/" + j for j in from_data["jobs"]]: grab(h)
    grab("#/?v=2"); grab("#/?v=3")
    pg.goto(B + "#/royxat"); pg.wait_for_selector("#reg"); pg.fill("#r_ism", "Test"); pg.fill("#r_fam", "Testov"); pg.fill("#r_em", "t@t.uz")
    try:
        pg.fill("#r_pw", "12345678"); pg.click("#reg button[type=submit]"); pg.wait_for_timeout(500)
        for t in pg.evaluate(JS): seen[t] = seen.get(t, 0) + 1
        pg.click("#reg button[type=submit]"); pg.wait_for_timeout(500)
        for t in pg.evaluate(JS): seen[t] = seen.get(t, 0) + 1
    except Exception as e: print("reg steps:", str(e)[:80])
    login("talaba@bilga.demo")
    for h in ["#/kabinet", "#/tavsiya", "#/profil", "#/xabarlar", "#/sozlamalar", "#/qabul/boshlash/r_bank_pro", "#/qabul/boshlash/r_bank_adv", "#/keys/kofe/1", "#/ish/" ]: grab(h)
    ens = pg.evaluate("Object.values(JSON.parse(localStorage.getItem('bilga-v5')).enr).filter(e=>e.uid===Object.values(JSON.parse(localStorage.getItem('bilga-v5')).users).find(u=>u.email==='talaba@bilga.demo').id).map(e=>e.id)")
    for e in ens: grab("#/ish/" + e); grab("#/ish/" + e + "/1"); grab("#/ish/" + e + "/4")
    certs = pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('bilga-v5')).certs)")
    for c in certs[:2]: grab("#/sertifikat/" + c); grab("#/tekshir/" + c)
    pg.on("dialog", lambda d: d.accept())
    pg.goto(B + "#/qabul/boshlash/r_bank_pro"); pg.wait_for_selector("#xstart"); pg.check("#xs_ok"); pg.click("#xstart button[type=submit]"); pg.wait_for_selector("#exam"); pg.wait_for_timeout(1200)
    for t in pg.evaluate(JS): seen[t] = seen.get(t, 0) + 1
    pg.fill("#xtxt", "x" * 320); pg.click("#exam button[type=submit]"); pg.wait_for_timeout(1000)
    for t in pg.evaluate(JS): seen[t] = seen.get(t, 0) + 1
    exams = pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('bilga-v5')).exams)")
    login("bank@bilga.demo")
    for h in ["#/boshqaruv", "#/boshqaruv/nomzodlar", "#/boshqaruv/tekshiruv", "#/boshqaruv/ishlar", "#/boshqaruv/vakansiya/yangi", "#/boshqaruv/dastur/yangi", "#/boshqaruv/firma", "#/boshqaruv/bazasi", "#/baholash"] + ["#/baholash/" + x for x in exams]: grab(h)
    enb = pg.evaluate("Object.values(JSON.parse(localStorage.getItem('bilga-v5')).enr).filter(e=>e.firmId==='f_bank').map(e=>e.id)")
    for e in enb[:2]: grab("#/boshqaruv/ish/" + e); grab("#/boshqaruv/tekshiruv/" + e + "/0")
    grab("#/boshqaruv/dastur/p_bank"); grab("#/boshqaruv/arizalar/x")
    login("admin@bilga.demo")
    for h in ["#/admin", "#/admin/firmalar", "#/admin/moderatsiya", "#/admin/qabul", "#/admin/qabul/r_bank_pro", "#/admin/qabul/r_it_adv", "#/admin/ishlar", "#/admin/foydalanuvchilar", "#/admin/sorovlar", "#/baholash"]: grab(h)
    m = br.new_page(viewport={"width": 390, "height": 844}); m.goto(B); m.wait_for_timeout(600)
    for t in m.evaluate(JS): seen[t] = seen.get(t, 0) + 1
json.dump(seen, open("/tmp/strings.json", "w"), ensure_ascii=False, indent=0)
print(len(seen), "unique strings,", sum(len(k) for k in seen), "chars")
