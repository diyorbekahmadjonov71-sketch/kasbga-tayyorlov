# Auto-play the hokim career. Usage: play.py STRATEGY MAXSTEPS SHOTPREFIX [mobile]
import sys, json, random
from playwright.sync_api import sync_playwright
strat=sys.argv[1]; maxsteps=int(sys.argv[2]); pre=sys.argv[3]; mobile=len(sys.argv)>4 and sys.argv[4]=='mobile'
random.seed(7)
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    vp={'width':390,'height':844} if mobile else {'width':1366,'height':820}
    pg=b.new_page(viewport=vp)
    sv=[a[7:] for a in sys.argv if a.startswith('--save=')]
    if sv:
        data=open(sv[0]).read()
        pg.add_init_script("try{localStorage.setItem('kasb-hokim-v2', %s)}catch(e){}" % json.dumps(data))
    pg.on('pageerror',lambda e: (errs.append('pageerror: '+str(e)), print('PAGEERROR', str(e)[:200], flush=True)))
    pg.on('console',lambda m: (errs.append('console: '+m.text), print('CONSOLE', m.text[:200], flush=True)) if m.type=='error' else None)
    pg.goto('file:///home/claude/hokim/dist/test.html'+('#fast' if '--fast' in sys.argv else ''))
    pg.set_default_timeout(8000)
    pg.wait_for_selector('.hk-ov .md [data-v]',timeout=90000)
    pg.wait_for_timeout(1500)
    pg.screenshot(path=f'test/{pre}_start.png')
    if strat=='fem': pg.click('[data-g="f"]')
    if sv: pg.click('[data-v="resume"]')
    else: pg.click('[data-v="new"]')
    shots={'report':0,'dialog':0,'choice':0,'news':0,'rest':0,'quiz':0}
    titles=[]
    walks=[0]
    for step in range(maxsteps):
        if step%20==0: print('step',step,pg.evaluate('(document.querySelector(".hk-top")||{}).innerText||""')[:60].replace(chr(10),' '),len(titles),flush=True)
        pg.wait_for_timeout(250)
        if pg.locator('#exited').count(): break
        ov=pg.locator('.hk-ov:not([hidden]) .md')
        if ov.count():
            cls=ov.get_attribute('class') or ''
            kind='news' if 'news' in cls else 'report' if 'rep' in cls else 'end' if 'end' in cls else ('quiz' if pg.locator('.hk-ov .quiz').count() else 'rest' if pg.locator('.hk-ov .rest').count() else 'other')
            if kind=='end':
                pg.wait_for_timeout(2500); pg.screenshot(path=f'test/{pre}_end.png'); print('END', pg.evaluate('JSON.stringify(window.FIN)')); break
            if kind in shots and shots[kind]<2:
                pg.wait_for_timeout(1800 if kind=='report' else 900); pg.screenshot(path=f'test/{pre}_{kind}{shots[kind]}.png'); shots[kind]+=1
            if kind=='quiz':
                opts=pg.locator('.hk-ov .quiz .op:not([disabled])')
                if opts.count():
                    # pick correct one often
                    opts.nth(0).click(); continue
                pg.locator('.hk-ov [data-v="n"]').click(); continue
            if kind=='rest':
                pg.locator('.hk-ov .rest .op').nth(0 if strat!='work' else 2).click(); continue
            btn=pg.locator('.hk-ov .mbtn.pri')
            if btn.count(): btn.first.click(); continue
            pg.locator('.hk-ov [data-v]').first.click(); continue
        if pg.locator('.hk-walk:not([hidden]) [data-w="end"]').count():
            # urgent work keeps "go home" disabled: drive to it first
            m_=pg.locator('.hk-walk:not([hidden]) .wk-l button.must:not([disabled])')
            if pg.locator('.hk-walk [data-w="end"][disabled]').count() and m_.count():
                try: m_.first.click(timeout=2000); walks[0]+=1
                except Exception: pass
                continue
            try: pg.locator('[data-w="end"]').click(timeout=2000)
            except Exception: pass
            continue
        go=pg.locator('.hk-next:not([hidden])')
        if go.count():
            t=pg.locator('.hk-case b').inner_text() if pg.locator('.hk-case:not([hidden])').count() else ''
            if t not in titles: titles.append(t)
            if shots['dialog']<6 and step%9==3:
                pg.wait_for_timeout(1500); pg.screenshot(path=f'test/{pre}_dlg{shots["dialog"]}.png'); shots['dialog']+=1
            try: go.click(timeout=4000, force=True)
            except Exception as e: pass
            continue
        ops=pg.locator('.hk-ch .op')
        if ops.count():
            n=ops.count()
            if shots['choice']<6 and step%7==2:
                pg.wait_for_timeout(1200); pg.screenshot(path=f'test/{pre}_ch{shots["choice"]}.png'); shots['choice']+=1
            if strat in ('best','fem'): i=0
            elif strat=='comply': 
                txt=[ops.nth(k).inner_text() for k in range(n)]
                i=next((k for k,tx in enumerate(txt) if 'Bajaraman' in tx or 'Olaman' in tx),0)
            elif strat=='last': i=n-1
            else: i=random.randrange(n)
            try: ops.nth(i).click(timeout=4000, force=True)
            except Exception as e: errs.append('click-miss '+str(e)[:60])
            continue
        # typing in progress: click to skip
        if pg.locator('.hk-bub:not([hidden])').count():
            try: pg.locator('.hk-bub').click(timeout=1500, force=True)
            except Exception: pass
    print('steps',step,'titles',len(titles))
    print(' | '.join(titles))
    st=pg.evaluate("(()=>{try{return localStorage.getItem('kasb-hokim-v2')?.length||0}catch(e){return -1}})()")
    print('save bytes',st)
    b.close()
print('\n'.join(errs[:20]) or 'no errors')
