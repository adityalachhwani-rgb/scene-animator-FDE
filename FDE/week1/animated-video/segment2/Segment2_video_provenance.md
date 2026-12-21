# Provenance: Segment 2, Reasoning, Repeatability and Cost

Module: Prompting, Discovery and Evaluations. Documents cited: draft-1.1-reread-2026-12-21, research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Reasoning models generate reasoning tokens in addition to input and output tokens; reasoning tokens never appear in the message content, occupy space in the context window and are billed as output tokens (Azure OpenAI reasoning models); usage reports them (completion_tokens_details.reasoning_tokens on Chat Completions, output_tokens_details.reasoning_tokens on Responses) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 3 | The reasoning_effort parameter (reasoning.effort in the Responses API); options are model-dependent: none, minimal, low, medium, high, xhigh, max; supported values and defaults vary by model; the higher the effort, the longer the model spends on the request, which generally produces more reasoning tokens | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 3 | Reserve at least 25,000 tokens for reasoning and output while getting a feel for a workload, then tune the buffer | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 4 | A single request can spend anywhere from a few hundred to tens of thousands of reasoning tokens depending on how hard the problem is | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 4 | xhigh: use it when your evaluations show a gain that justifies the extra latency and cost; max: compare with xhigh before switching | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 4 | Several Azure OpenAI reasoning models accept reasoning_effort none (gpt-5.1 defaults to none); gpt-6.3-astra does not support none | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 4 | Anthropic describes Claude Sonnet (Claude Sonnet 5.5, announced 28 September 2026) as a 'Hybrid reasoning model'; 'API users have fine-grained control over the model's thinking effort' | draft-1.1-reread-2026-12-21 | 1 | https://www.anthropic.com/claude/sonnet 2026-09-28 |  | yes | |
| 5 | Horace He with others at Thinking Machines Lab: 1,000 completions of one prompt at temperature 0 on Qwen3-235B-A22B-Instruct-2507 gave 80 unique completions; cause traced to lack of batch invariance as server load changes batch size | research-brief-claude | 1 | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ 2025-09-10 |  |  | |
| 5 | Determinism isn't guaranteed with reproducible output; with a seed the system makes a best effort to sample deterministically | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/foundry-classic/openai/how-to/reproducible-output 2026-06-05 |  | yes | |
| 5 | Supported parameters differ by model (API and feature support tables) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 6 | Illustrative agreement example: 4 of 5 runs agree; 4 / 5 = 80 percent. Agreement measures consistency; correctness is checked against the document | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | Microsoft's pricing page quotes input and output separately per 1M tokens, per model, with deployment variants; prices are estimates; no usable figures were visible on 21 December 2026 | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://azure.microsoft.com/en-us/pricing/details/ai-foundry-models/microsoft/ |  | yes | |
| 7 | Illustrative: 62,000 x 2 / 1,000,000 = 0.124; 3,000 x 8 / 1,000,000 = 0.024; 0.124 + 0.024 = 0.148 units | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 8 | Reasoning tokens are billed as output tokens (Azure OpenAI reasoning models); reasoning tokens share the context window with input and visible output | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  | yes | |
| 8 | Illustrative: output 3,000 + 7,000 = 10,000; 10,000 x 8 / 1,000,000 = 0.080; 0.124 + 0.080 = 0.204; 0.204 / 0.148 = 1.378 (about 38 percent more); 25 x 0.204 = 5.1; 62,000 + 25,000 = 87,000; 128,000 - 87,000 = 41,000 (illustrative window) | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 9 | Use the lowest level of complexity that reliably meets your requirements; levels: direct model call (a single language model call with a well-crafted prompt; single-step tasks), single agent with tools, multiagent orchestration; if prompt engineering can solve the problem, you don't need an agent | draft-1.1-reread-2026-12-21 | 1 | https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns 2026-12-09 |  |  | |

## Single-source claims

