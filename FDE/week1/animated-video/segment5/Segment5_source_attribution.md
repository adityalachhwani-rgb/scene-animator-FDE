# Source attribution: Video 5, Writing a Prompt That Says What Success Is

**Status:** internal review draft (Draft 1), built with `--ignore-gates`. This is not Gate 1 approval, not pilot approval, not academic sign-off and not production approval.

**Prepared:** 21 December 2026, from `segment5.yaml`, the built page `Segment5_video.html` and `plan/source-register.md`.

Every claim the learner hears or sees is listed below with its source. Source ids match `FDE/week1/animated-video/plan/source-register.md`. Agreement counts across the three research briefs are in `Segment5_video_provenance.md`, which is generated.

## 1. Sources used, re-read on 21 December 2026 (open decision W1-19)

Product window opens 21 June 2026; evidence window opens 21 December 2025.

| Id | Source | URL | Date the register holds | Date found on re-read, 21 Dec 2026 | What it supports in this video | Scenes |
|---|---|---|---|---|---|---|
| S12 | *What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts*, arXiv 2505.13360 (preprint). Authors Chenyang Yang, Yike Shi, Qianou Ma, Michael Xieyang Liu, Christian Kästner, Tongshuang Wu; affiliation on the paper: Carnegie Mellon University | https://arxiv.org/abs/2505.13360 | 19 May 2025; v3 24 April 2026 | **unchanged**: v1 19 May 2025, v2 7 Oct 2025, v3 24 April 2026 | Abstract: "Under-specified prompts are 2x as likely to regress across model or prompt changes"; "simply specifying all requirements does not consistently help". Regression analysis ran on three gpt-4o versions and three Llama 3 70B Instruct versions (paper, section 3), which the narration states as "several versions of two model families". | 4 |
| S13 | *Revisiting Prompt Sensitivity in Large Language Models for Text Classification: The Role of Prompt Underspecification*, arXiv 2602.04297 (preprint), Pecher, Spiegel, Belanec, Cegin | https://arxiv.org/abs/2602.04297 | February 2026 | **v1 4 February 2026; v2 27 November 2026.** Full title differs from the register's short title. | "Underspecified prompts exhibit higher performance variance" than prompts with clear instructions and label choices. Used for the direction of the effect only. | 4 |
| S19 | Microsoft Learn, *Prompt engineering techniques* | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | 13 May 2026 | **updated 5 June 2026** (still before the product window; stable guidance, W1-18) | Best practices: "Give the model an 'out' ... respond with 'not found' if the answer isn't present ... can help the model avoid generating false responses." Also: specify output structure; provide grounding context; "you still need to validate the responses". **The page opens with "These techniques aren't recommended for reasoning models like gpt-5 and o-series models."** The scene caption says so. | 3, 5 |
| S20 | OpenAI, *Prompt engineering* guide | https://developers.openai.com/api/docs/guides/prompt-engineering | not dated | not dated; current copy read | "developer messages are instructions provided by the developer, prioritized ahead of user messages". Instructions, context and output format sections. | 3, 9 |
| S21 | Google, *Prompt design strategies* | https://ai.google.dev/gemini-api/docs/prompting-strategies | 13 October 2026 | **URL now redirects (301) to https://aistudio.google.com/docs/prompting-strategies; no date shown on the page.** | "provide it with clear and specific instructions"; contextual information; "give instructions that specify the format of the response". | 3 |
| S22 | Anthropic, *Prompt engineering overview* (Claude Platform docs) | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | not dated | not dated; current copy read | "Before prompt engineering ... A clear definition of the success criteria for your use case; Some ways to empirically test against those criteria." | 3 |
| S31 | Microsoft Learn, *What is Microsoft Foundry?* | https://learn.microsoft.com/azure/foundry/what-is-foundry | not recorded | **updated 16 December 2026** | Brand table: previous "Azure AI Studio / Azure AI Foundry", current "Microsoft Foundry". Foundry portal for "prototyping prompts" (Playgrounds). SDKs; unified project client `azure-ai-projects` 2.x. | 9 |
| (new) | Microsoft Learn, *Quickstart: Get started with Microsoft Foundry SDK* | https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code | not in register | updated 2 December 2026 | Prerequisite "A model deployed in Microsoft Foundry"; the call passes `model=` the deployment name against a project endpoint; portal "Test in playground". Supports "the call names a deployment, a model made available inside a Foundry project". **Suggest adding to the source register.** | 9 |
| S7 | azure-ai-projects, Python Package Index | https://pypi.org/project/azure-ai-projects/ | 2.12.1, 16 December 2026 | **unchanged: 2.12.1, 16 December 2026** | "Microsoft's Python library for projects" exists (no version spoken). | 9 |

