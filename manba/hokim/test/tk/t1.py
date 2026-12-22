import sys, time
from playwright.sync_api import sync_playwright
B="http://localhost:8777/tk.html"
S="/home/claude/hokim/test/tk"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1366,"height":800}); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" else None)
    pg.goto(B); pg.evaluate("localStorage.clear()"); pg.goto(B)
    pg.wait_for_selector(".gsel", timeout=60000); pg.wait_for_timeout(1500)
    pg.screenshot(path=f"{S}/a-start.png")
    pg.click("[data-v=new]"); pg.wait_for_selector("[data-v=go]", timeout=20000); pg.wait_for_timeout(800)
    pg.screenshot(path=f"{S}/b-day.png")
    pg.click("[data-v=go]"); pg.wait_for_timeout(5000)
    pg.screenshot(path=f"{S}/c-incar.png")
    print("running state:", pg.evaluate("({x:TKG.PL.x,z:TKG.PL.z,busy:TKG.busy,offer:!!TKG.D.offer})"))
    pg.keyboard.press("b")
    pg.keyboard.down("ArrowUp"); pg.wait_for_timeout(3000); pg.screenshot(path=f"{S}/d-drive.png"); pg.keyboard.up("ArrowUp")
    print("after drive:", pg.evaluate("({x:TKG.PL.x.toFixed(1),z:TKG.PL.z.toFixed(1),v:(TKG.PL.v*3.6).toFixed(0),petrol:TKG.S.petrol.toFixed(2),cng:TKG.S.cng.toFixed(2)})"))
    pg.wait_for_timeout(4000); pg.screenshot(path=f"{S}/e-idle.png")
    print("ERRORS:", errs[:8] or "none"); b.close()
