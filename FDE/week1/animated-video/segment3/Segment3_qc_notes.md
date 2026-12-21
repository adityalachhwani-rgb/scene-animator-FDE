# QC notes: Video 3, Finding the Real Problem Behind a Vague Request

**Status:** internal review draft (Draft 1), built with voice and with `--ignore-gates`. Gate 1, pilot approval, Gate 2 and release are pending. Nothing here is a human Pass: automated results are marked "Automated Pass" or "Fail"; every human judgement is still open.

**Built:** 21 December 2026. 9 scenes, 140 subtitle lines, 1,242 words, runtime 9:08.6 with pauses (voice audio 8:01). Voice `en-US-AndrewMultilingualNeural` at `-10%` (profile default, unchanged).

## 1. Commands run and real results (final build)

| Command | Result | Status |
|---|---|---|
| `build_scenes.py FDE/week1/animated-video/segment3 --ignore-gates` | 9 scenes voiced (later builds all from cache), page 2,828 KB | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 14 warnings (justified in section 2) | Automated Pass |
| `verify.py check ... --strict` | 5,490 frames; no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets ... _build/sheets` | 9 sheets, 282 frames; every sheet read (section 3) | Automated Pass (human frame review pending) |
| `sync_matrix.py FDE/week1/animated-video/segment3` | 173 anchors, 0 FAIL, 0 CHECK, 0 page errors; every media-check row OK; largest drift 0.35 s | Automated Pass |

## 2. Warnings justified

| Warning | Justification |
|---|---|
| Cover 20 s, under the 30 s floor | Required by the worker brief: the cover continues from the presenter intro in 15 to 25 seconds. |
| No top-level `motif` | Optional field; the running example (the insurer's request) carries continuity instead. |
| First line of scenes 2, 3, 5, 6, 7, 8, 9 has no connector (Yes / So / But / Now) | Advisory (SKILL.md, "Subtitle review loop"). Each opener is a full sentence that continues the previous scene's last thought; a forced connector read worse. |
| LOGIC: scene 4 lines 4 to 6, "a question follows a question" | Intended. The scene lists the open questions the request leaves, and the point is that they stay unanswered until evidence arrives. |
| Passive voice: "are handled", "has been tried" | Adjectival and idiomatic in context; the active form would invent an agent. |

## 3. Visual defects found and fixed, by scene

| Scene | Defect seen on the sheets | Fix |
|---|---|---|
| 3 | Column frames overlapped the closing tile; text tiles drew white boxes over the head pills' shadow; phase 1 showed empty frames with chips stuck at the bottom | Frames shortened (y 260 to 830); body tiles made transparent; phase 1 redrawn as three term pills and two people reading "sponsor" two ways, faded out before the columns arrive |
| 3 | Link from "No owner named" back to Discovery ran under the frame edge | Route lowered between frames and tile; it fades before the closing tile |
| 6 | "Heard" and "Guessed" tags overlapped mid cross-fade (verify TEXT OVERLAP) | "Heard" now fades fully out before "Guessed" fades in |
| 7 | Loop back to Prepare was still drawing when the scene ended; the travelling dot never appeared | Loop anchored to "next conversation", dot to "round again"; both complete before the hold |
| 8 | Takeaway tile touched the bottom row of cells | Cells moved up (bottom edge y 802) |
| 9 | Type tags overlapped the left edge of our question bubbles; the broad-to-narrow arrow ran inside the row cards | Bubbles and rows shifted right; the arrow sits clear of the rows |
| All | Elements landing up to 0.97 s after their word (first voiced build: 4 FAIL) | Word nudges added in `SYNC` from the measured drift; final 0 FAIL, all within 0.35 s |

**Open defect, pipeline (not fixable in this folder):** the cover title "Finding the Real Problem Behind a Vague Request" is 48 characters, and the player's title block (`player/player.css`, `#titleEl` width 1480 px, ellipsis) cuts it to "Finding the Real Problem Behind a Vague Re..." in the HTML preview. The MP4 exporter draws the title as SVG with no clip, so the export may differ. Fix belongs to the lead: a shorter learner-facing title (academic decision) or a player change.

## 4. Narration-to-animation triggers, scene by scene (plan section 8 check)

