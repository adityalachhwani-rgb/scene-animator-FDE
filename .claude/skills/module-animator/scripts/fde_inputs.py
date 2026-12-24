#!/usr/bin/env python3
"""fde_inputs.py: the versioned active-input manifest for an FDE unit, and the checks that enforce it.

    python fde_inputs.py check  --unit FDE/week1 [--stage planning|prompt|worker|build|audit]
    python fde_inputs.py list   --unit FDE/week1
    python fde_inputs.py verify --unit FDE/week1 --stage worker PATH [PATH ...]

The manifest (`{unit}/active-inputs.yaml`) is the only list of files a planner, prompt, worker or build may read. It is a
deny-by-default list, not a filter on the folder: a file that is not listed is refused, whatever its name or date.

A path is accepted for a stage only when all of these hold:
  - it is relative, stays inside the real repository root, and neither it nor any parent is a symlink or junction;
  - it is not in an archived, backup, cache, generated or review-package location (checked even if someone lists it);
  - it has exactly one entry, with status `active` (or `candidate` for the stages the entry allows, never for `build`);
  - the entry allows the stage, the file exists, and any pinned sha256 still matches the file (otherwise it is stale);
  - for `build`, the entry is `approved`, pinned, and named in `production_inputs`.
`production_inputs` empty means every real build is blocked. No modification-time fallback and no default to an old plan:
a revision folder must be selected explicitly with `selected_narration_revision`.

This module records and checks. It approves nothing: an approval is only a row in the gate log written by gate.py.
"""
import argparse
import hashlib
import os
import re
import sys
from pathlib import Path

import yaml

MANIFEST_NAME = "active-inputs.yaml"
VERSION = 1
STAGES = ("planning", "prompt", "worker", "build", "audit")
STATUSES = ("active", "candidate", "approved", "historical", "pending-reconciliation", "archived")
ROLES = ("scope", "evidence", "editorial", "proposed_narration", "approved_narration", "visual_plan",
         "build_product", "decision_record", "historical", "program_document")
PRODUCTION_ROLES = ("approved_narration", "visual_plan")
TEXT_SUFFIXES = {".md", ".yaml", ".yml", ".txt", ".json", ".csv", ".py", ".js", ".html"}
# Defence in depth: refused even if a manifest lists them.
DENY_PARTS = {"_archive", "_archive-scene-animator", "archive", "archived", "backup", "backups", "_build", "__pycache__",
              ".git", "node_modules", "release", "release-cache", ".cache", "draft-1-review"}
DENY_SUFFIXES = {".zip", ".mp4", ".srt", ".wav", ".mp3"}
DENY_NAME = re.compile(r"(?i)(^Segment\d+_video\.html$|_video_script\.md$|_video_provenance\.md$|(^|[-_. ])(reset|readthrough)([-_. ]|$)|-pack\.md$)")


class InputBlocked(Exception):
    def __init__(self, code, message):
        super().__init__(f"{code}: {message}")
        self.code, self.message = code, message


def repo_root(start=None):
    """The repository root: the nearest parent holding .claude/skills/module-animator/ (or module-animator/ in a test fixture, or a .repo-root marker)."""
    p = Path(start or Path.cwd()).resolve()
    for d in [p, *p.parents]:
        if (d / ".claude/skills/module-animator").is_dir() or (d / "module-animator").is_dir() or (d / ".repo-root").is_file():
            return d
    raise InputBlocked("NO_ROOT", f"no repository root found above {p}")


def is_fde_path(path):
    """True when a path sits in an FDE tree, so a missing or invalid profile must block rather than skip."""
    p = Path(path)
    if any(part.lower() == "fde" for part in p.parts):
        return True
    for d in [p.resolve(), *p.resolve().parents][:8]:
        if (d / MANIFEST_NAME).is_file():
            return True
    return False


def normalized_bytes(path):
    b = Path(path).read_bytes()
    if Path(path).suffix.lower() in TEXT_SUFFIXES:
        b = b.replace(b"\r\n", b"\n")
    return b


def file_digest(path):
    return hashlib.sha256(normalized_bytes(path)).hexdigest()


def stable_digest(root, rels):
    """One digest over several files: sorted relative paths and each file's line-ending-normalised sha256."""
    h = hashlib.sha256()
    for rel in sorted(set(rels)):
        f = Path(root) / rel
        if not f.is_file():
            raise InputBlocked("MISSING_FILE", f"{rel} does not exist, so no digest can be taken")
        h.update(rel.replace("\\", "/").encode() + b"\0" + file_digest(f).encode() + b"\n")
    return h.hexdigest()


def _is_link(p):
    if p.is_symlink():
        return True
    isj = getattr(os.path, "isjunction", None)
    return bool(isj and isj(p))


