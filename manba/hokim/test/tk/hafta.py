# Butun hafta: har kunning hamma buyurtmalari, suhbatlarda tasodifiy javob, unutilgan telefon. python3 test/tk/hafta.py [urug']
import sys, json, random; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
random.seed(int(sys.argv[1]) if len(sys.argv) > 1 else 1)
with sync_playwright() as p:
    b, g, er = ochish(p); yoqilgi(g)
    for day in range(5):
        for _ in range(500):
            g.evaluate("TKG.sim(.2)")
            if g.evaluate("TKG.modalOpen"):
                if g.query_selector(".md.resm"): break
                continue
            if g.evaluate("TKG.talkOpen"):
                n = len(g.query_selector_all(".yp-talk [data-i]")); i = random.randrange(n); print(f"  {day + 1}-kun suhbat: {g.inner_text('.yp-talk .s')[:60]!r} -> {i + 1}"); g.click(f".yp-talk [data-i='{i}']"); continue
            if g.evaluate("TKG.busy"): continue
            st = g.evaluate("TKG.D.offer ? 'offer' : TKG.D.ret ? 'ret' : TKG.D.order ? TKG.D.order.st : 'none'")
            if st == "offer": print("  buyurtma", g.evaluate("[TKG.D.offer.kind, TKG.D.offer.price]")); g.evaluate("TKG.accept()")
            elif st == "ride" and g.evaluate("['bribe','smoke'].includes(TKG.D.order.kind) && !TKG.D.order.asked"): g.evaluate("TKG.sim(1)")  # bu savollar mashina turganda beriladi
            elif st in ("pick", "ride", "ret"):
                g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.4)")
                if g.evaluate("(TKG.action()||[])[0]"): g.evaluate("TKG.act()")
                else: print("   XATO: tugma yo'q", st)
        r = g.evaluate("TKG.S.days[TKG.S.days.length-1]"); print(f"{day + 1}-kun:", json.dumps(r, ensure_ascii=False))
        assert r and r["trips"] - r.get("more", 0) == 4, "kun to'liq o'tmadi"
        g.wait_for_timeout(300); g.screenshot(path=f"{OUT}/kun{day + 1}.png"); g.click(".md.resm [data-v=go]")
        if day < 4: kut(g, "!!document.querySelector('[data-v=go]')", 20); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60); yoqilgi(g)
    g.wait_for_timeout(400); g.screenshot(path=f"{OUT}/hafta.png"); print("hafta:", g.inner_text(".md h2"))
    print("xatolar:", er[:10]); b.close(); sys.exit(1 if er else 0)
