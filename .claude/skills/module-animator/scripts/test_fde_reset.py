#!/usr/bin/env python3
"""test_fde_reset.py: offline regression tests for the FDE Week 1 pipeline reset (synthetic fixtures only).

    python test_fde_reset.py

Everything runs in a throw-away repository under the system temp directory. Nothing here reads or writes the real
unit's gate log, tracker, manifest or narration; the only real file used is the program's Markdown extract
(module-inputs.md), copied into the fixture to get realistic topics and outcomes. No model, voice or network.
A passing run proves the protective checks behave; it approves nothing and says nothing about any real content.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]      # repository root: .claude/skills/module-animator/scripts -> root
sys.path.insert(0, str(HERE))
import yaml  # noqa: E402
import fde_inputs as FI  # noqa: E402
import evidence as EV  # noqa: E402
import gate as G  # noqa: E402
import captions as CAP  # noqa: E402
import fde_narration as FN  # noqa: E402
import qc_tracker as QT  # noqa: E402
import build_scenes as B  # noqa: E402
from profile import load  # noqa: E402

FAILS = []


def check(name, cond):
    print(("ok   " if cond else "FAIL ") + name)
    if not cond:
        FAILS.append(name)


def exits(fn, *a, **k):
    """The SystemExit message of fn, or None when it returned."""
    try:
        fn(*a, **k)
    except SystemExit as e:
        return str(e.code) if e.code not in (None, 0) else ""
    return None


def blocked(fn, *a):
    try:
        fn(*a)
    except FI.InputBlocked as e:
        return e.code
    return None


FDEP = load("fde")
TMP = Path(tempfile.mkdtemp(prefix="fde-reset-"))
os.environ["FDE_SYNTHETIC_FIXTURE"] = "1"
CWD0 = Path.cwd()
UNIT = "FDE/week1"


def w(root, rel, text):
    p = root / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding="utf-8", newline="\n")
    return p


REG = ("| Id | Title | Publisher | URL | Published | Updated | Accessed | Used for | Class | Inside window | Note |\n"
       "|---|---|---|---|---|---|---|---|---|---|---|\n"
       "| S1 | Synthetic source one | Test Publisher | https://example.invalid/1 | 2026-01-01 | 2026-02-01 | 2026-12-01 | fixture | A | yes | none |\n")
BRIEF = ("# Synthetic brief\n\nFirst paragraph says that synthetic kettles boil water in a repeatable way for the fixture.\n\n"
         "Second paragraph repeats the phrase kettles boil water in a repeatable way, so that phrase is ambiguous.\n\n"
         "Third paragraph holds a unique sentence about copper handles staying cool during every synthetic test run.\n")
BRIEF_REL = f"{UNIT}/research/research-brief-claude.md"
P1 = f"{UNIT}/animated-video/plan/individual-plans/segment1-plan.md"


def plan(refs):
    return "# Synthetic plan\n\nText.\n\n```refs\n" + yaml.safe_dump(refs, sort_keys=False) + "```\n"


GOOD_REFS = {"schema": "fde-refs-1", "topics": [{"n": 1, "title": "How LLMs behave in real work", "subtopics": ["non-determinism"]}],
             "outcomes": [1], "open_decisions": [],
             "claims": [{"id": "C1", "kind": "factual", "source": "S1", "doc": BRIEF_REL, "anchor": "copper handles staying cool", "text": "A synthetic brief says copper handles stay cool in a synthetic test kitchen."}]}


def build_fixture(name):
    root = TMP / name
    root.mkdir()
    (root / ".repo-root").write_text("fixture\n")
    w(root, f"{UNIT}/module-inputs.md", (REPO / UNIT / "module-inputs.md").read_text(encoding="utf-8"))
    w(root, BRIEF_REL, BRIEF)
    w(root, f"{UNIT}/animated-video/plan/source-register.md", REG)
    w(root, P1, plan(GOOD_REFS))
    w(root, f"{UNIT}/animated-video/plan/individual-plans/segment2-plan.md", plan(GOOD_REFS))
    w(root, f"{UNIT}/animated-video/plan/individual-plans/segment9-plan.md", "# Old plan\n\nTopic 1: whatever (S1)\n")
    for n in (1, 2):
        w(root, f"{UNIT}/narration-revision-02/n{n}.md", f"synthetic narration for video {n}\n")
        w(root, f"{UNIT}/storyboard/sb{n}.md", f"synthetic blank storyboard {n}\n")
        w(root, f"{UNIT}/animated-video/segment{n}/segment{n}.yaml", f"profile: fde\nsegment: {n}\n")
        w(root, f"{UNIT}/animated-video/segment{n}/Segment{n}_video.html", f"<html>synthetic page {n}</html>\n")
        (root / UNIT / f"animated-video/segment{n}/intro_outro/outro_slide").mkdir(parents=True)
    ent, prod = [], []

    def add(path, role, status, stages, video=None, pin=True):
        e = {"path": path, "role": role, "status": status, "allowed_stages": stages}
        if pin:
            e["sha256"] = FI.file_digest(root / path)
        if video:
            e["video"] = video
        ent.append(e)
    live = ["planning", "prompt", "worker", "audit"]
    add(f"{UNIT}/module-inputs.md", "scope", "active", live)
    add(BRIEF_REL, "evidence", "active", live)
    add(f"{UNIT}/animated-video/plan/source-register.md", "evidence", "active", live)
    add(P1, "editorial", "active", live)
    add(f"{UNIT}/animated-video/plan/individual-plans/segment2-plan.md", "editorial", "active", live)
    add(f"{UNIT}/animated-video/plan/individual-plans/segment9-plan.md", "historical", "historical", ["audit"], pin=False)
    for n in (1, 2):
        add(f"{UNIT}/narration-revision-02/n{n}.md", "approved_narration", "approved", ["planning", "audit", "build"], video=n)
        add(f"{UNIT}/storyboard/sb{n}.md", "visual_plan", "approved", ["planning", "audit", "build"], video=n)
        prod += [f"{UNIT}/narration-revision-02/n{n}.md", f"{UNIT}/storyboard/sb{n}.md"]
    man = {"manifest_version": 1, "unit": UNIT, "profile": "fde", "selected_narration_revision": f"{UNIT}/narration-revision-02",
           "production_inputs": prod, "expected_videos": ["1", "2"],
           "excluded_trees": [{"path": f"{UNIT}/animated-video/oldsegment", "reason": "synthetic"}], "entries": ent}
    w(root, f"{UNIT}/active-inputs.yaml", yaml.safe_dump(man, sort_keys=False))
    return root


def rewrite_manifest(root, fn):
    p = root / UNIT / "active-inputs.yaml"
    d = yaml.safe_load(p.read_text(encoding="utf-8"))
    fn(d)
    p.write_text(yaml.safe_dump(d, sort_keys=False), encoding="utf-8", newline="\n")


def log_of(root):
    return G.logpath(FDEP, root / UNIT)


def record(root, gate, files, decision="approved", by="Dana Reviewer"):
    digest = FI.stable_digest(root, files)
    G.append(log_of(root), gate, decision, by, f"digest={digest} files={','.join(files)} instruction=\"synthetic instruction for test\"")


# ---- 1. inputs ---------------------------------------------------------------------------------------------------------
print("\n-- active inputs")
R = build_fixture("inputs")
os.chdir(R)
m = FI.load_manifest(UNIT, R)
HIST = f"{UNIT}/animated-video/plan/individual-plans/segment9-plan.md"
N1 = f"{UNIT}/narration-revision-02/n1.md"
check("manifest has no structural problems", not m.structural_problems())
check("an active scope file is allowed at planning", blocked(m.check_input, f"{UNIT}/module-inputs.md", "planning") is None)
check("a historical plan is refused at the worker stage", blocked(m.check_input, HIST, "worker") == "NOT_ACTIVE")
check("a historical plan is readable at audit only", blocked(m.check_input, HIST, "audit") is None)
check("an unlisted file is refused", blocked(m.check_input, f"{UNIT}/research/other.md", "planning") == "NOT_LISTED")
check("a path climbing out of the root is refused", blocked(m.check_input, "../outside.md", "planning") == "ESCAPES_ROOT")
check("an absolute path is refused", blocked(m.check_input, str(TMP / "x.md"), "planning") == "ESCAPES_ROOT")
check("an archive folder is refused", blocked(m.check_input, "FDE/_archive/week1/x/plan/p.md", "planning") == "ARCHIVED")
check("the frozen predecessor is refused", blocked(m.check_input, "_archive-scene-animator/x.md", "planning") == "ARCHIVED")
check("a zip package is refused", blocked(m.check_input, f"{UNIT}/draft-1-review.zip", "planning") == "ARCHIVED")
check("a generated page is refused", blocked(m.check_input, f"{UNIT}/animated-video/segment1/Segment1_video.html", "planning") == "ARCHIVED")
check("a worker pack is refused", blocked(m.check_input, f"{UNIT}/animated-video/plan/worker-packs/segment1-pack.md", "worker") == "ARCHIVED")
check("a reset document is refused", blocked(m.check_input, f"{UNIT}/FDE-Week1-Claude-Code-Reset.md", "planning") == "ARCHIVED")
check("an excluded tree is refused", blocked(m.check_input, f"{UNIT}/animated-video/oldsegment/segment1.yaml", "planning") == "EXCLUDED_TREE")
check("a narration file cannot be read at the worker stage", blocked(m.check_input, N1, "worker") == "STAGE_NOT_ALLOWED")
check("an approved, pinned, listed production input passes the build stage", blocked(m.check_input, N1, "build") is None)
ok, probs = m.production_ready()
check("a complete production set is ready", ok and not probs)
(R / N1).write_text("edited after the pin\n", encoding="utf-8")
check("an edit after the pin makes the input stale", blocked(m.check_input, N1, "build") == "STALE_DIGEST")
check("a stale input makes the production set not ready", not m.production_ready()[0])
(R / N1).write_text("synthetic narration for video 1\n", encoding="utf-8", newline="\n")
rewrite_manifest(R, lambda d: d.update(production_inputs=[]))
m2 = FI.load_manifest(UNIT, R)
check("an empty production set blocks real builds", not m2.production_ready()[0] and "empty" in m2.production_ready()[1][0])
rewrite_manifest(R, lambda d: d["entries"].append({"path": N1, "role": "editorial", "status": "active", "allowed_stages": ["planning"]}))
check("a conflicting duplicate entry is reported", any("conflicting" in p for p in FI.load_manifest(UNIT, R).problems))
check("a revision is never chosen by recency", blocked(FI.load_manifest(UNIT, R).require_revision, f"{UNIT}/narration-revision-03") == "REVISION_NOT_SELECTED")
check("a unit with no manifest has no permitted inputs", blocked(FI.load_manifest, "FDE/week9") == "NO_MANIFEST")
R2 = build_fixture("links")
os.chdir(R2)
try:
    (R2 / "elsewhere").mkdir()
    (R2 / "elsewhere" / "p.md").write_text("old\n")
    os.symlink(R2 / "elsewhere", R2 / UNIT / "linked", target_is_directory=True)
    check("a symlinked folder is refused", blocked(FI.load_manifest(UNIT, R2).check_input, f"{UNIT}/linked/p.md", "planning") == "LINKED_PATH")
except (OSError, NotImplementedError):
    print("skip a symlinked folder is refused (this account may not create symlinks)")

# ---- 2. evidence -------------------------------------------------------------------------------------------------------
print("\n-- evidence and the writer pack")
R = build_fixture("evidence")
os.chdir(R)
r = EV.resolve_plan(UNIT, P1, "worker", R)
check("a valid plan resolves with nothing blocked", not r["blocked"] and r["info"]["factual_located"] == 1)
check("the located passage is unique and cited", any(c.get("locator") for c in r["claims"]))
check("topic, outcome and claim counts are reported", r["info"]["factual_total"] == 1 and len(r["outcomes"]) == 1)


def setplan(text):
    w(R, P1, text)
    rewrite_manifest(R, lambda d: [e.update(sha256=FI.file_digest(R / e["path"])) for e in d["entries"] if e["path"] == P1])


def with_claim(**kw):
    c = dict(GOOD_REFS["claims"][0])
    c.update(kw)
    ref = dict(GOOD_REFS, claims=[c])
    setplan(plan(ref))
    rr = EV.resolve_plan(UNIT, P1, "worker", R)
    return {b["code"] for b in rr["blocked"]}


check("an ambiguous passage fails", "PASSAGE_AMBIGUOUS" in with_claim(anchor="kettles boil water in a repeatable way"))
check("a missing passage fails", "PASSAGE_NOT_FOUND" in with_claim(anchor="a phrase that is nowhere in the brief"))
check("an unregistered source fails", "SOURCE_UNREGISTERED" in with_claim(source="S99"))
check("a too-short anchor fails", "ANCHOR_TOO_SHORT" in with_claim(anchor="copper"))
check("a document outside the manifest fails", "DOCUMENT_NOT_ALLOWED" in with_claim(doc=f"{UNIT}/research/unlisted.md"))
check("a non-evidence document fails", "DOCUMENT_NOT_EVIDENCE" in with_claim(doc=f"{UNIT}/module-inputs.md"))
check("an invented claim kind fails", "CLAIM_KIND" in with_claim(kind="statistic"))
setplan(plan({"schema": "fde-refs-1", "topics": [{"n": 99, "title": "x"}], "outcomes": [9], "claims": []}))
codes = {b["code"] for b in EV.resolve_plan(UNIT, P1, "worker", R)["blocked"]}
check("an unknown topic and outcome fail", {"TOPIC_UNKNOWN", "OUTCOME_UNKNOWN"} <= codes)
setplan(plan({"schema": "fde-refs-1", "topics": [{"n": 1, "title": "How LLMs behave in real work"}], "outcomes": [4], "open_decisions": ["W1-23"], "claims": []}))
r4 = EV.resolve_plan(UNIT, P1, "worker", R)
check("outcome four stays open under W1-23 and is not settled", any(o["code"] == "W1_23_OPEN" for o in r4["open"]))
setplan("# Descriptive topic lines only\n\nTopic: Prompting basics (S1)\n")
check("a descriptive Topic line is not read as a reference", {b["code"] for b in EV.resolve_plan(UNIT, P1, "worker", R)["blocked"]} == {"NO_REFS_BLOCK"})
check("a historical plan is blocked from the writer", {b["code"] for b in EV.resolve_plan(UNIT, HIST, "worker", R)["blocked"]} == {"PLAN_NOT_ALLOWED"})

# the pack writer reads the profile's writing documents; copy the pipeline into the fixture so they are inside its root
MA = R / "module-animator"
for sub in ("scripts", "profiles", "references"):
    shutil.copytree(REPO / ".claude/skills/module-animator" / sub, MA / sub, ignore=shutil.ignore_patterns("__pycache__"))
shutil.copytree(REPO / ".claude/skills/module-animator/assets/backgrounds", MA / "assets/backgrounds")
ctx = json.loads(subprocess.run([sys.executable, "-I", str(MA / "scripts/profile.py"), "fde", "--context"], capture_output=True, text=True, cwd=R).stdout)
ctx_rel = [Path(c["path"]).resolve().relative_to(R.resolve()).as_posix() for c in ctx["read_in_order"] if c.get("exists", True) and c["role"] != "research prompt template"]
rewrite_manifest(R, lambda d: d["entries"].extend({"path": c, "role": "editorial", "status": "active", "allowed_stages": ["planning", "prompt", "worker", "audit"],
                                                   "sha256": FI.file_digest(R / c)} for c in ctx_rel))
wc = MA / "scripts" / "worker_context.py"
packdir = R / UNIT / "animated-video/plan/worker-packs"
setplan(plan({"schema": "fde-refs-1", "topics": [{"n": 99, "title": "x"}], "outcomes": [1], "claims": []}))
rc = subprocess.run([sys.executable, "-I", str(wc), "--profile", "fde", "--unit", UNIT, "--segment", "1", "--write"], capture_output=True, text=True, cwd=R)
check("the pack writer exits 1 and writes nothing for an unresolved reference",
      rc.returncode == 1 and not list(packdir.glob("*")) and "BLOCKED" in rc.stdout + rc.stderr)
setplan(plan(GOOD_REFS))
rc = subprocess.run([sys.executable, "-I", str(wc), "--profile", "fde", "--unit", UNIT, "--segment", "1", "--write"], capture_output=True, text=True, cwd=R)
check("a valid synthetic plan produces a pack", rc.returncode == 0 and bool(list(packdir.glob("*"))))
if rc.returncode:
    print("      pack output:", (rc.stdout + rc.stderr)[-500:])
R0 = TMP / "nomanifest"
(R0 / UNIT).mkdir(parents=True)
(R0 / ".repo-root").write_text("x")
shutil.copy(REPO / UNIT / "module-inputs.md", R0 / UNIT / "module-inputs.md")
rc = subprocess.run([sys.executable, "-I", str(wc), "--profile", "fde", "--unit", UNIT, "--segment", "1", "--write"], capture_output=True, text=True, cwd=R0)
check("an FDE unit with no manifest gets no pack", rc.returncode != 0 and not (R0 / UNIT / "animated-video").exists())

# ---- 3. captions and the build -----------------------------------------------------------------------------------------
print("\n-- captions, cue identity and timing")
LONG = ("We ask the model one question and read the answer closely. Then we ask the same question again and compare the two answers "
        "word by word, because a repeatable result is the thing the client can rely on. That comparison is what we show on screen next.")
fr = CAP.frames_for_cue("c1", LONG)
check("a long cue is split into several frames", len(fr) >= 3)
check("every frame is at most seventy characters", all(len(f["text"]) <= 70 for f in fr))
check("the frames reproduce the cue exactly", CAP.norm_ws(" ".join(f["text"] for f in fr)) == CAP.norm_ws(LONG))
check("every frame names its parent cue", all(f["parent"] == "c1" for f in fr))
check("check_frames accepts derived frames", not CAP.check_frames([{"id": "c1", "text": LONG, "frames": fr}]))
tamper = json.loads(json.dumps(fr))
tamper[1]["text"] += " extra"
check("check_frames catches a silently altered frame", bool(CAP.check_frames([{"id": "c1", "text": LONG, "frames": tamper}])))
check("an over-long single word stays whole and is flagged", CAP.frames_for_cue("c2", "x " + "a" * 80)[-1]["overlong"])
check("estimated timing cannot pass release", bool(CAP.release_blockers(fr)))
words, t = [], 0.0
for tok in LONG.split():
    words.append({"word": tok, "start": round(t, 3)})
    t += 0.4
cues = [{"id": "c1", "text": LONG, "frames": CAP.frames_for_cue("c1", LONG)}]
CAP.apply_scene_measurement(cues, words, [0.0], t)
check("measured frames carry word-boundary timing", all(f["timing"] == "measured" for f in cues[0]["frames"]) and not CAP.release_blockers(cues[0]["frames"]))
a = CAP.frame_times(cues[0]["frames"][1], 10.0, 10.0 + t)
check("frame time is the cue start plus its fraction of the cue", abs(a[0] - (10.0 + cues[0]["frames"][1]["f0"] * t)) < 1e-9)
check("the SRT is built from the same frame times as the preview", CAP.to_srt([(a[0], a[1], "x")]).split("\n")[1].startswith(CAP.srt_time(a[0])))

spec = {"profile": "fde", "module": "Synthetic", "segment": 1, "title": "Synthetic", "voice_notes": ["a", "b"], "narration_schema": "fde-narration-1",
        "slides": [{"layout": "bullets", "title": "Synthetic scene", "scene_id": "sa", "narration": LONG,
                    "cues": [{"id": "sa-c1", "move": "ground", "text": LONG, "beat": "kettle", "anchor": "same question", "dur": 12.0}]}]}
spec = B.validate(spec)
sc = B.to_script(spec)
q = sc["scenes"][0]["cues"][0]
check("schema mode keeps the authored cue id, move and anchor", (q["id"], q["move"], q["anchor"]) == ("sa-c1", "ground", "same question"))
check("a long cue survives the build whole, with frames derived beside it", len(q["text"].split()) == len(LONG.split()) and len(q["frames"]) >= 3)
check("the build records the narration schema", sc.get("narration_schema") == "fde-narration-1")
check("a planned duration is never lowered below what the author set", q["dur"] >= 12.0)
for label, change in (("a cover layout", lambda s: s["slides"][0].update(layout="cover")),
                      ("an unknown narration mode", lambda s: s.update(narration_schema="fde-narration-9"))):
    bad = json.loads(json.dumps({k: v for k, v in spec.items() if not k.startswith("_")}))
    change(bad)
    try:
        B.validate(bad)
        check(f"{label} is refused in schema mode", False)
    except B.SpecError:
        check(f"{label} is refused in schema mode", True)

# ---- 4. narration checker ----------------------------------------------------------------------------------------------
print("\n-- narration schema checker")
S1 = ["We boil water in a steel kettle each morning. The kettle clicks off when the water is ready, and that click is the signal we trust. Everything that follows depends on this one small habit.",
      "The click comes from a thermostat that senses steam. Steam rises through a narrow tube and bends a thin strip of metal, which opens a switch. The switch cuts the power, so the water stops heating.",
      "Here is the picture we keep on the board. A kettle sits on the left with an arrow of steam moving up to the strip, and the strip points at the switch on the right. Read it from left to right.",
      "So the click is a cause and a sign together. If the strip failed, the water would keep heating until someone noticed, which raises a fair question. What would we check first when a kettle never clicks off?"]
S2 = ["We would check the strip first because it is the part that moves. A strip that never bends never opens the switch, and the power stays on. That is the simplest story that fits the symptom.",
      "Next we would look at the steam tube, since a blocked tube starves the strip of steam. A small amount of scale can do this over many months. Cleaning it is quick and needs no tools.",
      "Here we draw the two checks side by side. The left column lists the strip test and the right column lists the tube test, each with the sign that says it passed. Pass or fail is visible at a glance.",
      "With both checks done we know which part to replace and which to leave alone. That decision is cheap and calm, and any of us could make it at the kitchen counter."]
MOVES = ["ground", "deliver", "show", "follow"]
ANCH = [["steel kettle", "thermostat", "arrow of steam", "fair question"], ["strip first", "steam tube", "side by side", "cheap and calm"]]


def cue_dict(prefix, i, text, anchor):
    n = len(text.split())
    return {"id": f"{prefix}-c{i + 1}", "move": MOVES[i], "text": text, "dur": round(n / 2.4 + 0.35, 1), "beat": f"beat {i + 1}", "anchor": anchor}


def doc_ok():
    scenes = []
    for k, (S, A) in enumerate(((S1, ANCH[0]), (S2, ANCH[1])), 1):
        scenes.append({"id": f"sc{k}", "title": f"Scene number {'one' if k == 1 else 'two'} title", "tagline": "A synthetic tagline",
                       "learning_point": "A synthetic point", "example_or_motif": "kettle",
                       "cues": [cue_dict(f"sc{k}", i, S[i], A[i]) for i in range(4)]})
    pres = ("Most of us press a button and trust that something happens next. Behind many everyday devices sits a small and clever part that decides when to stop. "
            "When we understand that part, we can tell a real fault from a passing quirk, and we can fix problems calmly instead of guessing. "
            "Let us look at one such part, slowly, and see what makes it dependable.")
    outro = ("A small sensor decides when the device stops, and we can read its signal. When the signal fails we check the moving part first, then the path that feeds it. "
             "Each check has a clear sign for pass and fail, so the decision stays calm and cheap. Keep that order in mind next time something never clicks off.")
    return {"schema": "fde-narration-1", "video": {"id": "v1", "title": "Synthetic", "running_example": "a kettle", "example_terms": ["insurer", "claim"]},
            "presenter": {"text": pres}, "scenes": scenes, "outro": {"title": "Key Takeaways", "text": outro}}


res = FN.check(doc_ok(), FDEP)
check("a valid synthetic narration document has no errors", not res.errors)
if res.errors:
    print("      " + "\n      ".join(res.errors[:8]))
check("planned timing is reported apart from measured timing", "planned_main_minutes" in res.report and res.report["measured_main_minutes"] is None)
check("the runtime baseline conflict is flagged for a person, not resolved", any("BASELINE CONFLICT" in x for x in res.reviews))
check("a short synthetic video is flagged below the eight minute minimum", any("minimum" in x for x in res.warns))


def mut(fn):
    d = doc_ok()
    fn(d)
    return FN.check(d, FDEP)


def has(res, word):
    return any(word in e for e in res.errors)


check("a cue over sixty words fails", has(mut(lambda d: d["scenes"][0]["cues"][0].update(text=" ".join(["word."] * 61))), "words"))
check("a duration below the floor fails", has(mut(lambda d: d["scenes"][0]["cues"][1].update(dur=2.0)), "floor"))
check("a scene under one hundred thirty words fails", has(mut(lambda d: d["scenes"][0].update(cues=d["scenes"][0]["cues"][:3])), "130"))
check("a wrong outro title fails", has(mut(lambda d: d["outro"].update(title="Summary")), "Key Takeaways"))
check("a presenter that names the case before the concept fails", has(mut(lambda d: d["presenter"].update(text=d["presenter"]["text"] + " Imagine an insurer here.")), "case"))
check("an ambiguous anchor fails", has(mut(lambda d: d["scenes"][0]["cues"][0].update(anchor="the")), "anchor"))
check("a cover-style scene fails", has(mut(lambda d: d["scenes"][0].update(layout="cover")), "frame scene"))
check("a digit in narration fails", has(mut(lambda d: d["scenes"][0]["cues"][0].update(text=S1[0] + " We wait 3 minutes.")), "digit"))
check("a second recap scene title fails", has(mut(lambda d: d["scenes"][1].update(title="Summary of the video")), "recap"))
check("a wrong move order fails", has(mut(lambda d: d["scenes"][0]["cues"][0].update(move="deliver")), "ground"))
check("a duplicate cue id fails", has(mut(lambda d: d["scenes"][1]["cues"][0].update(id="sc1-c1")), "unique"))
dp = TMP / "doc.json"
dp.write_text(json.dumps(doc_ok()), encoding="utf-8")
h = subprocess.run([sys.executable, "-I", str(HERE / "check_humanized.py"), str(dp)], capture_output=True, text=True)
check("check_humanized.py accepts the valid document (exit 0)", h.returncode == 0)
if h.returncode:
    print("      " + (h.stdout + h.stderr)[-400:])
bad_doc = doc_ok()
bad_doc["outro"]["title"] = "Wrap up"
dp.write_text(json.dumps(bad_doc), encoding="utf-8")
h = subprocess.run([sys.executable, "-I", str(HERE / "check_humanized.py"), str(dp)], capture_output=True, text=True)
check("check_humanized.py fails the bad document (exit 1)", h.returncode == 1)

# ---- 5. gates ----------------------------------------------------------------------------------------------------------
print("\n-- gates")
R = build_fixture("gates")
os.chdir(R)
UN = R / UNIT
SEG1, SEG2 = UN / "animated-video/segment1", UN / "animated-video/segment2"
NEST1, NEST2 = SEG1 / "intro_outro/outro_slide", SEG2 / "intro_outro/outro_slide"
F1 = [f"{UNIT}/module-inputs.md", P1]
F15 = [f"{UNIT}/narration-revision-02/n1.md", f"{UNIT}/narration-revision-02/n2.md"]
FSB = [f"{UNIT}/storyboard/sb1.md", f"{UNIT}/storyboard/sb2.md"]
msg = exits(G.enforce, SEG1, "1")
check("a build is blocked when nothing is approved", bool(msg) and "BLOCKED" in msg)
check("an export is blocked when nothing is approved", exits(G.enforce, SEG1, "2") is not None)
check("export_allowed is false and writes no log", G.export_allowed(SEG1) is False and not log_of(R).exists())


def cli(*a):
    return subprocess.run([sys.executable, "-I", str(HERE / "gate.py"), *a], capture_output=True, text=True, cwd=R)


base = ["record", "--profile", "fde", "--unit", str(UN), "--decision", "approved"]
r = cli(*base, "--gate", "1", "--by", "Claude", "--instruction", "synthetic instruction text")
check("an AI name cannot record an approval", r.returncode != 0 and not log_of(R).exists())
r = cli(*base, "--gate", "1", "--by", "Dana Reviewer")
check("an approval without the person's instruction is refused", r.returncode != 0 and not log_of(R).exists())
r = cli(*base, "--gate", "1.5", "--by", "Dana Reviewer", "--instruction", "synthetic instruction text", "--reviewed", *F15)
check("Gate 1.5 cannot be approved before Gate 1 is current", r.returncode != 0 and not log_of(R).exists())
r = cli("record", "--profile", "ainp_sample", "--unit", str(UN), "--gate", "1", "--decision", "approved", "--by", "Dana Reviewer")
check("an FDE path cannot be recorded under another profile", r.returncode != 0 and not log_of(R).exists())
record(R, "1", F1)
check("Gate 1 alone is not enough for a build", exits(G.enforce, SEG1, "1") is not None)
record(R, "1.5", F15)
record(R, "storyboard", FSB)
msg = exits(G.enforce, SEG1, "1")
check("without a chosen pilot the build is blocked", msg is not None and "pilot" in msg)
G.append(log_of(R), "pilot", "pilot", "Dana Reviewer", "segment 1 chosen as the pilot video")
check("the chosen pilot may be built", exits(G.enforce, SEG1, "1") is None)
msg = exits(G.enforce, SEG2, "1")
check("an unaccepted pilot blocks every other video", msg is not None and "accepted" in msg)
check("the nested outro of the pilot inherits the pilot's gate", exits(G.enforce, NEST1, "1") is None)
check("the nested outro of another video inherits that video's block", exits(G.enforce, NEST2, "1") is not None)
check("export is blocked before Gate 2", exits(G.enforce, SEG1, "2") is not None)
check("a nested outro is also blocked from export before Gate 2", exits(G.enforce, NEST1, "2") is not None)
html1 = f"{UNIT}/animated-video/segment1/Segment1_video.html"
G.append(log_of(R), "pilot", "pilot-approved", "Dana Reviewer", f"digest={FI.stable_digest(R, [html1])} files={html1} instruction=\"synthetic accept\"")
check("an accepted pilot opens the other videos", exits(G.enforce, SEG2, "1") is None)
spec2 = SEG2 / "segment2.yaml"
spec2.unlink()
check("a missing spec in an FDE path blocks and never skips", exits(G.enforce, SEG2, "1") is not None)
spec2.write_text("profile: nonexistent_profile\n")
check("an unknown profile in an FDE path blocks", exits(G.enforce, SEG2, "1") is not None)
spec2.write_text("profile: fde\nsegment: 2\n")
(R / F15[0]).write_text("synthetic narration for video 1, edited\n", encoding="utf-8", newline="\n")
st = G.v2_state(FDEP, UN)
check("an edit to a reviewed file makes Gate 1.5 stale", not st["1.5"]["current"] and "stale" in st["1.5"]["reason"])
check("staleness cascades to every later stage", not st["storyboard"]["current"] and not st["pilot"]["current"] and not st["2"]["current"])
check("a stale approval blocks a build", exits(G.enforce, SEG1, "1") is not None)
(R / F15[0]).write_text("synthetic narration for video 1\n", encoding="utf-8", newline="\n")
check("restoring the exact bytes restores currency", G.v2_state(FDEP, UN)["1.5"]["current"])
G.append(log_of(R), "1", "revise", "Dana Reviewer", "synthetic revise decision")
st = G.v2_state(FDEP, UN)
check("a revise at Gate 1 invalidates everything downstream", not st["1"]["current"] and not st["1.5"]["current"] and not st["pilot-accepted"]["current"])
check("after a revise, builds are blocked", exits(G.enforce, SEG1, "1") is not None)
check("after a revise, export is blocked", exits(G.enforce, SEG1, "2") is not None)
check("--ignore-gates is honoured only inside an isolated synthetic fixture", exits(G.enforce, SEG1, "1", True) is None)
os.environ.pop("FDE_SYNTHETIC_FIXTURE")
msg = exits(G.enforce, SEG1, "1", True)
check("--ignore-gates is refused in an FDE tree without the fixture variable", msg is not None and "refused" in msg)
os.environ["FDE_SYNTHETIC_FIXTURE"] = "1"
check("the synthetic bypass is refused outside the system temp directory", G._bypass_allowed(REPO / UNIT) is False)

# ---- 5b. a valid synthetic path, start to finish ------------------------------------------------------------------------
print("\n-- valid synthetic path")
RV = build_fixture("valid")
os.chdir(RV)
UV = RV / UNIT
SV1, SV2 = UV / "animated-video/segment1", UV / "animated-video/segment2"
record(RV, "1", F1)
record(RV, "1.5", F15)
record(RV, "storyboard", FSB)
G.append(log_of(RV), "pilot", "pilot", "Dana Reviewer", "segment 1 chosen as the pilot video")
check("valid path: the pilot builds", exits(G.enforce, SV1, "1") is None)
G.append(log_of(RV), "pilot", "pilot-approved", "Dana Reviewer", f"digest={FI.stable_digest(RV, [html1])} files={html1} instruction=\"synthetic accept\"")
check("valid path: the remaining video builds", exits(G.enforce, SV2, "1") is None)
check("valid path: the nested outro builds with its owner", exits(G.enforce, SV1 / "intro_outro/outro_slide", "1") is None)
check("valid path: export still waits for Gate 2", exits(G.enforce, SV1, "2") is not None)
record(RV, "2", F1)
check("valid path: Gate 2 opens export for both videos and the nested outro",
      all(exits(G.enforce, f, "2") is None for f in (SV1, SV2, SV1 / "intro_outro/outro_slide")))
check("valid path: export_allowed agrees", G.export_allowed(SV1) is True)
st = G.v2_state(FDEP, UV)
check("valid path: every stage before release is current", all(st[g]["current"] for g in ("1", "1.5", "storyboard", "pilot", "pilot-accepted", "2")))
os.chdir(RV)
if os.name == "nt":
    RJ = build_fixture("junction")
    (RJ / "elsewhere").mkdir()
    (RJ / "elsewhere" / "p.md").write_text("old\n")
    mk = subprocess.run(["cmd", "/c", "mklink", "/J", str(RJ / UNIT / "junc"), str(RJ / "elsewhere")], capture_output=True, text=True)
    if mk.returncode == 0:
        os.chdir(RJ)
        check("a junction is refused", blocked(FI.load_manifest(UNIT, RJ).check_input, f"{UNIT}/junc/p.md", "planning") == "LINKED_PATH")
    else:
        print("skip a junction is refused (could not create one)")

# ---- 6. QC tracker completeness ----------------------------------------------------------------------------------------
print("\n-- QC tracker completeness")
from openpyxl import load_workbook  # noqa: E402
params = yaml.safe_load(Path(FDEP["files"]["qc_parameters"]).read_text(encoding="utf-8"))
VIDS = ["1 One", "2 Two"]
tp = TMP / "tracker.xlsx"
QT.write(tp, params, VIDS, "Synthetic")
check("a freshly built tracker (all Not tested) is incomplete", len(QT.completeness(tp, params, VIDS)) > 10)


def fill(path, skip_video=None):
    wb = load_workbook(path)
    ws = wb["QC tracker"]
    for row in ws.iter_rows(min_row=2):
        if "(after export)" in str(row[2].value) or (skip_video and str(row[3].value) == skip_video):
            continue
        row[4].value, row[5].value = "Pass", "Checked in the synthetic fixture"
    wb.save(path)


def variant(name, fn):
    p = TMP / name
    shutil.copy(tp, p)
    wb = load_workbook(p)
    fn(wb["QC tracker"])
    wb.save(p)
    return QT.completeness(p, params, VIDS)


fill(tp)
check("a fully judged tracker passes", QT.completeness(tp, params, VIDS) == [])
fp = TMP / "t2.xlsx"
QT.write(fp, params, VIDS, "Synthetic")
fill(fp, skip_video="2 Two")
bad = QT.completeness(fp, params, VIDS)
check("one video left unjudged fails", bool(bad) and all("2 Two" in b for b in bad))
check("an expected video missing from the tracker fails", any("3 Three" in b for b in QT.completeness(tp, params, VIDS + ["3 Three"])))
check("an unexpected video in the tracker fails", any("not an expected row" in b for b in QT.completeness(tp, params, ["1 One"])))
check("a duplicated row fails", any("duplicate" in b for b in variant("t3.xlsx", lambda ws: ws.append([c.value for c in ws[2]]))))


def na(ws):
    ws["E2"].value, ws["F2"].value = "Not applicable", ""


def blank(ws):
    ws["E3"].value = None


def nopass(ws):
    ws["E2"].value, ws["F2"].value = "Pass", ""


check("Not applicable without a justification fails", any("justification" in b for b in variant("t4.xlsx", na)))
check("a blank status fails", bool(variant("t5.xlsx", blank)))
check("Pass without an observation fails", any("no QC observation" in b for b in variant("t6.xlsx", nopass)))

# ---- 7. other profiles, the legacy renderer, the player ----------------------------------------------------------------
print("\n-- other profiles and legacy paths")
os.chdir(CWD0)
ain = load("ainp_sample")
check("the AINP profile still loads on the v1 workflow with no manifest", ain["gates"].get("workflow", "v1") == "v1" and not ain.get("active_inputs"))
plain = TMP / "plain" / "segment1"
plain.mkdir(parents=True)
(plain / "segment1.yaml").write_text("profile: ainp_sample\n")
check("an AINP folder with no export gates is not blocked", exits(G.enforce, plain, "2") is None)
lg = subprocess.run([sys.executable, "-I", str(HERE.parent / "pipelines" / "generate_video.py"), str(R / UNIT)], capture_output=True, text=True)
check("the ungated legacy renderer refuses FDE folders", lg.returncode != 0 and "BLOCKED" in (lg.stdout + lg.stderr))
check("the player carries the review-only lock", "review_only" in (HERE.parent / "player" / "player.js").read_text(encoding="utf-8"))
check("the page builder sets review_only from the gate", "export_allowed(folder)" in (HERE / "build_scenes.py").read_text(encoding="utf-8"))

# ---- 8. gate person check is scoped; amendments are proposals only -------------------------------------------------------
print("\n-- scoped person check and amendments")
check("a clipped claim text is rejected", bool(EV.clipped("A claim that was cut off in the middle of a sen")))
check("an ellipsis claim text is rejected", bool(EV.clipped("A claim that trails off with an ellipsis here...")))
check("a complete claim text is accepted", not EV.clipped("A complete claim keeps every qualification it was given."))
check("a missing claim text is rejected", bool(EV.clipped(None)))
check("v1 workflow accepts any non-empty name", exits(G.check_person, "Reviewer", None, False) is None)
check("v1 workflow still refuses an empty name", exits(G.check_person, "", None, False) is not None)
check("v2 refuses an AI as approver", exits(G.check_person, "claude", None, True) is not None)
check("v2 refuses an approval with no instruction", exits(G.check_person, "A Person", "", True) is not None)
check("evidence.py defines the amendment resolver", hasattr(EV, "resolve_amendments") and EV.AMEND_ID.match("P7") is not None)

os.chdir(CWD0)
shutil.rmtree(TMP, ignore_errors=True)
print()
if FAILS:
    print(f"{len(FAILS)} FAILED:\n  " + "\n  ".join(FAILS))
    sys.exit(1)
print("all passed")
