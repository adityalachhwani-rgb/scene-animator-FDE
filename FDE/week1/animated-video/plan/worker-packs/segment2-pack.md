# Worker pack: segment 2

Read only this pack and the files listed under 'Read from disk'. You are not given the other segments' plans, the full briefs or the master sheet.

## Read from disk

- shared writing guide: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\references\writing.md`
- program writing additions: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\writing.md`
- program QC guidelines: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\qc-guidelines.md`
- program document: `FDE/program-documents/production-guidelines.md`
- program document: `FDE/program-documents/stakeholder-feedback.md`
- program context (read the sections on audience and examples): `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\program-context.md`

## Learning outcomes this segment serves

1. Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting (Stage 1) is enough.

## Topic block

(the plan names no 'Topic N'; fix section 3 of the plan)

## Source passages named by the plan

none cited with file and anchor

## The segment plan

# Segment 2 plan: Reasoning, Repeatability and Cost

Profile: `fde`. Unit: `FDE/week1`. Segment 2 of 7. Written to the shared plan index `plan/segment-plan.md`; this file is the only plan the segment's worker receives. Draft narration for each scene is in `week1-consolidated-narration-review.md`.

## 1. Learner-facing title

Reasoning, Repeatability and Cost

## 2. Learning objectives

- Explain what reasoning tokens and reasoning effort are, how they are billed, and why they use window space (outcome 1: reasoning vs non-reasoning vs hybrid models).
- Explain why outputs vary between runs, what temperature, a seed and a deployment can and cannot promise, and how to judge a prompt by repeated runs (outcome 1: non-determinism).
- Estimate the token cost of a task from stated rates, including thinking tokens and repeated runs (outcome 1: token cost of a task).
- Say when a single well-written prompt is a reasonable starting design and which signals point to more (outcome 1: identify the business problems where goal-oriented prompting is enough).

## 3. Conceptual scope

- Topic and subtopics taught: How LLMs behave in real work: reasoning vs non-reasoning vs hybrid models; How LLMs behave in real work: non-determinism; How LLMs behave in real work: token cost of a task; Scope addition (proposal P3): deciding whether goal-oriented prompting is enough
- Out of scope for this video: Prices for any model (no verifiable price exists in the sources; the cost arithmetic uses stated hypothetical rates); How reasoning models are trained; Retrieval, tools and multi-step systems beyond naming the signals that point to them; Choosing a model per step in a pipeline
- Deferred work this video must not touch: Foundry SDK: projects, model deployments, model calls; token tracking per run (the exercise). The video teaches the arithmetic and never the steps of tracking.
- Platform content: Microsoft's documented reasoning effort values and usage reporting, named in one scene; provider-neutral elsewhere.
- Assumed from earlier: Token, context window and maximum output, and the hypothetical one hundred thousand token window and sixty-two thousand token input from the previous video.

## 4. Opening business scenario

Illustrative, from the sheet's case only. A prototype exists for the insurer and the sponsor asks three questions: will the answers always be the same, would a smarter setting be better, and what will it cost. The sheet gives no volumes or rates, so every number is a labelled teaching quantity.

## 5. Storyline

A sponsor asks whether answers are repeatable, whether a thinking model would be better, and what it will cost. Models that think spend hidden tokens that are billed as output and occupy the window, so they change both the budget and the bill. Outputs also vary between runs, and no setting promises identical answers, so a prompt is judged by repeated runs and an agreement rate. The cost of a task follows from its tokens and the rates, and the worked arithmetic shows thinking adding about thirty-eight percent to one call and repetition multiplying it again. The video ends on the question beneath all three: is a single well-written prompt a sound place to start.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | situation and question | `cover` | 1. The title and the line: A sponsor asks three questions about the prototype.; 2. Three short questions appear: the same answer every time, a smarter setting, the cost. | this plan ("A client asks whether the") | illustrative (the sheet's case; no invented facts) |
| 2 | agenda | segment agenda | `agenda` | 1. In this segment we will: define reasoning tokens and reasoning effort; explain why answers vary; work out the cost of a task from token counts; decide when a single prompt is enough. | this plan ("The earlier arithmetic left a") | none (plan) |
| 3 | teaching | terms defined: reasoning model, reasoning tokens, reasoning effort | `three_column` | 1. Reasoning model: a model that works through a problem before it replies.; 2. Reasoning tokens: the working, billed as output and held in the window.; 3. Reasoning effort: a setting for how much working to do. | S2 ("Some models work through a") | documented |
| 4 | mechanism | trade-offs; vendor term hybrid | `two_card` | 1. A model that answers directly: usually quicker, with a cost that follows the words we read.; 2. A model that thinks first: extra tokens and time that vary by request.; 3. Note: hybrid reasoning is one vendor's term; Microsoft documents effort settings. | S2, S14 ("A model that answers directly") | documented |
| 5 | mechanism | non-determinism | `stat_hero` | 1. Eighty different completions from one thousand runs of one prompt at temperature zero, on an open model (September 2025).; 2. Note: Microsoft says determinism is not guaranteed, even with a seed. | S11, S3, S2 ("A model writes the likeliest") | documented |
| 6 | worked example | worked example: agreement over repeated runs | `stat_hero` | 1. Four of five runs gave the same date (illustrative).; 2. Agreement is eighty percent: four divided by five.; 3. Record the model, version, settings and date of every run. | this plan ("Because answers vary, one run") | illustrative |
| 7 | worked example | worked example: cost of one call | `artifact` | 1. Cost equals input tokens times the input rate, plus output tokens times the output rate.; 2. Illustrative rates: two cost units per million input tokens, eight per million output tokens.; 3. Input 62,000 tokens gives 0.124 units; output 3,000 tokens gives 0.024; the call costs 0.148 units. | S6 ("Every call costs exactly what") | illustrative (rates and volumes); documented (prices change by model and deployment type) |
| 8 | worked example | worked example: thinking and repetition | `two_number` | 1. Before: 0.148 units without thinking.; 2. After: 0.204 units with seven thousand reasoning tokens, about thirty-eight percent more.; 3. Twenty-five runs cost 5.1 units; sixty-two thousand plus twenty-five thousand reserved is eighty-seven thousand, which fits with thirteen thousand to spare. | S2 ("Suppose the model now spends") | illustrative (all figures); documented (reasoning tokens billed as output) |
| 9 | mechanism | is a single prompt enough | `two_card` | 1. Signs a prompt may be enough: text in and text out, one step, a person reviews, a reviewable volume.; 2. Signs we need more: live data, actions across systems, volume beyond review.; 3. Takeaway: start simple and add complexity when the problem demands it. | S32 ("Before we build anything bigger") | documented (Anthropic guidance); lesson (the signals are practice) |
| 10 | summary | recap | `summary` | 1. Models that think spend hidden tokens, billed as output, that take window space.; 2. Answers vary, so we judge a prompt by repeated runs and an agreement rate.; 3. A task costs its tokens times the rates, multiplied by every run.; 4. A single prompt is where we start; more is added when the problem demands it. | this plan ("Models that think spend hidden") | none (recap) |

## 7. Narration progression

The cover poses the sponsor's three questions. Reasoning comes first because it changes the budget built in the previous video. The trade-off scene adds the vendor term hybrid and the habit of measuring. Non-determinism follows, because it explains why the next scene counts agreement over five runs. Cost then takes the same request used in the budget and prices it twice, without and with thinking, and a final line multiplies it by repeated runs. The last content scene steps back and asks whether a prompt is enough, which is the decision all the earlier evidence feeds.

## 8. Proposed visuals

- Scene 1 (`cover`): Cover with the segment title and three question lines.
- Scene 2 (`agenda`): Four agenda items, each naming its object.
- Scene 3 (`three_column`): Three peer terms revealed one at a time.
- Scene 4 (`two_card`): Two contrasting cards, then a caption on the vendor term.
- Scene 5 (`stat_hero`): One large number with its caption, then a caption on the Microsoft statement.
- Scene 6 (`stat_hero`): One large figure, four of five, with a small row of five marks (four matching, one different), labelled illustrative.
- Scene 7 (`artifact`): A short worked sum drawn as three lines, labelled illustrative rates, with the formula above it.
- Scene 8 (`two_number`): Two numbers, before and after, then a third line for twenty-five runs and the window check; all labelled illustrative.
- Scene 9 (`two_card`): Two cards of signals; a takeaway tile closes the scene.
- Scene 10 (`summary`): Four summary sentences revealed in order.

## 9. Animation reveal sequence

Scene 1 (`cover`), 2 phases:
  - Phase 1: The title and the line: A sponsor asks three questions about the prototype. Lands on the narration words: "A client asks whether the model".
  - Phase 2: Three short questions appear: the same answer every time, a smarter setting, the cost. Lands on the narration words: "Those are three of the first questions".
Scene 2 (`agenda`), 1 phases:
  - Phase 1: In this segment we will: define reasoning tokens and reasoning effort; explain why answers vary; work out the cost of a task from token counts; decide when a single prompt is enough. Lands on the narration words: "The earlier arithmetic left a gap".
Scene 3 (`three_column`), 3 phases:
  - Phase 1: Reasoning model: a model that works through a problem before it replies. Lands on the narration words: "Some models work through a problem".
  - Phase 2: Reasoning tokens: the working, billed as output and held in the window. Lands on the narration words: "Those tokens never appear".
  - Phase 3: Reasoning effort: a setting for how much working to do. Lands on the narration words: "A setting called reasoning effort".
Scene 4 (`two_card`), 3 phases:
  - Phase 1: A model that answers directly: usually quicker, with a cost that follows the words we read. Lands on the narration words: "A model that answers directly".
  - Phase 2: A model that thinks first: extra tokens and time that vary by request. Lands on the narration words: "A model that thinks first".
  - Phase 3: Note: hybrid reasoning is one vendor's term; Microsoft documents effort settings. Lands on the narration words: "You may hear the phrase hybrid".
Scene 5 (`stat_hero`), 2 phases:
  - Phase 1: Eighty different completions from one thousand runs of one prompt at temperature zero, on an open model (September 2025). Lands on the narration words: "A model writes the likeliest next piece".
  - Phase 2: Note: Microsoft says determinism is not guaranteed, even with a seed. Lands on the narration words: "Microsoft's own documentation says".
Scene 6 (`stat_hero`), 3 phases:
  - Phase 1: Four of five runs gave the same date (illustrative). Lands on the narration words: "Because answers vary".
  - Phase 2: Agreement is eighty percent: four divided by five. Lands on the narration words: "Agreement is four out of five".
  - Phase 3: Record the model, version, settings and date of every run. Lands on the narration words: "We write down the model".
Scene 7 (`artifact`), 3 phases:
  - Phase 1: Cost equals input tokens times the input rate, plus output tokens times the output rate. Lands on the narration words: "Every call costs exactly what".
  - Phase 2: Illustrative rates: two cost units per million input tokens, eight per million output tokens. Lands on the narration words: "To show the arithmetic without a price".
  - Phase 3: Input 62,000 tokens gives 0.124 units; output 3,000 tokens gives 0.024; the call costs 0.148 units. Lands on the narration words: "Input is sixty-two thousand times two".
Scene 8 (`two_number`), 3 phases:
  - Phase 1: Before: 0.148 units without thinking. Lands on the narration words: "Suppose the model now spends".
  - Phase 2: After: 0.204 units with seven thousand reasoning tokens, about thirty-eight percent more. Lands on the narration words: "Add the unchanged input cost".
  - Phase 3: Twenty-five runs cost 5.1 units; sixty-two thousand plus twenty-five thousand reserved is eighty-seven thousand, which fits with thirteen thousand to spare. Lands on the narration words: "Then comes repetition".
Scene 9 (`two_card`), 3 phases:
  - Phase 1: Signs a prompt may be enough: text in and text out, one step, a person reviews, a reviewable volume. Lands on the narration words: "Before we build anything bigger".
  - Phase 2: Signs we need more: live data, actions across systems, volume beyond review. Lands on the narration words: "Signs that we need more".
  - Phase 3: Takeaway: start simple and add complexity when the problem demands it. Lands on the narration words: "For the insurer we cannot say yet".
Scene 10 (`summary`), 4 phases:
  - Phase 1: Models that think spend hidden tokens, billed as output, that take window space. Lands on the narration words: "Models that think spend hidden tokens".
  - Phase 2: Answers vary, so we judge a prompt by repeated runs and an agreement rate. Lands on the narration words: "Answers vary from run to run".
  - Phase 3: A task costs its tokens times the rates, multiplied by every run. Lands on the narration words: "A task's cost is".
  - Phase 4: A single prompt is where we start; more is added when the problem demands it. Lands on the narration words: "And a single well-written prompt".

## 10. Worked examples

Cost of one call (hypothetical rates: input 2 cost units and output 8 cost units per million tokens; illustrative only). Input 62,000 tokens: 62,000 x 2 / 1,000,000 = 0.124. Visible answer 3,000 tokens: 3,000 x 8 / 1,000,000 = 0.024. Call cost 0.124 + 0.024 = 0.148. With 7,000 reasoning tokens billed as output, output is 3,000 + 7,000 = 10,000 tokens: 10,000 x 8 / 1,000,000 = 0.080. Call cost 0.124 + 0.080 = 0.204. Increase 0.204 / 0.148 = 1.378, about 38 percent. Twenty-five runs: 25 x 0.204 = 5.1 units. Window check with a 25,000 token reserve for thinking and answer: 62,000 + 25,000 = 87,000; 100,000 - 87,000 = 13,000 spare. Agreement example (illustrative): 4 of 5 runs agree, 4 / 5 = 80 percent. All figures were recomputed by script during validation.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S1 | Foundry Models sold directly by Azure (limits table), Microsoft Learn | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure | 21 September 2026 | 24 November 2026 | context for the video | documented |
| S2 | Reasoning models in Microsoft Foundry, Microsoft Learn | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | 15 December 2026 | 15 December 2026 | 3, 4, 5, 8 | documented |
| S3 | Reproducible output in Azure OpenAI and Foundry, Microsoft Learn | https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reproducible-output | 26 November 2025 | 5 June 2026 (page footer 27 February 2026) | 5 | documented |
| S6 | Pricing details for Foundry Models from Microsoft, Microsoft Azure | https://azure.microsoft.com/en-us/pricing/details/ai-foundry-models/microsoft/ | not dated | not dated | 7 | documented |
| S11 | Defeating Nondeterminism in LLM Inference (Horace He), Thinking Machines Lab | https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/ | September 2025 | not recorded | 5 | documented |
| S14 | Claude 3.7 Sonnet and Claude Code (announcement of a hybrid reasoning model), Anthropic | https://www.anthropic.com/news/claude-3-7-sonnet | 24 February 2025 | not recorded | 4 | documented |
| S32 | Building effective AI agents, Anthropic (engineering) | https://www.anthropic.com/engineering/building-effective-agents | 19 December 2024 | not recorded | 9 | documented |

MONITOR flags: Reasoning effort values, defaults and supported settings change by model (S2 updated 15 December 2026): re-check on the recording date. S3 was last updated before the six-month product window (5 June 2026) and carries a footer date of 27 February 2026: the claim used (determinism is not guaranteed; a seed is best effort) is stable but the page needs a re-check. No price is used: the pricing page showed no usable prices on 18 December 2026.
Pronunciations: Thinking Machines Lab is read in full. Horace He is read as spoken, with his affiliation. Anthropic is read as spoken. The word hybrid is read as spoken.

## 12. Estimated duration

Estimated runtime: 9.1 minutes at 150 words per minute (1362 words of narration over 10 scenes). Seven content scenes carry two model behaviours, two worked calculations and one decision, each of which needed its own scene to stay followable. No scene is padded.

## 13. Key principles

Models that think spend hidden tokens that are billed as output and occupy the window. Outputs vary between runs and no setting guarantees identical answers, so a prompt is judged by repeated runs. The cost of a task is its tokens times the rates, multiplied by every run. A single well-written prompt is a reasonable starting design, and the signals that point beyond it are weighed, never ticked off.

## 14. Connection to subsequent learning

The next video turns from the model to the client: before any prompt is written, the engineer has to find out what is really causing the delay. The cost arithmetic and the repeated-run habit return when answers are scored against verified facts, where every extra run adds to the cost.

