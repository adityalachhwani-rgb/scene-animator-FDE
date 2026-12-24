#!/usr/bin/env python3
"""research_prompt.py: fill the profile's deep-research prompt template for one unit.

    python research_prompt.py --profile fde --inputs FDE/week1/module-inputs.md --date 2026-12-21 \
        [--out FDE/week1/research/deep-research-prompt.md] [--seed FILE ...] [--covered TEXT] \
        [--constraint TEXT] [--use-case TEXT] [--questions FILE] [--root .]

The template is the profile's research_prompt file (the block between prompt:start and prompt:end).
This script only fills it. It does not run any research and calls no model.

Refuses (exit 1) when
  * --date is missing and --allow-system-date is not given (a final run needs the real run date),
  * a {{FIELD}} is left unfilled or a field has no value,
  * the filled prompt contains text from another program (AINP leftovers, a hardcoded date).
Recency windows are counted back from --date by the profile's research.product_window_months and
research.evidence_window_months. Dates are written as 'D Month YYYY'.
"""
import argparse
import calendar
import datetime as dt
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile import ProfileError, load  # noqa: E402

FIELD = re.compile(r"\{\{([A-Z_]+)\}\}")
LEFTOVERS = [r"\bAINP\b", r"Today:\s*\d", r"functional roles such as finance", r"Azure OpenAI Service\b.{0,20}Week 1 LLM App Building"]


def months_back(d, n):
    m = d.month - 1 - n
    y = d.year + m // 12
    m = m % 12 + 1
    return dt.date(y, m, min(d.day, calendar.monthrange(y, m)[1]))


def fmt(d):
    return f"{d.day} {calendar.month_name[d.month]} {d.year}"


def sections(text):
    out, cur = {}, None
    for line in text.splitlines():
        m = re.match(r"##\s+(.*\S)\s*$", line)
        if m:
            cur = m.group(1).strip()
            out[cur] = []
        elif cur is not None:
            out[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in out.items()}


def indent(text, n=4):
    pad = " " * n
    return "\n".join(pad + l if l.strip() else l for l in text.splitlines())


