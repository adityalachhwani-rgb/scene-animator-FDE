# 02. Curriculum traceability

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

Rebuilt independently from the master sheet extract (`module-inputs.md`). The seven earlier plans were not assumed correct. A row marked (P#) is a proposed amendment: it is shown so nothing is lost, and it is never counted as a mapping.

## 1. Learning outcomes

| LO | Exact sheet wording | Videos | Research |
|---|---|---|---|
| 1 | Explain how LLMs behave (context windows, reasoning vs non-reasoning vs hybrid models, non-determinism, token cost) and identify the business problems where goal-oriented prompting (Stage 1) is enough. | 1, 2 | A-series |
| 2 | Understand goal-oriented prompts with the GCS (Goal-Context-Success) pattern, with clear goals, constraints, sources and a definition of success, and run them on a Foundry model. | 5 | C-series |
| 3 | Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt (discovery as meta-prompting). | 3, 4, 5 | B and C |
| 4 | Learn how to evaluate LLM outputs against a gold set using fact-level precision and recall, and how to identify hallucinations before outputs are shared. | 6, 7 | D-series |

## 2. Topics, subtopics and hands-on items

| Exact master sheet wording | LO | Topic ID | Subtopic | Required depth | Video | Scenes | Evidence (claim ids) | Conceptual coverage | Hands-on coverage | MLS coverage | Prerequisites | Current gap | Proposed resolution | Decision required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| long context: cost and lost details | 1 | T1 | long context: cost and lost details | explain with evidence and its limits | 1 | V1 s3-s6 | V1-C1, V1-C1b, V1-C2, V1-C3, V1-C4, V1-C5 | Yes | Foundry run (hands-on 1) | documents in the prompt | token | none | Mapped exactly | none |
| documents in the prompt: when it works, when it breaks | 1 | T1 | documents in the prompt: when it works, when it breaks | explain with conditions and failure modes | 1 | V1 s7-s9 | V1-C6, V1-C7 | Yes | client documents in the prompt (hands-on 1) | insurer documents | window, tokens | none | Mapped exactly | none |
| reasoning vs non-reasoning vs hybrid models | 1 | T1 | reasoning vs non-reasoning vs hybrid models | define and compare | 2 | V2 s1-s2 | V2-C1, V2-C4 | Yes | - | - | token | Hybrid is a vendor term; briefs conflict | Teach hybrid as a term used by some vendors | G1-14 |
| non-determinism | 1 | T1 | non-determinism | explain sources and limits of settings | 2 | V2 s4-s5 | V2-C2, V2-C2b, V2-C3 | Yes | - | - | token | S3 outside product window | Exception request | G1-08 |
| token cost of a task | 1 | T1 | token cost of a task | estimate | 2 (also 1, 7) | V2 s3, V1 s6, V7 s9 | V1-C2, V2-C7, V7-C4 | Yes | token tracking per run (hands-on 2) | - | token | No price is verifiable | Hypothetical rates only | none |
| (P3) how LLMs process information | 1 | T1 | none in sheet | working definition | 1 | V1 s1-s2 | none | Yes | - | - | none | Not a sheet subtopic | Amendment P3 | G1-04a |
| (P3) deciding whether goal-oriented prompting is enough | 1 | T1 | none in sheet (outcome 1 wording) | choose among call, workflow, agent | 2 | V2 s6-s9 | V2-C5, V2-C6, V2-C6b, V2-C6c, V2-C9, V2-C10 | Yes | - | insurer tasks | model call | No primary definition of agent | Amendment P3; gap G1 narrowed by 04b | G1-04a, G1-01 |
| vague client briefs | 3 | T2 | vague client briefs | recognise gaps, prepare questions | 3 | V3 s1-s3 | none (S15 and S16 used in no scene) | Yes | - | COO interview (MLS) | request vs problem | Outside evidence thin | Taught as practice | W1-14 |
| the executive sponsor interview | 3 | T2 | the executive sponsor interview | prepare and structure | 3 | V3 s4-s7 | none | Yes | - | COO interview (MLS; never narrated) | vague brief | No primary source | Taught as practice; gap G3 | W1-14 |
| discovery question types: open, probing, quantifying, confirming | 3 | T2 | discovery question types: open, probing, quantifying, confirming | use in order | 3 | V3 s5-s6 | V3-C3 | Yes | - | COO interview (MLS) | sponsor interview | Program framework with no outside source | State as the program's framework | W1-12 |
| (P7) understanding stakeholder expectations | 3 | T2 | none in sheet | recognise differing expectations | 3 | V3 s3 | none | Yes | - | - | none | Scope addition | Amendment P7 | G1-06 |
| symptoms vs root causes | 3 | T2 | symptoms vs root causes | separate and test | 4 | V4 s1-s4, s7 | V4-C1 | Yes | - | COO interview (MLS) | Five Whys (pre-work, restated) | Healthcare source from 2017 | Exception request | G1-08 |
| (P4) problem hypothesis and open questions | 3 | T2 | none in sheet (MLS deliverable names them) | write and record | 4 | V4 s5-s8 | V4-C2 | Yes | - | Discovery Brief (MLS) | symptoms vs causes | Scope addition | Amendment P4 | G1-04b |
| Goal-oriented prompting (GCS) | 2 | T2 | Goal-oriented prompting (GCS) | explain, including why it suits agentic work | 5 | V5 s1-s2 | V2-C6, V5-C5, V5-C6 | Yes | - | - | agent (restated) | Sits as a line inside Client discovery | Amendment P2 | G1-03 |
| the GCS pattern: goal, context, success | 2 | T2 | the GCS pattern: goal, context, success | write each heading | 5 | V5 s3-s6 | V5-C1, V5-C3, V5-C4 | Yes | - | GCS prompt (MLS) | goal-oriented prompting | GCS is the program's own framework | State so | none |
| from discovery answers to a GCS prompt | 3 | T2 | from discovery answers to a GCS prompt | convert findings | 5 (doorway in 4) | V5 s7, V4 s9 | none | Yes | - | GCS prompt (MLS) | hypothesis, GCS | W1-13 term | Plain words | W1-13 |
| plain prompt vs GCS prompt | 2 | T2 | plain prompt vs GCS prompt | compare | 5 | V5 s7 | none (no run is claimed) | Yes | plain vs GCS on the same model (hands-on 1) | - | GCS | No run is claimed | Compare on paper only | none |
| Foundry SDK: projects, model deployments, model calls | 2 | Hands-on 1 | Foundry SDK: projects, model deployments, model calls | vocabulary only | 5 (s9) | V5 s9 | V5-C7, V5-C8 | No (deferred) | Yes (never narrated as steps) | - | - | none | Vocabulary only; no mapping counted | W1-25 |
| gold sets: purpose and design | 4 | Hands-on 2 | gold sets: purpose and design | explain concept | 6 | V6 s5 | V6-C6 (V6-C7 is a search limitation) | Yes (P1) | Python | gold set (MLS) | claims | Listed only under hands-on | Amendment P1 | G1-02 (W1-23) |
| scoring outputs: correct, wrong, made up, not found | 4 | Hands-on 2 | scoring outputs: correct, wrong, made up, not found | explain concept | 6 | V6 s4, s6-s7 | V6-C2 | Yes (P1) | Python | - | gold set | Program convention | Amendment P1 | G1-15, G1-02 (W1-23) |
| hallucination checks | 4 | Hands-on 2 | hallucination checks | explain concept | 6 | V6 s1-s3, s8-s9 | V6-C1, V6-C1b, V6-C3 (V6-C4 and V6-C5 optional, unused) | Yes (P1) | Python | - | none | Incidents optional and unused (G1-09) | Amendment P1 | G1-02 (W1-23), G1-09 |
| precision and recall | 4 | Hands-on 2 | precision and recall | calculate by hand | 7 | V7 s1-s6 | V6-C2, V7-C1, V7-C3, V7-C4 | Yes (P1) | Python | gold set measure (MLS) | labels | Counting convention open | Amendment P1 | G1-15, G1-02 (W1-23) |
| pass marks: acceptable vs unacceptable | 4 | Hands-on 2 | pass marks: acceptable vs unacceptable | explain as a risk decision | 7 | V7 s7-s8 | V7-C7, V7-C8 | Yes (P1) | Python | - | precision, recall | No universal threshold exists | Program guidance | G1-02 (W1-23) |
| token tracking per run | 4 | Hands-on 2 | token tracking per run | explain the cost view | 7 | V7 s9 | V7-C4, V7-C5 | Yes (P1) | Python | - | token | Product status changes | Recording-date check | G1-18 (W1-19) |

## 3. Tools listed in the sheet

| Tool | Where it appears in the videos | Note |
|---|---|---|
| Microsoft Foundry (model deployments) | Video 5 scene 9, vocabulary only | Taught only where outcome two names it. |
| Azure ML | Not taught | Role in Week 1 unclear (W1-5, W1-22, proposal P6). |
| Python | Not narrated | Hands-on. |
| VS Code | Not narrated | Hands-on. |
| Claude Code | Not narrated | Hands-on. |

## 4. Mentored Learning Session requirements

| MLS requirement (sheet wording, shortened) | Videos prepare by | Videos never |
|---|---|---|
| Run a discovery interview with the COO | Videos 3 and 4: question types, sequencing, hypothesis | describe or preview the session |
| Turn findings into a GCS prompt and send it to a Foundry model with the insurer's annual report, claims process notes and complaint summaries | Video 5: GCS and the limits of prompting; Video 1: documents in the prompt | name the documents' contents or narrate the run |
| Measure answers against a gold set of verified facts using precision and recall | Videos 6 and 7 | narrate the measurement of the real run |
| Deliverable: a Discovery Brief (hypothesis, verified client research document, open questions) | Video 4 (hypothesis, open questions) | describe the brief as a task |

## 5. Resolution of the Prompt 1 mapping problems

Prompt 1 reported unmapped items for every video. None was resolved by changing topic names or relaxing validation. Each was one of three things, shown here.

| Video | Prompt 1 unmapped item | What it is | Resolution |
|---|---|---|---|
| 1 | how LLMs process information | scope addition | Amendment P3 (W1-23) |
| 1 | context windows and their implications | genuine sheet item described loosely | Now mapped to the exact subtopic: long context: cost and lost details |
| 2 | deciding whether goal-oriented prompting is enough | scope addition and outcome-one wording | Amendment P3, with P8 for the agent introduction |
| 3 | understanding stakeholder expectations | scope addition | New amendment P7 (G1-06) |
| 4 | symptoms vs root causes (with limits of the Five Whys) | genuine sheet item described loosely | Mapped exactly |
| 4 | evidence-backed problem hypothesis; missing information and open questions | scope addition | Amendment P4 |
| 4 | turning the answers into a GCS prompt (the link only) | sheet subtopic taught in Video 5; Video 4 reaches the doorway | Mapped in Video 5; Video 4 claims no mapping |
| 4 | discovery as meta-prompting in plain words | outcome-three wording and a terminology question | Outcome three plus W1-13; no topic mapping |
| 5 | constraints, sources, a definition of success | outcome-two wording | Covered by the exact subtopic: the GCS pattern: goal, context, success |
| 5 | running prompts on a Foundry model | hands-on item, deferred | Never a topic mapping; vocabulary only |
| 6 | five Area D items | scope addition | Amendment P1; the validator rightly reports no sheet topic |
| 7 | five Area D items | scope addition | Amendment P1; the validator rightly reports no sheet topic |

## 6. Curriculum gaps

1. Outcome four has no conceptual topic in the sheet (P1). Videos 6 and 7 map to the outcome and to no topic until W1-23 is decided.
2. Goal-oriented prompting reads like a topic but sits as a line inside Client discovery (P2).
3. The agent concept is implied by the course name and outcome one, and stated nowhere as a topic (P8).
4. Stakeholder expectations, hypothesis and open questions are in the scope but not the sheet (P7, P4).
5. Azure ML is listed as a tool with no matching content (P6).
