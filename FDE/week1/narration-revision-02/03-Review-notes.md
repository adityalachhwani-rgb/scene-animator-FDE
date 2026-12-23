# 03. Consolidated review notes: Week 1 narration, Revision 02

Prepared 22 December 2026 against `FDE/week1/FDE-Week1-Revision-01-QC.md`. Companion to `01-Gate-1-plan.md` and `02-Gate-1.5-narration.md`. **Nothing here is approved.** Revision 01 is preserved at `FDE/week1/narration-revision-01/`. No yaml, scene file, page, voice file, export, gate entry or commit was produced.

---

## 1. The seven presenter-to-main handoffs

The QC asked for these together, because the handoff is where the old narration announced its agenda twice and where a learner decides whether to keep listening. In every lesson the presenter now closes on a statement and the main opens on the question that statement raises. The phrase "In this segment, we'll" appears nowhere in the seven scripts.

| Video | Presenter's closing line | Main's opening line |
|---|---|---|
| 1 | So before we send a long document to a model, we need to know how much room the document takes up and how much room the answer needs. | How much of a long document should we send to a language model? |
| 2 | So when we choose a model and a setting, we need a way to say what we gain and what we pay for it. | When is the extra reasoning a model does worth paying for? |
| 3 | Those are the things we have to uncover, and we uncover them by asking. | A client request can tell us what someone wants built while leaving the business outcome unclear. |
| 4 | Then we go looking for the evidence that would settle it. | How do we test a possible cause of a business problem? |
| 5 | For that to work, three things have to be on the page: what we want, what the model needs to know, and how we will judge the answer. | How do we tell an agent what a good result looks like? |
| 6 | So before any answer reaches a client, somebody has to check what it says against what we can verify. | How do we check a fluent answer before sending it to a client? |
| 7 | They are different questions, an answer can do well on one and badly on the other, and we need both. | How much of an answer can we verify, and how much did it leave out? |

**What changed.** Revision 01 opened all seven mains with "In this segment, we'll", followed by a three-part list of what the segment would do. The QC measured presenter plus agenda at about seventy seconds and judged that the presenter already teaches the topic, so the agenda was repeating it. The agendas are now one or two sentences, and the time has gone into worked reasoning: Video 5 gained a full demonstration, Video 6 gained the complete exercise.

**Presenter intros are unchanged in all seven.** The QC did not ask for changes there, and the only edit made is in Video 4, where the main scene now carries a fuller definition of *symptom* so it no longer repeats the presenter word for word.

**One template conflict is visible here.** `references/writing.md` says the agenda narration "says why the segment takes its points in that order". That rule is what produced the ordering sentences the 22 December meeting rejected. This revision follows the QC and the readthrough instead. See section 6.

---

## 2. Material changes, by video

Every corrected scene is named. The highest-risk edits carry the actual line that was replaced.

### Video 1. Tokens, Windows and Long Documents

- **Scene 1.** The generalisation about engagements is gone.
  - *Was:* "And we'll end on a decision that comes up in the first week of almost any engagement: send the client's paperwork whole, or choose the pages that matter."
  - *Now:* "...and decide which pages are worth sending at all." The decision itself is still delivered, at scene 9.
- **Scene 2.** A token is defined again for a learner who has watched nothing else, and the reporting claim is corrected.
  - *Was:* "What we do see is the count, because every reply reports how many tokens the request used."
  - *Now:* "When the service reports token usage, we can check the input and output counts separately."
- **Scene 4.** The budget is unchanged in its arithmetic: sixty-two thousand input, ten thousand reserved, fifty-six thousand of one hundred twenty-eight thousand left unallocated, a three thousand token reply, sixty-five thousand actually used. Every figure is announced as illustrative.
- **Scene 5.** The research history is condensed to one source, the May 2026 preprint, which covers both the position effect and the length effect. Liu 2024 is dropped. See section 4.
- **Scenes 6 to 8.** Revision 01 named four conditions in scene 7 and then described confidentiality as one of the four failures in scene 8, dropping answerability. The four failures in scene 8 now line up one for one with the four conditions in scene 6, and the narration says so. Scene 7 is new and teaches the condition that was missing, using the QC's example: a policy says who approves a claim and cannot say how long the approval took, so the answer needs the queue entry and exit times.
- **Scene 9.** Permission is now a separate check stated before the four conditions, not a fifth failure.

### Video 2. Reasoning, Repeatability and Cost

