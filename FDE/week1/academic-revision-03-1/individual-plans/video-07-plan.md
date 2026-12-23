# Video 7 plan: Scoring Answers Against Verified Facts

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched. Describes what the video teaches and why. It contains no narration wording and no storyboard.

The `refs` block below is the machine-readable evidence and curriculum mapping read by `scripts/evidence.py`. Only exact master sheet wording is entered as a topic mapping; proposals sit apart under `amendments` and settle nothing.

```refs
schema: fde-refs-1
register: FDE/week1/academic-revision-03-1/04-Source-and-Evidence-Register.md
topics: []
outcomes:
- 4
open_decisions:
- W1-23
amendments:
- id: P1
  open_decision: W1-23
  text: Evaluating LLM outputs as a conceptual topic of Week 1 (precision, recall, pass marks and token tracking are listed under Hands-on only)
claims:
- id: V6-C2
  kind: factual
  text: FActScore reports the percentage of atomic facts in a text supported by a reliable knowledge source, considers precision but not recall, and reported 58 percent for ChatGPT on biographies in 2023.
  source: S24
  doc: FDE/week1/research/research-brief-claude.md
  anchor: percentage of atomic facts supported by a reliable knowledge source
- id: V7-C3
  kind: factual
  text: Google's Machine Learning Crash Course defines precision as TP over TP plus FP and recall as TP over TP plus FN for classified items, using spam classification as its example.
  source: S35
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: precision = TP / (TP + FP) and recall = TP / (TP + FN)
  not_permitted: Any statement that accuracy is undefined for free text; any statement that the page covers answer scoring.
- id: V7-C1
  kind: factual
  text: A 2026 preprint (arXiv 2604.03141, version one) argues that factuality evaluation which checks only precision overlooks recall, meaning whether the generated response covers the relevant facts that should be included.
  source: S25
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: recall, whether the generated response covers the relevant facts
  not_permitted: That models score better on precision than on recall; the paper's importance weighting; any link to the course counting rule. The paper measures recall against reference facts drawn from retrieved documents, not against a client's gold set.
- id: V7-C8
  kind: lesson
  text: Pass marks are taught as risk-based decisions agreed with the client (an academic recommendation); the research found no universal threshold, which is a search limitation and not a finding that none exists.
- id: V7-C7
  kind: factual
  text: The European insurance supervisory opinion takes a proportionate approach to AI governance in insurance.
  source: S28
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: proportionate approach and supplies no universal fact-score cutoff
  not_permitted: 'That it sets or lacks a numeric fact-score cutoff: the brief''s gloss, not a quotation.'
- id: V7-C4
  kind: factual
  text: The usage object returns input, cached, output and reasoning token counts and a total, which is the basis for token tracking per run.
  source: S2
  doc: FDE/week1/research/research-brief-claude.md
  anchor: output_tokens_details.reasoning_tokens and total_tokens
- id: V7-C5
  kind: factual
  text: Microsoft's general availability page lists Cost as Preview and Evaluations as generally available with some evaluators in preview.
  source: S4
  doc: FDE/week1/research/research-brief-claude.md
  anchor: Cost is Preview and Evaluations is
- id: V7-I1
  kind: illustrative
  text: worked example figures and dialogue are illustrative and labelled; no real client facts
```

## A. Video title

Scoring Answers Against Verified Facts. Working title in Revision 02 and earlier: Scoring Answers Against Verified Facts.

## B. Primary learning objective

After the video the learner can calculate fact-level precision and recall under the proposed counting rule, say which denominator each uses, say why neither alone is enough, say why a missing critical fact blocks release whatever the percentages, and explain how a pass mark is set.

## C. Secondary learning objectives

- Define precision and recall at fact level with their denominators.
- Explain the trade-off and why each alone misleads.
- Compare two runs by their scores.
- Explain pass marks as risk-based decisions agreed with the client, and say no universal threshold exists.
- Say what the scores do not show and name the regulatory context at a general level.
- Describe token tracking per run as the cost side of evaluation, and improving a prompt from findings.

