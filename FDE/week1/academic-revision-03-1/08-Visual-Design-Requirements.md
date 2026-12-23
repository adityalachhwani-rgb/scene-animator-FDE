# 08. Visual design requirements

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

These requirements guide the later storyboard phase. They contain no slide design, layout, coordinates or scene code, and the visual teaching purpose of each scene is in the individual plans (field I).

## 1. Requirements

- Teach concepts through meaningful visual change: a change on screen must show a relationship, a process or a calculation, not decorate.
- Reveal progressively, aligned to the spoken explanation: an element appears when its cue names it, never before and never long after.
- One primary teaching action per narration beat.
- Show relationships and mechanisms (limits as regions of a window, flow of a loop, branching causes), not lists of words.
- Show worked calculations progressively, line by line, with every operand visible.
- Comparisons use the same variables on each side and label both axes or sides.
- Reduce text: a label is a word or short phrase; a sentence on screen needs a reason.
- Use diagrams, flowcharts and timelines where the content has structure; a table only when it has three columns or fewer and large type.
- Clear hierarchy and spacing; the eye path matches the reading order of the explanation.
- No stock layout is chosen because it is available; the layout follows the scene's teaching purpose.
- No repeated three-column cards across scenes or across videos.
- No dense or unreadable table.
- No decorative animation without an instructional purpose.
- Keep clear of the subtitle band and the presenter picture-in-picture area (bottom right); the storyboard records the clearance for every scene.
- Approved brand styling only: blue and white, logo-free background, the approved copyright line, colours from the template palette; red, green and yellow only for stop, success and warning.
- No unnecessary GL logos.
- Exactly one Key Takeaways outro per video, and no other summary scene.

## 2. Existing rendering components

| Component | Verdict | Reason |
|---|---|---|
| Helper kit in the project template (tile, pill, docCard, icons, arrows, draw-in, head) | Keep as primitives | Neutral building blocks that carry no layout |
| Layouts flow, timeline, artifact, two_number, stat_hero | Keep selectively | Useful where the scene's purpose is a process, a sequence, a document or a single sourced number |
| Layouts table, two_card, grid_2x2 | Use sparingly after redesign | Easily become dense or repetitive; allowed only with the comparison rules above |
| Layouts three_column, bullets, numbered_list | Redesign or retire for teaching scenes | Over-used in earlier videos; they encourage lists of text |
| Layouts cover, agenda, summary, landing | Not used in schema mode | No mandatory frame scenes (override O1); the outro is a separate asset |
| Player-drawn title block | Keep | Unchanged brand rule |
| Subtitle band and presenter picture-in-picture | Keep and protect | Clearance is a storyboard field |

## 3. Scene visual purposes at a glance

