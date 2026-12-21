# Provenance: Segment 1, Tokens, Windows and Long Documents

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 4 | Context window is the total number of tokens a model can process in a request; max output tokens is an upper limit, not a guaranteed output size | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 |  | yes | |
| 4 | Azure OpenAI responses carry a usage object that reports the token counts for the request (Responses and Chat Completions APIs; a streamed Chat Completions call returns usage only when asked to) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  |  | |
| 4 | Standard, priority and batch deployments are billed per token; provisioned deployments per PTU per hour | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput 2026-12-16 |  |  | |
| 5 | Azure OpenAI chat and reasoning models listed on the page: context windows from 128,000 to 1,050,000 tokens; max output from 4,096 (gpt-4o 2024-05-13, GPT-4 Turbo 2024-04-09) to 131,072 (gpt-oss), by model and deployment type. Specialist computer-use, audio, image and embedding models excluded. | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 | The Phase 3 plan gave output caps from about sixteen thousand and to 128,000; the page re-read on 21 December 2026 lists two older text models at 4,096 and gpt-oss at 131,072. | yes | |
| 5 | Separate input and output values are individual limits, not additive allowances that can always be used together; max_output_tokens does not reserve tokens when less context budget is available | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure 2026-12-16 |  |  | |
| 5 | Azure OpenAI responses carry a usage object with the token counts for the request | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning 2026-12-16 |  |  | |
| 5 | Standard deployments are billed per token; provisioned deployments per PTU per hour regardless of tokens consumed | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput 2026-12-16 |  |  | |
| 5 | Token budget, illustrative: 2,000 + 60,000 = 62,000 input; leave 10,000 for the answer; 62,000 + 10,000 = 72,000; 128,000 - 72,000 = 56,000 remaining. Usage, illustrative: 62,000 + 3,000 = 65,000 used of 128,000. The 128,000 window is one illustrative size among the published ones, not a minimum. | research-brief-chatgpt | 1 | not cited in the document |  |  | |
| 6 | Accuracy was highest when the relevant passage was at the start or end of a long input and fell when it was in the middle (models tested at the time) | research-brief-claude | 1 | https://aclanthology.org/2024.tacl-1.9/ 2024 |  |  | |
| 6 | Illustrative example: a second-approval rule placed on the middle pages of the insurer's claim files, and an answer that omits it | research-brief-claude | 1 | not cited in the document |  |  | |
| 7 | Preprint, nine models, GSM8K and ARC-Challenge: MiMo-v2-Flash dropped 88 points end to middle at 64K; the drop grows worse with context length for vulnerable models; three of four newer models within 6 points at 64K; questions-only filler brought middle drops back for all four | research-brief-chatgpt | 1 | https://arxiv.org/abs/2605.23170 2026-05-22 |  | yes | |
| 8 | Grounding data is strongly recommended where reliable answers are needed; the closer the source material is to the final answer, the less opportunity for error | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering 2026-06-05 |  |  | |
| 9 | Content extraction converts documents, including scans and images with text, into Markdown that keeps content and layout for downstream use; what a text model reads is what extraction recovers | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/markdown 2026-10-19 |  |  | |
| 9 | Prompts and completions are not available to other customers or to model providers and are not used to train generative AI foundation models without the customer's permission | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy 2026-12-15 |  | yes | |
| 9 | Standard deployments are billed per token; provisioned deployments per PTU per hour regardless of tokens consumed | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput 2026-12-16 |  |  | |
| 9 | For Azure OpenAI, latency depends on the model, prompt tokens and generated tokens; each prompt token adds little time compared to each generated token; prompt size affects overall time especially when it grows large | research-brief-chatgpt | 1 | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/latency 2026-06-05 |  |  | |

## Single-source claims

- Scene 4: Standard, priority and batch deployments are billed per token; provisioned deployments per PTU per hour (research-brief-chatgpt)
- Scene 5: Standard deployments are billed per token; provisioned deployments per PTU per hour regardless of tokens consumed (research-brief-chatgpt)
- Scene 5: Token budget, illustrative: 2,000 + 60,000 = 62,000 input; leave 10,000 for the answer; 62,000 + 10,000 = 72,000; 128,000 - 72,000 = 56,000 remaining. Usage, illustrative: 62,000 + 3,000 = 65,000 used of 128,000. The 128,000 window is one illustrative size among the published ones, not a minimum. (research-brief-chatgpt)
- Scene 6: Accuracy was highest when the relevant passage was at the start or end of a long input and fell when it was in the middle (models tested at the time) (research-brief-claude)
- Scene 6: Illustrative example: a second-approval rule placed on the middle pages of the insurer's claim files, and an answer that omits it (research-brief-claude)
- Scene 7: Preprint, nine models, GSM8K and ARC-Challenge: MiMo-v2-Flash dropped 88 points end to middle at 64K; the drop grows worse with context length for vulnerable models; three of four newer models within 6 points at 64K; questions-only filler brought middle drops back for all four (research-brief-chatgpt)
- Scene 9: Standard deployments are billed per token; provisioned deployments per PTU per hour regardless of tokens consumed (research-brief-chatgpt)
- Scene 9: For Azure OpenAI, latency depends on the model, prompt tokens and generated tokens; each prompt token adds little time compared to each generated token; prompt size affects overall time especially when it grows large (research-brief-chatgpt)

## Contradictions and the side taken

- Scene 5: Azure OpenAI chat and reasoning models listed on the page: context windows from 128,000 to 1,050,000 tokens; max output from 4,096 (gpt-4o 2024-05-13, GPT-4 Turbo 2024-04-09) to 131,072 (gpt-oss), by model and deployment type. Specialist computer-use, audio, image and embedding models excluded.. Contradiction: The Phase 3 plan gave output caps from about sixteen thousand and to 128,000; the page re-read on 21 December 2026 lists two older text models at 4,096 and gpt-oss at 131,072.. Side taken: narration says "about four thousand to about one hundred thirty-one thousand", scoped to the Azure OpenAI chat models; flagged for academic review.

## MONITOR flags

- Scene 4: Context window is the total number of tokens a model can process in a request; max output tokens is an upper limit, not a guaranteed output size
- Scene 5: Azure OpenAI chat and reasoning models listed on the page: context windows from 128,000 to 1,050,000 tokens; max output from 4,096 (gpt-4o 2024-05-13, GPT-4 Turbo 2024-04-09) to 131,072 (gpt-oss), by model and deployment type. Specialist computer-use, audio, image and embedding models excluded.
- Scene 7: Preprint, nine models, GSM8K and ARC-Challenge: MiMo-v2-Flash dropped 88 points end to middle at 64K; the drop grows worse with context length for vulnerable models; three of four newer models within 6 points at 64K; questions-only filler brought middle drops back for all four
- Scene 9: Prompts and completions are not available to other customers or to model providers and are not used to train generative AI foundation models without the customer's permission

## Topic and learning outcomes

- Topic: How LLMs behave in real work: long context: cost and lost details; documents in the prompt: when it works, when it breaks
- Learning outcome: Outcome 1: explain how models behave in real work, including tokens, context windows, long context and documents in the prompt (supported by all three briefs; scope additions P3 pending, W1-23)