## D. Curriculum mapping

| Sheet item | Topic title | Subtopic (exact) | Mapping |
|---|---|---|---|
| none | no conceptual topic in the sheet |  | see amendment below |

Learning outcomes served: 4. See `02-Curriculum-Traceability.md` for the wording.

Proposed amendments this video relies on (proposals only, never counted as a mapping):

| Id | Carried by | Proposal |
|---|---|---|
| P1 | W1-23 | Evaluating LLM outputs as a conceptual topic of Week 1 (precision, recall, pass marks and token tracking are listed under Hands-on only) |

## E. Expected prerequisite knowledge

Has the idea of labelled claims and a gold set. The video defines gold set again in one sentence and uses its own worked numbers.

## F. What the learner should understand after the video

Precision is the share of what the answer claimed that is supported; recall is the share of what it was required to contain that it covers, and their denominators differ. A missing critical fact blocks release whatever the percentages, and a pass mark is a decision about risk, not a figure found in a standard.

## G. Opening teaching approach

Concept first, grounded in a learner need, risk or constraint that belongs to the topic. Presenter introduction (a separate planning intention): it names the topic, scoring an answer against verified facts with precision and recall, and the professional decision: whether this answer can go out as it stands, and what to change before the next run. First teaching scene (a different intention): it defines precision and recall by their denominators, what the answer claims and what it was required to contain, and says the same answer is counted against each. It does not repeat the introduction. Ground: the risk of one score hiding a failure the other shows. A new analogy is optional and, if used, comes after the explanation; none is required. The opening is not a mini-story, an invented person, a generic object, a calculation or a rhetorical question. First visual: two ratio bars drawn from one answer First permissible application: scenes 5 and 6 score two answers on the same four facts: 2/3 and 2/4, then 3/3 and 3/4.

Two distinct planning intentions are recorded in the text above. The presenter introduction is a separate asset of 65 to 88 spoken words that names the topic and the professional decision; the first teaching scene explains the mechanism and why it matters and does not repeat it. Neither is written in this phase. The first-scene resolution is put to reviewers as G1-16 and the bridge into Key Takeaways as G1-17.

## H. Conceptual progression

two questions, two denominators -> precision -> recall -> why neither alone -> scoring a first answer -> scoring a second answer on the same facts -> the counting rule, critical omissions and a pass mark -> what scores do not show -> token tracking and the decision.

## I. Scene-by-scene academic breakdown

| Scene | Title | Teaching objective | Main concept | Est. words | Est. seconds |
|---|---|---|---|---|---|
| s1 | Two questions, two denominators | Define precision and recall by their denominators: what the answer claims, and what it was required to contain. | precision: supported claims over claims made; recall: required facts covered over required facts | 135 | 56.2 |
| s2 | Precision | Define precision. | precision | 140 | 58.3 |
| s3 | Recall | Define recall. | recall | 145 | 60.4 |
| s4 | Why neither is enough | Show the trade-off. | precision and recall trade-off | 135 | 56.2 |
| s5 | Scoring the first answer | Score the first illustrative answer with the proposed counting rule, step by step. | worked scoring | 150 | 62.5 |
| s6 | Scoring a second answer on the same facts | Score a second answer on the same four required facts and compare. | comparing runs | 150 | 62.5 |
| s7 | The counting rule, critical omissions and a pass mark | State the proposed counting rule and show a missing mandatory approval can still block release. | pass marks as risk decisions | 150 | 62.5 |
| s8 | What a score does not show | State limits and regulatory context at a general level. | limits and context | 135 | 56.2 |
| s9 | Tokens per run, and the decision | Add the cost side and close. | token tracking per run; improving the prompt | 145 | 60.4 |

### Scene s1: Two questions, two denominators

