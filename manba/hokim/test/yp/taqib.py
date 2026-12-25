#!/usr/bin/env python3
# YPX ta'qibi ko'p marta, chizmasdan (har biri 2–8 soniya): o'yinchining mashinasi qoidabuzarning ortiga qo'yiladi, hafta.py dagi bot quvadi. Tekshiriladi: mashinalar
# (qochgan, ekipajlar, oddiylar) ustma-ust tushmaydi (qochgan mashina urilib to'xtagani hisoblanmaydi), to'xtagan mashinaga yetib boriladi. Ishlatish: python3 test/yp/taqib.py [SONI=40]   (PORT=8777)
import json, os, sys, time
from playwright.sync_api import sync_playwright
N = int(sys.argv[1]) if len(sys.argv) > 1 else 40; HERE = os.path.dirname(os.path.abspath(__file__)); s = open(os.path.join(HERE, "hafta.py")).read()
DRIVE = s[s.index(" let blk=0"):s.index(" while(guard++<400000")].replace("%%", "%").replace('BOT.mode==="good"', "true")
START = "async()=>{const nap=t=>new Promise(r=>setTimeout(r,t));for(let i=0;i<200;i++){YPG.sim(.1);await nap(20);const b=document.querySelector('.hk-ov:not([hidden]) [data-v=go]');if(b){b.click();break}}for(let i=0;i<300&&(i<30||YPG.busy);i++){YPG.sim(.1);await nap(10)}}"
JS = r"""async(n)=>{const G=()=>window.YPG,BOT={log:[]};""" + DRIVE + r"""
 const Y=YPG,car=Y.car,T=Y.traffic,CS=[[1,3,"teen"],[3,2,"stolen"],[4,3,"racer"]][n%3],nap=()=>new Promise(r=>setTimeout(r,0)),out={kim:CS[2],ustma:{}},put=(L,t,v)=>{const p=Y.net.lanePos(L,t,{});car.set(p.x,p.z,Math.atan2(p.dx,p.dz),p.y);car.u=v||0},far=()=>Math.hypot(Y.mark.x-car.x,Y.mark.z-car.z);
 const kim=c=>(c.cop?"ekipaj":c===Y.mark?"qochgan":c.kind||c.type)+(c.frozen?"*":""),chk=()=>{const L=T.cars;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const p=L[i],q=L[j];if(Math.abs(p.x-q.x)>7||Math.abs(p.z-q.z)>7||Math.abs((p.y||0)-(q.y||0))>2.5||p===Y.D.stay||q===Y.D.stay||!T.touch(p,q,0,0))continue;const k=[kim(p),kim(q)].sort().join("+");out.ustma[k]=(out.ustma[k]||0)+1;out.joy=out.joy||[p,q].map(c=>[kim(c),c.x.toFixed(1),c.z.toFixed(1),"h"+c.h.toFixed(2),"v"+(c.v||0).toFixed(1),c.seg?(c.seg.lane?"yo'l "+c.seg.e.i+"/"+c.seg.k:"chorraha "+c.seg.turn)+" t"+c.t.toFixed(1)+"/"+c.seg.len.toFixed(0):"-",c.seg2?"qator almashtiryapti":"","off "+(c.off||0).toFixed(2)].join(" ")).join(" | ")+" ("+Y.D.phase+", o'yinchidan "+Math.round(Math.hypot(p.x-car.x,p.z-car.z))+" m)"}};
 Y.setRun(true);Y.jump(CS[0],CS[1]);let ch=0,wk=0,near=0;
 for(let g=0;g<9000;g++){const D=Y.D;
  if(D.phase==="area"&&!near&&Y.goal){near=1;const m=Y.M.near(Y.goal.x,Y.goal.z,200,e=>!e.inner&&!e.prof&&!e.cls&&e.len>50&&e.w>8);if(m){const L=Y.net.lane(m.e,1,0);put(L,Math.min(L.len-6,Math.max(6,m.s-L.t0)))}}
  if(D.phase==="find"&&Y.mark&&Y.mark.seg&&Y.mark.seg.lane&&Y.mark.t>26&&far()>25){const p=Y.net.lanePos(Y.mark.seg,Y.mark.t-17,{});if(T.clearOf(p.x,p.z,3))put(Y.mark.seg,Y.mark.t-17,Y.mark.v)}
  if(!Y.siren&&D.phase!=="patrol")Y.setSiren(true);if(D.phase==="chase")ch+=.1;
  if(D.phase==="walk"){if(!wk)out.masofa=Math.round(far());wk+=.1;if(far()<21&&Math.abs(car.u)<.8){out.natija="ushlandi";break}if(wk>200){out.natija="YETIB BORILMADI";break}}
  if(ch&&D.phase!=="chase"&&D.phase!=="walk"){out.natija="qochib ketdi";break}
  Y.sim(.1,D.phase==="patrol"?{brake:Math.abs(car.u)>.5}:drive());chk();if(g%6===0)await nap();
  if(D.phase==="chase"&&D.helpT<0&&D.chT>3){const b=document.querySelector("[data-a=backup]");if(b)b.click()}}
 return Object.assign(out,{quvish:Math.round(ch),yurish:Math.round(wk)})}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]); g = b.new_context(viewport={"width": 480, "height": 270}).new_page(); er = []
    g.on("pageerror", lambda e: er.append(str(e)[:400])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else None)
    g.add_init_script("for(const n of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[n]=function(){}")
    g.goto(f"http://localhost:{os.environ.get('PORT', '8777')}/yp.html?sifat=low&lang=uz&hafta=1"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=150000); g.evaluate("YPG.mute=true"); g.eval_on_selector('[data-v="new"]', "e=>e.click()"); g.evaluate(START); R = []
    for k in range(N): R.append(g.evaluate(JS, k)); print(k + 1, json.dumps(R[-1], ensure_ascii=False), flush=True)
    b.close()
c = lambda v: sum(1 for r in R if r.get("natija") == v); bad = sum(1 for r in R for v in r["ustma"].values() if v > 3); tez = sum(1 for r in R for v in r["ustma"].values() if v <= 3)
print(f"jami {N}: ushlandi {c('ushlandi')}, qochib ketdi {c('qochib ketdi')}, yetib borilmadi {c('YETIB BORILMADI')}, ustma-ust tushgan {bad} (0,3 soniyadan qisqa tegish {tez}), xato {er[:5] or 0}"); print("PASS" if not bad and not er and not c("YETIB BORILMADI") else "FAIL")
