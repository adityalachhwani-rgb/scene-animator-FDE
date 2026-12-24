# FDE: AI Forward Deployed Engineer Program

The program's documents and the weekly unit folders for its animated learning videos. The pipeline is the shared `module-animator`; the program's settings are the profile `.claude/skills/module-animator/profiles/fde/`. Nothing in this folder generates a video by itself.

## Status

Phase 4, Week 1 Draft 1 (21 December 2026): all seven videos are built as voiced internal review drafts (`--ignore-gates`, uncommitted), with seven presenter intro scripts and seven outro scripts awaiting one consolidated script approval. The review package is `week1/draft-1-review/index.html`. Gate 1 (Nishchay and Vishnu), pilot acceptance, Gate 2 and release are all pending; no approval is recorded, no MP4 or SRT is exported, and W1-23 stays open.

Earlier: Phase 3, Week 1 research reconciliation and video planning, is complete and ready for academic review (18 December 2026). The package holds the consolidated research brief, the reconciliation, the source register, seven video plans, the draft narration review, the coverage matrix and the QC tracker. Gate 1 has not been recorded: the academic owner reviews `week1/week1-consolidated-narration-review.md` and `week1/animated-video/plan/open-decisions.md`, and a person records the decision with `gate.py record`. No slide, animation, voice or video has been produced, and Week 2 has not been started.

## Where to put the three research briefs

Save each tool's output under exactly these names in `FDE/week1/research/`:

```
FDE/week1/research/research-brief-chatgpt.md
FDE/week1/research/research-brief-gemini.md
FDE/week1/research/research-brief-claude.md
```

Then check them with `python .claude/skills/module-animator/scripts/gate.py briefs --profile fde --unit FDE/week1`. Reconciliation and Gate 1 are refused until all three are present. Run the prompt unchanged, and in the same form, in all three tools. If you run it on a day other than 18 December 2026, regenerate it first with that date (command in `WINDOWS-CLAUDE-CODE.md`, section 6).

## Folder map

```
FDE/
  README.md                       this file
  CHANGELOG.md                    what changed in this repository and why
  validation-report.md            what was tested, how, and what was not
  WINDOWS-CLAUDE-CODE.md          PowerShell and Claude Code steps, troubleshooting
  program-documents/
    FDE_Program_Structure.xlsx    the master sheet, unmodified
    prework-reference-presentations/  the eight final pre-work presentations
    prework-coverage.md           what the pre-work already teaches
    stakeholder-feedback.md       historical QC feedback and the safeguards it produced
    production-guidelines.md      how a unit is produced, the two gates, outputs
    master-sheet-validation.md    column mapping and the check over all fourteen units
    open-decisions.md             academic decisions and discrepancies, with deciders
  week1/
    module-inputs.md              Week 1, generated from the sheet, plus a short scope note
    academic-scope.md             the four areas, delivery split, insurer case, terminology, proposed sheet refinements
    curriculum-traceability.md    every outcome, subtopic and hands-on item traced to treatment and research question
    research/
      research-questions.md       the questions every research tool answers (edit here, then regenerate the prompt)
      deep-research-prompt.md     the one prompt to run in ChatGPT, Gemini and Claude
                                  (the three briefs are saved here)
    animated-video/plan/individual-plans/   one plan per video goes here
```

Each later week gets the same shape, made by running intake for that unit. Empty folders hold no placeholder content.

## The program profile

`.claude/skills/module-animator/profiles/fde/`: `profile.yaml`, `writing.md`, `program-context.md`, `qc-guidelines.md`, `qc-parameters.yaml`, `qc-tracker-template.xlsx` and `research-prompt.md`. The profile refuses to load if any of them is missing, and `python .claude/skills/module-animator/scripts/profile.py fde --context` prints the order in which a run and its workers read them.

## How a week runs

1. `intake.py sheet` writes `module-inputs.md` from the master sheet, keeping every outcome, topic and subtopic. `intake.py check` prints warnings, among them any learning outcome that only the deferred sections carry.
2. `research_prompt.py` fills the one reusable research prompt with the week's content and the date. Run it unchanged in ChatGPT, Claude and Gemini; save the three briefs in `research/`.
3. The skill reconciles the briefs and writes the plan folder: `reconciliation.md`, `coverage-matrix.md`, `segment-plan.md`, `source-register.md`, `open-decisions.md` and one plan per video. `plan_check.py` checks the structure.
4. Gate 1: a person approves the academic content and the detailed plans; `gate.py` records it, and refuses without all three briefs (or a signed exception) and a passing plan check. One pilot video is built, reviewed and approved by a person before any other video is built.
5. Workers build the remaining videos, each from its own pack made by `worker_context.py`.
6. `check_animate.py`, `verify.py` and the QC tracker (`qc_tracker.py`) support the review. Automated results never mark an item Pass.
7. Gate 2: a person approves the final QC package, with every pre-export tracker row Pass or Not applicable. Only then are the narrated MP4 and SRT exported. The MP4, audio and animation sync and the timestamped transcript are then checked, and `gate.py release` records production sign-off.

## Duration

There is no fixed length. A conceptual video may run to about ten minutes when the topic needs it; the check warns above ten and stops above twelve, and a plan proposes a split when a topic cannot be taught coherently. Videos are never padded.

## Platform

Concepts stay provider-neutral wherever that is practical. Practicals use Azure, and Microsoft Foundry and other Azure items are taught where a unit's learning outcomes or topics name them. Conceptual, platform, hands-on, MLS and learner-build content are planned and narrated separately.

## Branding

Blue and white template, Great Learning logo removed through the profile's `bg-fde.png`, copyright line kept. Other programs keep `bg.png`.

## Known limitations

Listed in `validation-report.md` and `program-documents/open-decisions.md`. The largest: voice and MP4 were not produced or tested here (the speech service was not reachable), and the PowerShell steps were not run.
