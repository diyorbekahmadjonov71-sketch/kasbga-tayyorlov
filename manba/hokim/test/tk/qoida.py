# Yoqilg'i, haydash va kamera: bak yoki metan ballon to'ldiriladi, mashina yuradi va benzin sarflanadi, qizil chiroqda o'tilsa jarima yoziladi.
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
with sync_playwright() as p:
    b, g, er = ochish(p); ok = []
    yoqilgi(g, "first-child", majbur=True); f = g.evaluate("[TKG.S.fuel, TKG.S.cng, TKG.D.paid]"); print("benzin, metan, to'langan:", f); ok.append((f[0] > 15 or f[1] > 10) and f[2] > 0)
    g.evaluate("TKG.park({cx:TKG.START.x, cz:TKG.START.z, ch:TKG.START.h})"); g.evaluate("TKG.sim(.2)")
    r = g.evaluate("(()=>{const a=[TKG.car.x,TKG.car.z], f=TKG.S.fuel+TKG.S.cng; TKG.sim(3,{gas:true}); return [Math.hypot(TKG.car.x-a[0],TKG.car.z-a[1]), f-TKG.S.fuel-TKG.S.cng, TKG.D.fuel]})()"); print("3 s gaz: metr, yoqilg'i, so'm", r); ok.append(r[0] > 15 and r[1] > 0 and r[2] > 0)
    info = g.evaluate("""(()=>{ const M=TKG.M, net=TKG.net, car=TKG.car; let best=null;
      for(const j of M.C){ if(!j.lit || j.dead) continue; for(const w of j.app){ const e=w.e; if(!e || e.inner || e.cls || e.len < 60) continue; const k = w.dir > 0 ? e.lf : e.lb; if(!k) continue; const n=M.N[w.dir>0?e.b:e.a]; const d=Math.hypot(n.x-car.x,n.z-car.z); if(!best || d<best.d) best={j,w,d,k}; } }
      const {j,w,k}=best, e=w.e, L=net.lane(e,w.dir,k-1), ts=(w.dir>0?w.s:e.len-w.s)-L.t0, p=net.lanePos(L, ts-14, {}); window._red={j,w,p}; return best.d|0; })()""")
    put = "TKG.car.set(_red.p.x,_red.p.z,Math.atan2(_red.p.dx,_red.p.dz),_red.p.y||0); TKG.car.u=0; TKG.traffic.cars.filter(c=>Math.hypot(c.x-TKG.car.x,c.z-TKG.car.z)<40).forEach(c=>TKG.traffic.remove(c))"
    g.evaluate(put); kut(g, "(()=>{const s=TKG.W.S.signals.state(_red.j,_red.w.g,TKG.simT); return s.c==='r' && s.left>4})()", 120, .25); g.evaluate(put)
    g.evaluate("TKG.sim(3,{gas:true})"); g.evaluate("TKG.sim(1)"); fn = g.evaluate("TKG.D.fines"); print("jarimalar:", fn); ok.append("red" in fn and "belt" in fn)
    rasm(g, "jarima")
    print("xatolar:", er[:10]); b.close(); print("HAMMASI TO'G'RI" if all(ok) and not er else "XATO " + str(ok)); sys.exit(0 if all(ok) and not er else 1)
