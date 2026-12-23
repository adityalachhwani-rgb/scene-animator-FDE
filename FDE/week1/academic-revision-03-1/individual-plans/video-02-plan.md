# Video 2 plan: Reasoning, Repeatability and Cost: When One Model Call Is Enough

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched. Describes what the video teaches and why. It contains no narration wording and no storyboard.

The `refs` block below is the machine-readable evidence and curriculum mapping read by `scripts/evidence.py`. Only exact master sheet wording is entered as a topic mapping; proposals sit apart under `amendments` and settle nothing.

```refs
schema: fde-refs-1
register: FDE/week1/academic-revision-03-1/04-Source-and-Evidence-Register.md
topics:
- n: 1
  title: How LLMs behave in real work
  subtopics:
  - reasoning vs non-reasoning vs hybrid models
  - non-determinism
  - token cost of a task
outcomes:
- 1
open_decisions:
- G1-04a
- G1-07
- G1-14
amendments:
- id: P3
  open_decision: G1-04a
  text: deciding whether goal-oriented prompting is enough, as a subtopic of topic 1
- id: P8
  open_decision: G1-07
  text: first-level introduction to the term agent (stakeholder requirement), placed here because the 'is one call enough' decision needs it
claims:
- id: V1-C2
  kind: factual
  text: Reasoning tokens occupy space in the context window and are billed as output tokens.
  source: S2
  doc: FDE/week1/research/research-brief-claude.md
  anchor: occupy space in the context window and are billed as output tokens
- id: V2-C4
  kind: factual
  text: Some model vendors use the label hybrid for a model that can answer directly or reason on request; Microsoft's documentation usually says reasoning models, so the video treats hybrid as a working label with no stated origin or first-use date.
  source: S14
  doc: FDE/week1/research/research-brief-gemini.md
  anchor: introduced with Claude 3.7 Sonnet and used across Claude 4.x/5.x system cards
  not_permitted: Who introduced the term, with which model and when; the briefs conflict (G1-14).
- id: V2-C1
  kind: factual
  text: Microsoft advises reserving at least 25,000 tokens for reasoning and output while a workload is being learned.
  source: S2
  doc: FDE/week1/research/research-brief-claude.md
  anchor: at least 25,000 tokens for reasoning and output
- id: V2-C7
  kind: factual
  text: The official Foundry pricing page rendered no per-token values on the access date, so no price is quoted.
  source: S6
  doc: FDE/week1/research/research-brief-claude.md
  anchor: rendered no per-token values on the access date
- id: V2-C2
  kind: factual
  text: Microsoft states that determinism is not guaranteed with reproducible output.
  source: S3
  doc: FDE/week1/research/research-brief-claude.md
  anchor: Determinism isn't guaranteed with reproducible output
  not_permitted: The best-effort wording for the seed setting belongs to V2-C2b and is not claimed here.
- id: V2-C2b
  kind: factual
  text: Neither reduced sampling nor a fixed seed is an identity guarantee; the compatible chat reference labels seed best effort.
  source: S34
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: Neither reduced sampling nor a fixed seed is an identity guarantee
- id: V2-C3
  kind: factual
  text: In a Thinking Machines experiment published 10 September 2025, one prompt sampled 1,000 times at temperature zero from Qwen3-235B-A22B-Instruct-2507 under the default serving setup produced 80 unique completions.
  source: S11
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: we generate 80 unique completions
  not_permitted: That batch invariance is the only cause of variation anywhere; any statement about an Azure or Foundry deployment; the reversed reading that the kernels caused the variation.
- id: V2-C3b
  kind: factual
  text: In the same experiment, with the authors' batch-invariant kernels enabled, all 1,000 completions were identical.
  source: S11
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: all of our 1000 completions are identical
  not_permitted: Any claim that this setting is available or applied in Azure or Foundry deployments.
- id: V2-C9
  kind: factual
  text: Microsoft's Azure Architecture Center lists a direct model call as the least complex option and says that if prompt engineering can solve the problem an agent is not needed.
  source: S43
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: If prompt engineering can solve the problem
- id: V2-C5
  kind: factual
  text: Anthropic recommends finding the simplest solution possible and increasing complexity only when needed, and says optimising single calls is usually enough for many applications.
  source: S32
  doc: FDE/week1/research/research-brief-claude.md
  anchor: finding the simplest solution possible, and only increasing complexity when needed
- id: V2-C6b
  kind: factual
  text: 'Microsoft''s Agent Framework guidance frames the choice between a workflow and an agent pattern as one question: who should decide what happens next.'
  source: S42
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: who should decide what happens next
- id: V2-C6c
  kind: factual
  text: Microsoft's Azure Architecture Center describes a sequential orchestration in which which agent runs next is fixed deterministically as part of the workflow and is not a choice given to the agents.
  source: S43
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: deterministically defined as part of the workflow
- id: V2-C6
  kind: factual
  text: Microsoft's Agent Framework workflow guidance says that in its agent patterns the LLM decides what happens next.
  source: S42
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: the LLM decides what happens next
  not_permitted: 'A general definition of the word agent: the page gives none.'
- id: V2-C10
  kind: factual
  text: Microsoft's Agent Framework overview describes agents as individual agents that use LLMs to process inputs, call tools and MCP servers, and generate responses.
  source: S41
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: call tools and MCP servers, and generate responses
  not_permitted: 'A formal definition: this is a description of the framework''s agents. Tools, MCP and orchestration are not taught in Week 1.'
- id: V2-I1
  kind: illustrative
  text: worked example figures and dialogue are illustrative and labelled; no real client facts
```

