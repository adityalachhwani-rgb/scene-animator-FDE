# Week 1 consolidated research brief

One reconciled view of `research-brief-chatgpt.md`, `research-brief-gemini.md` and `research-brief-claude.md`, dated 18 December 2026. It is not a concatenation: each finding below was checked against the original source named, and claims that could not be checked are listed in `animated-video/plan/reconciliation.md` and `animated-video/plan/source-register.md`. Product window from 18 June 2026; evidence window from 18 December 2025.

Caveat: agreement between the briefs was never treated as evidence. Where the briefs disagree, both sides are kept in the reconciliation.

## Group A: How LLMs behave in real work

| Finding | Summary | Sources | Caveat |
|---|---|---|---|
| A1 and A2: tokens, context window, maximum output | A token is the unit in which limits and charges are counted. The context window holds the instructions, the documents, the question and the answer together, so room for the answer is whatever is left. Published limits sit in the Microsoft limits table (S1) and change with every model release. | S1, S2 | Re-check on the recording date. |
| A3: long-context limits | Accuracy is highest when the relevant passage is at the start or end of a long input (S8, 2023 models). Chroma tested eighteen models and found reliability falls as input grows (S9, July 2025). A May 2026 preprint finds big drops for an older model and small ones for most newer models, and finds the filler type changes the size of the drop (S10). The narrow lesson: position and length can matter, depending on model and filler. | S8, S9, S10 | Preprint; model-specific. |
| A4: documents in the prompt | Grounding data helps and closer supplied material leaves less room for error (S19). Documents break down on length, conflicts, scanned material and the privacy of what is sent (S5). | S19, S5, S1 | S5 and S19 pre-date the product window. |
| A5: reasoning models | Reasoning tokens are billed as output and take room in the window (S2). Microsoft suggests reserving at least 25,000 tokens. Hybrid is one vendor's label (S14). | S2, S14 | S2 inconsistent on some parameters. |
| A6: non-determinism | Determinism is not guaranteed even with a seed (S3). One thousand temperature-zero completions on an open model gave eighty distinct outputs (S11). | S3, S11 | Open-model demonstration. |
| A7: token cost | Output tokens, including reasoning tokens, usually cost more than input tokens. No official prices were readable, so cost arithmetic uses labelled hypothetical rates. Repeated runs multiply cost. | S2, S4, S6 | Status of Foundry cost features changes. |
| A8: is one prompt enough | Start with the simplest solution and add complexity only when it is needed (S32). | S32 | Vendor guidance. |

## Group B: Client discovery

| Finding | Summary | Sources | Caveat |
|---|---|---|---|
| B1 and B2: vague requests and expectations | An interview study of sixty-five experienced practitioners lists leaders misunderstanding or miscommunicating the problem as the first root cause of AI project failure (S15). | S15 | Thin; W1-14. |
| B3: question types | No source establishes the open, probing, quantifying and confirming grouping. Taught as working practice. | none | W1-12. |
| B4: limits of the Five Whys | One causal chain oversimplifies; map causes and test them (S17, healthcare). | S17 | Specific percentages in one brief not found. |
| B5 and B6: hypothesis and unknowns | Observation, assumption, hypothesis; an assumed slow step can be only partly supported when tested (S18). | S18 | Blog post. No template source. |
| B7: language models in discovery | A model can prepare questions and find gaps. It cannot replace the interview. | none retrieved | W1-13. |

## Group C: Goal-oriented prompting (GCS)

| Finding | Summary | Sources | Caveat |
|---|---|---|---|
| C1 and C2: guides | Microsoft, OpenAI and Google recommend clear instructions, context and output format (S19, S20, S21). Anthropic asks for success criteria and ways to test them first (S22). GCS is the program's own pattern. | S19 to S22 | Two pages undated. |
| C3: vague against specific | Unstated requirements are about twice as likely to regress; specifying everything does not reliably fix it (S12, preprint). Underspecified prompts show more variance in text classification (S13). | S12, S13 | Preprints; direction only. |
| C4 and C5: constraints and judging output | Supply sources, state constraints and allow not found (S19). Read an answer against the need. | S19 | None. |
| C6: where the prompt lives | The prompt is part of a model call to a deployment inside a project. Foundry is the current name of the platform (S31). The Python library is in the 2.x series (S7). | S31, S7 | Hands-on owner decides tools. |

## Group D: Evaluating outputs

| Finding | Summary | Sources | Caveat |
|---|---|---|---|
| D1: hallucination | Two kinds: factuality and faithfulness (S23). A court filing cited seven nonexistent cases (S29). A consulting report contained fabricated references (S30). | S23, S29, S30 | S30 pre-window. |
| D2: gold sets | A set of verified facts. No verified source for how large. | none | W1-16. |
| D3: precision and recall | FActScore measures the share of supported atomic facts (S24). Recall of reference facts is added in a preprint (S25). | S24, S25 | W1-17. |
| D4 and D5: pass marks and review | EIOPA sets no numeric mark and asks for risk-based, proportionate governance (S28). NAIC adoption map lists twenty-five jurisdictions on 1 April 2026 (S27). | S27, S28 | Count will change. |
| D6 and D7: cost and improvement | Repeated evaluation multiplies cost. Foundry evaluations are generally available, with some evaluators and the Cost and Monitoring view in preview (S4). | S4 | Status changes. |
| D8: evaluation and testing | Separate processes with distinct datasets, coupled in practice (S26). | S26 | None. |

## Terminology differences

- Hybrid reasoning is Anthropic's term (S14); Microsoft documents reasoning effort settings instead.
- Meta-prompting in the literature means prompts that generate prompts; the sheet uses it for discovery (W1-13).
- Microsoft Foundry, earlier Azure AI Foundry and Azure AI Studio (S31).
- Context window, maximum output and the amount a model uses reliably are three different things.

## Beyond Week 1, set aside

Structured outputs, retrieval, agents, observability, golden test sets agreed before building (Week 3), process mapping and baselines (Week 2). Adoption and market statistics are outside the program's rules.

## Useful examples kept

The token budget, the cost of repeated reasoning runs, the insurer prompt rewrite, two runs of fact-level scoring. All numbers are labelled hypothetical.
