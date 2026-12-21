# Week 1, Draft 1.1: brief for a segment worker

One worker per main video. Your segment number and your video's corrections come in your task message. Written 21 December 2026. Draft 1 is committed (`923d259`), so you are **revising an existing, working video**: do not restart it.

## 0. Authority and limits (unchanged from Draft 1)

- Internal review drafts only. Gate 1, pilot acceptance, Gate 2, script approval and release are all **pending**. Build with `--ignore-gates`. Never run `gate.py record`, `pilot`, `pilot-approve` or `release`; never create `gate-log.md` or `brief-exception.md`.
- No MP4 or SRT export. No commits.
- Work only in `FDE/week1/animated-video/segment{N}/`, and **not** in its `intro_outro/` folder (the lead writes the intro and outro). Do not edit plans, worker packs, `source-register.md`, other segments, `module-animator/`, `_archive-scene-animator/` or the changelog. If a pipeline problem blocks you, stop and report it.

## 1. Read first

1. `CLAUDE.md`; `module-animator/references/writing.md`; `module-animator/profiles/fde/writing.md`; `module-animator/profiles/fde/qc-guidelines.md`.
2. Your current `segment{N}.yaml`, `scenes/scenes.js`, `Segment{N}_qc_notes.md`, `Segment{N}_source_attribution.md`.
3. `draft-1-review/worker-brief.md` (Draft 1 brief): its sync, visual and check rules still apply in full.
4. Your revised intro, which the presenter says just before your cover: `segment{N}/intro_outro/Segment{N}_intro.txt` (read only).

## 2. Editorial pass (all videos)

The user's finding: the narration still sounds mechanical in places. Make one focused pass so it sounds like an experienced Forward Deployed Engineer explaining a concept to a professional colleague.

- **Cut repeated constructions.** Named by the user: "So we", "Three words", "Each one", "With that in hand", "The model thinks harder", "We branch the possible causes". Measured across the seven videos: sentences opening "For the insurer" (10), "So we" (7), "A model" (7), "So the" (5), "Then we" (5), "Suppose, for" (4). Within your video, no sentence opener appears more than twice, and "So" opens at most two sentences.
- **Do not swap one tic for another.** Replacing every "So we" with "That's why we" is the same problem. Vary the sentence shape: sometimes the reason comes first, sometimes the example, sometimes a short plain statement.
- **Flow between scenes.** Each scene's first sentence follows from the point the previous scene ended on, as a stated reason or a consequence, in plain words. No signposting ("Now let's look at", "Next, we turn to").
- **Plain speech.** Contractions where natural ("it's", "we'll", "doesn't"). Short sentences mixed with longer ones. No research-report narration ("a study found that", strings of figures). Cite in one clause: who, when, what population, then what it means for the insurer.
- **Keep** all writing.md rules: we-voice, numbers spelled out, no dashes, no "not X but Y" contrasts, "Forward Deployed Engineer" in full before "FDE", "the client" consistently, no internal or planning language, no pointer to another video, no summary or recap.
- **Preserve** academic depth, the worked examples and the existing animations wherever possible. Change on-screen labels only where the words they show change.

## 3. Length

- **Opening.** The presenter intro now runs about 28 to 29 s. Intro plus your cover plus agenda (plus outcomes in Video 1) must come to 55 to 70 s, so **cover plus agenda: 28 to 38 s** (Video 1: cover plus agenda plus outcomes, about 35 to 40 s). The cover does not restate the intro's situation: one or two sentences that pick up from its last line. The agenda: three or four items, said briefly.
- **Main video.** Assembled length (intro about 0:29, main, outro about 0:40) should be about 10 minutes, so **aim for a main video of about 8:50 or less**. Trim repetition and research detail that does not change what the learner understands or does. Never cut teaching content only to meet the number; if your video cannot reach the target without losing content, say so and why.

## 4. Sources (re-check every one your narration or screen mentions)

Windows, as of the verification date **21 December 2026**: general evidence published or updated on or after **21 December 2025** (12 months); fast-changing product information (model limits, pricing, reasoning settings, product names and status, privacy terms) updated on or after **21 June 2026** (6 months).

For every source named in your narration, on screen or in a caption:

1. Fetch it (WebFetch) and record: title, publisher, working URL, publication date, last-updated date, verified 21 December 2026.
2. If it is outside its window, **try to replace it** with a recent primary source that supports the same teaching point (WebSearch, then fetch and read it). Prefer primary sources: official documentation, the paper itself, the court order itself.
3. If no recent source does the job and the older one is genuinely needed (foundational research), keep it, and write the reason in one sentence. It stays **"Exception pending academic approval"**; never call it approved.
4. If a historical statistic or research detail does not materially improve understanding, **remove it** from narration and screen.
5. **Never invent a citation.** Cite only what you fetched and read. If a page cannot be fetched, say so and do not rely on it alone.

Write the results in `Segment{N}_source_attribution.md` (Draft 1.1 section) and return them in your report as the table in section 7.

## 5. Illustrative numbers shared across videos

Keep these unchanged unless your corrections require it (report any change):
- one request: instructions 2,000 + claim files 60,000 = input 62,000; answer 3,000; illustrative window 128,000;
- Video 2's illustrative rates and the 0.204 cost per call, which Video 7 reuses;
- Video 7's worked scores (precision 6/8 and 7/9, recall 6/10 and 7/10).

## 6. Rebuild and checks

- Rebuild with voice: `python module-animator/scripts/build_scenes.py FDE/week1/animated-video/segment{N} --ignore-gates`. The voice is cached per scene and keyed by its text, so unchanged scenes are reused automatically; do not touch the wording of a scene you are not improving.
- Re-anchor every changed line in the `SYNC` table (lines shift when cues are added or removed: recheck every index after an edit in a scene).
- Required, as in Draft 1: `check_animate.py --review` 0 errors (justify warnings); `verify.py check --strict` clean; `verify.py sheets` and **read the sheets of every changed scene**; `sync_matrix.py` 0 FAIL, 0 CHECK, 0 page errors, every media row OK.
- Update `Segment{N}_qc_notes.md` with a "Draft 1.1" section: changes with reasons, the opening and runtime before and after, check results as numbers, arithmetic, open items. Automated results are "Automated Pass" at most.

## 7. Report to the lead (your last message)

1. Status, scene count, runtime before and after, opening (cover plus agenda) before and after.
2. Check results as numbers.
3. Change log: each notable change as "scene: before (short) → after (short), reason". Include every video-specific correction from your task message and how it was met.
4. Source table: `| Id | Source | URL | Published | Updated | Window (evidence/product) | Status: in window / replaced (by what) / removed / exception pending | Reason |`.
5. Open items for the academic owners.
6. For the outro: the three or four principles as your revised video teaches them (one sentence each), and any wording in the current outro script (`intro_outro/outro_slide/outro.yaml`, read only) that your video no longer supports.
