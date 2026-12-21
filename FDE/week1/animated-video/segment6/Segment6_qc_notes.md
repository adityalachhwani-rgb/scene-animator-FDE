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
