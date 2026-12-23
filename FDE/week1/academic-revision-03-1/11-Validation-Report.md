# 11. Validation report

**Status: PROPOSED. Nothing here is approved, no gate is recorded and no production input is activated.** Prepared 23 December 2026 as the corrected candidate Revision 03.1 for the Gate 1 review. Revision 03 and Revision 02 are untouched.

This report is not part of the bound review set: it reports on the set. A structural pass is not academic quality: it shows references exist and resolve, not that a source is true or that a plan teaches well.

## 1. Honest state of each video

| Video | Exact topic mappings | Amendments (not mappings) | Outcomes | Passages located / factual | Claims with a narrowing or exclusion | Illustrative | Lesson notes | Scenes | Words | Speech (est.) | Blocking codes | Open items | State |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 1 | 1 | 8/8 | V1-C1, V1-C5, V1-C6, V1-C7 | 1 | 0 | 9 | 1310 | 9:06 | none | PROPOSED_AMENDMENT | Ready for academic review |
| 2 | 3 | 2 | 1 | 14/14 | V2-C10, V2-C2, V2-C2b, V2-C3, V2-C3b, V2-C4, V2-C6, V2-C7 | 1 | 0 | 9 | 1290 | 8:58 | none | PROPOSED_AMENDMENT, PROPOSED_AMENDMENT | Ready for academic review |
| 3 | 3 | 1 | 3 | 1/1 | V3-C3 | 1 | 0 | 9 | 1290 | 8:58 | none | PROPOSED_AMENDMENT | Ready for academic review |
| 4 | 1 | 1 | 3 | 2/2 | V4-C1, V4-C2 | 1 | 0 | 9 | 1255 | 8:43 | none | PROPOSED_AMENDMENT | Ready for academic review |
| 5 | 4 | 2 | 2, 3 | 10/10 | V2-C6, V5-C1, V5-C10, V5-C11, V5-C2, V5-C3, V5-C5 | 1 | 0 | 9 | 1305 | 9:04 | none | PROPOSED_AMENDMENT, PROPOSED_AMENDMENT | Ready for academic review |
| 6 | 0 | 1 | 4 | 4/4 | V6-C3 | 1 | 1 | 9 | 1280 | 8:53 | NO_TOPIC | PROPOSED_AMENDMENT, W1_23_OPEN | Ready for academic review; mapping depends on P1 (W1-23), resolver reports NO_TOPIC |
| 7 | 0 | 1 | 4 | 6/6 | V7-C1, V7-C3, V7-C7 | 1 | 1 | 9 | 1285 | 8:55 | NO_TOPIC | PROPOSED_AMENDMENT, W1_23_OPEN | Ready for academic review; mapping depends on P1 (W1-23), resolver reports NO_TOPIC |

Nothing is marked verified. Videos 6 and 7 report NO_TOPIC because the sheet has no conceptual topic for outcome four; that is the true state of the sheet and is not suppressed.

## 2. Durations, from unrounded values

| Video | Scene words | Total words | Total seconds (words / 2.4) | Minutes (words / 144) | Scene seconds shown to 1 dp sum to |
|---|---|---|---|---|---|
| 1 | 135 + 135 + 150 + 150 + 160 + 140 + 150 + 145 + 145 | 1310 | 545.8 | 9.097 | 545.7 |
| 2 | 140 + 135 + 150 + 150 + 135 + 140 + 140 + 155 + 145 | 1290 | 537.5 | 8.958 | 537.3 |
| 3 | 135 + 140 + 140 + 145 + 150 + 140 + 155 + 145 + 140 | 1290 | 537.5 | 8.958 | 537.3 |
| 4 | 135 + 130 + 135 + 140 + 145 + 155 + 140 + 145 + 130 | 1255 | 522.9 | 8.715 | 522.8 |
| 5 | 135 + 160 + 135 + 150 + 135 + 145 + 160 + 150 + 135 | 1305 | 543.8 | 9.062 | 543.6 |
| 6 | 135 + 145 + 140 + 140 + 145 + 150 + 150 + 140 + 135 | 1280 | 533.3 | 8.889 | 533.1 |
| 7 | 135 + 140 + 145 + 135 + 150 + 150 + 150 + 135 + 145 | 1285 | 535.4 | 8.924 | 535.2 |

Scene seconds are rounded to one decimal for display; totals are computed from the unrounded words, so a displayed sum can differ by a few tenths. All timings are estimates, to be measured after voicing.

## 3. Arithmetic for Video 7 (checked by script)

Answer A: precision 2/3 = 0.667, recall 2/4 = 0.500. Answer B: precision 3/3 = 1.000, recall 3/4 = 0.750; both on the same four required facts; B still omits the critical approval step (13).

## 4. Tests

| Suite | Result |
|---|---|
| test_academic_gate.py (synthetic fixtures for the Gate 1 preflight) | PASSED (37 ok lines, exit 0) |
| test_fde_reset.py | PASSED (133 ok lines, exit 0) |
| test_fde_profile.py | PASSED (97 ok lines, exit 0) |
| test_profile_checks.py | PASSED (20 ok lines, exit 0) |
| test_check_script.py | PASSED (34 ok lines, exit 0) |

Suites not run: test_edge_helper, test_mux, test_voiceover_export, test_voiceover_panel, test_free_voice and test_live_voice (an earlier call was denied; they may need network access). Browser, voice, caption and export checks are separate from academic readiness and were not run.

## 5. Gate path (fde-v2 Gate 1)

