# Video 5 plan: Goal, Context and Success: Prompting Agentic Work

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched. Describes what the video teaches and why. It contains no narration wording and no storyboard.

The `refs` block below is the machine-readable evidence and curriculum mapping read by `scripts/evidence.py`. Only exact master sheet wording is entered as a topic mapping; proposals sit apart under `amendments` and settle nothing.

```refs
schema: fde-refs-1
register: FDE/week1/academic-revision-03-1/04-Source-and-Evidence-Register.md
topics:
- n: 2
  title: Client discovery
  subtopics:
  - Goal-oriented prompting (GCS)
  - 'the GCS pattern: goal, context, success'
  - from discovery answers to a GCS prompt
  - plain prompt vs GCS prompt
outcomes:
- 2
- 3
open_decisions:
- G1-03
- G1-07
- G1-19
amendments:
- id: P2
  open_decision: G1-03
  text: make Goal-oriented prompting (GCS) its own numbered topic
- id: P8
  open_decision: G1-07
  text: rationale for goal-oriented prompting with agentic systems (stakeholder requirement)
claims:
- id: V5-C5
  kind: factual
  text: A preprint (arXiv 2505.13360, third version April 2026) reports that under-specified prompts were about twice as likely as specified ones to regress across model or prompt changes, sometimes with accuracy drops above twenty percent; it does not test or recommend a goal, context and success structure.
  source: S12
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: 2x as likely to regress across model or prompt changes
  not_permitted: Any statement that GCS reduces regression or that the structure was tested; the institution and the conference version named by the brief (not seen on the page read).
- id: V5-C6
  kind: factual
  text: A February 2026 preprint found higher variance under underspecified classification prompts than under more explicit instructions; it does not benchmark GCS.
  source: S13
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: higher variance under underspecified classification prompts
- id: V2-C6
  kind: factual
  text: Microsoft's Agent Framework workflow guidance says that in its agent patterns the LLM decides what happens next.
  source: S42
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: the LLM decides what happens next
  not_permitted: 'A general definition of the word agent: the page gives none.'
- id: V5-C1
  kind: factual
  text: Official Microsoft and Google guides instruct engineers to lock factual tasks to supplied context and to set an explicit when-unsure policy.
  source: S33
  doc: FDE/week1/research/research-brief-gemini.md
  anchor: lock factual tasks to supplied context
- id: V5-C3
  kind: factual
  text: Google's guide advises making the instruction explicit, giving relevant input and specifying constraints and format.
  source: S21
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: Make the instruction explicit, give relevant input and specify constraints and format
- id: V5-C4
  kind: factual
  text: Anthropic lists clear success criteria, plus ways to test empirically against them, as prerequisites for prompt engineering.
  source: S22
  doc: FDE/week1/research/research-brief-claude.md
  anchor: plus ways to test empirically against them
- id: V5-C2
  kind: factual
  text: OpenAI warns that model snapshots can respond differently to the same prompt.
  source: S20
  doc: FDE/week1/research/research-brief-chatgpt.md
  anchor: OpenAI warns that snapshots can respond differently
- id: V5-C10
  kind: factual
  text: Microsoft documentation says a system message influences the model but does not guarantee compliance, so prompt instructions are probabilistic guidance.
  source: S33
  doc: FDE/week1/research/research-brief-gemini.md
  anchor: prompt instructions remain probabilistic guidance rather than enforceable guarantees
  not_permitted: Any statement that a prompt can or cannot enforce a permission.
- id: V5-C11
  kind: factual
  text: Microsoft's least-privilege guidance for AI agents recommends allowing only the retrieval tools and actions an agent needs and verifying downstream authorization on each call rather than relying on the orchestrator alone.
  source: S44
  doc: FDE/week1/academic-revision-03-1/04b-Supplementary-Evidence.md
  anchor: verify downstream authorization on each call
  not_permitted: That prompt instructions are insufficient (the page does not say so) and any claim about which layer must enforce what beyond what the page states.
- id: V5-C7
  kind: factual
  text: Microsoft Foundry is the current name; Azure AI Studio and Azure AI Foundry are earlier names, and the resource model is a single Foundry resource with projects.
  source: S31
  doc: FDE/week1/research/research-brief-claude.md
  anchor: Foundry resource (single, with projects)
- id: V5-I1
  kind: illustrative
  text: worked example figures and dialogue are illustrative and labelled; no real client facts
```

