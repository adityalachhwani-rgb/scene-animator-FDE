#!/usr/bin/env python3
"""evidence.py: explicit topic, outcome and claim-to-source references for an FDE segment plan, and their resolution.

    python evidence.py --unit FDE/week1 --plan PATH [--stage audit|worker] [--json]

A plan carries one fenced block (the info string is `refs`) with YAML inside:

    ```refs
    schema: fde-refs-1
    outcomes: [1]
    open_decisions: [W1-23]
    topics:
      - {n: 1, title: "How LLMs behave in real work", subtopics: ["non-determinism"]}
    claims:
      - {id: C1, kind: factual, source: S2, doc: FDE/week1/research/research-brief-claude.md, anchor: "billed as output tokens"}
      - {id: C2, kind: illustrative, text: "A hypothetical window of one hundred twenty-eight thousand tokens"}
      - {id: C3, kind: lesson, text: "A taught practice with no outside source"}
    ```

What is checked, and what is not:
  - every topic title and subtopic matches module-inputs.md exactly (after case and punctuation are ignored); a subtopic that is
    really a deferred hands-on item is refused; outcome numbers exist; unresolved open decisions are carried, not decided;
  - a `factual` claim needs a registered source id (plan/source-register.md), a document the manifest allows at the stage with
    role `evidence`, and an anchor phrase that sits in exactly one paragraph of that document. The result carries the source
    id, the register record, the document path and the locator (paragraph number and line range);
  - `illustrative` and `lesson` claims are listed apart and never borrow support from a source.
Resolution means the passage exists where the plan says. It does NOT mean the claim is true or the source reliable: a person
reads the passage. Anything missing, ambiguous or unregistered is a specific BLOCKED code, never a guess.
"""
import argparse
import json
import re
import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fde_inputs as FI  # noqa: E402

REFS = re.compile(r"```refs[ \t]*\r?\n(.*?)\r?\n```", re.S)
REF_SCHEMA = "fde-refs-1"
KINDS = ("factual", "illustrative", "lesson")


def norm(s):
    s = str(s).lower().replace("\u2019", "'").replace("\u2018", "'").replace("\u201c", '"').replace("\u201d", '"')
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def parse_register(text):
    """{S12: {column: value}} from the register's Markdown table."""
    out, cols = {}, None
    for line in text.splitlines():
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if cells and cells[0].lower() == "id":
            cols = [c.lower() for c in cells]
            continue
        if cols and re.match(r"^S\d+$", cells[0]) and len(cells) >= len(cols):
            out[cells[0]] = dict(zip(cols, cells))
    return out


def parse_refs(plan_text):
    m = REFS.search(plan_text)
    if not m:
        return None, "the plan has no ```refs block"
    try:
        data = yaml.safe_load(m.group(1)) or {}
    except yaml.YAMLError as e:
        return None, f"the refs block does not parse: {e}"
    if not isinstance(data, dict) or data.get("schema") != REF_SCHEMA:
        return None, f"the refs block must say schema: {REF_SCHEMA}"
    return data, None


def paragraphs(text):
    """[(number, first_line, last_line, text)] with 1-based line numbers."""
    out, lines, start, buf = [], text.splitlines(), None, []
    for i, line in enumerate(lines, 1):
        if line.strip():
            if start is None:
                start = i
            buf.append(line)
        elif start is not None:
            out.append((len(out) + 1, start, i - 1, "\n".join(buf)))
            start, buf = None, []
    if start is not None:
        out.append((len(out) + 1, start, len(lines), "\n".join(buf)))
    return out


def locate(doc_text, anchor):
    a = norm(anchor)
    return [p for p in paragraphs(doc_text) if a and a in norm(p[3])]


def block(code, message, **kw):
    return {"status": "BLOCKED", "code": code, "message": message, **kw}


