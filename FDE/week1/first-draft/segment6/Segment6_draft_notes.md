# Video 6 draft notes: Why a Fluent Answer Can Still Be Wrong

FIRST DRAFT, not approved. Evaluation as a conceptual topic is provisional (P1, W1-23).

## Numbers

- Scenes: 9. Main narration: 1,443 words (47 cues). Measured speech (Edge voice, voice.json): 586.9 s = 9.78 min. Planned timing at the schema floor is longer (10.8 min); the measured figure is the one that counts.
- scenes.js: 132 stage registrations (reveal tracks) call sites in 9 scenes (several inside loops).
- Intro 71 words (check-intro 0 errors, 0 warnings). Key Takeaways outro 87 words (outro check 0 errors, 0 warnings; built with --draft).

## Checks run

- build_scenes.py --draft (voiced) completed; fde_narration on the final text (converted to the narration document form): 0 errors, 3 runtime warnings (planned pace above 10 minutes; measured speech is below 10); check_humanized: same counts.
- check_animate.py --review: 0 errors. Warnings left: scene 8 opener reads as a label (accepted: two short sentences), passive voice style notes on technical phrases (accepted), connector notes on scene openers (the openers follow the closing question by meaning).
- verify.py check: 6,291 frames, no overlaps, nothing outside the content area, no scene errors. verify.py sheets: all nine contact sheets read; a Missing/Present text overlap in scene 1 and a label overlap in scene 6 were found and fixed (a stage out spec was overridden by a shared spec); verdict pills moved off box edges in scenes 3 and 5.
- Not done: MP4 and SRT export (left to the lead); no listening review; audio and animation sync after export not judged.

## Visual change per cue (cue id, anchor phrase, beat)

| Scene | Cue | Anchor | Visual change |
|---|---|---|---|
| s01 | s1-c1 | reads well gets passed on | An answer card appears with an arrow to a Passed on box |
| s01 | s1-c2 | most likely to come next | A Model box feeds the answer card; a dashed Check box carries a stop mark |
| s01 | s1-c3 | which is fluency | A sentence card appears; three property pills attach to it one by one |
| s01 | s1-c4 | A fluent answer can be false | The marks switch independently: fluent but false, true but unsupported |
| s01 | s1-c5 | its own reference | The sentence dims and two reference boxes, World and Material, appear with a question mark |
| s02 | s2-c1 | covers two different failures | A Hallucination pill appears with a two mark |
| s02 | s2-c2 | Factuality hallucination is a discrepancy | The answer card appears; an arrow runs to Real world facts; the survey tag appears |
| s02 | s2-c3 | Faithfulness hallucination as a divergence | A second arrow runs from the answer to Supplied material |
| s02 | s2-c4 | one to facts in the world | Both arrows pulse in turn; fail marks appear on each reference |
| s02 | s2-c5 | taxonomy | A Taxonomy pill appears; then an unsupported question pill |
| s03 | s3-c1 | backs a statement | A document box appears with one line of text inside it |
| s03 | s3-c2 | The second says the opposite | Three statements appear on the right, each with an arrow toward the document |
| s03 | s3-c3 | The third is unsupported | The second statement gets a stop mark; the third gets a warning mark |
| s03 | s3-c4 | unsupported does not mean false | The third statement shows May be true outside the document and Needs a decision |
| s03 | s3-c5 | agreement with the material | The statements dim; a question pill, How many results, appears |
| s04 | s4-c1 | hides what to do next | Right and Wrong pills appear with a question, What next |
| s04 | s4-c2 | A contradiction is an answer | Two rows appear: a statement tagged Incorrect, a statement tagged Unsupported |
| s04 | s4-c3 | An omitted required fact | A dashed empty slot tagged Missing; a reply tagged Explicitly unavailable |
| s04 | s4-c4 | Look at the four together | A Different repair arrow appears beside the four tags |
| s04 | s4-c5 | a reference that is fixed in advance | The rows dim; a Fixed reference question pill appears |
| s05 | s5-c1 | Forward Deployed Engineer | An Insurer, illustrative tag and a Gold set pill appear |
| s05 | s5-c2 | We define it before the run | Three tags appear under Gold set: Verified, Fixed first, Mixed cases |
| s05 | s5-c3 | short fictional extract | The extract document appears and its lines are written in |
| s05 | s5-c4 | we write four required facts | Four fact tags appear one by one; the fourth is dashed and marked Evidence unavailable |
| s05 | s5-c5 | correct answer to the fourth | The fourth tag highlights; a Split the answer question pill appears |
| s06 | s6-c1 | answer to be judged | The four fact tags appear as a small row at the bottom |
| s06 | s6-c2 | an illustrative answer | The answer card appears with its two sentences |
| s06 | s6-c3 | smallest statement that can be checked alone | The card splits into three claim chips |
| s06 | s6-c4 | FActScore, a twenty twenty three method | The FActScore source tag and a percentage of atomic facts label appear |
| s06 | s6-c5 | fifty eight percent for ChatGPT | A Precision only pill and a 58 percent, 2023 biographies stamp appear; then a Written down rule box |
| s06 | s6-c6 | sit beside four facts | The claims and facts dim; a question pill, Check them how, appears |
| s07 | s7-c1 | run it twice | The claim chips and fact tags appear in two columns |
| s07 | s7-c2 | Direction one runs from the answer | A Direction one arrow runs from the claims toward the facts |
| s07 | s7-c3 | is contradicted | Verdict badges appear beside the three claims one by one |
| s07 | s7-c4 | Direction two runs from the facts | A Direction two arrow runs from the facts toward the claims |
| s07 | s7-c5 | never appear, so both are omitted | Verdict badges appear beside the four facts one by one |
| s07 | s7-c6 | different directions | All verdicts stay; an Owner question pill appears |
| s08 | s8-c1 | nobody owns | Check and Findings boxes appear with a dashed Owner pill |
| s08 | s8-c2 | coupled in actual implementation | Evaluation and Testing boxes join; the Microsoft source tag appears |
| s08 | s8-c3 | covers only what it contains | A Gold set outline with four facts; the five days item sits outside it |
| s08 | s8-c4 | A named person signs | A Sign off box with a Named owner field appears after Findings, then Shared |
| s08 | s8-c5 | after the check and before anything | The row dims; an Action per finding question pill appears |
| s09 | s9-c1 | one at a time | The four finding pills appear in a column |
| s09 | s9-c2 | corrected from the material | Actions appear beside the first three findings |
| s09 | s9-c3 | left as evidence unavailable | The fourth action appears beside Explicitly unavailable |
| s09 | s9-c4 | corrected answer now has every claim | A Corrected answer box appears with a green check and a Signed by named owner tag |
| s09 | s9-c5 | earns the right to be sent | The final picture holds on the signed version |

## Pronunciations unverified by ear

Huang (Hwahng), FActScore (Fact Score), ChatGPT (Chat G P T), Azure (Azzure), AI (A I), Min. None was listened to.

## Known issues

- Scene 5 and 6 are the densest; the scene 6 splitting rule box sits close to the FActScore source tag.
- Intro and outro mention the insurer only in the outro known label ("Insurer's process note"), and the intro names none.
- Scene 2 cites the survey as published November 2023 and updated November 2024; this is outside the evidence window and awaits a recency decision (G1-08).
- Claim V6-C3 (Microsoft Well Architected, August 2025) and V6-C2 (FActScore, via a brief) are located, not verified.
- The sheet labels (correct, wrong, made up, not found) are not used; plain labels are used instead (G1-15 pending).
- Four plan items are illustrative: the extract, facts and answer; no model was run and the narration says so.
