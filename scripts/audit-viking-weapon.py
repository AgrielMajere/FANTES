"""Independent Blender verification of the staged Viking weapon.
Distal and non-grip-neighborhood collisions are measured independently.
The source-calibrated proximal grip is allowed and required to touch.
"""
import bpy
import json
import os
import sys
import numpy as np
from mathutils.bvhtree import BVHTree
from mathutils import Vector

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
# Undo source-calibrated grip rotation only for selecting the original regions.
angle = 25 if "--fitted" in sys.argv else 0
pivot = np.array([-.3503886737993785, .019541338086128235, -.0694418294089181])
c, s = np.cos(np.radians(angle)), np.sin(np.radians(angle))
reference = rest.copy()
weapon_ids = sorted({i for f in weapon for i in f})
r = rest[weapon_ids] - pivot
reference[weapon_ids, 0] = pivot[0] + c*r[:,0] - s*r[:,2]
reference[weapon_ids, 2] = pivot[2] + s*r[:,0] + c*r[:,2]
grip = [f for f in weapon if all(reference[i,2]>-.12 for i in f)]
# Restrict hand surface to the area around the original contact.
hand = [f for f in body if all(np.linalg.norm(rest[i]-pivot)<.14 for i in f)]
hand_set=set(hand)
nonhand=[f for f in body if f not in hand_set]
grip_cap = [tuple(t.vertices) for t in mesh.data.loop_triangles if mesh.data.materials[t.material_index].name.startswith("Viking weapon seam closure") and all(reference[i,2]>-.12 for i in t.vertices)]
cap_ids=sorted({i for f in grip_cap for i in f})
print("PARTITION", len(grip),len(hand),len(grip_cap),len(cap_ids),flush=True)

edges = np.array(sorted({tuple(sorted((a, b))) for f in weapon for a, b in zip(f, f[1:] + f[:1])}))
lengths = np.linalg.norm(rest[edges[:, 0]] - rest[edges[:, 1]], axis=1)
edges = edges[lengths > .001]
lengths = lengths[lengths > .001]
# Below the proximal attachment region in the source rest mesh.
distal = [f for f in weapon if all(reference[i, 2] < -.16 for i in f)]
if len(distal) != 218 or len(grip_cap)!=12 or len(hand)!=498:
    raise RuntimeError("Missing distal weapon region")
for track in arm.animation_data.nla_tracks:
    track.mute = True
shape = mesh.data.shape_keys
if shape and shape.animation_data:
    for track in shape.animation_data.nla_tracks:
        track.mute = True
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
    max_error, total, contact_poses, worst = 0., 0, 0, 0
    max_grip_dist, no_contact, nonhand_pairs = 0., 0, 0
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
        nonhand_pairs+=len(BVHTree.FromPolygons(vertices, weapon, all_triangles=True).overlap(BVHTree.FromPolygons(vertices, nonhand, all_triangles=True)))
        hand_tree=BVHTree.FromPolygons(vertices, hand, all_triangles=True)
        grip_tree=BVHTree.FromPolygons(vertices, grip, all_triangles=True)
        center=Vector(xyz[cap_ids].mean(axis=0))
        max_grip_dist=max(max_grip_dist,hand_tree.find_nearest(center)[3])
        no_contact+=not bool(hand_tree.overlap(grip_tree))
        total += pairs
        contact_poses += bool(pairs)
        worst = max(worst, pairs)
    r = {"clip": name, "poses": 121, "maxWeaponRelativeEdgeError": max_error,
         "distalBodyPairOverlaps": total, "contactPoses": contact_poses, "maxPairsPerPose": worst, "maxGripCapCenterToHandSurface":max_grip_dist,"gripNoContactPoses":no_contact,"wholeWeaponNonhandOverlaps":nonhand_pairs}
    results.append(r)
    print("VIKING WEAPON", json.dumps(r), flush=True)
report = {"weaponTriangles": len(weapon), "bodyTriangles": len(body), "distalTriangles": len(distal),
          "measuredWeaponEdges": len(edges), "clips": results,
          "rigidWeaponQualified": all(r["maxWeaponRelativeEdgeError"] <= .001 for r in results),
          "distalClearanceQualified": all(not r["distalBodyPairOverlaps"] for r in results),
          "nonGripNeighborhoodClearanceQualified": all(not r["wholeWeaponNonhandOverlaps"] for r in results),
          "gripContactQualified": all(not r["gripNoContactPoses"] and r["maxGripCapCenterToHandSurface"] <= .012 for r in results),
          "angleDegrees": angle, "proximalNeighborhoodTriangles": len(hand),
          "playableQualified": False,
          "warning": "Proximal neighborhood (0.14 m from source grip) is not a full anatomical hand isolation. Gameplay not qualified."}
with open(os.path.join(os.path.dirname(path), "blender-weapon-audit.json"), "w") as f:
    json.dump(report, f, indent=2)
if any(r["maxWeaponRelativeEdgeError"] > .001 for r in results):
    raise RuntimeError("Weapon rigid deformation gate failed")

if angle and not (report["distalClearanceQualified"] and report["nonGripNeighborhoodClearanceQualified"] and report["gripContactQualified"]):
    raise RuntimeError("Fitted Viking weapon failed sampled clearance or grip-contact gate")