- **Teaching objective:** Define precision and recall by their denominators: what the answer claims, and what it was required to contain.
- **Main concept:** precision: supported claims over claims made; recall: required facts covered over required facts
- **Why this scene is needed:** One score can hide a failure the other shows.
- **Explanation sequence:** State that precision asks, of everything the answer claims, how much is supported, so its denominator is the number of distinct claims made; state that recall asks, of everything the answer was required to contain, how much is present, so its denominator is the number of required facts; say the same answer is counted against each denominator and the two can differ.
- **Reasoning to communicate:** Different denominators answer different questions, so neither number can stand in for the other.
- **Example requirement:** None required. A new analogy is optional after the explanation. No red-items-in-a-box opening, mini-story, invented person, calculation or rhetorical question as the opening.
- **Link from the preceding scene:** none (opens the video; the presenter has named the topic and the decision)
- **Question or transition into the next scene:** Precision first.
- **Visual teaching purpose (not a layout):** Two ratio bars drawn from one answer: claims made, which is the precision denominator, and required facts, which is the recall denominator.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s2: Precision

- **Teaching objective:** Define precision.
- **Main concept:** precision
- **Why this scene is needed:** First measure.
- **Explanation sequence:** Define a claim as one checkable statement; say duplicates count once; precision is supported claims divided by distinct claims made; say what a low precision shows (invented or unsupported content); no arithmetic yet beyond naming the ratio.
- **Reasoning to communicate:** Denominator is what the answer said.
- **Example requirement:** A generic answer with claim chips; no arithmetic and no case.
- **Link from the preceding scene:** The previous scene asked what to count.
- **Question or transition into the next scene:** Recall is counted on the other side.
- **Visual teaching purpose (not a layout):** A fraction with numerator and denominator highlighted on a tally.
- **Evidence references:** V6-C2, V7-C3
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s3: Recall

- **Teaching objective:** Define recall.
- **Main concept:** recall
- **Why this scene is needed:** Second measure.
- **Explanation sequence:** Define required facts fixed before the run; recall is required facts covered divided by required facts; say a low recall shows omissions; give the preprint's point that precision-only evaluation overlooks recall, and its limit.
- **Reasoning to communicate:** Denominator is what the gold set holds.
- **Example requirement:** The same generic answer, now against a list of required facts.
- **Link from the preceding scene:** The previous scene named what precision lacks.
- **Question or transition into the next scene:** Why one number is not enough.
- **Visual teaching purpose (not a layout):** The same tally viewed from the gold-set side.
- **Evidence references:** V7-C1, V7-C3
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s4: Why neither is enough

- **Teaching objective:** Show the trade-off.
- **Main concept:** precision and recall trade-off
- **Why this scene is needed:** Prevents a single-number reading.
- **Explanation sequence:** Show an answer with high precision and low recall (careful, incomplete) and one with high recall and low precision (complete, with inventions) using generic counts; say which failure matters depends on what the answer is for; an analogy is optional after this explanation.
- **Reasoning to communicate:** Each measure is blind to the other's failure.
- **Example requirement:** Two generic answers with illustrative counts; no case.
- **Link from the preceding scene:** The previous scene asked why both.
- **Question or transition into the next scene:** Question: what does it look like on a real run?
- **Visual teaching purpose (not a layout):** A two-by-two quadrant with the two answers placed.
- **Evidence references:** V6-C2
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s5: Scoring the first answer

