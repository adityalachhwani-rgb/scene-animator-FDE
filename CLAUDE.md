# CLAUDE.md: FDE video development

Standing instructions for every Claude Code session in this repository. This repository is the **single source of truth** for FDE video development: never create another repository, copy the project elsewhere, or keep working files outside it. Detailed rules live in the files linked below; this file tells you where they are and which ones are non-negotiable.

## 1. Program context

- **Program:** AI Forward Deployed Engineer (FDE) Program, Great Learning with Microsoft. Twelve weekly units plus pre-work, in five courses that follow the program's own four stages (goal-oriented prompting, deterministic workflows, agents in a fixed design, deep agents) and a production sign-off course.
- **Learner:** working engineers who already code (Python, APIs, CLI) and are moving into client-facing AI delivery. They are new to discovery, success criteria, stakeholders and handover, so delivery vocabulary is explained on first use; code vocabulary is not.
- **Academic objective of a video:** teach one conceptual topic from the master sheet so the learner can meet the unit's learning outcomes, anchored on the unit's MLS business case (Week 1: the mid-size general insurer whose COO says claims are "too slow"). Hands-on, MLS and learner-build work is **deferred**: videos prepare for it and never teach or narrate it.
- **Platform:** concepts provider-neutral where practical; Azure and Microsoft Foundry named only where the unit's outcomes or topics name them, in their own scene.
- Full context: [.claude/skills/module-animator/profiles/fde/program-context.md](.claude/skills/module-animator/profiles/fde/program-context.md).

## 2. Repository structure and source of truth

```
CLAUDE.md                        this file
README.md                        how module-animator works for any program
GENERALIZATION-PLAN.md           history of the generalisation from scene-animator
.claude/
  skills/module-animator/        THE PIPELINE (the skill /module-animator; tracked in git, no junction)
    SKILL.md                     the workflow Claude follows; read it before any run
    profiles/fde/                FDE settings: profile.yaml, writing.md, program-context.md,
                                 qc-guidelines.md, qc-parameters.yaml, qc-tracker-template.xlsx, research-prompt.md
    references/  assets/  scripts/  player/  pipelines/
  skills/content-page/           the /content-page skill: reading page and PDF after gate 2
  settings.json                  shared permissions for the skills
FDE/                             program documents and weekly units
  README.md  CHANGELOG.md  validation-report.md  WINDOWS-CLAUDE-CODE.md
  program-documents/             master sheet (never edited), production-guidelines.md,
                                 stakeholder-feedback.md, open-decisions.md, prework-coverage.md
  week{N}/                       module-inputs.md, research/, animated-video/plan/, animated-video/segment{M}/
_archive-scene-animator/         frozen predecessor pipeline; never edit
```

What decides what:

| Question | Source of truth |
|---|---|
| What a unit teaches | `FDE/week{N}/module-inputs.md` (generated from `FDE/program-documents/FDE_Program_Structure.xlsx`, which is never modified) |
| Evidence | the three research briefs, reconciled into `animated-video/plan/reconciliation.md` and `source-register.md` |
| What each video contains | `animated-video/plan/individual-plans/segment{M}-plan.md` |
| Words of a video | `segment{M}/segment{M}.yaml` (narration and cues) |
| Motion of a video | `segment{M}/scenes/scenes.js` |
| Approvals | `animated-video/plan/gate-log.md`, written only by `gate.py` on a person's instruction |
| Open questions | `animated-video/plan/open-decisions.md` and `FDE/program-documents/open-decisions.md` |

Never hand-edit generated files: `scenes/script.json`, `Segment{M}_video.html`, `Segment{M}_video_script.md`, `Segment{M}_video_provenance.md`. Rebuild instead.

## 3. Workflow: research, narration, video

Run everything from the repository root. Invocation: `/module-animator fde FDE/week{N}` (or "Read .claude/skills/module-animator/SKILL.md and run it for profile fde and unit FDE/week{N}" if the slash command is not listed).

