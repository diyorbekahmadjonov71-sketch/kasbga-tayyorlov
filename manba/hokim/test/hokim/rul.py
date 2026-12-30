# Hokim: o'zi haydab borish (klaviatura yoki tugmalar o'rniga oddiy haydovchi: GPS chizig'iga, svetoforga, oldidagi mashina va piyodaga qaraydi).
# Har bir joyga yetib borishi, yo'ldan chiqmasligi, uy ichiga kirmasligi va hech kimga urilmasligi kerak.
# dist/ ichida (test/pages/scene.html ham o'sha yerda) `python3 -m http.server 8777`, keyin: python3 test/hokim/rul.py [necha joy]
import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
N = int(sys.argv[1]) if len(sys.argv) > 1 else 6; PORT = os.environ.get("PORT", "8777")
subprocess.run(["npx", "esbuild", "src/map.js", "--bundle", "--format=iife", "--global-name=MAPA", "--outfile=/tmp/mapa.js", "--log-level=error"], check=True)
JS = r"""async N => {
  const W = HK_W, WK = W._wk, M = W.town.M, K = 8, R = []; W.pause(); W.walk.clearJam(); W.walk.placeJam = () => false; for(const k of ["onJam", "onTick", "onZone", "onNear"]) WK.cb[k] = null;
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), step = () => { W._sim(1, .05); W._walkStep(.05, W._simT()); };
  for(const id of Object.keys(WK.sites).slice(0, N)){
    const r = { joy: id, yetdi: false, soniya: 0, urildi: 0, qizilda: 0, yoldan_tashqari: 0, uy_ichida: 0, eng_tez: 0 }; let stuck = 0;
    WK.cb.onCrash = e => { r.urildi++; r.nimaga = e.kind; }; WK.cb.onRed = () => { r.qizilda++; }; WK.cb.onArrive = i => { r.yetdi = i === id; }; WK.lock = false; W.walk.auto(false); WK.target = null; W.walk.target(id);
    for(let k = 0; k < 12000 && !r.yetdi; k++){
      if(k % 4 === 0) await 0; const c = WK.car.position, P = WK.gpsPts, f = [Math.sin(WK.car.rotation.y), Math.cos(WK.car.rotation.y)]; let ctl = { steer: 0, gas: 0, brake: 1 };
      if(P && WK.inCar && !WK.seq){
        // a point .7 further along the line
        let bi = 1, bd = 1e9, bu = 0; for(let i = 1; i < P.length; i++){ const [ax, az] = P[i - 1], [bx, bz] = P[i], L = Math.hypot(bx - ax, bz - az) || 1e-6, u = Math.max(0, Math.min(1, ((c.x - ax) * (bx - ax) + (c.z - az) * (bz - az)) / (L * L))), d = Math.hypot(ax + (bx - ax) * u - c.x, az + (bz - az) * u - c.z); if(d < bd){ bd = d; bi = i; bu = u; } }
        let need = .7, i = bi, px = P[bi - 1][0] + (P[bi][0] - P[bi - 1][0]) * bu, pz = P[bi - 1][1] + (P[bi][1] - P[bi - 1][1]) * bu, T = P[P.length - 1]; while(i < P.length){ const L = Math.hypot(P[i][0] - px, P[i][1] - pz); if(L >= need){ T = [px + (P[i][0] - px) * need / L, pz + (P[i][1] - pz) * need / L]; break; } need -= L; px = P[i][0]; pz = P[i][1]; i++; }
        const e = P[P.length - 1], left = Math.hypot(e[0] - c.x, e[1] - c.z), dr = wrap(Math.atan2(T[0] - c.x, T[1] - c.z) - WK.car.rotation.y); let stop = false;
        const rel = q => { const ox = q.x - c.x, oz = q.z - c.z; return [ox * f[0] + oz * f[1], Math.abs(-ox * f[1] + oz * f[0])]; };
        for(const q of W._traffic){ const [al, la] = rel(q.g.position); if(al > 0 && al < .95 + WK.v * .35 && la < .28) stop = true; }
        for(const q of W._peds){ const [al, la] = rel(q.g.position); if(al > 0 && al < .8 + WK.v * .6 && la < .45) stop = true; }
        for(const L of MAPA.LIGHTS){ const [al, la] = rel(L); if(al > 1.8 && al < 2.4 + WK.v * WK.v / 6 && la < 1.3 && MAPA.lightState(L, W._simT())[Math.abs(f[0]) > .5 ? "x" : "z"] !== "g") stop = true; }
        const v = left < 1.6 ? .35 : Math.abs(dr) > .5 ? .45 : Math.abs(dr) > .25 ? .9 : 1.9; ctl = left < .6 ? { steer: 0, gas: 0, brake: WK.v > .05 ? 1 : 0 } : { steer: dr > .05 ? -1 : dr < -.05 ? 1 : 0, gas: !stop && WK.v < v ? 1 : 0, brake: stop || WK.v > v + .25 ? 1 : 0 };
        if(ctl.gas && Math.abs(WK.v) < .02) stuck++; else if(WK.v > .1) stuck = 0; if(stuck > 40){ ctl = { steer: dr > 0 ? 1 : -1, gas: 0, brake: 1 }; stuck = stuck > 70 ? 0 : stuck + 1; } // back a little
        if(!M.onRoad(c.x * K, c.z * K, 0)) r.yoldan_tashqari++; if(M.inB(c.x * K, c.z * K) >= 0) r.uy_ichida++;
      }
      W.walk.input(ctl); step(); r.soniya += .05; r.eng_tez = Math.max(r.eng_tez, WK.v * 24);
    }
    r.soniya = Math.round(r.soniya); r.eng_tez = Math.round(r.eng_tez); R.push(r); WK.sites[id].done = true;
    if(r.yetdi){ let ok = false; W.walk.backToCar().then(() => { ok = true; }); for(let k = 0; k < 1200 && !ok; k++){ if(k % 10 === 0) await 0; step(); } }
  }
  return R; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); er = []
    g = b.new_page(viewport={"width": 640, "height": 360}); g.on("pageerror", lambda e: er.append(str(e)[:300])); g.set_default_timeout(560000)
    g.goto(f"http://localhost:{PORT}/scene.html#scene=@walk&m=6&auto=1"); g.wait_for_function("window.HK_W && HK_W._wk && HK_W._wk.me"); g.wait_for_timeout(1200); g.add_script_tag(path="/tmp/mapa.js"); R = g.evaluate(JS, N)
    for r in R: print(json.dumps(r, ensure_ascii=False))
    print("xato:", er or "yo'q"); print("PASS" if not er and R and all(r["yetdi"] and not (r["urildi"] or r["qizilda"] or r["yoldan_tashqari"] or r["uy_ichida"]) for r in R) else "XATO"); b.close()
