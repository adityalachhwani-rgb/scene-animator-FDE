# E. Draft generation report: Week 1, Draft 1

**Date:** 21 December 2026. **Branch:** `fde/week1-pilot` (uncommitted). **Authority:** the user's Phase 4 instruction authorising seven internal review drafts.
**Status:** internal review drafts only. Gate 1 (Nishchay and Vishnu), pilot acceptance, Gate 2 and release are all **pending**. No approval was recorded, `gate-log.md` does not exist, and no `gate.py` approval command was run. W1-23 and the outcome 4 decision remain open. Every main video was built with `--ignore-gates`; no production MP4 or SRT was exported.

## 1. Status by video

| Video | Title | Main HTML | Intro script | Outro script | Animated outro | Voice-over | Subtitles | Duration | QC (automated) | Open issues |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Tokens, Windows and Long Documents | Built (9 scenes) | Drafted, checked | Drafted, checked (85 words) | Awaiting script approval | Edge, voiced | 119 lines, preview only; SRT after Gate 2 | 7:51.7 | Sync 168 anchors, 0 FAIL; strict 4720 frames clean; check_animate 0 errors | W1-19 and others, see QC notes |
| 2 | Reasoning, Repeatability and Cost | Built (9 scenes) | Drafted, checked | Drafted, checked (88 words) | Awaiting script approval | Edge, voiced | 134 lines, preview only; SRT after Gate 2 | 9:15.0 | Sync 167 anchors, 0 FAIL; strict 5554 frames clean; check_animate 0 errors | W1-18 and others, see QC notes |
| 3 | Finding the Real Problem Behind a Vague Request | Built (9 scenes) | Drafted, checked | Drafted, checked (85 words) | Awaiting script approval | Edge, voiced | 141 lines, preview only; SRT after Gate 2 | 9:08.6 | Sync 173 anchors, 0 FAIL; strict 5490 frames clean; check_animate 0 errors | W1-18 and others, see QC notes |
| 4 | From Symptoms to a Testable Hypothesis | Built (10 scenes) | Drafted, checked | Drafted, checked (87 words) | Awaiting script approval | Edge, voiced | 135 lines, preview only; SRT after Gate 2 | 9:11.3 | Sync 157 anchors, 0 FAIL; strict 5517 frames clean; check_animate 0 errors | S17 (BMJ Quality and Safety) read only through a secondary account (publisher 403) and others, see QC notes |
| 5 | Writing a Prompt That Says What Success Is | Built (9 scenes) | Drafted, checked | Drafted, checked (87 words) | Awaiting script approval | Edge, voiced | 129 lines, preview only; SRT after Gate 2 | 8:42.0 | Sync 163 anchors, 0 FAIL; strict 5223 frames clean; check_animate 0 errors | W1-18 and others, see QC notes |
| 6 | Why a Fluent Answer Can Still Be Wrong | Built (9 scenes) | Drafted, checked | Drafted, checked (87 words) | Awaiting script approval | Edge, voiced | 132 lines, preview only; SRT after Gate 2 | 8:27.9 | Sync 143 anchors, 0 FAIL; strict 5082 frames clean; check_animate 0 errors | W1-18 and others, see QC notes |
| 7 | Scoring Answers Against Verified Facts | Built (10 scenes) | Drafted, checked | Drafted, checked (86 words) | Awaiting script approval | Edge, voiced | 161 lines, preview only; SRT after Gate 2 | 9:50.2 | Sync 186 anchors, 0 FAIL; strict 5907 frames clean; check_animate 0 errors | W1-18 and others, see QC notes |

Total main-video runtime: 62:27. Every video is under the 10 minute advice. Video 7 (9:50) is the closest to it.

"Sync" is measured against the Edge word timestamps of the embedded voice (`sync_matrix.py`, tolerance 0.6 s). It is the machine's measurement and is **not** recorded as verified: the playback rows in the tracker stay Pending until a person watches each page with voice.

