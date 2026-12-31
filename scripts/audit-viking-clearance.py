"""Audit the lower cape and legs of the exact Viking GLB in Blender.
The two surfaces are separated topologically below the hem cut, welding
coincident UV seams only; this does not certify the upper garment.
"""
import bpy
import json
import os
import sys
import numpy as np
from collections import defaultdict
from mathutils.bvhtree import BVHTree

path = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath(path))
arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
mesh = max((o for o in bpy.data.objects if o.type == "MESH"), key=lambda o: len(o.data.vertices))
rest = [mesh.matrix_world @ v.co for v in mesh.data.vertices]
mesh.data.calc_loop_triangles()
weapon_names = ("Viking original weapon", "Viking weapon seam closure")
body_tri = [tuple(t.vertices) for t in mesh.data.loop_triangles
            if not mesh.data.materials[t.material_index].name.startswith(weapon_names)]
body_ids = {i for f in body_tri for i in f}
split_weapon = len(body_tri) != len(mesh.data.loop_triangles)
if split_weapon and (len(body_tri) != 19564 or len(mesh.data.loop_triangles) != 19896):
    raise RuntimeError("Unexpected split Viking body topology")
low = {i for i in body_ids if rest[i].z < -.20}
parent = list(range(len(rest)))
def root(i):
    while parent[i] != i:
        parent[i] = parent[parent[i]]
        i = parent[i]
    return i
def union(a, b):
    a, b = root(a), root(b)
    if a != b:
        parent[b] = a
seams = {}
for i in sorted(low):
    key = tuple(round(x / 1e-5) for x in rest[i])
    if key in seams:
        union(i, seams[key])
    else:
        seams[key] = i
for edge in mesh.data.edges:
    a, b = edge.vertices
    if a in low and b in low:
        union(a, b)
components = defaultdict(set)
for i in low:
    components[root(i)].add(i)
if sorted(map(len, components.values())) != ([824, 3293] if split_weapon else [970, 3293]):
    raise RuntimeError("Unexpected Viking lower topology; recalibrate")
cape, legs = sorted(components.values(), key=len)
mesh.data.calc_loop_triangles()
def triangles(region):
    return [tuple(t.vertices) for t in mesh.data.loop_triangles
            if all(i in region for i in t.vertices)]
cape_tri, leg_tri = triangles(cape), triangles(legs)
if (len(cape_tri), len(leg_tri)) != ((1199, 4261) if split_weapon else (1355, 4261)):
    raise RuntimeError("Unexpected Viking region triangles")
print("VIKING REGIONS", len(cape), len(legs), len(cape_tri), len(leg_tri), flush=True)
for track in arm.animation_data.nla_tracks:
    track.mute = True
shape = mesh.data.shape_keys
if shape and shape.animation_data:
    for track in shape.animation_data.nla_tracks:
        track.mute = True
edge_indices = np.array([tuple(e.vertices) for e in mesh.data.edges])
rest_xyz = np.array(rest)
edge_lengths = np.linalg.norm(rest_xyz[edge_indices[:, 0]] - rest_xyz[edge_indices[:, 1]], axis=1)
edge_indices = edge_indices[edge_lengths > .001]
edge_lengths = edge_lengths[edge_lengths > .001]
results = []
for name in ("VikingIdle", "VikingWalk", "VikingRun", "VikingStrike", "VikingGuard", "VikingSpin", "VikingHit", "PilotDeath"):
    arm.animation_data.action = None
    for bone in arm.pose.bones:
        bone.matrix_basis.identity()
    action = next(a for a in bpy.data.actions if a.name == name or a.name.startswith(name + "_"))
    arm.animation_data.action = action
    if shape and shape.animation_data:
        shape.animation_data.action = None
        for key in shape.key_blocks[1:]:
            key.value = 0
        track = next((t for t in shape.animation_data.nla_tracks if t.name == name), None)
        if track:
            shape.animation_data.action = track.strips[0].action
    max_stretch, min_ratio = 1.0, 1.0
    worst_edge = None
    total = 0
    worst = 0
    contact_poses = 0
    nearest = float("inf")
    for i in range(121):
        frame = action.frame_range[0] + i / 120 * (action.frame_range[1] - action.frame_range[0])
        bpy.context.scene.frame_set(int(frame), subframe=frame % 1)
        posed = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
        vertices = [posed.matrix_world @ v.co for v in posed.data.vertices]
        a = BVHTree.FromPolygons(vertices, cape_tri, all_triangles=True)
        b = BVHTree.FromPolygons(vertices, leg_tri, all_triangles=True)
        xyz = np.array(vertices)
        ratios = np.linalg.norm(xyz[edge_indices[:,0]] - xyz[edge_indices[:,1]], axis=1) / edge_lengths
        max_stretch = max(max_stretch, float(ratios.max()))
        if float(ratios.min()) < min_ratio:
            min_ratio = float(ratios.min())
            worst_edge = {"phase": i / 120, "rest": [list(rest[v]) for v in edge_indices[ratios.argmin()]], "cape": [int(v) in cape for v in edge_indices[ratios.argmin()]]}
        pairs = len(a.overlap(b))
        total += pairs
        worst = max(worst, pairs)
        contact_poses += bool(pairs)
        nearest = min(nearest, min(b.find_nearest(vertices[j])[3] for j in cape))
    results.append({"clip": name, "poses": 121, "overlappingTrianglePairs": total,
                    "maxPairsPerPose": worst, "contactPoses": contact_poses,
                    "minSampledVertexClearance": nearest, "maxStretch": max_stretch, "minRatio": min_ratio, "worstEdge": worst_edge})
    print("VIKING CLEARANCE", json.dumps(results[-1]), flush=True)

if any(r["overlappingTrianglePairs"] or r["minSampledVertexClearance"] < .005
       or r["maxStretch"] > 2 or r["minRatio"] < .5 for r in results):
    raise RuntimeError("Viking lower cape clearance or deformation gate failed")
