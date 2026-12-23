# 14. P1 and W1-23: proposed sheet language, mapping and fallback

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

**W1-23 stays open.** Nothing here changes the master sheet, creates an official topic id or suppresses NO_TOPIC.

## 1. What the sheet contains

Learning outcome four names evaluating LLM outputs against a gold set with fact-level precision and recall, and identifying hallucinations before outputs are shared. The sheet lists the supporting content (gold sets, scoring outputs, precision and recall, pass marks, hallucination checks, token tracking per run) only under Hands-on item 2, and the case text. It has no conceptual topic for outcome four. The resolver therefore reports NO_TOPIC for Videos 6 and 7, which is the true state of the sheet.

## 2. Exact proposed sheet language (for the sheet owner; not an official topic)

> **Topic [id to be assigned by the sheet owner]: Evaluating LLM outputs**
>
> - hallucination checks
> - gold sets: purpose and design
> - scoring outputs: correct, wrong, made up, not found
> - precision and recall
> - pass marks: acceptable vs unacceptable
> - token tracking per run

The subtopic wording is copied from the sheet's own Hands-on item 2 list so that no new wording is introduced. The topic title is the only new text.

## 3. Proposed mapping of Videos 6 and 7 if accepted

| Video | Proposed subtopics | Learning outcome |
|---|---|---|
| 6 | hallucination checks; gold sets: purpose and design; scoring outputs: correct, wrong, made up, not found (labels only) | 4 |
| 7 | scoring outputs: correct, wrong, made up, not found (counts); precision and recall; pass marks: acceptable vs unacceptable; token tracking per run | 4 |

After the sheet owner adds the topic and `module-inputs.md` is regenerated, the plans change from an amendment to an exact mapping and the amendment P1 is removed. Until then the plans carry P1 as an open proposal.

## 4. Fallback if P1 (G1-02) or W1-23 is rejected (the only set of fallbacks; doc 10 refers here)

| Fallback | What it means | Consequence |
|---|---|---|
| A. Outcome-only mapping by the owner's written decision | Videos 6 and 7 map to outcome four and to no topic, by a decision recorded in the package | The resolver rule for NO_TOPIC would need a deliberate, scoped change; none is made here |
| B. One reduced video | One video on checking answers, tied to the Success part of GCS under topic 2 | Loses precision and recall and the gold set; outcome four is only partly met |
| C. Remove Videos 6 and 7 | Outcome four is delivered by the hands-on work only | The program rule that videos prepare for hands-on work is met with no preparation for outcome four |

**Recommendation:** accept P1.

## 5. P2 to P8 are separate decisions

| Proposal | Decision id | Independent? | If rejected |
|---|---|---|---|
| P1 | G1-02 (W1-23) | Yes | Accept: Videos 6 and 7 map to the new topic and NO_TOPIC clears once the sheet gains it. Reject: use a fallback in 14 (outcome-only mapping by written owner decision, one reduced video, or remove both); no plan is silently remapped. |
| P2 | G1-03 | Yes | Reject: Video 5's mapping stays under the lines inside Client discovery; no content change. |
| P3 | G1-04a | Yes | Reject: Video 1 scenes 1 to 4 and Video 2 scenes 6 to 9 carry no sheet mapping and stay scope additions. |
| P4 | G1-04b | Yes | Reject: Video 4 scenes 5, 6 and 8 stay scope additions. |
| P5 | G1-05a | Yes | No effect on videos. |
| P6 | G1-05b (W1-5, W1-22) | Yes | No effect on videos; it is not taught. |
| P7 | G1-06 | Yes | Reject: Video 3 scene 3 is cut or folded; about 140 words come out. |
| P8 | G1-07 | Yes | Reject: Videos 2 and 5 lose their agent scenes and the stakeholder requirement is unmet. |
