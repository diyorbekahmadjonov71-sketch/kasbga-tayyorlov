# Traffic in the centre and on the outskirts, the hokim's Malibu, school buses
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1100,'height':660})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_selector('.hk-walk:not([hidden]) .wk-l button',timeout=60000)
    pg.evaluate("()=>{HK_W.setWeather(null); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none')}")
    pg.wait_for_timeout(2500); pg.screenshot(path='test/o/CAR_malibu.png')
    print(pg.evaluate("()=>{const T=HK_W._traffic; const m={}; T.forEach(c=>{const md=c.g.userData.model; const u=Math.hypot(c.g.position.x, c.g.position.z*1.1)<16?'in':'out'; m[u+':'+md]=(m[u+':'+md]||0)+1}); return JSON.stringify(m)}"))
    pg.evaluate("()=>{HK_W.walk.stop(); HK_W.setSchoolBuses(3); HK_W._sim(300,.1)}")
    for name,(tx,tz,cx,cy,cz) in [('centre',(0,0,3,2.4,4.5)),('outskirts',(-27,0,-24,2.4,4.5))]:
        pg.evaluate(f"()=>{{const W=HK_W; W.controls.target.set({tx},0,{tz}); W.camera.position.set({cx},{cy},{cz}); W.camera.lookAt({tx},0,{tz}); W.controls.update();}}")
        pg.wait_for_timeout(2500); pg.screenshot(path=f'test/o/CAR_{name}.png')
    print(pg.evaluate("()=>{const T=HK_W._traffic; const m={}; T.forEach(c=>{const md=c.g.userData.model; const u=Math.hypot(c.g.position.x, c.g.position.z*1.1)<16?'in':'out'; m[u+':'+md]=(m[u+':'+md]||0)+1}); return JSON.stringify(m)}"))
    b.close()
