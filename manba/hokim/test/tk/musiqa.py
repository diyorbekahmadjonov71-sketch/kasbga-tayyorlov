# Mashinadagi musiqa (musiqa.js) taksi va YPX o'yinlarida: qidiruv, natijalar, qo'yish, navbat, keyingisiga o'tish,
# kichik pleyer, kabinada markaziy ekran ustida turishi, havola bilan qo'yish, kalit yo'q / qidiruv tugagan xabarlari, telefon.
# YouTube'ning o'rniga soxta pleyer va soxta qidiruv javobi ishlatiladi (bu muhitda YouTube'ga ulanib bo'lmaydi).
# Oldin: node build-taksi.mjs && node build-ypx.mjs, tk.html va yp.html ni dist/ ga ko'chiring, dist/ da python3 -m http.server 8777.
import sys, os, json, base64
PORT = __import__("os").environ.get("PORT", "8777")
sys.path.insert(0, os.path.dirname(__file__)); from oyna import *
OUT = os.environ.get("OUT", "/tmp/musiqa"); os.makedirs(OUT, exist_ok=True)
PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==")
FAKE = """
window.MZ_YT_KEY = "sinov"; window.__yt = [];
window.YT = { Player: class {
  constructor(el, o){ this.o = o; this.v = o.videoId; this.f = document.createElement("div"); this.f.style.cssText = "background:#111;color:#fff;display:grid;place-items:center;font:600 13px sans-serif"; this.f.textContent = "YouTube pleyeri (sinov)";
    el.replaceWith(this.f); window.__yt.push(["new", o.videoId || o.playerVars.list]); window.__ytp = this; setTimeout(() => o.events.onReady({ target: this }), 20); }
  getIframe(){ return this.f } playVideo(){ this.o.events.onStateChange({ data: 1, target: this }) }
  loadVideoById(v){ this.v = v; window.__yt.push(["load", v]); this.playVideo() } loadPlaylist(o){ window.__yt.push(["list", o.list]); this.playVideo() }
  getVideoData(){ return { title: "Nomi " + this.v } } getPlaylistIndex(){ return 0 } getPlaylist(){ return null }
  destroy(){ this.f.remove(); window.__yt.push(["destroy"]) } end(){ this.o.events.onStateChange({ data: 0, target: this }) } err(c){ this.o.events.onError({ data: c, target: this }) } } };
"""
ITEMS = [{"id": {"videoId": f"vid{n:08d}"}, "snippet": {"title": f"Qo&#39;shiq {n} &amp; do&#39;stlar", "channelTitle": f"Ijrochi {n}", "thumbnails": {"default": {"url": f"https://i.ytimg.com/vi/vid{n:08d}/default.jpg"}}}} for n in range(1, 7)]
fails = []
def check(ok, what):
    print(("OK   " if ok else "XATO ") + what)
    if not ok: fails.append(what)

def page(p, game="tk", w=1280, h=720, q="lang=uz&fast", fake=True, search="ok"):
    b = p.chromium.launch(executable_path=CHROME, args=ARGS); c = b.new_context(viewport={"width": w, "height": h}, is_mobile="touch" in q, has_touch="touch" in q); g = c.new_page(); er = []
    g.on("pageerror", lambda e: er.append("PAGE " + str(e)[:300])); g.on("console", lambda m: er.append(m.text[:200]) if m.type == "error" and "404" not in m.text and "Failed to load resource" not in m.text and "Content Security Policy" not in m.text else 0)
    if fake: g.add_init_script(FAKE)
    def api(route):
        if search == "quota": return route.fulfill(status=403, content_type="application/json", body=json.dumps({"error": {"errors": [{"reason": "quotaExceeded"}]}}))
        u = route.request.url; ok = "videoCategoryId" in u or "cat" in search
        route.fulfill(status=200, content_type="application/json", body=json.dumps({"items": ITEMS if ok or search == "ok" else []}))
    g.route("https://www.googleapis.com/**", api); g.route("https://i.ytimg.com/**", lambda r: r.fulfill(status=200, content_type="image/png", body=PNG))
    G = "TKG" if game.startswith("tk") else "YPG"
    g.goto("http://localhost:" + PORT + f"/{game}.html?" + q); g.wait_for_selector(".md.start:not(.yuk) [data-v=new]", timeout=300000); g.evaluate(G + ".mute=true")
    g.click("[data-v=new]")
    for _ in range(300):
        if g.evaluate("!!document.querySelector('[data-v=go]')"): break
        g.evaluate(G + ".sim(.1)")
    g.click("[data-v=go]")
    for _ in range(600):
        if not g.evaluate(G + ".busy"): break
        g.evaluate(G + ".sim(.1)")
    return b, g, er, G

