# 01. Revised academic scope: Week 1, Prompting, Discovery and Evaluations

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

## 1. Position and learner

Course 1, Goal-oriented Prompting for Agents, Stage 1 of the program's own sequence (goal-oriented prompting; Stage 2 deterministic workflows, Stage 3 agents in a fixed design and Stage 4 deep agents come later). Week 1 of 2. Learners code and call APIs and are new to generative AI work and to client-facing delivery. Source of truth: `FDE/week1/module-inputs.md`, generated from the master sheet, which is unchanged.

## 2. Learning outcomes (sheet wording) and how far the videos take them

| LO | Sheet wording | Videos | Taught to the point of |
|---|---|---|---|
| 1 | Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting (Stage 1) is enough. | 1, 2 | explain, and choose between one call, a workflow and an agent at first level |
| 2 | Understand goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success, and run them on a Foundry model. | 5 | explain and write a GCS prompt on paper; running it on a Foundry model is hands-on |
| 3 | Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt (discovery as meta-prompting). | 3, 4, and the handover in 5 | explain and rehearse by worked example; running the interview is Mentored Learning Session work |
| 4 | Learn how to evaluate LLM outputs against a gold set using fact-level precision and recall, and how to identify hallucinations before outputs are shared. | 6, 7 | explain and work through by hand; scoring a live run is hands-on work |

## 3. Four areas retained, with one addition

| Area | Teaches | Sheet topic | Videos |
|---|---|---|---|
| A. LLM behaviour in real applications | tokens, windows, documents in prompts, reasoning, non-determinism, token cost, what a call is, and whether one call is enough, including a first-level introduction to the agent | Topic 1; LO1 | 1, 2 |
| B. Client discovery | vague briefs, stakeholders, the sponsor interview, question types, symptoms and causes, hypothesis, open questions | Topic 2; LO3 | 3, 4 |
| C. Goal-oriented prompting | GCS, why a goal suits agentic work, what prompting cannot guarantee, plain against GCS | Topic 2 GCS lines; LO2 | 5 |
| D. Evaluating outputs (concepts) | hallucination, gold sets, fact-level scoring, precision and recall, pass marks, token tracking | Hands-on 2 and the case text only; LO4 (proposal P1) | 6, 7 |

## 4. Stakeholder requirement added in this revision

> Provide a first-level introduction to the term Agent and explain why Goal-oriented Prompting is the right approach to prompt Agentic systems.

Placement and coverage are in `06-Video-Structure-and-Sequencing.md`. The wording of this requirement is read as: why goal-oriented prompting suits tasks done by agents, without presenting it as the right approach for every task. The requirement is recorded as amendment P8 for approval.

## 5. Where each kind of content is delivered

| Delivery | Week 1 content |
|---|---|
| Animated conceptual videos | All four areas at concept level, taught through the connecting case where it helps. |
| Foundry activities (hands-on 1) | Projects, deployments, model calls, client documents in a prompt, plain against GCS on the same model. Videos name vocabulary only. |
| Python (hands-on 2) | Gold sets, scoring, precision and recall, pass marks, hallucination checks, token tracking. Videos teach the concepts and stop. |
| Mentored Learning Session | The COO discovery interview, the GCS prompt, the Foundry run on the insurer's documents, gold set measurement, the Discovery Brief. Never narrated or previewed. |
| Deferred to later weeks and courses | Expert know-how and packaged prompts, process mapping, baselines and target KPIs (Week 2); golden set agreed with an expert, structured outputs, validation, retries, PII protection, model choice per step (Week 3); retrieval, tools, agents beyond first level and orchestration (later courses). |

## 6. Working design decisions applied in this revision

These are working decisions given for this revision. They are not stakeholder approvals and are recorded in `10-Stakeholder-Decisions.md` as open for confirmation.

