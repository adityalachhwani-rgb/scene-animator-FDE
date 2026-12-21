# Worker pack: segment 7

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
4. Learn how to evaluate LLM outputs against a gold set using fact-level precision and recall, and how to identify hallucinations before outputs are shared.

## Topic block

(the plan names no 'Topic N'; fix section 3 of the plan)

## Source passages named by the plan

none cited with file and anchor

## The segment plan

# Segment 7 plan: Scoring Answers Against Verified Facts

Profile: `fde`. Unit: `FDE/week1`. Segment 7 of 7. Written to the shared plan index `plan/segment-plan.md`; this file is the only plan the segment's worker receives. Draft narration for each scene is in `week1-consolidated-narration-review.md`.

## 1. Learner-facing title

Scoring Answers Against Verified Facts

## 2. Learning objectives

- Define precision, recall and pass mark for facts, and compute precision and recall from counts of correct, wrong, made up and not found (outcome 4: fact-level precision and recall).
- Read the two measures together and explain why one run on a small gold set cannot prove an improvement (outcome 4; scope addition, proposal P1: improving prompts from findings).
- Say why a pass mark depends on the risk of the use and has no universal value, with the documented regulatory position (outcome 4: acceptance criteria and pass thresholds).
- Describe what must happen to an answer before it is shared with stakeholders (outcome 4: identify hallucinations before outputs are shared).
- Estimate the cost of repeated evaluation runs and say what each kind of error suggests changing in a prompt (outcome 4; outcome 1: token cost).

## 3. Conceptual scope

- Topic and subtopics taught: Scope additions (proposal P1, Area D concepts): fact-level precision and recall; acceptance criteria and pass thresholds; reviewing outputs before sharing; token cost across runs; improving prompts from evaluation findings
- Out of scope for this video: Building the gold set and scoring real answers (the exercises and the mentored session); Evaluation-first design with a golden set agreed with a domain expert before building (a later week); Structured outputs, validation and automated model-graded evaluation; Foundry's evaluation SDK beyond naming its status
- Deferred work this video must not touch: Evaluating LLM outputs: gold sets, scoring outputs, precision and recall, pass marks, hallucination checks and token tracking (the exercises); measuring the model's answers against a gold set in the mentored session. The video teaches the arithmetic on hypothetical counts and the ideas, and never the steps or the tools.
- Platform content: One sentence on the status of Foundry evaluations and cost features in the cost scene; provider-neutral elsewhere.
- Assumed from earlier: Correct, wrong, made up and not found; the gold set; repeated runs and the agreement rate; the illustrative cost per call.

## 4. Opening business scenario

Illustrative, from the sheet's case only. The engineer holds answers about the insurer and a gold set a knowledgeable person has verified, and the sponsor asks whether the answers are good enough. Every count is a labelled teaching quantity. The sheet gives no figures about the insurer.

## 5. Storyline

