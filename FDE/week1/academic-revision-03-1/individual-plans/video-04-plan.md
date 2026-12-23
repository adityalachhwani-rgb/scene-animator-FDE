# Video 4 plan: From Symptom to Testable Hypothesis

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched. Describes what the video teaches and why. It contains no narration wording and no storyboard.

The `refs` block below is the machine-readable evidence and curriculum mapping read by `scripts/evidence.py`. Only exact master sheet wording is entered as a topic mapping; proposals sit apart under `amendments` and settle nothing.

```refs
schema: fde-refs-1
register: FDE/week1/academic-revision-03-1/04-Source-and-Evidence-Register.md
topics:
- n: 2
  title: Client discovery
  subtopics:
  - symptoms vs root causes
outcomes:
- 3
open_decisions:
- G1-04b
- W1-13
amendments:
- id: P4
  open_decision: G1-04b
  text: problem hypothesis and open questions as subtopics of Client discovery
claims:
- id: V4-C1
  kind: factual
  text: Card argued in 2017, in healthcare root cause analysis, that the Five Whys so grossly oversimplifies problem exploration that it should not be used at all.
  source: S17
  doc: FDE/week1/research/research-brief-claude.md
  anchor: so grossly oversimplifies the process of problem exploration
- id: V4-C2
  kind: factual
  text: A UK government digital blog reported that an assumed bottleneck varied by setting.
  source: S18
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: an assumed bottleneck varied by setting
- id: V4-I1
  kind: illustrative
  text: worked example figures and dialogue are illustrative and labelled; no real client facts
```

## A. Video title

From Symptom to Testable Hypothesis. Working title in Revision 02 and earlier: From Symptom to Testable Hypothesis.

## B. Primary learning objective

After the video the learner can separate what was observed from what was told and assumed, trace a symptom toward candidate causes, and write a hypothesis that states what evidence would support it and what would refute it.

## C. Secondary learning objectives

- Define symptom, root cause, observation, assumption and hypothesis.
- Use the Five Whys as a habit, say that five is not fixed and say what a single chain misses.
- Write a falsifiable hypothesis: comparable records, the same period, and the findings that would support it and the findings that would weaken it.
- Tell a written process rule apart from a measured delay.
- Record confidence, open questions and who verifies.
- State, at the doorway only, what discovery hands to a prompt.

## D. Curriculum mapping

| Sheet item | Topic title | Subtopic (exact) | Mapping |
|---|---|---|---|
| Topic 2 | Client discovery | symptoms vs root causes | exact sheet wording |

Learning outcomes served: 3. See `02-Curriculum-Traceability.md` for the wording.

Proposed amendments this video relies on (proposals only, never counted as a mapping):

| Id | Carried by | Proposal |
|---|---|---|
| P4 | G1-04b | problem hypothesis and open questions as subtopics of Client discovery |

## E. Expected prerequisite knowledge

Can reason about causes. Needs no prior video; request versus problem is restated.

## F. What the learner should understand after the video

A symptom is what is observed; a suspected cause is a claim about why and needs evidence; a root cause is the cause whose removal removes the symptom. Several causes can sit behind one symptom. A hypothesis is a claim about a cause that can be tested, and a good one names the comparable records and the findings that would weaken it.

## G. Opening teaching approach

Concept first, grounded in a learner need, risk or constraint that belongs to the topic. Presenter introduction (a separate planning intention): it names the topic, moving from a symptom to a testable hypothesis, and the professional decision: what goes into the prompt as established context and what stays out. First teaching scene (a different intention): it explains the difference between an observable symptom and a suspected cause, and why a suspected cause is a claim that needs evidence. It does not repeat the introduction. Ground: the risk of treating the first suspected cause as fact and building against it. A new analogy is optional and, if used, comes after the explanation; none is required. The opening is not a mini-story, an invented person, a generic object, a calculation or a rhetorical question. First visual: one symptom linked to several suspected causes, each marked not yet evidenced First permissible application: scene 5 writes a falsifiable hypothesis on a generic case; scene 6 is the first insurer example, in conditional statements.

Two distinct planning intentions are recorded in the text above. The presenter introduction is a separate asset of 65 to 88 spoken words that names the topic and the professional decision; the first teaching scene explains the mechanism and why it matters and does not repeat it. Neither is written in this phase. The first-scene resolution is put to reviewers as G1-16 and the bridge into Key Takeaways as G1-17.

## H. Conceptual progression

what was seen, told and assumed -> symptom and root cause -> asking why -> where one chain falls short -> the hypothesis form -> worked application to the insurer -> written rule versus measured delay -> confidence, open questions and verification -> what goes toward a prompt.

