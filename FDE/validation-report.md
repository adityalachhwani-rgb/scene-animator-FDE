# Validation report

Phase 1 (pipeline customization) is validated in the first section and Phase 2 (Week 1 research preparation) in the second.

## Phase 1

What was run, what it showed, and what was not tested. "Tested" means a command was run in this repository and its output read. Nothing below is claimed beyond that. No paid service, voice generation or video generation was run.

Environment: Linux, Python 3.13, PyYAML, openpyxl, edge-tts, Pillow, Playwright with Chromium, ffmpeg. No PowerShell. The speech service (Microsoft Edge text to speech), the OpenAI API and Google Fonts were not reachable.

## Results

| # | Requirement | Result | How |
|---|---|---|---|
| 1 | The FDE profile loads | Tested, passes | `profile.py fde`; `test_fde_profile.py` (all six profile files resolve and exist). |
| 2 | Profile files are loaded by the pipeline, not just created | Tested, passes | A profile that requires a file refuses to load when it is missing (tested by removing `qc-guidelines.md` from a copy). `profile.py fde --context` lists the writing additions, program context, QC guidelines and program documents in reading order. `SKILL.md` step 1 and the worker pack tell a run and its workers to read them. That a model follows `SKILL.md` was not tested. |
| 3 | Master sheet mapping | Tested, passes | All nine columns mapped; header trailing space tolerated; course cells filled down; pre-work row reached by alias. |
| 4 | Week 1 extraction keeps every outcome and subtopic | Tested, passes | Four outcomes, two topics, thirteen subtopics, both tool groups, two hands-on items and the full MLS text appear in `module-inputs.md`. |
| 5 | Nothing lost across all twelve weeks | Tested, passes | `validate-sheet` over all fourteen rows (orientation, pre-work, weeks 1 to 12): zero lost lines. This proves lines survive, not that the sheet is academically right. |
| 6 | Learning outcome 4 risk surfaced | Tested | Intake warns that outcome 4 is carried by Hands-on and MLS only. The allocation is unchanged; options are in `open-decisions.md` item A1. The warning is a word-overlap heuristic and needs a reading. The same heuristic flags outcomes in several other weeks and in the pre-work; none was reviewed. |
| 7 | Research prompt: no hardcoded AINP content; date | Tested, passes | The filled prompt has no `{{`, no "AINP", no hardcoded date; the run refuses without `--date`; windows computed (21 December 2026 gives 21 June 2026 and 21 December 2025). The prompt itself was **not run** in any research tool, so it is untested as a prompt: whether the three tools follow it unchanged is unknown. |
| 8 | Individual plans supported | Tested, passes (structure) | `plan_check.py` accepts a complete plan and rejects a missing or renamed heading, a deferred item in the storyline, an unresolved source id, a placeholder, and a runtime above the stop. Tested on a small synthetic plan I wrote for the test, not on a real Week 1 plan (none exists). |
| 9 | Worker receives only its own context | Tested, passes | `worker_context.py` extracts the cited passages, outcomes and topic block and leaves out other topics and brief paragraphs. How much smaller it is than the naive pack depends on real plans and briefs; it prints that comparison at run time. |
| 10 | Gates 1 and 2 mandatory | Tested, passes | Build blocked without gate 1; export blocked without gate 2; gate 2 refused before gate 1; a later "revise" removes an approval; a named person is required; AINP is not gated. Build was run against a real spec and was blocked, then built with `--ignore-gates`. The export script's gate check was tested through `gate.enforce`; the export itself was not run. |
| 11 | Branding override | Tested, passes | `bg-fde.png` differs from `bg.png` only inside the logo region; copyright footer identical; the built FDE HTML embeds the FDE background and not the original; `bg.png` checksum unchanged; AINP still uses `bg.png`. |
| 12 | No internal planning language in narration | Tested (rule pack) | Five internal phrasings flagged, one clean paragraph passes. A pattern list, not a judgment; human review remains. |
| 13 | Voice and export remain supported | Partly tested | The voice code and export script are unchanged except for the gate check. The existing offline tests `test_edge_helper`, `test_mux`, `test_check_script` and `test_voiceover_panel` (run against a silent FDE build) pass. **Not tested:** any voice synthesis, any MP4 or SRT, the page's in-browser export, `test_free_voice`, `test_live_voice`, `test_voiceover_export` (need network or a built project). |
| 14 | QC tracker | Tested, passes | Eight exact columns; seven categories; seventy parameters; every row "Not tested", AO Comments blank, no Pass; a Pass without an observation is rejected. A tracker built for two videos has 140 rows. |
| 15 | Intro and outro | Partly tested | A generated outro spec for the FDE profile passes `check_animate.py` (the old repository had two bugs here; both were reproduced and fixed). The intro and outro **videos** were not built. |
| 16 | AINP unbroken; non-production regression | Tested | `test_profile_checks.py` (fixed, see below), `test_check_script`, `test_edge_helper`, `test_mux` pass; `ainp_sample` still loads; the archive folder is byte-identical to the supplied one (90 files compared); `bg.png` unchanged. |
| 17 | Windows relative paths | Not tested | All paths in new code use `pathlib` and forward-slash literals only inside `Path()`. No test ran on Windows. |
| 18 | PowerShell steps | Not tested | No PowerShell was available. `check_env.py` and all Python commands in the guide were run on Linux. |
| 19 | Claude Code registration (`/module-animator fde FDE/week1`) | Not tested | Not run in Claude Code. The guide links the skill into `.claude\skills\` and says to verify with `/skills`. |

## Issues found in the supplied repository

- `scripts/test_profile_checks.py` failed on the unmodified repository (it loads profile `ainp`; the folder is `ainp_sample`). Fixed and noted in the changelog. `assets/example-segment.yaml` and `assets/segment-spec.md` had the same wrong name.
- A profile's `writing_additions`, `research_prompt` and `seed_material` were never read by any script.
- Intake dropped subtopics and could not reach the pre-work row.
- The one-slide outro failed the segment frame check, and the outro spec had no `profile` line.

## Known limitations

- Untested items above stay untested until run on the production machine.
- The research prompt, individual plans, worker packs and QC tracker have been tested on structure only. Their usefulness depends on a first real Week 1 run.
- The learning-outcome coverage warning is a heuristic and over- and under-reports.
- The fde_internal pack catches phrases it knows; new internal phrasings need a new rule.
- Edge text to speech is an external free service; it needs internet access at build time and its availability is outside this repository.
- Line endings follow the supplied repository (Windows). Git may show every file as modified until line-ending settings match.
- Academic decisions in `program-documents/open-decisions.md` are open. Nothing was resolved by the pipeline.
- The one-hour new-week setup is a target to measure on the first real week, not a tested figure.

## Phase 2: Week 1 research preparation

Run on 18 December 2026. The research itself has not been run.

| # | Requirement | Result | How |
|---|---|---|---|
| P2-1 | One consolidated prompt, same questions for every tool | Tested (generation) | `research_prompt.py` fills one file from the template, the Week 1 inputs and `research-questions.md`; the output has no unfilled field, carries the four areas, the case, the exclusions, the date and both windows (18 June 2026 and 18 December 2025). It was **not run** in ChatGPT, Gemini or Claude, so whether they follow it unchanged is untested. |
| P2-2 | Date comes from the actual run | Tested | Generation is refused without `--date`; the prompt says to regenerate if run on another day. |
| P2-3 | Prompt invents no insurer facts and no claims | Read, not machine-proven | The questions contain no figure about the insurer and the worked-example instructions require teaching numbers. A test checks only that no "per cent" appears in the case section. A person should read the questions (`research/research-questions.md`). |
| P2-4 | Three briefs required | Tested | `gate.py briefs`, `plan_check.py` and Gate 1 refuse when any of the three is missing or a stub; a signed exception (`Approved by`, `Missing`, `Reason`) covers only the briefs it names; an exception without an approver is refused; reconciliation must name every brief. |
| P2-5 | Reconciliation before planning | Partly tested | `plan_check.py` requires reconciliation and checks it names the briefs, and warns when a plan file is older than it. Order of work by a model is not enforced beyond that. |
| P2-6 | Approval before production | Tested | Gate 1 is refused without briefs and a passing plan check. Build is refused until Gate 1, then until a pilot is chosen, then (for every other video) until a person records pilot approval. Pilot approval is refused until the pilot's page exists. |
| P2-7 | Final production needs automated and manual QC | Tested | Gate 2 is refused unless the pilot is approved and every pre-export tracker row is Pass with an observation or Not applicable; release is refused until the MP4 and SRT exist and every row, including the "(after export)" rows (MP4, audio and animation sync, timestamped transcript), is Pass or Not applicable. The script cannot tell whether a person really reviewed a row; it enforces that someone recorded it. |
| P2-8 | Tracker | Tested | 72 parameters, columns unchanged, two parameters added, post-export rows marked. |
| P2-9 | Microsoft naming | Partly verified | Searched Microsoft Learn and Tech Community on 18 December 2026 (search results only; pages were not read in full): the current name is Microsoft Foundry; "Azure AI Foundry" and "Azure AI Studio" are previous names; a new and a classic portal exist; `azure-ai-projects` 2.x is the current SDK series with Entra ID authentication; Azure AI Services is now Foundry Tools. Model names, limits, prices and deployment types were not verified; the research prompt asks for them. |
| P2-10 | Regression | Tested | `test_fde_profile.py` (all checks pass, including the new gate sequence), `test_profile_checks.py`, `test_check_script.py`, `test_edge_helper.py`, `test_mux.py` pass. AINP profile still loads and is not gated. Master sheet byte-identical. |

Not tested in Phase 2: the prompt in any research tool; anything about voice, MP4 or SRT; PowerShell commands (including the new `pilot-approve`, `release` and `briefs` lines); Claude Code skill registration.

## Phase 3: Week 1 research reconciliation and video planning

Run on 18 December 2026. Results below are actual outputs, not expectations.

| # | Requirement | Result | How |
|---|---|---|---|
| P3-1 | Three briefs present and complete | Tested | `gate.py briefs --profile fde --unit FDE/week1` reported all three present. |
| P3-2 | Plan structure | Tested | `plan_check.py --profile fde --unit FDE/week1`: 0 errors, 0 warnings across seven plans and five shared files. This checks structure only. |
| P3-3 | Narration rules | Tested | Local linter over all 72 scenes (the repository's narration, text and pack rules plus digit, dash, duplicate-opener and word-count checks): 0 errors, 0 warnings. |
| P3-4 | Worked-number accuracy | Tested | A script recomputed every number in the worked examples (token budget, cost, 38 percent increase, 25 runs, window check, agreement rate, precision and recall for two runs, cost over runs): 23 of 23 checks pass. A person has not yet checked them. |
| P3-5 | Runtime | Estimated | 150 words per minute: 8.4, 9.1, 7.9, 8.1, 8.1, 8.2 and 9.3 minutes (about 59 minutes in all). All below the ten minute advised length. Not measured on audio. |
| P3-6 | Source verification | Partly verified | 32 sources recorded with dates (read on 18 December 2026 unless the register says otherwise). Fourteen claims from the briefs were not carried forward (source-register.md, "considered and not used"). Some pages are undated or pre-date their window; see W1-18. |
| P3-7 | Reconciliation order | Tested | Reconciliation was written before the plans; plan_check raised no ordering warning. |
| P3-8 | Tracker | Tested | `qc_tracker.py check`: columns match, no Pass without an observation. 105 rows Auto-checked, human review pending; 399 Not tested; 0 Pass. |
| P3-9 | Regression | Tested | `test_fde_profile.py`, `test_profile_checks.py`, `test_check_script.py`, `test_edge_helper.py` and `test_mux.py` pass. |
| P3-10 | Gate 1 | Not recorded | `gate.py status` reports no decision recorded for either gate. The package is ready for review. |

Not tested in Phase 3: voice, subtitle and MP4 tests (`test_free_voice.py`, `test_live_voice.py`, `test_voiceover_export.py`, `test_voiceover_panel.py`; not run, not relevant); visual playback, voice synchronisation, animation rendering and MP4 export (nothing is built); the claims in the briefs listed as not used; any live Azure behaviour.

Known limitations of the package:

- Evidence for client-discovery practice is thin and the four question types have no outside source (W1-12, W1-14).
- No source gives a gold-set size (W1-16).
- Foundry model limits, reasoning parameters, evaluation status and the privacy page change often and must be re-read on the recording date (W1-19).
- The per-brief columns of the reconciliation matrix summarise at a coarse level; the verification columns are the record.

