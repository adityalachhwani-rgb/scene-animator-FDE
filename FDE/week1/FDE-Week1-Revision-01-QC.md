# FDE Week 1 | Narration Revision 01
**Independent text review · 22 December 2026 · For Aditya and Suhani**

**Recommendation** — Keep the seven lessons and concept-first openings. Discuss the academic plan now. Return the narration for one focused revision before asking Nishchay and Vishnu to approve the words. Hold production.

This review covers the three documents in `narration-revision-01.zip`, the Week 1 video QC discussion of 22 December and the earlier Video 6 script for comparison. The ZIP contains text only. The proposed words have no new audio, animation or playback evidence. This review checks teaching logic, script consistency, timing estimates and selected technical statements. It does not certify the entire source register.

## What to show in the next review

1. Read Video 1 from the presenter through the first teaching scene. The learner now hears a definition of a token before any insurer appears. Listen for repetition across the handoff.
2. Read Video 5 without slides. Ask what question both prompts are answering and which sentence on which page supports each answer. Revision 01 fails this test.
3. Read Video 6 without slides. Ask which fact the model omitted. Revision 01 withholds the answer. The earlier script actually named it.
4. Ask whether the short agent introduction in Video 2 and its application in Video 5 are sufficient. Keep the deeper agent exercise with the mentored session. Separate what these videos explain from what learners must perform in practice.

## Claude Code prompt

Copy the following block into Claude Code in the existing repository. Attach this entire review or place it in the workspace so Claude can read the detailed edits below. Supply the three Revision 01 documents if they are absent from the repository.

```text
Prepare FDE Week 1 narration-revision-02 as an editable, text-only review package. Read FDE-Week1-Revision-01-QC.md in full. Apply its seven video notes, replacement passages, evidence checks and acceptance tests. Read the latest Revision 01 plan, complete narration and review notes. Use the Week 1 module inputs, research and case boundaries to check accuracy. If the 22 December meeting notes are absent, the relevant decisions are below. Do not invent feedback or approvals.

Keep Revision 01 and the current builds intact. Work in FDE/week1/narration-revision-02/ only. Reuse the seven topics and four outcomes. Preserve useful explanations and correct calculations. Prioritise teaching logic over matching the old scene count or runtime. If a template conflicts with concept-first teaching, document the conflict for Suhani. Do not edit shared pipeline rules.

Every presenter intro starts with the subject in plain language and explains why it matters. No insurer, incident, sample answer or numerical example in the intro. The main opens with one short, independent spoken agenda. Scene two teaches. Define unfamiliar terms in the main before use even if the presenter also mentions them. Introduce a worked case only once learners know what to look for. Each lesson should make sense without another recording, a slide or subtitles. Keep the voice conversational. Remove research-report digressions, unexplained callbacks, automatic three-part lists and internal production language. End the main on a decision. Include one separate closing section titled Key Takeaways. No second summary.

Give special attention to Videos 5 and 6. Use the complete, internally consistent illustrative examples below or equivalent examples that pass the same tests. Keep all invented facts and sample answers explicitly hypothetical. Distinguish a proposed demonstration from an actual recorded experiment. Never attribute invented dialogue or measurements to the real client. Check Video 7 independently using its own ten-fact exercise.

Write only these documents:
01-Gate-1-plan.md — learning sequence and first example by scene, learner decision, concept versus practical coverage, proposed decisions and corrected duration table.
02-Gate-1.5-narration.md — full word-for-word presenter, main scenes and one Key Takeaways voice-over per lesson, with slide text separately labelled. Use normal spoken numbers. Do not provide just an outline or a diff.
03-Review-notes.md — put the seven presenter-to-main handoffs together in the first review section. Follow with the material changes, evidence status, unresolved decisions, short human review table and pipeline issues for Suhani. Name each corrected scene and show the actual before/after line for the highest-risk edits.

Recount only spoken words. Report estimates at 134 and 150 words per minute. Flag any assembled duration above ten minutes before rounding. Verify all seven agendas, standalone references, examples, answers, amounts, source dates, card text limits and the outcome map against the exact proposed words. Leave uncertain facts visibly open in review notes and take unsupported claims out of spoken copy. Keep human read-aloud and approval fields blank. Report any remaining blockers honestly.

Stop after delivering the three documents. No YAML, code, scene files, HTML, voice, MP4, SRT, git changes to history, gate entries or approval records. Gate 1 is the academic plan decision. Gate 1.5 is a separate human review of the actual narration. No rendering until both have been explicitly approved. Do not infer approval from a successful text check.
```

## Scene edits and suggested wording