## I. Scene-by-scene academic breakdown

| Scene | Title | Teaching objective | Main concept | Est. words | Est. seconds |
|---|---|---|---|---|---|
| s1 | Symptom and suspected cause | Distinguish an observable symptom from a suspected cause and say a cause is a claim that needs evidence. | symptom versus suspected cause | 135 | 56.2 |
| s2 | Seen, told and assumed | Separate three kinds of statement: observed, reported and assumed. | observation, report, assumption | 130 | 54.2 |
| s3 | Asking why | Teach the Five Whys as a habit and its origin purpose. | Five Whys | 135 | 56.2 |
| s4 | Where one chain falls short | Show the limit of a single chain. | branching causes | 140 | 58.3 |
| s5 | What a falsifiable hypothesis says | Write a hypothesis that can be tested and could be wrong. | testable hypothesis | 145 | 60.4 |
| s6 | Worked application: slow claims | Write one hypothesis for the case. | hypothesis for the insurer's delay | 155 | 64.6 |
| s7 | A written rule is not a measured delay | Separate documented process from observed behaviour. | rule versus measurement | 140 | 58.3 |
| s8 | Confidence, open questions and who verifies | Record the state of the hypothesis. | confidence and open questions | 145 | 60.4 |
| s9 | From findings to a prompt | Name what discovery contributes to a prompt, at the doorway only. | discovery output as prompt input; discovery as meta-prompting in plain words | 130 | 54.2 |

### Scene s1: Symptom and suspected cause

- **Teaching objective:** Distinguish an observable symptom from a suspected cause and say a cause is a claim that needs evidence.
- **Main concept:** symptom versus suspected cause
- **Why this scene is needed:** A suspected cause treated as fact steers the whole build.
- **Explanation sequence:** Define a symptom as what can be observed and recorded; define a suspected cause as an explanation of why; say one symptom usually has several suspected causes; say a suspected cause is a claim that needs evidence before anything is built on it; define root cause as the cause that, if removed, removes the symptom.
- **Reasoning to communicate:** Removing a sign leaves its cause in place, so the engineer must know which of the two a statement describes.
- **Example requirement:** None required. A new analogy is optional after the explanation. No warning-light analogy, mini-story, invented person, generic object, calculation or rhetorical question as the opening.
- **Link from the preceding scene:** none (opens the video; the presenter has named the topic and the decision)
- **Question or transition into the next scene:** Statements about a case come in grades of evidence.
- **Visual teaching purpose (not a layout):** One symptom node linked to several suspected-cause nodes, each marked not yet evidenced.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s2: Seen, told and assumed

- **Teaching objective:** Separate three kinds of statement: observed, reported and assumed.
- **Main concept:** observation, report, assumption
- **Why this scene is needed:** Evidence has grades, and a report is someone else's observation.
- **Explanation sequence:** Define each; sort statements about a generic slow service into the three; say a suspected cause is an assumption until evidence supports it.
- **Reasoning to communicate:** A report is an observation by someone else, and an assumption is neither.
- **Example requirement:** A generic slow service; no case.
- **Link from the preceding scene:** The previous scene said a suspected cause needs evidence.
- **Question or transition into the next scene:** Asking why moves from a symptom toward causes.
- **Visual teaching purpose (not a layout):** Three bins receiving statements as they are read.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 130 words, about 54.2 seconds at 2.4 words a second (estimate)

### Scene s3: Asking why

- **Teaching objective:** Teach the Five Whys as a habit and its origin purpose.
- **Main concept:** Five Whys
- **Why this scene is needed:** Gives a method for moving toward causes.
- **Explanation sequence:** Describe the habit: ask why of each answer; state five is not fixed; say the technique is a habit for deepening a question.
- **Reasoning to communicate:** Stopping rule: stop when the next why leaves the team's control or lacks evidence.
- **Example requirement:** The familiar fault walked through.
- **Link from the preceding scene:** The previous scene asked how to move toward cause.
- **Question or transition into the next scene:** Question: what can a single chain miss?
- **Visual teaching purpose (not a layout):** A vertical chain of why boxes with a stop marker.
- **Evidence references:** V4-C1
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s4: Where one chain falls short

