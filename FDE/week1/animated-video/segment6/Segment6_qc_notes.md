# Segment 6 QC notes: Why a Fluent Answer Can Still Be Wrong

Internal review draft (Draft 1). Built with `--ignore-gates` because Gate 1 and pilot approval are pending. This build has not been exported, approved or committed. Automated results below are "Automated Pass" or "Fail" only. No human judgement is recorded here, and AO Comments stay blank.

## 1. Build summary

| Item | Value |
|---|---|
| Scenes | 9 (cover, agenda, 7 content). No summary or landing (`intro_outro: true`) |
| Subtitle lines | 132, longest 70 characters |
| Words | 1134 |
| Runtime (voiced, with pauses) | 8:27.9 |
| Scene lengths (s) | 22.6, 23.3, 61.8, 51.4, 82.3, 68.7, 65.0, 63.8, 69.0 |
| Voice | Edge TTS `en-US-AndrewMultilingualNeural`, -10%, levelled to -16 LUFS, embedded |

## 2. Commands and results

| Check | Command | Result |
|---|---|---|
| Build (voiced) | `python module-animator/scripts/build_scenes.py FDE/week1/animated-video/segment6 --ignore-gates` | Automated Pass: 9 scenes voiced (one Edge retry), final rebuild from cache |
| Animation review | `check_animate.py FDE/week1/animated-video/segment6 --review` | Automated Pass: 0 errors, 14 warnings (justified in section 3) |
| Frame verify | `verify.py check --strict Segment6_video.html scenes/script.json` | Automated Pass: 5082 frames, no overlaps, nothing outside GL.AREA, no scene errors, subtitle band clear, no negative sizes, no unsupported glyphs |
| Contact sheets | `verify.py sheets ... _build/sheets` | Sheets for s01 to s09 generated and read. Defects found and fixed are listed in section 4 |
| Word-anchored sync | `sync_matrix.py` (writes `Segment6_sync_matrix.md`) | Automated Pass: 143 anchors, 0 FAIL, 0 CHECK, 0 page errors, all 9 media rows OK, largest drift +0.40 s (s06 'same way') |

## 3. Warnings kept, with reasons

- Cover is 20 s, under the 30 s content floor. The brief asks for a 15 to 25 s cover that carries on from the presenter intro.
- No top-level motif. Each scene has its own diagram, and the insurer's summary (sentences, facts and gold set) is the thread running through scenes 1, 4, 6, 7, 8 and 9.
- Seven connector-opener advisories (line 1 of scenes 2 to 9). Each opener already gives the reason for the scene. Adding more connectors would make the narration wordier.
- Four passive-voice advisories:
  - s05 "cannot be relied on" is the wording of the stated conclusion.
  - s06 "Claims are logged" quotes the example summary word for word.
  - s07 "is made up" is the name of a verdict label.
  - s09 "are coupled" keeps the Microsoft source's own phrasing.

## 4. Visual defects found and fixed

- s02: removed a redundant pill and realigned the remaining pill.
- s03: widened the kind 2 tile, because the slot behind it was showing. Moved the example chip so it no longer overlapped the text.
- s04: two "Insurer's files" labels crossfading counted as a text overlap, so there is now one label. Added the caption "Schematic of tone against accuracy for one sentence, not a measurement."
- s05: the CSS transform from `h.set` overrode the legal-costs pill's SVG transform. Replaced the pill with full-sentence card lines (8 left lines). One cosmetic issue is left: a double gap before "and the output went unchecked".
- s06: widened the card so it contains the "Sentence N" labels. Phase 3 reviewer cards now contrast "Fact 2 / Fact 3" with "One combined fact". Moved the rule tile to y 780.
- s07: widened the verdict pill, because its circle overlapped "Not found". Labelled the arrow "From the gold set to the answer".
- s08: added the label "One fact, checked on its own." under the held-aside set.

## 5. Changes from the plan, with reasons

- Removed the summary scene. The video ends on the last teaching point, the decision for the insurer in scene 9.
- Shortened the cover to 51 words. It continues from the presenter intro with no greeting.
- The agenda has four items, each naming an object.
- Splitting (scene 6) now comes before sorting (scene 7), so the worked example runs in order: summary, then facts, then verdicts.
- The plan's grid_2x2 scene is now a worked sort of the insurer's summary against an illustrative four-fact gold set.
- Scene 9 ends on how the insurer's feature is checked (unit tests and a gold set, then the chief operating officer) instead of a closing note.
- To avoid the banned word "brief", the narration says "submitted arguments" for the Amarsingh filing.