| Video | Scene | Visual teaching purpose |
|---|---|---|
| 1 | s1 | The request window drawn as one bar with instruction, document and reserved-reply regions, the subject itself, filling as each is named. |
| 1 | s2 | Text breaking into token blocks; two kinds of text yielding different block counts. |
| 1 | s3 | One window bar with input and reserved-output regions and a separate, shorter output-cap marker. |
| 1 | s4 | A budget built line by line as a stacked bar, with the remainder highlighted. |
| 1 | s5 | A long strip of text with accuracy marked by position, labelled as a published pattern, not data about the learner's model. |
| 1 | s6 | Two stacked costs side by side with a clearly labelled hypothetical rate. |
| 1 | s7 | A checklist that lights up as each condition is named, applied to the generic document. |
| 1 | s8 | The condition checklist with one item failing at a time and the matching remedy appearing. |
| 1 | s9 | Three document icons passing through the condition checks; a stamp-style 'permitted?' step first. |
| 2 | s1 | Two separate panels: inside one call (an answer with and without working) and around the call (who chooses the next step), drawn apart from the start. |
| 2 | s2 | Three lanes: quick answer, always-working, and a switch between them, with the vendor-label note in margin. |
| 2 | s3 | A cost ledger that fills line by line, the reasoning line shown in a distinct tint. |
| 2 | s4 | A branching tree of next-token choices; a set of outputs fanning from one request. |
| 2 | s5 | A target-and-cluster picture: tight cluster off target versus loose cluster around it. |
| 2 | s6 | A single in-out arrow with a boundary box labelled the call. |
| 2 | s7 | A flowchart whose path is drawn by the programmer; model calls marked at steps. |
| 2 | s8 | The earlier flowchart drawn with the path left open and the model deciding at a hub, loop arrow marked. |
| 2 | s9 | A three-row decision table with criteria columns, filled row by row. |
| 3 | s1 | Two cards, requested solution and evidenced problem, with the gap between them marked by the evidence still needed. |
| 3 | s2 | A brief as a form with empty fields appearing one by one. |
| 3 | s3 | Three roles around a service, each with a different view cone. |
| 3 | s4 | The COO's single sentence at the centre with known and unknown items radiating from it. |
| 3 | s5 | Four question cards each tied to a purpose label. |
| 3 | s6 | A funnel from wide to narrow with the four types positioned along it. |
| 3 | s7 | A dialogue panel on the left filling a known/assumed/unknown board on the right. |
| 3 | s8 | Statement chips moving into three columns with an owner tag. |
| 3 | s9 | A request list with source icons and a status column. |
| 4 | s1 | One symptom node linked to several suspected-cause nodes, each marked not yet evidenced. |
| 4 | s2 | Three bins receiving statements as they are read. |
| 4 | s3 | A vertical chain of why boxes with a stop marker. |
| 4 | s4 | A chain splitting into branches with candidate causes labelled. |
| 4 | s5 | A hypothesis card with 'supports' and 'refutes' lanes. |
| 4 | s6 | The branching diagram filled for claims, one branch lit and written out as a card. |
| 4 | s7 | Two timelines, planned and observed, overlaid. |
| 4 | s8 | Hypothesis card with a confidence bar and an open-questions list. |
| 4 | s9 | Findings sorted onto an 'in the prompt' / 'stay out' split. |
| 5 | s1 | A task card with three labelled slots, Goal, Context and Success, filling as each is named. |
| 5 | s2 | A loop (observe, decide, act, check) with a goal marker the loop compares against. |
| 5 | s3 | Three labelled panes that fill as each heading is named. |
| 5 | s4 | A goal sentence with constraint and source tags attaching to it. |
| 5 | s5 | A pile of context chips being filtered to those with a purpose tag. |
| 5 | s6 | A checklist beside an output card with ticks appearing. |
| 5 | s7 | Two prompts side by side, the stated items highlighted in the second. |
| 5 | s8 | A prompt layer above a control layer, with the control layer drawn as a boundary. |
| 5 | s9 | A short path from prompt to a deployment and a model call, labelled vocabulary. |
| 6 | s1 | One sentence with three independent marks: reads well, true in the world, supported by the supplied material. |
| 6 | s2 | Two reference arrows from one answer: to real-world facts, and to the supplied material. |
| 6 | s3 | A document box with statements inside, outside and against it. |
| 6 | s4 | Four finding labels each attached to a short statement. |
| 6 | s5 | A document with four fact tags, one marked unavailable. |
| 6 | s6 | An answer broken into claim chips beside the four fact tags. |
| 6 | s7 | Arrows running both ways between claim chips and fact tags, findings labelled. |
| 6 | s8 | A sign-off step after the check with a named owner field. |
| 6 | s9 | Four findings with an action each, ending on the signed version. |
| 7 | s1 | Two ratio bars drawn from one answer: claims made, which is the precision denominator, and required facts, which is the recall denominator. |
| 7 | s2 | A fraction with numerator and denominator highlighted on a tally. |
| 7 | s3 | The same tally viewed from the gold-set side. |
| 7 | s4 | A two-by-two quadrant with the two answers placed. |
| 7 | s5 | Tally to fractions to percentages built step by step. |
| 7 | s6 | Two score cards with deltas. |
| 7 | s7 | A dial with two limits and a note on who decided. |
| 7 | s8 | A score card with a 'not covered' margin. |
| 7 | s9 | A run ledger of tokens and scores with a decision stamp. |

## 4. Storyboard fields (blank schema)

The blank storyboard schema is `module-animator/profiles/fde/storyboard-schema-v1.yaml`: video, scene, cue id, screen wording, visual state before and after, anchor phrase, label placement and the subtitle and picture-in-picture clearances. No storyboard is written in this phase.
