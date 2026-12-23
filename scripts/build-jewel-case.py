"""Builds the CD jewel case used by the projects shelf and exports it as glTF.

Run with Blender 5.x (no UI needed):

    blender --background --factory-startup --python scripts/build-jewel-case.py -- [--preview out.png]

Outputs public/models/jewel-case.glb (and design/jewel-case.blend for hand edits).
Dimensions follow a standard jewel case (142 x 125 x 10.4 mm) and 120 mm disc.

The site swaps every material by name, so the Blender materials here only need the
right names and UVs:
  Plastic    clear case plastic (lid and base)
  Tray       black disc tray
  Cover      front of the booklet (project cover art, UV 0-1)
  Liner      back of the booklet (liner notes, UV mirrored so it reads when the lid is open)
  Paper      booklet edges
  DiscLabel  printed side of the disc (UV 0-1 across the disc)
  DiscData   silver/rainbow data side and mirror band
  DiscClear  clear hub of the disc

Object names the site relies on: CaseBase, CaseTray, CaseLid (origin on the hinge,
opens about its local Y axis), Booklet (child of CaseLid), Disc (origin at its centre).
"""

import math
import os
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
GLB = os.path.join(ROOT, "public", "models", "jewel-case.glb")
BLEND = os.path.join(ROOT, "design", "jewel-case.blend")

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
PREVIEW = argv[argv.index("--preview") + 1] if "--preview" in argv else None
OPEN_PREVIEW = "--open" in argv

# Millimetres, case lying flat: X = width (hinge on the left), Y = height, Z = depth (front is +Z).
W, H, D = 142.0, 125.0, 10.4
X0, X1 = -W / 2, W / 2
Y0, Y1 = -H / 2, H / 2
CX = 1.5  # disc and booklet centre (nudged right of the hinge)
T = 1.2  # plastic wall thickness
HINGE = Vector((X0 + 1.4, 0, D - 1.6))
DISC_Z0 = 4.3
DISC_T = 1.2

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


# ---------------------------------------------------------------- materials


def material(name, color, rough=0.4, metal=0.0, transmission=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Transmission Weight"].default_value = transmission
    b.inputs["IOR"].default_value = 1.55
    b.inputs["Alpha"].default_value = alpha
    return m


MAT = {
    "Plastic": material("Plastic", (0.95, 0.96, 1.0), rough=0.03, transmission=1.0),
    "Tray": material("Tray", (0.012, 0.011, 0.014), rough=0.28),
    "Cover": material("Cover", (0.8, 0.25, 0.25), rough=0.5),
    "Liner": material("Liner", (0.95, 0.92, 0.86), rough=0.8),
    "Paper": material("Paper", (0.93, 0.9, 0.85), rough=0.9),
    "DiscLabel": material("DiscLabel", (0.2, 0.3, 0.6), rough=0.35),
    "DiscData": material("DiscData", (0.85, 0.86, 0.9), rough=0.12, metal=1.0),
    "DiscClear": material("DiscClear", (0.95, 0.96, 1.0), rough=0.05, transmission=1.0),
}


# ---------------------------------------------------------------- helpers


def new_object(name, bm):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob


def box(name, x0, x1, y0, y1, z0, z1, bevel=0.0, segments=3):
    bm = bmesh.new()
    size = Matrix.Diagonal((x1 - x0, y1 - y0, z1 - z0, 1))
    centre = Matrix.Translation(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    bmesh.ops.create_cube(bm, size=1.0, matrix=centre @ size)
    ob = new_object(name, bm)
    if bevel:
        mod = ob.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = "ANGLE"
        bake(ob)
    return ob


def cylinder(name, r, z0, z1, x=0.0, y=0.0, segments=64, axis="Z", bevel=0.0):
    bm = bmesh.new()
    m = Matrix.Translation((x, y, (z0 + z1) / 2))
    if axis == "Y":
        m = Matrix.Translation((x, (z0 + z1) / 2, y)) @ Matrix.Rotation(math.radians(90), 4, "X")
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segments, radius1=r, radius2=r, depth=z1 - z0, matrix=m
    )
    ob = new_object(name, bm)
    if bevel:
        mod = ob.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        mod.limit_method = "ANGLE"
        bake(ob)
    return ob


def bake(ob):
    """Apply all modifiers by evaluating the object."""
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    bpy.data.meshes.remove(old)


def cut(ob, *cutters, op="DIFFERENCE"):
    for c in cutters:
        mod = ob.modifiers.new("bool", "BOOLEAN")
        mod.operation = op
        mod.object = c
        mod.solver = "EXACT"
        bake(ob)
        bpy.data.objects.remove(c)


def join(target, *parts):
    with bpy.context.temp_override(
        active_object=target, selected_editable_objects=[target, *parts], object=target
    ):
        bpy.ops.object.join()
    return target


def finish(ob, mat_name=None, sharp_deg=35):
    me = ob.data
    if mat_name:
        me.materials.clear()
        me.materials.append(MAT[mat_name])
        for p in me.polygons:
            p.material_index = 0
    for p in me.polygons:
        p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(sharp_deg))


