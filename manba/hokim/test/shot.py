import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1200,'height':700})
    pg.on('console',lambda m: print('console:',m.text))
    pg.on('pageerror',lambda e: print('pageerror:',e))
    pg.goto('file:///home/claude/hokim/test/'+sys.argv[1]); pg.wait_for_function('window.DONE',timeout=30000); pg.wait_for_timeout(300)
    pg.screenshot(path='/home/claude/hokim/test/'+sys.argv[2]); b.close()