def resolve_topics(refs, info, topic_lines=None):
    """Check the plan's topic references against the unit's inputs, exactly."""
    res = []
    want = {str(d["n"]): d for d in info.get("topics_detail", [])}
    deferred = {norm(d["title"]) for v in (info.get("deferred_detail") or {}).values() for d in v if isinstance(d, dict) and d.get("title")}
    for t in refs.get("topics") or []:
        n, title = str(t.get("n")), t.get("title", "")
        d = want.get(n)
        if d is None:
            res.append(block("TOPIC_UNKNOWN", f"topic {n} is not in module-inputs.md", topic=n))
            continue
        if norm(d["title"]) != norm(title):
            res.append(block("TOPIC_TITLE_MISMATCH", f"topic {n} is '{d['title']}' in module-inputs.md, the plan says '{title}'", topic=n))
            continue
        subs = {norm(s): s for s in d["subtopics"]}
        for s in t.get("subtopics") or []:
            if norm(s) in deferred:
                res.append(block("DEFERRED_AS_TOPIC", f"'{s}' is a deferred hands-on item, not a conceptual subtopic of topic {n}", topic=n))
            elif norm(s) not in subs:
                res.append(block("SUBTOPIC_UNKNOWN", f"'{s}' is not a subtopic of topic {n} ('{d['title']}')", topic=n))
            else:
                res.append({"status": "RESOLVED", "code": "TOPIC_OK", "message": f"topic {n} / {subs[norm(s)]}", "topic": n})
        if not (t.get("subtopics") or []):
            res.append({"status": "RESOLVED", "code": "TOPIC_OK", "message": f"topic {n} ('{d['title']}'), whole topic", "topic": n})
    if not res:
        res.append(block("NO_TOPIC", "the plan maps to no topic"))
    return res


def resolve_outcomes(refs, info):
    res, n_out = [], len(info.get("learning_outcomes", []))
    outs = refs.get("outcomes") or []
    for o in outs:
        if isinstance(o, int) and 1 <= o <= n_out:
            res.append({"status": "RESOLVED", "code": "OUTCOME_OK", "message": f"outcome {o}", "outcome": o})
        else:
            res.append(block("OUTCOME_UNKNOWN", f"outcome {o!r} is not between 1 and {n_out}", outcome=o))
    if not outs:
        res.append(block("NO_OUTCOME", "the plan names no learning outcome"))
    open_ids = [str(x) for x in refs.get("open_decisions") or []]
    if 4 in outs and "W1-23" not in open_ids:
        res.append({"status": "OPEN", "code": "W1_23_NOT_CARRIED", "message": "outcome four is open under W1-23/P1; the plan must carry that open decision, not settle it", "outcome": 4})
    elif 4 in outs:
        res.append({"status": "OPEN", "code": "W1_23_OPEN", "message": "outcome four mapping stays open under W1-23/P1", "outcome": 4})
    return res


AMEND_ID = re.compile(r"^P\d+$")


def resolve_amendments(refs):
    """Proposed curriculum amendments are listed apart from topic mappings. They never count as a mapping and never
    settle anything: each must name the open decision that carries it, which the plan must also list."""
    out, carried = [], {str(x) for x in refs.get("open_decisions") or []}
    for a in refs.get("amendments") or []:
        aid, dec = str(a.get("id", "")), str(a.get("open_decision", ""))
        if not AMEND_ID.match(aid) or not str(a.get("text", "")).strip():
            out.append(block("AMENDMENT_FORM", f"amendment {aid or '?'}: needs an id like P1 and a text"))
        elif not dec or dec not in carried:
            out.append(block("AMENDMENT_NOT_CARRIED", f"amendment {aid}: names open decision '{dec}', which the plan does not list under open_decisions"))
        else:
            out.append({"status": "OPEN", "code": "PROPOSED_AMENDMENT", "id": aid, "message": f"{aid} is a proposal under {dec}, not a sheet mapping: {str(a['text'])}"})
    return out


def clipped(text):
    """Why a permitted-claim text cannot be trusted as complete, or '' when it can. A writer must see the whole claim."""
    t = str(text or "").strip()
    if len(t.split()) < 6:
        return "is missing or under six words"
    if t.endswith(("...", "\u2026")) or "..." in t or "\u2026" in t:
        return "ends or breaks with an ellipsis"
    if t[-1] not in ".?)\"'":
        return "does not end in a full stop, so it may be cut off"
    return ""


