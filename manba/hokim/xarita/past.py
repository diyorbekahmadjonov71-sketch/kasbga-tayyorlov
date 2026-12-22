#!/usr/bin/env python3
# Og'ir GLB modelni yengil qiladi: soddalashtirilgan shakl, yangi UV va asl rangdan pishirilgan (bake) tekstura.
# python3 past.py mashina|odam|narsa <kirish.glb> <nom> <chiqish papkasi> [uzunlik yoki bo'y] [g'ildirak radiusi]     (kerak: bpy, numpy, opencv)
import bpy, sys, math, os, numpy as np, cv2
kind, inp, name, OUT = sys.argv[1:5]; SIZE = float(sys.argv[5]); R = float(sys.argv[6]) if len(sys.argv) > 6 else 0
PAT = name == "patrul"; Z = 2048 if PAT else 1024 if kind == "mashina" or name in ("panel", "eshik", "kursi", "palov", "choy", "meva") else 512 if kind == "narsa" else 768
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=inp); sc = bpy.context.scene
src = max((o for o in sc.objects if o.type == "MESH"), key=lambda o: len(o.data.polygons)); me = src.data
nv = len(me.vertices); P = np.empty(nv*3, np.float32); me.vertices.foreach_get("co", P); P = P.reshape(-1, 3); mw = np.array(src.matrix_world); P = P@mw[:3, :3].T+mw[:3, 3]; P = P[:, [0, 2, 1]]*[1, 1, -1]       # back to y up
nl = len(me.loops); li = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", li); uv = np.empty(nl*2, np.float32); me.uv_layers[0].data.foreach_get("uv", uv); uv = uv.reshape(-1, 2); T = li.reshape(-1, 3); TU = uv.reshape(-1, 3, 2)
img = {}
for n in src.material_slots[0].material.node_tree.nodes:
    if n.type == "TEX_IMAGE": img[n.outputs[0].links[0].to_socket.name if n.outputs[0].links else "?"] = n.image
print({k: tuple(v.size) for k, v in img.items()})
def arr(im): a = np.empty(im.size[0]*im.size[1]*4, np.float32); im.pixels.foreach_get(a); return a.reshape(im.size[1], im.size[0], 4)
base = arr(next(v for k, v in img.items() if "Base" in k)); rough = next((v for k, v in img.items() if "Color" == k or "Rough" in k), None)
def col(u): h, w = base.shape[:2]; return base[np.clip((u[..., 1] % 1*h).astype(int), 0, h-1), np.clip((u[..., 0] % 1*w).astype(int), 0, w-1), :3]
mn, mx = P.min(0), P.max(0); c = (mn+mx)/2
if kind == "mashina":
    ax = 0 if mx[0]-mn[0] > mx[2]-mn[2] else 2; k = SIZE/max(mx[0]-mn[0], mx[2]-mn[2]); q = col(TU.mean(1)); red = (q[:, 0] > .45) & (q[:, 1] < .28) & (q[:, 2] < .28); pc = P[T].mean(1)[:, ax]-c[ax]; far = np.abs(pc) > (mx[ax]-mn[ax])*.36; f = -1 if np.sign(pc[red & far]).sum() > 0 else 1
    A = np.empty_like(P); d = (P-[c[0], mn[1], c[2]])*k
    if ax == 2: A[:] = d*[f, 1, f]
    else: A[:, 0], A[:, 1], A[:, 2] = -d[:, 2]*f, d[:, 1], d[:, 0]*f
