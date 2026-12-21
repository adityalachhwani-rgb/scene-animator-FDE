# Segment 1 plan: Tokens, Windows and Long Documents

Profile: `fde`. Unit: `FDE/week1`. Segment 1 of 7. Written to the shared plan index `plan/segment-plan.md`; this file is the only plan the segment's worker receives. Draft narration for each scene is in `week1-consolidated-narration-review.md`.

## 1. Learner-facing title

Tokens, Windows and Long Documents

## 2. Learning objectives

- Define token, context window and maximum output, and explain why limits and charges are counted in tokens (outcome 1, part: how models behave).
- Work out whether a prompt and its answer fit a stated window, using stated numbers (outcome 1).
- Describe how accuracy can change with input length and with the position of a fact, and why a client's own files must be tested (outcome 1: long context, cost and lost details).
- Say when documents placed in a prompt work and when they break (outcome 1: documents in the prompt).

## 3. Conceptual scope

- Topic and subtopics taught: How LLMs behave in real work: long context: cost and lost details; How LLMs behave in real work: documents in the prompt: when it works, when it breaks; Scope additions (not in the sheet, proposals P3): how LLMs process information; context windows and their implications
- Out of scope for this video: Reasoning, repeatability and the cost arithmetic of a task; Retrieval design (the boundary is named, the design is not taught); Model architecture and how attention works
- Deferred work this video must not touch: Foundry SDK: projects, model deployments, model calls; client documents in the prompt (the exercise). The video teaches when it works and breaks and never the steps.
- Platform content: Microsoft's published limits for models sold directly by Azure, named once with their date; the privacy statement for prompts and completions. Everything else is provider-neutral.
- Assumed from earlier: The learner can write code and has met requests and answers from an API. No generative AI background is assumed.

## 4. Opening business scenario

Illustrative, from the sheet's case only. The insurer's chief operating officer says claims are too slow. Someone on the project will want to give a model the insurer's own paperwork and ask what is going on. The sheet gives no detail about that paperwork, so the video invents none: it treats the paperwork as a long file of unknown content and teaches what to ask before sending it.

## 5. Storyline

