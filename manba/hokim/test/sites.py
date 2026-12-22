# Built new sites: the new bazaar and the hospital, plus the New Year tree
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1200,'height':720})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_timeout(2500)
    pg.evaluate("()=>{HK_W.walk.stop(); document.querySelectorAll('.hk-walk,.hk-drive').forEach(e=>e.style.display='none'); HK_W.setSite('lunapark','done','lunapark'); HK_W.setSite('oybarchin','done','oybarchin'); HK_W.setArcha(true); HK_W.setExtraTraffic(13)}")
    for key in ['lunapark','oybarchin']:
        pg.evaluate(f"()=>HK_W.focus('{key}',.1)"); pg.wait_for_timeout(2500); pg.screenshot(path=f'test/o/SITE_{key}.png')
        if key=='oybarchin': pg.evaluate("()=>HK_W.setSeason('winter')"); pg.wait_for_timeout(2500); pg.screenshot(path='test/o/SITE_oyb_winter.png')
    b.close()
