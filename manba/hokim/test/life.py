# Screens of home, walk, month end and panels. Usage: life.py PREFIX [mobile] [--m=N]
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; mobile='mobile' in sys.argv
m=next((a[4:] for a in sys.argv if a.startswith('--m=')),'0')
errs=[]; shot=[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m_: errs.append('console: '+m_.text) if m_.type=='error' else None)
    def snap(w=1200):
        pg.wait_for_timeout(w); pg.screenshot(path=f'test/o/{pre}_{shot[0]:02d}.png'); shot[0]+=1
    pg.goto(f'file:///home/claude/hokim/dist/scene.html#scene=h_tanishuv,@walk,@end,@hamyon,@budjet&m={m}')
    pg.wait_for_function('window.READY',timeout=90000)
    # home scene: advance through lines, snapshot a few
    k=0
    for i in range(700):
        pg.wait_for_timeout(150)
        if pg.locator('.hk-walk:not([hidden])').count(): break
        nx=pg.locator('.hk-next:not([hidden])'); ops=pg.locator('.hk-ch:not([hidden]) .op')
        if nx.count() or ops.count():
            k+=1
            if k in (2,4,6): snap(1800)
            try: (ops.first if ops.count() else nx).click(timeout=3000, force=True)
            except Exception as e: errs.append('click '+str(e)[:60])
    snap(2500)
    pg.locator('.wk-l button').first.click(); snap(3000)
    for i in range(80):
        pg.wait_for_timeout(250)
        if pg.locator('.hk-ch:not([hidden]) .op').count(): break
    snap(1500)
    if pg.locator('.hk-ch:not([hidden]) .op').count(): pg.locator('.hk-ch .op').first.click()
    pg.wait_for_timeout(2500)
    pg.locator('[data-w="car"]').click(); pg.locator('.wk-l button:not([disabled])').first.click(); snap(5000)
    for i in range(60):
        pg.wait_for_timeout(250)
        if pg.locator('.hk-ch:not([hidden]) .op').count(): pg.locator('.hk-ch .op').first.click(); break
    pg.wait_for_timeout(2500)
    if pg.locator('[data-w="end"]').count() and pg.locator('.hk-walk:not([hidden])').count(): pg.locator('[data-w="end"]').click()
    for i in range(120):
        pg.wait_for_timeout(500)
        if pg.locator('.md.ledger').count(): break
        if pg.locator('.hk-ch:not([hidden]) .op').count(): pg.locator('.hk-ch .op').first.click()
        if pg.locator('.hk-walk:not([hidden]) [data-w="end"]').count(): pg.locator('[data-w="end"]').click()
    snap(1500)
    pg.locator('.md.ledger [data-v="1"]').click()
    for i in range(20):
        pg.wait_for_timeout(300)
        if pg.locator('.hk-ov:not([hidden]) .op').count(): pg.locator('.hk-ov .op').first.click()
        if pg.locator('.md.pn').count(): break
    pg.wait_for_selector('.md.pn',timeout=30000); snap(800)
    pg.locator('[data-p="in:dep"]').click(); pg.wait_for_timeout(300); pg.locator('[data-p="close"]').click()
    pg.wait_for_selector('.md.pn',timeout=30000); snap(800)
    pg.locator('[data-p="tab:ombor"]').click(); snap(800)
    pg.locator('[data-p="tab:komir"]').click(); snap(600)
    b.close()
print('shots',shot[0]); print('\n'.join(errs[:12]) or 'no errors')
