# Week 1 academic QC checklist

Planning-stage academic review, 18 December 2026. The full tracker is `animated-video/qc-tracker.xlsx` (72 parameters per video, seven videos, existing columns; AO Comments blank). Statuses in the tracker: planning-stage rows that scripts checked are "Auto-checked, human review pending" with an observation; every other row is "Not tested". No row is Pass. Visual playback, voice synchronisation, animation rendering and MP4 export are not tested because nothing has been built.

## Tracker status

| Status | Rows |
|---|---|
| Auto-checked, human review pending | 105 (15 parameters per video) |
| Not tested | 399 |
| Pass | 0 |

Automated parameters filled: alignment with the sheet, outcome coverage, topic and subtopic coverage, repetition, terminology, descriptive names, source availability, dates, numerical accuracy, real versus illustrative cases, provenance, consistency across scenes, duplicate narration, internal commentary, runtime.

## Historical QC feedback applied

| Safeguard from `stakeholder-feedback.md` | How this package applies it | Status |
|---|---|---|
| Define concepts without one company; name companies only as sourced examples | Videos 1 to 7 define terms in scene 3 without a company; the court case and consulting report are named as sourced cases (S29, S30) with dates | Planned; human review pending |
| Every reference carries a named, dated source; no count of people without a named source | Every figure in the plans carries population, date and source (source-register.md); the RAND count is named with its publisher (S15) | Checked in the plans; human claim check pending |
| Say associated with or reported unless a source shows cause | Preprint and blog findings are narrated as reported by named authors; the position effect is stated as dependent on model and filler | Checked in narration review; human review pending |
| No planning or internal language in narration | fde_internal pack, production vocabulary and generic-source scans: 0 hits | Auto-checked: pass of the linter, not a Pass in the tracker |
| Structured visuals with a reading order; decision visuals show their criteria; loops for iterative ideas | Plan section 8 and section 9 give the picture, order and phases for every scene; Videos 3, 4 and 7 use flow layouts | Planned; frame review not possible until production |
| A figure states what it measures, over what and from where | Each narrated number names its population or labels itself hypothetical | Checked in narration review |
| Recency windows | Product window 18 June 2026; evidence window 18 December 2025; flagged sources listed in W1-18 | Done in the register; reviewer decides |
| Cover the layers an engineer meets; show stages before the whole | Video 5 names the platform vocabulary of a call; reveal sequences show each step before the whole | Planned |
| Expand terms on first use | Scene 3 of each video defines its terms before use | Checked in plans |
| Testing and evaluation complement each other | Video 6, scene 9, from S26 | Planned; wording note: the source says separate and coupled |
| Practical steps: who, when, what | Video 7, scene 8 gives review before an answer leaves our hands | Planned |
| Never map a case to a week; no case-selection language | No week is named in narration; the insurer case is the sheet's | Checked by linter and plan_check |
| Tie outcomes to measures, labelled illustrative or sourced | Worked examples are labelled hypothetical or illustrative | Checked in plans |
| Disconnected narration, no coherent story | One insurer storyline across seven videos (educational-storyline.md); each plan's sections 5 and 7 give the reason between scenes | Planned; human review pending |
| Repeated explanations | Scope lines assign each idea to one video; linter finds no duplicate openers | Checked; human review pending |
| Animation was the strength: keep it | Reveal sequences of two to four phases per scene; no animation built yet | Not tested |

## Review checklist for the academic owner

- [ ] Seven-video structure (W1-11)
- [ ] Question types as stated practice (W1-12)
- [ ] Counting convention in Video 7 (W1-17)
- [ ] Sources before their windows (W1-18)
- [ ] Sheet proposals P1 to P6 (W1-23)
- [ ] Hands-on owner confirms vocabulary and tools (W1-25)
- [ ] Gate 1 recorded by a person with `gate.py record` (not done here)
