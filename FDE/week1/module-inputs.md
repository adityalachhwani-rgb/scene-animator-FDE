# Module inputs: Week 1, Prompting, Discovery and Evaluations

Profile: fde. Written by intake.py from `FDE_Program_Structure.xlsx`, tab 'Program Structure', row 4; edit by hand if the sheet is wrong, and the plan follows this file, never the sheet.

## Course

1

## Course name

Goal-oriented Prompting for Agents

## Week

1

## Week name

Prompting, Discovery and Evaluations

## Learning outcomes

1. Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting (Stage 1) is enough.
2. Understand goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success, and run them on a Foundry model.
3. Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt (discovery as meta-prompting).
4. Learn how to evaluate LLM outputs against a gold set using fact-level precision and recall, and how to identify hallucinations before outputs are shared.

## Conceptual topics

1. How LLMs behave in real work
- long context: cost and lost details
- documents in the prompt: when it works, when it breaks
- reasoning vs non-reasoning vs hybrid models
- non-determinism
- token cost of a task

2. Client discovery
- vague client briefs
- the executive sponsor interview
- discovery question types: open, probing, quantifying, confirming
- symptoms vs root causes
- Goal-oriented prompting (GCS)
- the GCS pattern: goal, context, success
- from discovery answers to a GCS prompt
- plain prompt vs GCS prompt

## Tools

Microsoft Azure: Microsoft Foundry (model deployments), Azure ML
Development: Python, VS Code, Claude Code

## Hands-on exercises

1. Foundry models 
- Foundry SDK: projects, model deployments, model calls
- client documents in the prompt
- plain vs GCS prompt on the same model

2. Evaluating LLM outputs
- gold sets: purpose and design
- scoring outputs: correct, wrong, made up, not found
- precision and recall
- pass marks: acceptable vs unacceptable
- hallucination checks
- token tracking per run

## Mentored Learning Session (MLS) Case Studies

Business case overview:
A mid-size general insurer's COO says claims are "too slow". Customer complaints are rising, the regulator has started asking questions, and the board wants an AI solution within the quarter. The brief has no numbers, no process detail and no named owner. On their first day, the FDE has to find out what's really causing the delay before anything is built.

What exact hands-on we will do:

Run a discovery interview with the COO (played by the mentor) on the current claims process and the reasons for delay, to separate symptoms from the likely root cause.
Turn the findings into a GCS (Goal-Context-Success) prompt, and send it to a Foundry model with the insurer's annual report, claims process notes and complaint summaries included in the prompt.
Measure the model's answers against a gold set of verified facts, covering a sample of the documents, using precision and recall.

Deliverable: A Discovery Brief: an evidence-backed problem hypothesis, a verified client research doc (key facts about the client that the FDE needs for the engagement), and a list of open questions for the next phase of discovery, all of which the FDE can take into the next client meeting.

## Week 1 academic scope

Added by hand on 18 December 2026; not from the master sheet. Planning groups the conceptual content into four connected areas (A, LLM behaviour in real applications; B, client discovery and problem identification; C, goal-oriented prompting with GCS; D, conceptual foundations of evaluating LLM outputs). The areas are content groupings, not a number of videos. Area D is taught conceptually even though the sheet lists its content only under Hands-on; the sheet is unchanged and the proposals are in `academic-scope.md`. Read `academic-scope.md` and `curriculum-traceability.md` with this file. Do not regenerate this file from the sheet with `--force` without re-adding this section.