## 2. Claims by scene, as spoken

| Scene | Claim as narrated (shortened) | Source | On screen |
|---|---|---|---|
| 1 | The prompt about slow claims comes from the insurer's chief operating officer. | Unit MLS case (`module-inputs.md`); illustrative, not a real engagement | COO figure, the vague prompt, model |
| 3 | GCS is our pattern; Microsoft's, OpenAI's and Google's guides ask for clear instructions, relevant context and a stated format; Anthropic asks for success criteria and a way to test them before refining a prompt. | S19, S20, S21, S22 | Three columns; advice tiles; caption naming the guides |
| 4 | Researchers at Carnegie Mellon University, preprint posted May 2025, revised April 2026; several versions of two model families; unstated requirements about twice as likely to get worse when the model or prompt changed; listing every requirement did not reliably fix it. A separate text-classification preprint first posted February 2026 found more variation with underspecified prompts. | S12, S13 | Study card; two bars on one scale (1 and 2, relative); schematic spread chart labelled "(schematic)" |
| 5 | Microsoft's prompt engineering guide recommends an out, as a way to help a model avoid false answers; it guarantees nothing. | S19 | Four cells; caption with page date and the reasoning-model caveat |
| 6 | Success criteria steer the model; acceptance criteria are set by people with the client and decide whether an answer passes. | Lesson (program practice); insurer criterion illustrative | Two panels |
| 7 | The rewritten insurer prompt. | Illustrative, from the plan's worked example; no facts about the insurer | Side-by-side comparison; placeholders in brackets |
| 8 | Hypothetical answer judged against the criteria. | Illustrative | Answer card and three checks |
| 9 | Microsoft Foundry, formerly Azure AI Foundry; a call names a deployment in a Foundry project; playground; Python library for projects; developer messages are prioritised over user messages (OpenAI). | S31, quickstart, S7, S20 | Project frame, call card with three slots |

## 3. Corrections made to the Phase 3 narration on the evidence

| Scene | Phase 3 text | Draft 1 text | Reason |
|---|---|---|---|
| 4 | "Researchers at Carnegie Mellon University ... studied what happens when prompts leave requirements unstated" (population not stated) | adds "Testing several versions of two model families" | The paper (v3) tests regressions on three gpt-4o and three Llama 3 versions. The population is now said in the same sentence as the figure. |
| 4 | "A separate study of text classification, in February twenty twenty-six" | "A separate preprint on text classification, first posted in February twenty twenty-six" | S13 is a preprint with a v2 of 27 November 2026; "study" hid its status. |
| 5 | "Microsoft's prompt engineering guidance recommends that out because it helps avoid false answers" | "recommends that out as a way to help a model avoid false answers"; caption carries the reasoning-model caveat | The page says the out "can help"; it also says its techniques are not recommended for reasoning models. |
| 6 | Repeated the Anthropic success-criteria citation already given in scene 3 | Citation removed from scene 6 | No repetition within a video. |
| 9 | "Some pages and screenshots still say Azure AI Foundry" | "some pages still use its old name, Azure AI Foundry"; on screen "Formerly Azure AI Studio and Azure AI Foundry" | S31's brand table lists both previous names. |
| 9 | "instructions ... as separate messages" | "standing instructions and the user's input as separate parts" | The current Foundry quickstart uses the Responses API, where instructions can be the `instructions` parameter or a developer message; "parts" is accurate for both. |

## 4. Items to re-check on the recording date (W1-19)

- **S19:** the page date (5 June 2026) is before the product window (W1-18). The "out" advice and the reasoning-model banner.
- **S31 and the quickstart:** product names, the brand table, the playground and the deployment wording.
- **S21:** the page moved to aistudio.google.com and shows no date. The register's URL and date need updating.
- **S12 and S13:** check for later versions that change the findings.

No market material, salary, job count or adoption statistic appears in the video.

## Draft 1.1 sources, re-checked 21 December 2026

Windows: evidence published or updated on or after 21 December 2025; product information updated on or after 21 June 2026. Every page below was fetched on 21 December 2026.

