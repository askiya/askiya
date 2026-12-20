"""
Santriman Studios 3D Emblem ("S") — Optional Blender Procedural Script
Run in Blender 3.6+/4.x:
    blender --background --python profile/assets/blender_santriman_s.py
Exports:
    - santriman-s.glb (for Three.js / web showcase)
    - preview render PNG
"""
import bpy
import math

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def make_material(name, color_rgba, emission_strength=0.6):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = color_rgba
    bsdf.inputs["Metallic"].default_value = 0.45
    bsdf.inputs["Roughness"].default_value = 0.16
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 1.0
    if "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = color_rgba
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat

def make_ribbon(name, pts, depth, mat, z_off=0.0):
    mesh = bpy.data.meshes.new(name)
    verts = [(x, y, z_off - depth / 2) for x, y in pts] + [(x, y, z_off + depth / 2) for x, y in pts]
    n = len(pts)
    faces = [list(range(n - 1, -1, -1)), list(range(n, 2 * n))]
    for i in range(n):
        j = (i + 1) % n
        faces.append([i, j, j + n, i + n])
    mesh.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    bev = obj.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.08
    bev.segments = 4
    return obj

mat_mid = make_material("SantrimanCyan", (0.09, 0.89, 0.82, 1.0))
mat_top = make_material("SantrimanMint", (0.36, 0.97, 0.75, 1.0))
mat_bot = make_material("SantrimanSky", (0.11, 0.69, 1.0, 1.0))

make_ribbon("MainRibbon", [(-1.32, 1.55), (-0.58, 1.55), (1.16, -1.25), (0.42, -1.25)], 0.55, mat_mid, 0.0)
make_ribbon("TopRibbon", [(0.58, 1.98), (1.32, 1.98), (2.1, 0.78), (1.36, 0.78)], 0.45, mat_top, 0.16)
make_ribbon("BotWedge", [(-2.06, -1.25), (-1.40, -1.25), (-0.90, -2.08), (-1.58, -2.08)], 0.45, mat_bot, 0.16)

bpy.ops.export_scene.gltf(filepath="santriman-s.glb", export_format="GLB")
print("Exported santriman-s.glb successfully!")
