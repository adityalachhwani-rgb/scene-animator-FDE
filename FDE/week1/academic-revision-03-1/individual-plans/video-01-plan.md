# Video 1 plan: Tokens, Context Windows and Long Documents

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched. Describes what the video teaches and why. It contains no narration wording and no storyboard.

The `refs` block below is the machine-readable evidence and curriculum mapping read by `scripts/evidence.py`. Only exact master sheet wording is entered as a topic mapping; proposals sit apart under `amendments` and settle nothing.

```refs
schema: fde-refs-1
register: FDE/week1/academic-revision-03-1/04-Source-and-Evidence-Register.md
topics:
- n: 1
  title: How LLMs behave in real work
  subtopics:
  - 'long context: cost and lost details'
  - 'documents in the prompt: when it works, when it breaks'
outcomes:
- 1
open_decisions:
- G1-04a
amendments:
- id: P3
  open_decision: G1-04a
  text: how LLMs process information (what a model reads and produces) as a subtopic of topic 1
claims:
- id: V1-C1
  kind: factual
  text: 'Foundry model limits differ by model version: one listed model''s later version has a larger context window than the earlier one.'
  source: S1
  doc: FDE/week1/research/research-brief-claude.md
  anchor: Limits differ by deployment type
- id: V1-C1b
  kind: factual
  text: The maximum output setting is an upper limit on generated output, not a guaranteed output size, and is separate from the context window.
  source: S1
  doc: FDE/week1/research/research-brief-claude.md
  anchor: sets an upper limit, not a guaranteed output size
- id: V1-C2
  kind: factual
  text: Reasoning tokens occupy space in the context window and are billed as output tokens.
  source: S2
  doc: FDE/week1/research/research-brief-claude.md
  anchor: occupy space in the context window and are billed as output tokens
- id: V1-C3
  kind: factual
  text: Liu et al. report that performance is often highest when relevant information is at the beginning or end of the input and degrades in the middle.
  source: S8
  doc: FDE/week1/research/research-brief-claude.md
  anchor: performance is often highest when relevant information occurs at the beginning or end
- id: V1-C4
  kind: factual
  text: A July 2025 vendor technical report on eighteen models holds task complexity constant and varies only input length, and reports degraded performance as input grows.
  source: S9
  doc: FDE/week1/research/research-brief-claude.md
  anchor: experiments hold task complexity constant while varying only the input length
- id: V1-C5
  kind: factual
  text: A May 2026 preprint, version one and not peer reviewed, reports that on reasoning tasks some models perform much worse when the target task sits in the middle of a long context than when it sits at the end, that the effect depends on the model and on the filler text, and that it grows with context length for the models that are vulnerable.
  source: S10
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: the drop grows worse with context length for vulnerable models
  not_permitted: The numerical comparison (88 points, six points, any 32-point or nine-model figure) stays out of learner copy; it was in the ChatGPT brief and is not essential. Not shown for tasks beyond the paper's reasoning benchmarks, nor for any Azure deployment.
- id: V1-C6
  kind: factual
  text: Microsoft and Google guides advise locking factual tasks to the supplied context and giving the model an explicit policy for saying when information is missing.
  source: S33
  doc: FDE/week1/research/research-brief-gemini.md
  anchor: lock factual tasks to supplied context
- id: V1-C7
  kind: factual
  text: For models sold directly by Azure, prompts and completions are not made available to OpenAI or other model providers and are not used to train foundation models without permission.
  source: S5
  doc: FDE/week1/research/research-brief-claude.md
  anchor: are NOT used to train any generative AI foundation models without your permission
- id: V1-I1
  kind: illustrative
  text: worked example figures and dialogue are illustrative and labelled; no real client facts
```

## A. Video title

Tokens, Context Windows and Long Documents. Working title in Revision 02 and earlier: Tokens, Windows and Long Documents.

## B. Primary learning objective

After the video the learner can estimate, in tokens, whether a document and an answer fit in one model request, and can explain why fitting is not the same as the model using what it was given.

## C. Secondary learning objectives

