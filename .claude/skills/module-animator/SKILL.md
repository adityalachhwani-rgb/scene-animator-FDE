---
name: module-animator
description: Plans and builds a programme's video module as animated HTML videos with subtitles and a built-in voice (inputs from the programme's master sheet or a module-inputs.md, reconciliation, segment plan, then per segment a spec, subtitle lines with beats, an SVG animation on the GL template and one self-contained Segment{N}_video.html that previews, voices and exports MP4 + SRT). Works for any programme through a profile (profiles/<name>/profile.yaml); AINP is the first. Use when the user asks for an animated or scene-based video module, or says /module-animator with a profile and a unit folder.
compatibility: Designed for Claude Code. Needs python with PyYAML, openpyxl (to read a master sheet), edge-tts (internet access to Microsoft's speech service at build time), playwright (python -m playwright install chromium) and Pillow; ffmpeg for the voice and the headless MP4. No LibreOffice, no python-pptx, no API key.
metadata:
  version: "0.1"
  based_on: ainp-module 2.0 (inputs, topic-based spine, six-beat arc, planning, writing) and scene-animator (player, voice, verify)
---

# Module animator

Turn one unit of a programme (a week, a module) into a planned, built and checked set of animated videos. The unit's learning outcomes and conceptual topics decide what is taught, one video per topic; the research briefs supply the evidence. Each planned scene is one visual idea, animated on the Great Learning template (objects that act, a dotted path, two cards facing each other, one large number; `references/scene-kinds.md`), its narration split into subtitle lines with a visual beat each, and each segment ships as one `Segment{N}_video.html` that plays with a built-in voice and exports a narrated MP4 plus an SRT. The human audits at three gates (the plan, the transcripts, the videos); this skill executes.

Invocation: `/module-animator ainp_sample module5` (`$1` is the profile, `$2` the unit folder). Everything runs from the repository root. `{SKILL}` is this skill's folder, `{UNIT}` the unit folder, `{OUT}` is `{UNIT}/{output_folder}` from the profile (AINP: `animated-video`, so the slide pipeline's `video-content` is never touched).

## Context (load only this)

Work on one unit at a time: the unit folder named in the invocation (`$2`, for example `module5/`).

- **Read:** this skill's own folder (`SKILL.md`, `references/`, `assets/`, `scripts/`, `profiles/<chosen profile>/`) and the named unit folder (its `module-inputs.md`, research briefs, plan, segment specs and scenes).
- **Never read:** any other module folder (`module1/`, `module2/`, ... other than the unit being built), because earlier modules are not context for a fresh module. Do not borrow their narration, examples, plans or wording. Reuse comes only from this skill's `references/` and `assets/`, or from a module the user names explicitly.
- **Never read:** other profiles, `_archive-scene-animator/`, `PIPELINE.md`, `README.md`, `PIPELINE.pdf`, `__pycache__/`.
- **Profile exception:** whatever the chosen profile names always counts as the unit's context: the files `profile.py <profile> --context` prints, its `extra_reads`, and for FDE the unit's `active-inputs.yaml` and the files it lists (for example `FDE/program-documents/`). This block never overrides them.
- Subagents (transcript and animation workers) get only their own segment spec, the brief and the files that brief names.

## What is shared and what the profile sets

Shared by every programme, never changed per programme: the narration style (`references/narration.md`: the style rules, the voice and how it teaches, and the six-beat segment arc), the segment frame (`references/segment-planning.md`), the scene kinds and scene design, the GL brand, the voice engine, the checkers' core rules, the three gates, and the prompt template every brief follows (`references/prompt-template.md`).

Set by the profile (`profiles/<name>/profile.yaml`, loaded with `python {SKILL}/scripts/profile.py <name>`): how the master sheet maps onto `module-inputs.md`, what a unit is called, where the briefs are, the audience, the three module-close readers, which inputs sections are deferred (no scene), runtime limits, the default voice, the narration rule packs, and the programme's own writing additions (`profiles/<name>/writing.md`). A new programme gets a profile by copying `profiles/_template/`; no code changes.

## Before you start