| Scene | Visual change, and the subtitle line that triggers it | Matches plan section 8 |
|---|---|---|
| 1 cover | COO on "Written out"; request sheet on "request"; slots on "four statements"; each statement on its own line; "Sounds like a fact" on "fact"; question markers on "what to fix" | Yes |
| 2 agenda | Chips on "order"; items on "three words", "each gap", "separate", "sponsor interview"; term pills on each term; Result and Method pills on "result" and "method"; connector on "four kinds" | Yes (four items naming their objects) |
| 3 three_column | Term pills on "three words"; the two readings of sponsor on "different things"; warning on "arguing"; columns and definitions on "Discovery", "stakeholder", "executive sponsor"; stakeholder chips on each name; "No owner named" on "no owner"; link on "part of discovery"; tile on "shift" and "ask" | Yes |
| 4 artifact | Statements on "four statements"; empty fields on "write"; each question on its line; three empty gap boxes on "missing" and each label on its word; "Answer left blank." on "blank"; "Our guess" with stop badge on "supplied"; takeaway on "hear it back" | Yes; unknowns shown as empty fields |
| 5 stat_hero | Source chip on "RAND"; count-up to 65 on "sixty-five"; 50 and 15 on one scale on their words; five years on "five years"; caption on "fail"; root cause on "misunderstanding"; consequences on their words; three-line note on "accounts", "associate", "how often"; return to the insurer on "insurer" | Yes |
| 6 two_card | Panels on "expectation"; method side on "board's sentence", tags on "method" and "deadline"; "Result?" on "result"; results side on "ask"; three rows on "faster", "evidence", "rework"; tool links on "one tool" and "badly"; quotes on "own words"; Heard then Guessed tags; yellow outline on "guess" | Yes, with "Illustrative" pill |
| 7 flow | Sponsor on "Turning"; Prepare on "preparation"; five learning chips on their words; Ask, Listen, Write up on their verbs; Fact, Opinion, Guess on their words; loop on "next conversation", dot on "round again" | Yes, loop from write-up back to preparation |
| 8 grid_2x2 | Cells on "questions"; gap slots on "gap"; each gap chip on the gap's word, each type on its name, each job on its verb; How many/long/often on their words; tick on "catching"; takeaway on "none of them" | Yes, plus the gap-to-type mapping the user asked for |
| 9 artifact | Legend on "rehearse"; "Illustrative exchange" on "illustration"; caption on "None of the answers"; each bubble line on its spoken words; Opinion and Open question tags on "feeling", "open question", "stays open"; question set on "question set"; rows on each type name; arrow on "narrow"; answer fields on "assumes none"; tags on "fact", "opinion", "guess"; question marker on "show us the number" | Yes, plus the illustrative exchange the user asked for |

## 5. Deviations from the plan, with reasons

| Deviation | Reason |
|---|---|
| Summary scene removed; video ends on the finished question set | Worker brief section 2: the outro is the only recap. |
| Cover cut to 51 words and no longer retells the situation | Opens straight from the presenter intro (brief section 2.4). The cover adds the two statements the intro left out. |
| Agenda rewritten (four items, about 27 s) and no forward pointers | Brief sections 2.3 and 2.4. |
| Final scene is a rehearsal with the COO followed by the question set | The user asked for a realistic discovery conversation. The COO's lines state no volume, duration, cause or owner; they are opinions, "I'd have to find out" and "Partly", each tagged Opinion or Open question, and labelled illustrative on screen and in narration. |
| Four question types are each tied to a gap in the request (process, the word slow, numbers, owner) | The user asked that the types visibly come out of specific gaps. The mapping is presented as a working set, not a taxonomy. |
| Confirming question changed from "slow without a measure" to "the deadline is the board's, the request is yours, who owns the result" | Ties confirming to the "no named owner" gap; it asks, it asserts nothing about ownership. |
| Runtime 9:08.6 (plan estimate 7.9 min at 150 wpm) | The voice runs about 150 wpm on the narration and the scene lead-ins and 1.5 s holds add about 68 s; the illustrative exchange adds about 100 words. Under the 10 minute advice. |

## 6. Facts re-verified (21 December 2026) and changed