Line references are to the original `02-Gate-1.5-narration.md`. Scene numbers remain the useful reference if the file is reformatted. All sample passages below are editorial proposals.

### 1 · Tokens, Windows and Long Documents

**Keep** the plain definition in the presenter intro and the distinction between room reserved and tokens actually used. Keep the example of a rule hidden in a long document.

**Scene 1, line 33.** Remove the generalisation about the first week of almost any engagement. A shorter agenda can do the job.

> How much of a long document should we send to a language model? We’ll work out how much space the reply needs and check whether the model can find the detail that matters.

**Scenes 2–4, lines 39–51.** Define a token again briefly for the standalone listener. Replace “every reply reports” with “When the service reports token usage, we can check the input and output counts separately.” Keep the example arithmetic clear. The planned budget is 62,000 input plus 10,000 reserved, leaving 56,000 of 128,000. A reply of 3,000 brings actual use to 65,000 in this simplified example.

**Scenes 5–9, lines 57–81.** Keep the missed clause. Condense the research history. Scene 7 names fit, readability, agreement and answerability. Scene 8 substitutes confidentiality for answerability. Teach the missing test and keep permissions as a separate check before sending any file.

> A policy can tell us who approves a claim. How long did that approval take? Even a perfect copy of the policy cannot answer that. We need the times when the claim entered and left the queue.

### 2 · Reasoning, Repeatability and Cost

**Scene 1.** “When is extra reasoning worth paying for? We’ll compare answers across repeated runs, check them against the facts and work out the cost of a request. Then we’ll decide when a single call is enough.”

**Scenes 2–3, line 128.** The plan's C10 claims the spoken lesson covers “hybrid”. The word is missing. Replace rigid definitions such as “answers and does nothing else”. If the owner retains the term, give it a source and explain it simply.

> Some models let us choose whether to use an extra reasoning step. We may hear this flexibility described as hybrid reasoning. The settings depend on the model. We can compare the options on the same task and check whether the extra cost helps.

**Scenes 6–7, lines 146–152.** “Take the request we budgeted earlier” depends on Video 1. Establish a fresh illustrative request, the units and the reserve here. Treat 25,000 as an example budget unless a current source supports a specific recommendation. The cost calculations check out under the stated rates.

> Suppose a request uses sixty two thousand input tokens and the visible reply uses three thousand. For this example we pay two units per million input tokens and eight per million output tokens. We’ve set aside room for twenty five thousand output tokens, including any reasoning.

**Scene 9.** Keep the useful agent definition and stop or handoff decision. Add one distinction. A known condition can follow a programmed branch. When the next step calls for choosing among permitted actions in light of the results, an agent may help. Keep detailed orchestration out of scope.

### 3 · Finding the Real Problem Behind a Vague Request

**Scene 1.** “A client request can tell us what someone wants built while leaving the business outcome unclear. We’ll practise asking questions that uncover the outcome and identify what still needs to be measured.”

**Scenes 6–9, lines 227–245.** The research detour interrupts the interview. Remove it unless the evidence is cleared and earns its time. Replace the reported dialogue “Slower than customers expect, we hear” and “Partly, we hear” with a short rehearsal. A single presenter can read both parts. Keep the sponsor's replies hypothetical.

> Let’s rehearse the conversation. These replies are illustrative. We ask, “Can you walk me through what happens after a claim arrives?” The sponsor says, “The team checks the paperwork and sends it for review.” We follow up. “Where do customers say they’re waiting?” “Usually after they send the documents.” “How long do they wait at that point?” “I’d need to check the records.” So we confirm, “Can we get the dates when documents arrive and reviews begin? Who can verify those dates?” We leave the timing and the owner open until somebody can confirm them.

The learner should hear the open, probing, quantifying and confirming questions and know exactly which evidence to request.

### 4 · From Symptoms to a Testable Hypothesis

**Scene 1.** “How do we test a possible cause of a business problem? We’ll turn a symptom into a hypothesis, choose a baseline and decide what evidence would make us change our minds.”

**Scenes 2–5, lines 284–302.** Define a hypothesis in the main. Introduce the insurer before “Slow is a symptom”. The example starts in Scene 3, earlier than the plan records. Keep the distinction between an approval rule and measured delay. A second bottleneck elsewhere can coexist with this one.

> Suppose a claims team reports delays. For claims that require a second approval, we suspect that time in the approval queue accounts for much of the delay. We ask for the time each eligible claim entered the queue and the time the reviewer picked it up. We compare that wait with the full processing time over the same period. If even the slowest claims spend very little time in this queue, our explanation gets weaker.

**Scenes 6–9.** Use that same test to teach confidence and open questions. Trim the unrelated housing story. Explain who verifies a finding. Avoid claiming that a model must use every input with equal confidence.