## 6. Facts re-verified and changed

Details are in `Segment6_source_attribution.md`.

- **Amarsingh v. Frontier Airlines** (10th Cir. No. 24-1391, filed 9 February 2026), checked against the primary order (govinfo PDF):
  - The appellant is an attorney who represented herself.
  - The filing had seven case citations the court could not locate, plus statements wrongly attributed to two real cases.
  - She admitted using ChatGPT without checking the output.
  - She must pay Frontier 1,000 dollars towards its costs.
  - The order went to Maryland's attorney-disciplinary authority.
  - The order is not binding precedent.
  - The narration keeps the confirmed facts apart from the video's narrower conclusion.
- **FActScore** (arXiv, EMNLP 2023): it measures the share of atomic facts supported by a reliable source, and ChatGPT scored 58% on people biographies. The word "only" was dropped from the narration.
- **S23 (Huang et al.)**: confirmed two kinds of hallucination, factuality and faithfulness, and the authors' affiliations (v2, 19 November 2024).
- **S26 (Azure Well-Architected Framework)**: updated 30 October 2025. It describes "separate processes that use distinct datasets" that are "coupled in actual implementation".
- **S30 (Deloitte)**: the Guardian page could not be fetched, so the facts were re-confirmed through Fortune (7 October 2025). The narration gives no refund amount, because the amount was disputed. It does not say AI caused the errors, because Deloitte did not say so. It says only that the corrected report disclosed the use of a generative AI tool.

## 7. Arithmetic

- Three sentences give four atomic facts (1 + 2 + 1).
- Verdicts on the answer's facts: 2 correct + 1 wrong + 1 made up = 4.
- The gold set has four facts: three match answer facts (two agree and one contradicts) and one is not found.
- FActScore bar: 58% of 800 px = 464 px.
- Amarsingh: seven unlocatable cases plus two real cases misquoted, and 1,000 dollars to pay.

## 8. Open items for Nishchay and Vishnu

- **W1-20 pronunciation.** The `pronounce` map has Amarsingh as "Amar Singh", FActScore as "fact score" and Chroma as "Kroma". The Amarsingh pronunciation still needs confirming.
- **W1-18 (S30).** Decide whether to keep the Deloitte case. It is older than the recency window, and the Guardian source could not be re-read automatically.
- **W1-19.** Re-check S26 on the recording date.
- The gold-set facts and the summary are invented for teaching and are labelled "Illustrative" on screen.
- Decide whether the connector-opener advisories are acceptable.

## Draft 1.1 (21 December 2026)

Revision of the Draft 1 video under `draft-1-review/worker-brief-1.1.md`. Internal review draft, built with `--ignore-gates`; not approved, not exported, not committed. Automated results are "Automated Pass" at most.

### Runtime and opening

| Item | Draft 1 | Draft 1.1 |
|---|---|---|
| Runtime (voiced) | 8:27.9 | 8:37.5 |
| Opening, cover + agenda | 22.6 + 23.3 = 45.9 s | 17.1 + 19.1 = 36.2 s (target 28 to 38 s) |
| Scene lengths (s) | 22.6, 23.3, 61.8, 51.4, 82.3, 68.7, 65.0, 63.8, 69.0 | 17.1, 19.1, 63.1, 53.5, 86.6, 72.7, 82.6, 63.8, 58.9 |
| Scenes / subtitle lines / words | 9 / 132 / 1134 | 9 / 133 / 1120 |