elif kind == "narsa": k = SIZE/(mx[0]-mn[0]); A = (P-c)*k*[-1, 1, -1]      # width given; turned to face backwards, as seen by the driver
else: k = SIZE/(mx[1]-mn[1]); A = (P-[c[0], mn[1], c[2]])*k
def mk(nm, tri, tuv=None, mat=None):
    u, inv = np.unique(tri, return_inverse=True); m = bpy.data.meshes.new(nm); m.from_pydata(A[u].tolist(), [], inv.reshape(-1, 3).tolist())
    if tuv is not None: l = m.uv_layers.new(name="u"); l.data.foreach_set("uv", tuv.reshape(-1))
    m.polygons.foreach_set("use_smooth", np.ones(len(m.polygons), bool)); o = bpy.data.objects.new(nm, m); sc.collection.objects.link(o)
    if mat: m.materials.append(mat)
    return o
def emit(im, srgb):
    m = bpy.data.materials.new("e"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); a = t.nodes.new("ShaderNodeTexImage"); a.image = im; e = t.nodes.new("ShaderNodeEmission"); o = t.nodes.new("ShaderNodeOutputMaterial"); t.links.new(a.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0]); return m
bimg = next(v for k, v in img.items() if "Base" in k); mb = emit(bimg, True); mr = emit(rough, False) if rough else None
def act(o, others=()):
    bpy.ops.object.select_all(action="DESELECT")
    for q in others: q.select_set(True)
    o.select_set(True); bpy.context.view_layer.objects.active = o
def low(o, target, ang=38, weld=2e-4):
    l = o.copy(); l.data = o.data.copy(); l.data.materials.clear(); sc.collection.objects.link(l); act(l)
    while l.data.uv_layers: l.data.uv_layers.remove(l.data.uv_layers[0])
    w = l.modifiers.new("w", "WELD"); w.merge_threshold = weld; d = l.modifiers.new("d", "DECIMATE"); d.ratio = 1
    bpy.context.view_layer.update(); n = len(l.evaluated_get(bpy.context.evaluated_depsgraph_get()).data.polygons); d.ratio = min(1, target/n); d.use_collapse_triangulate = True
    if kind == "mashina": d.use_symmetry = True; d.symmetry_axis = "X"
    for q in ("w", "d"): bpy.ops.object.modifier_apply(modifier=q)
    l.data.polygons.foreach_set("use_smooth", np.ones(len(l.data.polygons), bool)); l.data.set_sharp_from_angle(angle=math.radians(ang)); return l
def unwrap(o, ang=66, margin=.003): act(o); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.smart_project(angle_limit=math.radians(ang), island_margin=margin, area_weight=.2); bpy.ops.object.mode_set(mode="OBJECT")
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = 4; sc.cycles.use_denoising = False
def bake(his, lo, ext, dist, mats, z=Z):
    res = []
    for mt, dflt in mats:
        im = bpy.data.images.new("b", z, z, float_buffer=False); im.colorspace_settings.name = "sRGB" if mt is mb else "Non-Color"; m = bpy.data.materials.new("t"); m.use_nodes = True; n = m.node_tree.nodes.new("ShaderNodeTexImage"); n.image = im; m.node_tree.nodes.active = n
        for l in lo: l.data.materials.clear(); l.data.materials.append(m)
        for h, l in zip(his, lo):
            h.data.materials.clear(); h.data.materials.append(mt); act(l, [h]); bpy.ops.object.bake(type="EMIT", use_selected_to_active=True, cage_extrusion=ext, max_ray_distance=dist, margin=6, use_clear=l is lo[0])
        res.append(arr(im)[::-1, :, :3].copy())
    return res
def out(o):
    m = o.data; m.calc_loop_triangles(); n = len(m.loops); vi = np.empty(n, np.int32); m.loops.foreach_get("vertex_index", vi); co = np.empty(len(m.vertices)*3, np.float32); m.vertices.foreach_get("co", co); co = co.reshape(-1, 3); nr = np.empty(n*3, np.float32); m.corner_normals.foreach_get("vector", nr); nr = nr.reshape(-1, 3); u = np.empty(n*2, np.float32); m.uv_layers[0].data.foreach_get("uv", u); u = u.reshape(-1, 2); tl = np.empty(len(m.loop_triangles)*3, np.int32); m.loop_triangles.foreach_get("loops", tl)
    key = np.round(np.hstack([co[vi]*4e3, nr*60, u*4e3])).astype(np.int64); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); return dict(p=co[vi][first], n=nr[first], u=u[first], i=inv.reshape(-1)[tl].astype(np.uint32), v=vi[first])
