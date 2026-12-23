# MyNextJobs menyusidagi kasb egalarining rasmlari: har kasb uchun o'yinlardagi odam modeli studiyada chiziladi va
# manba/kasb-sinovi/rasm/<kasb>.webp ga yoziladi (shaffof fon). Avval: node build-kasbrasm.mjs, dist/ ga shahar-odam.js,
# kasb-odam.js, idora-odam.js, talim-odam.js, oqituvchi-odam.js, shifokor-odam.js ni ko'chiring va dist/ da
# python3 -m http.server 8781 ni oching (savdo-odam.js va kasbrasm.html ni build o'zi qo'yadi;
# chegarachi formasi chodam.js da). Keyin manba/hokim ichida: python3 ichki/kasbrasm.py [kasb ...]
import base64, io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
# kasb -> model (yuzlari takrorlanmaydi; erkak va ayollar aralash)
# yuzi buzilgan modellar olinmagan (biz, vazf, chgf, tadf, man: lab va ko'z atrofi g'alati chiqadi), yuzi toza modellar tanlangan
KASB = {"hokim": "vaz", "moliya": "bank", "talim": "solf", "oqituvchi": "oqi", "shifokor": "dokf", "chegarachi": "chg",
        "soliq": "sol", "bank": "bankf", "tadbirkor": "opa", "taksi": "ota", "ypx": "ypx"}
# modelning oyog'i yerdan pastda bo'lsa, shuncha metr ko'tariladi (opa ~5 sm botib turadi, rasmda oyog'i kesilardi)
LIFT = {"opa": .055}
OUT = os.path.join(os.path.dirname(__file__), "..", "..", "kasb-sinovi", "rasm")
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS); g = b.new_page(viewport={"width": 700, "height": 1300})
    g.goto("http://localhost:8781/kasbrasm.html"); g.wait_for_function("window.kasbRasm && window.ShSavdo", timeout=60000)
    for kasb, model in KASB.items():
        if sys.argv[1:] and kasb not in sys.argv[1:]: continue
        u = g.evaluate(f"kasbRasm({{type: '{model}', turn: .28, y: {LIFT.get(model, 0)}}})")
        im = Image.open(io.BytesIO(base64.b64decode(u.split(",")[1]))).convert("RGBA")
        bb = im.getbbox(); im = im.crop((70, 0, 570, 1280))  # the same window for everybody: 500 x 1280
        im.save(os.path.join(OUT, kasb + ".webp"), "WEBP", quality=84, method=6)
        top = im.getbbox()[1]  # boshning tepasi; fy = yuz markazi (profil sahifasidagi kichik rasm uchun, mnj.js ga yoziladi)
        print(kasb, model, bb, os.path.getsize(os.path.join(OUT, kasb + ".webp")) // 1024, "KB", "fy:", round((top + 70) / 1280, 3))
    b.close()