## A. Video title

Reasoning, Repeatability and Cost: When One Model Call Is Enough. Working title in Revision 02 and earlier: Reasoning, Repeatability and Cost.

## B. Primary learning objective

After the video the learner can explain what a reasoning model adds and costs, why the same request can give different answers, and can choose between one model call, a fixed workflow and an agent at an introductory level.

## C. Secondary learning objectives

- Distinguish reasoning, non-reasoning and hybrid models, naming hybrid as one vendor's label.
- Explain non-determinism and say why a settings change cannot be relied on to remove it.
- Estimate the token cost of a task, including reasoning tokens, using labelled hypothetical rates.
- Describe an agent at first level (the sources give a description and no formal definition) and say how it differs from a direct call and from a fixed workflow by who chooses the next step.
- Say why an agent may need several steps, and why that raises cost and variation.
- Apply the simplest-design-first rule to decide whether goal-oriented prompting with one call is enough.

## D. Curriculum mapping

| Sheet item | Topic title | Subtopic (exact) | Mapping |
|---|---|---|---|
| Topic 1 | How LLMs behave in real work | reasoning vs non-reasoning vs hybrid models | exact sheet wording |
| Topic 1 | How LLMs behave in real work | non-determinism | exact sheet wording |
| Topic 1 | How LLMs behave in real work | token cost of a task | exact sheet wording |

Learning outcomes served: 1. See `02-Curriculum-Traceability.md` for the wording.

Proposed amendments this video relies on (proposals only, never counted as a mapping):

| Id | Carried by | Proposal |
|---|---|---|
| P3 | G1-04a | deciding whether goal-oriented prompting is enough, as a subtopic of topic 1 |
| P8 | G1-07 | first-level introduction to the term agent (stakeholder requirement), placed here because the 'is one call enough' decision needs it |

## E. Expected prerequisite knowledge

Understands that a request is measured in tokens and has input and output sides (restated in one sentence inside the video; the video does not depend on another video).

## F. What the learner should understand after the video

Reasoning models spend extra generated tokens that are billed and share the window, and identical requests can differ: both belong to a call. Separately, one direct call, a fixed workflow and an agent differ in who chooses the next step and trade control for flexibility and cost. The simplest arrangement that meets the need is the starting point.

