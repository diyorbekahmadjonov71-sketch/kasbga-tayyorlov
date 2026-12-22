# Screenshot a scene. Usage: scene.py PREFIX KNOTS [mobile] [--qi=N] [--n=steps] [--ayol] [--every=k] [--pick=i]
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; knots=sys.argv[2]; mobile='mobile' in sys.argv
arg=lambda k,d: next((a.split('=',1)[1] for a in sys.argv if a.startswith('--'+k+'=')),d)
qi=arg('qi','0'); n=int(arg('n','10')); every=int(arg('every','1')); pick=int(arg('pick','0')); wait=int(arg('wait','1500'))
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto(f'file:///home/claude/hokim/dist/vscene.html#scene={knots}&qi={qi}&m={arg("m","0")}'+('&ayol=1' if '--ayol' in sys.argv else ''))
    pg.wait_for_function('window.READY',timeout=90000)
    k=0; shot=0
    for i in range(n*60):
        pg.wait_for_timeout(150)
        if pg.evaluate('!!window.SCENE_DONE'): break
        ov=pg.locator('.hk-ov:not([hidden]) .md [data-v]')
        if ov.count():
            if '--shotmodal' in sys.argv: pg.wait_for_timeout(600); pg.screenshot(path=f'test/o/{pre}_m{shot:02d}.png'); shot+=1
            ov.first.click(); continue
        wk=pg.locator('.hk-walk:not([hidden]) .wk-l button:not([disabled])')
        if wk.count():
            k+=1
            if k%every==0:
                pg.wait_for_timeout(wait); pg.screenshot(path=f'test/o/{pre}_{shot:02d}.png'); shot+=1
            try: wk.first.click(timeout=9000, force=True)
            except Exception as e: errs.append('wk '+str(e)[:80])
            continue
        nx=pg.locator('.hk-next:not([hidden])'); ops=pg.locator('.hk-ch:not([hidden]) .op')
        if nx.count() or ops.count():
            k+=1
            if k%every==0:
                pg.wait_for_timeout(wait); pg.screenshot(path=f'test/o/{pre}_{shot:02d}.png'); shot+=1
            if k>=n: break
            try: (ops.nth(min(pick,ops.count()-1)) if ops.count() else nx).click(timeout=9000, force=True)
            except Exception as e: errs.append('click '+str(e)[:80])
    b.close()
print('shots',shot); print('\n'.join(errs[:15]) or 'no errors')
