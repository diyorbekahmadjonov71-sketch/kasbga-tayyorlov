# Targeted screenshots: load a save, resume, click through K continues, screenshot; optional open data panel
import sys, json
from playwright.sync_api import sync_playwright
save, k, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
mobile = 'mobile' in sys.argv; panel = 'panel' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':820})
    errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    if save!='-':
        pg.add_init_script("try{localStorage.setItem('kasb-hokim-v1', %s)}catch(e){}" % json.dumps(open(save).read()))
    pg.goto('file:///home/claude/hokim/dist/test.html#fast'); pg.wait_for_selector('.hk-ov .md [data-v]',timeout=90000); pg.wait_for_timeout(800)
    pg.click('[data-v="resume"]' if save!='-' else '[data-v="new"]')
    n=0
    for i in range(200):
        pg.wait_for_timeout(200)
        if pg.locator('.hk-ov .end').count(): break
        if pg.locator('.hk-ov:not([hidden]) .mbtn.pri').count(): pg.locator('.hk-ov .mbtn.pri').first.click(force=True); continue
        if pg.locator('.hk-ov:not([hidden]) .rest .op').count(): pg.locator('.hk-ov .rest .op').first.click(force=True); continue
        if pg.locator('.df .go').count():
            n+=1
            if n>=k: break
            pg.locator('.df .go').click(force=True); continue
        if pg.locator('.df .op').count():
            n+=1
            if n>=k: break
            pg.locator('.df .op').first.click(force=True); continue
    pg.wait_for_timeout(2500)
    if panel: pg.click('[data-a="data"]'); pg.wait_for_timeout(900)
    pg.screenshot(path=out); b.close()
    print(out, errs or 'ok')
