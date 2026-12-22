# Bus shelters with people waiting (some on the bench), umbrellas in the rain, pedestrians on the zebra
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1200,'height':720})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=2')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2000)
    print(pg.evaluate("()=>HK_W.weather()"))
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none')}")
    # a stop on the avenue near the centre: let waiting people appear, then look at it
    look="()=>{const W=HK_W; const b=W._stops.find(s=>s.road==='av' && Math.abs(s.x-9)<.5 && s.nz<0); W.controls.target.set(b.x,.25,b.z); W.camera.position.set(b.x-b.nx*1.4+.9,.75,b.z-b.nz*1.4); W.camera.lookAt(b.x+b.nx*.15,.2,b.z+b.nz*.15); W.controls.update();}"
    pg.evaluate(look); pg.evaluate("()=>HK_W._sim(10,.2)")
    pg.wait_for_timeout(3000); pg.screenshot(path='test/o/STOP_rain.png')
    # zebra crossing at the light (-6,0)
    pg.evaluate("()=>{const W=HK_W; W.controls.target.set(-6,.1,0); W.camera.position.set(-3.6,2.2,3.2); W.camera.lookAt(-6,.1,0); W.controls.update(); W._sim(60,.1)}")
    pg.wait_for_timeout(3000); pg.screenshot(path='test/o/STOP_zebra.png')
    pg.evaluate("()=>{HK_W.setWeather(null)}"); pg.evaluate(look)
    pg.wait_for_timeout(2500); pg.screenshot(path='test/o/STOP_dry.png')
    b.close()