- **Scene 3.** *Hybrid* is now named. The QC found that Revision 01's plan claimed the lesson covered hybrid models while the word appeared nowhere in the script, which was a gap against outcome 1 in the master sheet. The narration now says: "We may hear that flexibility described as hybrid reasoning, a term vendors use for a model that can answer straight away or think for longer." The rigid phrasing "answers and does nothing else" is gone; the three arrangements are described by what they let us choose.
- **Scene 4.** The September 2025 non-determinism figure is removed and the behaviour is taught from Microsoft's own guidance, which says determinism is not guaranteed even with a seed. See section 4.
- **Scene 6.** The cross-video dependency is removed.
  - *Was:* "Take the request we budgeted earlier, sixty-two thousand input tokens and a visible answer of three thousand."
  - *Now:* "Here is an illustrative request. It uses sixty-two thousand input tokens, and the visible reply uses three thousand." The units and the rates are established in this scene.
- **Scene 7.** The twenty-five thousand token reserve is now introduced here as this lesson's own example budget, described as a plan for space rather than as a sourced figure. The arithmetic was checked and is unchanged: zero point one two four plus zero point zero two four is zero point one four eight; with seven thousand reasoning tokens the output charge becomes zero point zero eight and the call costs zero point two zero four, about thirty-eight percent more.
- **Scene 9.** The QC's distinction is added: a condition we can state in advance is a programmed branch, and an agent is for the case where the next step depends on what the last step returned.

### Video 3. Client Discovery and Stakeholder Conversations

- **Scenes 6 to 9.** The RAND detour is removed. The reported dialogue is replaced by a rehearsal.
  - *Was:* "Slower than customers expect, we hear." / "Partly, we hear."
  - *Now:* scene 7 runs an explicitly illustrative exchange through all four question types in order, open then probing then quantifying then confirming, and ends by naming the evidence to request and leaving the timing and the owner open.
- **Scene 9** is new: the lesson now ends on a decision about what to ask for next and from whom, which it previously did not.

### Video 4. From Symptom to Testable Hypothesis

- **Scene 2.** *Hypothesis* is now defined in the main, not only in the presenter intro.
- **Scene 3.** The insurer is introduced before "slow is a symptom", which reverses Revision 01's order. The plan now records the example as starting at scene 3, which is where it actually starts; Revision 01's plan recorded it a scene later.
- **Scene 4.** The hypothesis test is written out using the QC's passage, comparing approval-queue time against full processing time over the same period, and adds that a second bottleneck elsewhere can coexist with this one.
- **Scene 5.** The rule-against-measurement distinction is kept intact; the QC asked for it to be preserved.
- **Scenes 6 to 9.** The housing story is removed. Scene 7 now says who verifies a finding: the person who owns the claims records confirms the dates, and their name goes beside the figure. Scene 8's claim about how a model treats its inputs is softened.
  - *Now:* "A model has no way of knowing which of our inputs we were sure about, so anything we hand it may come back looking like a finding." The earlier phrasing implied a model must weigh every input equally, which is more than we can support.

### Video 5. Goal, Context and Success (the demonstration rewritten)

This is the largest change in the revision. The QC's objection was that the old demonstration asked the model why claims are slow and then faulted the answer for giving causes, which a learner would be right to object to.

- **Scene 3.** The absolute claim about agents is replaced.
  - *Was:* the narration stated that whatever we leave unstated, the agent will decide.
  - *Now:* "The words of the prompt guide that behaviour. The application controls which records and tools the agent can actually reach, so the prompt and the software controls do different jobs, and we need both."
- **Scene 4** is new and does the work the old version skipped. It separates the sponsor's broad question, why claims are slow, from the smaller question agreed in discovery, which both prompts then ask: describe the approval and payment steps, and say whether the documents report a delay. The evidence is two pages, spoken aloud: page one says claims above a set amount need a second approval, page two says payment follows the required approvals, and neither gives a waiting time.
- **Scene 5.** The dangling references are gone.
  - *Was:* "This is where the sorting we did earlier earns its place." and a bare reference to "the approval rule".
  - *Now:* each piece of context is justified in place, and the approval rule and the missing waiting time are both stated in this lesson.