## A. Video title

Goal, Context and Success: Prompting Agentic Work. Working title in Revision 02 and earlier: Goal, Context and Success.

## B. Primary learning objective

After the video the learner can write a prompt in the Goal, Context, Success form, explain why a goal-oriented prompt suits tasks done by agents, and say what a prompt cannot guarantee.

## C. Secondary learning objectives

- Define goal-oriented prompting and the three GCS headings, as the program's framework and not an industry standard.
- Explain, at first level, why an agent needs a stated goal and why unclear goals lead to undesired behaviour.
- Write goals with constraints and information sources, context that earns its place, and checkable success criteria.
- Compare a plain prompt with a GCS prompt on one task and one set of sources held constant, as a comparison of what each specifies and not of results.
- Say what prompting cannot guarantee and why permissions, controls and evaluation remain necessary.
- Say when goal-oriented prompting is not the right tool.

## D. Curriculum mapping

| Sheet item | Topic title | Subtopic (exact) | Mapping |
|---|---|---|---|
| Topic 2 | Client discovery | Goal-oriented prompting (GCS) | exact sheet wording |
| Topic 2 | Client discovery | the GCS pattern: goal, context, success | exact sheet wording |
| Topic 2 | Client discovery | from discovery answers to a GCS prompt | exact sheet wording |
| Topic 2 | Client discovery | plain prompt vs GCS prompt | exact sheet wording |

Learning outcomes served: 2, 3. See `02-Curriculum-Traceability.md` for the wording.

Proposed amendments this video relies on (proposals only, never counted as a mapping):

| Id | Carried by | Proposal |
|---|---|---|
| P2 | G1-03 | make Goal-oriented prompting (GCS) its own numbered topic |
| P8 | G1-07 | rationale for goal-oriented prompting with agentic systems (stakeholder requirement) |

## E. Expected prerequisite knowledge

Knows a model call and the idea of an agent as defined in one sentence inside this video. Needs no other video.

## F. What the learner should understand after the video

A goal-oriented prompt states the output decision wanted, the context the model may use and how success will be judged. A system that chooses its own steps depends on these statements, because they tell it what decision to work toward, what material is permitted and how to tell the work is finished. They are not the only things that govern a run: explicit policies, tool results, budgets, stop rules and approvals also govern what happens. A prompt guides; software enforces.

## G. Opening teaching approach

Concept first, grounded in a learner need, risk or constraint that belongs to the topic. Presenter introduction (a separate planning intention): it names the topic, prompting agentic work with Goal, Context and Success, and the professional decision: what the prompt must state before the system is allowed to act. First teaching scene (a different intention): it explains the three things a task must state: the output decision wanted, the context the system may use, and how to tell the work is done. It does not repeat the introduction. Ground: the constraint that a system choosing its own next step needs the decision, the permitted material and the finish test written down. A new analogy is optional and, if used, comes after the explanation; none is required. The opening is not a mini-story, an invented person, a generic object, a calculation or a rhetorical question. First visual: a task card with three labelled slots filling in turn First permissible application: scene 2 uses one generic missing-document choice; scene 7 applies it to the insurer with the same task and sources under both prompts.

Two distinct planning intentions are recorded in the text above. The presenter introduction is a separate asset of 65 to 88 spoken words that names the topic and the professional decision; the first teaching scene explains the mechanism and why it matters and does not repeat it. Neither is written in this phase. The first-scene resolution is put to reviewers as G1-16 and the bridge into Key Takeaways as G1-17.