## G. Opening teaching approach

Concept first, grounded in a learner need, risk or constraint that belongs to the topic. Presenter introduction (a separate planning intention): it names the topic, what a reasoning model adds and costs, why answers vary, and how one call, a fixed workflow and an agent differ, and the professional decision: which arrangement fits a client task, and why. First teaching scene (a different intention): it explains what reasoning adds to a single call, why that text is billed and takes window space, and that who controls the next step is a separate choice made later in the video. It does not repeat the introduction. Ground: the risk of paying for more reasoning and expecting an agent, or of building an agent where one call would do. A new analogy is optional and, if used, comes after the explanation; none is required. The opening is not a mini-story, an invented person, a generic object, a calculation or a rhetorical question. First visual: two separate panels: inside one call, and around the call First permissible application: scene 3 is a generic cost estimate; scene 9 applies the choice to three insurer tasks.

Two distinct planning intentions are recorded in the text above. The presenter introduction is a separate asset of 65 to 88 spoken words that names the topic and the professional decision; the first teaching scene explains the mechanism and why it matters and does not repeat it. Neither is written in this phase. The first-scene resolution is put to reviewers as G1-16 and the bridge into Key Takeaways as G1-17.

## H. Conceptual progression

answering with working shown or hidden -> the three arrangements of models -> what reasoning costs -> why answers vary -> repeatable is not the same as right -> one call defined -> fixed workflow -> agent -> choosing, applied to the case.

## I. Scene-by-scene academic breakdown

| Scene | Title | Teaching objective | Main concept | Est. words | Est. seconds |
|---|---|---|---|---|---|
| s1 | What reasoning adds to one model call | Explain what a reasoning model adds to a single call, why that is billed and takes window space, and that who controls the next step is a separate choice made later. | reasoning effort, variation and cost as properties of one call; control flow as a separate design choice | 140 | 58.3 |
| s2 | Three kinds of model | Define non-reasoning, reasoning and hybrid models, saying hybrid is a label some vendors use. | reasoning, non-reasoning, hybrid | 135 | 56.2 |
| s3 | What reasoning costs | Show that reasoning tokens are billed and share the window, with a worked estimate. | token cost of a task, including reasoning tokens | 150 | 62.5 |
| s4 | Why the same request varies | Explain non-determinism and its sources. | non-determinism | 150 | 62.5 |
| s5 | Repeatable is not the same as right | Separate consistency from accuracy and show how to design for variation. | consistency versus accuracy | 135 | 56.2 |
| s6 | One direct model call, as scoped here | Define the plain direct call used as the baseline in this video and say it is a deliberate scope, not a claim about every API call. | single model call (as scoped for this lesson) | 140 | 58.3 |
| s7 | A fixed workflow | Show the same task in a fixed workflow, where the program chooses the next step. | workflow (programmed steps with model calls at chosen points) | 140 | 58.3 |
| s8 | An agent, at first level | Show the same task with an agent: observations inform the next action, there is a stop condition and a route to a person. | agent: the model chooses the next step toward a goal, informed by what it observes | 155 | 64.6 |
| s9 | Choosing the simplest that works | Choose an arrangement for three insurer tasks and justify it. | choosing: simplest arrangement that meets the need | 145 | 60.4 |

### Scene s1: What reasoning adds to one model call

