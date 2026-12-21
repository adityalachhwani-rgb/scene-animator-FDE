#!/usr/bin/env python3
"""gate.py: record and enforce the approval gates in the unit's gate log.

    python gate.py status       --profile fde --unit FDE/week1
    python gate.py briefs       --profile fde --unit FDE/week1          are the required research briefs (or a signed exception) in place?
    python gate.py record       --profile fde --unit FDE/week1 --gate 1|2 --decision approved|revise|rejected --by NAME [--note TEXT]
    python gate.py pilot        --profile fde --unit FDE/week1 --segment M [--by NAME]       choose the pilot video (after gate 1)
    python gate.py pilot-approve --profile fde --unit FDE/week1 --by NAME [--note TEXT]      a person accepts the pilot
    python gate.py release      --profile fde --unit FDE/week1 --by NAME                    production sign-off after export
    python gate.py require      --profile fde --unit FDE/week1 --gate 1|2                   exit 1 unless approved

The sequence a unit must follow (each step is refused until the one before it is recorded):
  research briefs -> reconciliation -> plans -> plan check -> GATE 1 (a person approves the content and the detailed plans)
  -> pilot chosen -> pilot built -> PILOT APPROVED (a person) -> the remaining videos
  -> automated checks and the QC tracker filled by a person -> GATE 2 (a person approves the review package; tracker complete
  for everything that can be judged before export) -> MP4 and SRT exported -> QC of the MP4, audio sync and timestamped
  transcript -> RELEASE (every tracker row Pass or Not applicable, MP4 and SRT present).

Gate 1 needs all required research briefs, or a signed exception file, and a plan folder that passes plan_check.py.
The log is a Markdown table, {unit}/{output_folder}/plan/gate-log.md, appended to and never rewritten. A person decides;
this script records the decision it is given and refuses to let a later step run without the earlier ones.
"""
import argparse
import datetime as dt
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile import ProfileError, load  # noqa: E402

HERE = Path(__file__).resolve().parent
HEAD = ("# Gate log\n\nEvery decision, appended in order. The latest row per gate counts. Only a person records 'approved'.\n\n"
        "| When (UTC) | Gate | Decision | By | Note |\n|---|---|---|---|---|\n")
DECISIONS = ("approved", "revise", "rejected")
GATES = ("1", "2", "pilot", "release")
POST = "(after export)"


def logpath(prof, unit):
    return Path(unit) / prof["output_folder"] / prof["gates"]["log"]


def rows(path):
    if not path.is_file():
        return []
    out = []
    for l in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*([^|]+?)\s*\|\s*(\w+)\s*\|\s*([\w-]+)\s*\|\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*$", l)
        if m and m.group(2) in GATES:
            out.append(m.groups())
    return out


def latest(path, gate):
    r = [x for x in rows(path) if x[1] == str(gate)]
    return r[-1][2] if r else None


def pilot_state(path):
    """(segment number or None, approved bool) from the last 'pilot' choice and any approval after it."""
    seg, ok = None, False
    for _, g, d, _, note in rows(path):
        if g != "pilot":
            continue
        if d == "pilot":
            m = re.search(r"segment\s+(\d+)", note)
            seg, ok = (m.group(1) if m else None), False
        elif d == "pilot-approved":
            ok = True
    return seg, ok


def append(path, gate, decision, by, note):
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.is_file():
        path.write_text(HEAD, encoding="utf-8")
    now = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d %H:%M")
    note = (note or "").replace("|", "/").replace("\n", " ")
    with path.open("a", encoding="utf-8") as f:
        f.write(f"| {now} | {gate} | {decision} | {by} | {note} |\n")


def briefs_status(prof, unit):
    """Which required research briefs are missing or empty, and whether a signed exception covers them."""
    res = prof.get("research") or {}
    need = list(res.get("required_briefs") or [])
    rdir = Path(unit) / Path(prof["research_glob"]).parent
    missing = []
    for n in need:
        f = rdir / n
        if not f.is_file() or len(f.read_text(encoding="utf-8", errors="replace").strip()) < 1500 or "#" not in f.read_text(encoding="utf-8", errors="replace"):
            missing.append(n)
    exc = Path(unit) / (res.get("brief_exception") or "research/brief-exception.md")
    covered, note = False, ""
    if missing and exc.is_file():
        t = exc.read_text(encoding="utf-8")
        by = re.search(r"^Approved by:\s*(\S.*)$", t, re.M)
        why = re.search(r"^Reason:\s*(\S.*)$", t, re.M)
        lst = re.search(r"^Missing:\s*(\S.*)$", t, re.M)
        if by and why and lst and all(m in lst.group(1) for m in missing):
            covered, note = True, f"exception approved by {by.group(1).strip()}: {why.group(1).strip()}"
        else:
            note = f"{exc.name} exists but needs 'Approved by:', 'Reason:' and a 'Missing:' line naming {missing}"
    return {"required": need, "missing": missing, "exception_ok": covered, "note": note,
            "ok": not missing or covered}


