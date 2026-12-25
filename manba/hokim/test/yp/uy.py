# Uydagi kechqurunni sinash: QADAM=4 python3 test/yp/uy.py <kun 0-4>. Rasmlar /tmp/sh da
import sys, asyncio, os
from playwright.async_api import async_playwright
PORT = __import__("os").environ.get("PORT", "8777")
OUT="/tmp/sh"; W,H=map(int,os.environ.get("OLCHAM","1280x720").split("x")); AY=os.environ.get("AYOL")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); g = await b.new_page(viewport={"width": W, "height": H}); er=[]
        g.on("console", lambda m: er.append(m.text[:1500]) if m.type in ("error",) and "404" not in m.text else None); g.on("pageerror", lambda e: er.append("PAGE " + str(e.stack)[:1500]))
        await g.goto("http://localhost:" + PORT + "/yp.html?lang="+os.environ.get("TIL","uz")+("&sifat="+os.environ["SIFAT"] if os.environ.get("SIFAT") else "")); await g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=150000); d=int(sys.argv[1]) if len(sys.argv)>1 else 0
        await g.evaluate("YPG.mute=true")
        if AY: await g.evaluate("(document.querySelectorAll('.gsel button,.gsel [data-g]')[1]||{click(){}}).click()")
        await g.evaluate("document.querySelector('[data-v=new]').click()")
        for k in range(200):
            await g.evaluate("YPG.sim(.1)"); await g.wait_for_timeout(20)
            if await g.query_selector("[data-v=go]"): break
        await g.evaluate("document.querySelector('[data-v=go]').click()")
        for k in range(60):
            await g.evaluate("YPG.sim(.3)"); await g.wait_for_timeout(30)
            if not await g.evaluate("YPG.busy"): break
        await g.evaluate("d=>{window.HE=YPG.homeEvening(d).then(()=>{window.HD=1}).catch(e=>{window.UR=String(e.stack)})}", d)
        for k in range(12): await g.evaluate("YPG.sim(.1)"); await g.wait_for_timeout(100)
        await g.wait_for_timeout(1500); await g.screenshot(path=f"{OUT}/u1.png"); await g.wait_for_timeout(1800); await g.screenshot(path=f"{OUT}/u2.png")
        n=3
        await g.wait_for_selector(".yp-talk [data-i]", timeout=60000)
        for k in range(int(os.environ.get("QADAM","2"))):
            await g.wait_for_timeout(1800); await g.screenshot(path=f"{OUT}/u{n}.png"); n+=1
            if await g.evaluate("window.HD||0"): break
            bs = await g.query_selector_all(".yp-talk [data-i]")
            if bs: await bs[min(1,len(bs)-1)].click()
            await g.wait_for_timeout(300)
        print("xato:", await g.evaluate("window.UR||''"), er[:4], "tugadi", await g.evaluate("window.HD||0")); await b.close()
asyncio.run(main())
