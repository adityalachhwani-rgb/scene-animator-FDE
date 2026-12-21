# Pilot QC checklist: Video 1, Tokens, Windows and Long Documents

**Status:** internal pilot draft, built on 21 December 2026 with `--ignore-gates`. This is not Gate 1, not pilot approval and not production QC.

**How to read the Result column.**
- An automated check is never marked Pass. Its best result is "Auto-checked, human review pending", in line with the program rule for the QC tracker.
- Rows a person must judge are left blank in the Reviewer column.
- The program QC tracker (`animated-video/qc-tracker.xlsx`) was **not** edited.

**Build:** `Segment1_video.html`, 2,782 KB, voiced with Edge TTS `en-US-AndrewMultilingualNeural` at -10%, levelled to -16 LUFS. It has 10 scenes, 139 subtitle lines, 1,246 words, and a runtime of 8:54.8.

## A. Mandatory narration-to-animation sync checks (CLAUDE.md section 7)

| # | Check | Command or method | Result | Reviewer |
|---|---|---|---|---|
| 1 | Cues joined equal the narration; every line has a beat; each line is 70 characters or fewer | `build_scenes.py` refuses otherwise | Auto-checked, human review pending (139 lines, all with a beat) | |
| 2 | Every element is anchored to the line and word that names it. No `Date.now`, `requestAnimationFrame`, CSS animation or `setTimeout` | `SYNC` table in `scenes/scenes.js` (word anchors, not even spacing); `check_animate.py` | Auto-checked, human review pending | |
| 2a | Anchor drift against the voice's own word timestamps | `Segment1_sync_matrix.md` (174 anchors) | Auto-checked: 174 within 0.6 s, 0 FAIL, 0 CHECK, 0 page errors. Nine anchors drift by 0.4 to 0.59 s; listen to them first (list in section C). | |
| 3 | Old text fades out before new text fades in; final picture holds 1.5 s | `verify.py check` (overlap in every frame) | Auto-checked: 5,353 frames, no overlaps, nothing outside the content area, no scene errors. The 1.5 s final hold is set by the player, not measured here. | |
| 4 | `check_animate.py --review` | see section B | 0 errors, 18 warnings (all advisory, justified below) | |
| 5 | Contact sheets read scene by scene | `verify.py sheets` into `_build/sheets/` | Read by Claude for scenes 1 to 10. Defects found were fixed and re-checked (section D). | |
| 6 | Built with voice; pronunciation of the first scene checked by ear | voiced build; `pronounce: {Chroma: Kroma}` | Voiced. **Listening not yet done by a person.** | |
| 7 | Trigger line for each visual change written down and compared with plan section 8 | `Segment1_sync_matrix.md` (beat column, trigger line per element) | Auto-generated, human review pending. Departures from the plan are listed in `Segment1_pilot_review_notes.md` section 2. | |
| 8 | After export: MP4 end to end, audio and animation in sync, SRT timestamps | not applicable to this draft | **Not run: no MP4 exported** (export only after Gate 2) | |

## B. `check_animate.py --review` warnings and why each stands

