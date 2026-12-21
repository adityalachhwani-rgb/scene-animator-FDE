# QC notes: Video 2, Reasoning, Repeatability and Cost

**Status:** internal review draft (Draft 1), built and voiced with `--ignore-gates` on 21 December 2026. Gate 1, pilot approval, Gate 2 and release are all pending. No result below is a human Pass: automated results are marked "Automated Pass" or "Fail"; everything a person must judge is "Pending".

## 1. Build summary

| Item | Value |
|---|---|
| Scenes | 9 (cover, agenda, 7 content). No summary, module close or landing. |
| Subtitle lines | 134, longest 70 characters |
| Narration words | 1,216 |
| Runtime (voiced) | 9:13.4 (Edge `en-US-AndrewMultilingualNeural`, -10%) |
| Plan estimate | 9.1 min for 10 scenes and 1,362 words; the summary is removed and the opening shortened |

## 2. Commands run and real results (final build)

| Command | Result | Status |
|---|---|---|
| `build_scenes.py FDE/week1/animated-video/segment2 --ignore-gates` | 9 scenes voiced (Edge dropped one call once; the builder retried), later builds from cache | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 12 warnings (justified in section 3) | Automated Pass |
| `verify.py check ... --strict` | 5,538 frames; no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets ... _build/sheets` | 9 sheets, 268 frames; every scene read (section 4) | Automated Pass (visual judgement Pending) |
| `sync_matrix.py FDE/week1/animated-video/segment2` | 167 anchors, 0 FAIL, 0 CHECK, 0 page errors; every media row OK; largest drift 0.24 s | Automated Pass |

The first voiced sync run gave 2 FAIL (s03 `billed` +0.72 s, s09 `r1` +0.67 s). Nudges were set from the measured drifts for every anchor beyond 0.25 s (45 anchors), and the rerun gave 0 FAIL with every drift within plus or minus 0.25 s.

## 3. Warnings and their justification

| Warning | Justification |
|---|---|
| Scene 1 (cover) 20 s, under the 30 s floor | Accepted by the brief: the cover continues from the presenter intro and runs 15 to 25 s. |
| No top-level `motif` | Optional field; the segment has no one-word motif. |
| First line without a connector: scenes 3, 5, 6, 7, 8, 9 | Advisory (SKILL.md). Each opener is a full sentence that follows from the previous scene's close; scenes 2 and 4 open with "So", where it reads naturally. |
| Possible passive "are billed" (s03 line 6, s08 line 4, s08 tagline) | The documented fact is that reasoning tokens are billed as output; the passive keeps Microsoft's meaning. |
| Possible passive "is relied on" (s06 line 14) | Natural idiom; the active form ("before anyone relies on anything") reads worse. |

Earlier rounds fixed: s07 opener ending in a colon, three "Because" logic warnings (s01, s06 twice).

## 4. Visual defects found on the contact sheets and fixed

| Scene | Defect | Fix |
|---|---|---|
| 3 | Arrow head of the looping thought path rendered far from the path (rotated element). | Head drawn as a fixed triangle at the path end. |
| 3 | The `"reasoning_tokens"` chip touched the reserve tile. | Column 2 moved up 30 to 50 px. |
| 1 | Third effect tile ran past x 1836. | Tiles at x 820, 1240, 1640; connectors start under the model label. |
| 5 | "80" lacked what it counts over. | Caption "different completions from 1,000 runs of one prompt"; server labelled "Server". |
| 6 | Claim-letter page clipped; "agree, which is 80%" a fragment; stop badge beside "We never promise..." read as a double negative; phase 2 had no illustrative label. | Taller page; "runs agree, so agreement is 80%."; stop badge beside "Promise identical answers."; caption "Illustrative example: five runs of one question about one claim letter." |
| 7 | Gap inside the formula. | Second term moved left. |
| 8 | Cost bars had no statement of what they measure. | Label "Cost of one call, in illustrative cost units"; one scale (1 unit = 5,000 px) for both bars. |
| 8, 9 | Non-palette green fill (`#E3F4EA`); green used for a non-success head. | White fill with green stroke for "Spare" (success); heads and dots navy or blue. |
| 9 | Example chips floated above the balance pans; empty band under the question. | Chips sit on the pans; "Which part is slow?" lowered; "Illustrative examples" label added. |

Pending (human): frame-by-frame alignment, icon placement and the sound-off reading pass.

## 5. Deviations from the plan, with reasons

