# Segment 5 QC notes: Writing a Prompt That Says What Success Is

Draft 1, internal review build, 21 December 2026. Built with `--ignore-gates` because Gate 1 and pilot acceptance are pending; this output is a review draft and is not handed over. No approval of any kind is recorded. Automated results are marked "Automated Pass" or "Fail"; every human judgment row stays pending.

## Build

| Item | Value |
|---|---|
| Command | `python module-animator/scripts/build_scenes.py FDE/week1/animated-video/segment5 --ignore-gates` |
| Voice | Edge `en-US-AndrewMultilingualNeural`, rate -10%, all 9 scenes voiced (now cached in `_build/scenes/voice-edge/`) |
| Scenes | 9 (cover, agenda, 7 teaching scenes; no summary, no module close, no landing) |
| Runtime (page) | 8:42.0 |
| Narration words | 1171 |
| Subtitle lines | 129, each one line, 70 characters or fewer |
| Pronounce map | Chroma "Kroma", GCS "G C S" |

## Checks and real results

| Check | Result | Status |
|---|---|---|
| `check_animate.py <seg> --review` | 0 errors, 10 warnings (justified below); flow sheet read pair by pair | Automated Pass (warnings justified) |
| `verify.py check ... --strict` | 5223 frames: no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets` | 9 sheets plus per-line mid/end frames, all read | Read; defects below fixed |
| `sync_matrix.py <seg>` | 163 anchors, 0 FAIL, 0 CHECK, 0 page errors, 9 of 9 media rows OK; largest drift +/-0.40 s | Automated Pass |
| Listening (first scene pronunciation) | not possible inside this agent; the pronounce map is applied | Pending, human |
| Audio/animation sync after export, SRT | not exported (export only after Gate 2) | Pending, human |

### Justified warnings (check_animate)

1. `scene 1 (cover): 44 words, 18s, under the 30s floor`. Accepted by the worker brief: the cover continues from the presenter intro and runs 15 to 25 s (actual scene length 19.1 s).
2. `no top-level "motif"`. The pipeline template has no motif field in this unit's specs; the running motif is the insurer's single prompt, which opens in scene 1 and is placed in a model call in scene 9.
3. Scenes 3 to 9, first line without a connector (Yes / So / But / Now). Each opener names its scene's subject and follows from the previous close in meaning (agenda item order: define, gaps, context, success, rewrite, judge, model call). Forcing "So" or "Now" on every opener read as filler in the read-through; kept as written.
4. `scene 4 line 3: possible passive voice "is measured"`. "what slow is measured against" names the measure the model must guess; the active rewrite ("what we measure slow against") puts words in the client's mouth. Kept.

## Sync fixes (this build)

Drift before fixes: 3 FAIL (`c4` +1.11 s, `mf` +1.66 s, `old` +0.70 s). Fixes: nudges on `c4` (-1.0), `old` (-0.6), and `gcs`, `gaps`, `g1`, `tst`, `aim`, `f3`, `n1`, `rew`, `tick` (s03), `r3`, `pa` (-0.2 to -0.4) to bring drift within +/-0.4 s. The `mf` anchor was moved from "microsoft foundry" to "foundry": the matcher was taking the "Microsoft" of "Microsoft's" at the start of the line. The s04 question-mark fade now uses the same nudge as its fill, removing an overlap of "?" and "what?" that verify reported at 10.1 s.

## Visual defects fixed, by scene

- s01: the "?" was floating apart from the model; it now sits on the arrow into the model.
- s03: the ring covered the S chip and the publisher pills floated; the ring was redrawn under the chips inside the content area and the pills were aligned to the advice label.
- s04: the model was unlabelled (now "Model"); the "?" marks overlapped the gap fills (now they fade out first); the spread chart is titled "(schematic)" because it is not data.
- s05: the length bar is labelled "Stated length".
- s06: the pill touched the card edge; chips realigned.
- s07: arrow heads were hidden under the right card and rows were misaligned with the arrows; arrows dimmed oddly. Arrows end at the card edge and are level with each row; placeholder chips are dashed and pulse once on "alone".
- s08: the ghost answer card is labelled "An answer comes back" and fades out before the "Hypothetical answer" card appears (overlap removed).
- s09: Python pill text overflowed; widened. "Standing guidance" overlapped the developer-message text; moved.
- Prompt text on screen is 22 px or larger in every scene; the comparison in s07 is split into phases ("As typed", then "What discovery supplies") instead of shrinking it.

## Deviations from the plan, with reasons

- No summary scene: requested by the brief; the video ends on the prompt placed in a model call (plan scene 9).
- Questions in s04 and s08 were turned into statements (the logic check flagged runs of unanswered questions).
- Discovery findings are shown only as bracketed placeholders ("Still needed"), never as facts about the insurer; the rewritten prompt is labelled "Illustrative".

## Facts re-verified (WebFetch, 21 December 2026)

Full detail in `Segment5_source_attribution.md`.

- S19 Microsoft Learn, prompt engineering techniques: updated 5 June 2026, which is **outside the six-month product window** (window starts 21 June 2026; W1-18). Content still supports "give the model an out" and "not found"; the page says the techniques are not recommended for reasoning models, so the caption says so.
- S31 What is Microsoft Foundry: updated 16 December 2026; previous names Azure AI Studio and Azure AI Foundry. Narration and on-screen note use "Microsoft Foundry" and mention the old name.
- Foundry SDK quickstart (get-started-code): updated 2 December 2026; deployment name passed as `model=`, playground testing. **Not in the source register**; recommended for adding.
- S12 Carnegie Mellon preprint: v1 19 May 2025, v3 24 April 2026; "2x as likely to regress"; "simply specifying all requirements does not consistently help". Narration says "about twice as likely".
- S13 text-classification preprint: v1 4 February 2026 (inside the evidence window); higher variance with underspecified prompts.
- S20 OpenAI: developer messages prioritised ahead of user messages.
- S21 Google: now redirects to aistudio.google.com/docs/prompting-strategies; no date shown on the page.
- S22 Anthropic: success criteria and a way to test them before prompt engineering.

## Arithmetic

The only figure is "about twice as likely". The bars are 380 px (requirement stated) and 760 px (left unstated), a ratio of 2:1, and the chart is labelled as relative chance. No other numbers appear.

## Open items

1. W1-18: S19 is outside the product recency window; academic owners decide whether to keep it or replace it.
2. Add the Foundry SDK quickstart (2 December 2026) to `source-register.md` (not edited by this worker).
3. S21 Google page shows no date; date of reading is 21 December 2026.
4. W1-19: re-read S19, S20, S31 and the quickstart on the recording date.
5. Human listening pass for pronunciation, and the after-export sync and SRT rows.

## Pronunciation questions (W1-20)

- "GCS": mapped to "G C S"; confirm it is spoken as letters.
- "Foundry", "Anthropic", "Carnegie Mellon": no mapping; confirm Edge reads them correctly.
- "Chroma": in the map as "Kroma" for consistency with the unit, but it is not spoken in this video.

## Draft 1.1 (21 December 2026)

Revision of the committed Draft 1 (`923d259`), built with `--ignore-gates`; still an internal review draft. No approval of any kind is recorded.

### Runtime and opening

| Item | Draft 1 | Draft 1.1 |
|---|---|---|
| Main video (page) | 8:42.0 | 8:30.3 |
| Cover + agenda | 19.1 + 23.5 = 42.6 s | 15.5 + 17.6 = 33.1 s (target 28 to 38 s) |
| Scenes | 9 | 9 |
| Subtitle lines | 129 | 129 |
| Narration words | 1171 | 1122 |

Per scene (s): s01 15.5, s02 17.6, s03 68.0, s04 66.8, s05 59.5, s06 57.5 (unchanged), s07 91.6, s08 66.9 (unchanged), s09 67.1 (unchanged). Scenes 6, 8 and 9 were not reworded, so their voice comes from the cache.

### Changes, with reasons

- **s01 cover.** Draft 1 retold where the prompt came from (the chief operating officer) and had a "Rewrite" placeholder; Draft 1.1 picks up from the intro's "Those calls belong to whoever designs the prompt": "On this project, we design that prompt, working from what discovery finds in the interviews and reading we do before we build." Visual: designer figure "We design the prompt." with an arrow into the prompt, Discovery pill with Interviews and Reading feeding it, then the model and "What must it guess?". Reason: user correction (designer defines GCS, said early) and the shorter opening.
- **s02 agenda.** Four items now match the scene order (define and who decides; the four guesses; write and compare; judge and place). Narration 41 words, no "So" opener.
- **s03 GCS.** Added "All three are decisions, made by whoever designs the prompt. On this project that's us, working from discovery, and the model doesn't choose any of them." with a band under the columns ("The person designing the prompt decides all three." / "That is us, from discovery." / "The model does not choose them."). Vendor advice cut to OpenAI and Google (clear instructions, relevant context, stated format) plus Anthropic (success criteria and a test). Microsoft removed from this scene: S19 is outside the product window.
- **s04 vague prompt.** Removed the text-classification preprint (S13) and its schematic spread chart, and the "posted May 2025" detail; one CMU sentence remains (versions of two model families, preprint revised April 2026, about twice as likely to get worse, listing every requirement did not reliably fix it). The drift band now closes the study phase. Scene 78.6 s to 66.8 s.
- **s05 context.** The out now rests on Microsoft Learn *Safety system message templates* (updated 16 December 2026), replacing S19 (5 June 2026). Caution text changed to "A fallback helps, and it still needs testing." because the new page says system messages are not a complete solution and need evaluation. Contractions and varied openers.
- **s07 rewrite, redesigned.** Draft 1 showed the typed prompt in a left card and the rewrite on the right, then replaced the left card. Draft 1.1 is a heading-by-heading comparison: the typed prompt stays on a strip at the top ("As typed"); rows Goal, Context, Success; left column "The original" (Asks why claims are slow. No answer we could check. / These claim files, and nothing else. / Nothing stated.); right column "The rewrite" labelled "Illustrative"; an arrow into each rewrite row lands as the narration names that change, and each rewrite line appears on its words. Phase 2 replaces the left column with "What discovery supplies" (bracketed, dashed placeholders) and adds bracketed placeholder tags on each rewrite row. All text 22 px or larger (rewrite lines 24 px). Narration says "We made each of those choices, and discovery is where they come from."
- **Editorial pass.** Within the video no sentence opener occurs more than twice (counted by script: "On this", "It has", "For the", "It also", "So the", "The rewrite" twice each); "So" opens two sentences (s06, s09, both unchanged). No signposting openers; contractions added in the rewritten scenes.

### Checks (real results, final build)

| Check | Result | Status |
|---|---|---|
| `build_scenes.py ... --ignore-gates` (with voice) | 9 scenes voiced (s01 to s05 and s07 re-voiced; s06, s08, s09 from cache) | Built |
| `check_animate.py --review` | 0 errors, 12 warnings | Automated Pass (warnings justified below) |
| `verify.py check --strict` | 5106 frames; no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `sync_matrix.py` | 165 anchors, 0 FAIL, 0 CHECK, 0 page errors, 9 of 9 media rows OK; largest drift +0.40 s | Automated Pass |
| `verify.py sheets` | Sheets and per-line frames read for s01, s02, s03, s04, s07 and s05 up to line 12; the drive (C:) ran out of space (0 MB free) during the s05 render, so the s05 final lines (13 to 15) and the unchanged s06, s08, s09 were not re-rendered in this round | Partly read; see open items |

Warnings: cover 14 s and agenda 16 s under their floors (accepted: the brief sets cover + agenda at 28 to 38 s); no `motif` field (as Draft 1); scene openers without a Yes/So/But/Now connector (each opener continues the previous close in words; forcing "So" breaks the two-"So" limit); "is measured" passive in s04 (kept, as Draft 1).

Visual fixes this round: s05 caption date overlapped its first half (verify reported it); moved. s07 "Illustrative" pill touched "The rewrite"; moved right. Drift nudges added for `s3`, `q`, `cards`, `ring`, `disc`, `cells` (all were 0.41 to 0.51 s).

### Arithmetic

Only figure: "about twice as likely". Bars 380 px and 760 px, ratio 2:1, axis labelled relative chance with stated = 1. No other numbers.

### Open items

1. W1-18: S19 is replaced, not kept. The replacement page (Safety system message templates, 16 December 2026) and the Foundry SDK quickstart (2 December 2026) are not in `source-register.md`; please add them.
2. S20 (OpenAI), S21 (Google) and S22 (Anthropic) show no page date; they are treated as current on the read date, 21 December 2026. S21's register URL should change to https://aistudio.google.com/docs/prompting-strategies.
3. S12 is a preprint first posted May 2025; it is inside the evidence window only through its April 2026 revision. Academic owners to confirm that this counts.
4. Disk full: re-run `verify.py sheets` for s05 (final lines) once space is freed, and read them; no defect is expected (the strict check is clean).
5. Human listening pass (pronunciation), after-export sync and SRT rows: pending.