- **Scenes 7 and 8.** Both prompts ask the same question of the same evidence. Two illustrative replies are given: the first asserts a wait the pages do not support, the second cites page one and page two and writes "delay information not found".
- **Scene 9.** The claim that a test was run is removed.
  - *Was:* "Run both prompts on the same pages and the difference shows in seconds."
  - *Now:* "Neither prompt guarantees a good answer. Comparing them properly means running both on the same deployment and keeping the outputs, and that belongs to the practical work rather than to this explanation." The scene also ends on a decision, and adds that an authorised agent could request the timing log itself or hand the question back.
- The CMU preprint cited in Revision 01 is no longer used. The underspecification point is now taught by the demonstration instead of by citation. It can be restored if a reviewer prefers the evidence.

### Video 6. Hallucination, Gold Sets and Checking an Answer (the exercise restored)

The QC's objection was that Revision 01 ran an exercise it never finished: it said a fact had been omitted and never said which.

- **Scene 2.** *Gold set* is now introduced by name, as "the set of facts a knowledgeable person has checked and agreed are required for the task in hand". Revision 01 dropped the term entirely although outcome 4, the master sheet topics and the Mentored Learning Session all use it.
- **Scene 3.** The claim about the insurer is removed.
  - *Was:* "...so it reads naturally even when this insurer has no such panel."
  - *Now:* "...so it reads naturally whether or not the insurer in front of us has one." The QC's framing of fluency is adopted: "Fluency makes an error harder to notice. It is not what makes something an error."
  - The two named legal incidents are removed from this lesson. Open decision W1-26 is unresolved and the QC offered the exercise in their place. See decision D2 in the plan.
- **Scenes 4 to 6.** The exercise is complete. The gold set is four facts, spoken: the team logs the claim when the loss is reported; a handler checks the policy cover; the handler can approve payments within their limit, without a manager signing off; and the handler requests any missing documents. The model answer is three sentences holding four claims. The walkthrough runs both directions and the fourth fact, the one Revision 01 never identified, is named: the handler requests missing documents. The scene carries the QC's table.

| What we check | Correct or found | Contradicted | Unsupported | Omitted |
|---|---|---|---|---|
| Four claims in the answer | 2 | 1 | 1 | — |
| Four required facts in the gold set | 2 | 1 | — | 1 |

- **Scene 9.** The vague close is replaced by a specific correction.
  - *Was:* "The last step is a person, and it carries a name." and "The omitted fact is added."
  - *Now:* "Before sharing the summary, the senior handler corrects the approval rule, removes the unsupported claim about the panel, and adds the request for missing documents. The handler then checks the revised wording against the records and signs off on that version."

### Video 7. Precision, Recall and Deciding What Is Good Enough

- **Scene 2.** The gold set is defined here from scratch, as ten facts verified by somebody who does the work, so the lesson stands without Video 6. The denominators are stated explicitly: claims come from the answer, facts come from the gold set.
- **Scene 3.** The counting convention is spoken as a proposal still open for review, as the QC asked.
- **Scenes 4 and 5.** The contradicted claim is now stated with the QC's explicit wording, "without a manager signing off". The counts reconcile in both directions: six and one and one gives eight claims, six and one and three gives ten facts. Precision six out of eight is seventy-five percent; recall six out of ten is sixty percent.
- **Scene 7.** The false claim about trials is replaced.
  - *Was:* "A fixed number of trials guarantees no improvement, however many we run."
  - *Now:* "A single higher score may reflect variation between runs. We repeat the comparison and check fresh examples before deciding whether the change helped." The second run is seven out of nine, about seventy-eight percent, and seven out of ten, seventy percent, which matches the QC's table.
- **Scene 8.** Added: "A single error about who may approve a payment can block sharing whatever the scores say."
- **Scene 10.** The metaphor and the arithmetic are both corrected.
  - *Was:* "Checking costs money in two separate currencies, and mixing them produces a figure nobody can defend."
  - *Now:* "We estimate model charges and reviewer time separately." The example is the QC's: five prompt versions, run three times each, ten questions a run, is one hundred fifty calls at zero point two zero four units, which is thirty point six units. Reviewer time is described and deliberately not quantified: "we quote it only once somebody has measured it." No claim is made that reviewer time costs more.
- **Key Takeaways.** The first card head is now "Precision and recall", twenty characters. Revision 01's "Two fractions, two denominators" was thirty-one characters, over the thirty-character limit in `references/intro-outro.md`. Its body is the QC's sentence: "Precision checks stated claims and recall checks required facts," sixty-five characters. Terminal full stops are stripped from all twenty-eight card heads across the seven lessons.

