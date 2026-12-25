# YPX: butun 5 kunni avtomatik o'ynab chiqadi. Bot patrul mashinasini haqiqiy fizika bilan, navigator chizig'i bo'yicha haydaydi va javob tanlaydi.
# Ishlatish: dist/ ichida `python3 -m http.server 8777`, keyin: python3 test/yp/hafta.py [good|bad|bribe] [uz|ru|en] [papka] [phone]     (muhit: KUN=0..4 qaysi kundan, AYOL=1 ayol inspektor, RASM=0 rasmsiz, TEZKOR=1 tezkor patrul mashinasida, HAFTA=1..3 qaysi hafta rejasi)
import sys, os, re, time
from playwright.sync_api import sync_playwright
PORT = __import__("os").environ.get("PORT", "8777")
MODE=sys.argv[1] if len(sys.argv)>1 else "good"; LANG=sys.argv[2] if len(sys.argv)>2 else "uz"; OUT=sys.argv[3] if len(sys.argv)>3 else "/tmp/shots/yp"; PHONE=len(sys.argv)>4 and sys.argv[4]=="phone"; FROM=int(os.environ.get("KUN","0")); PICS=os.environ.get("RASM","1")=="1"; os.makedirs(OUT,exist_ok=True)
BOT=r"""
window.BOT={log:[],shot:null,mode:%r,done:false,msgs:{},hits:[],sim:0,calls:[]};
(async()=>{const G=()=>window.YPG,nap=()=>new Promise(r=>setTimeout(r,0)),PICS=%s;let guard=0,stuck=0,lastK="",cs=null;const seen={},D2=G().DATA,score={};
 const add=(o,t)=>{for(const x of t)score[x]=o},sum=d=>Object.values(d||{}).reduce((a,b)=>a+b,0);
 for(const c of [...Object.values(D2.CASES),D2.FATHER]){const w=q=>{for(const o of q.opts){add(sum(o.d)+(o.bribe?(BOT.mode==="bribe"?-900:-60):0),o.t);if(o.next)w(o.next)}};w(c)}
 (function hw(x){if(!x||typeof x!=="object")return;if(Array.isArray(x.opts))for(const q of x.opts)if(q.t&&q.d)add(sum(q.d),q.t);for(const v of Object.values(x))hw(v)})(D2.HOME);
 add(9,D2.UI.greetA);add(-9,D2.UI.greetB);["cones","call","aid","photo","clear"].forEach((k,i)=>add(50-i,D2.CRASH.steps[k]));
 if(BOT.mode==="bad")for(const c of [...Object.values(D2.CASES),D2.FATHER]){const w=q=>{for(const o of q.opts){if(o.bribe)add(5,o.t);if(o.next)w(o.next)}};w(c)} // a bad inspector who takes no bribes: the week goes on
 const want=n=>{if(!PICS)return Promise.resolve();BOT.shot=n;return new Promise(r=>{const iv=setInterval(()=>{if(!BOT.shot){clearInterval(iv);r()}},30)})};
 const sim=(s,i)=>{G().sim(s,i);BOT.sim+=s;for(const e of document.querySelectorAll(".tk-fine")){if(e._s)continue;e._s=1;const k=e.querySelector("b").textContent+": "+e.textContent.slice(e.querySelector("b").textContent.length);BOT.msgs[k]=(BOT.msgs[k]||0)+1;const c=G().car;if(/w/.test(e.className.replace("tk-fine","")))BOT.hits.push("k"+(G().S.day+1)+" "+G().D.call+"/"+G().D.phase+" "+k.slice(0,40)+" @"+c.x.toFixed(0)+","+c.z.toFixed(0)+" "+(c.u*3.6).toFixed(0)+"km/h"+(c.hitWho?" → "+(c.hitWho.type||"to'siq")+" "+(c.hitWho.v||0).toFixed(1):""))}};
 let blk=0,side=0,back=0,bx=0,bz=0,bt=0;
 function drive(){ // follows the navigator's line like a driver: looks ahead, slows down for bends and for cars in front
  const g=G(),c=g.car,D=g.D,r=g.route,m=g.mark;if(!g.goal||!r)return{brake:Math.abs(c.u)>.3};const P=r.p,dg=Math.hypot(g.goal.x-c.x,g.goal.z-c.z);
  let bi=0,bd=1e9;for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],dx=P[i+2]-ax,dz=P[i+3]-az,L=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((c.x-ax)*dx+(c.z-az)*dz)/L)),d=Math.hypot(ax+dx*u-c.x,az+dz*u-c.z);if(d<bd-.01){bd=d;bi=i+u*2}}
  const at=s=>{let i=Math.floor(bi/2)*2,u=(bi-i)/2,x=P[i]+(P[i+2]-P[i])*u,z=P[i+1]+(P[i+3]-P[i+1])*u;while(i+3<P.length){const L=Math.hypot(P[i+2]-x,P[i+3]-z);if(L>=s){const k=s/L;return[x+(P[i+2]-x)*k,z+(P[i+3]-z)*k,(P[i+2]-x)/L,(P[i+3]-z)/L]}s-=L;x=P[i+2];z=P[i+3];i+=2}const n=P.length;return[P[n-2],P[n-1],(P[n-2]-P[n-4])||0,(P[n-1]-P[n-3])||0]};
  const u=Math.abs(c.u),La=5.5+u*.62,t=at(La),n=[-t[3],t[2]],l=Math.hypot(...n)||1,tx=t[0]+n[0]/l*side,tz=t[1]+n[1]/l*side,e=Math.atan2(Math.sin(Math.atan2(tx-c.x,tz-c.z)-c.h),Math.cos(Math.atan2(tx-c.x,tz-c.z)-c.h));
  let v=D.phase==="chase"?31:D.phase==="escort"?14:17;{let h=c.h;for(let s=4;s<20+u*2.2;s+=4){const q=at(s),q2=at(s+6),a=Math.abs(Math.atan2(Math.sin(Math.atan2(q2[2],q2[3])-Math.atan2(q[2],q[3])),Math.cos(Math.atan2(q2[2],q2[3])-Math.atan2(q[2],q[3]))));if(a>.12){const R=6/a,vm=Math.sqrt(4.6*R);v=Math.min(v,Math.sqrt(vm*vm+2*3.5*Math.max(0,s-3)))}}}
  if(Math.abs(e)>.7)v=Math.min(v,5);
  const list=[...g.traffic.cars,...g.W.extraCars];let block=false;for(const o of list){const dx=o.x-c.x,dz=o.z-c.z;if(Math.abs(dx)>70||Math.abs(dz)>70)continue;const f=dx*Math.sin(c.h)+dz*Math.cos(c.h);if(f<1)continue;let lat=1e9;for(let s=0;s<Math.min(60,f+8);s+=3){const q=at(s),ll=Math.hypot(q[2],q[3])||1,px=q[0]-q[3]/ll*side,pz=q[1]+q[2]/ll*side;const d=Math.hypot(o.x-px,o.z-pz);if(d<lat){lat=d}}
   const al=Math.abs(Math.cos((o.h||0)-c.h)),w=1.35+(o.W||1.8)/2*al+(o.L||4.5)/2*(1-al)*.9;if(lat<w){const gap=f-2.5-(o.L||4.5)/2*al-(o.W||1.8)/2*(1-al),ov=(o.v||0)*Math.cos((o.h||0)-c.h);const vm=Math.sqrt(Math.max(0,2*5.2*(gap-2.2)))+Math.max(0,ov)*.9;if(o===m&&D.phase==="chase"){v=Math.min(v,Math.max(vm,ov+1.5));continue}if(vm<v){v=vm;if(ov<1&&gap<9)block=true}}}
  for(const p of g.W.walkers.list){const dx=p.x-c.x,dz=p.z-c.z,f=dx*Math.sin(c.h)+dz*Math.cos(c.h),s=Math.abs(dx*Math.cos(c.h)-dz*Math.sin(c.h));if(f>1&&f<40&&s<2.6)v=Math.min(v,Math.sqrt(Math.max(0,2*5*(f-5))))}
  const a=g.action();if(m&&(D.phase==="find"||D.phase==="pull")&&dg<34)v=Math.min(v,m.v+Math.max(0,(dg-11))*.45);if(D.phase==="walk"&&dg<34)v=Math.min(v,Math.sqrt(Math.max(0,2*4*(dg-11))));if(D.phase==="go"&&dg<40)v=Math.min(v,Math.sqrt(Math.max(0,2*4*(dg-5))));if(D.phase==="escort"&&dg<50)v=Math.min(v,Math.sqrt(Math.max(0,2*4*(dg-8))));if(a&&D.phase==="walk")v=0;
  if(!g.siren&&(D.phase!=="patrol"))g.setSiren(true);
  if(v<.6&&u<.5&&(block||v<.3))blk+=.1;else blk=Math.max(0,blk-.05);if(blk>5){blk=0;side=side?0:(Math.random()<.7?-3.3:3.3);BOT.log.push("  chetlab o'tish "+side+" @"+c.x.toFixed(0)+","+c.z.toFixed(0))}
  bt+=.1;if(bt>3){if(Math.hypot(c.x-bx,c.z-bz)<.7&&v>1){back=1.4;BOT.log.push("  bot orqaga @"+c.x.toFixed(0)+","+c.z.toFixed(0)+" h"+c.h.toFixed(2)+" bd"+bd.toFixed(1))}bx=c.x;bz=c.z;bt=0}
  if(back>0){back-=.1;return{brake:true,left:e<0,right:e>0}}
  if(side&&Math.random()<.012)side=0;
  return{gas:c.u<v-.3,brake:c.u>v+.8,left:e>.035,right:e<-.035}}
 while(guard++<400000&&!BOT.done){
  const g=G(),t=document.querySelector(".yp-talk"),ov=document.querySelector(".hk-ov");if(!document.querySelector(".yp")){BOT.done=true;break}
  if(!ov.hidden){const b=ov.querySelector("[data-v=go],[data-v=new]:not(.x)"),h=ov.querySelector("h2"),nm="oyna-"+g.S.day+"-"+(h?h.textContent.slice(0,14):"");if(!seen[nm]){seen[nm]=1;await want(nm)}if(g.S.ended){BOT.done=true;BOT.final=h.textContent+" "+JSON.stringify(g.S.m)+" oila "+g.S.fam;break}if(b)b.click();sim(.1);await nap();continue}
  const D=g.D,home=document.querySelector(".yp").classList.contains("hm");
  if(!t.hidden&&!D.tick){const bs=[...t.querySelectorAll("[data-i]")];if(bs.length){const key=(home?"uy":D.call||"")+"-"+t.querySelector(".s").textContent.slice(0,10);if(bs.length>1&&!seen[key]){seen[key]=1;for(let k=0;k<12;k++){sim(.1);await nap()}if(home)await new Promise(r=>setTimeout(r,900));await want("suhbat-"+(home?"uy-"+g.S.day:D.call)+"-"+Object.keys(seen).length)}
    let k=0;if(bs.length>1){const sc=bs.map(b=>score[b.querySelector("span").textContent]);if(sc.some(x=>x===undefined))BOT.log.push("  noma'lum javob: "+bs.map(b=>b.querySelector("span").textContent.slice(0,30)).join(" | "));const v=sc.map(x=>x??0);k=v.indexOf((BOT.mode==="good"?Math.max:Math.min)(...v))}bs[k].click();sim(.1);await nap();continue}}
  if(D.setAxis){const bs=[...document.querySelectorAll(".yp-reg [data-x]")];D._t=(D._t||0)+.2;D._w=D._w||[0,0];bs.forEach((b,i)=>{const n=+b.querySelector("b").textContent.replace(/\D/g,"")||0;D._w[i]=b.getAttribute("aria-pressed")==="true"?0:n?D._w[i]+.2:0});const amb=g.traffic.cars.find(c=>c.type==="ambu"&&c.siren&&!c.okd),aw=amb&&amb.seg&&amb.seg.lane?D.nd.app.find(a=>a.e===amb.seg.e&&a.dir===amb.seg.d):null;if(D._a===undefined||(BOT.mode==="good"&&(aw&&aw.g!==D._a&&D._t>2.5||!aw&&D._t>7&&D._w[1-D._a]>9))){D._a=D._a===undefined?0:aw?aw.g:1-D._a;D._t=0;D.setAxis(D._a)}if(!seen.reg&&D._w&&D._t>4&&D._a===1){seen.reg=1;await want("chorraha")}sim(.2);await nap();continue}
  const sb=!t.hidden&&t.querySelector(".yp-reg button:not([data-x])");if(sb){sim(.2);if(BOT.mode!=="good"||(BOT.wait=(BOT.wait||0)+.2)>2.5&&!t.querySelector(".s").textContent){if(!seen.sch){seen.sch=1;await want("maktab")}BOT.wait=0;sb.click()}await nap();continue}
  if(g.busy||home){sim(.1);if(D.call==="school"&&D.phase==="scene"&&D.sc&&D.sc.kids[0].v>1&&!seen.kids){seen.kids=1;for(let k=0;k<20;k++){sim(.1);await nap()}await want("bolalar")}await nap();if(home)await new Promise(r=>setTimeout(r,30));continue}
  if(!g.S.body&&BOT.mode==="good")g.setBody(true);const a=g.action();if(a&&a[1]){a[1]();sim(.1);await nap();continue}
  sim(.1,D.phase==="patrol"?{brake:Math.abs(g.car.u)>.5}:drive());
  if(D.phase==="chase"&&D.helpT<0&&BOT.mode==="good"&&D.chT>3){const b=document.querySelector("[data-a=backup]");if(b)b.click()}
  if(D.phase==="chase"&&D.chT>7&&!seen["ch"+D.call]){seen["ch"+D.call]=1;await want("taqib-"+D.call)}if(D.phase==="chase"&&D.cop&&!seen["cp"+D.call]){seen["cp"+D.call]=1;BOT.log.push("  ekipaj qo'shildi "+D.chT.toFixed(0)+"s");await want("taqib2-"+D.call)}if(D.phase==="chase"&&D.block&&!seen["bl"+D.call]){seen["bl"+D.call]=1;BOT.log.push("  yo'l to'sildi "+D.chT.toFixed(0)+"s");}if(D.phase==="walk"&&D.block&&!seen["bw"+D.call]){seen["bw"+D.call]=1;BOT.log.push("  to'xtadi "+D.chT.toFixed(0)+"s");await want("taqib3-"+D.call)}
  if(D.phase==="escort"&&D._e===undefined&&g.car.u>8){D._e=1;await want("kuzatuv")}
  if(D.phase==="find"&&g.mark&&Math.hypot(g.mark.x-g.car.x,g.mark.z-g.car.z)<20&&!seen["f"+D.call]){seen["f"+D.call]=1;await want("topildi-"+D.call)}
  const k=D.call+"/"+D.phase;if(k!==lastK){BOT.log.push("k"+(g.S.day+1)+" "+k+" "+BOT.sim.toFixed(0)+"s"+(cs?" (oldingisi "+(BOT.sim-cs).toFixed(0)+"s)":""));cs=BOT.sim;stuck=0}else stuck+=.1;lastK=k;
  if(stuck>(D.phase==="area"||D.phase==="escort"||D.phase==="go"?600:260)){BOT.log.push("TIQILDI "+k+" manzil "+(g.goal?Math.hypot(g.goal.x-g.car.x,g.goal.z-g.car.z).toFixed(0):"-")+" men "+[g.car.x.toFixed(0),g.car.z.toFixed(0),g.car.u.toFixed(1)]);BOT.done=true;await want("tiqildi");break}
  if(guard%%2===0)await nap()}
 BOT.end=true})().catch(e=>{BOT.err=String(e&&e.stack||e);BOT.end=true});
;0
"""%(MODE,"true" if PICS else "false")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    ctx=b.new_context(viewport={"width":390,"height":844} if PHONE else {"width":1280,"height":740},has_touch=PHONE,is_mobile=PHONE); pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" and "404" not in m.text else None)
    pg.goto("http://localhost:" + PORT + "/yp.html?lang="+LANG+("&touch" if PHONE else "")+("&hafta="+os.environ["HAFTA"] if os.environ.get("HAFTA") else "")+("#tezkor" if os.environ.get("TEZKOR")=="1" else "")); pg.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=150000); pg.wait_for_timeout(800); pg.screenshot(path=f"{OUT}/00-boshlanish.png")
    pg.evaluate("YPG.mute=true")
    if os.environ.get("AYOL"): pg.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=200000); pg.evaluate("document.querySelectorAll('.gsel button,.gsel [data-g]')[1].click()")
    if FROM: pg.evaluate("d=>{const t=setInterval(()=>{if(YPG.S&&!document.querySelector('[data-v=new]')){YPG.S.day=d;clearInterval(t)}},1)}", FROM)
    pg.evaluate(BOT); n=0; t0=time.time(); last=0
    while time.time()-t0<float(os.environ.get("VAQT","560")):
        st=pg.evaluate("({s:BOT.shot,e:BOT.end})")
        if st["s"]:
            pg.evaluate("YPG.shotNow&&!document.querySelector('.yp').classList.contains('hm')?YPG.shotNow():0"); n+=1; nm=re.sub(r"[^A-Za-z0-9-]","",st["s"]); pg.screenshot(path=f"{OUT}/{n:02d}-{nm}.png"); pg.evaluate("BOT.shot=null")
        if st["e"]: break
        if time.time()-last>60: last=time.time(); print(f"[{time.time()-t0:.0f}s]", pg.evaluate("`o'yin ${BOT.sim.toFixed(0)} s, kun ${YPG.S.day+1}, ${YPG.D.call}/${YPG.D.phase}`"), flush=True)
        pg.wait_for_timeout(60)
    print("\n".join(pg.evaluate("BOT.log"))); print("OGOHLANTIRISH", *pg.evaluate("BOT.hits"), sep="\n  "); print("YAKUN", pg.evaluate("BOT.final||null"), "XATO", pg.evaluate("BOT.err||null")); print("kunlar", pg.evaluate("window.YPG?JSON.stringify(YPG.S.days):''")); print("konsol xatolari:", errs[:8] or "yo'q"); print("vaqt", round(time.time()-t0), "s, o'yin vaqti", round(pg.evaluate("BOT.sim")), "s"); b.close()