| Warning | Count | Justification |
|---|---|---|
| No top-level `motif` in script.json | 1 | The profile does not require one. The running example (the insurer's paperwork) plays this role and continues to scene 10. |
| First line of a scene does not open with a connector ("So", "But", "Now") | 9 (scenes 2 to 10) | Advisory per SKILL.md. Each opener still answers the previous scene's last line in content. Adding a connector to every opener would make the "So, ... So, ..." pattern that past QC flagged. For reviewers to judge. |
| Possible passive voice: "is counted" (s02), "be used" (s05), "being used" (s06 line and tagline) | 4 | "Counted" and "used" describe how a limit works. An active rewrite ("every bill counts them") reads less clearly. For reviewers to judge. |
| LOGIC: a question follows a question (s01 lines 6 to 7) | 2 | These are the three framing questions of the video. Scenes 4 to 9 answer them in order, and the summary returns to them. |
| LOGIC: "Because" without a why-question (s02 line 4, s03 line 4) | 2 | "Because" here gives the reason for an order of topics, not the answer to a question. This is a false positive. |

No `fde_internal` or `course_label` finding: there is no internal or planning language in the narration or on screen.

## C. Anchors with the largest drift (listen first)

| Time | Element | Anchor word | Drift (s) |
|---|---|---|---|
| 0:04.8 | speech bubble | too slow | +0.52 |
| 1:39.4 | ability 2 tile | needs | +0.46 |
| 1:54.0 | ring on step 1 | model itself | +0.59 |
| 3:07.4 | window range bar | range | -0.54 |
| 4:45.7 | "Fits" pulse | whole file | +0.45 |
| 4:48.3 | "capacity" chip | capacity | +0.41 |
| 6:36.6 | condition 4 | supply | +0.48 |
| 7:35.0 | "noise" text | noise | +0.47 |
| 8:43.7 | caution badge | fails | +0.54 |

A positive drift means the element lands after the word starts. All values are inside the 0.6 s tolerance.

## D. Visual QC from the contact sheets

| Scene | Found | Fix | Re-checked |
|---|---|---|---|
| s01 | The return path was a dotted line drawn on, against the guide: dotted lines fade in and are never drawn | Solid tint line, drawn on "trust" | Yes |
| s03 | The "We start here" pill overlapped the "Vague request" label, and three curved arrows crossed the route line and cards | Label moved above the start of the route; the arrows were removed and the four steps now lift in turn on "builds" (beat updated in the yaml) | Yes |
| s04 | Sentence and chips overlapped during the crossfade | Sentence leaves before the chips enter | Yes |
| s05 | "Window 100,000 tokens" overlapped "Input 62,000" | Label moved | Yes |
| s05 | The tagline covered only the second half of the scene | Tagline "Published limits first, then a budget of our own" | Yes |
| s06 | A 13 px dashed connector read as a stray tick | Removed. The two high points pulse on "either end" (beat updated) | Yes |
| s07 | "88 points lost" fell outside the content area | Bar scale adjusted | Yes |
| s09 | "Waiting time" label ran into its bar | Labels and bars moved apart | Yes |
| s04 (open) | Fragment and mark chips are highlighted by scale only | Not changed; a blue fill could be considered | Reviewer |
| s09 (open) | Cost and waiting-time bars are illustrative and have no scale | The narration does not give numbers; reviewers to confirm this is acceptable | Reviewer |

## E. Environment and regression tests

| Test | Result |
|---|---|
| `check_env.py` | All OK: Python 3.12.10, PyYAML, openpyxl, edge-tts, Pillow, Playwright, Chromium, ffmpeg |
| `test_fde_profile.py`, `test_profile_checks.py`, `test_check_script.py`, `test_edge_helper.py` | Pass |
| `test_live_voice.py scenes --no-export` | All checks ok |
| `test_free_voice.py scenes --no-export` | 1 check fails: "each request is exactly one subtitle line". Lines ending in a comma or mid-sentence go to the voice helper without an added full stop, while the test expects one. This is a mismatch between the test and the player code, both unchanged since the initial commit, and not a defect of this video. |
| `test_voiceover_panel.py Segment1_video.html` | Fails: the test fills the OpenAI base URL field, which this player keeps hidden. Pre-existing; this video does not use the paid voice. |
| `test_voiceover_export.py` | Not run: it exports an MP4, and no export is allowed before Gate 2 |
| `test_mux.py` | Not run: needs Node.js, which is not installed and is not a pipeline dependency |

## F. Program QC rows a person must judge (not started)

- Academic accuracy and scope, against the unit outcomes and W1-23.
- Narration listening: pronunciation, pace and tone, whole video.
- Visual review in the browser at full speed, scene by scene.
- Agreement of the plan's section 8 visual plan with the built scenes.
- The Content team's review of on-screen text.
- All "(after export)" rows: they wait for Gate 2.