- **Teaching objective:** Score the first illustrative answer with the proposed counting rule, step by step.
- **Main concept:** worked scoring
- **Why this scene is needed:** The reusable skill.
- **Explanation sequence:** Say the course counts two different sets because an answer is free text: precision counts supported claims among the claims the answer makes; recall counts required facts matched among the required facts. The classification definition (S35) supplies the formulas for classified items; the counting rule for answers is the course's proposal (13), not a published standard and not the preprint's rule. Four answerable required facts from a labelled fictional extract, a different extract from Video 6's, with no unavailable item: F1 loss date, F2 applicable policy section, F3 the required approval step (critical), F4 appeal window. Answer A makes three distinct claims: two match F1 and F2 and one is invented. Precision is 2/3 and recall is 2/4. Name the omissions F3 and F4.
- **Reasoning to communicate:** Each number is read from the rule: supported claims over distinct claims made, required facts matched one-to-one over required facts.
- **Example requirement:** First insurer example, labelled illustrative and fictional; counts from the proposal in 13, script-checked: precision 2/3, recall 2/4. Video 6's unavailable item does not appear here; under 13 a correct statement that evidence is unavailable would count as a matched fact.
- **Link from the preceding scene:** The previous scene placed answers on a quadrant.
- **Question or transition into the next scene:** Question: what happens when the prompt changes?
- **Visual teaching purpose (not a layout):** Tally to fractions to percentages built step by step.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s6: Scoring a second answer on the same facts

- **Teaching objective:** Score a second answer on the same four required facts and compare.
- **Main concept:** comparing runs
- **Why this scene is needed:** Shows scores as evidence for a change.
- **Explanation sequence:** Answer B makes three distinct claims, all supported, matching F1, F2 and F4, with no extra assertion. Precision is 3/3 and recall is 3/4. Say B looks better on both numbers and still omits F3, the critical approval step, so the release decision is not settled by the percentages. The scoring rule is the illustrative rule in 13. Both answers omit the critical F3, so under the proposal both must be revised before release.
- **Reasoning to communicate:** A change in score is evidence only if the runs are comparable.
- **Example requirement:** Second illustrative answer on the same facts, labelled; counts script-checked: precision 3/3, recall 3/4.
- **Link from the preceding scene:** The previous scene produced a first score.
- **Question or transition into the next scene:** Question: how good is good enough?
- **Visual teaching purpose (not a layout):** Two score cards with deltas.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s7: The counting rule, critical omissions and a pass mark

- **Teaching objective:** State the proposed counting rule and show a missing mandatory approval can still block release.
- **Main concept:** pass marks as risk decisions
- **Why this scene is needed:** The sheet names pass marks.
- **Explanation sequence:** State the proposed rule briefly (deduplicate claims; one-to-one matching; no half credit for partial answers; extra supported facts count in precision and not in recall; contradictions are unsupported and flagged; an unanswerable item is matched only by saying the evidence is unavailable; an empty denominator is reported, never scored as perfect). State that a missing critical fact blocks release whatever the percentages. Teach the pass mark as a risk decision agreed with the client. Say this is the course's rule from 13, not the preprint's recall and not a published standard.
- **Reasoning to communicate:** A percentage averages over facts of unequal consequence, so critical facts need their own rule. The scoring policy is the course's proposal (G1-15), not a published standard.
- **Example requirement:** Answers A and B with the critical omission F3.
- **Link from the preceding scene:** The previous scene asked how good is enough.
- **Question or transition into the next scene:** Question: what do the scores not cover?
- **Visual teaching purpose (not a layout):** A dial with two limits and a note on who decided.
- **Evidence references:** V7-C8
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s8: What a score does not show

- **Teaching objective:** State limits and regulatory context at a general level.
- **Main concept:** limits and context
- **Why this scene is needed:** Keeps the score honest.
- **Explanation sequence:** Say what a score does not show: whether claims were split sensibly, whether the required facts were the right ones, and what the numbers mean for a regulator; the European opinion is regulatory context that takes a proportionate approach and sets no pass mark taught here.
- **Reasoning to communicate:** A high score can hide one serious error.
- **Example requirement:** None.
- **Link from the preceding scene:** The previous scene asked what scores do not cover.
- **Question or transition into the next scene:** Question: what does a run cost?
- **Visual teaching purpose (not a layout):** A score card with a 'not covered' margin.
- **Evidence references:** V7-C7
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s9: Tokens per run, and the decision

