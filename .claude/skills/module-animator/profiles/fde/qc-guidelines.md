# FDE QC guidelines

These guidelines are loaded for every FDE unit (`python scripts/profile.py fde --context` lists them). Workers read them while writing; the reviewer reads them at Gate 2. The reusable parameters live in `qc-parameters.yaml`, and `scripts/qc_tracker.py` turns them into the tracker.

## 1. What QC is for here

QC protects the learner from the failures the program's reviewers have already found. Every item below traces to a recorded observation in `FDE/program-documents/stakeholder-feedback.md`. A new observation from a reviewer becomes a new line here and, where a script can catch it, a new rule in `scripts/narrationrules.py` or `scripts/check_animate.py`.

## 2. Automated checks and human review

Two different things, and the tracker keeps them apart.

- Automated checks (`check_animate.py`, `verify.py`, `intake.py check`, `plan_check.py`, `gate.py`) find what a script can find: banned phrases, dashes and digits in narration, runtime outside the limits, a missing file, a logo in the background, an unlisted source, a missing gate record.
- Human review judges what a script cannot: whether the explanation is correct, whether a diagram means anything, whether an icon sits where it should, whether the voice sounds right, whether a source says what the narration says it does.

Rules for the tracker:

1. Every row starts as **Not tested**.
2. A script may set a row to **Auto-checked, human review pending** at most. It never writes Pass.
3. Pass is written by a reviewer who did the human part. A row marked [H] stays Not tested until someone has watched, listened or read.
4. Never mark an item Pass because nothing was found. Mark it Not tested.
5. QC Observation says what was seen, with a timestamp or scene where it applies. Action Items says what changes. AO Comments is left blank for the academic owner.
6. Do not mark Audio or Technical items tested before the voice and the MP4 exist. In the HTML-only stages they stay Not tested.

## 3. The seven categories

Curriculum, Research and factual, Narration, Visual, Audio, Technical, Approval and handover. The parameters of each are in `qc-parameters.yaml`.

## 4. Safeguards from earlier reviews

Each safeguard is a standing instruction to the writer and the reviewer.

**Curriculum**
- Define the FDE role without leaning on one company's version of it. Name the company only as one example, with a source.
- Do not draw a linear picture of an idea that is iterative. Show the loop.
- Reasoning about a scenario is a worked example, not a rule. Do not write "must" or "always" for characteristics the sources call typical.
- Name a technique and say where it comes from before using it. Say what it is for in one sentence (for example, asking why repeatedly is a way to get past a symptom; the number of times is not fixed).
- Give a concrete example for a baseline and for a success metric whenever either is introduced.
- Stages and examples must teach the learning outcome, and the runtime must fit the topic. Do not shorten a topic to hit a number, and do not stretch it to fill one.
- Do not repeat an idea in the same video or restate the previous video's explanation. Build on it in a sentence.
- Tie every capability change to an enterprise challenge, and every claim about benefit to a business measure.
- Cover the layers a delivery engineer meets: cloud, application engineering, integration, and AI capability, not the model alone.
- Evaluation and testing are complementary. Never imply that one replaces the other.
- Give reliability, human oversight, continuity and fallback practical depth, with what a person does and when.

**Research and factual**
- Every statistic, study, count and named incident has a named, dated source in the segment plan and the source register. If the source is missing, the claim goes.
- Do not state a causal conclusion a source only suggests. Say "associated with" or "reported".
- Do not cite a number of people interviewed, surveyed or observed unless the source says it, and attribute it by name.
- Sources for changing technical and product facts fall inside the product window, and adoption evidence inside the evidence window. A source older than the window needs its justification in the register.
- Incidents: dates, scope and recovery come from the operator's own statement or a primary report. Keep what happened apart from what we learn from it. A past approval of an incident for one video does not carry to another; verify again.
- Separate documented cases, illustrative examples and hypotheses on screen and in speech. Never present an illustration as something that happened.
- Do not suggest a list is complete when it is a sample (the five industries are examples, not the only industries).
- A set of constraints or a checklist the program invented is labelled as the program's, not an industry standard.

**Narration**
- One storyline per video: a business situation, the question it raises, the concept that answers it, a worked example, a close that points forward. Scenes connect by a stated reason, not by position.
- No planning language: no mention of other videos, webinars, orientation, reviewers, the curriculum, case selection, week numbers of other units, "the next video", or why a video is short or long.
- Do not map a case to a week.
- Use "we", numbers spelled out, no dashes, no contrastive constructions.

**Visual**
- The template is the blue-and-white one, logo-free, with the copyright line kept.
- Right-hand visuals are structured, with an obvious reading order; an ambiguous comparison gets labelled axes or labelled sides.
- A figure on screen has a label that says what it measures, over what, and from where.
- Check alignment of icons, text boxes and connecting lines frame by frame. A stray line or a misplaced icon is a defect.
- Do not show a decision visual that decides nothing ("choosing what to build" with no criteria).
- A multi-stage idea shows each stage separately before it shows the whole; do not group stages that the learner must tell apart.
- Terms such as continuous integration and continuous delivery are shown with their expansion and one line of meaning when first shown.

**Audio and technical**
- Pronunciation of RTO, RPO, API, CI/CD, MCP and product names follows the pronounce map in `writing.md`.
- No MP4 or SRT before Gate 1 approval, and no hand-over before Gate 2.

## 5. Where QC happens

| Moment | Who | What |
|---|---|---|
| While writing | the worker | Run `check_animate.py` and `verify.py` on every spec; fix every error and read every warning. |
| After the pilot video (after Gate 1) | the reviewer | Review one built video against the tracker rows marked [H] for narration and visual. Decide whether the plan works before the rest are built. |
| Gate 2 | the academic owner | Build the tracker with `qc_tracker.py build`, fill it from the automated results and a human pass over every video, and decide. |

An automated pass is evidence, not approval.

## 6. Using the tracker

```
python module-animator/scripts/qc_tracker.py build --profile fde --videos "Video one title|Video two title" --out FDE/week1/animated-video/qc-tracker.xlsx
python module-animator/scripts/qc_tracker.py check FDE/week1/animated-video/qc-tracker.xlsx
```

Columns, exactly: S.No., Category, QC Parameter, Video, Status, QC Observation, Action Items, AO Comments. Statuses: Not tested; Auto-checked, human review pending; Pass; Fail; Needs rework; Not applicable. The `check` command confirms the columns and that no row is Pass without an observation. It cannot confirm that a person did the review.