1. **Profile.** Run `python {SKILL}/scripts/profile.py $1`. Stop and list the profiles if it fails. A profile that names a file in `require_files` (FDE does) refuses to load until the file exists, so a missing guideline stops the run here. Then run `python {SKILL}/scripts/profile.py $1 --context`: it prints, in reading order, every guide the profile adds (writing additions, program context, QC guidelines, research prompt, program documents, seed material). Read each one that exists before you plan or write.
2. **Inputs.** `{UNIT}/module-inputs.md` is the one input file.
   - Missing, and the profile has a `sheet`: write it from the sheet row, taking the unit number from the folder name (`module5` is 5, `week1` is 1; ask the user only when the name has no number): `python {SKILL}/scripts/intake.py sheet --profile $1 --unit 5 --out {UNIT}/module-inputs.md`. A profile can name units that have no number (`prework` in FDE).
   - Missing, and no sheet: stop. Point the user to `{SKILL}/assets/module-inputs-template.md`.
   - Then always: `python {SKILL}/scripts/intake.py check --profile $1 {UNIT}/module-inputs.md`. Stop on any error. Its JSON (outcomes, topics with their subtopics, tools, deferred titles) is what planning works from. Print every warning to the user at gate 1; a learning outcome that only the deferred sections carry is a decision for the academic owner, never one to settle in the plan. Never reconstruct a section from the briefs.
3. **Briefs.** The files the profile's `research_glob` matches under `{UNIT}`, plus any `seed_material`. At least one must exist. A profile with `research.required_briefs` (FDE: the ChatGPT, Gemini and Claude briefs) needs every one of them, each a real document, before reconciliation starts: run `python {SKILL}/scripts/gate.py briefs --profile $1 --unit {UNIT}` and stop if it fails. The only exception is `{UNIT}/research/brief-exception.md` with `Approved by:`, `Missing:` and `Reason:` lines written by a person; never write one yourself. Read each brief in full, as free text; cite a passage by its first words, never a heading.
4. **Writing and programme guides.** Read `references/writing.md`, then every file `profile.py $1 --context` lists. Together they govern every word you and the workers write, including the plan and your replies.
5. **Recorded gates.** For a profile with `gates.enforce_export`, `python {SKILL}/scripts/gate.py status --profile $1 --unit {UNIT}` shows where the unit stands; `build_scenes.py` refuses without gate 1 and `generate_scene_video.py` without gate 2.

## Workflow

Do not create any segment folder before gate 1 closes.

**Resuming.** Read the files that exist before starting: if `{OUT}/plan/gate-log.md` shows gate 1 approved, go straight to step 7 (the pilot first); if `{OUT}/plan/` holds a plan that has not been approved, run its checks and go to step 6; if a segment folder exists, run step 8 on it before writing anything. Never rebuild a plan that exists unless the user asks for a revision.

