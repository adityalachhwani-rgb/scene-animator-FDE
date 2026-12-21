#!/usr/bin/env python3
"""
intake.py: the one input every run starts from, {unit}/module-inputs.md.

    python intake.py sheet --profile ainp_sample --unit 5 --out module5/module-inputs.md [--root .] [--force]
        Write module-inputs.md from the unit's row in the program's master sheet (profile `sheet`).
        --unit takes the unit number (the key column) or one of the profile's `unit_aliases` (FDE: prework).
    python intake.py check --profile ainp_sample module5/module-inputs.md
        Check a module-inputs.md (written from the sheet or by hand) and print what planning reads, as JSON:
        outcomes, topics with their subtopics, tools, deferred items, and warnings (never silent drops).
        Exit 1 when a required section is missing or empty.
    python intake.py validate-sheet --profile fde [--root .] [--out report.md]
        Map every unit of the master sheet, write each one's inputs in memory and prove that no line of any mapped
        cell was lost. Prints a Markdown report. Exit 1 when a unit loses content or fails its check.

The profile maps each section heading of module-inputs.md to one sheet column, so any program whose sheet has a row
per unit works without code. Optional `sheet` settings (all backward compatible):
    fill_down: [columns]       columns filled only on the first row of a block (a course spans several weeks)
    unit_aliases: {name: {match: {column: value}, label: text}}
                               units with no number (a pre-work row); `label` fills a blank key cell
    verbatim: [section headings]
                               sections copied line for line, with no comma-joining (FDE: Tools)
A program with no sheet writes module-inputs.md by hand from assets/module-inputs-template.md; `check` reads both
the same way. Needs openpyxl for `sheet` and `validate-sheet`.
"""
import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from profile import ProfileError, load  # noqa: E402

PLACEHOLDERS = {"", "-", "–", "—", "none", "n/a", "na", "tbd"}


def cell_text(v):
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).replace("\r\n", "\n").replace("\r", "\n").strip()


def norm(h):
    return " ".join(str(h or "").split()).casefold()


def is_placeholder(t):
    return norm(t) in PLACEHOLDERS


# ------------------------------------------------------------------------------------------------ the sheet
def load_rows(prof, root):
    try:
        import openpyxl
    except ImportError:
        sys.exit("openpyxl is needed to read the master sheet: pip install openpyxl")
    sh = prof["sheet"]
    if not sh:
        sys.exit(f"profile '{prof['name']}' has no master sheet: write module-inputs.md by hand from "
                 f"assets/module-inputs-template.md")
    path = (Path(root) / sh["path"]).resolve()
    if not path.is_file():
        sys.exit(f"master sheet not found: {path}")
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    ws = wb[sh["tab"]] if sh.get("tab") else wb.worksheets[0]
    raw = list(ws.iter_rows(values_only=True))
    hdr_i = int(sh.get("header_row", 1)) - 1
    header = [norm(h) for h in raw[hdr_i]]
    shown = [cell_text(h) for h in raw[hdr_i] if h]

    def col(name):
        try:
            return header.index(norm(name))
        except ValueError:
            sys.exit(f"column '{name}' not found in row {hdr_i + 1} of '{ws.title}'. Columns: {', '.join(shown)}")

    wanted = {sec: col(c) for sec, c in sh["sections"].items()}
    key = col(sh["key"])
    fills = {c: col(c) for c in sh.get("fill_down", [])}
    rows, carried = [], {}
    for n, r in enumerate(raw[hdr_i + 1:], hdr_i + 2):
        cells = {sec: (cell_text(r[i]) if i < len(r) else "") for sec, i in wanted.items()}
        cells["_key"] = cell_text(r[key]) if key < len(r) else ""
        for c, i in fills.items():
            v = cell_text(r[i]) if i < len(r) else ""
            if v:
                carried[c] = v
        if not any(v for k, v in cells.items() if k != "_key") and not cells["_key"]:
            continue                                   # an empty row below the table
        cells["_row"] = n
        cells["_carried"] = dict(carried)
        rows.append(cells)
    return rows, path