- Say what a language model is for working purposes and what one model call does: text goes in, text comes out, and both are measured in tokens.
- Tell apart three amounts: the input sent, the output room reserved, and the model's output cap, and say the window is shared by input and output.
- State when putting a client document straight into a prompt works and when it breaks.
- Decide between sending a document whole and selecting the parts that can answer the question, and say who must permit the sending.

## D. Curriculum mapping

| Sheet item | Topic title | Subtopic (exact) | Mapping |
|---|---|---|---|
| Topic 1 | How LLMs behave in real work | long context: cost and lost details | exact sheet wording |
| Topic 1 | How LLMs behave in real work | documents in the prompt: when it works, when it breaks | exact sheet wording |

Learning outcomes served: 1. See `02-Curriculum-Traceability.md` for the wording.

Proposed amendments this video relies on (proposals only, never counted as a mapping):

| Id | Carried by | Proposal |
|---|---|---|
| P3 | G1-04a | how LLMs process information (what a model reads and produces) as a subtopic of topic 1 |

## E. Expected prerequisite knowledge

Can code and call an API. Needs no machine learning knowledge. Does not need to have used an LLM.

## F. What the learner should understand after the video

A model reads and writes tokens, not pages. A request has a window shared by input and output, an output cap and a reserved reply that the engineer sets. A long input can fit and still be used badly. Whether to send a document whole is a decision with four ordered conditions, permission first, not a default.

## G. Opening teaching approach

Concept first, grounded in a learner need, risk or constraint that belongs to the topic. Presenter introduction (a separate planning intention): it names the topic, how much text fits in one model request, and the professional decision: send the client's paperwork whole or select what can answer the question, and whether the client permits either. First teaching scene (a different intention): it explains the mechanism: a request has a capacity counted in tokens, shared by the instructions, the document and the reply, and says why that is the first design constraint. It does not repeat the introduction. Ground: the engineer's need to say, before anything is built, whether the client's paperwork can go into one request. A new analogy is optional and, if used, comes after the explanation; none is required. The opening is not a mini-story, an invented person, a generic object, a calculation or a rhetorical question. First visual: the request window as one bar with instruction, document and reserved-reply regions First permissible application: scene 4, a generic token budget, is the first calculation; the insurer's paperwork arrives in scene 9.

Two distinct planning intentions are recorded in the text above. The presenter introduction is a separate asset of 65 to 88 spoken words that names the topic and the professional decision; the first teaching scene explains the mechanism and why it matters and does not repeat it. Neither is written in this phase. The first-scene resolution is put to reviewers as G1-16 and the bridge into Key Takeaways as G1-17.

## H. Conceptual progression

what a call is -> the unit of measure (token) -> the two limits -> a worked budget -> fitting versus finding -> cost and delay of long input -> documents in the prompt, working -> documents in the prompt, breaking -> the case applied and the decision.

## I. Scene-by-scene academic breakdown

| Scene | Title | Teaching objective | Main concept | Est. words | Est. seconds |
|---|---|---|---|---|---|
| s1 | How much text fits in one request | Explain what limits how much text a model can work on in one request and why that is the first design constraint. | request capacity, counted in tokens and shared by the instructions, the document and the reply | 135 | 56.2 |
| s2 | Tokens: the unit of measure | Define token and say why pages and words are the wrong planning unit. | token and tokenisation | 135 | 56.2 |
| s3 | Input, reserved output and the output cap | Distinguish three amounts: the input we send, the output room we reserve, and the model's output cap. | context window shared by input and output; output cap as a separate ceiling; reserved output as the engineer's allowance | 150 | 62.5 |
| s4 | The token budget | Work the budget: the window against instructions, document and reserved output, and the reserved output against the cap. | budgeting a request in tokens | 150 | 62.5 |
| s5 | Fitting is not finding | Explain, with evidence and its limits, that position and amount of text affect use. | long-context reliability: position and length effects | 160 | 66.7 |
| s6 | What long input costs | Show that input length affects cost and delay as well as accuracy. | token cost and latency of long input | 140 | 58.3 |
| s7 | Four conditions for sending a document whole | State four conditions in the order they are checked, each paired with the failure it prevents. | documents in the prompt: when it works | 150 | 62.5 |
| s8 | How each condition fails, and what to do | Name the failure that matches each condition, in the same order, with the response to it. | failure modes: too long, too noisy, answer absent, unpermitted | 145 | 60.4 |
| s9 | The client's paperwork: send whole or select | Apply the conditions to the insurer and reach a decision, including permission. | decision procedure for client documents | 145 | 60.4 |

