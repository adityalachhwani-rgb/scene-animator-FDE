# Video 4 draft notes: From Symptom to Testable Hypothesis

FIRST DRAFT, not approved. Nothing here is an approval or a gate record.

## What was built
- Spec `segment4.yaml` (narration_schema fde-narration-1, 9 scenes, 38 cues, 1435 words), `scenes/scenes.js` (FDE KIT v1 copied from the pilot, 9 scenes), voiced build (Edge TTS, Andrew, -10%).
- Presenter introduction `intro_outro/Segment4_intro.txt` (75 spoken words), Key Takeaways outro built with `--draft` (80 words, measured 34.1 s).
- Measured speech per scene (voice.json seconds): s01 56.8, s02 60.8, s03 58.2, s04 62.3, s05 58.1, s06 71.4, s07 57.3, s08 77.5, s09 60.2; total 9.38 min; the build reports 10.1 min with pauses.

## Checks run (on the final voiced build)
- build_scenes.py --draft (voiced) succeeded; check_animate.py --review: 0 errors, 21 warnings, all of the kind "possible passive voice" (adjectival or fixed phrases such as "is called", "is observed") or "first line should open with a connector" (legacy cover/agenda mode wording; in schema mode each scene opens from the previous scene's closing question, read in the flow sheet).
- verify.py check: 5998 frames, no overlaps, nothing outside the content area. verify.py sheets: all 9 contact sheets read; fixes made for overlapping second chain and hypothesis card (s03, s04), process note over timeline (s06), left margin (s07).
- fde_narration.py and check_humanized.py on the final spec (as a narration document): 0 errors, 3 warnings (planned runtime above the advised 10 minutes: planning estimate only; measured main speech is 9.38 min), 21 human review items.
- Phrase check: every at(cue, 'phrase') in scenes.js exists in its cue text.

## Visual triggers
| Scene | Cue | Anchor | Visual beat |
|---|---|---|---|
| s01 | s1-c1 | a sign | One symptom node appears alone on the left |
| s01 | s1-c2 | suspected cause is an explanation | Suspected cause nodes fan out from the symptom, then each is marked not yet evidenced |
| s01 | s1-c3 | root cause is the cause | The root cause node is outlined and a remove-the-sign arrow bounces off the symptom |
| s01 | s1-c4 | How do we grade the statements | The nodes dim and a three part split with a question mark appears |
| s02 | s2-c1 | where each statement comes from | Three empty bins appear in a row |
| s02 | s2-c2 | A report is something we were told | The bins are labelled Seen, Told and Assumed one after another |
| s02 | s2-c3 | A colleague saying users complained | Three statement cards drop into the three bins in turn |
| s02 | s2-c4 | we cannot check how it was made | The assumption bin is outlined, then the bins dim and a downward arrow with a question mark appears |
| s03 | s3-c1 | keep asking why | A single symptom box appears at the top of a vertical chain |
| s03 | s3-c2 | That habit is called the Five Whys | A why arrow and an empty answer slot appear under the symptom, then a dashed extra slot |
| s03 | s3-c3 | because the server was busy | The chain boxes fill in one at a time down the page |
| s03 | s3-c4 | leaves the team's control | A stop marker lands under the last box, then the chain dims and a second empty chain appears beside it |
| s04 | s4-c1 | what it leaves out | The late report symptom appears at the top of the diagram |
| s04 | s4-c2 | Card argued | A source tag Card, 2017, healthcare root cause analysis appears beside the diagram |
| s04 | s4-c3 | reads the whole table | The single chain splits into two branches, each ending at a different cause |
| s04 | s4-c4 | keep several candidates open | Both causes are labelled as candidates with a third dashed slot, then the map dims and a hypothesis card outline appears |
| s05 | s5-c1 | could turn out to be wrong | An empty hypothesis card appears with two empty lanes under it |
| s05 | s5-c2 | the same kind of case | The card header fills with the form, then three record chips appear: same kind, same period, same measure |
| s05 | s5-c3 | Findings that weaken it | The supports lane fills, then the weakens lane fills |
| s05 | s5-c4 | a batch import | A who checks tag and an alternative cause chip appear, then the card shrinks left and a blank case panel appears |
| s06 | s6-c1 | the COO | The insurer case card appears with the brief facts |
| s06 | s6-c2 | Choosing one branch | A branching map shows four branches; the documents branch lights and the others stay open |
| s06 | s6-c3 | documents complete and assessed | The hypothesis card fills with the sentence and a date timeline with three marks |
| s06 | s6-c4 | as long after that point | A supports lane and a weakens lane fill, each starting with if the records showed |
| s06 | s6-c5 | Does a note like that describe | The card dims and a process note page with a question mark appears |
| s07 | s7-c1 | written process | A process note page appears on the left |
| s07 | s7-c2 | A timestamp records what did happen | Two labelled rows appear: Intent from the note and What happened from the records |
| s07 | s7-c3 | That is the planned timeline | A planned timeline bar of two days appears, then an empty observed bar with a question mark beneath it |
| s07 | s7-c4 | ask for the records | A request the records arrow points from the note to a records tag, then the timelines dim and an open questions panel starts to appear |
| s08 | s8-c1 | bring to the next client meeting | Three empty list columns appear |
| s08 | s8-c2 | Hypotheses are what we suspect | The columns are titled Observations, Hypotheses and Missing evidence in turn, and a confidence bar sits in the middle one |
| s08 | s8-c3 | assumed bottleneck varied by setting | An arrow between columns is labelled only with evidence, then a source tag with the blog, the date and single post appears |
| s08 | s8-c4 | low confidence | The case items fill the three lists, with a low confidence bar and an owner to confirm tag |
| s08 | s8-c5 | goes into a prompt | The lists shift left and an empty prompt panel appears with a question mark |
| s09 | s9-c1 | treats what we put in it | A prompt panel appears with a split into In the prompt and Stays out |
| s09 | s9-c2 | turns into an instruction | An assumption chip moves toward the prompt and turns into an instruction tag |
| s09 | s9-c3 | labelled as reported by the client | Reported items slide into the in lane; the hypothesis and open question settle in the out lane |
| s09 | s9-c4 | established context | The in lane is outlined with a decision tag and the line between the lanes is highlighted |

(Finer reveals inside a cue use other phrases of the same cue through at(cue, phrase, delay); each is driven by measured word boundaries.)

## Pronunciations not verified by ear
COO ("C O O"), AI ("A I"), timestamp ("time stamp"); also unchecked: Card, Five Whys, "Ministry of Housing, Communities and Local Government", the date phrase "eleventh December, twenty twenty six".

## Sources used in narration
V4-C1 (Card, 2017, healthcare root cause analysis, as in the claim record; no branching map recommendation attributed to Card) in s04. V4-C2 (UK government digital blog, 11 December 2026, assumed bottleneck varied by setting; single blog post) in s08. The Five Whys origin is stated as manufacturing problem solving per the profile writing guide; no named source or date is given for it. All case figures and examples are labelled illustrative.

## Known issues
- Hypothesis card in s04 and s05 reuse a similar card style by design; scene forms otherwise vary.
- s08 is the longest scene (77.5 s) because it carries the dated source.
- On screen "UK" abbreviation appears in one source tag (s08).
- Planned runtime warnings from the checker use planning pace; measured speech is inside 8 to 10 minutes.
- MP4 and SRT not exported (left to the lead).
