# Draft notes: Video 3 (first draft, not approved)

## What was checked and how

- Narration: fde_narration rules via check_humanized.py on the final script.json: 0 errors, 0 warnings, 1,347 words, 9 scenes, 37 cues (every scene at least 4 cues, every scene at least 130 words).
- check_animate.py --review: 0 errors; warnings are label-style openers (scenes 1 and 9), passive-voice suspicions, flow sheet read pair by pair.
- verify.py check (voiced build): 5,728 frames, no overlaps, nothing outside the content area. Contact sheets for all nine scenes read; fixes made for an arrow crossing a tag (s01), form fields at the card edge (s02), tag over person and cones over the Service box (s03).
- Voiced build with Edge TTS (en-US-AndrewMultilingualNeural, -10%). Per-scene speech 51.3 to 68.2 s; sum of scene speech 8.9 min; voice.json total 9.6 min with pauses.
- Every at(cue, phrase) in scenes.js was checked against the cue text (0 missing).

## Visual trigger per cue

| Scene | Cue | Anchor | Visual change |
|---|---|---|---|
| s01 | s01-c1 | build exactly what was asked for | A Request pill leads by an arrow to a Build pill; a dashed Problem pill with a warning mark stays untouched beside it |
| s01 | s01-c2 | An evidenced business problem | Two cards appear, Requested solution and Evidenced business problem, the second with Records and Measurements tags |
| s01 | s01-c3 | dressed as a problem | A Looks like a problem tag sits on the left card; a gap bracket between the cards is marked No evidence yet |
| s01 | s01-c4 | Forward Deployed Engineer | A Discovery pill with an arrow fills the gap and points at the problem card, then a question mark rises |
| s02 | s02-c1 | blocks a decision we must make later | A form appears holding one filled line labelled The brief, with empty fields beneath it |
| s02 | s02-c2 | Five gaps are common | The Outcome, Measure and Scope fields appear one by one as empty boxes |
| s02 | s02-c3 | The owner is missing | Owner and Constraints fields appear; a stop mark falls on Measure and on Owner with short consequences |
| s02 | s02-c4 | generic request | The one line becomes Make our reporting faster with all five fields empty, then five question marks point outwards |
| s03 | s03-c1 | held by different people | A central Service box appears and three empty seats form around it |
| s03 | s03-c2 | A stakeholder is anyone | The Sponsor, Does the work and Uses the result roles appear around the service one at a time |
| s03 | s03-c3 | The sponsor sees cost and outcome | Each role gets a view cone toward the service with its own label, then dashed speech bubbles show unspoken expectations |
| s03 | s03-c4 | What is special about the executive sponsor | A Surface early arrow points at the bubbles; the Sponsor role is highlighted while the other two dim |
| s04 | s04-c1 | The executive sponsor is the senior person | A Sponsor figure appears with a small clock marked Short and costly |
| s04 | s04-c2 | typically knows the aims | Two lists beside the Sponsor: Typically knows (aims, pressure, constraints, who to ask) and Typically knows less (process detail) |
| s04 | s04-c3 | Preparation has three steps | Three numbered steps appear in turn: Read, List, Plan |
| s04 | s04-c4 | claims are too slow | The COO sentence sits at the centre; unknown tags (outcome, measure, scope, owner, constraints, process) radiate from it, then four empty question bubbles appear |
| s05 | s05-c1 | each with its own job | Four empty cards slot into a row under the heading Question types |
| s05 | s05-c2 | is reported to group interview questions | A source tag names the IIBA guide, 2015, secondary copy; a program framework tag marks the four types as the program's own |
| s05 | s05-c3 | An open question widens | The four cards fill in turn: Open (Widen), Probing (Deepen), Quantifying (Size), Confirming (Check), each with a generic example |
| s05 | s05-c4 | In what order should we ask all four | The four cards slide into a row with numbered gaps between them |
| s06 | s06-c1 | depending on their order | A wide empty funnel outline appears with a warning mark at its narrow end labelled Our assumptions |
| s06 | s06-c2 | We open to widen | The four types drop into the funnel in order, one band each, from Open at the top to Confirm at the bottom |
| s06 | s06-c3 | Three habits help throughout | Three habit chips appear beside the funnel; a Leading bubble (stop mark) and a Neutral bubble (tick) are compared |
| s06 | s06-c4 | What does this look like | The funnel dims and a blank quote bubble appears on the right |
| s07 | s07-c1 | Every answer we hear | The COO sentence appears at the top; a dashed Illustrative tag marks the dialogue panel and an empty request board waits at the right |
| s07 | s07-c2 | watch what each answer adds | A board titled Next evidence to ask for appears on the right, empty, with an arrow from the dialogue to it |
| s07 | s07-c3 | An open question | Open and Probing questions with illustrative answers appear; the board gains Request: recorded times at the waiting step |
| s07 | s07-c4 | A quantifying question | Quantifying and Confirming questions with illustrative answers appear; the board gains Open: what do the records say and Open: who else to ask |
| s07 | s07-c5 | How do we keep them straight | The dialogue dims and the board items shuffle loose as unsorted chips |
| s08 | s08-c1 | sounds like a fact | A loose statement chip is repeated three times and gradually turns solid |
| s08 | s08-c2 | We keep three headings | Three column headings appear in turn: Known, Assumed, Unknown |
| s08 | s08-c3 | Sort the statements | Statement chips move into the columns: the COO sentence into Known, the wait and the one in four figure into Assumed, the end to end time into Unknown |
| s08 | s08-c4 | who can verify it and by when | Owner and date tags attach to the Assumed and Unknown chips; the Known column dims |
| s09 | s09-c1 | the output of a discovery conversation | An Interview pill leads to an Accounts pill, then an arrow to a Records check and a Request list heading |
| s09 | s09-c2 | a document, a data extract or a person | Three source icons appear: Document, Data extract, Person, each labelled with what it asks and which answer it settles |
| s09 | s09-c3 | Here are three illustrative requests | A request list fills with three rows, each with a source icon, the unknown it settles and a status of Not yet asked, marked illustrative |
| s09 | s09-c4 | the decision in front of us | A Told column and a Measured column; the recorded times row moves to Measured and is marked first |

## Pronunciations unverified by ear

- COO read as "C O O", IIBA as "I I B A" (pronounce map in the spec). Not listened to.

## Known issues and notes

- Tool defect worked around: narrationrules.py PRODUCTION list bans the word "brief" in narration (error from check_animate). The sheet term "vague client briefs" and the plan title use it, so narration says "client request" instead. Titles and taglines on screen still say "brief" in the scene 2 title. Academic owners may want the sheet wording restored, which needs the rule scoped by the lead.
- Scene 7 has five cues (a deliver cue was needed); the plan estimated 155 words and it has 175.
- Only one sourced claim is used (V3-C3, scene 5): IIBA guide version three, 2015, via a secondary copy, said as "is reported to group", with the four types stated as the program framework.
- All dialogue answers in scenes 7 to 9 are labelled illustrative aloud and on screen. Insurer first appears in scene 4 (the COO sentence only).
- Speech length 9.6 min including pauses is within 8 to 10; contact sheets were generated before the final voiced build for scenes with timing-only changes (s03 re-read after voicing).
- MP4 and SRT not exported (left to the lead). Key Takeaways outro built (HTML and spec); its MP4 not exported.
