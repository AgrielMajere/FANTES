# Female Viking Warrior — 2026-12-27

- Original Mint CC0 asset verified by its exact SHA-256, ffc0fcefcf21274e757d7ce0b85cdf1d9b33c0061171acd3372956ab78ec2023.
- Reweighted cape, skirt and legs using a continuous spatial field followed by surface-connected diffusion including seams. All 1,082 rigid shield vertices retained exact wrist weights. Re-authored fluid 61-key gait tracks and revised shield/strike tracks, with ground correction.
- Actual exported model, 121 samples × 7 clips = 847 poses; no edge stretched above double or compressed below half; normalized weights and rest geometry preserved. New gait center displacement in units of body height: walk 0.14620 (old 0.03615), run 0.19074 (old 0.03928), strike 0.10023 (old 0.08604), guard 0.06191 (old 0.06266). The old gait now fails the tightened gate.
- Local Blender import and selected gait/strike pose renders visually inspected; cape/boot contact still needs a dedicated collision audit and full gameplay review. Not a certificate of collision-free motion or independently separable equipment.
- 310/310 local Node tests passed. CI and published-world acceptance pending. Review status remains partial; Viking remains preview-only.

## Lower cape clearance follow-up
- Independent Blender topology audit (970 cape vertices / 1,355 faces, 3,293 leg vertices / 4,261 faces, separated below the hem cut with coincident-seam welding) found 7,758 walk and 11,782 run triangle-pair intersections in the previous export.
- Added a source-calibrated, continuous lower-cape bend morph with matching normal corrections, driven by 61-key gait weight channels. Rest mesh, 22 joints, all 1,082 rigid shield weights and foot motion are preserved. No new geometry or static pose offsets.
- Actual final export: 847 poses across all 7 clips in Blender, **zero lower cape/leg overlaps**, minimum sampled clearance 0.02408 m walk / 0.00627 m run, no edges above 2x or below 0.5x rest length; CPU morph-before-skin audit agrees. Gait displacement stays 0.14620 / 0.19074 body heights.
- Three.js GLTFLoader + AnimationMixer local track playback verified walk .65, run .85, strike 0 at quarter duration; browser gallery assertions added to confirm actual playback and reset. Publication gate now requires the Blender audit of the assembled game model.
- Selected Blender gait poses rendered and inspected. This certifies the measured lower cape only; upper equipment separation and gameplay integration are still outstanding. Status remains partial.

## Original weapon separation follow-up
- Previous cape correction CI passed and the published `gh-pages/build-version.json` confirms source commit `54fb843f1890d7e1e32642da1bb77086339e598e`.
- The right-hand weapon is physically fused to the original hand and cape. A source-calibrated texture-aware graph cut separates its exposed geometry without inventing a replacement weapon. Retains all 19,854 original triangles: 19,543 body + 311 weapon; closes each component with 21 new cap triangles at two seams. Both are watertight at rest (zero open/non-manifold edges). No original surface triangles discarded.
- Staged model weights the weapon exactly to RightHand and excludes it from the cape morph. CPU deformation test (847 poses) found no >2x or <0.5x edges; Blender independently measured maximum relative weapon-edge change 0.0000175591 (0.00176%). Strike weapon-center travel 0.2294 m.
- Blender's distal-weapon/remaining-body BVH audit still finds triangle-pair overlaps: idle 2,389; walk 1,273; run 1,202; strike 799; guard 1,985; hit 1,067; death 314. These are summed intersection pairs across 121 sampled poses each, not numbers of unique collisions. Grip fit, the tiny fused-material remnant and collision-free trajectories need further work.
- 312/312 local tests passed. CI builds the isolated staging artifact, never the installed playable model. The prior gallery model and review status are unchanged. Next: correct distal blade/body clearance and verify grip contact before combat integration.