- **Teaching objective:** Add the cost side and close.
- **Main concept:** token tracking per run; improving the prompt
- **Why this scene is needed:** The sheet names token tracking per run.
- **Explanation sequence:** Say usage counts per run are the basis for tracking token cost; say preview and generally available status of evaluation features changes; end on the decision: whether answer A or B can go out as it stands, and what to change in the prompt before the next run.
- **Reasoning to communicate:** Evaluation consumes tokens too.
- **Example requirement:** The case decision: this answer does not yet go to a regulator.
- **Link from the preceding scene:** The previous scene asked about cost.
- **Question or transition into the next scene:** Bridge to Key Takeaways: scene 9 ends on release-or-revise; Key Takeaways restates both denominators, a critical omission blocks, and a pass mark is a client risk decision.
- **Visual teaching purpose (not a layout):** A run ledger of tokens and scores with a decision stamp.
- **Evidence references:** V7-C4, V7-C5
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

## J. Definitions and terminology

- precision (supported claims over distinct claims made)
- recall (required facts matched over required facts)
- critical required fact
- pass mark
- run
- usage fields (tokens per run)

## K. Worked example placement

Scenes five and six score two answers on the same four required facts: A gives precision 2/3 and recall 2/4; B gives precision 3/3 and recall 3/4 and still omits the critical approval step. Counts are illustrative, labelled and script-checked; the counting rule is a proposal (G1-15, see 13).

## L. Reasoning and explanation requirements

Why two measures: precision penalises false and invented claims, recall penalises omissions; a cautious answer scores high on one and low on the other. Why denominators matter: precision divides by what the answer said, recall by what the gold set holds. Why no universal pass mark: the cost of a wrong or missing fact depends on who acts on it.

## M. Misconceptions to address

- A high score means the answer is safe to send.
- Precision and recall can be read as one number.
- A standard sets the pass mark.
- Evaluation is free once the run is done.
- A better percentage on both measures means the answer can be released.

## N. FDE application and decision

**Application.** The engineer reports measured results to the client, agrees a pass mark with them and records what each run cost, rather than saying the output looks good.

**Decision the learner can make afterwards.** Whether this answer can go out as it stands, and what to change in the prompt before the next run.

## O. Limitations and trade-offs

Fact-level scoring depends on how claims are split and on the required facts. The recall preprint's recall is measured against reference facts from retrieved documents and is distinct from the course's convention. The NAIC count is removed from the scenes because the briefs conflict. EIOPA is regulatory context only. The pass mark teaching and the counting rule are program guidance, not a sourced position. Scoring a live run is hands-on work and is never narrated.

## P. Evidence references

| Claim | Scenes | Source | Class | Permitted claim (complete) | Evidence document and anchor | Status | Excluded from narration |
|---|---|---|---|---|---|---|---|
| V6-C2 | s2, s4 | S24 | F | FActScore reports the percentage of atomic facts in a text supported by a reliable knowledge source, considers precision but not recall, and reported 58 percent for ChatGPT on biographies in 2023. | research-brief-claude.md: anchor "percentage of atomic facts supported by a reliable knowledge source" | located, not verified; supported | none |
| V7-C3 | s2, s3 | S35 | C | Google's Machine Learning Crash Course defines precision as TP over TP plus FP and recall as TP over TP plus FN for classified items, using spam classification as its example. | research-brief-chatgpt.md: anchor "precision = TP / (TP + FP) and recall = TP / (TP + FN)" | located, not verified; supported | Any statement that accuracy is undefined for free text; any statement that the page covers answer scoring. |
| V7-C1 | s3 | S25 | F | A 2026 preprint (arXiv 2604.03141, version one) argues that factuality evaluation which checks only precision overlooks recall, meaning whether the generated response covers the relevant facts that should be included. | 04b-Supplementary-Evidence.md: anchor "recall, whether the generated response covers the relevant facts" | located, not verified; supported | That models score better on precision than on recall; the paper's importance weighting; any link to the course counting rule. The paper measures recall against reference facts drawn from retrieved documents, not against a client's gold set. |
| V7-C8 | s7 | S28 | A | Pass marks are taught as risk-based decisions agreed with the client (an academic recommendation); the research found no universal threshold, which is a search limitation and not a finding that none exists. | research-brief-claude.md: anchor "Teach pass marks as risk-based decisions agreed with the client" | supported | none |
| V7-C7 | s8 | S28 | F | The European insurance supervisory opinion takes a proportionate approach to AI governance in insurance. | research-brief-chatgpt.md: anchor "proportionate approach and supplies no universal fact-score cutoff" | located, not verified; partial | That it sets or lacks a numeric fact-score cutoff: the brief's gloss, not a quotation. |
| V7-C4 | s9 | S2 | M | The usage object returns input, cached, output and reasoning token counts and a total, which is the basis for token tracking per run. | research-brief-claude.md: anchor "output_tokens_details.reasoning_tokens and total_tokens" | located, not verified; supported | none |
| V7-C5 | s9 | S4 | M | Microsoft's general availability page lists Cost as Preview and Evaluations as generally available with some evaluators in preview. | research-brief-claude.md: anchor "Cost is Preview and Evaluations is" | located, not verified; supported | none |

