#!/usr/bin/env python3
"""captions.py: derive subtitle caption frames from authored narration cues. Pure functions, no I/O, no voice.

In the fde-narration-1 schema a *cue* is an authored unit of 15 to 60 words with a stable ID, a move, a beat and a phrase
anchor. A *caption frame* is one displayed subtitle piece of at most 70 characters, derived from a cue:

  - the frames of a cue, joined with single spaces, equal the cue's spoken text exactly and in order;
  - a cue is never cut to satisfy the 70 character limit; only the frames are, and a single word longer than 70 characters
    stays whole in its own frame and is flagged `overlong` (never silently truncated);
  - every frame carries its parent cue ID and a position inside the cue as two fractions, `f0` and `f1`, of the cue's own
    time span. The preview player and the exporter both place a frame at cue_start + f * (cue_end - cue_start), so they use
    the same frame timing whenever they use the same cue span;
  - `timing` says where the fractions came from: "measured" when the frame's first word was matched to a word boundary the
    speech service reported, otherwise "estimated" (proportional to characters). Estimated timing is never reported as
    verified and `release_blockers` refuses it.
"""
import difflib
import re

MAXCH = 70
SENTENCE_END = (".", "!", "?")
CLAUSE_END = (",", ";", ":")


def norm_ws(text):
    return " ".join(str(text).split())


def _break_cost(tok):
    t = tok.rstrip("\u201d\u2019\"')]")
    if t.endswith(SENTENCE_END):
        return 0.0
    if t.endswith(CLAUSE_END):
        return 1.0
    return 3.5


def split_frames(text, maxch=MAXCH):
    """Split spoken text into the fewest frames of at most `maxch` characters, breaking at sentence ends, then clause
    punctuation, then any word. Returns the list of frame strings. Never alters, drops or reorders a word."""
    toks = norm_ws(text).split()
    n = len(toks)
    if not n:
        return []
    inf = float("inf")
    best, prev = [inf] * (n + 1), [0] * (n + 1)
    best[0] = 0.0
    for j in range(1, n + 1):
        for i in range(j - 1, -1, -1):
            seg = " ".join(toks[i:j])
            if len(seg) > maxch and j - i > 1:
                break                                          # more words to the left only make it longer
            fill = (maxch - min(len(seg), maxch)) / maxch
            cost = best[i] + 6.0 + (0.0 if j == n else _break_cost(toks[j - 1])) + 3.0 * fill * fill
            if cost < best[j]:
                best[j], prev[j] = cost, i
    out, j = [], n
    while j:
        i = prev[j]
        out.append(" ".join(toks[i:j]))
        j = i
    return out[::-1]


def frames_for_cue(cue_id, text, maxch=MAXCH):
    """Estimated frames for one cue: [{id, parent, text, f0, f1, timing, overlong}]. Fractions are proportional to characters."""
    parts = split_frames(text, maxch)
    total = sum(len(p) for p in parts) or 1
    out, cum = [], 0
    for k, p in enumerate(parts, 1):
        out.append({"id": f"{cue_id}.f{k}", "parent": cue_id, "text": p,
                    "f0": round(cum / total, 4), "f1": round((cum + len(p)) / total, 4),
                    "timing": "estimated", "overlong": len(p) > maxch})
        cum += len(p)
    return out


def _tokens(t):
    t = str(t).lower().replace("\u2019", "'").replace("\u2018", "'")
    return re.findall(r"[a-z0-9]+(?:'[a-z]+)?", t)


