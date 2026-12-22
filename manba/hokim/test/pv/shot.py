import sys
from playwright.sync_api import sync_playwright
out=sys.argv[1]; h=sys.argv[2] if len(sys.argv)>2 else ''
w=int(sys.argv[3]) if len(sys.argv)>3 else 1366; hh=int(sys.argv[4]) if len(sys.argv)>4 else 700
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':w,'height':hh}); errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('file:///home/claude/hokim/dist/pv.html#'+h); pg.wait_for_function('window.READY',timeout=60000); pg.wait_for_timeout(300)
    pg.screenshot(path=out); print(pg.evaluate('JSON.stringify(window.INFO)')); b.close(); print(errs or 'ok')
