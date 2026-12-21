# Worker pack: segment 6

Read only this pack and the files listed under 'Read from disk'. You are not given the other segments' plans, the full briefs or the master sheet.

## Read from disk

- shared writing guide: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\references\writing.md`
- program writing additions: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\writing.md`
- program QC guidelines: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\qc-guidelines.md`
- program document: `FDE/program-documents/production-guidelines.md`
- program document: `FDE/program-documents/stakeholder-feedback.md`
- program context (read the sections on audience and examples): `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\program-context.md`

## Learning outcomes this segment serves

4. Learn how to evaluate LLM outputs against a gold set using fact-level precision and recall, and how to identify hallucinations before outputs are shared.

## Topic block

(the plan names no 'Topic N'; fix section 3 of the plan)

## Source passages named by the plan

none cited with file and anchor

## The segment plan

# Segment 6 plan: Why a Fluent Answer Can Still Be Wrong

Profile: `fde`. Unit: `FDE/week1`. Segment 6 of 7. Written to the shared plan index `plan/segment-plan.md`; this file is the only plan the segment's worker receives. Draft narration for each scene is in `week1-consolidated-narration-review.md`.

## 1. Learner-facing title

Why a Fluent Answer Can Still Be Wrong

## 2. Learning objectives

- Define hallucination, gold set and atomic fact, and name the two kinds of hallucination in the literature (outcome 4; scope addition, proposal P1: why plausible is not correct).
- Explain why a fluent, confident answer is no evidence of accuracy, using two documented cases (outcome 4: identify hallucinations before outputs are shared).
- Sort the statements of an answer as correct, wrong or made up, and treat a verified fact the answer never mentions as not found (outcome 4).
- Describe what makes a gold set useful and where it falls short (outcome 4: gold sets).
- Explain what splitting an answer into atomic facts means and why the split is a judgment (outcome 4: fact-level).
- State how evaluating output relates to software testing: separate questions that complement each other (outcome 4; program position).

## 3. Conceptual scope

- Topic and subtopics taught: Scope additions (proposal P1, Area D concepts): why plausible is not correct; gold sets: purpose and limits; fact-level evaluation (splitting into atomic facts); the four categories; evaluation next to software testing
- Out of scope for this video: Precision and recall arithmetic, pass marks, review before sharing, token cost across runs and improving a prompt from findings (next video); Evaluation-first design with a golden set agreed with a domain expert (a later week); Automated model-graded evaluation pipelines and the Foundry evaluation tooling
- Deferred work this video must not touch: Evaluating LLM outputs: gold sets, scoring outputs, precision and recall, pass marks, hallucination checks and token tracking (the exercises); measuring the model's answers against a gold set in the mentored session. The video teaches the concepts and never the steps.
- Platform content: none: provider-neutral
- Assumed from earlier: GCS, success criteria and the habit of asking the model to say not found; the idea of software testing.

## 4. Opening business scenario

Illustrative, from the sheet's case only. A model returns a tidy summary of the insurer's claims process, and nothing in it says which parts are true. The summary is hypothetical; the sheet gives no description of the insurer's process.

## 5. Storyline

A model returns a confident summary of a claims process and nothing marks the true parts. The terms hallucination, gold set and atomic fact give the vocabulary. A model writes likely words, so likelihood says nothing about truth for this client. Two documented cases show the cost of output that went unchecked, and the video separates what the sources confirm from the conclusion it draws. Statements are sorted as correct, wrong or made up, and a verified fact the answer never mentions is not found. A gold set of verified facts makes the sorting possible and has limits. A short scene on splitting an answer into facts, and one placing evaluation beside software testing, close the video.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | situation and question | `cover` | 1. The title and a tidy paragraph describing a claims process, with no marks on it.; 2. The question: which parts are true? | this plan ("Suppose the model has returned") | illustrative (hypothetical summary) |
| 2 | agenda | segment agenda | `agenda` | 1. In this segment we will: define hallucination, gold set and atomic fact; look at two documented cases of unchecked output; sort statements as correct, wrong, made up or not found; place evaluation beside software testing. | this plan ("Checking starts with the right") | none (plan) |
| 3 | teaching | terms defined: hallucination, gold set, atomic fact | `three_column` | 1. Hallucination: a fluent statement that is wrong or unsupported.; 2. Gold set: verified facts about the client, kept as the standard answers are measured against.; 3. Atomic fact: one small claim that can be checked on its own. | S23 ("A hallucination is a statement") | documented (foundational, 2023) |
| 4 | mechanism | why plausible is not correct | `two_card` | 1. A model writes the likeliest next words, which measures fit with what usually comes next.; 2. Truth for this insurer is a separate matter, and only the files and the client can settle it.; 3. Takeaway: a fluent answer is a guess until someone checks it against something known. | this plan ("A model writes the likeliest") | lesson (mechanism stated in plain words) |
| 5 | mechanism | documented cases of unchecked output | `two_card` | 1. February 2026, United States Court of Appeals, Tenth Circuit: a filing cited seven cases that do not exist; a one thousand dollar sanction.; 2. October 2025, The Guardian: a consultancy report for an Australian federal department carried fabricated references and a made-up court quotation.; 3. What we conclude: a statement we cannot trace to something verified cannot be relied on. | S29, S30 ("Two documented cases show what") | documented (S29 in window; S30 before the window, as an illustration) |
| 6 | mechanism | terms defined: correct, wrong, made up, not found | `grid_2x2` | 1. Correct: the statement matches a verified fact.; 2. Wrong: the statement contradicts a verified fact.; 3. Made up: the statement asserts something that neither the verified facts nor the files support.; 4. Not found: a verified fact the answer never mentions. | S23 ("For the insurer's answers we") | lesson (the four labels); documented (the two kinds of hallucination) |
| 7 | mechanism | gold sets: purpose, sourcing, size, limits | `numbered_list` | 1. Facts come from the client's own files, checked by someone who can judge them.; 2. Each fact is small enough to check alone; no universal number says how many are enough.; 3. Limits: reviewers disagree, facts go stale, a set reflects what its builders thought to ask, tuning to one set overfits.; 4. Some facts are kept aside and never tuned against. | this plan ("A gold set earns its") | lesson (program practice; no verified outside source retrieved for sizing) |
| 8 | mechanism | fact-level scoring: splitting an answer into atomic facts | `artifact` | 1. For illustration: the complaint arrived on the third and was acknowledged on the fifth holds two facts.; 2. FActScore, 2023: the share of atomic facts a reliable knowledge source supports; one ChatGPT-based system reached fifty-eight percent on biographies.; 3. Note: the figure describes biographies and the models of that time, not claims summaries. | S24 ("To score an answer we") | documented (foundational, 2023); illustrative (the sentence) |
| 9 | mechanism | evaluation and software testing complement each other | `two_card` | 1. Software testing: checks that code does what its specification says; the expected result is fixed in advance.; 2. Evaluating output: asks whether answers are good enough when output varies and no single answer is right.; 3. Note: Microsoft Well-Architected guidance treats them as separate processes with distinct datasets, coupled in practice. | S26 ("We have used the word") | documented (2025; stable guidance) |
| 10 | summary | recap | `summary` | 1. A fluent answer is a guess until it is checked.; 2. Statements are correct, wrong or made up; a verified fact never mentioned is not found.; 3. A gold set of verified facts is the standard, and it has limits.; 4. Evaluation and software testing complement each other. | this plan ("A fluent answer is a") | none (recap) |

## 7. Narration progression

The cover leaves the engineer with a confident summary and no way to judge it. The terms scene supplies the three words needed. The mechanism scene says why tone is no evidence. The two cases give the cost, and the four categories give a way to sort. The gold set scene says what to sort against and where that standard falls short. The splitting scene shows the unit of scoring, and the final content scene places this work beside the software testing the learner already does.

## 8. Proposed visuals

- Scene 1 (`cover`): Cover with the segment title and an unmarked paragraph of confident text.
- Scene 2 (`agenda`): Four agenda items, each naming its object.
- Scene 3 (`three_column`): Three peer terms revealed one at a time.
- Scene 4 (`two_card`): Two cards, likelihood and truth, with a takeaway tile.
- Scene 5 (`two_card`): Two cards for the two cases with dates and sources; a third line separates what is confirmed from what we conclude.
- Scene 6 (`grid_2x2`): Four peer cells; the first three are labelled statements, the fourth labelled facts; revealed in order.
- Scene 7 (`numbered_list`): Four numbered points; the third carries a caution marker.
- Scene 8 (`artifact`): One sentence cut into two fact tags, and a caption with the paper, its year and its population.
- Scene 9 (`two_card`): Two cards joined by a link; a caption names the guidance and its date.
- Scene 10 (`summary`): Four summary sentences revealed in order.

## 9. Animation reveal sequence

Scene 1 (`cover`), 2 phases:
  - Phase 1: The title and a tidy paragraph describing a claims process, with no marks on it. Lands on the narration words: "Suppose the model has returned".
  - Phase 2: The question: which parts are true?. Lands on the narration words: "So this video asks how we find out".
Scene 2 (`agenda`), 1 phases:
  - Phase 1: In this segment we will: define hallucination, gold set and atomic fact; look at two documented cases of unchecked output; sort statements as correct, wrong, made up or not found; place evaluation beside software testing. Lands on the narration words: "Checking starts with the right vocabulary".
Scene 3 (`three_column`), 3 phases:
  - Phase 1: Hallucination: a fluent statement that is wrong or unsupported. Lands on the narration words: "A hallucination is a statement".
  - Phase 2: Gold set: verified facts about the client, kept as the standard answers are measured against. Lands on the narration words: "A gold set is a collection".
  - Phase 3: Atomic fact: one small claim that can be checked on its own. Lands on the narration words: "And an atomic fact is one small claim".
Scene 4 (`two_card`), 3 phases:
  - Phase 1: A model writes the likeliest next words, which measures fit with what usually comes next. Lands on the narration words: "A model writes the likeliest next words".
  - Phase 2: Truth for this insurer is a separate matter, and only the files and the client can settle it. Lands on the narration words: "Truth for this insurer".
  - Phase 3: Takeaway: a fluent answer is a guess until someone checks it against something known. Lands on the narration words: "In practice a fluent answer".
Scene 5 (`two_card`), 3 phases:
  - Phase 1: February 2026, United States Court of Appeals, Tenth Circuit: a filing cited seven cases that do not exist; a one thousand dollar sanction. Lands on the narration words: "In February twenty twenty-six".
  - Phase 2: October 2025, The Guardian: a consultancy report for an Australian federal department carried fabricated references and a made-up court quotation. Lands on the narration words: "In October twenty twenty-five".
  - Phase 3: What we conclude: a statement we cannot trace to something verified cannot be relied on. Lands on the narration words: "Those are the confirmed facts".
Scene 6 (`grid_2x2`), 4 phases:
  - Phase 1: Correct: the statement matches a verified fact. Lands on the narration words: "For the insurer's answers".
  - Phase 2: Wrong: the statement contradicts a verified fact. Lands on the narration words: "It is wrong when it contradicts".
  - Phase 3: Made up: the statement asserts something that neither the verified facts nor the files support. Lands on the narration words: "It is made up when".
  - Phase 4: Not found: a verified fact the answer never mentions. Lands on the narration words: "And a verified fact is not found".
Scene 7 (`numbered_list`), 4 phases:
  - Phase 1: Facts come from the client's own files, checked by someone who can judge them. Lands on the narration words: "A gold set earns its value".
  - Phase 2: Each fact is small enough to check alone; no universal number says how many are enough. Lands on the narration words: "No universal number".
  - Phase 3: Limits: reviewers disagree, facts go stale, a set reflects what its builders thought to ask, tuning to one set overfits. Lands on the narration words: "Gold sets also have limits".
  - Phase 4: Some facts are kept aside and never tuned against. Lands on the narration words: "So we keep some facts aside".
Scene 8 (`artifact`), 3 phases:
  - Phase 1: For illustration: the complaint arrived on the third and was acknowledged on the fifth holds two facts. Lands on the narration words: "To score an answer we first split it".
  - Phase 2: FActScore, 2023: the share of atomic facts a reliable knowledge source supports; one ChatGPT-based system reached fifty-eight percent on biographies. Lands on the narration words: "A twenty twenty-three paper introduced".
  - Phase 3: Note: the figure describes biographies and the models of that time, not claims summaries. Lands on the narration words: "That figure describes biographies".
Scene 9 (`two_card`), 3 phases:
  - Phase 1: Software testing: checks that code does what its specification says; the expected result is fixed in advance. Lands on the narration words: "Software testing checks".
  - Phase 2: Evaluating output: asks whether answers are good enough when output varies and no single answer is right. Lands on the narration words: "Evaluating a model's output".
  - Phase 3: Note: Microsoft Well-Architected guidance treats them as separate processes with distinct datasets, coupled in practice. Lands on the narration words: "Microsoft's Well-Architected guidance".
Scene 10 (`summary`), 4 phases:
  - Phase 1: A fluent answer is a guess until it is checked. Lands on the narration words: "A fluent answer is a guess".
  - Phase 2: Statements are correct, wrong or made up; a verified fact never mentioned is not found. Lands on the narration words: "We sort statements as correct".
  - Phase 3: A gold set of verified facts is the standard, and it has limits. Lands on the narration words: "A gold set of verified facts".
  - Phase 4: Evaluation and software testing complement each other. Lands on the narration words: "Evaluation and software testing".

## 10. Worked examples

Splitting an answer into atomic facts (illustrative): the sentence the complaint arrived on the third and was acknowledged on the fifth holds two atomic facts, each of which can be right or wrong separately. No figure about the insurer is stated. Documented figures: FActScore paper, 2023, one ChatGPT-based system reached 58 percent of atomic facts supported on biographies; Amarsingh v. Frontier Airlines, Tenth Circuit, 9 February 2026, seven nonexistent cases cited, two real cases mischaracterised, a sanction of 1,000 dollars to the airline.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S23 | A Survey on Hallucination in Large Language Models (Huang et al.), ACM Transactions on Information Systems (arXiv 2311.05232); Harbin Institute of Technology and Huawei | https://arxiv.org/abs/2311.05232 | 9 November 2023 | 19 November 2024 (v2) | 3, 6 | documented |
| S24 | FActScore: Fine-grained Atomic Evaluation of Factual Precision in Long Form Text Generation, EMNLP 2023 (arXiv 2305.14251) | https://arxiv.org/abs/2305.14251 | May 2023 | 2023 | 8 | documented |
| S26 | Test and evaluate AI workloads on Azure (Well-Architected Framework), Microsoft Learn | https://learn.microsoft.com/en-us/azure/well-architected/ai/test | 27 August 2025 | 30 October 2025 (metadata) | 9 | documented |
| S29 | Amarsingh v. Frontier Airlines, No. 24-1391 (10th Cir.), United States Court of Appeals for the Tenth Circuit (govinfo) | https://www.govinfo.gov/content/pkg/USCOURTS-ca10-24-01391/pdf/USCOURTS-ca10-24-01391-0.pdf | 9 February 2026 | 9 February 2026 | 5 | documented |
| S30 | Deloitte to pay money back to Albanese government after using AI in 440,000 dollar report, The Guardian | https://www.theguardian.com/australia-news/2025/oct/06/deloitte-to-pay-money-back-to-albanese-government-after-using-ai-in-440000-report | 6 October 2025 | not recorded | 5 | documented |

MONITOR flags: S30 is from October 2025, before the twelve-month evidence window, and is used as an illustration of the cost of unchecked output; the narration states what the reporting confirms and gives no refund figure. S24 is a 2023 foundational paper; the 58 percent figure describes biographies and the models of 2023 and is stated with that population. S26 is dated 2025 and is stable guidance; it is re-checked on the recording date. The Guardian page for the 2026 Deloitte Western Australia story was not retrievable and is not used.
Pronunciations: Amarsingh is read as spoken from the court opinion; confirm the pronunciation. Frontier Airlines is read as spoken. Tenth Circuit is read in full. Deloitte is read as spoken. FActScore is read fact score. Harbin Institute of Technology is read in full.

## 12. Estimated duration

Estimated runtime: 8.2 minutes at 150 words per minute (1234 words of narration over 10 scenes). Seven content scenes, each carrying one idea. The video stays under the advised length and nothing is padded.

## 13. Key principles

A fluent answer is a guess until it is checked, because a model writes likely words and likelihood does not measure truth for this client. A statement we cannot trace to something verified cannot be relied on. Statements are sorted as correct, wrong or made up, and a verified fact the answer never mentions is not found. A gold set of verified facts is the standard for sorting and has limits. Evaluating output and software testing answer different questions and complement each other.

## 14. Connection to subsequent learning

The next video turns the sorting into numbers, precision and recall for facts, then covers pass marks, review before sharing, the cost of repeated evaluation runs and improving a prompt from what the scoring shows. The exercises and the mentored session use the gold set to score real answers.

