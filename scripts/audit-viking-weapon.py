"""Independent Blender verification of the staged Viking weapon.
Contact is measured, not certified: the proximal grip can touch the hand.
"""
import bpy
import json
import os
import sys
import numpy as np
from mathutils.bvhtree import BVHTree

path = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=path)
arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
mesh = max((o for o in bpy.data.objects if o.type == "MESH"), key=lambda o: len(o.data.vertices))
mesh.data.calc_loop_triangles()
weapon, body = [], []
for t in mesh.data.loop_triangles:
    mat = mesh.data.materials[t.material_index].name
    (weapon if mat.startswith(("Viking original weapon", "Viking weapon seam closure")) else body).append(tuple(t.vertices))
if len(weapon) != 332 or len(body) != 19564:
    raise RuntimeError(f"Unexpected Viking weapon partition {len(weapon)}, {len(body)}")
rest = np.array([mesh.matrix_world @ v.co for v in mesh.data.vertices])
edges = np.array(sorted({tuple(sorted((a, b))) for f in weapon for a, b in zip(f, f[1:] + f[:1])}))
lengths = np.linalg.norm(rest[edges[:, 0]] - rest[edges[:, 1]], axis=1)
edges = edges[lengths > .001]
lengths = lengths[lengths > .001]
# Below the proximal attachment region in the source rest mesh.
distal = [f for f in weapon if all(rest[i, 2] < -.16 for i in f)]
if len(distal) < 100:
    raise RuntimeError("Missing distal weapon region")
for track in arm.animation_data.nla_tracks:
    track.mute = True
shape = mesh.data.shape_keys
if shape and shape.animation_data:
    for track in shape.animation_data.nla_tracks:
        track.mute = True
results = []
for name in ("VikingIdle", "VikingWalk", "VikingRun", "VikingStrike", "VikingGuard", "VikingHit", "PilotDeath"):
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
    max_error, total, contact_poses, worst = 0., 0, 0, 0
    for i in range(121):
        frame = action.frame_range[0] + i / 120 * (action.frame_range[1] - action.frame_range[0])
        bpy.context.scene.frame_set(int(frame), subframe=frame % 1)
        posed = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
        vertices = [posed.matrix_world @ v.co for v in posed.data.vertices]
        xyz = np.array(vertices)
        ratios = np.linalg.norm(xyz[edges[:, 0]] - xyz[edges[:, 1]], axis=1) / lengths
        max_error = max(max_error, float(np.abs(ratios - 1).max()))
        pairs = len(BVHTree.FromPolygons(vertices, distal, all_triangles=True).overlap(
                    BVHTree.FromPolygons(vertices, body, all_triangles=True)))
        total += pairs
        contact_poses += bool(pairs)
        worst = max(worst, pairs)
    r = {"clip": name, "poses": 121, "maxWeaponRelativeEdgeError": max_error,
         "distalBodyPairOverlaps": total, "contactPoses": contact_poses, "maxPairsPerPose": worst}
    results.append(r)
    print("VIKING WEAPON", json.dumps(r), flush=True)
report = {"weaponTriangles": len(weapon), "bodyTriangles": len(body), "distalTriangles": len(distal),
          "measuredWeaponEdges": len(edges), "clips": results,
          "rigidWeaponQualified": all(r["maxWeaponRelativeEdgeError"] <= .001 for r in results),
          "distalClearanceQualified": all(not r["distalBodyPairOverlaps"] for r in results),
          "playableQualified": False,
          "warning": "A nonzero distal overlap is not qualified combat clearance."}
with open(os.path.join(os.path.dirname(path), "blender-weapon-audit.json"), "w") as f:
    json.dump(report, f, indent=2)
if any(r["maxWeaponRelativeEdgeError"] > .001 for r in results):
    raise RuntimeError("Weapon rigid deformation gate failed")
