#!/usr/bin/env python3
"""Disposable synthetic fixtures for the fde-v2 Gate 1 academic preflight. Never touches the real unit: every fixture is built in a
temporary folder with a `.repo-root` marker, and the real approval command is only run inside those folders."""
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import yaml  # noqa: E402
import fde_inputs as FI  # noqa: E402
import evidence as EV  # noqa: E402
import gate as G  # noqa: E402
import academic_package as AP  # noqa: E402
from profile import load  # noqa: E402

REPO = HERE.parents[3]      # repository root: .claude/skills/module-animator/scripts -> root
UNIT = "FDE/week1"
PKG = f"{UNIT}/academic-revision-04"
OLD = f"{UNIT}/academic-revision-03"
FAILS, RESULTS = [], []
TMP = Path(tempfile.mkdtemp(prefix="fde-acad-"))
os.environ["FDE_SYNTHETIC_FIXTURE"] = "1"
FDEP = load("fde")


def check(name, cond, expected=""):
    print(("ok   " if cond else "FAIL ") + name)
    RESULTS.append({"name": name, "expected": expected or "as stated", "result": "pass" if cond else "FAIL"})
    if not cond:
        FAILS.append(name)


def w(root, rel, text, crlf=False):
    p = root / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes((text.replace("\n", "\r\n") if crlf else text).encode("utf-8"))
    return p


BRIEF = "# Synthetic brief\n\n" + ("This paragraph is filler about synthetic kettles and nothing else at all. " * 25) + "\n\nA unique sentence says copper handles stay cool during every synthetic test run in the fixture.\n"
REG = ("| Id | Title | Publisher | URL | Published | Updated | Accessed | Used for | Class | Inside window | Note |\n|---|---|---|---|---|---|---|---|---|---|---|\n"
       "| S1 | Synthetic source | Test | https://example.invalid/1 | 2026-01-01 | 2026-02-01 | 2026-12-01 | fixture | A | yes | none |\n")
CLAIM = "A synthetic brief says copper handles stay cool during every synthetic test run."


def plan_text(n, outcomes=(1,), topics=True, claim=CLAIM, amend=None, opens=()):
    refs = {"schema": "fde-refs-1", "register": f"{PKG}/04-Register.md",
            "topics": [{"n": 1, "title": "How LLMs behave in real work", "subtopics": ["non-determinism"]}] if topics else [],
            "outcomes": list(outcomes), "open_decisions": list(opens), "amendments": amend or [],
            "claims": [{"id": f"V{n}-C1", "kind": "factual", "source": "S1", "doc": f"{UNIT}/research/research-brief-claude.md", "anchor": "copper handles stay cool", "text": claim}]}
    return f"# Video {n}\n\n```refs\n" + yaml.safe_dump(refs, sort_keys=False) + "```\n"


def decisions(statuses):
    return yaml.safe_dump({"schema": "fde-decisions-1", "decisions": [
        {"id": i, "status": s, "owner": "Reviewer", "decided_by": "Dana Reviewer" if s == "decided" else "", "decided_on": "", "instruction": "synthetic instruction text" if s == "decided" else "", "required_for_gate_1": True}
        for i, s in statuses.items()]}, sort_keys=False)


