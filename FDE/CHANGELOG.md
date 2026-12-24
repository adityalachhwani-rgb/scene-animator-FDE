# Changelog

## Phase 10: pipeline moved to .claude/skills/, content-page skill added (24 December 2026)

Follows scene-animator PR 5 exactly: the pipeline lives at `.claude/skills/module-animator/` and the reading-page builder is its own skill at `.claude/skills/content-page/`. NOT RUN: no Python on the machine where this was done; run `test_fde_profile.py`, `test_profile_checks.py`, `test_academic_gate.py`, `test_fde_reset.py` and `test_draft_path.py` before accepting.

### Added

- `.claude/skills/content-page/`: `SKILL.md` and `scripts/build_content_page.py`, `build_reading_page.py`, identical to PR 5 (`/content-page <segment folder>`).
- `.claude/settings.json`: PR 5's shared permissions.

### Changed

- `module-animator/` moved to `.claude/skills/module-animator/` (git rename, content unchanged apart from path strings). The `profiles/fde/` folder is byte for byte the same (same git tree hash before and after).
- `.gitignore` no longer ignores `.claude/skills/`; no junction is needed, so section 3 of `FDE/WINDOWS-CLAUDE-CODE.md`, the structure and commit rules in `CLAUDE.md`, `README.md`, `FDE/README.md`, `FDE/week1/active-inputs.yaml` and the living program documents now use the new path.
- `fde_inputs.repo_root()` finds the repository root through `.claude/skills/module-animator/` (a fixture with `module-animator/` or `.repo-root` still works); the root-relative paths in `test_academic_gate.py`, `test_fde_reset.py` and `test_draft_path.py` follow the move.

### Not changed

- `profiles/fde/` contents, including its own mentions of `module-animator/` in `overrides.md` and `qc-guidelines.md`, which are now out of date by that path.
- History: older changelog phases, worker briefs, `draft-1-review/`, `GENERALIZATION-PLAN.md`, `validation-report.md`, and the generated first-draft pages keep the old path.

## Phase 9: edits from scene-animator PR 5 added to module-animator (24 December 2026)

PR 5 moves the pipeline to `.claude/skills/module-animator/` and adds root files. That layout is not used here (CLAUDE.md fixes the pipeline at `module-animator/`, and `.claude/skills/` is a local, git-ignored junction), so only its content edits were applied, at the existing paths. NOT RUN: no Python on the machine where this was done; run `test_fde_profile.py` and `test_profile_checks.py`.

### Added

- `SKILL.md`: a "Context (load only this)" section (one unit at a time; never read other modules or profiles), with a profile exception so FDE still reads `profile.py fde --context`, `extra_reads` and the unit's `active-inputs.yaml`.
- `build_content_page.py`: the reading page and PDF go into `<segment>/content/` for a split segment (`content_page/` otherwise); `SKILL.md` notes that `/content-page` writes them.

### Not changed

- `profiles/fde/` and everything under `FDE/`; the FDE workflow in `SKILL.md`, which stays as it was where PR 5 and FDE disagree.
- Not brought in: the move to `.claude/skills/`, `.claude/settings.json`, `.gitignore`, `CLAUDE.md`, `PIPELINE.md` and `PIPELINE.pdf`, `README.md`, the `module1/` material, the separate `content-page` skill file, and the deleted `profiles/ainp_sample` (already removed here).

## Phase 8: module-animator brought in from scene-animator PR 2 (24 December 2026)

Merged by hand, not by git, because both sides changed the same shared scripts. NOT RUN: no Python is installed on the machine where the merge was made, so `test_fde_profile.py`, `test_profile_checks.py` and `check_env.py` have not been run on it. Run them before accepting.

### Added