def planar_uv(me, face_filter, x0, y0, size, mirror=False):
    uv = me.uv_layers.get("UVMap") or me.uv_layers.new(name="UVMap")
    for p in me.polygons:
        if not face_filter(p):
            continue
        for li in p.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co
            u = (v.x - x0) / size
            uv.data[li].uv = ((1 - u) if mirror else u, (v.y - y0) / size)


# ---------------------------------------------------------------- base (clear back + spine wall)

back = box("CaseBase", X0, X1, Y0, Y1, 0, T, bevel=0.5)
spine = box("spine", X0, X0 + T, Y0, Y1, 0, D - 0.3, bevel=0.45)
rail_top = box("rail_top", X0 + T, X0 + 9, Y1 - T, Y1, T, 5.4, bevel=0.3)
rail_bot = box("rail_bot", X0 + T, X0 + 9, Y0, Y0 + T, T, 5.4, bevel=0.3)
base = join(back, spine, rail_top, rail_bot)
finish(base, "Plastic")

# ---------------------------------------------------------------- black tray

tray = box("CaseTray", X0 + T + 0.2, X1 - 0.6, Y0 + 0.8, Y1 - 0.8, T, 5.2, bevel=0.5)
well = cylinder("well", 60.8, 3.7, 7, x=CX, segments=160)
notch_l = cylinder("notch_l", 8.5, 2.6, 7, x=CX - 60.5, segments=48)
notch_r = cylinder("notch_r", 8.5, 2.6, 7, x=CX + 60.5, segments=48)
# Spine-side grip ridges, like the moulded lines on a real tray.
ridges = []
for i in range(14):
    yy = -26 + i * 4
    ridges.append(box(f"ridge{i}", X0 + 3.2, X0 + 8.2, yy - 0.35, yy + 0.35, 4.85, 6))
cut(tray, well, notch_l, notch_r, *ridges)

# Hub: support ring, toothed rosette and centre button.
support = cylinder("support", 11.5, 3.7, 4.3, x=CX, segments=96)
cut(support, cylinder("support_in", 9.0, 3.5, 4.5, x=CX, segments=96))
rosette = cylinder("rosette", 7.35, 3.7, 6.0, x=CX, segments=96, bevel=0.25)
cut(rosette, cylinder("rosette_in", 3.9, 3.9, 6.2, x=CX, segments=64))
slots = []
for i in range(12):
    a = i * math.tau / 12
    s = box(f"slot{i}", 0, 9, -0.45, 0.45, 4.3, 6.3)
    s.data.transform(Matrix.Translation((CX, 0, 0)) @ Matrix.Rotation(a, 4, "Z"))
    slots.append(s)
cut(rosette, *slots)
button = cylinder("button", 3.3, 3.7, 5.5, x=CX, segments=48, bevel=0.6)
tray = join(tray, support, rosette, button)
finish(tray, "Tray")

# ---------------------------------------------------------------- lid (clear, wraps top/bottom/right)

lid = box("CaseLid", X0 + 0.2, X1, Y0, Y1, D - T, D, bevel=0.5)
lip_t = box("lip_t", X0 + 9.2, X1, Y1 - T, Y1, 5.5, D - 0.2, bevel=0.4)
lip_b = box("lip_b", X0 + 9.2, X1, Y0, Y0 + T, 5.5, D - 0.2, bevel=0.4)
lip_r = box("lip_r", X1 - T, X1, Y0, Y1, 5.5, D - 0.2, bevel=0.4)
knuckles = [
    cylinder("knuckle_t", 1.55, Y1 - 7.5, Y1 - 0.4, x=HINGE.x, y=HINGE.z, axis="Y", segments=32),
    cylinder("knuckle_b", 1.55, Y0 + 0.4, Y0 + 7.5, x=HINGE.x, y=HINGE.z, axis="Y", segments=32),
]
# Booklet tabs on the inside of the lid, two on each side.
tabs = []
for tx in (CX - 62.5, CX + 62.5):
    for ty in (-46, 46):
        tabs.append(box(f"tab{len(tabs)}", tx - 2.2, tx + 2.2, ty - 6, ty + 6, D - T - 1.1, D - T + 0.05, bevel=0.5))
lid = join(lid, lip_t, lip_b, lip_r, *knuckles, *tabs)
finish(lid, "Plastic")

# ---------------------------------------------------------------- booklet (cover + liner notes)

BX0, BY0, BS = CX - 60, -60, 120.0
bz1 = D - T - 0.08
booklet = box("Booklet", BX0, BX0 + BS, BY0, BY0 + BS, bz1 - 0.35, bz1)
me = booklet.data
for name in ("Cover", "Liner", "Paper"):
    me.materials.append(MAT[name])
for p in me.polygons:
    p.material_index = 0 if p.normal.z > 0.9 else 1 if p.normal.z < -0.9 else 2
planar_uv(me, lambda p: p.normal.z > 0.9, BX0, BY0, BS)
planar_uv(me, lambda p: p.normal.z < -0.9, BX0, BY0, BS, mirror=True)

# ---------------------------------------------------------------- disc