---

## 3. Checks run, and what they returned

These are automated checks on the proposed words. **None of them is a human academic judgement, and none should be read as one.**

| Check | Result |
|---|---|
| Spoken blocks | 78: seven presenter intros, sixty-four main scenes, seven Key Takeaways |
| Word counts recomputed from the text, every header rewritten | All 78 headers match their block |
| Every assembled lesson below ten minutes at 134 wpm, before rounding | Pass. Longest is Video 7 at 9:21 |
| Presenter intros and Key Takeaways within 65 to 88 words | Pass. Range 70 to 87 |
| `narrationrules.py`: production, generic source, arc vocabulary, numbered segment, hands-on, `course_label`, `fde_internal` | 0 findings across all 78 blocks |
| `label_opener`: openers under eight words, topic announcements, eye-direction | 0 findings |
| No em dash or en dash, no digits, no "not X but Y", no bare "FDE" | Pass |
| Card heads 30 characters or fewer, no terminal full stop; bodies one sentence, 75 characters or fewer | Pass, all 28 cards |
| No two scenes in one lesson opening with the same five words | Pass |
| Invented material announced as illustrative where introduced | Pass, all ten passages |
| Word-for-word echoes of seven words or more between blocks | Six remain, all deliberate: the approval rule carried across Videos 1, 4 and 5 as the running example; the gold fact matching the answer's claim within Video 6; and the QC's required "without a manager signing off" wording shared by Videos 6 and 7. Each must match for the teaching to work. |

Two findings were raised by the scan and fixed: a generic source reference in Video 6 scene 3 and another in Video 7 scene 9, both reworded. Seven opener warnings were reworded rather than justified.

---

## 4. Evidence status

Each source is judged on its own, as the QC asked. The product window opens 22 June 2026 and the evidence window opens 22 December 2025.

### 4a. Resolved by this revision

| Source | Was used for | Now |
|---|---|---|
| Liu and others, 2024, lost in the middle | Video 1, position effect | **Dropped.** The May 2026 preprint covers position and length, and is inside the window. |
| Thinking Machines, September 2025, eighty completions | Video 2, non-determinism | **Dropped.** Microsoft's own guidance carries the claim. |
| RAND, 2024 | Video 3 | **Dropped** with the scene. |
| Five Whys, BMJ 2017 | Video 4 | **Not cited.** The limitation is taught as practice. The QC asked whether the claim needs sourcing; no citation is used, so no date question arises. |
| CMU preprint, underspecification | Video 5 | **Dropped.** The demonstration teaches the point. |
| MHCLG, housing | Video 4 | **Dropped** with the story. It was inside the window; this is a clarity change, not an evidence one. |

The QC noted that moving a citation into notes does not resolve a date issue. None of the six is moved to notes. Each is either removed with its claim or replaced by an in-window source.

### 4b. Still outside the window: three sources, each needing an explicit exception or a replacement

Decision D7 in the plan. **No exception has been granted and none may be assumed.**

| Source | Used in | What it supports | What goes if it is refused |
|---|---|---|---|
| Hallucination survey, 2023, Harbin Institute of Technology and Huawei | Video 6 scene 2 | The split into two kinds of hallucination | The two-kind split, about forty words. The rest of the lesson stands. |
| FActScore, 2023 | Video 6, method origin | Splitting an answer into checkable statements | The attribution only. The method can be taught as practice. |
| EIOPA opinion on artificial intelligence governance, August 2025 | Video 7 scene 8 | Insurers set accuracy levels in proportion to risk, recall named | The regulatory anchor for the pass mark, about forty-five words. The pass-mark concept stands without it. |

All three are definitional or a regulatory baseline rather than evidence about current conditions, which is the ground on which an exception is recommended. The recommendation is not a grant.

### 4c. Microsoft pages just outside the six-month product window

Two Microsoft pages used in Videos 1 and 2 were last updated shortly before the product window opens. They are stable platform documentation rather than fast-changing facts. They must be re-read on the recording date, as must the model limits, the reasoning parameters and the Foundry status named in open decision W1-19. The QC supplied two further Microsoft references, on reasoning models and on agent identity and authorisation; both are consistent with what Videos 2 and 5 now say, and neither is quoted in the narration.

### 4d. Every spoken figure, and where it comes from