def pick_row(prof, rows, unit):
    sh = prof["sheet"]
    unit_s = str(unit).strip()
    aliases = sh.get("unit_aliases") or {}
    for name, spec in aliases.items():
        if norm(name) == norm(unit_s):
            (colname, want), = spec["match"].items()
            mapped = {c: s for s, c in sh["sections"].items()}
            sec = mapped.get(colname)
            if sec is None:
                sys.exit(f"unit alias '{name}' matches on column '{colname}', which is not in the profile's sections")
            hits = [r for r in rows if norm(r[sec]) == norm(want)]
            if len(hits) != 1:
                sys.exit(f"unit alias '{name}' matched {len(hits)} rows for {colname} = {want!r}; it must match exactly one")
            return hits[0], spec.get("label")
    hits = [r for r in rows if r["_key"] == unit_s]
    if hits:
        return hits[0], None
    found = [r["_key"] for r in rows if r["_key"]]
    sys.exit(f"no row with {sh['key']} = {unit}. Found: {', '.join(found)}"
             + (f". Aliases: {', '.join(aliases)}" if aliases else ""))


def section_values(prof, row, label):
    """The module-inputs sections of one sheet row, with block-level columns carried down and placeholders as 'none'."""
    sh = prof["sheet"]
    fills = sh.get("fill_down", [])
    mapped = {c: s for s, c in sh["sections"].items()}
    vals = {}
    for sec in sh["sections"]:
        v = row[sec]
        col = sh["sections"][sec]
        if not v and col in fills:
            v = row["_carried"].get(col, "")
        vals[sec] = v
    key_sec = mapped.get(sh["key"])
    if key_sec and not vals.get(key_sec) and label:
        vals[key_sec] = label
    return vals


def write_inputs_text(prof, values, sheet_name, row_no, tab):
    unit, name_key = prof["unit"], f"{prof['unit']} name"
    title = f"{values.get(unit, '')}, {values.get(name_key, '')}".strip(", ")
    L = [f"# Module inputs: {unit} {title}", "",
         f"Profile: {prof['name']}. Written by intake.py from `{sheet_name}`, tab '{tab}', row {row_no}; edit by hand if the "
         f"sheet is wrong, and the plan follows this file, never the sheet.", ""]
    verbatim = set(prof["sheet"].get("verbatim", [])) if prof["sheet"] else set()
    for sec, text in values.items():
        if sec == "Tools" and "Tools" not in verbatim:
            text = ", ".join(t.strip() for t in re.split(r"[\n,]+", text) if t.strip())
        L += [f"## {sec}", "", "none" if is_placeholder(text) else text, ""]
    return "\n".join(L)


# ------------------------------------------------------------------------------------------------ the inputs file
def parse(path):
    secs, cur = {}, None
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        m = re.match(r"^##\s+(.+?)\s*$", line)
        if m:
            cur = m.group(1)
            secs[cur] = []
        elif cur is not None:
            secs[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in secs.items()}


NUM = re.compile(r"^\s*(\d+(?:\.\d+)?)\s*[-.)]\s+(.+?)\s*$")
BULLET = re.compile(r"^(\s*)[-*•–]\s+(.+?)\s*$")


def blocks(text, pat=NUM):
    """Numbered blocks of a section: [{n, title, items, notes}].

    A line matching `pat` opens a block. A bullet ("- text") under it is an item. A wrapped line (indented, no bullet)
    continues the previous title or item. Any other line under a block, such as an unnumbered sub-heading that has its
    own bullets, is kept in `notes` and reported, so no line of the section disappears silently."""
    out, cur = [], None
    for line in text.splitlines():
        if not line.strip():
            continue
        m = pat.match(line)
        b = BULLET.match(line)
        if m and not (b and not re.match(r"^\s*\d", line)):
            cur = {"n": m.group(1), "title": m.group(2).strip(), "items": [], "notes": []}
            out.append(cur)
        elif cur is None:
            continue
        elif b:
            cur["items"].append(b.group(2).strip())
        elif line[:1] in (" ", "\t") and (cur["items"] or cur["title"]) and not cur["notes"]:
            if cur["items"]:
                cur["items"][-1] += " " + line.strip()
            else:
                cur["title"] += " " + line.strip()
        else:
            cur["notes"].append(line.strip())
    return out


