# Segment 7 QC notes: Scoring Answers Against Verified Facts (Draft 1)

Internal review draft, built 21 December 2026 with `--ignore-gates`, because Gate 1 and pilot approval are still pending. This file contains no approvals. Automated results are labelled "Automated Pass" or "Fail" and are never a human Pass. AO Comments are left for the reviewers.

## Build summary

| Item | Value |
|---|---|
| Scenes | 10: cover, agenda, 8 content scenes. There is no summary, module close or landing; the outro carries the recap. |
| Runtime | 9:50.2 with pauses (sync matrix) |
| Narration | 1343 words, 161 subtitle lines, longest line 70 characters |
| Voice | Edge TTS `en-US-AndrewMultilingualNeural`, -10%, levelled to -16 LUFS, embedded |
| Output | `Segment7_video.html` (about 3 MB, voiced), `Segment7_video_script.md`, `Segment7_video_provenance.md`, `Segment7_sync_matrix.md` |

## Commands and results

| Command | Result | Status |
|---|---|---|
| `build_scenes.py FDE/week1/animated-video/segment7 --ignore-gates` (voiced) | 10 scenes; gate warning expected | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 19 warnings, all justified below | Automated Pass |
| `verify.py check ... --strict` | 5907 frames; no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `sync_matrix.py` | 186 anchors, 0 FAIL, 0 CHECK, 0 page errors; largest drift +0.40 s | Automated Pass |
| `verify.py sheets` | Sheets for s01 to s10 written and read; defects below fixed and checked again | Automated Pass, human review pending |
| Listening check (pronunciation) | Not done by a person | Pending |

## Justified warnings (check_animate)

- **Cover is 22 s, under the 30 s floor.** The worker brief asks for a short cover because the presenter intro already sets the scene.
- **No top-level motif.** The pipeline does not require one, and no other Week 1 segment declares one.
- **Connector opener, 8 scenes (s02, s03, s05 to s10).** This is advisory. Each opener continues from the previous scene's last line in meaning: a question is named, a fraction is defined, recall is counted "from the other side", and so on. Adding "So" or "Now" to every scene would make the narration formulaic.
- **Possible passive voice, 9 instances.** "is made up" is an adjective. The others ("were stated correctly", "was contradicted", "be trusted", "be tuned", "be explained", and "be traced" in the tagline) are standard evaluation wording. In each one the object, a fact or an answer, is the topic, so the passive keeps the reading order clear.

## Visual defects found on contact sheets and fixed

| Scene | Defect | Fix |
|---|---|---|
| s02 | Outlined and filled number chips stacked, so verify reported a text overlap | One chip that changes its fill when its second line is spoken |
| s03 | Yellow-outlined chips in card 2 had no explanation | Grey legend added: "Outlined chips are made-up statements." |
| s04 | Denominator ring too tight around "8 statements" | Ring widened (236 x 52) |
| s05 | Fact-column ring cut through the column header; dashed not-found rings overlapped each other | Ring top lowered below the header; dashed rings reduced to 54 px so they no longer overlap |
| s06 | "Leaves out" ring took in a correct (green) dot; underline sat under the wrong word | Ring now covers only the three not-found dots; underline moved under "precision"; a caption added to each card saying what one dot means |
| s07 | "8 statements" and "9 statements" column headers crowded each other; badges sat on the tile edges; the "Not found" row was ambiguous | Columns moved to x 1520 and 1720; badges moved to x 1190; row renamed "Facts not found" |
| s08 | The tracks carried no label | "Required level" label added above each track |
| s09 | Chips at 22 px are tight but readable | No change |

Sync fixes: the s09 cue was split to stay at 70 characters or fewer. Nudges were applied to anchors `a2`, `e1`, `i4`, `f4`, `files`, `path`, `dec`, `bars`, `d1` and `only`; the sync matrix now shows 0 FAIL and 0 CHECK.

## Visual triggers by scene (plan section 8)

