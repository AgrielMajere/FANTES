"""Run with blender -b --python-exit-code 1 --python scripts/audit-samurai-clearance.py -- model.glb.
Check the rigid shaft and blade, excluding the intentionally fused grip, against
 the non-rigid body through both gait cycles and all four authored combat motions.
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
# The source grip is near 66% of the rest height. Exclude its blended
# attachment band; check both exposed ends against the full body.
exposed = {i for i, v in enumerate(rest)
           if v.z < bottom + .58 * (top - bottom) or v.z > bottom + .75 * (top - bottom)}
mesh.data.calc_loop_triangles()
pole = [tuple(t.vertices) for t in mesh.data.loop_triangles
         if all(i in rigid and i in exposed for i in t.vertices)]
body = [tuple(t.vertices) for t in mesh.data.loop_triangles
        if all(i not in rigid for i in t.vertices)]
if len(pole) < 1000 or len(body) < 16000 or len(rigid & exposed) < 1200:
    raise RuntimeError("Unexpected exposed pole/body topology; recalibrate regions")
for track in arm.animation_data.nla_tracks:
    track.mute = True
results = []
for name in ("SamuraiWalk", "SamuraiRun", "SamuraiSlash", "SamuraiHeavy", "SamuraiCry", "SamuraiSpin"):
    action = next(a for a in bpy.data.actions if a.name == name or a.name.startswith(name + "_"))
    arm.animation_data.action = action
    total = 0
    nearest = float("inf")
    for i in range(121):
        frame = action.frame_range[0] + i / 120 * (action.frame_range[1] - action.frame_range[0])
        bpy.context.scene.frame_set(int(frame), subframe=frame % 1)
        posed = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
        vertices = [posed.matrix_world @ v.co for v in posed.data.vertices]
        pole_tree = BVHTree.FromPolygons(vertices, pole, all_triangles=True)
        body_tree = BVHTree.FromPolygons(vertices, body, all_triangles=True)
        total += len(pole_tree.overlap(body_tree))
        nearest = min(nearest, min(body_tree.find_nearest(vertices[j])[3] for j in rigid & exposed))
    results.append({"clip": name, "poses": 121, "overlappingTrianglePairs": total,
                    "minSampledVertexClearance": nearest})
print("SAMURAI CLEARANCE " + json.dumps(results), flush=True)
if any(r["overlappingTrianglePairs"] or r["minSampledVertexClearance"] < .005 for r in results):
    raise RuntimeError("Exposed pole crosses or approaches the body within 5 mm")
