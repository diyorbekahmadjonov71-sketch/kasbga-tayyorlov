from playwright.sync_api import sync_playwright
B="http://localhost:8777/tk.html?fast"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":900,"height":600}); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(B); pg.evaluate("localStorage.clear()"); pg.goto(B)
    pg.wait_for_selector(".gsel", timeout=60000); pg.click("[data-v=new]"); pg.wait_for_selector("[data-v=go]"); pg.click("[data-v=go]"); pg.wait_for_timeout(2000)
    pg.evaluate('(()=>{const s=TKG.city.stations.find(q=>q.kind=="benzin"); TKG.PL.x=s.x; TKG.PL.z=s.z+4; TKG.PL.h=Math.PI/2; TKG.PL.v=0;})()')
    pg.evaluate("TKG.sim(.3)")
    print("run?", pg.evaluate("[TKG.busy, document.querySelector('.hk-ov').hidden]"))
    pg.evaluate("setTimeout(()=>TKG.act()); 0"); pg.wait_for_timeout(1500)
    print("after act ov hidden:", pg.evaluate("document.querySelector('.hk-ov').hidden"), pg.evaluate("document.querySelector('.hk-ov').innerText.slice(0,200)"))
    print("ERR", errs)
    b.close()
