# Floor walk: click a marked department and take screenshots while the minister walks with his assistants.
from playwright.sync_api import sync_playwright
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.goto('file:///home/claude/hokim/dist/vscene.html#scene=@day&m=0')
    pg.wait_for_function('window.READY',timeout=90000)
    wk=pg.locator('.hk-walk:not([hidden]) .wk-l button:not([disabled])')
    wk.first.wait_for(timeout=60000); pg.wait_for_timeout(2000)
    wk.nth(2).click(force=True)
    for i in range(4):
        pg.wait_for_timeout(1700); pg.screenshot(path=f'test/o/fw_{i}.png')
    b.close()
print('\n'.join(errs) or 'no errors')