def tracker_status(prof, unit, include_post):
    """(problems) for the QC tracker: every row considered must be Pass (with an observation) or Not applicable."""
    from openpyxl import load_workbook
    f = Path(unit) / prof["output_folder"] / prof["gates"].get("tracker", "qc-tracker.xlsx")
    if not f.is_file():
        return [f"{f} does not exist: build it with qc_tracker.py build and fill it in"]
    ws = load_workbook(f)["QC tracker"]
    bad = []
    for n, cat, par, vid, st, obs, act, ao in ws.iter_rows(min_row=2, max_col=8, values_only=True):
        if n is None:
            continue
        if POST in (par or "") and not include_post:
            continue
        if st == "Not applicable":
            continue
        if st != "Pass":
            bad.append(f"row {n} ({cat}: {(par or '')[:50]}; {vid}): status '{st}'")
        elif not (obs or "").strip():
            bad.append(f"row {n} ({cat}): Pass with no QC observation")
    return bad


def enforce(segment_folder, gate, ignore=False):
    """Called by the build and export scripts with a segment folder ({OUT}/segment{M}). Exits unless the step is allowed.

    gate 1 = building: needs gate 1, a chosen pilot, and for every video except the pilot an accepted pilot.
    gate 2 = exporting MP4 and SRT: needs gate 2.
    The profile comes from the `profile:` line of the segment's spec. A profile whose gates.enforce_export is false is not
    enforced (AINP keeps its old behaviour). ignore=True lets a dry run through and says so loudly.
    """
    folder = Path(segment_folder).resolve()
    spec = next(iter(sorted(folder.glob("segment*.yaml"))), None)
    name = None
    if spec:
        m = re.search(r"^profile:\s*(\S+)", spec.read_text(encoding="utf-8"), re.M)
        name = m.group(1).strip("'\"") if m else None
    if not name:
        return
    try:
        prof = load(name)
    except ProfileError:
        return
    if not prof["gates"].get("enforce_export"):
        return
    log = folder.parent / "plan" / Path(prof["gates"]["log"]).name
    problem = None
    if latest(log, gate) != "approved":
        what = {"1": "Gate 1 (content and plan approval)", "2": "Gate 2 (final QC review package)"}[str(gate)]
        problem = f"{what} is '{latest(log, gate) or 'not recorded'}' in {log}"
    elif str(gate) == "1":
        seg, ok = pilot_state(log)
        mine = re.sub(r"\D", "", folder.name)
        if seg is None:
            problem = f"no pilot video is chosen in {log}: run gate.py pilot --segment M and build only that video first"
        elif mine != seg and not ok:
            problem = f"the pilot video (segment {seg}) has not been approved by a person in {log}: build only the pilot until gate.py pilot-approve is recorded"
    if not problem:
        return
    if ignore:
        print(f"WARNING: {problem}. Continuing because of --ignore-gates; the output is a dry run, not production.", file=sys.stderr)
        return
    sys.exit(f"BLOCKED: {problem}. A person records each decision with scripts/gate.py, or pass --ignore-gates for a dry run that will not be handed over.")


