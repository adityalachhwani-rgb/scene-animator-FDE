# 03. Review notes: Week 1 narration revision 01

Prepared 22 December 2026. Companion to `01-Gate-1-plan.md` and `02-Gate-1.5-narration.md`. Nothing here is approved.

**What kind of checking produced this.** Everything below is a **text review**: the scripts were read against the project's written rules, the research already in the repository, and the direction from the 22 December meeting. Human read-aloud, academic approval and every gate remain pending. No page, voice, animation, video or subtitle file was produced, and no approval was recorded.

---

## 1. The opening of every video, old and new

For each video: the opening that was stopped in review, why it failed, and the exact first lines now proposed. The presenter intro and the main opening are printed as they would be heard, one straight after the other.

### Video 1. Tokens, Windows and Long Documents

**Old presenter intro.** "Hi everyone. The insurer's chief operating officer says claims are too slow, and the first idea is to hand a model every claim file and ask why."
**Old main opening.** "Before the claim files go near a model, we need three answers."
**The problem.** Both the presenter and the main video assume an insurance engagement before the learner has been told what the topic means. A listener who has never heard of this insurer has no way in, and the main opening cannot be played alone because "the claim files" has no referent.

**Revised presenter intro, first lines.**
> Hello everyone. A language model processes text in small pieces called tokens. A token might be a whole word, part of a word, or a single mark of punctuation.

**Revised main opening, first lines.**
> In this segment, we'll work out how much text fits inside a single request to a language model. We'll see why a model can miss an important detail even when the whole document fits. And we'll end on a decision that comes up in the first week of almost any engagement: send the client's paperwork whole, or choose the pages that matter.

### Video 2. Reasoning, Repeatability and Cost

**Old presenter intro.** "Hello. Once a prototype answers questions about the insurer's claims, the sponsor asks fair questions."
**Old main opening.** "Of those three questions, reasoning comes first, since a reasoning model generates tokens the answer never shows."
**Old agenda line.** "The terms come first, since the arithmetic needs them."
**The problem.** "Of those three questions" refers to something the main recording never said, so it has no independent meaning. The agenda line explains the writer's sequence and gives the learner no objective to aim at.

**Revised presenter intro, first lines.**
> Hi everyone. Some language models spend extra tokens working through a problem before they produce the answer we read. We call those reasoning tokens.

**Revised main opening, first lines.**
> In this segment, we'll compare how language models produce answers, check how often repeated answers agree, and work out what it costs to run the same request several times. We'll also separate two things that are easy to confuse: whether a model is steady, and whether it is right.

### Video 3. Finding the Real Problem Behind a Vague Request

**Old presenter intro.** "Hi. First morning on the insurer's project. The request is one sentence: claims are too slow, and the board wants an AI solution this quarter."
**Old main opening.** "The request holds more than slow claims and the board's deadline."
**The problem.** The lesson opens inside a scenario. "The request" is a dangling reference, and discovery, stakeholder and sponsor are used before any of them is defined.

**Revised presenter intro, first lines.**
> Hello. Client discovery is the work we do to understand what a client actually needs before we decide what to build.

**Revised main opening, first lines.**
> In this segment, we'll prepare for a discovery interview. We'll work out who can explain the problem, turn a vague request into questions we can actually ask, and keep what people tell us apart from what we assume.

### Video 4. From Symptoms to a Testable Hypothesis

**Old presenter intro.** "Hey everyone. After the first conversation, one word keeps coming back in our notes: slow."
**Old main opening.** "Our notes don't say which step of a claim is slow, or what makes it slow."
**The problem.** "After the first conversation" and "our notes" both refer to a conversation the learner never heard. Symptom, cause and hypothesis arrive after the story rather than before it.

**Revised presenter intro, first lines.**
> Hi. When a client reports a problem, the first thing we hear is usually a symptom. A symptom tells us what somebody has noticed, and several different causes could produce the same one.

**Revised main opening, first lines.**
> In this segment, we'll separate what we observed from what we assumed, turn one possible cause into a hypothesis we can test, and decide what to measure before anybody changes anything.

### Video 5. Goal-Oriented Prompting for Agents

**Old presenter intro.** "Hi everyone. Most of us have typed a prompt like this: look at these claim files and tell me why claims are slow."
**Old main opening.** "On this project, we design that prompt, working from what discovery finds in the interviews and reading we do before we build."
**The problem.** The intro opens on a sample prompt, which is an example before the concept. "That prompt" and "this project" both point at something the main recording has not introduced, and goal-oriented prompting is never named.

