# FANTES — 3D production playbook
Research date: 2026-12-16. Technical reference for future asset work, not a claim that these methods have been implemented or qualified. Browser prototype (Three.js/glTF) and future Godot 4 pipeline must both be considered.

## 1. Diagnose before editing
Preserve immutable source assets, SHA/license provenance, original materials/UVs and topology unless a separately versioned replacement is necessary. Compare the source bind pose, native animations, and game-retargeted animations independently. Classify each defect: topology, skin weights, bone orientation/bind matrices, retargeting, constraints/contact, animation timing, rendering, or performance. A model without digit bones cannot gain independently articulated fingers from wrist retargeting alone. A model with welded or fused fingers may require new topology, not a more sophisticated rig. Never claim a visually approved repair based only on successful loading or a finite quaternion.

## 2. Priority methods, by failure mode
| Problem | Preferred method | Escalation |
|---|---|---|
| Distorted fingers / weight leakage | Anatomical landmarks, surface graph geodesic distances, seam-aware constrained weights | Bounded biharmonic weights or volumetric geodesic binding; topology repair when necessary |
| Poor source topology | Local retopology with deformation-friendly joint loops, separate armor plates where appropriate | Retopologize proxy; transfer weights with digit/region masks and project texture detail |
| Wrist/elbow twisting or volume collapse | Correct bind axes, swing-twist distribution, helper joints | DQS/optimized centers of rotation only after engine benchmark; pose-space corrective morphs |
| Hands not actually holding equipment | Weapon socket aligned to measured handle, authored grip pose, per-weapon offset | Two-bone IK / constrained secondary hand, collision/contact audit |
| Foot sliding, clipping and inconsistent stride | Matched root-motion/in-place speed, contact windows, phase-synchronized blends | Foot locking, ground IK, pelvis compensation |
| Awkward animation transitions | State machine, locomotion blend tree, action masks, appropriate transitions | Inertialization or motion matching only if enough compatible animation data and runtime budget |
| Overlapping armor and cloth | Rigid or region-specific weighting, controlled corrective poses | Selective secondary motion with collision constraints |
| Weak visual quality | Scale, silhouette, material consistency, PBR maps, texture baking, lighting comparisons | Retopology + normal/AO baking, modular equipment, artist-authored details |
| FPS/VRAM | Profile before/after, mesh/material reuse, texture compression, LOD, animation update throttling | Distant skeleton simplification, batching/instancing when supported |

## 3. Immediate experiment: armored knight hands
Baseline run 49782036031: 30 new joints, 4,811 changed vertices, max weight error 1.19e-7, rest drift 1.39e-5 in source units; sampled edge ratios 0.046–8.62. Candidate not qualified. Commit 4812a48 introduced a seam-aware smoothing field; current CI 49805392043 not yet verified at time of writing.
1. Read its actual audit, not earlier approximate offline estimates. Save worst-edge IDs, connected component, side, digit, distance to joints, rest edge length, angle and pose. Report percentiles as well as extremes, including separate near-zero edge and seam discontinuity metrics. Preserve geometry/UV seams and pre-existing non-hand influences.
2. Compare (A) current surface field, (B) shortest-path geodesic weights with anatomically seeded constraints (keep palm/wrist anchors; prevent leakage across adjacent fingers), (C) a constrained Laplacian/biharmonic solver on a suitable welded proxy. On nonmanifold/degenerate surfaces evaluate voxel binding or manual repair. For fingers that are physically fused, use explicit retopology instead of false segmentation.
3. Keep four influences as a project portability target; it is not a universal glTF limit. Evaluate error after pruning/renormalization and use constrained support selection so joint sets do not jump discontinuously across edges. Verify bind matrices in actual mesh and skeleton coordinate spaces.
4. Test open, relaxed, staged flexion, grip around actual sword handle, thumb opposition and dynamic game actions. A joint rotation direction must be established from anatomy; do not impose identical curl on all axes. Add collision/penetration checks for body, fingers, equipment and self-contact, plus visible comparison from multiple camera angles.
5. If weights alone fail, create local proxy topology/weight transfer or corrective morphs. A correct isolated curl is necessary but not sufficient for a playable hand. Do not broaden deployment to the other 12 unrigged heroes until knight pilot passes both actual runtime and visual acceptance. Samurai/viking have existing 30 finger joints and should retain native pose information.