def shot(g, G, name, cam=None):
    if cam is not None: g.evaluate(f"{G}.setCam({cam})")
    g.evaluate(G + ".shotNow()"); g.screenshot(path=f"{OUT}/{name}.png")

box = "(() => { const r = document.querySelector('.mz').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; })()"
with sync_playwright() as p:
    # ---- taxi, computer
    b, g, er, G = page(p)
    g.keyboard.press("KeyM"); g.wait_for_timeout(100)
    check(g.evaluate("!document.querySelector('.mz').hidden && document.querySelector('.mz').classList.contains('find')"), "M bilan qidiruv paneli ochildi")
    g.fill(".mz-in", "wwwwwwww"); u0 = g.evaluate(G + ".car.u"); g.evaluate(G + ".sim(.5)"); check(abs(g.evaluate(G + ".car.u")) < .05 and abs(u0) < .05, "qidiruv maydoniga yozish mashinani yurgizmaydi")
    g.fill(".mz-in", "Yulduz Usmonova"); g.press(".mz-in", "Enter"); g.wait_for_selector(".mz-res li", timeout=5000)
    n = g.evaluate("document.querySelectorAll('.mz-res:not(.mz-q):not(.mz-rc) li').length"); t1 = g.evaluate("document.querySelector('.mz-res li .tx b').textContent")
    check(n == 6 and t1 == "Qo'shiq 1 & do'stlar", f"natijalar: {n} ta, nomi «{t1}» (HTML belgilari ochilgan)")
    shot(g, G, "1-natijalar", 0)
    g.click(".mz-res li:nth-child(1) button:has-text('Qo')"); g.wait_for_timeout(200)
    r = g.evaluate(box); check(r[2] == 200 and 230 <= r[3] <= 240, f"qo'shiq qo'yilgach pleyer kichik: {r[2]}×{r[3]} (eng kami 200×200 + sarlavha)")
    pr = g.evaluate("(() => { const r = document.querySelector('.mz-pl').getBoundingClientRect(); return [r.width, r.height]; })()"); check(pr[0] >= 200 and pr[1] >= 200, f"pleyer YouTube talabidan kichik emas: {pr}")
    check(g.evaluate("window.__yt[0][0] === 'new' && window.__yt[0][1] === 'vid00000001'"), "birinchi qo'shiq chalmoqda")
    shot(g, G, "2-kichik-tashqari", 0)
    g.click(".mz-fd"); g.wait_for_selector(".mz.find"); g.click(".mz-res li:nth-child(2) button.l"); g.click(".mz-res li:nth-child(3) button.l")
    q = g.evaluate("JSON.parse(localStorage.getItem('kasb-musiqa-v1')).queue.map(x => x.v)"); check(q == ["vid00000002", "vid00000003"], f"navbatga ikkita qo'shildi: {q}")
    shot(g, G, "3-qidiruv-chalayotganda", 0)
    pr = g.evaluate("(() => { const r = document.querySelector('.mz-pl').getBoundingClientRect(); return [r.width, r.height]; })()"); check(pr[0] >= 200 and pr[1] >= 200, f"qidirayotganda ham pleyer ko'rinib turadi: {pr}")
    g.click(".mz-fd"); g.evaluate("window.__ytp.end()"); g.wait_for_timeout(100)
    check(g.evaluate("window.__yt.some(x => x[0] === 'load' && x[1] === 'vid00000002')") and g.evaluate("JSON.parse(localStorage.getItem('kasb-musiqa-v1')).queue.length") == 1, "qo'shiq tugadi: navbatdagisi o'zi qo'yildi")
    # cabin: on the middle screen
    shot(g, G, "4-kabina", 1); d = g.evaluate("document.querySelector('.mz').classList.contains('dock')"); r = g.evaluate(box)
    scr = g.evaluate(f"""(() => {{ const m = {G}.car && document.querySelector('.hk-cv'); return 1 }})()""")
    check(d and r[2] >= 200 and r[3] >= 200, f"kabinada pleyer markaziy ekran ustida: {r}")
    shot(g, G, "5-yana-tashqari", 0); r2 = g.evaluate(box); check(not g.evaluate("document.querySelector('.mz').classList.contains('dock')") and r2[0] <= 20 and r2[2] == 200, f"tashqariga qaytganda o'z burchagiga qaytdi: {r2}")
    g.evaluate("window.__ytp.err(150)"); g.wait_for_timeout(100)
    check(g.evaluate("window.__yt.some(x => x[0] === 'load' && x[1] === 'vid00000003')"), "egasi ruxsat bermagan qo'shiq: keyingisi qo'yildi")
    g.click(".mz-x"); check(g.evaluate("document.querySelector('.mz').hidden && window.__yt.at(-1)[0] === 'destroy'"), "yopilganda musiqa to'xtadi")
    g.keyboard.press("KeyM"); g.fill(".mz-in", "https://youtu.be/dQw4w9WgXcQ"); g.press(".mz-in", "Enter"); g.wait_for_timeout(300)
    check(g.evaluate("window.__yt.some(x => (x[0] === 'new' || x[0] === 'load') && x[1] === 'dQw4w9WgXcQ')"), "havola bilan qo'yish ishlaydi")
    g.click(".mz-fd"); g.fill(".mz-in", "https://example.com/qoshiq"); g.press(".mz-in", "Enter"); check("havolasiga" in g.inner_text(".mz-msg"), "boshqa saytning havolasi: xabar")
    b.close(); er_all = er
    # ---- no key, and today's searches used up
    b, g, er, G = page(p, fake=False); g.keyboard.press("KeyM"); g.fill(".mz-in", "Sevara"); g.press(".mz-in", "Enter"); g.wait_for_timeout(800)
    check("kaliti" in g.inner_text(".mz-msg"), "kalit yo'q: «qidiruv yoqilmagan» xabari"); b.close(); er_all += er
    b, g, er, G = page(p, search="quota"); g.keyboard.press("KeyM"); g.fill(".mz-in", "Sevara"); g.press(".mz-in", "Enter"); g.wait_for_timeout(500)
    check("tugadi" in g.inner_text(".mz-msg"), "qidiruvlar tugadi: xabar"); b.close(); er_all += er
    # ---- phone held upright
    b, g, er, G = page(p, w=390, h=844, q="lang=ru&fast&touch"); g.click(".mz-b"); g.fill(".mz-in", "Rayhon"); g.press(".mz-in", "Enter"); g.wait_for_selector(".mz-res li")
    shot(g, G, "6-telefon-qidiruv"); wd = g.evaluate("document.documentElement.scrollWidth"); r = g.evaluate(box); check(wd <= 390 and r[0] + r[2] <= 390, f"telefonda panel ekranga sig'adi: {r}, sahifa kengligi {wd}")
    g.click(".mz-res li:nth-child(1) button:not(.l)"); g.wait_for_timeout(200); shot(g, G, "7-telefon-kichik"); r = g.evaluate(box); check(r[2] == 200, f"telefonda kichik pleyer: {r}")
    b.close(); er_all += er
    # ---- YPX: the same player, on the patrol car's screen; not while the inspector walks
    b, g, er, G = page(p, game="yp"); g.keyboard.press("KeyM"); g.fill(".mz-in", "Ozodbek"); g.press(".mz-in", "Enter"); g.wait_for_selector(".mz-res li"); g.click(".mz-res li:nth-child(1) button:not(.l)")
    shot(g, G, "8-ypx-kabina", 1); r = g.evaluate(box); check(g.evaluate("document.querySelector('.mz').classList.contains('dock')") and r[2] >= 200, f"YPX kabinasida pleyer ekran ustida: {r}")
    shot(g, G, "9-ypx-tashqari", 0); check(not g.evaluate("document.querySelector('.mz').classList.contains('dock')"), "YPX: tashqaridan qaralganda burchakda")
    b.close(); er_all += er
    # ---- a page that forbids other sites (as a Claude artifact does): the words go to YouTube's own search as a link
    b, g, er, G = page(p, game="tk-csp", fake=False); g.keyboard.press("KeyM"); g.wait_for_timeout(1500)
    check(g.evaluate("!document.querySelector('.mz .blk').hidden"), "YouTube taqiqlangan sahifada tushuntirish chiqdi")
    g.fill(".mz-in", "Sevara Nazarxon"); g.press(".mz-in", "Enter"); h = g.get_attribute(".mz-yq", "href") or ""
    check(g.is_visible(".mz-yq") and h.startswith("https://www.youtube.com/results?search_query=Sevara"), f"so'z YouTube qidiruviga havola bo'ldi: {h}")
    shot(g, G, "10-taqiqlangan-sahifa", 0); b.close(); er_all += er
    check(not er_all, "konsolda xato yo'q " + str(er_all[:3]))
print("HAMMASI TO'G'RI" if not fails else f"{len(fails)} XATO"); sys.exit(1 if fails else 0)
