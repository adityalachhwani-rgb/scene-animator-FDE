#!/usr/bin/env python3
"""check_humanized.py: the script gate named in references/script-design-principles.md (Part 0, rule 13).

    python check_humanized.py NARRATION.yaml|json          fde-narration-1 document (the FDE schema), or
    python check_humanized.py project/script.json          a built script.json (scenes -> cues with move, text)

For an fde-narration-1 document it runs the full FDE checker (fde_narration.py). For a plain script.json it checks the guide's
rules 1 to 6 that a machine can see: at least 8 minutes of speech, at least 130 words and 4 cues per scene, 15 to 60 words and
2 to 5 sentences per cue, a `move` on every cue, first cue `ground`, last cue `follow`, at least one `deliver`, plus the style
rules shared with check_script.py. The 70 character limit is never applied to a cue (rule 11); it belongs to caption frames.

Exit code 1 on any ERROR. Approves nothing.
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check_script as CS  # noqa: E402
import fde_narration as FN  # noqa: E402

MOVES = ("ground", "deliver", "show", "follow")


def check_script_json(data):
    errs, warns = [], []
    total = 0
    for si, sc in enumerate(data.get("scenes") or [], 1):
        cues = sc.get("cues") or []
        w = f"scene {sc.get('id', si)}"
        sw = 0
        if len(cues) < 4:
            errs.append(f"{w}: {len(cues)} cues; at least 4")
        for ci, q in enumerate(cues, 1):
            t = str(q.get("text") or "")
            n = len(t.split())
            sw += n
            if not 15 <= n <= 60:
                errs.append(f"{w}, cue {q.get('id', ci)}: {n} words; 15 to 60 (never cut to fit 70 characters)")
            ns = len([s for s in re.split(r"(?<=[.!?])\s+", t.strip()) if s])
            if not 2 <= ns <= 5:
                errs.append(f"{w}, cue {q.get('id', ci)}: {ns} sentences; 2 to 5")
            if q.get("move") not in MOVES:
                errs.append(f"{w}, cue {q.get('id', ci)}: missing or unknown move {q.get('move')!r}")
            if CS.EM_DASH in t or CS.EN_DASH in t or CS.SPACED_HYPHEN.search(t):
                errs.append(f"{w}, cue {q.get('id', ci)}: a dash")
            if CS.EVAL_BANNED.search(t):
                errs.append(f"{w}, cue {q.get('id', ci)}: evaluative filler")
            if CS.CONTRAST.search(t):
                errs.append(f"{w}, cue {q.get('id', ci)}: a 'not X but Y' contrast")
        total += sw
        mv = [q.get("move") for q in cues]
        if cues:
            if mv[0] != "ground":
                errs.append(f"{w}: the first cue must be `ground`")
            if mv[-1] != "follow":
                errs.append(f"{w}: the last cue must be `follow`")
            if "deliver" not in mv:
                errs.append(f"{w}: no `deliver` cue")
        if sw < 130:
            errs.append(f"{w}: {sw} words; at least 130")
    minutes = total / 144.0
    if minutes < 8:
        errs.append(f"the video runs about {minutes:.1f} minutes of speech at 2.4 words a second; the guide asks for at least 8 (rule 1)")
    return errs, warns, total


def main(argv=None):
    argv = sys.argv[1:] if argv is None else argv
    if len(argv) != 1:
        sys.exit(__doc__)
    path = Path(argv[0])
    if path.is_dir():
        path = path / "script.json"
    if not path.is_file():
        sys.exit(f"{path} not found")
    data = FN.load_doc(path)
    if isinstance(data, dict) and str(data.get("schema", "")).startswith("fde-narration"):
        return FN.main([str(path)])
    errs, warns, total = check_script_json(data)
    for e in errs:
        print("ERROR", e)
    print(f"check_humanized: {len(errs)} error(s), {len(warns)} warning(s); {total} spoken words. Approves nothing.")
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main())