- **Teaching objective:** Explain what a reasoning model adds to a single call, why that is billed and takes window space, and that who controls the next step is a separate choice made later.
- **Main concept:** reasoning effort, variation and cost as properties of one call; control flow as a separate design choice
- **Why this scene is needed:** Engineers who pay for more reasoning and expect an agent, or who build an agent where one call would do, waste cost and add risk.
- **Explanation sequence:** State that a reasoning model generates intermediate tokens before its answer; say those tokens occupy the window and are billed as output (the cited page), which is the source of both the benefit and the price; say reasoning, variation and cost belong to a call; do not present the intermediate text as something the engineer can read, because whether any of it is returned is model and setting specific and is not taught; say the arrangement around the call, meaning who chooses the next step, is a separate choice taken up from scene six.
- **Reasoning to communicate:** The extra text is billed and shares the window, so more reasoning changes cost and variation inside a call without changing who decides the next step.
- **Example requirement:** None required. A new analogy is optional after the explanation. No mini-story, invented person, generic object, calculation or rhetorical question as the opening.
- **Link from the preceding scene:** none (opens the video; the presenter has named the topic and the decision)
- **Question or transition into the next scene:** Models differ in how much of this working they do.
- **Visual teaching purpose (not a layout):** Two separate panels: inside one call (an answer with and without working) and around the call (who chooses the next step), drawn apart from the start.
- **Evidence references:** V1-C2
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s2: Three kinds of model

- **Teaching objective:** Define non-reasoning, reasoning and hybrid models, saying hybrid is a label some vendors use.
- **Main concept:** reasoning, non-reasoning, hybrid
- **Why this scene is needed:** The sheet names all three.
- **Explanation sequence:** Define each by behaviour; say hybrid is a label some vendors use for a model that can answer directly or reason on request, that Microsoft's documentation usually says reasoning models, and that no origin or first-use date is taught; say supported settings differ by model.
- **Reasoning to communicate:** Terms are defined by what the model does, so the learner can classify a model that carries another name.
- **Example requirement:** No case; model behaviours only.
- **Link from the preceding scene:** The previous scene described reasoning.
- **Question or transition into the next scene:** Question: what does the working cost?
- **Visual teaching purpose (not a layout):** Three lanes: quick answer, always-working, and a switch between them, with the vendor-label note in margin.
- **Evidence references:** V2-C4
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s3: What reasoning costs

- **Teaching objective:** Show that reasoning tokens are billed and share the window, with a worked estimate.
- **Main concept:** token cost of a task, including reasoning tokens
- **Why this scene is needed:** Covers the sheet's token cost of a task.
- **Explanation sequence:** State the billing rule as published (reasoning tokens occupy the window and are billed as output); define each term of the estimate (input tokens, visible output tokens, reasoning tokens) before any arithmetic; then work one estimate at labelled hypothetical rates; show the window effect; then give Microsoft's advice to reserve at least 25,000 tokens for reasoning and output while a workload is being learned as model-specific buffer guidance, separate from the mechanism and the billing rule; teach no real price.
- **Reasoning to communicate:** Each number in the estimate follows from a concept already defined in this video (tokens, reasoning text, billing), so the sequencing rule holds: no calculation precedes its concept, and the estimate does not assume anything from another video.
- **Example requirement:** A self-contained illustrative request with its own labelled numbers; the only calculation in the video before scene 9.
- **Link from the preceding scene:** The previous scene asked about cost.
- **Question or transition into the next scene:** Question: if we send the same request twice, do we get the same answer?
- **Visual teaching purpose (not a layout):** A cost ledger that fills line by line, the reasoning line shown in a distinct tint.
- **Evidence references:** V2-C1, V1-C2, V2-C7
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s4: Why the same request varies