The main video stays under the 8:50 target. Scene 7 grew by 17.6 s because it now teaches both directions of the check (the user's correction); scenes 3, 8 and the gold-set work are unchanged in length.

### Changes, with reasons

- s01 cover: 51 words reduced to 34. It picks up from the intro's last line ("The summary is illustrative...") without retelling it; chip "Made up?" is now "Unsupported?". Reason: opening length; shared vocabulary.
- s02 agenda: "Answering that takes three words of vocabulary" (named tic) replaced; item 3 now "Check statements against verified facts, then verified facts against the answer."; pill "Both directions". Reason: two-direction correction; opening length.
- s03: hallucination now "with nothing verified behind it"; closing "Those three words..." replaced with "Together they let us say exactly how an answer went wrong." Reason: shared vocabulary (unsupported); named tic.
- s04: "say the answer was not found" changed to "say the files don't cover the point"; chip "It may say the files are silent." Reason: "not found" is now reserved for verified facts the answer omits. "So a confident tone" became "A confident tone, then,". Reason: "So" openers.
- s05: Deloitte Australia (October 2025, outside the window, Guardian unreadable) replaced by South Africa's withdrawal of its Draft National AI Policy (SAnews.gov.za, 26 April 2026: fictitious sources in the reference list; the minister's "most plausible explanation" was AI-generated citations included without proper verification; consequence management promised). Amarsingh trimmed: "toward its legal costs" removed from narration and screen.
- s06: the FActScore 58 percent ChatGPT biography bar (2023 models) removed, with its notes. FActScore kept as the origin of the method, with the authors' affiliations and the abstract's reason (answers mix supported and unsupported pieces, so one verdict is inadequate), drawn as "Judged whole: one verdict" against "Judged fact by fact: one verdict per fact". Opener now follows the previous scene ("Tracing the summary...").
- s07 rewritten as "Checking in both directions". Phase A, answer to reference: each statement Correct, Wrong or Unsupported ("Unsupported means nothing verified backs the statement"). Phase B, reference to answer, with the arrow reversed: each verified fact Found, Found, Contradicted, Not found. Phase C: Hallucinated (Wrong, Unsupported) and Incomplete (Not found), with a tally that counts both directions. This is where "not found" is taught. Reason: the user's main correction and the shared Video 7 vocabulary.
- s09: the Microsoft Well-Architected citation (30 October 2025, outside both windows) removed, with its five lines and four on-screen items. The distinction is kept as practice: "Each catches failures the other can't see, so a project needs both."
- Editorial: no sentence opener appears more than twice ("Then we" 2, "The first" 2, "The second" 2); no sentence opens with "So"; contractions added where natural.

### Checks (Draft 1.1 build)

| Check | Result |
|---|---|
| Build, voiced | Automated Pass: 8 scenes re-voiced (Edge retried twice on s07), s08 from cache |
| `check_animate.py --review` | Automated Pass: 0 errors, 16 warnings. Justified: cover and agenda under the floors (brief asks for 28 to 38 s together); no motif (as Draft 1); eight connector-opener advisories (each opener states its link in words); five passive advisories ("are unsupported", "are found" and "is contradicted" are verdict labels; "are logged" quotes the example; "be relied on" is the stated conclusion) |
| `verify.py check --strict` | Automated Pass: 5179 frames, no overlaps, nothing outside GL.AREA, subtitle band clear, no negative sizes, no unsupported glyphs |
| `verify.py sheets` | Sheets s01 to s09 generated. Read: s01, s02, s04, s05, s06 (phase 2), s07 (phases A, B, C), s09 (phase 1 end). No defects found after the first build |
| `sync_matrix.py` | Automated Pass after one nudge round: 145 anchors, 0 FAIL, 0 CHECK, 0 page errors, 9 media rows OK, largest drift +0.40 s (s05 'confirmed'). First run: 1 FAIL (s05 'generated by AI', +0.90 s), fixed with a -0.8 s nudge |

### Arithmetic

- Three sentences give four atomic facts (1 + 2 + 1).
- Statements: 2 correct + 1 wrong + 1 unsupported = 4.
- Gold facts: 2 found + 1 contradicted + 1 not found = 4. The wrong statement and the contradicted fact are the same disagreement counted once in each direction (consistent with Video 7's convention, W1-17).
- Opening: 17.1 + 19.1 = 36.2 s.

### Open items (Draft 1.1)

- S23 (Huang et al., 2023/2024) and S24 (FActScore, 2023) kept as foundational exceptions, pending academic approval.
- New source (SAnews, 26 April 2026) to be added to `source-register.md` by the lead; it replaces S30.
- S26 removed; the testing and evaluation distinction is now stated as practice, without a source.
- W1-20 unchanged (Amarsingh pronunciation).
