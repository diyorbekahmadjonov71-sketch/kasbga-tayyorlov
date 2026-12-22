import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; mobile='mobile' in sys.argv
errs=[]; shot=[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m_: errs.append('console: '+m_.text) if m_.type=='error' else None)
    def snap(w=1200):
        pg.wait_for_timeout(w); pg.screenshot(path=f'test/o/{pre}_{shot[0]:02d}.png'); shot[0]+=1
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@due,@17,@walk,@home&m=1')
    pg.wait_for_function('window.READY',timeout=90000)
    pg.wait_for_selector('.hk-walk:not([hidden]) .wk-l button',timeout=60000); snap(2500)
    pg.locator('.wk-l button').first.click(); snap(2200)
    for i in range(120):
        pg.wait_for_timeout(250)
        if pg.locator('.hk-ch:not([hidden]) .op').count(): break
    snap(1200)
    ops=pg.locator('.hk-ch:not([hidden]) .op'); n=ops.count()
    if n: pg.locator('.hk-ch .op').first.click()
    snap(1500)
    for i in range(160):
        pg.wait_for_timeout(250)
        if pg.locator('.hk-ch:not([hidden]) .op').count() and pg.locator('.hk-cap:not([hidden])').count(): break
    snap(800)
    if pg.locator('.hk-ch:not([hidden]) .op').count(): pg.locator('.hk-ch .op').first.click()
    for i in range(200):
        pg.wait_for_timeout(250)
        if pg.evaluate('!!window.SCENE_DONE'): break
        nx=pg.locator('.hk-next:not([hidden])'); ops=pg.locator('.hk-ch:not([hidden]) .op')
        if pg.locator('.hk-walk:not([hidden]) [data-w="end"]:not([disabled])').count(): pg.locator('[data-w="end"]').click(); continue
        if nx.count() or ops.count():
            if shot[0] < 9: snap(1500)
            try: (ops.first if ops.count() else nx).click(timeout=3000, force=True)
            except Exception: pass
    b.close()
print('shots',shot[0]); print('\n'.join(errs[:12]) or 'no errors')