def build(name, videos=(1, 2), dec=None, plans=None):
    root = TMP / name
    root.mkdir()
    (root / ".repo-root").write_text("fixture\n")
    w(root, f"{UNIT}/module-inputs.md", (REPO / UNIT / "module-inputs.md").read_text(encoding="utf-8"))
    for b in ("claude", "chatgpt", "gemini"):
        w(root, f"{UNIT}/research/research-brief-{b}.md", BRIEF)
    w(root, f"{PKG}/04-Register.md", REG)
    for k in ("01-Scope", "02-Curriculum", "03-Evidence", "15-Claims", "10-Decisions"):
        w(root, f"{PKG}/{k}.md", f"# {k}\n\nSynthetic review document {k}.\n")
    for n in videos:
        w(root, f"{PKG}/individual-plans/video-{n:02d}-plan.md", (plans or {}).get(n) or plan_text(n))
    w(root, f"{PKG}/decisions.yaml", decisions(dec or {"G1-01": "decided"}))
    w(root, f"{PKG}/11-Validation.md", "# validation (not bound)\n")
    w(root, f"{PKG}/Review.xlsx", "not really a workbook")
    bound = [f"{PKG}/{k}.md" for k in ("01-Scope", "02-Curriculum", "03-Evidence", "15-Claims", "10-Decisions", "04-Register")] + [f"{PKG}/decisions.yaml"] + [f"{PKG}/individual-plans/video-{n:02d}-plan.md" for n in videos]
    rs = {"schema": "fde-review-set-1", "package": PKG, "unit": UNIT, "scope": {"videos": list(videos)}, "plans": [f"{PKG}/individual-plans/video-{n:02d}-plan.md" for n in videos],
          "register": f"{PKG}/04-Register.md", "supplementary_evidence": [], "decisions": f"{PKG}/decisions.yaml",
          "roles": {"scope": f"{PKG}/01-Scope.md", "curriculum": f"{PKG}/02-Curriculum.md", "evidence": f"{PKG}/03-Evidence.md", "claims": f"{PKG}/15-Claims.md", "decisions_text": f"{PKG}/10-Decisions.md"},
          "dependencies": [f"{UNIT}/module-inputs.md"] + [f"{UNIT}/research/research-brief-{b}.md" for b in ("claude", "chatgpt", "gemini")],
          "bound_files": bound, "not_bound": [f"{PKG}/11-Validation.md", f"{PKG}/Review.xlsx"]}
    w(root, f"{PKG}/review-set.yaml", yaml.safe_dump(rs, sort_keys=False))
    # historical plan, valid on its own at the audit stage
    w(root, f"{OLD}/individual-plans/video-01-plan.md", plan_text(1))
    w(root, f"{UNIT}/animated-video/plan/individual-plans/segment1-plan.md", plan_text(1))
    w(root, f"{UNIT}/narration-revision-02/n1.md", "synthetic narration written for an earlier revision\n")
    w(root, f"{UNIT}/narration-revision-04/n1.md", "synthetic narration for the current academic package\n")
    pin(root)
    return root


def pin(root, extra=None):
    ent = []
    live = ["planning", "audit"]

    def add(path, role, status="candidate", stages=live, **kw):
        e = {"path": path, "role": role, "status": status, "allowed_stages": stages, **kw}
        if (root / path).is_file():
            e["sha256"] = FI.file_digest(root / path)
        ent.append(e)
    add(f"{UNIT}/module-inputs.md", "scope", "active", live + ["worker", "prompt"])
    for b in ("claude", "chatgpt", "gemini"):
        add(f"{UNIT}/research/research-brief-{b}.md", "evidence", "active", live + ["worker", "prompt"])
    for p in sorted((root / PKG).rglob("*")):
        if p.is_file() and p.suffix in (".md", ".yaml"):
            rel = p.relative_to(root).as_posix()
            add(rel, "evidence" if p.name.startswith("04") else "editorial")
    add(f"{OLD}/individual-plans/video-01-plan.md", "editorial", "active", live)
    add(f"{UNIT}/animated-video/plan/individual-plans/segment1-plan.md", "historical", "historical", ["audit"])
    add(f"{UNIT}/narration-revision-02/n1.md", "approved_narration", "approved", ["planning", "audit", "build"], video=1)
    add(f"{UNIT}/narration-revision-04/n1.md", "proposed_narration", "candidate", ["planning", "audit"], video=1, academic_basis=PKG)
    man = {"manifest_version": 1, "unit": UNIT, "profile": "fde", "selected_narration_revision": f"{UNIT}/narration-revision-04",
           "production_inputs": [], "expected_videos": ["1", "2"], "excluded_trees": [], "entries": ent}
    if extra:
        man.update(extra)
    w(root, f"{UNIT}/active-inputs.yaml", yaml.safe_dump(man, sort_keys=False))


