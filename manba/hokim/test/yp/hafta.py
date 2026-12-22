# YPX: butun 5 kunni avtomatik o'ynab chiqadi (bot mashinani yo'nalish bo'yicha haydaydi va javoblarni tanlaydi).
# Ishlatish: dist/ ichida `python3 -m http.server 8777`, keyin: python3 test/yp/hafta.py [good|bad|bribe] [uz|ru|en] [papka]
import sys, os
from playwright.sync_api import sync_playwright
MODE=sys.argv[1] if len(sys.argv)>1 else "good"; LANG=sys.argv[2] if len(sys.argv)>2 else "uz"; OUT=sys.argv[3] if len(sys.argv)>3 else "/tmp/shots/yp"; os.makedirs(OUT,exist_ok=True)
PHONE=len(sys.argv)>4 and sys.argv[4]=="phone"
BOT="""
window.BOT={log:[],shot:null,mode:%r,done:false};
(async()=>{const G=()=>window.YPG,nap=()=>new Promise(r=>setTimeout(r,0));let guard=0,stuck=0,lastK="";
 const want=(n)=>{BOT.shot=n;return new Promise(r=>{const iv=setInterval(()=>{if(!BOT.shot){clearInterval(iv);r()}},50)})};const seen={};
 while(guard++<200000&&!BOT.done){
  const g=G(),t=document.querySelector(".yp-talk"),ov=document.querySelector(".hk-ov");
  if(!document.querySelector(".yp")){BOT.done=true;break}
  if(!ov.hidden){const b=ov.querySelector("[data-v=go],[data-v=new]:not(.x)");const h=ov.querySelector("h2");const nm="modal-"+(g.S.day)+"-"+(h?h.textContent.slice(0,14):"");if(!seen[nm]){seen[nm]=1;await want(nm)}
   if(g.S.ended){BOT.done=true;BOT.final=h.textContent+" "+JSON.stringify(g.S.m);break} if(b){b.click()} await nap();continue}
  const D=g.D;
  if(!t.hidden&&!g.D.tick){const bs=[...t.querySelectorAll("[data-i]")];if(bs.length){const key=(D.call||"")+"-"+t.querySelector(".s").textContent.slice(0,10);if(bs.length>1&&!seen[key]){seen[key]=1;g.sim(1.2);await want("talk-"+D.call+"-"+Object.keys(seen).length)}
    let pick=0;if(bs.length>1){const txt=bs.map(b=>b.textContent.slice(1));const ds=window.__score?txt.map(window.__score):null;pick=ds?ds.indexOf((BOT.mode==="good"?Math.max:Math.min)(...ds)):0}bs[pick].click();g.sim(.1);await nap();continue}}
  if(D.setAxis){D._ax=(D._ax||0)+.2;if(!D._a||D._ax>15){D._ax=0;D._a=D._a==="x"?"z":"x";if(BOT.mode==="good"||!D._once){D.setAxis(D._a);D._once=1}} if(!seen.reg&&D._ax>8){seen.reg=1;await want("regulate")} g.sim(.2);await nap();continue}
  const sb=!t.hidden&&t.querySelector(".yp-reg button:not([data-x])");if(sb){g.sim(.2);if(BOT.mode!=="good"||!t.querySelector(".s").textContent){if(!seen.sch){seen.sch=1;await want("school")}sb.click()}await nap();continue}
  if(g.busy){g.sim(.15);if(D.call==="school"&&D.phase==="scene"&&g.peds.peds.some(p=>p.kid&&p.cross&&p.cross.left<10)&&!seen.kids){seen.kids=1;await want("kids")}await nap();continue}
  if(!g.S.body&&BOT.mode==="good")g.setBody(true);
  const a=g.action();if(a&&a[1]){a[1]();await nap();continue}
  // drive
  const P=g.PL,m=g.mark;let v=0;if(D.phase!=="patrol"&&g.goal){const gk=Math.round(g.goal.x/12)+","+Math.round(g.goal.z/12);if(!BOT.r||(m?gk!==BOT.gk&&BOT.turned:gk!==BOT.gk)){g.plan(g.goal.x,g.goal.z);BOT.r=g.route.slice();BOT.gk=gk;BOT.turned=false}const r=BOT.r;if(r.length>1&&Math.hypot(r[0].x-P.x,r[0].z-P.z)<7){r.shift();BOT.turned=true}if(r.length===1){r[0]={x:g.goal.x,z:g.goal.z};BOT.turned=true}let q=r[0],nx=q.x,nz=q.z;const dg=Math.hypot(g.goal.x-P.x,g.goal.z-P.z);
    if(r.length>1){const dx=q.x-P.x,dz=q.z-P.z,l=Math.hypot(dx,dz)||1;if(Math.abs(dx)>Math.abs(dz)){nz=q.z+Math.sign(dx)*3.4}else{nx=q.x-Math.sign(dz)*3.4}}
    v=Math.min(D.phase==="chase"?22:17,Math.max(3,dg*.6));if(a||(m&&D.phase==="walk"&&dg<15)||(D.phase==="go"&&dg<7)||(D.phase==="escort"&&dg<9))v=0;if(m&&(D.phase==="find"||D.phase==="pull")&&dg<11)v=Math.min(v,m.v);if(D.phase==="chase"&&dg<12)v=Math.min(v,m.v);
    if(m&&!P.siren)g.setSiren(true);const th=Math.atan2(nx-P.x,nz-P.z);let d=th-P.h;d=Math.atan2(Math.sin(d),Math.cos(d));P.h+=Math.max(-.6,Math.min(.6,d));if(Math.abs(d)>1)v=Math.min(v,5);}
  P.v=v;if(D.phase==="chase"&&D.helpT<0&&BOT.mode==="good"){document.querySelector("[data-a=backup]").click()}
  if(D.phase==="chase"&&D.chT>4&&!seen["ch"+D.call]){seen["ch"+D.call]=1;await want("chase-"+D.call)}
  if(D.phase==="escort"&&D.left<30&&!seen.esc){seen.esc=1;await want("escort")}
  if(D.phase==="find"&&m&&Math.hypot(m.x-P.x,m.z-P.z)<26&&!seen["f"+D.call]){seen["f"+D.call]=1;await want("find-"+D.call)}
  g.sim(.1);{const mv=Math.hypot(P.x-(BOT.px||0),P.z-(BOT.pz||0));BOT.px=P.x;BOT.pz=P.z;BOT.st=v>2&&mv<.06?(BOT.st||0)+.1:0;if(BOT.st>4){BOT.st=0;BOT.log.push("bot orqaga yurdi");P.v=0;for(let q=0;q<12;q++){P.v=-4;g.sim(.1)}BOT.r=null}} // bot tiqilsa, orqaga yuradi
  const k=D.call+D.phase;stuck=k===lastK?stuck+.1:0;if(k!==lastK){BOT.log.push(S(g.S.day)+" "+k+" "+Math.round(D.t))}lastK=k;if(stuck>200){BOT.log.push("STUCK "+k+" dist "+(g.goal?Math.hypot(g.goal.x-P.x,g.goal.z-P.z).toFixed(0):"-")+" men "+[P.x.toFixed(0),P.z.toFixed(0),P.v.toFixed(1)]+" yol "+JSON.stringify((BOT.r||[]).slice(0,3))+" mark "+(m?[m.x.toFixed(0),m.z.toFixed(0),m.v.toFixed(1),m.pull,m.parked,!!m.turn,m.lane,m.off.toFixed(1)].join():"-"));BOT.done=true;break}
  await nap()}
 function S(x){return "k"+(x+1)}
 BOT.end=true})().catch(e=>{BOT.err=String(e&&e.stack||e);BOT.end=true});
;0
"""%MODE
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    ctx=b.new_context(viewport={"width":390,"height":844} if PHONE else {"width":1280,"height":740},has_touch=PHONE,is_mobile=PHONE)
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" and "404" not in m.text else None)
    pg.goto("http://localhost:8777/yp.html?lang="+LANG+("&touch" if PHONE else "")); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector(".gsel", timeout=90000); pg.wait_for_timeout(800); pg.screenshot(path=f"{OUT}/00-start.png")
    # the bot knows how good each answer is
    import re, json, subprocess
    js='import * as d from "%s/build/yp/ypxdata.js";import * as h from "%s/build/yp/ypxhome.mjs";const o={};const w=x=>{for(const q of x.opts){const s=Object.values(q.d).reduce((a,b)=>a+b,0)+(q.bribe?-500:0);for(const t of q.t)o[t]=s;if(q.next)w(q.next)}};for(const c of Object.values(d.CASES))w(c);(function hw(x){if(!x||typeof x!=="object")return;if(Array.isArray(x.opts)){for(const q of x.opts)if(q.t&&q.d)for(const t of q.t)o[t]=Object.values(q.d).reduce((a,b)=>a+b,0)}for(const v of Object.values(x))hw(v)})(h.HOME);w(d.FATHER);for(const t of d.UI.greetA)o[t]=9;for(const t of d.UI.greetB)o[t]=-9;["cones","call","aid","photo","clear"].forEach((k,i)=>d.CRASH.steps[k].forEach(t=>o[t]=50-i));process.stdout.write(JSON.stringify(o))'%(os.getcwd(),os.getcwd())
    open("/tmp/sc.mjs","w").write(js.replace("ypxdata.js","ypxdata.mjs")); subprocess.run(["cp","build/yp/ypxdata.js","build/yp/ypxdata.mjs"]); subprocess.run(["cp","build/yp/ypxhome.js","build/yp/ypxhome.mjs"]); sc=subprocess.run(["node","/tmp/sc.mjs"],capture_output=True,text=True).stdout
    pg.evaluate("o=>{window.__score=t=>o[t]??0}", json.loads(sc))
    pg.evaluate('YPG.mute=true'); pg.evaluate(BOT); n=0
    import time; t0=time.time()
    while time.time()-t0<540:
        st=pg.evaluate("({s:BOT.shot,e:BOT.end})")
        if st["s"]:
            pg.evaluate("YPG.sim(0.034);YPG.mute=false"); pg.wait_for_timeout(700); n+=1; nm=re.sub(r"[^A-Za-z0-9-]","",st["s"]); pg.screenshot(path=f"{OUT}/{n:02d}-{nm}.png"); pg.evaluate("YPG.mute=true;BOT.shot=null"); print(nm, flush=True)
        if st["e"]: break
        pg.wait_for_timeout(120)
    print("\n".join(pg.evaluate("BOT.log"))); print("FINAL", pg.evaluate("BOT.final||null"), "ERR", pg.evaluate("BOT.err||null"), "calls", pg.evaluate("window.YPG?YPG.info():null")); print("days", pg.evaluate("JSON.stringify(YPG.S.days)")); print("ERRORS:", errs[:8] or "none"); print("time", round(time.time()-t0)); b.close()
