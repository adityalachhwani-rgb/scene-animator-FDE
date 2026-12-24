#!/usr/bin/env python3
"""gate.py: record and enforce the approval gates in the unit's gate log.

    python gate.py status       --profile fde --unit FDE/week1
    python gate.py briefs       --profile fde --unit FDE/week1          are the required research briefs (or a signed exception) in place?
    python gate.py record       --profile fde --unit FDE/week1 --gate 1|1.5|storyboard|2 --decision approved|revise|rejected --by NAME
                                [--instruction TEXT] [--reviewed PATH ...] [--note TEXT]
    python gate.py pilot        --profile fde --unit FDE/week1 --segment M [--by NAME]       choose the pilot video
    python gate.py pilot-approve --profile fde --unit FDE/week1 --by NAME [--instruction TEXT] [--note TEXT]      a person accepts the pilot
    python gate.py release      --profile fde --unit FDE/week1 --by NAME                    production sign-off after export
    python gate.py require      --profile fde --unit FDE/week1 --gate 1|1.5|storyboard|2    exit 1 unless approved (and current)

Two workflows, chosen by the profile's `gates.workflow`:

  v1 (AINP and earlier): research briefs -> reconciliation -> plans -> plan check -> GATE 1 -> pilot chosen -> pilot built
     -> PILOT APPROVED -> the remaining videos -> QC tracker -> GATE 2 -> MP4 and SRT -> RELEASE.

  fde-v2 (proposed for FDE, pending academic confirmation of the new stages):
     GATE 1 (academic design) -> GATE 1.5 (exact narration: presenter intros, scenes, Key Takeaways)
     -> STORYBOARD review -> one PILOT chosen -> built -> PILOT ACCEPTED by a person -> remaining builds
     -> GATE 2 (pre-export QC, tracker complete for every expected video) -> MP4/SRT export -> RELEASE.
     Every approval records a digest of the exact files the person reviewed. An approval is *current* only while those files
     are unchanged and every earlier stage is itself current and was not followed by a revise or rejected decision.
     A filename (for example one containing "Gate 1.5") is never an approval: only a row in the log is, and a row is only
     written by this script on a named person's explicit instruction.

The log is a Markdown table, {unit}/{output_folder}/plan/gate-log.md, appended to and never rewritten. Rows written by earlier
versions stay valid. This script records the decision it is given; it approves nothing by itself.
"""
import argparse
import datetime as dt
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile import ProfileError, load  # noqa: E402
import fde_inputs as FI
import academic_package as AP  # noqa: E402

HERE = Path(__file__).resolve().parent
HEAD = ("# Gate log\n\nEvery decision, appended in order. The latest row per gate counts. Only a person records 'approved'.\n\n"
        "| When (UTC) | Gate | Decision | By | Note |\n|---|---|---|---|---|\n")
DECISIONS = ("approved", "revise", "rejected")
GATES = ("1", "1.5", "storyboard", "2", "pilot", "release")
V2_GATES = ("1", "1.5", "storyboard", "2")
CHAIN = ("1", "1.5", "storyboard", "pilot", "pilot-accepted", "2", "release")      # each depends on every earlier one
POST = "(after export)"
NOT_A_PERSON = re.compile(r"(?i)^(ai|claude|anthropic|assistant|bot|auto|automatic|automated|system|script|agent|none|n/?a|unknown|me|user|-+|\?+)$")
SYNTHETIC_ENV = "FDE_SYNTHETIC_FIXTURE"


# --------------------------------------------------------------------------------------------------------------------
# Log
# --------------------------------------------------------------------------------------------------------------------
def logpath(prof, unit):
    return Path(unit) / prof["output_folder"] / prof["gates"]["log"]


def rows(path):
    if not path.is_file():
        return []
    out = []
    for l in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\|\s*([^|]+?)\s*\|\s*([\w.]+)\s*\|\s*([\w-]+)\s*\|\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*$", l)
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


def is_v2(prof):
    return (prof.get("gates") or {}).get("workflow", "v1") == "fde-v2"


# --------------------------------------------------------------------------------------------------------------------
# fde-v2: digest-bound approvals and staleness
# --------------------------------------------------------------------------------------------------------------------
def _meta(note):
    """digest=..., files=a,b from a note. Returns (digest or None, [files])."""
    d = re.search(r"digest=([0-9a-f]{64})", note)
    f = re.search(r"files=(\S+)", note)
    return (d.group(1) if d else None), ([x for x in f.group(1).split(",") if x] if f else [])