class Manifest:
    def __init__(self, data, path, root):
        self.data, self.path, self.root = data, Path(path), Path(root).resolve()
        self.entries = {}
        self.problems = []
        for e in data.get("entries") or []:
            if not isinstance(e, dict) or not e.get("path"):
                self.problems.append(f"an entry has no path: {e!r}")
                continue
            key = str(e["path"]).replace("\\", "/").strip().lower()
            if key in self.entries:
                a, b = self.entries[key], e
                if a.get("status") != b.get("status") or a.get("role") != b.get("role"):
                    self.problems.append(f"conflicting entries for {e['path']}: {a.get('status')}/{a.get('role')} against "
                                         f"{b.get('status')}/{b.get('role')}")
                else:
                    self.problems.append(f"duplicate entry for {e['path']}")
                continue
            self.entries[key] = e
            if e.get("status") not in STATUSES:
                self.problems.append(f"{e['path']}: status '{e.get('status')}' is not one of {STATUSES}")
            if e.get("role") not in ROLES:
                self.problems.append(f"{e['path']}: role '{e.get('role')}' is not one of {ROLES}")
            for st in e.get("allowed_stages") or []:
                if st not in STAGES:
                    self.problems.append(f"{e['path']}: stage '{st}' is not one of {STAGES}")
        if data.get("manifest_version") != VERSION:
            self.problems.append(f"manifest_version is {data.get('manifest_version')!r}, this checker reads {VERSION}")

    # -- path safety -----------------------------------------------------------------------------------------------
    def _clean(self, rel):
        raw = str(rel).strip()
        if not raw:
            raise InputBlocked("ESCAPES_ROOT", "an empty path")
        norm = raw.replace("\\", "/")
        if re.match(r"^[A-Za-z]:", norm) or norm.startswith("/") or norm.startswith("//"):
            raise InputBlocked("ESCAPES_ROOT", f"{raw} is an absolute path; manifest paths are relative to the repository root")
        parts = [p for p in norm.split("/") if p not in ("", ".")]
        if ".." in parts:
            raise InputBlocked("ESCAPES_ROOT", f"{raw} climbs out of the repository root")
        return "/".join(parts), parts

    def check_input(self, rel, stage):
        """Return the entry when `rel` may be used at `stage`; raise InputBlocked with a specific code otherwise."""
        if stage not in STAGES:
            raise InputBlocked("BAD_STAGE", f"'{stage}' is not one of {STAGES}")
        clean, parts = self._clean(rel)
        full = self.root / clean
        cur = self.root
        for part in parts:
            cur = cur / part
            if cur.exists() and _is_link(cur):
                raise InputBlocked("LINKED_PATH", f"{clean}: '{part}' is a symlink or junction, which could point at old content")
        try:
            real = full.resolve()
            real.relative_to(self.root)
        except ValueError:
            raise InputBlocked("ESCAPES_ROOT", f"{clean} resolves outside the repository root") from None
        low = [p.lower() for p in parts]
        for part in low[:-1]:
            if part in DENY_PARTS or re.match(r"(?i)^(_?archive|backups?)", part):
                raise InputBlocked("ARCHIVED", f"{clean} is under '{part}', an archive, backup, cache or review location")
        name = parts[-1]
        if Path(name).suffix.lower() in DENY_SUFFIXES or low[-1] in DENY_PARTS:
            raise InputBlocked("ARCHIVED", f"{clean} is a package, media or cache file, never a production input")
        if DENY_NAME.search(name):
            raise InputBlocked("ARCHIVED", f"{clean} is a generated page, worker pack or reset document, not a source input")
        for tree in self.data.get("excluded_trees") or []:
            t = str(tree["path"] if isinstance(tree, dict) else tree).replace("\\", "/").strip("/").lower()
            if clean.lower() == t or clean.lower().startswith(t + "/"):
                raise InputBlocked("EXCLUDED_TREE", f"{clean} is under the excluded tree {t}: historical build output, never an input")
        entry = self.entries.get(clean.lower())
        if entry is None:
            raise InputBlocked("NOT_LISTED", f"{clean} is not in {self.path.name}; the manifest is the only list of inputs")
        status = entry.get("status")
        if status in ("historical", "archived", "pending-reconciliation"):
            # Read-only audit reporting (readiness tables, test reproduction) may read a historical or pending file.
            # Nothing in this state may reach planning, a prompt, a worker pack or a build.
            if not (stage == "audit" and status != "archived" and "audit" in (entry.get("allowed_stages") or [])):
                raise InputBlocked("NOT_ACTIVE", f"{clean} is '{status}': it needs explicit reconciliation before any active use")
        if stage not in (entry.get("allowed_stages") or []):
            raise InputBlocked("STAGE_NOT_ALLOWED", f"{clean} is not allowed at stage '{stage}' (allowed: {entry.get('allowed_stages') or 'none'})")
        if not full.is_file():
            raise InputBlocked("MISSING_FILE", f"{clean} is listed but does not exist")
        pin = entry.get("sha256")
        if pin and file_digest(full) != str(pin).lower():
            raise InputBlocked("STALE_DIGEST", f"{clean} changed after its digest was pinned; re-review it and re-pin deliberately")
        if stage == "build":
            if status != "approved":
                raise InputBlocked("UNAPPROVED", f"{clean} is '{status}', not approved, so it cannot reach a build")
            if not pin:
                raise InputBlocked("UNAPPROVED", f"{clean} has no pinned digest, so an approval cannot be bound to it")
            if clean.lower() not in {str(x).replace("\\", "/").lower() for x in self.data.get("production_inputs") or []}:
                raise InputBlocked("UNAPPROVED", f"{clean} is not in production_inputs")
        elif status == "approved" and not pin and entry.get("role") in PRODUCTION_ROLES:
            raise InputBlocked("UNAPPROVED", f"{clean} is marked approved with no pinned digest")
        return entry

    def try_input(self, rel, stage):
        try:
            return self.check_input(rel, stage), None
        except InputBlocked as e:
            return None, e

    # -- sets -------------------------------------------------------------------------------------------------------
    def production_ready(self):
        """(ok, problems). An empty production set blocks every real build."""
        prod = [str(x) for x in self.data.get("production_inputs") or []]
        if not prod:
            return False, ["production_inputs is empty: no approved narration or visual plan is selected, so every real build is blocked"]
        probs = []
        for rel in prod:
            _, err = self.try_input(rel, "build")
            if err:
                probs.append(str(err))
        return not probs, probs

    def selected_revision(self):
        return self.data.get("selected_narration_revision")

    def require_revision(self, requested):
        """A revision is only used when the manifest names it. There is no newest-wins fallback."""
        sel = self.selected_revision()
        if not sel:
            raise InputBlocked("NO_REVISION_SELECTED", "selected_narration_revision is not set in the manifest")
        if requested and str(requested).rstrip("/\\").replace("\\", "/") != str(sel).rstrip("/\\").replace("\\", "/"):
            raise InputBlocked("REVISION_NOT_SELECTED", f"'{requested}' is not the selected revision '{sel}'; select it explicitly in the manifest")
        return sel

    def structural_problems(self):
        probs = list(self.problems)
        for rel in self.data.get("production_inputs") or []:
            e = self.entries.get(str(rel).replace("\\", "/").lower())
            if e is None:
                probs.append(f"production_inputs names {rel}, which has no entry")
            elif e.get("role") not in PRODUCTION_ROLES:
                probs.append(f"production_inputs names {rel} with role '{e.get('role')}': only {PRODUCTION_ROLES} may reach a build")
        return probs


