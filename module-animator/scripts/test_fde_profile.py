#!/usr/bin/env python3
"""test_fde_profile.py: offline regression tests for the FDE customization.

    python test_fde_profile.py        (run from anywhere; it works from the repository root)

Covers: strict profile loading, the reading order, the logo-free background, the fde_internal rule pack, intake on the real
master sheet (Week 1, pre-work, all units, nothing lost), the research prompt generator, the QC tracker, the plan
checker, the worker pack, the gates, and that the AINP profile is untouched. Calls no model, no voice and no network.
Does not prove that a person would approve any content.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
SKILL = HERE.parent
REPO = SKILL.parent
sys.path.insert(0, str(HERE))
import profile as P  # noqa: E402
from profile import ProfileError, load  # noqa: E402
import narrationrules as N  # noqa: E402
import check_animate as C  # noqa: E402
import build_scenes as B  # noqa: E402

FAILS = []


def check(name, cond):
    print(("ok   " if cond else "FAIL ") + name)
    if not cond:
        FAILS.append(name)


def run(*args, cwd=REPO):
    return subprocess.run([sys.executable, "-I", *map(str, args)], capture_output=True, text=True, cwd=cwd)


def md5(p):
    return hashlib.md5(Path(p).read_bytes()).hexdigest()


# ---- profile -------------------------------------------------------------------------------------------------------
fde = load("fde")
check("fde profile loads", fde["unit"] == "Week" and fde["program"].startswith("AI Forward Deployed"))
for k in ("writing_additions", "program_context", "qc_guidelines", "qc_tracker", "qc_parameters", "research_prompt"):
    check(f"fde file '{k}' resolves and exists", k in fde["files"] and Path(fde["files"][k]).is_file())
ctx = json.loads(run(HERE / "profile.py", "fde", "--context").stdout)
roles = [c["role"] for c in ctx["read_in_order"]]
check("--context lists the shared guide first", roles[0] == "shared writing guide")
check("--context lists writing additions, QC guidelines and program context",
      {"program writing additions", "program QC guidelines", "program context"} <= set(roles))
check("fde limits: no 3 to 8 floor, advisory 10, stop 12",
      fde["limits"]["segment_minutes"] == [0, 12] and fde["limits"]["segment_minutes_advise"] == 10)
check("gates enforced and plans individual for fde", fde["gates"]["enforce_export"] and fde["plans"]["individual"])
ainp = load("ainp_sample")
check("ainp keeps defaults: no enforced gates, consolidated plan, bg.png",
      not ainp["gates"]["enforce_export"] and not ainp["plans"]["individual"] and ainp["background"] == "bg.png")

# strict loading: a profile that requires a file that is missing refuses to load
tmp = Path(tempfile.mkdtemp())
try:
    shutil.copytree(SKILL / "profiles" / "fde", tmp / "fde")
    (tmp / "fde" / "qc-guidelines.md").unlink()
    real = P.PROFILES
    P.PROFILES = tmp
    try:
        load("fde")
        check("missing required profile file refused", False)
    except ProfileError as e:
        check("missing required profile file refused", "qc_guidelines" in str(e))
    finally:
        P.PROFILES = real
finally:
    shutil.rmtree(tmp)

# ---- branding ------------------------------------------------------------------------------------------------------
from PIL import Image, ImageChops  # noqa: E402
a = Image.open(SKILL / "assets/backgrounds/bg.png").convert("RGB")
b = Image.open(SKILL / "assets/backgrounds/bg-fde.png").convert("RGB")
diff = ImageChops.difference(a, b).getbbox()
check("bg-fde.png differs from bg.png only inside the logo region",
      a.size == b.size and diff is not None and diff[0] >= 1600 and diff[1] <= 130 and diff[2] <= 1900 and diff[3] <= 130)
check("bg-fde.png keeps the copyright footer", ImageChops.difference(a.crop((0, 1000, 1920, 1080)), b.crop((0, 1000, 1920, 1080))).getbbox() is None)
check("bg.png is unchanged", md5(SKILL / "assets/backgrounds/bg.png") == "3eac647ca84d77decc8cc726dc5b4526")
sc = {"layout": "bullets", "title": "T", "items": ["one", "two"], "narration": "We look at this. " * 40}
spec_f = B.validate({"profile": "fde", "module": "M", "segment": 1, "title": "t", "voice_notes": ["Plain pace.", "Dates in full."], "slides": [dict(sc)]})
spec_a = B.validate({"profile": "ainp_sample", "module": "M", "segment": 1, "title": "t", "voice_notes": ["Plain pace.", "Dates in full."], "slides": [dict(sc)]})
check("fde script.json uses the logo-free background", B.to_script(spec_f)["scenes"][0]["bg"] == "bg-fde.png")
check("ainp script.json still uses bg.png", B.to_script(spec_a)["scenes"][0]["bg"] == "bg.png")

# ---- fde_internal rule pack ----------------------------------------------------------------------------------------
bad = ["As we covered in the orientation webinar, we move on.", "This video is intentionally shorter than the others.",
       "The master sheet puts this in a later week.", "We will not spend time on it here; it is covered in a later week.",
       "Nishchay asked us to add this."]
good = "We start with a claims manager who cannot say why claims take so long, and we ask what we would need to find out first."
check("fde_internal flags planning commentary", all(N.scan_packs(t, ["fde_internal"]) for t in bad))
check("fde_internal passes clean narration", not N.scan_packs(good, ["fde_internal"]))

# ---- outro frame check ---------------------------------------------------------------------------------------------
outro = {"profile": "fde", "module": "M", "segment": 1, "title": "t: outro", "voice_notes": ["Plain pace.", "Dates in full."],
         "slides": [{"layout": "numbered_list", "scene_id": "outro", "title": "Key principles", "subheader": "s",
                     "items": [{"head": "a", "body": "b"}], "narration": "We keep this short and plain. " * 6}]}
try:
    o = B.validate(outro)
    e = []
    C.frame_checks(o, e)
    check("a one-slide outro is exempt from the segment frame", e == [])
except Exception as ex:  # noqa: BLE001
    check(f"a one-slide outro is exempt from the segment frame ({ex})", False)

# ---- intake on the real sheet --------------------------------------------------------------------------------------
sheet = REPO / "FDE/program-documents/FDE_Program_Structure.xlsx"
check("master sheet copy present", sheet.is_file())
work = Path(tempfile.mkdtemp())
try:
    f1 = work / "w1.md"
    r = run(HERE / "intake.py", "sheet", "--profile", "fde", "--unit", "1", "--out", f1, "--root", REPO)
    check("intake writes Week 1", r.returncode == 0 and f1.is_file())
    r = run(HERE / "intake.py", "check", "--profile", "fde", f1)
    info = json.loads(r.stdout)
    check("Week 1 keeps 4 learning outcomes, 2 topics, 13 subtopics",
          len(info["learning_outcomes"]) == 4 and len(info["topics"]) == 2 and info["subtopic_count"] == 13)
    check("Week 1 course filled down from the first week of the course", info["course_name"].startswith("Goal-oriented Prompting"))
    check("Week 1 tools keep both groups", list(info["tools_groups"]) == ["Microsoft Azure", "Development"])
    check("Week 1 hands-on deferred, two items", len(info["deferred"]["Hands-on exercises"]) == 2)
    check("Week 1 warns that outcome 4 rests on deferred sections",
          any("learning outcome 4" in w for w in info["warnings"]))
    text = f1.read_text(encoding="utf-8")
    check("Week 1 keeps the sheet's subtopic bullets", "- token cost of a task" in text and "- plain prompt vs GCS prompt" in text)
    check("Week 1 keeps the MLS case text whole", "too slow" in text and "Discovery Brief" in text)
    f0 = work / "pre.md"
    r = run(HERE / "intake.py", "sheet", "--profile", "fde", "--unit", "prework", "--out", f0, "--root", REPO)
    check("pre-work row (no week number) is reachable by alias", r.returncode == 0 and "FDE's AI Landscape" in f0.read_text(encoding="utf-8"))
    rep = work / "report.md"
    r = run(HERE / "intake.py", "validate-sheet", "--profile", "fde", "--root", REPO, "--out", rep)
    check("validate-sheet loses no line across 14 units", "Units losing content or failing the check: **0**" in rep.read_text(encoding="utf-8"))
    master_before = md5(sheet)
    check("the sheet copy is byte-identical to the supplied file", master_before == "a0a574bdd3db8553cbd3d0d2a6d06b56")

    # ---- research prompt -------------------------------------------------------------------------------------------
    QF = REPO / "FDE/week1/research/research-questions.md"
    r = run(HERE / "research_prompt.py", "--profile", "fde", "--inputs", f1)
    check("research prompt refuses without a date", r.returncode != 0 and "--date" in (r.stderr + r.stdout))
    r = run(HERE / "research_prompt.py", "--profile", "fde", "--inputs", f1, "--date", "2026-12-21", "--root", REPO)
    check("research prompt refuses a unit with no research questions file", r.returncode != 0 and "research-questions" in (r.stderr + r.stdout))
    out = work / "deep.md"
    r = run(HERE / "research_prompt.py", "--profile", "fde", "--inputs", f1, "--date", "2026-12-21", "--out", out, "--root", REPO, "--questions", QF)
    pt = out.read_text(encoding="utf-8") if out.is_file() else ""
    check("research prompt fills with a date", r.returncode == 0 and "Research date: 21 December 2026" in pt)
    check("research prompt has no unfilled field and no AINP leftovers", "{{" not in pt and "AINP" not in pt)
    check("product window counts back six months, evidence window twelve",
          "on or after 21 June 2026" in pt and "on or after 21 December 2025" in pt)
    check("research prompt keeps GOAL, CONTEXT, SUCCESS CRITERIA", all(h in pt for h in ("GOAL", "CONTEXT", "SUCCESS CRITERIA")))
    check("research prompt carries the unit's outcomes, topics and ecosystem",
          "gold set" in pt and "token cost of a task" in pt and "Microsoft Foundry" in pt)
    check("research prompt carries the pre-work coverage summary and the constraints",
          "Do not re-teach the Five Whys" in pt and "No salary, job-posting" in pt)
    check("research prompt names the ten output sections", "10. Evidence gaps" in pt)
    check("research prompt carries the four areas, the case and the exclusions",
          all(k in pt for k in ("Area A", "Area B", "Area C", "Area D", "too slow", "EXCLUDE")))
    check("research prompt does not state the insurer's figures", "per cent" not in pt.lower().split("connecting case")[1].split("research questions")[0])
    check("research prompt asks for original sources of statistics and current-version confirmation of undated docs",
          "original source" in pt and "confirmed current" in pt)
    r = run(HERE / "research_prompt.py", "--profile", "fde", "--inputs", f1, "--allow-system-date", "--out", work / "d2.md", "--root", REPO, "--questions", QF)
    check("system date is allowed only as a marked draft", "DRAFT" in (work / "d2.md").read_text(encoding="utf-8"))

    # ---- QC tracker ------------------------------------------------------------------------------------------------
    tr = work / "qc.xlsx"
    r = run(HERE / "qc_tracker.py", "build", "--profile", "fde", "--videos", "Video A|Video B", "--out", tr)
    check("tracker builds one row per parameter per video", r.returncode == 0 and "144 rows" in r.stdout)
    from openpyxl import load_workbook
    ws = load_workbook(tr)["QC tracker"]
    check("tracker columns are exactly the eight required",
          [c.value for c in ws[1]] == ["S.No.", "Category", "QC Parameter", "Video", "Status", "QC Observation", "Action Items", "AO Comments"])
    rows = list(ws.iter_rows(min_row=2, values_only=True))
    check("every row starts Not tested with AO Comments blank", all(x[4] == "Not tested" and not x[7] for x in rows))
    check("no row is marked Pass", not any(x[4] == "Pass" for x in rows))
    check("seven categories", len({x[1] for x in rows}) == 7)
    ws["E2"] = "Pass"
    ws.parent.save(tr)
    r = run(HERE / "qc_tracker.py", "check", tr)
    check("tracker check rejects Pass with no observation", r.returncode == 1)
    tmpl = load_workbook(SKILL / "profiles/fde/qc-tracker-template.xlsx")["QC tracker"]
    check("shipped template is Not tested throughout", all(x[4] == "Not tested" for x in tmpl.iter_rows(min_row=2, values_only=True)))

    # ---- plan check, worker pack, gates (a temp unit) ----------------------------------------------------------------
    unit = work / "FDE" / "week1"
    plan = unit / "animated-video" / "plan"
    (plan / "individual-plans").mkdir(parents=True)
    shutil.copy(f1, unit / "module-inputs.md")
    (unit / "research").mkdir()
    filler = "\n\n".join(f"Paragraph {i} of a research brief used only as a test fixture, long enough to count as a real file." for i in range(30))
    for who in ("chatgpt", "gemini"):
        (unit / "research" / f"research-brief-{who}.md").write_text("# Brief\n\n" + filler + "\n", encoding="utf-8")
    (unit / "research" / "research-brief-claude.md").write_text(
        "# Brief\n\nContext windows hold what the model can read at once, and cost grows with length.\n\n"
        "Reasoning models spend extra tokens thinking before they answer.\n\n" + filler + "\n", encoding="utf-8")
    for n in ("reconciliation", "coverage-matrix", "segment-plan", "source-register", "open-decisions"):
        (plan / f"{n}.md").write_text(f"# {n}\n\nplaceholder text for the test\n", encoding="utf-8")
    (plan / "reconciliation.md").write_text("# Reconciliation\n\nReads research-brief-chatgpt.md, research-brief-gemini.md and research-brief-claude.md.\n", encoding="utf-8")
    (plan / "coverage-matrix.md").write_text(
        "| LO | scenes |\n|---|---|\n| 1 | s |\n| 2 | s |\n| 3 | s |\n| 4 | decision needed |\n\n"
        "How LLMs behave in real work\nClient discovery\n", encoding="utf-8")
    (plan / "segment-plan.md").write_text("# Index\n\n- individual-plans/segment1-plan.md\n", encoding="utf-8")
    (plan / "source-register.md").write_text("# Sources\n\n| Id | Source |\n|---|---|\n| S1 | A named source |\n", encoding="utf-8")
    good_plan = """# Segment 1 plan: How models behave