- **Teaching objective:** Explain non-determinism and its sources.
- **Main concept:** non-determinism
- **Why this scene is needed:** The sheet names non-determinism.
- **Explanation sequence:** Say the model chooses among likely next tokens; say a setting to reduce variation exists and its effect is limited; give the published statement that determinism is not guaranteed with reproducible output (a classic-portal page); say the compatible reference labels the seed best effort; optionally give one dated experiment, said with its limits: Thinking Machines, 10 September 2025, one open model, one prompt, 1,000 completions at temperature zero. Under the default serving setup there were 80 unique completions; with the authors' batch-invariant kernels all 1,000 were identical. Say it concerns one open model on the authors' setup and says nothing about any Azure deployment.
- **Reasoning to communicate:** Two sources of variation: the sampling choice and the serving system's arithmetic (in that experiment the variation came from the default setup and disappeared with batch-invariant kernels); settings address only some.
- **Example requirement:** A prompt asked repeatedly with different outputs shown as outcomes, labelled illustrative.
- **Link from the preceding scene:** The previous scene asked about repeat requests.
- **Question or transition into the next scene:** Question: is a repeatable answer therefore a correct one?
- **Visual teaching purpose (not a layout):** A branching tree of next-token choices; a set of outputs fanning from one request.
- **Evidence references:** V2-C2, V2-C2b, V2-C3, V2-C3b
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s5: Repeatable is not the same as right

- **Teaching objective:** Separate consistency from accuracy and show how to design for variation.
- **Main concept:** consistency versus accuracy
- **Why this scene is needed:** Prevents the common inference that sameness proves quality.
- **Explanation sequence:** Show a consistently wrong answer; say variation is measured by sampling many runs and judged against facts; say no fixed number of trials is justified here.
- **Reasoning to communicate:** A repeated wrong answer is more dangerous than a varying one because it looks reliable.
- **Example requirement:** A short illustrative table of outputs, consistent and wrong.
- **Link from the preceding scene:** The previous scene asked whether sameness is correctness.
- **Question or transition into the next scene:** Question: what is a call, exactly, and what are the alternatives?
- **Visual teaching purpose (not a layout):** A target-and-cluster picture: tight cluster off target versus loose cluster around it.
- **Evidence references:** V2-C2
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s6: One direct model call, as scoped here

- **Teaching objective:** Define the plain direct call used as the baseline in this video and say it is a deliberate scope, not a claim about every API call.
- **Main concept:** single model call (as scoped for this lesson)
- **Why this scene is needed:** A precise baseline for the arrangements that follow.
- **Explanation sequence:** Scope the term: for this lesson a direct call is one request whose one response the application uses as the answer; say a real call may carry earlier messages or tool definitions and the lesson sets those aside; define goal-oriented prompting as writing that request to state the goal, the context and what success is; give one task, triage of a complaint letter, that the next two scenes reuse. Say that scenes six to eight keep three things fixed: the input (the same letter), the evidence (the same policy text) and the desired outcome (a triaged letter and a reply drafted from the policy).
- **Reasoning to communicate:** A scoped baseline lets the learner compare who chooses the next step. A direct call is attractive because it is easy to test, predictable in cost and limited in the ways it can fail.
- **Example requirement:** The shared task for scenes 6 to 8: triage one complaint letter (generic, no client).
- **Link from the preceding scene:** The previous scene closed on alternatives.
- **Question or transition into the next scene:** Question: what if the task needs several steps?
- **Visual teaching purpose (not a layout):** A single in-out arrow with a boundary box labelled the call.
- **Evidence references:** V2-C9, V2-C5
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s7: A fixed workflow

- **Teaching objective:** Show the same task in a fixed workflow, where the program chooses the next step.
- **Main concept:** workflow (programmed steps with model calls at chosen points)
- **Why this scene is needed:** Distinguishes a workflow from an agent.
- **Explanation sequence:** For the same complaint-letter task: the program fixes the order (classify, then retrieve the policy, then draft); the model is called at chosen steps; branches are written by the engineer; say what is gained (predictability, testing) and what is lost (flexibility). Same input, evidence and outcome as scene six; the program, not the model, decides what happens next.
- **Reasoning to communicate:** The comparison is who chooses the next step: in the direct call there is no next step, in the workflow the code chooses.
- **Example requirement:** A three-step task with a fixed branch (illustrative, generic).
- **Link from the preceding scene:** The previous scene asked about several steps.
- **Question or transition into the next scene:** Question: what if the next step cannot be fixed in advance?
- **Visual teaching purpose (not a layout):** A flowchart whose path is drawn by the programmer; model calls marked at steps.
- **Evidence references:** V2-C6b, V2-C6c
- **Estimated words / duration:** 140 words, about 58.3 seconds at 2.4 words a second (estimate)

