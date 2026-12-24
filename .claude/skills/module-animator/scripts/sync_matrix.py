#!/usr/bin/env python3
"""Narration-to-animation synchronization matrix for one built, voiced segment.

    python .claude/skills/module-animator/scripts/sync_matrix.py <segment folder> [<out.md>]

Loads Segment{N}_video.html in headless Chromium and reads two things from the page itself:
  window.getTimeline()   the voiced timeline the viewer actually sees (scene and subtitle-line start and end times);
  window.__SYNC__        the segment's anchor table, {sceneId: {element: [lineIndex, 'anchor words', enterSeconds, nudge?]}},
                         which scenes.js publishes (see references/animation-patterns.md, "Word anchors").
For every anchored element it compares the moment the element starts to land with the moment the Edge voice really
spoke the anchor word (the word timestamps cached by the build, chosen by the same key the build uses), and reports the
drift. Tolerance 0.6 s.

It also checks the media, scene by scene:
  - no subtitle line ends after its scene's media ends (subtitles beyond the media duration): FAIL;
  - the last spoken word starts before the scene's audio ends (truncated audio): FAIL;
  - trailing silence after the last word over 2.5 s: WARN (CHECK).

Writes a Markdown matrix (default <segment>/Segment{N}_sync_matrix.md). Exit 1 on any FAIL or page error, 2 when the page
has no voice or no __SYNC__ table: estimated timing is never reported as verified.
"""
import asyncio
import hashlib
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "pipelines"))
import generate_scene_video as G  # noqa: E402

TOL = 0.6
TRAIL = 2.5


def norm(w):
    return re.sub(r"[^a-z0-9']", "", w.lower().replace("\u2019", "'"))


