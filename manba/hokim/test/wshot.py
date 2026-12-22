from playwright.sync_api import sync_playwright
import sys, json
shots=json.loads(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1280,'height':760})
    pg.on('console',lambda m: print('console:',m.text) if m.type in ('error','warning') and 'GPU stall' not in m.text else None)
    pg.on('pageerror',lambda e: print('pageerror:',e))
    pg.goto('file:///home/claude/hokim/test/wtest.html'); pg.wait_for_function('window.DONE',timeout=60000)
    for name,js in shots:
        pg.evaluate(js); pg.wait_for_timeout(2600)
        pg.screenshot(path='/home/claude/hokim/test/'+name+'.png')
    b.close()
