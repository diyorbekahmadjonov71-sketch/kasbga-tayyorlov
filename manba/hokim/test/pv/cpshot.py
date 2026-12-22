# Checkpoint stills: cpshot.py PREFIX "site=termiz&lane=kirish" shot1,shot2 [mobile] [call]
import sys, time
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; hashq=sys.argv[2]; shots=sys.argv[3].split(','); mobile='mobile' in sys.argv; call='call' in sys.argv
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1280,'height':720})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/hokim/dist/cp.html#'+hashq); pg.wait_for_function('window.ready',timeout=90000)
    if call: pg.evaluate("void C.callNext()"); pg.evaluate("step(5)")
    for i,s in enumerate(shots):
        pg.evaluate(f"C.shot('{s}', null, .01)"); pg.evaluate("step(.5)")
        pg.screenshot(path=f'test/o/{pre}_{i:02d}.jpg', type='jpeg', quality=82)
    b.close()
print('\n'.join(errs[:10]) or 'no errors')
