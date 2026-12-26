# Kunning o'rtasida chiqib ketib qaytish: 1-kunning ikkita buyurtmasi bajariladi (S.mid saqlanadi), sahifa qayta ochiladi,
# «Davom etish (1-kun)» bosiladi, kun keyingi buyurtmadan davom etib oxirigacha o'ynaladi. python3 test/tk/yarim.py
import sys, json; sys.path.insert(0, __import__("os").path.dirname(__file__)); from oyna import *
def yur(g, until, n=600):
    for _ in range(n):
        if g.evaluate(until): return True
        g.evaluate("TKG.sim(.2)")
        if g.evaluate("TKG.modalOpen"):
            if g.query_selector(".md.resm"): return g.evaluate(until)
            continue
        if g.evaluate("TKG.talkOpen"): g.click(".yp-talk [data-i='0']"); continue
        if g.evaluate("TKG.busy"): continue
        st = g.evaluate("TKG.D.offer ? 'offer' : TKG.D.ret ? 'ret' : TKG.D.order ? TKG.D.order.st : 'none'")
        if st == "offer": g.evaluate("TKG.accept()")
        elif st == "ride" and g.evaluate("['bribe','smoke'].includes(TKG.D.order.kind) && !TKG.D.order.asked"): g.evaluate("TKG.sim(1)")
        elif st in ("pick", "ride", "ret"):
            g.evaluate("TKG.park()"); g.evaluate("TKG.sim(.4)")
            if g.evaluate("(TKG.action()||[])[0]"): g.evaluate("TKG.act()")
    return False
with sync_playwright() as p:
    b, g, er = ochish(p); yoqilgi(g)
    yur(g, "!!(TKG.S.mid && TKG.S.mid.D.k >= 1)")
    mid = g.evaluate("JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/taksi/.test(k)))).mid")
    print("chiqishdan oldin:", mid and {"k": mid["D"]["k"], "safar": mid["D"]["trips"], "yo'l haqi": mid["D"]["gross"], "soat": round(mid["D"]["t"])})
    g.goto("http://localhost:" + PORT + "/tk.html?lang=uz&fast"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000); g.evaluate("TKG.mute=true")
    keyin = g.eval_on_selector_all(".md.start [data-v]", "l=>l.map(e=>e.dataset.v+':'+e.innerText.trim())"); print("qayta ochilganda:", keyin)
    has = g.query_selector("[data-v=cont]"); ok = False
    if has:
        g.click("[data-v=cont]"); kut(g, "!!document.querySelector('[data-v=go]')", 20); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60)
        d = g.evaluate("({k: TKG.D.k, trips: TKG.D.trips, gross: TKG.D.gross, t: Math.round(TKG.D.t)})"); print("davom etganda:", d)
        same = d["k"] == mid["D"]["k"] and d["trips"] == mid["D"]["trips"] and d["gross"] == mid["D"]["gross"]
        yoqilgi(g); yur(g, "TKG.S.day >= 1", 900)
        r = g.evaluate("TKG.S.days[0] || null"); print("kun oxiri:", json.dumps(r, ensure_ascii=False))
        ok = same and r and r["trips"] - r.get("more", 0) == 4 and not g.evaluate("TKG.S.mid")
    print("xatolar:", er[:10]); print("PASS" if has and ok and not er else "FAIL"); b.close()