- Scene 4: Anthropic describes Claude Sonnet (Claude Sonnet 5.5, announced 28 September 2026) as a 'Hybrid reasoning model'; 'API users have fine-grained control over the model's thinking effort' (draft-1.1-reread-2026-12-21)
- Scene 5: Horace He with others at Thinking Machines Lab: 1,000 completions of one prompt at temperature 0 on Qwen3-235B-A22B-Instruct-2507 gave 80 unique completions; cause traced to lack of batch invariance as server load changes batch size (research-brief-claude)
- Scene 6: Illustrative agreement example: 4 of 5 runs agree; 4 / 5 = 80 percent. Agreement measures consistency; correctness is checked against the document (research-brief-claude)
- Scene 7: Illustrative: 62,000 x 2 / 1,000,000 = 0.124; 3,000 x 8 / 1,000,000 = 0.024; 0.124 + 0.024 = 0.148 units (research-brief-chatgpt)
- Scene 8: Illustrative: output 3,000 + 7,000 = 10,000; 10,000 x 8 / 1,000,000 = 0.080; 0.124 + 0.080 = 0.204; 0.204 / 0.148 = 1.378 (about 38 percent more); 25 x 0.204 = 5.1; 62,000 + 25,000 = 87,000; 128,000 - 87,000 = 41,000 (illustrative window) (research-brief-chatgpt)
- Scene 9: Use the lowest level of complexity that reliably meets your requirements; levels: direct model call (a single language model call with a well-crafted prompt; single-step tasks), single agent with tools, multiagent orchestration; if prompt engineering can solve the problem, you don't need an agent (draft-1.1-reread-2026-12-21)

## Contradictions and the side taken

None.

## MONITOR flags

- Scene 3: Reasoning models generate reasoning tokens in addition to input and output tokens; reasoning tokens never appear in the message content, occupy space in the context window and are billed as output tokens (Azure OpenAI reasoning models); usage reports them (completion_tokens_details.reasoning_tokens on Chat Completions, output_tokens_details.reasoning_tokens on Responses)
- Scene 3: The reasoning_effort parameter (reasoning.effort in the Responses API); options are model-dependent: none, minimal, low, medium, high, xhigh, max; supported values and defaults vary by model; the higher the effort, the longer the model spends on the request, which generally produces more reasoning tokens
- Scene 3: Reserve at least 25,000 tokens for reasoning and output while getting a feel for a workload, then tune the buffer
- Scene 4: A single request can spend anywhere from a few hundred to tens of thousands of reasoning tokens depending on how hard the problem is
- Scene 4: xhigh: use it when your evaluations show a gain that justifies the extra latency and cost; max: compare with xhigh before switching
- Scene 4: Several Azure OpenAI reasoning models accept reasoning_effort none (gpt-5.1 defaults to none); gpt-6.3-astra does not support none
- Scene 4: Anthropic describes Claude Sonnet (Claude Sonnet 5.5, announced 28 September 2026) as a 'Hybrid reasoning model'; 'API users have fine-grained control over the model's thinking effort'
- Scene 5: Determinism isn't guaranteed with reproducible output; with a seed the system makes a best effort to sample deterministically
- Scene 5: Supported parameters differ by model (API and feature support tables)
- Scene 7: Microsoft's pricing page quotes input and output separately per 1M tokens, per model, with deployment variants; prices are estimates; no usable figures were visible on 21 December 2026
- Scene 8: Reasoning tokens are billed as output tokens (Azure OpenAI reasoning models); reasoning tokens share the context window with input and visible output

## Topic and learning outcomes

- Topic: How LLMs behave in real work: reasoning vs non-reasoning vs hybrid models; non-determinism; token cost of a task; deciding whether goal-oriented prompting is enough
- Learning outcome: Outcome 1: explain how LLMs behave (reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting is enough (supported by all three briefs; scope addition P3 pending, W1-23)