### Scene s8: An agent, at first level

- **Teaching objective:** Show the same task with an agent: observations inform the next action, there is a stop condition and a route to a person.
- **Main concept:** agent: the model chooses the next step toward a goal, informed by what it observes
- **Why this scene is needed:** Meets the stakeholder requirement for an introductory definition.
- **Explanation sequence:** For the same task: the model chooses an action, observes the result, and chooses again; show a stop condition (goal judged met or a limit reached) and an escalation to a person when the evidence is missing; say why this can take many steps and why cost and variation compound; say the application sets the tools and permissions; say that paying for more reasoning inside a call makes the call think longer and does not make the system an agent, because the model still does not choose the next action in a loop. Show what observation changes the choice: when the policy search returns nothing that matches, the model chooses to ask a person instead of drafting; the same input, evidence and outcome as scenes six and seven.
- **Reasoning to communicate:** An agent needs a goal because it has no fixed script: the goal is how it decides the next step and when to stop, together with limits and approvals the application sets.
- **Example requirement:** The same generic task, now open ended (illustrative).
- **Link from the preceding scene:** The previous scene asked what if steps cannot be fixed.
- **Question or transition into the next scene:** Question: how do we choose among the three?
- **Visual teaching purpose (not a layout):** The earlier flowchart drawn with the path left open and the model deciding at a hub, loop arrow marked.
- **Evidence references:** V2-C6, V2-C10
- **Estimated words / duration:** 155 words, about 64.6 seconds at 2.4 words a second (estimate)

### Scene s9: Choosing the simplest that works

- **Teaching objective:** Choose an arrangement for three insurer tasks and justify it.
- **Main concept:** choosing: simplest arrangement that meets the need
- **Why this scene is needed:** The outcome-one decision, applied.
- **Explanation sequence:** Give three decision questions (is the path known; how much variation is acceptable; what does a wrong step cost); apply them to three illustrative insurer tasks; say start with one call and move up only when a stated need requires it; the Microsoft guidance lists a direct call as the least complex option.
- **Reasoning to communicate:** Each arrangement is justified by control, cost and variation, never by novelty.
- **Example requirement:** The insurer enters here with three illustrative tasks (summarise complaint letters; route and check a claim form; investigate a delay).
- **Link from the preceding scene:** The previous scene defined the three arrangements.
- **Question or transition into the next scene:** Bridge to Key Takeaways: scene 9 ends on the choose-the-simplest rule and Key Takeaways restates it with the three arrangements.
- **Visual teaching purpose (not a layout):** A three-row decision table with criteria columns, filled row by row.
- **Evidence references:** V2-C5, V2-C9
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

## J. Definitions and terminology

