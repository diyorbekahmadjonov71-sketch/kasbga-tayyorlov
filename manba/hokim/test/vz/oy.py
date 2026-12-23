# Vazir o'yini: bir necha oyni tasodifiy tanlovlar bilan o'ynaydi va har matnning tilini tekshiradi.
# python3 test/vz/oy.py uz|ru|en OYLAR [URUG] [AYOL=1 muhitda]   (oldin: node build.mjs, cp test/pages/vplay.html dist/)
import sys, os, re, time, subprocess, json
from playwright.sync_api import sync_playwright
lang=sys.argv[1]; oy=int(sys.argv[2]); urug=int(sys.argv[3]) if len(sys.argv)>3 else 1; H=os.path.dirname(os.path.abspath(__file__))
dist=os.path.join(H,'..','..','dist'); port=8700+(hash((lang,urug))%90); srv=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1'],cwd=dist,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(.7)
LOTIN={'BB','BBB','Tashkent','City','IT','Park','Telegram','telegram','Daryo','Kun','uz','Kursiv','UzDaily','CreditFlow','Anhor','Spot','Lex','USD','UZS','openbudget','Moody','Fitch','English','Ba3','Oʻzbekcha','PQ','ʻzbekcha','Til','Language'}
UZB=re.compile(r"[oOgG]ʻ|\b(va|bilan|uchun|emas|kerak|bo[ʻ']l\w*|yo[ʻ']q|vazir|budjet\w*|qarz\w*|soliq\w*|soʻm|yil|oy|lekin|hamma)\b",re.I)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':420,'height':300}); errs=[]
    pg.on('pageerror',lambda e: errs.append('pageerror: '+str(e))); pg.on('console',lambda m: errs.append(m.type+': '+m.text) if m.type in('error','warning') and '404' not in m.text and 'GL Driver' not in m.text and 'swiftshader' not in m.text.lower() else None)
    pg.goto(f'http://127.0.0.1:{port}/vplay.html?lang={lang}'); pg.wait_for_selector('.hk-ov:not([hidden]) [data-v="new"]',timeout=120000)
    if os.environ.get('AYOL')=='1': pg.click('[data-g="f"]')
    pg.evaluate(f'window.URUG={urug};window.OY={oy}'); pg.add_script_tag(path=os.path.join(H,'bot.js')); t0=time.time(); last=-1; q=-1; stuck=time.time()
    while time.time()-t0 < 560:
      pg.wait_for_timeout(1500); m,qd,tg=pg.evaluate('[VZ.S.m, QADAM, window.TUGADI||""]')
      if qd!=q: q=qd; stuck=time.time()
      if m!=last: last=m; print('oy',m,round(time.time()-t0),'s qadam',qd,flush=True)
      if tg: break
      if time.time()-stuck>45: print('TO\'XTAB QOLDI',m,qd); pg.screenshot(path='/tmp/vz_stuck.png'); break
    txt,miss,h=pg.evaluate('[[...MATN],[...VZ.TL.miss],VZ.S.log.length]'); b.close()
finally: srv.terminate()
bad=[]
for t in txt:
  if '§' in t or '¦' in t or 'undefined' in t or 'NaN' in t or re.search(r'\{\w',t): bad.append('BELGI: '+t)
  elif lang=='ru' and [w for w in re.findall(r"[A-Za-zʻʼ']{2,}",t) if w not in LOTIN]: bad.append('LOTIN: '+t)
  elif lang=='en' and (UZB.search(t) or re.search('[А-Яа-я]',t.replace('Русский',''))): bad.append('EN: '+t)
  elif lang=='uz' and re.search('[А-Яа-я]',t.replace('Русский','')): bad.append('UZ: '+t)
print(lang,'matn',len(txt),'qaror',h,'tugadi:',tg,'| tarjimasiz',miss[:8],'| xato',errs[:5]); print('\n'.join(bad[:25]) if bad else 'til toza')
json.dump(sorted(txt),open(f'/tmp/vz_matn_{lang}_{urug}.json','w'),ensure_ascii=False)
