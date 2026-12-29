#!/usr/bin/env python3
# Overture Maps (asosi OpenStreetMap, ODbL) ma'lumotini build-map.mjs kutadigan osm-raw.json ko'rinishiga keltiradi: xaritaga yangi hudud qo'shish uchun.
# Ishlatish: python3 -I ochiq.py yukla <papka> <x0> <z0> <x1> <z1>          ochiq ma'lumotni yuklaydi (metr, o'yin koordinatasi; kalit kerak emas)
#            python3 -I ochiq.py yig <papka> <osm-raw.json> [qatorlar.json]   yig'adi; qatorlar.json: {"ko'cha nomi|bir tomonli|klass": qatorlar soni} (Overture'da qatorlar soni yo'q)
# Binolar OpenStreetMap'dan; OSM'da chizilmagan uylar Microsoft ML Buildings'dan (ODbL). Kerak: pip install overturemaps shapely
import sys, os, json, math, collections, zlib
LA, LO, KA, KO = 41.3245, 69.262, 111060.15592309023, 83721.26874958473      # center and scale of the game's map
RELEASE = "2026-12-16.0"; TYPES = "segment building building_part infrastructure land_use land water".split()

def yukla(dir_, x0, z0, x1, z1):
    import overturemaps.core as c, pyarrow.fs as fs, pyarrow.parquet as pq
    kw = dict(anonymous=True, region="us-west-2", connect_timeout=30, request_timeout=60)
    if os.environ.get("HTTPS_PROXY"): kw["proxy_options"] = os.environ["HTTPS_PROXY"]
    if os.environ.get("SSL_CERT_FILE"): kw["tls_ca_file_path"] = os.environ["SSL_CERT_FILE"]
    c._s3_filesystem = lambda *a, **k: fs.S3FileSystem(**kw); bb = (LO+x0/KO, LA-z1/KA, LO+x1/KO, LA-z0/KA)
    for t in TYPES: T = c.record_batch_reader(t, bb, release=RELEASE).read_all(); pq.write_table(T, f"{dir_}/{t}.parquet"); print(t, T.num_rows)