- reasoning model, non-reasoning model, hybrid (one vendor's label)
- reasoning tokens
- non-determinism
- single model call
- direct model call (as scoped for this lesson: one request, one response used as the answer)
- agent (the model decides steps and tools toward a goal)
- goal-oriented prompting (Stage 1), defined here in one sentence and taught later in the course

## K. Worked example placement

A cost worked example in scene three uses its own self-contained request with labelled hypothetical rates. The insurer enters in scene nine.

## L. Reasoning and explanation requirements

Why reasoning costs more: the thinking is generated text, so it is billed as output and uses window space. Why answers vary: the model chooses among likely next tokens and the serving system can change the arithmetic, so equal inputs can yield different outputs; settings reduce but do not guarantee sameness. Why agents differ: a call returns once; an agent loops, so errors and cost can compound.

## M. Misconceptions to address

- Reasoning models are always better.
- Setting a seed or temperature to zero guarantees identical output.
- An agent is a smarter model.
- More steps always means a better answer.
- Paying for more reasoning makes a system an agent.

## N. FDE application and decision

**Application.** The engineer chooses the arrangement for a client task and justifies it by control, cost and variation, starting from the simplest.

**Decision the learner can make afterwards.** One call, a programmed branch or fixed workflow, or an agent, for a described task, with the reason.

## O. Limitations and trade-offs

Parameter names, effort levels and supported settings differ by model and change; the video states only that supported settings differ. Hybrid is a label some vendors use and Microsoft's reasoning page does not use it; no origin or first-use date is taught (G1-14). The agent introduction is first level: no tools, orchestration, memory design or frameworks. These belong to later courses.

## P. Evidence references

| Claim | Scenes | Source | Class | Permitted claim (complete) | Evidence document and anchor | Status | Excluded from narration |
|---|---|---|---|---|---|---|---|
| V1-C2 | s1, s3 | S2 | M | Reasoning tokens occupy space in the context window and are billed as output tokens. | research-brief-claude.md: anchor "occupy space in the context window and are billed as output tokens" | located, not verified; supported | none |
| V2-C4 | s2 | S14 | F | Some model vendors use the label hybrid for a model that can answer directly or reason on request; Microsoft's documentation usually says reasoning models, so the video treats hybrid as a working label with no stated origin or first-use date. | research-brief-gemini.md: anchor "introduced with Claude 3.7 Sonnet and used across Claude 4.x/5.x system cards" | located, not verified; partial | Who introduced the term, with which model and when; the briefs conflict (G1-14). The briefs conflict on origin; origin is not taught. |
| V2-C1 | s3 | S2 | M | Microsoft advises reserving at least 25,000 tokens for reasoning and output while a workload is being learned. | research-brief-claude.md: anchor "at least 25,000 tokens for reasoning and output" | located, not verified; supported | none |
| V2-C7 | s3 | S6 | M | The official Foundry pricing page rendered no per-token values on the access date, so no price is quoted. | research-brief-claude.md: anchor "rendered no per-token values on the access date" | located, not verified; partial | The Gemini brief quotes dollar prices from the Azure OpenAI page: the briefs conflict, which supports quoting no price. |
| V2-C2 | s4, s5 | S3 | M | Microsoft states that determinism is not guaranteed with reproducible output. | research-brief-claude.md: anchor "Determinism isn't guaranteed with reproducible output" | located, not verified; supported | The best-effort wording for the seed setting belongs to V2-C2b and is not claimed here. |
| V2-C2b | s4 | S34 | F | Neither reduced sampling nor a fixed seed is an identity guarantee; the compatible chat reference labels seed best effort. | research-brief-chatgpt.md: anchor "Neither reduced sampling nor a fixed seed is an identity guarantee" | located, not verified; partial | The brief says this is interface documentation, not proof for each Azure deployment. |
| V2-C3 | s4 | S11 | F | In a Thinking Machines experiment published 10 September 2025, one prompt sampled 1,000 times at temperature zero from Qwen3-235B-A22B-Instruct-2507 under the default serving setup produced 80 unique completions. | 04b-Supplementary-Evidence.md: anchor "we generate 80 unique completions" | located, not verified; supported | That batch invariance is the only cause of variation anywhere; any statement about an Azure or Foundry deployment; the reversed reading that the kernels caused the variation. |
| V2-C3b | s4 | S11 | F | In the same experiment, with the authors' batch-invariant kernels enabled, all 1,000 completions were identical. | 04b-Supplementary-Evidence.md: anchor "all of our 1000 completions are identical" | located, not verified; supported | Any claim that this setting is available or applied in Azure or Foundry deployments. |
| V2-C9 | s6, s9 | S43 | M | Microsoft's Azure Architecture Center lists a direct model call as the least complex option and says that if prompt engineering can solve the problem an agent is not needed. | 04b-Supplementary-Evidence.md: anchor "If prompt engineering can solve the problem" | located, not verified; supported | none |
| V2-C5 | s6, s9 | S32 | F | Anthropic recommends finding the simplest solution possible and increasing complexity only when needed, and says optimising single calls is usually enough for many applications. | research-brief-claude.md: anchor "finding the simplest solution possible, and only increasing complexity when needed" | located, not verified; supported | none |
| V2-C6b | s7 | S42 | M | Microsoft's Agent Framework guidance frames the choice between a workflow and an agent pattern as one question: who should decide what happens next. | 04b-Supplementary-Evidence.md: anchor "who should decide what happens next" | located, not verified; supported | none |
| V2-C6c | s7 | S43 | M | Microsoft's Azure Architecture Center describes a sequential orchestration in which which agent runs next is fixed deterministically as part of the workflow and is not a choice given to the agents. | 04b-Supplementary-Evidence.md: anchor "deterministically defined as part of the workflow" | located, not verified; supported | none |
| V2-C6 | s8 | S42 | M | Microsoft's Agent Framework workflow guidance says that in its agent patterns the LLM decides what happens next. | 04b-Supplementary-Evidence.md: anchor "the LLM decides what happens next" | located, not verified; supported | A general definition of the word agent: the page gives none. |
| V2-C10 | s8 | S41 | M | Microsoft's Agent Framework overview describes agents as individual agents that use LLMs to process inputs, call tools and MCP servers, and generate responses. | 04b-Supplementary-Evidence.md: anchor "call tools and MCP servers, and generate responses" | located, not verified; supported | A formal definition: this is a description of the framework's agents. Tools, MCP and orchestration are not taught in Week 1. |

Class key: F reported fact (a brief or a delegate-read primary page states it; not independently verified), M Microsoft product fact, C established conceptual explanation, A academic recommendation, L search limitation or lesson note (not a claim). Located means the anchor was found in one paragraph; it does not mean verified. Illustrative and hypothetical items are listed in `07-Case-Study-Strategy.md`. The complete record of every factual claim is in `15-Claim-Records.md`.

## Q. Proposed Key Takeaways (points to be made, not wording)

- Reasoning is extra generated text that is billed and takes window space.
- The same request can give different answers.
- One call, a fixed workflow and an agent trade control against flexibility and cost.
- Start with the simplest arrangement that meets the need.

The animated outro is a separate asset titled exactly "Key Takeaways", of 65 to 88 spoken words, introducing nothing new and repeating no earlier recap. No outro script is written in this phase.

## R. Indicative duration and word budget

| Part | Words | Minutes at 144 wpm | Rule |
|---|---|---|---|
| Main teaching (9 scenes) | 1290 | 8:58 | target 1,152 to 1,440 words; 130 words minimum per scene |
| Presenter introduction | 65 to 88 | 0:32 | separate asset |
| Key Takeaways outro | 65 to 88 | 0:32 | separate asset |
| Assembled (indicative) | 1442 | 10:01 | twelve minutes is the maximum; advise above ten |

Planned from scene budgets. Actual timing is measured only after a voiced build, which is after Gate 2. Nothing is added to reach a duration.

## S. Dependencies and unresolved questions

- **Decisions carried:** G1-04a, G1-07, G1-14.
- No Microsoft or other primary definition of 'agent' was found in the three briefs (research gap G1).
- The workflow versus agent contrast rests on one vendor engineering post outside the evidence window (S32).
- Unresolved (V2-C4): The briefs conflict on origin; origin is not taught.
- Unresolved (V2-C7): The Gemini brief quotes dollar prices from the Azure OpenAI page: the briefs conflict, which supports quoting no price.
- Unresolved (V2-C2b): The brief says this is interface documentation, not proof for each Azure deployment.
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
- [ ] The misconception "Reasoning models are always better." is addressed.
- [ ] The misconception "Setting a seed or temperature to zero guarantees identical output." is addressed.