def resolve_claims(refs, manifest, register, stage, root):
    out, doc_cache = [], {}
    for c in refs.get("claims") or []:
        cid, kind = c.get("id", "?"), c.get("kind")
        if kind not in KINDS:
            out.append(block("CLAIM_KIND", f"claim {cid}: kind must be one of {KINDS}", id=cid))
            continue
        if kind != "factual":
            out.append({"status": "NOT_EVIDENCE", "code": kind.upper(), "id": cid, "kind": kind, "message": f"{kind}: {str(c.get('text', ''))}"})
            continue
        sid, doc, anchor = c.get("source"), c.get("doc"), c.get("anchor")
        why = clipped(c.get("text"))
        if why:
            out.append(block("CLAIM_TEXT_CLIPPED", f"claim {cid}: the permitted claim text {why}; a complete claim with its qualifications is required", id=cid, source=sid))
            continue
        rec = register.get(str(sid)) if register is not None else None
        if register is None:
            out.append(block("REGISTER_UNAVAILABLE", f"claim {cid}: the source register cannot be read at stage '{stage}'", id=cid, source=sid))
            continue
        if not sid or rec is None:
            out.append(block("SOURCE_UNREGISTERED", f"claim {cid}: source '{sid}' is not in the source register", id=cid, source=sid))
            continue
        if not doc:
            out.append(block("NO_DOCUMENT", f"claim {cid}: no document named for {sid}", id=cid, source=sid))
            continue
        if not anchor or len(norm(anchor).split()) < 3:
            out.append(block("ANCHOR_TOO_SHORT", f"claim {cid}: an anchor phrase of at least three words is needed to locate a passage", id=cid, source=sid))
            continue
        entry, err = manifest.try_input(doc, stage)
        if err:
            out.append(block("DOCUMENT_NOT_ALLOWED", f"claim {cid}: {err.message}", id=cid, source=sid, doc=doc))
            continue
        if entry.get("role") != "evidence":
            out.append(block("DOCUMENT_NOT_EVIDENCE", f"claim {cid}: {doc} has role '{entry.get('role')}', not 'evidence'", id=cid, source=sid, doc=doc))
            continue
        if doc not in doc_cache:
            doc_cache[doc] = (Path(root) / doc).read_text(encoding="utf-8", errors="replace")
        hits = locate(doc_cache[doc], anchor)
        if not hits:
            out.append(block("PASSAGE_NOT_FOUND", f"claim {cid}: no paragraph of {doc} contains '{anchor}'", id=cid, source=sid, doc=doc))
        elif len(hits) > 1:
            where = ", ".join(f"paragraph {h[0]} (lines {h[1]}-{h[2]})" for h in hits[:4])
            out.append(block("PASSAGE_AMBIGUOUS", f"claim {cid}: '{anchor}' is in {len(hits)} paragraphs of {doc}: {where}", id=cid, source=sid, doc=doc))
        else:
            n, a, b, txt = hits[0]
            out.append({"status": "RESOLVED", "code": "PASSAGE_LOCATED", "id": cid, "kind": "factual", "source": sid,
                        "register": {k: rec.get(k, "") for k in ("title", "publisher", "url", "published", "updated", "inside window")},
                        "doc": doc, "locator": f"paragraph {n}, lines {a}-{b}", "anchor": anchor, "passage": txt, "text": str(c.get("text")).strip(),
                        "not_permitted": str(c.get("not_permitted") or "").strip(),
                        "message": f"{sid} -> {doc}, paragraph {n}"})
    return out


def resolve_plan(unit, plan_rel, stage="worker", root=None):
    """Resolve one plan. Returns a result dict; never raises for content problems (they are BLOCKED entries)."""
    from intake import check as intake_check
    from profile import load
    manifest = FI.load_manifest(unit, root)
    root = manifest.root
    r = {"plan": plan_rel, "stage": stage, "topics": [], "outcomes": [], "claims": [], "blocked": [], "open": [], "info": {}}
    entry, err = manifest.try_input(plan_rel, stage)
    if err:
        r["blocked"].append(block("PLAN_NOT_ALLOWED", err.message))
        return r
    plan_text = (root / plan_rel).read_text(encoding="utf-8")
    prof = load(manifest.data.get("profile") or "fde")
    ierrs, info = intake_check(prof, Path(unit) / "module-inputs.md")
    if ierrs:
        r["blocked"].append(block("INPUTS_INVALID", "; ".join(ierrs)))
        return r
    refs, perr = parse_refs(plan_text)
    if refs is None:
        r["blocked"].append(block("NO_REFS_BLOCK", perr + ": explicit topic, outcome and claim references are required, and a descriptive 'Topic' line is not read as one"))
        return r
    # The register is named by the plan (so a revision can carry its own reconciled register); the old location is the default.
    reg_rel = str(refs.get("register") or (str(Path(unit).as_posix()) + "/animated-video/plan/source-register.md")).replace("\\", "/")
    _, rerr = manifest.try_input(reg_rel, stage)
    register = None if rerr else parse_register((root / reg_rel).read_text(encoding="utf-8"))
    r["topics"], r["outcomes"] = resolve_topics(refs, info), resolve_outcomes(refs, info)
    r["claims"] = resolve_claims(refs, manifest, register if rerr is None else None, stage, root)
    r["amendments"] = resolve_amendments(refs)
    r["open"].extend(a for a in r["amendments"] if a["status"] == "OPEN")
    if rerr is not None:
        r["blocked"].append(block("REGISTER_NOT_ALLOWED", rerr.message))
    for item in r["topics"] + r["outcomes"] + r["claims"] + [a for a in r["amendments"] if a["status"] == "BLOCKED"]:
        if item["status"] == "BLOCKED":
            r["blocked"].append(item)
        elif item["status"] == "OPEN":
            r["open"].append(item)
    r["info"] = {"factual_total": sum(1 for c in refs.get("claims") or [] if c.get("kind") == "factual"),
                 "factual_located": sum(1 for c in r["claims"] if c["status"] == "RESOLVED"),
                 "illustrative": sum(1 for c in r["claims"] if c.get("kind") == "illustrative"),
                 "lesson": sum(1 for c in r["claims"] if c.get("kind") == "lesson")}
    return r


