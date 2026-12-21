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
