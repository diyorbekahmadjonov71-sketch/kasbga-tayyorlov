# Top views of the whole district and a few close-ups (map check)
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]
views=[(4,-8,30,.02,"sw"),(-14,-8,30,.02,"se")]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1400,'height':900})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=3')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(3000)
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive,.hk-top').forEach(e=>e.style.display='none')}")
    for (x,z,h,tilt,name) in views:
        pg.evaluate(f"()=>{{const W=HK_W; W.controls.target.set({x},0,{z}); W.camera.position.set({x},{h},{z}+{h}*{tilt}); W.camera.lookAt({x},0,{z}); W.controls.update();}}")
        pg.wait_for_timeout(5000); pg.screenshot(path=f'test/o/{pre}_{name}.png')
    b.close()
print('ok')
