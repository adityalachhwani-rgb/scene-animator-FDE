# Worker pack: segment 5

Read only this pack and the files listed under 'Read from disk'. You are not given the other segments' plans, the full briefs or the master sheet.

## Read from disk

- shared writing guide: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\references\writing.md`
- program writing additions: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\writing.md`
- program QC guidelines: `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\qc-guidelines.md`
- program document: `FDE/program-documents/production-guidelines.md`
- program document: `FDE/program-documents/stakeholder-feedback.md`
- program context (read the sections on audience and examples): `C:\Users\Aditya Lacchwani\Downloads\scene-animator-FDE-phase3\scene-animator-FDE-phase3\module-animator\profiles\fde\program-context.md`

## Learning outcomes this segment serves

2. Understand goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success, and run them on a Foundry model.
3. Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt (discovery as meta-prompting).

## Topic block

(the plan names no 'Topic N'; fix section 3 of the plan)

## Source passages named by the plan

none cited with file and anchor

## The segment plan

# Segment 5 plan: Writing a Prompt That Says What Success Is

Profile: `fde`. Unit: `FDE/week1`. Segment 5 of 7. Written to the shared plan index `plan/segment-plan.md`; this file is the only plan the segment's worker receives. Draft narration for each scene is in `week1-consolidated-narration-review.md`.

## 1. Learner-facing title

Writing a Prompt That Says What Success Is

## 2. Learning objectives

- Define goal, context and success in the GCS pattern, and say how it organises advice that vendor guides share (outcome 2).
- Explain what a vague prompt leaves to chance and why unstated requirements make behaviour fragile (outcome 2).
- Write context, constraints and sources, including permission to say not found, and state their limits (outcome 2: constraints, sources).
- Write measurable success criteria in a prompt and distinguish them from later acceptance criteria (outcome 2).
- Judge whether an output answers the business requirement and not only whether it reads well (scope addition: is the output addressing the business requirement).
- Say where a prompt sits in a model call in Microsoft Foundry (outcome 2: run them on a Foundry model; vocabulary only).
- Turn discovery answers into a GCS prompt (outcome 3, second part).

## 3. Conceptual scope

- Topic and subtopics taught: Client discovery: Goal-oriented prompting (GCS); Client discovery: the GCS pattern: goal, context, success; Client discovery: from discovery answers to a GCS prompt; Client discovery: plain prompt vs GCS prompt; Outcome 2: constraints, sources, a definition of success; running prompts on a Foundry model (vocabulary only)
- Out of scope for this video: Context and expert know-how, packaged prompts and system prompts in code; Structured outputs, validation, retries and model choice per step; Advanced prompting techniques beyond what GCS needs; Retrieval and tools
- Deferred work this video must not touch: Foundry models: Foundry SDK, projects, model deployments and model calls; client documents in the prompt; the comparison of a plain and a structured prompt on a model (the exercises). The mentored session where the prompt is built for the insurer. The video teaches the vocabulary and the idea and never the steps.
- Platform content: Microsoft Foundry named in one scene: model call, deployment, project, playground, the earlier product name. Provider-neutral elsewhere.
- Assumed from earlier: Discovery answers as raw material for a prompt, and the token budget and window arithmetic.

## 4. Opening business scenario

Illustrative, from the sheet's case only. The chief operating officer asks why claims are so slow. The engineer holds discovery material and must turn it into a prompt. The sheet gives no files, volumes or causes, so the prompt contains placeholders for facts the client has not yet provided and states what the model may use. Any answer shown is a labelled hypothetical.

## 5. Storyline