| # | Decision | How it is applied |
|---|---|---|
| 1 | Main teaching content targets 8 to 10 minutes of speech per video. | Applied: every plan budgets 8.7 to 9.1 minutes of main speech (estimate). |
| 2 | Twelve minutes remains the maximum. | Applied: indicative assembled length is 9.8 to 10.2 minutes (estimate; presenter and outro at 76 words each). |
| 3 | The 130-word minimum applies to main teaching scenes. | Applied: no scene is budgeted under 130 words. |
| 4 | Presenter introductions are separate assets of 65 to 88 spoken words. | Applied as a budget; none written. |
| 5 | Animated outros are separate assets of 65 to 88 words titled exactly Key Takeaways. | Applied as a budget; takeaway points only; none written. |
| 6 | No additional summary scene. | Applied: no summary, cover, agenda or landing scene is planned. |
| 7 | Planning baseline 2.4 words a second (144 words a minute). | Applied to every duration figure. |
| 8 | Main narration ordinarily 1,152 to 1,440 words, timing validated later. | Applied: 1,255 to 1,310 words per video. |
| 9 | Never add filler to reach a duration. | Applied: scene budgets follow the teaching; the budgets sit near the lower half of the range. |
| 10 | Mandatory pointer in CLAUDE.md to overrides, manifest and script design principles. | Done in CLAUDE.md section 3. |
| 11 | Correct the backup checksum path issue without changing backed-up files. | Done: SHA256SUMS-corrected.txt added beside the preserved original; all six files verified in the backup and against the live originals. |
| 12 | Historical segment files stay excluded from generation; nothing deleted. | Applied: unchanged excluded trees; nothing moved or deleted. |
| 13 | Preserve other profiles; scope check_person. | Done: person-name rules now apply only to the fde-v2 workflow; v1 behaviour is as before the reset. |
| 14 | Browser testing and live voice validation stay pending before pilot generation. | Recorded as pending; not attempted. |

## 7. Proposed curriculum amendments (none applied)

The master sheet is not modified. Each item is a proposal, listed apart from the genuine mappings, and none settles W1-23.

| Id | Carried by | Proposal | Needed by | Recommendation |
|---|---|---|---|---|
| P1 | G1-02 (W1-23) | Add a conceptual topic, Evaluating LLM outputs, with subtopics for the content the sheet lists only under Hands-on item 2 and the case text. | Videos 6 and 7 | Recommended: accept (see 10). |
| P2 | G1-03 | Make Goal-oriented prompting (GCS) its own numbered topic. | Video 5 | Recommended: accept; no content change. |
| P3 | G1-04a | Add how LLMs process information and deciding whether goal-oriented prompting is enough as subtopics of topic 1. | Videos 1 and 2 | Recommended: accept; outcome one already names the second. |
| P4 | G1-04b | Add problem hypothesis and open questions as subtopics of Client discovery. | Video 4 | Recommended: accept; both are in the MLS deliverable. |
| P5 | G1-05a | Give the MLS case a title. | none | Cosmetic; no effect on videos. |
| P6 | G1-05b (W1-5, W1-22) | Clarify or remove Azure ML from the Week 1 tools list. | none | Not taught; sheet owner to decide. |
| P7 | G1-06 | Add understanding stakeholder expectations as a subtopic of Client discovery (a scope addition of 18 December 2026). | Video 3 | Recommended: accept. |
| P8 | G1-07 | Record, as an in-scope first-level concept, the introduction to the term agent and the rationale for goal-oriented prompting with agentic systems (a stakeholder requirement). | Videos 2 and 5 | Recommended: accept. |

## 8. The connecting case

The master sheet's insurer is an application of the learning, introduced only after the concept it applies and never as an opening. Details in `07-Case-Study-Strategy.md`.

## 9. Platform

Concepts are provider neutral. Microsoft Foundry is named in Video 5 as vocabulary only (outcome two). Names were taken from the briefs' reading of Microsoft documentation and are re-checked on the recording date (W1-19).
