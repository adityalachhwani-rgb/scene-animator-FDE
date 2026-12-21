/* FDE Week 1, Video 6: Why a Fluent Answer Can Still Be Wrong.
 *
 * Synchronization model (as the Video 1 pilot): every visual element is anchored to the subtitle line that speaks
 * about it AND to the word in that line that names it. SYNC is the single table of anchors:
 * name -> [line index (0-based), anchor words, enter seconds, nudge?]. at() turns the word's position in the line into
 * a time inside that line's real voiced duration. The table is exposed as window.__SYNC__ for sync_matrix.py.
 * Rules: SKILL.md "scenes.js API"; references/animation-patterns.md. update() is a pure function of h.t.
 *
 * Running example (illustrative, hypothetical): the model's summary of the insurer's claims handling, four atomic
 * facts, and a four-fact gold set, checked in both directions in scene 7. Scenes 1, 4, 6, 7, 8 and 9 reuse the same sentences.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ sync helpers (from the pilot) */
  const lc = v => String(v || '').toLowerCase().replace(/\u2019/g, "'");
  function at(h, i, word, nudge) {
    const c = h.cue(i), t = lc(c.q && c.q.text);
    let k = word ? t.indexOf(lc(word)) : 0;
    if (k < 0) k = 0;
    const frac = t.length ? k / t.length : 0;
    return Math.max(0, frac * c.dur - 0.12 + (nudge || 0)) * (c.speed || 1);
  }
  function P(h, T, name, e) {
    const a = T[name];
    if (!a) return 1;
    return h.seg(a[0], at(h, a[0], a[1], a[3]), a[2] === undefined ? 0.6 : a[2], e || 'out');
  }
  // Phase change anchored on `name`: the old phase fades out over 0.35 s, the new one fades in after it.
  function gone(h, T, name) { const a = T[name]; return 1 - h.seg(a[0], at(h, a[0], a[1], a[3]), 0.35, 'inOut'); }
  function phaseIn(h, T, name) { const a = T[name]; return h.seg(a[0], at(h, a[0], a[1], a[3]) + 0.4, 0.5, 'out'); }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  /* ------------------------------------------------------------------ drawing helpers (template kit) */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh + (o.dy || 0),
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g, anchor: o.anchor }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent, sw: o.sw
    });
  }
  function txt(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor || 'start', parent: o.parent });
  }
  function caption(h, s, o = {}) {
    return h.label(s, o.x || 100, o.y || 1000, { size: 22, weight: 500, color: C.grey, anchor: 'start', parent: o.parent });
  }
  function wrap(s, n) {
    const out = []; let cur = '';
    s.split(' ').forEach(w => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
    if (cur) out.push(cur);
    return out;
  }
  function para(h, s, x, y, n, o = {}) {        // a wrapped sentence, left-aligned unless o.anchor
    const g = h.group(o.parent), size = o.size || 26, lh = o.lh || size * 1.32;
    wrap(s, n).forEach((l, i) => h.label(l, x, y + i * lh, { size, weight: o.weight || 500, color: o.color || C.ink, anchor: o.anchor || 'start', parent: g }));
    return g;
  }
  function numChip(h, cx, cy, n, o = {}) {
    const g = h.group(o.parent);
    h.circle(cx, cy, o.r || 30, { fill: o.fill || C.navy, shadow: true, parent: g });
    h.label(String(n), cx, cy + 1, { size: o.size || 26, weight: 700, color: C.white, parent: g });
    return g;
  }
  function page(h, cx, cy, sc, o = {}) {
    const g = h.group(o.parent), w = 64 * sc, hh = 84 * sc;
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 8 * sc, fill: C.white, stroke: o.stroke || C.blue, 'stroke-width': 4 * sc, filter: 'url(#gl-soft)' }, g);
    for (let k = 0; k < 4; k++) {
      const yy = cy - hh / 2 + 16 * sc + k * 15 * sc;
      h.el('rect', { x: cx - w / 2 + 10 * sc, y: yy - 3 * sc, width: (k === 3 ? 22 : 42) * sc, height: 6 * sc, rx: 3 * sc, fill: o.line || C.tint3 }, g);
    }
    return g;
  }
  function padlock(h, cx, cy, sc, parent) {
    const g = h.group(parent);
    h.el('path', { d: `M${cx - 18 * sc},${cy - 6 * sc} v${-14 * sc} a${18 * sc},${18 * sc} 0 0 1 ${36 * sc},0 v${14 * sc}`, fill: 'none', stroke: C.navy, 'stroke-width': 7 * sc }, g);
    h.el('rect', { x: cx - 30 * sc, y: cy - 8 * sc, width: 60 * sc, height: 46 * sc, rx: 9 * sc, fill: C.navy }, g);
    h.el('circle', { cx, cy: cy + 13 * sc, r: 6 * sc, fill: C.white }, g);
    return g;
  }
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }
  function into(parent, el) { parent.appendChild(el); return el; }
  // A label pill with a semantic badge: kind ok / stop / warn, or 'nf' for not found (navy, no semantic colour).
  function verdict(h, cx, cy, text, kind, parent, ww) {
    const g = h.group(parent), w = ww || 204, col = kind === 'ok' ? C.green : kind === 'stop' ? C.red : kind === 'warn' ? C.yellow : C.navy;
    h.card(cx, cy, w, 52, { r: 26, fill: C.white, stroke: col, sw: 4, shadow: false, parent: g });
    if (kind === 'nf') h.circle(cx - w / 2 + 28, cy, 14, { fill: 'none', stroke: C.navy, sw: 4, parent: g });
    else into(g, h.badge(cx - w / 2 + 28, cy, kind, 16));
    h.label(text, cx - w / 2 + 50, cy + 1, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: g });
    return g;
  }
  // A fact box: rounded rect with a left-aligned sentence (one line).
  function factBox(h, cx, cy, w, s, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, w, o.hh || 84, { r: 16, fill: o.fill || C.white, stroke: o.stroke || C.tint2, sw: o.sw || 2, shadow: o.shadow, parent: g });
    if (s) h.label(s, cx - w / 2 + 26, cy + 1, { size: o.size || 26, weight: 600, color: o.color || C.ink, anchor: 'start', parent: g });
    return g;
  }

  // The running example: the model's summary (one statement per line) and the gold set (illustrative).
  const STMT = ['Claims are logged when a loss is first reported.', 'A handler checks the policy cover,',
    'and the claims manager approves every payment.', 'Every claim is also reviewed by a fraud panel.'];
  const FACT = ['Claims are logged when a loss is first reported.', 'A handler checks the policy cover.',
    'The claims manager approves every payment.', 'Every claim is reviewed by a fraud panel.'];
  const GOLD = ['Claims are logged when a loss is first reported.', 'A handler checks the policy cover.',
    'Handlers approve payments up to their own limit.', 'The handler requests missing documents.'];

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      card: [0, 'summary', .7], ill: [0, 'illustrative', .5, 0.35], sents: [0, 'three sentences', .8, 0.25], under: [1, 'four statements', .9],
      q: [2, 'acts', .6], c1: [3, 'correct', .5, -0.45], c2: [3, 'wrong', .5, -0.5], c3: [4, 'unsupported', .5]
    },
    s02: {
      intro: [0, 'that takes', .6], i1: [0, 'exact words', .6], i2: [1, 'two cases', .6], i3: [2, 'split', .6],
      p3: [3, 'both ways', .5], i4: [4, 'limits', .6], spine: [4, 'software testing', 1.0]
    },
    s03: {
      h1: [0, 'hallucination', .5], b1: [1, 'wrong', .6], src: [2, 'survey', .5], slots: [3, 'two kinds', .6, -0.55],
      k1: [4, 'conflict', .6], k2: [5, 'drift', .6], pg: [6, 'material', .5], ring: [7, 'second kind', .5],
      risk: [8, 'stay inside', .5], h2: [9, 'gold set', .5], facts: [9, 'facts', .6], ticks: [10, 'checked', .6],
      b2: [11, 'standard', .6], h3: [12, 'atomic fact', .5], b3: [12, 'one small', .6, 0.5], ex: [13, 'who approves', .6],
      all: [14, 'together', .6]
    },
    s04: {
      sent: [0, 'fraud panel', .6], files: [1, 'files', .6], none: [1, 'never mention', .5], hL: [2, 'likeliest', .5],
      meter: [3, 'fit', .9], fitL: [4, 'usually', .5], tick: [5, 'fits', .5, -0.7], hR: [6, 'truth', .5], person: [7, 'people', .5],
      silent: [8, 'silent', .5, -0.45], plaus: [9, 'plausible', .5], nf: [10, 'allowed', .5], p2: [11, 'confident tone', .6],
      acc: [11, 'accuracy', .6], take: [12, 'guess', .6], known: [13, 'known', .5]
    },
    s05: {
      lab: [0, 'cost', .5], hL: [1, 'february', .5], l0: [2, 'frontier', .5], l1: [3, 'attorney', .5], l2: [4, 'seven', .5],
      l3: [5, 'two real', .5], l4: [6, 'had used', .5, -0.65], l4b: [7, 'not checked', .5], l5: [8, 'one thousand', .5],
      l6: [9, 'maryland', .5], hR: [10, 'south africa', .5], r0: [11, 'withdrew', .5], r1: [12, 'fictitious', .5, -0.3],
      r2: [13, 'generated by ai', .5, -0.8], r3: [14, 'without', .5], r4: [15, 'consequences', .5],
      conf: [17, 'confirmed', .6], concl: [18, 'conclusion', .5], tile: [19, 'verified', .6]
    },
    s06: {
      card: [0, 'summary', .6], hi: [1, 'half right', .5], slot: [2, 'one fact', .5, -0.55], t1: [3, 'logged', .5],
      t2: [4, 'handler', .5], t3: [5, 'claims manager', .5, -0.45], cut: [6, 'either', .7], t4: [7, 'fraud panel', .5],
      p2: [8, 'factscore', .6, -0.45], aff: [9, 'university', .5], frac: [11, 'share', .6], sup: [12, 'supports', .5],
      whole: [13, 'judged whole', .6], one: [14, 'one verdict', .5], chips: [15, 'fact by fact', .6], own: [15, 'its own', .5],
      p3: [16, 'judgment', .6], rv: [17, 'two reviewers', .6], rule: [18, 'write down', .6], tick: [19, 'same way', .5]
    },
    s07: {
      heads: [0, 'gold set', .6], pill: [1, 'four facts', .5], arA: [2, 'answer to the reference', .6], legA: [3, 'three labels', .5],
      r1: [4, 'matches', .6], k1: [5, 'first', .5], r2: [5, 'two match', .6], r3: [6, 'contradicts', .6], g3: [7, 'handlers', .6],
      k3: [8, 'wrong', .5], r4: [9, 'unsupported', .6], k4: [10, 'fraud panel', .5], pB: [11, 'other way', .6],
      rowsB: [12, 'verified fact', .6], legB: [12, 'three labels', .5], f12: [13, 'found', .5], kc: [14, 'contradicted', .5],
      r5: [15, 'not found', .5], k5: [16, 'missing documents', .5], pC: [17, 'hallucinated', .6],
      inc: [18, 'fell short', .5], coo: [19, 'chief operating', .6], tally: [20, 'whole picture', .6]
    },
    s08: {
      nums: [0, 'gold set', .8], stack: [1, 'build', .6], i1: [2, 'files', .5, -0.45], b1: [3, 'checked', .5], person: [4, 'person', .5],
      i2: [5, 'small enough', .5], b2: [6, 'no universal', .5], small: [7, 'obvious', .6], large: [8, 'change', .8],
      i3: [9, 'limits', .5], l1: [10, 'disagree', .5], l2: [11, 'stale', .5], g3: [11, 'payment authority', .5],
      strike: [12, 'changes', .6], l3: [13, 'builders', .5], i4: [14, 'tuned', .5], l4: [15, 'learned', .5],
      split: [16, 'aside', .8]
    },
    s09: {
      hL: [0, 'software testing', .5], hR: [1, 'different questions', .5], bL: [2, 'specification', .5], eq: [3, 'fix', .6],
      bR: [4, 'good enough', .5], bars: [5, 'varies', .8], sev: [6, 'single wording', .5], brk: [7, 'each catches', .8],
      fail: [7, 'failures', .5], both: [8, 'needs both', .6], p2: [9, "insurer's project", .6], lanes: [10, 'same feature', .8],
      ut: [11, 'unit tests', .5], fmt: [12, 'agreed format', .5], gs: [13, 'gold set', .5], join: [14, 'passes both', .8],
      coo: [15, 'chief operating', .6, -0.55]
    }
  };
  window.__SYNC__ = SYNC;

  /* ================================================================== s01 cover: the unmarked summary */
  SCENES.s01 = {
    build(h) {
      const s = {}, X0 = 380, Y = [430, 495, 560, 625];
      s.card = h.group();
      h.card(960, 500, 1360, 380, { fill: C.white, stroke: C.tint2, parent: s.card });
      pill(h, 560, 350, 400, 50, 'Model answer, hypothetical', { fill: C.tint2, color: C.navy, size: 22, shadow: false, parent: s.card });
      h.bot(370, 352, 0.32, { parent: s.card });
      s.ill = pill(h, 1500, 350, 210, 50, 'Illustrative', { fill: C.grey, size: 22, shadow: false });
      s.sents = STMT.map((t, i) => txt(h, t, X0, Y[i], { size: 30, weight: 500 }));
      s.under = STMT.map((t, i) => h.line(`M${X0},${Y[i] + 24} L${X0 + 10},${Y[i] + 24}`, { w: 4, color: C.tint3 }));
      s.q = pill(h, 960, 770, 520, 76, 'Which parts are true?', { fill: C.navy, size: 32 });
      s.c = ['Correct?', 'Wrong?', 'Unsupported?'].map((t, i) => pill(h, 640 + i * 320, 870, 270, 56, t, { fill: C.tint1, color: C.navy, size: 26, shadow: false, stroke: C.tint3 }));
      s.Y = Y; s.X0 = X0;
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      show(h, s.card, P(h, T, 'card'), { from: .97, dy: 14 });
      show(h, s.ill, P(h, T, 'ill'), { from: .7 });
      s.sents.forEach((el, i) => show(h, el, h.seg(T.sents[0], at(h, T.sents[0], T.sents[1]) + i * .15, .6, 'out'), { dx: -14 }));
      // underlines: each draws under its statement, staggered by 0.15 s
      s.under.forEach((u, i) => {
        const p = h.seg(T.under[0], at(h, T.under[0], T.under[1]) + i * .15, .7, 'inOut');
        const w = Math.max(0, s.sents[i].getComputedTextLength() * p);
        u.setAttribute('d', `M${s.X0},${s.Y[i] + 24} L${s.X0 + w},${s.Y[i] + 24}`);
        h.set(u, { o: p > .001 ? 1 : 0 });
      });
      show(h, s.q, P(h, T, 'q'), { dy: 16 });
      ['c1', 'c2', 'c3'].forEach((k, i) => show(h, s.c[i], P(h, T, k), { dy: 10, from: .8 }));
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [380, 520, 660, 800];
      s.spine = h.line(`M200,${Y[0]} L200,${Y[3]}`, { w: 6, color: C.tint3 });
      s.intro = txt(h, 'In this segment we will:', 140, 270, { size: 34, weight: 700, color: C.navy });
      s.n = Y.map((y, i) => numChip(h, 200, y, i + 1, { r: 32, size: 28 }));
      s.items = ['Define hallucination, gold set and atomic fact.', 'Examine two documented cases of unchecked output.',
        'Check statements against verified facts, then verified facts against the answer.',
        'Weigh a gold set\u2019s limits and set evaluation beside software testing.'].map((t, i) => txt(h, t, 260, Y[i], { size: 30 }));
      s.p3 = pill(h, 410, Y[2] + 52, 300, 46, 'Both directions', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => { show(h, s.n[i], P(h, T, k), { from: .6 }); show(h, s.items[i], P(h, T, k), { dx: -20 }); });
      show(h, s.p3, P(h, T, 'p3'), { dy: 8 });
      drawIn(h, s.spine, P(h, T, 'spine', 'inOut'));
    }
  };

  /* ================================================================== s03 three words */
  SCENES.s03 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.h = ['Hallucination', 'Gold set', 'Atomic fact'].map((t, i) => pill(h, X[i], 270, 360, 66, t, { size: 30 }));
      s.ring = X.map(x => h.el('rect', { x: x - 192, y: 270 - 45, width: 384, height: 90, rx: 45, fill: 'none', stroke: C.blue, 'stroke-width': 5 }));
      s.b1 = para(h, 'A fluent statement that is wrong or unsupported.', X[0], 355, 28, { anchor: 'middle', size: 26, weight: 600 });
      s.src = pill(h, X[0], 470, 330, 50, 'Survey, November 2023', { fill: C.tint1, color: C.navy, size: 22, shadow: false, stroke: C.tint2 });
      s.slots = [600, 735].map(y => h.card(X[0], y, 440, 110, { fill: C.tint1, stroke: C.tint2, shadow: false }));
      s.k1 = tile(h, X[0], 600, 440, 110, ['Conflicts with', 'facts about the world'], { size: 26, lh: 34, fill: C.white, stroke: C.blue, sw: 3 });
      s.k2 = tile(h, X[0], 735, 440, 110, ['Drifts from what', 'we supplied'], { size: 26, lh: 34, fill: C.white, stroke: C.blue, sw: 3, dx: -40 });
      s.pg = page(h, X[0] + 165, 735, 0.75);
      s.ring2 = h.el('rect', { x: X[0] - 232, y: 735 - 66, width: 464, height: 132, rx: 28, fill: 'none', stroke: C.navy, 'stroke-width': 5 });
      s.risk = h.label('Our usual risk on client work.', X[0], 835, { size: 24, weight: 700, color: C.navy });
      s.b2 = para(h, 'Verified facts about the client, kept as the standard.', X[1], 355, 30, { anchor: 'middle', size: 26, weight: 600 });
      s.facts = [500, 585, 670, 755].map((y, k) => { const g = h.group(); h.card(X[1] - 20, y, 360, 62, { r: 14, fill: C.white, stroke: C.tint2, parent: g });
        h.label('Fact ' + (k + 1), X[1] - 180, y + 1, { size: 24, weight: 700, color: C.navy, anchor: 'start', parent: g });
        h.el('rect', { x: X[1] - 80, y: y - 5, width: 190, height: 10, rx: 5, fill: C.tint2 }, g); return g; });
      s.ticks = [500, 585, 670, 755].map(y => h.badge(X[1] + 200, y, 'ok', 20));
      s.b3 = para(h, 'One small statement that can be checked on its own.', X[2], 355, 28, { anchor: 'middle', size: 26, weight: 600 });
      s.ex = h.group();
      h.card(X[2], 560, 440, 84, { r: 16, fill: C.white, stroke: C.blue, sw: 3, parent: s.ex });
      numChip(h, X[2] - 180, 560, 1, { r: 24, size: 22, parent: s.ex });
      h.label('Who approves a payment', X[2] - 145, 561, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.ex });
      s.exT = h.label('One statement, one check.', X[2], 650, { size: 24, weight: 600, color: C.grey });
      s.note = caption(h, 'Huang et al., A Survey on Hallucination in Large Language Models, ACM TOIS; arXiv 2311.05232, November 2023.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s03;
      ['h1', 'h2', 'h3'].forEach((k, i) => show(h, s.h[i], P(h, T, k), { dy: 10 }));
      const all = P(h, T, 'all');
      s.ring.forEach(r => show(h, r, all, { from: 1 }));
      show(h, s.b1, P(h, T, 'b1'), { dy: 10 });
      show(h, s.src, P(h, T, 'src'), { dy: 8 });
      s.slots.forEach(el => show(h, el, P(h, T, 'slots'), { from: 1 }));
      show(h, s.k1, P(h, T, 'k1'), { from: .92 });
      show(h, s.k2, P(h, T, 'k2'), { from: .92 });
      show(h, s.pg, P(h, T, 'pg'), { from: .7 });
      show(h, s.ring2, P(h, T, 'ring'), { from: 1 });
      show(h, s.risk, P(h, T, 'risk'));
      s.facts.forEach((f, i) => show(h, f, h.seg(T.facts[0], at(h, T.facts[0], T.facts[1]) + i * .12, .6, 'out'), { dx: -12 }));
      s.ticks.forEach((b, i) => show(h, b, h.seg(T.ticks[0], at(h, T.ticks[0], T.ticks[1]) + i * .12, .5, 'out'), { from: .5 }));
      show(h, s.b2, P(h, T, 'b2'), { dy: 10 });
      show(h, s.b3, P(h, T, 'b3'), { dy: 10 });
      show(h, s.ex, P(h, T, 'ex'), { dy: 10 }); show(h, s.exT, P(h, T, 'ex'));
      show(h, s.note, P(h, T, 'src'));
    }
  };

  /* ================================================================== s04 likely words and true statements */
  SCENES.s04 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.cardL = h.card(520, 530, 780, 520, { fill: C.white, stroke: C.tint2, parent: s.p1 });
      s.cardR = h.group(s.p1); h.card(1400, 530, 780, 520, { fill: C.white, stroke: C.tint2, parent: s.cardR });
      s.hL = pill(h, 520, 320, 320, 62, 'Likely words', { size: 28, parent: s.p1 });
      s.hR = pill(h, 1400, 320, 400, 62, 'True for this insurer', { size: 28, parent: s.p1 });
      s.sent = tile(h, 520, 440, 660, 100, ['Every claim is also reviewed', 'by a fraud panel.'], { size: 28, lh: 36, fill: C.tint1, stroke: C.tint2, weight: 600, shadow: false, parent: s.p1 });
      s.track = h.el('rect', { x: 190, y: 560, width: 560, height: 36, rx: 18, fill: C.tint1, stroke: C.tint2, 'stroke-width': 2 }, s.p1);
      s.meter = h.el('rect', { x: 190, y: 560, width: 0, height: 36, rx: 18, fill: C.blue }, s.p1);
      s.fitL = h.label('Fits the usual pattern.', 470, 640, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.tick = h.badge(800, 578, 'ok', 24); s.p1.appendChild(s.tick);
      s.files = h.group(s.p1); [0, 1, 2].forEach(k => page(h, 1150 + k * 30, 450 - k * 16, 1.1, { parent: s.files }));
      s.filesL = h.label('Insurer\u2019s files', 1180, 535, { size: 24, weight: 700, color: C.navy, parent: s.p1 });
      s.filesGrey = h.group(s.p1); [0, 1, 2].forEach(k => page(h, 1150 + k * 30, 450 - k * 16, 1.1, { parent: s.filesGrey, stroke: C.grey, line: C.tint2 }));
      s.person = h.group(s.p1); h.person(1600, 440, 0.8, { parent: s.person }); h.label('Its people', 1600, 535, { size: 24, weight: 700, color: C.navy, parent: s.person });
      s.none = h.label('No fraud panel in the files.', 1400, 610, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.slot = h.card(1400, 700, 520, 70, { r: 35, fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p1 });
      s.silent = pill(h, 1400, 700, 520, 70, 'The files are silent.', { fill: C.grey, size: 26, shadow: false, parent: s.p1 });
      s.plaus = pill(h, 1400, 700, 520, 70, 'Plausible filler.', { fill: C.yellow, color: C.ink, size: 26, shadow: false, parent: s.p1 });
      s.nf = pill(h, 1400, 700, 520, 70, 'It may say the files are silent.', { fill: C.navy, size: 24, shadow: false, parent: s.p1 });
      // phase 2: confidence against accuracy, then the takeaway
      s.p2 = h.group();
      s.confL = txt(h, 'Confidence', 330, 420, { size: 30, weight: 700, color: C.navy, anchor: 'end', parent: s.p2 });
      s.conf = h.el('rect', { x: 370, y: 396, width: 0, height: 48, rx: 14, fill: C.navy }, s.p2);
      s.accL = txt(h, 'Accuracy', 330, 540, { size: 30, weight: 700, color: C.navy, anchor: 'end', parent: s.p2 });
      s.acc = h.el('rect', { x: 370, y: 516, width: 1100, height: 48, rx: 14, fill: 'none', stroke: C.grey, 'stroke-width': 3, 'stroke-dasharray': '12 10' }, s.p2);
      s.accQ = h.label('Unknown until checked.', 920, 540, { size: 26, weight: 600, color: C.grey, parent: s.p2 });
      s.take = tile(h, 900, 720, 1300, 90, 'A fluent answer is a guess until someone checks it against something known.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.known = h.badge(1600, 720, 'ok', 30); s.p2.appendChild(s.known);
      s.schem = caption(h, 'Schematic of tone against accuracy for one sentence, not a measurement.', { parent: s.p2 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s04;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.sent, P(h, T, 'sent'), { dy: 10 });
      show(h, s.cardL, P(h, T, 'sent'), { from: .98 });
      show(h, s.cardR, P(h, T, 'files'), { from: .98 });
      const sil = P(h, T, 'silent');
      show(h, s.files, P(h, T, 'files') * (1 - sil), { from: .9 });
      show(h, s.filesGrey, sil, { from: 1 });
      show(h, s.filesL, P(h, T, 'files'));
      show(h, s.none, P(h, T, 'none'), { dx: -12 });
      show(h, s.hL, P(h, T, 'hL'), { dy: 8 });
      const m = P(h, T, 'meter', 'inOut');
      s.meter.setAttribute('width', Math.max(0, 500 * m)); h.set(s.meter, { o: m > .001 ? 1 : 0 });
      show(h, s.track, P(h, T, 'meter'), { from: 1 });
      show(h, s.fitL, P(h, T, 'fitL'));
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
      show(h, s.hR, P(h, T, 'hR'), { dy: 8 });
      show(h, s.person, P(h, T, 'person'), { from: .8 });
      // the slot: silent, then plausible filler, then not found allowed; each old chip is out before the next enters
      const a = T.plaus, b = T.nf;
      const pOut = h.seg(a[0], at(h, a[0], a[1]), .3, 'inOut'), nOut = h.seg(b[0], at(h, b[0], b[1]), .3, 'inOut');
      show(h, s.slot, sil, { from: 1 });
      show(h, s.silent, sil * (1 - pOut), { from: .95 });
      show(h, s.plaus, h.seg(a[0], at(h, a[0], a[1]) + .35, .5, 'out') * (1 - nOut), { from: .95 });
      show(h, s.nf, h.seg(b[0], at(h, b[0], b[1]) + .35, .5, 'out'), { from: .95 });
      // phase 2
      const p2 = phaseIn(h, T, 'p2');
      h.set(s.p2, { o: p2 });
      const cf = h.seg(T.p2[0], at(h, T.p2[0], T.p2[1]) + .4, .8, 'inOut');
      s.conf.setAttribute('width', Math.max(0, 1100 * cf));
      show(h, s.confL, p2);
      const ac = P(h, T, 'acc'); show(h, s.accL, ac); show(h, s.acc, ac, { from: 1 }); show(h, s.accQ, ac);
      show(h, s.schem, p2);
      show(h, s.take, P(h, T, 'take'), { dy: 12 });
      show(h, s.known, P(h, T, 'known'), { from: .5 });
    }
  };

  /* ================================================================== s05 what unchecked output cost */
  SCENES.s05 = {
    build(h) {
      const s = {}, XL = 150, XR = 1025, Y0 = 400, DY = 52;
      s.lab = pill(h, 960, 240, 420, 50, 'What the sources confirm', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.cardL = h.card(520, 545, 820, 510, { fill: C.white, stroke: C.tint2 });
      s.cardR = h.card(1400, 545, 820, 510, { fill: C.white, stroke: C.tint2 });
      s.ringL = h.el('rect', { x: 520 - 418, y: 545 - 263, width: 836, height: 526, rx: 28, fill: 'none', stroke: C.blue, 'stroke-width': 5 });
      s.ringR = h.el('rect', { x: 1400 - 418, y: 545 - 263, width: 836, height: 526, rx: 28, fill: 'none', stroke: C.blue, 'stroke-width': 5 });
      s.hL = pill(h, 520, 335, 520, 58, 'Tenth Circuit, 9 February 2026', { size: 26 });
      s.hR = pill(h, 1400, 335, 520, 58, 'South Africa, 26 April 2026', { size: 26 });
      const L = ['Amarsingh v. Frontier Airlines.', 'The appellant represented herself.', 'Seven cited cases could not be found.',
        'Two real cases were misquoted.', 'ChatGPT was used,', 'She must pay Frontier 1,000 dollars.',
        'Maryland\u2019s disciplinary authority was told.'];
      s.L = L.map((t, i) => txt(h, t, XL, Y0 + i * DY, { size: 26, weight: i === 0 ? 700 : 500, color: i === 0 ? C.navy : C.ink }));
      s.l4b = txt(h, 'and the output went unchecked.', XL, Y0 + 4 * DY, { size: 26, weight: 500 });
      const R = ['The draft national AI policy was withdrawn.', 'Its reference list held fictitious sources.',
        'The minister pointed to AI-generated citations', 'included without proper verification.',
        'Those responsible face consequences.'];
      s.R = R.map((t, i) => txt(h, t, XR, Y0 + i * DY, { size: 26, weight: 500 }));
      s.concl = pill(h, 290, 862, 300, 60, 'Our conclusion', { size: 26 });
      s.tile = tile(h, 1135, 862, 1300, 70, 'A statement we cannot trace to something verified cannot be relied on.', { size: 26, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.note = caption(h, 'Amarsingh v. Frontier Airlines, No. 24-1391, 10th Cir., 9 February 2026. South African Government News Agency, 26 April 2026.');
      s.XL = XL;
      return s;
    },
    update(h, s) {
      const T = SYNC.s05;
      if (!s.placed) {   // place the trailing part after its measured line (layout only, once)
        const w4 = s.L[4].getComputedTextLength();
        if (w4 > 0) { s.l4b.setAttribute('x', s.XL + w4 + 10); s.placed = true; }
      }
      show(h, s.lab, P(h, T, 'lab'), { dy: 8 });
      const hl = P(h, T, 'hL'), hr = P(h, T, 'hR');
      show(h, s.cardL, hl, { from: .98 }); show(h, s.hL, hl, { dy: 8 });
      show(h, s.cardR, hr, { from: .98 }); show(h, s.hR, hr, { dy: 8 });
      ['l0', 'l1', 'l2', 'l3', 'l4', 'l5', 'l6'].forEach((k, i) => show(h, s.L[i], P(h, T, k), { dx: -14 }));
      show(h, s.l4b, P(h, T, 'l4b'), { dx: -10 });
      ['r0', 'r1', 'r2', 'r3', 'r4'].forEach((k, i) => show(h, s.R[i], P(h, T, k), { dx: -14 }));
      const cf = P(h, T, 'conf');
      show(h, s.ringL, cf, { from: 1 }); show(h, s.ringR, cf, { from: 1 });
      show(h, s.concl, P(h, T, 'concl'), { dy: 8 });
      show(h, s.tile, P(h, T, 'tile'), { dy: 8 });
      show(h, s.note, hl);
    }
  };

  /* ================================================================== s06 splitting an answer into facts */
  SCENES.s06 = {
    build(h) {
      const s = {}, X0 = 330, Y = [280, 335, 390, 445];
      s.p1 = h.group();
      s.card = h.group(s.p1);
      h.card(965, 362, 1630, 260, { fill: C.white, stroke: C.tint2, parent: s.card });
      [['Sentence 1', Y[0]], ['Sentence 2', (Y[1] + Y[2]) / 2], ['Sentence 3', Y[3]]].forEach(([t, y]) => h.label(t, 305, y, { size: 22, weight: 600, color: C.grey, anchor: 'end', parent: s.card }));
      s.hi = h.el('rect', { x: X0 - 14, y: Y[1] - 24, width: 1160, height: Y[2] - Y[1] + 48, rx: 12, fill: C.tint1 }, s.card);
      STMT.forEach((t, i) => txt(h, t, X0, Y[i], { size: 28, weight: 500, parent: s.card }));
      s.cut = h.el('path', { d: `M${X0 - 10},${(Y[1] + Y[2]) / 2} L${X0 + 1150},${(Y[1] + Y[2]) / 2}`, stroke: C.navy, 'stroke-width': 3, 'stroke-dasharray': '12 9', fill: 'none' }, s.p1);
      const TY = [560, 645, 730, 815];
      s.slot = h.card(960, TY[0], 1300, 70, { r: 16, fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p1 });
      s.tags = FACT.map((t, i) => { const g = h.group(s.p1);
        h.card(960, TY[i], 1300, 70, { r: 16, fill: C.white, stroke: C.blue, sw: 3, parent: g });
        numChip(h, 360, TY[i], i + 1, { r: 24, size: 22, parent: g });
        h.label('Fact ' + (i + 1), 400, TY[i] + 1, { size: 22, weight: 700, color: C.navy, anchor: 'start', parent: g });
        h.label(t, 520, TY[i] + 1, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: g }); return g; });
      // phase 2: FActScore, and why fact by fact
      s.p2 = h.group();
      s.fs = pill(h, 450, 300, 400, 60, 'FActScore, EMNLP 2023', { size: 26, parent: s.p2 });
      s.aff = h.group(s.p2);
      h.label('University of Washington, Meta', 450, 362, { size: 22, weight: 600, color: C.grey, parent: s.aff });
      h.label('and the Allen Institute for AI.', 450, 392, { size: 22, weight: 600, color: C.grey, parent: s.aff });
      s.frac = h.group(s.p2);
      h.label('Supported facts', 450, 470, { size: 30, weight: 700, color: C.navy, parent: s.frac });
      h.el('path', { d: 'M260,510 L640,510', stroke: C.navy, 'stroke-width': 4, fill: 'none' }, s.frac);
      h.label('All atomic facts', 450, 550, { size: 30, weight: 700, color: C.navy, parent: s.frac });
      s.sup = para(h, 'Support comes from a reliable knowledge source.', 450, 640, 26, { anchor: 'middle', size: 24, weight: 600 });
      s.p2.appendChild(s.sup);
      // judged whole: one block of mixed lines, one verdict
      s.wholeG = h.group(s.p2);
      h.label('Judged whole', 1000, 300, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.wholeG });
      h.card(1260, 400, 520, 120, { r: 16, fill: C.white, stroke: C.tint2, parent: s.wholeG });
      [[360, 440, C.tint3], [400, 380, C.tint3], [440, 420, C.tint3]].forEach(([y, w, f]) => h.el('rect', { x: 1030, y: y - 7, width: w, height: 14, rx: 7, fill: f }, s.wholeG));
      s.oneG = h.group(s.p2);
      h.circle(1610, 400, 36, { fill: C.white, stroke: C.navy, sw: 4, parent: s.oneG });
      h.label('?', 1610, 402, { size: 36, weight: 700, color: C.navy, parent: s.oneG });
      h.label('One verdict for a mixed answer.', 1000, 505, { size: 24, weight: 600, color: C.grey, anchor: 'start', parent: s.oneG });
      // judged fact by fact: one verdict each
      s.chipsG = h.group(s.p2);
      h.label('Judged fact by fact', 1000, 600, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.chipsG });
      const CX = [1090, 1270, 1450, 1630];
      CX.forEach((x, k) => pill(h, x, 670, 160, 52, 'Fact ' + (k + 1), { fill: C.tint1, color: C.navy, size: 24, shadow: false, stroke: C.tint3, parent: s.chipsG }));
      s.ownG = h.group(s.p2);
      CX.forEach(x => h.circle(x, 750, 22, { fill: C.white, stroke: C.navy, sw: 4, parent: s.ownG }));
      h.label('One verdict per fact.', 1000, 815, { size: 24, weight: 600, color: C.grey, anchor: 'start', parent: s.ownG });
      s.cap2 = caption(h, 'Min et al., FActScore, EMNLP 2023; arXiv 2305.14251.', { parent: s.p2 });
      // phase 3: splitting is a judgment
      s.p3 = h.group();
      s.s2 = tile(h, 960, 320, 1500, 80, 'A handler checks the policy cover, and the claims manager approves every payment.', { size: 26, fill: C.tint1, stroke: C.tint2, weight: 600, shadow: false, parent: s.p3 });
      s.rA = h.group(s.p3); tile(h, 520, 530, 780, 210, ['Reviewer A splits it', 'into two facts.'], { size: 28, lh: 38, fill: C.white, stroke: C.tint2, dy: -40, parent: s.rA });
      pill(h, 400, 590, 200, 50, 'Fact 2', { fill: C.blue, size: 24, shadow: false, parent: s.rA }); pill(h, 640, 590, 200, 50, 'Fact 3', { fill: C.blue, size: 24, shadow: false, parent: s.rA });
      s.rB = h.group(s.p3); tile(h, 1400, 530, 780, 210, ['Reviewer B keeps it', 'as one fact.'], { size: 28, lh: 38, fill: C.white, stroke: C.tint2, dy: -40, parent: s.rB });
      pill(h, 1400, 590, 440, 50, 'One combined fact', { fill: C.grey, size: 24, shadow: false, parent: s.rB });
      s.rule = tile(h, 960, 780, 900, 90, 'We write down our splitting rule.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, dx: -30, parent: s.p3 });
      s.tick = h.badge(1360, 780, 'ok', 28); s.p3.appendChild(s.tick);
      s.ill = caption(h, 'Illustrative: the summary and its facts are hypothetical.', { parent: s.p1 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s06;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.card, P(h, T, 'card'), { from: .98, dy: 10 });
      show(h, s.ill, P(h, T, 'card'));
      show(h, s.hi, P(h, T, 'hi'), { from: 1 });
      show(h, s.slot, P(h, T, 'slot') * (1 - P(h, T, 't1')), { from: 1 });
      ['t1', 't2', 't3', 't4'].forEach((k, i) => show(h, s.tags[i], P(h, T, k), { dy: 12 }));
      drawIn(h, s.cut, P(h, T, 'cut', 'inOut'));
      const p2 = phaseIn(h, T, 'p2');
      h.set(s.p2, { o: p2 * gone(h, T, 'p3') });
      show(h, s.fs, p2, { dy: 8 });
      show(h, s.aff, P(h, T, 'aff'));
      show(h, s.frac, P(h, T, 'frac'), { dy: 10 });
      show(h, s.sup, P(h, T, 'sup'));
      show(h, s.wholeG, P(h, T, 'whole'), { dy: 8 });
      show(h, s.oneG, P(h, T, 'one'), { from: .7 });
      show(h, s.chipsG, P(h, T, 'chips'), { dy: 8 });
      show(h, s.ownG, P(h, T, 'own'), { from: .7 });
      show(h, s.cap2, p2);
      const p3 = phaseIn(h, T, 'p3');
      h.set(s.p3, { o: p3 });
      show(h, s.s2, p3, { dy: 8 });
      const rv = T.rv;
      show(h, s.rA, P(h, T, 'rv'), { dy: 10 });
      show(h, s.rB, h.seg(rv[0], at(h, rv[0], rv[1]) + .4, .6, 'out'), { dy: 10 });
      show(h, s.rule, P(h, T, 'rule'), { dy: 10 });
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
    }
  };

  /* ================================================================== s07 checking in both directions */
  SCENES.s07 = {
    build(h) {
      const s = {}, XA = 460, XG = 1460, XV = 960, W = 700, VW = 250, Y = [470, 570, 670, 770];
      const box = (x, y, t, o = {}) => factBox(h, x, y, W, t, Object.assign({ hh: 76, size: 24 }, o));
      s.hA = txt(h, 'The answer\u2019s statements', XA, 255, { size: 30, weight: 700, color: C.navy, anchor: 'middle' });
      s.hG = pill(h, XG, 255, 220, 56, 'Gold set', { size: 28 });
      s.pill = pill(h, XG, 318, 470, 44, 'Four verified facts. Illustrative.', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      // phase A: from the answer to the reference
      s.pA = h.group();
      s.arA = h.group(s.pA);
      h.label('Answer to reference', XV, 318, { size: 24, weight: 700, color: C.navy, parent: s.arA });
      h.arrow(840, 352, 1080, 352, { color: C.blue, w: 8, parent: s.arA });
      s.legA = h.label('Each statement is correct, wrong or unsupported.', XV, 410, { size: 24, weight: 600, color: C.grey, parent: s.pA });
      s.rowsA = [0, 1, 2].map(i => ({ a: box(XA, Y[i], FACT[i], { parent: s.pA }), g: box(XG, Y[i], GOLD[i], { parent: s.pA, fill: C.tint1 }) }));
      s.a4 = box(XA, Y[3], FACT[3], { parent: s.pA });
      s.gap = box(XG, Y[3], 'Nothing verified backs it.', { parent: s.pA, fill: C.white, stroke: C.grey, color: C.grey });
      s.vA = [verdict(h, XV, Y[0], 'Correct', 'ok', s.pA, VW), verdict(h, XV, Y[1], 'Correct', 'ok', s.pA, VW),
        verdict(h, XV, Y[2], 'Wrong', 'stop', s.pA, VW), verdict(h, XV, Y[3], 'Unsupported', 'warn', s.pA, VW)];
      // phase B: from the reference back to the answer
      s.pB = h.group();
      s.arB = h.group(s.pB);
      h.label('Reference to answer', XV, 318, { size: 24, weight: 700, color: C.navy, parent: s.arB });
      h.arrow(1080, 352, 840, 352, { color: C.blue, w: 8, parent: s.arB });
      s.legB = h.label('Each verified fact is found, contradicted or not found.', XV, 410, { size: 24, weight: 600, color: C.grey, parent: s.pB });
      s.rowsB = h.group(s.pB);
      [0, 1, 2].forEach(i => { box(XA, Y[i], FACT[i], { parent: s.rowsB }); });
      [0, 1, 2, 3].forEach(i => { box(XG, Y[i], GOLD[i], { parent: s.rowsB, fill: C.tint1 }); });
      s.empty = box(XA, Y[3], 'Never mentioned.', { parent: s.pB, fill: C.white, stroke: C.grey, color: C.grey });
      s.vB = [verdict(h, XV, Y[0], 'Found', 'ok', s.pB, VW), verdict(h, XV, Y[1], 'Found', 'ok', s.pB, VW),
        verdict(h, XV, Y[2], 'Contradicted', 'stop', s.pB, VW), verdict(h, XV, Y[3], 'Not found', 'nf', s.pB, VW)];
      // phase C: the tally
      s.pC = h.group();
      s.hal = pill(h, 525, 400, 320, 60, 'Hallucinated', { size: 28, parent: s.pC });
      s.halW = verdict(h, 390, 500, 'Wrong', 'stop', s.pC, VW); s.halM = verdict(h, 660, 500, 'Unsupported', 'warn', s.pC, VW);
      s.inc = pill(h, 1400, 400, 300, 60, 'Incomplete', { size: 28, parent: s.pC });
      s.incN = verdict(h, 1400, 500, 'Not found', 'nf', s.pC, VW);
      s.coo = h.group(s.pC); h.person(960, 580, 0.7, { parent: s.coo }); h.label('Chief operating officer', 960, 675, { size: 24, weight: 700, color: C.navy, parent: s.coo });
      s.tally = tile(h, 960, 810, 1300, 120, ['Two statements are correct, one is wrong and one is unsupported.',
        'Two facts are found, one is contradicted and one is not found.'], { size: 26, lh: 40, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.pC });
      s.note = caption(h, 'Illustrative: the summary and the gold set are hypothetical, not the insurer\u2019s real process.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s07;
      const hd = P(h, T, 'heads'), kC = gone(h, T, 'pC');
      show(h, s.hA, hd * kC, { dy: 8 }); show(h, s.hG, hd * kC, { dy: 8 }); show(h, s.pill, P(h, T, 'pill') * kC, { dy: 8 });
      show(h, s.note, hd);
      // phase A
      h.set(s.pA, { o: gone(h, T, 'pB') });
      show(h, s.arA, P(h, T, 'arA'), { dx: -20 });
      show(h, s.legA, P(h, T, 'legA'));
      const r1 = P(h, T, 'r1'), r2 = P(h, T, 'r2'), r3 = P(h, T, 'r3'), r4 = P(h, T, 'r4');
      show(h, s.rowsA[0].a, r1, { dx: -12 }); show(h, s.rowsA[0].g, r1, { dx: 12 });
      show(h, s.rowsA[1].a, r2, { dx: -12 }); show(h, s.rowsA[1].g, r2, { dx: 12 });
      show(h, s.rowsA[2].a, r3, { dx: -12 }); show(h, s.rowsA[2].g, P(h, T, 'g3'), { dx: 12 });
      show(h, s.a4, r4, { dx: -12 }); show(h, s.gap, h.seg(T.r4[0], at(h, T.r4[0], T.r4[1]) + .3, .6, 'out'), { dx: 12 });
      show(h, s.vA[0], P(h, T, 'k1'), { from: .6 });
      show(h, s.vA[1], h.seg(T.r2[0], at(h, T.r2[0], T.r2[1]) + .3, .5, 'out'), { from: .6 });
      show(h, s.vA[2], P(h, T, 'k3'), { from: .6 });
      show(h, s.vA[3], P(h, T, 'k4'), { from: .6 });
      // phase B
      const pB = phaseIn(h, T, 'pB');
      h.set(s.pB, { o: pB * gone(h, T, 'pC') });
      show(h, s.arB, pB, { dx: 20 });
      show(h, s.rowsB, P(h, T, 'rowsB'), { from: .98 });
      show(h, s.legB, P(h, T, 'legB'));
      const f = P(h, T, 'f12');
      show(h, s.vB[0], f, { from: .6 });
      show(h, s.vB[1], h.seg(T.f12[0], at(h, T.f12[0], T.f12[1]) + .3, .5, 'out'), { from: .6 });
      show(h, s.vB[2], P(h, T, 'kc'), { from: .6 });
      show(h, s.empty, P(h, T, 'r5'), { dx: -12 });
      show(h, s.vB[3], P(h, T, 'k5'), { from: .6 });
      // phase C
      const pC = phaseIn(h, T, 'pC');
      h.set(s.pC, { o: pC });
      show(h, s.hal, pC, { dy: 8 });
      show(h, s.halW, h.seg(T.pC[0], at(h, T.pC[0], T.pC[1]) + .5, .5, 'out'), { from: .7 });
      show(h, s.halM, h.seg(T.pC[0], at(h, T.pC[0], T.pC[1]) + .8, .5, 'out'), { from: .7 });
      const ic = P(h, T, 'inc'); show(h, s.inc, ic, { dy: 8 }); show(h, s.incN, ic, { from: .7 });
      show(h, s.coo, P(h, T, 'coo'), { dy: 10 });
      show(h, s.tally, P(h, T, 'tally'), { dy: 10 });
    }
  };

  /* ================================================================== s08 what makes a gold set useful */
  SCENES.s08 = {
    build(h) {
      const s = {}, Y = [320, 480, 640, 800], XH = 225;
      s.nums = Y.map((y, i) => numChip(h, 170, y, i + 1, { r: 30, size: 26 }));
      const items = [['From the client\u2019s files', 'Checked by someone who can judge them.'],
        ['Small, with no fixed count', 'Each fact is checked alone; no number says how many.'],
        ['Limits', 'Reviewers disagree, facts go stale, sets hold only what was asked.'],
        ['Some facts held aside', 'Never tuned against, so they show what a prompt only learned.']];
      s.heads = items.map(([t], i) => txt(h, t, XH, Y[i] - 18, { size: 28, weight: 700, color: C.navy }));
      s.bodies = items.map(([, b], i) => para(h, b, XH, Y[i] + 22, 38, { size: 24 }));
      s.warn = h.badge(XH + 125, Y[2] - 18, 'warn', 20);
      // right panel 1: files to a gold set, checked by a person
      s.r1 = h.group();
      s.stack = h.group(s.r1);
      h.label('Gold set', 1400, 360, { size: 28, weight: 700, color: C.navy, parent: s.stack });
      [0, 1, 2, 3].forEach(k => { h.card(1400, 430 + k * 70, 300, 56, { r: 12, fill: C.white, stroke: C.blue, sw: 2, parent: s.stack });
        h.label('Fact ' + (k + 1), 1400, 431 + k * 70, { size: 24, weight: 600, color: C.ink, parent: s.stack }); });
      s.files = h.group(s.r1); [0, 1, 2].forEach(k => page(h, 1060 + k * 26, 520 - k * 16, 1.0, { parent: s.files }));
      h.label('Client\u2019s files', 1085, 615, { size: 22, weight: 600, color: C.ink, parent: s.files });
      into(s.files, h.arrow(1150, 535, 1230, 535, { color: C.tint3, w: 10 }));
      s.person = h.group(s.r1); h.person(1690, 520, 0.8, { parent: s.person });
      h.label('Someone who', 1690, 625, { size: 22, weight: 600, color: C.ink, parent: s.person });
      h.label('knows the work', 1690, 653, { size: 22, weight: 600, color: C.ink, parent: s.person });
      // right panel 2: one fact alone; set size
      s.r2 = h.group();
      s.one = h.group(s.r2); factBox(h, 1380, 360, 760, 'Handlers approve payments up to their own limit.', { parent: s.one, size: 24, hh: 70 });
      into(s.one, h.badge(1720, 360, 'ok', 22));
      h.label('One fact, checked on its own.', 1010, 305, { size: 22, weight: 600, color: C.grey, anchor: 'start', parent: s.one });
      s.smallL = txt(h, 'A small set finds obvious failures.', 1010, 500, { size: 26, parent: s.r2 });
      s.smallB = h.el('rect', { x: 1010, y: 530, width: 0, height: 40, rx: 12, fill: C.tint3 }, s.r2);
      s.largeL = txt(h, 'A larger set shows whether a change helped.', 1010, 640, { size: 26, parent: s.r2 });
      s.largeB = h.el('rect', { x: 1010, y: 670, width: 0, height: 40, rx: 12, fill: C.blue }, s.r2);
      s.sizeL = h.label('Number of facts in the set, illustrative, no scale.', 1010, 760, { size: 22, weight: 500, color: C.grey, anchor: 'start', parent: s.r2 });
      // right panel 3: four limits and the stale fact
      s.r3 = h.group();
      const LP = [[1200, 360, 'Reviewers disagree.'], [1610, 360, 'Facts go stale.'], [1200, 460, 'Only what was asked.'], [1610, 460, 'Tuning can overfit.']];
      s.lim = LP.map(([x, y, t]) => tile(h, x, y, 380, 70, t, { size: 26, fill: C.white, stroke: C.yellow, sw: 3, parent: s.r3 }));
      s.stale = h.group(s.r3); factBox(h, 1400, 640, 780, 'Handlers approve payments up to their own limit.', { parent: s.stale, size: 24, hh: 76, stroke: C.yellow, sw: 3 });
      into(s.stale, h.badge(1770, 602, 'warn', 22));
      h.label('Gold fact 3', 1030, 585, { size: 22, weight: 700, color: C.grey, anchor: 'start', parent: s.stale });
      s.strike = h.el('path', { d: 'M1040,641 L1040,641', stroke: C.red, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, s.r3);
      s.strikeL = h.label('If the limits change, this fact changes too.', 1400, 725, { size: 24, weight: 600, color: C.ink, parent: s.r3 });
      // right panel 4: held aside
      s.r4 = h.group();
      s.tune = h.group(s.r4); h.label('Tuning set', 1220, 380, { size: 28, weight: 700, color: C.navy, parent: s.tune });
      [0, 1, 2].forEach(k => h.card(1220, 450 + k * 70, 300, 56, { r: 12, fill: C.white, stroke: C.blue, sw: 2, parent: s.tune }));
      s.aside = h.group(s.r4); h.label('Held aside', 1620, 380, { size: 28, weight: 700, color: C.navy, parent: s.aside });
      [0, 1].forEach(k => h.card(1620, 450 + k * 70, 300, 56, { r: 12, fill: C.tint1, stroke: C.navy, sw: 3, parent: s.aside }));
      padlock(h, 1620, 640, 1.1, s.aside);
      s.asideL = h.label('Never tuned against.', 1620, 720, { size: 24, weight: 600, color: C.ink, parent: s.r4 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s08;
      s.nums.forEach((n, i) => show(h, n, h.seg(T.nums[0], at(h, T.nums[0], T.nums[1]) + i * .12, .5, 'out'), { from: .6 }));
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => show(h, s.heads[i], P(h, T, k), { dx: -14 }));
      ['b1', 'b2', 'l1', 'l4'].forEach((k, i) => show(h, s.bodies[i], P(h, T, k === 'l1' ? 'l1' : k === 'l4' ? 'split' : k), { dx: -10 }));
      show(h, s.warn, P(h, T, 'i3'), { from: .5 });
      // right panels, one at a time
      const out1 = gone(h, T, 'i2'), out2 = gone(h, T, 'i3'), out3 = gone(h, T, 'split');
      h.set(s.r1, { o: out1 });
      show(h, s.stack, P(h, T, 'stack'), { dy: 10 });
      show(h, s.files, P(h, T, 'i1'), { dx: -16 });
      show(h, s.person, P(h, T, 'person'), { from: .8 });
      h.set(s.r2, { o: phaseIn(h, T, 'i2') * out2 });
      show(h, s.one, phaseIn(h, T, 'i2'), { dy: 8 });
      const sm = P(h, T, 'small', 'inOut'), lg = P(h, T, 'large', 'inOut');
      s.smallB.setAttribute('width', Math.max(0, 180 * sm)); s.largeB.setAttribute('width', Math.max(0, 640 * lg));
      show(h, s.smallL, P(h, T, 'small')); show(h, s.largeL, P(h, T, 'large')); show(h, s.sizeL, P(h, T, 'small'));
      h.set(s.smallB, { o: sm > .001 ? 1 : 0 }); h.set(s.largeB, { o: lg > .001 ? 1 : 0 });
      h.set(s.r3, { o: phaseIn(h, T, 'i3') * out3 });
      ['l1', 'l2', 'l3', 'l4'].forEach((k, i) => show(h, s.lim[i], P(h, T, k), { dy: 8 }));
      show(h, s.stale, P(h, T, 'g3'), { dy: 8 });
      const st = P(h, T, 'strike', 'inOut');
      s.strike.setAttribute('d', `M1040,641 L${1040 + 640 * st},641`); h.set(s.strike, { o: st > .001 ? 1 : 0 });
      show(h, s.strikeL, P(h, T, 'strike'));
      h.set(s.r4, { o: phaseIn(h, T, 'split') });
      show(h, s.tune, phaseIn(h, T, 'split'), { dx: 20 });
      show(h, s.aside, h.seg(T.split[0], at(h, T.split[0], T.split[1]) + .6, .5, 'out'), { dx: -20 });
      show(h, s.asideL, h.seg(T.split[0], at(h, T.split[0], T.split[1]) + .8, .5, 'out'));
    }
  };

  /* ================================================================== s09 testing and evaluating */
  SCENES.s09 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.cardL = h.card(520, 480, 780, 440, { fill: C.white, stroke: C.tint2, parent: s.p1 });
      s.cardR = h.card(1400, 480, 780, 440, { fill: C.white, stroke: C.tint2, parent: s.p1 });
      s.hL = pill(h, 520, 310, 360, 60, 'Software testing', { size: 28, parent: s.p1 });
      s.hR = pill(h, 1400, 310, 380, 60, 'Evaluating output', { size: 28, parent: s.p1 });
      s.bL = para(h, 'Checks that code does what its specification says.', 520, 395, 36, { anchor: 'middle', size: 26, weight: 600, parent: s.p1 });
      s.eq = h.group(s.p1);
      tile(h, 380, 560, 230, 64, 'Expected', { size: 26, fill: C.tint1, shadow: false, parent: s.eq });
      h.label('=', 520, 558, { size: 40, weight: 700, color: C.navy, parent: s.eq });
      tile(h, 660, 560, 230, 64, 'Actual', { size: 26, fill: C.tint1, shadow: false, parent: s.eq });
      h.label('Fixed in advance.', 520, 640, { size: 24, weight: 600, color: C.grey, parent: s.eq });
      into(s.eq, h.badge(820, 560, 'ok', 22));
      s.bR = para(h, 'Asks whether answers are good enough when output varies.', 1400, 395, 36, { anchor: 'middle', size: 26, weight: 600, parent: s.p1 });
      s.bars = [[520, 560], [560, 470], [600, 520]].map(([y, w]) => h.el('rect', { x: 1150, y: y - 14, width: w, height: 28, rx: 10, fill: C.tint3 }, s.p1));
      s.runs = h.group(s.p1); ['Run 1', 'Run 2', 'Run 3'].forEach((t, k) => h.label(t, 1135, 520 + k * 40, { size: 22, weight: 600, color: C.grey, anchor: 'end', parent: s.runs }));
      s.sev = h.label('Several acceptable answers.', 1400, 655, { size: 24, weight: 600, color: C.ink, parent: s.p1 });
      s.brk = h.line('M520,700 L520,760 L1400,760 L1400,700', { w: 4, color: C.tint3, parent: s.p1 });
      s.fail = h.label('Each catches failures the other cannot see.', 960, 820, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.both = pill(h, 960, 760, 330, 52, 'Both are needed', { fill: C.navy, size: 24, parent: s.p1 });
      // phase 2: the insurer's project
      s.p2 = h.group();
      s.ill = pill(h, 960, 255, 280, 46, 'Illustrative project', { fill: C.grey, size: 22, shadow: false, parent: s.p2 });
      s.feat = tile(h, 960, 350, 520, 76, 'Claims summary feature', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.br = h.line('M960,390 L960,420 L520,420 L520,450 M960,420 L1400,420 L1400,450', { w: 5, color: C.tint3, parent: s.p2 });
      s.laneU = h.group(s.p2); h.card(520, 560, 720, 200, { fill: C.white, stroke: C.tint2, parent: s.laneU }); pill(h, 520, 495, 240, 52, 'Unit tests', { size: 26, parent: s.laneU });
      s.ut1 = txt(h, 'Fetches the correct claim files.', 230, 565, { size: 26, parent: s.p2 });
      s.ut2 = txt(h, 'Returns the agreed format.', 230, 620, { size: 26, parent: s.p2 });
      s.utk = h.badge(790, 620, 'ok', 22); s.p2.appendChild(s.utk);
      s.laneG = h.group(s.p2); h.card(1400, 560, 720, 200, { fill: C.white, stroke: C.tint2, parent: s.laneG }); pill(h, 1400, 495, 220, 52, 'Gold set', { size: 26, parent: s.laneG });
      s.gs1 = txt(h, 'Scores what the summary says.', 1110, 590, { size: 26, parent: s.p2 });
      s.gsk = h.badge(1670, 590, 'ok', 22); s.p2.appendChild(s.gsk);
      s.join = h.line('M520,660 L520,710 L1400,710 L1400,660 M960,710 L960,780 L1180,780', { w: 5, color: C.blue, parent: s.p2 });
      s.head = h.el('path', { d: 'M1214,780 L1186,764 L1186,796 Z', fill: C.blue, stroke: C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, s.p2);
      s.coo = h.group(s.p2); h.person(1300, 775, 0.6, { parent: s.coo }); h.label('Chief operating officer', 1310, 868, { size: 22, weight: 700, color: C.navy, parent: s.coo });
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      const hl = P(h, T, 'hL'), hr = P(h, T, 'hR');
      show(h, s.cardL, hl, { from: .98 }); show(h, s.hL, hl, { dy: 8 });
      show(h, s.cardR, hr, { from: .98 }); show(h, s.hR, hr, { dy: 8 });
      show(h, s.bL, P(h, T, 'bL'), { dy: 8 }); show(h, s.eq, P(h, T, 'eq'), { dy: 8 });
      show(h, s.bR, P(h, T, 'bR'), { dy: 8 });
      s.bars.forEach((b, i) => show(h, b, h.seg(T.bars[0], at(h, T.bars[0], T.bars[1]) + i * .15, .6, 'out'), { from: 1, dx: -20 }));
      show(h, s.runs, P(h, T, 'bars'));
      show(h, s.sev, P(h, T, 'sev'));
      drawIn(h, s.brk, P(h, T, 'brk', 'inOut'));
      show(h, s.fail, P(h, T, 'fail'), { dy: 8 });
      show(h, s.both, P(h, T, 'both'), { from: .8 });
      const p2 = phaseIn(h, T, 'p2');
      h.set(s.p2, { o: p2 });
      show(h, s.ill, p2, { dy: 8 }); show(h, s.feat, p2, { dy: 8 });
      const ln = P(h, T, 'lanes', 'inOut');
      drawIn(h, s.br, ln); show(h, s.laneU, P(h, T, 'lanes'), { dy: 10 }); show(h, s.laneG, P(h, T, 'lanes'), { dy: 10 });
      show(h, s.ut1, P(h, T, 'ut'), { dx: -10 }); show(h, s.ut2, P(h, T, 'fmt'), { dx: -10 }); show(h, s.utk, P(h, T, 'fmt'), { from: .5 });
      show(h, s.gs1, P(h, T, 'gs'), { dx: -10 }); show(h, s.gsk, P(h, T, 'gs'), { from: .5 });
      const j = P(h, T, 'join', 'inOut');
      drawIn(h, s.join, j); show(h, s.head, j > .97 ? 1 : 0, { from: 1 });
      show(h, s.coo, P(h, T, 'coo'), { dy: 10 });
    }
  };
})();