def topic_detail(block):
    """Subtopics of one topic: its bullets, or the part after a colon in the title, or none."""
    title, items = block["title"], list(block["items"])
    how = "bullets" if items else "none"
    if not items and ":" in title:
        head, tail = title.split(":", 1)
        subs = [s.strip() for s in re.split(r"[;]", tail) if s.strip()]
        if len(subs) == 1 and "," in tail:
            subs = [s.strip() for s in tail.split(",") if s.strip()]
        if subs:
            title, items, how = head.strip(), subs, "colon"
    return {"n": block["n"], "title": title, "subtopics": items, "subtopics_from": how, "unnumbered_lines": block["notes"]}


def split_list(text):
    """Split on commas and newlines outside parentheses."""
    parts, depth, cur = [], 0, ""
    for ch in text:
        depth += ch == "("
        depth -= ch == ")" and depth > 0
        if ch in ",\n" and depth == 0:
            parts.append(cur)
            cur = ""
        else:
            cur += ch
    parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def tool_groups(text):
    """'Microsoft Azure: A, B (x, y)' and 'Development: C' -> {group: [tools]}. Lines without a group go under ''."""
    groups = {}
    for line in text.splitlines():
        line = line.strip()
        if not line or is_placeholder(line):
            continue
        g, _, rest = line.partition(":") if re.match(r"^[A-Za-z][\w &/-]{1,40}:\s", line + " ") else ("", "", line)
        groups.setdefault(g.strip(), []).extend(split_list(rest))
    return groups


STOP = set("""about above after again against also among because before being between both could does each every
explain from have identify into learn learns make more most must other over same should some such than that their them
then there these they this those through under understand until using very what when where which while will with within
without would your""".split())


def stems(text):
    words = re.findall(r"[a-z]+", text.lower())
    return {w[:6] for w in words if len(w) >= 4 and w not in STOP}


def coverage(outcomes, topic_text, deferred_text):
    """Heuristic only: outcomes whose key terms appear under a deferred heading and (almost) nowhere in the topics."""
    t_stems, d_stems = stems(topic_text), stems(deferred_text)
    rows, warns = [], []
    for k, lo in enumerate(outcomes, 1):
        terms = stems(lo)
        if not terms:
            continue
        in_t, in_d = len(terms & t_stems) / len(terms), len(terms & d_stems) / len(terms)
        rows.append({"outcome": k, "share_of_terms_in_conceptual_topics": round(in_t, 2),
                     "share_of_terms_in_deferred_sections": round(in_d, 2)})
        if in_d >= 0.4 and in_t < 0.3:
            warns.append(f"learning outcome {k} is carried mostly by deferred sections ({in_d:.0%} of its key terms appear there, "
                         f"{in_t:.0%} in the conceptual topics): no video scene will teach it unless the plan or the inputs change "
                         f"(heuristic; confirm by reading)")
    return rows, warns


