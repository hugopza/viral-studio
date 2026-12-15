"""Build and render the coconut-octopus shot in Blender background mode."""
import argparse
import json
import math
import sys
import time
from pathlib import Path

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "output/blender"
VOICE = ROOT / "output/voice/pulpo-coco"
FPS = 30
FRAMES = 110
TAU = math.tau
sin, cos = math.sin, math.cos


def smooth(a, b, x):
    u = min(1.0, max(0.0, (x - a) / (b - a)))
    return u * u * (3 - 2 * u)


def position(i, seed):
    return (sin((i + 1) * (12.9898 + seed * 31.7)) * 43758.5453) % 1


def material(name, color, roughness=.47):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1)
    mat.use_nodes = True
    bs = mat.node_tree.nodes.get("Principled BSDF")
    bs.inputs["Base Color"].default_value = (*color, 1)
    bs.inputs["Roughness"].default_value = roughness
    return mat, bs


def texture(mat, color_a, color_b, scale, grain, depth):
    tree = mat.node_tree
    bs = tree.nodes.get("Principled BSDF")
    tex = tree.nodes.new("ShaderNodeTexCoord")
    mottling = tree.nodes.new("ShaderNodeTexNoise")
    mottling.inputs["Scale"].default_value = scale
    tree.links.new(tex.outputs["Generated"], mottling.inputs["Vector"])
    ramp = tree.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = .19
    ramp.color_ramp.elements[0].color = (*color_a, 1)
    ramp.color_ramp.elements[1].position = .81
    ramp.color_ramp.elements[1].color = (*color_b, 1)
    tree.links.new(mottling.outputs["Fac"], ramp.inputs[0])
    tree.links.new(ramp.outputs[0], bs.inputs["Base Color"])
    fine = tree.nodes.new("ShaderNodeTexNoise")
    fine.inputs["Scale"].default_value = grain
    tree.links.new(tex.outputs["Object"], fine.inputs["Vector"])
    bump = tree.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = .25
    bump.inputs["Distance"].default_value = depth
    tree.links.new(fine.outputs["Fac"], bump.inputs["Height"])
    tree.links.new(bump.outputs[0], bs.inputs["Normal"])
    return ramp.outputs[0]


def distance_tint(mat, substrate, near, far, tint):
    tree = mat.node_tree
    bs = tree.nodes.get("Principled BSDF")
    camera = tree.nodes.new("ShaderNodeCameraData")
    fade = tree.nodes.new("ShaderNodeMapRange")
    fade.interpolation_type = "SMOOTHSTEP"
    fade.inputs["From Min"].default_value = near
    fade.inputs["From Max"].default_value = far
    fog = tree.nodes.new("ShaderNodeEmission")
    fog.inputs[0].default_value = (*tint, 1)
    mix = tree.nodes.new("ShaderNodeMixShader")
    tree.links.new(camera.outputs["View Distance"], fade.inputs[0])
    tree.links.new(fade.outputs[0], mix.inputs[0])
    tree.links.new(substrate, bs.inputs["Base Color"])
    tree.links.new(bs.outputs[0], mix.inputs[1])
    tree.links.new(fog.outputs[0], mix.inputs[2])
    tree.links.new(mix.outputs[0], tree.nodes.get("Material Output").inputs[0])


def mesh(name, verts, faces, mat):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    for face in data.polygons:
        face.use_smooth = True
    return obj


def lathe(name, profile, mat, deform, segments=64, closed=False):
    verts = [deform(radius, z, TAU * j / segments) for radius, z in profile for j in range(segments)]
    faces = []
    for i in range(len(profile) if closed else len(profile) - 1):
        next_row = (i + 1) % len(profile)
        for j in range(segments):
            n = (j + 1) % segments
            faces.append((i * segments + j, i * segments + n, next_row * segments + n, next_row * segments + j))
    return mesh(name, verts, faces, mat)


def empty(name, parent=None):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    return obj


def sphere(name, location, scale, mat, parent=None, segments=32, rings=20):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=rings)
    obj = bpy.context.object
    obj.name = name
    obj.parent = parent
    obj.location = location
    obj.scale = scale
    obj.data.materials.append(mat)
    for face in obj.data.polygons:
        face.use_smooth = True
    return obj


