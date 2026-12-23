# 06. Video structure and sequencing

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

## 1. Recommendation

**Keep seven videos in the current order, with four changes to titles and content placement and no change to the count.** The order follows the case (a request arrives, the engineer learns what the model can do, finds the problem, writes the prompt, checks the answer) and the sheet's own order. An eighth video is a real alternative and is set out below so the choice is deliberate.

## 2. Existing and proposed structure

| # | Working title (Rev 02) | Proposed title | Change | Reason |
|---|---|---|---|---|
| 1 | Tokens, Windows and Long Documents | Tokens, Context Windows and Long Documents | Retitle (window, not windows); adds what a call is | Needed so the learner can follow the agent introduction later without another video |
| 2 | Reasoning, Repeatability and Cost | Reasoning, Repeatability and Cost: When One Model Call Is Enough | Retitle; hosts the agent introduction | The question 'is one call enough' needs the call, workflow and agent defined |
| 3 | Client Discovery and Stakeholder Conversations | Client Discovery: From a Vague Brief to the Right Questions | Retitle; adds stakeholder expectations (P7) | The title says what the learner can do |
| 4 | From Symptom to Testable Hypothesis | From Symptom to Testable Hypothesis | None to title; hypothesis form taught before the case | Concept before application |
| 5 | Goal, Context and Success | Goal, Context and Success: Prompting Agentic Work | Retitle; adds the agent rationale and limits of prompting | Stakeholder requirement |
| 6 | Why a Fluent Answer Can Still Be Wrong | Why a Fluent Answer Can Still Be Wrong | None; defines kinds of hallucination and gold set first | Concept before application |
| 7 | Scoring Answers Against Verified Facts | Scoring Answers Against Verified Facts | None; module close moves to the outro | No extra summary or close scene |

## 3. Assessment of each video

| Question | V1 | V2 | V3 | V4 | V5 | V6 | V7 |
|---|---|---|---|---|---|---|---|
| Is the title academically meaningful? | Yes | Yes (retitled) | Yes (retitled) | Yes | Yes (retitled) | Yes | Yes |
| Is the learning objective clear? | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Is the learner prepared? | Yes, no prior need | Yes: call restated | Yes: pre-work restated | Yes | Yes: agent restated | Yes | Yes: gold set restated |
| Concept before application? | Yes (case in scene 9) | Yes (case in scene 9) | Yes (case in scene 4, concept first) | Yes (case in scene 6) | Yes (case in scene 7) | Yes (case in scene 5) | Yes (case in scene 5) |
| Deserves a standalone video? | Yes | Yes, but dense | Yes | Yes | Yes | Yes | Yes |
| Unnecessary repetition? | Token cost previewed; extended in 2 | Cost restated by its own example | Five Whys not taught (pre-work) | Five Whys restated briefly | Agent restated once | Gold set restated in 7 | Gold set restated once |
| Important concept missing? | No | Agent introduction added | No | No | Agent rationale added | No | No |
| Depends on another video? | No | No | No | No | No | No | No |
| Meaningful FDE application? | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Teachable in the duration? | Yes | Tight: nine scenes, three new definitions | Yes | Yes | Tight: eight to nine content points | Yes | Yes |
| Can learners decide better afterwards? | Send whole or select | Which arrangement | Which evidence to ask for | What goes in the prompt | What to write and enforce | What to do with each finding | Whether it can go out |

Videos 2 and 5 are the densest. Both stay within nine scenes. If a voiced check shows overload, the plan prefers moving a scene to its neighbour over adding length.

## 4. Agent and goal-oriented prompting coverage

**Recommended placement.** Introduce the agent in **Video 2 (scenes 6 to 9)**, because the outcome-one decision, whether one goal-oriented prompt is enough, cannot be taught without a single call, a fixed workflow and an agent defined side by side. Teach the **rationale for goal-oriented prompting with agentic systems in Video 5 (scenes 2 and 8)**, because that is where the GCS pattern is taught and the rationale needs the headings. Video 5 restates the agent in one sentence so it stands alone. First-level only: no tools design, orchestration, memory or frameworks. Those are later courses (program stages 3 and 4).

| What the learner should understand | Where | Gap |
|---|---|---|
| What a language model is in this context | V1 s1 | none |
| What a single model call does | V1 s1; V2 s6 | none |
| What an agent is at an introductory level | V2 s8 | No primary definition retrieved (G1) |
| How an agent differs from a single call | V2 s6, s8 | G1 |
| How an agent differs from a predetermined workflow | V2 s7, s8 | G1 |
| Why an agent may need multiple steps | V2 s8 | none |
| The introductory role of tools, context and decisions | V2 s8; V5 s2 | G1 |
| Why defining a goal matters | V5 s2 | none |
| Why context and constraints matter | V5 s4, s5 | none |
| Why measurable success criteria matter | V5 s6 | none |
| How unclear goals lead to undesirable behaviour | V5 s2 | Evidence is about underspecified prompts, not agents |
| How goal-oriented prompting supports agentic tasks | V5 s2 | none |
| What prompting alone cannot guarantee | V5 s8 | Application-enforced permissions: no brief evidence (G2); taught as academic recommendation |
| Why permissions, controls and evaluation remain necessary | V5 s8; V6; V7 | G2 |

Goal-oriented prompting is not presented as correct for every task: Video 2 ends on choosing the simplest arrangement and Video 5 scene 8 says when it is the wrong tool.

## 5. Alternatives considered

| Option | For | Against | Recommendation |
|---|---|---|---|
| A. Seven videos, agent in V2 and rationale in V5 | Keeps the count and the case flow; each video stands alone | V2 and V5 are dense | Recommended |
| B. Eight videos, a new short video between V2 and V3 on call, workflow and agent | Lighter V2 and V5; cleaner agent teaching | About nine more minutes; agents are formally later content; the sheet names no such topic; scope grows | Hold as fallback if the Gate 1 review finds V2 overloaded |
| C. Move the agent introduction into V5 only | Agent and goal taught together | V2 loses its decision; V5 grows beyond nine scenes | Not recommended |
| D. Put GCS before discovery | Learners see the target first | Breaks the case flow and the sheet's order; outcome three ends at the prompt | Not recommended |
| E. Merge Videos 1 and 2, or 3 and 4 | Fewer videos | Each pair would exceed twelve minutes at the present depth | Not recommended |

No change to the number of videos is made. Option B is a proposal only.

## 6. Scene-count check (03.1)

Nine scenes were kept for every video because each scene has its own teaching job and meets the 130 word floor; no scene was added to reach a duration and none was split to reach nine. Merges that were considered:

| Video | Candidate merge | Outcome |
|---|---|---|
| 2 | scenes 4 and 5 (variation, repeatable is not right) | Kept apart: one is a mechanism, one is a design consequence |
| 4 | scenes 3 and 4 (Five Whys, where one chain falls short) | Kept apart: method, then its limit |
| 7 | scenes 2 and 3 (precision, recall) | Kept apart: each needs its own denominator |
| 6 | scenes 3 and 4 (unsupported not false, four findings) | Kept apart: concept, then taxonomy |

If the voiced timing of a video falls under eight minutes the plan prefers keeping nine honest scenes to padding; if above ten it prefers moving a point to a neighbour (G1-12).
