# Screenshots of the office stage. Usage: office.py PREFIX STEPS [mobile] [--save=file] [--every=N]
import sys, json
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; steps=int(sys.argv[2]); mobile='mobile' in sys.argv
every=int(next((a[8:] for a in sys.argv if a.startswith('--every=')),'1'))
skip=int(next((a[7:] for a in sys.argv if a.startswith('--skip=')),'0'))
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800}, device_scale_factor=1)
    sv=[a[7:] for a in sys.argv if a.startswith('--save=')]
    if sv: pg.add_init_script("try{localStorage.setItem('kasb-hokim-v2', %s)}catch(e){}" % json.dumps(open(sv[0]).read()))
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/hokim/dist/test.html')
    pg.wait_for_selector('.hk-ov .md [data-v]',timeout=90000); pg.wait_for_timeout(800)
    pg.click('[data-v="resume"]' if sv else '[data-v="new"]')
    n=0; shot=0
    for i in range(steps*40):
        pg.wait_for_timeout(200)
        ov=pg.locator('.hk-ov:not([hidden]) .md')
        if ov.count():
            if pg.locator('.hk-ov .rest').count(): pg.locator('.hk-ov .rest .op').first.click(); continue
            if pg.locator('.hk-ov .quiz .op:not([disabled])').count(): pg.locator('.hk-ov .quiz .op').first.click(); continue
            btn=pg.locator('.hk-ov .mbtn.pri')
            (btn.first if btn.count() else pg.locator('.hk-ov [data-v]').first).click(); continue
        nx=pg.locator('.hk-next:not([hidden])'); ops=pg.locator('.hk-ch:not([hidden]) .op')
        if nx.count() or ops.count():
            n+=1
            if n>skip and (n-skip)%every==0:
                pg.wait_for_timeout(1600); pg.screenshot(path=f'test/o/{pre}_{shot:02d}.png'); shot+=1
            if n>=steps+skip: break
            try:
                (ops.first if ops.count() else nx).click(timeout=3000, force=True)
            except Exception as e: errs.append('click '+str(e)[:80])
    b.close()
print('shots',shot); print('\n'.join(errs[:15]) or 'no errors')
