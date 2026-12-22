# Trip scene: screenshots during flight/landing/arrival (no skipping), then the dialogue with group entry.
import sys
from playwright.sync_api import sync_playwright
knot=sys.argv[1] if len(sys.argv)>1 else 's_navoiy'; mobile='mobile' in sys.argv; pre=sys.argv[2] if len(sys.argv)>2 else 'tr'
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto(f'file:///home/claude/hokim/dist/vscene.html#scene={knot}&m=2')
    pg.wait_for_function('window.READY',timeout=90000)
    shot=0; last=''; k=0
    for i in range(600):
        pg.wait_for_timeout(1500 if i<40 else 300)
        if pg.evaluate('!!window.SCENE_DONE'): break
        nx=pg.locator('.hk-next:not([hidden])'); ops=pg.locator('.hk-ch:not([hidden]) .op')
        lab=pg.evaluate("(()=>{const n=document.querySelector('.hk-next:not([hidden])');return n?n.textContent:''})()")
        cap=pg.evaluate("(()=>{const c=document.querySelector('.hk-cap:not([hidden]) p');return c?c.textContent:''})()")
        if 'tkazib' in lab:
            if i%2==0: pg.screenshot(path=f'test/o/{pre}_{shot:02d}.png'); shot+=1
            continue
        if nx.count() or ops.count():
            k+=1; pg.wait_for_timeout(1800); pg.screenshot(path=f'test/o/{pre}_{shot:02d}.png'); shot+=1
            if k>12: break
            try: (ops.first if ops.count() else nx).click(timeout=9000, force=True)
            except Exception as e: errs.append('click '+str(e)[:80])
    b.close()
print('shots',shot); print('\n'.join(errs[:15]) or 'no errors')