def yig(dir_, out, lanes_file=None):
    import pyarrow.parquet as pq, shapely
    lanes = json.load(open(lanes_file, encoding="utf8")) if lanes_file else {}
    load = lambda t: pq.read_table(f"{dir_}/{t}.parquet").to_pylist(); ways, rels, pois = [], [], []; ids = {}
    def nid(lon, lat): return ids.setdefault((round(lon, 7), round(lat, 7)), len(ids)+1)
    def num(q):                                   # OSM number, or a steady number made of the source's own name
        r = q["sources"][0].get("record_id") or q["id"]; r = r.split("@")[0]
        return int(r[1:]) if r[1:].isdigit() and r[0] in "nwr" else 10**10+zlib.crc32(r.encode())
    def tags_of(q): t = {k: v for k, v in (q.get("source_tags") or [])}; return t
    def named(q, t):
        n = q.get("names") or {}
        if n.get("primary"): t.setdefault("name", n["primary"])
        for k, v in (n.get("common") or []): t.setdefault("name:"+k, v)
        return t
    def way(i, t, c): ways.append(dict(id=i, tags=t, coords=[v for a, b in c for v in (b, a)], nodes=[nid(a, b) for a, b in c]))
    def area(i, t, g):
        ps = [p for p in ([g] if g.geom_type == "Polygon" else getattr(g, "geoms", [])) if p.geom_type == "Polygon"]
        if len(ps) == 1 and not ps[0].interiors: return way(i, t, [c[:2] for c in ps[0].exterior.coords])
        m = []
        for p in ps:
            for role, r in [("outer", p.exterior)]+[("inner", r) for r in p.interiors]: m.append(dict(role=role, coords=[v for a, b, *_ in r.coords for v in (b, a)]))
        rels.append(dict(id=i, tags=dict(t, type="multipolygon"), members=m))
    # ---- roads
    n = collections.Counter()
    for q in load("segment"):
        if q["subtype"] != "road" or q["class"] in (None, "unknown"): continue
        flags = [(f, r["between"]) for r in q["road_flags"] or [] for f in r["values"]]; whole = {f for f, b in flags if not b}
        if whole & {"is_abandoned", "is_under_construction", "is_indoor"}: continue
        t = {"highway": q["class"]+("_link" if q["subclass"] == "link" or "is_link" in whole else "")}; named(q, t)
        if q["class"] == "service" and q["subclass"]: t["service"] = q["subclass"]
        for a in q["access_restrictions"] or []:
            w = a["when"] or {}
            if a["access_type"] == "denied" and w.get("heading") and not any(w.get(k) for k in ("during", "using", "recognized", "mode", "vehicle")): t["oneway"] = "yes" if w["heading"] == "backward" else "-1"
        for s in q["speed_limits"] or []:
            if s["max_speed"] and not s["when"]: t["maxspeed"] = str(s["max_speed"]["value"])
        for r in q["width_rules"] or []:
            if r.get("value"): t["width"] = str(r["value"])
        name = t.get("name:uz") or t.get("name") or ""; L = lanes.get(f"{name}|{int(t.get('oneway') == 'yes')}|{t['highway']}")
        if L: t["lanes"] = str(L); n["qator soni ma'lum"] += 1
        c = [p[:2] for p in shapely.from_wkb(q["geometry"]).coords]; d = [0.]
        for a, b in zip(c, c[1:]): d.append(d[-1]+math.hypot((b[0]-a[0])*KO, (b[1]-a[1])*KA))
        cut = {0, len(c)-1}                       # a bridge or tunnel that is only a part of the piece becomes a way of its own
        for f, b in flags:
            if b: cut |= {min(range(len(c)), key=lambda i: abs(d[i]/d[-1]-v)) for v in b}
        cut = sorted(cut)
        for a, b in zip(cut, cut[1:]):
            m = (d[a]+d[b])/2/d[-1]; on = whole | {f for f, r in flags if r and r[0] <= m <= r[1]}; u = dict(t)
            if "is_bridge" in on: u["bridge"] = "yes"
            if "is_tunnel" in on: u["tunnel"] = "yes"
            for r in q["level_rules"] or []:
                if r["value"] and (not r["between"] or r["between"][0] <= m <= r["between"][1]): u["layer"] = str(r["value"])
            way(num(q), u, c[a:b+1]); n["yo'l"] += 1
    # ---- buildings
    KIND = {"medical": "hospital", "commercial": "commercial", "education": "school", "civic": "civic", "religious": "mosque", "industrial": "industrial", "outbuilding": "shed", "transportation": "service", "entertainment": "public", "service": "service", "residential": "residential"}
    for t_, l in (("building", load("building")), ("building:part", load("building_part"))):
        for q in l:
            if q.get("is_underground"): continue
            src = q["sources"][0]["dataset"]; g = shapely.from_wkb(q["geometry"])
            if src != "OpenStreetMap" and src != "Microsoft ML Buildings": continue
            t = named(q, {t_: q.get("class") or KIND.get(q.get("subtype"), "yes")}); n[src] += 1
            for k, v in (("height", q["height"]), ("min_height", q["min_height"]), ("building:levels", q["num_floors"]), ("building:min_level", q["min_floor"]), ("roof:shape", q["roof_shape"]), ("roof:height", q["roof_height"]), ("building:colour", q["facade_color"]), ("roof:colour", q["roof_color"])):
                if v is not None: t[k] = str(v)
            if src != "OpenStreetMap": t["source"] = src
            area(num(q), t, g)
    # ---- everything else keeps its OSM tags
    for k in ("infrastructure", "land_use", "land", "water"):
        for q in load(k):
            t = named(q, tags_of(q)); g = shapely.from_wkb(q["geometry"])
            if not t or "building" in t or ("highway" in t and g.geom_type != "Point" and "area" not in t and t["highway"] != "pedestrian"): continue      # bridges are listed twice, once as a road
            if g.geom_type == "Point": pois.append(dict(id=num(q), lat=g.y, lon=g.x, tags=t))
            elif g.geom_type == "LineString": way(num(q), t, [c[:2] for c in g.coords])
            elif g.geom_type == "MultiLineString": [way(num(q), t, [c[:2] for c in p.coords]) for p in g.geoms]
            else: area(num(q), t, g)
    json.dump(dict(ways=ways, relations=rels, pois=pois), open(out, "w", encoding="utf8"), ensure_ascii=False); print("ways", len(ways), "relations", len(rels), "pois", len(pois), dict(n))

if __name__ == "__main__":
    a = sys.argv[1:]; yukla(a[1], *map(float, a[2:6])) if a[0] == "yukla" else yig(*a[1:])