def block(path, tag):
    t = Path(path).read_text(encoding="utf-8")
    m = re.search(rf"<!--\s*{re.escape(tag)}:start\s*-->(.*?)<!--\s*{re.escape(tag)}:end\s*-->", t, re.S)
    return m.group(1).strip() if m else ""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--profile", required=True)
    ap.add_argument("--inputs", required=True, help="the unit's module-inputs.md")
    ap.add_argument("--date", help="the date the research is run, YYYY-MM-DD")
    ap.add_argument("--allow-system-date", action="store_true", help="draft only: use today's system date and mark the output")
    ap.add_argument("--out")
    ap.add_argument("--root", default=".")
    ap.add_argument("--seed", action="append", default=[])
    ap.add_argument("--covered", default="")
    ap.add_argument("--constraint", action="append", default=[])
    ap.add_argument("--use-case", default="")
    ap.add_argument("--questions", help="the unit's research questions file (default: research/research-questions.md beside the inputs)")
    a = ap.parse_args()

    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    tpl_path = prof["files"].get("research_prompt")
    if not tpl_path or not Path(tpl_path).is_file():
        sys.exit(f"profile '{a.profile}' has no research prompt template")
    tpl = block(tpl_path, "prompt")
    if not tpl:
        sys.exit(f"{tpl_path} has no prompt:start / prompt:end block")

    draft = False
    if a.date:
        try:
            run = dt.date.fromisoformat(a.date)
        except ValueError:
            sys.exit(f"--date '{a.date}' is not YYYY-MM-DD")
    elif a.allow_system_date:
        run, draft = dt.date.today(), True
        print("WARNING: using the system date. A final research run needs the real run date: pass --date.", file=sys.stderr)
    else:
        sys.exit("--date YYYY-MM-DD is required: the recency windows count back from the day the research is run")

    sec = sections(Path(a.inputs).read_text(encoding="utf-8"))
    unit_label = prof["unit"]
    need = [f"{unit_label} name", "Learning outcomes", "Conceptual topics"]
    miss = [n for n in need if not sec.get(n)]
    if miss:
        sys.exit(f"{a.inputs} is missing sections: {miss}")
    head = Path(a.inputs).read_text(encoding="utf-8").splitlines()[0]
    unit_no = sec.get(unit_label, "").strip()
    course = sec.get("Course", "").strip()
    cname = sec.get("Course name", "").strip()
    stages = (prof.get("research") or {}).get("stages") or {}
    stage = stages.get(course, "")
    cs = f"Course {course}, {cname}" if course else cname
    if stage:
        cs += f"; {stage}"
    if not unit_no:
        m = re.match(r"#\s*Module inputs:\s*(.*?),", head)
        unit_no = m.group(1) if m else ""
    seeds = list(a.seed) + list(prof.get("seed_material") or [])
    covered = a.covered
    cov_file = Path(a.root) / "FDE/program-documents/prework-coverage.md"
    if not covered and cov_file.is_file():
        covered = block(cov_file, "research-summary")
    cons = block(prof["files"]["program_context"], "research-constraints") if prof["files"].get("program_context") else ""
    if a.constraint:
        cons = (cons + "\n" if cons else "") + "\n".join(f"- {c}" for c in a.constraint)
    pm = int((prof.get("research") or {}).get("product_window_months", 6))
    em = int((prof.get("research") or {}).get("evidence_window_months", 12))
    use_case = a.use_case
    if not use_case:
        mls = sec.get("Mentored Learning Session (MLS) Case Studies", "")
        use_case = re.sub(r"\s+", " ", mls.split("\n\n")[0].replace("Business case overview:", "").strip())[:400] if mls.strip() else ""
    qf = Path(a.questions) if a.questions else Path(a.inputs).parent / "research" / "research-questions.md"
    if not qf.is_file():
        sys.exit(f"{qf} does not exist: write the unit's research questions (objectives, questions per area, examples, platform requirements, "
                 "misconceptions, exclusions) between questions:start and questions:end markers before generating the prompt")
    qtext = block(qf, "questions")
    if not qtext:
        sys.exit(f"{qf} has no questions:start / questions:end block")
    ECOS = sec.get("Tools", "")
    vals = {
        "RESEARCH_DATE": fmt(run) + (" (DRAFT: system date)" if draft else ""),
        "PRODUCT_WINDOW_START": fmt(months_back(run, pm)),
        "EVIDENCE_WINDOW_START": fmt(months_back(run, em)),
        "COURSE_AND_STAGE": cs,
        "UNIT_LABEL": f"{unit_label} {unit_no}".strip(),
        "UNIT_NAME": sec[f"{unit_label} name"].strip(),
        "LEARNING_OUTCOMES": indent(sec["Learning outcomes"]),
        "TOPICS": indent(sec["Conceptual topics"]),
        "TECH_ECOSYSTEM": indent(ECOS) if ECOS and ECOS != "-" else "    none named in the sheet",
        "HANDS_ON_CONTEXT": indent(sec.get("Hands-on exercises", "")) or "    none named in the sheet",
        "MLS_CONTEXT": indent(sec.get("Mentored Learning Session (MLS) Case Studies", "")) or "    none named in the sheet",
        "ENTERPRISE_USE_CASE": use_case or "none named in the sheet",
        "ALREADY_COVERED": indent(covered) if covered else "    nothing recorded yet",
        "SEED_DOCUMENTS": ("\n".join(f"    - {s}" for s in seeds)) if seeds else "    none",
        "ACADEMIC_CONSTRAINTS": indent(cons) if cons else "    none recorded",
        "UNIT_RESEARCH_BRIEF": qtext,
    }
    unknown = set(FIELD.findall(tpl)) - set(vals)
    if unknown:
        sys.exit(f"template has fields this script does not fill: {sorted(unknown)}")
    empty = [k for k in vals if not str(vals[k]).strip()]
    if empty:
        sys.exit(f"no value for: {empty}")
    out = FIELD.sub(lambda m: vals[m.group(1)], tpl)
    left = FIELD.findall(out)
    bad = [p for p in LEFTOVERS if re.search(p, out)]
    if left or bad:
        sys.exit(f"filled prompt still has unfilled fields {left} or text from another program {bad}")
    text = out + "\n"
    if a.out:
        Path(a.out).parent.mkdir(parents=True, exist_ok=True)
        Path(a.out).write_text(text, encoding="utf-8")
        print(f"wrote {a.out} ({len(text.split())} words); research date {vals['RESEARCH_DATE']}; "
              f"product window from {vals['PRODUCT_WINDOW_START']}; evidence window from {vals['EVIDENCE_WINDOW_START']}")
    else:
        print(text)


if __name__ == "__main__":
    main()
