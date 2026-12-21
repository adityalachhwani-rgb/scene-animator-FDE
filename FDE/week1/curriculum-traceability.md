# Week 1 curriculum traceability matrix

Every Week 1 learning outcome, sheet topic, subtopic, hands-on item and scope item, traced to its area, what the pre-work already did (only what the delivered decks confirm), how Week 1 treats it, how it is delivered, and the research questions in `research/research-questions.md` that gather its evidence. "Sheet" means the master sheet as supplied; "scope addition" means in the 18 December 2026 scope but not in the sheet, with the proposal that would add it (`academic-scope.md`, section 8).

Legend for treatment: **New** not in the pre-work. **Extends** builds on pre-work with new substance. **Revisit** one sentence of reference only, no re-teaching. Delivery: **Video** conceptual video; **Demo** candidate demonstration; **Foundry**; **Python**; **MLS**.

## Learning outcomes

| LO | Outcome (sheet wording, shortened) | Areas | Delivered by |
|---|---|---|---|
| 1 | Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid, non-determinism, token cost) and identify business problems where Stage 1 prompting is enough | A | Video; Demo |
| 2 | Understand goal-oriented prompts with GCS and run them on a Foundry model | C | Video for GCS; Foundry and Python for running |
| 3 | Run a discovery interview that separates symptoms from root causes, and turn answers into a GCS prompt | B, C | Video for the method; MLS for running the interview |
| 4 | Evaluate LLM outputs against a gold set using fact-level precision and recall, and identify hallucinations before outputs are shared | D | Video for concepts (scope addition); Python and MLS for doing it |

## Topic 1 and Area A

| Item | Source | Pre-work | Treatment | Delivery | Research |
|---|---|---|---|---|---|
| how LLMs process information | scope addition (P3) | not covered | New | Video | A1 |
| context windows and implications | sheet outcome 1; subtopic "long context: cost and lost details" | not covered | New | Video; Demo | A2, A3 |
| long-context limitations | sheet "long context: cost and lost details" | not covered | New | Video | A3 |
| documents in the prompt: when it works, when it breaks | sheet | not covered (pre-work used a claims document only as an example) | New | Video; Demo | A4 |
| reasoning vs non-reasoning vs hybrid models | sheet | not covered | New | Video | A5 |
| non-determinism | sheet | not covered | New | Video; Demo | A6 |
| token cost of a task | sheet | not covered | New | Video | A7 |
| is goal-oriented prompting enough | sheet outcome 1; scope addition as subtopic (P3) | Extends: the pre-work taught five solution options (rule, classic model, one model call, workflow, agent) with no ranking | Extends | Video | A8 |

## Topic 2 and Area B

| Item | Source | Pre-work | Treatment | Delivery | Research |
|---|---|---|---|---|---|
| vague client briefs | sheet | Revisit: request versus problem (lesson 4) | Extends | Video | B1 |
| understanding stakeholder expectations | scope addition | not covered | New | Video | B2 |
| the executive sponsor interview | sheet | interviews named as one way to investigate (lesson 4) | Extends | Video; MLS | B3 |
| discovery question types: open, probing, quantifying, confirming | sheet | not covered | New | Video | B3 |
| symptoms vs root causes | sheet | Covered at introductory depth, with the Five Whys (lesson 4) | Revisit, then extend | Video | B4 |
| evidence-backed problem hypothesis | scope addition (P4); MLS deliverable | partial: a request reframed as a measurable problem (lesson 4 worked example) | Extends | Video; MLS | B5 |
| missing information and unresolved questions | scope addition (P4); MLS deliverable ("open questions") | not covered | New | Video; MLS | B6 |
| discovery as meta-prompting | sheet outcome 3 | not covered | New | Video | B7 |

## Topic 2 and Area C

| Item | Source | Pre-work | Treatment | Delivery | Research |
|---|---|---|---|---|---|
| Goal-oriented prompting (GCS) | sheet (unnumbered line inside topic 2; see P2) | not covered; success criteria and baselines were taught as discovery ideas, not prompt design | New | Video | C1 |
| the GCS pattern: goal, context, success | sheet | not covered | New | Video | C1, C2 |
| from discovery answers to a GCS prompt | sheet | not covered | New | Video; MLS | C1, C5 |
| plain prompt vs GCS prompt | sheet | not covered | New | Video; Demo; Foundry | C3 |
| constraints and information sources | sheet outcome 2 | not covered | New | Video | C4 |
| is the output addressing the business requirement | scope addition | partial: success criteria (lesson 4) | Extends | Video | C5 |
| connection to the Foundry exercises | sheet outcome 2 | not covered | New | Video | C6 |