## 1. Learner-facing title

How Models Behave

## 2. Learning objectives

Outcome 1: explain how models behave.

## 3. Conceptual scope

Topic 1, How LLMs behave in real work. Out of scope: none. Deferred work: Foundry models are not touched. Platform: none.

## 4. Opening business scenario

A claims manager waits on a slow answer. Illustrative.

## 5. Storyline

A manager asks a model about a long document, and we see where it loses detail.

## 6. Scene-by-scene plan

| Scene | Beat | Content signal | Layout | On screen | Narration draws from | Provenance |
|---|---|---|---|---|---|---|
| 1 | experience | | `cover` | a title | research-brief-claude.md: "Context windows hold what the model" | S1 |
| 2 | agenda | | `agenda` | items | this plan | none |
| 3 | teaching | | `bullets` | terms | research-brief-claude.md: "Reasoning models spend extra tokens" | S1 |
| 4 | summary | | `summary` | recap | scenes 3 | none |

## 7. Narration progression

Each scene adds one idea.

## 8. Proposed visuals

A window filling with text.

## 9. Animation reveal sequence

Two phases per scene.

## 10. Worked examples

A forty page document, illustrative.

## 11. Source references

| Id | Source | URL | Published | Updated | Used for | Kind |
|---|---|---|---|---|---|---|
| S1 | A named source | https://example.com | 2026-10-01 | 2026-10-01 | scene 1 | documented |