1. **Intake.** `intake.py sheet` then `intake.py check`. Report every warning to the user.
2. **Research.** `research_prompt.py` with the real run date; the same prompt is run unchanged in ChatGPT, Gemini and Claude; save as `research/research-brief-{chatgpt,gemini,claude}.md`; `gate.py briefs` must pass.
3. **Reconcile and plan.** Reconciliation before any plan. Individual plans per video, coverage matrix, source register, open decisions. `plan_check.py` must report 0 errors.
4. **Gate 1** (see section 4). Nothing is built before it.
5. **Pilot.** One segment chosen with `gate.py pilot`, built, checked, reviewed by a person, accepted with `gate.py pilot-approve`. No other segment is built before that.
6. **Remaining segments.** One worker per segment, each given only its pack from `worker_context.py --write`.
7. **Checks and QC tracker**, then **Gate 2**, then **export**, then **release**.

**Resume, do not repeat.** Before doing anything on a unit, read what exists (`gate.py status`, the plan folder, any segment folders). Never regenerate research, reconciliation or plans that exist unless the user asks for a revision. Never run a step whose output already exists without saying so first.

**Mandatory for every FDE task (research, plans, narration, build, QC, gates):** before doing anything else read `.claude/skills/module-animator/profiles/fde/overrides.md` (scoped overrides that decide contradictions between instructions), the unit's `active-inputs.yaml` (the only list of files a task may read; deny by default, checked by `.claude/skills/module-animator/scripts/fde_inputs.py`) and `.claude/skills/module-animator/references/script-design-principles.md` (the single script design guide). Files not listed as active in the manifest, historical segments, generated pages, worker packs and archives are never authoring examples.

Before any work, read in this order: `.claude/skills/module-animator/SKILL.md`, `.claude/skills/module-animator/references/writing.md`, then every file printed by `python .claude/skills/module-animator/scripts/profile.py fde --context`.

## 4. Approval gates (enforced by `.claude/skills/module-animator/scripts/gate.py`)

| Gate | Who approves | What it unlocks |
|---|---|---|
| Research complete | `gate.py briefs` (all three briefs, or a person-signed `research/brief-exception.md`) | reconciliation and planning |
| **Gate 1: academic** | the academic owners (for Week 1: Nishchay and Vishnu) approve academic content and detailed plans | choosing and building the pilot |
| **Pilot approval** | a person who reviewed the pilot video | building the other segments |
| **Gate 2: production QC** | academic owner approves the review package; every pre-export tracker row is Pass or Not applicable | MP4 and SRT export |
| **Release** | a person, after the MP4, audio/animation sync and SRT rows are judged | hand-over to the Content team |

Hard rules:

- **Never record an approval on anyone's behalf.** Run `gate.py record`, `pilot` or `pilot-approve` or `release` only when the user explicitly instructs it in the conversation and names the approver. Never write `brief-exception.md` yourself.
- **Week 1 status (21 December 2026): Gate 1 is pending** with Nishchay and Vishnu. No pilot is chosen. Do not build any segment until Gate 1 is recorded on the user's instruction.
- Automated checks never write Pass in the QC tracker; at most "Auto-checked, human review pending". AO Comments stay blank.
- `--ignore-gates` is for dry runs only; its output is never handed over and must be deleted or kept out of git.

## 5. Visual design

Full rules: `.claude/skills/module-animator/references/scene-design.md`, `animation-patterns.md`, `visual-qa.md`, and `profiles/fde/qc-guidelines.md` section 4 (Visual).

