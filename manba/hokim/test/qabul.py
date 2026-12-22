# Reception: the visitor leaves right after the decision; the result shows at the month end.
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; errs=[]; shot=[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1366,'height':800})
    pg.on('pageerror',lambda e: (errs.append(str(e)), print('PAGEERROR',str(e)[:300],flush=True)))
    def snap(w=800):
        pg.wait_for_timeout(w); pg.screenshot(path=f'test/o/{pre}_{shot[0]:02d}.png'); shot[0]+=1
    print('goto',flush=True); pg.goto('file:///home/claude/hokim/dist/scene.html#scene=v_chiroq,v_navbat,@end&m=1'); print('loaded',flush=True)
    pg.wait_for_function('window.READY',timeout=90000)
    chose=0
    for i in range(300):
        pg.wait_for_timeout(300)
        if pg.evaluate('!!window.SCENE_DONE'): break
        if i%20==0: print('it',i,pg.evaluate("[document.querySelector('.hk-case b')?.innerText, !!document.querySelector('.hk-next:not([hidden])'), document.querySelectorAll('.hk-ch:not([hidden]) .op').length, document.querySelector('.hk-bub:not([hidden]) .tx')?.innerText?.slice(0,40), !!document.querySelector('.hk-ov:not([hidden])')]"),flush=True)
        ops=pg.locator('.hk-ch:not([hidden]) .op'); nx=pg.locator('.hk-next:not([hidden])')
        if ops.count():
            snap(300); ops.first.click(force=True); chose+=1
            for k in range(6): pg.wait_for_timeout(700); snap(10) if k in (2,5) else None
            continue
        if pg.locator('.hk-ov:not([hidden]) .md').count():
            snap(1200)
            try: pg.locator('.hk-ov .mbtn.pri, .hk-ov [data-v]').first.click(timeout=2000)
            except Exception: pass
            continue
        if nx.count() or pg.locator('.hk-bub:not([hidden])').count():
            pg.keyboard.press('Enter')
    snap(300); b.close()
print('shots',shot[0]); print('\n'.join(errs[:8]) or 'no errors')
