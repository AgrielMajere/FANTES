# Female Viking Warrior — 2026-12-27

- Original Mint CC0 asset verified by its exact SHA-256, ffc0fcefcf21274e757d7ce0b85cdf1d9b33c0061171acd3372956ab78ec2023.
- Reweighted cape, skirt and legs using a continuous spatial field followed by surface-connected diffusion including seams. All 1,082 rigid shield vertices retained exact wrist weights. Re-authored fluid 61-key gait tracks and revised shield/strike tracks, with ground correction.
- Actual exported model, 121 samples × 7 clips = 847 poses; no edge stretched above double or compressed below half; normalized weights and rest geometry preserved. New gait center displacement in units of body height: walk 0.14620 (old 0.03615), run 0.19074 (old 0.03928), strike 0.10023 (old 0.08604), guard 0.06191 (old 0.06266). The old gait now fails the tightened gate.
- Local Blender import and selected gait/strike pose renders visually inspected; cape/boot contact still needs a dedicated collision audit and full gameplay review. Not a certificate of collision-free motion or independently separable equipment.
- 310/310 local Node tests passed. CI and published-world acceptance pending. Review status remains partial; Viking remains preview-only.
