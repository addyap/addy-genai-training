"""
Hero sculpture for ia.antonyaddy.com — "De l'intention à l'intelligence".

A single thread (the intention) knots itself into structure around a living
core (the intelligence), inside an orbit of amber beads (results, settling into
place). Built procedurally so the asset can be regenerated and tuned.

Run headless from the repo root:

  /Applications/Blender.app/Contents/MacOS/Blender -b -P design/blender/hero_core.py -- public/3d

Outputs, in the folder given after `--`:
  hero-core.glb          geometry only (Thread, Core, Orbit, Halo); the site's
                         three.js layer assigns the materials and lighting
  hero-core-poster.png   transparent still for reduced motion and no-WebGL
  hero-core.blend        the scene, for hand tweaks
"""

import math
import os
import random
import sys

import bpy

OUT = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "public/3d"
OUT = os.path.abspath(OUT)
os.makedirs(OUT, exist_ok=True)
random.seed(17)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# Brand colours (linear-ish approximations of the site tokens)
VIOLET = (0.20, 0.11, 0.52, 1)      # --ia-violet  #553B9B
LAVENDER = (0.78, 0.72, 1.0, 1)
AMBER = (0.96, 0.52, 0.22, 1)       # --ia-amber   #F6A463
NAVY = (0.006, 0.009, 0.03, 1)      # --ia-navy    #111731


def link(obj):
    scene.collection.objects.link(obj)
    return obj


def apply_all(obj):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    obj.select_set(False)


# ---------------------------------------------------------------- Thread
# A (2,5) torus knot whose thickness breathes along its length: thin where the
# intention starts, fuller where it has become structure.
P, Q, R0, A = 2, 5, 0.72, 0.27
N = 360
curve = bpy.data.curves.new("ThreadCurve", "CURVE")
curve.dimensions = "3D"
curve.bevel_depth = 0.055
curve.bevel_resolution = 2
curve.use_fill_caps = True
spline = curve.splines.new("POLY")
spline.points.add(N - 1)
spline.use_cyclic_u = True
for i, pt in enumerate(spline.points):
    phi = i / N * math.tau
    r = R0 + A * math.cos(Q * phi)
    x, y, z = r * math.cos(P * phi), r * math.sin(P * phi), A * math.sin(Q * phi) * 1.15
    pt.co = (x, y, z, 1)
    pt.radius = 0.35 + 0.65 * math.sin(phi * 3 + 0.6) ** 2
thread = link(bpy.data.objects.new("Thread", curve))
thread.rotation_euler = (math.radians(58), math.radians(8), 0)  # open the knot towards the camera
apply_all(thread)
bpy.context.view_layer.objects.active = thread
thread.select_set(True)
bpy.ops.object.transform_apply(rotation=True)
thread.select_set(False)

# ---------------------------------------------------------------- Core
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=0.40)
core = bpy.context.active_object
core.name = "Core"
tex = bpy.data.textures.new("CoreNoise", "CLOUDS")
tex.noise_scale = 0.32
disp = core.modifiers.new("Displace", "DISPLACE")
disp.texture = tex
disp.strength = 0.07
disp.mid_level = 0.5
apply_all(core)
bpy.ops.object.select_all(action="DESELECT")

# ---------------------------------------------------------------- Orbit
# Beads on a tilted ring, slightly scattered: results that have settled.
beads = []
RING = 1.2
for i in range(64):
    a = i / 64 * math.tau + random.uniform(-0.03, 0.03)
    rr = RING + random.uniform(-0.035, 0.035)
    size = random.choice([0.011, 0.014, 0.018, 0.026]) if i % 7 else 0.034
    bpy.ops.mesh.primitive_ico_sphere_add(
        subdivisions=2, radius=size,
        location=(rr * math.cos(a), rr * math.sin(a), random.uniform(-0.02, 0.02)),
    )
    beads.append(bpy.context.active_object)
for b in beads:
    b.select_set(True)
bpy.context.view_layer.objects.active = beads[0]
bpy.ops.object.join()
orbit = bpy.context.active_object
orbit.name = "Orbit"
# Joined beads keep bead 0's origin: move it back to the world origin so the
# tilt below pivots around the centre of the sculpture.
scene.cursor.location = (0, 0, 0)
bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
bpy.ops.object.select_all(action="DESELECT")

bpy.ops.mesh.primitive_torus_add(major_radius=RING, minor_radius=0.0035, major_segments=160, minor_segments=5)
halo = bpy.context.active_object
halo.name = "Halo"
bpy.ops.object.select_all(action="DESELECT")

TILT = (math.radians(14), math.radians(-11), 0)  # a gentle ellipse, Saturn-like
for o in (orbit, halo):
    o.rotation_euler = TILT
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.transform_apply(rotation=True)
    o.select_set(False)

for o in (thread, core, orbit, halo):
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.shade_smooth()
    o.select_set(False)

# ---------------------------------------------------------------- Export GLB
# Geometry only: no normals (three.js recomputes smooth ones), no UVs, no
# materials. Keeps the file small enough to lazy-load after first paint.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.export_scene.gltf(
    filepath=os.path.join(OUT, "hero-core.glb"),
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_normals=False,
    export_texcoords=False,
    export_materials="NONE",
    export_yup=True,
)
bpy.ops.object.select_all(action="DESELECT")

# ---------------------------------------------------------------- Look-dev for the poster


def material(name, base, metallic=0.0, rough=0.3, transmission=0.0, emission=None, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = base
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Transmission Weight"].default_value = transmission
    bsdf.inputs["Coat Weight"].default_value = coat
    if emission:
        bsdf.inputs["Emission Color"].default_value = emission[0]
        bsdf.inputs["Emission Strength"].default_value = emission[1]
    return m


thread.data.materials.append(material("Thread", LAVENDER, metallic=0.15, rough=0.12, transmission=0.55, coat=1.0))
core.data.materials.append(material("Core", VIOLET, metallic=0.35, rough=0.28, coat=1.0, emission=(VIOLET, 0.6)))
orbit.data.materials.append(material("Orbit", AMBER, rough=0.4, emission=(AMBER, 3.0)))
halo.data.materials.append(material("Halo", LAVENDER, emission=(LAVENDER, 0.8)))

world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = NAVY
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.0


def area(name, loc, color, energy, size):
    light = bpy.data.lights.new(name, "AREA")
    light.color, light.energy, light.size = color[:3], energy, size
    obj = link(bpy.data.objects.new(name, light))
    obj.location = loc
    direction = -obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return obj


area("Key", (-2.6, -2.4, 3.2), (0.86, 0.82, 1.0, 1), 420, 2.5)
area("Rim", (3.0, 1.6, 0.4), AMBER, 260, 1.2)
area("Fill", (0.4, -3.4, -1.6), (0.45, 0.35, 0.95, 1), 120, 3.0)

cam_data = bpy.data.cameras.new("Camera")
cam_data.lens = 70
cam = link(bpy.data.objects.new("Camera", cam_data))
cam.location = (0.0, -6.2, 1.1)
cam.rotation_euler = (-cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items]
scene.render.engine = "BLENDER_EEVEE" if "BLENDER_EEVEE" in engines else "BLENDER_EEVEE_NEXT"
try:
    scene.eevee.use_raytracing = True
    scene.eevee.taa_render_samples = 96
except AttributeError:
    pass
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = 1400
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.render.filepath = os.path.join(OUT, "hero-core-poster.png")
bpy.ops.render.render(write_still=True)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "hero-core.blend"))
print("hero_core: wrote", OUT)