**Revised presenter intro, first lines.**
> Hello everyone. An artificial intelligence agent is a system that can choose actions to work towards a goal. It can use a tool we have permitted, look at the result, and decide what to do next.

**Revised main opening, first lines.**
> In this segment, we'll write a goal-oriented prompt and judge whether the answer meets the client's need. We'll organise it around three questions. What result do we want? What information and limits should guide the work? And how will we check the result?

### Video 6. Why a Fluent Answer Can Still Be Wrong

**Old presenter intro.** "Hello. A model hands us a tidy summary of the insurer's claims process."
**Old main opening.** "The summary is illustrative, and its three sentences make four statements that all sound settled."
**The problem.** "The summary" is a dangling reference in the main opening, and the sample output arrives before fluency, factual support, hallucination or a reference set has been explained.

**Revised presenter intro, first lines.**
> Hi everyone. Fluency is how naturally an answer reads. Factual support is how well its statements match evidence we can point to.

**Revised main opening, first lines.**
> In this segment, we'll learn how to check a generated answer against verified information. We'll look for statements that conflict with the evidence, statements we cannot support at all, and the important facts an answer quietly leaves out.

### Video 7. Scoring Answers Against Verified Facts

**Old presenter intro.** "Hi everyone. The sponsor reads a few model answers about the insurer's claims and asks a fair question: are these good enough?"
**Old main opening.** "Our answer is one reply about the insurer's claims process."
**The problem.** "Our answer" and "the sponsor" both assume the previous videos were watched in order. Precision and recall are named before either is explained.

**Revised presenter intro, first lines.**
> Hello. We can judge a factual answer by asking two questions. How much of what it says is correct? And how much of what the question needed did it include?

**Revised main opening, first lines.**
> In this segment, we'll calculate precision and recall for a generated answer, compare two versions of a prompt, and decide whether the result is good enough for the use we have in mind.

---

## 2. Where the first example appears in each lesson

The direction is that an example arrives only once the learner knows what to look for in it. This table records where that point now falls, and what is taught before it.

| Video | First example | Scene | Concepts established first | Does the concept survive if the example is deleted? |
|---|---|---|---|---|
| 1 | The token budget: window one hundred twenty-eight thousand, input sixty-two thousand, reserve ten thousand, usage sixty-five thousand | 4 of 9 | Token, context window, maximum output, and why limits are counted in tokens | Yes. Scenes 2 and 3 define every term and scenes 5 to 9 still stand |
| 1 | The insurer's paperwork (the approval rule in the middle pages) | 5 of 9 | All of the above, plus the budget | Yes |
| 2 | The repeated question about a claim letter, four runs of five agreeing | 5 of 9 | Reasoning tokens, the three modes, the effort setting, why answers vary | Yes. The consistency and accuracy distinction is stated in words first |
| 2 | The cost arithmetic | 6 and 7 of 9 | All of the above | Yes. Scene 8 does not depend on the figures |
| 3 | The chief operating officer's request | 4 of 9 | Discovery, stakeholder, executive sponsor, request against agreed outcome | Yes |
| 3 | The rehearsed interview | 8 of 9 | All of the above plus the four question types | Yes |
| 4 | The second-approval hypothesis | 4 of 9 | Observation, told, assumption, symptom, cause, the Five Whys and its limits | Partly. Scene 4 also carries the concept that a written rule cannot prove a delay, so it is not a pure example. Scene 5 would need its first sentence rewritten if scene 4 were cut |
| 5 | The vague prompt | 4 of 9 | Agent, goal-oriented prompting, Goal, Context and Success, fixed task against open-ended work | Yes |
| 5 | The rewritten prompt, then the weak and acceptable answers | 7 and 8 of 9 | All of the above plus context and the two kinds of criteria | Yes |
| 6 | The three-sentence claims summary | 5 of 9 | Factual support, hallucination and its two kinds, verified reference set, checkable statement, likelihood against truth | Yes. Scenes 6 and 7 would need the labels illustrated some other way |
| 7 | One claim traced through both checks | 4 of 10 | Precision, recall, both denominators in words, the pass mark | Yes. Scene 2 explains each denominator in words before any arithmetic |

---

## 3. Compliance with the direction, point by point

