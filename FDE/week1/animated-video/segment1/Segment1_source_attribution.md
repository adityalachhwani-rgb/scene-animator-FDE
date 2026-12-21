# Source attribution: Video 1, Tokens, Windows and Long Documents

**Status:** Week 1 Draft 1.1 (revision of Draft 1; sections 1 to 4 are the Draft 1 record, corrected where Draft 1.1 changed them; section 5 is the Draft 1.1 re-check), built with `--ignore-gates`. This is not Gate 1 approval, not academic sign-off and not production approval.

**Prepared:** 21 December 2026 (revised for Draft 1 the same day), from the built page `Segment1_video.html`, `segment1.yaml` and `plan/source-register.md`.

Every claim the learner hears or sees is listed below with its source. Source ids match `FDE/week1/animated-video/plan/source-register.md`.

The three research briefs are `research/research-brief-chatgpt.md`, `research-brief-gemini.md` and `research-brief-claude.md`. Agreement counts across them are in `Segment1_video_provenance.md`, which is generated.

## 1. Sources used, re-read on 21 December 2026 (open decision W1-19)

| Id | Source | URL | Date the register holds | Date found on re-read, 21 Dec 2026 | What it supports in this video | Scenes |
|---|---|---|---|---|---|---|
| S1 | Microsoft Learn, *Foundry Models sold directly by Azure* (limits table) | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure | updated 24 Nov 2026 | **updated 16 Dec 2026** | Context window and maximum output per model. Input and output values are "individual limits, not additive allowances". Maximum output is "an upper limit, not a guaranteed output size". Range of windows and output caps. Cost counted per token. | 4, 5, 9 |
| S2 | Microsoft Learn, *Reasoning models in Microsoft Foundry* | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | updated 15 Dec 2026 | **updated 16 Dec 2026** | "The usage object reports the exact count for each request" (narration: "every response from the model reports how many it used"). | 4 |
| S5 | Microsoft Learn, *Data, privacy and security for models sold directly by Azure* | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy | updated 5 Jun 2026 | **updated 15 Dec 2026** | Prompts and completions are not available to other customers, not available to model providers, and not used to train foundation models without permission. | 9 |
| S8 | Liu et al., *Lost in the Middle: How Language Models Use Long Contexts*, Transactions of the ACL, vol. 12 | https://arxiv.org/abs/2307.03172 | 2024 (journal) | unchanged | Accuracy was highest when the relevant passage sat at the start or end of a long input, and lower in the middle, for the models tested at the time. | 6, 7 |
| S9 | Chroma, *Context Rot: How Increasing Input Tokens Impacts LLM Performance* (vendor research report, not peer reviewed) | https://www.trychroma.com/research/context-rot | 14 Jul 2025 | unchanged; 18 models confirmed | With the task held constant, performance grew less reliable as input length grew. | 7 |
| S10 | *Positional Failures in Long-Context LLMs: A Blind Spot in Reasoning Benchmarks*, arXiv 2605.23170 v1 (preprint, not peer reviewed) | https://arxiv.org/abs/2605.23170 | 22 May 2026 | v1 unchanged | Nine models, GSM8K and ARC-Challenge. At 64K, MiMo-v2-Flash lost 88 points between end and middle, and its newer relative MiMo-V2.5-Pro lost 32. Three of four newer models stayed within 6 points. A questions-only filler brought the middle drops back for all four. | 7 |
| S19 | Microsoft Learn, *Prompt engineering techniques* | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | updated 13 May 2026 | **updated 5 Jun 2026** | Grounding data is recommended where reliable answers are needed. The closer the supplied material is to the final answer, the less room there is for error. | 8 |

Illustrative material, not a source claim, all labelled "Illustrative" on screen and in the narration:

- Scene 5 token budget: 2,000 instructions + 60,000 claim files = 62,000 input; 10,000 left free for the answer (we set the maximum output to 10,000 and keep that room ourselves, because the cap reserves nothing) = 72,000; 128,000 window - 72,000 = 56,000 remaining. Usage after one call: 62,000 in + 3,000 out = 65,000 of 128,000. Arithmetic checked. The 128,000 window is one illustrative size that appears among the published Azure OpenAI windows. It is not a minimum, a default or a recommendation, and it is not a real deployment; narration and screen say "illustrative" and "one size among many".
- Scene 6 rule "claims above a set amount need a second approval" and the model's answer "one approval, by the claims handler": an invented example of a missed middle clause, labelled illustrative. It matches the hypothesis used later in the week (claims waiting for a second review).
- Scene 9 cost and call rows: relative bars with no scale.

## 2. Claims by scene, as spoken (Draft 1)

| Scene | Claim as narrated (shortened) | Source | On screen |
|---|---|---|---|
| 1 | Three questions before the insurer's claim files go to a model. | Unit MLS case (`module-inputs.md`); illustrative, not a real engagement | Cover |
| 2 | Agenda: tokens, window and maximum output; how a long prompt is held; when documents belong in a prompt. | none needed | Agenda |
| 3 | The week's four abilities (the program's own outcomes). | `module-inputs.md` | Four outcome rows, said once in the whole week |
| 4 | Limits and charges are counted in tokens, and every response reports how many it used. Maximum output is a separate cap and an upper limit with no promise of a response that long. Count tokens, never pages. | S1, S2 | Token chips, window bar, two pages with different token bars (illustrative) |
| 5 | Microsoft publishes limits; as of December 2026 windows run from about 128,000 to just over one million, output caps from about 4,000 to 128,000; input and output allowances cannot always be used together. Then the illustrative budget and the usage of one call. Per-token pricing charges for tokens used. | S1, S2 | Ranges card, then Plan bar (input, reserve, remaining) and Usage bar (65,000 of 128,000) |
| 6 | Illustrative missed rule in the middle pages. Liu et al., 2024, TACL: accuracy highest at start or end, lower in the middle, for the models tested. Capacity and attention differ; test with key facts in the middle. | S8 | Claim-file bar, rule, question, answer missing the rule; schematic U curve captioned "Schematic of the reported pattern, not data" |
| 7 | Chroma, July 2025, 18 models: less reliable as input grows. May 2026 preprint, not peer reviewed, nine models: 88 and 32 point drops; three of four newer models within 6 points; a different filler brought losses back for all four. Test on the insurer's own files. | S9, S10 | Study cards with publisher, date, population; source line states "preprint, not peer reviewed" |
| 8 | Four conditions; Microsoft grounding guidance. | S19 | Four conditions, grounding data into prompt |
| 9 | Each condition's failure. Privacy statements for models sold directly by Azure. Cost and waiting grow with every token on every call. | S5, S1 | Four failure tiles, privacy rows, cost and waiting bars and call rows (illustrative) |

The pilot's scene 10 summary is removed: the outro is the only recap.

## 3. Corrections made to the Phase 3 narration on the evidence

| Scene | Phase 3 text | Pilot text | Reason |
|---|---|---|---|
| 5 | "as of November" | "as of December twenty twenty-six" | S1 was updated on 16 December 2026; the narration dates the figures to the page read. |
| 5 | output caps "from about sixteen thousand" | "from about four thousand" | S1, re-read on 21 December 2026, still lists older text models (gpt-4o 2024-05-13, GPT-4 Turbo) at 4,096 output tokens. Realtime audio models, also at 4,096, are excluded as non-text. **Flagged for academic review.** |
| 9 | (date shown) | "Updated 15 December 2026" | S5's own date on re-read. The source register still says 5 June 2026 and should be updated once the register is next revised. |

## 4. Items to re-check on the recording date (W1-19)

- **S1:** the window and output ranges change with every model release.
- **S2:** the usage wording.
- **S5:** privacy statements. The page notes that Modified Abuse Monitoring changes on 15 January 2027. The video makes no claim about abuse monitoring, but the page should be re-read after that date.
- **S10:** check for a v2 of the preprint that changes the figures.

