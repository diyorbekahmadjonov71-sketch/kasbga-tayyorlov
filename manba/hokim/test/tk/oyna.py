# Taksi o'yini testlari uchun umumiy qism: sahifani ochadi, haftani boshlaydi, o'yinni qadam-baqadam yuritadi.
# Oldin: manba/hokim da node build-taksi.mjs, test/pages/tk.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777.
import os
from playwright.sync_api import sync_playwright
PORT = __import__("os").environ.get("PORT", "8777")
ARGS = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--no-sandbox"]
OUT = os.environ.get("OUT", "/tmp/tk"); os.makedirs(OUT, exist_ok=True)
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")

def ochish(p, w=1280, h=720, q="lang=uz&fast", boshla=True):
    """sahifani ochadi; boshla=True bo'lsa «Yangi hafta» va «Smenani boshlash» bosiladi"""
    b = p.chromium.launch(executable_path=CHROME, args=ARGS); g = b.new_page(viewport={"width": w, "height": h}); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:500])); g.on("console", lambda m: er.append(m.text[:300]) if m.type == "error" and "404" not in m.text else 0)
    g.goto("http://localhost:" + PORT + "/tk.html?" + q); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000); g.evaluate("TKG.mute=true")
    if boshla:
        g.click("[data-v=new]"); kut(g, "!!document.querySelector('[data-v=go]')", 20); g.click("[data-v=go]"); kut(g, "!TKG.busy", 60)  # haydovchi piyoda kelib mashinaga o'tiradi
    return b, g, er

def kut(g, shart, sek=40, qadam=.1):
    """shart bajarilguncha o'yinni yuritadi"""
    for _ in range(int(sek / qadam)):
        if g.evaluate(shart): return True
        g.evaluate(f"TKG.sim({qadam})")
    return False

def rasm(g, nom, kamera=None):
    if kamera is not None: g.evaluate(f"TKG.setCam({kamera})")
    g.evaluate("TKG.shotNow()"); g.screenshot(path=f"{OUT}/{nom}.png")

def yoqilgi(g, tugma="last-child", majbur=False):
    """yoqilg'i kam bo'lsa (yoki majbur=True): yoqilg'i katakchasini bosadi, eng yaqin shoxobchaga borib quyadi"""
    if not majbur and g.evaluate("TKG.S.fuel / 46 >= .2 || TKG.S.cng >= 3"): return False
    if not g.evaluate("!!TKG.D.fuelNav"): g.evaluate("TKG.gasNav()")
    g.evaluate("TKG.park(TKG.D.fuelNav)"); g.evaluate("TKG.sim(.3)"); g.evaluate("TKG.act()"); g.wait_for_selector(".fuelo button"); g.click(f".fuelo button:{tugma}"); kut(g, "!TKG.busy", 30); return True