The engineer is about to send the sponsor's own question to a model. The model will answer, and will also decide for itself what slow means, who the answer is for and what to do about gaps. GCS names the three decisions to make on purpose: the goal, the context, and what success looks like. Research on underspecified prompts shows how fragile an unstated requirement is. Constraints, sources and permission to say not found narrow what the model may invent. Success criteria steer the model while acceptance criteria let people judge it. A rewritten prompt for the insurer is read against its criteria, a hypothetical answer shows why fluency is no test, and a last scene places the prompt inside a Foundry model call.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen, phase by phase | Narration draws from (source id, first words of passage) | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | situation and question | `cover` | 1. The title and the question: Why are claims so slow?; 2. Four gaps appear around the question: what slow means, who reads the answer, how long it is, what to do when the answer is missing. | this plan ("Suppose the discovery work has") | illustrative (the sheet's case; no invented facts) |
| 2 | agenda | segment agenda | `agenda` | 1. In this segment we will: define goal, context and success; show what a vague prompt leaves to chance; write constraints, sources and permission to say not found; check an answer against the business need and see where the prompt sits in a model call. | this plan ("A prompt is a set") | none (plan) |
| 3 | teaching | terms defined: goal, context, success (GCS) | `three_column` | 1. Goal: the result we want, in a sentence a stakeholder would recognise.; 2. Context: what the model cannot know alone, who the answer is for, the verified facts, the material it may use.; 3. Success: what a good answer looks like, in terms we can check. | S19, S20, S21, S22 ("Goal, Context and Success is") | lesson (the pattern); documented (the guides) |
| 4 | mechanism | what a vague prompt leaves to chance; underspecification evidence | `artifact` | 1. The question as asked: Look at these claims files and tell me why claims are slow.; 2. Four gaps the model fills by guessing: against what, which files, for whom, what if unknown.; 3. Note: Carnegie Mellon University researchers, preprint of May 2025, revised April 2026: unstated requirements were about twice as likely to get worse across model or prompt changes. | S12, S13 ("The question exactly as the") | documented (preprints; direction of effect only) |
| 5 | mechanism | context, constraints, sources and an out | `grid_2x2` | 1. Audience: who the answer is for.; 2. Facts and material: the verified facts and the pages the model may use.; 3. Constraints: use only the supplied text, keep to a stated length.; 4. An out: answer not found when the answer is missing. | S19 ("Context is where most of") | documented (guidance); lesson (limits) |
| 6 | mechanism | success in a prompt against acceptance criteria | `two_card` | 1. In the prompt: what the model should aim for, such as every statement citing the supplied text and the unknown listed apart.; 2. Acceptance criteria: set by people later, they decide whether an answer passes and can carry numbers agreed with the client. | S22 ("Success is the part of") | documented (S22); illustrative (the insurer criterion) |
| 7 | worked example | worked example: the rewritten prompt | `two_card` | 1. Vague: Look at these claims files and tell me why claims are slow.; 2. Goal: list the stages a claim passes through as the files describe them, and where the files say delay occurs.; 3. Context: for the chief operating officer; use only the attached pages; answer not found when they do not say.; 4. Success: every statement cites its page; unsupported statements listed as unknown; one page. | this plan ("For illustration, we can rewrite") | illustrative (the prompt; no facts about the insurer) |
| 8 | mechanism | does the output meet the business requirement | `artifact` | 1. Three questions: does it answer the question we agreed, does every claim rest on the supplied text, does it separate what the files state from what the model inferred.; 2. Illustrative answer: four causes of delay in confident prose, with no timing data in the pages.; 3. Verdict: fails the success criterion, since the causes are inferred and unmarked. | this plan ("A fluent, well-formed answer can") | illustrative (hypothetical answer) |
| 9 | mechanism | platform: where the prompt sits in a Foundry model call | `artifact` | 1. A model call names a deployment, a model made available inside a Foundry project.; 2. Instructions go in a developer or system message; the question and the material go in the user message.; 3. Earlier name: Azure AI Foundry. The playground tries a prompt by hand; Python code makes the same call. | S31, S20, S7 ("In Microsoft Foundry, a prompt") | documented |
| 10 | summary | recap | `summary` | 1. GCS names three decisions: the goal, the context and the success we can check.; 2. A vague prompt leaves them to chance, and unstated requirements are fragile.; 3. Constraints, sources and not found narrow what a model may invent, and answers are still checked.; 4. Prompt criteria steer the model; acceptance criteria let people judge it. | this plan ("GCS gives us three decisions") | none (recap) |

## 7. Narration progression

The cover shows the question about to be sent and the three decisions it leaves to chance. The terms scene names those decisions. The vague-prompt scene shows the cost of leaving them open and gives the research. Context, constraints, sources and the out come next because they are the part most often under-written. Success follows with the distinction between prompt criteria and acceptance criteria. The rewrite scene assembles all three for the insurer, the output scene tests an answer against the criteria, and the platform scene places the prompt in a model call so the later exercises have vocabulary.

## 8. Proposed visuals

- Scene 1 (`cover`): Cover with the segment title and the sponsor's question surrounded by four open gaps.
- Scene 2 (`agenda`): Four agenda items, each naming its object.
- Scene 3 (`three_column`): Three peer terms revealed one at a time.
- Scene 4 (`artifact`): The vague prompt as one line of text with four numbered gaps, and a caption naming the preprint and its dates.
- Scene 5 (`grid_2x2`): Four peer cells revealed in order; the last carries a caution marker for its limit.
- Scene 6 (`two_card`): Two cards: steers the model, judges the model.
- Scene 7 (`two_card`): The vague prompt on one card; the structured prompt on the other, built part by part and labelled illustrative.
- Scene 8 (`artifact`): A hypothetical answer with three checks beside it; the failing check carries a warning marker.
- Scene 9 (`artifact`): A labelled call with three parts: deployment, instructions, user message; a caption on the earlier product name.
- Scene 10 (`summary`): Four summary sentences revealed in order.