| Figure | Video | Status |
|---|---|---|
| Token budget: 128,000 window, 62,000 in, 10,000 reserved, 56,000 left, 3,000 reply, 65,000 used | 1 | Illustrative, announced as such |
| Nine models, 88 points at 64,000 tokens, three of four within 6 points | 1 | May 2026 preprint, dated and marked not peer reviewed |
| Four of five runs agree, eighty percent | 2 | Illustrative, announced as such |
| 0.124, 0.024, 0.148, 0.08, 0.204 units; thirty-eight percent; 25 runs, 5.1 units | 2 | Illustrative rates, announced as such; arithmetic checked |
| Four gold facts, four claims, 2 / 1 / 1 and 2 / 1 / 1 | 6 | Illustrative, announced as such; both directions reconcile |
| 6/8 = 75%, 6/10 = 60%, 7/9 ≈ 78%, 7/10 = 70% | 7 | Illustrative, announced as such; counts reconcile |
| Precision measured more than recall | 7 | April 2026 preprint, dated |
| 150 calls at 0.204 units = 30.6 units | 7 | Illustrative, announced as such; arithmetic checked |

No salaries, job counts, hiring growth or market size appear anywhere, per the 14 December 2026 stakeholder decision.

---

## 5. Unresolved, and blockers stated plainly

1. **Gate 1 is pending.** `gate.py status` shows no decision on gate 1, no pilot chosen and no gate log file. Nothing may be built from this narration until the academic owners record Gate 1. These three documents do not change that.
2. **Decisions D1 to D8 in the plan are unanswered.** D7, the three out-of-window sources, is the only one that would change spoken words materially if refused.
3. **Pronunciations, open decision W1-20, are not settled.** They must be in each spec's `pronounce` map before the first voiced build. Candidates in this narration: EIOPA, Foundry, Harbin, FActScore if the attribution survives.
4. **No lesson has been read aloud at pace.** Every duration here is a text count and carries no allowance for pauses or scene holds.
5. **Gate 1.5 does not exist in the pipeline.** `gate.py` knows gates 1, 2, pilot and release only. This narration review is a human step with no code behind it, so nothing enforces that an approved script is the one that gets built. See section 6.
6. **This revision is not a substitute for academic QC.** Every check in section 3 is mechanical.

---

## 6. For Suhani: pipeline and template issues

Scoped to the FDE profile. **No shared pipeline file, rule pack or reference was edited.**

| # | Issue | Suggested handling |
|---|---|---|
| S1 | `references/writing.md` tells the agenda narration to say why the segment takes its points in that order. That rule produced the ordering sentences the 22 December meeting rejected. | Scope the rule to profiles that want it, or add an FDE override in `profiles/fde/writing.md`. Do not change it for AINP. |
| S2 | The profile's content-scene floor of thirty seconds will warn on scene 1 of all seven lessons, because the QC asked for short agendas. | Either allow a shorter cover scene in the FDE profile, or accept seven standing warnings and record the reason. |
| S3 | The outro slide title defaults to "Key principles". It is configurable: `intro_outro.py` reads `slide_title` from the outro spec. | No code change is needed. Set `slide_title: Key Takeaways` in each `outro_slide/outro.yaml`. The default string appears in five places and could be aligned for consistency. |
| S4 | Gate 1.5 has no representation in `gate.py`, so an approved narration is not pinned to the build. | Decide whether Gate 1.5 becomes a real gate, or whether an approved script is checksummed into the segment pack. Until then, nothing stops a build from using different words. |
| S5 | `check_animate.py` forbids a `summary` or `landing` scene when `intro_outro: true`, which is why Key Takeaways is the only recap. This is correct and worth stating so nobody adds a second summary later. | Record it in the profile notes. |
| S6 | The `GENERIC_SOURCE` rule fires on ordinary sentences such as "a record that says otherwise". | Narrow the pattern, or accept the rewording. Two sentences were reworded in this revision for that reason. |

---

## 7. Human review table

**Left blank on purpose. Nobody may complete these rows except the named reviewer.**

| Video | Academic accuracy | Logical progression | Clarity | Teaching effectiveness | Stands alone | Reviewer | Date |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |

Suggested order of reading: 5 and 6 first, since the QC singled them out and both were rewritten rather than edited; then 7 for the arithmetic and the card text; then 1 to 4.

Three questions worth putting to each lesson while reading: does it make sense to somebody who has watched nothing else; does every invented figure announce itself; and does the last scene reach a decision the learner can act on.