## Area D (sheet: Hands-on item 2 and the case text only)

| Item | Source | Pre-work | Treatment | Delivery | Research |
|---|---|---|---|---|---|
| why plausible is not correct | scope addition (P1) | Revisit: software testing versus AI evaluation as complementary (lessons 6 and 7) | New | Video | D1, D8 |
| gold sets: purpose and design | sheet Hands-on 2 | not covered | New (concept in video; building the set in hands-on) | Video; Python | D2 |
| scoring outputs: correct, wrong, made up, not found | sheet Hands-on 2 | not covered | New | Video; Python | D1, D3 |
| precision and recall | sheet Hands-on 2 | not covered | New | Video; Python | D3 |
| pass marks: acceptable vs unacceptable | sheet Hands-on 2 | not covered | New | Video; Python | D4 |
| hallucination checks | sheet Hands-on 2; outcome 4 | not covered | New | Video; Python | D1 |
| reviewing outputs before sharing | scope addition; outcome 4 | not covered | New | Video; MLS | D5 |
| token tracking per run | sheet Hands-on 2 | not covered | New (cost view in video; tracking in hands-on) | Video; Python | D6, A7 |
| improving prompts from evaluation findings | scope addition (P1) | not covered | New | Video | D7 |

## Hands-on and MLS (never narrated)

| Item | Source | Delivered by | Videos must |
|---|---|---|---|
| Foundry SDK: projects, model deployments, model calls | sheet Hands-on 1 | Foundry; Python | prepare the vocabulary only (C6) |
| client documents in the prompt | sheet Hands-on 1 | Foundry | teach when it works and breaks (A4), no steps |
| plain vs GCS prompt on the same model | sheet Hands-on 1 | Foundry | teach the comparison idea (C3), no steps |
| gold sets, scoring, precision and recall, pass marks, hallucination checks, token tracking | sheet Hands-on 2 | Python | teach the concepts (D) and stop |
| COO discovery interview, GCS prompt, Foundry run with the insurer's documents, gold-set measurement, Discovery Brief | sheet MLS case | MLS | prepare, never describe the session or its documents |

## Not in Week 1

| Item | Where it belongs |
|---|---|
| expert know-how, packaged prompts, system prompts in code, reference files, versioning | Week 2 |
| process mapping, baselines, target KPI, client sign-off on the problem | Week 2 |
| scoring rubrics for a packaged prompt | Week 2 |
| golden test set agreed before writing prompts, structured outputs, validation, retries, PII protection, model choice per step | Week 3 |
| retrieval, tools, agents, orchestration, observability | later courses |

Overlap to watch: Area D introduces gold sets and pass marks; Week 3 revisits them as evaluation-first design. Week 1 teaches what they are; Week 3 teaches how a team agrees them before building.

## Video mapping (Phase 3, 18 December 2026)

The seven recommended videos and where each item above lands. Scene numbers refer to `animated-video/plan/individual-plans/`. The full table with evidence and status is `animated-video/plan/coverage-matrix.md`.

| Area | Video | Items |
|---|---|---|
| A | 1 Tokens, Windows and Long Documents | how LLMs process information; context windows; long-context limitations; documents in the prompt |
| A | 2 Reasoning, Repeatability and Cost | reasoning vs non-reasoning vs hybrid; non-determinism; token cost; is goal-oriented prompting enough |
| B | 3 Finding the Real Problem Behind a Vague Request | vague client briefs; stakeholder expectations; the executive sponsor interview; question types |
| B | 4 From Symptoms to a Testable Hypothesis | symptoms vs root causes; evidence-backed hypothesis; missing information; discovery as meta-prompting; answers to a prompt |
| C | 5 Writing a Prompt That Says What Success Is | GCS; plain vs GCS; constraints and sources; output against the business need; the Foundry call vocabulary |
| D | 6 Why a Fluent Answer Can Still Be Wrong | plausible is not correct; hallucination; gold sets; four labels; testing and evaluation |
| D | 7 Scoring Answers Against Verified Facts | precision and recall; pass marks; review before sharing; token tracking; improving prompts; module close |