## H. Conceptual progression

what a goal-oriented prompt is -> why a system that chooses its steps needs a goal -> the three headings -> goal and constraints -> context -> success -> worked application plain versus GCS -> what prompting cannot guarantee, and when it is not the right tool -> decision, and the Foundry vocabulary.

## I. Scene-by-scene academic breakdown

| Scene | Title | Teaching objective | Main concept | Est. words | Est. seconds |
|---|---|---|---|---|---|
| s1 | What a task must state | Explain the three things an agentic task must state: the output decision wanted, the context the model may use, and how to tell the work is done. | goal (the output decision), context (the permitted material), success (the finish test) | 135 | 56.2 |
| s2 | Why a system that chooses its steps needs a goal | Show with one concrete choice of next action that Goal, Context and Success settle what the system does when evidence is missing. | agent and goal | 160 | 66.7 |
| s3 | Three headings: Goal, Context, Success | Introduce the GCS pattern. | GCS pattern | 135 | 56.2 |
| s4 | A goal with limits and sources | Teach goals, constraints and sources. | goal, constraints, information sources | 150 | 62.5 |
| s5 | Context that earns its place | Teach selection of context. | context | 135 | 56.2 |
| s6 | Success you can check | Teach success criteria. | success criteria versus acceptance criteria | 145 | 60.4 |
| s7 | Plain prompt and GCS prompt on the same task | Hold the task and the source material constant and compare what two prompts tell the system to do next when evidence is missing. | from discovery answers to a GCS prompt; plain versus GCS | 160 | 66.7 |
| s8 | What a prompt cannot guarantee | Say what else governs execution and what a prompt cannot enforce. | limits of prompting; controls and evaluation | 150 | 62.5 |
| s9 | Decision, and the vocabulary ahead | Close on the decision and name the Foundry vocabulary. | decision; Foundry project, deployment, model call | 135 | 56.2 |

### Scene s1: What a task must state

- **Teaching objective:** Explain the three things an agentic task must state: the output decision wanted, the context the model may use, and how to tell the work is done.
- **Main concept:** goal (the output decision), context (the permitted material), success (the finish test)
- **Why this scene is needed:** A system that chooses its own next step needs these three statements, or it will decide them for itself.
- **Explanation sequence:** State the output decision the work is for; state the permitted context (which material, and what may not be used); state how the work is judged done; say these three are the course's Goal, Context and Success pattern and that it is the program's own framework.
- **Reasoning to communicate:** The three answer three questions the system would otherwise settle by itself: what decision to work toward, what to use, and when to stop.
- **Example requirement:** None required. A new analogy is optional after the explanation. No colleague analogy, mini-story, invented person, generic object, calculation or rhetorical question as the opening.
- **Link from the preceding scene:** none (opens the video; the presenter has named the topic and the decision)
- **Question or transition into the next scene:** Why does a system that chooses its steps need them?
- **Visual teaching purpose (not a layout):** A task card with three labelled slots, Goal, Context and Success, filling as each is named.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s2: Why a system that chooses its steps needs a goal