def _stage_rows(path):
    """[(index, stage, decision, by, note)]; the pilot choice and its acceptance are two separate stages."""
    out = []
    for i, (_, g, d, by, note) in enumerate(rows(path)):
        stage = {"pilot": "pilot" if d == "pilot" else "pilot-accepted"}.get(g, g)
        out.append((i, stage, d, by, note))
    return out


def v2_state(prof, unit, root=None):
    """{stage: {'decision', 'current', 'reason'}} with every approval checked for digest and ordering."""
    path = logpath(prof, unit)
    try:
        root = root or FI.repo_root(Path(unit).resolve())
    except FI.InputBlocked:
        root = Path(unit).resolve()
    allrows = _stage_rows(path)
    state, prev_ok, prev_idx = {}, True, -1
    for stage in CHAIN:
        mine = [r for r in allrows if r[1] == stage]
        if not mine:
            state[stage] = {"decision": None, "current": False, "reason": "no decision recorded"}
            prev_ok = False
            continue
        idx, _, dec, by, note = mine[-1]
        ok_dec = dec in ("approved", "pilot", "pilot-approved")
        reason = "current"
        if not ok_dec:
            reason = f"latest decision is '{dec}'"
        else:
            later_up = [r for r in allrows if r[1] in CHAIN[:CHAIN.index(stage)] and r[0] > idx]
            if not prev_ok:
                ok_dec, reason = False, "an earlier stage is not current"
            elif later_up:
                ok_dec, reason = False, f"stale: stage '{later_up[-1][1]}' was changed ('{later_up[-1][2]}') after this approval"
            else:
                digest, files = _meta(note)
                if stage in ("1", "1.5", "storyboard", "pilot-accepted") or digest:
                    if not digest:
                        ok_dec, reason = False, "no input digest is recorded with this approval"
                    else:
                        try:
                            now = FI.stable_digest(root, files)
                            if now != digest:
                                ok_dec, reason = False, "stale: a reviewed file changed after this approval"
                            elif stage == "1" and re.search(r"package=(\S+)", note):
                                pkg = re.search(r"package=(\S+)", note).group(1)
                                added = AP.unbound_files(root, pkg, files)
                                if added:
                                    ok_dec, reason = False, f"stale: the package gained a file the approval does not cover ({added[0]})"
                        except FI.InputBlocked as e:
                            ok_dec, reason = False, f"stale: {e.message}"
        state[stage] = {"decision": dec, "current": ok_dec, "reason": reason, "by": by}
        prev_ok = ok_dec
    return state


def gate1_binding(prof, unit):
    """(package, digest) recorded with the latest Gate 1 approval, or (None, None). Independent of the selected narration revision."""
    for _, stage, dec, _by, note in reversed(_stage_rows(logpath(prof, unit))):
        if stage == "1":
            m = re.search(r"package=(\S+)", note)
            return (m.group(1) if m and dec == "approved" else None), _meta(note)[0]
    return None, None


def approved(prof, unit, gate):
    if is_v2(prof):
        return bool(v2_state(prof, unit).get(str(gate), {}).get("current"))
    return latest(logpath(prof, unit), gate) == "approved"


def check_person(by, instruction=None, v2=False):
    """fde-v2 only: the name must be a person and an approval needs the person's instruction. Profiles on the v1 workflow keep
    their original behaviour (any non-empty --by), so other programs are not affected by the FDE rules."""
    if not (by or "").strip():
        sys.exit("A decision needs a named person: pass --by.")
    if not v2:
        return
    if not by.strip() or NOT_A_PERSON.match(by.strip()) or "claude" in by.lower():
        sys.exit(f"'{by}' is not a named person. Only a person's explicit instruction records a decision: pass --by with that person's name.")
    if instruction is not None and (not instruction or len(instruction.strip()) < 12):
        sys.exit("fde-v2 decisions need --instruction: the person's explicit instruction, in their words, naming what they approve.")


# --------------------------------------------------------------------------------------------------------------------
# Briefs and tracker
# --------------------------------------------------------------------------------------------------------------------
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