def approved(prof, unit, gate):
    return latest(logpath(prof, unit), gate) == "approved"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["status", "briefs", "record", "pilot", "pilot-approve", "release", "require"])
    ap.add_argument("--profile", required=True)
    ap.add_argument("--unit", required=True)
    ap.add_argument("--gate", choices=["1", "2"])
    ap.add_argument("--decision", choices=DECISIONS)
    ap.add_argument("--by", default="")
    ap.add_argument("--note", default="")
    ap.add_argument("--segment")
    a = ap.parse_args()
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    p = logpath(prof, a.unit)
    if a.cmd == "status":
        for g in ("1", "2"):
            print(f"gate {g}: {latest(p, g) or 'no decision recorded'}")
        seg, ok = pilot_state(p)
        print(f"pilot: {'segment ' + seg if seg else 'none chosen'}; {'approved' if ok else 'not approved'}")
        print(f"release: {latest(p, 'release') or 'not recorded'}")
        b = briefs_status(prof, a.unit)
        print(f"research briefs: {'complete' if not b['missing'] else 'missing ' + ', '.join(b['missing'])}" + (f" ({b['note']})" if b["note"] else ""))
    elif a.cmd == "briefs":
        b = briefs_status(prof, a.unit)
        if not b["required"]:
            print("this profile requires no named research briefs")
        elif not b["missing"]:
            print("all required research briefs are present: " + ", ".join(b["required"]))
        elif b["exception_ok"]:
            print(f"BRIEFS MISSING {b['missing']}, covered by a signed exception: {b['note']}")
        else:
            print(f"BLOCKED: required research brief(s) missing or empty: {b['missing']}. {b['note']} "
                  f"Place them in {Path(a.unit) / Path(prof['research_glob']).parent}, or have a person sign an exception file.")
            sys.exit(1)
    elif a.cmd == "record":
        if not (a.gate and a.decision and a.by.strip()):
            sys.exit("record needs --gate, --decision approved|revise|rejected and --by (the person who decided)")
        if a.decision == "approved":
            if a.gate == "1":
                b = briefs_status(prof, a.unit)
                if not b["ok"]:
                    sys.exit(f"gate 1 cannot be approved: required research brief(s) missing or empty: {b['missing']}. {b['note']}")
                r = subprocess.run([sys.executable, str(HERE / "plan_check.py"), "--profile", a.profile, "--unit", str(a.unit)],
                                   capture_output=True, text=True)
                if r.returncode:
                    sys.exit("gate 1 cannot be approved: plan_check.py reports errors\n" + r.stdout)
            if a.gate == "2":
                if not approved(prof, a.unit, "1"):
                    sys.exit("gate 2 cannot be approved before gate 1")
                seg, ok = pilot_state(p)
                if not ok:
                    sys.exit("gate 2 cannot be approved before a person has approved the pilot video")
                bad = tracker_status(prof, a.unit, include_post=False)
                if bad:
                    sys.exit("gate 2 cannot be approved: the QC tracker is not complete for everything judged before export:\n  "
                             + "\n  ".join(bad[:15]) + (f"\n  ... and {len(bad) - 15} more" if len(bad) > 15 else ""))
        append(p, a.gate, a.decision, a.by, a.note)
        print(f"recorded gate {a.gate}: {a.decision} by {a.by} in {p}")
    elif a.cmd == "pilot":
        if not approved(prof, a.unit, "1"):
            sys.exit("the pilot video is chosen after gate 1 is approved")
        if not a.segment:
            sys.exit("pilot needs --segment")
        append(p, "pilot", "pilot", a.by or "-", f"segment {a.segment} chosen as the pilot video")
        print(f"recorded pilot: segment {a.segment}")
    elif a.cmd == "pilot-approve":
        seg, ok = pilot_state(p)
        if seg is None:
            sys.exit("no pilot video is chosen")
        if not a.by.strip():
            sys.exit("pilot-approve needs --by (the person who reviewed the pilot)")
        html = Path(a.unit) / prof["output_folder"] / f"segment{seg}" / f"Segment{seg}_video.html"
        if not html.is_file():
            sys.exit(f"the pilot's page {html} does not exist yet: build the pilot before approving it")
        append(p, "pilot", "pilot-approved", a.by, a.note or f"segment {seg} pilot accepted")
        print(f"recorded pilot approval for segment {seg}")
    elif a.cmd == "release":
        if not a.by.strip():
            sys.exit("release needs --by (the person who signs off production)")
        if not approved(prof, a.unit, "2"):
            sys.exit("release needs gate 2 approved first")
        out = Path(a.unit) / prof["output_folder"]
        segs = sorted(d for d in out.glob("segment*") if d.is_dir())
        miss = []
        for d in segs:
            n = re.sub(r"\D", "", d.name)
            for ext in ("mp4", "srt"):
                if not (d / f"Segment{n}_video.{ext}").is_file():
                    miss.append(f"{d.name}: Segment{n}_video.{ext} not exported")
        bad = tracker_status(prof, a.unit, include_post=True)
        if not segs or miss or bad:
            sys.exit("release refused:\n  " + "\n  ".join((["no segment folders"] if not segs else []) + miss + bad[:15]))
        append(p, "release", "approved", a.by, a.note or "all tracker rows Pass or Not applicable; MP4 and SRT present")
        print("recorded production release")
    else:
        if not a.gate:
            sys.exit("require needs --gate")
        if not approved(prof, a.unit, a.gate):
            print(f"BLOCKED: gate {a.gate} is '{latest(p, a.gate) or 'not recorded'}' in {p}")
            sys.exit(1)
        print(f"gate {a.gate} approved")


if __name__ == "__main__":
    main()
