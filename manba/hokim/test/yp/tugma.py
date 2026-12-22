# YPX: haqiqiy klaviatura va telefon tugmalari bilan haydash. python3 test/yp/tugma.py [papka]
import sys
from playwright.sync_api import sync_playwright
out=sys.argv[1] if len(sys.argv)>1 else "/tmp"
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=ARGS); ok=True
    for name,o in(("kompyuter",dict(viewport=dict(width=1280,height=760))),("telefon",dict(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,device_scale_factor=1))):
        pg=b.new_context(**o).new_page(); er=[]
        pg.on("pageerror",lambda e:er.append(str(e))); pg.on("console",lambda m:er.append(m.text) if m.type=="error" and "404" not in m.text else 0)
        pg.goto("http://localhost:8777/yp.html"); pg.wait_for_function("window.YPG&&document.querySelector('.hk-ov .gsel')",timeout=60000)
        for _ in range(4):
            if pg.evaluate("document.querySelector('.hk-ov').hidden"): break
            pg.locator(".hk-ov button.go, .hk-ov .hk-go, .hk-ov button").evaluate_all("bs=>{const b=bs.find(x=>/Yangi hafta|boshla|Boshla|Smena|chiq/i.test(x.textContent)&&!/^Chiqish$/.test(x.textContent.trim()));b&&b.click()}"); pg.wait_for_timeout(1500)
        i=lambda:pg.evaluate("(()=>{const c=YPG.PL;return [c.x,c.z,c.v,c.h].map(v=>+v.toFixed(2))})()")
        for _ in range(60):
            if pg.evaluate("YPG.sim(.5),!YPG.busy"): break
            pg.wait_for_timeout(20)
        S=lambda t:pg.evaluate(f"YPG.sim({t})") # tugma bosilgan holda o'yin vaqtini suradi
        print(name,"boshi",i())
        if name=="kompyuter":
            pg.keyboard.down("ArrowUp"); S(3); a=i(); pg.keyboard.down("ArrowLeft"); S(.6); pg.keyboard.up("ArrowLeft"); c=i(); pg.keyboard.up("ArrowUp"); pg.keyboard.down(" "); S(2); pg.keyboard.up(" "); d=i()
            pg.keyboard.press("l"); pg.keyboard.press("k"); pg.wait_for_timeout(600)
        else:
            q=lambda k:pg.locator(f".tk-touch [data-k={k}]").first
            q("gas").dispatch_event("pointerdown",{"pointerId":1}); S(3); a=i(); q("left").dispatch_event("pointerdown",{"pointerId":2}); S(.6); q("left").dispatch_event("pointerup",{"pointerId":2}); c=i(); q("gas").dispatch_event("pointerup",{"pointerId":1}); q("brake").dispatch_event("pointerdown",{"pointerId":3}); S(2); q("brake").dispatch_event("pointerup",{"pointerId":3}); d=i()
        print(" gaz",a,"\n burilish",c,"\n tormoz",d,"\n xato",er)
        pg.screenshot(path=f"{out}/tugma-{name}.png"); ok&=not er and a[2]>2 and abs(c[3]-a[3])>.02 and abs(d[2])<a[2]
    print("PASS" if ok else "FAIL")