def tracker_path(prof, unit):
    return Path(unit) / prof["output_folder"] / prof["gates"].get("tracker", "qc-tracker.xlsx")


def tracker_status(prof, unit, include_post, expected_videos=None):
    """Problems with the QC tracker. v1 checks the rows that exist. With expected_videos (fde-v2) every expected video must
    have exactly one row per QC parameter: no duplicate, blank, missing or unexpected rows, and each row Pass (with an
    observation) or Not applicable (with a justification)."""
    from openpyxl import load_workbook
    f = tracker_path(prof, unit)
    if not f.is_file():
        return [f"{f} does not exist: build it with qc_tracker.py build and fill it in"]
    if expected_videos is not None:
        import qc_tracker as Q
        import yaml
        qp = prof["files"].get("qc_parameters")
        params = yaml.safe_load(Path(qp).read_text(encoding="utf-8"))
        return Q.completeness(f, params, expected_videos, include_post)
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


def expected_videos(prof, unit):
    try:
        m = FI.load_manifest(unit)
    except FI.InputBlocked:
        return None
    v = m.data.get("expected_videos")
    return [str(x) for x in v] if v else None


# --------------------------------------------------------------------------------------------------------------------
# enforce: called by the build and export scripts
# --------------------------------------------------------------------------------------------------------------------
def owner_segment(folder):
    """The segment{M} folder that owns `folder`: itself, or the nearest parent, so a nested outro_slide inherits it."""
    folder = Path(folder).resolve()
    for d in [folder, *folder.parents][:6]:
        if re.fullmatch(r"segment\d+", d.name, re.I):
            return d
    return None


def _spec_profile(folder):
    spec = next(iter(sorted(Path(folder).glob("segment*.yaml"))), None)
    if spec:
        m = re.search(r"^profile:\s*(\S+)", spec.read_text(encoding="utf-8"), re.M)
        if m:
            return m.group(1).strip("'\"")
    return None


def _bypass_allowed(folder):
    """--ignore-gates is honoured in a manifest-governed FDE tree only inside an isolated synthetic fixture."""
    if os.environ.get(SYNTHETIC_ENV) != "1":
        return False
    tmp = Path(tempfile.gettempdir()).resolve()
    try:
        Path(folder).resolve().relative_to(tmp)
        return True
    except ValueError:
        return False


DRAFT_MARKER = "FDE-DRAFT-PRODUCTION-AUTHORISED"


def draft_authorised(folder):
    """Draft production path (explicitly identified, never an approval). True only when the folder sits under a `first-draft`
    folder whose DRAFT-AUTHORISATION.md carries the marker. Reads only; writes no log and records no approval."""
    folder = Path(folder).resolve()
    for d in [folder, *folder.parents][:8]:
        if d.name == "first-draft":
            f = d / "DRAFT-AUTHORISATION.md"
            return f.is_file() and DRAFT_MARKER in f.read_text(encoding="utf-8")
    return False