| Id | Source | URL | Published | Updated | Window | Status | Reason |
|---|---|---|---|---|---|---|---|
| S12 | Yang, Shi, Ma, Liu, Kästner, Wu (Carnegie Mellon University), *What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts*, arXiv 2505.13360, preprint | https://arxiv.org/abs/2505.13360 | 19 May 2025 (v1) | 24 April 2026 (v3) | Evidence | In window (by v3 revision) | Kept, trimmed to one finding: unstated requirements about twice as likely to regress after a model or prompt change; listing every requirement did not reliably fix it. Narration now says only "revised in April twenty twenty-six" and "versions of two model families". |
| S13 | Pecher et al., *Revisiting Prompt Sensitivity in Large Language Models for Text Classification*, arXiv 2602.04297, preprint | https://arxiv.org/abs/2602.04297 | 4 February 2026 | 27 November 2026 (v2, as read in Draft 1) | Evidence | Removed | Corroborating detail that did not change what the learner understands; the CMU finding carries the point. Removed from narration and screen. |
| S19 | Microsoft Learn, *Prompt engineering techniques* (Microsoft Foundry) | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | not shown | 5 June 2026 | Product | Replaced (by MS-SSMT below) | Outside the six-month window. The companion page *System message design* is also dated 5 June 2026. Microsoft is no longer named in scene 3; the "out" in scene 5 now rests on MS-SSMT. |
| MS-SSMT (new) | Microsoft Learn, *Safety system message templates* (Microsoft Foundry) | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/safety-system-message-templates | not shown | 16 December 2026 | Product | In window (new; not in the source register) | Ungrounded content template: "If your app provides retrieved sources or documents, use them as the only source of facts. If the sources don't contain enough information, say you can't find it in the provided sources." Limitations: system messages "aren't a complete safety solution" and "need ongoing evaluation". Supports scene 5 (constraint, the out, and why every answer is still checked). Also says to put the text "into the highest-priority instruction you send to the model (commonly called a system message)", consistent with scene 9. **Suggest adding to the source register.** |
| S20 | OpenAI, *Prompt engineering* guide | https://developers.openai.com/api/docs/guides/prompt-engineering | not shown | not shown | Product | In window by read date only; no page date (open item) | "developer messages are instructions provided by the developer, prioritized ahead of user messages"; instructions, context, format shown in examples. Scenes 3 and 9. |
| S21 | Google, *Prompt design strategies* | https://aistudio.google.com/docs/prompting-strategies (the register's https://ai.google.dev/gemini-api/docs/prompting-strategies returns 301 to this address) | not shown | not shown | Product | In window by read date only; register URL to update | Clear and specific instructions, contextual information, a specified response format. Scene 3; the yaml now cites the new URL. |
| S22 | Anthropic, *Prompt engineering overview* | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | not shown | not shown | Product | In window by read date only; no page date | "A clear definition of the success criteria for your use case; Some ways to empirically test against those criteria." Scene 3. |
| S31 | Microsoft Learn, *What is Microsoft Foundry?* | https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry | not shown | 16 December 2026 | Product | In window | Brand table (previous Azure AI Studio / Azure AI Foundry, current Microsoft Foundry); portal for prototyping prompts (playgrounds); `azure-ai-projects` 2.x. Scene 9. |
| QS (new) | Microsoft Learn, *Quickstart: Get started with Microsoft Foundry SDK* | https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code | not shown | 2 December 2026 | Product | In window (not in the source register) | Prerequisite "A model deployed in Microsoft Foundry"; the call passes `model=` the deployment name against a project endpoint; portal "Test in playground"; `pip install "azure-ai-projects>=2.3.0"`. Supports "the call names a deployment, a model made available inside a Foundry project" and the playground line. **Suggest adding to the source register.** |
| S7 | azure-ai-projects, Python Package Index | https://pypi.org/project/azure-ai-projects/ | 2.12.1 released 16 December 2026 | 16 December 2026 | Product | In window | "Microsoft's Python library for projects" (no version spoken). Scene 9. |

Narration changes on the evidence in Draft 1.1:

| Scene | Draft 1 | Draft 1.1 | Reason |
|---|---|---|---|
| 3 | "Microsoft's, OpenAI's and Google's prompting guides all ask for..." | "OpenAI's and Google's prompting guides ask for..." | S19 outside the product window; no in-window Microsoft page gives the same three-part advice. |
| 4 | CMU preprint "posted in May 2025 and revised in April 2026", plus the S13 text-classification preprint | CMU preprint "revised in April 2026", versions of two model families; S13 removed | Research detail trimmed to what the learner needs. |
| 5 | "Microsoft's prompt engineering guide recommends that out..." (S19, 5 June 2026) | "Microsoft's Foundry guidance on system messages, updated in December 2026, recommends that kind of fallback. It also says instructions like these aren't a complete solution" (MS-SSMT) | Replacement inside the product window, same teaching point. |
