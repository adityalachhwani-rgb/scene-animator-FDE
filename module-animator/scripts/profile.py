"""profile.py: load a program profile (profiles/<name>/profile.yaml) with the defaults filled in.

    python profile.py                 # list the profiles
    python profile.py ainp            # print one profile, defaults filled in, as JSON
    python profile.py fde --context   # the files a worker must read for this profile, in reading order, as JSON

A profile holds everything that differs between programs: how the master sheet maps onto module-inputs.md, the
audience, the readers the module close addresses, what gets no scene, the narration rule packs, runtime limits and
the voice. Everything else (the narration style, the arc, scene design, the engine, the GL brand) is shared.
"""
import copy
import json
import sys
from pathlib import Path

import yaml

SKILL = Path(__file__).resolve().parent.parent
PROFILES = SKILL / "profiles"

DEFAULTS = {
    "name": None,
    "program": None,
    "unit": "Unit",                       # what one module is called; inputs headings use it ("## Week", "## Week name")
    "research_glob": "research/research-brief-*.md",
    "output_folder": "animated-video",    # under the unit folder: plan/ and segment{M}/ go here
    "sheet": None,                        # {path, tab, header_row, key, sections: {inputs heading: sheet column}}
    "inputs": {"required": [], "deferred": []},
    "audience": "",
    "module_close_readers": [],
    "limits": {
        "wpm": 170,
        "segment_minutes": [0, 8],          # ceilings only: no minimum length
        "content_scene_seconds": [0, 90],
        "short_scene_seconds": {"agenda": [0, 60], "summary": [0, 60], "landing": [0, 60], "list": [0, 60], "close": [0, 60]},
        "content_scenes_max": 6,
    },
    "voice": {"edge_voice": "en-US-AndrewMultilingualNeural", "edge_rate": "+0%"},
    "rule_packs": [],
    "writing_additions": None,            # file in the profile folder, read after references/narration.md
    "research_prompt": None,              # file in the profile folder: the program's research prompt template
    "seed_material": [],
    "intro_outro": False,
    "intro_outro_in_video": False,   # True: build_scenes.py folds intro_outro/ into the segment video (maia); False: separate intro/outro videos (FDE)
    # Program files the pipeline loads (all inside the profile folder). Naming a file here makes it part of the
    # reading order printed by `profile.py <name> --context`, which SKILL.md tells every run and every worker to read.
    "program_context": None,              # who the program is for and what it teaches (read before planning)
    "qc_guidelines": None,                # the program's QC criteria (read before the review sheet and at gate 2)
    "qc_tracker": None,                   # reusable QC tracker template (xlsx), copied into the unit at gate 2
    "qc_parameters": None,                # yaml: QC categories and parameters; scripts/qc_tracker.py builds the tracker from it
    # where approvals are recorded; refuse export before gate 2. workflow "v1" is the original four-gate sequence; "fde-v2"
    # adds Gate 1.5 (exact narration) and a storyboard review, and binds every approval to a digest of its inputs.
    "gates": {"log": "plan/gate-log.md", "enforce_export": False, "tracker": "qc-tracker.xlsx", "workflow": "v1"},
    # Narration schemas a segment spec may opt into with `narration_schema:`. Empty means the legacy cover/agenda/summary frame only.
    "narration_modes": [],
    "overrides": None,                    # file in the profile folder: scoped overrides of shared guidance (read after writing additions)
    "active_inputs": None,                # path under the unit folder to the versioned active-input manifest (fde_inputs.py)
    "background": "bg.png",                # file in assets/backgrounds: the scene background (a program may ship a logo-free one)
    "extra_reads": [],                    # repo-relative files outside the profile folder that runs and workers also read
    "plans": {"individual": False, "dir": "plan/individual-plans"},   # True: one plan file per segment; workers get only their own
    "require_files": [],                  # keys above whose file must exist; the profile refuses to load when one is missing
    # Research settings read by scripts/research_prompt.py: how far back product facts and adoption evidence may reach.
    "research": {"product_window_months": 6, "evidence_window_months": 12, "required_briefs": [], "brief_exception": "research/brief-exception.md"},
}
KNOWN_PACKS = {"course_label", "dev_format", "fde_internal", "evergreen"}
FILE_KEYS = ("writing_additions", "overrides", "program_context", "qc_guidelines", "qc_tracker", "qc_parameters", "research_prompt")


