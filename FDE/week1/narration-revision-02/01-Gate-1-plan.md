# 01. Gate 1 academic plan: Week 1, Prompting, Discovery and Evaluations

**Revision 02. Status: PROPOSED. Gate 1 has not been recorded and nothing here is approved.** Prepared 22 December 2026 by applying `FDE/week1/FDE-Week1-Revision-01-QC.md` to Revision 01. Revision 01 is preserved unchanged at `FDE/week1/narration-revision-01/`; no segment yaml, scene file, page or export has been touched.

Course 1, Goal-oriented Prompting for Agents. Unit source of truth: `FDE/week1/module-inputs.md`, generated from the master sheet, which was not modified.

---

## 1. What changed from Revision 01, and why

The QC accepted the seven-lesson structure and the concept-first openings, and returned the narration for one focused revision. This plan keeps the seven lessons and the four outcomes, and changes the teaching in seven places.

| # | Change | Videos | Reason the QC gave |
|---|---|---|---|
| C1 | Agendas cut to one short spoken sentence or two | all seven | Presenter plus agenda ran about seventy seconds and the presenter already teaches the topic. The time goes to worked reasoning. |
| C2 | Every lesson made self-contained: no borrowed budget, no unexplained callback | 1, 2, 4, 5, 7 | A learner may watch one recording on its own. |
| C3 | Two research digressions removed | 3, 4 | The RAND detour and the housing story taught nothing the lesson needed. |
| C4 | The demonstration rewritten so the question and the evidence are held constant | 5 | The old version asked why claims are slow and then faulted the answer for giving causes. A learner would be right to object. |
| C5 | The exercise restored complete, with the gold set, the answer, the walkthrough and the fourth fact | 6 | Revision 01 never said what the omitted fact was, so the exercise had no answer. |
| C6 | Claims about what was run, and about what an agent decides, brought back to what we can support | 5, 6, 7 | Nothing in Week 1 was executed. Software controls, not prompt words, decide what an agent can reach. |
| C7 | Counting, costing and card text corrected | 7 | The trial-count claim, the currency metaphor and the one over-length card head were each wrong. |

Three claims that Revision 01 made, and that this revision removes rather than repairs: that a fixed number of trials guarantees no improvement; that the insurer has no fraud review panel; and that running the two prompts shows the difference in seconds. The first two assert more than the evidence permits. The third describes an experiment nobody has run.

---

## 2. The seven lessons

Each lesson teaches one topic from the master sheet, opens on the concept, introduces the insurer only when the concept is ready to be applied, and ends on a decision the learner can follow.

### Video 1. Tokens, Windows and Long Documents

- **Outcome:** 1. **Topic:** long context, cost and lost details; documents in the prompt.
- **Learning goal:** the learner can say, in tokens, what one request will hold, and can say why fitting a document into the window is not the same as the model using it.
- **Concept sequence:** token, and why pages are the wrong unit → context window and maximum output → a worked budget → fitting against finding → the four conditions for putting a document straight in a prompt → the answerability test → the four matching failures → permission.
- **First concrete example:** scene 4, the illustrative budget. The insurer's paperwork enters at scene 5.
- **Learner decision at the close:** send the client's paperwork whole, or select the pages that can answer the question.

### Video 2. Reasoning, Repeatability and Cost

- **Outcome:** 1. **Topic:** reasoning against non-reasoning against hybrid models; non-determinism; token cost of a task.
- **Learning goal:** the learner can say what reasoning tokens cost, why two runs differ, and when one call is the right design.
- **Concept sequence:** reasoning tokens → the three arrangements, named including hybrid → why the same request varies → consistency set against accuracy → the cost of one call → what reasoning adds to that cost → when one prompt is enough → a programmed branch set against an agent.
- **First concrete example:** scene 5, the claim letter asked five times. The cost worked example in scene 6 sets up its own request and does not borrow Video 1's.
- **Learner decision at the close:** one call, a programmed branch, or an agent.

### Video 3. Client Discovery and Stakeholder Conversations

- **Outcome:** 3 (the discovery half). **Topic:** vague client briefs; the executive sponsor interview; the four question types.
- **Learning goal:** the learner can take a one-line request and leave with a list of questions and a named request for evidence.
- **Concept sequence:** discovery, stakeholder, executive sponsor → a request set against an agreed outcome → the request as it arrives → gaps written down as questions → the four question types → a rehearsed conversation → the three lists → what to ask for next.
- **First concrete example:** scene 4, the request as it arrives.
- **Learner decision at the close:** which evidence to request, and from whom.

### Video 4. From Symptom to Testable Hypothesis

