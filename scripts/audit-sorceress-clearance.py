"""Run with blender -b --python-exit-code 1 --python scripts/audit-sorceress-clearance.py -- model.glb.
Check the actual exported lower staff against the lower garment through both gait cycles.
"""
import bpy
import json
import os
import sys
from mathutils.bvhtree import BVHTree

path = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath(path))
arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
mesh = max((o for o in bpy.data.objects if o.type == "MESH"),
           key=lambda o: len(o.data.vertices))
group = mesh.vertex_groups["RightHand"].index
rigid = {v.index for v in mesh.data.vertices
         if any(g.group == group and g.weight > .9999 for g in v.groups)}
rest = [mesh.matrix_world @ v.co for v in mesh.data.vertices]
bottom, top = min(v.z for v in rest), max(v.z for v in rest)
low = {i for i, v in enumerate(rest) if v.z < bottom + .48 * (top - bottom)}
mesh.data.calc_loop_triangles()
staff = [tuple(t.vertices) for t in mesh.data.loop_triangles
         if all(i in rigid and i in low for i in t.vertices)]
robe = [tuple(t.vertices) for t in mesh.data.loop_triangles
        if all(i not in rigid and i in low for i in t.vertices)]
if len(staff) < 500 or len(robe) < 8000:
    raise RuntimeError("Unexpected lower staff/robe topology; recalibrate regions")
for track in arm.animation_data.nla_tracks:
    track.mute = True
results = []
for name in ("SorceressWalk", "SorceressRun"):
    action = next(a for a in bpy.data.actions if a.name == name or a.name.startswith(name + "_"))
    arm.animation_data.action = action
    total = 0
    nearest = float("inf")
    for i in range(121):
        frame = action.frame_range[0] + i / 120 * (action.frame_range[1] - action.frame_range[0])
        bpy.context.scene.frame_set(int(frame), subframe=frame % 1)
        posed = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
        vertices = [posed.matrix_world @ v.co for v in posed.data.vertices]
        staff_tree = BVHTree.FromPolygons(vertices, staff, all_triangles=True)
        robe_tree = BVHTree.FromPolygons(vertices, robe, all_triangles=True)
        total += len(staff_tree.overlap(robe_tree))
        nearest = min(nearest, min(robe_tree.find_nearest(vertices[j])[3] for j in rigid & low))
    results.append({"clip": name, "poses": 121, "overlappingTrianglePairs": total,
                    "minSampledVertexClearance": nearest})
print("SORCERESS CLEARANCE " + json.dumps(results), flush=True)
if any(r["overlappingTrianglePairs"] or r["minSampledVertexClearance"] < .005 for r in results):
    raise RuntimeError("Staff crosses or approaches the lower robe within 5 mm")
