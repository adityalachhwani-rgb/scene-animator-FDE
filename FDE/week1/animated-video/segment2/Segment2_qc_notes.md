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

---

# Draft 1.1 (21 December 2026)

Revision of the committed Draft 1 (`923d259`) per `draft-1-review/worker-brief-1.1.md` and the user's corrections for this video. Built and voiced with `--ignore-gates`; internal review draft only. Gate 1, pilot approval, Gate 2 and release remain pending. No result below is a human Pass.

## 1. Runtime and opening

| Item | Draft 1 | Draft 1.1 |
|---|---|---|
| Main video (voiced) | 9:15.0 | 8:28.5 |
| Cover + agenda | 51.6 s (23.0 + 28.6) | 36.5 s (18.4 + 18.1) |
| Scenes | 9 | 9 (no summary) |
| Subtitle lines | 134 | 116, longest 70 characters |
| Narration words | 1,216 | 1,081 |

Per scene (s): s01 18.4, s02 18.1, s03 58.5, s04 65.2, s05 65.0, s06 60.2, s07 78.0, s08 75.0, s09 70.0. Assembled with intro (about 0:29) and outro (about 0:40): about 9:38.

## 2. Checks (final build)

| Command | Result | Status |
|---|---|---|
| `build_scenes.py ... --ignore-gates` | 9 scenes voiced with Edge (`en-US-AndrewMultilingualNeural`, -10%); later builds from cache | Automated Pass |
| `check_animate.py ... --review` | 0 errors, 15 warnings (justified below) | Automated Pass |
| `verify.py check ... --strict` | 5,090 frames; no overlaps, nothing outside GL.AREA, no scene errors; subtitle band clear, no negative sizes, no unsupported glyphs | Automated Pass |
| `verify.py sheets` | 9 sheets; every changed scene read | Automated Pass (visual judgement Pending) |
| `sync_matrix.py` | 171 anchors, 0 FAIL, 0 CHECK, 0 page errors, all 9 media rows OK; largest drift 0.24 s | Automated Pass |

First voiced sync run: 0 FAIL, 0 CHECK, 37 anchors beyond 0.25 s (largest +0.59 s, s05 `batch`). Nudges set from the measured drifts; rerun within plus or minus 0.24 s.

Warnings: cover 14 s and agenda 14 s written timing under the 30 s and 20 s floors (accepted: brief 1.1 sets cover plus agenda to 28 to 38 s; voiced 36.5 s). No `motif` (optional). First lines without a connector, scenes 2 to 9 (advisory; each opener follows from the previous scene's close, read pair by pair in the flow sheet; "So" openers were removed on purpose). Possible passives: s03 tagline "are counted", s03 line 7 "were generated", s08 tagline and line 4 "are billed" (the documented fact is about billing; the passive keeps Microsoft's meaning).

## 3. Changes and reasons

| Scene | Before | After | Reason |
|---|---|---|---|
| 1 | "a model that thinks spends tokens we never see" (49 words, 23 s) | "Of those three questions, reasoning comes first, since a reasoning model generates tokens the answer never shows" (36 words, 18.4 s); pill "Does more reasoning help?" | Opening length; anthropomorphism; picks up the intro's three questions |
| 2 | "So we take these questions in the order the arithmetic needs them..." (62 words) | "The terms come first, since the arithmetic needs them. ..." (34 words); item 3 "with and without reasoning tokens"; chip pulse removed | Opening length; "So we" tic |
| 3 | "Some models work through a problem... tells the model how much of that working to do... values run from none up to extra high and a maximum" | "A reasoning model generates extra tokens... These are reasoning tokens... billed as output... as Microsoft documents for its Azure OpenAI reasoning models... A parameter called reasoning effort sets how much reasoning the model applies, and its values run from none to max... A higher setting generally produces more reasoning tokens." New scope label and "More tokens" arrow. | Documented names (reasoning tokens, `reasoning_effort` values none to max); no "working"/"thinking"; billing qualified to the models the page covers |
| 4 | "Thinking first", "more reasoning is a cost with no guarantee of a gain", hybrid term from Anthropic February 2025, "answer straight away or think for longer" | "Reasoning first"; "Microsoft ties its top settings to evaluations that show a gain"; "Anthropic calls its current Claude Sonnet a hybrid reasoning model, and several Azure OpenAI models accept a reasoning effort of none"; switch "With reasoning / No reasoning" | Anthropomorphism; replaced out-of-window S14 with S14a; Microsoft xhigh guidance (S2) |
| 5 | "how adventurous the choice is"; 18 lines | "how much randomness goes into each token choice"; 15 lines; batch cause in one sentence | Anthropomorphism; length |
| 6 | Agreement only | Adds "Agreement measures consistency. All five runs could agree on the wrong date, so we also check the answers against the letter itself." New phase 2 right column; person figure replaced by a tick row | User correction: consistency is not correctness (said without a contrastive construction) |
| 7 | "as soon as the model starts to think" | "once reasoning tokens join the output"; opener ties to the test runs | Anthropomorphism; flow |
| 8 | "With thinking", "Then comes repetition. Testing a prompt means running it many times, so..." | "With reasoning"; "On Azure OpenAI reasoning models, both are billed as output"; "Testing multiplies that: twenty-five runs..." | Qualified billing; repetition cut |
| 9 | Anthropic December 2024 guidance (simplest solution; single call with retrieval and examples) | Microsoft Azure Architecture Center, December 2026: "use the lowest level of complexity that meets the need"; stair labelled direct model call, agent with tools, several agents; "Weighed for the insurer, the answer is still open" cut | Replaced out-of-window S32 with S32a; repetition |

Unchanged: all illustrative numbers and the worked examples.

## 4. Arithmetic (recomputed)

62,000 x 2 / 1,000,000 = 0.124; 3,000 x 8 / 1,000,000 = 0.024; 0.124 + 0.024 = 0.148; 8 / 2 = 4; 3,000 + 7,000 = 10,000; 10,000 x 8 / 1,000,000 = 0.080; 0.124 + 0.080 = 0.204; 0.204 / 0.148 = 1.378 (about 38 percent); 25 x 0.204 = 5.1; 62,000 + 25,000 = 87,000; 128,000 - 87,000 = 41,000; 4 / 5 = 80 percent. Narration, screen and bar lengths agree.

## 5. Sources

See `Segment2_source_attribution.md` section 5. S2 in window; S6 undated, no figure used; S3 (5 June 2026) and S11 (September 2025) exceptions pending academic approval; S14 replaced by S14a (Anthropic Claude Sonnet page, 28 September 2026); S32 replaced by S32a (Azure Architecture Center, updated 9 December 2026).

## 6. Open items

- W1-18: S3 and S11 exceptions; S14a and S32a to be added to `plan/source-register.md` by the lead.
- The illustrative 128,000-token window matches no current context window in S2's tables (it is the maximum output of the GPT-5 and GPT-6 models there). It stays labelled illustrative; confirm with the owners.
- W1-19: re-check effort values, defaults, billing statements and the 25,000 reserve on the recording date.
- W1-20 pronunciation (not yet listened to by a person): "Horace He" (s05), "Claude Sonnet", "Azure OpenAI" (s03, s04, s08), decimals in s07 and s08.
- W1-23 / P3 scene 9 scope addition still pending.
- Outro script (read only) still uses "thinks" and "thinking" and does not carry the consistency point; see the report to the lead.