### 5 · Goal-Oriented Prompting for Agents | Rewrite the demonstration

**Scene 1.** “How do we tell an agent what a good result looks like? We’ll turn the answers from a client conversation into a prompt and check two possible responses against the same evidence.”

**Scenes 2–3 and closing, lines 366–372 and 421.** Keep the agent explanation. The claim that an agent will decide everything left unstated is too absolute. The words of a prompt can guide behaviour. Software controls enforce access.

> We give the agent a goal, tell it which evidence it can use and describe what counts as finished. If a record is missing, the agent can ask for it or stop for review. The application controls which records and tools the agent can actually access.

**Scenes 4–8, lines 378–402.** The first prompt asks why claims are slow. The rewrite asks for stages and reported delays. Scene 8 then faults the first answer for giving causes “where we asked for stages”. A learner following the original question would be right to object. Separately, “Run both prompts ... the difference shows in seconds” suggests a test was conducted. The notes call the example illustrative.

Use the following sequence. Keep the sponsor’s broad question as motivation, distinguish the smaller question agreed during discovery, then hold that question and the evidence constant across both prompts.

**Spoken evidence and scope**

> Suppose the sponsor wants to know why claims are slow. For our illustration, we have two pages. Page one says that claims above a set amount need a second approval. Page two says that payment follows the required approvals. Neither page gives a waiting time. We can describe the steps and check whether the documents report a delay. To explain the cause we'd need more evidence.

**Plain prompt**

> Describe the approval and payment steps in these pages and tell us whether the pages report a delay.

**Goal, Context, Success prompt**

> Describe the approval and payment steps and say whether the documents report a delay. Write for the chief operating officer using only the two supplied pages. Give one short line per step and cite its page. If the pages give no evidence of a delay, write “Delay information not found.”

**Two illustrative answers**

> Here are two possible replies. The first says, “Claims wait for a second approval, which slows down payment.” Where is the evidence for the wait? The first page tells us when a second approval is required. It gives no waiting time.
>
> The second says, “Claims above the set amount need a second approval, page one. Payment follows the required approvals, page two. Delay information not found.” We can trace both steps to the pages. We also know which information to ask for.

**Scene 9.** Connect this to a decision. The reader is the sponsor, the permitted pages supply context, and citations plus an explicit missing information response define success. An authorised agent could request a timing log or hand the question back. Neither prompt guarantees a good answer. A controlled comparison on the same Foundry deployment belongs to practice. Never claim the demonstration was run without recorded outputs.

### 6 · Why a Fluent Answer Can Still Be Wrong | Restore a complete exercise

**Scene 1.** “How do we check a fluent answer before sending it to a client? We’ll test each statement against the records, look for missing facts and decide what a reviewer needs to correct.”

**Scenes 2–4, lines 447–459.** Introduce “gold set” by name and define it as a checked set of required facts for this task. Fluency can make an error harder to notice. It is not required for an error to count. A model generates plausible continuations and can make claims that conflict with evidence or lack support. “This insurer has no such panel” claims more than the evidence permits. Remove it. If the named legal incidents remain unresolved, use the exercise in their place.

**Scenes 5–6, lines 465–471.** The review notes claim four facts. Revision 01 never identifies the fourth in the exercise. The earlier main script, “Checking in both directions”, names the request for missing documents. Restore it and give the full answer so the learner can do the work.

**Spoken evidence**

> For this exercise, suppose a claims specialist has checked four facts. The team logs the claim when the loss is reported. A handler checks the policy cover. The handler can approve payments within their limit without a manager signing off. The handler also requests any missing documents. These four facts form our gold set.

**Model answer, explicitly illustrative**

> Here’s a possible summary. “The team logs a claim when the loss is reported. A handler checks the policy cover and a manager must approve every payment. A fraud panel reviews every claim.”

**Spoken walkthrough**

> Three sentences give us four claims to check. Logging the claim and checking the cover are correct. The manager rule conflicts with the handler’s authority to approve a payment alone. Our evidence says nothing about a fraud panel, so that claim is unsupported. Now we check the other way. Which required fact did the summary leave out? The handler requests missing documents. We’d never spot that gap by reading the summary alone.

| What we check | Correct or found | Contradicted | Unsupported | Omitted |
|---|---:|---:|---:|---:|
| Four claims in the answer | 2 | 1 | 1 | — |
| Four required facts in the gold set | 2 | 1 | — | 1 |

**Scene 9, line 489.** Replace “The last step is a person, and it carries a name” and “The omitted fact is added” with a specific correction and a responsible role.

