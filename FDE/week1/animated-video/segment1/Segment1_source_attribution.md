# Source attribution: Video 1, Tokens, Windows and Long Documents

**Status:** Week 1 Draft 1 (revision of the internal pilot), built with `--ignore-gates`. This is not Gate 1 approval, not academic sign-off and not production approval.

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

- Scene 5 token budget: 2,000 instructions + 60,000 claim files = 62,000 input; 10,000 reserved for the answer (maximum output) = 72,000; 128,000 window − 72,000 = 56,000 remaining. Usage after one call: 62,000 in + 3,000 out = 65,000 of 128,000. Arithmetic checked. The 128,000 window is the smallest window in the published range of S1 (about 128,000 to 1,050,000), chosen so the example sits inside what is published; it is still labelled illustrative, not a real deployment.
- Scene 6 rule "claims above a set amount need a second approval" and the model's answer "one approval, by the claims handler": an invented example of a missed middle clause, labelled illustrative. It matches the hypothesis used later in the week (claims waiting for a second review).
- Scene 9 cost and call rows: relative bars with no scale.

## 2. Claims by scene, as spoken (Draft 1)

| Scene | Claim as narrated (shortened) | Source | On screen |
|---|---|---|---|
| 1 | Three questions before the insurer's claim files go to a model. | Unit MLS case (`module-inputs.md`); illustrative, not a real engagement | Cover |
| 2 | Agenda: tokens, window and maximum output; how a long prompt is held; when documents belong in a prompt. | none needed | Agenda |
| 3 | The week's four abilities (the program's own outcomes). | `module-inputs.md` | Four outcome rows, said once in the whole week |
| 4 | Limits and charges are counted in tokens, and every response reports how many it used. Maximum output is a separate cap and an upper limit with no promise of a response that long. Count tokens, never pages. | S1, S2 | Token chips, window bar, two pages with different token bars (illustrative) |
| 5 | Microsoft publishes limits; as of December 2026 windows run from about 128,000 to just over one million, output caps from about 4,000 to 128,000; input and output allowances cannot always be used together. Then the illustrative budget and the usage of one call. Per-token pricing charges for tokens used. | S1, S2 | Ranges card, then Plan bar (input, reserve, remaining) and Usage bar (65,000 of 100,000) |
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
