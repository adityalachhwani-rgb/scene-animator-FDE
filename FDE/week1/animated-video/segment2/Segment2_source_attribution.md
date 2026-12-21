# Source attribution: Video 2, Reasoning, Repeatability and Cost

**Status:** internal review draft (Draft 1), built with `--ignore-gates`. This is not Gate 1 approval, not academic sign-off and not production approval.

**Prepared:** 21 December 2026, from `segment2.yaml`, the built page `Segment2_video.html` and `plan/source-register.md`.

Every claim the learner hears or sees is listed below with its source. Source ids match `FDE/week1/animated-video/plan/source-register.md`. Agreement counts across the three research briefs are in `Segment2_video_provenance.md`, which is generated.

## 1. Sources used, re-read on 21 December 2026 (open decision W1-19)

| Id | Source | URL | Date the register holds | Date found on re-read, 21 Dec 2026 | What it supports in this video | Scenes |
|---|---|---|---|---|---|---|
| S2 | Microsoft Learn, *Reasoning models in Microsoft Foundry* (page title now "Azure OpenAI reasoning models - GPT-6 Astra and GPT-5") | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | updated 15 Dec 2026 | **updated 16 Dec 2026** | Reasoning tokens "never appear in the message content, but they occupy space in the context window and are billed as output tokens". Usage reports them (`completion_tokens_details.reasoning_tokens`, `output_tokens_details.reasoning_tokens`). "A single request can spend anywhere from a few hundred to tens of thousands of reasoning tokens depending on how hard the problem is." "Reserve at least 25,000 tokens for reasoning and output while you're getting a feel for a workload ... tune the buffer." `reasoning_effort` options, model-dependent: none, minimal, low, medium, high, xhigh, max; "Supported values and defaults vary by model." Supported parameters differ by model. | 3, 4, 5, 8 |
| S3 | Microsoft Learn, *How to generate reproducible output with Azure OpenAI in Microsoft Foundry Models (classic)* | https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output (now redirects to `.../foundry-classic/openai/how-to/reproducible-output`) | updated 5 Jun 2026 | **updated 5 Jun 2026 (unchanged)**; the page is now labelled Foundry (classic) and the feature Preview | "Determinism isn't guaranteed with reproducible output." With a seed, "our system will make a best effort to sample deterministically". | 5 |
| S6 | Microsoft Azure, *Pricing details for Foundry Models from Microsoft* | https://azure.microsoft.com/en-us/pricing/details/ai-foundry-models/microsoft/ | not dated | not dated; price cells show placeholders, no usable figure | Prices are quoted per 1M tokens, separately for input and output (and cached input), per model, with deployment variants (Global, Data Zone, Regional). "Prices are estimates only." No price is used in the video. | 7 |
| S11 | Horace He, in collaboration with others at Thinking Machines Lab, *Defeating Nondeterminism in LLM Inference* | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ | September 2025 | **10 September 2025**, unchanged | 1,000 completions at temperature 0 of the prompt "Tell me about Richard Feynman" on Qwen3-235B-A22B-Instruct-2507 gave 80 unique completions. The cause: kernels are not batch invariant, and server load (so batch size) varies nondeterministically. | 5 |
| S14 | Anthropic, *Claude 3.7 Sonnet and Claude Code* | https://www.anthropic.com/news/claude-3-7-sonnet | 24 Feb 2025 | not re-fetched (stable announcement) | Anthropic introduced the term hybrid reasoning model in February 2025 for a model that can answer near-instantly or think for longer, as the user chooses. | 4 |
| S32 | Anthropic, *Building effective agents* (engineering) | https://www.anthropic.com/engineering/building-effective-agents | 19 Dec 2024 | **19 December 2024**, unchanged | "Finding the simplest solution possible, and only increasing complexity when needed." "For many applications, however, optimizing single LLM calls with retrieval and in-context examples is usually enough." | 9 |

Illustrative material, not a source claim, labelled "Illustrative" on screen and said once in the narration of each scene that carries it:

- Scene 5: the token chips "The claim is approved / pending" (caption "Illustrative tokens").
- Scene 6: five runs on one claim letter, four agree (Date A, Date B; no real dates are used).
- Scene 7: the rates of 2 and 8 cost units per million tokens and the request of 62,000 input tokens and a 3,000-token answer.
- Scene 8: 7,000 reasoning tokens, twenty-five runs and the 128,000-token window (the smallest published window in S1; changed from 100,000 by the lead on 21 December 2026 so the example sits inside the published range).
- Scene 9: the two insurer examples (reading one claim letter; tracking every claim across systems) are illustrations of the signals, not client facts.

## 2. Claims by scene, as spoken

