from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1200,'height':720})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2500)
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none')}")
    pg.evaluate("()=>HK_W.focus('minora',.1)"); pg.wait_for_timeout(2500); pg.screenshot(path='test/o/MIN_near.png')
    pg.evaluate("()=>HK_W.focus('tuman',.1)"); pg.wait_for_timeout(2500); pg.screenshot(path='test/o/MIN_tuman.png')
    pg.evaluate("()=>{const W=HK_W; W.controls.target.set(9,3,-9); W.camera.position.set(1.2,.8,.7); W.camera.lookAt(9,3,-9); W.controls.update();}"); pg.wait_for_timeout(2500); pg.screenshot(path='test/o/MIN_street.png')
    pg.evaluate("()=>{HK_W.setTime('night'); HK_W.focus('minora',.1)}"); pg.wait_for_timeout(2500); pg.screenshot(path='test/o/MIN_night.png')
    b.close()
