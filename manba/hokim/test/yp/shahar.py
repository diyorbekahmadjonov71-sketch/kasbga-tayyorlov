# shaharning bir nechta joyidan rasm: shahar.py papka "nom:x,y,z,h,qiyalik,soat" ...   (server: dist/ da python3 -m http.server 8777)
import sys, asyncio, json, os
from playwright.async_api import async_playwright
PORT = __import__("os").environ.get("PORT", "8777")
O = sys.argv[1]; V = sys.argv[2:]; W, H = map(int, os.environ.get("OLCHAM", "1280x720").split("x")); Q = os.environ.get("SIFAT", "high")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); g = await b.new_page(viewport={"width": W, "height": H}); er = []
        g.on("console", lambda m: er.append(m.text[:900]) if m.type in ("error", "warning") else None); g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:900]))
        await g.goto("http://localhost:" + PORT + "/shahar.html"); await g.evaluate("q=>ShTest({q}).then(t=>{window.TT=t})", Q)
        for v in V:
            if v.startswith("js:"): print(await g.evaluate(v[3:])); continue
            n, a = v.split(":"); r = await g.evaluate("([k,a])=>TT[k](...a)", ["go" if n[0] == "g" else "now" if n[0] == "n" else "view", [float(x) for x in a.split(",")]]); await g.screenshot(path=f"{O}/{n}.png"); print(n, json.dumps(r))
        print("xato", len(er), *er[:6], sep="\n  "); await b.close()
asyncio.run(main())
