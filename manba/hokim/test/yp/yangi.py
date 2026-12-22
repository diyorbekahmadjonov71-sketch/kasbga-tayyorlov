# YPX: kamera, kabina, chorrahadagi ishoralar va uydagi kechqurun. python3 test/yp/yangi.py [papka] [phone]
import sys,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else "/tmp/shots/yn"; os.makedirs(OUT,exist_ok=True); PH=len(sys.argv)>2 and sys.argv[2]=="phone"; ONLY=sys.argv[3] if len(sys.argv)>3 else ""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_context(viewport={"width":390,"height":844} if PH else {"width":1180,"height":680},has_touch=PH,is_mobile=PH).new_page(); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:300])); pg.on("console",lambda m:er.append(m.text[:300]) if m.type=="error" and "404" not in m.text else 0)
    pg.goto("http://localhost:8777/yp.html?lang=en"+("&touch" if PH else "")); pg.wait_for_selector(".gsel",timeout=90000); pg.wait_for_timeout(500)
    n=[0]
    # the clock is stepped by hand; the camera is stepped with it, as in the real game
    pg.evaluate("""()=>{window.adv=(s)=>{const n=Math.round(s*30);for(let i=0;i<n;i++)YPG.tick(1/30)};YPG.mute=true}""")
    def shot(name): n[0]+=1; pg.evaluate("YPG.mute=false"); pg.wait_for_timeout(500); pg.evaluate("YPG.mute=true"); pg.screenshot(path=f"{OUT}/{n[0]:02d}-{name}.png"); print(name,pg.evaluate("YPG.info().calls"),flush=True)
    def adv(s): 
        k=0
        while k<s: pg.evaluate("adv(.1)"); pg.wait_for_timeout(1); k+=.1
    if not ONLY or "w" in ONLY:
        pg.click("[data-v=new]"); pg.wait_for_timeout(300); pg.click("[data-v=go]"); adv(1.2); shot("post-1"); adv(2.5); shot("post-2"); adv(2.5); shot("post-3"); adv(1.6); shot("getin")
        for _ in range(80):
            if not pg.evaluate("YPG.busy"): break
            adv(.3)
        adv(.6); shot("outside"); pg.evaluate("YPG.setCam(1)"); pg.evaluate("YPG.keys.gas=true"); adv(3); shot("cabin"); pg.evaluate("YPG.keys.left=true;YPG.setSiren(true)"); adv(.8); shot("cabin-left"); pg.evaluate("YPG.keys.left=YPG.keys.gas=false;YPG.keys.brake=true"); adv(2); pg.evaluate("YPG.keys.brake=false;YPG.setCam(0)")
    if not ONLY or "t" in ONLY:
        pg.evaluate("document.querySelector('.hk-ov').hidden=true;YPG.jump(0,1)"); adv(.3)
        pg.evaluate("""()=>{const m=YPG.mark,P=YPG.PL,h=m.ry;m.frozen=m.parked=true;m.v=0;P.x=m.x-Math.sin(h)*8;P.z=m.z-Math.cos(h)*8;P.h=h;P.v=0;YPG.setSiren(true);adv(.2);YPG.talk()}"""); adv(.8); shot("door-open"); adv(.9); shot("step-out"); adv(1.1); shot("walk-1"); adv(1.2); shot("walk-2"); adv(3); shot("talk")
    if not ONLY or "r" in ONLY:
        pg.evaluate("document.querySelector('.hk-ov').hidden=true;YPG.jump(2,1)"); adv(.3); pg.evaluate("()=>{const g=YPG.D.stopAt;YPG.PL.x=g.x;YPG.PL.z=g.z;YPG.PL.v=0;adv(.1);YPG.act()}")
        for _ in range(40):
            if pg.evaluate("!!YPG.D.sign"): break
            adv(.3)
        adv(1); shot("reg-start"); pg.click("[data-x=x]"); adv(1.2); shot("reg-up"); adv(2.2); shot("reg-ew"); adv(2.6); shot("reg-ew2"); pg.click("[data-x=z]"); adv(1.3); shot("reg-turn"); adv(3); shot("reg-ns")
    if not ONLY or "h" in ONLY:
        pg.evaluate("YPG.mute=false;document.querySelector('.hk-ov').hidden=true;document.querySelector('.yp-talk').hidden=true;void YPG.homeEvening(0)"); pg.wait_for_timeout(9000); pg.screenshot(path=f"{OUT}/h1.png"); pg.wait_for_selector(".yp-talk [data-i]",timeout=120000); pg.wait_for_timeout(5000); pg.screenshot(path=f"{OUT}/h2.png"); pg.click(".yp-talk [data-i='0']"); pg.wait_for_timeout(4000); pg.screenshot(path=f"{OUT}/h3.png")
    print("xato:",er or "yo'q"); b.close()