def mmss(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


async def grab(html):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(html.as_uri() + "?export")
        try:
            await pg.wait_for_function("window.__ready === true", timeout=120000)
        except Exception:
            await pg.wait_for_timeout(1500)
        tl = await pg.evaluate("window.getTimeline()")
        sync = await pg.evaluate("window.__SYNC__ || null")
        await b.close()
        return tl, sync, errs


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    seg = Path(sys.argv[1]).resolve()
    script = json.loads((seg / "scenes" / "script.json").read_text(encoding="utf-8-sig"))
    n = int(script.get("segment") or re.sub(r"\D", "", seg.name) or 0)
    html = seg / f"Segment{n}_video.html"
    out = Path(sys.argv[2]) if len(sys.argv) > 2 else seg / f"Segment{n}_sync_matrix.md"
    vfile = seg / "scenes" / "voice.json"
    if not vfile.is_file():
        print("no scenes/voice.json: the segment was built without voice; synchronization cannot be verified")
        sys.exit(2)
    voice = json.loads(vfile.read_text(encoding="utf-8"))
    cache = seg / "_build" / "scenes" / "voice-edge"
    spoken_form = G.make_spoken(script.get("pronounce") or {})
    pron = {k.lower(): v for k, v in (script.get("pronounce") or {}).items()}

    def words_for(si, sc):
        """The word timestamps of the voice the page carries: same key as edge_voice.py."""
        text = " ".join(spoken_form(q["text"]) for q in sc["cues"])
        key = hashlib.sha256(json.dumps(["edge", [voice["voice"], voice["rate"]], text]).encode()).hexdigest()[:16]
        f = cache / f"scene{si:02d}-{key}.words.json"
        return json.loads(f.read_text(encoding="utf-8")) if f.is_file() else None

    tl, sync, errs = asyncio.run(grab(html))
    if not sync:
        print("the page publishes no window.__SYNC__ table; anchors cannot be measured")
        sys.exit(2)
    beats = {s["id"]: [q.get("beat", "") for q in s["cues"]] for s in script["scenes"]}
    titles = {s["id"]: s.get("title", s["id"]) for s in script["scenes"]}
    rows, media, fails, checks = [], [], 0, 0
    for si, sc in enumerate(tl["scenes"], 1):
        sid = sc["id"]
        vs = voice["scenes"].get(sid)
        spec_sc = next(s for s in script["scenes"] if s["id"] == sid)
        words = words_for(si, spec_sc) if vs else None
        # ---- media checks
        scene_end = sc["start"] + sc["dur"]
        last_end = max(c["end"] for c in sc["cues"])
        st = "OK"
        notes = []
        if last_end > scene_end + 0.05:
            st = "FAIL"; notes.append(f"subtitle ends {last_end - scene_end:.2f} s after the scene media")
        if vs and words:
            last_word = words[-1]["start"]
            if last_word > vs["seconds"] - 0.1:
                st = "FAIL"; notes.append("last word starts at the very end of the audio (truncated?)")
            trail = vs["seconds"] - last_word
            if trail > TRAIL:
                st = "CHECK" if st == "OK" else st; notes.append(f"{trail:.1f} s of audio after the last word starts")
        else:
            st = "CHECK" if st == "OK" else st; notes.append("no voice or word timestamps for this scene")
        if st == "FAIL": fails += 1
        if st == "CHECK": checks += 1
        media.append((si, sid, sc["dur"], vs["seconds"] if vs else None, len(sc["cues"]), st, "; ".join(notes)))
        # ---- anchors
        table = sync.get(sid, {})
        vstarts = vs["starts"] if vs else []

        def order(kv):
            a = kv[1]
            return (a[0], sc["cues"][a[0]]["text"].lower().find(str(a[1]).lower()) if a[0] < len(sc["cues"]) else 0)
        for name, a in sorted(table.items(), key=order):
            li, word, dur = a[0], str(a[1]), a[2]
            nudge = a[3] if len(a) > 3 else 0
            if li >= len(sc["cues"]):
                rows.append((si, sid, 0, li + 1, "(no such line)", word, name, dur, None, None, "FAIL (line index)", ""))
                fails += 1
                continue
            cue = sc["cues"][li]
            text = cue["text"]
            k = text.lower().replace("\u2019", "'").find(word.lower())
            status = "OK"
            if k < 0:
                status, k = "FAIL (anchor word not in line)", 0
            ln = cue["end"] - cue["start"]
            enter = cue["start"] + max(0.0, (k / max(1, len(text))) * ln - 0.12 + nudge)
            spoken = None
            if words and li < len(vstarts):
                lo = vstarts[li]
                hi = vstarts[li + 1] if li + 1 < len(vstarts) else 1e9
                first = word.split()[0]
                target = norm(pron.get(first.lower(), first).split()[0])
                nth = sum(1 for m in re.finditer(r"\S+", text[:k]) if norm(m.group()) == target)
                seen = 0
                for w in words:
                    if lo - 0.35 <= w["start"] < hi and norm(w["word"]).startswith(target):
                        if seen == nth:
                            spoken = cue["start"] + (w["start"] - lo)
                            break
                        seen += 1
            drift = None if spoken is None else enter - spoken
            if status == "OK":
                if spoken is None:
                    status = "CHECK (word not found in voice timestamps)"
                    checks += 1
                elif abs(drift) > TOL:
                    status = f"FAIL (drift over {TOL} s)"
            if status.startswith("FAIL"):
                fails += 1
            rows.append((si, sid, enter, li + 1, text, word + (f" (nudge {nudge:+.1f} s)" if nudge else ""), name, dur,
                         spoken, drift, status, beats.get(sid, [""] * 999)[li]))

    big = sorted((r for r in rows if r[9] is not None), key=lambda r: -abs(r[9]))[:10]
    L = [f"# Narration-to-animation synchronization matrix: Segment {n}", "",
         "Generated from the built page by `.claude/skills/module-animator/scripts/sync_matrix.py`, not typed. For every animated element: the "
         "subtitle line and the anchor word it is tied to, the moment the element starts to land (page time), the moment the "
         "voice actually speaks the anchor word (Edge word timestamps of the voice embedded in the page), and the difference. "
         f"Tolerance: {TOL} s. Elements land about 0.1 s before their word on purpose, so the eye arrives with the ear.", "",
         f"Page: `{html.name}`. Total runtime {mmss(tl['total'])}. Anchors checked: {len(rows)}. FAIL: {fails}. CHECK: {checks}. "
         f"Page script errors: {len(errs)}.", "",
         "## Media checks by scene", "",
         "Subtitle lines must end inside their scene's media; the last word must start before the audio ends; trailing "
         f"silence over {TRAIL} s is flagged.", "",
         "| Scene | Id | Scene length (s) | Voice audio (s) | Lines | Status | Notes |", "|---|---|---|---|---|---|---|"]
    for si, sid, d, a, nl, st, nt in media:
        L.append(f"| {si} | {sid} | {d:.1f} | {a if a is not None else 'n/a'} | {nl} | {st} | {nt} |")
    L += ["", "## Largest drifts (listen to these first)", "", "| Lands at | Scene | Element | Anchor | Drift (s) |", "|---|---|---|---|---|"]
    for r in big:
        L.append(f"| {mmss(r[2])} | {r[0]} | `{r[6]}` | {r[5]} | {r[9]:+.2f} |")
    cur = None
    for r in rows:
        si, sid, enter, ln, text, word, name, dur, spoken, drift, status, beat = r
        if sid != cur:
            cur = sid
            L += ["", f"## Scene {si}: {titles.get(sid, sid)}", "",
                  "| Lands at | Line | Subtitle line | Anchor word | Element | Enter (s) | Spoken at | Drift (s) | Status | Beat for this line |",
                  "|---|---|---|---|---|---|---|---|---|---|"]
        sp = mmss(spoken) if spoken is not None else "n/a"
        dr = f"{drift:+.2f}" if drift is not None else "n/a"
        L.append(f"| {mmss(enter)} | {ln} | {text.replace('|', '/')} | {word} | `{name}` | {dur} | {sp} | {dr} | {status} | {str(beat).replace('|', '/')} |")
    out.write_text("\n".join(L) + "\n", encoding="utf-8")
    print(f"anchors {len(rows)}  fail {fails}  check {checks}  page errors {len(errs)}  total {mmss(tl['total'])}  -> {out}")
    for e in errs[:5]:
        print("page error:", e)
    sys.exit(1 if fails or errs else 0)


if __name__ == "__main__":
    main()