- **Teaching objective:** Show the limit of a single chain.
- **Main concept:** branching causes
- **Why this scene is needed:** Avoids over-trusting one chain.
- **Explanation sequence:** Say Card argued, in healthcare root cause analysis in 2017, that one chain oversimplifies; show two people reaching different causes from one symptom; recommend keeping several candidates open.
- **Reasoning to communicate:** Different starting questions lead down different chains; each is plausible.
- **Example requirement:** The same fault with two chains.
- **Link from the preceding scene:** The previous scene asked what a chain misses.
- **Question or transition into the next scene:** Question: how do we turn candidates into something testable?
- **Visual teaching purpose (not a layout):** A chain splitting into branches with candidate causes labelled.
- **Evidence references:** V4-C1
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s5: What a falsifiable hypothesis says

- **Teaching objective:** Write a hypothesis that can be tested and could be wrong.
- **Main concept:** testable hypothesis
- **Why this scene is needed:** The learning goal of the video.
- **Explanation sequence:** State the form: we think X because Y. Name the comparable records to examine (the same kind of case, the same time period, the same measure). Say what findings would support it and what findings would weaken the preferred explanation. Say who can check and how. Name one alternative cause the same records could show, and what observation would make the preferred explanation weaker.
- **Reasoning to communicate:** Naming the findings that would weaken the explanation, using comparable records over the same period, is what makes the hypothesis testable; a claim nothing could contradict gives no direction.
- **Example requirement:** A generic slow service; no case.
- **Link from the preceding scene:** The previous scene asked how to make candidates testable.
- **Question or transition into the next scene:** Question: how do we apply this form to one concrete slow process?
- **Visual teaching purpose (not a layout):** A hypothesis card with 'supports' and 'refutes' lanes.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s6: Worked application: slow claims

- **Teaching objective:** Write one hypothesis for the case.
- **Main concept:** hypothesis for the insurer's delay
- **Why this scene is needed:** Applies the form to the case.
- **Explanation sequence:** Apply the form to one branch of the insurer's slow claims: write the hypothesis, the comparable records, the same period, and the findings that would support and weaken it, all as conditional statements. No result is stated.
- **Reasoning to communicate:** The choice of branch is a judgement, and the other branches stay open.
- **Example requirement:** First insurer example. Conditional statements only ('if the records showed ...'); no case findings are invented, and every figure is absent or labelled illustrative.
- **Link from the preceding scene:** The previous scene gave the form.
- **Question or transition into the next scene:** Question: how can a process look fine on paper and still be slow?
- **Visual teaching purpose (not a layout):** The branching diagram filled for claims, one branch lit and written out as a card.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 155 words, about 64.6 seconds at 2.4 words a second (estimate)

### Scene s7: A written rule is not a measured delay

- **Teaching objective:** Separate documented process from observed behaviour.
- **Main concept:** rule versus measurement
- **Why this scene is needed:** Prevents accepting documented steps as reality.
- **Explanation sequence:** Contrast a process note that says a step takes a stated time with what records would show; say to ask for the records; do not teach baselines or targets.
- **Reasoning to communicate:** A written rule records intent, a timestamp records what happened.
- **Example requirement:** An illustrative rule and the kind of record that would measure it; no measured timestamps are stated as findings.
- **Link from the preceding scene:** The previous scene produced a hypothesis.
- **Question or transition into the next scene:** Question: what do we do while we are unsure?
- **Visual teaching purpose (not a layout):** Two timelines, planned and observed, overlaid.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s8: Confidence, open questions and who verifies

- **Teaching objective:** Record the state of the hypothesis.
- **Main concept:** confidence and open questions
- **Why this scene is needed:** The master sheet's deliverable includes open questions.
- **Explanation sequence:** Keep three lists apart: observations (seen), hypotheses (suspected, with a confidence level) and missing evidence (to request, with who verifies); say a statement moves between lists only when evidence moves it.
- **Reasoning to communicate:** Mixing the lists is how an assumption hardens into a fact.
- **Example requirement:** The case hypothesis carried forward.
- **Link from the preceding scene:** The previous scene asked what to do while unsure.
- **Question or transition into the next scene:** Question: what from all this goes into a prompt?
- **Visual teaching purpose (not a layout):** Hypothesis card with a confidence bar and an open-questions list.
- **Evidence references:** V4-C2
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s9: From findings to a prompt

- **Teaching objective:** Name what discovery contributes to a prompt, at the doorway only.
- **Main concept:** discovery output as prompt input; discovery as meta-prompting in plain words
- **Why this scene is needed:** Outcome 3 ends at the prompt.
- **Explanation sequence:** Sort the case statements into what goes into the prompt as established context and what stays out as assumption or open question; say discovery hands only the established part to a prompt.
- **Reasoning to communicate:** Putting an assumption into a prompt as context turns it into an instruction.
- **Example requirement:** The case findings sorted into in and out.
- **Link from the preceding scene:** The previous scene produced confidence and open questions.
- **Question or transition into the next scene:** Bridge to Key Takeaways: scene 9 ends on what is established enough to go into a prompt; Key Takeaways restates separating seen, told and assumed.
- **Visual teaching purpose (not a layout):** Findings sorted onto an 'in the prompt' / 'stay out' split.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 130 words, about 54.2 seconds at 2.4 words a second (estimate)

