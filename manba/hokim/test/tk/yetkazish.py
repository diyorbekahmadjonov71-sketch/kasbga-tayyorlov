# Yetkazish va yo'lovchi: mashinada yo'lovchi bo'lmaganda (ovqat yetkazishda, mijozga ketayotganda) urilish va kamera jarimasi bahoni tushirmaydi, «yo'lovchi qo'rqdi» yozuvi chiqmaydi;
# yo'lovchi bilan esa oldingidek: yozuv chiqadi, baho tushadi. Ishga tushirish: oyna.py dagidek (tk.html dist/ da, server 8777).
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
XABAR = {"uz": "qo'rqib ketdi", "ru": "Пассажир испугался", "en": "passenger got scared"}
URIL = """(()=>{ const G=TKG, T=G.traffic, car=G.car; T.cars.slice().forEach(c=>T.remove(c)); const n=G.M.near(1690,700,260,e=>!e.inner&&!e.prof&&e.cls===0&&e.len>160&&e.w>9), L=G.net.lane(n.e,1,0), p=G.net.lanePos(L,30,{});
  car.set(p.x,p.z,Math.atan2(p.dx,p.dz),p.y||0); car.u=car.v=car.r=0; window._max=window._max||T.max; T.max=_max; T.fill(car.x,car.z,car.h); const o=T.cars.filter(c=>c.kind!=='bus').sort((a,b)=>Math.hypot(a.x-car.x,a.z-car.z)-Math.hypot(b.x-car.x,b.z-car.z))[0]; T.cars.slice().forEach(c=>{ if(c!==o) T.remove(c); }); T.max=0;
  const q=G.net.lanePos(L,46,{}); T.detach(o); o.manual=true; o.frozen=true; o.v=0; o.x=q.x; o.z=q.z; o.h=Math.atan2(q.dx,q.dz); window._o=o; document.querySelector('.tk-toasts').innerHTML=''; })()"""
with sync_playwright() as p:
    hammasi = True
    for til in ("uz", "ru", "en"):
        b, g, er = ochish(p, q=f"lang={til}&fast"); N = {}
        def buyurtma(tur):
            """shu turdagi buyurtmani olib, mijozga (oshxonaga) boradi, yo'lovchini (taomni) oladi"""
            for _ in range(12):
                if g.evaluate(f"!!(TKG.D.offer = TKG.offerOf('{tur}'))"): break
            g.evaluate("TKG.accept()")
        def urilish(): g.evaluate(URIL); g.evaluate("TKG.sim(3.2, {gas:true})"); return g.evaluate("document.querySelector('.tk-toasts').textContent").replace("ʻ", "'").replace("ʼ", "'")
        def ol():
            g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.3)"); g.evaluate("TKG.act()"); kut(g, "!TKG.busy && TKG.D.order && TKG.D.order.st === 'ride'", 90)
        ev = lambda: g.evaluate("(()=>{ const e=TKG.D.order.ev; return e.hit+e.wall+e.red+e.cam+e.harsh+e.ped; })()")
        # 1) ovqat yetkazish
        buyurtma("food"); t = urilish(); N["restoranga ketayotganda yozuv yo'q"] = XABAR[til] not in t and len(t) > 3 and ev() == 0
        ol(); N["taom olindi"] = g.evaluate("TKG.D.order.food && TKG.D.order.st === 'ride'"); g.evaluate("TKG.sim(10)"); t = urilish(); N["yetkazishda urilish: xabar bor, yo'lovchi yo'q"] = XABAR[til] not in t and len(t) > 3; N["yetkazishda xato yozilmaydi"] = ev() == 0
        n0 = g.evaluate("TKG.D.fines.length"); g.evaluate("TKG.fine('red')"); N["kamera jarimasi pul bilan, bahosiz"] = g.evaluate("TKG.D.fines.length") == n0 + 1 and ev() == 0
        g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.3)"); g.evaluate("TKG.act()"); kut(g, "TKG.D.ratings.length === 1", 90); N["yetkazish bahosi 5"] = g.evaluate("TKG.D.ratings[0]") == 5; kut(g, "!TKG.busy && !TKG.D.order", 60)
        # 2) yo'lovchi
        buyurtma("std"); t = urilish(); N["mijozga ketayotganda yozuv yo'q"] = XABAR[til] not in t and ev() == 0
        ol(); g.evaluate("TKG.sim(10)"); t = urilish(); N["yo'lovchi bilan yozuv bor"] = XABAR[til] in t; N["yo'lovchi bilan xato yoziladi"] = ev() >= 1
        g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.3)"); g.evaluate("TKG.act()"); kut(g, "TKG.D.ratings.length === 2", 90); N["yo'lovchi bahosi tushdi"] = g.evaluate("TKG.D.ratings[1]") < 5
        ok = all(N.values()) and not er; hammasi &= ok; print(til, "yaxshi" if ok else "XATO", g.evaluate("TKG.D.ratings"), "" if ok else [k for k, v in N.items() if not v], er[:4], flush=True); b.close()
    print("PASS" if hammasi else "FAIL"); sys.exit(0 if hammasi else 1)
