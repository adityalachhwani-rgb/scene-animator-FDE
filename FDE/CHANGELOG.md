# Changelog

## Phase 3: Week 1 research reconciliation, academic storytelling and video planning (18 December 2026 request)

### Added

- `week1/research/consolidated-research-brief.md` and `week1/research/reconciliation-matrix.md` (one row per research question A1 to D8).
- `week1/animated-video/plan/`: `reconciliation.md` (seven sections, all three briefs named), `source-register.md` (S1 to S32 plus a list of claims considered and not used), `segment-plan.md`, `coverage-matrix.md`, `open-decisions.md` (W1-11 to W1-26) and seven plans in `individual-plans/` (segment1-plan.md to segment7-plan.md).
- `week1/week1-consolidated-narration-review.md` (draft narration, visual plan, worked examples, takeaways, citations and durations for all seven videos), `week1/educational-storyline.md`, `week1/recommended-video-structure.md`, `week1/academic-qc-checklist.md`.
- `week1/animated-video/qc-tracker.xlsx` (72 parameters for each of seven videos; 105 planning-stage rows are "Auto-checked, human review pending"; no Pass; AO Comments blank).

### Changed

- `program-documents/open-decisions.md`: W1-11 to W1-26 added; W1-1 points to W1-11. No decision was resolved.
- `week1/curriculum-traceability.md`: video and scene mapping added.
- `README.md`: status updated.
- `validation-report.md`: Phase 3 section added with the actual results.

### Not changed

The pipeline scripts, profile, layouts, the master sheet, `module-inputs.md` and `academic-scope.md`. No slide, HTML animation, voice, MP4 or pilot was produced. Gate 1 was not recorded and no approval was written for anyone.

### Line endings

New and touched text files use Windows line endings, as in the supplied repository.

## Phase 2: Week 1 research preparation (18 December 2026 request)

Research preparation only. Nothing was researched, planned, narrated, animated or voiced.

### Added

| What | Why |
|---|---|
| `FDE/week1/academic-scope.md` | The four connected areas, what each video-eligible concept is, delivery split (video, demonstration, Foundry, Python, mentored session, deferred), the insurer case with what must not be invented, verified Microsoft terminology, and proposed sheet refinements P1 to P6 (not applied). |
| `FDE/week1/curriculum-traceability.md` | Traceability from every outcome, subtopic and hands-on item to treatment, delivery and research question; pre-work mapping; what belongs in later weeks. |
| `FDE/week1/research/research-questions.md` | The questions for the four areas, the connecting case, learner background, Foundry requirements, misconceptions, trade-offs and exclusions. |
| `FDE/week1/research/deep-research-prompt.md` | The one prompt for ChatGPT, Gemini and Claude, generated from the template. |
| Week 1 decisions W1-1 to W1-10 in `program-documents/open-decisions.md` | Open academic and production decisions, with deciders. |

### Changed

| File | Change | Why |
|---|---|---|
| `profiles/fde/research-prompt.md` | New field for the unit research brief; undated official documentation may support a product fact when its currency is confirmed and recorded; statistics need original sources; teaching frameworks are labelled; no invented studies; every research question answered or listed as unanswered. | The Phase 2 evidence standards. |
| `scripts/research_prompt.py` | Requires the unit's `research-questions.md`; the AINP-leftover guard no longer rejects "Azure OpenAI", which now appears in Microsoft documentation. | One prompt, same questions for every tool. |
| `scripts/gate.py` (rewritten) | Three required briefs or a signed exception; Gate 1 needs a passing plan check; a pilot must be chosen, built and approved by a person before any other video is built; Gate 2 needs the pilot approved and the pre-export QC rows complete; new `release` step for production sign-off after the MP4, sync and transcript are checked. | Strengthened approval gates. |
| `scripts/plan_check.py` | Required briefs present; reconciliation names each; warns when a plan predates reconciliation. | Reconciliation precedes planning. |
| `scripts/qc_tracker.py`, `profiles/fde/qc-parameters.yaml`, template | 72 parameters (two added: audio and animation sync in the exported MP4, and the timestamped transcript); post-export rows are marked "(after export)". | MP4, sync and transcript QC remain part of production QC without contradicting "no MP4 before Gate 2". |
| `profiles/fde/profile.yaml`, `scripts/profile.py` | `research.required_briefs`, `research.brief_exception`, `gates.tracker`. | Configuration for the above. |
| `SKILL.md`, production guidelines, Windows guide, README | The new sequence and commands. | |
| `FDE/week1/module-inputs.md` | A short scope note (the sheet content is unchanged). | |
| `program-documents/prework-coverage.md` | Separates what the delivered decks confirm from what the sheet lists without delivered material. | Do not assume pre-work content that cannot be verified. |