A client with a vague request wants a model to read its paperwork. Before any instruction is written, the engineer needs three answers: what the model receives, how much fits, and how well it holds a long input. Tokens, the context window and the maximum output give the vocabulary. A worked budget with stated, hypothetical numbers shows the arithmetic. Studies of position and length show that fitting and using well are different, and that the size of the effect depends on the model. The video closes on the conditions under which documents in a prompt work and the four ways they break, so the engineer can advise the client with reasons.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | situation and question | `cover` | 1. The title and the line: A client wants a model to read its paperwork.; 2. Three short questions appear one at a time: what goes in, how much fits, how well it is held. | this plan ("The insurer's chief operating officer") | illustrative (the sheet's case; no invented facts) |
| 2 | agenda | segment agenda | `agenda` | 1. In this segment we will: define token, context window and maximum output; test how long prompts lose detail; decide when documents belong in a prompt. | this plan ("That wish to feed the") | none (plan) |
| 3 | module objectives | module outcomes | `bullets` | 1. By the end of this module we will be able to: explain how models behave; find the real problem behind a client request; write a prompt that says what success is; check what a model returns before anyone relies on it. | this plan ("Everything in this module serves") | none (learning outcomes of the sheet) |
| 4 | teaching | terms defined: token, context window, maximum output | `three_column` | 1. Token: a piece of text, a word, a fragment or a mark.; 2. Context window: all the tokens the model can process in one request, question and answer together.; 3. Maximum output: an upper limit on the answer, never a promise of that length. | S1, S2 ("A model never sees words") | documented |
| 5 | worked example | worked example: token budget | `artifact` | 1. Published context windows range from about one hundred twenty-eight thousand to just over one million tokens, and output caps from about sixteen thousand to one hundred twenty-eight thousand (November 2026).; 2. Illustrative window of one hundred thousand tokens.; 3. Instructions two thousand plus paperwork sixty thousand gives input sixty-two thousand; answer room ten thousand; total seventy-two thousand; spare twenty-eight thousand. | S1 ("Microsoft publishes these limits for") | documented (ranges, S1); illustrative (the one hundred thousand window) |
| 6 | mechanism | evidence: position of a fact | `artifact` | 1. A curve of accuracy against the position of the relevant passage, high at the start and the end, lower in the middle (schematic, not data).; 2. Caption: Findings reported in 2024 for the models tested then. | S8 ("Fitting inside the window and") | documented (foundational, 2024) |
| 7 | mechanism | evidence: length and filler; limits of generalising | `numbered_list` | 1. Chroma, July 2025: eighteen models; reliability fell as input grew longer.; 2. Preprint, May 2026: nine models; one older model lost eighty-eight points at sixty-four thousand tokens; its newer relative lost thirty-two.; 3. Takeaway: the effect depends on the model and on the surrounding text. | S9, S10 ("Position is one effect, and") | documented |
| 8 | mechanism | when documents in a prompt work | `numbered_list` | 1. The text fits with room to spare.; 2. The text is readable and the files agree.; 3. The question can be answered from what we supply.; 4. Takeaway: give the model the pages that bear on one question at a time. | S19 ("Putting documents straight into a") | documented (guidance); illustrative (insurer application) |
| 9 | mechanism | how documents in a prompt break | `grid_2x2` | 1. Too long: the paperwork does not fit.; 2. Conflicting versions: two dated versions of the same guidance.; 3. Poor scans: noise reaches the model.; 4. Confidential and costly: who sees it, and what every call costs. | S5, S1 ("Each of those conditions has") | documented (S5); illustrative (conflicting versions as a risk to check) |
| 10 | summary | recap | `summary` | 1. A model reads tokens, and the window holds our question and its answer together.; 2. Accuracy can change with length and position, so we test on the client's own paperwork.; 3. Documents in a prompt work when they fit, read cleanly, agree and answer the question. | this plan ("A model reads tokens, and") | none (recap) |

## 7. Narration progression

The cover raises three questions that the rest of the video answers in order. The terms scene gives the words, because every later number is counted in tokens. The budget scene turns the words into arithmetic with published ranges and one hypothetical window that later videos reuse. The position scene then asks whether fitting means understanding, and the length scene widens the evidence and ends on the narrow lesson (test on the client's files). The last two scenes convert the evidence into advice: the conditions that favour documents in a prompt, then the four failures. The summary restates the chain and hands off to models that think before they answer.

## 8. Proposed visuals

- Scene 1 (`cover`): Cover with the segment title and a three-question line.
- Scene 2 (`agenda`): Three agenda items, each naming its terms.
- Scene 3 (`bullets`): Four bullets, one per learning outcome, revealed in order.
- Scene 4 (`three_column`): Three peer terms revealed one at a time; a small sentence is split into token pieces under the first.
- Scene 5 (`artifact`): A horizontal bar for the window with three segments (instructions, paperwork, answer room) and the spare remainder; labelled hypothetical.
- Scene 6 (`artifact`): A schematic U-shaped curve, labelled as a schematic of the reported pattern, with the position axis from start to end of the input.
- Scene 7 (`numbered_list`): A numbered list of the two studies and the lesson, with the takeaway tile last.
- Scene 8 (`numbered_list`): Four numbered conditions revealed in order, ending on a takeaway tile.
- Scene 9 (`grid_2x2`): Four peer cells; the conflict cell carries a caution marker; a note names the privacy statement and its date.
- Scene 10 (`summary`): Three summary sentences revealed in order.

## 9. Animation reveal sequence

Scene 1 (`cover`), 2 phases:
  - Phase 1: The title and the line: A client wants a model to read its paperwork. Lands on the narration words: "The insurer's chief operating officer says".
  - Phase 2: Three short questions appear one at a time: what goes in, how much fits, how well it is held. Lands on the narration words: "That request hides three questions".
Scene 2 (`agenda`), 1 phases:
  - Phase 1: In this segment we will: define token, context window and maximum output; test how long prompts lose detail; decide when documents belong in a prompt. Lands on the narration words: "That wish to feed the model everything".
Scene 3 (`bullets`), 1 phases:
  - Phase 1: By the end of this module we will be able to: explain how models behave; find the real problem behind a client request; write a prompt that says what success is; check what a model returns before anyone relies on it. Lands on the narration words: "Everything in this module serves four abilities".
Scene 4 (`three_column`), 3 phases:
  - Phase 1: Token: a piece of text, a word, a fragment or a mark. Lands on the narration words: "A model never sees words the way we do".
  - Phase 2: Context window: all the tokens the model can process in one request, question and answer together. Lands on the narration words: "The context window is the total".
  - Phase 3: Maximum output: an upper limit on the answer, never a promise of that length. Lands on the narration words: "The maximum output is a separate cap".
Scene 5 (`artifact`), 3 phases:
  - Phase 1: Published context windows range from about one hundred twenty-eight thousand to just over one million tokens, and output caps from about sixteen thousand to one hundred twenty-eight thousand (November 2026). Lands on the narration words: "Microsoft publishes these limits".
  - Phase 2: Illustrative window of one hundred thousand tokens. Lands on the narration words: "Suppose, for illustration only".
  - Phase 3: Instructions two thousand plus paperwork sixty thousand gives input sixty-two thousand; answer room ten thousand; total seventy-two thousand; spare twenty-eight thousand. Lands on the narration words: "Our instructions take two thousand".
Scene 6 (`artifact`), 2 phases:
  - Phase 1: A curve of accuracy against the position of the relevant passage, high at the start and the end, lower in the middle (schematic, not data). Lands on the narration words: "In twenty twenty-four, researchers".
  - Phase 2: Caption: Findings reported in 2024 for the models tested then. Lands on the narration words: "A client's paperwork has no reason".
Scene 7 (`numbered_list`), 3 phases:
  - Phase 1: Chroma, July 2025: eighteen models; reliability fell as input grew longer. Lands on the narration words: "Position is one effect".
  - Phase 2: Preprint, May 2026: nine models; one older model lost eighty-eight points at sixty-four thousand tokens; its newer relative lost thirty-two. Lands on the narration words: "A preprint from May twenty twenty-six".
  - Phase 3: Takeaway: the effect depends on the model and on the surrounding text. Lands on the narration words: "The lesson is narrow and useful".
Scene 8 (`numbered_list`), 4 phases:
  - Phase 1: The text fits with room to spare. Lands on the narration words: "Putting documents straight into a prompt".
  - Phase 2: The text is readable and the files agree. Lands on the narration words: "It has to be readable text".
  - Phase 3: The question can be answered from what we supply. Lands on the narration words: "And the question has to be answerable".
  - Phase 4: Takeaway: give the model the pages that bear on one question at a time. Lands on the narration words: "For the insurer, that points us".
Scene 9 (`grid_2x2`), 4 phases:
  - Phase 1: Too long: the paperwork does not fit. Lands on the narration words: "Each of those conditions has a way of failing".
  - Phase 2: Conflicting versions: two dated versions of the same guidance. Lands on the narration words: "Two versions of the same guidance".
  - Phase 3: Poor scans: noise reaches the model. Lands on the narration words: "Poor scans and tangled formatting".
  - Phase 4: Confidential and costly: who sees it, and what every call costs. Lands on the narration words: "Confidential material raises".
Scene 10 (`summary`), 3 phases:
  - Phase 1: A model reads tokens, and the window holds our question and its answer together. Lands on the narration words: "A model reads tokens".
  - Phase 2: Accuracy can change with length and position, so we test on the client's own paperwork. Lands on the narration words: "Fitting is the lesser question".
  - Phase 3: Documents in a prompt work when they fit, read cleanly, agree and answer the question. Lands on the narration words: "Documents in a prompt work".

## 10. Worked examples

Token budget (hypothetical window). Window 100,000 tokens (illustrative). Instructions 2,000 plus client paperwork 60,000 gives input 62,000. Answer room 10,000. Total 62,000 + 10,000 = 72,000. Spare 100,000 - 72,000 = 28,000. Check: 2,000 + 60,000 = 62,000; 62,000 + 10,000 = 72,000; 100,000 - 72,000 = 28,000. Lands on the budget scene. The same window and input are reused in the next video with reasoning added, so the example stays understandable from start to finish.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S1 | Foundry Models sold directly by Azure (limits table), Microsoft Learn | https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure | 21 September 2026 | 24 November 2026 | 4, 5, 9 | documented |
| S2 | Reasoning models in Microsoft Foundry, Microsoft Learn | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | 15 December 2026 | 15 December 2026 | 4 | documented |
| S5 | Data, privacy and security for models sold directly by Azure, Microsoft Learn | https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy | 18 May 2026 | 5 June 2026 | 9 | documented |
| S8 | Lost in the Middle: How Language Models Use Long Contexts (Liu et al.), Transactions of the Association for Computational Linguistics, vol. 12 (arXiv 2307.03172) | https://arxiv.org/abs/2307.03172 | July 2023 (preprint); 2024 (journal) | 2024 | 6 | documented |
| S9 | Context Rot: How Increasing Input Tokens Impacts LLM Performance, Chroma (research report) | https://www.trychroma.com/research/context-rot | 14 July 2025 | not recorded | 7 | documented |
| S10 | Positional Failures in Long-Context LLMs: A Blind Spot in Reasoning Benchmarks, arXiv 2605.23170 (preprint) | https://arxiv.org/abs/2605.23170 | 22 May 2026 | v1 | 7 | documented |
| S19 | Prompt engineering techniques, Microsoft Learn | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | 13 May 2026 | 13 May 2026 | 8 | documented |

MONITOR flags: Published limits (S1, updated 24 November 2026) change with each model release: re-check on the recording date. S5 was last updated before the six-month product window (5 June 2026): re-check that the privacy statement is unchanged. S10 is a preprint that has not been peer reviewed: the narration says so.
Pronunciations: Foundry is read as spoken. Microsoft Foundry is read in full. Chroma is read KROH-muh. Transactions of the Association for Computational Linguistics is read in full.

## 12. Estimated duration

Estimated runtime: 8.4 minutes at 150 words per minute (1266 words of narration over 10 scenes). Eight content scenes carry two vocabulary scenes, one budget, two evidence scenes and two advice scenes. No scene is padded; the runtime follows the topic.

## 13. Key principles

A model reads tokens, and limits and charges are counted in tokens. The window holds the question and the answer together, so room for the answer is reserved first. Fitting is a lesser question than using well: accuracy can change with length and with position, and the size of the effect depends on the model. Documents in a prompt work when they fit, read cleanly, agree and answer the question.

## 14. Connection to subsequent learning

Models that think before they answer use some of the same window and add to the cost, and the same prompt can return different answers on different runs. The next video builds the cost arithmetic on the budget used here. Later work on client discovery uses the habit of asking what the paperwork contains before promising what a model can do with it.