MONITOR flags: none.

## 12. Estimated duration

Estimated runtime: 6.5 minutes at 150 words per minute.

## 13. Key principles

Models read a window, not a mind.

## 14. Connection to subsequent learning

The next topic uses the same window idea.
"""
    pf = plan / "individual-plans" / "segment1-plan.md"
    pf.write_text(good_plan, encoding="utf-8")
    pc = lambda: run(HERE / "plan_check.py", "--profile", "fde", "--unit", unit)
    r = pc()
    check("a complete individual plan passes the plan check", r.returncode == 0)
    pf.write_text(good_plan.replace("## 13. Key principles", "## 13. Principles"), encoding="utf-8")
    check("a renamed heading fails", pc().returncode == 1)
    pf.write_text(good_plan.replace("A manager asks", "A manager asks about Foundry models and"), encoding="utf-8")
    r = pc()
    check("a deferred item in the storyline fails", r.returncode == 1 and "deferred item" in r.stdout)
    pf.write_text(good_plan.replace("6.5 minutes", "13.5 minutes"), encoding="utf-8")
    check("a runtime above the stop fails", pc().returncode == 1)
    pf.write_text(good_plan.replace("6.5 minutes", "10.5 minutes"), encoding="utf-8")
    r = pc()
    check("a runtime above the advisory only warns", r.returncode == 0 and "advised" in r.stdout)
    pf.write_text(good_plan.replace("| S1 | A named", "| S9 | A named").replace("research-brief-claude.md: \"Reasoning models spend extra tokens\" | S1", "x | S2"), encoding="utf-8")
    check("a source id not in the register fails", pc().returncode == 1)
    pf.write_text(good_plan + "\nTBD\n", encoding="utf-8")
    check("TBD left in a plan fails", pc().returncode == 1)
    pf.write_text(good_plan, encoding="utf-8")
    r = run(HERE / "worker_context.py", "--profile", "fde", "--unit", unit, "--segment", "1", "--write")
    check("FDE worker pack refuses a unit with no active-input manifest and writes nothing (no fallback to the legacy parser)",
          r.returncode != 0 and "manifest" in (r.stderr + r.stdout).lower() and not (plan / "worker-packs" / "segment1-pack.md").exists())
    # The legacy `Topic N` plus quoted-passage parser still serves profiles with no manifest; test_fde_reset.py covers the strict path.

    # research briefs
    bq = lambda: run(HERE / "gate.py", "briefs", "--profile", "fde", "--unit", unit)
    check("three briefs present: briefs check passes", bq().returncode == 0)
    gem = unit / "research" / "research-brief-gemini.md"
    keep = gem.read_text(encoding="utf-8")
    gem.unlink()
    check("a missing brief is refused", bq().returncode == 1 and "research-brief-gemini.md" in bq().stdout)
    check("plan check refuses a missing brief", pc().returncode == 1)
    exc = unit / "research" / "brief-exception.md"
    exc.write_text("Missing: research-brief-gemini.md\nReason: tool unavailable this week\n", encoding="utf-8")
    check("an exception without an approver is refused", bq().returncode == 1)
    exc.write_text("Approved by: Program Owner\nMissing: research-brief-gemini.md\nReason: tool unavailable this week\n", encoding="utf-8")
    check("a signed exception covers the missing brief", bq().returncode == 0 and "exception" in bq().stdout.lower())
    exc.unlink()
    gem.write_text("# stub\n", encoding="utf-8")
    check("a stub brief counts as missing", bq().returncode == 1)
    gem.write_text(keep, encoding="utf-8")
    (plan / "reconciliation.md").write_text("# Reconciliation\n\nReads research-brief-chatgpt.md and research-brief-claude.md only.\n", encoding="utf-8")
    r = pc()
    check("reconciliation must name every required brief", r.returncode == 1 and "never names research-brief-gemini.md" in r.stdout)
    (plan / "reconciliation.md").write_text("# Reconciliation\n\nReads research-brief-chatgpt.md, research-brief-gemini.md and research-brief-claude.md.\n", encoding="utf-8")
    check("plan check passes again", pc().returncode == 0)

    # gates: the original v1 sequence, kept as a regression. The FDE profile is now on the fde-v2 workflow, so this section runs
    # gate.py in-process against a v1 copy of the profile, in a folder that is not an FDE path. test_fde_reset.py covers fde-v2.
    import contextlib, copy, io, types
    sys.path.insert(0, str(HERE))
    import gate as G
    legacy = copy.deepcopy(load("fde"))
    legacy["gates"]["workflow"], legacy["active_inputs"] = "v1", None
    real_load = G.load
    G.load = lambda n: legacy if n == "fde" else real_load(n)
    lunit = work / "legacy" / "wk"
    shutil.copytree(unit, lunit)

    def g(*a):
        out, err, code, old = io.StringIO(), io.StringIO(), 0, sys.argv
        sys.argv = ["gate.py", *map(str, a), "--profile", "fde", "--unit", str(lunit)]
        try:
            with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                G.main()
        except SystemExit as e:
            code = e.code if isinstance(e.code, int) else (1 if e.code else 0)
            if isinstance(e.code, str):
                err.write(e.code)
        finally:
            sys.argv = old
        return types.SimpleNamespace(returncode=code, stdout=out.getvalue(), stderr=err.getvalue())

    check("gate 1 is blocked before it is recorded", g("require", "--gate", "1").returncode == 1)
    check("gate 2 cannot be approved before gate 1", g("record", "--gate", "2", "--decision", "approved", "--by", "T").returncode != 0)
    check("a decision needs a named person", g("record", "--gate", "1", "--decision", "approved").returncode != 0)
    check("pilot is refused before gate 1", g("pilot", "--segment", "1").returncode != 0)
    gem_l = lunit / "research" / "research-brief-gemini.md"
    gem_l.unlink()
    check("gate 1 is refused with a brief missing", g("record", "--gate", "1", "--decision", "approved", "--by", "R").returncode != 0)
    gem_l.write_text(keep, encoding="utf-8")
    seg = lunit / "animated-video" / "segment1"
    seg2 = lunit / "animated-video" / "segment2"
    for d, n in ((seg, 1), (seg2, 2)):
        d.mkdir()
        (d / f"segment{n}.yaml").write_text(f"profile: fde\nmodule: M\nsegment: {n}\n", encoding="utf-8")
    def blocked(folder, gate):
        try:
            G.enforce(folder, gate)
            return False
        except SystemExit:
            return True
    check("build is blocked without gate 1", blocked(seg, 1))
    check("export is blocked without gate 2", blocked(seg, 2))
    check("--ignore-gates lets a dry run through", not (lambda: (G.enforce(seg, 2, ignore=True), False)[1])())
    check("gate 1 approval is recorded with briefs and a passing plan", g("record", "--gate", "1", "--decision", "approved", "--by", "Reviewer").returncode == 0)
    check("build is still blocked until a pilot is chosen", blocked(seg, 1))
    check("pilot recorded after gate 1", g("pilot", "--segment", "1", "--by", "Reviewer").returncode == 0)
    check("the pilot may be built", not blocked(seg, 1))
    check("another video may not be built before the pilot is approved", blocked(seg2, 1))
    check("pilot approval is refused before the pilot page exists", g("pilot-approve", "--by", "Reviewer").returncode != 0)
    (seg / "Segment1_video.html").write_text("<html></html>", encoding="utf-8")
    check("gate 2 cannot be approved before the pilot is approved", g("record", "--gate", "2", "--decision", "approved", "--by", "R").returncode != 0)
    check("pilot approval needs a named person", g("pilot-approve").returncode != 0)
    check("pilot approved by a person", g("pilot-approve", "--by", "Reviewer").returncode == 0)
    check("the other videos may now be built", not blocked(seg2, 1))
    check("export is still blocked after gate 1 only", blocked(seg, 2))
    tr = lunit / "animated-video" / "qc-tracker.xlsx"
    check("gate 2 is refused with no QC tracker", g("record", "--gate", "2", "--decision", "approved", "--by", "R").returncode != 0)
    run(HERE / "qc_tracker.py", "build", "--profile", "fde", "--videos", "Video A", "--out", tr)
    r = g("record", "--gate", "2", "--decision", "approved", "--by", "R")
    check("gate 2 is refused while every tracker row is Not tested", r.returncode != 0 and "QC tracker" in (r.stderr + r.stdout))
    from openpyxl import load_workbook as LW
    def fill(include_post):
        wb = LW(tr); w = wb["QC tracker"]
        for row in w.iter_rows(min_row=2):
            post = "(after export)" in (row[2].value or "")
            if post and not include_post:
                continue
            row[4].value, row[5].value = "Pass", "Reviewed by a person in the test"
        wb.save(tr)
    fill(False)
    check("gate 2 is approved when everything judged before export is Pass", g("record", "--gate", "2", "--decision", "approved", "--by", "R").returncode == 0)
    check("export is allowed after gate 2", not blocked(seg, 2))
    check("release is refused before MP4 and SRT exist", g("release", "--by", "R").returncode != 0)
    for n in (1, 2):
        for ext in ("mp4", "srt"):
            ((lunit / "animated-video" / f"segment{n}") / f"Segment{n}_video.{ext}").write_text("x", encoding="utf-8")
    r = g("release", "--by", "R")
    check("release is refused while the after-export rows are Not tested", r.returncode != 0 and "after export" in (r.stderr + r.stdout))
    fill(True)
    check("release is recorded when every row is Pass and the files exist", g("release", "--by", "R").returncode == 0)
    g("record", "--gate", "2", "--decision", "revise", "--by", "R", "--note", "fix the visual")
    check("a later 'revise' takes the export approval away", blocked(seg, 2))
    (seg / "segment1.yaml").write_text("profile: ainp_sample\nmodule: M\nsegment: 1\n", encoding="utf-8")
    check("AINP is not gated", not blocked(seg, 2) and not blocked(seg, 1))
    G.load = real_load
finally:
    shutil.rmtree(work, ignore_errors=True)

print()
print("all passed" if not FAILS else f"{len(FAILS)} FAILED: {FAILS}")
sys.exit(1 if FAILS else 0)