- **Teaching objective:** Show with one concrete choice of next action that Goal, Context and Success settle what the system does when evidence is missing.
- **Main concept:** agent and goal
- **Why this scene is needed:** Stakeholder requirement: why goal-oriented prompting is right for agentic systems.
- **Explanation sequence:** Take one generic situation: the system looks for the policy text it needs and cannot find it. List the possible next actions: search again, ask a person, stop and escalate, answer from general knowledge. Show that Goal fixes what decision the answer serves, Context rules out answering from general knowledge, and Success says an unsupported answer is not done, so the choice follows. Say, with the sources, that underspecified prompts have been reported to vary and to regress more across model changes, and that no source tests this structure. Say which next actions the goal, the permitted sources and the success condition guide (search again, ask a person, stop and escalate) and which they only discourage (answering from general knowledge); say a prohibition such as sending an unapproved reply must be enforced by the application, not left to the prompt (scene 8).
- **Reasoning to communicate:** Without the statements the system chooses among the four actions on its own; with them one action follows from the stated material and the finish test.
- **Example requirement:** One generic missing-document situation; no client.
- **Link from the preceding scene:** The previous scene asked why agents need a goal.
- **Question or transition into the next scene:** Question: what else must the prompt say?
- **Visual teaching purpose (not a layout):** A loop (observe, decide, act, check) with a goal marker the loop compares against.
- **Evidence references:** V5-C5, V5-C6, V2-C6
- **Estimated words / duration:** 160 words, about 66.7 seconds at 2.4 words a second (estimate)

### Scene s3: Three headings: Goal, Context, Success

- **Teaching objective:** Introduce the GCS pattern.
- **Main concept:** GCS pattern
- **Why this scene is needed:** The sheet names it.
- **Explanation sequence:** Name the three headings; say each answers a question (what outcome, with what material, how judged); say GCS is the program's framework, not an industry standard, and that other guides name similar ideas.
- **Reasoning to communicate:** The headings match what the prompt guides from several vendors ask for: clear instruction, relevant context, constraints and output format.
- **Example requirement:** None; framework scene.
- **Link from the preceding scene:** The previous scene asked what else the prompt must say.
- **Question or transition into the next scene:** Question: what makes a goal usable?
- **Visual teaching purpose (not a layout):** Three labelled panes that fill as each heading is named.
- **Evidence references:** V5-C1, V5-C3, V5-C4
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s4: A goal with limits and sources

- **Teaching objective:** Teach goals, constraints and sources.
- **Main concept:** goal, constraints, information sources
- **Why this scene is needed:** Outcome 2 names these.
- **Explanation sequence:** A goal is one outcome with a purpose and an audience; constraints say what not to do; sources say what may be used and what to do when the source lacks the answer.
- **Reasoning to communicate:** Naming allowed sources lets the model say not found instead of filling the gap.
- **Example requirement:** Generic prompt fragments, no case.
- **Link from the preceding scene:** The previous scene named the headings.
- **Question or transition into the next scene:** Question: how much context is enough?
- **Visual teaching purpose (not a layout):** A goal sentence with constraint and source tags attaching to it.
- **Evidence references:** V5-C1
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s5: Context that earns its place

- **Teaching objective:** Teach selection of context.
- **Main concept:** context
- **Why this scene is needed:** Connects to the window and noise lessons without borrowing them.
- **Explanation sequence:** Include what the model needs and only that; each item should answer 'what decision does this help?'; say long or cluttered context can reduce use of what matters.
- **Reasoning to communicate:** Context is limited and is billed, so each item costs something.
- **Example requirement:** Generic context list trimmed.
- **Link from the preceding scene:** The previous scene asked how much context.
- **Question or transition into the next scene:** Question: how will we know it worked?
- **Visual teaching purpose (not a layout):** A pile of context chips being filtered to those with a purpose tag.
- **Evidence references:** V5-C1
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

### Scene s6: Success you can check

- **Teaching objective:** Teach success criteria.
- **Main concept:** success criteria versus acceptance criteria
- **Why this scene is needed:** The learning outcome's 'definition of success'.
- **Explanation sequence:** Define success criteria as checks on the output, written before sending; contrast with the client's acceptance criteria; include output format and an allowed 'not found'; say criteria let the engineer evaluate the output later.
- **Reasoning to communicate:** A criterion that cannot be checked cannot guide a model or a reviewer.
- **Example requirement:** Generic criteria, then a rewrite.
- **Link from the preceding scene:** The previous scene asked how we know it worked.
- **Question or transition into the next scene:** Question: what do these look like on the case?
- **Visual teaching purpose (not a layout):** A checklist beside an output card with ticks appearing.
- **Evidence references:** V5-C4, V5-C2
- **Estimated words / duration:** 145 words, about 60.4 seconds at 2.4 words a second (estimate)