- **s01:** the sponsor's question, then the one answer, then the two questions.
- **s02:** four agenda chips, each lit on its line.
- **s03:** three terms (precision, recall, gold set) shown with the 1-of-1 and 1-of-10 contrast, then "needs both".
- **s04:** each statement is classified as it is named (6 correct, 1 wrong, 1 made up), then the counts, then 6/8 = 75%.
- **s05:** each fact is classified (6 stated, 1 contradicted, 3 not found), then the counting-convention panel, then 6/10 = 60%.
- **s06:** dot strips for the two readings ("1 in 4 statements untrusted", "4 in 10 facts missing or wrong"), then the preprint finding.
- **s07:** Run B bars at 7/9 and 7/10, then the count table, then three cautions, each with an action.
- **s08:** EIOPA's risk-based position, then the NAIC adoption count, then the stricter and looser bars.
- **s09:** trace, then correct or remove, then sign and keep the trail.
- **s10:** the cost of checking, then each label paired with what to change, then the Run B decision.

## Deviations from the plan

1. Summary, module close (`three_column`) and landing removed, as the brief requires; the video ends on the last teaching point.
2. The worked example is split into two scenes, statements (s04) and facts (s05), so that each item can be classified on screen before the counts and fractions appear.
3. The cover is shortened and continues from the presenter intro without a greeting. The agenda is cut to 4 items.
4. The cost line is self-contained: ten facts at 0.204 units per check give 2.04 per pass; 5 versions x 3 runs give 15 passes, which is 30.6 units, labelled illustrative.
5. The Foundry status date changed from November to December 2026, because the source page was updated on 16 December 2026.
6. The preprint wording now follows the abstract: "existing methods mainly check precision".
7. A decision ending was added to s10: what the Run B scores let us decide.
8. Statements and facts are shown generically ("Statement 1", "Fact 1") so that no insurer facts are invented. The counts are labelled illustrative.

## Facts re-verified on 21 December 2026

- **S4, Microsoft Foundry feature status:** page updated 16 Dec 2026. Evaluations are GA, with some evaluators and features in Preview; Monitoring is Preview.
- **S2, reasoning page:** updated 16 Dec 2026. Still reports the exact token count per request in the usage object.
- **S25, arXiv 2604.03141 v1 (3 Apr 2026):** preprint, not peer reviewed. Existing methods "primarily focus on precision"; the tested models did better on precision than on recall.
- **S28, EIOPA (6 Aug 2025):** a "risk-based and proportionate approach", with no numeric threshold.
- **S27, NAIC model bulletin (adopted 4 Dec 2023), status as of 1 Apr 2026:** 25 jurisdictions counted (24 states and DC).

## Arithmetic

| Calculation | Result |
|---|---|
| Run A statements | 6 + 1 + 1 = 8; precision 6/8 = 75% |
| Run A facts | 6 + 1 + 3 = 10; recall 6/10 = 60% |
| Run B statements | 7 + 1 + 1 = 9; precision 7/9 = 77.8%, shown as 78% |
| Run B facts | 7 + 1 + 2 = 10; recall 7/10 = 70% |
| s03 contrast | 1/1 = 100%; 1/10 = 10% |
| Readings | 2/8 = 1 in 4 statements; 4/10 facts missing or wrong |
| Cost | 10 x 0.204 = 2.04 per pass; 15 x 2.04 = 30.6 |

## Open items for the academic owners

- **W1-17:** the counting convention. A wrong statement counts once as wrong on the precision side, and its fact counts once as contradicted on the recall side. Please confirm.
- **W1-18:** the EIOPA opinion is older than the 12-month window. Please confirm it can stay as the regulatory position.
- **W1-19:** re-read the Foundry status, the reasoning usage reporting and the NAIC count on the recording date.
- **W1-20:** pronunciation. EIOPA is set to "E I O P A" in `pronounce`. Please confirm that "AI" is read as letters and how "Foundry" is pronounced.
- **W1-11:** still open, as in the plan.
- A person needs to listen to the first scene and confirm the pronunciations.
