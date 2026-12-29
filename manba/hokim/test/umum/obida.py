#!/usr/bin/env python3
# Taniqli joylarning suratlari (o'yinsiz, faqat shahar): python3 test/umum/obida.py <kadrlar.json> <papka>
# kadrlar.json: {"nomi": {"cam": [[x,y,z],[tx,ty,tz],fov], "soat": 11, "o": [eni, bo'yi]}}. Avval: node build-shahar.mjs. SIFAT=high|mid|low
import sys, os, json, subprocess, http.server, threading, functools
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); K=json.load(open(sys.argv[1])); OUT=sys.argv[2]; os.makedirs(OUT,exist_ok=True); P=int(os.environ.get("PORT","8791"))
subprocess.run(["node","-e","""require('esbuild').buildSync({entryPoints:['test/umum/obida-korik.js'],bundle:true,outfile:'dist/ob-korik.js',format:'iife',loader:{'.webp':'dataurl','.css':'text'},logLevel:'error',target:'es2020'})"""],cwd=H,check=True)
open(H+"/dist/ob.html","w").write('<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;background:#000}canvas{width:100vw;height:100vh;display:block}</style><canvas></canvas>'+"".join(f'<script src="{f}.js"></script>' for f in ("shahar-xarita","shahar-rasm","shahar-rasm-k1","shahar-rasm-k2","shahar-rasm-s","shahar-obida","ob-korik")))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(("127.0.0.1",P),functools.partial(Q,directory=H+"/dist")); threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get("CHROME","/usr/bin/google-chrome"),args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--no-sandbox"]); er=[]
    olch={}
    for n,k in K.items(): olch.setdefault(tuple(k.get("o",[1280,720])),[]).append(n)
    for (w,h),l in olch.items():
        g=b.new_page(viewport={"width":w,"height":h}); g.on("pageerror",lambda e:er.append(str(e)[:400])); g.on("console",lambda m:er.append(m.text[:600]) if m.type in("error","warning") and "404" not in m.text and "GPU stall" not in m.text and "GL Driver" not in m.text else None)
        g.goto(f"http://127.0.0.1:{P}/ob.html?sifat={os.environ.get('SIFAT','high')}"); g.wait_for_function("document.title.startsWith('tayyor')||document.title.startsWith('xato')",timeout=240000)
        if g.title()!="tayyor": print(g.title()[:900]); break
        if os.environ.get("HAJM"): print("uchburchaklar (yaqin, uzoq):",g.evaluate("OB.S.obida.map(q=>q.j.key+' '+q.tri.map(v=>(v/1000).toFixed(1)).join('/')).join(', ')"))
        for n in l:
            k=K[n]; r=g.evaluate("([c,h,r])=>OB.shot(c,h,r)",[k["cam"],k.get("soat",11),k.get("roll",0)]); g.screenshot(path=f"{OUT}/{n}.png",timeout=120000); print(n,r,flush=True)
        g.close()
    print("xatolar:",er[:5]); b.close()
s.shutdown()
