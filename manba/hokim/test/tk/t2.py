import sys, json
from playwright.sync_api import sync_playwright
B="http://localhost:8777/tk.html?fast"
S="/home/claude/hokim/test/tk"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1366,"height":800}); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" and "404" not in m.text else None)
    pg.goto(B); pg.evaluate("localStorage.clear()"); pg.goto(B)
    pg.wait_for_selector(".gsel", timeout=60000)
    pg.click("[data-g=f]"); pg.wait_for_timeout(300); pg.click("[data-v=new]"); pg.wait_for_selector("[data-v=go]"); pg.click("[data-v=go]")
    pg.wait_for_timeout(2500)
    fps = pg.evaluate("new Promise(r=>{let n=0;const t0=performance.now();const f=()=>{n++; if(performance.now()-t0<2000) requestAnimationFrame(f); else r(n/2)};requestAnimationFrame(f)})")
    print("fps", fps, pg.evaluate("TKG.info()"))
    pg.evaluate("TKG.toggleBelt()")
    pg.evaluate("TKG.sim(2.5,{gas:true})"); pg.wait_for_timeout(2500)
    print("pos", pg.evaluate("({x:TKG.PL.x.toFixed(1),z:TKG.PL.z.toFixed(1),kmh:(TKG.PL.v*3.6).toFixed(0)})"))
    pg.screenshot(path=f"{S}/f-chase.png")
    # an order end to end
    pg.evaluate("TKG.D.offerT=0; TKG.sim(.2)")
    print("offer", pg.evaluate("TKG.D.offer && {food:TKG.D.offer.food, price:TKG.D.offer.price, d:TKG.D.offer.d.toFixed(0)}"))
    pg.screenshot(path=f"{S}/g-offer.png")
    pg.evaluate("TKG.accept()")
    pg.evaluate("(()=>{const o=TKG.D.order; TKG.PL.x=o.from.x; TKG.PL.z=o.from.z; TKG.PL.h=Math.atan2(o.from.hx,o.from.hz); TKG.PL.v=0;})()")
    pg.evaluate("TKG.sim(1)"); pg.wait_for_timeout(600); pg.evaluate("TKG.sim(1)")
    print("after board", pg.evaluate("TKG.D.order && TKG.D.order.st"))
    pg.wait_for_timeout(1500); pg.screenshot(path=f"{S}/h-board.png")
    pg.evaluate("(()=>{const o=TKG.D.order; TKG.PL.x=o.to.x; TKG.PL.z=o.to.z; TKG.PL.h=Math.atan2(o.to.hx,o.to.hz); TKG.PL.v=0;})()")
    pg.evaluate("TKG.sim(1)"); pg.wait_for_timeout(600); pg.evaluate("TKG.sim(1)"); pg.wait_for_timeout(600)
    print("money", pg.evaluate("({gross:TKG.D.gross, comm:Math.round(TKG.D.comm), trips:TKG.D.trips, order:!!TKG.D.order, rating:TKG.S.rating.toFixed(3)})"))
    pg.screenshot(path=f"{S}/i-paid.png")
    # radar
    pg.evaluate('(()=>{const r=TKG.city.radars[0]; const sg=r.seg; if(sg.ax=="x"){TKG.PL.x=r.x-14;TKG.PL.z=sg.c+3.5;TKG.PL.h=Math.PI/2}else{TKG.PL.x=sg.c-3.5;TKG.PL.z=r.z-14;TKG.PL.h=0} TKG.PL.v=26;})()')
    pg.evaluate("TKG.sim(1,{gas:true})")
    print("fines", pg.evaluate("TKG.D.fines.map(f=>f.id+':'+f.sum)"))
    pg.wait_for_timeout(500); pg.screenshot(path=f"{S}/j-fine.png")
    # refuel at the benzin station
    pg.evaluate('(()=>{const s=TKG.city.stations.find(q=>q.kind=="benzin"); TKG.PL.x=s.x; TKG.PL.z=s.z+4; TKG.PL.h=Math.PI/2; TKG.PL.v=0;})()')
    pg.evaluate("TKG.sim(.3)"); pg.wait_for_timeout(500)
    print("station dbg", pg.evaluate('(()=>{const s=TKG.city.stations.find(q=>q.kind=="benzin"); return {pl:[TKG.PL.x.toFixed(1),TKG.PL.z.toFixed(1),TKG.PL.v.toFixed(2)], st:[s.x0,s.x1,s.z0,s.z1], busy:TKG.busy, ov:document.querySelector(".hk-ov").hidden}})()'))
    pg.evaluate("setTimeout(()=>TKG.act()); 0"); pg.wait_for_selector(".opts button", timeout=5000); pg.screenshot(path=f"{S}/k-fuel.png")
    before=pg.evaluate("TKG.S.petrol")
    pg.click(".opts button[data-v='20']"); pg.wait_for_timeout(500); pg.evaluate("TKG.sim(3)"); pg.wait_for_timeout(800)
    print("petrol", before, "->", pg.evaluate("TKG.S.petrol.toFixed(1)"), "fuel paid", pg.evaluate("TKG.D.fuel"))
    pg.evaluate("TKG.D.t=241; TKG.sim(.5)"); pg.wait_for_timeout(2500)
    pg.screenshot(path=f"{S}/l-dayend.png")
    print("day end modal:", pg.locator(".md h2").first.inner_text() if pg.locator(".md h2").count() else None)
    print("ERRORS:", errs[:8] or "none"); b.close()