## 9. Animation reveal sequence

Scene 1 (`cover`), 2 phases:
  - Phase 1: The title and the question: Why are claims so slow?. Lands on the narration words: "Suppose the discovery work".
  - Phase 2: Four gaps appear around the question: what slow means, who reads the answer, how long it is, what to do when the answer is missing. Lands on the narration words: "It will also decide for itself".
Scene 2 (`agenda`), 1 phases:
  - Phase 1: In this segment we will: define goal, context and success; show what a vague prompt leaves to chance; write constraints, sources and permission to say not found; check an answer against the business need and see where the prompt sits in a model call. Lands on the narration words: "A prompt is a set of decisions".
Scene 3 (`three_column`), 3 phases:
  - Phase 1: Goal: the result we want, in a sentence a stakeholder would recognise. Lands on the narration words: "The goal states the result".
  - Phase 2: Context: what the model cannot know alone, who the answer is for, the verified facts, the material it may use. Lands on the narration words: "The context gives the model".
  - Phase 3: Success: what a good answer looks like, in terms we can check. Lands on the narration words: "Success says what a good answer".
Scene 4 (`artifact`), 3 phases:
  - Phase 1: The question as asked: Look at these claims files and tell me why claims are slow. Lands on the narration words: "The question exactly as the chief operating officer".
  - Phase 2: Four gaps the model fills by guessing: against what, which files, for whom, what if unknown. Lands on the narration words: "Slow against what".
  - Phase 3: Note: Carnegie Mellon University researchers, preprint of May 2025, revised April 2026: unstated requirements were about twice as likely to get worse across model or prompt changes. Lands on the narration words: "Researchers at Carnegie Mellon University".
Scene 5 (`grid_2x2`), 4 phases:
  - Phase 1: Audience: who the answer is for. Lands on the narration words: "Context is where most of the work lives".
  - Phase 2: Facts and material: the verified facts and the pages the model may use. Lands on the narration words: "We supply the verified facts".
  - Phase 3: Constraints: use only the supplied text, keep to a stated length. Lands on the narration words: "We state constraints".
  - Phase 4: An out: answer not found when the answer is missing. Lands on the narration words: "And we give the model an out".
Scene 6 (`two_card`), 2 phases:
  - Phase 1: In the prompt: what the model should aim for, such as every statement citing the supplied text and the unknown listed apart. Lands on the narration words: "A success criterion in a prompt".
  - Phase 2: Acceptance criteria: set by people later, they decide whether an answer passes and can carry numbers agreed with the client. Lands on the narration words: "Acceptance criteria are different".
Scene 7 (`two_card`), 4 phases:
  - Phase 1: Vague: Look at these claims files and tell me why claims are slow. Lands on the narration words: "For illustration, we can rewrite".
  - Phase 2: Goal: list the stages a claim passes through as the files describe them, and where the files say delay occurs. Lands on the narration words: "The goal: list the stages".
  - Phase 3: Context: for the chief operating officer; use only the attached pages; answer not found when they do not say. Lands on the narration words: "The context: the answer is for".
  - Phase 4: Success: every statement cites its page; unsupported statements listed as unknown; one page. Lands on the narration words: "The success criteria".
Scene 8 (`artifact`), 3 phases:
  - Phase 1: Three questions: does it answer the question we agreed, does every claim rest on the supplied text, does it separate what the files state from what the model inferred. Lands on the narration words: "A fluent, well-formed answer can still miss".
  - Phase 2: Illustrative answer: four causes of delay in confident prose, with no timing data in the pages. Lands on the narration words: "Suppose, for illustration only".
  - Phase 3: Verdict: fails the success criterion, since the causes are inferred and unmarked. Lands on the narration words: "That answer is well written".
Scene 9 (`artifact`), 3 phases:
  - Phase 1: A model call names a deployment, a model made available inside a Foundry project. Lands on the narration words: "In Microsoft Foundry".
  - Phase 2: Instructions go in a developer or system message; the question and the material go in the user message. Lands on the narration words: "Standing guidance such as our goal".
  - Phase 3: Earlier name: Azure AI Foundry. The playground tries a prompt by hand; Python code makes the same call. Lands on the narration words: "Some pages and screenshots".