Class key: F reported fact (a brief or a delegate-read primary page states it; not independently verified), M Microsoft product fact, C established conceptual explanation, A academic recommendation, L search limitation or lesson note (not a claim). Located means the anchor was found in one paragraph; it does not mean verified. Illustrative and hypothetical items are listed in `07-Case-Study-Strategy.md`. The complete record of every factual claim is in `15-Claim-Records.md`.

## Q. Proposed Key Takeaways (points to be made, not wording)

- Precision checks what was said; recall checks what was needed.
- Both are needed.
- A pass mark is a risk decision agreed with the client.
- Track tokens for each run.

The animated outro is a separate asset titled exactly "Key Takeaways", of 65 to 88 spoken words, introducing nothing new and repeating no earlier recap. No outro script is written in this phase.

## R. Indicative duration and word budget

| Part | Words | Minutes at 144 wpm | Rule |
|---|---|---|---|
| Main teaching (9 scenes) | 1285 | 8:55 | target 1,152 to 1,440 words; 130 words minimum per scene |
| Presenter introduction | 65 to 88 | 0:32 | separate asset |
| Key Takeaways outro | 65 to 88 | 0:32 | separate asset |
| Assembled (indicative) | 1437 | 9:59 | twelve minutes is the maximum; advise above ten |

Planned from scene budgets. Actual timing is measured only after a voiced build, which is after Gate 2. Nothing is added to reach a duration.

## S. Dependencies and unresolved questions

- **Decisions carried:** W1-23.
- Pass mark guidance is program guidance (gap G7).
- NAIC count conflict (25 vs 30).
- **Product facts** carry a recording-date check (W1-19).
- **Independence:** the video does not depend on any other video to make sense; any idea it needs is defined inside it.

## T. Academic QC criteria

- [ ] The opening establishes the concept before any case, number, conversation or incident.
- [ ] Every term is defined before it is used, inside this video.
- [ ] Each scene gives a reason for its point, not only the point.
- [ ] The worked example appears after the concept it applies and is labelled illustrative.
- [ ] Every factual statement traces to a registered source with a located passage, or is classed conceptual or illustrative.
- [ ] No overstated causation, no invented figures, no named client facts beyond the master sheet.
- [ ] No reference to another video, a webinar, a reviewer or planning.
- [ ] The decision the learner can make is stated and follows from the scenes.
- [ ] Hands-on and Mentored Learning Session work is prepared for, never narrated.
- [ ] Main teaching words lie within 1,152 to 1,440 and no scene is under 130; nothing is padded.
- [ ] The misconception "A high score means the answer is safe to send." is addressed.
- [ ] The misconception "Precision and recall can be read as one number." is addressed.
