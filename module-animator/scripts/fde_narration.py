#!/usr/bin/env python3
"""fde_narration.py: pre-build checker for the fde-narration-1 schema (profiles/fde/narration-schema-v1.yaml).

    python fde_narration.py NARRATION.yaml|json [--profile fde]
    python check_humanized.py NARRATION.yaml|json          (the entry point script-design-principles.md names)

Checks the authored words, cue IDs, moves, beats, phrase anchors and derived caption frames before anything is built. It
separates three kinds of result:

  ERROR   a rule a machine can decide; the narration is not ready to build;
  WARN    a rule a machine can only suspect, or a proposed limit still pending confirmation;
  REVIEW  a judgement only a person can make (is the bridge question answered next? does the last scene resolve?). These are
          listed so a reviewer sees them; they are never passed or failed here.

Timing is reported in two places that are never mixed: PLANNED (from each cue's `dur`, never below words / 2.4 + 0.3 s) and
MEASURED (only what a scene records under `measured`, with its source). Main and assembled durations are reported separately
at every planning pace, with the 8 minute speech minimum, the 10 minute advice and the 12 minute ceiling each shown, and the
conflict between the guide's floor and the profile's lack of one reported, not resolved.

Exit code 1 on any ERROR. Calls no model and no voice service, and approves nothing.
"""
import argparse
import json
import math
import re
import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import captions as CAP  # noqa: E402
import check_script as CS  # noqa: E402
import narrationrules as NR  # noqa: E402
from profile import ProfileError, load  # noqa: E402

SCHEMA_FILE = Path(__file__).resolve().parent.parent / "profiles" / "fde" / "narration-schema-v1.yaml"
SENT = re.compile(r"(?<=[.!?])\s+")


def load_schema():
    return yaml.safe_load(SCHEMA_FILE.read_text(encoding="utf-8"))


def words(t):
    return len(str(t).split())


def sentences(t):
    return [s for s in SENT.split(str(t).strip()) if s.strip()]


def ceil1(x):
    return math.ceil(x * 10 - 1e-9) / 10


def floor_secs(text, L):
    d = L["duration"]
    return ceil1(words(text) / d["words_per_second"] + d["fixed_seconds"])


class Result:
    def __init__(self):
        self.errors, self.warns, self.reviews = [], [], []
        self.planned, self.measured = {}, {}

    def err(self, where, msg): self.errors.append(f"{where}: {msg}")
    def warn(self, where, msg): self.warns.append(f"{where}: {msg}")
    def review(self, where, msg): self.reviews.append(f"{where}: {msg}")


def style(text, where, r, prof):
    """Writing rules a machine can see: shared with check_script.py and the profile's rule packs."""
    if CS.EM_DASH in text or CS.EN_DASH in text or CS.SPACED_HYPHEN.search(text):
        r.err(where, "a dash; use a comma, colon or full stop")
    if re.search(r"\d", text):
        r.err(where, "a digit; numbers are spelled as spoken")
    if CS.CONTRAST.search(text):
        r.err(where, "a 'not X but Y' contrast")
    if CS.EVAL_BANNED.search(text):
        r.err(where, "evaluative filler")
    if CS.ARROWS.search(text):
        r.err(where, "an arrow glyph")
    for name, hit in NR.scan_packs(text, prof.get("rule_packs") or []):
        r.err(where, f"{name}: ...{hit}...")
    if CS.SYMBOLS.search(text):
        r.warn(where, "a symbol a voice may read oddly; write the words")