### Not changed

The master sheet, the archive, the AINP profile, the player, the voice engine, the visual profile and every earlier QC safeguard.

## Prompt 1: FDE pipeline customization (18 December 2026 request)

Built on the updated Scene Animator repository supplied as `scene-animator.zip`. The archived pipeline (`_archive-scene-animator`) is byte-for-byte unchanged, and so are `bg.png`, the player, the voice code, the AINP profile and every other shared reference.

### Added

| What | Why |
|---|---|
| `module-animator/profiles/fde/` (`profile.yaml`, `writing.md`, `program-context.md`, `qc-guidelines.md`, `qc-parameters.yaml`, `qc-tracker-template.xlsx`, `research-prompt.md`) | The FDE program's settings, narration rules, context, QC criteria and research prompt. |
| `assets/backgrounds/bg-fde.png` | The logo-free template; only the logo region of `bg.png` changed. |
| `scripts/research_prompt.py` | Fills the research prompt, requires the date, computes the recency windows, refuses leftovers. |
| `scripts/plan_check.py`, `scripts/worker_context.py`, `assets/individual-segment-plan-template.md` | Individual plans per video, their structure check, and the minimal pack each worker reads. |
| `scripts/gate.py` | Records and enforces gate 1 and gate 2. |
| `scripts/qc_tracker.py` | Builds and checks the QC tracker with the eight required columns. |
| `scripts/check_env.py` | Reports missing dependencies with a fix for each. |
| `scripts/test_fde_profile.py` | Offline tests for all of the above. |
| `FDE/` | Program documents, Week 1 inputs, README, Windows guide, validation report. |

### Changed (shared code, each change optional for other programs)

| File | Change | Effect on other profiles |
|---|---|---|
| `scripts/profile.py` | New settings (`program_context`, `qc_*`, `plans`, `gates`, `background`, `extra_reads`, `require_files`, `research`); resolves the files a profile names; `--context` prints the reading order. | Defaults keep old behaviour. |
| `scripts/intake.py` | Rewritten: keeps numbered topics with their bullets and wrapped lines, fills down course cells, selects units by alias (pre-work), copies Tools verbatim when asked, warns on outcomes carried only by deferred sections, adds `validate-sheet`. | The old output keys are kept; AINP intake tests pass. |
| `scripts/build_scenes.py` | Scene background comes from the profile; refuses to build without gate 1 when the profile enforces gates; `--ignore-gates`. | AINP uses `bg.png` and is not gated. |
| `pipelines/generate_scene_video.py` | Refuses export without gate 2 when enforced; `--ignore-gates`. | Not enforced for AINP. |
| `scripts/check_animate.py` | Advisory above `segment_minutes_advise`; a one-slide outro is exempt from the segment frame. | Only applies where set or where an outro is checked. |
| `scripts/narrationrules.py` | New `fde_internal` rule pack (internal planning language). | Off unless a profile lists it. |
| `scripts/intro_outro.py`, `assets/outro-example.yaml` | `outro.yaml` carries `profile`, so the generated spec is valid. | The example names `ainp_sample`. |
| `SKILL.md`, `references/segment-planning.md`, `assets/worker-brief-template.md` | Load the profile's guides, individual plans, gates, tracker, resuming. | Consolidated plans still work. |
| `scripts/test_profile_checks.py`, `assets/example-segment.yaml`, `assets/segment-spec.md` | Used the profile name `ainp`, which does not exist (the folder is `ainp_sample`). | Fixes a failing test and a broken example. |

### Fixed

- The profile's writing file, research prompt and seed material were declared but never read; they are now resolved, required where listed, and printed in the reading order.
- Intake dropped subtopics, merged tool groups and could not reach the pre-work row.
- The research prompt's date was hardcoded in the AINP file; the FDE template takes it as a required input.

### Not changed

The player, voice engine and cache, the layouts, the AINP profile and research prompt, and the archive.

### Line endings

The supplied repository uses Windows line endings; files touched here keep them.