def cli(root, *a):
    return subprocess.run([sys.executable, "-I", str(HERE / "gate.py"), *a], capture_output=True, text=True, cwd=root)


def rec(root, *extra, by="Dana Reviewer"):
    return cli(root, "record", "--profile", "fde", "--unit", f"{UNIT}", "--gate", "1", "--decision", "approved", "--by", by, "--instruction", "synthetic instruction text", *extra)


def logf(root):
    return G.logpath(FDEP, root / UNIT)


def codes(r):
    return " ".join(r["problems"])


# ---------------------------------------------------------------------------------------------------------------------
print("-- valid controlled path")
R = build("valid")
os.chdir(R)
r = AP.preflight(UNIT, PKG, R)
check("a complete, consistent, fully decided package passes the preflight", r["ok"], "ok")
check("the preflight lists exact files, including the review set, the briefs and module-inputs", f"{PKG}/review-set.yaml" in r["files"] and f"{UNIT}/module-inputs.md" in r["files"] and len(r["files"]) >= 14)
check("the unbound validation report and workbook are not in the bound set", not any(f.endswith(("11-Validation.md", "Review.xlsx")) for f in r["files"]))
check("expected videos derive from the selected scope and write nothing", AP.derive_expected_videos(R, PKG) == ["1", "2"])
check("the preflight is read only (no gate log appears)", not logf(R).exists())
x = cli(R, "preflight", "--profile", "fde", "--unit", UNIT, "--package", PKG)
check("gate.py preflight succeeds on it and writes no log", x.returncode == 0 and "PREFLIGHT OK" in x.stdout and not logf(R).exists())
x = rec(R, "--package", PKG)
check("the controlled path records Gate 1 bound to the package", x.returncode == 0 and logf(R).exists(), "recorded")
st = G.v2_state(FDEP, R / UNIT, R)
check("Gate 1 is current after recording", st["1"]["current"])
x = cli(R, "status", "--profile", "fde", "--unit", UNIT)
check("status names the academic revision independently of the narration revision", f"academic revision bound at Gate 1: {PKG}" in x.stdout and "selected narration revision (independent of the above): " + f"{UNIT}/narration-revision-04" in x.stdout)

print("\n-- later changes invalidate the approval")
orig = (R / PKG / "individual-plans/video-01-plan.md").read_bytes()
(R / PKG / "individual-plans/video-01-plan.md").write_bytes(orig.replace(b"copper handles stay cool", b"copper handles stay warm"))
check("a changed claim in a plan makes the approval stale", "stale" in G.v2_state(FDEP, R / UNIT, R)["1"]["reason"])
(R / PKG / "individual-plans/video-01-plan.md").write_bytes(orig)
check("restoring the exact bytes restores currency", G.v2_state(FDEP, R / UNIT, R)["1"]["current"])
lf = orig.replace(b"\r\n", b"\n")
crlf = lf.replace(b"\n", b"\r\n")
(R / PKG / "individual-plans/video-01-plan.md").write_bytes(crlf)
check("CRLF and LF forms of the same text give the same digest", G.v2_state(FDEP, R / UNIT, R)["1"]["current"] and FI.stable_digest(R, [f"{PKG}/individual-plans/video-01-plan.md"]) == (lambda: (( (R / PKG / "individual-plans/video-01-plan.md").write_bytes(lf), FI.stable_digest(R, [f"{PKG}/individual-plans/video-01-plan.md"]))[1]))())
for label, edit in (("a changed word", lf.replace(b"Video 1", b"Video One")), ("a trailing space", lf.replace(b"```refs", b"```refs ")), ("an added line", lf + b"\nextra\n")):
    (R / PKG / "individual-plans/video-01-plan.md").write_bytes(edit)
    check(f"a real text edit ({label}) is never masked by line-ending normalisation", "stale" in G.v2_state(FDEP, R / UNIT, R)["1"]["reason"])
