#!/usr/bin/env python3
"""worker_context.py: assemble the minimum a segment worker may read.

    python worker_context.py --profile fde --unit FDE/week1 --segment 2 [--write]

A worker receives only: its own plan, the source passages that plan names, the learning outcomes and the topic block
it serves, the shared writing guide and the programme's guidelines (by path, read from disk), and the programme's QC guidelines.
It does not receive the other segments' plans, the whole briefs or the whole master sheet. The scene table cites
a passage as   file.md: "first words of the passage"   and this script cuts out the paragraph that starts there.

Prints the pack's manifest and a size comparison with the naive pack (everything in the plan folder, the inputs and
every brief). --write saves the pack to {unit}/{output_folder}/plan/worker-packs/segment{M}-pack.md. No model is called.
"""
import argparse
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import intake  # noqa: E402
from profile import ProfileError, context, load  # noqa: E402

CITE = re.compile(r'([\w.\-]+\.md)\s*:\s*[`"“\']([^`"”\']{8,}?)[`"”\']')


def words(t):
    return len(t.split())


def passage(brief_text, anchor):
    paras = re.split(r"\n\s*\n", brief_text)
    a = re.sub(r"\s+", " ", anchor).strip().lower()
    for p in paras:
        if a in re.sub(r"\s+", " ", p).lower():
            return p.strip()
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--profile", required=True)
    ap.add_argument("--unit", required=True)
    ap.add_argument("--segment", required=True)
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    unit = Path(a.unit)
    out = unit / prof["output_folder"] / "plan"
    plan = out / "individual-plans" / f"segment{a.segment}-plan.md"
    if not plan.is_file():
        sys.exit(f"{plan} does not exist: individual plans are written at planning time")
    plan_text = plan.read_text(encoding="utf-8")
    errs, info = intake.check(prof, unit / "module-inputs.md")
    if errs:
        sys.exit("inputs: " + "; ".join(errs))
    m = re.search(r"Topic\s+(\d+)\b", plan_text)
    topic = next((d for d in info["topics_detail"] if m and d["n"] == m.group(1)), None)
    lo_nums = sorted({int(x) for x in re.findall(r"\bLO\s*(\d+)\b|\boutcome\s+(\d+)\b", plan_text, re.I) for x in x if x})
    briefs = sorted(unit.glob(prof["research_glob"]))
    btext = {b.name: b.read_text(encoding="utf-8") for b in briefs}
    parts, missing, used = [], [], set()
    for fname, anchor in CITE.findall(plan_text):
        if fname not in btext:
            missing.append(f"{fname}: not found under {unit}")
            continue
        p = passage(btext[fname], anchor)
        if p is None:
            missing.append(f'{fname}: no paragraph starts with or contains "{anchor}"')
        elif (fname, p[:60]) not in used:
            used.add((fname, p[:60]))
            parts.append((fname, anchor, p))
    reads = [f"- {c['role']}: `{c['path']}`" for c in context(prof)
             if c.get("exists", True) and c["role"] not in ("research prompt template", "program context")]
    reads += [f"- program context (read the sections on audience and examples): `{prof['files']['program_context']}`"]
    lines = [f"# Worker pack: segment {a.segment}", "",
             "Read only this pack and the files listed under 'Read from disk'. You are not given the other segments' plans, the full briefs or the master sheet.",
             "", "## Read from disk", ""] + reads
    lines += ["", "## Learning outcomes this segment serves", ""]
    for n in lo_nums:
        if 1 <= n <= len(info["learning_outcomes"]):
            lines.append(f"{n}. {info['learning_outcomes'][n - 1]}")
    lines += ["", "## Topic block", ""]
    if topic:
        lines.append(f"{topic['n']}. {topic['title']}")
        lines += [f"- {s}" for s in topic["subtopics"]]
    else:
        lines.append("(the plan names no 'Topic N'; fix section 3 of the plan)")
    lines += ["", "## Source passages named by the plan", ""]
    for f, anc, p in parts:
        lines += [f"### {f}: \"{anc}\"", "", p, ""]
    if not parts:
        lines.append("none cited with file and anchor")
    lines += ["", "## The segment plan", "", plan_text]
    pack = "\n".join(lines) + "\n"
    naive = words((unit / "module-inputs.md").read_text(encoding="utf-8")) + sum(words(t) for t in btext.values())
    for f in out.rglob("*.md"):
        naive += words(f.read_text(encoding="utf-8"))
    print(f"pack for segment {a.segment}: {words(pack)} words; sections: {len(lo_nums)} outcome(s), topic "
          f"{topic['n'] if topic else '?'}, {len(parts)} source passage(s)")
    print(f"naive pack (inputs, every brief, every plan file): {naive} words; the pack is {100 * words(pack) / max(naive, 1):.0f}% of it")
    for x in missing:
        print("MISSING", x)
    if a.write:
        d = out / "worker-packs"
        d.mkdir(parents=True, exist_ok=True)
        (d / f"segment{a.segment}-pack.md").write_text(pack, encoding="utf-8")
        print(f"wrote {d / f'segment{a.segment}-pack.md'}")
    sys.exit(1 if missing else 0)


if __name__ == "__main__":
    main()
