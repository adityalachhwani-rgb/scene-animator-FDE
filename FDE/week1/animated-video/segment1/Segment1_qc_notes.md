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
