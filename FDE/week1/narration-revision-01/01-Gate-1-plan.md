# 01. Revised Gate 1 academic plan: Week 1, Prompting, Discovery and Evaluations

**Status: PROPOSED. Not approved. Gate 1 is pending with the academic owners and no gate entry has been written.**
Prepared 22 December 2026, after the stakeholder QC meeting of the same day. Revision 01 of the narration reset.
Companion files: `02-Gate-1.5-narration.md` (the complete word-for-word scripts) and `03-Review-notes.md` (openings, sources, decisions, reviewer checklist).

This plan replaces the academic design recorded in `recommended-video-structure.md` and `educational-storyline.md` for review purposes only. Those files are unchanged on disk. Nothing in the existing `animated-video/plan/` folder, no segment YAML, no built page and no approval record has been modified by this revision.

## 1. What the reset changes

All seven existing videos are treated as academically unapproved. The seven topics, the four learning outcomes and the research base are kept. What changes is the order in which a learner meets things, and where the client case is allowed to appear.

| Principle applied | Previous design | Revised design |
|---|---|---|
| Concept before case | Presenter intro and the main opening both opened on the insurer | Presenter names and explains the concept in ordinary English. No client, scenario, sample output or number in the intro |
| Opening stands alone | Main opening referred back to the intro ("Of those three questions") | Main opening is an explicit spoken agenda naming the subject and what the learner will be able to explain, do or decide |
| One announcement | Cover announced, then the agenda scene explained the writing order | The agenda is spoken once, on the opening scene. The second scene teaches |
| Vocabulary before work | Terms sometimes arrived with the example already running | Every term is defined before it does any work in an explanation |
| Example after orientation | Worked example introduced early, as the hook | Worked example introduced once the learner knows what to look for in it |
| One recap | "Key principles" outro, with a module summary in places | One closing recap titled exactly **Key Takeaways**. No second summary |
| Lesson stands alone | Lessons leaned on each other for meaning | Each lesson is intelligible in isolation, without slides or captions |

## 2. The seven lessons

Mark every row as proposed. Durations are estimates from word counts, never measured runtimes. Two estimates are given: the profile's convention of one hundred fifty words a minute, and one hundred thirty-four words a minute, which is the pace the Draft 1.1 pages actually voiced at. The second is the number to plan against.

| # | Title | Learning goal (the learner can…) | Concept sequence, in order of first mention | First point an example is justified | Learner decision at the end | Main, words | Main, est. min (150 / 134 wpm) | Assembled with intro and outro | Outcomes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Tokens, Windows and Long Documents | Budget a request in tokens and say which pages of a client document belong in a prompt | token → context window → maximum output → planned budget → actual usage → position effect → length effect → four conditions → four failures | Scene 4, the token budget, after all three terms are defined | Send the whole document, or select the pages that bear on the question | 1,164 | 7.8 / 8.7 | about 10.0 min | 1 |
| 2 | Reasoning, Repeatability and Cost | Say what a reasoning setting buys on a given task and when one prompt is enough | reasoning tokens → direct, reasoning and configurable modes → variation between runs → consistency separated from accuracy → input and output charges → reserve separated from charge → the agent loop | Scene 5, the repeated-run agreement, after variation is explained | Choose a mode and a setting, and judge whether one model call is the right shape of solution | 1,135 | 7.6 / 8.5 | about 9.7 min | 1 |
| 3 | Finding the Real Problem Behind a Vague Request | Turn a one-line client request into a question set and a list of what to request next | client discovery → stakeholder → executive sponsor → request against agreed outcome → the brief → gaps as questions → four question types | Scene 4, the insurer's brief, after the three terms and the request-outcome distinction | What to ask first, and what to record as unknown rather than answer | 1,118 | 7.5 / 8.3 | about 9.6 min | 3 |
| 4 | From Symptoms to a Testable Hypothesis | Write a hypothesis with its supporting and challenging evidence, and ask for a baseline | symptom → possible cause → hypothesis → baseline → supporting and challenging evidence → confidence → open questions | Scene 4, the second-approval hypothesis, after symptom, cause and hypothesis are defined | What may responsibly go into a prompt, and what may not | 1,155 | 7.7 / 8.6 | about 9.8 min | 3 |
| 5 | Goal-Oriented Prompting for Agents | Write a goal-oriented prompt from discovery findings and judge the answer against it | agent → goal-oriented prompting → Goal, Context, Success → fixed task against open-ended work → underspecification → context and the out → success against acceptance criteria | Scene 4, the vague prompt, after GCS is named and explained | Whether a fixed instruction or a goal-oriented prompt fits the task, and what still needs a live run | 1,160 | 7.7 / 8.7 | about 9.9 min | 2, 3 |
| 6 | Why a Fluent Answer Can Still Be Wrong | Take an answer apart, label every statement and every required fact, and say who signs it off | factual support → hallucination → verified reference set → single checkable statement → likelihood against truth → splitting → the two directions → four labels | Scene 5, the three-sentence summary, after all four terms are defined | Whether an answer can be shared, and what has to change first | 1,182 | 7.9 / 8.8 | about 10.0 min | 4 |
| 7 | Scoring Answers Against Verified Facts | Calculate precision and recall, compare two runs and agree a pass mark tied to a use | precision → recall → each denominator → pass mark → one claim through both checks → the counts → a second run → risk → review → the two costs | Scene 4, one named claim, after both denominators are explained in words | Whether the answer is good enough for this use, and what the labels say to change | 1,214 | 8.1 / 9.1 | about 10.2 min | 4 |