def check(doc, prof=None, schema=None):
    S = schema or load_schema()
    L = S["limits"]
    r = Result()
    prof = prof or {}
    if not isinstance(doc, dict) or doc.get("schema") != S["schema"]:
        r.err("document", f"schema must be '{S['schema']}'")
        return r
    idre = re.compile(S["id_pattern"])
    video = doc.get("video") or {}
    for k in ("id", "title", "running_example"):
        if not str(video.get(k) or "").strip():
            r.err("video", f"'{k}' is required")
    terms = [str(t).lower() for t in (video.get("example_terms") or [])]
    if not terms:
        r.warn("video", "example_terms is empty, so the concept-first check on the presenter intro cannot run")

    # ---- presenter intro ---------------------------------------------------------------------------------------------
    pres = (doc.get("presenter") or {}).get("text", "")
    if not str(pres).strip():
        r.err("presenter", "text is required")
    else:
        lo, hi = L["presenter_words"]
        if not lo <= words(pres) <= hi:
            r.warn("presenter", f"{words(pres)} words; the proposed separate format is {lo} to {hi} (pending confirmation)")
        style(pres, "presenter", r, prof)
        hit = [t for t in terms if re.search(rf"\b{re.escape(t)}", pres.lower())]
        if hit:
            r.err("presenter", f"names the case ({', '.join(hit)}) before the concept; the intro is concept first and standalone")
        if re.search(r"(?i)\bin this (segment|video|lesson|module)\b|\bwe(?:'|\u2019)ll (cover|look at|learn)\b", pres):
            r.warn("presenter", "announces an agenda; the goal belongs in the first teaching scene, once")
        r.review("presenter", "reads as a plain-language reason to care, with a familiar object, and stands alone without the rest of the video")

    # ---- scenes --------------------------------------------------------------------------------------------------------
    scenes = doc.get("scenes") or []
    cap = (prof.get("limits") or {}).get("content_scenes_max")
    if not scenes:
        r.err("scenes", "no scenes")
    if cap and len(scenes) > cap:
        r.err("scenes", f"{len(scenes)} teaching scenes; the cap is {cap}")
    seen_cues, seen_scenes, openings, defined = set(), set(), {}, {}
    main_words = main_planned = 0.0
    n_scenes = len(scenes)
    for si, sc in enumerate(scenes, 1):
        sid = str(sc.get("id") or "")
        w = f"scene {sid or si}"
        for k in S["scene_required_fields"]:
            if k not in sc or (k != "cues" and not str(sc.get(k) or "").strip()):
                r.err(w, f"'{k}' is required")
        if not idre.match(sid) or sid in seen_scenes:
            r.err(w, "id must be unique, stable and match " + S["id_pattern"])
        seen_scenes.add(sid)
        if str(sc.get("layout") or "").lower() in S["forbidden_scene_layouts"]:
            r.err(w, f"layout '{sc['layout']}' is a standalone frame scene; schema mode has no cover, agenda, summary or landing scene "
                     "(use title_treatment: true inside a teaching scene)")
        t = str(sc.get("title") or "").lower()
        if any(x in t for x in S["second_recap_titles"]):
            r.err(w, f"title '{sc.get('title')}' reads as a second recap; the only recap is the separate 'Key Takeaways' outro")
        if sc.get("concrete") and len(str(sc.get("concrete_reason") or "").strip()) < 10:
            r.err(w, "concrete: true needs a documented concrete_reason (why no separate `show` cue)")
        for term in sc.get("defines") or []:
            defined.setdefault(str(term).lower(), []).append(sid)
        cues = sc.get("cues") or []
        if len(cues) < L["scene_min_cues"]:
            r.err(w, f"{len(cues)} cues; at least {L['scene_min_cues']}")
        scene_words = planned = 0.0
        moves = []
        for ci, q in enumerate(cues, 1):
            cid = str(q.get("id") or "")
            cw = f"{w}, cue {cid or ci}"
            for k in S["cue_required_fields"]:
                if k not in q or not str(q.get(k) if q.get(k) is not None else "").strip():
                    r.err(cw, f"'{k}' is required")
            if not idre.match(cid) or cid in seen_cues:
                r.err(cw, "id must be unique in the video, stable and match " + S["id_pattern"])
            seen_cues.add(cid)
            text = str(q.get("text") or "")
            nw, ns = words(text), len(sentences(text))
            lo, hi = L["cue_words"]
            if text and not lo <= nw <= hi:
                r.err(cw, f"{nw} words; a cue runs {lo} to {hi} and is never cut to fit a subtitle limit")
            lo, hi = L["cue_sentences"]
            if text and not lo <= ns <= hi:
                r.err(cw, f"{ns} sentences; {lo} to {hi}")
            mv = q.get("move")
            if mv not in S["moves"]:
                r.err(cw, f"move '{mv}' is not one of {S['moves']}")
            moves.append(mv)
            anc = str(q.get("anchor") or "").strip()
            if anc:
                lo, hi = L["anchor_words"]
                if not lo <= words(anc) <= hi:
                    r.err(cw, f"anchor is {words(anc)} words; {lo} to {hi}")
                n = len(re.findall(re.escape(anc.lower()), text.lower()))
                if n != 1:
                    r.err(cw, f"anchor '{anc}' occurs {n} times in the cue text; a precise anchor occurs exactly once")
            try:
                dur = float(q.get("dur"))
                fl = floor_secs(text, L)
                need = ceil1(fl * L["duration"]["dense_factor"]) if sc.get("dense") else fl
                if dur + 1e-9 < fl:
                    r.err(cw, f"dur {dur} is below the floor {fl} (words / 2.4 + 0.3)")
                elif dur + 1e-9 < need:
                    r.warn(cw, f"dur {dur} is below {need}, the floor with the extra time a dense scene needs")
                planned += dur
            except (TypeError, ValueError):
                r.err(cw, "dur must be a number of seconds")
            style(text, cw, r, prof)
            scene_words += nw
            cue_frames = CAP.frames_for_cue(cid or f"c{ci}", text, L["caption_max_chars"])
            for prob in CAP.check_frames([{"id": cid, "text": text, "frames": cue_frames}], L["caption_max_chars"]):
                r.err(cw, prob)
            for f in cue_frames:
                if f["overlong"]:
                    r.warn(cw, f"a single word of {len(f['text'])} characters cannot be split; it stays whole in frame {f['id']}")
        if cues:
            if moves[0] != "ground":
                r.err(w, "the first cue must be `ground`")
            if moves[-1] != "follow":
                r.err(w, "the last cue must be `follow`")
            if "deliver" not in moves:
                r.err(w, "at least one `deliver` cue")
            if "show" not in moves and not sc.get("concrete"):
                r.err(w, "no `show` cue; add one, or set concrete: true with a documented concrete_reason")
            first = " ".join(re.findall(r"\w+", str(cues[0].get("text") or "").lower())[:5])
            if first in openings:
                r.err(w, f"opens with the same five words as scene {openings[first]}")
            openings.setdefault(first, sid)
        if scene_words < L["scene_min_words"]:
            r.err(w, f"{int(scene_words)} words; a main teaching scene carries at least {L['scene_min_words']}")
        d = L["duration"]
        scene_planned = d["pad_before"] + planned + d["gap_seconds"] * max(0, len(cues) - 1) + d["pad_after"]
        r.planned[sid] = round(scene_planned, 1)
        m = sc.get("measured")
        if m is not None:
            if not isinstance(m, dict) or not m.get("source") or not isinstance(m.get("seconds"), (int, float)):
                r.err(w, "measured needs numeric seconds and a source; an unsourced figure is an estimate, not a measurement")
            else:
                r.measured[sid] = float(m["seconds"])
        main_words += scene_words
        main_planned += scene_planned
        # bridges
        if si < n_scenes:
            last = str(cues[-1].get("text") or "") if cues else ""
            qs = [s for s in sentences(last) if s.rstrip().endswith("?")]
            if not qs:
                r.err(w, "a non-final scene ends with a question the next scene answers; its last cue asks none")
            else:
                r.review(w, f"does scene {scenes[si].get('id') or si + 1} answer: \"{qs[-1][:90]}\"?")
        else:
            if cues and str(cues[-1].get("text") or "").rstrip().endswith("?"):
                r.warn(w, "the last scene ends on a question")
            r.review(w, "the final scene resolves the lesson: the learner leaves with a decision they could make")
        if sc.get("concrete"):
            r.review(w, f"concrete explanation without a separate show cue: {str(sc.get('concrete_reason'))[:80]}")
        r.review(w, "every term used is defined before it is used, in this lesson, even if the presenter also named it")
    for term, where in defined.items():
        if len(where) > 1:
            r.warn("definitions", f"'{term}' is defined in more than one scene ({', '.join(where)}): a double definition")

    # ---- outro -----------------------------------------------------------------------------------------------------------
    out = doc.get("outro") or {}
    if out.get("title") != L["outro_title"]:
        r.err("outro", f"title must be exactly '{L['outro_title']}', not '{out.get('title')}'")
    ot = str(out.get("text") or "")
    if not ot.strip():
        r.err("outro", "text is required")
    else:
        lo, hi = L["outro_words"]
        if not lo <= words(ot) <= hi:
            r.warn("outro", f"{words(ot)} words; the proposed separate format is {lo} to {hi} (pending confirmation)")
        style(ot, "outro", r, prof)
    r.review("outro", "introduces nothing new and repeats no earlier recap; the Content team's bottom-right PIP space stays clear")

    # ---- duration: planned and measured stay apart --------------------------------------------------------------------
    d = L["duration"]
    pw, ow = words(pres), words(ot)
    pres_planned = ceil1(pw / d["words_per_second"] + d["fixed_seconds"])
    out_planned = ceil1(ow / d["words_per_second"] + d["fixed_seconds"])
    rep = {"main_words": int(main_words), "presenter_words": pw, "outro_words": ow,
           "planned_main_minutes": round(main_planned / 60, 2),
           "planned_assembled_minutes": round((main_planned + pres_planned + out_planned) / 60, 2),
           "by_pace": {}, "measured_main_minutes": round(sum(r.measured.values()) / 60, 2) if len(r.measured) == n_scenes and n_scenes else None,
           "measured_note": "recorded only where every scene carries measured seconds and a source; never inferred from the plan"}
    for wpm in L["planning_wpm"]:
        rep["by_pace"][str(wpm)] = {"main_minutes": round(main_words / wpm, 2), "assembled_minutes": round((main_words + pw + ow) / wpm, 2)}
    r.report = rep
    mins = L["runtime_minutes"]
    lowest_main = min(v["main_minutes"] for v in rep["by_pace"].values())
    highest_asm = max(v["assembled_minutes"] for v in rep["by_pace"].values())
    for label, val in (("planned main", rep["planned_main_minutes"]), ("planned assembled", rep["planned_assembled_minutes"])):
        if val > mins["ceiling"]:
            r.err("runtime", f"{label} is {val} minutes, above the {mins['ceiling']} minute ceiling: propose a split")
        elif val > mins["advise"]:
            r.warn("runtime", f"{label} is {val} minutes, above the advised {mins['advise']}")
    if rep["planned_main_minutes"] < mins["speech_minimum"]:
        r.warn("runtime", f"planned main speech is {rep['planned_main_minutes']} minutes, below the guide's {mins['speech_minimum']} minute minimum "
                          "(script-design-principles.md rule 1); never pad developed prose to fill it")
    if highest_asm > mins["advise"]:
        r.warn("runtime", f"at the slowest planning pace the assembled video is {highest_asm} minutes, above the advised {mins['advise']}")
    if (prof.get("limits") or {}).get("segment_minutes", [None])[0] == 0:
        r.review("runtime", f"BASELINE CONFLICT (overrides.md O4, open): the profile sets no floor, the guide sets {mins['speech_minimum']} minutes of speech; "
                            "a person decides which baseline and runtime scope apply before sign-off")
    return r


