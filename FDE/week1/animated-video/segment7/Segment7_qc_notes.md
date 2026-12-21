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

---

## Draft 1.1 (21 December 2026)

Internal review draft, rebuilt with voice and `--ignore-gates`. No approvals recorded; automated results are "Automated Pass" at most.

### Runtime and opening

| Item | Draft 1 | Draft 1.1 |
|---|---|---|
| Main video (sync matrix) | 9:50.2 | **8:43.7** |
| Cover + agenda | 23.1 + 28.3 = 51.4 s | **17.1 + 16.0 = 33.1 s** |
| Scenes | 10 | 10 (no summary, module close or landing) |
| Words / subtitle lines | 1343 / 161 | 1130 / 127 (longest line 70 characters) |

Scene lengths (s): s01 17.1, s02 16.0, s03 65.1, s04 59.9, s05 50.0, s06 43.1, s07 61.5, s08 64.1, s09 55.5, s10 91.4. Cuts came from repetition and research detail (NAIC count, Foundry cost and monitoring statuses, a second convention clause, restated cautions); no teaching point was removed.

### Commands and results

| Command | Result | Status |
|---|---|---|
| `build_scenes.py ... --ignore-gates` (voiced, Edge, all 10 scenes re-voiced, then rebuilt from cache after nudges) | 10 scenes, 8.8 min with pauses | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 19 warnings (justified below) | Automated Pass |
| `verify.py check ... --strict` | 5242 frames; no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `sync_matrix.py` | 186 anchors, 0 FAIL, 0 CHECK, 0 page errors, all 10 media rows OK; largest drift +0.33 s (first pass had 3 FAIL: s02 `f4`, `spine`, s07 `a2`; fixed with nudges, and 19 other anchors over 0.33 s nudged) | Automated Pass |
| `verify.py sheets` | Sheets s01 to s10 written and read (s07 to s10 rendered in a second call because the disk ran out of space; the per-frame PNGs were deleted after the sheets were made) | Automated Pass, human review pending |
| Listening check | Not done by a person | Pending |

### Justified warnings

- Cover 16 s and agenda 14 s under their floors: the brief sets cover plus agenda at 28 to 38 s; measured 33.1 s.
- No top-level motif: not required by the pipeline.
- Connector opener (s02 to s10): each first line follows from the previous scene's last point in meaning; adding "So" or "Now" everywhere would recreate the tic the editorial pass removes ("So" opens no sentence in the video).
- Passive voice (7): "were found", "was contradicted", "are contradicted", "are found" are the label names themselves (Found, Contradicted); "be trusted", "be explained" and the tagline's "be traced" keep the fact or the answer as the topic.

### Changes, with reasons

| Scene | Before | After | Reason |
|---|---|---|---|
| s01 | 3 sentences, re-stating the two questions | 3 shorter sentences, picks up from the intro's last line; slots "Is what it says right?" and "Is what we needed there?" | Opening length; no retelling of the intro |
| s02 | 4 long agenda items, 28 s | 4 short items, 16 s | Opening length |
| s03 | Recall "divides the same correct statements by every fact in the gold set" | Recall: "Verified facts found" over "All verified facts"; precision: "Correct statements" over "All statements made"; "Counted in the answer" / "Counted in the gold set" under each | Correction: statements for precision, verified facts for recall, both labelled |
| s03 | "1 of 1", "1 of 10" | "Precision: 1 correct of 1 = 100%", "Recall: 1 found of 10 = 10%" | Numerator and denominator named |
| s04 | Labels Correct, Wrong, Made up | Correct, Wrong, Unsupported; "Often called a hallucination." | Shared vocabulary with Video 6; Outcome 4 names hallucinations |
| s05 | Labels Stated correctly, Contradicted, Not found; two-part convention tile and three narration lines | Found, Contradicted, Not found; one rule shown once: "The convention used here: a fact the answer gets wrong counts once, as Contradicted." | Simplified convention; kept as W1-17, said as "the convention we use here" |
| s05 | Fraction "6 correct / 10 gold facts" | "6 found / 10 verified facts" | Correct numerator for recall |
| s06 | "Four in ten needed facts are missing or wrong"; preprint in three lines plus "That matches what a sponsor hears" | "Four in ten facts contradicted or not found"; preprint in one sentence | Shared vocabulary; trim |
| s07 | Bars with "7 of 9", "7 of 10" only; "made up" row | Added "Precision: 7 correct out of 9 statements" and "Recall: 7 found out of 10 verified facts" when each is computed; "Unsupported" row; cautions said once each | Labelled fractions; trim |
| s08 | EIOPA risk-based, no numeric pass mark; NAIC bulletin, map, 25 jurisdictions | One EIOPA panel: insurers set their own accuracy levels in proportion to risk; recall named among the metrics (PDF paragraphs 3.35 and 3.36); NAIC removed | Source check; detail that does not change understanding removed |
| s09 | "made-up statement" | "unsupported one" | Shared vocabulary; trim |
| s10 | Costing began with "Suppose, for illustration" and no dataset note; Foundry cost and monitoring statuses | "This costing example is a separate illustration, ten test questions with no link to the ten verified facts", with a "Separate illustration" pill and line on screen; Foundry: evaluations GA, some evaluators in preview | Separate datasets made explicit; product detail trimmed |
| all | Openers "So" (several), "Suppose, for" twice, "So let's", "Then we" | No sentence opens with "So"; no two-word opener used more than twice; contractions added | Editorial pass |

### Arithmetic (unchanged numbers)

| Calculation | Result |
|---|---|
| Run A statements | 6 correct + 1 wrong + 1 unsupported = 8; precision 6/8 = 75% |
| Run A facts | 6 found + 1 contradicted + 3 not found = 10; recall 6/10 = 60% |
| Run B statements | 7 + 1 + 1 = 9; precision 7/9 = 77.8%, shown as 78% |
| Run B facts | 7 + 1 + 2 = 10; recall 7/10 = 70% |
| s03 contrast | 1/1 = 100%; 1/10 = 10% |
| Readings | 2/8 = 1 in 4 statements; 4/10 facts contradicted or not found |
| Cost (separate set of ten test questions) | 10 x 0.204 = 2.04 a pass; 5 x 3 = 15 passes; 15 x 2.04 = 30.6 |

### Open items (Draft 1.1)

- **W1-17:** the counting convention ("a fact the answer gets wrong counts once, as Contradicted"), presented only as "the convention we use here". Academic decision still open.
- **W1-18:** EIOPA opinion (6 August 2025) is outside the 12-month window: exception pending academic approval. No newer insurer-specific EIOPA source found.
- **W1-19:** re-read Foundry statuses and the usage wording on the recording date; check arXiv 2604.03141 for a v2.
- **W1-20:** "EIOPA" read as letters (pronounce map); a person should confirm "AI", "Foundry" and "hallucination" on listening.
- Shared labels must match Video 6 (Correct, Wrong, Unsupported; Found, Contradicted, Not found).
