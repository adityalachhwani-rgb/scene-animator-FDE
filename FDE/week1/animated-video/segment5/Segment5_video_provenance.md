# Provenance: Segment 5, Writing a Prompt That Says What Success Is

Module: Prompting, Discovery and Evaluations. Documents cited: research-brief-chatgpt, research-brief-claude, research-brief-gemini.
Scene numbers match the scenes in the video. Agreement counts how many documents carry the claim. Fill the last column during audit.

## Claims by scene

| Scene | Claim | Documents | Agreement | Source as cited | Contradiction | MONITOR | Human check |
|---|---|---|---|---|---|---|---|
| 3 | Microsoft's, OpenAI's and Google's prompting guides recommend clear instructions, relevant context and a stated output format | research-brief-chatgpt, research-brief-gemini | 2 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering 2026-06-05 |  |  | |
| 3 | OpenAI prompt engineering guide recommends explicit instructions, context and a defined output format | research-brief-chatgpt | 1 | https://developers.openai.com/api/docs/guides/prompt-engineering 2026-12-21 |  |  | |
| 3 | Google's prompting strategies recommend clear and specific instructions, contextual information and a specified response format | research-brief-chatgpt, research-brief-gemini | 2 | https://aistudio.google.com/docs/prompting-strategies 2026-12-21 |  |  | |
| 3 | Anthropic's guidance assumes a clear definition of success criteria and ways to test against them before prompt engineering | research-brief-claude, research-brief-gemini | 2 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview 2026-12-21 |  |  | |
| 4 | Under-specified prompts were about 2x as likely to regress across model or prompt changes, in tests on versions of GPT-4o and Llama 3 models | research-brief-chatgpt, research-brief-gemini, research-brief-claude | 3 | https://arxiv.org/abs/2505.13360 2026-04-24 |  | yes | |
| 4 | Simply specifying all requirements does not consistently help | research-brief-chatgpt, research-brief-gemini, research-brief-claude | 3 | https://arxiv.org/abs/2505.13360 2026-04-24 |  |  | |
| 4 | In text classification, underspecified prompts show higher performance variance than prompts with clear instructions | research-brief-chatgpt | 1 | https://arxiv.org/abs/2602.04297 2026-02-04 |  | yes | |
| 5 | Microsoft's guide recommends giving the model an out, such as responding with not found if the answer is not present, which can help it avoid generating false responses | research-brief-chatgpt, research-brief-gemini | 2 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering 2026-06-05 |  | yes | |
| 5 | Even with effective prompt engineering, responses still need validating | research-brief-chatgpt, research-brief-gemini | 2 | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering 2026-06-05 |  |  | |
| 9 | Microsoft Foundry is the current brand; Azure AI Studio and Azure AI Foundry are previous names | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/azure/foundry/what-is-foundry 2026-12-16 |  | yes | |
| 9 | A model call in a Foundry project names a model deployment; the Foundry portal offers playgrounds for prototyping prompts | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code 2026-12-02 |  | yes | |
| 9 | The same call can be made from Python with the azure-ai-projects library (2.x series; 2.12.1 released 16 December 2026) | research-brief-chatgpt, research-brief-claude, research-brief-gemini | 3 | https://pypi.org/project/azure-ai-projects/ 2026-12-16 |  | yes | |
| 9 | OpenAI's guide says developer messages are prioritized ahead of user messages | research-brief-chatgpt | 1 | https://developers.openai.com/api/docs/guides/prompt-engineering 2026-12-21 |  |  | |

## Single-source claims

- Scene 3: OpenAI prompt engineering guide recommends explicit instructions, context and a defined output format (research-brief-chatgpt)
- Scene 4: In text classification, underspecified prompts show higher performance variance than prompts with clear instructions (research-brief-chatgpt)
- Scene 9: OpenAI's guide says developer messages are prioritized ahead of user messages (research-brief-chatgpt)

## Contradictions and the side taken

None.

## MONITOR flags

- Scene 4: Under-specified prompts were about 2x as likely to regress across model or prompt changes, in tests on versions of GPT-4o and Llama 3 models
- Scene 4: In text classification, underspecified prompts show higher performance variance than prompts with clear instructions
- Scene 5: Microsoft's guide recommends giving the model an out, such as responding with not found if the answer is not present, which can help it avoid generating false responses
- Scene 9: Microsoft Foundry is the current brand; Azure AI Studio and Azure AI Foundry are previous names
- Scene 9: A model call in a Foundry project names a model deployment; the Foundry portal offers playgrounds for prototyping prompts
- Scene 9: The same call can be made from Python with the azure-ai-projects library (2.x series; 2.12.1 released 16 December 2026)

## Topic and learning outcomes

- Topic: Client discovery: goal-oriented prompting (GCS); the GCS pattern: goal, context, success; from discovery answers to a GCS prompt; plain prompt vs GCS prompt; constraints, sources and a definition of success; running prompts on a Foundry model (vocabulary only)
- Learning outcome: Outcome 2: understand goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success, and run them on a Foundry model (vocabulary only; supported by all three briefs)
- Learning outcome: Outcome 3, second part: turn discovery answers into a GCS prompt (supported by all three briefs)
