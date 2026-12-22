# Tour with car, urgent job, 18:00 choice (keep working), late home. Usage: tour.py PREFIX [mobile]
import sys, time
from playwright.sync_api import sync_playwright
pre=sys.argv[1]; mobile='mobile' in sys.argv
errs=[]; shot=[0]; seen=set()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':844} if mobile else {'width':1366,'height':800})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m_: errs.append('console: '+m_.text) if m_.type=='error' else None)
    def snap(tag, w=1200):
        if tag in seen: return
        seen.add(tag); pg.wait_for_timeout(w); pg.screenshot(path=f'test/o/{pre}_{shot[0]:02d}_{tag}.png'); shot[0]+=1
    pg.goto('file:///home/claude/hokim/dist/scene.html#scene=@walk,@home&m=1&must=1')
    pg.wait_for_function('window.READY',timeout=90000)
    t0=time.time(); last=''
    while time.time()-t0 < 700 and not pg.evaluate('!!window.SCENE_DONE'):
        pg.wait_for_timeout(250)
        walk=pg.locator('.hk-walk:not([hidden])').count()
        ops=pg.locator('.hk-ch:not([hidden]) .op'); nx=pg.locator('.hk-next:not([hidden])')
        cap=pg.locator('.hk-cap:not([hidden])').count()
        if walk: snap('walkbar', 600)
        if ops.count():
            if cap and walk:
                snap('soat18', 500)
                try: ops.last.click(timeout=3000)
                except Exception: pass
                continue
            if walk: snap('inspect', 500)
            else: snap('home_choice', 800)
            try: ops.first.click(timeout=3000)
            except Exception: pass
            continue
        if nx.count():
            snap('home', 1600)
            try: nx.click(timeout=3000, force=True)
            except Exception: pass
            continue
        if walk:
            busy = pg.locator('.hk-bub:not([hidden])').count()
            spots=pg.locator('.wk-l button:not([disabled])')
            if not busy and spots.count():
                txt=spots.first.inner_text()
                if txt!=last:
                    last=txt
                    try: spots.first.click(timeout=3000)
                    except Exception: pass
                    pg.wait_for_timeout(1500); snap('drive', 300)
            elif not busy and pg.locator('[data-w="end"]:not([disabled])').count():
                snap('allvisited', 300)
                try: pg.locator('[data-w="end"]').click(timeout=3000)
                except Exception: pass
    print('clock text:', pg.evaluate('(document.querySelector(".wk-c")||{}).textContent'))
    b.close()
print('shots',shot[0]); print('\n'.join(errs[:12]) or 'no errors')
