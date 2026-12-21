# QC notes: Week 1, Video 1, Tokens, Windows and Long Documents (Draft 1)

**Status:** internal review draft, built with `--ignore-gates` on 21 December 2026. Gate 1, pilot acceptance, Gate 2 and release are all **pending**. Nothing here is an approval. Automated results are "Automated Pass" at most. Every item marked *person* is still to be judged by a reviewer.

## 1. What changed from the pilot

| Area | Pilot | Draft 1 | Reason (Phase 4 instruction) |
|---|---|---|---|
| Ending | Scene 10 summary with three recap rows | Removed. The video ends on scene 9, its last teaching point. | The outro is the only recap. Scene 10 held nothing that scenes 4 to 9 did not already teach. |
| Opening | Cover, agenda and outcomes ran about 1:35 | 19.4 + 22.2 + 23.0 = **64.6 s** | Target 55 to 70 s. The cover no longer repeats the intro's greeting or situation; it continues with three questions. |
| Outcomes | Listed in detail | Said once, in one short scene (s03). Week 1 outcomes appear nowhere else in Videos 2 to 7. | Outcomes once only. |
| Token budget (s05) | One plan bar on a 100,000 window | Three phases: published limits; the plan (input 62,000, reserved output 10,000, remaining 56,000) on a **128,000** window; then usage (62,000 in + 3,000 out = 65,000 of 128,000) set against capacity. | Distinguish input, reserved output, remaining room, and usage from capacity. The 100,000 example sat below the smallest published window (about 128,000), so it was replaced by the smallest published size. Still labelled illustrative. |
| Missed clause (s06) | Abstract "a fact in the middle" | An illustrative rule on the middle pages, "claims above a set amount need a second approval"; the question "which approvals a large claim needs"; an answer that leaves the rule out. Then the 2024 study. | Concrete missed clause in the insurer's documents. Matches Video 4's hypothesis (claims wait for a second review). |
| Research narration (s07) | Three study cards with long detail | Trimmed to Chroma and the May 2026 preprint; Liu et al. moved to s06 where it is used. | Less research-heavy narration. |
| Glyph | "≠" in s02 | Removed; the strict check now fails any unsupported glyph. | Glyph fix. |
| Negative widths | Possible on early frames | All growing rects clamp at zero; strict check finds none. | Negative width fix. |
| Subtitle clearance | Content in the subtitle band in s02, s03, s04, s05, s06, s08 | Moved up: s03 pill y 880; s04 rule tile 810; s06 lower row 730 to 830; s08 take-away 830; s09 call rows 650 and 800. Strict check: band clear on all 4,720 frames. | Recheck scenes 3, 5, 6 and 8. |

## 2. Automated checks (latest build, 21 December 2026)

| Check | Result |
|---|---|
| Build | Voiced (Edge, Andrew Multilingual, -10%), 9 scenes, 119 lines, 1,055 words, **7:51.7** |
| `check_animate.py --review` | 0 errors. Accepted warnings below. |
| `verify.py check --strict` | 4,720 frames: no overlaps, nothing outside the content area, subtitle band clear, no negative sizes, no unsupported glyphs. |
| `sync_matrix.py` | 168 anchors, 0 FAIL, 0 CHECK, 0 page errors; every scene's subtitles end inside its media, no truncated last word, no trailing silence over 2.5 s. Largest drift +0.56 s (s05 tick on "track"). See `Segment1_sync_matrix.md`. |
| Contact sheets | Read for every scene's end frame and the phase changes of s05 and s06. No overlap, no stray lines, nothing clipped. |