### Scene s1: How much text fits in one request

- **Teaching objective:** Explain what limits how much text a model can work on in one request and why that is the first design constraint.
- **Main concept:** request capacity, counted in tokens and shared by the instructions, the document and the reply
- **Why this scene is needed:** Without it the engineer cannot say whether a client's paperwork can go into one request at all.
- **Explanation sequence:** State the constraint plainly: one model call is one request in and one response out. Name what enters one request (the instructions, the document, the question and any earlier messages the application chooses to include) and what comes back (the generated reply, which counts as output); say capacity is counted in tokens, defined in the next scene; say the engineer decides what fits, and that whether the document may be sent at all is decided first by the client's permission.
- **Reasoning to communicate:** The model can use only what is inside the request, so capacity bounds what it can read and write. That is why the question comes before any design.
- **Example requirement:** None required. A new analogy is optional after the explanation and is a reviewer's choice. No mini-story, invented person, generic object, calculation or rhetorical question as the opening.
- **Link from the preceding scene:** none (opens the video; the presenter has already named the topic and the decision)
- **Question or transition into the next scene:** The unit that capacity is counted in is the token.
- **Visual teaching purpose (not a layout):** The request window drawn as one bar with instruction, document and reserved-reply regions, the subject itself, filling as each is named.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s2: Tokens: the unit of measure

- **Teaching objective:** Define token and say why pages and words are the wrong planning unit.
- **Main concept:** token and tokenisation
- **Why this scene is needed:** Limits and charges are in tokens; a learner who plans in pages will mis-estimate.
- **Explanation sequence:** Define token; show that the same sentence and the same page give different counts for different text and different models; say count with the model's own tokenizer.
- **Reasoning to communicate:** Why a count, not a rule of thumb: the ratio depends on language, formatting and the model. For this document task the review found no official characters-per-token ratio to teach, so the count comes from the model's own tokenizer (X13); no statement is made about what exists elsewhere.
- **Example requirement:** One short phrase split into tokens, then the same idea in a different kind of text (illustrative, no real tokenizer output claimed).
- **Link from the preceding scene:** The previous scene asked how a request is measured.
- **Question or transition into the next scene:** A request has more than one limit.
- **Visual teaching purpose (not a layout):** Text breaking into token blocks; two kinds of text yielding different block counts.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s3: Input, reserved output and the output cap

- **Teaching objective:** Distinguish three amounts: the input we send, the output room we reserve, and the model's output cap.
- **Main concept:** context window shared by input and output; output cap as a separate ceiling; reserved output as the engineer's allowance
- **Why this scene is needed:** Learners plan an answer the model cannot return, or fill the window and leave no room for it.
- **Explanation sequence:** Define the context window as the total a request can hold; define the output cap as the separate maximum the model may generate, an upper limit and not a promised length; define reserved output as the room the engineer sets aside so the reply is not cut off; say limits are published per model and change. Keep the three apart: the context limit is the whole window, the output cap bounds only what the model generates, and the reserve is the engineer's own allowance set inside both.
- **Reasoning to communicate:** Input and generated text compete for the window, so the reserved output must fit inside the window and under the cap.
- **Example requirement:** Named in words only; numbers wait for the budget scene.
- **Link from the preceding scene:** The previous scene said requests have a size.
- **Question or transition into the next scene:** A budget turns the three amounts into a check we can run.
- **Visual teaching purpose (not a layout):** One window bar with input and reserved-output regions and a separate, shorter output-cap marker.
- **Evidence references:** V1-C1, V1-C1b, V1-C2
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s4: The token budget

