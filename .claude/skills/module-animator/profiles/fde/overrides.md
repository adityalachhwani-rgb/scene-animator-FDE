# FDE scoped overrides (PROPOSED, pending academic confirmation)

Status: **proposal**. Nothing in this file is approved. It records where shared or earlier guidance contradicts itself for FDE
work, the resolution this project proposes, and what is still a person's decision. It edits no shared reference, no other
profile and no earlier segment.

## Scope: when this file applies

It applies only to a segment whose spec says `narration_schema: fde-narration-1` (the profile's `narration_modes`). A segment
without that line keeps the legacy frame, rules and checks unchanged: cover, agenda, content, summary, 70-character cues.
Other profiles (AINP) never read this file. Where this file and a shared document disagree **for a schema-mode segment**, this
file wins. Where they disagree for anything else, the shared document wins.

CLAUDE.md had one edit in Prompt 2A (23 December 2026): a mandatory-read pointer paragraph in section 3 to this file, the active-input manifest and the script design principles. Its rules are otherwise unchanged, so section 5 (scene frame) and section 7.1 (cues are subtitle lines) still describe the legacy mode; this
file is listed by `python module-animator/scripts/profile.py fde --context`, which CLAUDE.md section 3 tells every run to read.

## Conflicts and proposed resolutions

| # | Conflict (where it comes from) | Proposed resolution in schema mode | Status |
|---|---|---|---|
| O1 | Frame: `SKILL.md` step 4, `references/segment-planning.md` and `check_animate.py` require scene 1 `cover`, scene 2 `agenda`, last `summary`. The Week 1 reset removes standalone cover, agenda and summary scenes. | No mandatory `cover`, `agenda`, `summary` or `landing` scene. The spoken goal is folded into the first teaching scene. A brief title treatment is allowed inside a teaching scene (`title_treatment: true`). | Proposal |
| O2 | `references/writing.md` "Agenda and summary narration": the agenda says why the segment takes its points in that order. The 22 December review rejected ordering sentences. | The ordering rule is not applied. The first teaching scene states the goal in plain language once, and the presenter intro is not repeated. | Proposal; Suhani to confirm the shared rule stays unchanged for AINP |
| O3 | Cue length: `check_script.py` and `build_scenes.py` (`MAXCH = 70`) treat one cue as one subtitle line of 70 characters or fewer. `script-design-principles.md` Part 0 rule 3 sets 15 to 60 words per cue, and rule 11 says the 70 limit applies to subtitle frames only. | A cue is an authored unit of 15 to 60 words (two to five sentences). Displayed subtitles are separate caption frames of at most 70 characters, each with a parent cue ID. A cue is never cut to meet 70. | Proposal |
| O4 | Runtime floor: the profile sets no floor (`segment_minutes: [0, 12]`, "length follows the topic"). `script-design-principles.md` rule 1 requires at least 8 minutes of speech and rule 2 at least 130 words per scene. | **Not resolved.** The checker reports every figure against all three (8 minute speech minimum, 10 minute advice, 12 minute ceiling) and does not choose. A person decides the baseline and the runtime scope before sign-off. | Open decision |
| O5 | Pace: the profile uses 150 words a minute. The guide uses 2.4 words a second (144 a minute) for planned duration. The Draft 1.1 voiced pages ran at about 134 a minute. | Planned duration is `words / 2.4 + 0.3` seconds per cue, rounded up to a tenth, with more for visual actions and dense scenes. Measured speech time is recorded separately and never replaces it. Reports show main and assembled durations separately. | Proposal |
| O6 | Length by multiplying: the guide (rule 4) says a rewrite is about three times the original. | Not applied. Developed prose is never tripled to fill time. Length follows the teaching. | Decided by the reset request |
| O7 | Outro title: `references/intro-outro.md` and `SKILL.md` default to "Key principles". | One separate animated outro titled exactly `Key Takeaways`, set per outro with `slide_title`. The checker rejects any other title, and rejects a second recap. | Proposal |
| O8 | Presenter and outro length: `intro_outro.py` lints 65 to 88 words. Guide rule 2 sets at least 130 words per scene. | The 65 to 88 word format is kept for the presenter script and the outro as a **separate** format. The 130 word minimum is applied to main teaching scenes only. | **Pending confirmation** of how the main-scene minimum applies |
| O9 | Anchoring: `SKILL.md` and CLAUDE.md section 7.2 anchor motion to a subtitle line with `h.seg(lineIndex, ...)`. | `h.seg` keeps working and now indexes the authored cue. Finer timing uses the cue's `anchor` phrase. A storyboard, not the old layouts, decides what moves. | Proposal |
| O10 | Content scene cap: the cap counts the cover. | In schema mode the cap (`content_scenes_max`) counts teaching scenes only. | Proposal |
| O11 | Gate names: `gate.py` and CLAUDE.md section 4 know four gates. | `gates.workflow: fde-v2` adds Gate 1.5 (exact narration, presenter intro and Key Takeaways included) and a storyboard review between Gate 1 and the pilot. | Proposal for this project |

## What this file does not decide (needs a person)

1. Which runtime baseline applies: the 8 minute speech minimum, the profile's no-floor rule, or a figure the academic owners set (O4).
2. Whether the 130 word scene minimum applies to the presenter and outro as well (O8).
3. The pace used for planning: 150, 144 or the measured 134 words a minute (O5).
4. W1-23 / P1: whether Videos 6 and 7 map to outcome four through the conceptual topics, or whether any hands-on item belongs in a video. No hands-on item is converted into an approved conceptual topic.
5. The counting convention for precision and recall, evidence freshness exceptions, recording-date product checks and pronunciations (W1-19, W1-20, W1-26) all stay open.
6. Curriculum coverage check for the next editorial review: the lessons must introduce an agent, explain why a goal, context, constraints and success criteria help guide an agent, and distinguish an agent, a model call and a programmed branch.

## Voice and review separation

Narration, visuals and subtitles are separate artefacts: the narration schema (`narration-schema-v1.yaml`) holds words, cue IDs,
moves, beats and phrase anchors; a later approved storyboard holds screen wording and visual state; captions are derived frames.
No document title, filename or earlier draft is an approval. Only a row in the gate log, written by `gate.py` on a named
person's explicit instruction and bound to a digest of the inputs reviewed, is an approval.

## Working decisions, Prompt 2A (23 December 2026)

Working decisions for planning only. They are not stakeholder approvals and settle nothing until the academic owners decide (G1-01 to G1-15 in `FDE/week1/academic-revision-03/10-Stakeholder-Decisions.md`).

- O4: main speech target 8 to 10 minutes per video, 12 minutes the ceiling. Never pad.
- O5: planning pace 2.4 words a second (144 a minute), so main narration is about 1,152 to 1,440 words.
- O8: the 130 word minimum applies to main teaching scenes only. The presenter intro and the animated outro (titled Key Takeaways) are separate assets of 65 to 88 words each.

## Working decisions, Prompt 2A.1 (23 December 2026)

Planning only, not stakeholder approvals. The first teaching scene explains the mechanism and why it matters, grounded in a learner need, risk or constraint; a new analogy is optional after the explanation; the design guide's ground cue is read as satisfied by that need, risk or constraint. This reading is put to the academic owners as G1-16 and no exemption from the design guide is claimed. The last teaching scene bridges into the separate Key Takeaways asset (G1-17). fde-v2 Gate 1 validates the explicitly selected academic package through `academic_package.py` and does not call `plan_check.py`.


## Proposed FDE override O9 (G1-16, 23 December 2026): ground cues and the running example

PROPOSED. Not approved; it takes effect for generation only if Gate 1 records G1-16 on a named person's instruction. The shared design guide (`script-design-principles.md`, rules 7 and 9: a ground cue names the running example) is not edited. For FDE units, when approved:

1. The presenter introduction, every scene before the case enters, and the closing bridge are not required to name the MLS running example. The presenter names the topic and the decision.
2. The first teaching scene explains the mechanism and why it matters, grounded in a learner need, risk or constraint. A new analogy is optional after the explanation.
3. No story, invented person, generic object, analogy, agenda or case is forced into an opening; no rhetorical-question opening; the case enters at the scene the plan names, and its first mention and first worked use are stated in the plan.
4. The last main scene lands on an applied decision and bridges to the separate Key Takeaways asset without repeating it; there is no summary scene.
5. Previously rejected patterns (case-first openings, analogy-first openings, repeated cards, duplicate summaries) are not authoring examples and may not return.