def measure_scene(cues, words, cue_bounds, tokens_fn=_tokens):
    """Place every frame of every cue of ONE scene against the speech service's word boundaries.

    cues:        [{"id", "text", "frames": [...]}], in spoken order.
    words:       [{"word", "start"}], the boundaries for the whole scene's audio, in seconds.
    cue_bounds:  [(start, end)] of each cue inside that same audio, seconds; end > start.
    Returns the same cue list with each frame's f0, f1 and timing updated. A frame whose first word was matched directly is
    "measured". A frame with no matched word is interpolated between its neighbours and stays "estimated".
    """
    flat = [(ci, fi, tokens_fn(f["text"])) for ci, c in enumerate(cues) for fi, f in enumerate(c["frames"])]
    script_toks = [t for _, _, toks in flat for t in toks]
    heard = [(tokens_fn(w["word"]) or [""])[0] for w in words]
    sm = difflib.SequenceMatcher(a=script_toks, b=heard, autojunk=False)
    m = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            m[blk.a + k] = blk.b + k
    starts, direct, idx = [], [], 0
    for _, _, toks in flat:
        t = next((words[m[j]]["start"] for j in range(idx, idx + len(toks)) if j in m and j == idx), None)
        starts.append(t)
        direct.append(t is not None)
        idx += len(toks)
    for i, t in enumerate(starts):                             # interpolate frames whose first word was not matched
        if t is None:
            p = next((k for k in range(i - 1, -1, -1) if starts[k] is not None), None)
            q = next((k for k in range(i + 1, len(starts)) if starts[k] is not None), None)
            a_t = starts[p] if p is not None else cue_bounds[flat[i][0]][0]
            b_t = starts[q] if q is not None else cue_bounds[-1][1]
            a_i, b_i = (p if p is not None else -1), (q if q is not None else len(starts))
            starts[i] = a_t + (b_t - a_t) * (i - a_i) / (b_i - a_i)
    pos = 0
    for ci, c in enumerate(cues):
        s0, e0 = cue_bounds[ci]
        span = max(e0 - s0, 1e-6)
        n_f = len(c["frames"])
        local = starts[pos:pos + n_f]
        local[0] = s0                                           # the first frame opens with its cue, exactly
        for k in range(1, n_f):                                 # monotonic, inside the cue
            local[k] = min(max(local[k], local[k - 1] + 0.05), e0 - 0.05)
        for k, f in enumerate(c["frames"]):
            f["f0"] = round((local[k] - s0) / span, 4)
            f["f1"] = round(((local[k + 1] if k + 1 < n_f else e0) - s0) / span, 4)
            f["timing"] = "measured" if direct[pos + k] else "estimated"
        pos += n_f
    return cues


def apply_scene_measurement(cues, words, starts, length, tokens_fn=_tokens):
    """The one place a scene's frames are placed against word boundaries. Both the page's voice step (edge_voice.py) and the
    exporter (generate_scene_video.py) call this with the same words, the same cue `starts` and the same audio length, so the
    frames cannot drift apart. Cue k spans [starts[k], starts[k+1]) of the scene audio; the first cue opens at 0."""
    bounds = [(starts[k], starts[k + 1] if k + 1 < len(starts) else length) for k in range(len(cues))]
    bounds[0] = (0.0, bounds[0][1])
    return measure_scene(cues, words, bounds, tokens_fn)


def frame_times(frame, cue_start, cue_end):
    """Absolute (start, end) of a frame given its cue's laid-out span. Shared by the preview player and the exporter."""
    span = cue_end - cue_start
    return cue_start + frame["f0"] * span, cue_start + frame["f1"] * span


def srt_time(t):
    ms = round(t * 1000)
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def to_srt(items):
    """items: [(start, end, text)] in time order -> SRT text."""
    lines = []
    for k, (s, e, t) in enumerate(items, 1):
        lines += [str(k), f"{srt_time(s)} --> {srt_time(e)}", t, ""]
    return "\n".join(lines)


def check_frames(cues, maxch=MAXCH):
    """Problems with derived frames: text not preserved, order, length, missing parent IDs. Empty list means sound."""
    bad = []
    for c in cues:
        joined = " ".join(f["text"] for f in c["frames"])
        if norm_ws(joined) != norm_ws(c["text"]):
            bad.append(f"cue {c['id']}: frames do not reproduce the cue text exactly")
        ids = [f["id"] for f in c["frames"]]
        if len(set(ids)) != len(ids):
            bad.append(f"cue {c['id']}: duplicate frame IDs")
        last = -1.0
        for f in c["frames"]:
            if f.get("parent") != c["id"]:
                bad.append(f"frame {f['id']}: parent is {f.get('parent')!r}, expected {c['id']!r}")
            if len(f["text"]) > maxch and not f.get("overlong"):
                bad.append(f"frame {f['id']}: {len(f['text'])} characters and not flagged overlong")
            if f["f0"] < last - 1e-9 or f["f1"] < f["f0"]:
                bad.append(f"frame {f['id']}: times run backwards")
            last = f["f0"]
    return bad


def release_blockers(frames):
    """Frames whose timing is not measured cannot pass a release check."""
    est = [f["id"] for f in frames if f.get("timing") != "measured"]
    return [f"{len(est)} caption frame(s) carry estimated, unverified timing (first: {est[0]})"] if est else []