def copy_at(prototype, name, location, scale, parent=None):
    obj = bpy.data.objects.new(name, prototype.data)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = location
    obj.scale = scale
    return obj


def tube(name, points, radii, width, mat, parent=None, resolution=8, bevel=3):
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.resolution_u = resolution
    data.bevel_depth = width
    data.bevel_resolution = bevel
    data.use_fill_caps = True
    spline = data.splines.new("NURBS")
    spline.points.add(len(points) - 1)
    spline.order_u = min(4, len(points))
    spline.use_endpoint_u = True
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.data.materials.append(mat)
    set_tube(obj, points, radii)
    return obj


def set_tube(obj, points, radii):
    for point, xyz, radius in zip(obj.data.splines[0].points, points, radii):
        point.co = (*xyz, 1)
        point.radius = radius


def aim(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat("-Z", "Y").to_euler()


def light(name, location, point, power, color, size):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.color = color
    data.shape = "DISK"
    data.size = size
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    aim(obj, point)
    return obj


def build_character():
    skin, bs = material("Terracotta clay", (.62, .13, .08), .45)
    texture(skin, (.31, .038, .046), (.79, .146, .071), 3.4, 46, .010)
    bs.inputs["Subsurface Weight"].default_value = .06
    bs.inputs["Subsurface Radius"].default_value = (1, .32, .21)
    rim = material("Rose clay", (.43, .057, .065))[0]
    lip = material("Dark berry clay", (.20, .026, .046))[0]
    pale = material("Peach biscuit", (.94, .43, .25))[0]
    iris = material("Burnt amber", (.68, .25, .040), .26)[0]
    white = material("Warm porcelain", (.94, .82, .61), .29)[0]
    pupil = material("Deep aubergine glaze", (.027, .013, .028), .26)[0]
    glint, glint_shader = material("Painted eye glints", (1, .9, .74), .36)
    glint_shader.inputs["Emission Color"].default_value = (1, .87, .71, 1)
    glint_shader.inputs["Emission Strength"].default_value = .45

    hero = empty("Body in world space")
    rings = [
        (.015, 1.66), (.34, 1.66), (.65, 1.70), (.83, 1.81), (.88, 1.92),
        (.84, 2.04), (.72, 2.17), (.60, 2.32), (.59, 2.49), (.65, 2.68),
        (.76, 2.90), (.82, 3.12), (.81, 3.33), (.73, 3.52), (.56, 3.67),
        (.33, 3.77), (.11, 3.80), (.003, 3.80),
    ]

    def sculpt(radius, z, theta):
        crown = smooth(2.45, 3.8, z)
        off_center = -.16 * crown
        irregularity = 1 + .037 * sin(3 * theta + z) + .022 * cos(5 * theta - 2 * z)
        return (off_center + radius * irregularity * cos(theta),
                .09 * crown + radius * (.76 + .08 * crown) * sin(theta),
                z + .032 * sin(theta + .4) * radius)

    mantle = lathe("Hand-shaped mantle and skirt", rings, skin, sculpt)
    mantle.parent = hero
    sub = mantle.modifiers.new("Smooth sculpt", "SUBSURF")
    sub.levels = 1
    sub.render_levels = 2

    eyes = []
    for side in (-1, 1):
        x = .325 * side + .015
        z = 2.58 + (.032 if side < 0 else -.013)
        eye = empty(f"Eye socket {side}", hero)
        eye.location = (x, -.449, z)
        eye.rotation_euler[2] = .10 * side
        sphere("Raised eyelid", (0, -.024, 0), (.337, .222, .358), rim, eye)
        sphere("Porcelain sclera", (0, -.117, .008), (.286, .207, .30), white, eye)
        gaze = empty("Pupil and iris", eye)
        gaze.location = (.027, -.265, .016)
        sphere("Amber iris", (0, 0, 0), (.171, .076, .178), iris, gaze)
        sphere("Oval pupil", (0, -.064, 0), (.117, .034, .128), pupil, gaze)
        sphere("Large catchlight", (-.049, -.094, .061), (.050, .015, .048), glint, gaze, 16, 10)
        sphere("Pin catchlight", (.048, -.093, -.045), (.022, .010, .022), glint, gaze, 12, 8)
        eyes.append((eye, gaze))
        brow = [(x + k * .086, -.604 + .015 * abs(k),
                 z + .365 + .068 * (1 - (k / 3) ** 2) + .019 * k * side)
                for k in range(-3, 4)]
        tube("Sculpted expression ridge", brow, [.24, .73, 1, 1, .92, .63, .22], .059, skin, hero)

    tube("Crooked closed smile",
         [(-.185, -.517, 2.185), (-.12, -.565, 2.135), (-.02, -.58, 2.118),
          (.085, -.571, 2.129), (.18, -.538, 2.183), (.223, -.522, 2.203)],
         [.22, .7, .84, .82, .74, .22], .033, lip, hero)

    for i in range(14):
        z = 2.99 + position(i, 2) * .63
        theta = 3.67 + position(i, 6) * 1.63
        radius = .80 - .78 * (max(0, z - 3.25) / .55) ** 1.65
        xyz = sculpt(radius, z, theta)
        dot = .021 + position(i, 9) * .026
        sphere("Inlaid clay freckle", xyz, (dot, dot * .55, dot * .9), pale, hero, 12, 8)

    shell, _ = material("Fibrous coconut husk", (.29, .10, .032), .71)
    texture(shell, (.10, .028, .009), (.39, .16, .052), 4.5, 65, .041)
    flesh, _ = material("Ivory coconut flesh", (.79, .58, .34), .65)
    texture(flesh, (.62, .44, .26), (.93, .76, .52), 7, 42, .015)
    fibers = [
        material("Dark husk scoring", (.123, .040, .014), .74)[0],
        material("Tawny coconut fibers", (.42, .191, .071), .67)[0],
    ]
    shells = []
    for which in range(2):
        half = empty(f"Coconut half {which + 1}", hero)

        def husk(radius, z, theta):
            warp = 1 + .035 * cos(3 * theta + which) + .024 * sin(7 * theta)
            return (radius * warp * cos(theta), .82 * radius * warp * sin(theta),
                    z + radius * (.028 * sin(5 * theta + .8) + .013 * cos(11 * theta)))

        outer = [
            (.012, -.67), (.19, -.658), (.36, -.618), (.51, -.536),
            (.63, -.419), (.712, -.282), (.762, -.132), (.776, -.035), (.77, 0),
        ]
        inner = [
            (.716, .021), (.674, -.004), (.66, -.102), (.606, -.234),
            (.504, -.37), (.36, -.464), (.19, -.514), (.012, -.53),
        ]
        bowl = lathe("Hollow coconut with thick pale rim", outer + inner, shell, husk, closed=True)
        bowl.parent = half
        bowl.data.materials.append(flesh)
        for face in bowl.data.polygons:
            face.material_index = int(len(outer) - 1 <= face.index // 64 < len(outer) + len(inner) - 1)
        for j in range(42):
            theta = TAU * (j + .55 * position(j, which + 4)) / 42
            begin = 1 + int(position(j, 11) * 3)
            end = 7 + int(position(j, 15) * 2)
            line = [husk(radius + .009, z, theta + .055 * sin(k + j))
                    for k, (radius, z) in enumerate(outer) if begin <= k < end]
            widths = [.25] + [.75] * (len(line) - 2) + [.19]
            tube("Tapered shell fiber", line, widths, .016 + .007 * position(j, 3),
                 fibers[j % 2], half, resolution=3, bevel=1)
        shells.append(half)

    arms = []
    cup_prototype = sphere("Sucker lip", (0, 0, -50), (1, 1, 1), pale, segments=16, rings=10)
    insert_prototype = sphere("Sucker inset", (0, 0, -50), (1, 1, 1), rim, segments=12, rings=8)
    pad_prototype = sphere("Rounded stilt tip", (0, 0, -50), (1, 1, 1), skin, segments=16, rings=10)
    for arm in range(8):
        cord = tube(f"Tapered stilt arm {arm + 1}", [(0, 0, 0)] * 5, [1] * 5, .15, skin)
        pad = copy_at(pad_prototype, "Soft contact pad", (0, 0, 0), (.072, .077, .056))
        cups = []
        for j in range(9):
            cup = empty("Sucker face")
            radius = .062 - .0039 * j
            copy_at(cup_prototype, "Sucker lip", (0, 0, 0), (radius, radius, .024), cup)
            copy_at(insert_prototype, "Sucker inset", (0, 0, .020), (radius * .52, radius * .52, .006), cup)
            cups.append(cup)
        arms.append((cord, pad, cups))
    for prototype in (cup_prototype, insert_prototype, pad_prototype):
        bpy.data.objects.remove(prototype, do_unlink=True)
    return hero, mantle, eyes, shells, arms


def build_environment():
    sand, _ = material("Fine warm sand", (.55, .38, .20), .84)
    granular = texture(sand, (.24, .134, .066), (.48, .32, .16), 8, 41, .012)
    tree = sand.node_tree
    tex = tree.nodes.new("ShaderNodeTexCoord")
    wave = tree.nodes.new("ShaderNodeTexWave")
    wave.bands_direction = "Y"
    wave.inputs["Scale"].default_value = .52
    wave.inputs["Distortion"].default_value = 4.7
    wave.inputs["Detail Scale"].default_value = .53
    tree.links.new(tex.outputs["Object"], wave.inputs[0])
    ripples = tree.nodes.new("ShaderNodeMixRGB")
    ripples.blend_type = "MULTIPLY"
    ripples.inputs[2].default_value = (.85, .91, .87, 1)
    tree.links.new(wave.outputs["Fac"], ripples.inputs[0])
    tree.links.new(granular, ripples.inputs[1])
    distance_tint(sand, ripples.outputs[0], 13.5, 33.0, (.019, .13, .157))

    verts = []
    steps = 113
    for j in range(steps):
        y = -23 + j * .5
        for i in range(steps):
            x = -28 + i * .5
            z = smooth(-11, -7, y) * max(0, min(1, (abs(y) - 2.0) / 3)) * (.10 * sin(y * 1.7 + x * .49) + .07 * cos(x))
            z += smooth(4, 14, y) * (.49 + .42 * cos(x * .4) + .23 * cos(y * .88 + x * .64))
            verts.append((x, y, z))
    faces = [(j * steps + i, j * steps + i + 1, (j + 1) * steps + i + 1, (j + 1) * steps + i)
             for j in range(steps - 1) for i in range(steps - 1)]
    mesh("Rippled sand and background dunes", verts, faces, sand)

    backdrop = bpy.data.materials.new("Teal water with suspended light")
    backdrop.use_nodes = True
    tree = backdrop.node_tree
    tree.nodes.clear()
    output = tree.nodes.new("ShaderNodeOutputMaterial")
    emission = tree.nodes.new("ShaderNodeEmission")
    geo = tree.nodes.new("ShaderNodeNewGeometry")
    xyz = tree.nodes.new("ShaderNodeSeparateXYZ")
    tree.links.new(geo.outputs["Position"], xyz.inputs[0])
    zmap = tree.nodes.new("ShaderNodeMapRange")
    zmap.inputs["From Min"].default_value = -.3
    zmap.inputs["From Max"].default_value = 5.2
    tree.links.new(xyz.outputs["Z"], zmap.inputs[0])
    gradient = tree.nodes.new("ShaderNodeValToRGB")
    gradient.color_ramp.elements[0].color = (.019, .13, .157, 1)
    gradient.color_ramp.elements[1].color = (.018, .205, .209, 1)
    tree.links.new(zmap.outputs[0], gradient.inputs[0])
    shear = tree.nodes.new("ShaderNodeMath")
    shear.operation = "MULTIPLY_ADD"
    tree.links.new(xyz.outputs["Z"], shear.inputs[0])
    shear.inputs[1].default_value = .40
    tree.links.new(xyz.outputs["X"], shear.inputs[2])
    noise_vec = tree.nodes.new("ShaderNodeCombineXYZ")
    tree.links.new(shear.outputs[0], noise_vec.inputs[0])
    noise = tree.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 2.6
    noise.inputs["Detail"].default_value = 1
    tree.links.new(noise_vec.outputs[0], noise.inputs[0])
    rays = tree.nodes.new("ShaderNodeValToRGB")
    rays.color_ramp.elements[0].position = .36
    rays.color_ramp.elements[0].color = (0, 0, 0, 1)
    rays.color_ramp.elements[1].position = .69
    rays.color_ramp.elements[1].color = (.013, .081, .085, 1)
    tree.links.new(noise.outputs["Fac"], rays.inputs[0])
    addition = tree.nodes.new("ShaderNodeMixRGB")
    addition.blend_type = "ADD"
    addition.inputs[0].default_value = .90
    tree.links.new(gradient.outputs[0], addition.inputs[1])
    tree.links.new(rays.outputs[0], addition.inputs[2])
    tree.links.new(zmap.outputs[0], addition.inputs[0])
    tree.links.new(addition.outputs[0], emission.inputs[0])
    tree.links.new(emission.outputs[0], output.inputs[0])
    mesh("Water and diffuse beams", [(-40, 35, -6), (40, 35, -6), (40, 35, 38), (-40, 35, 38)],
         [(0, 1, 2, 3)], backdrop)

    stones = [material("Fine gravel", (.31, .23, .17), .85)[0],
              material("Blanched shell chips", (.68, .51, .32), .81)[0],
              material("Muted sea glass", (.12, .31, .27), .73)[0]]
    prototypes = [sphere("Gravel source", (0, 0, -50), (1, 1, 1), mat, segments=10, rings=6)
                  for mat in stones]
    for i in range(83):
        x = (position(i, 3) - .5) * 10
        y = -4.4 + position(i, 7) * 9.8
        if abs(x) < 2.2 and abs(y) < 1.8:
            continue
        r = .020 + .10 * position(i, 6) ** 3
        stone = copy_at(prototypes[i % 3], "Seabed chip", (x, y, .006),
                        (r, .65 * r, .32 * r))
        stone.rotation_euler[2] = TAU * position(i, 9)
    for prototype in prototypes:
        bpy.data.objects.remove(prototype, do_unlink=True)

    blades = []
    for color in ((.030, .135, .111), (.048, .17, .125)):
        frond, _ = material("Glazed seagrass", color, .86)
        substrate = texture(frond, tuple(c * .76 for c in color), color, 3, 32, .006)
        distance_tint(frond, substrate, 13, 30, (.019, .13, .157))
        blades.append(frond)
    for i, (x, y, height) in enumerate(((-2.45, 3.6, .59), (3.15, 3.4, .49),
                                         (4.38, 6.1, .77), (-3.15, 7.9, .74))):
        for j in range(6):
            dx = (position(j, 2 + i) - .5) * height * 1.27
            dz = (.53 + .47 * position(j, 7 + i)) * height
            spine = [(x, y, .02), (x + .06 * dx, y, .15 * dz),
                     (x + .25 * dx, y + .07, .52 * dz),
                     (x + .58 * dx, y + .10, .80 * dz), (x + dx, y + .08, dz)]
            width = [.19, .8, 1, .71, .04]
            verts = [(a + sign * .048 * w, b, c)
                     for (a, b, c), w in zip(spine, width) for sign in (-1, 1)]
            leaf = mesh("Hand-cut seagrass blade", verts, [(k, k + 1, k + 3, k + 2)
                                                         for k in range(0, 8, 2)], blades[j % 2])
            subdivision = leaf.modifiers.new("Smooth leaf", "SUBSURF")
            subdivision.levels = 2
            subdivision.render_levels = 2

    fleck, shader = material("Suspended plankton", (.25, .49, .43), .62)
    shader.inputs["Emission Color"].default_value = (.16, .33, .28, 1)
    shader.inputs["Emission Strength"].default_value = .3
    source = sphere("Particle source", (0, 0, -50), (1, 1, 1), fleck, segments=8, rings=5)
    particles = []
    for i in range(67):
        radius = .010 + position(i, 14) ** 2.4 * .026
        obj = copy_at(source, "Drifting speck", (0, 0, 0), (radius, radius, radius))
        base = ((position(i, 1) - .5) * 12, 1.8 + position(i, 6) * 10, .4 + position(i, 4) * 8)
        particles.append((obj, base))
    bpy.data.objects.remove(source, do_unlink=True)
    return particles


def foot(t, index):
    # The world-space stance anchor depends on the cycle number alone.
    period = .95
    stance = .58
    offset = .50 * (index % 2) + .036 * (index // 2)
    cycle_position = t / period + offset
    cycle = math.floor(cycle_position)
    phase = cycle_position - cycle
    step = smooth(stance, 1, phase)
    lift_phase = (phase - stance) / (1 - stance)
    lift = .36 * sin(math.pi * lift_phase) ** 1.45 if phase > stance else 0
    theta = TAU * (index + .5) / 8
    stride_anchor = .68 * period * (cycle - offset + stance / 2 + step)
    return Vector((stride_anchor + 1.64 * cos(theta) + .27 * math.copysign(1, cos(theta)) * max(0, -sin(theta)) ** 3, 1.22 * sin(theta), .055 + lift))


def curve_position(points, u):
    # Uniform clamped cubic B-spline, matching the NURBS arm centerline.
    knots = (0, 0, 0, 0, .5, 1, 1, 1, 1)
    span = 3 if u < .5 else 4
    result = [p.copy() for p in points[span - 3:span + 1]]
    for degree in range(1, 4):
        for j in range(3, degree - 1, -1):
            k = j + span - 3
            alpha = (u - knots[k]) / (knots[k + 4 - degree] - knots[k])
            result[j] = result[j - 1].lerp(result[j], alpha)
    return result[3]


def pose(scene, cast, particles, camera, t, reveal):
    hero, mantle, eyes, shells, arms = cast
    phase = TAU * t / .95
    open_amount = smooth(reveal, reveal + .24, t) * (1 - smooth(reveal + .65, reveal + 1.0, t))
    hop = .052 * sin(2 * phase - .4) + .018 * sin(phase) + .11 * open_amount
    hero.location = (.68 * t, .034 * sin(phase), hop)
    mantle.scale = (1 + .013 * sin(phase), 1, 1 - .009 * sin(phase))
    mantle.rotation_euler[1] = .034 * sin(phase - .3)

    blink = max(math.exp(-((t - b) / .060) ** 2) for b in (1.09, 2.35))
    for side, (eye, gaze) in enumerate(eyes):
        eye.scale.z = 1 - .91 * blink + .07 * open_amount
        gaze.location.x = .023 + .025 * sin(t * 2.8) - .032 * open_amount
        gaze.location.z = .043 - .084 * open_amount + .012 * sin(t * 6 + side)

    upper, lower = shells
    upper.location = (-.025 + .18 * open_amount, .021, 1.83 + .05 * open_amount)
    upper.rotation_euler = (.055 + .105 * open_amount, .055 * sin(phase), .14)
    lower.location = (.06 - .33 * open_amount, -.025 - .105 * open_amount, 1.59 - .43 * open_amount)
    lower.scale = (.97, .97, .99)
    lower.rotation_euler = (.072 + .32 * open_amount, -.055 * sin(phase) - .16 * open_amount, -.16)

    for i, (cord, pad, cups) in enumerate(arms):
        theta = TAU * (i + .5) / 8
        side = math.copysign(1, cos(theta))
        front_spread = max(0, -sin(theta)) ** 3
        origin = hero.location + Vector((.72 * cos(theta) + .21 * side * front_spread,
                                         .50 * sin(theta), 1.98))
        end = foot(t, i)
        outer = Vector((cos(theta), sin(theta), 0))
        shoulder = origin + .24 * outer + Vector((0, 0, .043))
        shaft = origin.lerp(end, .47) + .18 * outer
        ankle = end.lerp(origin, .09) + .027 * outer
        points = [origin, shoulder, shaft, ankle, end]
        radii = [1.12, 1.06, .72, .46, .38]
        set_tube(cord, points, radii)
        pad.location = end
        for j, cup in enumerate(cups):
            u = .23 + j * .077
            here = curve_position(points, u)
            tangent = (curve_position(points, u + .005) - here).normalized()
            front = Vector((.24 * cos(theta), -1, .07))
            front = (front - tangent * front.dot(tangent)).normalized()
            # Approximate the profile with the same cubic evaluator as the arm.
            thickness = curve_position([Vector((r, 0, 0)) for r in radii], u).x * .15
            cup.location = here + front * thickness
            cup.rotation_euler = front.to_track_quat("Z", "Y").to_euler()

    for i, (obj, (x, y, z)) in enumerate(particles):
        obj.location = (x + .16 * t + .13 * sin(t + i), y, z + .13 * t + .08 * cos(t * 1.4 + i))

    follow = .66 * t
    camera.location = (1.75 + follow - .24 * t, -11.2, 4.13)
    aim(camera, (follow, .05, 1.21))
    camera.data.ortho_scale = 7.40 - .21 * smooth(2.0, 3.18, t)


def scene_setup(args):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE" if args.engine == "eevee" else "CYCLES"
    scene.render.resolution_x = args.width
    scene.render.resolution_y = args.width * 16 // 9
    scene.render.resolution_percentage = 100
    scene.render.fps = FPS
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.compression = 10
    scene.render.threads_mode = "FIXED"
    scene.render.threads = args.threads
    if args.engine == "cycles":
        scene.cycles.device = "CPU"
        scene.cycles.samples = args.samples
        scene.cycles.use_denoising = True
        scene.cycles.max_bounces = 4
        scene.cycles.diffuse_bounces = 2
        scene.cycles.glossy_bounces = 2
        scene.render.use_persistent_data = True
    else:
        scene.eevee.taa_render_samples = args.samples

    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Medium High Contrast"
    scene.view_settings.exposure = -.76
    world = bpy.data.worlds.new("Cool underwater ambience")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes.get("Background").inputs[0].default_value = (.083, .21, .29, 1)
    world.node_tree.nodes.get("Background").inputs[1].default_value = .23

    cast = build_character()
    particles = build_environment()
    data = bpy.data.cameras.new("Portrait camera")
    data.type = "ORTHO"
    data.clip_start = .03
    camera = bpy.data.objects.new("Portrait camera", data)
    bpy.context.collection.objects.link(camera)
    scene.camera = camera
    light("Broad warm key", (-3.5, -4.7, 7.2), (.7, 0, 1.5), 400, (1, .75, .58), 3.3)
    light("Cool sea fill", (5, -1.5, 4.0), (.8, 0, 2), 120, (.29, .68, 1), 4.6).data.use_shadow = False
    light("Turquoise edge light", (1.5, 3.6, 6.7), (.8, 0, 2), 575, (.32, 1, .83), 3.2)
    light("Face bounce", (1, -7, 3.4), (.8, 0, 2), 64, (1, .80, .71), 4.0).data.use_shadow = False
    return scene, cast, particles, camera


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--engine", choices=("eevee", "cycles"), default="eevee")
    parser.add_argument("--width", type=int, default=1080)
    parser.add_argument("--samples", type=int, default=12)
    parser.add_argument("--threads", type=int, default=6)
    parser.add_argument("--frames", type=int, nargs="+", default=range(FRAMES))
    parser.add_argument("--label", default="frames")
    parser.add_argument("--benchmark-width", type=int)
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    directory = OUTPUT / args.label
    directory.mkdir(parents=True, exist_ok=True)
    timing = json.loads((VOICE / "timing.json").read_text(encoding="utf-8"))
    reveal = next(word["start"] for word in timing["words"]
                  if word["line"] == "hook" and word["w"].startswith("desmontada"))
    setup_start = time.perf_counter()
    scene, cast, particles, camera = scene_setup(args)
    print(f"Built scene in {time.perf_counter() - setup_start:.3f}s", flush=True)
    with (directory / "render_times.csv").open("w", encoding="utf-8") as metrics:
        print("frame,seconds", file=metrics, flush=True)
        for n in args.frames:
            scene.frame_set(n + 1)
            pose(scene, cast, particles, camera, n / FPS, reveal)
            scene.render.filepath = str(directory / f"{n:04}.png")
            start = time.perf_counter()
            bpy.ops.render.render(write_still=True)
            seconds = time.perf_counter() - start
            print(f"{n},{seconds:.3f}", file=metrics, flush=True)
            print(f"FRAME {n:03} {seconds:.3f}s", flush=True)
        if args.benchmark_width:
            scene.render.resolution_x = args.benchmark_width
            scene.render.resolution_y = args.benchmark_width * 16 // 9
            for n in (54, 91):
                scene.frame_set(n + 1)
                pose(scene, cast, particles, camera, n / FPS, reveal)
                scene.render.filepath = str(directory / f"benchmark_{n:04}.png")
                start = time.perf_counter()
                bpy.ops.render.render(write_still=True)
                print(f"BENCHMARK {args.benchmark_width} x {scene.render.resolution_y} "
                      f"frame {n}: {time.perf_counter() - start:.3f}s", flush=True)


if __name__ == "__main__":
    main()
