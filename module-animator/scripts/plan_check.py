#!/usr/bin/env python3
"""plan_check.py: check a unit's plan folder before gate 1 (and again after any revision).

    python plan_check.py --profile fde --unit FDE/week1

Reads {unit}/module-inputs.md and {unit}/{output_folder}/plan/. Exit code 1 on any error.
It checks structure, not quality: that files and headings exist, that nothing is left in braces, that every outcome
and topic is in the coverage matrix, that every segment has its own plan with all fourteen headings, a numeric
duration inside the profile's limits, source ids that resolve, and no deferred item taught. A person still reads the plans.
Profiles with plans.individual false (AINP) are checked for the shared files only.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import intake  # noqa: E402
from profile import ProfileError, load  # noqa: E402
import gate as G  # noqa: E402

SHARED = ["reconciliation.md", "coverage-matrix.md", "segment-plan.md", "source-register.md", "open-decisions.md"]
HEADINGS = ["Learner-facing title", "Learning objectives", "Conceptual scope", "Opening business scenario", "Storyline",
            "Scene-by-scene plan", "Narration progression", "Proposed visuals", "Animation reveal sequence",
            "Worked examples", "Source references", "Estimated duration", "Key principles",
            "Connection to subsequent learning"]
TAUGHT = ("Storyline", "Scene-by-scene plan", "Narration progression", "Proposed visuals", "Animation reveal sequence",
          "Worked examples", "Key principles")


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def split_plan(text):
    heads = list(re.finditer(r"^##\s+(\d+)\.\s+(.*\S)\s*$", text, re.M))
    out = []
    for i, m in enumerate(heads):
        end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
        out.append((int(m.group(1)), m.group(2).strip(), text[m.end():end].strip()))
    return out


def check_plan(path, prof, deferred_titles, register_ids):
    errs, warns = [], []
    text = Path(path).read_text(encoding="utf-8")
    secs = split_plan(text)
    got = [(n, t) for n, t, _ in secs]
    want = list(enumerate(HEADINGS, 1))
    if got != want:
        missing = [f"{n}. {t}" for n, t in want if (n, t) not in got]
        errs.append(f"headings must be exactly the fourteen, in order; missing or wrong: {missing or 'order'}")
    body = {t: b for _, t, b in secs}
    if re.search(r"\{[^{}\n]{1,80}\}", text) or re.search(r"\bTBD\b|\bTODO\b", text):
        errs.append("an unfilled {placeholder}, TBD or TODO is left in the plan")
    title = body.get("Learner-facing title", "")
    if not title.strip() or re.search(r"\d", title.splitlines()[0] if title.strip() else ""):
        errs.append("the learner-facing title is empty or has a digit in it (no numbers, weeks or video references)")
    for h in HEADINGS:
        if h in body and not body[h].strip():
            errs.append(f"section '{h}' is empty (write 'none' and why when none applies)")
    dur = re.search(r"Estimated runtime:\s*([0-9]+(?:\.[0-9]+)?)\s*minutes", body.get("Estimated duration", ""))
    if not dur:
        errs.append("section 12 must hold 'Estimated runtime: X.X minutes'")
    else:
        mins = float(dur.group(1))
        lo, hi = prof["limits"]["segment_minutes"]
        adv = prof["limits"].get("segment_minutes_advise")
        if mins > hi or mins < lo:
            errs.append(f"estimated runtime {mins} minutes is outside the profile's limits {lo} to {hi}")
        elif adv and mins > adv:
            warns.append(f"estimated runtime {mins} minutes is above the advised {adv}: section 12 must justify it or propose a split")
    scenes = body.get("Scene-by-scene plan", "")
    rows = [l for l in scenes.splitlines() if re.match(r"\|\s*\d+\s*\|", l)]
    if len(rows) < 3:
        errs.append("the scene table has fewer than three scene rows")
    low = scenes.lower()
    for need in ("`cover`", "`agenda`", "`summary`"):
        if need not in low:
            errs.append(f"the scene table never uses the {need} layout the segment frame needs")
    for sec in TAUGHT:
        t = norm(body.get(sec, ""))
        for d in deferred_titles:
            if len(norm(d)) >= 8 and norm(d) in t:
                errs.append(f"deferred item '{d}' appears in '{sec}': deferred work gets no scene and no narration")
    used = set(re.findall(r"\bS\d+\b", scenes))
    have = set(re.findall(r"^\|\s*(S\d+)\s*\|", body.get("Source references", ""), re.M))
    for u in sorted(used - have):
        errs.append(f"scene table cites {u}, which is not in section 11")
    for h in sorted(have - register_ids):
        errs.append(f"section 11 lists {h}, which is not in plan/source-register.md")
    if re.search(r"\bvideo \d|\bsegment \d|\bweek \d", "\n".join(body.get(s, "") for s in ("Storyline", "Narration progression")), re.I):
        warns.append("storyline or narration progression names a numbered video, segment or week: narration may not")
    return errs, warns


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--profile", required=True)
    ap.add_argument("--unit", required=True, help="the unit folder, e.g. FDE/week1")
    a = ap.parse_args()
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    unit = Path(a.unit)
    out = unit / prof["output_folder"] / "plan"
    errs, warns = [], []
    ierrs, info = intake.check(prof, unit / "module-inputs.md")
    errs += [f"inputs: {e}" for e in ierrs]
    if not out.is_dir():
        sys.exit(f"{out} does not exist: nothing to check yet")
    for f in SHARED:
        p = out / f
        if not p.is_file() or not p.read_text(encoding="utf-8").strip():
            errs.append(f"plan/{f} is missing or empty")
        elif re.search(r"\{[^{}\n]{1,60}\}", p.read_text(encoding="utf-8")):
            errs.append(f"plan/{f} has an unfilled {{placeholder}}")
    b = G.briefs_status(prof, unit)
    if b["missing"] and not b["exception_ok"]:
        errs.append(f"required research brief(s) missing or empty: {b['missing']}. Reconciliation needs all of {b['required']}, or an exception file signed by a person. {b['note']}")
    elif b["missing"]:
        warns.append(f"reconciliation is running without {b['missing']} under a {b['note']}")
    rec = out / "reconciliation.md"
    if rec.is_file():
        rt = rec.read_text(encoding="utf-8")
        for n in b["required"]:
            if n not in b["missing"] and n not in rt:
                errs.append(f"reconciliation.md never names {n}: every required brief must be reconciled")
        newest = max([f.stat().st_mtime for f in (out / "individual-plans").glob("segment*-plan.md")] or [0])
        oldest_plan = min([f.stat().st_mtime for f in (out / "individual-plans").glob("segment*-plan.md")] or [0])
        if oldest_plan and oldest_plan < rec.stat().st_mtime - 1:
            warns.append("a segment plan is older than reconciliation.md: plans must follow the reconciliation, not precede it")
    cm = out / "coverage-matrix.md"
    if cm.is_file():
        t = norm(cm.read_text(encoding="utf-8"))
        for i, o in enumerate(info.get("learning_outcomes", []), 1):
            if not re.search(rf"\|\s*(LO\s*)?{i}\s*\|", cm.read_text(encoding="utf-8")):
                errs.append(f"coverage-matrix.md has no row for learning outcome {i}")
        for d in info.get("topics_detail", []):
            if norm(d["title"]) not in t:
                errs.append(f"coverage-matrix.md does not name topic '{d['title']}'")
            for s in d["subtopics"]:
                if norm(s) not in t:
                    warns.append(f"coverage-matrix.md does not list subtopic '{s}'")
    reg = out / "source-register.md"
    ids = set(re.findall(r"^\|\s*(S\d+)\s*\|", reg.read_text(encoding="utf-8"), re.M)) if reg.is_file() else set()
    if prof.get("plans", {}).get("individual"):
        pdir = out / "individual-plans"
        files = sorted(pdir.glob("segment*-plan.md")) if pdir.is_dir() else []
        if not files:
            errs.append("plan/individual-plans/ has no segment{M}-plan.md files")
        topics = len(info.get("topics", []))
        if files and topics and len(files) < topics:
            warns.append(f"{len(files)} segment plans for {topics} conceptual topics: the plan must say where each topic goes")
        index = (out / "segment-plan.md").read_text(encoding="utf-8") if (out / "segment-plan.md").is_file() else ""
        deferred_titles = [d["title"] for v in info.get("deferred_detail", {}).values() for d in v if isinstance(d, dict) and d.get("title")]
        for f in files:
            if f.name not in index:
                errs.append(f"plan/segment-plan.md does not list {f.name}")
            e, w = check_plan(f, prof, deferred_titles, ids)
            errs += [f"{f.name}: {x}" for x in e]
            warns += [f"{f.name}: {x}" for x in w]
    for w in warns:
        print("WARN ", w)
    for e in errs:
        print("ERROR", e)
    print(f"plan_check: {len(errs)} error(s), {len(warns)} warning(s). This checks structure only; a person still reads the plans.")
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
