from playwright.sync_api import sync_playwright
V=[('a',(2.6,.3,4.2, 1.2,1.2,1.0)),('b',(-9,.3,1.9, -9,1.0,-.6)),('c',(3.4,.3,-6.0, 1.0,1.2,-3.6))]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1100,'height':660})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2000)
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none')}")
    for name,(tx,ty,tz,cx,cy,cz) in V:
        pg.evaluate(f"()=>{{const W=HK_W; W.controls.target.set({tx},{ty},{tz}); W.camera.position.set({cx},{cy},{cz}); W.camera.lookAt({tx},{ty},{tz}); W.controls.update();}}")
        pg.wait_for_timeout(2500); pg.screenshot(path=f'test/o/SHOP_{name}.png')
    b.close()