- From the PR: `references/narration.md`, `references/scene-kinds.md`, `assets/module-plan-template.md`, `assets/transcript-brief-template.md`, `assets/backgrounds/blank.png`, `scripts/layout.py` (split `source/`, `scenes/`, `content/` segment folders; a segment without `source/` keeps its old layout), `monologue.py`, `build_content_page.py`, `build_reading_page.py`, profiles `maia` and `excel_for_beginners`, the `evergreen` rule pack, scene kinds (`list`, `definition`, `comparison`, `process`, `number`, `excerpt`, `close`; the old slide layouts stay accepted), `check_animate.py --transcript` and `--approve`, and the PR's updates to the `_template` profile and the shared guides.
- Profile key `intro_outro_in_video` (default false): only a profile that sets it true (maia) has `build_scenes.py` fold `intro_outro/` into the segment video and `check_animate.py` require those files.

### Changed

- Merged with FDE kept: `gate.py` enforcement in `build_scenes.py` and `generate_scene_video.py` (now through `layout.root`), `narration_schema` handling, the `fde_internal` rule pack, `FILE_KEYS` in `profile.py`, the unit-alias text in `intake.py`, the FDE frame rule and "Key Takeaways" outro title, the `--draft` flag, individual plans and the FDE workflow in `SKILL.md`.

### Not changed

- `profiles/fde/` and everything under `FDE/`.
- Kept although the PR removes them: `references/writing.md`, `script-design-principles.md`, `narrative-arc.md`, `slide-elements.md`, `subtitle-writing.md` (CLAUDE.md and the FDE profile read them).
- Kept FDE's 0.8 s and 1.5 s scene padding, the player's sound on/off button, and a missing `voice.json` as a warning (the PR changes these; CLAUDE.md section 7 and the silent export need them).
- Not brought in: the PR's `.pyc` files, `Segment2_Slides.pptx`, and its edits to `profiles/ainp_sample` (deleted here).
- New in the shared checks for every profile, so FDE narration may now report more: `scan_craft` and `segment_craft` in `check_animate.py`, and the dropped second-person and minimum-length warnings.

## Phase 7: Week 1 academic package corrected, Revision 03.1, and the fde-v2 Gate 1 preflight (23 December 2026)

PROPOSED, reviewed by nobody. No gate is recorded, no gate log or tracker exists or was edited, no narration, presenter script, takeaways script, storyboard, animation, speech or export was produced, and `production_inputs` is still empty. Revision 02, Revision 03 and the three research briefs are unchanged.

### Added

- `FDE/week1/academic-revision-03-1/`: the corrected candidate package. Documents 00 to 16 (new: 12 opening intentions on one page, 13 the proposed precision and recall counting rule, 14 P1 sheet language with a fallback, 15 complete claim records, 16 change log), `04b-Supplementary-Evidence.md` (Microsoft pages and four papers read by a delegated reader, passages recorded verbatim, human confirmation pending), seven matched plans, a ten tab workbook, `decisions.yaml` (every decision open) and `review-set.yaml` (the exact files an approval would bind to).
- `scripts/academic_package.py`: read-only preflight of a selected academic package (complete review set, manifest status and pins, one register, evidence documents bound, required decisions decided, plans reflecting decisions, exact file list, digest, expected videos derived from the scope).
- `gate.py preflight`; `gate.py status` names the academic revision bound at Gate 1 separately from the selected narration revision.
- `scripts/test_academic_gate.py`: disposable synthetic fixtures (valid path, missing plan, unresolved P1, changed claim, wrong revision, historical plan beside an invalid revision, CRLF and LF, real text edits, a file added after approval, a comments workbook alone).
- `evidence.py`: a permitted claim text is required and must be complete (clipped, ellipsis or unfinished text is rejected as `CLAIM_TEXT_CLIPPED`); lesson text and amendment text are no longer cut to 80 or 90 characters; `worker_context.py` prints the permitted claim and what is excluded beside each located passage.

### Changed

- `gate.py`: for fde-v2, Gate 1 binds to the whole package review set through the preflight and no longer calls `plan_check.py` (v1 profiles unchanged); Gate 1.5 refuses narration whose `academic_basis` is not the package bound at Gate 1; Gate 2 refuses an `expected_videos` that differs from the scope bound at Gate 1; the empty-name refusal is kept for every workflow.
- `overrides.md`: the stale note that CLAUDE.md was not edited is corrected; working decisions for the first scene and the bridge into Key Takeaways recorded as proposals.

