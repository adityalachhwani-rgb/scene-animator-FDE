#!/usr/bin/env python3
"""fde-v2 Gate 1: read-only preflight of an explicitly selected academic package.

Gate 1 is a judgement on the academic design, so an approval must bind to the whole reviewed set and never to one file.
This module reads a package's `review-set.yaml` and answers, without writing anything:

  * is the review set complete (every expected plan, the scope, the evidence documents, the decisions and the dependencies)?
  * is every file listed in the active-input manifest, allowed at the planning stage and not stale?
  * does every plan resolve (topics, outcomes, sources, passages) through evidence.py, and do all plans name one register?
  * are the required decisions resolved, and do the plans reflect them?
  * what digest would an approval bind to, and which exact files does it include?

It never calls plan_check.py (that checks the historical plan location and format) and never treats a pass on a historical plan
as evidence for a candidate. A mutable comments workbook is not part of the bound set.

    python academic_package.py preflight --unit FDE/week1 --package FDE/week1/academic-revision-03-1
"""
import argparse
import sys
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import fde_inputs as FI  # noqa: E402
import evidence as EV  # noqa: E402

SCHEMA = "fde-review-set-1"
DEC_SCHEMA = "fde-decisions-1"
HISTORICAL_PARTS = ("animated-video/plan", "narration-revision-01", "narration-revision-02")
TEXT = (".md", ".yaml", ".yml")


def _rel(root, p):
    return Path(p).resolve().relative_to(Path(root).resolve()).as_posix()


def _load_yaml(path):
    try:
        return yaml.safe_load(Path(path).read_text(encoding="utf-8")) or {}, None
    except (OSError, yaml.YAMLError) as e:
        return None, str(e)


def load_review_set(root, package_rel):
    f = Path(root) / package_rel / "review-set.yaml"
    if not f.is_file():
        return None, f"{package_rel}/review-set.yaml does not exist, so no complete review set is defined"
    d, err = _load_yaml(f)
    if err:
        return None, f"review-set.yaml does not parse: {err}"
    if not isinstance(d, dict) or d.get("schema") != SCHEMA:
        return None, f"review-set.yaml must say schema: {SCHEMA}"
    return d, None


def review_files(rs, package_rel):
    """The exact files an approval binds to: everything bound, the review set itself, and the dependencies. Sorted, de-duplicated."""
    files = set(rs.get("bound_files") or []) | set(rs.get("dependencies") or []) | {f"{package_rel}/review-set.yaml"}
    return sorted(files)


def derive_expected_videos(root, package_rel):
    """What expected_videos would hold if populated from the selected scope. Read only: nothing is written to the manifest."""
    rs, err = load_review_set(root, package_rel)
    if err:
        return None
    return [str(n) for n in (rs.get("scope") or {}).get("videos") or []]


def unbound_files(root, package_rel, files):
    """Files now present in the package folder that the approved set does not name (a later addition invalidates the approval)."""
    rs, err = load_review_set(root, package_rel)
    skip = {Path(x.split(" ")[0]).name for x in (rs or {}).get("not_bound") or []}
    out = []
    folder = Path(root) / package_rel
    for p in sorted(folder.rglob("*")):
        if p.is_file() and p.suffix.lower() in TEXT and p.name not in skip:
            rel = p.relative_to(root).as_posix()
            if rel not in set(files):
                out.append(rel)
    return out