- **Outcome:** 3 (the analysis half). **Topic:** symptoms against root causes.
- **Learning goal:** the learner can write a hypothesis that names the evidence on both sides, and can tell a written rule apart from a measured delay.
- **Concept sequence:** observation, told, assumption, hypothesis → the symptom and the Five Whys, several branches → one branch written as a hypothesis with its test → a rule set against a delay → the baseline → confidence, open questions and who verifies → where a model helps → what goes into the prompt.
- **First concrete example:** scene 3, where the insurer is named. This is one scene earlier than Revision 01's plan recorded, and the record is corrected here.
- **Learner decision at the close:** what goes into the prompt and what stays out of it.

### Video 5. Goal, Context and Success

- **Outcome:** 2. **Topic:** goal-oriented prompting; the GCS pattern; from discovery answers to a GCS prompt; plain prompt against GCS prompt.
- **Learning goal:** the learner can write a prompt whose success is stated before it is sent, and can say what the prompt controls and what the software controls.
- **Concept sequence:** goal-oriented prompting and the three headings → why an agent needs all three, and what the application controls instead → the sponsor's broad question set against the smaller agreed question, with the two pages → context that earns its place → success criteria set against acceptance criteria → the two prompts on the same question and the same evidence → two possible replies → where the prompt travels, and the decision.
- **First concrete example:** scene 4, the two pages.
- **Learner decision at the close:** report the steps and not the cause, and ask for the queue times that would support one.

### Video 6. Hallucination, Gold Sets and Checking an Answer

- **Outcome:** 4 (the checking half). **Topic:** hallucination checks; gold sets, purpose and design; scoring outputs.
- **Learning goal:** the learner can split an answer into checkable claims and run the check in both directions, and can name the fact that was left out.
- **Concept sequence:** factual support, hallucination in two kinds, gold set → why fluent answers go wrong → the gold set, four facts → the answer, split into four claims → the walkthrough in both directions → what makes a gold set useful, and its limits → testing set against evaluating → the correction and the signature.
- **First concrete example:** scene 4, the gold set.
- **Learner decision at the close:** the three named corrections, and who signs the version that goes out.

### Video 7. Precision, Recall and Deciding What Is Good Enough

- **Outcome:** 4 (the scoring half). **Topic:** precision and recall; pass marks; token tracking per run.
- **Learning goal:** the learner can calculate both measures, say which denominator each uses, and say what the scores do not cover.
- **Concept sequence:** the two fractions and their denominators, with the gold set defined here from scratch → why neither works alone, and the counting convention → the first run scored for precision → the same run counted for recall → what the two numbers say → a second run → how good is good enough → the answer that actually goes out → what it costs, and the decision.
- **First concrete example:** scene 4, the first run.
- **Learner decision at the close:** this answer does not go to a regulator as it stands.

---

## 3. Outcome coverage

| Outcome | Where it is taught | Taught to the point of |
|---|---|---|
| 1. Explain how language models behave, and identify where goal-oriented prompting is enough | Video 1 scenes 2 to 9; Video 2 scenes 2 to 9 | explain |
| 2. Understand goal-oriented prompts with the GCS pattern, and run them on a Foundry model | Video 5 scenes 2 to 9 | explain only; the running is hands-on work |
| 3. Run a discovery interview that separates symptoms from root causes, and turn the answers into a GCS prompt | Video 3 all scenes; Video 4 all scenes; Video 5 scene 6 makes the handover | explain and rehearse; the interview itself is Mentored Learning Session work |
| 4. Evaluate outputs against a gold set using fact-level precision and recall, and identify hallucinations before outputs are shared | Video 6 all scenes; Video 7 all scenes | explain and work through by hand; scoring a live run is hands-on work |

**Explain against perform.** Three of the four outcomes contain a verb the videos cannot deliver: *run them on a Foundry model*, *run a discovery interview*, and scoring real output. The videos teach the concept, show a worked example by hand, and name the decision. The doing belongs to the hands-on exercises and the Mentored Learning Session, and no video narrates, previews or instructs that work. Where a video reaches the edge of what it can claim, it says so in the narration: Video 5 scene 9 says that comparing the two prompts properly means running both and keeping the outputs, and that this belongs to the practical work.

**Topics from the master sheet, and where each lands.** Long context, cost and lost details: Video 1. Documents in the prompt, when it works and when it breaks: Video 1 scenes 6 to 8. Reasoning, non-reasoning and hybrid: Video 2 scene 3, with *hybrid* now named. Non-determinism: Video 2 scenes 4 and 5. Token cost of a task: Video 2 scenes 6 and 7, Video 7 scene 10. Vague client briefs and the sponsor interview: Video 3. The four question types: Video 3 scene 6. Symptoms against root causes: Video 4. The GCS pattern and plain against GCS: Video 5. Gold sets and scoring: Videos 6 and 7. Pass marks: Video 7 scene 8. Hallucination checks: Video 6.

