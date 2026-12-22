from playwright.sync_api import sync_playwright
B="http://localhost:8777/tk.html"
S="/home/claude/hokim/test/tk"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1000,"height":640}); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B); pg.evaluate("localStorage.clear()"); pg.goto(B)
    pg.wait_for_selector(".gsel", timeout=60000); pg.click("[data-v=new]"); pg.wait_for_selector("[data-v=go]"); pg.click("[data-v=go]")
    for i in range(6):
        pg.evaluate("TKG.sim(1.1)"); pg.wait_for_timeout(250); pg.screenshot(path=f"{S}/walk-{i}.png")
        print(i, pg.evaluate("({busy:TKG.busy, walker:TKG.car.walker.visible})"))
    print("ERRORS:", errs or "none"); b.close()