- **Teaching objective:** Work the budget: the window against instructions, document and reserved output, and the reserved output against the cap.
- **Main concept:** budgeting a request in tokens
- **Why this scene is needed:** The first reusable skill of the video.
- **Explanation sequence:** Take hypothetical limits labelled as no model's real limits; add the instructions and the document; subtract the reserved output; read the remainder; check the reserve against the cap; show the action when the remainder is negative.
- **Reasoning to communicate:** Each term in the budget has a reason: instructions are tokens too, and the answer needs room before the input is full.
- **Example requirement:** The first calculation in the video. Illustrative numbers for a generic document, labelled as such.
- **Link from the preceding scene:** The previous scene asked how to tell whether things fit.
- **Question or transition into the next scene:** A budget says whether a request fits, not whether the model will use all of it.
- **Visual teaching purpose (not a layout):** A budget built line by line as a stacked bar, with the remainder highlighted.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s5: Fitting is not finding

- **Teaching objective:** Explain, with evidence and its limits, that position and amount of text affect use.
- **Main concept:** long-context reliability: position and length effects
- **Why this scene is needed:** This is the central 'lost details' idea of the topic.
- **Explanation sequence:** Describe the position finding and its era; describe the length finding and who produced it; describe the recent preprint and what it says about newer models; say what none of these shows about any specific deployment.
- **Reasoning to communicate:** Reasons given in the studies: attention to text is not uniform; filler and similar text can distract; improvements are model specific.
- **Example requirement:** None; evidence scene. Studies named with dates and populations.
- **Link from the preceding scene:** The previous scene asked whether a fit is a use.
- **Question or transition into the next scene:** Question: what does long input cost, apart from detail?
- **Visual teaching purpose (not a layout):** A long strip of text with accuracy marked by position, labelled as a published pattern, not data about the learner's model.
- **Evidence references:** V1-C3, V1-C4, V1-C5
- **Estimated words / duration:** 160 words, about 66.7 seconds at 2.4 words a second (estimate)

### Scene s6: What long input costs

- **Teaching objective:** Show that input length affects cost and delay as well as accuracy.
- **Main concept:** token cost and latency of long input
- **Why this scene is needed:** Introduces the cost view that the next video extends.
- **Explanation sequence:** Say that billing counts input and output tokens, so a larger request generally costs more; say delay may also rise but depends on the model and the deployment, so it is measured and not assumed; show the arithmetic with labelled hypothetical rates; teach no current price.
- **Reasoning to communicate:** Cost scales with tokens, so a design that resends a long document on every call multiplies cost; whether delay changes is checked for the deployment in use.
- **Example requirement:** A document sent once versus the same document sent on every one of several requests (illustrative).
- **Link from the preceding scene:** The previous scene asked about cost.
- **Question or transition into the next scene:** Question: when is it right to put the whole document in anyway?
- **Visual teaching purpose (not a layout):** Two stacked costs side by side with a clearly labelled hypothetical rate.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s7: Four conditions for sending a document whole

- **Teaching objective:** State four conditions in the order they are checked, each paired with the failure it prevents.
- **Main concept:** documents in the prompt: when it works
- **Why this scene is needed:** The sheet names 'when it works'.
- **Explanation sequence:** 1 Permission: the client allows this document to be sent (fails as: sent without permission). 2 Fit: the document and the reserved output fit with room to spare (fails as: too long). 3 Findable: the relevant part can be found among the rest (fails as: buried). 4 Answerable: the answer is in the document and the instructions allow a reply of not found (fails as: the model may fill the gap).
- **Reasoning to communicate:** Each condition is the opposite of one failure, so the learner can rebuild the checklist from the failures. Vendor data handling terms are one input to the client's permission decision, never a replacement for it.
- **Example requirement:** A short generic document and a question whose answer is plainly inside it.
- **Link from the preceding scene:** The previous scene asked when whole is right.
- **Question or transition into the next scene:** Question: what changes when those conditions fail?
- **Visual teaching purpose (not a layout):** A checklist that lights up as each condition is named, applied to the generic document.
- **Evidence references:** V1-C6, V1-C7
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s8: How each condition fails, and what to do

