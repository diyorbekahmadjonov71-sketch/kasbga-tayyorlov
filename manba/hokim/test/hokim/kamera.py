# Hokim: suhbat paytida kamera odamlarni ko'radimi. Hamma jamoat joyi va mahalla darvozalari tekshiriladi (src/hkkamera.js):
# tanlangan tomondan hokim va suhbatdoshining boshi ko'rinishi kerak, uy yoki devor to'sib qo'ygan joy 0 bo'lishi kerak.
# dist/ ichida (test/pages/scene.html ham o'sha yerda) `python3 -m http.server 8777`, keyin: python3 test/hokim/kamera.py [eni bo'yi]
import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1280; H = int(sys.argv[2]) if len(sys.argv) > 2 else 720; PORT = os.environ.get("PORT", "8777")
subprocess.run(["npx", "esbuild", "src/map.js", "--bundle", "--format=iife", "--global-name=MAPA", "--outfile=/tmp/mapa.js", "--log-level=error"], check=True)
JS = r"""() => {
  const W = HK_W, M = MAPA, WK = W._wk; W.pause();
  const k = (WK.zoom || 1) * (innerWidth / innerHeight < 1 ? 1.5 : 1), R = { joy: 0, boshqa_tomondan: 0, eski_tomonda_korinmagan: 0, korinmaydi: 0, eng_past: 99, ms: 0, uchburchak: 0, misol: [] };
  const list = [...Object.keys(M.PLACES).map(p => [p, M.siteFor("start", p)]), ...M.HOUSES.filter(h => h.gate && !h.me).map((h, i) => ["uy " + h.mah + " " + i, { x: h.gate[0], z: h.gate[1] }])];
  for(const [n, s] of list){
    // suhbatdosh hokimning yonida, o'yindagidek: to'rt tomondan biri
    for(const who of [null, [s.x, s.z + .3]]){ const t0 = performance.now(), r = W._eye.test(s.x, s.z, who, k), full = who ? 6 : 3; R.ms = Math.max(R.ms, performance.now() - t0); R.uchburchak = Math.max(R.uchburchak, r.n); R.joy++;
      if(r.i) R.boshqa_tomondan++; if(r.odatiy < full) R.eski_tomonda_korinmagan++; if(r.tanlangan < full){ R.korinmaydi++; if(R.misol.length < 12) R.misol.push([n, +s.x.toFixed(1), +s.z.toFixed(1), r]); } R.eng_past = Math.min(R.eng_past, r.tanlangan / (who ? 12 : 8)); }
  }
  R.ms = +R.ms.toFixed(1); R.eng_past = +R.eng_past.toFixed(2); return R; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); er = []
    g = b.new_page(viewport={"width": W, "height": H}); g.on("pageerror", lambda e: er.append(str(e)[:300])); g.set_default_timeout(560000)
    g.goto(f"http://localhost:{PORT}/scene.html#scene=@walk&m=1"); g.wait_for_function("window.READY||window.HK_W&&HK_W._wk&&HK_W._wk.me"); g.wait_for_timeout(1500); g.add_script_tag(path="/tmp/mapa.js")
    r = g.evaluate(JS); print(json.dumps(r, ensure_ascii=False, indent=1)); print("xato:", er or "yo'q"); print("PASS" if not er and not r["korinmaydi"] else "XATO"); b.close()
