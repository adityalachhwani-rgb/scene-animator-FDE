# Running the FDE pipeline on Windows with Claude Code and VS Code

Every command is for PowerShell, from the repository root, with backslash paths. The Python commands behind them were run on Linux in this repository's tests; the PowerShell lines themselves (the junction, `winget`, `Set-ExecutionPolicy`) were not run, because no PowerShell was available where this was built. Treat those lines as untested and say so if one fails.

## 1. Prerequisites

| Need | Install | Check |
|---|---|---|
| Python 3.11 or newer | python.org, tick "Add python.exe to PATH" | `python --version` |
| Git | git-scm.com | `git --version` |
| VS Code | code.visualstudio.com | `code --version` |
| Node.js (for Claude Code) | nodejs.org | `node --version` |
| Claude Code | `npm install -g @anthropic-ai/claude-code` | `claude --version` |
| ffmpeg | `winget install Gyan.FFmpeg`, then reopen the terminal | `ffmpeg -version` |
| Python packages | `python -m pip install pyyaml openpyxl edge-tts pillow playwright` | next section |
| Chromium for Playwright | `python -m playwright install chromium` | next section |

Check everything at once. It changes nothing and prints a fix beside each missing item:

```powershell
python module-animator\scripts\check_env.py
```

## 2. Workspace

```powershell
cd C:\Work
git clone <the repository address> scene-animator     # or unzip the delivered file here
cd scene-animator
code .
```

Open a terminal inside VS Code (Terminal, New Terminal) and start Claude Code with `claude`, from the repository root.

## 3. Register the skill