### Scene s7: Plain prompt and GCS prompt on the same task

- **Teaching objective:** Hold the task and the source material constant and compare what two prompts tell the system to do next when evidence is missing.
- **Main concept:** from discovery answers to a GCS prompt; plain versus GCS
- **Why this scene is needed:** The sheet's plain versus GCS item.
- **Explanation sequence:** Fix one illustrative insurer question and one illustrative set of source documents. Vary only the prompt. Show what the plain prompt leaves the system to decide and what the GCS prompt settles, ending on the next action when a required document is missing. Say no run is claimed: the comparison is of what each prompt specifies, not of results.
- **Reasoning to communicate:** Holding task and sources constant means any difference comes from what the prompt states; saying so avoids implying that GCS was tested or that it guarantees compliance.
- **Example requirement:** First insurer example. Findings and documents illustrative and labelled; the same documents and question under both prompts.
- **Link from the preceding scene:** The previous scene gave success criteria.
- **Question or transition into the next scene:** Question: if the prompt is this good, is anything left to chance?
- **Visual teaching purpose (not a layout):** Two prompts side by side, the stated items highlighted in the second.
- **Evidence references:** none required (conceptual or illustrative)
- **Estimated words / duration:** 160 words, about 66.7 seconds at 2.4 words a second (estimate)

### Scene s8: What a prompt cannot guarantee

- **Teaching objective:** Say what else governs execution and what a prompt cannot enforce.
- **Main concept:** limits of prompting; controls and evaluation
- **Why this scene is needed:** Required by the stakeholder brief.
- **Explanation sequence:** Say a system message influences the model and does not guarantee compliance; name the other things that govern a run: explicit policies, tool results, budgets, stop rules and approvals; say permissions and tool access are set and checked by the application, with the cited guidance to allow only needed tools and to verify authorization downstream; say a missing mandatory approval stops the action whatever the prompt says.
- **Reasoning to communicate:** Instructions are probabilistic guidance; access is enforced where the application, identity and resource layers check it. The distinction is a synthesis of the two cited Microsoft pages, not a quotation.
- **Example requirement:** A tool-using task whose permissions are set in code (generic).
- **Link from the preceding scene:** The previous scene asked what is left to chance.
- **Question or transition into the next scene:** Question: what is the decision?
- **Visual teaching purpose (not a layout):** A prompt layer above a control layer, with the control layer drawn as a boundary.
- **Evidence references:** V5-C10, V5-C11
- **Estimated words / duration:** 150 words, about 62.5 seconds at 2.4 words a second (estimate)

### Scene s9: Decision, and the vocabulary ahead

- **Teaching objective:** Close on the decision and name the Foundry vocabulary.
- **Main concept:** decision; Foundry project, deployment, model call
- **Why this scene is needed:** Prepares for hands-on without narrating it.
- **Explanation sequence:** Write the GCS prompt before sending; check against its criteria; decide what the application enforces; name the terms project, deployment and model call as vocabulary only.
- **Reasoning to communicate:** Naming the terms prepares the learner; doing the work comes later.
- **Example requirement:** The case prompt sent as a labelled idea only.
- **Link from the preceding scene:** The previous scene asked for the decision.
- **Question or transition into the next scene:** Bridge to Key Takeaways: scene 9 ends on the check-the-prompt decision; Key Takeaways restates state it, check it, and have the application enforce what matters.
- **Visual teaching purpose (not a layout):** A short path from prompt to a deployment and a model call, labelled vocabulary.
- **Evidence references:** V5-C7
- **Estimated words / duration:** 135 words, about 56.2 seconds at 2.4 words a second (estimate)

## J. Definitions and terminology