class ProfileError(Exception):
    pass


def names():
    return sorted(p.parent.name for p in PROFILES.glob("*/profile.yaml") if not p.parent.name.startswith("_"))


def _merge(base, over):
    out = copy.deepcopy(base)
    for k, v in (over or {}).items():
        if isinstance(v, dict) and isinstance(out.get(k), dict):
            out[k] = _merge(out[k], v)
        else:
            out[k] = v
    return out


def load(name):
    if not name:
        raise ProfileError(f"no profile named. Profiles: {', '.join(names()) or 'none'}")
    path = PROFILES / name / "profile.yaml"
    if not path.is_file():
        raise ProfileError(f"profile '{name}' not found ({path}). Profiles: {', '.join(names()) or 'none'}")
    try:
        raw = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except yaml.YAMLError as e:
        raise ProfileError(f"{path}: YAML does not parse: {e}") from None
    unknown = set(raw) - set(DEFAULTS)
    if unknown:
        raise ProfileError(f"{path}: unknown key(s) {', '.join(sorted(unknown))}")
    prof = _merge(DEFAULTS, raw)
    prof["name"] = prof["name"] or name
    bad = set(prof["rule_packs"]) - KNOWN_PACKS
    if bad:
        raise ProfileError(f"{path}: unknown rule pack(s) {', '.join(sorted(bad))}. Known: {', '.join(sorted(KNOWN_PACKS))}")
    if not prof["module_close_readers"] or len(prof["module_close_readers"]) != 3:
        raise ProfileError(f"{path}: module_close_readers needs exactly three lines")
    prof["folder"] = str(path.parent)
    bg = SKILL / "assets" / "backgrounds" / str(prof["background"])
    if not bg.is_file():
        raise ProfileError(f"{path}: background '{prof['background']}' not found in assets/backgrounds")
    files = {}
    for key in FILE_KEYS:
        if prof.get(key):
            f = path.parent / prof[key]
            files[key] = str(f)
    missing = [k for k in prof["require_files"] if k not in FILE_KEYS or not prof.get(k) or not Path(files[k]).is_file()]
    if missing:
        raise ProfileError(f"{path}: require_files names {', '.join(missing)}, which is not set or does not exist in {path.parent}")
    prof["files"] = files
    prof["missing_files"] = [k for k, f in files.items() if not Path(f).is_file()]
    return prof


def context(prof):
    """The files a run reads for this profile, in reading order. Shared writing guide first, program files after."""
    out = [{"role": "shared writing guide", "path": str(SKILL / "references" / "writing.md")}]
    labels = (("writing_additions", "program writing additions"), ("overrides", "program scoped overrides"),
              ("program_context", "program context"),
              ("qc_guidelines", "program QC guidelines"), ("research_prompt", "research prompt template"))
    for key, role in labels:
        f = prof["files"].get(key)
        if f:
            out.append({"role": role, "path": f, "exists": Path(f).is_file()})
    for extra in prof.get("extra_reads") or []:
        out.append({"role": "program document", "path": extra, "exists": Path(extra).is_file()})
    for seed in prof["seed_material"]:
        out.append({"role": "seed material", "path": seed})
    return out


if __name__ == "__main__":
    if len(sys.argv) == 1:
        print("\n".join(names()))
    else:
        try:
            prof = load(sys.argv[1])
            if "--context" in sys.argv[2:]:
                print(json.dumps({"profile": prof["name"], "read_in_order": context(prof)}, indent=2, ensure_ascii=False))
            else:
                print(json.dumps(prof, indent=2, ensure_ascii=False))
        except ProfileError as e:
            sys.exit(f"PROFILE ERROR: {e}")