The sponsor asks whether the answers are good enough. Mostly right has to become numbers, so precision and recall are defined and applied to a worked example of eight statements and ten verified facts, giving seventy-five and sixty percent. A revised prompt raises both numbers, and the scene on iteration explains why one run on ten facts proves little. Pass marks are set by risk, and the documented regulatory position names no number. A person checks an answer against the files before it is shared. Repeated runs have a cost the engineer can compute, and the labels tell the engineer what to change. The module closes on what each kind of reader can now do.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | situation and question | `cover` | 1. The title and the sponsor's question: Is it good enough?; 2. Three needs appear: numbers, a standard agreed in advance, a person who checks. | this plan ("Suppose we now hold the") | illustrative (the sheet's case; no invented facts) |
| 2 | agenda | segment agenda | `agenda` | 1. In this segment we will: define precision, recall and pass mark; score a worked example fact by fact; set a pass mark by risk; review an answer before it is shared; count the cost of repeated runs and improve a prompt from the scores. | this plan ("Mostly right becomes useful only") | none (plan) |
| 3 | teaching | terms defined: precision, recall, pass mark | `three_column` | 1. Precision: correct statements divided by all statements made.; 2. Recall: correct statements divided by all verified facts in the gold set.; 3. Pass mark: the level of each that the responsible people agree, in advance, is good enough for a stated use. | this plan ("Precision asks how much of") | definitions as the program uses them; recall is documented in S25 |
| 4 | worked example | worked example: scoring one answer | `artifact` | 1. Eight statements: six correct, one wrong, one made up.; 2. Ten verified facts: six stated correctly, one contradicted, three not found.; 3. Precision is six of eight, seventy-five percent. Recall is six of ten, sixty percent. | this plan ("For illustration, suppose the gold") | illustrative (all counts) |
| 5 | mechanism | reading the two measures; recall research | `two_card` | 1. Seventy-five percent: one statement in four cannot be trusted.; 2. Sixty percent: four in ten needed facts are missing or wrong.; 3. Note: a preprint of April 2026 on recall in long-form factuality checks argued most checks measure precision and found models do better on precision than recall. | S25 ("Seventy-five percent and sixty percent") | documented (2026 preprint; direction of the finding only) |
| 6 | worked example | worked example: a second run and the traps of comparing | `two_number` | 1. Run A: precision seventy-five percent, recall sixty percent.; 2. Run B: nine statements, seven correct; precision about seventy-eight percent, recall seventy percent.; 3. Cautions: one run on ten facts is small; tuning to one set; one fix creating another; variation between runs. | this plan ("Suppose we revise the prompt") | illustrative (all counts) |
| 7 | mechanism | pass marks set by risk; documented regulatory position | `two_card` | 1. No universal threshold: the level depends on the risk of the use, and the people who carry the risk set it.; 2. EIOPA, August 2025: a risk-based and proportionate approach, with no numeric pass mark.; 3. NAIC model bulletin, December 2023: twenty-five jurisdictions on its adoption map of 1 April 2026. | S28, S27 ("Deciding what number counts as") | documented |
| 8 | mechanism | review before sharing | `flow` | 1. Trace: each statement to the page that supports it.; 2. Remove or mark unknown: anything that cannot be traced.; 3. Sign: the person who checked says so by name, and the prompt, files, model version and date are kept. | this plan ("Scores tell us how a") | lesson (program practice) |
| 9 | worked example | cost of repeated runs; what each error suggests changing | `artifact` | 1. Ten questions at 0.204 units each is 2.04 units a pass; fifteen passes cost 30.6 units (illustrative).; 2. Note: Microsoft Foundry evaluations were generally available in November 2026, with some evaluators and cost and monitoring features in preview.; 3. Made up: tighten sources and the out. Wrong: better context. Not found: say what a complete answer holds. | S4, S2 ("Checking costs tokens, and we") | documented (S4 status); illustrative (rates, volumes); lesson (label to change) |
| 10 | summary | recap | `summary` | 1. Precision is the share of statements correct; recall is the share of verified facts stated correctly.; 2. One run on a small gold set cannot prove an improvement.; 3. The pass mark depends on risk and is agreed before the run.; 4. A person checks an answer against the files before it is shared, and each round of checking costs tokens. | this plan ("Precision tells us how much") | none (recap) |
| 11 | module close | the module's idea and one line per reader | `three_column` | 1. A developer moving into client-facing work can find out what a request really means before opening an editor.; 2. A data, machine learning or cloud engineer adding agentic AI to their stack can say what a model call costs, how much it varies and how well it holds a long input.; 3. A solution architect or technical consultant who still codes can write a prompt that carries its own success criteria and say with numbers how far its answers can be trusted. | this plan ("That is the model, the") | none (module close) |
| 12 | landing | one small observation | `landing` | 1. The easiest time to agree what good looks like is before the first answer arrives. | this plan ("The easiest time to agree") | none (landing) |

## 7. Narration progression

