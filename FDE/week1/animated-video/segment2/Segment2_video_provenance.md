# Provenance: Segment 2, Reasoning, Repeatability and Cost

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Reasoning tokens never appear in the message content, occupy space in the context window and are billed as output tokens; usage reports them (completion_tokens_details.reasoning_tokens) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 3 | reasoning_effort options are model-dependent: none, minimal, low, medium, high, xhigh, max; supported values and defaults vary by model | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 3 | Reserve at least 25,000 tokens for reasoning and output while getting a feel for a workload, then tune the buffer | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 4 | A single request can spend anywhere from a few hundred to tens of thousands of reasoning tokens depending on how hard the problem is | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 4 | Anthropic introduced Claude 3.7 Sonnet as a hybrid reasoning model that can answer near-instantly or think for longer, on 24 February 2025 | research-brief-claude | 1 | https://www.anthropic.com/news/claude-3-7-sonnet 2025-02-24 |  |  | |
| 5 | Horace He with others at Thinking Machines Lab: 1,000 completions of one prompt at temperature 0 on Qwen3-235B-A22B-Instruct-2507 gave 80 unique completions; cause traced to lack of batch invariance as server load changes batch size | research-brief-claude | 1 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 |  |  | |
| 5 | Determinism isn't guaranteed with reproducible output; with a seed the system makes a best effort to sample deterministically | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output 2026-06-05 |  | yes | |
| 5 | Supported parameters differ by model (API and feature support tables) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 6 | Illustrative agreement example: 4 of 5 runs agree; 4 / 5 = 80 percent | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | Microsoft's pricing page quotes input and output separately per 1M tokens, per model and deployment; no usable figures were visible on 21 December 2026 | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://azure.microsoft.com/en-us/pricing/details/ai-foundry-models/microsoft/ |  | yes | |
| 7 | Illustrative: 62,000 x 2 / 1,000,000 = 0.124; 3,000 x 8 / 1,000,000 = 0.024; 0.124 + 0.024 = 0.148 units | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 8 | Reasoning tokens are billed as output tokens | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 8 | Illustrative: output 3,000 + 7,000 = 10,000; 10,000 x 8 / 1,000,000 = 0.080; 0.124 + 0.080 = 0.204; 0.204 / 0.148 = 1.378 (about 38 percent more); 25 x 0.204 = 5.1; 62,000 + 25,000 = 87,000; 128,000 - 87,000 = 41,000 (window: the smallest published size in S1) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 9 | Find the simplest solution possible and only increase complexity when needed; for many applications, optimizing single LLM calls with retrieval and in-context examples is usually enough | research-brief-claude | 1 | https://www.anthropic.com/engineering/building-effective-agents 2024-12-19 |  |  | |

## Single-source claims

- Scene 4: Anthropic introduced Claude 3.7 Sonnet as a hybrid reasoning model that can answer near-instantly or think for longer, on 24 February 2025 (research-brief-claude)
- Scene 5: Horace He with others at Thinking Machines Lab: 1,000 completions of one prompt at temperature 0 on Qwen3-235B-A22B-Instruct-2507 gave 80 unique completions; cause traced to lack of batch invariance as server load changes batch size (research-brief-claude)
- Scene 6: Illustrative agreement example: 4 of 5 runs agree; 4 / 5 = 80 percent (research-brief-claude)
- Scene 7: Illustrative: 62,000 x 2 / 1,000,000 = 0.124; 3,000 x 8 / 1,000,000 = 0.024; 0.124 + 0.024 = 0.148 units (research-brief-chatgpt)
- Scene 8: Illustrative: output 3,000 + 7,000 = 10,000; 10,000 x 8 / 1,000,000 = 0.080; 0.124 + 0.080 = 0.204; 0.204 / 0.148 = 1.378 (about 38 percent more); 25 x 0.204 = 5.1; 62,000 + 25,000 = 87,000; 128,000 - 87,000 = 41,000 (window: the smallest published size in S1) (research-brief-chatgpt)
- Scene 9: Find the simplest solution possible and only increase complexity when needed; for many applications, optimizing single LLM calls with retrieval and in-context examples is usually enough (research-brief-claude)

## Contradictions and the side taken

None.

## MONITOR flags

- Scene 3: Reasoning tokens never appear in the message content, occupy space in the context window and are billed as output tokens; usage reports them (completion_tokens_details.reasoning_tokens)
- Scene 3: reasoning_effort options are model-dependent: none, minimal, low, medium, high, xhigh, max; supported values and defaults vary by model
- Scene 3: Reserve at least 25,000 tokens for reasoning and output while getting a feel for a workload, then tune the buffer
- Scene 4: A single request can spend anywhere from a few hundred to tens of thousands of reasoning tokens depending on how hard the problem is
- Scene 5: Determinism isn't guaranteed with reproducible output; with a seed the system makes a best effort to sample deterministically
- Scene 5: Supported parameters differ by model (API and feature support tables)
- Scene 7: Microsoft's pricing page quotes input and output separately per 1M tokens, per model and deployment; no usable figures were visible on 21 December 2026
- Scene 8: Reasoning tokens are billed as output tokens

## Topic and learning outcomes

- Topic: How LLMs behave in real work: reasoning vs non-reasoning vs hybrid models; non-determinism; token cost of a task; deciding whether goal-oriented prompting is enough
- Learning outcome: Outcome 1: explain how LLMs behave (reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting is enough (supported by all three briefs; scope addition P3 pending, W1-23)
