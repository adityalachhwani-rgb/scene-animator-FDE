# Week 1 Draft 1: progress log

This log lets the work resume after an interruption. It is updated after each completed step. Phase 4, started 21 December 2026, on branch `fde/week1-pilot`.

**Status:** internal review drafts only. Gate 1, pilot approval, Gate 2 and release are all pending, and nothing is recorded in a gate log. All main videos are built with `--ignore-gates`, and nothing is committed.

## Steps

| # | Step | Status | Notes |
|---|---|---|---|
| 1 | Inspect repository and pilot | Done | |
| 2 | Corrections identified | Done | See "Shared changes" below |
| 3 | Week 1 draft configuration | Done | `intro_outro: true`; frame rule; `verify.py check --strict`; `sync_matrix.py`; player fits long titles. Tests pass. |
| 4 | Worker packs for segments 2 to 7 | Done | |
| 5 | Seven intro scripts | Drafted, checked | `check-intro` 0 errors, 0 warnings |
| 6 | Seven outro scripts | Drafted, checked | `intro_outro.py outro` 0 errors, 0 warnings; 85 to 88 words |
| 7 | Consolidated intro/outro review | Presented, awaiting approval | `B-intro-outro-review.md` |
| 8 | Video 1 revision | Done | |
| 9 | Videos 2 to 7 | Done | All rebuilt by the lead on the final player and re-checked |
| 10 | Animated outros | Blocked: awaiting script approval | |
| 11 | Review folder, consolidated documents, QC tracker | Done | `index.html`, A to E |

## Per video

| Video | Main video | Runtime | Sync (anchors / FAIL) | Strict frames | Intro | Outro script | Animated outro |
|---|---|---|---|---|---|---|---|
| 1 | Built, voiced | 7:51.7 | 168 / 0 | 4,720 clean | Drafted | Drafted (85) | Awaiting approval |
| 2 | Built, voiced | 9:15.0 | 167 / 0 | 5,554 clean | Drafted | Drafted (88) | Awaiting approval |
| 3 | Built, voiced | 9:08.6 | 173 / 0 | 5,490 clean | Drafted | Drafted (85) | Awaiting approval |
| 4 | Built, voiced | 9:11.3 | 157 / 0 | 5,517 clean | Drafted | Drafted (87) | Awaiting approval |
| 5 | Built, voiced | 8:42.0 | 163 / 0 | 5,223 clean | Drafted | Drafted (87) | Awaiting approval |
| 6 | Built, voiced | 8:27.9 | 143 / 0 | 5,082 clean | Drafted | Drafted (87) | Awaiting approval |
| 7 | Built, voiced | 9:50.2 | 186 / 0 | 5,907 clean | Drafted | Drafted (86) | Awaiting approval |

## Shared changes (apply to all seven)

- No summary, module close or landing. The outro is the only recap, and each video ends on its last teaching point.
- No pointer to another video.
- The opening continues from the presenter intro. The cover runs about 15 to 25 s and the agenda about 20 s. The learning outcomes appear only in Video 1.
- Sync is word-anchored (`SYNC` table, `window.__SYNC__`) and verified on the real voice with `sync_matrix.py` (0 FAIL, 0 CHECK).
- `verify.py check --strict` must be clean: the subtitle band clear, no negative sizes, no unsupported glyphs.

## How to resume

1. Read this file.
2. Next step after script approval: for each video, `python module-animator/scripts/intro_outro.py outro FDE/week1/animated-video/segment{N}/intro_outro/outro_slide --build`, read the sheets (PIP corner empty), then export the outro MP4 and SRT for review.
3. Do not rebuild a main video unless a change requires it; voices are cached in each `_build/`.