## 2. How the drafts were made

1. Video 1 was revised from the pilot by the lead session (section 3).
2. Videos 2 to 7 were drafted in parallel, one worker per video. Each worker had only `worker-brief.md`, its own worker pack (`plan/worker-packs/segment{N}-pack.md`) and its intro text, and could edit only its own segment folder.
3. The lead session then re-ran every check on every video itself; it did not rely on the workers' reports alone. It also corrected two cross-video issues (section 4), rebuilt all seven on the final player, wrote the seven outro scripts and the review package.

## 3. Changes to the Video 1 pilot

- **Ending.** The scene 10 summary was removed. The video ends on its last teaching scene, and the outro is the only recap.
- **Opening.** Cover, agenda and outcomes now run 64.6 s, from about 1:35. The cover continues from the intro without a greeting. The week's outcomes appear once, in Video 1 only.
- **Token budget (scene 5).** The scene now has three phases:
  1. the published limits;
  2. the plan: input 62,000 (instructions 2,000 plus claim files 60,000), reserved output 10,000, remaining 56,000;
  3. the usage of one call: 62,000 in plus 3,000 out, 65,000 of 128,000, set against capacity.

  The window is now 128,000 tokens. The pilot's 100,000 sat below the smallest published window, which the narration had just stated.
- **Missed clause (scene 6).** An illustrative rule sits in the middle pages of the insurer's files: "claims above a set amount need a second approval". The model's answer leaves it out. It matches Video 4's hypothesis.
- **Research narration (scene 7).** Trimmed.
- **Defects.**
  - The "≠" glyph was removed.
  - Negative widths are clamped.
  - Content was moved out of the subtitle band in scenes 2 to 6 and 8.
- **Results.** Runtime 7:51.7, from 8:55. Sync 168 anchors, 0 FAIL. Strict check clean.

Details: `segment1/Segment1_qc_notes.md`.

## 4. Corrections made by the lead after the workers' builds

| Video | Issue | Correction |
|---|---|---|
| 2 | The window example used 100,000 tokens, below the smallest published window (about 128,000), and differed from Video 1 | Moved to the same 128,000 window as Video 1: 62,000 + 25,000 = 87,000, spare 41,000. One scene re-voiced; sync re-verified (0 FAIL). |
| 3, 5 | Long titles were cut off with "..." by the player's fixed 1,480 px title block. The MP4 export would have drawn them past the content area. | Shared player fix (`player/player.js`): a title wider than the block is drawn smaller, between 60 and 44 px, the same in the preview and the export. Titles that fit are unchanged. All seven videos were rebuilt and re-checked. |
| 4, 5, 7 | Workers' known labels were over 22 characters or used digits ("75/60") | Shortened in the outro scripts. |

## 5. Deviations from the individual plans

The plans were not edited. They still list a summary scene and the older opening. Main deviations:

- **All videos.** The summary, module close and landing scenes were removed, and the outro is now the only recap. Covers are shortened and agendas cut to three or four items. There are no pointers to other videos.
- **Video 2.**
  - Scene 6 uses a claim letter in place of a complaint letter.
  - The video ends on the decision about which part is slow.
  - All seven effort values are now shown, after the S2 re-read.
- **Video 3.**
  - The four question types are drawn from gaps in the request.
  - A new final scene shows a rehearsed exchange with the chief operating officer, labelled illustrative.
  - The RAND population was corrected to 65 experienced AI engineers and researchers.
- **Video 4.**
  - Observed, Told and Assumed are shown as three columns.
  - The Five Whys is described as a habit, with five as a starting point.
  - A new scene, "The baseline we ask for", was added.
  - Runtime is 9:11, about a minute over plan.
- **Video 5.**
  - The prompt comparison is built in three phases: as typed, what discovery supplies, and rewritten with GCS.
  - Discovery findings appear only as labelled placeholders.
