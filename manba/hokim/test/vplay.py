# Autoplay the minister mode through the real month loop; print progress and errors.
import sys, random, time
from playwright.sync_api import sync_playwright
months=int(sys.argv[1]) if len(sys.argv)>1 else 3; pre=sys.argv[2] if len(sys.argv)>2 else 'vp'
errs=[]; shots=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':1100,'height':700})
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e)))
    pg.on('console',lambda m: errs.append('console: '+m.text) if m.type=='error' else None)
    pg.goto('file:///home/claude/hokim/dist/vplay.html'); pg.wait_for_selector('.hk-ov:not([hidden]) [data-v="new"]',timeout=120000)
    pg.click('[data-v="new"]'); t0=time.time(); lastm=-1
    while time.time()-t0 < 60*20:
        m=pg.evaluate('window.VZ ? window.VZ.S.m : -1')
        if m!=lastm: print('month',m,round(time.time()-t0),'s', pg.evaluate('JSON.stringify({cash: VZ.S.fisc.cash.toFixed(1), def: (VZ.S.fisc.ytd.m||0), pr: Math.round(VZ.S.meters.prezident), ow: VZ.S.overwork, rating: Math.round(VZ.S.fisc.rating)})'),flush=True); lastm=m
        if m>=months: break
        ov=pg.locator('.hk-ov:not([hidden]) .md [data-v]')
        if ov.count():
            if random.random()<.3 and shots<40: pg.screenshot(path=f'test/o/{pre}_{shots:02d}.png'); shots+=1
            opts_=[ov.nth(i).get_attribute('data-v') for i in range(ov.count())]
            pick=[i for i,v in enumerate(opts_) if v not in ('exit','again')]
            ov.nth(random.choice(pick) if pick else 0).click(force=True); continue
        wk=pg.locator('.hk-walk:not([hidden]) .wk-l button:not([disabled])')
        if wk.count(): wk.nth(random.randrange(wk.count())).click(force=True); continue
        ops=pg.locator('.hk-ch:not([hidden]) .op')
        if ops.count(): ops.nth(random.randrange(ops.count())).click(force=True); continue
        nx=pg.locator('.hk-next:not([hidden])')
        if nx.count(): nx.click(force=True); continue
        pg.wait_for_timeout(120)
    print('errors:', errs[:10]); b.close()
