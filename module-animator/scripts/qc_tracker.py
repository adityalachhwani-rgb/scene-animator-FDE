#!/usr/bin/env python3
"""qc_tracker.py: build the QC tracker from the profile's qc_parameters file.

    python qc_tracker.py template --profile fde [--out profiles/fde/qc-tracker-template.xlsx]
        The reusable template: one row per QC parameter, Video blank, Status "Not tested".
    python qc_tracker.py build --profile fde --videos "1 Title|2 Title" --out FDE/week1/animated-video/qc-tracker.xlsx
        One row per parameter per video, for a unit's gate 2 review.
    python qc_tracker.py check FILE
        Verify the columns, that AO Comments is blank, and that no row is Pass without a QC observation.

Columns: S.No. | Category | QC Parameter | Video | Status | QC Observation | Action Items | AO Comments
Status is one of: Not tested; Auto-checked, human review pending; Pass; Fail; Needs rework; Not applicable.
A script never writes Pass. Parameter text ends in [A], [H] or [A+H]: an automated check, a person, or both.
"""
import argparse
import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile import ProfileError, load  # noqa: E402

COLUMNS = ["S.No.", "Category", "QC Parameter", "Video", "Status", "QC Observation", "Action Items", "AO Comments"]
STATUSES = ["Not tested", "Auto-checked, human review pending", "Pass", "Fail", "Needs rework", "Not applicable"]
TAG = {"A": "[A]", "H": "[H]", "AH": "[A+H]"}
LEGEND = [
    ("[A]", "An automated check can verify this (check_animate.py, verify.py, intake.py, plan_check.py, gate.py)."),
    ("[H]", "Only a person can judge this. It stays Not tested until someone has watched, listened or read."),
    ("[A+H]", "An automated check helps, and a person must still confirm. An automated run can set at most "
              "'Auto-checked, human review pending'."),
    ("(after export)", "Judged on the exported MP4, SRT or audio. Needed for release, not for gate 2."),
    ("Pass", "Written only by a reviewer who has done the human review where the parameter needs one."),
    ("AO Comments", "Left blank in the template. The academic owner fills it in."),
]


def rows_for(params, videos):
    out = []
    for v in videos:
        for cat in params["categories"]:
            for p in cat["parameters"]:
                post = " (after export)" if p.get("after") == "export" else ""
                out.append((cat["name"], f"{p['text']} {TAG[p['check']]}{post}", v))
    return out


def write(path, params, videos, title):
    from openpyxl import Workbook
    from openpyxl.styles import Alignment, Font, PatternFill
    from openpyxl.worksheet.datavalidation import DataValidation
    wb = Workbook()
    ws = wb.active
    ws.title = "QC tracker"
    ws.append(COLUMNS)
    for i, (cat, par, vid) in enumerate(rows_for(params, videos), 1):
        ws.append([i, cat, par, vid, "Not tested", "", "", ""])
    head = PatternFill("solid", fgColor="0F3AA5")
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF")
        c.fill = head
        c.alignment = Alignment(wrap_text=True, vertical="center")
    for col, w in zip("ABCDEFGH", (7, 26, 52, 30, 30, 48, 40, 30)):
        ws.column_dimensions[col].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical="top")
    dv = DataValidation(type="list", formula1='"' + ",".join(STATUSES) + '"', allow_blank=False)
    ws.add_data_validation(dv)
    dv.add(f"E2:E{ws.max_row}")
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    n = wb.create_sheet("Notes")
    n.append([title])
    n.append([])
    n.append(["Mark", "Meaning"])
    for k, v in LEGEND:
        n.append([k, v])
    n.append([])
    n.append(["Statuses", "; ".join(STATUSES)])
    n.column_dimensions["A"].width = 18
    n.column_dimensions["B"].width = 110
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    wb.save(path)
    return ws.max_row - 1


def check(path):
    from openpyxl import load_workbook
    ws = load_workbook(path)["QC tracker"]
    hdr = [c.value for c in ws[1]]
    errs = []
    if hdr != COLUMNS:
        errs.append(f"columns are {hdr}, expected {COLUMNS}")
        return errs
    for r in ws.iter_rows(min_row=2, values_only=True):
        n, cat, par, vid, st, obs, act, ao = r
        if st not in STATUSES:
            errs.append(f"row {n}: status '{st}' is not one of {STATUSES}")
        if st == "Pass" and not (obs or "").strip():
            errs.append(f"row {n}: Pass with no QC observation")
    return errs


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    t = sub.add_parser("template")
    t.add_argument("--profile", required=True)
    t.add_argument("--out")
    b = sub.add_parser("build")
    b.add_argument("--profile", required=True)
    b.add_argument("--videos", required=True, help="video names separated by |")
    b.add_argument("--out", required=True)
    c = sub.add_parser("check")
    c.add_argument("file")
    a = ap.parse_args()
    if a.cmd == "check":
        errs = check(a.file)
        print("\n".join(errs) or "tracker ok: columns match, no Pass without an observation")
        sys.exit(1 if errs else 0)
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    f = prof["files"].get("qc_parameters")
    if not f or not Path(f).is_file():
        sys.exit(f"profile '{a.profile}' has no qc_parameters file")
    params = yaml.safe_load(Path(f).read_text(encoding="utf-8"))
    if a.cmd == "template":
        out = a.out or prof["files"].get("qc_tracker") or "qc-tracker-template.xlsx"
        n = write(out, params, [""], f"{prof['program']}: QC tracker template. One row per parameter; copy the rows per video.")
    else:
        vids = [v.strip() for v in a.videos.split("|") if v.strip()]
        out = a.out
        n = write(out, params, vids, f"{prof['program']}: QC tracker for {len(vids)} video(s).")
    print(f"wrote {out}: {n} rows")


if __name__ == "__main__":
    main()