The cover turns a sponsor's question into a need for numbers. The terms scene defines the measures and shows why both are needed. The worked example computes them from counts built to be consistent: statements and facts each add up. The reading scene interprets the numbers and gives the recall research. The iteration scene shows a second run and the traps in comparing runs. Pass marks and review follow, because numbers need a standard and an answer needs a person. The cost scene prices the checking and maps errors to changes. The module close and landing finish the week.

## 8. Proposed visuals

- Scene 1 (`cover`): Cover with the segment title and the sponsor's question.
- Scene 2 (`agenda`): Five agenda items, each naming its object.
- Scene 3 (`three_column`): Three peer terms revealed one at a time, each with its fraction.
- Scene 4 (`artifact`): Two small bars of counts, one for statements and one for facts, each adding to its total; the two fractions beneath; stamped illustrative.
- Scene 5 (`two_card`): Two cards, one per measure, each with its plain reading; a caption names the preprint and its date.
- Scene 6 (`two_number`): Two columns of numbers, run A and run B, with a caution marker for the small sample; the four cautions appear last.
- Scene 7 (`two_card`): Two cards: a strict use and a looser use with their risks; captions for the two documented positions with dates.
- Scene 8 (`flow`): Three steps in a line, from the answer through tracing and removal to a named sign-off and a kept trail.
- Scene 9 (`artifact`): A worked sum for the passes, a status caption, and three label-to-change pairs.
- Scene 10 (`summary`): Four summary sentences revealed in order.
- Scene 11 (`three_column`): Three columns, one per reader, with the big idea as the takeaway tile: nothing goes to a client on trust.
- Scene 12 (`landing`): One line of text building clause by clause, then holding.

## 9. Animation reveal sequence

Scene 1 (`cover`), 2 phases:
  - Phase 1: The title and the sponsor's question: Is it good enough?. Lands on the narration words: "Suppose we now hold".
  - Phase 2: Three needs appear: numbers, a standard agreed in advance, a person who checks. Lands on the narration words: "We need numbers that say".
Scene 2 (`agenda`), 1 phases:
  - Phase 1: In this segment we will: define precision, recall and pass mark; score a worked example fact by fact; set a pass mark by risk; review an answer before it is shared; count the cost of repeated runs and improve a prompt from the scores. Lands on the narration words: "Mostly right becomes useful".
Scene 3 (`three_column`), 3 phases:
  - Phase 1: Precision: correct statements divided by all statements made. Lands on the narration words: "Precision asks how much".
  - Phase 2: Recall: correct statements divided by all verified facts in the gold set. Lands on the narration words: "Recall asks how much".
  - Phase 3: Pass mark: the level of each that the responsible people agree, in advance, is good enough for a stated use. Lands on the narration words: "A pass mark is the level".
Scene 4 (`artifact`), 3 phases:
  - Phase 1: Eight statements: six correct, one wrong, one made up. Lands on the narration words: "For illustration, suppose the gold set".
  - Phase 2: Ten verified facts: six stated correctly, one contradicted, three not found. Lands on the narration words: "Now look at the verified facts".
  - Phase 3: Precision is six of eight, seventy-five percent. Recall is six of ten, sixty percent. Lands on the narration words: "Precision is six correct out of eight".
Scene 5 (`two_card`), 3 phases:
  - Phase 1: Seventy-five percent: one statement in four cannot be trusted. Lands on the narration words: "Seventy-five percent and sixty percent".
  - Phase 2: Sixty percent: four in ten needed facts are missing or wrong. Lands on the narration words: "Recall says that four in ten".
  - Phase 3: Note: a preprint of April 2026 on recall in long-form factuality checks argued most checks measure precision and found models do better on precision than recall. Lands on the narration words: "A preprint from April twenty twenty-six".
