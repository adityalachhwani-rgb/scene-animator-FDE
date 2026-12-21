/* FDE Week 1, Video 5: Writing a Prompt That Says What Success Is.
 *
 * Synchronization model (same as the Video 1 pilot): every visual element is anchored to the subtitle line that speaks
 * about it AND to the word in that line that names it. SYNC is the single table of anchors:
 * name -> [line index (0-based), anchor words, enter seconds, nudge?]. at() turns the word's position in the line into
 * a time inside that line's real voiced duration, so an element lands when its word is heard. The table is exposed as
 * window.__SYNC__ and measured against the Edge word timestamps by scripts/sync_matrix.py.
 * Phase changes: the old phase fades out on an anchor at the start of the line (dur .4 s); the new phase's group gate
 * opens only after that, and each new element still waits for its own word. update() is a pure function of h.t.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ sync helpers */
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
  // Same anchor, started `d` seconds later (a child of the anchor; d is at most 0.5 s).
  function Pd(h, T, name, d, e) {
    const a = T[name];
    return h.seg(a[0], at(h, a[0], a[1], a[3]) + d, a[2] === undefined ? 0.6 : a[2], e || 'out');
  }
  function gone(h, T, name) { return 1 - P(h, T, name, 'inOut'); }
  // Gate for the phase that follows the fade-out anchor `name`: opens only once the old phase is fully out.
  function gate(h, T, name) {
    const a = T[name];
    return h.seg(a[0], at(h, a[0], a[1], a[3]) + a[2] + 0.02, 0.2, 'lin');
  }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  /* ------------------------------------------------------------------ drawing helpers (from the template kit) */
  function tile(h, cx, cy, w, hh, lines, o = {}) {
    const g = h.group(o.parent);
    h.card(cx, cy, Math.max(0, w), Math.max(0, hh), { r: o.r === undefined ? 22 : o.r, fill: o.fill, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    const arr = Array.isArray(lines) ? lines : [lines];
    const size = o.size || 30, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, cx + (o.dx || 0), cy + (i - (arr.length - 1) / 2) * lh + (o.dy || 0),
      { size, weight: o.weight || 600, color: o.color || C.ink, parent: g, anchor: o.anchor }));
    return g;
  }
  function pill(h, cx, cy, w, hh, s, o = {}) {
    return tile(h, cx, cy, w, hh, s, {
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, color: o.color || C.white,
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  function txt(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor || 'start', parent: o.parent });
  }
  function lines(h, arr, x, y, o = {}) {          // a block of left-aligned (or centred) lines
    const g = h.group(o.parent), lh = o.lh || (o.size || 28) * 1.4;
    arr.forEach((s, i) => txt(h, s, x, y + i * lh, Object.assign({}, o, { parent: g })));
    return g;
  }
  function caption(h, s, o = {}) {
    return h.label(s, o.x || 100, o.y || 1000, { size: 22, weight: 500, color: C.grey, anchor: o.anchor || 'start', parent: o.parent });
  }
  function numChip(h, cx, cy, n, o = {}) {
    const g = h.group(o.parent);
    h.circle(cx, cy, o.r || 30, { fill: o.fill || C.navy, shadow: true, parent: g });
    h.label(String(n), cx, cy + 1, { size: o.size || 28, weight: 700, color: C.white, parent: g });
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
  function frame(h, x, y, w, hh, o = {}) {        // an outline rectangle (rings, dashed slots, highlights)
    return h.el('rect', { x, y, width: Math.max(0, w), height: Math.max(0, hh), rx: o.r === undefined ? 20 : o.r, fill: o.fill || 'none',
      stroke: o.stroke || C.blue, 'stroke-width': o.sw || 5, 'stroke-dasharray': o.dash || null }, o.parent);
  }
  function into(parent, el) { parent.appendChild(el); return el; }
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      box: [0, 'prompt about', .6], coo: [1, 'chief operating', .6], bubble: [1, 'typed', .6], rew: [2, 'rewrite', .6, -.2],
      ring: [3, 'practical', .6], bot: [4, 'model', .6], arrow: [4, 'model', .8], q: [4, 'guess', .6]
    },
    s02: {
      intro: [0, 'guesses', .6], chips: [0, 'order', .5], i1: [1, 'three decisions', .6], i2: [2, 'leaving them open', .6],
      i3: [3, 'write', .6], i4: [4, 'judging', .6], spine: [5, 'model call', 1.0]
    },
    s03: {
      cards: [0, 'pattern', .7], gcs: [1, 'gcs', .5, -.35], goalH: [2, 'goal', .5], goalB: [2, 'result', .6], sponsor: [3, 'asked for the work', .6],
      ctxH: [4, 'context', .5], ctxB: [4, 'cannot know', .6], reader: [5, 'who the answer', .5], facts: [5, 'verified', .5],
      material: [6, 'material', .5], sucH: [7, 'success', .5], sucB: [7, 'good answer', .6], tick: [7, 'check', .5, -.2],
      advice: [8, 'advice', .6], ms: [9, "microsoft's", .5], oa: [9, "openai's", .5], gg: [9, "google's", .5],
      a1: [10, 'clear instructions', .5], a2: [10, 'relevant context', .5], a3: [10, 'stated format', .5],
      a4: [11, 'success criteria', .6], ring: [12, 'test', .6]
    },
    s04: {
      box: [0, 'sentence', .6], gaps: [0, 'four gaps', .7, -.3], bot: [1, 'fills', .5], qs: [1, 'guess', .5],
      g1: [2, 'slow', .5, -.3], o1: [3, 'a target', .4], o2: [3, 'last year', .4], o3: [3, 'another insurer', .4],
      g2: [4, 'which files', .5], g3: [5, 'who reads', .5], g4: [6, 'say nothing', .5],
      p2: [7, 'researchers', .4], card: [7, 'carnegie', .6], pre: [8, 'preprint', .5], rev: [9, 'revised', .5],
      fam: [10, 'two model families', .5], chart: [11, 'requirements', .6], bar1: [11, 'requirements', .8],
      bar2: [12, 'twice', 1.0], lab2: [12, 'twice', .5], chg: [13, 'changed', .5], fix: [14, 'listing', .5],
      p3: [15, 'a separate', .4], card2: [15, 'text classification', .6], feb: [16, 'february', .5],
      spread: [16, 'varied more', 1.0], under: [17, 'underspecified', .5], drift: [18, 'drift', .6], tst: [19, 'test', .5, -.4]
    },
    s05: {
      cells: [0, 'context', .7], label: [1, 'each piece', .6], c1: [2, 'who the answer', .5], r1: [2, 'regulator', .5],
      r2: [3, 'claims handler', .5], c2: [4, 'facts', .5], pages: [5, "client's own pages", .6], c3: [6, 'constraints', .5],
      bar: [7, 'stated length', .8], c4: [8, 'an out', .5, -1.0], nf: [9, 'not found', .5], src: [10, "microsoft's", .6],
      ring: [11, 'false answers', .6], warn: [12, 'guarantees nothing', .5], ok: [13, 'checked', .5]
    },
    s06: {
      left: [0, 'success', .6], tick: [1, 'testable', .5], aim: [2, 'aim for', .5, -.3], f1: [3, 'form', .4], f2: [3, 'length', .4],
      f3: [3, 'rest on', .4, -.3], f4: [4, 'unknown', .4], ill: [5, 'for the insurer', .5], s1: [6, 'cites', .6],
      s2: [7, 'does not support', .6], s2b: [8, 'marked unknown', .5], right: [9, 'acceptance criteria', .6],
      people: [10, 'people', .6], pass: [11, 'passes', .6], nums: [12, 'numbers', .6], steer: [13, 'steer', .6], judge: [14, 'judge', .6]
    },
    s07: {
      left: [0, "insurer's prompt", .6], right: [1, 'compare', .6], ill: [2, 'illustrative', .5],
      goalH: [3, 'goal', .5], goal1: [3, 'list the stages', .6], goal1b: [4, 'attached files', .5], goal2: [5, 'report delay', .6],
      ctxH: [6, 'context', .5], ctx1: [6, 'chief operating', .6], ctx2: [7, 'only the pages', .6], nf: [8, 'not found', .5],
      sucH: [9, 'success criteria', .5], suc1: [9, 'cites its page', .6], suc2: [11, 'one page', .6], one: [11, 'one page', .5],
      small: [12, 'original', .6], check: [13, 'check', .5],
      p2: [14, 'each part', .4], disc: [14, 'discovery', .6], sub: [15, 'before we build', .5],
      r1: [16, 'sharpens the goal', .6], r2: [17, 'become the context', .6], r3: [18, 'shapes success', .6, -.2],
      chips: [19, 'sit in the prompt', .6], marked: [20, 'marked placeholders', .5], alone: [21, 'leave them alone', .6]
    },
    s08: {
      card: [0, 'fluent', .6], head: [1, 'the client', .6], nums: [2, 'three things', .5],
      q1: [3, 'question we agreed', .5], q1s: [4, 'sponsor', .5], q2: [5, 'every statement', .5], q3: [6, 'separates', .5],
      q3s: [7, 'inferred', .5], hyp: [8, 'illustration', .6], rows: [9, 'four causes', .5], pages: [10, 'no timing data', .6],
      w1: [11, 'bigger question', .5], n1: [12, 'stages', .5, -.3], fail: [13, 'fails', .5], inf: [14, 'inferred', .6],
      verdict: [15, 'finds the failure', .6], fluent: [16, 'fluency', .6]
    },
    s09: {
      mf: [0, 'foundry', .6], call: [1, 'model call', .6], old: [2, 'old name', .6, -.6], slot1: [3, 'deployment', .5],
      proj: [4, 'foundry project', .7], slot2: [5, 'standing instructions', .5], slot3: [5, "user's input", .5],
      div: [6, 'separate', .6], play: [7, 'playground', .5], py: [8, 'code', .5], link: [9, 'library', .6],
      dash: [10, 'somewhere to go', .6], pg: [11, 'goal', .5], pc: [11, 'rules', .5], ps: [11, 'success criteria', .5],
      std: [12, 'instructions', .5], dev: [13, 'developer', .5], pq: [14, 'question', .5], pa: [14, 'attached pages', .5, -.2],
      um: [14, "user's input", .5], prio: [15, 'priority', .5], belong: [16, 'belong there', .6]
    }
  };
  window.__SYNC__ = SYNC;

  /* ================================================================== s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.box = h.group();
      h.card(960, 470, 760, 200, { fill: C.white, stroke: C.blue, sw: 3, parent: s.box });
      pill(h, 690, 370, 150, 44, 'Prompt', { size: 24, parent: s.box });
      h.label('Look at these claim files and tell me', 960, 455, { size: 34, weight: 700, color: C.navy, parent: s.box });
      h.label('why claims are slow.', 960, 505, { size: 34, weight: 700, color: C.navy, parent: s.box });
      s.coo = h.group(); h.person(290, 520, 1.15, { parent: s.coo });
      h.label('Chief operating officer', 290, 650, { size: 26, weight: 700, color: C.navy, parent: s.coo });
      s.bubble = h.group();
      h.card(290, 330, 400, 86, { parent: s.bubble, stroke: C.tint3 });
      h.el('path', { d: 'M265,372 L290,404 L315,372 Z', fill: C.white }, s.bubble);
      h.label('Claims are too slow.', 290, 330, { size: 30, weight: 700, color: C.navy, parent: s.bubble });
      s.rew = h.group();
      frame(h, 580, 640, 760, 110, { stroke: C.tint3, sw: 4, dash: '16 12', parent: s.rew });
      h.label('Rewrite', 960, 695, { size: 30, weight: 700, color: C.grey, parent: s.rew });
      s.ring = frame(h, 570, 360, 780, 220, { stroke: C.blue, sw: 5, r: 28 });
      s.bot = h.group(); h.bot(1630, 480, 1.15, { parent: s.bot });
      h.label('Language model', 1630, 610, { size: 26, weight: 700, color: C.navy, parent: s.bot });
      s.arrow = h.arrow(1352, 470, 1540, 470, { color: C.tint3, w: 10 });
      s.q = h.group();
      pill(h, 1446, 400, 80, 68, '?', { fill: C.blue, size: 40, parent: s.q });
      h.label('What must it guess?', 1630, 680, { size: 28, weight: 700, color: C.navy, parent: s.q });
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      show(h, s.box, P(h, T, 'box'), { dy: 16 });
      show(h, s.coo, P(h, T, 'coo'), { dy: 20 });
      show(h, s.bubble, P(h, T, 'bubble'), { dy: 14 });
      show(h, s.rew, P(h, T, 'rew'), { dy: 12 });
      show(h, s.ring, P(h, T, 'ring'), { from: 1 });
      show(h, s.bot, P(h, T, 'bot'), { dy: 20, from: .8 });
      show(h, s.arrow, P(h, T, 'arrow'), { from: 1, dx: -24 });
      show(h, s.q, P(h, T, 'q'), { from: .7 });
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [370, 520, 670, 820];
      s.spine = h.line('M200,400 L200,790', { w: 6, color: C.tint3 });
      s.intro = txt(h, 'In this segment we will:', 140, 260, { size: 34, weight: 700, color: C.navy });
      s.n = Y.map((y, i) => numChip(h, 200, y, i + 1, { r: 34, size: 30 }));
      s.items = ['Define goal, context and success, the three parts of a prompt.',
        'Show the gaps a vague prompt leaves, and why they make results fragile.',
        'Write the context, an out and the success criteria for the insurer.',
        'Judge an answer against its criteria and place the prompt in a model call.']
        .map((t, i) => txt(h, t, 270, Y[i], { size: 32 }));
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      s.n.forEach((el, i) => show(h, el, Pd(h, T, 'chips', i * .12), { from: .6 }));
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => show(h, s.items[i], P(h, T, k), { dx: -20 }));
      drawIn(h, s.spine, P(h, T, 'spine', 'inOut'));
    }
  };

  /* ================================================================== s03 goal, context and success */
  SCENES.s03 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.ring = frame(h, 1326, 262, 508, 356, { stroke: C.blue, sw: 5, r: 28 });
      s.cards = X.map(x => h.card(x, 440, 500, 340, { fill: C.white, stroke: C.tint2 }));
      s.gcs = X.map((x, i) => numChip(h, x, 270, 'GCS'[i], { r: 30, size: 28, fill: C.blue }));
      const heads = ['Goal', 'Context', 'Success'];
      s.heads = X.map((x, i) => pill(h, x, 335, 220, 56, heads[i], { size: 28 }));
      const B = [['The result we want, in a', 'sentence the sponsor', 'would recognise.'],
        ['Who the answer is for,', 'the verified facts and', 'the material it may use.'],
        ['What a good answer looks', 'like, in terms we can', 'check.']];
      s.bodies = X.map((x, i) => {
        const g = h.group();
        B[i].forEach((t, k) => h.label(t, x, 410 + k * 40, { size: 28, weight: 600, color: C.ink, parent: g }));
        return g;
      });
      s.sponsor = pill(h, 340, 560, 200, 46, 'Sponsor', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.ctxChips = [['Reader', 820], ['Facts', 960], ['Material', 1100]].map(([t, x]) => pill(h, x, 560, 130, 46, t, { fill: C.tint2, color: C.navy, size: 22, shadow: false }));
      s.tick = h.group(); into(s.tick, h.badge(1470, 560, 'ok', 22)); txt(h, 'We can check it', 1505, 560, { size: 24, color: C.ink, parent: s.tick });
      s.advice = txt(h, 'What vendor prompting guides advise', 110, 685, { size: 26, weight: 700, color: C.navy });
      s.pubs = [['Microsoft', 770, 170], ['OpenAI', 950, 140], ['Google', 1110, 140]].map(([t, x, w]) => pill(h, x, 685, w, 44, t, { fill: C.tint1, color: C.navy, size: 22, shadow: false }));
      s.adv = [['Clear instructions.', 340, 770], ['Relevant context.', 960, 770], ['A stated format.', 1580, 770], ['Criteria and a test (Anthropic).', 1580, 852]]
        .map(([t, x, y]) => tile(h, x, y, 500, 64, t, { size: 24, fill: C.tint1, stroke: C.tint2, shadow: false }));
      s.note = caption(h, 'Prompting guides from Microsoft Learn (updated 5 June 2026), OpenAI, Google and Anthropic, read 21 December 2026.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s03;
      s.cards.forEach(c => show(h, c, P(h, T, 'cards'), { from: .97 }));
      s.gcs.forEach((c, i) => show(h, c, Pd(h, T, 'gcs', i * .2), { from: .6 }));
      ['goalH', 'ctxH', 'sucH'].forEach((k, i) => show(h, s.heads[i], P(h, T, k), { dy: 10 }));
      ['goalB', 'ctxB', 'sucB'].forEach((k, i) => show(h, s.bodies[i], P(h, T, k), { dy: 10 }));
      show(h, s.sponsor, P(h, T, 'sponsor'), { dy: 8 });
      ['reader', 'facts', 'material'].forEach((k, i) => show(h, s.ctxChips[i], P(h, T, k), { dy: 8 }));
      show(h, s.tick, P(h, T, 'tick'), { from: .7 });
      show(h, s.advice, P(h, T, 'advice'), { dx: -16 });
      ['ms', 'oa', 'gg'].forEach((k, i) => show(h, s.pubs[i], P(h, T, k), { dy: 8 }));
      ['a1', 'a2', 'a3', 'a4'].forEach((k, i) => show(h, s.adv[i], P(h, T, k), { dy: 10 }));
      show(h, s.ring, P(h, T, 'ring'), { from: 1 });
      show(h, s.note, P(h, T, 'advice'));
    }
  };

  /* ================================================================== s04 what a vague prompt leaves open */
  SCENES.s04 = {
    build(h) {
      const s = {}, X4 = [300, 740, 1180, 1620];
      s.p1 = h.group();
      s.box = tile(h, 820, 300, 1300, 100, 'Look at these claim files and tell me why claims are slow.', { size: 32, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, parent: s.p1 });
      s.bot = h.group(s.p1); h.bot(1655, 290, .7, { parent: s.bot }); h.label('Model', 1655, 370, { size: 24, weight: 700, color: C.navy, parent: s.bot });
      s.bus = h.line(`M820,350 L820,410 M${X4[0]},410 L${X4[3]},410 ` + X4.map(x => `M${x},410 L${x},478`).join(' '), { w: 4, color: C.tint3, parent: s.p1 });
      s.tiles = X4.map(x => h.card(x, 560, 400, 150, { fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p1 }));
      s.qs = X4.map(x => h.label('?', x, 565, { size: 44, weight: 700, color: C.tint3, parent: s.p1 }));
      const G = [['Slow against', 'what?'], ['Which files', 'and pages?'], ['Who reads it,', 'in what form?'], ['What if the files', 'say nothing?']];
      s.fills = X4.map((x, i) => {
        const g = h.group(s.p1);
        h.card(x, 560, 400, 150, { fill: C.white, stroke: C.blue, sw: 3, parent: g });
        numChip(h, x - 170, 495, i + 1, { r: 24, size: 22, parent: g });
        G[i].forEach((t, k) => h.label(t, x, 542 + k * 40, { size: 28, weight: 700, color: C.navy, parent: g }));
        return g;
      });
      s.opts = ['A target', 'Last year', 'Another insurer'].map((t, i) => h.label(t, 300, 690 + i * 40, { size: 24, weight: 600, color: C.grey, parent: s.p1 }));
      // phase 2: the Carnegie Mellon preprint
      s.p2 = h.group();
      s.card = h.group(s.p2);
      h.card(440, 470, 660, 380, { fill: C.white, stroke: C.tint2, parent: s.card });
      txt(h, 'Carnegie Mellon University', 140, 330, { size: 30, weight: 700, color: C.navy, parent: s.card });
      s.pre = txt(h, 'Preprint, May 2025', 140, 410, { size: 28, parent: s.p2 });
      s.rev = txt(h, 'Revised April 2026', 140, 470, { size: 28, parent: s.p2 });
      s.fam = lines(h, ['Versions of two model families,', 'GPT-4o and Llama 3'], 140, 540, { size: 26, color: C.ink, lh: 38, parent: s.p2 });
      const B0 = 900, U = 380;
      s.chart = h.group(s.p2);
      txt(h, 'Relative chance a result got worse', B0, 290, { size: 26, weight: 700, color: C.navy, parent: s.chart });
      h.line(`M${B0},370 L${B0},700`, { w: 4, color: C.grey, parent: s.chart });
      s.chg = txt(h, 'after a model or prompt change (stated = 1)', B0, 330, { size: 24, weight: 500, color: C.grey, parent: s.p2 });
      s.row1 = txt(h, 'Requirement stated', B0 + 20, 410, { size: 26, parent: s.p2 });
      s.bar1 = h.el('rect', { x: B0, y: 440, width: 0, height: 56, rx: 10, fill: C.blue }, s.p2);
      s.row2 = txt(h, 'Requirement left unstated', B0 + 20, 560, { size: 26, parent: s.p2 });
      s.bar2 = h.el('rect', { x: B0, y: 590, width: 0, height: 56, rx: 10, fill: C.navy }, s.p2);
      s.lab1 = txt(h, '1', B0 + U + 16, 468, { size: 28, weight: 700, color: C.navy, parent: s.p2 });
      s.lab2 = txt(h, 'About twice as likely', B0 + 24, 618, { size: 26, weight: 700, color: C.white, parent: s.p2 });
      s.fix = h.group(s.p2); into(s.fix, h.badge(925, 780, 'warn', 22)); txt(h, 'Listing every requirement did not reliably fix it.', 962, 780, { size: 26, parent: s.fix });
      s.U = U; s.B0 = B0;
      // phase 3: the text-classification preprint and the insurer
      s.p3 = h.group();
      s.card2 = h.group(s.p3);
      h.card(520, 420, 760, 230, { fill: C.white, stroke: C.tint2, parent: s.card2 });
      txt(h, 'Text classification preprint', 170, 370, { size: 30, weight: 700, color: C.navy, parent: s.card2 });
      s.feb = txt(h, 'First posted February 2026', 170, 440, { size: 28, parent: s.p3 });
      s.sp = h.group(s.p3);
      txt(h, 'Spread of results across prompt wordings (schematic)', 1000, 300, { size: 24, weight: 500, color: C.grey, parent: s.sp });
      txt(h, 'Clear instructions', 1000, 380, { size: 26, weight: 700, color: C.navy, parent: s.sp });
      h.line('M1000,420 L1780,420', { w: 3, color: C.tint2, parent: s.sp });
      h.line('M1000,540 L1780,540', { w: 3, color: C.tint2, parent: s.sp });
      s.dA = [-40, -15, 5, 25, 45].map(d => h.circle(1390 + d, 420, 11, { fill: C.blue, parent: s.sp }));
      s.dB = [-40, -15, 5, 25, 45].map(d => h.circle(1390 + d, 540, 11, { fill: C.navy, parent: s.p3 }));
      s.under = txt(h, 'Underspecified', 1000, 500, { size: 26, weight: 700, color: C.navy, parent: s.p3 });
      s.drift = tile(h, 900, 700, 1500, 90, 'A prompt that works today can drift tomorrow, so we state and test.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p3 });
      s.tst = h.badge(1695, 700, 'ok', 26); s.p3.appendChild(s.tst);
      s.note = caption(h, 'Preprints: arXiv 2505.13360, Carnegie Mellon University, 19 May 2025, revised 24 April 2026; arXiv 2602.04297, 4 February 2026.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s04;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.box, P(h, T, 'box'), { dy: 12 });
      drawIn(h, s.bus, P(h, T, 'gaps', 'inOut'));
      s.tiles.forEach((t, i) => show(h, t, Pd(h, T, 'gaps', i * .1), { from: .95 }));
      show(h, s.bot, P(h, T, 'bot'), { from: .8 });
      const gk = ['g1', 'g2', 'g3', 'g4'];
      s.qs.forEach((q, i) => show(h, q, Pd(h, T, 'qs', i * .1) * (1 - h.seg(T[gk[i]][0], at(h, T[gk[i]][0], T[gk[i]][1], T[gk[i]][3]) - .1, .2, 'lin')), { from: .6 }));
      s.fills.forEach((g, i) => show(h, g, Pd(h, T, gk[i], .12), { from: .94 }));
      ['o1', 'o2', 'o3'].forEach((k, i) => show(h, s.opts[i], P(h, T, k), { dy: 8 }));
      // phase 2
      h.set(s.p2, { o: gate(h, T, 'p2') * gone(h, T, 'p3') });
      show(h, s.card, P(h, T, 'card'), { dy: 12 });
      show(h, s.pre, P(h, T, 'pre'), { dx: -12 }); show(h, s.rev, P(h, T, 'rev'), { dx: -12 });
      show(h, s.fam, P(h, T, 'fam'), { dx: -12 });
      show(h, s.chart, P(h, T, 'chart'));
      show(h, s.row1, P(h, T, 'chart'));
      const b1 = P(h, T, 'bar1', 'inOut'); s.bar1.setAttribute('width', Math.max(0, s.U * b1)); h.set(s.bar1, { o: b1 > .001 ? 1 : 0 });
      show(h, s.lab1, b1 > .98 ? 1 : 0, { from: 1 });
      const b2 = P(h, T, 'bar2', 'inOut'); s.bar2.setAttribute('width', Math.max(0, 2 * s.U * b2)); h.set(s.bar2, { o: b2 > .001 ? 1 : 0 });
      show(h, s.row2, P(h, T, 'bar2'));
      show(h, s.lab2, P(h, T, 'lab2') * (b2 > .8 ? 1 : 0), { from: 1 });
      show(h, s.chg, P(h, T, 'chg'));
      show(h, s.fix, P(h, T, 'fix'), { dx: -14 });
      // phase 3
      h.set(s.p3, { o: gate(h, T, 'p3') });
      show(h, s.card2, P(h, T, 'card2'), { dy: 12 });
      show(h, s.feb, P(h, T, 'feb'), { dx: -12 });
      show(h, s.sp, P(h, T, 'feb'));
      const w = P(h, T, 'spread', 'inOut');
      s.dB.forEach((d, k) => { const base = [-40, -15, 5, 25, 45][k], wide = [-330, -150, 40, 210, 360][k]; h.set(d, { x: (wide - base) * w, o: P(h, T, 'feb') }); });
      show(h, s.under, P(h, T, 'under'), { dx: -12 });
      show(h, s.drift, P(h, T, 'drift'), { dy: 12 });
      show(h, s.tst, P(h, T, 'tst'), { from: .5 });
      show(h, s.note, P(h, T, 'box'));
    }
  };

  /* ================================================================== s05 context that earns its place */
  SCENES.s05 = {
    build(h) {
      const s = {}, CX = [530, 1390], CY = [400, 670], W = 800, HH = 240;
      const cell = i => ({ x: CX[i % 2], y: CY[i >> 1], l: CX[i % 2] - W / 2 });
      s.label = txt(h, 'Four parts of the context', 130, 240, { size: 26, weight: 700, color: C.navy });
      s.frames = [0, 1, 2, 3].map(i => h.card(cell(i).x, cell(i).y, W, HH, { fill: C.white, stroke: C.tint2 }));
      const heads = [['Audience', 200], ['Facts and material', 330], ['Constraints', 240], ['An out', 170]];
      const bodies = [['Who the answer is for, because', 'each reader needs a different note.'],
        ['The verified facts and the pages', 'the model may use.'],
        ['Use only the supplied text, and', 'keep to a stated length.'],
        ['Answer not found when the', 'pages do not say.']];
      s.cells = [0, 1, 2, 3].map(i => {
        const c = cell(i), g = h.group();
        pill(h, c.l + 40 + heads[i][1] / 2, c.y - 80, heads[i][1], 50, heads[i][0], { size: 26, parent: g });
        bodies[i].forEach((t, k) => txt(h, t, c.l + 40, c.y - 18 + k * 38, { size: 26, parent: g }));
        return g;
      });
      const c1 = cell(0), c2 = cell(1), c3 = cell(2), c4 = cell(3);
      s.r1 = pill(h, c1.l + 150, c1.y + 82, 220, 44, 'Regulator', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.r2 = pill(h, c1.l + 410, c1.y + 82, 260, 44, 'Claims handler', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.pages = h.group(); page(h, c2.x + 250, c2.y + 30, 1.1, { parent: s.pages }); page(h, c2.x + 320, c2.y + 30, 1.1, { parent: s.pages });
      s.barBg = h.el('rect', { x: c3.l + 40, y: c3.y + 68, width: 420, height: 26, rx: 13, fill: C.tint1 });
      s.bar = h.el('rect', { x: c3.l + 40, y: c3.y + 68, width: 0, height: 26, rx: 13, fill: C.blue });
      s.stop = h.line(`M${c3.l + 470},${c3.y + 58} L${c3.l + 470},${c3.y + 104}`, { w: 6, color: C.navy });
      s.lenL = txt(h, 'Stated length', c3.l + 490, c3.y + 81, { size: 22, weight: 600, color: C.grey });
      s.nf = pill(h, c4.l + 140, c4.y + 82, 200, 44, 'not found', { fill: C.navy, size: 24 });
      s.ring = frame(h, c4.x - W / 2 - 6, c4.y - HH / 2 - 6, W + 12, HH + 12, { stroke: C.blue, sw: 5, r: 28 });
      s.warn = h.group(); into(s.warn, h.badge(150, 860, 'warn', 22)); txt(h, 'It reduces false answers and guarantees nothing.', 186, 860, { size: 26, parent: s.warn });
      s.ok = h.group(); into(s.ok, h.badge(1150, 860, 'ok', 22)); txt(h, 'Every answer is still checked.', 1186, 860, { size: 26, parent: s.ok });
      s.src = caption(h, 'Microsoft Learn, Prompt engineering techniques, updated 5 June 2026. Written for GPT models; not advised for reasoning models.');
      s.c3 = c3;
      return s;
    },
    update(h, s) {
      const T = SYNC.s05;
      s.frames.forEach((f, i) => show(h, f, Pd(h, T, 'cells', i * .1), { from: .97 }));
      show(h, s.label, P(h, T, 'label'), { dx: -12 });
      ['c1', 'c2', 'c3', 'c4'].forEach((k, i) => show(h, s.cells[i], P(h, T, k), { dy: 10 }));
      show(h, s.r1, P(h, T, 'r1'), { dy: 8 }); show(h, s.r2, P(h, T, 'r2'), { dy: 8 });
      show(h, s.pages, P(h, T, 'pages'), { dy: 10 });
      const b = P(h, T, 'bar', 'inOut');
      show(h, s.barBg, P(h, T, 'c3'), { from: 1 });
      s.bar.setAttribute('width', Math.max(0, 420 * b)); h.set(s.bar, { o: b > .001 ? 1 : 0 });
      show(h, s.stop, P(h, T, 'c3'), { from: 1 });
      show(h, s.lenL, P(h, T, 'bar'));
      show(h, s.nf, P(h, T, 'nf'), { from: .8 });
      show(h, s.ring, P(h, T, 'ring'), { from: 1 });
      show(h, s.warn, P(h, T, 'warn'), { dx: -12 });
      show(h, s.ok, P(h, T, 'ok'), { dx: -12 });
      show(h, s.src, P(h, T, 'src'));
    }
  };

  /* ================================================================== s06 two kinds of criteria */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.left = h.group();
      h.card(520, 565, 790, 630, { fill: C.white, stroke: C.tint2, parent: s.left });
      pill(h, 480, 310, 540, 56, 'Success criteria in the prompt', { size: 26, parent: s.left });
      s.tick = h.badge(795, 310, 'ok', 24);
      s.aim = txt(h, 'What the model aims for', 160, 385, { size: 24, weight: 600, color: C.grey });
      s.f = [['Form', 220, 120], ['Length', 370, 150], ['What it rests on', 590, 260], ['The unknown', 275, 230]]
        .map(([t, x, w], i) => pill(h, x, i < 3 ? 445 : 510, w, 48, t, { fill: C.tint2, color: C.navy, size: 22, shadow: false }));
      s.ill = pill(h, 360, 590, 400, 44, 'Illustrative, for the insurer', { fill: C.grey, size: 22 });
      s.s1 = txt(h, 'Every statement cites the supplied text.', 160, 660, { size: 26 });
      s.s2 = txt(h, 'Anything unsupported is listed apart', 160, 715, { size: 26 });
      s.s2b = txt(h, 'as unknown.', 160, 755, { size: 26 });
      s.steer = tile(h, 520, 835, 700, 60, 'They steer the model.', { size: 28, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, shadow: false });
      s.right = h.group();
      h.card(1400, 565, 790, 630, { fill: C.white, stroke: C.tint2, parent: s.right });
      pill(h, 1400, 310, 400, 56, 'Acceptance criteria', { size: 26, parent: s.right });
      s.people = h.group();
      h.person(1090, 430, .5, { parent: s.people }); h.person(1160, 430, .5, { color: C.navy, parent: s.people });
      txt(h, 'People set them, usually with the client.', 1210, 430, { size: 24, parent: s.people });
      s.pass = h.group(); into(s.pass, h.badge(1060, 560, 'ok', 22)); txt(h, 'They decide whether an answer passes.', 1100, 560, { size: 26, parent: s.pass });
      s.nums = lines(h, ['They can carry numbers agreed', 'with the client.'], 1100, 650, { size: 26, lh: 40 });
      s.judge = tile(h, 1400, 835, 700, 60, 'They let people judge the answer.', { size: 28, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, shadow: false });
      s.note = caption(h, 'The insurer criteria are illustrative.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s06;
      show(h, s.left, P(h, T, 'left'), { dy: 12 });
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
      show(h, s.aim, P(h, T, 'aim'), { dx: -10 });
      ['f1', 'f2', 'f3', 'f4'].forEach((k, i) => show(h, s.f[i], P(h, T, k), { dy: 8 }));
      show(h, s.ill, P(h, T, 'ill'), { dy: 8 });
      show(h, s.s1, P(h, T, 's1'), { dx: -12 });
      show(h, s.s2, P(h, T, 's2'), { dx: -12 }); show(h, s.s2b, P(h, T, 's2b'), { dx: -12 });
      show(h, s.right, P(h, T, 'right'), { dy: 12 });
      show(h, s.people, P(h, T, 'people'), { dy: 8 });
      show(h, s.pass, P(h, T, 'pass'), { dx: -12 });
      show(h, s.nums, P(h, T, 'nums'), { dx: -12 });
      show(h, s.steer, P(h, T, 'steer'), { dy: 10 });
      show(h, s.judge, P(h, T, 'judge'), { dy: 10 });
      show(h, s.note, P(h, T, 'ill'));
    }
  };

  /* ================================================================== s07 the insurer's prompt, rewritten */
  SCENES.s07 = {
    build(h) {
      const s = {}, TOP = [340, 520, 700];
      // left, phase 1: the prompt as typed
      s.p1 = h.group();
      s.left = h.group(s.p1);
      h.card(360, 565, 520, 630, { fill: C.white, stroke: C.tint2, parent: s.left });
      pill(h, 360, 300, 220, 52, 'As typed', { fill: C.grey, size: 26, parent: s.left });
      ['Look at these claim', 'files and tell me why', 'claims are slow.'].forEach((t, k) => h.label(t, 360, 420 + k * 46, { size: 30, weight: 700, color: C.navy, parent: s.left }));
      s.small = lines(h, ['Asks why, with nothing', 'to check against.'], 360, 640, { size: 24, color: C.grey, anchor: 'middle', lh: 36, parent: s.p1 });
      // left, phase 2: what discovery supplies
      s.p2 = h.group();
      s.disc = h.group(s.p2);
      h.card(360, 565, 520, 630, { fill: C.white, stroke: C.tint2, parent: s.disc });
      pill(h, 360, 284, 420, 52, 'What discovery supplies', { size: 26, parent: s.disc });
      s.sub = h.label('Before we build anything.', 360, 336, { size: 24, weight: 500, color: C.grey, parent: s.p2 });
      const R = [['[What slow means', 'to the sponsor]'], ['[The claim files the', 'client will share]'], ['[How the sponsor wants', 'findings shown]']];
      s.rows = TOP.map((t, i) => {
        const g = h.group(s.p2), cy = t + 80;
        pill(h, 225, cy - 32, 190, 38, 'Still needed', { fill: C.tint2, color: C.navy, size: 22, shadow: false, parent: g });
        R[i].forEach((r, k) => txt(h, r, 130, cy + 12 + k * 34, { size: 24, weight: 600, color: C.ink, parent: g }));
        return g;
      });
      s.arrows = TOP.map(t => h.arrow(624, t + 90, 697, t + 90, { color: C.blue, w: 8, parent: s.p2 }));
      // right: the rewritten prompt, built part by part
      s.right = h.group();
      h.card(1250, 565, 1100, 630, { fill: C.white, stroke: C.blue, sw: 3, parent: s.right });
      txt(h, 'Rewritten with GCS', 730, 290, { size: 30, weight: 700, color: C.navy, parent: s.right });
      s.ill = pill(h, 1700, 290, 170, 42, 'Illustrative', { fill: C.grey, size: 22 });
      s.check = h.group(); into(s.check, h.badge(1112, 290, 'ok', 20)); txt(h, 'A question we can check', 1142, 290, { size: 24, parent: s.check });
      s.blocks = TOP.map(t => h.card(1250, t + 80, 1060, 166, { fill: C.tint1, stroke: C.tint2, shadow: false, r: 16 }));
      const heads = [['Goal', 130], ['Context', 160], ['Success', 160]];
      s.heads = TOP.map((t, i) => pill(h, 735 + heads[i][1] / 2, t + 32, heads[i][1], 42, heads[i][0], { size: 24 }));
      const L = [['List the stages a claim passes through, as the attached files', 'describe them, and say where the files themselves report delay.'],
        ['For the chief operating officer, early in the engagement.', 'Use only the attached pages. If they do not say, answer not found.'],
        ['Every statement cites its page. Unsupported statements go on', 'a list marked unknown. The answer fits on one page.']];
      s.L = TOP.map((t, i) => L[i].map((x, k) => txt(h, x, 745, t + 82 + k * 40, { size: 25, weight: 600, color: C.ink })));
      s.nf = pill(h, 1010, TOP[1] + 32, 170, 40, 'not found', { fill: C.navy, size: 22 });
      s.one = pill(h, 1010, TOP[2] + 32, 170, 40, 'One page', { fill: C.navy, size: 22 });
      const PH = ['[what slow means]', '[files the client shares]', '[how findings are shown]'];
      s.chips = TOP.map((t, i) => {
        const g = h.group();
        h.card(1570, t + 32, 380, 40, { r: 20, fill: C.white, stroke: C.tint3, sw: 2, shadow: false, parent: g });
        h.label(PH[i], 1570, t + 32, { size: 22, weight: 600, color: C.navy, parent: g });
        return g;
      });
      s.dash = TOP.map(t => frame(h, 1376, t + 8, 388, 48, { stroke: C.navy, sw: 3, dash: '10 7', r: 24 }));
      s.note = caption(h, 'Illustrative prompt with no facts about the insurer. Bracketed items stay placeholders until discovery supplies them.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s07;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.left, P(h, T, 'left'), { dy: 12 });
      show(h, s.small, P(h, T, 'small'), { dy: 8 });
      h.set(s.p2, { o: gate(h, T, 'p2') });
      show(h, s.disc, P(h, T, 'disc'), { dy: 12 });
      show(h, s.sub, P(h, T, 'sub'));
      const rk = ['r1', 'r2', 'r3'];
      s.rows.forEach((r, i) => show(h, r, P(h, T, rk[i]), { dx: -12 }));
      s.arrows.forEach((a, i) => show(h, a, Pd(h, T, rk[i], .2), { from: 1, dx: -16 }));
      show(h, s.right, P(h, T, 'right'), { from: .97 });
      show(h, s.ill, P(h, T, 'ill'), { from: .7 });
      show(h, s.check, P(h, T, 'check'), { from: .7 });
      const bk = ['goalH', 'ctxH', 'sucH'];
      s.blocks.forEach((b, i) => show(h, b, P(h, T, bk[i]), { from: .98 }));
      s.heads.forEach((b, i) => show(h, b, P(h, T, bk[i]), { dy: 8 }));
      const lk = [['goal1', 'goal2'], ['ctx1', 'ctx2'], ['suc1', 'suc2']];
      s.L.forEach((pair, i) => pair.forEach((el, k) => show(h, el, P(h, T, lk[i][k]), { dx: -12 })));
      show(h, s.nf, P(h, T, 'nf'), { from: .7 });
      show(h, s.one, P(h, T, 'one'), { from: .7 });
      const pulse = Math.sin(Math.PI * P(h, T, 'alone', 'inOut'));
      s.chips.forEach(c => h.set(c, { o: P(h, T, 'chips'), s: .85 + .15 * P(h, T, 'chips') + .05 * pulse }));
      s.dash.forEach(d => show(h, d, P(h, T, 'marked'), { from: 1 }));
      show(h, s.note, P(h, T, 'ill'));
    }
  };

  /* ================================================================== s08 reading an answer against the need */
  SCENES.s08 = {
    build(h) {
      const s = {};
      s.card = h.group();
      h.card(500, 560, 780, 580, { fill: C.white, stroke: C.tint2, parent: s.card });
      s.ghost = h.group();
      txt(h, 'An answer comes back', 150, 320, { size: 28, weight: 700, color: C.grey, parent: s.ghost });
      [0, 1, 2, 3, 4].forEach(k => h.el('rect', { x: 170, y: 400 + k * 60, width: k === 4 ? 340 : 640, height: 16, rx: 8, fill: C.tint2 }, s.ghost));
      s.hyp = h.group();
      txt(h, 'Hypothetical answer', 150, 320, { size: 28, weight: 700, color: C.navy, parent: s.hyp });
      pill(h, 590, 320, 170, 40, 'Illustrative', { fill: C.grey, size: 22, parent: s.hyp });
      s.fluent = pill(h, 780, 320, 160, 40, 'Reads well', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.rows = [0, 1, 2, 3].map(k => {
        const g = h.group(), y = 400 + k * 70;
        numChip(h, 175, y, k + 1, { r: 22, size: 22, parent: g });
        txt(h, 'Cause ' + ['one', 'two', 'three', 'four'][k] + ', in confident prose.', 215, y, { size: 26, parent: g });
        return g;
      });
      s.pages = h.group(); page(h, 180, 715, .7, { parent: s.pages }); txt(h, 'The attached pages hold no timing data.', 220, 715, { size: 24, parent: s.pages });
      s.inf = txt(h, 'Each cause is inferred, and nothing marks it.', 150, 800, { size: 24, weight: 700, color: C.navy });
      s.head = txt(h, 'Three questions for every answer', 1000, 280, { size: 30, weight: 700, color: C.navy });
      const Y = [380, 560, 720];
      s.nums = Y.map((y, i) => numChip(h, 1030, y, i + 1, { r: 26, size: 24 }));
      s.qs = [['Does it answer the question', 'we agreed?'], ['Does every statement rest', 'on the pages?'], ['Does it separate stated', 'from inferred?']]
        .map((q, i) => lines(h, q, 1080, Y[i] - 18, { size: 28, lh: 38 }));
      s.q1s = txt(h, 'At the level the sponsor needs.', 1080, Y[0] + 60, { size: 24, weight: 500, color: C.grey });
      s.n1 = txt(h, 'Causes, where we asked for stages.', 1080, Y[0] + 96, { size: 24, weight: 600, color: C.ink });
      s.q3s = txt(h, 'Stated by the files, or inferred.', 1080, Y[2] + 60, { size: 24, weight: 500, color: C.grey });
      s.w1 = h.badge(1790, Y[0], 'warn', 24);
      s.x2 = h.badge(1790, Y[1], 'stop', 24); s.x3 = h.badge(1790, Y[2], 'stop', 24);
      s.verdict = tile(h, 1410, 860, 820, 64, 'Well written, and it fails our success criteria.', { size: 26, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, shadow: false });
      s.note = caption(h, 'Hypothetical answer, for illustration only.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s08;
      const hy = P(h, T, 'hyp');
      show(h, s.card, P(h, T, 'card'), { dy: 12 });
      show(h, s.ghost, P(h, T, 'card') * (1 - h.seg(T.hyp[0], at(h, T.hyp[0], T.hyp[1]) - .3, .25, 'lin')), { from: 1 });
      show(h, s.hyp, hy, { dy: 8 });
      show(h, s.fluent, P(h, T, 'fluent'), { from: .7 });
      s.rows.forEach((r, i) => show(h, r, Pd(h, T, 'rows', i * .15), { dx: -12 }));
      show(h, s.pages, P(h, T, 'pages'), { dy: 8 });
      show(h, s.inf, P(h, T, 'inf'), { dx: -12 });
      show(h, s.head, P(h, T, 'head'), { dy: 8 });
      s.nums.forEach((n, i) => show(h, n, Pd(h, T, 'nums', i * .15), { from: .6 }));
      ['q1', 'q2', 'q3'].forEach((k, i) => show(h, s.qs[i], P(h, T, k), { dx: -12 }));
      show(h, s.q1s, P(h, T, 'q1s')); show(h, s.q3s, P(h, T, 'q3s'));
      show(h, s.n1, P(h, T, 'n1'), { dx: -10 });
      show(h, s.w1, P(h, T, 'w1'), { from: .5 });
      show(h, s.x2, P(h, T, 'fail'), { from: .5 }); show(h, s.x3, Pd(h, T, 'fail', .2), { from: .5 });
      show(h, s.verdict, P(h, T, 'verdict'), { dy: 10 });
      show(h, s.note, P(h, T, 'hyp'));
    }
  };

  /* ================================================================== s09 where the prompt sits in a model call */
  SCENES.s09 = {
    build(h) {
      const s = {};
      s.mf = pill(h, 275, 270, 330, 56, 'Microsoft Foundry', { size: 28 });
      s.old = txt(h, 'Formerly Azure AI Studio and Azure AI Foundry', 110, 325, { size: 24, weight: 500, color: C.grey });
      s.proj = h.group();
      frame(h, 110, 380, 610, 380, { stroke: C.blue, sw: 3, dash: '14 10', fill: C.tint1, parent: s.proj });
      txt(h, 'Foundry project', 140, 420, { size: 26, weight: 700, color: C.navy, parent: s.proj });
      h.bot(250, 590, .85, { parent: s.proj });
      h.label('Deployment', 250, 700, { size: 26, weight: 700, color: C.navy, parent: s.proj });
      txt(h, 'A model made available', 370, 570, { size: 24, parent: s.proj });
      txt(h, 'in this project.', 370, 606, { size: 24, parent: s.proj });
      s.play = pill(h, 270, 830, 310, 48, 'Playground in the portal', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.py = pill(h, 612, 830, 340, 48, 'Python library for projects', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.link = h.dotted('M790,830 L846,830', { w: 6, color: C.blue });
      // the call
      s.call = h.group();
      h.card(1310, 565, 980, 630, { fill: C.white, stroke: C.blue, sw: 3, parent: s.call });
      txt(h, 'Model call', 850, 290, { size: 30, weight: 700, color: C.navy, parent: s.call });
      s.slot1 = h.group();
      h.card(1310, 370, 920, 76, { fill: C.tint1, stroke: C.tint2, shadow: false, r: 16, parent: s.slot1 });
      txt(h, 'Deployment', 875, 370, { size: 26, weight: 700, color: C.navy, parent: s.slot1 });
      txt(h, '[deployment name]', 1080, 370, { size: 24, weight: 500, color: C.grey, parent: s.slot1 });
      s.arr = h.arrow(846, 392, 728, 470, { color: C.blue, w: 7 });
      s.slot2 = h.group();
      h.card(1310, 545, 920, 220, { fill: C.tint1, stroke: C.tint2, shadow: false, r: 16, parent: s.slot2 });
      txt(h, 'Instructions', 875, 470, { size: 26, weight: 700, color: C.navy, parent: s.slot2 });
      s.std = txt(h, 'Standing guidance,', 875, 515, { size: 24, weight: 500, color: C.grey });
      s.dev = txt(h, 'a developer or system message', 1122, 515, { size: 24, weight: 500, color: C.grey });
      s.pills2 = [['Goal', 960, 150], ['Context rules', 1170, 230], ['Success criteria', 1435, 260]].map(([t, x, w]) => pill(h, x, 600, w, 50, t, { size: 24 }));
      s.prio = pill(h, 1680, 470, 150, 42, 'Priority', { fill: C.blue, size: 22 });
      s.div = h.line('M880,668 L1740,668', { w: 3, color: C.tint3 });
      s.slot3 = h.group();
      h.card(1310, 770, 920, 170, { fill: C.tint1, stroke: C.tint2, shadow: false, r: 16, parent: s.slot3 });
      txt(h, 'Input', 875, 720, { size: 26, weight: 700, color: C.navy, parent: s.slot3 });
      s.um = txt(h, 'a user message', 980, 720, { size: 24, weight: 500, color: C.grey });
      s.pills3 = [['The question', 1000, 230], ['The attached pages', 1290, 300]].map(([t, x, w]) => pill(h, x, 795, w, 50, t, { fill: C.blue, size: 24 }));
      s.dash = [[850, 435, 920, 220], [850, 685, 920, 170]].map(([x, y, w, hh]) => frame(h, x, y, w, hh, { stroke: C.blue, sw: 3, dash: '12 9', r: 18 }));
      s.belong = frame(h, 846, 431, 928, 228, { stroke: C.navy, sw: 6, r: 20 });
      s.note = caption(h, 'Microsoft Learn: What is Microsoft Foundry, updated 16 December 2026; Foundry SDK quickstart, 2 December 2026. OpenAI prompt engineering guide.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      show(h, s.mf, P(h, T, 'mf'), { dy: 10 });
      show(h, s.call, P(h, T, 'call'), { from: .97 });
      show(h, s.old, P(h, T, 'old'), { dx: -12 });
      show(h, s.slot1, P(h, T, 'slot1'), { dy: 8 });
      show(h, s.proj, P(h, T, 'proj'), { dy: 12 });
      show(h, s.arr, Pd(h, T, 'proj', .3), { from: 1 });
      show(h, s.slot2, P(h, T, 'slot2'), { dy: 8 });
      show(h, s.slot3, P(h, T, 'slot3'), { dy: 8 });
      drawIn(h, s.div, P(h, T, 'div', 'inOut'));
      show(h, s.play, P(h, T, 'play'), { dy: 8 });
      show(h, s.py, P(h, T, 'py'), { dy: 8 });
      show(h, s.link, P(h, T, 'link'), { from: 1 });
      const dsh = P(h, T, 'dash') * (1 - P(h, T, 'pg'));
      s.dash.forEach(d => show(h, d, dsh, { from: 1 }));
      ['pg', 'pc', 'ps'].forEach((k, i) => show(h, s.pills2[i], P(h, T, k), { from: .8 }));
      show(h, s.std, P(h, T, 'std')); show(h, s.dev, P(h, T, 'dev'));
      show(h, s.pills3[0], P(h, T, 'pq'), { from: .8 }); show(h, s.pills3[1], P(h, T, 'pa'), { from: .8 });
      show(h, s.um, P(h, T, 'um'));
      show(h, s.prio, P(h, T, 'prio'), { from: .7 });
      show(h, s.belong, P(h, T, 'belong'), { from: 1 });
      show(h, s.note, P(h, T, 'mf'));
    }
  };
})();