> Before sharing the summary, the senior handler corrects the approval rule, removes the unsupported claim about the panel and adds the request for missing documents. The handler checks the revised wording against the records and signs off on that version.

### 7 · Scoring Answers Against Verified Facts

**Scene 1.** “How much of an answer can we verify, and how much did it leave out? We’ll calculate precision and recall, compare two runs and decide whether the remaining errors matter for the intended use.”

**Scenes 2–5, lines 528–546.** Define the gold set independently. Use a separate ten-fact exercise and the explicit “without a manager signing off” qualification. Say what gets counted. Precision uses the number of claims in the answer. Recall uses the number of required facts. The exercise assumes each correct claim matches one distinct required fact. Keep that counting convention visible as a proposal pending review.

| Illustrative run | Precision | Recall | Implication |
|---|---|---|---|
| First | 6 / 8 = 75% | 6 / 10 = 60% | One wrong claim, one unsupported claim and three omitted facts |
| Second | 7 / 9 ≈ 78% | 7 / 10 = 70% | One wrong claim, one unsupported claim and two omitted facts |

**Scenes 7–10, lines 558–576.** Replace “A fixed number of trials guarantees no improvement” with “A single higher score may reflect variation between runs. We repeat the comparison and check fresh examples before deciding whether the change helped.” A serious approval error can still block sharing. Replace “two separate currencies” with “We estimate model charges and reviewer time separately.” The example gives 150 calls at 0.204 units each, or 30.6 units. Quantify reviewer time only if supported. Avoid assuming it costs more.

**Key Takeaways.** Use “Precision and recall” for the first card head. “Two fractions, two denominators” is 31 characters. Use one sentence for the body, such as “Precision checks stated claims and recall checks required facts.” Strip terminal periods from labels when preparing card fields.

## Final cross-checks for the editor

### Time and repetition

I counted the 78 marked spoken blocks, excluding headings, directions and slide copy. The durations below are estimates before edits. Presenter and agenda combined run roughly 66 to 74 seconds at 134 words per minute. The presenter already teaches the topic. Shorten the repeated agenda and spend the time on the worked reasoning. The shorter agendas above are suggestions, not a new fixed template.

| Video | Intro words | Scene 1 words included in main | Main words | Outro words | Total | At 134 wpm | At 150 wpm |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 83 | 78 | 1,164 | 88 | 1,335 | 9:58 | 8:54 |
| 2 | 85 | 81 | 1,135 | 82 | 1,302 | 9:43 | 8:41 |
| 3 | 78 | 76 | 1,118 | 86 | 1,282 | 9:34 | 8:33 |
| 4 | 75 | 77 | 1,155 | 82 | 1,312 | 9:47 | 8:45 |
| 5 | 80 | 75 | 1,160 | 87 | 1,327 | 9:54 | 8:51 |
| 6 | 75 | 72 | 1,182 | 85 | 1,342 | 10:01 | 8:57 |
| 7 | 70 | 77 | 1,214 | 86 | 1,370 | 10:13 | 9:08 |
| **All** | **546** | **536** | **8,128** | **596** | **9,270** | **69:11** | **61:48** |

The plan's faster assembled estimate of 60.6 minutes needs correction. Video 1 rounds to ten minutes in the plan but falls just below it at the stated pace. Actual presenter delivery, pauses and rendering can shift any of these estimates.

### Evidence and handover

- Review notes §4b identify six older sources. Check Liu, Thinking Machines, RAND, Huang, FActScore and EIOPA individually. The May 2026 preprint in the same table is inside the stated window. Check whether the underlying Five Whys claim also needs sourcing. Replace older evidence, remove the dependent claim or obtain an explicit exception. Moving a citation into notes alone does not resolve the date issue.
- For the two technical edits, see Microsoft's [reasoning model documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/reasoning) and [agent identity and authorisation guidance](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-identity). Recheck specific settings on the selected deployment before recording.
- In the plan, distinguish “explain” from “perform”. Video 5 can explain how to submit a prompt. It cannot demonstrate learner completion of a live Foundry call. The same distinction applies to rehearsing discovery and running an interview.
- Suhani should reconcile the template conflicts in review notes §6 and ensure the pipeline cannot overwrite approved words. For FDE conceptual videos, examples belong in the body after the concept. The presenter intro is case free. The sole recap is Key Takeaways. Scope template changes to FDE unless the shared owner agrees otherwise.
- For Gate 1 review, show the sequence, learning outcomes and scope decisions. For Gate 1.5, read the exact complete scripts in viewing order and mark changes in the narration document. Record only decisions actually made. After both decisions, check one rebuilt pilot against the approved words at normal playback speed before scaling up.