(R / PKG / "individual-plans/video-01-plan.md").write_bytes(orig)
w(R, f"{PKG}/17-Late-Addition.md", "# a file added after approval\n")
check("a file added to the package after approval makes it stale", "gained a file" in G.v2_state(FDEP, R / UNIT, R)["1"]["reason"])
(R / PKG / "17-Late-Addition.md").unlink()
check("removing the added file restores currency", G.v2_state(FDEP, R / UNIT, R)["1"]["current"])
(R / PKG / "Review.xlsx").write_bytes(b"comments were added to the workbook")
check("workbook comments do not change what was reviewed (the workbook is not bound)", G.v2_state(FDEP, R / UNIT, R)["1"]["current"])

print("\n-- Gate 1.5 and the academic basis")
pin(R)
x = cli(R, "record", "--profile", "fde", "--unit", UNIT, "--gate", "1.5", "--decision", "approved", "--by", "Dana Reviewer", "--instruction", "synthetic instruction text", "--reviewed", f"{UNIT}/narration-revision-02/n1.md")
check("a narration revision with no academic basis cannot satisfy Gate 1.5 (Revision 02 case)", x.returncode != 0, "refused")
x2 = cli(R, "record", "--profile", "fde", "--unit", UNIT, "--gate", "1.5", "--decision", "approved", "--by", "Dana Reviewer", "--instruction", "synthetic instruction text", "--reviewed", f"{UNIT}/narration-revision-04/n1.md")
check("a narration revision whose basis is the bound package is accepted for Gate 1.5", x2.returncode == 0, "recorded")
man = yaml.safe_load((R / UNIT / "active-inputs.yaml").read_text(encoding="utf-8"))
for e in man["entries"]:
    if e["path"].endswith("narration-revision-04/n1.md"):
        e["academic_basis"] = OLD
w(R, f"{UNIT}/active-inputs.yaml", yaml.safe_dump(man, sort_keys=False))
R_b = build("wrongbasis")
os.chdir(R_b)
rec(R_b, "--package", PKG)
man = yaml.safe_load((R_b / UNIT / "active-inputs.yaml").read_text(encoding="utf-8"))
for e in man["entries"]:
    if e["path"].endswith("narration-revision-04/n1.md"):
        e["academic_basis"] = OLD
w(R_b, f"{UNIT}/active-inputs.yaml", yaml.safe_dump(man, sort_keys=False))
x = cli(R_b, "record", "--profile", "fde", "--unit", UNIT, "--gate", "1.5", "--decision", "approved", "--by", "Dana Reviewer", "--instruction", "synthetic instruction text", "--reviewed", f"{UNIT}/narration-revision-04/n1.md")
check("an approval bound to the wrong academic revision is refused", x.returncode != 0 and "academic_basis" in (x.stdout + x.stderr), "refused")

