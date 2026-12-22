# Crawls main pages in Russian and English and lists text that still looks Uzbek.
import json, re, sys
from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8766/"; out = {"ru": {}, "en": {}}; errs = []
UZ = re.compile(r"[ʻʼ]|\b(va|bilan|uchun|boʻyicha|bo'yicha|kerak|yoki|emas|qiling|ta|ning|dagi|lar|sizning|qilish|haqida|boʻlishi|qanday|nima|yangi|hali)\b", re.I)
JS = """() => { const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
 while ((n = w.nextNode())) { const p = n.parentElement; if (!p || p.closest('script,style,textarea,[translate=no],.notr')) continue; const t = n.nodeValue.replace(/\\s+/g, ' ').trim(); if (t) out.push(t); }
 document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e => ['placeholder','aria-label','title'].forEach(a => { const v = e.getAttribute(a); if (v) out.push(v.trim()); })); out.push(document.title); return out; }"""
with sync_playwright() as p:
    br = p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for lang in ["ru", "en"]:
        pg = br.new_page(viewport={"width": 1360, "height": 900}); pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("dialog", lambda d: d.dismiss())
        pg.goto(B); pg.evaluate(f"localStorage.setItem('bilga-lang', '{lang}')")
        def grab(h):
            pg.goto(B + h); pg.wait_for_timeout(800)
            for t in pg.evaluate(JS):
                if UZ.search(t): out[lang].setdefault(t, h)
        for h in ["", "#/?v=2", "#/?v=3", "#/firmalar", "#/bosqichlar", "#/ishlar", "#/keyslar", "#/biz-haqimizda", "#/hamkorlar", "#/royxat/ish-beruvchi", "#/oyinlar", "#/sohalar", "#/tekshir", "#/kirish", "#/royxat", "#/firma-royxat", "#/sinov", "#/dastur/p_bank", "#/dastur/p_bank_pro", "#/firma/f_bank", "#/vakansiya/x_1", "#/soha/bank", "#/bilim", "#/dastur/p_bank_adv"]: grab(h)
        pg.evaluate("localStorage.removeItem('bilga-token')"); pg.goto(B + "#/kirish"); pg.wait_for_selector("#log"); pg.fill("#l_em", "talaba@bilga.demo"); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
        for h in ["#/kabinet", "#/tavsiya", "#/profil", "#/xabarlar", "#/sozlamalar", "#/qabul/boshlash/r_bank_pro", "#/sertifikatlarim", "#/bilim", "#/dastur/p_bank_adv"]: grab(h)
        pg.evaluate("localStorage.removeItem('bilga-token')"); pg.goto(B + "#/kirish"); pg.wait_for_selector("#log"); pg.fill("#l_em", "bank@bilga.demo"); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
        for h in ["#/boshqaruv", "#/boshqaruv/nomzodlar", "#/boshqaruv/tekshiruv", "#/baholash", "#/boshqaruv/bazasi", "#/boshqaruv/ishlar", "#/boshqaruv/dastur/p_bank_adv"]: grab(h)
        pg.evaluate("localStorage.removeItem('bilga-token')"); pg.goto(B + "#/kirish"); pg.wait_for_selector("#log"); pg.fill("#l_em", "admin@bilga.demo"); pg.fill("#l_pw", "bilga2026"); pg.click("#log button[type=submit]"); pg.wait_for_timeout(900)
        for h in ["#/admin", "#/admin/qabul", "#/admin/qabul/r_bank_pro", "#/admin/firmalar", "#/admin/sertifikatlar", "#/admin/sertifikatlar?hammasi=1", "#/admin/reklama"]: grab(h)
        pg.screenshot(path=f"/home/claude/bilga/test/shots/l-{lang}-admin.png")
json.dump(out, open("/tmp/i18n/left.json", "w"), ensure_ascii=False, indent=1)
for lang in out: print(lang, len(out[lang]), "texts still Uzbek-looking")
print("ERRORS:", errs or "none")
