# Build Bilga.
#   python3 build.py SITE_DIR [SERVER_DIR]
# SITE_DIR/index.html      the platform as a static demo (accounts live in the visitor's browser)
# SERVER_DIR/              the Node server and the same page wired to its API (default SITE_DIR/server)
# With GAMES=<folder holding kasb-sinovi.html, hokim.js, vazir.js, chegara.js, taksi.js, ypx.js, shahar-*.js> the games are copied to SITE_DIR/oyinlar.
import re, shutil, subprocess, os, sys, glob
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else f"{H}/dist")
SRV = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else f"{OUT}/server")
rd = lambda p: open(p, encoding="utf-8").read()
def uz(s):  # Uzbek apostrophes: o' g' -> oʻ gʻ, any other ' -> ʼ (the code uses no single quotes)
    s = re.sub(r"(?<=[oOgG])'", "ʻ", s)
    return s.replace("'", "ʼ")
if os.path.exists(f"{H}/i18n/make.py"):   # dictionary for Russian and English, from i18n/*.txt
    r0 = subprocess.run([sys.executable, f"{H}/i18n/make.py"], capture_output=True, text=True)
    if r0.returncode: print(r0.stdout, r0.stderr); sys.exit(1)
data, core = uz(rd(f"{H}/src/data.js")), uz(rd(f"{H}/src/core.js"))
appjs = uz("\n".join(rd(p) for p in sorted(glob.glob(f"{H}/src/app/*.js"))))
page = uz(rd(f"{H}/src/index.html")).replace("/*DATA*/", data, 1).replace("/*CORE*/", core, 1).replace("/*APP*/", appjs, 1)
js = page.split("<script>")[-1].split("</script>")[0]
open("/tmp/bilga_check.js", "w", encoding="utf-8").write(js)
r = subprocess.run(["node", "--check", "/tmp/bilga_check.js"], capture_output=True, text=True)
if r.returncode: print(r.stderr); sys.exit(1)
os.makedirs(OUT, exist_ok=True); os.makedirs(f"{SRV}/public", exist_ok=True)
open(f"{OUT}/index.html", "w", encoding="utf-8").write(page.replace("<!--API-->", "", 1))
open(f"{SRV}/public/index.html", "w", encoding="utf-8").write(page.replace("<!--API-->", '<meta name="bilga-api" content="/api/">', 1))
open(f"{SRV}/core.cjs", "w", encoding="utf-8").write(core)
open(f"{SRV}/data.cjs", "w", encoding="utf-8").write(data)
shutil.copy(f"{H}/server/server.mjs", f"{SRV}/server.mjs")
shutil.copy(f"{H}/server/package.json", f"{SRV}/package.json")
shutil.copy(f"{H}/server/migrate.mjs", f"{SRV}/migrate.mjs")
if os.path.isdir(f"{H}/src/rasm"): shutil.copytree(f"{H}/src/rasm", f"{OUT}/rasm", dirs_exist_ok=True)
shutil.copytree(f"{H}/src/lib", f"{OUT}/lib", dirs_exist_ok=True)  # QR reader, loaded only when a student adds a certificate photo  # served from the site folder (docs/)
G = os.environ.get("GAMES")
if G:
    os.makedirs(f"{OUT}/oyinlar/ovoz", exist_ok=True)
    shutil.copy(f"{G}/kasb-sinovi.html", f"{OUT}/oyinlar/index.html")
    for f in ["hokim.js", "vazir.js", "chegara.js", "taksi.js", "ypx.js"]: shutil.copy(f"{G}/{f}", f"{OUT}/oyinlar/{f}")
    for f in sorted(glob.glob(f"{G}/shahar-*.js")): shutil.copy(f, f"{OUT}/oyinlar/")   # YPX: Toshkent map, pictures, models
    shutil.copy(f"{G}/ovoz/index.json", f"{OUT}/oyinlar/ovoz/index.json")
print("built", OUT, SRV, len(page), "bytes")