- **Teaching objective:** Name the failure that matches each condition, in the same order, with the response to it.
- **Main concept:** failure modes: too long, too noisy, answer absent, unpermitted
- **Why this scene is needed:** The sheet names 'when it breaks'.
- **Explanation sequence:** 1 Unpermitted: stop and ask. 2 Too long: select the parts. 3 Buried: rank or select the pages that can answer. 4 Answer absent: instruct the model to say not found, because without that a model may fill the gap, as grounding guidance warns, though not every time.
- **Reasoning to communicate:** Because the order matches the conditions, the learner sees the design rule behind the list and not four separate warnings.
- **Example requirement:** The same generic document altered four ways (illustrative).
- **Link from the preceding scene:** The previous scene gave the conditions.
- **Question or transition into the next scene:** Question: what does this mean for a client's real paperwork?
- **Visual teaching purpose (not a layout):** The condition checklist with one item failing at a time and the matching remedy appearing.
- **Evidence references:** V1-C6
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s9: The client's paperwork: send whole or select

- **Teaching objective:** Apply the conditions to the insurer and reach a decision, including permission.
- **Main concept:** decision procedure for client documents
- **Why this scene is needed:** The video's decision, and the first appearance of the case.
- **Explanation sequence:** Run the four conditions in order on the insurer's three kinds of document, permission first; say what the engineer asks the client before anything is sent; end on the decision rule.
- **Reasoning to communicate:** The procedure is the point; the insurer's documents are described only by kind because no contents are known.
- **Example requirement:** The insurer's three kinds of document, by type only; every figure illustrative and labelled.
- **Link from the preceding scene:** The previous scene named four failures.
- **Question or transition into the next scene:** Bridge to Key Takeaways: scene 9 ends on the decision rule (permission, fit, findable, answerable) and Key Takeaways restates the four points.
- **Visual teaching purpose (not a layout):** Three document icons passing through the condition checks; a stamp-style 'permitted?' step first.
- **Evidence references:** V1-C7
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

## J. Definitions and terminology

- language model (working definition)
- model call, request, response
- token
- context window
- output cap and reserved output
- grounding data
- lost in the middle (named as a finding, with its era)

## K. Worked example placement

First worked scene is scene four (an illustrative token budget). The insurer enters only in scene nine, after the concept and its conditions are established.

## L. Reasoning and explanation requirements

Why tokens and not pages: limits and charges count tokens, and the same page gives different counts for different content and different models. Why fitting is not finding: published studies show accuracy depends on where the relevant text sits and on how much surrounding text there is, so a document that fits can still be partly ignored.

## M. Misconceptions to address

- A bigger window removes the need to choose what to send.
- Pages or words are a safe unit for planning limits.
- If the model returned an answer it used the whole document.
- Anything pasted into a prompt is automatically allowed to be sent.

## N. FDE application and decision

**Application.** The engineer must tell a client, before building anything, whether the client's paperwork can go into one request, what it will cost to do so, and what must be selected or permitted first.

**Decision the learner can make afterwards.** Send the client's paperwork whole, or select the pages that can answer the question; and whether the client permits either.

## O. Limitations and trade-offs

Limits and prices change with each model release and differ by deployment; the video teaches the method of checking, never a remembered figure. Findings on position and length belong to the model generation studied and are said with their era. No rule of thumb for characters per token is stated (X13).

## P. Evidence references