Scene 6 (`two_number`), 3 phases:
  - Phase 1: Run A: precision seventy-five percent, recall sixty percent. Lands on the narration words: "Suppose we revise the prompt".
  - Phase 2: Run B: nine statements, seven correct; precision about seventy-eight percent, recall seventy percent. Lands on the narration words: "The new answer states nine things".
  - Phase 3: Cautions: one run on ten facts is small; tuning to one set; one fix creating another; variation between runs. Lands on the narration words: "We should be careful".
Scene 7 (`two_card`), 3 phases:
  - Phase 1: No universal threshold: the level depends on the risk of the use, and the people who carry the risk set it. Lands on the narration words: "Deciding what number counts".
  - Phase 2: EIOPA, August 2025: a risk-based and proportionate approach, with no numeric pass mark. Lands on the narration words: "The European insurance supervisor".
  - Phase 3: NAIC model bulletin, December 2023: twenty-five jurisdictions on its adoption map of 1 April 2026. Lands on the narration words: "In the United States".
Scene 8 (`flow`), 3 phases:
  - Phase 1: Trace: each statement to the page that supports it. Lands on the narration words: "Scores tell us how a prompt performs".
  - Phase 2: Remove or mark unknown: anything that cannot be traced. Lands on the narration words: "Anything that cannot be traced".
  - Phase 3: Sign: the person who checked says so by name, and the prompt, files, model version and date are kept. Lands on the narration words: "For a regulated client".
Scene 9 (`artifact`), 3 phases:
  - Phase 1: Ten questions at 0.204 units each is 2.04 units a pass; fifteen passes cost 30.6 units (illustrative). Lands on the narration words: "Checking costs tokens".
  - Phase 2: Note: Microsoft Foundry evaluations were generally available in November 2026, with some evaluators and cost and monitoring features in preview. Lands on the narration words: "Microsoft Foundry reports token counts".
  - Phase 3: Made up: tighten sources and the out. Wrong: better context. Not found: say what a complete answer holds. Lands on the narration words: "What the scores tell us to change".
Scene 10 (`summary`), 4 phases:
  - Phase 1: Precision is the share of statements correct; recall is the share of verified facts stated correctly. Lands on the narration words: "Precision tells us how much".
  - Phase 2: One run on a small gold set cannot prove an improvement. Lands on the narration words: "A better prompt can raise both".
  - Phase 3: The pass mark depends on risk and is agreed before the run. Lands on the narration words: "The pass mark depends".
  - Phase 4: A person checks an answer against the files before it is shared, and each round of checking costs tokens. Lands on the narration words: "A person checks an answer".
Scene 11 (`three_column`), 3 phases:
  - Phase 1: A developer moving into client-facing work can find out what a request really means before opening an editor. Lands on the narration words: "That is the model, the client".
  - Phase 2: A data, machine learning or cloud engineer adding agentic AI to their stack can say what a model call costs, how much it varies and how well it holds a long input. Lands on the narration words: "A data, machine learning or cloud engineer".
  - Phase 3: A solution architect or technical consultant who still codes can write a prompt that carries its own success criteria and say with numbers how far its answers can be trusted. Lands on the narration words: "A solution architect or technical consultant".
Scene 12 (`landing`), 1 phases:
  - Phase 1: The easiest time to agree what good looks like is before the first answer arrives. Lands on the narration words: "The easiest time to agree".

## 10. Worked examples