SEG = 160
radii = [7.5, 16.5, 22.0, 58.6, 60.0]
top_mats = ["DiscClear", "DiscData", "DiscLabel", "DiscData"]
bot_mats = ["DiscClear", "DiscData", "DiscData", "DiscData"]
bm = bmesh.new()
z0, z1 = DISC_Z0, DISC_Z0 + DISC_T


def ring(r, z):
    return [bm.verts.new((CX + r * math.cos(i * math.tau / SEG), r * math.sin(i * math.tau / SEG), z)) for i in range(SEG)]


tops = [ring(r, z1) for r in radii]
bots = [ring(r, z0) for r in radii]
mat_index = {n: i for i, n in enumerate(MAT)}
for k in range(len(radii) - 1):
    for i in range(SEG):
        j = (i + 1) % SEG
        f = bm.faces.new((tops[k][i], tops[k + 1][i], tops[k + 1][j], tops[k][j]))
        f.material_index = mat_index[top_mats[k]]
        f = bm.faces.new((bots[k][j], bots[k + 1][j], bots[k + 1][i], bots[k][i]))
        f.material_index = mat_index[bot_mats[k]]
for i in range(SEG):
    j = (i + 1) % SEG
    f = bm.faces.new((bots[-1][i], bots[-1][j], tops[-1][j], tops[-1][i]))  # outer edge
    f.material_index = mat_index["DiscData"]
    f = bm.faces.new((bots[0][j], bots[0][i], tops[0][i], tops[0][j]))  # centre hole
    f.material_index = mat_index["DiscClear"]
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
disc = new_object("Disc", bm)
for m in MAT.values():
    disc.data.materials.append(m)
planar_uv(disc.data, lambda p: True, CX - 60, -60, 120.0)
for p in disc.data.polygons:
    p.use_smooth = True
disc.data.set_sharp_from_angle(angle=math.radians(30))
# Drop material slots the disc doesn't use, so the glTF only carries the three disc materials.
used = sorted({p.material_index for p in disc.data.polygons})
remap = {old: new for new, old in enumerate(used)}
keep = [disc.data.materials[i] for i in used]
for p in disc.data.polygons:
    p.material_index = remap[p.material_index]
disc.data.materials.clear()
for m in keep:
    disc.data.materials.append(m)

# ---------------------------------------------------------------- to glTF space

# Stand the case up (front faces -Y in Blender, which is +Z in glTF) and go to case-height units.
M = Matrix.Rotation(math.radians(90), 4, "X") @ Matrix.Scale(1 / H, 4)
for ob in (base, tray, lid, booklet, disc):
    ob.data.transform(M)

pivot = M @ HINGE
for ob in (lid, booklet):
    ob.data.transform(Matrix.Translation(-pivot))
lid.location = pivot
booklet.parent = lid

centre = M @ Vector((CX, 0, DISC_Z0 + DISC_T / 2))
disc.data.transform(Matrix.Translation(-centre))
disc.location = centre

case_objects = [base, tray, lid, booklet, disc]

os.makedirs(os.path.dirname(GLB), exist_ok=True)
os.makedirs(os.path.dirname(BLEND), exist_ok=True)

for ob in scene.objects:
    ob.select_set(ob in case_objects)
bpy.ops.export_scene.gltf(
    filepath=GLB,
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_yup=True,
)
bpy.ops.wm.save_as_mainfile(filepath=BLEND)
print("EXPORTED", GLB, os.path.getsize(GLB), "bytes")
tris = sum(len(p.vertices) - 2 for ob in case_objects for p in ob.data.polygons)
print("TRIANGLES", tris)

# ---------------------------------------------------------------- optional preview render

if PREVIEW:
    if OPEN_PREVIEW:
        lid.rotation_euler = (0, 0, math.radians(-150))  # Blender Z is the hinge axis once stood up
        disc.location.x += 0.25
    world = bpy.data.worlds.new("World")
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.35, 0.33, 0.38, 1)
    bg.inputs[1].default_value = 1.0
    scene.world = world

    def light(name, kind, loc, energy, size=1.0, color=(1, 1, 1)):
        data = bpy.data.lights.new(name, kind)
        data.energy = energy
        data.color = color
        if kind == "AREA":
            data.size = size
        ob = bpy.data.objects.new(name, data)
        ob.location = loc
        ob.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(ob)

    light("key", "AREA", (1.5, -2.5, 2.0), 600, size=1.5)
    light("rim", "AREA", (-2.0, 1.5, 1.5), 300, size=2, color=(0.8, 0.85, 1.0))
    light("fill", "AREA", (-1.5, -2.5, -0.5), 25, size=2, color=(1.0, 0.8, 0.85))

    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 70
    cam = bpy.data.objects.new("cam", cam_data)
    cam.location = (1.6, -3.4, 1.1)
    cam.rotation_euler = (Vector((0.05, 0, 0)) - cam.location).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam)
    scene.camera = cam

    try:
        scene.render.engine = "BLENDER_EEVEE"
    except TypeError:
        scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1400
    scene.render.resolution_y = 900
    scene.render.filepath = PREVIEW
    bpy.ops.render.render(write_still=True)
    print("PREVIEW", PREVIEW)