| Direction | Where it is met | Check |
|---|---|---|
| Concept named and explained before any client, task, scenario, sample output or number | Every presenter intro. No intro contains a client, a scenario or a digit | Pass |
| Presenter has a genuine teaching role | Each intro defines the lesson's governing term and says why a learner needs it | Pass |
| Main opening meaningful played alone | Every main opens on an explicit agenda naming the subject and the outcome. No "of those three questions", no "that prompt", no "our notes" | Pass |
| Agenda announced once | The agenda is spoken on the opening scene only. The second scene teaches. See the note for Suhani, item S3 | Pass, with a rule conflict logged |
| No definition repeated word for word between intro and main | Checked by six-word overlap across all seven pairs. The only repeats found were removed | Pass |
| Vocabulary defined before it does work | Checked per lesson in section 2 | Pass |
| No dangling references, scene labels, lists read aloud, production comments or research-report paragraphs | Checked against the project's rule packs, which found no hits | Pass |
| Ends on the last teaching point, with one recap titled exactly "Key Takeaways" | No summary scene in any main narration. One recap per lesson, titled Key Takeaways | Pass, and the generator still says "Key principles". See item S2 |
| Intro and outro about thirty seconds, 65 to 88 words | All fourteen fall between sixty-nine and eighty-eight words | Pass |
| About an hour of main content | 8,128 words, about 60.7 minutes at the slower pace | Pass |
| Timings reported with intro and outro included, lessons near or over ten minutes flagged | `01-Gate-1-plan.md` section 2, with named trim options | Pass |
| No measured runtime claimed | Every figure is labelled an estimate from a word count | Pass |
| Only the supplied facts about the client | Section 5 below | Pass |

---

## 4. Source and decision log

### 4a. What kind of source check this was

The research in this repository was carried out on 18 December 2026 and the Microsoft product pages were re-read on 16 December 2026, both within the project's six-month product window. **No new web retrieval was performed in this pass.** The audit below is documentary: every source was checked against the dates already recorded in `animated-video/plan/source-register.md` and in the segment source attributions, and the windows were applied as of the review date of 22 December 2026. The project's own rule (open decision W1-19, and `CLAUDE.md` section 9) is that fast-changing facts are re-read on the recording date, which has not been set. Access dates alone are not treated as establishing recency.

### 4b. Sources outside the twelve-month evidence window, as of 22 December 2026

The window opens on 22 December 2025. Six sources used in the revised narration fall outside it. Each needs a decision: keep as a dated foundational source, replace, or record an exception. **No exception has been granted here.**

| Source | Date | Used in | Why it is still used | Recommendation for the reviewer |
|---|---|---|---|---|
| Liu et al., "Lost in the Middle", Transactions of the Association for Computational Linguistics | 2024 (preprint 2023) | Video 1 scene 5 | The foundational result on where a fact sits in a long input. Narration gives the year and says the work describes the models of that time | Keep as dated foundational evidence. The narration already limits the claim |
| Positional failures preprint, arXiv 2605.23170 | 22 May 2026 | Video 1 scene 6 | Inside the window; listed here because it is the newer counterweight to Liu | No action. Narration says it has not been peer reviewed |
| Horace He, Thinking Machines Lab, on nondeterminism | September 2025 | Video 2 scene 4 | The only retrieved demonstration of temperature-zero variation at scale. Narration gives the date and says it was an open model | Keep as a dated demonstration, or replace if a source inside the window can be found |
| RAND Corporation, root causes of AI project failure | 13 August 2024 | Video 3 scene 6 | The only retrieved evidence on misunderstood problems, with a stated population of sixty-five practitioners. Narration says it reports experience and does not measure frequency | Keep as dated foundational evidence, or drop the scene entirely: the lesson stands without it |
| Huang et al., hallucination survey, Harbin Institute of Technology and Huawei | 2023, revised November 2024 | Video 6 scene 2 | The source of the two-kind split that the whole evaluation sequence rests on | Keep. It is a definition, not a current-conditions claim |
| FActScore, EMNLP 2023 | 2023 | Video 6 scene 5 | The origin of splitting an answer into checkable statements | Keep as a method origin. The revision removes the fifty-eight percent figure, which described biographies and the models of that year |
| EIOPA opinion on AI governance | 6 August 2025 | Video 7 scene 8 | The supervisory position that no numeric pass mark is set. Narration gives the date | Keep. Regulatory baselines are stable, and the date is spoken |

Also carried over from the existing register and unchanged: the Five Whys critique in BMJ Quality and Safety (2017) is no longer cited by name in the revision, because the narration now states the limitation as practice with the method's origin given. If the reviewer wants the citation restored, it belongs in Video 4 scene 3.