- goal-oriented prompting (Stage 1)
- agent (one-sentence working definition, restated)
- Goal, Context, Success (the program's framework)
- constraint
- source
- success criterion versus acceptance criterion
- underspecified prompt

## K. Worked example placement

Scene seven sets a plain prompt beside a GCS prompt for the same illustrative question and the same illustrative evidence. No run is claimed; comparing them properly means running both and keeping the outputs, which belongs to hands-on work.

## L. Reasoning and explanation requirements

Why an agent needs a goal: it picks its next step by comparing where it is with where it should be, and stops when it judges that done. Without a goal it has nothing to compare against. Unstated requirements are the ones that change silently when a model or prompt changes, which is why they are stated. A prompt influences behaviour; it cannot enforce it.

## M. Misconceptions to address

- GCS is an industry standard.
- A longer prompt is a better prompt.
- A good prompt makes an agent safe.
- Success criteria are the same as the client's acceptance criteria.
- Goal-oriented prompting is right for every task.
- Goal, Context and Success guarantee that the system complies.

## N. FDE application and decision

**Application.** The engineer turns discovery answers into a prompt a model can act on and a client can judge, and knows which controls must sit in the application rather than in the prompt.

**Decision the learner can make afterwards.** Write the GCS prompt before sending; check it against its own success criteria; decide what the application must enforce.

## O. Limitations and trade-offs

GCS is the program's own framework (no outside source uses the name) and was not experimentally tested; the underspecification preprints do not test it. Prompt guides from three vendors are summarised in the briefs mostly through tables. The application-enforcement point now rests on one Microsoft page about Entra Agent ID (V5-C11), read by a delegate and awaiting confirmation. Alignment with the approved AINP teaching reference was not checked because reading it is not explicitly allowed (G1-19); the comparison is logged as pending and no older example was imported. The practical Foundry run belongs to the exercise. Agents beyond first level, tools and orchestration are later courses.

## P. Evidence references

| Claim | Scenes | Source | Class | Permitted claim (complete) | Evidence document and anchor | Status | Excluded from narration |
|---|---|---|---|---|---|---|---|
| V5-C5 | s2 | S12 | F | A preprint (arXiv 2505.13360, third version April 2026) reports that under-specified prompts were about twice as likely as specified ones to regress across model or prompt changes, sometimes with accuracy drops above twenty percent; it does not test or recommend a goal, context and success structure. | 04b-Supplementary-Evidence.md: anchor "2x as likely to regress across model or prompt changes" | located, not verified; supported | Any statement that GCS reduces regression or that the structure was tested; the institution and the conference version named by the brief (not seen on the page read). |
| V5-C6 | s2 | S13 | F | A February 2026 preprint found higher variance under underspecified classification prompts than under more explicit instructions; it does not benchmark GCS. | research-brief-chatgpt.md: anchor "higher variance under underspecified classification prompts" | located, not verified; supported | none |
| V2-C6 | s2 | S42 | M | Microsoft's Agent Framework workflow guidance says that in its agent patterns the LLM decides what happens next. | 04b-Supplementary-Evidence.md: anchor "the LLM decides what happens next" | located, not verified; supported | A general definition of the word agent: the page gives none. |
| V5-C1 | s3, s4, s5 | S33 | M | Official Microsoft and Google guides instruct engineers to lock factual tasks to supplied context and to set an explicit when-unsure policy. | research-brief-gemini.md: anchor "lock factual tasks to supplied context" | located, not verified; partial | Output structure guidance appears only in a Gemini table. |
| V5-C3 | s3 | S21 | F | Google's guide advises making the instruction explicit, giving relevant input and specifying constraints and format. | research-brief-chatgpt.md: anchor "Make the instruction explicit, give relevant input and specify constraints and format" | located, not verified; partial | Table row, so the locator is a whole table block. |
| V5-C4 | s3, s6 | S22 | F | Anthropic lists clear success criteria, plus ways to test empirically against them, as prerequisites for prompt engineering. | research-brief-claude.md: anchor "plus ways to test empirically against them" | located, not verified; supported | none |
| V5-C2 | s6 | S20 | F | OpenAI warns that model snapshots can respond differently to the same prompt. | research-brief-chatgpt.md: anchor "OpenAI warns that snapshots can respond differently" | located, not verified; partial | Explicit instructions, context and output format appear only in tables; the OpenAI guide was not read directly. |
| V5-C10 | s8 | S33 | M | Microsoft documentation says a system message influences the model but does not guarantee compliance, so prompt instructions are probabilistic guidance. | research-brief-gemini.md: anchor "prompt instructions remain probabilistic guidance rather than enforceable guarantees" | located, not verified; partial | Any statement that a prompt can or cannot enforce a permission. The enforcement of permissions is covered by V5-C11, not by this claim. |
| V5-C11 | s8 | S44 | M | Microsoft's least-privilege guidance for AI agents recommends allowing only the retrieval tools and actions an agent needs and verifying downstream authorization on each call rather than relying on the orchestrator alone. | 04b-Supplementary-Evidence.md: anchor "verify downstream authorization on each call" | located, not verified; supported | That prompt instructions are insufficient (the page does not say so) and any claim about which layer must enforce what beyond what the page states. |
| V5-C7 | s9 | S31 | M | Microsoft Foundry is the current name; Azure AI Studio and Azure AI Foundry are earlier names, and the resource model is a single Foundry resource with projects. | research-brief-claude.md: anchor "Foundry resource (single, with projects)" | located, not verified; supported | none |

Class key: F reported fact (a brief or a delegate-read primary page states it; not independently verified), M Microsoft product fact, C established conceptual explanation, A academic recommendation, L search limitation or lesson note (not a claim). Located means the anchor was found in one paragraph; it does not mean verified. Illustrative and hypothetical items are listed in `07-Case-Study-Strategy.md`. The complete record of every factual claim is in `15-Claim-Records.md`.

## Q. Proposed Key Takeaways (points to be made, not wording)

- State goal, context and success.
- An agent needs a goal to choose steps and to stop.
- A prompt guides; the application enforces.
- Evaluate the output against the stated success.

The animated outro is a separate asset titled exactly "Key Takeaways", of 65 to 88 spoken words, introducing nothing new and repeating no earlier recap. No outro script is written in this phase.

## R. Indicative duration and word budget

| Part | Words | Minutes at 144 wpm | Rule |
|---|---|---|---|
| Main teaching (9 scenes) | 1305 | 9:04 | target 1,152 to 1,440 words; 130 words minimum per scene |
| Presenter introduction | 65 to 88 | 0:32 | separate asset |
| Key Takeaways outro | 65 to 88 | 0:32 | separate asset |
| Assembled (indicative) | 1457 | 10:07 | twelve minutes is the maximum; advise above ten |

Planned from scene budgets. Actual timing is measured only after a voiced build, which is after Gate 2. Nothing is added to reach a duration.

## S. Dependencies and unresolved questions

- **Decisions carried:** G1-03, G1-07, G1-19.
- G2 narrowed: one Microsoft page supports downstream authorization checks; layer-by-layer enforcement remains an academic synthesis.
- AINP teaching reference comparison pending (G1-19).
- Unresolved (V5-C1): Output structure guidance appears only in a Gemini table.
- Unresolved (V5-C3): Table row, so the locator is a whole table block.
- Unresolved (V5-C2): Explicit instructions, context and output format appear only in tables; the OpenAI guide was not read directly.
- Unresolved (V5-C10): The enforcement of permissions is covered by V5-C11, not by this claim.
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
- [ ] The misconception "GCS is an industry standard." is addressed.
- [ ] The misconception "A longer prompt is a better prompt." is addressed.