**Totals.** Main content 8,128 words: about 54.2 minutes at one hundred fifty words a minute, and about 60.7 minutes at one hundred thirty-four. That meets the reset's target of about an hour of main content. Adding a presenter intro and a Key Takeaways recap to each lesson brings the assembled module to about 60.6 minutes at the faster pace and about 69.2 at the slower one.

**Lessons to flag, as the reset asks.** At the profile's documented pace of one hundred fifty words a minute, every lesson assembles under ten minutes, the longest being Video 7 at about 9.1. At the pace the Draft 1.1 pages actually voiced at, one hundred thirty-four words a minute, three lessons reach or pass ten minutes:

| Lesson | Assembled at 134 wpm | Trim options, if the reviewer wants it under ten |
|---|---|---|
| 1. Tokens, Windows and Long Documents | about 10.0 | Shorten scene 9, the send-everything decision, to its first and last thirds |
| 6. Why a Fluent Answer Can Still Be Wrong | about 10.0 | Shorten scene 4 to the court case alone, dropping the South African policy withdrawal |
| 7. Scoring Answers Against Verified Facts | about 10.2 | Shorten scene 9, the review step, which Video 6 scene 9 already establishes; or drop the second currency from scene 10 and keep only the warning that human time is not on the token bill |

None approaches the twelve-minute hard stop. These are estimates from word counts and not measured runtimes; the real figure is known only once a voiced build exists. Treat the word counts in `02-Gate-1.5-narration.md` as a ceiling: any addition during review pushes four lessons over ten.

## 3. Outcome coverage

| Outcome | Taught in | Where the outcome is met |
|---|---|---|
| 1. Explain how LLMs behave (context windows, reasoning against non-reasoning against hybrid, non-determinism, token cost) and identify where goal-oriented prompting is enough | Videos 1 and 2 | Windows and token cost in Video 1 scenes 3, 4 and 9. The three modes, variation between runs and the cost arithmetic in Video 2 scenes 3 to 7. Whether one prompt is enough, and the first account of an agent, in Video 2 scenes 8 and 9 |
| 2. Understand goal-oriented prompts with the GCS pattern, and run them on a Foundry model | Video 5 | GCS named and explained in scene 2, built across scenes 5 to 7, placed in a Foundry model call in scene 9. Scene 9 also states which activity needs a live run, so the video never implies the lab has been done |
| 3. Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt | Videos 3, 4 and 5 | Question types and the interview in Video 3 scenes 7 and 8. Symptoms, causes, hypothesis and baseline in Video 4 scenes 3 to 6. Discovery answers supplying each GCS heading in Video 5 scene 6 |
| 4. Evaluate LLM outputs against a gold set using fact-level precision and recall, and identify hallucinations before outputs are shared | Videos 6 and 7 | Vocabulary and the two-direction check in Video 6 scenes 2 and 6. The person who signs off in Video 6 scene 9. Precision, recall, the pass mark and review in Video 7 |

Outcome 1 names hybrid models. The revised Video 2 teaches direct, reasoning and configurable modes, and treats "hybrid reasoning model" as one vendor's label for the configurable case rather than as a third kind of model. That is a wording change against the sheet and is listed as a decision below.

## 4. Boundaries between concepts, walkthroughs and the mentored session

| Band | What it holds | Where it appears |
|---|---|---|
| Concept | Definitions, mechanisms, limits, the business decision each concept supports | All seven lessons |
| Illustrative walkthrough | Numbers and dialogue invented for teaching and labelled as such: the token budget, the cost arithmetic, the rehearsed interview, the second-approval hypothesis, the rewritten prompt, the three-sentence summary, the two scored runs | One per lesson, after the concepts it illustrates |
| Mentored learning session | The live discovery interview with the mentor playing the chief operating officer, the real GCS prompt against a Foundry deployment, the real gold set, the Discovery Brief, and the extended agent-loop exercise | Not narrated, not described, not referred to |
| Hands-on | Foundry projects and deployments, SDK calls, scoring code, token tracking | Not narrated, not described, not referred to |