| Scene | Claim as narrated (shortened) | Source | On screen |
|---|---|---|---|
| 1 | The sponsor's questions all turn on tokens: a model that thinks spends tokens we never see. | S2 (restated in scene 3) | Three question pills, model with dashed hidden tokens |
| 3 | Microsoft calls them reasoning models; reasoning tokens never appear in the message, are billed as output and take space in the context window; each response reports how many; reasoning effort values run from none to extra high and a maximum, and each model accepts only some; reserve at least twenty-five thousand tokens, then tune. | S2 | Three columns; effort scale none, minimal, low, medium, high, xhigh, max; reserve tile |
| 4 | A thinking model spends extra tokens and time; one request can spend from a few hundred to tens of thousands of reasoning tokens; Anthropic introduced "hybrid reasoning model" in February 2025; Microsoft names a reasoning effort setting without using the term. | S2, S14 | Two cards; range bar; switch; Microsoft card |
| 5 | Temperature zero reduces variation without removing it. September 2025, Horace He at Thinking Machines Lab: one prompt, one thousand runs at temperature zero, open model, eighty different completions; traced to how the server batches requests as load changes. Microsoft: determinism is not guaranteed even with a seed; the seed is a best effort. Accepted settings differ by model. | S11, S3, S2 | Dial, experiment, big number 80, Microsoft note |
| 6 | Illustrative agreement: four of five runs agree, eighty percent; record model, version, settings and date; never promise identical answers. | Illustrative (plan section 10) | Five run slots, record card |
| 7 | Cost is input tokens times the input rate plus output tokens times the output rate; Microsoft's price list quotes input and output per million tokens, and rates differ by model and deployment type. Illustrative call 0.148 units. | S6; illustrative arithmetic | Formula, price-list schematic with no figures, worked sum |
| 8 | Reasoning tokens are billed as output; the call rises to 0.204 units, about thirty-eight percent more; twenty-five runs cost 5.1 units; 62,000 + 25,000 = 87,000 fits a 128,000 window with 41,000 spare. | S2; illustrative arithmetic | Two bars on one scale; output stack; window bar |
| 9 | Anthropic's December 2024 guidance: simplest solution first, complexity only when needed; a single model call with retrieval and examples is usually enough for many applications. Signals for and against a prompt; applied to the insurer, discovery comes first. | S32; signals are practice | Staircase, two signal cards, balance |

## 3. Corrections and changes to the Phase 3 narration on the evidence

| Scene | Phase 3 text | Draft 1 text | Reason |
|---|---|---|---|
| 3 | "documented values run from none through low, medium and high up to extra high and a maximum" | "from none up to extra high and a maximum, and each model accepts only some of them"; on screen all seven values including "minimal" | S2, re-read 21 December 2026, lists `none, minimal, low, medium, high, xhigh, max` as model-dependent options. Naming four in narration and omitting `minimal` read as a complete list. |
| 3 | "Back in our token budget, a model that thinks needs more than ten thousand tokens of room" | removed; the reserve guidance is stated directly | Pointed to another video, and "more than ten thousand" was not a figure from S2. |
| 4 | "the amount can vary from one request to the next" | adds S2's "from a few hundred to tens of thousands of reasoning tokens, depending on how hard the problem is" | Gives the variation a sourced size. |
| 5 | "He traced the variation to how requests are batched together on the server" | "the way the server groups requests into batches, which change with load" | S11 attributes the variation to batch size changing with server load (batch invariance). |
| 5 | "Microsoft's documentation says determinism is not guaranteed even with a seed" | "Microsoft's guidance on its seed setting says ..." | Same claim. S3 is now a Foundry (classic) page and the feature is Preview; flagged below. |
| 7 | "Take the earlier request" | "Take one insurer request with instructions and claim paperwork: sixty-two thousand input tokens and an answer of three thousand" | Self-contained; no pointer to another video. |
| 7 | "Rates differ by model and by deployment type, and prices change" | "Microsoft's price list quotes input and output separately, per million tokens, and the rates differ by model and deployment type" | S6 re-read: per 1M tokens, separate input and output, variants by deployment. Still no usable price. |
| 8 | "fits our window of one hundred thousand" | "fits an illustrative window of one hundred thousand tokens" | Self-contained; the window is illustrative. |
| 9 | "Anthropic's engineering guidance on building AI systems" | "Anthropic's engineering guidance from December twenty twenty-four" | One-clause citation with its date. |

## 4. Items to re-check on the recording date (W1-19) and window notes (W1-18)

- **S2:** reasoning effort values and defaults change by model; the 25,000-token reserve wording; the usage field names.
- **S3:** last updated 5 June 2026, which is before the product window (from 21 June 2026). It is now a Foundry (classic) page and the feature is Preview. The claim used (determinism not guaranteed, seed is best effort) is stable. If the academic owners want a source inside the window, the S2 parameter tables do not repeat the determinism statement; keep S3 with its justification, or drop the sentence.
- **S6:** no price is used. The page still shows placeholders.
- **S32:** published 19 December 2024, outside the evidence window (from 21 December 2025). It is design guidance, not adoption evidence, and is unchanged; its justification belongs in the register (W1-18).
- **S11:** September 2025, an engineering result about inference on one open model. It is presented as what can happen, never as what the insurer's deployment does.

No market material, salary, job count, adoption statistic or real price appears in the video.
