# Week 1 academic scope: Prompting, Discovery and Evaluations

Status: scope for research, approved as the research scope by the program owner's instruction of 18 December 2026. It is not yet a video plan. The master sheet (`../program-documents/FDE_Program_Structure.xlsx`) is the primary source and has not been modified; refinements it would need are listed separately under "Proposed sheet refinements". The video breakdown is decided after research and academic review.

## 1. Course position

Course 1, Goal-oriented Prompting for Agents (Stage 1 of the program's learning sequence: goal-oriented prompting). Week 1 of 2 in this course. Learners are technical and code-writing, new to generative AI work and to client-facing delivery. Week 2 follows with context and process mapping.

## 2. Four connected conceptual areas

These are content groupings for research and planning, not a number of videos.

| Area | What it teaches | Sheet topic and learning outcome |
|---|---|---|
| A. LLM behaviour in real applications | How an engineer should think about how LLMs process text, context windows and their limits, documents in the prompt, reasoning, non-reasoning and hybrid models, non-determinism, token cost, and how to judge whether goal-oriented prompting is enough for a business problem. Practical consequences, not model architecture. | Topic 1; outcome 1 |
| B. Client discovery and problem identification | Vague and incomplete briefs, stakeholder expectations, discovery interviews and the four question types, symptoms versus root causes, forming an evidence-backed problem hypothesis, recording missing information and open questions, and discovery meta-prompting as support for, never a replacement of, stakeholder conversations. Builds on the pre-work problem space. | Topic 2; outcome 3 |
| C. Goal-oriented prompting | Turning discovery findings into a prompt with the Goal, Context, Success (GCS) pattern: clear goals, relevant context, constraints and information sources, measurable success criteria; a vague prompt compared with a GCS prompt; checking that an output answers the real requirement; the link to the Foundry exercises. GCS is this program's framework, not an industry standard. | Topic 2 (its GCS lines); outcome 2 |
| D. Evaluating LLM outputs (concepts) | Why plausible is not correct; gold sets of verified facts; fact-level evaluation; correct, wrong, made up and not found; precision and recall for facts; hallucination identification; acceptance criteria and pass thresholds; reviewing before sharing; token use and cost; improving prompts from findings. Evaluation complements software testing and does not replace it. | Hands-on item 2 and the case text only; outcome 4 |

## 3. Where each kind of content is delivered

| Delivery | Week 1 content |
|---|---|
| Animated conceptual videos (the pipeline builds these) | All four areas at concept level, taught with the connecting case. |
| Demonstrations (candidates, to be decided at planning; none is built in this phase) | The same prompt run twice to show variation (A); a document too long or too noisy for a prompt (A); a vague prompt beside a GCS prompt (C); a small gold-set scoring table filled in (D). Each is a short demonstration inside a video or in the hands-on; the plan decides which. |
| Microsoft Foundry activities (hands-on item 1) | Projects, model deployments and model calls in the Foundry portal; putting client documents in a prompt; plain prompt versus GCS prompt on the same model. |
| Python or SDK implementation (hands-on) | Foundry SDK calls; scoring outputs; computing precision and recall; token tracking per run. |
| Mentored learning session (MLS) | Running the discovery interview with the COO (mentor plays the COO); turning findings into a GCS prompt; sending it to a Foundry model with the insurer's documents; measuring answers against a gold set; delivering a Discovery Brief (hypothesis, verified client research document, open questions). |
| Deferred to later weeks | Context and expert know-how, packaged prompts, process mapping, baselines and target KPIs (Week 2); evaluation-first design with a golden set agreed with a domain expert, structured outputs, validation, retries, PII protection and model choice per step (Week 3); retrieval, tools, agents and orchestration (later courses). |

The videos prepare learners for the practical work and do not contain lab steps. Anything in Hands-on or the MLS is never narrated.

## 4. Connecting case: the insurer

Source: the master sheet's MLS case for Week 1. The sheet states only: a mid-size general insurer; the COO says claims are "too slow"; customer complaints are rising; the regulator has started asking questions; the board wants an AI solution within the quarter; the brief has no numbers, no process detail and no named owner; on the first day the engineer must find out what is really causing the delay before anything is built.

Not stated, and never to be invented: claims processing times, complaint figures, root causes, financial losses, process ownership, bottlenecks, the content of the insurer's documents. The case is a teaching scenario. It is never presented as a real deployment. Other examples appear only where they improve understanding, and only if documented and attributed.

How the story progresses across the week:

1. An ambiguous brief arrives, and the engineer must first understand what an LLM can and cannot reliably do with the client's documents (Area A).
2. The engineer investigates what the client wants and what is actually going wrong (Area B), arriving at a hypothesis the evidence supports so far, with open questions listed.
3. The engineer turns the findings into a structured prompt (Area C).
4. The engineer checks the output against verified facts before anyone relies on it (Area D).
5. The result is a reliable discovery brief for the stakeholder discussion. The brief is the hands-on and MLS deliverable; the videos prepare for it.

## 5. Relation to the pre-work

Details in `curriculum-traceability.md`. In short: the pre-work taught the role, the three spaces, request versus problem, the Five Whys, baselines and success criteria, the options for a solution, and testing versus evaluation, all at introductory depth (confirmed from the delivered decks). Week 1 extends discovery into interviewing and hypotheses, introduces everything about LLM behaviour, prompting and output evaluation, and assumes none of the generative AI foundations the sheet lists for other pre-work sessions, because no material for them is available.

## 6. Platform

Concepts are provider-neutral where the topic allows. Microsoft Foundry is named where the learning outcomes require it (outcome 2). Terms verified on 18 December 2026 from Microsoft documentation (naming only; the research confirms the rest):

| Term | Current usage | Source |
|---|---|---|
| Microsoft Foundry | The current name. "Azure AI Foundry" is the previous name, and "Azure AI Studio" the one before. Some pages and screenshots still use older names. | Microsoft Learn, "What is Microsoft Foundry" (learn.microsoft.com/azure/foundry/what-is-foundry) |
| Foundry portal | A new portal and a classic portal both exist, at the same address with a switch. A learner should be told which one the exercises use. | Same page; Microsoft Tech Community, "The Great Foundry Shift" |
| Resource and project | A project belongs to a single Foundry resource. The older hub-based structure is documented as classic. | Microsoft Learn training module; the same page |
| Foundry Tools | The current name for what was Azure AI Services. | Same page |
| Python SDK | The `azure-ai-projects` package (2.x); the Microsoft Learn reference shows version 2.3.0 or above and Entra ID authentication. Code for the 1.x series is incompatible with 2.x. | Microsoft Learn, azure-ai-projects readme |
| Calling a model | Through the project's OpenAI-compatible client; the deployment name is the model name in the request. The Responses API is the documented direction; verify whether chat completions remain the better teaching route. | Same readme and Foundry quickstarts |
| Azure ML | Appears in the sheet's tools list for Week 1. Its role in a Week 1 prompting and evaluation workflow is unclear. See open decision W1-5. | Master sheet |

The research must confirm model names, limits, prices and deployment types; none is stated here.

## 7. Carried forward from pre-work QC

Every safeguard in `profiles/fde/qc-guidelines.md` section 4 and `program-documents/stakeholder-feedback.md` applies to Week 1 content: a coherent instructor-led storyline; worked examples that stay understandable from start to finish; why a concept matters, how it works and where it applies; no research-report language and no internal planning language in narration; no repetition of pre-work; no arbitrary numerical frameworks; limits stated for every approach; evaluation never described as replacing testing; no concept borrowed from a later week to look comprehensive; the logo-free blue and white template and the approved copyright line.

## 8. Proposed sheet refinements (not applied)

The master sheet has not been changed. If the program owner agrees, these would be made in the sheet by its owner. Each is also in `../program-documents/open-decisions.md`.

| # | Proposal | Reason |
|---|---|---|
| P1 | Add a conceptual topic "Evaluating LLM outputs" to Week 1 Topics, with subtopics for Area D (why plausible is not correct, gold sets, fact-level evaluation, precision and recall, hallucination identification, acceptance criteria, review before sharing, token cost, improving prompts). | Outcome 4 now appears only under Hands-on. |
| P2 | Make "Goal-oriented prompting (GCS)" its own numbered topic. | The line sits inside "Client discovery" with its own sub-bullets and looks like a missing topic number. |
| P3 | Add "how LLMs process information" and "deciding whether goal-oriented prompting is enough" as subtopics of topic 1. | Outcome 1 names the second; the first is implied by token cost and context. |
| P4 | Add "problem hypothesis" and "open questions" as subtopics of Client discovery. | They are named in the MLS deliverable and Area B and not in the topics. |
| P5 | Give the MLS case a title. | Other weeks' cases are titled. |
| P6 | Clarify the role of Azure ML in Week 1, or remove it from the tools list. | See W1-5. |
