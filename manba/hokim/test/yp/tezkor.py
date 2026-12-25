# Tezkor patrul mashinasi: 20-chaqiruvdan keyin beriladi, 300 km/soatdan oshmaydi. Ishlatish: dist/ ichida `python3 -m http.server 8777`, keyin python3 test/yp/tezkor.py [papka]
# 1) hisob 19 da: bitta chaqiruv bajariladi, xabar chiqadi, mashina keyingi smenada almashadi. 2) #tezkor bilan: smena eslatmasi, tashqi va kabina rasmlari, shaharda gaz.
# Tezlanish, 300 km/soat cheklovi va to'qnashuvlar brauzersiz: node test/yp/tezkor-fizika.mjs
import sys, os, json
from playwright.sync_api import sync_playwright
PORT = __import__("os").environ.get("PORT", "8777")
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/shots/tezkor"; os.makedirs(OUT, exist_ok=True)
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
HELP = """()=>{YPG.mute=true;window.nap=(ms=0)=>new Promise(r=>setTimeout(r,ms));window.until=async(f,max=60,inp={})=>{let t=0;while(!f()&&t<max){YPG.sim(.1,inp);t+=.1;await nap()}return +t.toFixed(1)};window.Q=s=>document.querySelector(s)}"""
START = """async()=>{await until(()=>Q('[data-v=new]'),3);Q('[data-v=new]').click();await until(()=>Q('[data-v=go]'),20);const note=Q('.modal')?Q('.modal').innerText:document.body.innerText;Q('[data-v=go]').click();await until(()=>!YPG.busy,40);return note}"""
fails = []
def check(ok, what):
    print(("OK   " if ok else "XATO ") + what)
    if not ok: fails.append(what)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
    # 1) the counter: one call short of the car
    g = b.new_page(viewport=dict(width=1280, height=720)); er = []
    g.on("pageerror", lambda e: er.append(str(e)[:300])); g.add_init_script("localStorage.setItem('kasb-ypx-tezkor-v1', JSON.stringify({n: 19}))")
    g.goto("http://localhost:" + PORT + "/yp.html?lang=uz"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=150000); g.evaluate(HELP); g.evaluate(START)
    check(not g.evaluate("YPG.W.fast") and abs(g.evaluate("YPG.car.spec().vmax") - 62) < 1e-6, "19 ta chaqiruvda oddiy patrul mashinasi")
    r = g.evaluate("""async()=>{YPG.jump(0,0);await until(()=>YPG.D.call,30);const k=YPG.D.call;
      // the call ends the way any call ends: back on patrol
      YPG.D.phase='patrol';return k}""")
    g.evaluate("""()=>{const t=document.querySelectorAll('.tk-fine').length;window.T0=t}""")
    # finish it through the game's own path: the scene code calls done(); here the test hook does the same
    n0 = g.evaluate("YPG.F.n"); g.evaluate("YPG.finish()"); n1 = g.evaluate("YPG.F")
    toast = g.evaluate("[...document.querySelectorAll('.tk-fine')].map(e=>e.innerText).join(' | ')")
    check(n1["n"] == n0 + 1 and n1["own"], f"chaqiruv bajarildi: hisob {n0} → {n1['n']}, mashina berildi")
    check("Tezkor patrul mashinasi" in toast, "xabar: " + toast[:120])
    check(not g.evaluate("YPG.W.fast"), "smena tugamaguncha mashina almashmaydi")
    check(json.loads(g.evaluate("localStorage.getItem('kasb-ypx-tezkor-v1')"))["own"], "saqlandi")
    check(not er, "xatosiz " + str(er[:2])); g.close()
    # 2) the fast car itself
    g = b.new_page(viewport=dict(width=1280, height=720)); er = []
    g.on("pageerror", lambda e: er.append(str(e)[:300])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else None)
    g.goto("http://localhost:" + PORT + "/yp.html?lang=uz#tezkor"); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=150000); g.evaluate(HELP); note = g.evaluate(START)
    check("Tezkor patrul mashinasi" in note, "smena oynasida eslatma")
    check(g.evaluate("YPG.W.fast") and abs(g.evaluate("YPG.car.spec().vmax") * 3.6 - 300) < 1e-6, "tezkor mashina, cheklov 300 km/soat")
    g.evaluate("YPG.shotNow()"); g.screenshot(path=f"{OUT}/1-tashqi.png")
    g.evaluate("()=>{YPG.setCam&&YPG.setCam(1)}"); g.evaluate("YPG.sim(.3)"); g.evaluate("YPG.shotNow()"); g.screenshot(path=f"{OUT}/2-kabina.png"); g.evaluate("()=>{YPG.setCam&&YPG.setCam(0)}")
    # a few seconds of full gas on the real street from the post: nothing breaks, the gauges show the fast car's dials
    r = g.evaluate("async()=>{let top=0;for(let k=0;k<30;k++){YPG.sim(.1,{gas:true});top=Math.max(top,YPG.car.u*3.6);await nap()}YPG.sim(1.5,{brake:true});return {top:+top.toFixed(0),gear:YPG.car.gear,rpm:Math.round(YPG.car.rpm)}}")
    check(r["top"] > 60, f"shaharda gaz: {r}")
    # back to the ordinary car: the old numbers come back
    g.evaluate("YPG.W.useCar('std')"); check(abs(g.evaluate("YPG.car.spec().vmax") - 62) < 1e-6 and g.evaluate("YPG.car.L") == 4.92, "oddiy mashinaga qaytganda eski qiymatlar")
    g.evaluate("YPG.W.useCar('fast')")
    check(not er, "xatosiz " + str(er[:3])); b.close()
print("HAMMASI TO'G'RI" if not fails else f"{len(fails)} XATO")