### Second pass (23 December 2026): Gate 1 corrections inside the same candidate

- Changed (plans, evidence and decisions, `academic-revision-03-1`): scene corrections for Videos 1 to 7, V2-C3 direction corrected against the primary page, V7-C3 narrowed, V6-C6 reclassified as a course definition, 04b compared with the live primary text (SUP-02, 08, 12 and 20 corrected, SUP-24 and 25 added), visible dates kept apart from front matter dates, W1-13 and W1-23 added so all 24 decision ids appear in every view, a single decision table with owners and cross references, and counts moved from 62 uses over 43 claims to 59 uses over 42 (main words unchanged at 9,015). Details in `16-Change-Log.md`.
- Changed (profile): `overrides.md` carries the proposed override O9 (G1-16), not yet approved.
- Not changed: no script, player or gate file; the five offline suites listed in `11-Validation-Report.md` were run once and passed. A pre-edit copy of the candidate was kept outside the repository.

### Not changed

The master sheet, Revision 02, Revision 03, historical segments, the active-input `production_inputs` list, the real gate log (none), the QC tracker, `_archive-scene-animator/`.

## Phase 6: Week 1 academic redesign and Gate 1 review package (23 December 2026)

PROPOSED, reviewed by nobody. No gate is recorded, no gate log or tracker exists, no narration, storyboard, voice or video was produced.

### Added

- `FDE/week1/academic-revision-03/`: twelve review documents (00 to 11), seven individual plans with `refs` blocks, and `FDE-Week1-Gate1-Review.xlsx` (ten tabs with blank comment and decision columns). Candidate manifest entries, planning and audit stages only.
- `evidence.py`: plan-named source register and proposed amendments (P-ids). An amendment is OPEN (`PROPOSED_AMENDMENT`), never a topic mapping, and must be carried by a listed open decision.
- `CLAUDE.md`: pointer to overrides, the active-input manifest and the script design principles.
- `overrides.md`: working decisions for runtime, pace and word floors, marked as not approvals.
- Regression tests in `test_fde_reset.py` for the scoped person check and the amendment resolver.
- Backup checksum record `SHA256SUMS-corrected.txt` (original kept); six protected files verified.

### Changed

- `gate.py`: the person-name rules (no AI approver, instruction required) apply to `fde-v2` only; other workflows keep the old behaviour and still refuse an empty name.

### Not changed

Revision 02, the master sheet, historical segments, `production_inputs` (still empty), `_archive-scene-animator/`.

## Phase 5: Week 1 pipeline reset, protective checks only (22 December 2026)

PROPOSED, reviewed by nobody. No approval is recorded, no gate log or tracker was created or edited, and no course content was written. The `fde-v2` workflow and the `fde-narration-1` schema are opt-in proposals; the open academic decisions are listed in `module-animator/profiles/fde/overrides.md`.

### Added

- **Active-input manifest.** `FDE/week1/active-inputs.yaml` and `scripts/fde_inputs.py`: deny by default, repository-relative, stages planning, prompt, worker, build and audit. Rejects missing, conflicting, escaped, linked, archived, excluded, stale (digest) and unapproved inputs. `production_inputs` is empty, so every real build is blocked.
- **Evidence resolver.** `scripts/evidence.py`: explicit `refs` block (topics, outcomes, open decisions, claims); a factual claim needs a registered source, an evidence document the manifest allows and an anchor found in exactly one paragraph. Existence is checked, never truth.
- **Narration schema.** `profiles/fde/narration-schema-v1.yaml`, `scripts/fde_narration.py`, `scripts/check_humanized.py`: cue limits, duration floor, planned time kept apart from measured time, runtime flags.
- **Captions.** `scripts/captions.py`: caption frames of at most 70 characters derived from cues, with parent cue IDs, shared by the preview and the SRT exporter.
- **Scoped overrides.** `profiles/fde/overrides.md` records eleven conflicts (O1 to O11); O4 and O8 stay open.
- **Blank storyboard schema.** `profiles/fde/storyboard-schema-v1.yaml`, fields only.
- **Tests.** `scripts/test_fde_reset.py`, synthetic fixtures only.

