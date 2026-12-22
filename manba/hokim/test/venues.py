# Shops, house styles, the car park at the hokim's block, the lunapark and the Oybarchin ice palace
from playwright.sync_api import sync_playwright
V=[('shops',(-9.2,.35,-1.6, -8.4,.75,.6)),('shops2',(3.5,.3,-2.0, 2.6,.75,.3)),('houses_de',(-12,.3,6.3, -9,2.6,10.5)),('houses_jp',(13,.3,13.5, 16,2.6,17.5)),('village',(36,.3,7.5, 39,2.4,11)),('dom',(3.5,.3,13.6, 4.6,1.6,11.2))]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1100,'height':660})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2000)
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none'); HK_W.setWeather(null); HK_W.setSite('lunapark','done','lunapark'); HK_W.setSite('oybarchin','done','oybarchin')}")
    for name,(tx,ty,tz,cx,cy,cz) in V:
        pg.evaluate(f"()=>{{const W=HK_W; W.controls.target.set({tx},{ty},{tz}); W.camera.position.set({cx},{cy},{cz}); W.camera.lookAt({tx},{ty},{tz}); W.controls.update();}}")
        pg.wait_for_timeout(2500); pg.screenshot(path=f'test/o/VEN_{name}.png')
    for key in []:
        pg.evaluate(f"()=>HK_W.focus('{key}',.1)"); pg.wait_for_timeout(3500); pg.screenshot(path=f'test/o/VEN_{key}.png')
    
    b.close()