Run A (illustrative). Gold set: 10 verified facts. The answer states 8 statements: 6 correct, 1 wrong, 1 made up (6 + 1 + 1 = 8). Of the 10 facts: 6 stated correctly, 1 contradicted, 3 not mentioned, so 3 not found (6 + 1 + 3 = 10). Precision = correct / statements = 6 / 8 = 0.75, or 75 percent. Recall = correct / gold facts = 6 / 10 = 0.60, or 60 percent. Run B (illustrative, revised prompt). 9 statements: 7 correct, 1 wrong, 1 made up (7 + 1 + 1 = 9). Of the 10 facts: 7 stated correctly, 1 contradicted, 2 not found (7 + 1 + 2 = 10). Precision = 7 / 9 = 0.778, about 78 percent. Recall = 7 / 10 = 0.70, or 70 percent. Counting convention: a wrong statement is one incorrect statement and the fact it contradicts is counted once, as contradicted, so correct plus wrong plus not found equals the number of gold facts. Cost (illustrative rates from the earlier video): one pass of 10 questions at 0.204 units is 2.04; 5 prompt versions x 3 repeats = 15 passes, 15 x 2.04 = 30.6 units. All figures were recomputed by script during validation.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S2 | Reasoning models in Microsoft Foundry, Microsoft Learn | https://learn.microsoft.com/azure/foundry/openai/how-to/reasoning | 15 December 2026 | 15 December 2026 | 9 | documented |
| S4 | General availability and preview status of Microsoft Foundry features, Microsoft Learn | https://learn.microsoft.com/azure/foundry/concepts/general-availability | 30 November 2026 | 30 November 2026 | 9 | documented |
| S25 | Beyond Precision: Importance-Aware Recall for Factuality Evaluation in Long-Form LLM Generation (Jafari, Allan, Iyyer), arXiv 2604.03141 (preprint) | https://arxiv.org/abs/2604.03141 | 3 April 2026 | v1 | 5 | documented |
| S26 | Test and evaluate AI workloads on Azure (Well-Architected Framework), Microsoft Learn | https://learn.microsoft.com/en-us/azure/well-architected/ai/test | 27 August 2025 | 30 October 2025 (metadata) | context for the video | documented |
| S27 | NAIC Model Bulletin adoption map, National Association of Insurance Commissioners | https://content.naic.org/sites/default/files/cmte-h-big-data-artificial-intelligence-wg-map-ai-model-bulletin.pdf | 1 April 2026 | 1 April 2026 | 7 | documented |
| S28 | Opinion on Artificial Intelligence governance and risk management (EIOPA-BoS-25-360), EIOPA | https://www.eiopa.europa.eu/publications/opinion-artificial-intelligence-governance-and-risk-management_en | 6 August 2025 | 6 August 2025 | 7 | documented |

MONITOR flags: S27 is the NAIC adoption map dated 1 April 2026; the count of jurisdictions changes and a later count was not verified from a primary page, so the narration uses the dated figure. S4 (30 November 2026) lists Evaluations as generally available with some preview evaluators and cost and monitoring features in preview; the status changes and is re-checked on the recording date. S28 is dated August 2025, before the evidence window, and is used as the supervisor's baseline position on a risk-based approach. S25 is a preprint (April 2026) and is described as one. The counting convention for a wrong statement differs from the convention in two of the research briefs and follows a simpler rule: correct plus wrong plus not found equals the number of gold facts.
Pronunciations: EIOPA is read E I O P A. NAIC is read in full: National Association of Insurance Commissioners. Foundry is read as spoken. Microsoft Foundry is read in full.

## 12. Estimated duration

Estimated runtime: 9.3 minutes at 150 words per minute (1389 words of narration over 12 scenes). Seven content scenes plus the module close and the landing. At about ten minutes this is at the advised length; every scene carries a distinct idea, and the worked arithmetic needs two scenes to stay followable. The review in the plan proposes that the module close and landing be timed in the recording and trimmed first if the video runs long.

## 13. Key principles

Precision is the share of statements that are correct and recall is the share of gold facts that were stated correctly; both are needed. One run on a small gold set cannot prove an improvement, so runs are repeated and some facts are kept aside. A pass mark depends on the risk of the use and is agreed in advance by the people who carry the risk. A person checks an answer against the files before it is shared. Every round of checking costs tokens, and the labels tell us what to change in the prompt.

## 14. Connection to subsequent learning

The hands-on exercises and the mentored session put these ideas to work on real answers and a real gold set. Later weeks return to the pass mark when a team agrees a golden set with a domain expert before building, and extend the checking to structured outputs and validation.

