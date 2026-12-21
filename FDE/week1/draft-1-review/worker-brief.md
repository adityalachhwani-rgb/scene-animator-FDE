# Week 1, Draft 1: brief for a segment worker

Shared by every worker that builds one Week 1 main video (segments 2 to 7). Your own segment number, title and intro
text come in your task message. Written 21 December 2026.

## 0. Authority and limits

- **Authority.** The user has authorised internal review drafts of all seven Week 1 videos.
- **Gates.**
  - Gate 1 (Nishchay and Vishnu), pilot approval, Gate 2 and release are all **pending**.
  - Build with `--ignore-gates`.
  - Never run `gate.py record`, `pilot`, `pilot-approve` or `release`.
  - Never create `plan/gate-log.md` or `research/brief-exception.md`.
- **Out of scope for this draft:**
  - exporting any MP4 or SRT;
  - committing;
  - writing an intro or outro (the lead does those).
- **Files you must not edit:**
  - the plans and worker packs;
  - the master sheet;
  - other segment folders;
  - anything under `module-animator/` or `_archive-scene-animator/`;
  - `FDE/CHANGELOG.md`.
  
  If a pipeline problem blocks you, stop and report it. Do not patch shared files.
- **Your folder:** work only in `FDE/week1/animated-video/segment{N}/`.

## 1. Read first, in this order

1. `CLAUDE.md` (repo root).
2. `module-animator/SKILL.md`: the build part and the segment spec.
3. `module-animator/references/writing.md`, `module-animator/profiles/fde/writing.md`, `module-animator/profiles/fde/qc-guidelines.md`.
4. `module-animator/references/segment-spec.md`, `scene-design.md`, `animation-patterns.md`, `visual-qa.md`.
5. `FDE/program-documents/stakeholder-feedback.md`: past findings that must not recur.
6. Your pack: `FDE/week1/animated-video/plan/worker-packs/segment{N}-pack.md`. Your plan is `plan/individual-plans/segment{N}-plan.md`.
7. Your video's section of `FDE/week1/week1-consolidated-narration-review.md`: the draft narration to start from.
8. **The pattern to follow:** `FDE/week1/animated-video/segment1/segment1.yaml` and `segment1/scenes/scenes.js`.
   - Copy its helper layer: `at`, `P`, `gone`, `show`, `drawIn`, `tile`, `pill`, `txt`, `caption`, `page`, `clamp01`.
   - Copy its `SYNC` anchor table and its `window.__SYNC__` export.
   
   Do not copy its scenes or its content.

## 2. Mandatory changes from the plan

1. **No summary scene.** The FDE profile now has `intro_outro: true`, and `check_animate.py` fails a `summary`, a module close or a `landing`. The separate animated "Key principles" outro is the only recap.
   - Video 7 drops its summary, module close and landing as well.
   - If the plan's summary carries information that no teaching scene carries, move it into the scene it belongs to.
2. **End on the last teaching point.** The last scene ends on its worked example, decision or demonstrated result.
   - No closing statements: no "in this video we", "remember", "that is it", "we have seen".
   - No recap of the key principles.
3. **Never point to another video.** No "previous", "next", "earlier", "later", "last time", "the earlier arithmetic" or "we saw before".
   - Where the plan says "assumed from earlier", restate the fact inline as self-contained, for example "Take one request: sixty-two thousand input tokens in a one hundred thousand token window."
4. **Open straight from the presenter intro.** Your task message gives the intro. The viewer has just heard the presenter greet them and set out the situation and the stakes.
   - **Cover (scene 1):** about 15 to 25 seconds. Do not greet or retell the situation. Pick up with the lesson's first concrete question in the insurer case, in one or two sentences, and move on.
   - **Agenda (scene 2):** about 20 seconds, with three or four items, each naming its object. No long preamble.
   - Do not restate the Week 1 learning outcomes; only Video 1 shows them.
   - `check_animate` will warn that the cover is under the 30 s floor. That warning is accepted; note it in your QC notes.
5. **Narration voice.** Write as an experienced Forward Deployed Engineer explaining to a professional colleague: experienced developers, consultants and architects.
   - In each scene say why it matters, how it works, and what we would do with it on the insurer's project.
   - Do not read the on-screen text aloud. Say what it means.
   - Join scenes with stated reasons.
   - Avoid:
     - research-report language ("studies show", "the research indicates", "it is important to note");
     - generic AI phrases;
     - terminology the scene does not use.
   - Cite a study in one clause: who, when, what population. Then say what it means for the insurer.
6. **Case continuity.** Use the mid-size general insurer whose chief operating officer says claims are too slow.
   - Any example the intro names must be demonstrated in the main video.
   - Do not invent client facts, volumes, durations, interview findings or results.
   - Mark every illustrative number "Illustrative" on screen and say so in the narration once.
7. **Length.** Stay close to the plan's estimate, minus the removed summary and the shorter opening. Ten minutes is advised and twelve is the hard stop. Do not pad.

## 3. Synchronization (the Content team's top finding: text appearing seconds before or after the voice)

- **Anchor every animated element to the word that names it.** Each gets an entry in `SYNC`: `name: [lineIndex, 'anchor words', enterSeconds, nudge?]`.
  - The helper `at(h, line, word)` gives the word's position in its voiced line.
  - Children of one anchor may stagger by at most 0.5 s.
  - Never space reveals evenly, and never use `h.seg` on a hand-picked time.