def enforce(segment_folder, gate, ignore=False, draft=False):
    """Called by the build and export scripts with a segment folder ({OUT}/segment{M}), or a folder inside one.
    Exits unless the step is allowed.

    gate 1 = building. v1: gate 1, a chosen pilot, and for every video except the pilot an accepted pilot.
             fde-v2: gates 1, 1.5 and storyboard current, a production input approved for this video, a chosen pilot,
             and for every video except the pilot an accepted pilot.
    gate 2 = exporting MP4 and SRT: needs gate 2 (and in fde-v2 every earlier stage) current.
    A nested outro folder (segmentM/intro_outro/outro_slide) is judged as its owning segment M and reads the unit's log.
    In an FDE tree a missing spec, an unreadable or unknown profile, or a missing log location blocks; it never skips.
    """
    folder = Path(segment_folder).resolve()
    owner = owner_segment(folder)
    name = _spec_profile(folder) or (_spec_profile(owner) if owner else None)
    fde_tree = FI.is_fde_path(folder)
    if not name:
        if fde_tree:
            sys.exit(f"BLOCKED: no profile can be read from any segment*.yaml at or above {folder}, and this is an FDE path. "
                     "A missing profile blocks; it is never treated as 'no gates'.")
        return
    try:
        prof = load(name)
    except ProfileError as e:
        if fde_tree:
            sys.exit(f"BLOCKED: profile '{name}' cannot be loaded ({e}) in an FDE path.")
        return
    if not prof["gates"].get("enforce_export"):
        if fde_tree:
            sys.exit(f"BLOCKED: profile '{name}' does not enforce gates but {folder} is an FDE path.")
        return
    if draft:
        if not draft_authorised(folder):
            sys.exit("BLOCKED: --draft needs the folder to sit under a first-draft folder holding DRAFT-AUTHORISATION.md with the "
                     f"marker {DRAFT_MARKER}. The draft path is not an approval and is never a way to pass a gate.")
        print("DRAFT PRODUCTION: formal gates are untouched and not satisfied. Output is a first draft for academic review, "
              "not approved and not for learner release.", file=sys.stderr)
        return
    base = (owner or folder)
    unit_out = base.parent
    log = unit_out / "plan" / Path(prof["gates"]["log"]).name
    problem = None
    seg_num = re.sub(r"\D", "", base.name)
    if is_v2(prof):
        unit = unit_out.parent
        stt = v2_state(prof, unit)
        need = ("1", "1.5", "storyboard") if str(gate) == "1" else CHAIN[:CHAIN.index("2") + 1]
        if str(gate) == "1":
            for g in need:
                if not stt[g]["current"]:
                    problem = f"stage '{g}' is not current ({stt[g]['reason']}) in {log}"
                    break
            if not problem:
                try:
                    man = FI.load_manifest(unit)
                    ok, pp = man.production_ready()
                    mine = [p for p in (man.data.get("production_inputs") or [])
                            if (man.entries.get(str(p).replace("\\", "/").lower()) or {}).get("video") in (int(seg_num or 0), str(seg_num))]
                    if not ok:
                        problem = "; ".join(pp)
                    elif not mine:
                        problem = f"no approved production input is listed for video {seg_num} in the active-input manifest"
                except FI.InputBlocked as e:
                    problem = str(e)
            if not problem:
                if not stt["pilot"]["current"]:
                    problem = f"no pilot video is chosen and current in {log}: run gate.py pilot --segment M and build only that video first"
                else:
                    pseg = re.search(r"segment\s+(\d+)", next((r[4] for r in reversed(rows(log)) if r[1] == "pilot" and r[2] == "pilot"), ""))
                    pseg = pseg.group(1) if pseg else None
                    if pseg != seg_num and not stt["pilot-accepted"]["current"]:
                        problem = (f"the pilot video (segment {pseg}) has not been accepted by a person ({stt['pilot-accepted']['reason']}): "
                                   "build only the pilot until gate.py pilot-approve is recorded")
        else:
            for g in need:
                if not stt[g]["current"]:
                    problem = f"stage '{g}' is not current ({stt[g]['reason']}) in {log}"
                    break
    else:
        if latest(log, gate) != "approved":
            what = {"1": "Gate 1 (content and plan approval)", "2": "Gate 2 (final QC review package)"}[str(gate)]
            problem = f"{what} is '{latest(log, gate) or 'not recorded'}' in {log}"
        elif str(gate) == "1":
            seg, ok = pilot_state(log)
            if seg is None:
                problem = f"no pilot video is chosen in {log}: run gate.py pilot --segment M and build only that video first"
            elif seg_num != seg and not ok:
                problem = f"the pilot video (segment {seg}) has not been approved by a person in {log}: build only the pilot until gate.py pilot-approve is recorded"
    if not problem:
        return
    if ignore:
        if fde_tree and is_v2(prof) and not _bypass_allowed(folder):
            sys.exit(f"BLOCKED: {problem}. --ignore-gates is refused in an FDE tree; it is only honoured inside an isolated synthetic "
                     f"fixture ({SYNTHETIC_ENV}=1 and a folder under the system temp directory).")
        print(f"WARNING: {problem}. Continuing because of --ignore-gates; the output is a dry run, not production.", file=sys.stderr)
        return
    sys.exit(f"BLOCKED: {problem}. A person records each decision with scripts/gate.py"
             + ("." if fde_tree and is_v2(prof) else ", or pass --ignore-gates for a dry run that will not be handed over."))


def export_allowed(folder):
    """True only when enforce(folder, 2) would let an export through right now. Never exits and never writes."""
    try:
        enforce(folder, 2)
        return True
    except SystemExit:
        return False


