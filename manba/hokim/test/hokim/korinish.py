# Hokim: shaharchaning ko'rinishi. Tanlangan joylarni fasl, vaqt va ob-havo bo'yicha suratga oladi, chizish hajmini (chaqiruv, uchburchak) ham yozadi. Rasmlar /tmp/hokim-rasm/ ga yoziladi.
# dist/ ichida (test/pages/scene.html ham o'sha yerda) `python3 -m http.server 8777`, keyin:
#   python3 test/hokim/korinish.py nom hokimiyat navbahor zavod          (world.js dagi LOCS nomlari; hech narsa yozilmasa hammasi)
#   python3 test/hokim/korinish.py nom -3:-.8:6:.4:.3                     (erkin kamera: x:z:masofa:burchak:balandlik, map.js birligida)
# FASL=winter|spring|summer|autumn  TOD=day|eve|night  OBH=rain|snow|fog|cloudy  O=844x390  YENGIL=1 (telefon sifati)  GAP=3 (shuncha odam gaplashib turadi)  QURISH=lunapark,shifoxona (qaror bilan qurilganlar)
import sys, os, json
from playwright.sync_api import sync_playwright
E = os.environ.get; nom = sys.argv[1] if len(sys.argv) > 1 else "k"; W, H = (int(v) for v in E("O", "1280x720").split("x")); os.makedirs("/tmp/hokim-rasm", exist_ok=True)
UA = "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36" if E("YENGIL") else None
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]); er = []
    g = b.new_page(viewport={"width": W, "height": H}, user_agent=UA); g.on("pageerror", lambda e: er.append(str(e)[:300])); g.on("console", lambda m: er.append(m.text[:200]) if m.type == "error" and "404" not in m.text else None)
    g.goto(f"http://localhost:{E('PORT', '8777')}/scene.html#scene=@end&m=5"); g.wait_for_function("window.HK_W", timeout=300000); g.wait_for_timeout(2500)
    g.add_style_tag(content=".hk>*:not(canvas),.hk .hk-ov,.w-tag{display:none!important}")
    g.evaluate("([s,t,w,q])=>{const W=HK_W; W.setView(null); W.setInset(0); W.clearStage(); W.clearCrowds(); for(const id of q) W.setSite(id,'done',{yangi_bozor:'bozor_yangi',park:'savdo'}[id]||id); W.setSeason(s); W.setTime(t); W.setWeather(w||null)}", [E("FASL", "summer"), E("TOD", "day"), E("OBH", ""), [q for q in E("QURISH", "").split(",") if q]])
    for k in sys.argv[2:] or g.evaluate("Object.keys(HK_W.locs)"):
        q = k.split(":")
        if len(q) > 1: g.evaluate("([x,z,d,a,h])=>{const W=HK_W; W.controls.target.set(x,.1,z); W.camera.position.set(x+Math.sin(a)*Math.cos(h)*d,.1+Math.sin(h)*d,z+Math.cos(a)*Math.cos(h)*d)}", [float(v) for v in q[:5]])
        elif E("GAP"): g.evaluate("([k,n])=>{const W=HK_W; W.clearStage(); W.stage(k); for(let i=0;i<n;i++) W.stageActor('k'+i,{seed:11+i*7,female:i%2===1},'calm')}", [k, int(E("GAP"))])
        else: g.evaluate("k=>{HK_W.clearStage(); HK_W.focus(k,.001)}", k)
        g.wait_for_timeout(2400 if E("GAP") else 1200); f = f"/tmp/hokim-rasm/{nom}_{k.replace(':', '_')}.jpg"; g.screenshot(path=f, type="jpeg", quality=88)
        print(f, json.dumps(g.evaluate("()=>{const i=HK_W.renderer.info.render; return {chaqiruv:i.calls,uchburchak:i.triangles}}")))
    print("xato:", er[:5] or "yo'q"); b.close()