- Canvas 1920 x 1080; content area x 84 to 1836, y 190 to 1020. Title block (Montserrat bold 60 px navy, grey tagline) is drawn by the player and never animated.
- FDE template: blue and white, **logo-free** background `bg-fde.png`, copyright line kept.
- Colours only from `GL.C` (navy `#0E39A9`, blue `#1974D2`, tints, ink, grey). Red, green and yellow only for stop, success and warning.
- Flat, rounded, soft shadow, calm pace. Montserrat embedded.
- Scene frame: scene 1 `cover`, scene 2 `agenda`, last `summary`; the final segment ends `summary`, `three_column` module close, `landing`. At most 9 content scenes.
- Every visual has an educational job the narration explains. Structured right-hand visuals with a clear reading order; comparisons have labelled axes or sides; figures say what they measure, over what, and from where; decision visuals show their criteria; iterative ideas are drawn as loops; multi-stage ideas show each stage before the whole; arrows point the way work or information moves.
- Alignment of icons, text boxes and lines is checked frame by frame (stray lines and misaligned icons were past defects).

## 6. Narration rules and previous QC requirements

Full rules: `.claude/skills/module-animator/references/writing.md`, `profiles/fde/writing.md`, `profiles/fde/qc-guidelines.md`, and the history in `FDE/program-documents/stakeholder-feedback.md`. The recurring stakeholder and Content team findings on the pre-work videos, which must not recur:

