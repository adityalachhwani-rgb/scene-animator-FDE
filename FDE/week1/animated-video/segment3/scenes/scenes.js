/* FDE Week 1, Video 3: Finding the Real Problem Behind a Vague Request.
 *
 * Synchronization model (same as the Video 1 pilot): every visual element is anchored to the subtitle line that
 * speaks about it AND to the word in that line that names it. SYNC is the single table of anchors:
 * name -> [line index (0-based), anchor words, enter seconds, nudge?]. at() turns the word's position in the line into
 * a time inside that line's real voiced duration. The table is exposed as window.__SYNC__ for sync_matrix.py.
 * Rules: SKILL.md "scenes.js API"; references/animation-patterns.md. update() is a pure function of h.t.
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
  // Same anchor, delayed by d seconds (children of one anchor; d <= 0.5).
  function Pd(h, T, name, d, e) {
    const a = T[name];
    return h.seg(a[0], at(h, a[0], a[1], a[3]) + d, a[2] === undefined ? 0.6 : a[2], e || 'out');
  }
  function gone(h, T, name) { return 1 - P(h, T, name, 'inOut'); }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  /* ------------------------------------------------------------------ drawing helpers (from the template kit) */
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
      size: o.size || 28, weight: o.weight || 700, shadow: o.shadow, parent: o.parent
    });
  }
  function txt(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor || 'start', parent: o.parent });
  }
  function caption(h, s, o = {}) {
    return h.label(s, o.x || 100, o.y || 1000, { size: 22, weight: 500, color: C.grey, anchor: 'start', parent: o.parent });
  }
  function numChip(h, cx, cy, n, o = {}) {
    const g = h.group(o.parent);
    h.circle(cx, cy, o.r || 34, { fill: o.fill || C.navy, shadow: true, parent: g });
    h.label(String(n), cx, cy + 1, { size: o.size || 30, weight: 700, color: C.white, parent: g });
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
  function headR(h, x, y, col, parent) {      // arrow head pointing right, tip at (x, y)
    return h.el('path', { d: `M${x},${y} L${x - 24},${y - 14} L${x - 24},${y + 14} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  function headU(h, x, y, col, parent) {      // arrow head pointing up, tip at (x, y)
    return h.el('path', { d: `M${x},${y} L${x - 14},${y + 24} L${x + 14},${y + 24} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  function headD(h, x, y, col, parent) {      // arrow head pointing down, tip at (x, y)
    return h.el('path', { d: `M${x},${y} L${x - 14},${y - 24} L${x + 14},${y - 24} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  function qmark(h, cx, cy, r, parent) {       // a blue question marker
    const g = h.group(parent);
    h.circle(cx, cy, r, { fill: C.blue, parent: g });
    h.label('?', cx, cy + 1, { size: r * 1.2, weight: 700, color: C.white, parent: g });
    return g;
  }
  function dashBox(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: Math.max(0, w), height: Math.max(0, hh), rx: o.r || 18, fill: o.fill || C.white,
      stroke: o.stroke || C.tint3, 'stroke-width': o.sw || 3, 'stroke-dasharray': '12 9' }, o.parent);
  }
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }
  function into(parent, el) { parent.appendChild(el); return el; }

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      coo: [0, 'written', .7], sheet: [0, 'request', .7], slots: [1, 'four statements', .7],
      st1: [2, 'claims', .6], st2: [3, 'complaints', .6], st3: [4, 'regulator', .6], st4: [5, 'board', .6],
      fact: [6, 'fact', .5, -0.57], q: [7, 'what to fix', .5]
    },
    s02: {
      intro: [0, 'gaps', .6, -0.44], nums: [1, 'order', .5], i1: [2, 'three words', .6], t1: [2, 'discovery', .5],
      t2: [2, 'stakeholder', .5], t3: [2, 'executive sponsor', .5], i2: [3, 'each gap', .6], i3: [4, 'separate', .6],
      res: [4, 'result', .5], meth: [5, 'method', .5], i4: [6, 'sponsor interview', .6], spine: [7, 'four kinds', 1.2]
    },
    s03: {
      frames: [0, 'three words', .7], strip: [1, 'different things', .6], clash: [2, 'arguing', .5],
      p1out: [2, 'thing', .5], c1: [3, 'discovery', .6], first: [4, 'comes first', .5, -0.45], c2: [5, 'stakeholder', .6],
      coo: [6, 'chief operating officer', .5, -0.74], board: [6, 'board', .5], reg: [7, 'regulator', .5],
      hand: [7, 'handle claims', .5], pol: [8, 'policyholders', .5], c3: [9, 'executive sponsor', .6],
      funds: [10, 'funds', .5], closest: [11, 'closest', .6, -0.46], noOwner: [12, 'no owner', .6, -0.6],
      link: [13, 'part of discovery', 1.0], vary: [14, 'shift', .6], ask: [15, 'ask', .6]
    },
    s04: {
      stm: [0, 'four statements', .6], fields: [1, 'write', .9], q1: [2, 'compared with what', .6],
      q2: [3, 'complaints', .6], q3: [4, 'regulator', .6], q4: [5, 'ai solution', .6],
      p1out: [6, 'three things', .5], boxes: [6, 'missing', .6], b1: [7, 'no numbers', .5],
      b2: [7, 'description', .5], b3: [8, 'owner', .5], blank: [9, 'blank', .6], guess: [10, 'supplied', .6],
      take: [11, 'hear it back', .7, -0.46]
    },
    s05: {
      req: [0, 'requests', .6], cost: [1, 'costs', .5, -0.68], src: [2, 'rand', .6], num: [3, 'sixty-five', 1.2],
      ind: [4, 'fifty', .8], aca: [4, 'fifteen', .6], yrs: [5, 'five years', .6, -0.6], cap: [6, 'fail', .6],
      p1out: [7, 'the first', .5], rc: [7, 'first', .6], rcT: [8, 'misunderstanding', .7], ul: [9, 'solve', .7],
      k1: [10, 'wrong measure', .6, -0.46], k2: [11, 'workflow', .6], n1: [12, 'accounts', .6], n2: [13, 'associate', .6],
      n3: [14, 'how often', .6, -0.47], p2out: [15, 'for the insurer', .5], back: [15, 'insurer', .6],
      start: [16, 'starting point', .6], und: [17, 'understand', .6]
    },
    s06: {
      panels: [0, 'expectation', .7], people: [1, 'each stakeholder', .6], lhead: [2, "board's sentence", .6],
      quote: [2, 'ai solution', .6], meth: [3, 'method', .5, -0.48], dead: [3, 'deadline', .5], result: [4, 'result', .6, -0.44],
      rhead: [5, 'ask', .6], whom: [6, 'success', .5, -0.59], illus: [7, 'examples', .5], r1: [8, 'faster', .6, -0.48],
      r2: [9, 'evidence', .6], r3: [10, 'rework', .6, -0.51], diff: [11, 'three different', 1.0], tool: [12, 'one tool', .6],
      links: [12, 'badly', .7, -0.53], toolOut: [13, 'we write', .5], quotes: [13, 'own words', .6], heard: [14, 'heard', .5],
      guessed: [15, 'guessing', .5, -0.27], warn: [16, 'guess', .6, -0.55]
    },
    s07: {
      who: [0, 'turning', .6], lab: [1, 'interview', .6], n1: [2, 'preparation', .6], pub: [3, 'public', .6],
      time: [4, "sponsor's time", .6], b1: [5, 'the process', .5], b2: [5, 'the measures', .5], b3: [6, 'owner', .5],
      b4: [6, 'tried', .5, -0.48], b5: [7, 'good outcome', .5], bandOut: [8, 'when we ask', .5], n2: [8, 'ask', .6],
      agree: [8, 'agree', .6], use: [9, "what we'll do", .6], n3: [10, 'listen', .6], slow: [11, 'slow', .5, -0.63],
      names: [12, 'names', .5], n4: [13, 'write up', .6], fact: [14, 'facts', .4], opin: [14, 'opinions', .4, 0.33],
      guess: [14, 'guesses', .4], summ: [15, 'summary', .6], pulse: [16, 'corrections', 1.0], loop: [17, 'next conversation', 1.4]
    },
    s08: {
      cells: [0, 'questions', .7], lift: [1, 'four kinds', .6], slots: [2, 'gap', .6],
      g1: [3, 'process', .6, -0.5], h1: [4, 'open', .6], b1: [5, 'story', .6],
      g2: [6, 'slow', .6, -0.55], h2: [7, 'probing', .6], b2: [8, 'deeper', .6],
      g3: [9, 'numbers', .6], h3: [10, 'quantifying', .6], b3: [11, 'number', .6, -1.05],
      m1: [11, 'how many', .4, -0.73], m2: [11, 'how long', .4, -0.44], m3: [11, 'how often', .4],
      g4: [12, 'owner', .6], h4: [13, 'confirming', .6], b4: [14, 'says back', .6], tick: [15, 'catching', .5],
      take: [16, 'none of them', .7]
    },
    s09: {
      legend: [0, 'rehearse', .6], illus: [1, 'illustration', .5], capt: [2, 'none of the answers', .6],
      o1a: [3, 'walk us through', .6], o1b: [4, 'claim arrives', .5], o1c: [5, 'hears back', .5],
      r1: [6, 'slow everywhere', .6, -0.66], op: [7, 'feeling', .5], o2: [8, 'which claims', .6], r2: [9, 'slower', .6],
      p1out: [10, 'so we quantify', .5], o3a: [11, 'how many', .6], o3b: [12, 'how long', .5], r3: [13, 'find out', .6, -0.5],
      oq3: [14, 'open question', .5, -0.56], o4a: [15, 'say back', .6], o4b: [16, 'deadline', .5], o4c: [17, 'who owns', .5],
      r4: [18, 'partly', .6], oq4: [19, 'stays open', .5], p2out: [20, 'that rehearsal', .5], head: [20, 'question set', .6],
      rows: [21, 'real interview', .6], q1: [22, 'open', .5], q2: [22, 'probing', .5], q3: [22, 'quantifying', .5],
      q4: [22, 'confirming', .5], narrow: [23, 'narrow', 1.0], fields: [24, 'assumes none', .6],
      tf: [25, 'fact', .4, -0.69], to: [25, 'opinion', .4], tg: [25, 'guess', .4, -0.53], blankQ: [26, 'show us the number', .6]
    }
  };
  window.__SYNC__ = SYNC;

  /* ================================================================== s01 cover: the four statements */
  SCENES.s01 = {
    build(h) {
      const s = {}, Y = [430, 540, 650, 760];
      s.coo = h.group(); h.person(260, 540, 1.3, { parent: s.coo });
      h.label('Chief operating', 260, 690, { size: 26, weight: 700, color: C.navy, parent: s.coo });
      h.label('officer', 260, 724, { size: 26, weight: 700, color: C.navy, parent: s.coo });
      s.sheet = h.group();
      h.card(1080, 590, 1180, 580, { fill: C.white, stroke: C.tint2, parent: s.sheet });
      txt(h, 'The request', 540, 350, { size: 30, weight: 700, color: C.navy, parent: s.sheet });
      s.slots = Y.map(y => h.card(1060, y, 1060, 84, { fill: C.tint1, stroke: C.tint2, shadow: false }));
      const st = ['Claims are too slow.', 'Complaints are rising.', 'The regulator has started asking questions.', 'The board wants an AI solution within the quarter.'];
      s.st = st.map((t, i) => txt(h, t, 570, Y[i], { size: 30, weight: 600 }));
      s.fact = h.label('Sounds like a fact', 1580, 350, { size: 26, weight: 600, color: C.grey, anchor: 'end' });
      s.q = Y.map(y => qmark(h, 1540, y, 26));
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      show(h, s.coo, P(h, T, 'coo'), { dy: 20 });
      show(h, s.sheet, P(h, T, 'sheet'), { from: .97 });
      s.slots.forEach((el, i) => show(h, el, Pd(h, T, 'slots', i * .12), { from: 1 }));
      ['st1', 'st2', 'st3', 'st4'].forEach((k, i) => show(h, s.st[i], P(h, T, k), { dx: -16 }));
      show(h, s.fact, P(h, T, 'fact'));
      s.q.forEach((el, i) => show(h, el, Pd(h, T, 'q', i * .12), { from: .5 }));
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [330, 490, 650, 810];
      s.intro = txt(h, 'In this segment we will:', 140, 250, { size: 32, weight: 700, color: C.navy });
      s.spine = h.line(`M200,${Y[0] + 36} L200,${Y[3] - 36}`, { w: 6, color: C.tint3 });
      s.n = Y.map((y, i) => numChip(h, 200, y, i + 1));
      s.items = ['Define discovery, stakeholder and executive sponsor.', 'Turn each gap in the request into a question.',
        'Separate the result wanted from the method proposed.',
        'Prepare the sponsor interview with open, probing, quantifying and confirming questions.']
        .map((t, i) => txt(h, t, 270, Y[i], { size: 28 }));
      s.terms = [['Discovery', 380, 200], ['Stakeholder', 620, 230], ['Executive sponsor', 900, 290]]
        .map(([t, x, w]) => pill(h, x, Y[0] + 64, w, 50, t, { fill: C.tint2, color: C.navy, size: 22, shadow: false }));
      s.res = pill(h, 370, Y[2] + 64, 180, 50, 'Result', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.meth = pill(h, 570, Y[2] + 64, 180, 50, 'Method', { fill: C.tint1, color: C.ink, size: 22, shadow: false });
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      s.n.forEach((el, i) => show(h, el, Pd(h, T, 'nums', i * .12), { from: .6 }));
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => show(h, s.items[i], P(h, T, k), { dx: -20 }));
      ['t1', 't2', 't3'].forEach((k, i) => show(h, s.terms[i], P(h, T, k), { dy: 8 }));
      show(h, s.res, P(h, T, 'res'), { dy: 8 }); show(h, s.meth, P(h, T, 'meth'), { dy: 8 });
      drawIn(h, s.spine, P(h, T, 'spine', 'inOut'));
    }
  };

  /* ================================================================== s03 three words */
  SCENES.s03 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.frames = X.map(x => h.card(x, 545, 500, 570, { fill: C.white, stroke: C.tint2 }));
      // phase 1: three words, and one word read two ways
      s.p1 = h.group();
      s.words = [['Discovery', 560], ['Stakeholder', 960], ['Executive sponsor', 1360]].map(([t, x]) => pill(h, x, 360, 340, 60, t, { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p1 }));
      s.strip = h.group(s.p1);
      h.person(560, 560, .6, { parent: s.strip }); h.person(1360, 560, .6, { parent: s.strip });
      pill(h, 560, 690, 400, 56, 'Sponsor means funder.', { fill: C.tint1, stroke: C.tint3, color: C.ink, size: 26, weight: 600, shadow: false, parent: s.strip });
      pill(h, 1360, 690, 400, 56, 'Sponsor means owner.', { fill: C.tint1, stroke: C.tint3, color: C.ink, size: 26, weight: 600, shadow: false, parent: s.strip });
      s.clash = h.badge(960, 690, 'warn', 28); s.p1.appendChild(s.clash);
      // column 1
      s.h1 = pill(h, X[0], 310, 300, 64, 'Discovery', { size: 28 });
      s.b1 = tile(h, X[0], 420, 440, 130, ['Finding out what problem', 'a client really has, before', 'anyone proposes a solution.'], { size: 26, lh: 36, fill: 'none', stroke: 'none', shadow: false });
      s.first = pill(h, X[0], 560, 220, 52, 'Comes first', { fill: C.blue, size: 24 });
      // column 2
      s.h2 = pill(h, X[1], 310, 300, 64, 'Stakeholder', { size: 28 });
      s.b2 = tile(h, X[1], 400, 440, 80, ['Anyone affected by the', 'problem or by what we build.'], { size: 26, lh: 36, fill: 'none', stroke: 'none', shadow: false });
      s.chips = ['Chief operating officer', 'Board', 'Regulator', 'Claims handlers', 'Policyholders']
        .map((t, i) => pill(h, X[1], 500 + i * 66, 380, 52, t, { fill: C.tint2, color: C.navy, size: 24, shadow: false }));
      // column 3
      s.h3 = pill(h, X[2], 310, 360, 64, 'Executive sponsor', { size: 28 });
      s.b3a = h.label('Owns the outcome.', X[2], 390, { size: 26, weight: 600, color: C.ink });
      s.b3b = h.label('Usually funds the work.', X[2], 428, { size: 26, weight: 600, color: C.ink });
      s.closest = tile(h, X[2], 540, 400, 96, ['Chief operating officer', 'Closest so far'], { size: 24, lh: 34, fill: C.tint1, stroke: C.blue, sw: 3, shadow: false });
      s.noOwner = h.group();
      dashBox(h, X[2] + 20, 680, 340, 60, { stroke: C.navy, parent: s.noOwner });
      h.label('No owner named', X[2] + 20, 680, { size: 24, weight: 700, color: C.navy, parent: s.noOwner });
      into(s.noOwner, h.badge(X[2] - 180, 680, 'warn', 20));
      s.link = h.line(`M${X[2] + 20},712 L${X[2] + 20},872 L${X[0]},872 L${X[0]},${838 + 20}`, { w: 5, color: C.blue });
      s.linkHead = headU(h, X[0], 838, C.blue);
      // closing tile
      s.vary = h.group();
      h.card(960, 880, 1300, 52, { fill: C.tint1, stroke: C.blue, sw: 3, shadow: false, parent: s.vary });
      s.varyA = h.label('Meanings vary between organisations.', 520, 880, { size: 24, weight: 700, color: C.navy, anchor: 'start', parent: s.vary });
      s.varyB = h.label('So we ask what each person means.', 1020, 880, { size: 24, weight: 700, color: C.navy, anchor: 'start' });
      s.tick = h.badge(1540, 880, 'ok', 18);
      return s;
    },
    update(h, s) {
      const T = SYNC.s03, X = [340, 960, 1580];
      h.set(s.p1, { o: gone(h, T, 'p1out') });
      s.words.forEach((w, i) => show(h, w, Pd(h, T, 'frames', i * .15), { dy: 10 }));
      show(h, s.strip, P(h, T, 'strip'), { dy: 10 });
      show(h, s.clash, P(h, T, 'clash'), { from: .5 });
      s.frames.forEach((f, i) => show(h, f, Pd(h, T, 'c1', i * .1), { from: .97 }));
      const c1 = P(h, T, 'c1');
      show(h, s.h1, c1, { dy: 10 }); show(h, s.b1, c1);
      show(h, s.first, P(h, T, 'first'), { dy: 8 });
      show(h, s.h2, P(h, T, 'c2'), { dy: 10 }); show(h, s.b2, P(h, T, 'c2'));
      ['coo', 'board', 'reg', 'hand', 'pol'].forEach((k, i) => show(h, s.chips[i], P(h, T, k), { dx: -12 }));
      show(h, s.h3, P(h, T, 'c3'), { dy: 10 }); show(h, s.b3a, P(h, T, 'c3'));
      show(h, s.b3b, P(h, T, 'funds'));
      show(h, s.closest, P(h, T, 'closest'), { dy: 10 });
      show(h, s.noOwner, P(h, T, 'noOwner'), { dy: 10 });
      const linkK = gone(h, T, 'vary');
      const lk = P(h, T, 'link', 'inOut');
      drawIn(h, s.link, lk, linkK);
      show(h, s.linkHead, (lk > .98 ? 1 : 0) * linkK, { from: 1 });
      const v = Pd(h, T, 'vary', .45);
      show(h, s.vary, v, { from: .98 });
      show(h, s.varyB, P(h, T, 'ask'));
      show(h, s.tick, P(h, T, 'ask'), { from: .5 });
    }
  };

  /* ================================================================== s04 what the request leaves open */
  SCENES.s04 = {
    build(h) {
      const s = {}, Y = [330, 460, 590, 720];
      s.p1 = h.group();
      const st = ['Claims are too slow.', 'Complaints are rising.', 'The regulator is asking.', 'The board wants AI this quarter.'];
      s.st = st.map((t, i) => tile(h, 400, Y[i], 560, 90, t, { size: 26, fill: C.tint1, stroke: C.tint2, parent: s.p1 }));
      s.arrows = Y.map(y => { const g = h.group(s.p1); h.el('line', { x1: 692, y1: y, x2: 790, y2: y, stroke: C.tint3, 'stroke-width': 6 }, g); headR(h, 812, y, C.tint3, g); return g; });
      s.fields = Y.map(y => dashBox(h, 1300, y, 940, 90, { parent: s.p1 }));
      const qs = ['Too slow compared with what, and for which claims?', 'Complaints about the delay, or about something else?',
        'What exactly has the regulator asked?', 'Is an AI solution the answer, or only the first idea?'];
      s.qs = qs.map((t, i) => h.label(t, 1300, Y[i], { size: 26, weight: 700, color: C.navy, parent: s.p1 }));
      // phase 2: what is missing altogether
      s.p2 = h.group();
      const B = [['No numbers', 380], ['No process description', 960], ['No named owner', 1540]];
      s.boxes = B.map(([t, x]) => { const g = h.group(s.p2); dashBox(h, x, 450, 500, 220, { stroke: C.navy, parent: g }); return g; });
      s.blab = B.map(([t, x]) => h.label(t, x, 385, { size: 30, weight: 700, color: C.navy, parent: s.p2 }));
      s.blank = B.map(([t, x]) => { const g = h.group(s.p2); qmark(h, x, 455, 26, g); h.label('Answer left blank.', x, 515, { size: 24, weight: 500, color: C.grey, parent: g }); return g; });
      s.guess = h.group(s.p2);
      pill(h, 960, 660, 300, 60, 'Our guess', { fill: C.white, stroke: C.grey, color: C.grey, size: 26, parent: s.guess });
      into(s.guess, h.badge(1135, 660, 'stop', 22));
      s.take = tile(h, 960, 800, 1400, 84, 'Every gap is written as a question and answered later by evidence.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.note = caption(h, 'The request is the illustrative insurer case. No answers are known yet.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s04;
      h.set(s.p1, { o: gone(h, T, 'p1out') });
      s.st.forEach((el, i) => show(h, el, Pd(h, T, 'stm', i * .12), { dx: -16 }));
      s.arrows.forEach((el, i) => show(h, el, Pd(h, T, 'fields', i * .1), { from: 1, dx: -20 }));
      s.fields.forEach((el, i) => show(h, el, Pd(h, T, 'fields', i * .1), { from: .97 }));
      ['q1', 'q2', 'q3', 'q4'].forEach((k, i) => show(h, s.qs[i], P(h, T, k), { dx: -12 }));
      const p2 = Pd(h, T, 'boxes', .3);
      h.set(s.p2, { o: p2 });
      show(h, s.blab[0], P(h, T, 'b1')); show(h, s.blab[1], P(h, T, 'b2')); show(h, s.blab[2], P(h, T, 'b3'));
      s.boxes.forEach(el => show(h, el, p2, { from: .97 }));
      s.blank.forEach((el, i) => show(h, el, Pd(h, T, 'blank', i * .12), { from: .8 }));
      show(h, s.guess, P(h, T, 'guess'), { dy: 12 });
      show(h, s.take, P(h, T, 'take'), { dy: 12 });
      show(h, s.note, P(h, T, 'stm'));
    }
  };

  /* ================================================================== s05 RAND interviews */
  SCENES.s05 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.req = tile(h, 380, 320, 460, 76, 'Claims are too slow.', { size: 28, fill: C.tint1, stroke: C.tint2, parent: s.p1 });
      s.cost = h.badge(610, 290, 'warn', 22); s.p1.appendChild(s.cost);
      s.src = tile(h, 1320, 320, 640, 76, 'RAND Corporation, August 2024', { size: 28, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, parent: s.p1 });
      s.num = h.label('0', 440, 560, { size: 170, weight: 700, color: C.navy, parent: s.p1 });
      s.numLab = h.label('people interviewed', 440, 670, { size: 26, weight: 600, color: C.grey, parent: s.p1 });
      const B0 = 860, BS = 900 / 65;
      s.B = { B0, BS };
      s.barI = h.el('rect', { x: B0, y: 500, width: 0, height: 60, rx: 10, fill: C.blue }, s.p1);
      s.barA = h.el('rect', { x: B0 + 50 * BS + 4, y: 500, width: 0, height: 60, rx: 10, fill: C.navy }, s.p1);
      s.labI = txt(h, '50 from industry', B0, 600, { size: 26, weight: 700, color: C.blue, parent: s.p1 });
      s.labA = h.label('15 from academia', B0 + 900, 600, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.yrs = pill(h, 1310, 690, 420, 56, 'At least five years each', { fill: C.tint2, color: C.navy, size: 24, shadow: false, parent: s.p1 });
      s.cap = h.label('Experienced AI engineers and researchers interviewed about why AI projects fail.', 960, 810, { size: 28, weight: 600, color: C.ink, parent: s.p1 });
      // phase 2: the first root cause
      s.p2 = h.group();
      s.rc = pill(h, 960, 290, 420, 60, 'First root cause named', { size: 26, parent: s.p2 });
      s.rcT = tile(h, 960, 400, 1560, 96, 'Business leaders misunderstand or miscommunicate the problem the AI should solve.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint2, parent: s.p2 });
      s.ul = h.line('M260,462 L1660,462', { w: 5, color: C.blue, parent: s.p2 });
      s.k1 = h.group(s.p2); into(s.k1, h.badge(520, 545, 'warn', 20)); txt(h, 'Models optimised for the wrong measure.', 555, 545, { size: 28, parent: s.k1 });
      s.k2 = h.group(s.p2); into(s.k2, h.badge(520, 615, 'warn', 20)); txt(h, 'Tools that do not fit the real workflow.', 555, 615, { size: 28, parent: s.k2 });
      s.noteBox = h.card(960, 775, 1200, 160, { fill: C.white, stroke: C.tint3, sw: 3, shadow: false, parent: s.p2 });
      s.n1 = h.label('Interviews describe experience.', 960, 727, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.n2 = h.label('Associated with failure, as reported.', 960, 775, { size: 26, weight: 600, color: C.ink, parent: s.p2 });
      s.n3 = h.label('They do not measure how often projects fail.', 960, 823, { size: 26, weight: 600, color: C.ink, parent: s.p2 });
      // phase 3: back to the insurer
      s.p3 = h.group();
      s.back = tile(h, 960, 420, 720, 100, 'Claims are too slow.', { size: 36, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint2, parent: s.p3 });
      s.start = pill(h, 960, 560, 320, 60, 'Starting point', { fill: C.blue, size: 26, parent: s.p3 });
      s.und = h.group(s.p3);
      tile(h, 960, 700, 640, 80, 'Understand the problem first.', { size: 30, weight: 700, color: C.navy, fill: C.white, stroke: C.green, sw: 3, parent: s.und });
      into(s.und, h.badge(610, 700, 'ok', 24));
      s.note = caption(h, 'RAND Corporation, RR-A2680-1, published 13 August 2024. Practitioner interviews; they do not measure failure rates.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s05, { B0, BS } = s.B;
      h.set(s.p1, { o: gone(h, T, 'p1out') });
      show(h, s.req, P(h, T, 'req'), { dy: 10 });
      show(h, s.cost, P(h, T, 'cost'), { from: .5 });
      show(h, s.src, P(h, T, 'src'), { dy: 10 });
      const n = P(h, T, 'num', 'inOut');
      s.num.textContent = String(Math.round(65 * n));
      h.set(s.num, { o: n > .001 ? 1 : 0 }); show(h, s.numLab, n);
      const bi = P(h, T, 'ind', 'inOut'), ba = P(h, T, 'aca', 'inOut');
      s.barI.setAttribute('width', Math.max(0, 50 * BS * bi)); h.set(s.barI, { o: bi > .001 ? 1 : 0 });
      s.barA.setAttribute('width', Math.max(0, 15 * BS * ba - 4)); h.set(s.barA, { o: ba > .001 ? 1 : 0 });
      show(h, s.labI, P(h, T, 'ind')); show(h, s.labA, P(h, T, 'aca'));
      show(h, s.yrs, P(h, T, 'yrs'), { dy: 8 });
      show(h, s.cap, P(h, T, 'cap'));
      h.set(s.p2, { o: Pd(h, T, 'rc', .4) * gone(h, T, 'p2out') });
      show(h, s.rc, Pd(h, T, 'rc', .4), { dy: 8 });
      show(h, s.rcT, P(h, T, 'rcT'), { from: .97 });
      drawIn(h, s.ul, P(h, T, 'ul', 'inOut'));
      show(h, s.k1, P(h, T, 'k1'), { dx: -16 }); show(h, s.k2, P(h, T, 'k2'), { dx: -16 });
      show(h, s.noteBox, P(h, T, 'n1'), { from: 1 });
      show(h, s.n1, P(h, T, 'n1')); show(h, s.n2, P(h, T, 'n2')); show(h, s.n3, P(h, T, 'n3'));
      h.set(s.p3, { o: Pd(h, T, 'back', .4) });
      show(h, s.back, Pd(h, T, 'back', .4), { dy: 10 });
      show(h, s.start, P(h, T, 'start'), { dy: 8 });
      show(h, s.und, P(h, T, 'und'), { dy: 10 });
      show(h, s.note, P(h, T, 'src'));
    }
  };

  /* ================================================================== s06 result wanted, method proposed */
  SCENES.s06 = {
    build(h) {
      const s = {}, RY = [500, 630, 760];
      s.panels = [h.card(520, 575, 760, 640, { fill: C.white, stroke: C.tint2 }), h.card(1390, 575, 860, 640, { fill: C.white, stroke: C.tint2 })];
      s.people = RY.map(y => h.group());
      RY.forEach((y, i) => h.person(1040, y + 8, .42, { parent: s.people[i] }));
      s.lhead = pill(h, 520, 315, 420, 60, 'Method already named', { size: 26 });
      s.quote = tile(h, 520, 440, 620, 110, ['\u201CAn AI solution', 'within the quarter.\u201D'], { size: 30, lh: 42, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint2, shadow: false });
      s.meth = pill(h, 410, 570, 200, 52, 'Method', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.dead = pill(h, 630, 570, 200, 52, 'Deadline', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.result = h.group();
      dashBox(h, 520, 680, 260, 60, { stroke: C.grey, parent: s.result });
      h.label('Result?', 520, 680, { size: 26, weight: 700, color: C.grey, parent: s.result });
      s.tool = pill(h, 520, 810, 260, 56, 'AI solution', { fill: C.blue, size: 24 });
      s.links = RY.map(y => h.line(`M650,810 L1000,${y}`, { w: 4, color: C.tint3 }));
      s.marks = RY.map((y, i) => h.badge(1690, y, i === 0 ? 'ok' : 'warn', 20));
      s.rhead = pill(h, 1390, 315, 520, 60, 'Results stakeholders may want', { size: 26 });
      s.whom = txt(h, 'Success for whom?', 1000, 390, { size: 26, weight: 600, color: C.grey });
      s.illus = pill(h, 1680, 390, 180, 44, 'Illustrative', { fill: C.grey, size: 20 });
      const R = [['Chief operating officer', 'Claims settled faster.'], ['Regulator', 'Complaints handled properly.'], ['Claims handlers', 'Less rework.']];
      s.rows = R.map(([who, what], i) => { const g = h.group(); txt(h, who, 1090, RY[i] - 20, { size: 24, weight: 700, color: C.navy, parent: g });
        txt(h, what, 1112, RY[i] + 18, { size: 26, weight: 600, parent: g }); return g; });
      s.rings = RY.map(y => h.el('rect', { x: 1000, y: y - 52, width: 600, height: 104, rx: 18, fill: 'none', stroke: C.blue, 'stroke-width': 3 }));
      s.qm = RY.map(y => txt(h, '\u201C', 1092, y + 24, { size: 30, weight: 700, color: C.blue }));
      s.heard = RY.map(y => pill(h, 1690, y, 160, 46, 'Heard', { fill: C.white, stroke: C.tint3, color: C.grey, size: 22, shadow: false }));
      s.guessed = RY.map(y => pill(h, 1690, y, 160, 46, 'Guessed', { fill: C.white, stroke: C.tint3, color: C.ink, size: 22, shadow: false }));
      s.warn = RY.map(y => h.el('rect', { x: 1610, y: y - 23, width: 160, height: 46, rx: 23, fill: 'none', stroke: C.yellow, 'stroke-width': 4 }));
      return s;
    },
    update(h, s) {
      const T = SYNC.s06;
      s.panels.forEach((p, i) => show(h, p, Pd(h, T, 'panels', i * .2), { from: .97 }));
      s.people.forEach((p, i) => show(h, p, Pd(h, T, 'people', i * .15), { dy: 10 }));
      show(h, s.lhead, P(h, T, 'lhead'), { dy: 8 }); show(h, s.quote, P(h, T, 'quote'), { dy: 10 });
      show(h, s.meth, P(h, T, 'meth'), { dy: 8 }); show(h, s.dead, P(h, T, 'dead'), { dy: 8 });
      show(h, s.result, P(h, T, 'result'), { dy: 8 });
      show(h, s.rhead, P(h, T, 'rhead'), { dy: 8 }); show(h, s.whom, P(h, T, 'whom'));
      show(h, s.illus, P(h, T, 'illus'), { from: .8 });
      ['r1', 'r2', 'r3'].forEach((k, i) => show(h, s.rows[i], P(h, T, k), { dx: -14 }));
      s.rings.forEach((r, i) => { const a = Pd(h, T, 'diff', i * .15, 'inOut'); show(h, r, a * (1 - P(h, T, 'quotes')), { from: 1 }); });
      const tOut = gone(h, T, 'toolOut');
      show(h, s.tool, P(h, T, 'tool') * tOut, { dy: 8 });
      s.links.forEach((l, i) => drawIn(h, l, Pd(h, T, 'links', i * .12, 'inOut'), tOut));
      const hd = P(h, T, 'heard'), gs = P(h, T, 'guessed');
      s.marks.forEach((m, i) => show(h, m, Pd(h, T, 'links', .3 + i * .1) * gone(h, T, 'toolOut'), { from: .5 }));
      s.qm.forEach(q => show(h, q, P(h, T, 'quotes')));
      s.heard.forEach(el => show(h, el, hd * (1 - h.seg(15, Math.max(0, at(h, 15, 'guessing', T.guessed[3]) - .4), .3, 'inOut')), { from: 1 }));
      s.guessed.forEach(el => show(h, el, gs, { from: 1 }));
      s.warn.forEach(el => show(h, el, P(h, T, 'warn'), { from: 1 }));
    }
  };

  /* ================================================================== s07 preparing the sponsor interview */
  SCENES.s07 = {
    build(h) {
      const s = {}, X = [300, 740, 1180, 1620], NY = 440;
      s.who = h.group(); h.person(170, 300, .5, { parent: s.who });
      s.lab = txt(h, 'Executive sponsor interview', 230, 290, { size: 30, weight: 700, color: C.navy });
      s.nodes = ['Prepare', 'Ask', 'Listen', 'Write up'].map((t, i) => pill(h, X[i], NY, 300, 80, t, { size: 30 }));
      s.arrows = [0, 1, 2].map(i => { const g = h.group(); h.el('line', { x1: X[i] + 160, y1: NY, x2: X[i + 1] - 186, y2: NY, stroke: C.tint3, 'stroke-width': 6 }, g);
        headR(h, X[i + 1] - 162, NY, C.tint3, g); return g; });
      const sub = (t, x, y) => h.label(t, x, y, { size: 24, weight: 600, color: C.ink });
      s.pub = sub('Read what is public.', X[0], 530); s.time = sub("Save the sponsor's time.", X[0], 575);
      s.agree = sub('Agree the time.', X[1], 530); s.use = sub('Say how we use it.', X[1], 575);
      s.slow = pill(h, X[2], 530, 340, 48, 'Loaded words, like slow', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.names = pill(h, X[2], 592, 340, 48, 'Names to follow up', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.tags = ['Fact', 'Opinion', 'Guess'].map((t, i) => pill(h, X[3] - 135 + i * 135, 530, 124, 46, t, { fill: C.tint1, stroke: C.tint3, color: C.navy, size: 22, shadow: false }));
      s.summ = h.group(); page(h, X[3] - 120, 600, .55, { parent: s.summ }); txt(h, 'Summary to correct.', X[3] - 90, 600, { size: 22, weight: 600, parent: s.summ });
      // what we most need to learn
      s.band = h.group();
      s.bandLab = txt(h, 'What we most need to learn', 140, 690, { size: 26, weight: 700, color: C.grey, parent: s.band });
      s.bchips = [['Process', 300], ['Measures', 620], ['Owner', 940], ['Tried before', 1260], ['Good outcome', 1580]]
        .map(([t, x]) => pill(h, x, 770, 280, 56, t, { fill: C.tint1, stroke: C.tint3, color: C.navy, size: 24, shadow: false, parent: s.band }));
      s.ring = h.el('rect', { x: X[3] - 160, y: NY - 50, width: 320, height: 100, rx: 50, fill: 'none', stroke: C.navy, 'stroke-width': 5 });
      s.loop = h.line(`M${X[3]},650 L${X[3]},790 L${X[0]},790 L${X[0]},${620 + 22}`, { w: 6, color: C.blue });
      s.loopHead = headU(h, X[0], 620, C.blue);
      s.dot = h.circle(X[3], 650, 13, { fill: C.navy });
      s.footer = h.label('Each write-up shapes the next conversation.', 960, 850, { size: 26, weight: 600, color: C.navy });
      return s;
    },
    update(h, s) {
      const T = SYNC.s07;
      show(h, s.who, P(h, T, 'who'), { dy: 10 }); show(h, s.lab, P(h, T, 'lab'), { dx: -12 });
      ['n1', 'n2', 'n3', 'n4'].forEach((k, i) => show(h, s.nodes[i], P(h, T, k), { from: .85 }));
      ['n2', 'n3', 'n4'].forEach((k, i) => show(h, s.arrows[i], P(h, T, k), { from: 1, dx: -16 }));
      show(h, s.pub, P(h, T, 'pub')); show(h, s.time, P(h, T, 'time'));
      show(h, s.agree, P(h, T, 'agree')); show(h, s.use, P(h, T, 'use'));
      show(h, s.slow, P(h, T, 'slow'), { dy: 8 }); show(h, s.names, P(h, T, 'names'), { dy: 8 });
      ['fact', 'opin', 'guess'].forEach((k, i) => show(h, s.tags[i], P(h, T, k), { dy: 8 }));
      show(h, s.summ, P(h, T, 'summ'), { dx: -12 });
      const bo = gone(h, T, 'bandOut');
      h.set(s.band, { o: bo });
      show(h, s.bandLab, P(h, T, 'b1'));
      ['b1', 'b2', 'b3', 'b4', 'b5'].forEach((k, i) => show(h, s.bchips[i], P(h, T, k), { dy: 10 }));
      const pu = P(h, T, 'pulse', 'inOut');
      h.set(s.ring, { o: Math.sin(Math.PI * pu), s: 1 + .04 * Math.sin(Math.PI * pu) });
      const lp = P(h, T, 'loop', 'inOut');
      drawIn(h, s.loop, lp);
      show(h, s.loopHead, lp > .98 ? 1 : 0, { from: 1 });
      const dp = h.seg(17, at(h, 17, 'round again'), 1.4, 'inOut');
      const pt = h.along(s.loop, dp);
      h.set(s.dot, { x: pt.x - 1620, y: pt.y - 650, o: dp > 0 && dp < 1 ? 1 : 0 });
      show(h, s.footer, P(h, T, 'loop'));
    }
  };

  /* ================================================================== s08 four kinds of question, each from a gap */
  SCENES.s08 = {
    build(h) {
      const s = {}, CX = [530, 1390], CY = [415, 680], W = 820, HH = 244;
      const cell = i => ({ x: CX[i % 2], y: CY[i >> 1] });
      s.cells = [0, 1, 2, 3].map(i => h.card(cell(i).x, cell(i).y, W, HH, { fill: C.white, stroke: C.tint2 }));
      s.slots = [0, 1, 2, 3].map(i => dashBox(h, cell(i).x - 200, cell(i).y - 70, 340, 52, { fill: C.tint1 }));
      const G = ['No process description', 'The word slow', 'No numbers', 'No named owner'];
      s.gaps = G.map((t, i) => h.label(t, cell(i).x - 200, cell(i).y - 70, { size: 22, weight: 700, color: C.grey }));
      s.arrows = [0, 1, 2, 3].map(i => { const c = cell(i), g = h.group();
        h.el('line', { x1: c.x - 22, y1: c.y - 70, x2: c.x + 6, y2: c.y - 70, stroke: C.tint3, 'stroke-width': 5 }, g); headR(h, c.x + 28, c.y - 70, C.tint3, g); return g; });
      const H = ['Open', 'Probing', 'Quantifying', 'Confirming'];
      s.heads = H.map((t, i) => pill(h, cell(i).x + 190, cell(i).y - 70, 300, 60, t, { size: 28 }));
      const Bd = [['Invites a story in the', "client's own words."], ['Follows a word just said and', 'goes one level deeper.'], ['Turns a word into a number.'], ['Says back what we understood', 'and asks if it is right.']];
      s.bodies = Bd.map((ls, i) => tile(h, cell(i).x, cell(i).y + 35, 700, 80, ls, { size: 26, lh: 36, fill: 'none', stroke: 'none', shadow: false }));
      const c3 = cell(2);
      s.mini = ['How many?', 'How long?', 'How often?'].map((t, k) => pill(h, c3.x - 230 + k * 230, c3.y + 85, 200, 42, t, { fill: C.tint2, color: C.navy, size: 20, shadow: false }));
      const c4 = cell(3);
      s.tick = h.badge(c4.x + 370, c4.y + 90, 'ok', 20);
      s.take = tile(h, 960, 872, 1300, 60, 'None of the four kinds of question assumes the answer.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.cellsXY = [0, 1, 2, 3].map(cell);
      return s;
    },
    update(h, s) {
      const T = SYNC.s08;
      s.cells.forEach((c, i) => {
        const lift = Math.sin(Math.PI * Pd(h, T, 'lift', i * .12, 'inOut'));
        show(h, c, Pd(h, T, 'cells', i * .12), { from: .97, y: -10 * lift });
      });
      s.slots.forEach((el, i) => show(h, el, Pd(h, T, 'slots', i * .1), { from: 1 }));
      ['g1', 'g2', 'g3', 'g4'].forEach((k, i) => show(h, s.gaps[i], P(h, T, k), { dy: 6 }));
      ['h1', 'h2', 'h3', 'h4'].forEach((k, i) => { show(h, s.arrows[i], P(h, T, k), { from: 1, dx: -14 }); show(h, s.heads[i], P(h, T, k), { from: .85 }); });
      ['b1', 'b2', 'b3', 'b4'].forEach((k, i) => show(h, s.bodies[i], P(h, T, k)));
      ['m1', 'm2', 'm3'].forEach((k, i) => show(h, s.mini[i], P(h, T, k), { dy: 6 }));
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
      show(h, s.take, P(h, T, 'take'), { dy: 10 });
    }
  };

  /* ================================================================== s09 illustrative exchange, then the question set */
  SCENES.s09 = {
    build(h) {
      const s = {};
      // legend, shared by phases 1 and 2
      s.legend = h.group();
      h.circle(160, 290, 16, { fill: C.navy, parent: s.legend }); txt(h, 'We', 190, 290, { size: 26, weight: 700, color: C.navy, parent: s.legend });
      h.circle(330, 290, 16, { fill: C.blue, parent: s.legend }); txt(h, 'Chief operating officer', 360, 290, { size: 26, weight: 700, color: C.blue, parent: s.legend });
      s.illus = pill(h, 1640, 290, 300, 50, 'Illustrative exchange', { fill: C.grey, size: 22 });
      s.capt = caption(h, 'Illustrative exchange. None of the answers is a fact about the insurer.');
      const ours = (cx, cy, w, hh, parent) => h.card(cx, cy, w, hh, { fill: C.white, stroke: C.navy, sw: 3, parent });
      const theirs = (cx, cy, w, hh, parent) => h.card(cx, cy, w, hh, { fill: C.tint1, stroke: C.tint3, sw: 2, shadow: false, parent });
      const typeTag = (t, y, parent) => pill(h, 190, y, 190, 44, t, { fill: C.navy, size: 22, parent });
      const line = (t, x, y, parent, col) => txt(h, t, x, y, { size: 26, weight: 600, color: col || C.ink, parent });
      // phase 1
      s.p1 = h.group();
      s.b1 = h.group(s.p1); ours(835, 410, 1040, 140, s.b1); typeTag('Open', 410, s.b1);
      s.o1a = line('Walk us through what happens', 345, 372, s.p1);
      s.o1b = line('from the moment a claim arrives', 345, 410, s.p1);
      s.o1c = line('to the moment the policyholder hears back.', 345, 448, s.p1);
      s.r1 = h.group(s.p1); theirs(1290, 535, 940, 64, s.r1); line("It's slow everywhere, honestly.", 850, 535, s.r1, C.navy);
      s.op = pill(h, 1660, 535, 150, 40, 'Opinion', { fill: C.white, stroke: C.yellow, color: C.ink, size: 20, shadow: false, parent: s.p1 });
      s.o2 = h.group(s.p1); ours(835, 640, 1040, 64, s.o2); typeTag('Probing', 640, s.o2); line('Which claims feel slowest, and slow compared with what?', 345, 640, s.o2);
      s.r2 = h.group(s.p1); theirs(1290, 745, 940, 64, s.r2); line('Slower than customers expect. Complaints are up.', 850, 745, s.r2, C.navy);
      // phase 2
      s.p2 = h.group();
      s.b3 = h.group(s.p2); ours(835, 385, 1040, 100, s.b3); typeTag('Quantifying', 385, s.b3);
      s.o3a = line('How many claims arrived last month,', 345, 366, s.p2);
      s.o3b = line('and how long did a typical one take?', 345, 404, s.p2);
      s.r3 = h.group(s.p2); theirs(1290, 500, 940, 64, s.r3); line("I'd have to find out.", 850, 500, s.r3, C.navy);
      s.oq3 = h.group(s.p2); dashBox(h, 1620, 500, 230, 42, { stroke: C.navy, parent: s.oq3 }); h.label('Open question', 1620, 500, { size: 20, weight: 700, color: C.navy, parent: s.oq3 });
      s.b4 = h.group(s.p2); ours(835, 625, 1040, 100, s.b4); typeTag('Confirming', 625, s.b4);
      s.o4b = line("The deadline is the board's, and the request is yours.", 345, 606, s.p2);
      s.o4c = line('Is that right, and who owns the result?', 345, 644, s.p2);
      s.r4 = h.group(s.p2); theirs(1290, 740, 940, 64, s.r4); line('Partly. The owner needs more thought.', 850, 740, s.r4, C.navy);
      s.oq4 = h.group(s.p2); dashBox(h, 1620, 740, 230, 42, { stroke: C.navy, parent: s.oq4 }); h.label('Open question', 1620, 740, { size: 20, weight: 700, color: C.navy, parent: s.oq4 });
      // phase 3: the question set
      s.p3 = h.group();
      s.head = txt(h, 'Question set for the sponsor interview', 140, 280, { size: 32, weight: 700, color: C.navy, parent: s.p3 });
      const RY = [390, 500, 610, 720];
      s.rowBg = RY.map(y => h.card(975, y, 1610, 92, { fill: C.white, stroke: C.tint2, shadow: false, parent: s.p3 }));
      const QT = [['Open', 'Walk us through a claim, from arrival to the reply.'], ['Probing', 'Which claims feel slowest, and slow compared with what?'],
        ['Quantifying', 'How many claims last month, and how long did one take?'], ['Confirming', "The deadline is the board's. Is that right, and who owns it?"]];
      s.qrows = QT.map(([t, q], i) => { const g = h.group(s.p3); pill(h, 290, RY[i], 210, 50, t, { size: 22, parent: g });
        txt(h, q, 410, RY[i], { size: 26, weight: 600, parent: g }); return g; });
      s.fields = RY.map(y => dashBox(h, 1600, y, 300, 64, { parent: s.p3 }));
      s.fieldLab = h.label('Answer as heard', 1600, 330, { size: 22, weight: 700, color: C.grey, parent: s.p3 });
      s.narrow = h.line(`M120,${RY[0] - 30} L120,${RY[3] + 6}`, { w: 6, color: C.blue, parent: s.p3 });
      s.narrowHead = headD(h, 120, RY[3] + 30, C.blue, s.p3);
      s.broadL = txt(h, 'Broad', 90, RY[0] - 58, { size: 22, weight: 700, color: C.blue, parent: s.p3 });
      s.narrowL = txt(h, 'Narrow', 90, RY[3] + 62, { size: 22, weight: 700, color: C.blue, parent: s.p3 });
      s.tags = ['Fact', 'Opinion', 'Guess'].map((t, i) => pill(h, 1465 + i * 135, 830, 124, 46, t, { fill: C.tint1, stroke: C.tint3, color: C.navy, size: 22, shadow: false, parent: s.p3 }));
      s.tagLab = h.label('Each answer marked', 1385, 830, { size: 22, weight: 600, color: C.grey, anchor: 'end', parent: s.p3 });
      s.blankQ = qmark(h, 1600, RY[2], 22, s.p3);
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      const p3in = Pd(h, T, 'head', .3), legendK = gone(h, T, 'p2out');
      show(h, s.legend, P(h, T, 'legend') * legendK, { dy: 8 });
      show(h, s.illus, P(h, T, 'illus') * legendK, { from: .8 });
      show(h, s.capt, P(h, T, 'capt') * legendK);
      h.set(s.p1, { o: gone(h, T, 'p1out') });
      show(h, s.b1, P(h, T, 'o1a'), { dy: 10 });
      show(h, s.o1a, P(h, T, 'o1a')); show(h, s.o1b, P(h, T, 'o1b')); show(h, s.o1c, P(h, T, 'o1c'));
      show(h, s.r1, P(h, T, 'r1'), { dy: 10 }); show(h, s.op, P(h, T, 'op'), { from: .7 });
      show(h, s.o2, P(h, T, 'o2'), { dy: 10 }); show(h, s.r2, P(h, T, 'r2'), { dy: 10 });
      h.set(s.p2, { o: h.seg(10, at(h, 10, 'so we quantify') + .55, .6, 'out') * legendK });
      show(h, s.b3, P(h, T, 'o3a'), { dy: 10 }); show(h, s.o3a, P(h, T, 'o3a')); show(h, s.o3b, P(h, T, 'o3b'));
      show(h, s.r3, P(h, T, 'r3'), { dy: 10 }); show(h, s.oq3, P(h, T, 'oq3'), { from: .8 });
      show(h, s.b4, P(h, T, 'o4a'), { dy: 10 }); show(h, s.o4b, P(h, T, 'o4b')); show(h, s.o4c, P(h, T, 'o4c'));
      show(h, s.r4, P(h, T, 'r4'), { dy: 10 }); show(h, s.oq4, P(h, T, 'oq4'), { from: .8 });
      h.set(s.p3, { o: p3in });
      show(h, s.head, p3in, { dx: -12 });
      s.rowBg.forEach((r, i) => show(h, r, Pd(h, T, 'rows', i * .1), { from: .98 }));
      ['q1', 'q2', 'q3', 'q4'].forEach((k, i) => show(h, s.qrows[i], P(h, T, k), { dx: -14 }));
      const nw = P(h, T, 'narrow', 'inOut');
      drawIn(h, s.narrow, nw); show(h, s.narrowHead, nw > .98 ? 1 : 0, { from: 1 });
      show(h, s.broadL, nw); show(h, s.narrowL, nw > .98 ? 1 : 0, { from: 1 });
      s.fields.forEach((f, i) => show(h, f, Pd(h, T, 'fields', i * .1), { from: .97 }));
      show(h, s.fieldLab, P(h, T, 'fields'));
      ['tf', 'to', 'tg'].forEach((k, i) => show(h, s.tags[i], P(h, T, k), { dy: 8 }));
      show(h, s.tagLab, P(h, T, 'tf'));
      show(h, s.blankQ, P(h, T, 'blankQ'), { from: .5 });
    }
  };
})();
