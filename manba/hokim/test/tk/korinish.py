# Ekranlar: mashina tashqaridan va ichidan, yo'lovchi o'tirishi, telefon (ruscha, sensorli), tun (inglizcha). Rasmlar OUT (/tmp/tk) da.
import sys; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
with sync_playwright() as p:
    b, g, er = ochish(p); yoqilgi(g)
    rasm(g, "k1-tashqari", 0); rasm(g, "k2-kabina", 1); g.evaluate("TKG.setCam(0)")
    kut(g, "!!TKG.D.offer", 30); g.screenshot(path=f"{OUT}/k3-buyurtma.png"); g.evaluate("TKG.accept()"); g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.4)"); g.evaluate("TKG.act()"); g.evaluate("TKG.sim(1.2)"); rasm(g, "k4-chiqish")
    kut(g, "TKG.D.order && TKG.D.order.st==='ride' && !TKG.busy", 30); g.evaluate("TKG.sim(1)"); rasm(g, "k5-yolovchi", 1); g.evaluate("TKG.setCam(0)"); b.close()
    b, g, er2 = ochish(p, 390, 844, "lang=ru&fast&touch"); rasm(g, "k6-telefon"); w = g.evaluate("document.documentElement.scrollWidth"); print("kenglik", w); b.close()
    b, g, er3 = ochish(p, 1280, 720, "lang=en&fast"); g.evaluate("TKG.jump(3)"); g.evaluate("TKG.sim(4)"); rasm(g, "k7-tun", 0); rasm(g, "k8-tun-kabina", 1); b.close()
    er += er2 + er3; print("xatolar:", er[:10]); sys.exit(1 if er or w > 390 else 0)