def preflight(unit, package, root=None, stage="planning"):
    """Returns {'ok', 'problems': [str], 'files', 'digest', 'videos', 'open_decisions', 'plans': {n: resolver result}}."""
    problems = []
    out = {"ok": False, "problems": problems, "files": [], "digest": None, "videos": [], "plans": {}, "open_decisions": []}
    try:
        m = FI.load_manifest(unit, root)
    except FI.InputBlocked as e:
        problems.append(f"MANIFEST: {e}")
        return out
    root = m.root
    pkg = str(package).replace("\\", "/").rstrip("/")
    try:
        pkg = _rel(root, root / pkg) if not Path(pkg).is_absolute() else _rel(root, pkg)
    except ValueError:
        problems.append(f"PACKAGE_OUTSIDE_ROOT: {package}")
        return out
    unit_rel = str(Path(unit).as_posix()).strip("/")
    if not pkg.startswith(unit_rel + "/"):
        problems.append(f"PACKAGE_NOT_IN_UNIT: {pkg} is not inside {unit_rel}")
    if any(f"{unit_rel}/{h}" in pkg or pkg.startswith(f"{unit_rel}/{h}") for h in HISTORICAL_PARTS):
        problems.append(f"HISTORICAL_LOCATION: {pkg} is a historical location; an earlier pass is never evidence for a new candidate")
    if not (root / pkg).is_dir():
        problems.append(f"NO_PACKAGE: {pkg} does not exist")
        return out
    rs, err = load_review_set(root, pkg)
    if err:
        problems.append(f"NO_REVIEW_SET: {err}")
        return out
    videos = [int(n) for n in (rs.get("scope") or {}).get("videos") or []]
    out["videos"] = [str(n) for n in videos]
    if not videos:
        problems.append("NO_SCOPE: review-set.yaml names no videos, so nothing defines what was reviewed")
    files = review_files(rs, pkg)
    out["files"] = files
    # 1. completeness
    plans = list(rs.get("plans") or [])
    for n in videos:
        want = f"{pkg}/individual-plans/video-{n:02d}-plan.md"
        if want not in plans:
            problems.append(f"MISSING_PLAN: scope names video {n} but {want} is not in the review set")
        elif not (root / want).is_file():
            problems.append(f"MISSING_PLAN: {want} is listed but does not exist")
    for p in plans:
        if not any(p.endswith(f"video-{n:02d}-plan.md") for n in videos):
            problems.append(f"EXTRA_PLAN: {p} is not in the scope's list of videos")
    for key in ("scope", "curriculum", "evidence", "claims", "decisions_text"):
        f = (rs.get("roles") or {}).get(key)
        if not f:
            problems.append(f"MISSING_ROLE: the review set names no file for '{key}'")
        elif f not in files:
            problems.append(f"MISSING_ROLE: {f} ({key}) is not in the bound set")
    for key in ("register", "decisions"):
        f = rs.get(key)
        if not f or f not in files:
            problems.append(f"MISSING_ROLE: the review set does not bind its {key} file")
    if not rs.get("supplementary_evidence") and not rs.get("dependencies"):
        problems.append("NO_EVIDENCE: neither supplementary evidence nor dependencies are named")
    extra = unbound_files(root, pkg, files)
    for f in extra:
        problems.append(f"UNBOUND_FILE: {f} sits in the package but is not in the review set, so an approval would not cover it")
    # 2. every bound file is a manifest input, allowed, not stale
    for f in files:
        if not (root / f).is_file():
            problems.append(f"MISSING_FILE: {f}")
            continue
        entry, e = m.try_input(f, stage)
        if e:
            problems.append(f"NOT_ALLOWED: {f}: {e.message}")
        elif entry.get("status") not in ("active", "candidate", "approved"):
            problems.append(f"NOT_ALLOWED: {f} is '{entry.get('status')}'")
    # 3. plans
    regs, decs_carried, docs_needed = set(), set(), set()
    for n in videos:
        p = f"{pkg}/individual-plans/video-{n:02d}-plan.md"
        if not (root / p).is_file():
            continue
        r = EV.resolve_plan(unit, p, stage, root)
        out["plans"][n] = r
        for b in r["blocked"]:
            problems.append(f"PLAN_{n}_{b['code']}: {b['message']}")
        refs, _ = EV.parse_refs((root / p).read_text(encoding="utf-8"))
        if refs:
            regs.add(str(refs.get("register") or ""))
            decs_carried.update(str(x) for x in refs.get("open_decisions") or [])
            for c in refs.get("claims") or []:
                if c.get("kind") == "factual" and c.get("doc"):
                    docs_needed.add(c["doc"])
            for a in refs.get("amendments") or []:
                out.setdefault("amendments", []).append((n, str(a.get("id")), str(a.get("open_decision"))))
    if len(regs) > 1:
        problems.append(f"INCONSISTENT_REGISTER: the plans name different source registers: {sorted(regs)}")
    if regs and rs.get("register") and regs != {rs["register"]}:
        problems.append(f"INCONSISTENT_REGISTER: the plans name {sorted(regs)} but the review set binds {rs['register']}")
    for d in sorted(docs_needed):
        if d not in files:
            problems.append(f"EVIDENCE_NOT_BOUND: plans cite {d}, which is not in the bound set")
    # 4. decisions
    dec_path = rs.get("decisions")
    decided, required = {}, set()
    if dec_path and (root / dec_path).is_file():
        dd, e = _load_yaml(root / dec_path)
        if e or not isinstance(dd, dict) or dd.get("schema") != DEC_SCHEMA:
            problems.append(f"DECISIONS_FILE: {dec_path} does not parse or is not schema {DEC_SCHEMA}")
        else:
            for d in dd.get("decisions") or []:
                decided[str(d.get("id"))] = d
                if d.get("required_for_gate_1", True):
                    required.add(str(d.get("id")))
    required |= decs_carried
    for did in sorted(required):
        d = decided.get(did)
        if d is None:
            problems.append(f"UNRESOLVED_DECISION: {did} is required but not in the decisions file")
        elif d.get("status") != "decided" or not str(d.get("decided_by") or "").strip() or not str(d.get("instruction") or "").strip():
            problems.append(f"UNRESOLVED_DECISION: {did} is {d.get('status')}; a person's decision with a named decider and instruction is needed")
    out["open_decisions"] = sorted(did for did in required if not (decided.get(did) or {}).get("status") == "decided")
    for n, aid, did in out.get("amendments", []):
        if (decided.get(did) or {}).get("status") == "decided":
            problems.append(f"DECIDED_BUT_PLAN_UNCHANGED: video {n} still carries amendment {aid} although {did} is decided; the plan must reflect the decision")
    # 5. digest over the exact files
    if not any(p.startswith(("MISSING_FILE", "MISSING_PLAN")) for p in problems):
        try:
            out["digest"] = FI.stable_digest(root, files)
        except FI.InputBlocked as e:
            problems.append(f"DIGEST: {e}")
    out["ok"] = not problems
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["preflight"])
    ap.add_argument("--unit", required=True)
    ap.add_argument("--package", required=True)
    a = ap.parse_args()
    r = preflight(a.unit, a.package)
    print(f"package: {a.package}")
    print(f"videos in scope: {', '.join(r['videos']) or 'none'}")
    print(f"expected_videos if populated from this scope (not written): {r['videos']}")
    print(f"files an approval would bind to ({len(r['files'])}):")
    for f in r["files"]:
        print(f"  {f}")
    print(f"digest: {r['digest'] or 'not computed'}")
    if r["problems"]:
        print(f"PREFLIGHT FAILED: {len(r['problems'])} problem(s)")
        for p in r["problems"]:
            print(f"  - {p}")
        sys.exit(1)
    print("PREFLIGHT OK: the package is complete, consistent and fully decided (this is not an approval)")


if __name__ == "__main__":
    main()
