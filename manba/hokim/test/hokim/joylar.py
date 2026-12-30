# Hokim: voqealar bo'ladigan 22 joy (world.js dagi LOCS). Har birida 1, 3 va 5 kishi gaplashadi: hech kim yo'lda, devor, daraxt, chiroq yoki skameyka ichida turmasligi,
# kamera hammaning boshini ko'rishi kerak; olomon ham bo'sh joyga turadi; kamera uy yoki devor ichida bo'lmaydi.
# Keyin kelganlar (ikki kishi va olomon) kadr chetidan yurib keladi: yo'li uy, devor, daraxt yoki qatnov qismidan o'tmaydi (yurib keldi / joyida paydo bo'ldi soni chiqadi).
# dist/ ichida (test/pages/scene.html ham o'sha yerda) `python3 -m http.server 8777`, keyin: python3 test/hokim/joylar.py [eni bo'yi]
import sys, json, os
from playwright.sync_api import sync_playwright
W = int(sys.argv[1]) if len(sys.argv) > 1 else 960; H = int(sys.argv[2]) if len(sys.argv) > 2 else 540; PORT = os.environ.get("PORT", "8777")
JS = r"""async () => {
  const W = HK_W, M = W.town.M, K = 8, R = { joy: 0, odam: 0, olomon: 0, yolda: [], devorda: [], daraxtda: [], narsa_ichida: [], ustma_ust: [], korinmaydi: [], kamera_devorda: [], olomon_devorda: [], olomon_kam: [], yurib_keldi: 0, joyida_paydo: 0, yolida_tosiq: [], yetib_kelmadi: [] };
  const wait = ms => new Promise(r => setTimeout(r, ms)), trunk = (x, z) => { for(const l of W.town.S.trunks.values()) for(let i = 0; i < l.length; i += 5) if((l[i] - x) ** 2 + (l[i + 1] - z) ** 2 < .25) return true; return false; };
  W.setView(null); W.setInset(0); W.clearCrowds(); for(const id of ["yangi_bozor", "shifoxona", "lunapark", "oybarchin"]) W.setSite(id, "done", { yangi_bozor: "bozor_yangi" }[id] || id);
  for(const k of Object.keys(W.locs)){ R.joy++;
    if(k === "archa"){ W.setSeason("winter"); W.setArcha(true); }
    for(const n of [1, 3, 5]){ W.clearStage(); W.stage(k); const P = []; for(let i = 0; i < n; i++) P.push(W.stageActor("k" + i, { seed: 5 + i * 3, female: i % 2 === 1 }, "calm")); await wait(1500);
      const c = W.camera.position, nom = k + " " + n; if(M.inB(c.x * K, c.z * K) >= 0 && c.y * K < 12) R.kamera_devorda.push(nom);
      P.forEach((p, i) => { R.odam++; const x = p.position.x, z = p.position.z; if(M.onRoad(x * K, z * K, .25)) R.yolda.push(nom); if(M.inB(x * K, z * K) >= 0 || M.wallD(x * K, z * K, 1) < .3 || W.sites.inside(x * K, z * K)) R.devorda.push(nom); if(trunk(x * K, z * K)) R.daraxtda.push(nom); if(W.town.S.furn.thing(x * K, z * K, .15) || W._eye.solid(x * K, z * K, .2)) R.narsa_ichida.push(nom + " " + i);
        if(P.some((q, j) => j > i && Math.hypot(q.position.x - x, q.position.z - z) < .06)) R.ustma_ust.push(nom); if(!W._eye.see([c.x, c.y, c.z], [x, .2, z])) R.korinmaydi.push(nom); });
      if(n === 3){ W.crowd("sinov", k, "angry", 12); const C = W._crowds.sinov.people; R.olomon += C.length; if(C.length < 9) R.olomon_kam.push(nom + ": " + C.length); for(const p of C) if(M.inB(p.position.x * K, p.position.z * K) >= 0 || M.onRoad(p.position.x * K, p.position.z * K)) R.olomon_devorda.push(nom);
        const all = [...["y1", "y2"].map((id, i) => W.stageActor(id, { seed: 41 + i * 4, female: !i }, "calm")), ...C], keldi = all.filter(p => p.userData.to); R.yurib_keldi += keldi.length; R.joyida_paydo += all.length - keldi.length;
        for(let s = 0; s < 300 && keldi.some(p => p.userData.to); s++){ W._people(.05); for(const p of keldi){ const x = p.position.x * K, z = p.position.z * K; if(M.inB(x, z) >= 0 || M.onRoad(x, z) || W.sites.inside(x, z) || M.wallD(x, z, 1) < .2 || trunk(x, z)) R.yolida_tosiq.push(nom + " " + x.toFixed(1) + "," + z.toFixed(1)); } }
        if(keldi.some(p => p.userData.to)) R.yetib_kelmadi.push(nom); W.clearCrowd("sinov"); }
    }
    if(k === "archa"){ W.setArcha(false); W.setSeason("summer"); } }
  return R; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); er = []
    g = b.new_page(viewport={"width": W, "height": H}); g.on("pageerror", lambda e: er.append(str(e)[:300])); g.set_default_timeout(560000)
    g.goto(f"http://localhost:{PORT}/scene.html#scene=@end&m=5"); g.wait_for_function("window.HK_W"); g.wait_for_timeout(2500); r = g.evaluate(JS); print(json.dumps(r, ensure_ascii=False, indent=1)); print("xato:", er or "yo'q")
    print("PASS" if not er and not any(isinstance(v, list) and v for v in r.values()) else "XATO"); b.close()
