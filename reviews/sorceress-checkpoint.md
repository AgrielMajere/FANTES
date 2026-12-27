# Female Sorceress — checkpoint 2026-12-27

Parent: 6b657622d155ae6bc5ad0165043177ced05ff80f.

- Canonical Sorceress model is now eligible for creation with the Мислитель class only; it uses the qualified native rig, staff and spell clips. Preview-only mage candidate restrictions remain for other unqualified models.
- Browser acceptance test now covers canonical hero creation, class restriction, persistence, reload and native combat. Deployment requires the Sorceress combat job, including an independent Blender audit of the built GLB.
- Added system NumPy to both Blender audit jobs (previous component audit failed before importing the GLB).
- Local checks: 308/308 Node tests, three browser bundles compiled, independent Blender clearance audit of the qualified GLB: 242 walk/run samples, zero staff/robe triangle intersections.
- Full browser/world validation not run locally (Chromium binary unavailable; download failed). Await the new CI results and published-world validation before changing review status.
- Review status remains partial; no acceptance status changed. Overall previous count: 498 applied / 534, 26 partial, 10 hold.
