# Video 1 draft notes (FIRST DRAFT, not approved, not for learner release)

Export status: MP4 and SRT export pending (to be run by the lead after this build). Gates untouched.

## Build facts
- 9 scenes, 1446 main narration words, measured speech 596.0 s (9.93 min); about 10.3 min with scene pads.
- Voice: en-US-AndrewMultilingualNeural at -10%, built with --draft. Outro: 87 words, 35.8 s.
- Per-scene audio seconds: s01 51.6, s02 59.5, s03 71.9, s04 67.4, s05 73.7, s06 54.5, s07 83.0, s08 59.3, s09 75.1.
- Intro text: 80 words, check-intro 0 errors, 0 warnings.

## Checks run
- check_humanized: 0 errors, 0 warnings. fde_narration: 0 errors, runtime warnings only (planned assembled time near the 12 minute ceiling because planning uses a slow words-per-second floor; measured time is lower).
- check_animate: 0 errors; advisory warnings (passive voice, connector openers) left as written for academic review.
- verify check --strict on main and outro: no overlaps, nothing out of area, subtitle band clear, no unsupported glyphs.
- Contact sheets for all nine scenes and the outro were read by the builder.
- Phrase anchors: 180 phrases, each found exactly once in its cue.

## Not done
- No listening check of audio; every pronunciation in the map is unverified by ear.
- Source passages (Liu et al., Chroma, preprint, Microsoft pages) not re-opened against live pages in this build; human fact check required.
- No MP4/SRT export, no end-to-end sync watch.

## Known visual issues (minor)
- s06: the warn box text sits tight to its border.
- s09: the three permission question chips touch each other at the edges.
- s05: the Fits badge shows only briefly.

## Cue to visual map
| Scene | Cue | Anchor | Move |
|---|---|---|---|
| s01 | s1-c1 | a single request to a model | ground |
| s01 | s1-c2 | one request in and one response out | deliver |
| s01 | s1-c3 | Three things share that room | show |
| s01 | s1-c4 | Forward Deployed Engineer | deliver |
| s01 | s1-c5 | What is that capacity counted in | follow |
| s02 | s2-c1 | Every limit and every charge | ground |
| s02 | s2-c2 | A tokenizer is the program | deliver |
| s02 | s2-c3 | Here is a short sentence | show |
| s02 | s2-c4 | a reference number | show |
| s02 | s2-c5 | never plan from pages or words | follow |
| s03 | s3-c1 | easy to mix up | ground |
| s03 | s3-c2 | The output cap is a separate maximum | deliver |
| s03 | s3-c3 | the output we reserve | deliver |
| s03 | s3-c4 | reasoning tokens occupy space | show |
| s03 | s3-c5 | model by model | deliver |
| s03 | s3-c6 | into a check | follow |
| s04 | s4-c1 | made up | ground |
| s04 | s4-c2 | twenty thousand tokens | deliver |
| s04 | s4-c3 | leaves three thousand to spare | show |
| s04 | s4-c4 | four thousand over the window | show |
| s04 | s4-c5 | and nothing about how well | follow |
| s05 | s5-c1 | can still be used badly | ground |
| s05 | s5-c2 | at the beginning or end | show |
| s05 | s5-c3 | eighteen models | deliver |
| s05 | s5-c4 | in the middle of a long context | deliver |
| s05 | s5-c5 | test our own model | follow |
| s06 | s6-c1 | what each request costs | ground |
| s06 | s6-c2 | input tokens we send | deliver |
| s06 | s6-c3 | sent once | show |
| s06 | s6-c4 | on every call | follow |
| s07 | s7-c1 | four conditions | ground |
| s07 | s7-c2 | First, permission | deliver |
| s07 | s7-c3 | Second, fit | show |
| s07 | s7-c4 | Third, findable | deliver |
| s07 | s7-c5 | Fourth, answerable | deliver |
| s07 | s7-c6 | What do we do when a check fails | follow |
| s08 | s8-c1 | failures follow the same order | ground |
| s08 | s8-c2 | we stop and ask the client | deliver |
| s08 | s8-c3 | buried among pages that do not matter | deliver |
| s08 | s8-c4 | fill the gap with something plausible | show |
| s08 | s8-c5 | client's real paperwork | follow |
| s09 | s9-c1 | an annual report | ground |
| s09 | s9-c2 | permission first | deliver |
| s09 | s9-c3 | The annual report is likely long | show |
| s09 | s9-c4 | Last, answerable | show |
| s09 | s9-c5 | decision rule is the same | follow |

Each cue's visual reveal is anchored by phrase with at()/when() in scenes/scenes.js.