No market material, salary, job count or adoption statistic appears in the video.

## 5. Draft 1.1 re-check, verified 21 December 2026

Windows: general evidence on or after 21 December 2025; product facts on or after 21 June 2026. Every source below was fetched and read on 21 December 2026.

| Id | Source | URL | Published | Updated | Window | Status | Reason |
|---|---|---|---|---|---|---|---|
| S1 | Microsoft Learn, *Foundry Models sold by Azure* | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure | not stated | 16 Dec 2026 | product | in window | Limits table re-read. Azure OpenAI chat and reasoning models: windows 128,000 (gpt-chat-latest, gpt-4o family, gpt-4.1 provisioned) to 1,050,000 (gpt-5.4 to gpt-6.3); output caps 4,096 (gpt-4o 2024-05-13, GPT-4 Turbo 2024-04-09) to 131,072 (gpt-oss). The Draft 1 upper output bound of 128,000 is corrected to about 131,000. Excluded as specialist: computer-use-preview (8,192 / 1,024), realtime audio (32,000 / 4,096), image, video and embedding models. Partner models on the other tab of the same page fall inside the same window range for chat models but list output caps up to 1,000,000 (Llama 4 Maverick) and 500,000 (grok-4.7), which is why the narration scopes the ranges to the Azure OpenAI chat models. The page also says "An API parameter such as `max_output_tokens` doesn't reserve tokens when the request has less context budget available": Draft 1 said setting the maximum output "keeps that much of the window free", which this contradicts; Draft 1.1 says the cap reserves no room and we keep the room ourselves. |
| S2 | Microsoft Learn, *Azure OpenAI reasoning models* | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | not stated | 16 Dec 2026 | product | in window | "The usage object reports the exact count for each request." Narration now scoped: "Azure OpenAI returns the count with each response". A streamed Chat Completions call returns usage only when the request asks for it; that detail stays here. |
| S5 | Microsoft Learn, *Data, privacy, and security for Foundry Models sold by Azure* | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy | not stated | 15 Dec 2026 (change log) | product | in window | Wording unchanged: not available to other customers, not available to OpenAI or other providers, not used to train generative AI foundation models, without permission or instruction. Narration already scoped to "models it sells directly". Modified Abuse Monitoring changes on 15 January 2027; the video makes no claim about it. |
| S8 | Liu et al., *Lost in the Middle: How Language Models Use Long Contexts*, TACL vol. 12, pp. 157 to 173 | https://aclanthology.org/2024.tacl-1.9/ (preprint https://arxiv.org/abs/2307.03172, v3 20 Nov 2023) | 2024 (journal); 6 Jul 2023 (preprint) | v3 20 Nov 2023 | evidence | **exception pending academic approval** | Outside the 12-month window. Kept because it is the foundational, peer-reviewed description of the position effect the scene teaches, and no newer peer-reviewed source replaces it; the narration limits it to "the models they tested" in 2024. Spoken as "a Stanford-led team" (first and senior authors at Stanford). |
| S9 | Chroma, *Context Rot* (vendor report) | https://www.trychroma.com/research/context-rot | 14 Jul 2025 | 16 Jul 2025 | evidence | **removed** | Outside the 12-month window. The length effect it supported is now carried by S10, which is in window and reports that the end-to-middle drop "grows worse with context length for vulnerable models". |
| S10 | Zhang, Cui, Huang, Sang, *Positional Failures in Long-Context LLMs: A Blind Spot in Reasoning Benchmarks*, arXiv 2605.23170 (preprint, not peer reviewed) | https://arxiv.org/abs/2605.23170 | 22 May 2026 | v1 only | evidence | in window | Nine models, GSM8K and ARC-Challenge. MiMo-v2-Flash lost 88 points end to middle at 64K; the drop grows with context length for vulnerable models; three of four newer models within 6 points at 64K; questions-only filler brought middle drops back for all four. The newer-relative figure (32 points) is dropped from narration and screen to reduce figures. |
| S19 | Microsoft Learn, *Prompt engineering techniques* | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | not stated | 5 Jun 2026 | evidence (general guidance) | in window | Grounding guidance unchanged ("we strongly recommend providing grounding data"; "the closer you can get your source material to the final form of the answer ... less opportunity for error"). Treated as general guidance, inside the 12-month window. If the academic owners treat it as a product fact, it is 16 days outside the 6-month window and becomes an exception pending approval. Scene 8 unchanged. |
| S20 (new) | Microsoft Learn, *Provisioned throughput for Foundry Models* | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput | not stated | 16 Dec 2026 | product | in window | Standard, priority and batch deployments are billed per token; provisioned deployments "per PTU per hour ... regardless of the number of tokens consumed". Supports scoping the pricing claims to "pay-per-token billing" and "pay-per-token deployments" (scenes 4, 5, 9). |
| S21 (new) | Microsoft Learn, *Azure OpenAI in Microsoft Foundry Models performance and latency* | https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/latency | not stated | 5 Jun 2026 | product | **exception pending academic approval** | 16 days outside the 6-month window; no newer Microsoft page on the same point was found (the monitoring reference is older, 19 May 2026). Supports "a long prompt adds to the wait, though a long answer adds more": "each prompt token adds little time compared to each incremental token generated"; prompt size "affects the overall time, especially when the size grows large". Replaces the Draft 1 claim "cost and waiting time grow with every token on every call". |
| S22 (new) | Microsoft Learn, *Document analysis: Markdown representation* (Azure Content Understanding) | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/markdown | not stated | 19 Oct 2026 | product | in window | Extraction "converts unstructured documents into GitHub Flavored Markdown, while maintaining content and layout for accurate downstream use"; recognised text accuracy can be lower for less legible regions. Supports scoping the scan claim: a text model reads what extraction recovers. The step from "poor extraction" to "noise" is our reasoning, stated as practice. |

