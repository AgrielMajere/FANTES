# Female Sorceress — checkpoint 2026-12-27

Parent: 6b657622d155ae6bc5ad0165043177ced05ff80f.

- Canonical Sorceress model is now eligible for creation with the Мислитель class only; it uses the qualified native rig, staff and spell clips. Preview-only mage candidate restrictions remain for other unqualified models.
- Browser acceptance test now covers canonical hero creation, class restriction, persistence, reload and native combat. Deployment requires the Sorceress combat job, including an independent Blender audit of the built GLB.
- Added system NumPy to both Blender audit jobs (previous component audit failed before importing the GLB).
- Local checks: 308/308 Node tests, three browser bundles compiled, independent Blender clearance audit of the qualified GLB: 242 walk/run samples, zero staff/robe triangle intersections.
- Full browser/world validation not run locally (Chromium binary unavailable; download failed). Await the new CI results and published-world validation before changing review status.
- Review status remains partial; no acceptance status changed. Overall previous count: 498 applied / 534, 26 partial, 10 hold.

## CI follow-up — 2026-12-27
- Commit 5757ffc21c81e2bc74f11ccf4820d5209c3629ca: independent Blender job 161105764833 passed; 242 pose samples, zero staff/robe intersections.
- Combat job 161105764657 passed actual public hero creation, save, reload, native skeleton and all seven clip mappings, basic attack, fireball, frost, meteor and correct staff emission. Gallery job 161105765116 passed. Build/deployment job 161110409449 was still running when this checkpoint was written.
- No review status change: publication and visual acceptance are not yet confirmed.

- Build job 161110409449 succeeded but explicitly skipped deployment because a newer source commit existed. Follow-up source 8c40de7: sorceress-combat 161112438952 and gallery 161112439119 passed; build 161117503093 running at this checkpoint. Public deployment is not yet confirmed.
