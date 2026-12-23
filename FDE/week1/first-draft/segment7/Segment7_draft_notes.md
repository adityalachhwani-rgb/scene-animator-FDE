# Video 7 draft notes (FIRST DRAFT, not approved, not for learner release)

Export status: MP4 and SRT export pending (to be run by the lead). Gates untouched. Evaluation is a provisional conceptual topic (P1, G1-02, W1-23).

## Build facts
- 9 scenes, 44 cues, 1415 main narration words, measured speech 594.5 s (9.91 min).
- Voice: en-US-AndrewMultilingualNeural at -10%, built with --draft. Per-scene audio seconds: s01 57.0, s02 62.4, s03 62.6, s04 61.3, s05 68.8, s06 65.5, s07 82.1, s08 59.1, s09 75.5.
- Outro: 78 words, 30.4 s. Intro text: 77 words, check-intro 0 errors, 0 warnings.
- scenes.js: 165 st.add reveal tracks.

## Numbers verified by script (fractions)
Answer A: 3 distinct claims, 2 supported, 4 required, 2 matched: precision 2/3 (66.7 percent), recall 2/4. Answer B: 3/3 and 3/4. Matched plus omitted equals four for both. Generic answers: 2/2 and 2/10; 10/20 and 10/10. Counting rule follows 13-Counting-Rule-G1-15 (A and B reproduced exactly).

## Checks run
- check_humanized on final script.json: 0 errors, 0 warnings. fde_narration cannot read script.json (needs the narration document format), so it was not run separately.
- check_animate: 0 errors; 17 warnings, all advisory: possible passive voice (adjectival uses such as "is supported", "was required") and "first line should open with a connector" (openers answer the prior question without a connector word). Left as written for academic review.
- verify check on main (6350 frames) and outro (365 frames): no overlaps, nothing outside area. Contact sheets for all nine scenes and the outro read.
- Phrase anchors: 156 scene-js phrases each found in their cue; 44 cue anchors each found exactly once.

## Not done
- No listening check; pronounce map (FActScore "Fact Score", ChatGPT "Chat G P T", AI "A I", Foundry) unverified by ear.
- Source passages not re-opened. Google crash course date "January 2026" is the reviewer-reported visible date (claim record V7-C3), pending human confirmation. EIOPA opinion (V7-C7) is stated as proportionate approach only; no cutoff claim made.
- No MP4/SRT export, no end-to-end sync watch.

## Known issues
- Counting rule and pass mark teaching are the course proposal (G1-15, V7-C8), said as such on screen and in narration.
- s04 first-to-last frames: cue 5 picture is sparse by design (a frame for the next scene).

## Visual change triggers (scene, cue, anchor, change)
| Scene | Cue | Anchor | Visual change |
|---|---|---|---|
| s01 | s1-c1 | what they divide by | A wide answer panel appears, then two empty bar slots beneath it |
| s01 | s1-c2 | everything the answer says | The first bar fills to the number of claims made and is labelled precision denominator |
| s01 | s1-c3 | required to contain | The second bar fills to the number of required facts and is labelled recall denominator |
| s01 | s1-c4 | counted against both totals | Both bars sit under one answer, with unequal lengths and a double arrow between them |
| s01 | s1-c5 | What exactly is a claim | The claims bar is highlighted and the recall bar dims |
| s02 | s2-c1 | one checkable statement | An answer sentence splits into claim chips; a repeated chip folds into the first |
| s02 | s2-c2 | supported claims divided by | Claim chips turn supported or unsupported and a fraction forms with numerator and denominator highlighted |
| s02 | s2-c3 | atomic facts supported | A source tag for the May 2023 method and a bar labelled 58 percent with the note 2023 models, biographies |
| s02 | s2-c4 | silent on what was left out | The unsupported chip is circled and a question mark sits over the missing side |
| s03 | s3-c1 | the required facts | A checklist of required fact slots appears beside the same answer |
| s03 | s3-c2 | covered divided by | Required slots tick off when covered and a fraction forms with the gold set as denominator |
| s03 | s3-c3 | overlooks recall | A source tag for the April 2026 preprint and a note that its reference is retrieved documents, not a client gold set |
| s03 | s3-c4 | unsafe to rely on | Both fractions sit side by side with a gap between them |
| s04 | s4-c1 | blind to the other's failure | A plot appears with precision on one axis and recall on the other, four quadrants labelled |
| s04 | s4-c2 | careful and short | Point P lands high on precision and low on recall with its fractions |
| s04 | s4-c3 | complete and padded | Point Q lands low on precision and high on recall with its fractions |
| s04 | s4-c4 | depends on what the answer is for | Two reader notes attach to the quadrants, one for invented content and one for missing facts |
| s04 | s4-c5 | one worked answer | The plot dims and a blank scoring table slides in |
| s05 | s5-c1 | an insurer's claim file | A labelled fictional extract card appears with an illustrative tag |
| s05 | s5-c2 | our own proposal | Two tags appear, course proposal and not a published standard |
| s05 | s5-c3 | marked critical | Four fact rows build one at a time, the third marked critical |
| s05 | s5-c4 | an invented assertion | Claim chips link to fact rows, the invented one stays unlinked, then both fractions fill in |
| s05 | s5-c5 | the appeal window were omitted | The two unmatched rows are outlined and the scorecard for A is kept on the left |
| s06 | s6-c1 | the same four required facts | The four fact rows return and the scorecard for A stays on the left |
| s06 | s6-c2 | all supported | Claim chips for B link to rows one, two and four, then the fractions fill in |
| s06 | s6-c3 | rose from two thirds | Score cards for A and B with delta arrows on each measure |
| s06 | s6-c4 | omits the required approval step | The critical row glows warning yellow on both cards and a stop mark appears |
| s06 | s6-c5 | How good must the percentages be | A dial outline appears with no limits marked |
| s07 | s7-c1 | stays fixed from run to run | A rule panel titled Course proposal opens, labelled neither a standard nor the preprint |
| s07 | s7-c2 | no half credit | Three rule lines appear one by one: dedupe, one to one, no half credit |
| s07 | s7-c3 | never scored as perfect | Three more rule lines appear: contradiction flagged, unavailable evidence, empty denominator |
| s07 | s7-c4 | cannot be released | The rule list shrinks left; a gate labelled critical fact present sits ahead of the scores |
| s07 | s7-c5 | no universal threshold | A dial with two movable limits appears with a note: agreed with the client |
| s07 | s7-c6 | who acts on it | The dial dims and a margin box labelled not covered appears |
| s08 | s8-c1 | sit outside the numbers | A score card appears with a wide margin on its right labelled not covered |
| s08 | s8-c2 | claims were split sensibly | Two margin notes appear: how claims were split, and whether the required facts were right |
| s08 | s8-c3 | proportionate approach | A third margin note and a source tag for the August 2025 opinion with the phrase proportionate approach |
| s08 | s8-c4 | hide one serious error | A single flagged line is highlighted inside a high score card |
| s08 | s8-c5 | What does one run cost | The card dims and a token meter outline appears |
| s09 | s9-c1 | beside its score | A run ledger table appears with columns for run, score and tokens |
| s09 | s9-c2 | returns input, cached, output | A usage object card with its five counts, and a source tag for December 2026 |
| s09 | s9-c3 | lists Cost as preview | Two status badges, Cost in preview and Evaluations generally available with some in preview |
| s09 | s9-c4 | does not yet go to a regulator | Ledger rows for A and B fill with scores and a revise stamp lands on both |
| s09 | s9-c5 | restrict claims to the supplied extract | Three prompt changes list beside the ledger and a loop arrow points back to the next run |
