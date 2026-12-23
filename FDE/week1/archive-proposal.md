# Archive proposal and rollback map (Week 1)

PROPOSED. Nothing has been moved, copied, deleted or restored. Every file below stays where it is until a person approves this list. The active-input manifest already keeps all of them out of production use, so the move is tidiness, not protection.

Archive root if approved: `FDE/_archive/week1/5e24f4a/`, mirroring each original path. Nothing needed recovering from commit `5e24f4a`: every plan file was present locally and identical to it, so `FDE/_archive` was not created.

## Noticed, not acted on

HEAD still tracks the old build output under `animated-video/segment1` to `segment7` (YAML, scenes, voice, players, exports). The instruction says their removal was intentional, but they are present in the commit and on disk. They are listed as excluded trees and left untouched; deleting them is a separate decision for a person.

## Move list (reversible)

| # | From | To | Tracked files |
|---|---|---|---|
| 1 | `FDE/week1/animated-video/segment1/` | `FDE/_archive/week1/5e24f4a/animated-video/segment1/` | 16 |
| 2 | `FDE/week1/animated-video/segment2/` | `FDE/_archive/week1/5e24f4a/animated-video/segment2/` | 14 |
| 3 | `FDE/week1/animated-video/segment3/` | `FDE/_archive/week1/5e24f4a/animated-video/segment3/` | 14 |
| 4 | `FDE/week1/animated-video/segment4/` | `FDE/_archive/week1/5e24f4a/animated-video/segment4/` | 14 |
| 5 | `FDE/week1/animated-video/segment5/` | `FDE/_archive/week1/5e24f4a/animated-video/segment5/` | 14 |
| 6 | `FDE/week1/animated-video/segment6/` | `FDE/_archive/week1/5e24f4a/animated-video/segment6/` | 14 |
| 7 | `FDE/week1/animated-video/segment7/` | `FDE/_archive/week1/5e24f4a/animated-video/segment7/` | 14 |
| 8 | `FDE/week1/animated-video/plan/worker-packs/` | `FDE/_archive/week1/5e24f4a/animated-video/plan/worker-packs/` | 6 |
| 9 | `FDE/week1/draft-1-review/` | `FDE/_archive/week1/5e24f4a/draft-1-review/` | 9 |
| 10 | `FDE/week1/animated-video/plan/source-register.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/source-register.md` | 1 (HOLD: pending reconciliation) |
| 11 | `FDE/week1/animated-video/plan/reconciliation.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/reconciliation.md` | 1 (HOLD: pending reconciliation) |
| 12 | `FDE/week1/animated-video/plan/open-decisions.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/open-decisions.md` | 1 (HOLD: pending reconciliation) |
| 14 | `FDE/week1/animated-video/plan/coverage-matrix.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/coverage-matrix.md` | 1 (HOLD: pending reconciliation) |
| 15 | `FDE/week1/animated-video/plan/segment-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/segment-plan.md` | 1 (HOLD: pending reconciliation) |
| 16 | `FDE/week1/animated-video/plan/individual-plans/segment1-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment1-plan.md` | 1 |
| 17 | `FDE/week1/animated-video/plan/individual-plans/segment2-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment2-plan.md` | 1 |
| 18 | `FDE/week1/animated-video/plan/individual-plans/segment3-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment3-plan.md` | 1 |
| 19 | `FDE/week1/animated-video/plan/individual-plans/segment4-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment4-plan.md` | 1 |
| 20 | `FDE/week1/animated-video/plan/individual-plans/segment5-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment5-plan.md` | 1 |
| 21 | `FDE/week1/animated-video/plan/individual-plans/segment6-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment6-plan.md` | 1 |
| 22 | `FDE/week1/animated-video/plan/individual-plans/segment7-plan.md` | `FDE/_archive/week1/5e24f4a/animated-video/plan/individual-plans/segment7-plan.md` | 1 |
| 23 | `FDE/week1/educational-storyline.md` | `FDE/_archive/week1/5e24f4a/educational-storyline.md` | 1 |
| 24 | `FDE/week1/recommended-video-structure.md` | `FDE/_archive/week1/5e24f4a/recommended-video-structure.md` | 1 |
| 25 | `FDE/week1/week1-consolidated-narration-review.md` | `FDE/_archive/week1/5e24f4a/week1-consolidated-narration-review.md` | 1 |
| 26 | `FDE/week1/academic-scope.md` | `FDE/_archive/week1/5e24f4a/academic-scope.md` | 1 |
| 27 | `FDE/week1/curriculum-traceability.md` | `FDE/_archive/week1/5e24f4a/curriculum-traceability.md` | 1 |
| 28 | `FDE/week1/academic-qc-checklist.md` | `FDE/_archive/week1/5e24f4a/academic-qc-checklist.md` | 1 |
| 29 | `FDE/week1/FDE-Week1-Opening-Readthrough.md` | `FDE/_archive/week1/5e24f4a/FDE-Week1-Opening-Readthrough.md` | 1 |
| 30 | `FDE/week1/FDE-Week1-Claude-Code-Reset.md` | `FDE/_archive/week1/5e24f4a/FDE-Week1-Claude-Code-Reset.md` | 1 |
| 31 | `FDE/week1/research/consolidated-research-brief.md` | `FDE/_archive/week1/5e24f4a/research/consolidated-research-brief.md` | 1 |
| 32 | `FDE/week1/research/reconciliation-matrix.md` | `FDE/_archive/week1/5e24f4a/research/reconciliation-matrix.md` | 1 |
| 33 | `FDE/week1/research/research-questions.md` | `FDE/_archive/week1/5e24f4a/research/research-questions.md` | 1 |
| 34 | `FDE/week1/narration-revision-01/01-Gate-1-plan.md` | `FDE/_archive/week1/5e24f4a/narration-revision-01/01-Gate-1-plan.md` | 1 |
| 35 | `FDE/week1/narration-revision-01/02-Gate-1.5-narration.md` | `FDE/_archive/week1/5e24f4a/narration-revision-01/02-Gate-1.5-narration.md` | 1 |
| 36 | `FDE/week1/narration-revision-01/03-Review-notes.md` | `FDE/_archive/week1/5e24f4a/narration-revision-01/03-Review-notes.md` | 1 |
| 37 | `FDE/week1/draft-1-review/A-narration-review.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/A-narration-review.md` | 1 |
| 38 | `FDE/week1/draft-1-review/B-intro-outro-review.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/B-intro-outro-review.md` | 1 |
| 39 | `FDE/week1/draft-1-review/C-content-team-handover.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/C-content-team-handover.md` | 1 |
| 40 | `FDE/week1/draft-1-review/E-draft-generation-report.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/E-draft-generation-report.md` | 1 |
| 41 | `FDE/week1/draft-1-review/progress.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/progress.md` | 1 |
| 42 | `FDE/week1/draft-1-review/worker-brief-1.1.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/worker-brief-1.1.md` | 1 |
| 43 | `FDE/week1/draft-1-review/worker-brief.md` | `FDE/_archive/week1/5e24f4a/draft-1-review/worker-brief.md` | 1 |

Rows marked HOLD are the evidence base the new plans must reconcile first. They are listed for visibility only and are not recommended for moving yet. The program-level open-decisions file is never moved.

## Rollback map

1. Each move is a rename from `From` to `To`; rollback is the same rename in reverse. No file content changes.
2. Before moving, record `git ls-files` and a SHA-256 list of every file in the table; after moving, the same list under the new root must match byte for byte.
3. After a rollback, `git status` must show the same set of changes as before the move.
4. `FDE/week1/active-inputs.yaml` paths for moved files must be updated in the same step; `fde_inputs.py check --unit FDE/week1` must still report no structural problems.

## Needs a person's decision

- Approve, trim or reject this list.
- Whether the tracked old segment folders should leave the repository history view at all (a commit decision, not made here).
