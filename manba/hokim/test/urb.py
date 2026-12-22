# Centre to edge: towers in the centre, two-storey houses around, villages at the edge (day and night)
from playwright.sync_api import sync_playwright
V=[('tuman',None),('mustaq',(0,.3,13.5, 6,5,23)),('navb',(-12,.3,6, -4,4.5,15)),('qishloq',(36,.3,-8, 42,4,0)),('yangiobod',(-14,.3,26, -6,4.5,35))]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1200,'height':720})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2500)
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none')}")
    for name,v in V:
        if v is None: pg.evaluate("()=>HK_W.focus('tuman',.1)")
        else:
            tx,ty,tz,cx,cy,cz=v; pg.evaluate(f"()=>{{const W=HK_W; W.controls.target.set({tx},{ty},{tz}); W.camera.position.set({cx},{cy},{cz}); W.camera.lookAt({tx},{ty},{tz}); W.controls.update();}}")
        pg.wait_for_timeout(2500); pg.screenshot(path=f'test/o/URB_{name}.png')
    pg.evaluate("()=>{HK_W.setTime('night'); HK_W.focus('tuman',.1)}"); pg.wait_for_timeout(2500); pg.screenshot(path='test/o/URB_night.png')
    b.close()