def split_outside_parens(text, sep=";"):
    """Split on `sep` only where it is not inside brackets, so '(a; b)' stays one item."""
    out, depth, cur = [], 0, []
    for ch in text:
        depth += ch == "("
        depth -= ch == ")" and depth > 0
        if ch == sep and depth == 0:
            out.append("".join(cur).strip())
            cur = []
        else:
            cur.append(ch)
    out.append("".join(cur).strip())
    return [x for x in out if x]


# ---- read-only audit of a historical plan: what a reader would see if it were used as it is --------------------------
def audit_legacy_plan(unit, plan_rel, root=None):
    """Counts for a plan written in the old descriptive format, at stage 'audit'. Never builds a pack."""
    from intake import check as intake_check
    from profile import load
    manifest = FI.load_manifest(unit, root)
    root = manifest.root
    out = {"plan": plan_rel, "mode": "audit (read-only; this is not a pack and reaches no writer)"}
    _, err = manifest.try_input(plan_rel, "audit")
    if err:
        out["error"] = err.message
        return out
    text = (root / plan_rel).read_text(encoding="utf-8")
    prof = load(manifest.data.get("profile") or "fde")
    _, info = intake_check(prof, Path(unit) / "module-inputs.md")
    topics = {norm(d["title"]): d for d in info.get("topics_detail", [])}
    m = re.search(r"Topic and subtopics taught:\s*(.+)", text)
    mapped, unmapped, topic_ns = 0, [], set()
    for item in split_outside_parens(m.group(1) if m else ""):
        title, _, sub = item.partition(":")
        d = topics.get(norm(title))
        if d and norm(sub) in {norm(s) for s in d["subtopics"]}:
            mapped += 1
            topic_ns.add(d["n"])
        else:
            unmapped.append(item[:70])
    sec11 = re.search(r"^## 11\..*?(?=^## 12\.)", text, re.M | re.S)
    ids = re.findall(r"^\|\s*(S\d+)\s*\|", sec11.group(0), re.M) if sec11 else []
    reg_rel = str(Path(unit).as_posix()) + "/animated-video/plan/source-register.md"
    _, rerr = manifest.try_input(reg_rel, "audit")
    register = {} if rerr else parse_register((root / reg_rel).read_text(encoding="utf-8"))
    refs, _ = parse_refs(text)
    outs = sorted({int(x) for pair in re.findall(r"\bLO\s*(\d+)\b|\boutcome\s+(\d+)\b", text, re.I) for x in pair if x})
    out.update({"topics_mapped_exactly": mapped, "unmapped_items": unmapped, "topic_numbers": sorted(topic_ns, key=int),
                "outcomes": outs, "sources_listed": len(ids), "sources_registered": sum(1 for i in ids if i in register),
                "has_refs_block": refs is not None, "passages_located": 0,
                "why_zero": "the plan cites source ids with no document and anchor, so no passage can be uniquely located"})
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--unit", required=True)
    ap.add_argument("--plan", required=True)
    ap.add_argument("--stage", default="worker", choices=["worker", "planning", "audit"])
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    try:
        res = resolve_plan(a.unit, a.plan, a.stage) if a.stage != "audit" else audit_legacy_plan(a.unit, a.plan)
    except FI.InputBlocked as e:
        sys.exit(f"BLOCKED {e}")
    if a.json:
        print(json.dumps(res, indent=2, ensure_ascii=False))
    else:
        for b in res.get("blocked", []):
            print(f"BLOCKED {b['code']}: {b['message']}")
        print(json.dumps(res.get("info", res), ensure_ascii=False))
    sys.exit(1 if res.get("blocked") or res.get("error") else 0)


if __name__ == "__main__":
    main()