## J. Definitions and terminology

- observation, told, assumption
- symptom
- suspected cause (a claim that needs evidence)
- root cause
- Five Whys (a habit, five not fixed)
- hypothesis
- falsifiable (refutable) test
- open question

## K. Worked example placement

Scene six writes one falsifiable hypothesis for the insurer's slow claims as conditional statements. No finding, duration or count is stated as a result.

## L. Reasoning and explanation requirements

Why a symptom fix fails: removing the sign leaves the cause. Why one chain is not enough: a chain follows one path, and different people following it reach different causes. Why a hypothesis states a refuting result: a claim that nothing could contradict gives no direction for the next piece of evidence.

## M. Misconceptions to address

- Five whys means exactly five questions.
- The first cause found is the root cause.
- A hypothesis is a guess to be defended.
- A documented rule describes what happens.

## N. FDE application and decision

**Application.** The engineer arrives at the next client meeting with a hypothesis the evidence supports so far, the evidence still needed and a list of open questions, rather than a solution.

**Decision the learner can make afterwards.** What goes into the prompt as established context, and what stays out as assumption or open question.

## O. Limitations and trade-offs

Card's critique comes from healthcare root cause analysis and is from 2017 (exception). The MHCLG example is a government digital blog and a single report, not a study. Meta-prompting in the literature means a prompt that generates prompts; the sheet uses it for discovery (W1-13); the video uses plain words. Baselines and target measures are Week 2 and are not taught.

## P. Evidence references

| Claim | Scenes | Source | Class | Permitted claim (complete) | Evidence document and anchor | Status | Excluded from narration |
|---|---|---|---|---|---|---|---|
| V4-C1 | s3, s4 | S17 | F | Card argued in 2017, in healthcare root cause analysis, that the Five Whys so grossly oversimplifies problem exploration that it should not be used at all. | research-brief-claude.md: anchor "so grossly oversimplifies the process of problem exploration" | located, not verified; partial | The brief gives no branching-map recommendation; the original article was not read by any brief. |
| V4-C2 | s8 | S18 | F | A UK government digital blog reported that an assumed bottleneck varied by setting. | research-brief-chatgpt.md: anchor "an assumed bottleneck varied by setting" | located, not verified; partial | The number of authorities and the fieldwork months are only in a table row and are not relied on. |

Class key: F reported fact (a brief or a delegate-read primary page states it; not independently verified), M Microsoft product fact, C established conceptual explanation, A academic recommendation, L search limitation or lesson note (not a claim). Located means the anchor was found in one paragraph; it does not mean verified. Illustrative and hypothetical items are listed in `07-Case-Study-Strategy.md`. The complete record of every factual claim is in `15-Claim-Records.md`.

## Q. Proposed Key Takeaways (points to be made, not wording)

- Separate what was seen, told and assumed.
- A symptom has several candidate causes.
- A hypothesis says what would support it and what would refute it.
- Record confidence and open questions.

The animated outro is a separate asset titled exactly "Key Takeaways", of 65 to 88 spoken words, introducing nothing new and repeating no earlier recap. No outro script is written in this phase.

## R. Indicative duration and word budget

| Part | Words | Minutes at 144 wpm | Rule |
|---|---|---|---|
| Main teaching (9 scenes) | 1255 | 8:43 | target 1,152 to 1,440 words; 130 words minimum per scene |
| Presenter introduction | 65 to 88 | 0:32 | separate asset |
| Key Takeaways outro | 65 to 88 | 0:32 | separate asset |
| Assembled (indicative) | 1407 | 9:46 | twelve minutes is the maximum; advise above ten |

Planned from scene budgets. Actual timing is measured only after a voiced build, which is after Gate 2. Nothing is added to reach a duration.

## S. Dependencies and unresolved questions

- **Decisions carried:** G1-04b, W1-13.
- Card (2017) is an exception source; no in-window critique retrieved.
- MHCLG blog is a single secondary example.
- Unresolved (V4-C1): The brief gives no branching-map recommendation; the original article was not read by any brief.
- Unresolved (V4-C2): The number of authorities and the fieldwork months are only in a table row and are not relied on.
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
- [ ] The misconception "Five whys means exactly five questions." is addressed.
- [ ] The misconception "The first cause found is the root cause." is addressed.
