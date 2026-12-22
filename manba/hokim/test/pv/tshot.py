# Landing / take-off stills: argument list of "t" values (seconds since the start of the sequence) and an optional mobile flag
import sys
from playwright.sync_api import sync_playwright
kind=sys.argv[1]; times=[float(x) for x in sys.argv[2].split(',')]; mobile='mobile' in sys.argv
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1280,'height':720})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/hokim/dist/tv.html'); pg.wait_for_function('window.ready',timeout=90000)
    if kind=='land': pg.evaluate("void T.landAt('samarqand')")
    elif kind=='to': pg.evaluate("void T.takeoff()")
    else: pg.evaluate("void T.fly('toshkent','samarqand')")
    cur=0
    for i,tt in enumerate(times):
        import time; t0=time.time(); pg.evaluate(f"step({tt-cur})"); cur=tt; print("t",tt,round(time.time()-t0,1),flush=True)
        pg.screenshot(path=f'test/o/{kind}{"m" if mobile else ""}_{i:02d}.png', type='jpeg', quality=80)
    b.close()
print('\n'.join(errs[:10]) or 'no errors')