def load_manifest(unit, root=None):
    unit = Path(unit)
    path = unit / MANIFEST_NAME
    if not path.is_file():
        raise InputBlocked("NO_MANIFEST", f"{path} does not exist: an FDE unit with no manifest has no permitted inputs")
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    except yaml.YAMLError as e:
        raise InputBlocked("BAD_MANIFEST", f"{path}: YAML does not parse: {e}") from None
    return Manifest(data, path, root or repo_root(path.parent))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["check", "list", "verify"])
    ap.add_argument("--unit", required=True)
    ap.add_argument("--stage", choices=STAGES, default="planning")
    ap.add_argument("paths", nargs="*")
    a = ap.parse_args()
    try:
        m = load_manifest(a.unit)
    except InputBlocked as e:
        sys.exit(f"BLOCKED {e}")
    if a.cmd == "list":
        for e in m.entries.values():
            print(f"{e['status']:<24} {e['role']:<20} {e['path']}  [{', '.join(e.get('allowed_stages') or [])}]")
        return
    if a.cmd == "verify":
        bad = 0
        for rel in a.paths:
            _, err = m.try_input(rel, a.stage)
            print(("ok      " if not err else "BLOCKED ") + (rel if not err else str(err)))
            bad += bool(err)
        sys.exit(1 if bad else 0)
    probs = m.structural_problems()
    for rel, e in m.entries.items():
        if e.get("status") in ("active", "candidate", "approved"):
            for st in e.get("allowed_stages") or []:
                if st == "build":
                    continue
                _, err = m.try_input(e["path"], st)
                if err:
                    probs.append(str(err))
    ok, pp = m.production_ready()
    print(f"manifest version {m.data.get('manifest_version')}, {len(m.entries)} entries, selected revision {m.selected_revision() or 'none'}")
    print("production set: " + ("ready" if ok else "NOT READY (real builds blocked)"))
    for p in pp:
        print("  - " + p)
    for p in sorted(set(probs)):
        print("PROBLEM " + p)
    sys.exit(1 if probs else 0)


if __name__ == "__main__":
    main()