1. **Load.** Read the inputs file, the briefs, both writing guides, `references/segment-planning.md`, `references/narrative-arc.md` and `references/scene-design.md`.
2. **Reconcile.** Reconciliation comes before any plan and must name every required brief. Write `{OUT}/plan/reconciliation.md` with the seven sections in segment-planning.md; section 7 is the status of each learning outcome from the briefs. No merged prose brief. When the profile sets `plans.individual`, also write `{OUT}/plan/source-register.md` (one row per source: id `S1`, title, publisher, URL, published, last updated, accessed, used for, documented or illustrative or lesson, and whether it falls inside the profile's research windows) and `{OUT}/plan/open-decisions.md` (every conflict, gap and academic question, with who decides).
3. **Shape and spine.** The learning-outcome table, the topic-coverage table and the shape sheet, then one segment per conceptual topic, in the inputs' order, each with its job, outcomes and title (segment-planning.md steps 2 and 3). Every deferred item goes under "Deferred" and gets no scene.
4. **Scenes.** Read `references/slide-elements.md`. Lay out each segment on the frame: cover, agenda, content, summary (final segment: summary, module close, landing). Order the content by the beats, pick every layout by its content trigger, name the brief passage each scene draws on, and sketch the two to four pictures each scene builds through (`scene-design.md`). Note under "Folded in" anything moved into narration to stay within the runtime.
5. **Write the plan.**
   - Consolidated (profile `plans.individual` false, AINP): `{OUT}/plan/segment-plan.md` from `assets/segment-plan-template.md`, with the profile's audience and readers filled in. Run the validity checks at its end.
   - Individual (`plans.individual` true, FDE): write `{OUT}/plan/coverage-matrix.md` (a row per learning outcome and a row per topic and subtopic, each with the segment and scenes that teach it, or "deferred" or "decision needed"), the index `{OUT}/plan/segment-plan.md` (spine, shape sheet, deferred list, module close, and a link to each plan file), and one `{OUT}/plan/individual-plans/segment{M}-plan.md` per segment from `assets/individual-segment-plan-template.md`, all fourteen headings. Then run `python {SKILL}/scripts/plan_check.py --profile $1 --unit {UNIT}` and fix every error. No video has a fixed minute count: estimate it from the words, say why the topic needs it, and propose a split in section 12 when it cannot be taught coherently inside the profile's stop.
6. **Gate 1.** AskUserQuestion: approve the plan, or revise with notes. Include the plan path, the inputs file path (say when intake wrote it from the sheet, so the user checks it too), the intake warnings, `open-decisions.md`, segment and scene counts, and the estimated runtime. Loop until approved. Gate 1 approves the academic content and the detailed plans together. Record only the person's decision: `python {SKILL}/scripts/gate.py record --profile $1 --unit {UNIT} --gate 1 --decision approved --by "<name>"`; the script refuses without every required brief (or a signed exception) and a passing `plan_check.py`. Then name one segment as the pilot (`gate.py pilot --segment M`), build and check only that one (steps 7 and 8 for it) and show it to the person. Only when the person accepts it, record `gate.py pilot-approve --by "<name>"`; `build_scenes.py` refuses every other segment until then.
7. **Dispatch.** For every segment, fill `assets/worker-brief-template.md` (GOAL / CONTEXT / SUCCESS CRITERIA, `references/prompt-template.md`) with absolute paths, the profile's values and the segment's plan table. With individual plans, run `python {SKILL}/scripts/worker_context.py --profile $1 --unit {UNIT} --segment M --write` for each segment and give the worker `{OUT}/plan/worker-packs/segment{M}-pack.md` in place of the whole brief set: its own plan, the passages the plan cites, its outcomes and topic, and the list of guides to read. The worker is never given the other segments' plans, the full briefs or the master sheet. Launch one general-purpose subagent per segment, all in one message so they run in parallel. Workers cannot ask questions and must not be told to.
8. **Collect and cross-check.** When every worker has reported, for each segment run `scripts/check_animate.py` and `scripts/verify.py check`, then `verify.py sheets` into `{segment}/_build/sheets/` and Read every sheet. Across segments: titles differ; every segment has its agenda and summary; each summary's last sentence hands off to the next segment by content or title; the module's last scene is a `landing`; every subtopic in the coverage table reached a scene; every agenda names the terms its segment defines; the same running example and labels where segments share them; no narration names a document, a source in generic terms, a beat or a segment number. Run the two reading passes in `references/visual-qa.md`. Write `{OUT}/plan/review-sheet.md`: per segment, the spec, HTML, video script, provenance and sheets paths, scenes, subtitle lines, words, runtime, checker and verify results, and a two-line defect note.
9. **Gate 2.** For a profile with a `qc_tracker`, first build the tracker: `python {SKILL}/scripts/qc_tracker.py build --profile $1 --videos "<titles separated by |>" --out {OUT}/qc-tracker.xlsx`, then fill Status from the automated results as at most "Auto-checked, human review pending" (never Pass) and leave AO Comments blank. `qc_tracker.py check` confirms the columns. One AskUserQuestion after the review sheet and the tracker exist: the user opens each `Segment{N}_video.html` (see "Hand-over"), watches it, reads its provenance, and confirms the module or returns amendments per segment. On amendments, send each segment's notes to its worker with SendMessage; if the worker is unreachable, launch a fresh worker with a new G/T-C-S brief carrying the original brief, the notes, and the existing spec and scenes.js paths, with the instruction to edit them. Re-run step 8 for the amended segments and present gate 2 again. A change to segment count or order returns to gate 1.
   - Wording changes come back as notes, never as page edits: the page's subtitles are read-only because the voice is built in. Carry each change into the yaml (narration and matching cue together) and rebuild.
10. **Hand off.** Gate 2 is recorded only when a person has approved the review package and every tracker row that can be judged before export is Pass or Not applicable; `gate.py` refuses otherwise. After gate 2, print for each segment the headless command and the in-page export (see "Hand-over"), and remind the user to watch every MP4 before anything goes to the content team. Do not run the video build unless asked. After the MP4 and SRT exist, the rows marked "(after export)" (MP4, audio and animation synchronization, timestamped transcript, SRT) are judged by a person, and `gate.py release --by "<name>"` records production sign-off only when every row is Pass or Not applicable and both files exist for every segment. Until release, the unit is not production-ready.

## Converting a segment already built as slides

A unit built by a slide pipeline (for AINP, `ainp-module` in `video-content/`) already has an approved plan and a spec per segment with approved narration. Its specs read here unchanged except for one added line, `profile: <name>` (`briefs` is read as `refs`). Skip steps 1 to 9 (the narration is already approved, so there is no gate 1.5): copy `video-content/plan/` and each `segment{M}/segment{M}.yaml` (plus any artifact image) into `{OUT}/segment{M}/source/`, add the `profile` line, then dispatch as in step 10 with one change: replace the GOAL and the locked-words paragraph of the brief with *the narration is approved; keep every word; add `tagline`, `cues` with beats and `pronounce`, and write `scenes.js`.* Steps 11 to 13 are the same.

## What a worker produces

`content/` holds what is handed over, `scenes/` the animation, `source/` everything else (`scripts/layout.py`). A segment built before this layout has no `source/` folder; leave its files where they are, and the scripts read and write them there.

```
{OUT}/segment{M}/source/segment{M}.yaml           the spec, the only text file anyone edits
{OUT}/segment{M}/source/approved_transcript.json  the words approved at gate 1.5 (written by check_animate.py --approve)
{OUT}/segment{M}/scenes/scenes.js                 the animation, the only code file anyone edits
{OUT}/segment{M}/scenes/script.json               generated by build_scenes.py
{OUT}/segment{M}/source/intro_outro/              Segment{M}_intro.txt and outro.yaml
{OUT}/segment{M}/source/Segment{M}_video_script.md      generated: the narration, scene by scene, with the voice notes
{OUT}/segment{M}/source/Segment{M}_video_provenance.md  generated: read this first when auditing
{OUT}/segment{M}/source/content_page/             written later by /content-page: content.json and slide screenshots
{OUT}/segment{M}/source/_build/sheets/            contact sheets from verify.py
{OUT}/segment{M}/content/Segment{M}_video.html    generated: the player (preview, built-in voice, export)
{OUT}/segment{M}/content/Segment{M}_video.srt     generated: subtitles, written by every voiced build
{OUT}/segment{M}/content/Segment{M}_video.mp4     rendered after gate 2
{OUT}/segment{M}/content/<video title>.html, .pdf  the content page, built later by /content-page
```

## Scenes (`scenes.js` API)

Fixed design: canvas 1920 x 1080; content area `GL.AREA` x 84 to 1836, y 190 to 1020; the title block (scene title, Montserrat bold 60 px navy, and the grey tagline) is drawn by the player and never animated; colours from `GL.C` only, red, green and yellow only for meaning; Montserrat embedded; flat, rounded, soft-shadow style; calm pace; subtitles one line, 70 characters or fewer, never burned into the video.

```js
SCENES.s01 = {
  build(h)  { /* create elements at their FINAL position; return state */ },
  update(h, state) { /* pure function of time: set every animated property each call */ }
};
```

`h` (see `player/lib.js`): `h.C`, `h.AREA`, `h.seg(lineIndex, offset, duration, ease)` (progress 0..1 anchored to a subtitle line, scaled by that line's speed), `h.cue(i)`, `h.breathe`, `h.set(el, {x, y, s, r, o})` (relative to the built position), `h.el`, `h.group`, `h.along(path, p)`, `h.draw(path, p)`, and the kit `label card circle dotted line arrow doc person bot server badge`. The template's helpers (`tile pill docCard icon* dbIcon ap drawIn`) live in `assets/project_template/scenes.js`: copy the ones you use into the segment's file.

Rules: every animated element is `h.set` on every `update` call; no state between calls; no `Date.now`, `requestAnimationFrame`, CSS animation or `setTimeout`; fade the old text fully out before the new one fades in; scene ids match `script.json`. `references/animation-patterns.md` holds the layout limits and motion rules; `references/scene-design.md` holds phases and how each scene kind becomes an animation.

## Timing

0.5 s before the first line and 1.0 s after the last line of every scene (the finished picture holds), 0.3 s between lines on a page without a voice. A line lasts its `dur` (floor: words / 2.4 + 0.3 s) until a voice exists; with a voice, every line lasts as long as its own voice, so picture and voice cannot drift. Animation holds its final state until the scene ends.

## Subtitle review loop (every segment, before building the animation)

`check_animate.py --review` runs the subtitle checker (`check_script.py`) over `scenes/script.json` and prints its flow sheet. One round: fix every ERROR; fix or justify every WARN; read the flow sheet pair by pair (does each line read on its own; does every question get one answer; is anything used before it is introduced; does a line split a name, a number and its unit, or an article from its noun). Fixes go into the yaml (narration and cue together), then rebuild and run again. Stop when a round is clean; give up after five rounds and record what is left.

After gate 1.5 the words are locked: the animation worker fixes only where lines break and what their beats are, and reports any wording finding.

Narration opens scenes by its own rules (`narration.md`, "One talk: openers and joins"), so the subtitle checker's connector-variety warnings ("first line of a scene should open with a connector") are advisory: clear them where a connector reads naturally, otherwise justify them in the report. Its logic-flow errors are errors.

## Voice

The voice is made at build time and travels inside the page. `build_scenes.py` calls `scripts/edge_voice.py`: one Microsoft Edge TTS call per scene (free `edge-tts` package, no key, no account), so the scene is read as one continuous thought; Edge's word timestamps give each subtitle line its start; the audio is levelled to -16 LUFS, encoded as 32 kbit/s MP3 and written with the line starts to `scenes/voice.json`, which the page embeds (about 0.25 MB per minute).

- Voice and pace: the profile's `voice` (default `en-US-AndrewMultilingualNeural` at its natural pace, `+0%`, about 170 words a minute with pauses; never a negative rate, which sounds stretched); a spec may override with `edge_voice` and `edge_rate`. Keep one voice across a module. `python {SKILL}/pipelines/generate_scene_video.py --list-voices en-` lists voices.
- A scene whose words did not change is not voiced again (cache in `_build/scenes/voice-edge/`). The first build needs internet access; each scene's text is sent to Microsoft's speech service. `--no-voice` builds a silent DRAFT page while iterating offline; the final build must run without it, and `check_animate.py` fails a page with no voice. The voice is always on in the page (there is no sound toggle); it starts when the viewer presses Play.
- Pronunciation: Edge takes no instructions. Every name the voice notes respell must be in the spec's `pronounce` map (applied to the spoken text, never the subtitle). Listen to the first scene of each segment and add any word Edge gets wrong.
- Edge sometimes drops a call ("No audio was received"); the builder retries up to four times.

## Hand-over (say this at gate 2 and at the end)

1. Open `content/Segment{N}_video.html` directly in Chrome or Edge (double-click; the address bar starts with `file:///`). Press Play: the voice is built in.
2. *Download MP4 with voice-over* renders 1080p, 60 fps with the voice embedded (roughly 2 s per second of video; keep the tab in the foreground); *Download SRT* gives the subtitles. Subtitles are never burned in.
3. Or headless: `python {SKILL}/pipelines/generate_scene_video.py {OUT}/segment{M}` (same Edge voice and cache, 1080p60 MP4 and SRT into `content/`, about 4 s of wall time per second of video; `--voice` picks another voice).
4. To change words: edit the yaml (narration and cue together), rebuild, reopen the page.

## Intro and outro (when the profile sets `intro_outro: true`)

Each segment's one video runs: a blank, silent intro slot (white, about 30 s; the speaker's on-camera intro is laid over it later), the segment, then a voiced "Key principles" outro with a gray avatar PIP box in the bottom-right corner (x 1450 to 1920, y 820 to 1080, as in the slide template). The worker writes `segment{N}/source/intro_outro/Segment{N}_intro.txt` and `segment{N}/source/intro_outro/outro.yaml` with the segment; `build_scenes.py` adds both to the video, and `check_animate.py` fails a segment without them. The user approves them at gate 2 with the segment. Read `references/intro-outro.md`.

## Gotchas

- Workers have no AskUserQuestion. All three gates run here.
- `segment{M}/source/approved_transcript.json` holds the words approved at gate 1.5. Only `check_animate.py --approve` writes it, and only after the user has approved.
- The inputs file is the source of truth for what is taught; the yaml for words; `scenes.js` for motion. Never edit `script.json`, the HTML, the video script or the provenance file by hand; rebuild.
- Every spec starts with `profile: <name>`; the builder refuses a spec without a known profile.
- The frame is checked: scene 1 `cover`, scene 2 `agenda`, last `summary` (final segment: `summary`, `close` module close, `landing`), at most the profile's `content_scenes_max` content scenes.
- `cues` joined must equal the narration exactly; change both together. The builder shows the first difference.
- Never use a negative `edge_rate`: it stretches the audio and sounds slowed down. The narration is planned for the voice's natural pace (`wpm` in the profile), so adjust the word count, not the rate.
- Quote any YAML value that contains `: ` or ends with a colon; quote cue texts that start with a quote mark.
- Straight quotes become curly ones in the subtitles automatically; dashes do not, and fail.
- Windows: the file system ignores case, so never keep two files whose names differ only in case.
- `scripts/test_profile_checks.py` covers the profile, frame, rule packs and intake; `scripts/test_*.py` the player and voice code. Run them after touching `scripts/` or `player/`.

## Files in this skill

- `profiles/<name>/`: `profile.yaml` (the programme's settings), `writing.md` (its narration additions), `research-prompt.md` (its research prompt template), and for a programme that sets them `program-context.md`, `qc-guidelines.md`, `qc-parameters.yaml`, `qc-tracker-template.xlsx`. `profiles/_template/`: copy it for a new programme.
- `references/writing.md`: every word in every deliverable, shared by every programme. `references/prompt-template.md`: how every brief this skill writes is structured. `references/script-design-principles.md`, `references/subtitle-writing.md`: subtitle rules.
- `references/segment-planning.md`, `references/narrative-arc.md`, `references/slide-elements.md`, `references/provenance.md`: inputs, reconciliation, coverage, spine, frame, arc, layouts, sources.
- `references/scene-design.md`, `references/animation-patterns.md`, `references/visual-qa.md`: slide to scene, motion rules, the eyes-only checklist.
- `assets/module-inputs-template.md`, `assets/segment-plan-template.md`, `assets/individual-segment-plan-template.md`, `assets/worker-brief-template.md`, `assets/segment-spec.md`, `assets/example-segment.yaml`; `assets/project_template/` (helper kit); `assets/examples/agentic-rag/` (a worked animation); `assets/backgrounds/`, `assets/fonts/` (the GL template and Montserrat).
- Added from scene-animator PR 2 (used by profiles that opt in; FDE keeps the workflow above): `references/narration.md` (one narration guide) and `references/scene-kinds.md` (scene kinds); `assets/module-plan-template.md` and `assets/transcript-brief-template.md` (transcript-first, gate 1.5 flow); `scripts/layout.py` (split `source/`, `scenes/`, `content/` segment folders; a segment without `source/` keeps its old layout), `scripts/monologue.py`; the separate `/content-page` skill (`.claude/skills/content-page/`) builds the reading page and PDF after gate 2; profiles `maia` and `excel_for_beginners`. Profile key `intro_outro_in_video: true` folds `intro_outro/` into the segment video (maia); without it the intro and outro stay separate videos (FDE).
- `scripts/profile.py` (load a profile), `scripts/intake.py` (sheet row to module-inputs.md; check), `scripts/build_scenes.py` (yaml to script, voice, video script, provenance, HTML), `scripts/check_animate.py` (frame, narration, subtitle and build checks), `scripts/narrationrules.py` (shared rules and rule packs), `scripts/check_script.py` (subtitle checker), `scripts/edge_voice.py` (built-in voice), `scripts/build_preview.py` (bundler), `scripts/verify.py` (overlap, bounds, sheets, frames), `scripts/render_mp4.py` (headless render), `scripts/research_prompt.py` (fill the research prompt template, date required), `scripts/plan_check.py` (structure of the plan folder), `scripts/worker_context.py` (a segment worker's minimal pack), `scripts/gate.py` (record and enforce gates 1 and 2), `scripts/qc_tracker.py` (build and check the QC tracker).
- `player/`: the page. `pipelines/generate_scene_video.py`: headless narrated MP4 + SRT.