- S15 RAND RR-A2680-1, re-read: published 13 August 2024; 65 experienced AI engineers and researchers (50 industry, 15 academia), at least five years building AI/ML models; first root cause "misunderstand, or miscommunicate, what problem needs to be solved". **Changed** the population wording from "data scientists and engineers" to "AI engineers and researchers" and added the 50/15 split. Details in `Segment3_source_attribution.md`.
- The RAND page's "more than 80 percent fail" figure (cited from a 2022 press article) is not used.
- No MONITOR product, model, pricing, Foundry or privacy source in this video.

## 7. Arithmetic

- 50 + 15 = 65 interviewees. Bar scale 900 px / 65 = 13.85 px per person: 50 x 13.85 = 692 px, 15 x 13.85 = 208 px (less a 4 px gap).
- No other number appears in the video. The illustrative exchange contains no figures.

## 8. Open items for the academic owners (Nishchay and Vishnu)

1. Title length: keep "Finding the Real Problem Behind a Vague Request" (truncated by the player at 60 px) or approve a shorter on-screen title.
2. The gap-to-question-type mapping (open for the missing process, probing for "slow", quantifying for missing numbers, confirming for the missing owner) is a teaching device; confirm it reads as such.
3. The illustrative COO replies ("It's slow everywhere, honestly." "Slower than customers expect. Complaints are up." "I'd have to find out." "Partly. The owner needs more thought.") are invented dialogue, labelled illustrative. Confirm they are acceptable.
4. W1-18: S15 is outside the twelve-month evidence window; kept as a foundational practitioner finding.
5. Runtime 9:08.6, above the plan's 7.9 minute estimate.

## 9. Pronunciation (W1-20)

- `pronounce` map: `RAND: Rand`. Listen to scene 5 to confirm Edge says the word rand, not the letters.
- "Chief operating officer" is spoken in full throughout; "COO" never appears in narration.
- "Forward Deployed Engineer" and "FDE" are not used in this video's narration, so no first-use rule applies.
- Not yet listened to by a person: scene 1 pronunciation check is pending human review.

---

# Draft 1.1 (21 December 2026)

**Status:** internal review draft, rebuilt with voice and `--ignore-gates`. Gates pending. Automated results are "Automated Pass" at most.

## D1.1-1. Opening and runtime

| | Draft 1 | Draft 1.1 |
|---|---|---|
| Cover (s01) | 26.4 s | 16.3 s |
| Agenda (s02) | 31.6 s | 17.7 s |
| Cover plus agenda | 58.0 s | **34.0 s** (target 28 to 38) |
| Main video | 9:08.6 | **8:25.4** (target about 8:50 or less) |
| Scenes / lines / words | 9 / 140 / 1,242 | 9 / 127 / about 1,140 |

Per scene (s): 16.3, 17.7, 67.1 (unchanged), 50.9, 52.1, 75.5, 62.9, 60.8, 102.1. Scene 3 was not re-voiced (cache).

## D1.1-2. Checks (final build)