### Changed

- `gate.py`: new `fde-v2` workflow (Gates 1, 1.5, storyboard, pilot, pilot acceptance, 2, release); approvals bound to an input digest and a named person's instruction; stale after an edit or a later revise; nested outros judged as their owning segment; a missing or unreadable profile in an FDE path blocks; `--ignore-gates` honoured in an FDE tree only in a synthetic fixture under the system temp folder; release needs measured caption timing. v1 behaviour is unchanged. `--by` now rejects non-person names for every profile.
- `worker_context.py`: FDE units use the manifest and the evidence resolver and never write a pack with an unresolved reference. Other profiles keep the old parser.
- `qc_tracker.py`: `complete` checks every expected video for duplicate, blank, missing, unexpected and unjustified Not applicable rows.
- `build_scenes.py`, `edge_voice.py`, `generate_scene_video.py`, `check_script.py`, `check_animate.py`: schema mode (opt-in per spec) keeps cue IDs, moves and anchors, never splits a cue, and uses the same frame timings for the page and the SRT.
- `player.js`: review-only pages disable export buttons; schema captions follow frames. Browser controls are an accident guard only, since a saved page can be edited; `gate.py` is the real block.
- `pipelines/generate_video.py`: refuses FDE folders (it had no gate check). `intro_outro.py`: FDE outro title defaults to "Key Takeaways".
- `test_fde_profile.py`: the legacy worker-pack checks now assert that an FDE unit with no manifest gets no pack; the v1 gate checks run on a v1 copy of the profile.

### Not changed

- The master sheet, the real QC tracker, `_archive-scene-animator/`, any historical plan, segment, voice or export file, and the Revision 02 narration (hashes verified).
- No branch, remote, staging or commit.

## Phase 4: Week 1 Draft 1, all seven videos (21 December 2026)

These are internal review drafts, authorised by the user's Phase 4 instruction and built with `--ignore-gates` on branch `fde/week1-pilot`. Gate 1, pilot acceptance, Gate 2 and release are all pending. No approval is recorded, and W1-23 stays open.

### Added

- **Videos 2 to 7.** In `week1/animated-video/segment{2..7}/`: yaml, `scenes.js`, voiced HTML, transcript, provenance, sync matrix, source attribution and QC notes. Runtimes:
  - Video 2: 9:15.0
  - Video 3: 9:08.6
  - Video 4: 9:11.3
  - Video 5: 8:42.0
  - Video 6: 8:27.9
  - Video 7: 9:50.2
- **Intros and outros.** `intro_outro/Segment{N}_intro.txt` (seven presenter intros) and `intro_outro/outro_slide/outro.yaml` plus `Segment{N}_outro_script.txt` (seven outro scripts). All are drafts awaiting script approval, and no outro is built.
- **Worker packs.** `week1/animated-video/plan/worker-packs/segment{2..7}-pack.md`.
- **Review package.** `week1/draft-1-review/`:
  - `index.html`;
  - A, narration review;
  - B, intro and outro review;
  - C, Content team handover;
  - D, QC tracker: 588 rows, existing parameters plus 12 Draft 1 rows, statuses Pass, Fail, Partial, Pending, Blocked or Automated Pass, no Pass, AO Comments blank;
  - E, generation report;
  - `progress.md` and `worker-brief.md`.
- **Pipeline.** `module-animator/scripts/sync_matrix.py`: word-anchor drift, subtitle and media duration, truncation and trailing silence.

### Changed

