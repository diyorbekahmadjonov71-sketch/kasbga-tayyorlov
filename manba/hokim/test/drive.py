# Driving test: start a walk day, drive with the keyboard, then let the autopilot reach places.
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; extra=sys.argv[2] if len(sys.argv)>2 else ''; mobile='mobile' in sys.argv
errs=[]; shot=[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: (errs.append('pageerror: '+str(e)), print('PAGEERROR',str(e)[:300],flush=True)))
    pg.on('console',lambda m_: (errs.append('console: '+m_.text), print('CONSOLE',m_.text[:300],flush=True)) if m_.type=='error' else None)
    def snap(w=800):
        pg.wait_for_timeout(w); pg.screenshot(path=f'test/o/{pre}_{shot[0]:02d}.png'); shot[0]+=1
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk,@home'+extra)
    pg.wait_for_function('window.READY',timeout=90000)
    pg.wait_for_selector('.hk-walk:not([hidden]) .wk-l button',timeout=60000); snap(2500)
    if 'auto=1' not in extra:
        pg.keyboard.down('ArrowUp'); pg.wait_for_timeout(1400); snap(10); pg.keyboard.up('ArrowUp')
        pg.keyboard.down('ArrowUp'); pg.keyboard.down('ArrowRight'); pg.wait_for_timeout(900); pg.keyboard.up('ArrowRight'); snap(400); pg.keyboard.up('ArrowUp')
        pg.keyboard.down('ArrowDown'); pg.wait_for_timeout(800); pg.keyboard.up('ArrowDown'); snap(300)
    else:
        for i in range(400):
            pg.wait_for_timeout(300)
            if pg.evaluate('!!window.SCENE_DONE'): break
            ops=pg.locator('.hk-ch:not([hidden]) .op'); nx=pg.locator('.hk-next:not([hidden])')
            if ops.count():
                if shot[0]<14: snap(600)
                txt=[ops.nth(k).inner_text() for k in range(ops.count())]
                k=0
                for want in ['Avtobus','Ishni davom']:
                    for j,t in enumerate(txt):
                        if want in t: k=j
                try: ops.nth(k).click(timeout=3000, force=True)
                except Exception: pass
                continue
            if nx.count():
                try: nx.click(timeout=3000, force=True)
                except Exception: pass
                continue
            if i%25==12 and shot[0]<14: snap(10)
            if pg.locator('.hk-ov:not([hidden]) .mbtn.pri').count():
                try: pg.locator('.hk-ov .mbtn.pri').first.click(timeout=2000)
                except Exception: pass
    snap(500)
    b.close()
print('shots',shot[0]); print('\n'.join(errs[:12]) or 'no errors')
