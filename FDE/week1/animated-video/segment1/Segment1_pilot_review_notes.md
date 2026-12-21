# Review notes and outstanding items: Video 1 pilot draft

**Status:** internal pilot draft, 21 December 2026, built with `--ignore-gates` on branch `fde/week1-pilot`.

- Gate 1 (Nishchay and Vishnu) is still pending.
- No gate, pilot choice or approval was recorded, and `plan/gate-log.md` does not exist.
- No MP4 or SRT was exported.

## 1. What to review, and where

| File | What it is |
|---|---|
| `Segment1_video.html` | The standalone video with voice. Open it in Chrome or Edge. |
| `Segment1_video_script.md` | Narration script, generated. |
| `Segment1_source_attribution.md` | Sources, re-read dates and corrections. |
| `Segment1_sync_matrix.md` | The trigger word and timing for every animated element, generated from the built page. |
| `Segment1_pilot_qc_checklist.md` | Automated results and the rows a person must judge. |
| `Segment1_video_provenance.md` | Claim-by-claim provenance, generated. |
| `segment1.yaml`, `scenes/scenes.js` | Sources of the words and the motion. |

## 2. Changes from the Phase 3 narration and plan (for academic review)

**Narration**

1. **Scene 1.** The last sentence was dropped: "So we start with what goes in, how much fits, and what happens to the middle of a long prompt." It repeated the three cover questions and the agenda that follows at once. This applies the "remove repetitive summaries" instruction.
2. **Scene 5.** "as of November" became "as of December twenty twenty-six", the date of the page as re-read.
3. **Scene 5.** The output cap became "from about four thousand", where it was "from about sixteen thousand". S1, re-read on 21 December 2026, still lists older text models at 4,096. **Needs an academic decision:** keep the low end, or narrow the statement to current models.

**On screen**

4. **Scene 8.** Four separate conditions are shown (fits, reads cleanly, files agree, answers the question), and the tagline reads "Four conditions that make it a sound design", to avoid "must".
5. **Scene 3.** The plan's arrows between steps were replaced by the steps lifting in turn on "builds", because the arrows crossed the route line.
6. **Scene 6.** The plan's dashed connector from the clause to the dip was replaced by the two high points pulsing on "either end", because the connector read as a stray tick.

**Taglines**

7. A tagline was added to each scene. Scene 5's tagline is "Published limits first, then a budget of our own".

The academic content (claims, sources, examples, order of ideas) is otherwise as in the Phase 3 plan.

## 3. Open decisions left open

| Id | Decision | Effect on this draft |
|---|---|---|
| W1-11 | Seven videos of about eight to nine minutes | Not decided. This draft runs 8:55. |
| W1-18 | Sources dated before their window (S5, S9 and S19 among them) | Not decided. On re-read, S5 is now dated 15 December 2026, inside the window. S19 (5 June 2026) and S9 (14 July 2025) are still before theirs, and the narration states their dates. |
| W1-19 | Re-read fast-changing facts on the recording date (S1, S2, S5 for this video) | Re-read on 21 December 2026 for this draft. Must be repeated on the recording date. |
| W1-20 | Pronunciations | Only "Chroma" is set, to "Kroma". Not confirmed by a person. |
| W1-23 | Sheet refinements P1 to P6 remain proposals | Not decided. Video 1 does not rely on them. `intake.py check` still warns that outcome 4 is carried mostly by deferred sections. |

## 4. Outstanding items

1. **Corrected V6 pre-work repository: not available locally.** The V6 sync improvements could not be compared. This draft uses its own word-anchored sync, checked against the voice's word timestamps. Needed to compare and adopt V6's method:
   - the V6 segment yaml with its cues and beats;
   - the V6 `scenes.js`;
   - any sync notes or review findings from V6;
   - any changed `player/lib.js` or `player.js`.
2. **Sync matrix generator.** The tool that writes `Segment1_sync_matrix.md` is a temporary script outside the repo (`sync_matrix.py` in the session scratchpad). If it should be reused for Videos 2 to 7, it should be added to `module-animator/scripts/` with a test. That is a pipeline change and needs your approval.
3. **Source register.**
   - S5's date in `plan/source-register.md` is 5 June 2026; the page now shows 15 December 2026.
   - S1, S2 and S19 also have newer dates.
   
   The register was not edited, because the plan is under Gate 1 review.
4. **Voice regression tests.** `test_free_voice` and `test_voiceover_panel` each fail on a mismatch with the player that predates this work (see the QC checklist, section E). `test_mux` needs Node.js.
5. **Git identity.** Earlier commits are by Suhani Talreja. The baseline commit `3775307` used a repo-local identity, "Aditya Lacchwani" with your Great Learning address, because no global identity was set. Change it with `git config user.name` / `user.email` if that is wrong.
6. **Not committed.** The pilot files are untracked on `fde/week1-pilot` and wait for your confirmation. `_build/` and MP4 files are ignored.

## 5. Questions for the reviewers

- Is the output-cap low end (about four thousand) right for teaching, or should the narration speak only of current models?
- Should the connector openers flagged by `check_animate` (scenes 2 to 10) be added?
- Is 8:55 the right length for this topic? It is under the 10-minute advisory.
- Are the illustrative cost and waiting-time bars in scene 9 acceptable without a scale?