Claude Code looks for project skills in `.claude\skills\<name>\SKILL.md`. This repository keeps the skill at `module-animator\`, so it is not found until you link it. Do not assume a folder that holds a `SKILL.md` is picked up. Use a junction (no administrator rights needed) and fall back to a copy:

```powershell
New-Item -ItemType Directory -Force .claude\skills | Out-Null
New-Item -ItemType Junction -Path .claude\skills\module-animator -Target (Resolve-Path module-animator)
# if that is refused, copy instead (and recopy after every change to module-animator):
# Copy-Item -Recurse -Force module-animator .claude\skills\module-animator
```

Restart `claude` and type `/skills`. `module-animator` should be listed. If it is not, ask Claude directly: "Read module-animator/SKILL.md and run it for profile fde and unit folder FDE/week1." The skill is then followed from that file without the slash command.

The intended invocation is:

```
/module-animator fde FDE/week1
```

## 4. Validate the profile

```powershell
python module-animator\scripts\profile.py fde
python module-animator\scripts\profile.py fde --context
```

The first prints the profile and stops with a clear message if a file the profile requires is missing. The second prints the reading order the skill and its workers follow: the shared writing guide, then the FDE writing additions, program context, QC guidelines and program documents.

Run the offline tests whenever `module-animator\` changes:

```powershell
python module-animator\scripts\test_fde_profile.py
python module-animator\scripts\test_profile_checks.py
```

## 5. Generate a week's inputs from the master sheet

```powershell
python module-animator\scripts\intake.py sheet --profile fde --unit 1 --out FDE\week1\module-inputs.md
python module-animator\scripts\intake.py check --profile fde FDE\week1\module-inputs.md
python module-animator\scripts\intake.py validate-sheet --profile fde --out FDE\program-documents\master-sheet-validation.md
```

Read the warnings the check prints. `module-inputs.md` is what planning follows, and you may correct it by hand when the sheet is wrong. The master sheet is never modified. Use `--unit prework` for the pre-work row.

## 6. Research

Each week has a `research\research-questions.md` that holds the unit's research questions; the prompt cannot be generated without it. Fill the prompt with the date the research is actually run (if you run it on another day, run the command again with that date):

```powershell
python module-animator\scripts\research_prompt.py --profile fde --inputs FDE\week1\module-inputs.md --date 2026-12-21 --out FDE\week1\research\deep-research-prompt.md
```

Run `deep-research-prompt.md` unchanged and identically in ChatGPT deep research, Claude Research and Gemini Deep Research. Save the three outputs in `FDE\week1\research\` as `research-brief-chatgpt.md`, `research-brief-claude.md` and `research-brief-gemini.md`. Put any seed documents in the same folder and attach them to the run. Check that all three are in place:

```powershell
python module-animator\scripts\gate.py briefs --profile fde --unit FDE\week1
```

Reconciliation and Gate 1 are refused until all three exist. If one cannot be produced, a person writes `research\brief-exception.md` with the lines `Approved by:`, `Missing:` and `Reason:`; nothing else bypasses it.

## 7. Plan

In Claude Code, from the repository root:

```
/module-animator fde FDE/week1
```

The skill checks the inputs, reconciles the three briefs, and writes into `FDE\week1\animated-video\plan\`: `reconciliation.md`, `coverage-matrix.md`, `segment-plan.md`, `source-register.md`, `open-decisions.md` and one plan per video in `individual-plans\`. Then:

```powershell
python module-animator\scripts\plan_check.py --profile fde --unit FDE\week1
```

## 8. Gate 1, then the pilot

The skill stops and asks for Gate 1: research and storyline approval. Read the plans and `open-decisions.md`. When you approve, record it with your name. The scripts refuse to build without it:

```powershell
python module-animator\scripts\gate.py record --profile fde --unit FDE\week1 --gate 1 --decision approved --by "Your Name" --note "Week 1 plan approved"
python module-animator\scripts\gate.py pilot --profile fde --unit FDE\week1 --segment 1 --by "Your Name"
python module-animator\scripts\gate.py status --profile fde --unit FDE\week1
```

Only the pilot video is built first (the build refuses the others). Review it, and when you accept it:

```powershell
python module-animator\scripts\gate.py pilot-approve --profile fde --unit FDE\week1 --by "Your Name"
```

The other videos can be built only after that.

## 9. Resuming after Gate 1

Start `claude` again in the repository root and run the same command, `/module-animator fde FDE/week1`. The skill reads the gate log and continues from the pilot. If a session ended in the middle, start it the same way; it checks which files exist before it writes anything.

## 10. Review the HTML

Each video is one file: `FDE\week1\animated-video\segment{M}\Segment{M}_video.html`. Open it in Chrome or Edge by double-clicking. Press Play; the voice is built in. For each video also read `Segment{M}_video_script.md` (the narration) and `Segment{M}_video_provenance.md` (sources).

The voice is made at build time with Microsoft Edge text to speech, which needs internet access. Add `--no-voice` to a build to iterate offline.

## 11. Revisions

Edit words only in the segment's `segment{M}.yaml` (narration and matching cues together) and motion only in `scenes\scenes.js`. Never edit the HTML or `script.json`. Rebuild:

```powershell
python module-animator\scripts\build_scenes.py FDE\week1\animated-video\segment1
python module-animator\scripts\check_animate.py FDE\week1\animated-video\segment1 --review
```

A scene whose words did not change is not voiced again, so a rebuild is cheap.

## 12. QC tracker and Gate 2

```powershell
python module-animator\scripts\qc_tracker.py build --profile fde --videos "Title one|Title two" --out FDE\week1\animated-video\qc-tracker.xlsx
python module-animator\scripts\qc_tracker.py check FDE\week1\animated-video\qc-tracker.xlsx
```

Rows start as "Not tested". Gate 2 is refused until every row that can be judged before export is Pass with an observation or Not applicable. Automated results may set "Auto-checked, human review pending" and nothing else; Pass is written by a person who has done the review. Leave AO Comments for the academic owner. After the review package is approved:

```powershell
python module-animator\scripts\gate.py record --profile fde --unit FDE\week1 --gate 2 --decision approved --by "Your Name"
```

## 13. Export the MP4 and SRT (after Gate 2 only)

```powershell
python module-animator\pipelines\generate_scene_video.py FDE\week1\animated-video\segment1
```

It refuses without Gate 2. The MP4 is 1080p at 60 frames per second with the voice embedded, and the SRT is written next to it. Rendering takes about four seconds per second of video. Watch every MP4 before it goes to the content team. Then judge the rows marked "(after export)" (MP4, audio and animation sync, the timestamped transcript) in the tracker, and record production sign-off:

```powershell
python module-animator\scripts\gate.py release --profile fde --unit FDE\week1 --by "Your Name"
```

It is refused until every row is Pass or Not applicable and the MP4 and SRT exist for every video. A silent recording for the content team comes from the page's export with the voice switched off. `--ignore-gates` exists for a dry run and its output must never be handed over.

## 14. Troubleshooting

| Symptom | Cause and fix |
|---|---|
| `python` opens the Microsoft Store or is "not recognized" | Python is not on PATH. Reinstall and tick "Add python.exe to PATH", or use `py` in place of `python`. Turn off the Store alias in Settings, Apps, Advanced app settings, App execution aliases. |
| `pip` is "not recognized" | Use `python -m pip install ...`. |
| `ffmpeg` is "not recognized" after `winget install` | Close and reopen the terminal and VS Code so PATH refreshes. Check with `where.exe ffmpeg`. |
| `claude` is "not recognized" | Run `npm config get prefix` and add that folder to your user PATH, then reopen the terminal. |
| `/module-animator` is not listed | The junction is missing or points at the wrong folder. Redo section 3, restart `claude`, run `/skills`. |
| The junction command is refused | Copy the folder with `Copy-Item -Recurse -Force module-animator .claude\skills\module-animator`. |
| `running scripts is disabled on this system` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. This is for PowerShell scripts only; the pipeline's scripts are Python. |
| `No module named yaml` (or openpyxl, edge_tts, PIL, playwright) | `python -m pip install pyyaml openpyxl edge-tts pillow playwright`. |
| Playwright cannot find a browser | `python -m playwright install chromium`. |
| The build says the voice failed, or the page has no audio | Edge text to speech needs internet. Check the network or proxy, rebuild; retries are automatic. |
| `BLOCKED: ... pilot` | Only the pilot may be built until a person records `gate.py pilot-approve`. |
| `BLOCKED: Gate 1` or `BLOCKED: Gate 2` | The gate is not recorded. Record it with `gate.py` after the decision, or pass `--ignore-gates` for a dry run. |
| A path is too long | Keep the repository close to the drive root, for example `C:\Work\scene-animator`. |
| Two files whose names differ only in case | Windows ignores case. Never create them; `writing.md` and `subtitle-writing.md` are distinct on purpose. |

## 15. Out of scope here

The Super Demo handbooks and the Claude Chrome extension are separate tools and are not part of this pipeline.