The agent material in Videos 2 and 5 is a short conceptual bridge only: what an agent is, why it needs a goal, permitted information and a way to judge completion. Orchestration, tool design, multi-agent patterns and the loop exercise stay with the mentored session.

## 5. Proposed changes a reviewer must agree

| # | Change | Reason | Effect if refused |
|---|---|---|---|
| C1 | Video 5 is retitled **Goal-Oriented Prompting for Agents**, from "Writing a Prompt That Says What Success Is" | The reset names goal-oriented prompting explicitly and places the agent framing in this lesson. The outcome wording uses the same phrase | Keep the old title; the narration still names goal-oriented prompting in scene 2 |
| C2 | The outro title changes from "Key principles" to **Key Takeaways** | Named exactly in the reset direction | The outro template and `references/intro-outro.md` keep "Key principles" and the scripts would be retitled back |
| C3 | No client, scenario, sample output or number appears in any presenter intro | Vishnu stopped Video 1 on this at twenty-seven minutes thirty-five seconds | Reverts to case-first intros, which `references/intro-outro.md` currently asks for |
| C4 | The spoken agenda moves to the opening scene, and the second scene teaches instead of explaining the writing order | "The terms come first since the arithmetic needs them" gives the learner no objective | The agenda scene narration returns to explaining sequence |
| C5 | Video 1 drops the survey of published context windows and output caps across models | The reset asks to avoid model range surveys unless essential and verified, and the figures move with every release | Restore the range, with a re-read on the recording date |
| C6 | Video 2 adds a short first account of an agent at the point where a single call may be insufficient | Reset direction for Video 2, and alignment with the mentored session | Video 2 ends on the one-prompt question, and Video 5 carries the whole agent account |
| C7 | Video 4 adds a scene showing that a written approval rule cannot by itself prove a delay | Reset direction for Video 4. It is the clearest demonstration of evidence against assumption | The hypothesis scene carries the point in one sentence |
| C8 | Video 6 adds a named person who checks the source evidence before the summary reaches the executive | Reset direction, and consistency with Video 7 | Video 6 ends on testing and evaluation, and the review step appears only in Video 7 |
| C9 | Video 7 separates the cost of model calls from the cost of human review, and states that the ten test questions are unrelated to the ten verified facts | Reset direction. The shared number invited a false connection | The costing scene keeps one currency and the shared number stays ambiguous |
| C10 | "Hybrid reasoning model" is taught as a vendor label for a configurable model rather than as a third kind | The sheet's outcome 1 names hybrid models. Microsoft documents a reasoning effort setting without the term | Teach three model kinds and attribute the term where it is used |

## 6. Decisions needed from people

| # | Decision | Owner | Blocking |
|---|---|---|---|
| D1 | Approve or amend the revised academic design in this file, including C1 to C10 | Academic owners (Nishchay, Vishnu) | Yes, Gate 1 |
| D2 | Approve the complete narration in `02-Gate-1.5-narration.md`, or return it with edits | Academic owners, at Gate 1.5 | Yes, all downstream work |
| D3 | Six sources now fall outside the twelve-month evidence window. Keep each as a dated foundational source, replace it, or record an exception. See `03-Review-notes.md`, section 4 | Academic owners | Yes, for the lessons that use them |
| D4 | Main content meets the hour. Three lessons reach or pass ten minutes assembled at the slower of the two paces. Accept and flag, or take the named trim options in section 2 | Academic owners | No, but it should be settled before recording |
| D5 | Whether Video 5 may use the retitled form, which changes the file naming already in the repository | Academic owners and production owner | No |
| D6 | W1-11, W1-12, W1-17, W1-18, W1-19, W1-20 and W1-23 remain open and are unchanged by this revision | As recorded in `animated-video/plan/open-decisions.md` | Partly |

## 7. What this revision did not touch

The master sheet, `module-inputs.md`, `academic-scope.md`, `curriculum-traceability.md`, the three research briefs, `reconciliation.md`, `source-register.md`, `coverage-matrix.md`, the seven individual plans, the worker packs, every `segment{N}.yaml`, every `scenes.js`, every built HTML page, the QC tracker and the draft review package are all unchanged. No gate entry exists and none was written. No profile, template, script or player file was edited.