- **Video 6.**
  - Splitting into facts now comes before sorting them.
  - A worked sort of an illustrative four-fact gold set gives two correct, one wrong, one made up and one not found.
  - The Amarsingh facts were re-read in the court order.
- **Video 7.**
  - The worked example is split into statements (precision 6/8 = 75%) and facts (recall 6/10 = 60%). Run B gives 7/9 (78%) and 7/10 (70%).
  - The counting convention is stated on screen.
  - The cost line stands on its own.
  - The video ends on a decision.

## 6. Shared pipeline changes (all opt-in or FDE-only; tests pass)

| File | Change | Why |
|---|---|---|
| `profiles/fde/profile.yaml` | `intro_outro: true` | Intro and outro on for Week 1. The shipped pre-work videos are not rebuilt. |
| `scripts/check_animate.py` | With `intro_outro` on: no summary or landing, agenda second, content cap | The outro is the only recap. Profiles without the flag are unchanged. |
| `scripts/verify.py` | `check --strict`: subtitle band, negative sizes, unsupported glyphs. The console no longer fails on non-ASCII text. | Pilot defects (≠ glyph, negative widths, content under subtitles) |
| `scripts/sync_matrix.py` (new) | Word-anchor drift per element; subtitle and media duration; truncation; trailing silence | Sync measured against the real voice, and never marked verified |
| `player/player.js` | Long titles fitted to the title block | Titles of Videos 3 and 5 were truncated |

Tests run after the changes:

- `test_fde_profile`, `test_profile_checks`, `test_check_script` and `test_edge_helper` all pass.
- `test_free_voice` and `test_voiceover_panel` failed before this work and were not changed.
- `test_mux` needs Node.js, which is not installed.

## 7. Blockers and what waits

- **Animated outros.** Seven scripts are drafted and checked. Building the slides, MP4 and SRT waits for the consolidated script approval (document B).
- **Gate 1.** Pending with Nishchay and Vishnu. The pilot is not accepted.
- **Gate 2, export and release.** Blocked until Gate 1 and the QC review. Ninety-one tracker rows are Blocked for this reason.
- **Human review.** Every [H] row in the tracker is Pending:
  - listening for pronunciation (W1-20);
  - playback with subtitles on and off;
  - academic checks of the figures and illustrative material.

## 8. Decisions for Nishchay and Vishnu

1. **Consolidated intro and outro script approval.** Fourteen scripts (document B).
2. **Gate 1.** Academic content and plans, including these deviations:
   - the summaries removed;
   - the Video 4 baseline scene added;
   - the Video 3 rehearsed exchange;
   - the Video 6 and Video 7 illustrative gold sets.
3. **W1-23 and outcome 4.** Videos 6 and 7 are built and the decision stays open.
4. **W1-17.** The Video 7 counting convention: a wrong statement counts once as wrong, and its fact counts once as contradicted.
5. **W1-18, sources outside their recency windows.** Decide whether to keep each one with a justification or replace it:
   - S3 and S32 (Video 2);
   - S15, RAND 2024 (Video 3);
   - S19 (Videos 1 and 5);
   - S30, Deloitte (Video 6);
   - EIOPA, 2025 (Video 7).
6. **W1-19.** Re-read the fast-changing product pages on the recording date: S1, S2, S5, S19, S20, S26, S31 and Foundry status.
7. **W1-20.** Pronunciations, listed in document C section 7.
8. **Source register additions** (the register itself was not edited):
   - Video 5 cites the Foundry SDK quickstart, dated 2 December 2026.
   - S17 (BMJ Quality and Safety, Video 4) needs one check by someone with journal access.
9. **Video 1 output cap.** Check the output-cap floor of "about four thousand".
10. **Scope.** The P3 and P4 scope additions, and W1-11.

## 9. Files

The review index is `draft-1-review/index.html`. It links each video's main HTML, transcript, intro, outro script, QC notes, sync matrix, provenance and source attribution. Outro HTML, outro MP4 and SRT are marked pending.
