"""Tests for the explicit first-draft production path in gate.py (draft_authorised and enforce(draft=True)).
The draft path is never an approval: it must be refused outside an authorised first-draft folder and must never write a log."""
import sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import gate

ROOT = Path(__file__).resolve().parents[4]
fails = 0
def check(name, cond):
    global fails
    print(("ok   " if cond else "FAIL ") + name)
    fails += 0 if cond else 1

with tempfile.TemporaryDirectory() as td:
    t = Path(td)
    (t / "x" / "segment1").mkdir(parents=True)
    check("a folder outside first-draft is not authorised", not gate.draft_authorised(t / "x" / "segment1"))
    fd = t / "first-draft"; (fd / "segment1").mkdir(parents=True)
    check("first-draft without the authorisation file is not authorised", not gate.draft_authorised(fd / "segment1"))
    (fd / "DRAFT-AUTHORISATION.md").write_text("no marker here", encoding="utf-8")
    check("an authorisation file without the marker is not authorised", not gate.draft_authorised(fd / "segment1"))
    (fd / "DRAFT-AUTHORISATION.md").write_text(gate.DRAFT_MARKER, encoding="utf-8")
    check("the marker authorises the folder under first-draft", gate.draft_authorised(fd / "segment1"))
    check("the authorisation writes no gate log", not list(t.rglob("gate-log.md")))

seg = ROOT / "FDE" / "week1" / "animated-video" / "segment1"
try:
    gate.enforce(seg, 1, draft=True)
    check("draft is refused for the real animated-video segment folder", False)
except SystemExit as e:
    check("draft is refused for the real animated-video segment folder", "first-draft" in str(e))
check("no gate log exists in the real unit", not (ROOT / "FDE" / "week1" / "animated-video" / "plan" / "gate-log.md").exists())
print("FAILED" if fails else "all passed")
sys.exit(1 if fails else 0)