Accepted warnings: cover, agenda and outcomes scenes under their length floors (short by design); connector openers ("So", "And"); the passives "is counted", "be used", "being used" (each reads naturally); no recurring motif; consecutive questions on the cover (the three questions are the video's frame).

**Sync status: measured against the Edge word timestamps of the embedded voice.** This is the machine's measurement. It is *not* a person's verification: the playback rows (listen with picture) stay Pending until a reviewer watches the page with voice.

## 3. Scene by scene: the line that triggers each visual change

| Scene | Visual change | Trigger (subtitle line, anchor word) |
|---|---|---|
| s01 cover | Claim files and model; three answer slots; three question rows | line 1 "claim files", "model"; line 2 "three answers"; lines 3 to 5 "receive", "how much", "attention" |
| s02 agenda | Numbers and spine; item 1 with three terms; items 2 and 3 | line 1 "in order"; line 2 "words"; line 3 "token", "context window", "maximum output"; line 4 "how well"; line 5 "documents" |
| s03 outcomes | Four steps; outcomes one to four; route; ring and pill on the first | line 1 "four abilities"; lines 2 to 5 "behaves", "real problem", "prompt", "check"; line 6 "first" |
| s04 | Token chips; window bar; output cap; two pages with different token bars; "Count tokens, never pages." | "tokens", "fragment", "counted", "reports", "context window", "maximum output", "upper limit", "two pages", "token count", "never pages", "fits" |
| s05 | Published ranges (128,000 to 1,050,000 and 4,096 to 128,000); caution; plan bar parts; remaining 56,000; usage bar; usage card; tick | "context windows", "four thousand", "warns", "illustrative", "instructions", "claim files", "reserve", "seventy-two", "fifty-six", "capacity", "three thousand", "usage report", "sixty-five", "track" |
| s06 | Claim-file strip; middle pages; rule; question; answer; warning; U curve; insurer's rule on the curve; capacity and attention chips; "Test with the key facts in the middle." | "insurer's files", "illustrative", "second approval", "which approvals", "sound complete", "leave", "twenty twenty-four", "start", "fell", "insurer's rule", "capacity", "attention", "testing" |
| s07 | Chroma card and trend line; preprint card; 64K rows with 88 and 32; three of four; filler result; take-away with the insurer's files | "chroma", "eighteen", "less reliable", "May", "peer review", "nine", "sixty-four", "eighty-eight", "thirty-two", "three of four", "filler", "back", "depends", "insurer's own files" |
| s08 | Four conditions with ticks; grounding data into prompt; "Everything" crossed; take-away | "fit", "arithmetic", "readable", "agree", "answerable", "guidance", "grounding", "final answer", "focused", "everything" |
| s09 | Four failure tiles; select step; privacy rows; cost and waiting bars; stuffed and focused call rows | "too long", "selects", "two versions", "quote either", "poor scans", "confidential", "privacy page", "other customers", "model providers", "train", "cost", "each time", "focused" |

All match the plan's section 8 visual plan except where section 1 above records a Draft 1 change.

## 4. Facts re-read on 21 December 2026

S1 (updated 16 Dec 2026), S2 (16 Dec 2026), S5 (15 Dec 2026), S19 (5 Jun 2026, inside the 6-month product window). S8, S9, S10 unchanged. Details in `Segment1_source_attribution.md`. Recheck all four Microsoft pages on the recording date (W1-19).

## 5. For a person to judge (Pending)

- Watch the page with voice end to end, subtitles on and off.
- Listen to s01 and s05 for pronunciation (no `pronounce` entries were needed; W1-20 remains open).
- Confirm the illustrative second-approval rule is acceptable as a continuity device with Video 4.
- Academic check of the output-cap floor "about four thousand" (older text models at 4,096), flagged in the pilot and still open.

## Draft 1.1 (21 December 2026)

Internal review draft, built with `--ignore-gates` and voiced (Edge, Andrew Multilingual, -10%). Gate 1, pilot acceptance, Gate 2 and release remain **pending**. Automated results are "Automated Pass" at most.

### Runtime

| | Draft 1 | Draft 1.1 |
|---|---|---|
| Opening: cover + agenda + outcomes | 19.4 + 22.2 + 23.0 = 64.6 s | 7.1 + 13.7 + 15.3 = **36.1 s** |
| Opening with presenter intro (about 29 s) | about 94 s | **about 65 s** (target 55 to 70) |
| Main video | 7:51.7, 119 lines, 1,055 words | **7:26.2**, 107 lines, 991 words |
| Assembled (intro 0:29 + main + outro 0:40) | about 9:01 | **about 8:35** (target about 10:00 or less) |

### Changes, with reasons

| Scene | Draft 1 | Draft 1.1 | Reason |
|---|---|---|---|
| s01 cover | Three spoken questions, 5 lines | One sentence picking up from the intro's last line; the three question pills fill on "three answers" and the agenda then names each | Opening target |
| s02 agenda | "So we answer those three questions in order. First, the words every limit is counted in..." | "We'll take them in order, starting with tokens, context window and maximum output, then how a long prompt is held, then when documents belong in one." | Opening target; "So we" tic removed |
| s03 outcomes | Six lines, recap sentence "Everything else rests on the first" | Three lines; all four outcomes still stated once; ring and "We start here" on "first" | Opening target; outcomes kept once in the week |
| s04 | "every response from the model reports how many it used"; "limits and charges are all counted in tokens" | "Azure OpenAI returns the count with each response"; "limits are counted in tokens, and so is pay-per-token billing"; opener now follows from the outcomes scene | Universal claims qualified (S2, S20) |
| s05 | Ranges for "each model it sells directly", output to 128,000; "setting the maximum output to ten thousand keeps that much of the window free"; 128,000 as "the smallest published size" (attribution); "Per-token pricing charges for the tokens a call uses" | Ranges scoped to "the Azure OpenAI chat models on that list", as of December 2026, output from about 4,096 to about 131,072; new caution "The output cap reserves no room."; we set the cap and keep the room free ourselves; 128,000 is "an illustrative window ... one size among many" (new screen label); "On pay-per-token deployments, the bill follows that number"; "That is the plan." cut | S1 re-read: the page says the cap does not reserve tokens, and gpt-oss lists 131,072; pricing qualified (S20); user correction on 128,000 |
| s06 | Long study citation ("in a study published in the Transactions of the Association for Computational Linguistics. They tested models with the answer placed at different points...") | "A Stanford-led team reported this pattern in twenty twenty-four. Across the models they tested, answers were most accurate with the relevant passage at the start or the end of a long input, and fell when it sat in the middle, right where our rule sits." 18 lines to 14 | Less research-report narration; position point and the insurer's rule kept |
| s07 | Chroma (July 2025, 18 models) plus preprint with 88 and 32 points | Preprint only: 88 points at 64,000 tokens, the drop grew with input length for such models, three of four newer models within six points, a different filler brought losses back; one phase instead of two | Chroma outside the evidence window (removed); fewer figures; length point carried by the in-window preprint |
| s09 | "Poor scans and tangled formatting reach the model as noise"; "Cost and waiting time grow with every token on every call" | "Scanned pages reach a text model as whatever extraction recovers, so a poor scan or a tangled table arrives as noise"; "On pay-per-token deployments, each extra token adds to the cost, and a long prompt adds to the wait, though a long answer adds more"; waiting bar now grows on its own word; phase 3 caption names the pricing and latency pages | Universal claims qualified (S20, S21, S22) |
| s08 | | Unchanged (voice reused from cache) | |

Editorial: no two-word sentence opener appears more than twice (Draft 1 had "So we" three times); "So" opens no sentence; contractions added where natural (we'll, that's, can't, it's not used). Pronounce map: `OpenAI: Open A I` added; `Chroma` dropped (no longer spoken).

### Automated checks (latest build)

| Check | Result |
|---|---|
| `check_animate.py --review` | 0 errors. Warnings accepted: cover (5 s), agenda (10 s) and outcomes (12 s) under their floors by design (opening target); no top-level motif; 13 style warnings: scene openers without a connector word (s02 to s09; each opener follows from the line before in meaning, read on the flow sheet) and possible passives "are counted", "be used", "being used" (natural as written). |
| `verify.py check --strict` | Automated Pass: 4,465 frames, no overlaps, nothing outside the content area, subtitle band clear, no negative sizes, no unsupported glyphs. |
| `sync_matrix.py` | Automated Pass: 165 anchors, 0 FAIL, 0 CHECK, 0 page errors, every media row OK. First run had 4 FAIL (s01 `bot`, `fly`, `qs`; s06 `start`), fixed with nudges; largest drift now +0.48 s (s08 `k4`, unchanged scene). |
| Contact sheets | Read: s01 end, s02 end, s03 end, s05 phase 1 and end, s06 phase 1 and end, s07 study and end, s09 grid and end. No overlap, nothing clipped, no stray lines; every figure labels what it measures. |

### Arithmetic

2,000 + 60,000 = 62,000 input; 62,000 + 10,000 = 72,000; 128,000 - 72,000 = 56,000 remaining; 62,000 + 3,000 = 65,000 used of 128,000. Unchanged from Draft 1. Ranges: 128,000 to 1,050,000 (windows), 4,096 to 131,072 (output caps), both read on 21 December 2026.

### Open items

- Academic owners: S8 (2024) and S21 (5 June 2026) are outside their windows and kept as "exception pending academic approval"; S19 is treated as general guidance (in window) and becomes an exception if treated as a product fact.
- Output-cap floor "about four thousand" rests on two older models still listed (gpt-4o 2024-05-13, GPT-4 Turbo); the ceiling "about one hundred thirty-one thousand" rests on gpt-oss.
- The cover shows the three question pills on "three answers" without speaking them; the agenda names them. A reviewer should confirm this reads well.
- `plan/source-register.md` needs S20 to S22 added and S9 marked removed (not edited by this worker).
- Listen to s04 and s05 for "Azure OpenAI" and "pay-per-token" (W1-20).