### Claims changed in Draft 1.1

| Scene | Draft 1 | Draft 1.1 | Source |
|---|---|---|---|
| 4 | "every response from the model reports how many it used" | "Azure OpenAI returns the count with each response" | S2 |
| 4 | "limits and charges are all counted in tokens" | "limits are counted in tokens, and so is pay-per-token billing" | S1, S20 |
| 5 | windows "about 128,000 to just over one million", output "about 4,000 to 128,000", for "each model it sells directly" | scoped to "the Azure OpenAI chat models on that list", as of December 2026; output "about four thousand to about one hundred thirty-one thousand" | S1 |
| 5 | "Setting the maximum output to ten thousand keeps that much of the window free" | "the output cap reserves no room ... We set the maximum output to ten thousand and keep that much of the window free ourselves" | S1 |
| 5 | 128,000 shown and recorded as "the smallest published size" | "an illustrative window ... one size among many on that list"; screen label "One size among many." | S1 |
| 5 | "Per-token pricing charges for the tokens a call uses" | "On pay-per-token deployments, the bill follows that number" | S20 |
| 6 | "Researchers saw this pattern in 2024, in a study published in the Transactions of the Association for Computational Linguistics" | "A Stanford-led team reported this pattern in 2024. Across the models they tested ..." | S8 |
| 7 | Chroma (18 models) plus preprint with 88 and 32 points | Preprint only: 88 points at 64K, drop grows with length, three of four newer within 6, filler brings losses back | S10 (S9 removed) |
| 9 | "Poor scans and tangled formatting reach the model as noise" | "Scanned pages reach a text model as whatever extraction recovers, so a poor scan or a tangled table arrives as noise" | S22 |
| 9 | "Cost and waiting time grow with every token on every call" | "On pay-per-token deployments, each extra token adds to the cost, and a long prompt adds to the wait, though a long answer adds more" | S20, S21 |

The source register (`plan/source-register.md`) is not edited by this worker; S20 to S22 and the S9 removal need adding there.