## 4. Portable runtime and export
Author complex rig constraints offline and bake supported transforms/morphs for glTF. Standard glTF skinning is linear blend; DQS requires explicit runtime support or an alternative representation, not just enabling Blender Preserve Volume. Avoid a new custom shader unless deformation gain justifies cross-engine cost. Godot animation sharing requires matching bone rest orientation and hierarchy, not just names; use BoneMap/SkeletonProfileHumanoid when compatible and custom profiles for nonhumanoids. Verify against the project's pinned Godot release. Keep equipment sockets and root motion consistent. Use IK after clip playback in runtime where needed.

## 5. Acceptance gates
- Integrity: verified original hash/rights, valid indices, finite transforms/weights, correct normalized sums, no unintended changes to source geometry; Khronos validator for exported GLB.
- Deformation: compare identical sampled poses against baseline, isolate affected edges, use project thresholds and visually inspect hand silhouette, joint volume, contact and texture continuity. For current pilot keep existing 0.5–2 edge-ratio gate until justified by documented evidence. Do not relax it to mark work complete.
- Animation: preserve original clips; test idle, walk, run, turns, attacks, casts, hit, death, transitions, foot planting and weapon grip; compare body/hand clipping across clips. Distinct tests for source and game retarget.
- Performance: measure representative crowd and forest scenes; compare frame time, draw calls, memory, triangles, skinning and texture size at equivalent quality and camera settings; optimize only measured bottlenecks. Do not use a universal triangle budget for every asset.
- Publish: isolated A/B preview, actual browser/Godot tests, visual confirmation, versioned asset/commit, then update exact review draft status. Distinguish source commit, CI result and deployed build. Never count a research note as a completed review.
- Scale by rig family and body shape: humanoids, quadrupeds, wings, tails, unusual creatures. Reuse tested procedures and shared animation libraries, not identical landmark coordinates or a humanoid skeleton on every creature.

## 6. Research references
- Blender Weight Paint: https://docs.blender.org/manual/en/latest/sculpt_paint/weight_paint/editing.html
- Blender corrective smooth: https://docs.blender.org/manual/en/4.4/modeling/modifiers/deform/corrective_smooth.html
- Blender retopology: https://docs.blender.org/manual/en/5.4/modeling/meshes/retopology.html
- Blender data transfer: https://docs.blender.org/manual/en/5.0/modeling/modifiers/modify/data_transfer.html
- Jacobson et al., Bounded Biharmonic Weights (SIGGRAPH 2011): https://igl.ethz.ch/projects/bbw/
- Geodesic Binding for Degenerate Character Geometry Using Sparse Voxelization: https://pubmed.ncbi.nlm.nih.gov/26357384/
- Disney, Enhanced Dual Quaternion Skinning for Production Use: https://media.disneyanimation.com/uploads/production/publication_asset/98/asset/dualQ.pdf
- Pixar, Sculpt Processing for Character Rigging: https://research.pixar.com/docs/2020.SiggraphTalks.GCCM.pdf
- Optimized centers of rotation (2016): https://doi.org/10.1145/2897824.2925959
- Khronos IK tutorial: https://github.khronos.org/Vulkan-Site/tutorial/latest/Advanced_glTF/Procedural_Animation_IK/01_introduction.html
- Godot retargeting: https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html
- Godot skeleton modifiers: https://docs.godotengine.org/en/stable/classes/class_skeletonmodifier3d.html
- Godot AnimationTree: https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html
- Godot performance: https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html
- Ubisoft learned motion matching: https://www.ubisoft.com/en-us/studio/laforge/news/6xXL85Q3bF2vEj76xmnmIu/introducing-learned-motion-matching
- glTF spec: https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html
- glTF validator: https://github.com/KhronosGroup/glTF-Validator
- Khronos asset auditor: https://www.khronos.org/gltf/gltf-asset-auditor/
- Khronos asset creation guidelines 2.0: https://www.khronos.org/blog/introducing-asset-creation-guidelines-2.0-siggraph-2025
- meshoptimizer: https://github.com/zeux/meshoptimizer

This playbook is a decision framework. New methods need an actual controlled experiment before replacing a working implementation.
