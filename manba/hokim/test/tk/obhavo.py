# Yomg'ir va qor (shobhavo.js): ekran rasmlari tashqaridan va kabinadan, kunduz va tunda; yo'l sirpanchiqligi (tormoz yo'li) va shahar mashinalarining sekinlashishi.
# Oldin: node build-taksi.mjs, test/pages/tk.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777. Rasmlar OUT (/tmp/tk) da: w1-..., w2-...
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *

def tormoz(g):
    """60 km/soatdan to'liq tormoz: necha metrda to'xtaydi"""
    return g.evaluate("""(() => { const c = TKG.car; c.set(c.x, c.z, c.h); for (let k = 0; k < 400 && Math.abs(c.u) < 16.7; k++) TKG.sim(1/30, { up: true });
      const x0 = c.x, z0 = c.z; for (let k = 0; k < 600 && Math.abs(c.u) > .2; k++) TKG.sim(1/30, { up: false, down: true }); TKG.sim(.1, { down: false }); return Math.hypot(c.x - x0, c.z - z0); })()""")

with sync_playwright() as p:
    b, g, er = ochish(p); yoqilgi(g); ok = True
    has_car = g.evaluate("!!TKG.car")
    for k in ["", "rain", "snow"]:
        g.evaluate(f"TKG.wx('{k}')"); n = k or "ochiq"
        rasm(g, f"w1-{n}-tashqari", 0); rasm(g, f"w1-{n}-kabina", 1); g.evaluate("TKG.setCam(0)")
        st = g.evaluate("({ mu: TKG.W.drive.mu, wx: TKG.W.traffic.wx, rain: TKG.W.wx.rain })"); print(n, st)
    g.evaluate("TKG.wx('rain')"); g.evaluate("TKG.jump(3)"); g.evaluate("TKG.wx('rain')"); g.evaluate("TKG.sim(2)"); rasm(g, "w2-tun-yomgir", 0); rasm(g, "w2-tun-yomgir-kabina", 1)
    g.evaluate("TKG.wx('snow')"); g.evaluate("TKG.sim(2)"); rasm(g, "w2-tun-qor", 0)
    g.evaluate("TKG.jump(1)"); d = g.evaluate("({ kind: TKG.W.wx.kind, day: TKG.S.day })"); print("seshanba:", d); ok = ok and d["kind"] == "rain"
    g.evaluate("TKG.jump(4)"); d = g.evaluate("TKG.W.wx.kind"); print("juma:", d); ok = ok and d == "snow"
    g.evaluate("TKG.jump(0)"); d = g.evaluate("TKG.W.wx.kind"); print("dushanba:", repr(d)); ok = ok and d == ""
    b.close(); print("xatolar:", er[:10]); sys.exit(0 if ok and not er else 1)
