# Weather views: for each month given, a district view and a street view
import sys
from playwright.sync_api import sync_playwright
months=sys.argv[1].split(',')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for m in months:
        pg=b.new_page(viewport={'width':1200,'height':720})
        pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
        pg.goto(f'file:///home/claude/hokim/dist/scene.html#scene=@walk&m={m}')
        pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2500)
        print(m, pg.evaluate("()=>HK_W.weather()"), pg.evaluate("()=>document.querySelector('.hk-date')&&document.querySelector('.hk-date').textContent"))
        pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none')}")
        for (cx,cy,cz,tx,tz,name) in [(.6,13,16,0,0,'far'),(1.5,.75,.55,7,0,'street')]:
            pg.evaluate(f"()=>{{const W=HK_W; W.controls.target.set({tx},.3,{tz}); W.camera.position.set({cx},{cy},{cz}); W.camera.lookAt({tx},.3,{tz}); W.controls.update();}}")
            pg.wait_for_timeout(2500); pg.screenshot(path=f'test/o/WX{m}_{name}.png')
        pg.close()
    b.close()
