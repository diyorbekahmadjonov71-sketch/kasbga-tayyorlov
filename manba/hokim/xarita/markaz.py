#!/usr/bin/env python3
# xarita.py ning ikkinchi kirishi (center.json) OpenStreetMap nusxasining o'zidan: piyoda o'tish joylari (zebra va svetoforli), maktab, bog'cha va shifoxonalar.
# Ishlatish: python3 markaz.py <osm-raw.json> <center.json>
#   osm-raw.json — toshkent-gta reposidagi tools/extract-osm.mjs natijasi (uzbekistan-latest.osm.pbf, Geofabrik, ODbL).
# Koordinatalar build-map.mjs dagi bilan bir xil (markaz 41.3245, 69.262; x sharqqa, z janubga, metr), shuning uchun xarita2.py dagi C0 nolga teng.
# Binolarning «style» i (oldingi center.json da bor edi) OSM'da yo'q: buildings bo'sh qoladi, xarita2.py binoning ko'rinishini balandligi va turidan tanlaydi.
import sys, json, math

SRC, OUT = sys.argv[1], sys.argv[2]
LAT0, LON0 = 41.3245, 69.262
R = math.pi / 180
M_LAT = 111132.92 - 559.82 * math.cos(2 * LAT0 * R) + 1.175 * math.cos(4 * LAT0 * R)
M_LON = 111412.84 * math.cos(LAT0 * R) - 93.5 * math.cos(3 * LAT0 * R)
xz = lambda lat, lon: [round((lon - LON0) * M_LON, 2), round(-(lat - LAT0) * M_LAT, 2)]

d = json.load(open(SRC, encoding="utf8"))
cross, pois = [], []
for p in d["pois"]:
    t = p["tags"]
    if t.get("highway") == "crossing" or ("crossing" in t and t.get("highway") in (None, "crossing", "traffic_signals")):
        c = t.get("crossing", "")
        if c in ("no", "unmarked", "informal"): continue
        sig = c == "traffic_signals" or t.get("crossing:signals") == "yes" or t.get("highway") == "traffic_signals"
        q = {"kind": "signal" if sig else "zebra", "position": xz(p["lat"], p["lon"])}
        if sig: q["controllerId"] = "ped-%d" % p["id"]   # lights of the crossing itself (xarita2.py: a signal between junctions)
        cross.append(q)
    a = t.get("amenity")
    if a in ("school", "hospital", "kindergarten"): pois.append({"kind": a, "position": xz(p["lat"], p["lon"]), "name": t.get("name", "")})
for w in d["ways"]:
    a = w["tags"].get("amenity")
    if a not in ("school", "hospital", "kindergarten"): continue
    c = [(w["coords"][i], w["coords"][i + 1]) for i in range(0, len(w["coords"]), 2) if w["coords"][i] is not None]
    if not c: continue
    lat = sum(q[0] for q in c) / len(c); lon = sum(q[1] for q in c) / len(c)
    pois.append({"kind": a, "position": xz(lat, lon), "name": w["tags"].get("name", "")})
out = {"origin": {"lat": LAT0, "lon": LON0}, "source": "OpenStreetMap contributors (ODbL)", "crossings": cross, "pois": pois, "buildings": []}
json.dump(out, open(OUT, "w", encoding="utf8"), ensure_ascii=False)
print("crossings", len(cross), "with lights", sum(1 for q in cross if q["kind"] == "signal"), "pois", {k: sum(1 for q in pois if q["kind"] == k) for k in ("school", "hospital", "kindergarten")})
