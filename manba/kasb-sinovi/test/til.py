# MyNextJob tili: birinchi ochilganda so'raladi, eslab qolinadi, o'yinga o'tadi; 11 kartochka uch tilda to'rt ekranda sig'adi va tarjimasiz qolmagan.
# Oldin: yig'ilgan docs/ da python3 -m http.server 8766. PORT, OUT (rasmlar papkasi).
import os; PORT = os.environ.get("PORT", "8766"); OUT = os.environ.get("OUT", "/tmp/til"); os.makedirs(OUT, exist_ok=True)
from playwright.sync_api import sync_playwright
import re, json
A=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]; U=f"http://localhost:{PORT}/oyinlar/index.html"; ok=[]
def ch(n,v): ok.append(bool(v)); print("OK  " if v else "XATO", n)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=A)
    for nom,vw,vh,mob in (("d",1280,720,False),("t",844,390,True),("v",390,844,True),("k",360,640,True)):
        for i,l in enumerate(("uz","ru","en")):
            c=b.new_context(viewport={"width":vw,"height":vh},has_touch=mob,is_mobile=mob,locale={"uz":"uz-UZ","ru":"ru-RU","en":"en-US"}[l]); c.route("**/gc.zgo.at/**",lambda r:r.abort()); g=c.new_page(); er=[]; g.on("pageerror",lambda e:er.append(str(e)[:200])); J=g.evaluate
            g.goto(U); g.wait_for_selector(".lgq"); g.wait_for_timeout(350)
            ch(f"{nom} {l}: oyna chiqdi, brauzer tili tanlangan", J("document.activeElement.dataset.i")==str(i)); q=[x.bounding_box() for x in g.locator(".lgq-b button").all()]; ch(f"{nom} {l}: uchala tugma ekranda", all(z["x"]>=0 and z["y"]>=0 and z["x"]+z["width"]<=vw and z["y"]+z["height"]<=vh for z in q))
            if l=="en": g.screenshot(path=f"{OUT}/til_{nom}_oyna.png")
            g.click(f".lgq [data-i='{i}']"); g.wait_for_timeout(250); ch(f"{nom} {l}: yopildi va saqlandi", J("!document.querySelector('.lgq') && localStorage.getItem('bilga-lang')")==l and J("document.documentElement.lang")==l)
            bad=[]; kir=0
            for k in range(11):
                J(f"document.querySelector('.mnj-t[data-v=\"{k}\"]').click()"); g.wait_for_timeout(700 if k else 60)
                t=J("document.getElementById('ringInfo').innerText"); over=J("""[...document.querySelectorAll('.mnj-in *, header *')].filter(e=>e.children.length===0 && e.scrollWidth>e.clientWidth+1 && e.clientWidth>0 && getComputedStyle(e).overflow!=='visible').map(e=>e.className+':'+e.textContent.slice(0,40))""")
                if over: bad.append((k,over[:3]))
                if l!="ru" and re.search("[а-яё]",t,re.I): bad.append((k,"kirill"))
                if l=="ru" and len(re.findall("[а-яё]",t,re.I))<200: bad.append((k,"tarjima yo'q"))
                if l=="en" and re.search(r"[oOgG]ʻ(?!m\b|iston)",t): bad.append((k,"o'zbekcha qoldi",re.findall(r"\S*[oOgG]ʻ\S*",t)[:4]))
                if k in (0,9): g.screenshot(path=f"{OUT}/til_{nom}_{l}_{k}.png")
            w=J("document.documentElement.scrollWidth"); ch(f"{nom} {l}: 11 kartochka joyida {bad}", not bad and w<=vw)
            g.click(".tnav [data-a=prof]"); g.wait_for_timeout(200); g.screenshot(path=f"{OUT}/til_{nom}_{l}_prof.png"); g.reload(); g.wait_for_timeout(500); ch(f"{nom} {l}: qayta ochilganda so'ralmaydi", not J("!!document.querySelector('.lgq')"))
            j={"uz":1,"ru":2,"en":0}[l]; g.click(f"#lgs [data-v='{j}']"); g.wait_for_timeout(150); ch(f"{nom} {l}: sarlavhadagi tugma tilni almashtiradi", J("localStorage.getItem('bilga-lang')")==("uz","ru","en")[j] and not er); c.close()
    # direct link: first the language, then the game in that language; from Bilga with a language: no question
    c=b.new_context(viewport={"width":1280,"height":720}); c.route("**/gc.zgo.at/**",lambda r:r.abort()); g=c.new_page(); g.goto(U+"#p&kasb=taksi"); g.wait_for_selector(".lgq"); g.wait_for_timeout(500); ch("havola: avval til", not g.evaluate("!!document.querySelector('.tk')")); g.click(".lgq [data-i='2']"); g.wait_for_selector(".md.start",timeout=120000); ch("havola: o'yin inglizcha ochildi", "Taxi driver" in g.inner_text(".md.start h2")); c.close()
    c=b.new_context(viewport={"width":1280,"height":720}); c.add_init_script("localStorage.setItem('bilga-lang','ru')"); c.route("**/gc.zgo.at/**",lambda r:r.abort()); g=c.new_page(); g.goto(U+"#p&kasb=sudya"); g.wait_for_selector(".md.start",timeout=120000); ch("Bilga'dan: so'ralmaydi, ruscha", "Судья" in g.inner_text(".md.start h2")); c.close()
    b.close(); print("PASS" if all(ok) else "FAIL", len(ok), "tekshiruv")