- Gate 1 for fde-v2 no longer calls plan_check.py, which reads the historical plan location and format; v1 profiles still do.
- gate.py preflight and gate.py record --gate 1 run the same read-only check (academic_package.py): complete review set, manifest status and pins, per-plan resolution, one register, evidence documents bound, required decisions decided, plans reflecting decisions.
- Approval binds to the whole bound set (documents, plans, register, decisions file, supplementary evidence, briefs and module-inputs) and records the package; the comments workbook and the validation report are not bound.
- status names the bound academic revision separately from the selected narration revision; Gate 1.5 refuses narration whose academic_basis is not the bound package, so Revision 02 cannot satisfy it.
- Gate 2 refuses when expected_videos differs from the scope bound at Gate 1.

### Disposable synthetic fixtures

| Fixture | Expected | Result |
|---|---|---|
| a complete, consistent, fully decided package passes the preflight | ok | pass |
| the preflight lists exact files, including the review set, the briefs and module-inputs | as stated | pass |
| the unbound validation report and workbook are not in the bound set | as stated | pass |
| expected videos derive from the selected scope and write nothing | as stated | pass |
| the preflight is read only (no gate log appears) | as stated | pass |
| gate.py preflight succeeds on it and writes no log | as stated | pass |
| the controlled path records Gate 1 bound to the package | recorded | pass |
| Gate 1 is current after recording | as stated | pass |
| status names the academic revision independently of the narration revision | as stated | pass |
| a changed claim in a plan makes the approval stale | as stated | pass |
| restoring the exact bytes restores currency | as stated | pass |
| CRLF and LF forms of the same text give the same digest | as stated | pass |
| a real text edit (a changed word) is never masked by line-ending normalisation | as stated | pass |
| a real text edit (a trailing space) is never masked by line-ending normalisation | as stated | pass |
| a real text edit (an added line) is never masked by line-ending normalisation | as stated | pass |
| a file added to the package after approval makes it stale | as stated | pass |
| removing the added file restores currency | as stated | pass |
| workbook comments do not change what was reviewed (the workbook is not bound) | as stated | pass |
| a narration revision with no academic basis cannot satisfy Gate 1.5 (Revision 02 case) | refused | pass |
| a narration revision whose basis is the bound package is accepted for Gate 1.5 | recorded | pass |
| an approval bound to the wrong academic revision is refused | refused | pass |
| a missing reviewed plan fails | fails | pass |
| an unresolved P1 (W1-23) fails on the decision and on the unmapped outcome | fails | pass |
| the real record command refuses it and writes nothing | refused | pass |
| a decided P1 whose plan still carries the amendment fails: the plan must reflect the decision | as stated | pass |
| plans naming different registers fail as inconsistent source references | as stated | pass |
| a clipped claim text is rejected as mismatched or incomplete | as stated | pass |
| a comments workbook alone cannot represent the reviewed content | as stated | pass |
| an approval bound only to an arbitrary unrelated file is refused (no package given) | refused | pass |
| --reviewed cannot be mixed with a package | refused | pass |
| the historical plan resolves on its own | valid | pass |
| the invalid current revision still fails: a historical pass is not evidence for it | as stated | pass |
| Gate 1 refuses it even though a valid historical plan exists | refused | pass |
| pointing the gate at a historical package is rejected | as stated | pass |
| plan_check.py is called only on the v1 branch of Gate 1 | as stated | pass |
| the AINP profile is still on the v1 workflow | as stated | pass |
| check_person is lenient only for v1 | as stated | pass |

### Line endings and digests

- Raw sha256 and normalised digests differ for every Markdown file because the package is written with Windows line endings; the gate digest normalises CRLF to LF for text files only, so a copy with LF endings gives the same digest.
- The workbook is binary: its raw and normalised hashes are identical (1 of 1), matching the supplied hash behaviour; the 19 Markdown files of Revision 03 differ raw against normalised, as reported.
- Synthetic tests: CRLF and LF forms of one text give one digest; a changed word, a trailing space and an added line each change it, so normalisation never masks a substantive edit.

### Live preflight on this package (read only; no approval command was run)

```
FAILED by design: 26 problems (2 NO_TOPIC for Videos 6 and 7 pending P1/W1-23; 24 required decisions open, which are all 24 ids). Nothing was approved and no gate log was written.
```

### expected_videos

Derived read-only from the package scope: ['1','2','3','4','5','6','7']. It is not written to the manifest (still unset, as production_inputs is empty). At Gate 2, approval refuses if the manifest's expected_videos differs from the scope bound at Gate 1; the count changes only by a recorded decision (G1-01).

## 6. What is still blocked

- Gate 1: not approvable. The preflight fails while decisions are open and while NO_TOPIC stands; that is correct.
- Any worker pack: production_inputs is empty, plans are candidates, no gate is recorded.
- Videos 6 and 7: depend on P1 (W1-23).
- Recording-date checks and recency exceptions: pending decisions G1-08 and G1-18.
- Passages in 04b: one human confirmation against the live pages (G1-13).

## 7. Skipped or separate checks

Browser testing of the review player, live voice validation, caption checks and export tests are separate from academic readiness and were not run. The offline suites `test_edge_helper`, `test_mux`, `test_voiceover_export`, `test_voiceover_panel`, `test_free_voice` and `test_live_voice` were not run: an earlier call was denied and may need network access.

## 8. File to open first

`FDE/week1/academic-revision-03-1/00-Executive-Review.md`
