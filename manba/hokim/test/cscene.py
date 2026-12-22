# Screenshot border scenes. Usage: cscene.py PREFIX KNOTS [mobile] [--n=steps] [--ayol] [--every=k] [--pick=i] [--m=month] [--deskshots=N] [--dec=pass]
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; knots=sys.argv[2]; mobile='mobile' in sys.argv
arg=lambda k,d: next((a.split('=',1)[1] for a in sys.argv if a.startswith('--'+k+'=')),d)
n=int(arg('n','10')); every=int(arg('every','1')); pick=int(arg('pick','0')); wait=int(arg('wait','1500')); deskshots=int(arg('deskshots','2')); dec=arg('dec','auto')
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto(f'file:///home/claude/hokim/dist/cscene.html#scene={knots}&m={arg("m","0")}'+('&ayol=1' if '--ayol' in sys.argv else '')+('' if '--slow' in sys.argv else '&fast=1'))
    pg.wait_for_function('window.READY',timeout=90000)
    k=0; shot=0; desks=0
    for i in range(n*80):
        pg.wait_for_timeout(150)
        if pg.evaluate('!!window.SCENE_DONE'): break
        ov=pg.locator('.hk-ov:not([hidden]) .md [data-v]')
        if ov.count():
            if '--shotmodal' in sys.argv: pg.wait_for_timeout(600); pg.screenshot(path=f'test/o/{pre}_m{shot:02d}.png'); shot+=1
            ov.first.click(); continue
        dk=pg.locator('.cg-desk:not([hidden]) .cg-act button')
        if dk.count():
            desks+=1
            if desks<=deskshots:
                pg.locator('.cg-desk [data-c="db"]').first.click(); pg.wait_for_timeout(900)
                pg.locator('.cg-desk [data-c="maqsad"]').first.click(); pg.wait_for_timeout(wait)
                pg.screenshot(path=f'test/o/{pre}_d{desks:02d}.png')
            # pick the right answer most of the time
            v=pg.evaluate('(()=>{const t=window.CG&&window.CG.lastT; return t?t.correct[0]:"pass"})()') if dec=='auto' else dec
            pg.locator(f'.cg-desk .cg-act [data-d="{v}"]').first.click(); continue
        nx=pg.locator('.hk-next:not([hidden])'); ops=pg.locator('.hk-ch:not([hidden]) .op')
        if nx.count() or ops.count():
            k+=1
            if k%every==0:
                pg.wait_for_timeout(wait); pg.screenshot(path=f'test/o/{pre}_{shot:02d}.png'); shot+=1
            if k>=n: break
            try: (ops.nth(min(pick,ops.count()-1)) if ops.count() else nx).click(timeout=9000, force=True)
            except Exception as e: errs.append('click '+str(e)[:80])
    b.close()
print('shots',shot,'desks',desks); print('\n'.join(errs[:15]) or 'no errors')