---

## 4. Corrected duration table

Spoken words only. The Draft 1.1 pages voiced at about one hundred thirty-four words a minute, so that is the planning figure; the profile's convention of one hundred fifty is shown beside it. Nothing is rounded up to a whole minute.

| Video | Presenter | Main | Key Takeaways | Scenes | Assembled | At 134 wpm | At 150 wpm | Above ten minutes |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 83 | 1,064 | 87 | 9 | 1,234 | 9:13 | 8:14 | No |
| 2 | 85 | 1,022 | 82 | 9 | 1,189 | 8:52 | 7:56 | No |
| 3 | 75 | 920 | 76 | 9 | 1,071 | 8:00 | 7:08 | No |
| 4 | 74 | 1,017 | 80 | 9 | 1,171 | 8:44 | 7:48 | No |
| 5 | 84 | 1,040 | 86 | 9 | 1,210 | 9:02 | 8:04 | No |
| 6 | 74 | 1,004 | 84 | 9 | 1,162 | 8:40 | 7:45 | No |
| 7 | 70 | 1,101 | 81 | 10 | 1,252 | 9:21 | 8:21 | No |
| **Module** | **545** | **7,168** | **576** | **64** | **8,289** | **61:51** | **55:16** | |

Spoken blocks: 78. Seven presenter intros, sixty-four main scenes, seven Key Takeaways.

**Corrections to Revision 01's table.** Revision 01 reported the assembled module at about 60.6 minutes "at the faster pace". That figure was wrong: it mixed a main-only total with an assembled label. At one hundred fifty words a minute the assembled module is 55:16, and at one hundred thirty-four it is 61:51. Revision 01 also showed Video 1 at 10.0 minutes, which rounded a figure that sat just below ten. Every lesson in this revision is below ten minutes at both paces, with the longest at 9:21, so the advisory threshold is not reached and no split is proposed.

These counts are text counts. They carry no allowance for pauses, for the voice settings, or for holds between scenes. The real durations come from a voiced build, which is after Gate 2 and is not proposed here.

---

## 5. Decisions this revision proposes

Each needs a person's answer. None has been recorded, and `gate.py` has not been run.

| # | Decision | Proposal | If the answer is no |
|---|---|---|---|
| D1 | Video 3's RAND material and Video 4's housing story are removed | Accept the removal. Neither carried the lesson, and both were outside the twelve-month evidence window. | Reinstating either needs a dated exception and about two minutes of runtime. |
| D2 | Video 6 no longer names the two legal incidents | Accept. Open decision W1-26, whether the programme is content to name them, is unresolved, and the restored exercise uses the scene. | If W1-26 is resolved in favour, the incidents can return in place of part of scene 3. |
| D3 | Video 1 cites one preprint for position and length, and no longer cites Liu 2024 | Accept. The May 2026 preprint is inside the evidence window and covers both effects. | Liu 2024 returns and needs an exception. |
| D4 | Video 2 no longer cites the September 2025 non-determinism figure | Accept. The behaviour is taught from Microsoft's own guidance instead. | The figure returns and needs an exception. |
| D5 | Video 7's counting convention is spoken as a proposal still open for review | Accept as spoken, and settle the convention before the voiced build. | A settled convention replaces the hedge, which is two sentences of narration. |
| D6 | The Five Whys limitation is taught as practice with no citation | Accept. No citation is used, so no date question arises. | A citation is added and dated, and the only one available is outside the window. |
| D7 | Three sources remain outside the twelve-month window and each needs an explicit exception or a replacement | Grant exceptions for all three. See section 4 of `03-Review-notes.md` for what each supports. | Any refused source means its claim is removed; section 4 names what goes with it. |
| D8 | Scene 1 of each video is shorter than the profile's thirty-second floor for a content scene | Accept the warning. The QC asked for short agendas and the floor is a warning, not an error. | The agendas grow back and the presenter plus agenda returns to about seventy seconds. |

---

## 6. What this revision did not touch

The seven topics, the four outcomes and the master sheet. The research briefs, the reconciliation and the source register. The segment yaml files, scene files, built pages and the review package. The pipeline, the profile, the writing references and the rule packs. The gate log, which does not exist, and the gate state, which still shows Gate 1 with no decision. Open decisions W1-11 to W1-26 remain as they were, except that this revision removes the dependency on W1-26 and asks for an answer on the three sources in D7.

---

## 7. Human sign-off

Left blank on purpose. Nobody may complete these rows except the named person.

| Item | Who | Date | Decision |
|---|---|---|---|
| Academic content and lesson designs, Week 1 | Nishchay | | |
| Academic content and lesson designs, Week 1 | Vishnu | | |
| Decisions D1 to D8 | | | |
| Read aloud at pace, all seven | | | |