# --------------------------------------------------------------------------------------------------------------------
# CLI
# --------------------------------------------------------------------------------------------------------------------
def reviewed_digest(prof, unit, files, gate):
    """Digest over the reviewed files; each must be a manifest-listed input that is not historical, archived or excluded."""
    if not files:
        sys.exit("fde-v2 approvals bind to what the person reviewed: pass --reviewed with each file (repository-relative).")
    try:
        m = FI.load_manifest(unit)
    except FI.InputBlocked as e:
        sys.exit(f"BLOCKED {e}")
    rels = []
    for f in files:
        try:
            rel = Path(f).resolve().relative_to(m.root).as_posix() if Path(f).is_absolute() or Path(f).exists() else str(f).replace("\\", "/")
        except ValueError:
            sys.exit(f"BLOCKED: {f} is outside the repository root")
        entry, err = m.try_input(rel, "audit" if gate == "2" else "planning")
        if err:
            sys.exit(f"BLOCKED: {rel} cannot be a reviewed input: {err.message}")
        if entry.get("status") not in ("active", "candidate", "approved"):
            sys.exit(f"BLOCKED: {rel} is '{entry.get('status')}', so it cannot be what an approval was bound to")
        rels.append(rel)
    if gate == "1.5":
        bound, _ = gate1_binding(prof, unit)
        if bound:
            for r in rels:
                ent = m.entries.get(r.lower()) or {}
                if ent.get("role") in ("proposed_narration", "approved_narration") and str(ent.get("academic_basis") or "").rstrip("/") != bound.rstrip("/"):
                    sys.exit(f"BLOCKED: {r} declares academic_basis '{ent.get('academic_basis')}', but Gate 1 is bound to '{bound}'. "
                             "A narration written for an earlier academic revision cannot satisfy Gate 1.5 for this one.")
        want = [r for r in rels if (m.entries.get(r.lower()) or {}).get("role") in ("proposed_narration", "approved_narration")]
        sel = m.selected_revision()
        if not want or not all(r.startswith(str(sel).rstrip("/") + "/") for r in want):
            sys.exit(f"Gate 1.5 must name the narration file(s) of the selected revision {sel}; none was given or one is from another revision.")
    if gate == "storyboard":
        if not [r for r in rels if (m.entries.get(r.lower()) or {}).get("role") == "visual_plan"]:
            sys.exit("the storyboard review must name an approved visual plan input (role visual_plan); none exists yet.")
    try:
        return FI.stable_digest(m.root, rels), rels
    except FI.InputBlocked as e:
        sys.exit(f"BLOCKED {e}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["status", "briefs", "record", "pilot", "pilot-approve", "release", "require", "preflight"])
    ap.add_argument("--profile", required=True)
    ap.add_argument("--unit", required=True)
    ap.add_argument("--gate", choices=list(V2_GATES))
    ap.add_argument("--decision", choices=DECISIONS)
    ap.add_argument("--by", default="")
    ap.add_argument("--note", default="")
    ap.add_argument("--instruction", default="")
    ap.add_argument("--reviewed", nargs="*", default=[])
    ap.add_argument("--package", default="")
    ap.add_argument("--segment")
    a = ap.parse_args()
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    v2 = is_v2(prof)
    if FI.is_fde_path(a.unit) and not v2:
        sys.exit(f"BLOCKED: {a.unit} is an FDE path but profile '{a.profile}' is not on the fde-v2 workflow; refusing to record against the wrong profile.")
    if a.gate in ("1.5", "storyboard") and not v2:
        sys.exit(f"gate {a.gate} exists only in the fde-v2 workflow; profile '{a.profile}' uses v1")
    p = logpath(prof, a.unit)
    if a.cmd == "status":
        if v2:
            st = v2_state(prof, a.unit)
            for g in CHAIN:
                s = st[g]
                print(f"{g:<15} {s['decision'] or 'no decision recorded':<16} {'CURRENT' if s['current'] else 'not current: ' + s['reason']}")
            pkg, dg = gate1_binding(prof, a.unit)
            try:
                nar = FI.load_manifest(a.unit).selected_revision()
            except FI.InputBlocked:
                nar = None
            print(f"academic revision bound at Gate 1: {pkg or 'none (Gate 1 not approved)'}" + (f" (digest {dg[:12]})" if dg else ""))
            print(f"selected narration revision (independent of the above): {nar or 'none selected'}")
        else:
            for g in ("1", "2"):
                print(f"gate {g}: {latest(p, g) or 'no decision recorded'}")
            seg, ok = pilot_state(p)
            print(f"pilot: {'segment ' + seg if seg else 'none chosen'}; {'approved' if ok else 'not approved'}")
            print(f"release: {latest(p, 'release') or 'not recorded'}")
        b = briefs_status(prof, a.unit)
        print(f"research briefs: {'complete' if not b['missing'] else 'missing ' + ', '.join(b['missing'])}" + (f" ({b['note']})" if b["note"] else ""))
    elif a.cmd == "preflight":
        if not v2:
            sys.exit("preflight exists only in the fde-v2 workflow")
        if not a.package:
            sys.exit("preflight needs --package, the explicitly selected academic package folder")
        r = AP.preflight(a.unit, a.package)
        print(f"package: {a.package}\nvideos in scope: {', '.join(r['videos']) or 'none'}")
        print(f"expected_videos if populated from this scope (not written): {r['videos']}")
        print(f"files an approval would bind to ({len(r['files'])}):")
        for f in r["files"]:
            print(f"  {f}")
        print(f"digest: {r['digest'] or 'not computed'}")
        if r["problems"]:
            print(f"PREFLIGHT FAILED: {len(r['problems'])} problem(s)")
            for x in r["problems"]:
                print(f"  - {x}")
            sys.exit(1)
        print("PREFLIGHT OK (read only; this is not an approval)")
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
        check_person(a.by, a.instruction if a.decision == "approved" else None, v2=v2)
        note = a.note
        if a.decision == "approved":
            if v2:
                st = v2_state(prof, a.unit)
                for g in CHAIN[:CHAIN.index(a.gate)]:
                    if g in ("pilot", "pilot-accepted"):
                        continue
                    if not st[g]["current"]:
                        sys.exit(f"gate {a.gate} cannot be approved: stage '{g}' is not current ({st[g]['reason']})")
            if a.gate == "1" and v2:
                b = briefs_status(prof, a.unit)
                if not b["ok"]:
                    sys.exit(f"gate 1 cannot be approved: required research brief(s) missing or empty: {b['missing']}. {b['note']}")
                if not a.package:
                    sys.exit("fde-v2 Gate 1 binds to an explicitly selected academic package: pass --package. A single reviewed file cannot represent the design.")
                if a.reviewed:
                    sys.exit("fde-v2 Gate 1 binds to the package's whole review set; --reviewed is not accepted here.")
                pf = AP.preflight(a.unit, a.package)
                if pf["problems"]:
                    sys.exit("gate 1 cannot be approved: the package preflight fails\n  - " + "\n  - ".join(pf["problems"][:25]) + (f"\n  ... and {len(pf['problems']) - 25} more" if len(pf["problems"]) > 25 else ""))
            if a.gate == "1" and not v2:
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
                if v2:
                    st = v2_state(prof, a.unit)
                    if not st["pilot-accepted"]["current"]:
                        sys.exit(f"gate 2 cannot be approved before a person has accepted the pilot video ({st['pilot-accepted']['reason']})")
                else:
                    seg, ok = pilot_state(p)
                    if not ok:
                        sys.exit("gate 2 cannot be approved before a person has approved the pilot video")
                vids = expected_videos(prof, a.unit) if v2 else None
                if v2 and not vids:
                    sys.exit("gate 2 cannot be approved: expected_videos is not set in the active-input manifest, so completeness cannot be checked")
                if v2:
                    bound, _ = gate1_binding(prof, a.unit)
                    if bound:
                        scope = AP.derive_expected_videos(FI.repo_root(Path(a.unit).resolve()), bound)
                        if scope is not None and sorted(vids) != sorted(scope):
                            sys.exit(f"gate 2 cannot be approved: expected_videos {sorted(vids)} differs from the scope bound at Gate 1 {sorted(scope)}; the count changes only by a recorded decision")
                bad = tracker_status(prof, a.unit, include_post=False, expected_videos=vids)
                if bad:
                    sys.exit("gate 2 cannot be approved: the QC tracker is not complete for everything judged before export:\n  "
                             + "\n  ".join(bad[:15]) + (f"\n  ... and {len(bad) - 15} more" if len(bad) > 15 else ""))
            if v2 and a.gate == "1":
                note = f"digest={pf['digest']} files={','.join(pf['files'])} package={AP._rel(FI.repo_root(Path(a.unit).resolve()), Path(a.package).resolve())} instruction=\"{a.instruction.strip()}\" {a.note}".strip()
            elif v2:
                digest, rels = reviewed_digest(prof, a.unit, a.reviewed, a.gate)
                note = f"digest={digest} files={','.join(rels)} instruction=\"{a.instruction.strip()}\" {a.note}".strip()
        append(p, a.gate, a.decision, a.by, note)
        print(f"recorded gate {a.gate}: {a.decision} by {a.by} in {p}")
    elif a.cmd == "pilot":
        if not approved(prof, a.unit, "storyboard" if v2 else "1"):
            sys.exit("the pilot video is chosen after " + ("the storyboard review is approved and current" if v2 else "gate 1 is approved"))
        if not a.segment:
            sys.exit("pilot needs --segment")
        check_person(a.by or "-", None, v2=v2)
        append(p, "pilot", "pilot", a.by, f"segment {a.segment} chosen as the pilot video")
        print(f"recorded pilot: segment {a.segment}")
    elif a.cmd == "pilot-approve":
        seg, ok = pilot_state(p)
        if seg is None:
            sys.exit("no pilot video is chosen")
        check_person(a.by, a.instruction, v2=v2)
        html = Path(a.unit) / prof["output_folder"] / f"segment{seg}" / f"Segment{seg}_video.html"
        if not html.is_file():
            sys.exit(f"the pilot's page {html} does not exist yet: build the pilot before approving it")
        note = a.note or f"segment {seg} pilot accepted"
        if v2:
            root = FI.repo_root(html.parent)
            rel = html.resolve().relative_to(root).as_posix()
            note = f"digest={FI.stable_digest(root, [rel])} files={rel} instruction=\"{a.instruction.strip()}\" {note}"
        append(p, "pilot", "pilot-approved", a.by, note)
        print(f"recorded pilot approval for segment {seg}")
    elif a.cmd == "release":
        check_person(a.by, None, v2=v2)
        if not approved(prof, a.unit, "2"):
            sys.exit("release needs gate 2 approved first" + (" and current" if v2 else ""))
        out = Path(a.unit) / prof["output_folder"]
        segs = sorted(d for d in out.glob("segment*") if d.is_dir())
        miss = []
        for d in segs:
            n = re.sub(r"\D", "", d.name)
            for ext in ("mp4", "srt"):
                if not (d / f"Segment{n}_video.{ext}").is_file():
                    miss.append(f"{d.name}: Segment{n}_video.{ext} not exported")
            if v2:
                cj = d / f"Segment{n}_captions.json"
                if not cj.is_file():
                    miss.append(f"{d.name}: Segment{n}_captions.json is missing, so subtitle timing cannot be shown to be measured")
                else:
                    import json
                    cd = json.loads(cj.read_text(encoding="utf-8"))
                    est = [f["id"] for f in cd.get("frames", []) if f.get("timing") != "measured"]
                    if est:
                        miss.append(f"{d.name}: {len(est)} caption frame(s) have estimated, unverified timing (first: {est[0]}); estimates cannot pass release")
        vids = expected_videos(prof, a.unit) if v2 else None
        if v2 and not vids:
            miss.append("expected_videos is not set in the active-input manifest")
        bad = tracker_status(prof, a.unit, include_post=True, expected_videos=vids)
        if not segs or miss or bad:
            sys.exit("release refused:\n  " + "\n  ".join((["no segment folders"] if not segs else []) + miss + bad[:15]))
        append(p, "release", "approved", a.by, a.note or "all tracker rows Pass or Not applicable; MP4 and SRT present")
        print("recorded production release")
    else:
        if not a.gate:
            sys.exit("require needs --gate")
        if not approved(prof, a.unit, a.gate):
            why = v2_state(prof, a.unit)[a.gate]["reason"] if v2 else f"'{latest(p, a.gate) or 'not recorded'}'"
            print(f"BLOCKED: gate {a.gate} is not current: {why} in {p}")
            sys.exit(1)
        print(f"gate {a.gate} approved" + (" and current" if v2 else ""))


if __name__ == "__main__":
    main()
