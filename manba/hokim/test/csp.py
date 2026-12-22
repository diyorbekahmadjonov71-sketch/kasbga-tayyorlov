from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1280,'height':800})
    msgs=[]; pg.on('console',lambda m: msgs.append(m.type+': '+m.text[:160])); pg.on('pageerror',lambda e: msgs.append('pageerror '+str(e)[:160]))
    pg.goto('http://localhost:8765/csp.html'); pg.wait_for_selector('.hk-ov .md [data-v]',timeout=90000); pg.wait_for_timeout(2500)
    pg.screenshot(path='/home/claude/hokim/test/csp.png'); b.close()
    print('\n'.join(m for m in msgs if 'GPU stall' not in m)[:3000] or 'clean')
