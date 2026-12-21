# Provenance: Segment 1, Tokens, Windows and Long Documents

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 4 | Context window is the total number of tokens a model can process in a request; max output tokens is an upper limit, not a guaranteed output size | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 |  | yes | |
| 4 | The usage object in every response reports the exact token count for the request | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  |  | |
| 5 | Context windows of models sold by Azure range from 128,000 to 1,050,000 tokens; max output from 4,096 to 128,000 tokens, by model and deployment type | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 | The Phase 3 plan (read 18 December 2026, page dated 24 November 2026) gave output caps from about sixteen thousand; the page re-read on 21 December 2026 still lists two older text models at 4,096. | yes | |
| 5 | Separate input and output values are individual limits, not additive allowances that can always be used together | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 |  |  | |
| 5 | The usage object in every response reports the token counts for the request | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  |  | |
| 5 | Token budget, illustrative: 2,000 + 60,000 = 62,000 input; reserve 10,000 for the answer; 62,000 + 10,000 = 72,000; 128,000 - 72,000 = 56,000 remaining. Usage, illustrative: 62,000 + 3,000 = 65,000 used of 128,000. The window is the smallest published size in S1 | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Accuracy was highest when the relevant passage was at the start or end of a long input and fell when it was in the middle (models tested at the time) | research-brief-claude | 1 | https://arxiv.org/abs/2307.03172 2024 |  |  | |
| 6 | Illustrative example: a second-approval rule placed on the middle pages of the insurer's claim files, and an answer that omits it | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | Chroma tested 18 models; performance grew less reliable as input length grew, even on simple tasks | research-brief-claude, research-brief-gemini | 2 | https://www.trychroma.com/research/context-rot 2025-07-14 |  |  | |
| 7 | Preprint, nine models, GSM8K and ARC-Challenge: older model dropped 88 points end to middle at 64K, newer relative 32; three of four newer models within 6 points; questions-only filler brought middle drops back for all four | research-brief-chatgpt | 1 | https://arxiv.org/abs/2605.23170 2026-05-22 |  | yes | |
| 8 | Grounding data is strongly recommended where reliable answers are needed; the closer the source material is to the final answer, the less opportunity for error | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering 2026-06-05 |  |  | |
| 9 | Prompts and completions are not available to other customers or to model providers and are not used to train generative AI foundation models without the customer's permission | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy 2026-12-15 |  | yes | |
| 9 | Cost is counted per token on every call | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 |  |  | |

## Single-source claims

- Scene 5: Token budget, illustrative: 2,000 + 60,000 = 62,000 input; reserve 10,000 for the answer; 62,000 + 10,000 = 72,000; 128,000 - 72,000 = 56,000 remaining. Usage, illustrative: 62,000 + 3,000 = 65,000 used of 128,000. The window is the smallest published size in S1 (research-brief-chatgpt)
- Scene 6: Accuracy was highest when the relevant passage was at the start or end of a long input and fell when it was in the middle (models tested at the time) (research-brief-claude)
- Scene 6: Illustrative example: a second-approval rule placed on the middle pages of the insurer's claim files, and an answer that omits it (research-brief-claude)
- Scene 7: Preprint, nine models, GSM8K and ARC-Challenge: older model dropped 88 points end to middle at 64K, newer relative 32; three of four newer models within 6 points; questions-only filler brought middle drops back for all four (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 5: Context windows of models sold by Azure range from 128,000 to 1,050,000 tokens; max output from 4,096 to 128,000 tokens, by model and deployment type. Contradiction: The Phase 3 plan (read 18 December 2026, page dated 24 November 2026) gave output caps from about sixteen thousand; the page re-read on 21 December 2026 still lists two older text models at 4,096.. Side taken: narration and screen say "about four thousand"; flagged for academic review.

## MONITOR flags

- Scene 4: Context window is the total number of tokens a model can process in a request; max output tokens is an upper limit, not a guaranteed output size
- Scene 5: Context windows of models sold by Azure range from 128,000 to 1,050,000 tokens; max output from 4,096 to 128,000 tokens, by model and deployment type
- Scene 7: Preprint, nine models, GSM8K and ARC-Challenge: older model dropped 88 points end to middle at 64K, newer relative 32; three of four newer models within 6 points; questions-only filler brought middle drops back for all four
- Scene 9: Prompts and completions are not available to other customers or to model providers and are not used to train generative AI foundation models without the customer's permission

## Topic and learning outcomes

- Topic: How LLMs behave in real work: long context: cost and lost details; documents in the prompt: when it works, when it breaks
- Learning outcome: Outcome 1: explain how models behave in real work, including tokens, context windows, long context and documents in the prompt (supported by all three briefs; scope additions P3 pending, W1-23)
