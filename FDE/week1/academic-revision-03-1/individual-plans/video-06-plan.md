# Video 6 plan: Why a Fluent Answer Can Still Be Wrong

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
  text: Evaluating LLM outputs as a conceptual topic of Week 1 (the sheet lists its content under Hands-on only)
claims:
- id: V6-C1
  kind: factual
  text: A published survey of hallucination in language models separates factuality hallucination, a discrepancy between generated content and verifiable real-world facts, from faithfulness hallucination.
  source: S23
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: discrepancy between generated content and verifiable real-world facts
- id: V6-C1b
  kind: factual
  text: The same survey describes faithfulness hallucination as a divergence of generated content from the user's input or a lack of self-consistency.
  source: S23
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: divergence of generated content from user input or the lack of self-consistency
- id: V6-C6
  kind: lesson
  text: In this course a gold set is verified reference material against which responses are judged, defined before the run and sampled across ordinary, conflicting and unanswerable cases.
- id: V6-C2
  kind: factual
  text: FActScore reports the percentage of atomic facts in a text supported by a reliable knowledge source, considers precision but not recall, and reported 58 percent for ChatGPT on biographies in 2023.
  source: S24
  doc: FDE/week1/research/research-brief-claude.md
  anchor: percentage of atomic facts supported by a reliable knowledge source
- id: V6-C3
  kind: factual
  text: Microsoft's Well-Architected guidance says evaluation and testing are coupled in actual implementation.
  source: S26
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: Both practices are coupled in actual implementation
- id: V6-I1
  kind: illustrative
  text: worked example figures and dialogue are illustrative and labelled; no real client facts