- **Video 1** (from the pilot):
  - the summary scene was removed;
  - the opening is 64.6 s;
  - the token budget shows the plan (input, reserve, remaining) and usage set against capacity, on a 128,000 window (the smallest published; the pilot's 100,000 sat below the published range);
  - an illustrative missed clause was added in scene 6, and scene 7 was trimmed;
  - glyph, negative-width and subtitle-band defects were fixed;
  - runtime 7:51.7.
- **Video 2.** The window example was aligned with Video 1 (128,000; 87,000 used, 41,000 spare).
- **`profiles/fde/profile.yaml`.** `intro_outro: true`.
- **`scripts/check_animate.py`.** With `intro_outro` on, the frame rule forbids summary and landing scenes, because the outro is the only recap. Other profiles are unchanged.
- **`scripts/verify.py`.** New `check --strict`: subtitle band, negative sizes and unsupported glyphs. The console output no longer fails on non-ASCII text.
- **`player/player.js`.** A title wider than the 1,480 px title block is drawn smaller to fit, down to 44 px, in both preview and export. Titles that fit keep 60 px. This fixes the truncated titles of Videos 3 and 5.

### Not changed

- The master sheet, the plans, `source-register.md`, both `open-decisions.md` files and `qc-tracker.xlsx`. Deviations from the plans are listed in report E.
- No gate or approval was recorded, and `gate-log.md` does not exist. No MP4 or SRT was exported, and nothing was committed.
- `_archive-scene-animator/` is untouched.

## Phase 4: Week 1 Video 1 internal pilot draft (21 December 2026)

This is an internal pilot draft, built with `--ignore-gates` on branch `fde/week1-pilot`. It is not Gate 1, not pilot approval and not production approval.

### Added

- `week1/animated-video/segment1/segment1.yaml`: Video 1, "Tokens, Windows and Long Documents". Ten scenes and 139 subtitle lines with beats. Sources carry dates and monitor flags. Pronunciation map: Chroma read as "Kroma".
- `week1/animated-video/segment1/scenes/scenes.js`: the animation.
  - Every element is anchored to the word in its subtitle line that names it, through a `SYNC` table: word position times the line's voiced length, not even spacing.
  - The table is exposed as `window.__SYNC__` for checking.
- Generated:
  - `Segment1_video.html` (voiced: Edge TTS, -16 LUFS, 8:55);
  - `Segment1_video_script.md`, `Segment1_video_provenance.md`;
  - `scenes/script.json`, `scenes/voice.json`.
- Review documents:
  - `Segment1_sync_matrix.md`: 174 anchors checked against Edge word timestamps; all within 0.6 s.
  - `Segment1_source_attribution.md`.
  - `Segment1_pilot_qc_checklist.md`.
  - `Segment1_pilot_review_notes.md`.
- Repository root:
  - `CLAUDE.md`: standing instructions.
  - `.gitignore`: ignores caches, `_build/`, the skill junction, local settings, credentials, Office lock files and MP4.
  
  Both were committed with the Phase 3 baseline (`3775307`, tag `fde-phase3-baseline`).

### Changed (narration, against the Phase 3 plan; listed for academic review)

- **Scene 1.** The closing sentence was removed because it repeated the cover questions and agenda.
- **Scene 5.** "as of November" became "as of December twenty twenty-six". The low end of the output cap became "about four thousand" (from "about sixteen thousand"), because S1, re-read on 21 December 2026, still lists older text models at 4,096.
- **Scene 8.** Four separate conditions are shown on screen, and the tagline avoids "must".
- **Scenes 3 and 6.** Two plan visuals that read as stray lines (the arrows across the staircase, the short dashed connector) were replaced by motion on the same words.

### Not changed

- **Pipeline:** the scripts, player, profile and layouts.
- **Planning documents:** the master sheet, the plans, `source-register.md` and both `open-decisions.md` files. The register's newer page dates (S1, S2, S5, S19) are listed in the review notes and not applied.
- **QC tracker:** `qc-tracker.xlsx` was not edited.
- **Gates:** no gate, pilot choice or approval was recorded. `gate-log.md` does not exist.
- **Out of scope:** no MP4 or SRT was exported, and Videos 2 to 7 were not started.
- **Decisions:** W1-11, W1-18, W1-19, W1-20 and W1-23 remain open.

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