def check(prof, path):
    secs = parse(path)
    found = {norm(k): k for k in secs}
    errors, warnings, info = [], [], {"profile": prof["name"], "file": str(path)}
    for req in prof["inputs"]["required"]:
        k = found.get(norm(req))
        if not k or is_placeholder(secs[k]) or "{" in secs[k]:
            errors.append(f"section '## {req}' is missing, empty or still holds template braces")
    get = lambda s: secs.get(found.get(norm(s), ""), "")  # noqa: E731
    info["unit"] = get(prof["unit"])
    info["name"] = get(f"{prof['unit']} name")
    for extra in ("Course", "Course name"):
        if get(extra):
            info[extra.lower().replace(" ", "_")] = get(extra)
    los = blocks(get("Learning outcomes"))
    info["learning_outcomes"] = [(b["title"] + (" " + " ".join(b["items"]) if b["items"] else "")).strip() for b in los]
    tops = blocks(get("Conceptual topics"))
    info["topics"] = [b["title"] for b in tops]
    info["topics_detail"] = [topic_detail(b) for b in tops]
    if get("Conceptual topics") and not tops:
        errors.append("no numbered topics found under '## Conceptual topics' (write them as '1. Topic' with '- subtopic' lines, "
                      "or '1 - Topic: subtopic; subtopic')")
    if get("Learning outcomes") and not los:
        errors.append("no numbered outcomes found under '## Learning outcomes' (write them as '1. outcome' or '1 - outcome')")
    for d in info["topics_detail"]:
        if d["unnumbered_lines"]:
            warnings.append(f"topic {d['n']} '{d['title']}' holds unnumbered line(s) {d['unnumbered_lines']}: the sheet may be "
                            f"missing a topic number; confirm with the academic team (kept, not dropped)")
        if not d["subtopics"]:
            warnings.append(f"topic {d['n']} '{d['title']}' names no subtopics: the plan draws them from the briefs")
    info["subtopic_count"] = sum(len(d["subtopics"]) + len(d["unnumbered_lines"]) for d in info["topics_detail"])
    tools_text = get("Tools")
    info["tools_groups"] = tool_groups(tools_text) if tools_text and not is_placeholder(tools_text) else {}
    info["tools"] = [t for g in info["tools_groups"].values() for t in g]
    info["deferred"], info["deferred_detail"] = {}, {}
    deferred_text = []
    for d in prof["inputs"]["deferred"]:
        txt = get(d)
        deferred_text.append(txt)
        bl = blocks(txt, re.compile(r"^\s*(\d+)\.\s+(.+?)\s*$"))
        info["deferred"][d] = [b["title"] for b in bl]
        info["deferred_detail"][d] = [{"n": b["n"], "title": b["title"], "items": b["items"]} for b in bl]
        if txt and not is_placeholder(txt) and not bl:
            info["deferred_detail"][d] = [{"free_text_characters": len(txt)}]
            warnings.append(f"deferred section '{d}' is free text with no numbered titles ({len(txt)} characters): kept whole for the "
                            f"process that builds it; planning lists it under Deferred as one item")
    info["outcome_coverage_heuristic"], cw = coverage(info["learning_outcomes"], get("Conceptual topics"), "\n".join(deferred_text))
    warnings += cw
    info["warnings"] = warnings
    return errors, info


def validate_sheet(prof, root):
    """Write every unit's inputs in memory and prove each non-empty line of each mapped cell survived."""
    rows, path = load_rows(prof, root)
    sh = prof["sheet"]
    tab = sh.get("tab") or ""
    import tempfile
    units = []
    for r in rows:
        if r["_key"]:
            units.append((r["_key"], r))
    for name, spec in (sh.get("unit_aliases") or {}).items():
        units.append((name, pick_row(prof, rows, name)[0]))
    report, bad = [], 0
    with tempfile.TemporaryDirectory() as d:
        for unit, _ in units:
            row, label = pick_row(prof, rows, unit)
            vals = section_values(prof, row, label)
            text = write_inputs_text(prof, vals, path.name, row["_row"], tab)
            f = Path(d) / "m.md"
            f.write_text(text, encoding="utf-8")
            errs, info = check(prof, f)
            have = norm(text)
            lost = []
            for sec, v in vals.items():
                if is_placeholder(v):
                    continue
                joined = sec == "Tools" and "Tools" not in set(sh.get("verbatim", []))
                pieces = [p for line in v.splitlines() for p in (re.split(r",", line) if joined else [line])]
                for piece in pieces:
                    lt = piece.strip()
                    if lt and norm(lt) not in have:
                        lost.append((sec, lt[:70]))
            required = [sec for sec in (prof.get("inputs", {}).get("required") or []) if sec != f"{prof['unit']} name"]
            note = None
            if required and all(is_placeholder(vals.get(sec, "")) for sec in required) and not lost:
                note = "no learning content (required cells are placeholders): not a video unit, nothing to extract"
                errs = []
            bad += bool(lost or errs)
            dchars = {sec: len(v) for sec, v in vals.items()
                      if sec in set(prof.get("inputs", {}).get("deferred") or []) and not is_placeholder(v)}
            report.append({"note": note, "deferred_chars": dchars,
                           "unit": unit, "row": row["_row"], "week_name": vals.get(f"{prof['unit']} name", ""),
                           "errors": errs, "lost_lines": lost, "outcomes": len(info["learning_outcomes"]),
                           "topics": len(info["topics"]), "subtopics": info["subtopic_count"],
                           "deferred": {k: len(v) for k, v in info["deferred"].items()},
                           "tools": len(info["tools"]), "warnings": info["warnings"]})
    return report, bad, path