Scene 10 (`summary`), 4 phases:
  - Phase 1: GCS names three decisions: the goal, the context and the success we can check. Lands on the narration words: "GCS gives us three decisions".
  - Phase 2: A vague prompt leaves them to chance, and unstated requirements are fragile. Lands on the narration words: "A vague prompt leaves".
  - Phase 3: Constraints, sources and not found narrow what a model may invent, and answers are still checked. Lands on the narration words: "Constraints, sources and permission".
  - Phase 4: Prompt criteria steer the model; acceptance criteria let people judge it. Lands on the narration words: "Success criteria steer".

## 10. Worked examples

Insurer prompt (illustrative; no facts about the insurer beyond the sheet). Vague: look at these claims files and tell me why claims are slow. Structured. Goal: list the stages a claim passes through as the supplied files describe them, and identify where the files themselves say delay occurs. Context: the answer is for the chief operating officer at the start of an engagement; use only the pages attached; if the pages do not say, answer not found. Success: every statement cites the page it came from; statements the pages do not support are listed separately as unknown; the answer fits one page. Output check (hypothetical): an answer lists four causes of delay in confident prose while the attached pages contain no timing data; it fails the success criterion because the causes are inferred and unmarked.

## 11. Source references

| Id | Source (title, publisher) | URL | Published | Last updated | Used for (scene) | Documented, illustrative or lesson |
|---|---|---|---|---|---|---|
| S7 | azure-ai-projects (Python package), Python Package Index | https://pypi.org/project/azure-ai-projects/ | release history | 2.12.1 released 16 December 2026 | 9 | documented |
| S12 | What Prompts Don't Say: Understanding and Managing Underspecification in LLM Prompts, arXiv 2505.13360 (preprint; Carnegie Mellon University researchers including Christian Kästner) | https://arxiv.org/abs/2505.13360 | 19 May 2025 | 24 April 2026 (v3) | 4 | documented |
| S13 | Revisiting Prompt Sensitivity: underspecification and variance in text classification, arXiv 2602.04297 (preprint) | https://arxiv.org/abs/2602.04297 | February 2026 | not recorded | 4 | documented |
| S19 | Prompt engineering techniques, Microsoft Learn | https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering | 13 May 2026 | 13 May 2026 | 3, 5 | documented |
| S20 | Prompt engineering (OpenAI API guide), OpenAI | https://developers.openai.com/api/docs/guides/prompt-engineering | not dated | not dated | 3, 9 | documented |
| S21 | Prompt design strategies (Gemini API), Google | https://ai.google.dev/gemini-api/docs/prompting-strategies | not recorded | 13 October 2026 | 3 | documented |
| S22 | Prompt engineering overview, Anthropic (Claude Platform docs) | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | not dated | not dated | 3, 6 | documented |
| S31 | What is Microsoft Foundry, Microsoft Learn | https://learn.microsoft.com/azure/foundry/what-is-foundry | not recorded | not recorded | 9 | documented |

MONITOR flags: S12 is a preprint (revised April 2026) and the narration quotes no figure whose population the page does not state. S13 is a text-classification study and is used only for the direction of the effect. The Foundry product names and the portal change; S31 is re-checked on the recording date. S19 was last updated 13 May 2026, before the product window; the guidance used is stable but is re-checked. The GCS pattern is the program's own: the narration says the pattern is ours and attributes the advice behind it by guide.
Pronunciations: GCS is read G C S. Goal, Context and Success is read in full on first use. Carnegie Mellon University is read in full. Foundry is read as spoken. Anthropic is read as spoken.

## 12. Estimated duration

Estimated runtime: 8.1 minutes at 150 words per minute (1219 words of narration over 10 scenes). Seven content scenes: one vocabulary, one fragility, one context, one success, one rewrite, one output test and one platform scene. Each stays short. The runtime is just under the advised length and nothing is padded.

## 13. Key principles

A prompt is a set of decisions: the goal, the context and the success we can check. A vague prompt leaves those decisions to the model's best guess, and unstated requirements make behaviour fragile when the model or the prompt changes. Constraints, sources and permission to say not found narrow what a model may invent and do not remove the need to check. Success criteria steer the model and acceptance criteria let people judge it. An answer is read against the business requirement, never for fluency alone.

## 14. Connection to subsequent learning

The next video asks how to check what the model returns: why a fluent answer can be wrong, and what a set of verified facts is for. The success criteria written here become part of what those checks measure. The hands-on and mentored work that follows runs the prompt on a Foundry model.

