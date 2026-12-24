# FDE production guidelines

For everyone who produces FDE video units: the person running the pipeline, the workers it dispatches and the reviewers. The pipeline's rules live in `.claude/skills/module-animator/SKILL.md`; this file adds what is specific to the program. Workers read it with the profile's writing and QC guidelines.

## What a unit is

One unit of the master sheet (a week) yields one or more conceptual videos. Only the conceptual topics become videos. Hands-on exercises, mentored learning sessions (MLS) and learner builds are different content: the videos prepare for them and never teach or narrate them. The sheet's MLS case anchors the unit's worked examples from Week 1 onward, using only the details the sheet states.

## Length

No fixed minutes. A video runs as long as its topic needs to be taught coherently; the profile warns above ten minutes and stops above twelve. Never pad to reach a length and never cut a topic to hit one. When a topic cannot be taught coherently inside twelve minutes, the plan proposes a split and the academic owner decides at Gate 1.

## Platform

Teach concepts so they hold across providers wherever that is practical. Practicals run on Azure, so name Microsoft Foundry and other Azure products where the unit's learning outcomes or topics require them, under their current names. Never replace a required Azure item with a neutral one and never add another cloud. Keep conceptual, platform, hands-on, MLS and learner-build content apart in plans and in narration.

## Template

Blue and white program template with the Great Learning logo removed and the copyright line kept (`bg-fde.png`). Narration speaks as "we", with numbers spelled out, no dashes and no contrasts built with "not X but Y". The goal-context-success pattern is written GCS consistently once defined.

## Narration

One storyline per video. Nothing internal reaches the learner: no planning, no reviewers, no mention of other videos, webinars, orientation or curriculum decisions, no case-to-week mapping. Every figure has a named, dated source or is labelled illustrative. See `qc-guidelines.md`, section 4.

## Stages of a unit

| Step | Command | Model calls | Human |
|---|---|---|---|
| Intake | `intake.py sheet`, `intake.py check` | none | checks the generated inputs |
| Research prompt | `research_prompt.py` | none | runs it in three tools, saves the briefs |
| Reconcile and plan | the skill, Claude Code | yes, the largest planning cost | reads the plans |
| Plan check | `plan_check.py` | none | |
| Gate 1 | `gate.py record --gate 1` | none | academic owner approves content and detailed plans |
| Pilot video | the skill, one segment | yes, one segment | reviews it |
| Pilot approval | `gate.py pilot-approve` | none | a person accepts the pilot |
| Remaining segments | the skill, one worker per segment | yes, one pack per worker | |
| Checks | `check_animate.py`, `verify.py` | none | reads the contact sheets |
| QC tracker | `qc_tracker.py build` | none | fills the human rows |
| Gate 2 | `gate.py record --gate 2` | none | academic owner approves the review package |
| Export | `generate_scene_video.py` | none (Edge voice is a free service) | watches every MP4 |
| Release | `gate.py release` | none | signs production off after QC of the MP4, sync and transcript |

Voice is generated at build time and cached per scene: a scene whose words did not change is not voiced again. Workers get a pack of their own plan, its source passages and the guides; `worker_context.py` prints how much smaller that is than the whole folder.

## The gates

The order is enforced by `gate.py`, and each step is refused until the one before it is recorded by a person:

1. Research: all three briefs (`research-brief-chatgpt.md`, `research-brief-gemini.md`, `research-brief-claude.md`) in `research/`. If one cannot be produced, a person signs `research/brief-exception.md` (lines `Approved by:`, `Missing:`, `Reason:`). No other exception exists.
2. Reconciliation, then the plans. `plan_check.py` requires reconciliation to name every brief and checks the plans.
3. **Gate 1**: a person approves the academic content and the detailed plans. Refused without the briefs and a passing plan check. Nothing is built before it.
4. One **pilot video** is chosen and built. A person reviews it and records `pilot-approve`. No other video is built before that.
5. The remaining videos, automated checks, and the QC tracker. People fill every row that needs human judgement.
6. **Gate 2**: a person approves the review package. Refused unless the pilot is approved and every tracker row that can be judged before export is Pass (with an observation) or Not applicable. No MP4 or SRT is exported before it.
7. Export, then QC of the exported files: the MP4, audio and animation synchronization, the timestamped transcript (SRT). Those rows are marked "(after export)".
8. **Release**: `gate.py release` records production sign-off only when every row is Pass or Not applicable and the MP4 and SRT exist for every video. Until then the unit is not production-ready.

Automated checks support the people who sign; they never sign. `--ignore-gates` exists for a dry run, and its output is never handed over.

## Outputs

| Output | Produced by | Needs |
|---|---|---|
| HTML preview with built-in voice | `build_scenes.py` | internet for the voice at build time |
| Narrated MP4 and SRT | `generate_scene_video.py` | Gate 2, ffmpeg, Chromium |
| Silent recording for the content team | the page's export with the voice off, or `--no-voice` | Gate 2 |
| Transcript | `Segment{N}_video_script.md` | built with the spec |
| Editable spec | `segment{M}.yaml` | |
| Provenance | `Segment{N}_video_provenance.md` | |

## Intro and outro

Configurable per profile (`intro_outro`) and off by default for FDE. Confirm the requirement with the content team before enabling it for a whole week.