def scene_floor(): pass
res = {}
if kind == "mashina":
    tp = A[T].mean(1); lw = A[A[:, 1] < .035*(R/.3)]; mid = lambda v: (np.quantile(v, .1)+np.quantile(v, .9))/2; zf, zr = mid(lw[lw[:, 2] > 0][:, 2]), mid(lw[lw[:, 2] < 0][:, 2]); xo = np.quantile(np.abs(lw[:, 0]), .99); xi = np.quantile(np.abs(lw[:, 0]), .05)
    ring = lambda z, g: np.hypot(tp[:, 2]-z, tp[:, 1]-R) < R*g; inw = (ring(zf, 1.03) | ring(zr, 1.03)) & (np.abs(tp[:, 0]) > xi-.05) & (np.abs(tp[:, 0]) < xo+.06); one = ring(zf, 1.03) & (tp[:, 0] > xi-.05) & (tp[:, 0] < xo+.06)
    hb = mk("hb", T[~inw], TU[~inw], mb); hw = mk("hw", T[one], TU[one], mb); hf = mk("hf", T, TU, mb)
    lb = low(hb, 11000 if PAT else 4700 if name != "bus" else 4200); unwrap(lb)
    # a clean round wheel: tread and an outer face, turned round the hub; the picture is taken from the model
    N = 22; vs, fs = [], []; prof = [(xi-.01, R*.62), (xi, R*.97), (xi+.03, R), (xo-.03, R), (xo, R*.95), (xo-.005, R*.66), (xo-.02, R*.30), (xo-.02, 0)]
    for x, r in prof:
        for a in range(N): t = a/N*2*math.pi; vs.append((x, R+math.cos(t)*r, zf+math.sin(t)*r))
    for j in range(len(prof)-1):
        for a in range(N): b = (a+1) % N; q = [j*N+a, j*N+b, (j+1)*N+b, (j+1)*N+a]; fs.append(q if j < len(prof)-2 else q[:3])
    m = bpy.data.meshes.new("w"); m.from_pydata(vs, [], fs); m.update(); lw_ = bpy.data.objects.new("w", m); sc.collection.objects.link(lw_); act(lw_); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode="OBJECT"); m.polygons.foreach_set("use_smooth", np.ones(len(m.polygons), bool)); m.set_sharp_from_angle(angle=math.radians(50)); unwrap(lw_, 60, .01)
    # both share one sheet: the body takes the left 80 %, the wheel the strip on the right
    def place(o, x0, x1, y0, y1): l = o.data.uv_layers[0].data; u = np.empty(len(l)*2, np.float32); l.foreach_get("uv", u); u = u.reshape(-1, 2); a, b = u.min(0), u.max(0); u = (u-a)/(b-a); u[:, 0] = x0+u[:, 0]*(x1-x0); u[:, 1] = y0+u[:, 1]*(y1-y0); l.foreach_set("uv", u.reshape(-1))
    place(lb, .003, .832, .003, .997); place(lw_, .842, .997, .003, .34)
    if PAT: # where every point of the picture lies on the car: needed to paint the livery on
        def geo(sock, k):
            m = bpy.data.materials.new("g"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); a = t.nodes.new("ShaderNodeNewGeometry"); q = t.nodes.new("ShaderNodeVectorMath"); q.operation = "MULTIPLY_ADD"; q.inputs[1].default_value = (k, k, k); q.inputs[2].default_value = (.5, .5, .5); e = t.nodes.new("ShaderNodeEmission"); o = t.nodes.new("ShaderNodeOutputMaterial"); im = bpy.data.images.new("g", Z, Z, float_buffer=True); im.colorspace_settings.name = "Non-Color"; n = t.nodes.new("ShaderNodeTexImage"); n.image = im; t.nodes.active = n; t.links.new(a.outputs[sock], q.inputs[0]); t.links.new(q.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0]); lb.data.materials.clear(); lb.data.materials.append(m); act(lb); bpy.ops.object.bake(type="EMIT", use_selected_to_active=False, margin=6, use_clear=True); return (arr(im)[::-1, :, :3]-.5)/k
        POS, NOR = geo("Position", .18), geo("Normal", .5)
    C, Q = bake([hf, hw], [lb, lw_], .03, .09, [(mb, 0), (mr or mb, 0)]); C = (np.clip(C, 0, 1)*255).astype(np.uint8); Q = np.clip(Q, 0, 1)
    if PAT:
        HF = os.path.dirname(os.path.abspath(inp)); rgba = lambda n: cv2.imread(f"{HF}/{n}.png", cv2.IMREAD_UNCHANGED).astype(np.float32)/255
        c_ = C.astype(np.float32)/255; mx_, mn_ = c_.max(2), c_.min(2); white = np.clip((mn_-.42)/.16, 0, 1)*np.clip((.22-(mx_-mn_)/np.maximum(mx_, 1e-3))/.1, 0, 1); shade = np.clip(c_.mean(2)/.86, .3, 1.08)
        def put(img, u, v, on):
            global c_
            h, w = img.shape[:2]; q = cv2.remap(img, (u*w).astype(np.float32), (v*h).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=0); a = (q[..., 3]*on*white)[..., None]; c_ = c_*(1-a)+q[..., 2::-1]*shade[..., None]*a
        x, y, z = POS[..., 0], POS[..., 1], POS[..., 2]; ok = (np.arange(Z)[None] < .836*Z)
        put(rgba("yon_c"), (2.46-z)/4.92, (1.5-y)/1.5, ok & (NOR[..., 0] > .3) & (x > .3)); put(rgba("yon_o"), (z+2.46)/4.92, (1.5-y)/1.5, ok & (NOR[..., 0] < -.3) & (x < -.3)); put(rgba("kapot"), .5+x/1.72, (z-.98)/1.18, ok & (NOR[..., 1] > .5) & (z > .98) & (z < 2.16) & (y > .6) & (y < 1.12)); C = (np.clip(c_, 0, 1)*255).astype(np.uint8)
    f = C.astype(np.float32); M, m_ = f.max(2), f.min(2); l_ = f.mean(2); s = np.where(M > 0, (M-m_)/np.maximum(M, 1), 0); st = lambda v, a, b: np.clip((v-a)/(b-a), 0, 1)
    paint = st(l_, 112, 160)*(1-st(s, .10, .2)); paint[:, int(.838*Z):] = 0; paint = cv2.GaussianBlur(paint, (0, 0), 1); gl = np.maximum(paint*.82, 1-Q[..., 1]) if mr else paint; tail = st(f[..., 0]-np.maximum(f[..., 1], f[..., 2]), 45, 95)
    cv2.imwrite(f"{OUT}/{name}_c.png", C[..., ::-1]); cv2.imwrite(f"{OUT}/{name}_m.png", (np.dstack([tail, gl, paint])*255).astype(np.uint8))
    b, w = out(lb), out(lw_); w["p"] = w["p"]-[(xi+xo)/2, R, zf]; np.savez(f"{OUT}/{name}.npz", **{"b"+k_: v for k_, v in b.items()}, **{"w"+k_: v for k_, v in w.items()}, info=[SIZE, R, zf, zr, (xi+xo)/2, np.abs(A[:, 0]).max(), A[:, 1].max()]); print("OK", name, "tri", len(b["i"])//3, "v", len(b["p"]), "wheel", len(w["i"])//3, "z", round(zf, 2), round(zr, 2), "x", round(xi, 2), round(xo, 2), "red", int(red.sum()))
else:
    if name == "qol": # the hand: the piece of tube outside the fist goes away, the wheel's own rim takes its place
        a, b = np.array([.01, -.39, .67]), np.array([-.02, .48, .74]); d = (b-a)/np.linalg.norm(b-a); q = P[T].mean(1)-a; r = np.linalg.norm(q-(q@d)[:, None]*d, axis=1); y = P[T].mean(1)[:, 1]; ok = ~((r < .108) & ((y > .27) | (y < -.2))); T, TU = T[ok], TU[ok]
    if name in ("palov", "choy", "meva"): # nobody sees the underside of things on a table
        q = A[T]; n = np.cross(q[:, 1]-q[:, 0], q[:, 2]-q[:, 0]); n /= np.linalg.norm(n, axis=1, keepdims=True)+1e-12; ok = ~((n[:, 1] < -.6) & (q.mean(1)[:, 1] < A[:, 1].min()+.13*(A[:, 1].max()-A[:, 1].min()))); print("ostki", int((~ok).sum()), "/", len(T)); T, TU = T[ok], TU[ok]
    if name == "palov": # a heap is seen from above: its picture is taken from above too, one piece without seams
        h = mk("h", T, TU, mb); l = low(h, int(R) or 3800, 75, 1e-4); m = l.data; vi = np.empty(len(m.loops), np.int32); m.loops.foreach_get("vertex_index", vi); co = np.empty(len(m.vertices)*3, np.float32); m.vertices.foreach_get("co", co); co = co.reshape(-1, 3); H_ = np.abs(A[:, [0, 2]]).max()*1.01; u = m.uv_layers.new(name="u"); u.data.foreach_set("uv", np.stack([co[vi, 0]/H_/2+.5, -co[vi, 2]/H_/2+.5], 1).astype(np.float32).reshape(-1))
        cd = bpy.data.cameras.new("c"); cd.type = "ORTHO"; cd.ortho_scale = 2*H_; cm = bpy.data.objects.new("c", cd); sc.collection.objects.link(cm); cm.location = (0, 1, 0); cm.rotation_euler = (-math.pi/2, 0, 0); sc.camera = cm; l.hide_render = True; src.hide_render = True; sc.cycles.samples = 16; sc.render.resolution_x = sc.render.resolution_y = Z; sc.render.film_transparent = True; sc.view_settings.view_transform = "Standard"; sc.render.filepath = f"{OUT}/{name}_t.png"; bpy.ops.render.render(write_still=True)
        q = cv2.imread(f"{OUT}/{name}_t.png", cv2.IMREAD_UNCHANGED); q = (q[..., :3].astype(np.float32)*(q[..., 3:] > 200)).astype(np.uint8); cv2.imwrite(f"{OUT}/{name}_c.png", q); os.remove(f"{OUT}/{name}_t.png"); b = out(l); np.savez(f"{OUT}/{name}.npz", **{"b"+k_: v for k_, v in b.items()}, info=[SIZE, k, c[0], mn[1], c[2]]); print("OK", name, "tri", len(b["i"])//3, "v", len(b["p"])); sys.exit()
    h = mk("h", T, TU, mb); l = low(h, int(R) or 3800, 75, 1e-4); unwrap(l, 70, .006); C, = bake([h], [l], .012 if kind == "odam" else .02, .04 if kind == "odam" else .06, [(mb, 0)]); cv2.imwrite(f"{OUT}/{name}_c.png", (np.clip(C, 0, 1)*255).astype(np.uint8)[..., ::-1]); b = out(l); np.savez(f"{OUT}/{name}.npz", **{"b"+k_: v for k_, v in b.items()}, info=[SIZE, k, c[0], mn[1], c[2]]); print("OK", name, "tri", len(b["i"])//3, "v", len(b["p"]))
