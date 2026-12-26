# Bitta sahnani qadam-baqadam sinash: python3 test/yp/qadam.py "nom=js" "-=js" ("-": rasmsiz). Rasmlar /tmp/sh da. Boshlash buyruqlari qadam-boshi.txt da. Muhit: OLCHAM=390x844 TOUCH=1 TIL=ru HAFTA=2 TEZKOR=1
import sys, asyncio, json, os
from playwright.async_api import async_playwright
PORT = __import__("os").environ.get("PORT", "8777")
OUT="/tmp/sh"; W,H=map(int,os.environ.get("OLCHAM","1280x720").split("x")); T=os.environ.get("TOUCH")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); c = await b.new_context(viewport={"width": W, "height": H}, has_touch=bool(T), is_mobile=bool(T)); g = await c.new_page(); er=[]
        g.on("console", lambda m: er.append(m.text[:1500]) if m.type in ("error",) and "404" not in m.text else None); g.on("pageerror", lambda e: er.append("PAGE " + str(e.stack)[:1500]))
        await g.goto("http://localhost:" + PORT + "/yp.html?lang="+os.environ.get("TIL","uz")+("&touch" if T else "")+("&sifat="+os.environ["SIFAT"] if os.environ.get("SIFAT") else "")+("&hafta="+os.environ["HAFTA"] if os.environ.get("HAFTA") else "")+("#tezkor" if os.environ.get("TEZKOR") == "1" else "")); await g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=150000)
        await g.evaluate("""()=>{YPG.mute=true;window.nap=(ms=0)=>new Promise(r=>setTimeout(r,ms));window.run=async(s,inp={},n=1)=>{for(let k=0;k<n;k++){YPG.sim(s,inp);await nap()}};window.until=async(f,max=60,inp={})=>{let t=0;while(!f()&&t<max){YPG.sim(.1,inp);t+=.1;await nap()}return +t.toFixed(1)};window.Q=s=>document.querySelector(s);window.pic=()=>JSON.stringify((r=>[r.calls,r.triangles])(YPG.shotNow()));window.st=()=>JSON.stringify({k:YPG.D.call,p:YPG.D.phase,busy:YPG.busy,x:+YPG.car.x.toFixed(0),z:+YPG.car.z.toFixed(0),u:+(YPG.car.u*3.6).toFixed(0)})}""")
        for a in sys.argv[1:]:
            n, js = a.split("=", 1)
            try: r = await g.evaluate("async()=>{"+js+"}")
            except Exception as e: r = "XATO " + str(e)[:900]
            if n != "-": r2 = await g.evaluate("pic()"); await g.screenshot(path=f"{OUT}/{n}.png"); print(n, r, r2)
            else: print("-", r)
            if er: print("ERR", er[:3]); er.clear()
        await b.close()
asyncio.run(main())
