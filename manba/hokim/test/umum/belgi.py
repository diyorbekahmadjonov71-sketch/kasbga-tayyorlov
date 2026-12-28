# Kamera belgilari (5.41) sinovi: svetoforli chorrahaga har bir kirishdan oldin belgi bormi, yo'lda, devorda yoki boshqa ustunga yopishib qolmaganmi, haydovchiga qaraganmi.
# Oldin: tk.html ni dist/ ga ko'chiring, server 8777. OUT papkaga to'rtta rasm ham olinadi (kunduz, kabina, kecha).
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tk")); from oyna import *
QOY = """(([i,m])=>{ const c=_c[i], M=TKG.M; const fx=-Math.sin(c.h), fz=-Math.cos(c.h), x=c.x-fx*m, z=c.z-fz*m; const n=M.near(x,z,30,e=>!e.inner); const o={}; M.at(n.e,n.s,o); const d=o.dx*fx+o.dz*fz>=0?1:-1, k=d>0?n.e.lf:n.e.lb, L=TKG.net.lane(n.e,d,Math.max(0,k-1)), t=Math.max(3,Math.min(L.len-3,(d>0?n.s:n.e.len-n.s)-L.t0)), p=TKG.net.lanePos(L,t,{}); TKG.car.set(p.x,p.z,Math.atan2(p.dx,p.dz),p.y||0); TKG.car.u=0; for(let q=0;q<60&&TKG.W.S.stream(TKG.car.x,TKG.car.z,60)>0;q++); })"""
with sync_playwright() as p:
    b, g, er = ochish(p, 1280, 720, "lang=uz&fast")
    r = g.evaluate("""(()=>{ const M=TKG.M, S=TKG.W.S, C=S.cams, app=S.signals.app, d=C.map(c=>c.d).sort((a,b)=>a-b), spots=S.spots, o={}; const len=a=>a.dir>0?a.s-a.e.ca:a.e.len-a.e.cb-a.s;
      const r={kirish:app.length, belgi:C.length, umumiy:0, yolda:0, devorda:0, ustunga_yaqin:0, juft:0, teskari:0, chapda:0, qisqa:0, belgisiz:0, masofa:[0,.1,.5,.9,1].map(f=>Math.round(d[Math.min(d.length-1,Math.floor(f*d.length))]))};
      for(const c of C){ if(M.onRoad(c.x,c.z,.1)) r.yolda++; if(M.inB(c.x,c.z)>=0||M.wallD(c.x,c.z,1)<.5) r.devorda++; for(let i=0;i<spots.length;i+=2) if(Math.hypot(spots[i]-c.x,spots[i+1]-c.z)<1) r.ustunga_yaqin++; for(const e of C) if(e!==c&&Math.hypot(e.x-c.x,e.z-c.z)<3) r.juft++;
        const n=M.near(c.x,c.z,16,e=>{ if(e.inner) return false; let q=0, b=1e9; for(let i=0;i<e.p.length;i+=2){ const u=Math.hypot(e.p[i]-c.x,e.p[i+1]-c.z); if(u<b){ b=u; q=e.c[i/2]; } } M.at(e,q,o); return Math.abs(o.dx*Math.sin(c.h)+o.dz*Math.cos(c.h))>.7; }); if(!n){ r.teskari++; continue; } M.at(n.e,n.s,o); if((o.dx*-Math.sin(c.h)+o.dz*-Math.cos(c.h)>=0?1:-1)*n.side<0) r.chapda++; }
      const none=C.none||[]; for(const a of none) (len(a)<12?r.qisqa++:r.belgisiz++); r.umumiy=app.length-C.length-none.length; return r; })()""")
    for k, v in r.items(): print(k, v)
    g.evaluate("(()=>{ const C=TKG.W.S.cams.filter(c=>c.a.e.cls===0&&c.d>60).map(c=>({c,q:Math.hypot(c.x-TKG.car.x,c.z-TKG.car.z)})).sort((a,b)=>a.q-b.q); window._c=[C[0].c,C[4].c,C[14].c]; })()")
    for i, m, kam in [(0, 24, 0), (2, 14, 1)]: g.evaluate(QOY, [i, m]); g.evaluate("TKG.sim(.8)"); rasm(g, f"belgi_kun{i}", kam)
    tun = g.evaluate("TKG.DATA.DAYS.findIndex(d=>d.light==='night')"); g.evaluate(f"TKG.jump({tun})"); g.evaluate("TKG.sim(.2)")
    for i, m, kam in [(1, 20, 0), (2, 16, 1)]: g.evaluate(QOY, [i, m]); g.evaluate("TKG.sim(.8)"); rasm(g, f"belgi_tun{i}", kam)
    ok = r["belgisiz"] == 0 and not any(r[k] for k in ("yolda", "devorda", "ustunga_yaqin", "juft", "teskari")) and not er
    print("xatolar", er[:5]); print("PASS" if ok else "FAIL"); b.close(); sys.exit(0 if ok else 1)
