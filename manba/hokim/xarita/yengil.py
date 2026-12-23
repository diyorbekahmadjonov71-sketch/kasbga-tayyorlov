# og'ir GLB dan skelet xizmati uchun yengil nusxa: yengil.py kirish.glb chiqish.glb uchburchak rasm_olchami
import bpy, sys, os
inp, out, tri, R = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=inp)
o = [x for x in bpy.context.scene.objects if x.type == "MESH"][0]; bpy.context.view_layer.objects.active = o; o.select_set(True); n = sum(len(p.vertices)-2 for p in o.data.polygons)
m = o.modifiers.new("d", "DECIMATE"); m.ratio = tri/n; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier="d")
for i in bpy.data.images:
    if i.size[0] > R: i.scale(R, R)
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_image_format="JPEG", export_jpeg_quality=85); print("OK", os.path.basename(out), sum(len(p.vertices)-2 for p in o.data.polygons), os.path.getsize(out)//1024, "KB")
