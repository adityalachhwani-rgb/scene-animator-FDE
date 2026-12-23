# Draft production authorisation

FDE-DRAFT-PRODUCTION-AUTHORISED

Date: 23 December 2026. Recorded by Claude Code on the user's instruction in the conversation ("Proceed with the complete first-draft video production ... draft production only. Do not record formal academic approval or mark the videos as approved for learner release").

**This is not an approval.** It is not a gate record. `animated-video/plan/gate-log.md` does not exist and was not written. Gate 1, Gate 1.5, storyboard, pilot, Gate 2 and release remain unmet. Everything built under this folder is a **first draft for academic review**, not approved, not for learner release.

How it works: `build_scenes.py --draft` and `generate_scene_video.py --draft` skip the gate check only for folders under `first-draft/` that hold this file. They never write a log. The real `active-inputs.yaml` is unchanged (`production_inputs: []`).