1. **Scene 10 summary removed** (profile `intro_outro: true`). Nothing in it was unique: its four sentences restate scenes 3 to 9.
2. **Cover rewritten** (49 words, 20 s). It no longer greets or repeats the sponsor's questions from the presenter intro. It says that every question turns on tokens and starts with thinking.
3. **Agenda shortened** (62 words). It no longer says "The earlier arithmetic left a gap", which pointed to another video. The items now name their objects: reasoning model, reasoning tokens and reasoning effort; repeated runs; one insurer request; a single prompt.
4. **No pointers to other videos.** "Back in our token budget", "Take the earlier request" and "fits our window" are replaced. The request is now stated inline (sixty-two thousand input tokens, an answer of three thousand), and the window is called illustrative.
5. **Scene 6 example** is a claim letter: "on what date did the insurer receive the claim?". The plan used a complaint letter. The change keeps the insurer's claims case. No real dates are shown (Date A, Date B).
6. **Scene 9 ends on the decision.** The signals are applied to two illustrative insurer tasks, and the scene closes on "We don't yet know which part is slow, so finding out comes first." There is no forward pointer and no recap.
7. **Layouts:** scene 5 builds in three phases (mechanism, experiment, what it means for us) to stay under about six elements per frame.

## 6. Facts re-verified on 21 December 2026 (WebFetch) and changed

See `Segment2_source_attribution.md` for quotations.

- **S2** (updated 16 December 2026). Confirmed:
  - reasoning tokens are billed as output tokens and occupy the window;
  - usage reports them in `completion_tokens_details.reasoning_tokens` and `output_tokens_details.reasoning_tokens`;
  - the guidance is to reserve at least 25,000 tokens for reasoning and output, then tune;
  - one request can spend from a few hundred to tens of thousands of reasoning tokens (added to scene 4);
  - the effort values are none, minimal, low, medium, high, xhigh and max, and they are model-dependent.

  Change: the narration no longer reads as a complete list, and all seven values appear on screen.
- **S3** (updated 5 June 2026, unchanged). Determinism is not guaranteed, and the seed is a best effort. The page now redirects to Foundry (classic) and marks the feature Preview. It predates the product window, so it is flagged for W1-18.
- **S6** (not dated). Prices are per 1M tokens, separate for input and output, and vary by model and deployment variant. The price cells are placeholders, so no price is used.
- **S11** (10 September 2025). Confirmed: 1,000 runs at temperature 0 gave 80 unique completions, on Qwen3-235B-A22B-Instruct-2507. The cause wording is corrected to batch size changing with server load.
- **S32** (19 December 2024). Both quotations confirmed. The page is outside the evidence window; it is design guidance (W1-18).
- **S14** was not re-fetched. It is a stable announcement dated 24 February 2025.

## 7. Arithmetic (recomputed)

| Line | Computation | Result |
|---|---|---|
| Input cost | 62,000 x 2 / 1,000,000 | 0.124 |
| Output cost, no thinking | 3,000 x 8 / 1,000,000 | 0.024 |
| Call, no thinking | 0.124 + 0.024 | 0.148 |
| Output rate vs input rate | 8 / 2 | 4 times |
| Output with thinking | 3,000 + 7,000 = 10,000; 10,000 x 8 / 1,000,000 | 0.080 |
| Call with thinking | 0.124 + 0.080 | 0.204 |
| Increase | 0.204 / 0.148 = 1.378 | about 38 percent |
| Twenty-five runs | 25 x 0.204 | 5.1 units |
| Window | 62,000 + 25,000 = 87,000; 128,000 - 87,000 (window changed from 100,000 by the lead, to sit inside the published range) | 41,000 spare |
| Reserve covers output | 10,000 within 25,000 | yes |
| Agreement | 4 / 5 | 80 percent |

The narration, the on-screen values and the bar lengths all use the same figures. One cost scale is used for both bars, and one token scale for the window.

## 8. Open items for the academic owners (Nishchay and Vishnu)

- **W1-18:** S3 (5 June 2026) predates the product window, and S32 (December 2024) predates the evidence window. Keep each with its justification, or replace it.
- **W1-19:** on the recording date, re-check the S2 effort values, the 25,000 reserve and the usage field names.
- **W1-23 / P3:** "Is a single prompt enough" (scene 9) is a scope addition and still pending.
- The insurer examples in scene 9 (reading one claim letter; tracking every claim across systems) are illustrations of the signals. They are not client facts. Confirm they suit the case.
- Confirm the claim-letter agreement example in scene 6 replaces the plan's complaint letter.

## 9. Pronunciation (W1-20)

Not yet listened to by a person, so this item is Pending. Names to check in the voiced page:

| Name | Scene | Time |
|---|---|---|
| "Horace He" ("He" may be read as the pronoun) | 5 | about 3:27 |
| "Thinking Machines Lab" | 5 | |
| "Anthropic" | 4, 9 | |
| "hybrid" | 4 | |
| "zero point one two four" and the other decimals | 7, 8 | |

The `pronounce` map holds only the shared `Chroma: Kroma`. Add an entry if Edge misreads any of these.