```

## A. Video title

Why a Fluent Answer Can Still Be Wrong. Working title in Revision 02 and earlier: Why a Fluent Answer Can Still Be Wrong.

## B. Primary learning objective

After the video the learner can separate fluency, factual accuracy and source support, split an answer into checkable claims, check claims against the material and required facts against the answer, and name each finding as a contradiction, an unsupported addition, an omitted required fact or a question whose right answer is that evidence is unavailable.

## C. Secondary learning objectives

- Explain why fluent is not the same as accurate or supported.
- Distinguish two kinds of hallucination: conflict with the world, and departure from the supplied material.
- Say that a statement can be unsupported by the material and still true outside it.
- Define a set of verified facts, say what makes a fact checkable and say why no size is stated.
- Check in both directions and name the four findings; the mapping to the sheet's labels (correct, wrong, made up, not found) is the course's convention (G1-15).
- Say why checking happens before an answer is shared, and who signs.

## D. Curriculum mapping

| Sheet item | Topic title | Subtopic (exact) | Mapping |
|---|---|---|---|
| none | no conceptual topic in the sheet |  | see amendment below |

Learning outcomes served: 4. See `02-Curriculum-Traceability.md` for the wording.

Proposed amendments this video relies on (proposals only, never counted as a mapping):

| Id | Carried by | Proposal |
|---|---|---|
| P1 | W1-23 | Evaluating LLM outputs as a conceptual topic of Week 1 (the sheet lists its content under Hands-on only) |

## E. Expected prerequisite knowledge

Knows what a model call and a prompt are. Needs no other video.

## F. What the learner should understand after the video

A model produces text that is likely, not text that is checked. An answer can be fluent and false, or faithful to a document that is itself wrong. A gold set of verified facts lets the answer be checked claim by claim, in two directions: is each claim supported, and is each needed fact present.

## G. Opening teaching approach

Concept first, grounded in a learner need, risk or constraint that belongs to the topic. Presenter introduction (a separate planning intention): it names the topic, why a fluent answer can still be wrong, and the professional decision: what to do with each finding when an answer is checked against supplied facts. First teaching scene (a different intention): it separates fluency, factual accuracy and source support as three properties of an answer, before any false statement is introduced. It does not repeat the introduction. Ground: the risk of sending an answer because it reads well. A new analogy is optional and, if used, comes after the explanation; none is required. The opening is not a mini-story, an invented person, a generic object, a calculation or a rhetorical question. First visual: one sentence with three independent marks First permissible application: scene 5 is the first insurer exercise: an illustrative document and four required facts.

Two distinct planning intentions are recorded in the text above. The presenter introduction is a separate asset of 65 to 88 spoken words that names the topic and the professional decision; the first teaching scene explains the mechanism and why it matters and does not repeat it. Neither is written in this phase. The first-scene resolution is put to reviewers as G1-16 and the bridge into Key Takeaways as G1-17.

## H. Conceptual progression

fluent, accurate and supported are different -> two kinds of hallucination -> unsupported is not the same as false -> four kinds of finding -> a set of verified facts (the insurer exercise) -> splitting an answer into claims -> checking in both directions -> limits, ownership and sign-off -> the decision.

## I. Scene-by-scene academic breakdown

| Scene | Title | Teaching objective | Main concept | Est. words | Est. seconds |
|---|---|---|---|---|---|
| s1 | Fluent, accurate and supported are different | Separate three properties of an answer: how fluent it is, whether it is factually accurate, and whether the supplied material supports it. | fluency, factual accuracy and source support as three independent properties | 135 | 56.2 |
| s2 | Two kinds of hallucination | Define factuality and faithfulness hallucination. | factuality hallucination; faithfulness hallucination | 145 | 60.4 |
| s3 | A statement can be unsupported and still true | Introduce the false statement and the unsupported statement, and show how they differ. | false statement versus unsupported statement | 140 | 58.3 |
| s4 | Four kinds of finding | Name the four findings a check can produce. | contradiction; unsupported addition; omitted required fact; correct answer is that evidence is unavailable | 140 | 58.3 |
| s5 | The insurer exercise: a set of verified facts | Build a small set of verified facts for an illustrative insurer document. | gold set: verified reference facts defined before the run | 145 | 60.4 |
| s6 | Splitting an answer into claims | Split one illustrative answer into atomic claims. | atomic claims | 150 | 62.5 |
| s7 | Checking in both directions | Check each claim against the material, then each required fact against the answer. | the two directions of the check | 150 | 62.5 |
| s8 | Limits, ownership and sign-off | State the limits of the method and who signs. | limits of checking; ownership; sign-off | 140 | 58.3 |
| s9 | Decision: what to do with each finding | Decide the action for each finding in the illustrative answer. | turning findings into actions | 135 | 56.2 |

### Scene s1: Fluent, accurate and supported are different

- **Teaching objective:** Separate three properties of an answer: how fluent it is, whether it is factually accurate, and whether the supplied material supports it.
- **Main concept:** fluency, factual accuracy and source support as three independent properties
- **Why this scene is needed:** An answer that reads well is often sent on for that reason alone.
- **Explanation sequence:** Define fluency as how well the text reads; factual accuracy as agreement with the real world; source support as agreement with the material the model was given; say each can be present without the others; say a check has to name which property it tests.
- **Reasoning to communicate:** A model produces text that is likely, not text that has been checked, so fluency tells nothing about the other two properties.
- **Example requirement:** None required. A new analogy is optional after the explanation. No incident, invented person, calculation or rhetorical question as the opening.
- **Link from the preceding scene:** none (opens the video; the presenter has named the topic and the decision)
- **Question or transition into the next scene:** Each property needs its own check.
- **Visual teaching purpose (not a layout):** One sentence with three independent marks: reads well, true in the world, supported by the supplied material.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s2: Two kinds of hallucination

- **Teaching objective:** Define factuality and faithfulness hallucination.
- **Main concept:** factuality hallucination; faithfulness hallucination
- **Why this scene is needed:** The two kinds need different checks.
- **Explanation sequence:** State the survey's two categories and what each is measured against: real-world facts for factuality, the user's input or the model's own consistency for faithfulness; say the survey is a taxonomy and not an experiment.
- **Reasoning to communicate:** The two kinds fail against different references, which is why the check must name its reference.
- **Example requirement:** A generic document and a generic question; no case.
- **Link from the preceding scene:** The previous scene separated three properties.
- **Question or transition into the next scene:** Can a statement be unsupported and still true?
- **Visual teaching purpose (not a layout):** Two reference arrows from one answer: to real-world facts, and to the supplied material.
- **Evidence references:** V6-C1, V6-C1b
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s3: A statement can be unsupported and still true

- **Teaching objective:** Introduce the false statement and the unsupported statement, and show how they differ.
- **Main concept:** false statement versus unsupported statement
- **Why this scene is needed:** The learner needs both directions of the check before any scoring.
- **Explanation sequence:** Show a statement the supplied material contradicts; show a statement the material does not mention and that may be true outside it; say the second is unsupported by the material, not necessarily false, and still needs a decision.
- **Reasoning to communicate:** Source support asks whether the supplied material backs a statement; it does not decide truth outside the material.
- **Example requirement:** Generic document and statements; no case.
- **Link from the preceding scene:** The previous scene asked whether unsupported means false.
- **Question or transition into the next scene:** How many kinds of finding are there?
- **Visual teaching purpose (not a layout):** A document box with statements inside, outside and against it.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s4: Four kinds of finding

- **Teaching objective:** Name the four findings a check can produce.
- **Main concept:** contradiction; unsupported addition; omitted required fact; correct answer is that evidence is unavailable
- **Why this scene is needed:** A check that returns only right or wrong hides what to do next.
- **Explanation sequence:** Define a contradiction (the answer conflicts with the material); an unsupported addition (a claim the material does not contain); an omitted required fact (something the answer needed and lacks); and an unanswerable question, where the correct answer is that the evidence is unavailable. Name the four findings in plain terms: incorrect (contradiction), unsupported (an addition the material does not contain), missing (an omitted required fact) and explicitly unavailable (the correct answer is that the evidence is unavailable).
- **Reasoning to communicate:** Each finding has a different fix, so naming it is the first step of fixing it.
- **Example requirement:** Generic document and four statements; no case.
- **Link from the preceding scene:** The previous scene separated false from unsupported.
- **Question or transition into the next scene:** What do we need to run the check on a real document?
- **Visual teaching purpose (not a layout):** Four finding labels each attached to a short statement.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s5: The insurer exercise: a set of verified facts

- **Teaching objective:** Build a small set of verified facts for an illustrative insurer document.
- **Main concept:** gold set: verified reference facts defined before the run
- **Why this scene is needed:** The check needs a fixed reference to judge against.
- **Explanation sequence:** Introduce a short fictional extract, labelled fictional, from one of the document types the sheet names (a process note); write four required facts from it, one of which the extract does not contain, so the correct answer is that the evidence is unavailable; say the set is fixed before the run, and that sampling it across ordinary, conflicting and unanswerable cases is this course's choice, not a published rule; state no minimum size and no claim about what guidance exists.
- **Reasoning to communicate:** A reference fixed beforehand cannot be shaped by the answer it judges.
- **Example requirement:** First insurer exercise. A labelled fictional extract and four illustrative facts; no model was run. Video 7 uses a different extract and four answerable facts, so the two exercises are separate and no item is shared.
- **Link from the preceding scene:** The previous scene named four kinds of finding.
- **Question or transition into the next scene:** How is an answer split so each part can be checked?
- **Visual teaching purpose (not a layout):** A document with four fact tags, one marked unavailable.
- **Evidence references:** V6-C6
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s6: Splitting an answer into claims

- **Teaching objective:** Split one illustrative answer into atomic claims.
- **Main concept:** atomic claims
- **Why this scene is needed:** Only a single claim can be supported or not.
- **Explanation sequence:** Take the illustrative answer; split it into separate claims; say a claim is the smallest statement that can be checked alone; say the splitting rule must be written down, because different splits give different counts.
- **Reasoning to communicate:** The unit of checking decides the numbers later, so it is fixed first.
- **Example requirement:** Illustrative answer, labelled; no model was run.
- **Link from the preceding scene:** The previous scene fixed the required facts.
- **Question or transition into the next scene:** Now check the claims against the facts, and the facts against the claims.
- **Visual teaching purpose (not a layout):** An answer broken into claim chips beside the four fact tags.
- **Evidence references:** V6-C2
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s7: Checking in both directions

- **Teaching objective:** Check each claim against the material, then each required fact against the answer.
- **Main concept:** the two directions of the check
- **Why this scene is needed:** One direction alone misses the other kind of failure.
- **Explanation sequence:** Direction one, answer to material: label each claim supported, contradicted or unsupported. Direction two, facts to answer: mark each required fact present or omitted, and the unanswerable item as correctly marked unavailable or wrongly filled. Show the four findings appearing.
- **Reasoning to communicate:** Claims that are wrong and facts that are missing are different failures found by different directions.
- **Example requirement:** The illustrative claims and facts from the previous scenes.
- **Link from the preceding scene:** The previous scene produced claims and facts.
- **Question or transition into the next scene:** Who is responsible for what the check finds?
- **Visual teaching purpose (not a layout):** Arrows running both ways between claim chips and fact tags, findings labelled.
- **Evidence references:** V6-C2
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s8: Limits, ownership and sign-off

- **Teaching objective:** State the limits of the method and who signs.
- **Main concept:** limits of checking; ownership; sign-off
- **Why this scene is needed:** A check that nobody owns does not stop a bad answer.
- **Explanation sequence:** Say evaluation and testing are coupled in Microsoft's architecture guidance; say a gold set covers only what it contains; say a named person signs the version that goes out; say real incidents of unchecked output exist and that the lesson works through the insurer exercise instead of reciting them (an optional single sentence is a reviewer's choice, G1-09).
- **Reasoning to communicate:** Ownership turns findings into action.
- **Example requirement:** None.
- **Link from the preceding scene:** The previous scene produced findings.
- **Question or transition into the next scene:** What do we do with each finding?
- **Visual teaching purpose (not a layout):** A sign-off step after the check with a named owner field.
- **Evidence references:** V6-C3
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s9: Decision: what to do with each finding

- **Teaching objective:** Decide the action for each finding in the illustrative answer.
- **Main concept:** turning findings into actions
- **Why this scene is needed:** The video's decision.
- **Explanation sequence:** Map the findings to actions: a contradiction is corrected from the material; an unsupported addition is removed or sourced; an omitted fact is added or the prompt changed; an unanswerable item is left as evidence unavailable and never filled; say a person signs before anything is shared.
- **Reasoning to communicate:** Each action follows from the kind of finding.
- **Example requirement:** The insurer answer, corrected in the illustrative example.
- **Link from the preceding scene:** The previous scene named ownership.
- **Question or transition into the next scene:** Bridge to Key Takeaways: scene 9 ends on acting on each kind of finding with a named signer; Key Takeaways restates check both ways, name the finding, a person signs.
- **Visual teaching purpose (not a layout):** Four findings with an action each, ending on the signed version.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

## J. Definitions and terminology

- fluency, factual accuracy, source support
- hallucination (factuality and faithfulness kinds)
- claim, atomic fact
- gold set (verified required facts)
- contradiction, unsupported addition, omitted required fact, evidence unavailable
- evaluation versus testing

## K. Worked example placement

Scenes five to seven build one worked check on an illustrative insurer document: four required facts (one unanswerable), an illustrative answer split into claims, and a walkthrough in both directions. Illustrative and labelled; no model was run.

## L. Reasoning and explanation requirements

Why two directions: checking claims against facts finds what is false or invented, while checking facts against the answer finds what is missing; either alone gives a false sense of safety. Why atomic facts: a sentence mixing a true and a false part cannot be scored honestly.

## M. Misconceptions to address

- A fluent answer is probably right.
- If every claim is true the answer is complete.
- Unsupported means false.
- Evaluation replaces software testing.

## N. FDE application and decision

**Application.** The engineer will not let an output reach a client or a regulator unchecked, and can explain the check in terms the client's reviewer accepts.

**Decision the learner can make afterwards.** What to do with a wrong claim, a made-up claim and a missing fact, and who signs the version that goes out.

## O. Limitations and trade-offs

The survey's definitions are now read from the paper (a published taxonomy; the arXiv version of November 2024 is outside the evidence window and needs a recency decision, G1-08). FActScore's 58 percent describes 2023 biographies and is not a rate for today's models. The research search retrieved no guidance on gold set size; that is a limit of the search, so the video states neither a size nor that no guidance exists (W1-16). The four labels are the program's convention (W1-17, G1-15). The court case and the consulting report are optional and used in no scene (G1-09). Outcome four is not in the sheet's conceptual topics (P1, W1-23).

## P. Evidence references

| Claim | Scenes | Source | Class | Permitted claim (complete) | Evidence document and anchor | Status | Excluded from narration |
|---|---|---|---|---|---|---|---|
| V6-C1 | s2 | S23 | F | A published survey of hallucination in language models separates factuality hallucination, a discrepancy between generated content and verifiable real-world facts, from faithfulness hallucination. | 04b-Supplementary-Evidence.md: anchor "discrepancy between generated content and verifiable real-world facts" | located, not verified; supported | none |
| V6-C1b | s2 | S23 | F | The same survey describes faithfulness hallucination as a divergence of generated content from the user's input or a lack of self-consistency. | 04b-Supplementary-Evidence.md: anchor "divergence of generated content from user input or the lack of self-consistency" | located, not verified; supported | none |
| V6-C6 | s5 | S45 | A | In this course a gold set is verified reference material against which responses are judged, defined before the run and sampled across ordinary, conflicting and unanswerable cases. | research-brief-chatgpt.md: anchor "verified reference material against which responses are judged" | supported | Any size or minimum; the claim that no guidance exists; attribution to S35. Course definition. The brief cites OpenAI evaluation guidance and FActScore for the idea; this is not a quotation from either and not from the classification page S35. |
| V6-C2 | s6, s7 | S24 | F | FActScore reports the percentage of atomic facts in a text supported by a reliable knowledge source, considers precision but not recall, and reported 58 percent for ChatGPT on biographies in 2023. | research-brief-claude.md: anchor "percentage of atomic facts supported by a reliable knowledge source" | located, not verified; supported | none |
| V6-C3 | s8 | S26 | F | Microsoft's Well-Architected guidance says evaluation and testing are coupled in actual implementation. | research-brief-chatgpt.md: anchor "Both practices are coupled in actual implementation" | located, not verified; partial | Distinct datasets for the two is not stated in any brief. |

Class key: F reported fact (a brief or a delegate-read primary page states it; not independently verified), M Microsoft product fact, C established conceptual explanation, A academic recommendation, L search limitation or lesson note (not a claim). Located means the anchor was found in one paragraph; it does not mean verified. Illustrative and hypothetical items are listed in `07-Case-Study-Strategy.md`. The complete record of every factual claim is in `15-Claim-Records.md`.

## Q. Proposed Key Takeaways (points to be made, not wording)

- Fluent is not factual.
- Check claims against verified facts and facts against the answer.
- Name what is wrong, made up and missing.
- A named person signs before anything is shared.

The animated outro is a separate asset titled exactly "Key Takeaways", of 65 to 88 spoken words, introducing nothing new and repeating no earlier recap. No outro script is written in this phase.

## R. Indicative duration and word budget

| Part | Words | Minutes at 144 wpm | Rule |
|---|---|---|---|
| Main teaching (9 scenes) | 1280 | 8:53 | target 1,152 to 1,440 words; 130 words minimum per scene |
| Presenter introduction | 65 to 88 | 0:32 | separate asset |
| Key Takeaways outro | 65 to 88 | 0:32 | separate asset |
| Assembled (indicative) | 1432 | 9:57 | twelve minutes is the maximum; advise above ten |

Planned from scene budgets. Actual timing is measured only after a voiced build, which is after Gate 2. Nothing is added to reach a duration.

## S. Dependencies and unresolved questions

- **Decisions carried:** W1-23.
- Definitions of the two kinds are the brief's gloss (gap G6).
- Gold set design evidence is practitioner material (gap G5).
- W1-26 decides whether the two incidents are named.
- Unresolved (V6-C6): Course definition. The brief cites OpenAI evaluation guidance and FActScore for the idea; this is not a quotation from either and not from the classification page S35.
- Unresolved (V6-C3): Distinct datasets for the two is not stated in any brief.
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
- [ ] The misconception "A fluent answer is probably right." is addressed.
- [ ] The misconception "If every claim is true the answer is complete." is addressed.