- **Reveal pace:**
  - Reveal pointers one at a time as each is spoken.
  - Numbers appear when they are said.
  - Arrows, highlights and diagram changes land on their words.
- **Update rules:**
  - Every element is set on every `update` call.
  - No `Date.now`, `requestAnimationFrame`, CSS animation or `setTimeout`.
  - Old text fades fully out before new text fades in.
  - Every computed width or height is clamped with `Math.max(0, ...)`.
- **Verify on the real voice.** Build with voice, then run `python module-animator/scripts/sync_matrix.py FDE/week1/animated-video/segment{N}`.
  - Required: 0 FAIL, 0 CHECK, 0 page errors, and every media-check row OK.
  - Aim for drift within plus or minus 0.4 s, and use a nudge where needed.
  - This writes `Segment{N}_sync_matrix.md`.

## 4. Visual rules

- **Strict check.** `python module-animator/scripts/verify.py check <seg>/Segment{N}_video.html <seg>/scenes/script.json --strict` must be clean. Strict adds three checks:
  - **Subtitle band.** Nothing visible in y 918 to 981 between x 120 and 1800. Keep content above y 905. Source captions sit at y 1000, below the band.
  - **Negative sizes.**
  - **Glyphs.** Use no characters outside Latin-1 and typographic quotes. No not-equal, arrows, less-or-equal and the like: draw arrows as paths and write relations in words.
- **Contact sheets.** Run `verify.py sheets ... <seg>/_build/sheets` and **look at every scene's sheets** with the Read tool. Fix:
  - stray lines;
  - misaligned icons;
  - crowding;
  - unexplained elements;
  - unlabelled figures (a figure says what it measures, over what, and from where);
  - unlabelled comparison sides;
  - tables denser than about four rows by three columns;
  - text under 22 px.
  
  Split a crowded scene into phases.
- **Design.** Colours from `GL.C` only (red, green and yellow only for stop, success and warning), and no logos. At most nine content scenes, counting the cover.

## 5. Facts

- **Re-verify.** Using WebFetch, re-read every MONITOR or fast-changing source your pack names: model limits, reasoning settings, pricing, Foundry naming and status, and privacy.
  - The verification date is 21 December 2026.
  - The product window starts 21 June 2026; the evidence window starts 21 December 2025.
  - If a page changed, follow the page. If a claim cannot be verified, remove it or flag it. Never invent.
- **Recompute every number** in the narration and on screen, and show the arithmetic in your QC notes.
- **Keep provenance off the narration.** The narration carries only what a learner needs: who, when and what. The source detail goes in `Segment{N}_source_attribution.md`, in the format of `segment1/Segment1_source_attribution.md`.

## 6. Voice and pronunciation

- **Voice.** The profile's Edge voice (`en-US-AndrewMultilingualNeural`, `-10%`). Do not change it.
- **Pronunciation.** Use the yaml `pronounce` map for names, never the subtitle.
  - Shared entries: `Chroma: Kroma`.
  - Say "Forward Deployed Engineer" in full before "FDE".
  - List anything uncertain for W1-20 in your QC notes.
- **Iteration.** Iterate with `--no-voice`, then do the final build with voice:
  `python module-animator/scripts/build_scenes.py FDE/week1/animated-video/segment{N} --ignore-gates`.
  Edge may drop connections; the builder retries.

## 7. Checks to run before you report (all from the repo root)

```
python module-animator/scripts/build_scenes.py FDE/week1/animated-video/segment{N} --ignore-gates
python module-animator/scripts/check_animate.py FDE/week1/animated-video/segment{N} --review
python module-animator/scripts/verify.py check  <seg>/Segment{N}_video.html <seg>/scenes/script.json --strict
python module-animator/scripts/verify.py sheets <seg>/Segment{N}_video.html <seg>/scenes/script.json <seg>/_build/sheets
python module-animator/scripts/sync_matrix.py FDE/week1/animated-video/segment{N}
```

- `check_animate`: fix every ERROR, and fix or justify every WARN.
- `verify.py check --strict`: clean.
- `verify.py sheets`: read every sheet.
- `sync_matrix.py`: 0 FAIL, 0 CHECK.

## 8. Files to leave in your segment folder

| File | What |
|---|---|
| `segment{N}.yaml`, `scenes/scenes.js` | Sources of the words and the motion |
| `Segment{N}_video.html`, `_video_script.md`, `_video_provenance.md`, `scenes/script.json`, `scenes/voice.json` | Generated by the build (voiced) |
| `Segment{N}_sync_matrix.md` | Generated by `sync_matrix.py` |
| `Segment{N}_source_attribution.md` | Sources, re-read dates, corrections |
| `Segment{N}_qc_notes.md` | Your QC record: the commands you ran and their real results; justified warnings; the visual defects found and fixed in each scene; deviations from the plan, each with its reason; facts re-verified and changed; arithmetic; open items for the academic owners; pronunciation questions. Mark every automated result "Automated Pass" or "Fail"; never write a human "Pass". |

## 9. Your final report to the lead (your last message)

1. Status: built and voiced, or what blocked you.
2. Scene count, runtime, word count.
3. Check results as numbers: check_animate errors and warnings, `verify --strict` findings, sync anchors, FAIL and CHECK counts.
4. Deviations from the plan, and fact changes.
5. Open items.
6. **For the outro:**
   - the three or four key principles **as your video actually teaches them**, one sentence each;
   - a label of 22 characters at most for the worked example (the "known");
   - a label of 22 characters at most for where it applies next (the "unknown").