def render_report(prof, report, bad, path):
    L = [f"# Master sheet intake validation: profile `{prof['name']}`", "",
         f"Sheet: `{path.name}`, tab '{prof['sheet'].get('tab')}', header row {prof['sheet'].get('header_row')}. "
         f"{len(report)} units mapped. Units losing content or failing the check: **{bad}**.", "",
         "| Unit | Row | Name | LOs | Topics | Subtopics | Deferred items | Tool entries | Lost lines | Errors |",
         "|---|---|---|---|---|---|---|---|---|---|"]
    for r in report:
        L.append(f"| {r['unit']} | {r['row']} | {r['week_name'][:48]} | {r['outcomes']} | {r['topics']} | {r['subtopics']} | "
                 f"{', '.join(f'{k.split()[0]} {v}' for k, v in r['deferred'].items())}{'; ' if r['deferred'] and r['deferred_chars'] else ''}{', '.join(f'{k.split()[0]} text kept whole ({n} chars)' for k, n in r['deferred_chars'].items() if not r['deferred'].get(k))} | {r['tools']} | {len(r['lost_lines'])} | {len(r['errors'])} |")
    notes = [r for r in report if r.get("note")]
    if notes:
        L += ["", "## Units with no learning content", ""] + [f"- **{r['unit']}** ({r['week_name']}): {r['note']}" for r in notes]
    L += ["", "## Warnings by unit", ""]
    any_w = False
    for r in report:
        for w in r["warnings"]:
            any_w = True
            L.append(f"- **{r['unit']}**: {w}")
    if not any_w:
        L.append("- none")
    if bad:
        L += ["", "## Lost lines and errors", ""]
        for r in report:
            for s, t in r["lost_lines"]:
                L.append(f"- {r['unit']}: lost under {s}: `{t}`")
            for e in r["errors"]:
                L.append(f"- {r['unit']}: {e}")
    return "\n".join(L) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("sheet")
    s.add_argument("--profile", required=True)
    s.add_argument("--unit", required=True)
    s.add_argument("--out", required=True)
    s.add_argument("--root", default=".")
    s.add_argument("--force", action="store_true")
    c = sub.add_parser("check")
    c.add_argument("--profile", required=True)
    c.add_argument("file")
    v = sub.add_parser("validate-sheet")
    v.add_argument("--profile", required=True)
    v.add_argument("--root", default=".")
    v.add_argument("--out")
    a = ap.parse_args()
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    if a.cmd == "validate-sheet":
        report, bad, path = validate_sheet(prof, a.root)
        text = render_report(prof, report, bad, path)
        if a.out:
            Path(a.out).parent.mkdir(parents=True, exist_ok=True)
            Path(a.out).write_text(text, encoding="utf-8")
        print(text)
        sys.exit(1 if bad else 0)
    if a.cmd == "sheet":
        out = Path(a.out)
        if out.exists() and not a.force:
            sys.exit(f"{out} exists; it is the source of truth once written. Pass --force to overwrite it from the sheet")
        rows, sheet_path = load_rows(prof, a.root)
        row, label = pick_row(prof, rows, a.unit)
        values = section_values(prof, row, label)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(write_inputs_text(prof, values, sheet_path.name, row["_row"], prof["sheet"].get("tab") or ""), encoding="utf-8")
        print(f"wrote {out} from {sheet_path.name}, {prof['sheet']['key']} = {a.unit} (row {row['_row']})")
        a.file = out
    errors, info = check(prof, Path(a.file))
    print(json.dumps({"errors": errors, **info}, indent=2, ensure_ascii=False))
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