def load_doc(path):
    p = Path(path)
    t = p.read_text(encoding="utf-8-sig")
    return json.loads(t) if p.suffix.lower() == ".json" else yaml.safe_load(t)


def report_text(r):
    out = []
    for lab, items in (("ERROR ", r.errors), ("WARN  ", r.warns), ("REVIEW", r.reviews)):
        out += [f"{lab} {x}" for x in items]
    rep = getattr(r, "report", None)
    if rep:
        out.append("")
        out.append("PLANNED timing (from each cue's dur; plan only): main %.2f min, assembled %.2f min" %
                   (rep["planned_main_minutes"], rep["planned_assembled_minutes"]))
        for wpm, v in rep["by_pace"].items():
            out.append(f"  at {wpm} wpm (word count): main {v['main_minutes']} min, assembled {v['assembled_minutes']} min")
        out.append("MEASURED timing: " + (f"main {rep['measured_main_minutes']} min" if rep["measured_main_minutes"] is not None
                                          else "none recorded (a voiced build supplies it; the plan is never used in its place)"))
    out.append(f"fde_narration: {len(r.errors)} error(s), {len(r.warns)} warning(s), {len(r.reviews)} item(s) for human review. "
               "This checks structure and rules a machine can see; it approves nothing.")
    return "\n".join(out)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("file")
    ap.add_argument("--profile", default="fde")
    a = ap.parse_args(argv)
    try:
        prof = load(a.profile)
    except ProfileError as e:
        sys.exit(f"PROFILE ERROR: {e}")
    r = check(load_doc(a.file), prof)
    print(report_text(r))
    return 1 if r.errors else 0


if __name__ == "__main__":
    sys.exit(main())