- **No internal or planning language** in narration or on screen: no other videos, webinars, orientation, reviewers, curriculum, case selection, case-to-week mapping, "shorter on purpose", "the research shows". (`fde_internal` rule pack fails the build.)
- **Every statistic, count, study and incident has a named, dated source** in the plan and `source-register.md`, said with its population, date and what it measures. No source, no claim. No invented practitioner or interview counts. Respect the recency windows (product facts 6 months, adoption evidence 12 months).
- **No overstated causation:** "associated with" or "reported" unless a source shows cause. Typical characteristics are "typical", never "must".
- **One storyline per video**, scenes joined by stated reasons; the running example (the unit's MLS case) continues to the end; no repetition within or across videos; a technique gets its purpose and origin (Five Whys: a habit, five is not fixed).
- **Role:** never define the FDE through one company; samples are labelled samples; illustrative cases are never presented as real client engagements; program lists are labelled the program's own.
- **Style:** "we" voice, numbers spelled out, no dashes, no "not X but Y" contrasts, "FDE" only after "Forward Deployed Engineer" in full, "the client" consistently, GCS = Goal, Context, Success. Testing and evaluation are complementary.
- **No market material:** no salaries, job counts, hiring growth or market size (stakeholder decision, 14 December 2026).
- **Length follows the topic:** advise above 10 minutes, hard stop at 12; propose a split rather than cut or pad.

## 7. Mandatory narration-to-animation synchronization checks

Run for every segment after every build, before showing it to anyone. A segment with any failing item is not ready for review.

1. `cues` joined equal the narration exactly (the builder refuses otherwise); every subtitle line has a visual beat, one line, 70 characters or fewer.
2. Every animated element is driven by `h.seg(lineIndex, ...)` or `h.cue(i)` anchored to the subtitle line that speaks about it, so motion appears **when** the narration names it, never before and never long after. No `Date.now`, `requestAnimationFrame`, CSS animation or `setTimeout`; every animated element is set on every `update` call.
3. Old text fades fully out before new text fades in. Final picture holds 1.5 s after the last line.
4. `python .claude/skills/module-animator/scripts/check_animate.py <segment> --review`: fix every ERROR, fix or justify every WARN; read the flow sheet pair by pair (up to five rounds).
5. `python .claude/skills/module-animator/scripts/verify.py check <seg>/Segment{M}_video.html <seg>/scenes/script.json`, then `verify.py sheets <seg>/Segment{M}_video.html <seg>/scenes/script.json <seg>/_build/sheets`, and **Read every contact sheet**: each picture matches what its lines say, no overlap, nothing out of bounds, no stray elements.
6. Build **with voice** (not `--no-voice`) before review; listen to the first scene for pronunciation and add fixes to the spec's `pronounce` map.
7. Scene by scene, write in the review notes the subtitle line that triggers each visual change, and confirm it matches the plan's section 8 visual plan.
8. After export: watch the MP4 end to end and check audio and animation stay in sync throughout; check SRT timestamps against the audio. These are the "(after export)" tracker rows, judged by a person.

## 8. File naming conventions

| Item | Name |
|---|---|
| Unit folder | `FDE/week{N}/` (lower case, no padding), `FDE/prework/` |
| Research briefs | `research/research-brief-chatgpt.md`, `-gemini.md`, `-claude.md`; prompt `research/deep-research-prompt.md` |
| Plans | `animated-video/plan/segment-plan.md`, `reconciliation.md`, `coverage-matrix.md`, `source-register.md`, `open-decisions.md`, `gate-log.md`, `individual-plans/segment{M}-plan.md`, `worker-packs/segment{M}-pack.md`, `review-sheet.md` |
| Segment | `animated-video/segment{M}/segment{M}.yaml`, `scenes/scenes.js`, generated `scenes/script.json`, `scenes/voice.json` |
| Outputs | `Segment{M}_video.html`, `Segment{M}_video_script.md`, `Segment{M}_video_provenance.md`, `Segment{M}_video.mp4`, `Segment{M}_video.srt` (capital S) |
| QC tracker | `animated-video/qc-tracker.xlsx` |

Never create two files whose names differ only in case (Windows ignores case). Keep paths short.

## 9. Voice-over generation and export

- Voice is built by `build_scenes.py` through Microsoft Edge TTS (`edge-tts`, free, needs internet): profile voice `en-US-AndrewMultilingualNeural` at `-10%`, one voice for the whole unit. One call per scene, cached in `_build/scenes/voice-edge/`; unchanged scenes are not re-voiced. Audio levelled to -16 LUFS and embedded in the HTML.
- Confirm pronunciations (open decision W1-20) before the first voiced build; put them in each spec's `pronounce` map, never in the subtitle.
- Re-read fast-changing facts (W1-19: model limits, reasoning parameters, Foundry status) on the recording date.
- Iterate offline with `--no-voice`; review only voiced builds.
- Export **only after Gate 2**: `python .claude/skills/module-animator/pipelines/generate_scene_video.py FDE/week{N}/animated-video/segment{M}` (1080p60 MP4 plus SRT, about 4 s per second of video). Subtitles are never burned in. A silent recording for the Content team comes from the page export with voice off. Do not use the paid `--engine openai` voice unless the user asks.
- Wording changes always go into the yaml (narration and cue together), then rebuild; never edit the page.

## 10. Git, version control and changelog

- All work happens in this repository on its existing history. Check `git status` at the start of a session.
- **Never commit, push, tag or publish without the user's explicit confirmation in the current conversation.** Propose the file list and message first.
- Never commit: `__pycache__`, `_build/`, `.claude/settings.local.json`, credentials or `.env` files, Office lock files (`~$*`), `--ignore-gates` output. MP4 files are ignored by default; adding a released MP4 needs the user's decision (Git LFS or external storage).
- Every change that alters the pipeline, a profile, a plan, narration, or a gate gets an entry in `FDE/CHANGELOG.md` under a dated phase heading: Added, Changed, Not changed (and Fixed when relevant), stating what and why. Update `FDE/README.md` status and `FDE/validation-report.md` with actual results when a phase completes.
- Text files use Windows line endings (`core.autocrlf=true` handles this).
- After changing `.claude/skills/module-animator/scripts/` or `player/`, run `test_fde_profile.py` and `test_profile_checks.py` before proposing a commit.
- Shared pipeline changes must keep other profiles (AINP) working; `_archive-scene-animator/` is never edited.

## 11. Environment

Windows, PowerShell or Git Bash, Python 3.12. Check with `python .claude/skills/module-animator/scripts/check_env.py` (needs PyYAML, openpyxl, edge-tts, Pillow, Playwright plus Chromium, ffmpeg). Troubleshooting: `FDE/WINDOWS-CLAUDE-CODE.md` section 14.