### 4c. Sources dropped in this revision

| Source | Was used in | Why it is gone |
|---|---|---|
| Chroma, "Context Rot" (July 2025) | Video 1, earlier draft | Already removed in Draft 1.1. The May 2026 preprint covers the length effect with a source inside the window |
| The published range of context windows and output caps across models | Video 1 scene 5 | Removed under the direction to avoid model range surveys. The lesson now uses one illustrative window and tells the learner to read the limits for their own deployment |
| FActScore's fifty-eight percent figure | Video 6 | Removed. It measured biographies written by the models of 2023 and taught nothing the method itself does not |
| NAIC adoption map count | Video 7, earlier draft | Already removed in Draft 1.1. The count changes and was not re-verified from a primary page |

### 4d. Facts to re-read on the recording date, carried forward unchanged

Model limits, reasoning effort values and defaults, Microsoft Foundry feature status, the data privacy page, and the Local AI Incubation blog figures. These are open decision W1-19 and are not resolved by this revision.

### 4e. Open decisions, unchanged

W1-11 (video count), W1-12 (the four question types have no outside taxonomy), W1-13 (the sheet's phrase "discovery as meta-prompting" is still not narrated), W1-14, W1-15, W1-16 (no verified source for reference set size, so no size is stated), W1-17 (the counting convention, which the revision keeps and now states aloud in Video 7 scene 4), W1-18, W1-19, W1-20 (pronunciation, including Amarsingh), W1-21, W1-22, W1-23 (sheet proposals P1 to P6), W1-24, W1-25, W1-26 (naming the court case and the policy withdrawal).

### 4f. Comparison with the master sheet

`python module-animator/scripts/intake.py check --profile fde FDE/week1/module-inputs.md` returns zero errors. `module-inputs.md` matches the Week 1 row of `FDE_Program_Structure.xlsx`, which was not opened for editing and was not modified. One wording discrepancy is worth the reviewer's attention and is listed as change C10 in the plan: the sheet's outcome 1 names "hybrid models", and the revised Video 2 teaches direct, reasoning and configurable modes, treating "hybrid reasoning model" as one vendor's label rather than a third kind of model.

### 4g. AINP materials

The reset asks that the referenced AINP materials be checked if they are accessible. **They are not in this repository and were not reviewed.** What exists is `module-animator/profiles/ainp_sample/`, which holds three pipeline configuration files (`profile.yaml`, `research-prompt.md`, `writing.md`) and no course, lesson or narration content. There is no AINP unit folder, plan, script or video here. No claim is made about AINP content.

---

## 5. Facts about the client, and what stays illustrative

Only these are treated as supplied: a mid-size general insurer; its chief operating officer says claims are too slow; complaints are rising; the regulator has begun asking questions; the board wants an artificial intelligence solution this quarter; the request carries no measurements, no process detail and no named owner.

Everything else about the insurer is labelled illustrative in the spoken text and is listed here so a reviewer can confirm internal consistency across the seven lessons.

| Illustrative item | Introduced in | Reused in | Consistent? |
|---|---|---|---|
| A rule that claims above a set amount need a second approval | Video 1 scene 5 | Video 4 scene 4, Video 5 scene 5 | Yes. The amount is never stated, and the rule is never treated as evidence of a delay |
| Token budget: window one hundred twenty-eight thousand, instructions two thousand, document sixty thousand, reserve ten thousand, reply three thousand | Video 1 scene 4 | Video 2 scenes 6 and 7 | Yes. Video 2 reuses the same sixty-two thousand input and three thousand reply |
| Illustrative rates: two units per million input tokens, eight per million output | Video 2 scene 6 | Video 2 scene 7, Video 7 scene 10 | Yes. Zero point two zero four units is carried through |
| A claim letter with a receipt date, asked about five times | Video 2 scene 5 | Not reused | Yes |
| The rehearsed sponsor interview and its replies | Video 3 scene 8 | Not reused | Yes. Every reply is announced as invented, and no number is produced |
| The hypothesis that claims wait at a second approval, confidence low | Video 4 scene 4 | Video 4 scenes 5, 7 and 9 | Yes. Never reported as a finding |
| The three-sentence claims summary, with the fraud panel statement | Video 6 scene 5 | Video 6 scenes 6 and 9 | Yes |
| A reference set of four verified facts | Video 6 scene 6 | Video 6 scenes 7 and 9 | Yes. Distinct from Video 7's set of ten, and both are announced as illustrative |
| A reference set of ten verified facts, scored at seventy-five and sixty percent, then seventy-eight and seventy | Video 7 scenes 4, 5 and 7 | Video 7 scenes 6, 9 and 10 | Yes. Video 7 scene 10 states that its ten test questions are unrelated to the ten verified facts |

No claims processing time, complaint figure, root cause, financial loss, process owner or document content is stated as a fact about the insurer anywhere in the package.

---

## 6. Note for Suhani: rules that push the script back

These are the places where the pipeline, as it stands today, would pull an approved script back toward the design the meeting rejected. **None of them has been changed, and nothing in `module-animator/` was touched.** Each needs a decision and then an edit by whoever owns the pipeline.

| # | Where | What it currently says | Why it conflicts | Suggested change |
|---|---|---|---|---|
| S1 | `module-animator/references/intro-outro.md`, design principle 1.5 | "One worked example, named once. The video's running example appears in the intro to anchor the topic and in the outro as the known half of known to unknown." | This is the rule that produced seven case-first intros. The new direction forbids any client, scenario, sample output or number in the intro | Restrict the running example to the outro's known-to-unknown half, and state that the intro defines the concept and nothing else |
| S2 | `module-animator/references/intro-outro.md` lines 9 and 68, `scripts/intro_outro.py` line 243, `assets/outro-example.yaml`, `assets/individual-segment-plan-template.md` section 13 | The recap is called "Key principles" throughout. The generator reads `c.get("slide_title", "Key principles")`, so the title is **configurable per outro** and "Key principles" is only the default | The direction names the recap title exactly: Key Takeaways | No code change is strictly required: setting `slide_title: Key Takeaways` in each `outro_slide/outro.yaml` is enough to retitle the seven Week 1 outros. For consistency the default in `intro_outro.py` line 243, the two lines in `intro-outro.md`, the comment in `outro-example.yaml` and the plan template's section 13 heading should change too, so the next unit does not inherit the old title |
| S3 | `module-animator/references/writing.md`, "Agenda and summary narration" | "The agenda narration continues the gap the cover opened and says why the segment takes its points in that order." | Explaining the order of points is exactly what produced "The terms come first since the arithmetic needs them", which the meeting rejected. An agenda should name the subject and what the learner will be able to explain, do or decide | Replace with a learning-objective rule. Note that the revised scripts put the spoken agenda on the opening scene and let the agenda scene teach, which the current rule does not anticipate |
| S4 | `module-animator/profiles/fde/writing.md`, "The shape of an explanation" | The suggested order begins "the business situation, the question it raises, the definition" | Business situation first is case-first by default. The file does say the order is not forced, so this is a default rather than a requirement | Reorder the default for conceptual lessons: definition and why it matters, then the situation, then the worked example |
| S5 | `module-animator/profiles/fde/profile.yaml`, `limits.wpm: 150` | Runtime estimates use one hundred fifty words a minute | The Draft 1.1 pages voiced at about one hundred thirty-four words a minute at the profile's Edge voice and rate of minus ten percent, so estimates run about ten percent short | Either lower the planning figure or record both. This is a reporting accuracy issue, not a narration one |
| S6 | Not a conflict, for information | `check_animate.py` already refuses a `summary` scene when `intro_outro` is on, so the outro is the only recap | The "no second recap" direction is already enforced | No change needed |

**No automatic rendering risk was found.** Nothing in the pipeline builds a page, a voice track or a video without an explicit command, and `gate.py` still blocks export until Gate 2. The one thing to keep in view is that `build_scenes.py` reads `segment{N}.yaml`, so narration only reaches a build when somebody copies it there.

### How an approved script could feed rendering without further rewriting

Not implemented in this task, and offered as a proposal only.

1. The narration in `02-Gate-1.5-narration.md` is already one paragraph per scene, in scene order, with the layout named in each scene heading. A small script could read this file and write the `narration:` field of each slide in the matching `segment{N}.yaml`, leaving `cues`, `beat`, `sources` and every visual field untouched.
2. Because the builder requires the joined `cues` to equal the narration exactly, the cue lines would then need resplitting. That is the only manual step, and it is mechanical: split the new paragraph at the same points the old one used wherever the sentence survives, and write new beats only where the sentence changed.
3. The presenter intros would go to `intro_outro/Segment{N}_intro.txt` unchanged, and the Key Takeaways text to `intro_outro/outro_slide/outro.yaml` as four cards plus the voice-over.
4. Nothing should be copied anywhere until the narration has been approved, because every copy creates a second place where the words live.

---

## 7. Coordination with existing work

| Item | State on 22 December 2026 | Action taken |
|---|---|---|
| Branch | `fde/week1-pilot` | Not changed, not committed, not pushed |
| Uncommitted files at session start | The two instruction documents, seven built `Segment{N}_video.html` pages, and `draft-1-review.zip` | All left untouched |
| Work by Suhani Talreja | The three oldest commits in the repository (9 December 2026, the initial commit and two readme commits). No file dated after 18 December carries her changes, and no branch, stash or working-tree file diverges | Nothing to reconcile. No divergent files found |
| Newer revisions than `draft-1-review/A-narration-review.md` and `B-intro-outro-review.md` (both 21 December, 19:02) | Yes. The segment YAML files and built pages were revised later the same evening, up to 19:57, as Draft 1.1. **The review package in `draft-1-review/` is one draft behind the built videos** | The audit in section 1 uses the later Draft 1.1 text from the segment YAML files, not the review package |
| Gate state | `gate.py status`: gate 1 no decision, gate 2 no decision, pilot none chosen, release not recorded, research briefs complete. No `gate-log.md` file exists | Unchanged. No gate command was run except `status` |
| Gate 1.5 | Does not exist anywhere in the pipeline. `gate.py` knows four gates: 1, 2, pilot, release. There is no code, log or check for a Gate 1.5 | Reported, not implemented. The manual stop in this task is honoured regardless |
| Files written by this task | `FDE/week1/narration-revision-01/01-Gate-1-plan.md`, `02-Gate-1.5-narration.md`, `03-Review-notes.md`. Markdown only | Three new files. Nothing else was created, edited, moved or deleted |

---

## 8. Reviewer checklist

One row per question. Tick, or write what should change. The last column is yours.

### 8a. Per video

| Video | Intro teaches the concept before any case | Main opening works played alone | Agenda names the subject and the outcome | Vocabulary lands before it is used | Example arrives at the right moment | Ends on the last teaching point | Key Takeaways add nothing new | Comments |
|---|---|---|---|---|---|---|---|---|
| 1. Tokens, Windows and Long Documents | | | | | | | | |
| 2. Reasoning, Repeatability and Cost | | | | | | | | |
| 3. Finding the Real Problem Behind a Vague Request | | | | | | | | |
| 4. From Symptoms to a Testable Hypothesis | | | | | | | | |
| 5. Goal-Oriented Prompting for Agents | | | | | | | | |
| 6. Why a Fluent Answer Can Still Be Wrong | | | | | | | | |
| 7. Scoring Answers Against Verified Facts | | | | | | | | |

### 8b. Across the module

| # | Question | Yes / No | Comments |
|---|---|---|---|
| 1 | Is each lesson intelligible to somebody who watches it on its own? | | |
| 2 | Does any sentence make you stop and work out what the speaker meant? Record the video, the sentence and your proposed wording | | |
| 3 | Is the insurer used only where it teaches something? | | |
| 4 | Are all four learning outcomes taught at the depth Week 1 needs? | | |
| 5 | Do the ten proposed changes C1 to C10 in the plan have your agreement? | | |
| 6 | Should Video 5 take the proposed title, Goal-Oriented Prompting for Agents? | | |
| 7 | Is the short agent explanation in Videos 2 and 5 the right amount, given the mentored session? | | |
| 8 | For each of the six out-of-window sources in section 4b: keep, replace, or record an exception? | | |
| 9 | Are you content to name the court case and the policy withdrawal in Video 6? (W1-26) | | |
| 10 | Is about sixty-nine minutes assembled acceptable, or should the three flagged lessons be trimmed? | | |
| 11 | Should the pipeline changes S1 to S5 be made, and by whom? | | |
| 12 | Anything that should be taught in Week 1 and is not here? | | |

### 8c. Still to be done by people, in this order

1. Read every script aloud. The text review cannot hear a sentence that reads well and sounds wrong.
2. Return edits, marked in `02-Gate-1.5-narration.md`.
3. Edits applied to that file first, and to nothing else.
4. Academic approval of the plan, recorded as Gate 1 by the owner's own instruction.
5. Approval of the narration, as Gate 1.5, which does not exist in the pipeline and is a human decision only.
6. Only then: specs, visuals, voice, pages and export, each through its existing gate.
