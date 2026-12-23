# Saqlangan o'yin: eski versiyada (vplay_eski.html, bo'lsa) va yangi versiyada boshlangan o'yin boshqa tilda davom etadi, daftar tanlangan tilda chiqadi.
import os, re, time, subprocess, json
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); dist=os.path.join(H,'..','..','dist'); srv=subprocess.Popen(['python3','-m','http.server','8793','--bind','127.0.0.1'],cwd=dist,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.7)
def run(pg,months):
    pg.evaluate(f'window.URUG=7;window.TUGADI=0;window.OY=VZ.S.m+{months}'); pg.add_script_tag(path=os.path.join(H,'bot.js'))
    pg.wait_for_function('window.TUGADI',timeout=200000); pg.evaluate('clearInterval(BOT)')
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for src,first in (('vplay_eski.html','uz'),('vplay.html','ru')):
      if not os.path.exists(os.path.join(dist,src)): continue
      cx=b.new_context(viewport={'width':1000,'height':640}); pg=cx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and '404' not in m.text else None)
      pg.goto(f'http://127.0.0.1:8793/{src}?lang={first}'); pg.wait_for_selector('.hk-ov:not([hidden]) [data-v="new"]',timeout=120000); run(pg,3); a=pg.evaluate('[VZ.S.m, VZ.S.log.length, Math.round(VZ.S.meters.prezident)]')
      for l,name in (('l1','ru'),('l2','en'),('l0','uz')):
        pg.goto('http://127.0.0.1:8793/vplay.html?davom=1'); pg.wait_for_selector('.hk-ov:not([hidden]) [data-v="cont"]',timeout=120000); pg.click(f'[data-v="{l}"]'); pg.wait_for_timeout(200); c=pg.inner_text('[data-v="cont"]'); pg.click('[data-v="cont"]'); pg.wait_for_timeout(900)
        while not pg.locator('.hk-ov[hidden]').count(): pg.locator('.hk-ov .md [data-v]').first.click(); pg.wait_for_timeout(150)
        pg.click('.hk-btns [data-a=notes]'); n=pg.inner_text('.hk-ov .md'); z=pg.evaluate('[VZ.S.m, VZ.S.log.length, Math.round(VZ.S.meters.prezident), VZ.TL.lang, [...VZ.TL.miss].length]'); print(src,'->',name,'|',c,'|',a,z,'|',n[-170:].replace('\n',' / ')); pg.click('.hk-ov [data-v]')
      pg.goto('http://127.0.0.1:8793/vplay.html?davom=1'); pg.wait_for_selector('[data-v="cont"]',timeout=120000); pg.click('[data-v="cont"]'); run(pg,2); print('davom etdi: oy',pg.evaluate('VZ.S.m'),'xato',errs[:4]); cx.close()
    b.close()
finally: srv.terminate()