print("\n-- failures the preflight must catch")
R = build("missing")
os.chdir(R)
(R / PKG / "individual-plans/video-02-plan.md").unlink()
r = AP.preflight(UNIT, PKG, R)
check("a missing reviewed plan fails", not r["ok"] and "MISSING_PLAN" in codes(r), "fails")
R = build("p1")
os.chdir(R)
p2 = plan_text(2, outcomes=(4,), topics=False, amend=[{"id": "P1", "open_decision": "W1-23", "text": "add an evaluation topic to the sheet"}], opens=("W1-23",))
w(R, f"{PKG}/individual-plans/video-02-plan.md", p2)
w(R, f"{PKG}/decisions.yaml", decisions({"G1-01": "decided", "W1-23": "open"}))
pin(R)
r = AP.preflight(UNIT, PKG, R)
check("an unresolved P1 (W1-23) fails on the decision and on the unmapped outcome", not r["ok"] and "UNRESOLVED_DECISION: W1-23" in codes(r) and "NO_TOPIC" in codes(r), "fails")
x = rec(R, "--package", PKG)
check("the real record command refuses it and writes nothing", x.returncode != 0 and not logf(R).exists(), "refused")
w(R, f"{PKG}/decisions.yaml", decisions({"G1-01": "decided", "W1-23": "decided"}))
pin(R)
r = AP.preflight(UNIT, PKG, R)
check("a decided P1 whose plan still carries the amendment fails: the plan must reflect the decision", "DECIDED_BUT_PLAN_UNCHANGED" in codes(r))
R = build("badref")
os.chdir(R)
w(R, f"{PKG}/individual-plans/video-02-plan.md", plan_text(2).replace("04-Register.md", "05-Other.md"))
pin(R)
r = AP.preflight(UNIT, PKG, R)
check("plans naming different registers fail as inconsistent source references", "INCONSISTENT_REGISTER" in codes(r) or "REGISTER" in codes(r))
R = build("clipped")
os.chdir(R)
w(R, f"{PKG}/individual-plans/video-02-plan.md", plan_text(2, claim="A synthetic brief says copper handles stay cool during every synthetic te"))
pin(R)
r = AP.preflight(UNIT, PKG, R)
check("a clipped claim text is rejected as mismatched or incomplete", "CLAIM_TEXT_CLIPPED" in codes(r))
R = build("workbookonly")
os.chdir(R)
man_rs = yaml.safe_load((R / PKG / "review-set.yaml").read_text(encoding="utf-8"))
man_rs["bound_files"] = [f"{PKG}/Review.xlsx"]
man_rs["plans"] = []
w(R, f"{PKG}/review-set.yaml", yaml.safe_dump(man_rs, sort_keys=False))
pin(R)
r = AP.preflight(UNIT, PKG, R)
check("a comments workbook alone cannot represent the reviewed content", not r["ok"])
R = build("arbitrary")
os.chdir(R)
x = rec(R, "--reviewed", f"{UNIT}/module-inputs.md")
check("an approval bound only to an arbitrary unrelated file is refused (no package given)", x.returncode != 0 and not logf(R).exists(), "refused")
x = rec(R, "--package", PKG, "--reviewed", f"{UNIT}/module-inputs.md")
check("--reviewed cannot be mixed with a package", x.returncode != 0 and not logf(R).exists(), "refused")

print("\n-- a valid historical plan beside an invalid current revision")
R = build("history")
os.chdir(R)
hist = EV.resolve_plan(UNIT, f"{OLD}/individual-plans/video-01-plan.md", "planning", R)
(R / PKG / "individual-plans/video-02-plan.md").unlink()
w(R, f"{PKG}/individual-plans/video-01-plan.md", plan_text(1, claim="clipped claim text that was cut off in the mid"))
pin(R)
cur = AP.preflight(UNIT, PKG, R)
check("the historical plan resolves on its own", not hist["blocked"], "valid")
check("the invalid current revision still fails: a historical pass is not evidence for it", not cur["ok"] and "MISSING_PLAN" in codes(cur))
x = rec(R, "--package", PKG)
check("Gate 1 refuses it even though a valid historical plan exists", x.returncode != 0 and not logf(R).exists(), "refused")
hp = AP.preflight(UNIT, OLD, R)
check("pointing the gate at a historical package is rejected", not hp["ok"])
src = (HERE / "gate.py").read_text(encoding="utf-8")
i2, i1 = src.index('if a.gate == "1" and v2:'), src.index('if a.gate == "1" and not v2:')
v2_block, v1_block = src[i2:i1], src[i1:i1 + 900]
check("plan_check.py is called only on the v1 branch of Gate 1", "plan_check.py" not in v2_block and "plan_check.py" in v1_block and "AP.preflight" in v2_block)

print("\n-- version 1 is intact")
v1 = load("ainp_sample")
check("the AINP profile is still on the v1 workflow", not G.is_v2(v1))
check("check_person is lenient only for v1", G.check_person("Reviewer", None, False) is None)

shutil.rmtree(TMP, ignore_errors=True)
print()
import json  # noqa: E402
Path(os.environ.get("ACAD_RESULTS", "acad_results.json")).write_text(json.dumps(RESULTS, indent=1), encoding="utf-8") if os.environ.get("ACAD_RESULTS") else None
if FAILS:
    print(f"{len(FAILS)} FAILED:\n  " + "\n  ".join(FAILS))
    sys.exit(1)
print("all passed")
