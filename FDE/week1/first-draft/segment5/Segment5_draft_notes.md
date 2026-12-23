# Video 5 draft notes (FIRST DRAFT, not approved, not for learner release)

Export status: MP4 and SRT export not run (left to the lead). Gates untouched.

## Build facts
- 9 scenes, 1437 main narration words, measured speech 602.7 s (10.04 min, sum of per scene audio from voice.json). Outro: 76 words, 35.0 s. Intro text: 72 words.
- Per-scene audio seconds: s01 59.1, s02 84.5, s03 61.1, s04 65.5, s05 56.9, s06 62.8, s07 71.3, s08 71.2, s09 70.3.
- Voice: en-US-AndrewMultilingualNeural at -10%, built with --draft.

## Checks run
- fde_narration on the built narration document (spec cues plus intro and outro): 0 errors, 3 warnings (planned runtime above the advised 10 minutes; planning uses the 2.4 words a second floor, measured speech is 10.04 min).
- check_humanized: 0 errors, 0 warnings. check_animate --review: 0 errors, advisory warnings only (passive voice, connector openers, label openers) left for academic review.
- verify check --strict: no overlaps, nothing out of area, subtitle band clear, glyphs ok (main and outro). Contact sheets for all nine scenes and the outro were read; two rounds of layout fixes made (overlaps, band, edge straddling).
- Anchors: every at() phrase in scenes.js was checked by script to occur exactly once in its cue (0 failures).

## Not done
- No listening check; every pronunciation is unverified by ear. No MP4/SRT export, no end to end sync watch.
- Sources not re-opened live: Microsoft pages (agent framework workflows, advanced prompt engineering, least privilege, Foundry overview), Google Gemini guide, Anthropic and OpenAI guides (both undated, so said as undated), the two arXiv preprints. Facts follow the narrowed claim records only; human fact check required.
- The Microsoft Agent Framework tag on screen carries the year 2026 only (page date not displayed in the text read).

## Pronunciation map (spec `pronounce`), unverified by ear
- OpenAI: Open A I
- GCS: G C S
- arXiv: archive
- Foundry: Foundry
- Anthropic: Anthropic
- Azure: Azure
- Gemini: Jemini
- API: A P I
- LLM: L L M
- preprint: pre print
- preprints: pre prints

## Known issues
- s02 is the densest scene (six cues); the loop and options are cleared before the preprint evidence.
- s08: the question pill "What do we decide?" sits close to the Approvals chips and the boundary.
- Speech runs 10.04 minutes, marginally above the 10 minute advice and under the 12 minute ceiling.

## Cue to visual map
| Scene | Cue | Anchor | Visual change |
|---|---|---|---|
| s01 | s1-c1 | settle three things | An empty task card appears with three blank slots |
| s01 | s1-c2 | output decision | The first slot fills with Goal and the words output decision |
| s01 | s1-c3 | context the system may use | The second slot fills with Context and a permitted and out of bounds pair |
| s01 | s1-c4 | how we tell the work is done | The third slot fills with Success and a finish test |
| s01 | s1-c5 | own framework | The card closes up and a GCS badge appears with the tag program framework |
| s02 | s2-c1 | language model decides what happens next | An Agent label and a source tag for the Microsoft workflow guidance appear |
| s02 | s2-c2 | checks the result against its goal | The four step loop draws stage by stage and a goal marker joins the check step |
| s02 | s2-c3 | search again | The loop dims and four action options fan out from a missing document |
| s02 | s2-c4 | rules out general knowledge | Goal, Context and Success tags attach; three options are marked steered and the fourth is marked discouraged |
| s02 | s2-c5 | about twice as likely | Two source tags appear with a two to one marker and the note neither tests GCS |
| s02 | s2-c6 | give the loop something to check against | The loop returns with the goal marker and a question mark appears |
| s03 | s3-c1 | one question | Three empty panes appear side by side |
| s03 | s3-c2 | Goal answers what outcome we want | Panes fill in turn with Goal, Context and Success and one question each |
| s03 | s3-c3 | Gemini API prompt design guide | A Google guide tag appears under the panes with its asks linked to Goal and Context |
| s03 | s3-c4 | prompt engineering documentation | An Anthropic guide tag appears linked to the Success pane |
| s03 | s3-c5 | vague goal weakens everything | The Goal pane highlights and the others dim, with a question mark |
| s04 | s4-c1 | three parts | A blank goal sentence bar appears with three empty tag slots beneath it |
| s04 | s4-c2 | one outcome | The goal sentence fills in and Outcome, Purpose and Audience tags attach |
| s04 | s4-c3 | second part is constraints | Two constraint tags attach to the goal with stop marks |
| s04 | s4-c4 | tie factual tasks to supplied context | A Sources tag and a when unsure rule attach, with Microsoft and Google source tags |
| s04 | s4-c5 | permitted answer | A not found answer card appears beside a guess card that is crossed out |
| s05 | s5-c1 | earn its place | A pile of five context chips appears on the left |
| s05 | s5-c2 | What decision does this help | A filter gate appears and purpose tags attach to chips one by one |
| s05 | s5-c3 | billed as input | A window bar fills as chips enter, with a billed as input tag |
| s05 | s5-c4 | Only the policy section | Two chips pass through the gate and three grey out |
| s05 | s5-c5 | easier to check | The two kept chips remain and a question mark appears at the output |
| s06 | s6-c1 | checks on the output | An empty output card appears beside an empty checklist |
| s06 | s6-c2 | They differ from | Two labelled boxes appear, acceptance criteria for the system and success criteria for one output |
| s06 | s6-c3 | cannot be checked | A vague criterion appears with a warning mark |
| s06 | s6-c4 | give one figure | The weak criterion is replaced by three checks that tick against the output card |
| s06 | s6-c5 | model snapshots can respond differently | A snapshot A and snapshot B pair appears with the same checklist applied, then two empty prompt cards |
| s07 | s7-c1 | mid size general insurer | A client tag appears with an Illustrative label |
| s07 | s7-c2 | hold the task and the sources constant | A question card and two source documents appear, marked no target |
| s07 | s7-c3 | plain prompt says | The plain prompt card appears on the left with three open arrows |
| s07 | s7-c4 | GCS prompt states a goal | The GCS prompt card appears on the right with highlighted Goal, Context and Success lines and one arrow |
| s07 | s7-c5 | ran neither | A no run claimed note appears and a question mark follows on the prompt pair |
| s08 | s8-c1 | written guidance | A prompt layer bar appears at the top |
| s08 | s8-c2 | does not guarantee compliance | A Microsoft source tag appears under the prompt layer with the note influences and no guarantee |
| s08 | s8-c3 | tool results | Five governing items appear one by one beneath the prompt layer |
| s08 | s8-c4 | least privilege guidance | A control layer boundary appears with the store allowed, the reply tool behind an approval gate, and a Microsoft source tag |
| s08 | s8-c5 | our own synthesis | The boundary highlights and a synthesis tag appears, then the approval gate shows a stop |
| s09 | s9-c1 | three parts | Three decision steps appear in a row: write, check, enforce |
| s09 | s9-c2 | written afterwards | The write and check steps highlight in turn with a reason tag each |
| s09 | s9-c3 | first contact prompt | A prompt card with three checks ticking appears under the steps, labelled idea only |
| s09 | s9-c4 | single Foundry resource | A Foundry name card with earlier names and a source tag appears |
| s09 | s9-c5 | model call is one request | A path of project, deployment and model call boxes draws left to right and the prompt travels along it |
