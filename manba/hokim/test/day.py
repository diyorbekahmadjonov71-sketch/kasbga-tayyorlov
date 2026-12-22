# A walk day: Hamid aka drives to places, then the trip home (argument: bus | hamid | self)
import sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; how=sys.argv[2] if len(sys.argv)>2 else 'hamid'; extra=sys.argv[3] if len(sys.argv)>3 else ''
errs=[]; shot=[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1366,'height':800})
    pg.on('pageerror',lambda e: (errs.append(str(e)), print('PAGEERROR',str(e)[:300],flush=True)))
    def snap(w=600):
        pg.wait_for_timeout(w); pg.screenshot(path=f'test/o/{pre}_{shot[0]:02d}.png'); shot[0]+=1
    mm=next((a[2:] for a in sys.argv if a.startswith('m=')),'3'); sc=next((a[3:] for a in sys.argv if a.startswith('sc=')),'@walk,@home'); pg.goto('file:///home/claude/hokim/dist/scene.html#scene='+sc+'&m='+mm+extra)
    pg.wait_for_function('window.READY',timeout=90000); pg.wait_for_selector('.hk-walk:not([hidden]) .wk-l button',timeout=60000); snap(2500)
    went_home=False
    for i in range(700):
        pg.wait_for_timeout(300)
        if pg.evaluate('!!window.SCENE_DONE'): break
        ops=pg.locator('.hk-ch:not([hidden]) .op')
        if ops.count():
            cap=pg.locator('.hk-cap:not([hidden]) p'); txt=cap.inner_text() if cap.count() else ''
            labels=[ops.nth(k).inner_text() for k in range(ops.count())]
            if shot[0]<16: snap(400)
            k=0
            if 'Kim olib boradi' in txt: k={'bus':0,'hamid':1,'self':2}[how]; went_home=True; print('HOME CHOICE',how,flush=True)
            elif 'uyga qaytamizmi' in txt: k=0
            else:
                for j,t in enumerate(labels):
                    if 'Avtobus' in t: k=j
            try: ops.nth(k).click(force=True, timeout=3000)
            except Exception: pass
            if how=='self' and went_home and 'Kim olib boradi' in txt:
                pg.wait_for_timeout(1500); snap(10); pg.keyboard.down('ArrowUp'); pg.wait_for_timeout(1500); pg.keyboard.up('ArrowUp'); snap(10); break
            continue
        if pg.locator('.hk-next:not([hidden])').count() or pg.locator('.hk-bub:not([hidden])').count(): pg.keyboard.press('Enter'); continue
        if pg.locator('.hk-ov:not([hidden]) .md').count():
            if shot[0]<16: snap(600)
            pg.keyboard.press('Enter'); continue
        if i%40==20 and shot[0]<16: snap(10)
        # after two places, go home
        if 'fol' in sys.argv and not went_home and pg.locator('.wk-l button:not([disabled])', has_text='Nazorat').count() and pg.locator('.hk-ch:not([hidden]) .op').count()==0 and not getattr(sys,'_fol',False):
            try: pg.locator('.wk-l button:not([disabled])', has_text='Nazorat').first.click(force=True, timeout=5000); sys._fol=True; print('picked nazorat',flush=True)
            except Exception: pass
        if not went_home and (pg.locator('.wk-l button:disabled').count()>=2 or 'now' in sys.argv) and pg.locator('[data-w="end"]:not([disabled])').count():
            pg.locator('[data-w="end"]').click(force=True)
    snap(500)
    b.close()
print('shots',shot[0]); print('\n'.join(errs[:8]) or 'no errors')