| Claim | Scenes | Source | Class | Permitted claim (complete) | Evidence document and anchor | Status | Excluded from narration |
|---|---|---|---|---|---|---|---|
| V1-C1 | s3 | S1 | M | Foundry model limits differ by model version: one listed model's later version has a larger context window than the earlier one. | research-brief-claude.md: anchor "Limits differ by deployment type" | located, not verified; partial | Whether deployment type changes the window: the Claude brief says yes (Azure Government), the Gemini brief says no. |
| V1-C1b | s3 | S1 | M | The maximum output setting is an upper limit on generated output, not a guaranteed output size, and is separate from the context window. | research-brief-claude.md: anchor "sets an upper limit, not a guaranteed output size" | located, not verified; supported | none |
| V1-C2 | s3 | S2 | M | Reasoning tokens occupy space in the context window and are billed as output tokens. | research-brief-claude.md: anchor "occupy space in the context window and are billed as output tokens" | located, not verified; supported | none |
| V1-C3 | s5 | S8 | F | Liu et al. report that performance is often highest when relevant information is at the beginning or end of the input and degrades in the middle. | research-brief-claude.md: anchor "performance is often highest when relevant information occurs at the beginning or end" | located, not verified; supported | none |
| V1-C4 | s5 | S9 | F | A July 2025 vendor technical report on eighteen models holds task complexity constant and varies only input length, and reports degraded performance as input grows. | research-brief-claude.md: anchor "experiments hold task complexity constant while varying only the input length" | located, not verified; supported | none |
| V1-C5 | s5 | S10 | F | A May 2026 preprint, version one and not peer reviewed, reports that on reasoning tasks some models perform much worse when the target task sits in the middle of a long context than when it sits at the end, that the effect depends on the model and on the filler text, and that it grows with context length for the models that are vulnerable. | 04b-Supplementary-Evidence.md: anchor "the drop grows worse with context length for vulnerable models" | located, not verified; supported | The numerical comparison (88 points, six points, any 32-point or nine-model figure) stays out of learner copy; it was in the ChatGPT brief and is not essential. Not shown for tasks beyond the paper's reasoning benchmarks, nor for any Azure deployment. |
| V1-C6 | s7, s8 | S33 | M | Microsoft and Google guides advise locking factual tasks to the supplied context and giving the model an explicit policy for saying when information is missing. | research-brief-gemini.md: anchor "lock factual tasks to supplied context" | located, not verified; partial | That material placed closer to the question leaves less room for error is in no brief: removed from the plan. |
| V1-C7 | s7, s9 | S5 | M | For models sold directly by Azure, prompts and completions are not made available to OpenAI or other model providers and are not used to train foundation models without permission. | research-brief-claude.md: anchor "are NOT used to train any generative AI foundation models without your permission" | located, not verified; partial | The wording about other customers is not quoted by any brief. |

Class key: F reported fact (a brief or a delegate-read primary page states it; not independently verified), M Microsoft product fact, C established conceptual explanation, A academic recommendation, L search limitation or lesson note (not a claim). Located means the anchor was found in one paragraph; it does not mean verified. Illustrative and hypothetical items are listed in `07-Case-Study-Strategy.md`. The complete record of every factual claim is in `15-Claim-Records.md`.

## Q. Proposed Key Takeaways (points to be made, not wording)

- A request is measured in tokens, and input and output have separate limits.
- Fitting is not the same as finding.
- A document goes straight into a prompt only under stated conditions.
- Decide what to send, and whether you may send it.

The animated outro is a separate asset titled exactly "Key Takeaways", of 65 to 88 spoken words, introducing nothing new and repeating no earlier recap. No outro script is written in this phase.

## R. Indicative duration and word budget

| Part | Words | Minutes at 144 wpm | Rule |
|---|---|---|---|
| Main teaching (9 scenes) | 1310 | 9:06 | target 1,152 to 1,440 words; 130 words minimum per scene |
| Presenter introduction | 65 to 88 | 0:32 | separate asset |
| Key Takeaways outro | 65 to 88 | 0:32 | separate asset |
| Assembled (indicative) | 1462 | 10:09 | twelve minutes is the maximum; advise above ten |

Planned from scene budgets. Actual timing is measured only after a voiced build, which is after Gate 2. Nothing is added to reach a duration.

## S. Dependencies and unresolved questions

- **Decisions carried:** G1-04a.
- Tokenizer tooling is not sourced; the plan says count with the model's own tokenizer (X13).
- No source for permission rules at a specific client; the video says ask.
- Unresolved (V1-C1): Whether deployment type changes the window: the Claude brief says yes (Azure Government), the Gemini brief says no.
- Unresolved (V1-C6): That material placed closer to the question leaves less room for error is in no brief: removed from the plan.
- Unresolved (V1-C7): The wording about other customers is not quoted by any brief.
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
- [ ] The misconception "A bigger window removes the need to choose what to send." is addressed.
- [ ] The misconception "Pages or words are a safe unit for planning limits." is addressed.