| Command | Result | Status |
|---|---|---|
| `build_scenes.py ... --ignore-gates` | 9 scenes, voice from cache after the last wording change, page 2,624 KB | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 16 warnings (justified below) | Automated Pass |
| `verify.py check ... --strict` | 5,059 frames; no overlaps, nothing outside GL.AREA; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets ...` | 9 sheets; sheets of every changed scene read (1, 2, 4, 5, 6, 7, 8, 9) | Automated Pass (human frame review pending) |
| `sync_matrix.py ...` | 175 anchors, 0 FAIL, 0 CHECK, 0 page errors; every media row OK; largest drift +0.41 s (s08 `g4`) | Automated Pass |

Warnings justified: cover (12 s voice) and agenda (14 s voice) under their floors: required by the brief's 28 to 38 s opening. No `motif`: optional. First line of scenes 2 to 9 without a Yes/So/But/Now connector: each opener follows from the previous scene's last point in plain words, and the brief limits "So" openers. Passive "are handled", "been tried": adjectival or idiomatic. LOGIC "a question follows a question" in scene 4: intended, the questions stay open.

Fixed during the pass: scene 4 opener ended in a colon (rewritten); passive "is named", "is written" (rewritten); first voiced build had 4 FAIL (s06 `lhead`, s08 `g2`, `b3`, `m1`) and 30 drifts over 0.3 s: nudges added, final 0 FAIL. Scene 7 "Our assumptions" tag text touched its dashed border on the sheet: widened.

## D1.1-3. Changes with reasons

| Scene | Before | After | Reason |
|---|---|---|---|
| 1 | Restated all four statements as separate sentences, "Sounds like a fact" label (51 words) | Two sentences picking up from the intro: slow claims and the board's deadline, plus rising complaints and the regulator; "None of those four statements says what to fix." (30 words); label removed; statement 4 reads "this quarter" as in the intro | Opening length; no restating the intro |
| 2 | "Three words come first..." preamble, item 3 "Separate the result wanted from the method proposed" | One sentence, four items; item 3 "Keep what stakeholders said apart from what we assume", pills Said / Assumed | Opening length; named tic; matches the corrected scene 6 |
| 4 | "So each of the four statements... so we write each one down" | "The request needs the same care, since each of its four statements hides a question we write down." "Every gap stays an open question..." | "So" openers; flow from scene 3 |
| 5 | RAND detail: 50/15 split bar, five-year chip, "AI engineers and researchers" | 65 count-up only; "data scientists and engineers" (the page's wording); root cause attributed to "the stakeholders who asked for the work"; exception caption kept | Source correction; brief 4.4 trim; RAND outside window (exception pending) |
| 6 | Title "Result wanted, method proposed". "The board's sentence asks..."; guessed results framed in quote marks "in the stakeholder's own words, with their name", then tagged Heard/Guessed | Title "Stakeholder expectations". Left panel "What was said": the quote "The board wants an AI solution this quarter." attributed "Chief operating officer, in the request", pill "As said". Right panel "Our assumptions, to confirm": three illustrative rows with no quotation marks, each with a "To confirm" pill. Narration: "The chief operating officer tells us the board wants...", "anything we write here is our assumption", "Perhaps... might... could", "One holds what a person actually said... The other holds our assumptions, labelled as ours, each marked to confirm with that person. Nothing moves across until they've told us themselves." | User correction: statements recorded separately from assumptions; no guess attributed as a stakeholder's words |
| 7 | Opener "Turning those guesses into things we've heard"; write-up tags Fact / Opinion / Guess | "Hearing it from them starts with..."; write-up "what each person said, under their name, with our own assumptions in a separate list"; tags "Said, with name" and a separate dashed "Our assumptions" | Same correction; flow from scene 6 |
| 8 | "The request has no... so it calls for..." four times | Varied: "Nobody has described the process yet...", "Where the request leans on a word like slow...", "With no numbers on the table...", "And because the request names no owner..." | Repeated construction |
| 9 | Reply tag "Opinion"; closing "every question asks for information and assumes none" (repeats scene 8); "marked fact, opinion or guess"; field "Answer as heard" | Tag "Their opinion" on the chief operating officer's illustrative reply; repeated line cut; "Answers go down as said, under the speaker's name, and our own assumptions go on a separate list"; tags "As said, with name" and dashed "Our assumptions, kept apart"; field "Answer as said" | Same correction; repetition |

Attribution check, every scene: no quotation marks, "says" or "wants" on anything a stakeholder did not say. Remaining "wants" uses: scene 1 and 6, "the board wants an AI solution this quarter", is the chief operating officer's own statement in the request and is shown attributed to them. The illustrative chief operating officer replies in scene 9 are labelled illustrative on screen and in narration; our confirming question ("the deadline comes from the board and the request from the sponsor") is put as a question to confirm.

## D1.1-4. Arithmetic

No numbers on screen besides 65 (count-up). The 50 + 15 split was removed. No illustrative numbers.

## D1.1-5. Open items for the academic owners

1. S15 RAND (13 August 2024) is outside the evidence window: kept as **exception pending academic approval**; no recent primary source found for the same teaching point (see `Segment3_source_attribution.md`, Draft 1.1).
2. Scene 6 layout and wording (what was said vs our assumptions, to confirm): confirm it meets the correction.
3. Illustrative chief operating officer replies in scene 9 (unchanged from Draft 1): confirm acceptable.
4. Title truncation in the HTML player (Draft 1 item 1) still open.
5. `RAND: Rand` pronunciation still to be confirmed by a person (W1-20).
6. Disk: drive C had under 100 MB free during this pass; stale voice cache in `segment3/_build` was removed, and the per-frame PNGs were deleted after the sheets were read (the sheets are kept).
