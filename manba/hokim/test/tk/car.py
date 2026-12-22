import sys
from playwright.sync_api import sync_playwright
B="http://localhost:8777/tk.html?fast"
S="/home/claude/hokim/test/tk"
tag=sys.argv[1] if len(sys.argv)>1 else "x"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1000,"height":640}); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B); pg.evaluate("localStorage.clear()"); pg.goto(B)
    pg.wait_for_selector(".gsel", timeout=60000); pg.click("[data-v=new]"); pg.wait_for_selector("[data-v=go]"); pg.click("[data-v=go]")
    pg.wait_for_timeout(1200); pg.screenshot(path=f"{S}/car-{tag}-walk.png")
    pg.evaluate("TKG.sim(8)"); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelectorAll('.tk-phone,.tk-map,.tk-dash,.tk-bub,.hk-top').forEach(e=>e.style.visibility='hidden')")
    for i,(ox,oy,oz) in enumerate([(4.2,1.6,4.6),(-4.6,1.4,-4.2),(5.5,1.2,0),(0,1.5,-6.5)]):
        pg.evaluate(f"(()=>{{const c=TKG.car; c.group.updateMatrixWorld(true); const p=c.world({ox},{oy},{oz}), l=c.world(0,.85,0); TKG.camAt=[[p.x,p.y,p.z],[l.x,l.y,l.z]];}})()")
        pg.wait_for_timeout(700); pg.screenshot(path=f"{S}/car-{tag}-{i}.png")
    print("ERRORS:", errs or "none"); b.close()
