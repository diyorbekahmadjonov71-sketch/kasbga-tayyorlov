# Povorotnik va signal tugmalari (shradar.js): ko'rinadi, sichqoncha, barmoq va klaviatura bilan ishlaydi, 1-kun kartasida yo'riqnoma bor. Taksi va YPX.
# Oldin: node build-taksi.mjs va node build-ypx.mjs, test/pages/*.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777. PORT, OUT (rasmlar papkasi).
import os
from playwright.sync_api import sync_playwright
PORT = os.environ.get("PORT", "8777"); OUT = os.environ.get("OUT", "/tmp/tk"); os.makedirs(OUT, exist_ok=True)
A=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]
ok=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=A)
    for o,G,lang,vw,vh,mob in (("tk","TKG","ru",1280,720,False),("tk","TKG","uz",844,390,True),("yp","YPG","uz",1280,720,False),("yp","YPG","ru",390,844,True)):
        c=b.new_context(viewport={"width":vw,"height":vh},has_touch=mob,is_mobile=mob); g=c.new_page(); er=[]; g.on("pageerror",lambda e:er.append(str(e)[:200])); J=g.evaluate
        g.goto(f"http://localhost:{PORT}/{o}.html?lang={lang}&fast"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]",timeout=300000); J(G+".mute=true"); J("document.querySelector('[data-v=new]').click()")
        for _ in range(900):
            if J("!!document.querySelector('[data-v=go]')"): break
            J(G+".sim(.1)"); g.wait_for_timeout(5)
        g.wait_for_timeout(900); g.screenshot(path=f"{OUT}/povorot-{o}-{lang}.png"); how=J("!!document.querySelector('.md .how')"); J("document.querySelector('[data-v=go]').click()")
        for _ in range(900):
            if not J(G+".busy"): break
            J(G+".sim(.1)"); g.wait_for_timeout(5)
        for _ in range(20): J(G+".sim(.1)")
        J(G+".shotNow()")
        q=g.locator(".tk-hn").bounding_box(); x,y=q["x"]+q["width"]/2,q["y"]+q["height"]/2; new=J("document.querySelectorAll('.tk-tl.new').length")
        J(f"document.elementFromPoint({x},{y}).closest('.tk-hn')!==null") or ok.append(False)
        g.mouse.move(x,y); g.mouse.down(); J(G+".sim(.4)"); J(G+".sim(.4)"); a=J(G+".aids.hornOn"); g.mouse.up(); J(G+".sim(.4)"); J(G+".sim(.2)"); b1=J(G+".aids.hornOn")
        g.keyboard.down("KeyH"); J(G+".sim(.1)"); k=J(G+".aids.hornOn"); g.keyboard.up("KeyH"); J(G+".sim(.1)"); k2=J(G+".aids.hornOn")
        g.click(".tk-tl[data-tl='2']"); s=J(G+".blink.side"); g.click(".tk-tl[data-tl='2']"); s0=J(G+".blink.side"); g.keyboard.press("Comma"); s1=J(G+".blink.side"); g.keyboard.press("Comma")
        bir=[g.locator(f".tk-tl[data-tl='{i}']").bounding_box() for i in (1,2)]; r=[how,new==3,a,not b1,k,not k2,s==2,s0==0,s1==1,all(q["width"]>=44 and q["x"]>=0 and q["x"]+q["width"]<=vw for q in bir+[g.locator(".tk-hn").bounding_box()])]; print(o,lang,vw,r,er[:2]); ok.append(all(r) and not er); c.close()
    b.close(); print("PASS" if all(ok) else "FAIL")
