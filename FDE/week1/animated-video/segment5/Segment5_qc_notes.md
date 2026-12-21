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
