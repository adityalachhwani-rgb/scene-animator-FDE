/* FDE Week 1, Video 7: Scoring Answers Against Verified Facts.
 *
 * Synchronization model (same as the Video 1 pilot): every visual element is anchored to the subtitle line that speaks
 * about it AND to the word in that line that names it. SYNC is the single table of anchors: name -> [line index
 * (0-based), anchor words, enter seconds, nudge?]. at() turns the word's position in the line into a time inside that
 * line's real voiced duration. The table is exposed as window.__SYNC__ and measured by sync_matrix.py.
 * update() is a pure function of h.t: every element is set on every call.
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
  function gone(h, T, name) { return 1 - P(h, T, name, 'inOut'); }
  // A later phase fades in only after the old one has gone (anchor + 0.6 s).
  function phaseIn(h, T, name) { const a = T[name]; return h.seg(a[0], at(h, a[0], a[1], a[3]) + 0.6, 0.6, 'out'); }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  /* ------------------------------------------------------------------ drawing helpers */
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
      r: hh / 2, fill: o.fill || C.navy, stroke: o.stroke || o.fill || C.navy, sw: o.sw, color: o.color || C.white,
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
    h.circle(cx, cy, o.r || 34, { fill: o.fill || C.navy, stroke: o.stroke, sw: o.sw, shadow: o.shadow, parent: g });
    h.label(String(n), cx, cy + 1, { size: o.size || 30, weight: 700, color: o.color || C.white, parent: g });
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
  function headR(h, x, y, col, parent) {
    return h.el('path', { d: `M${x},${y} L${x - 24},${y - 14} L${x - 24},${y + 14} Z`, fill: col || C.tint3, stroke: col || C.tint3, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }
  function into(parent, el) { parent.appendChild(el); return el; }
  function ring(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: Math.max(0, w), height: Math.max(0, hh), rx: o.r === undefined ? hh / 2 : o.r,
      fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.sw || 4, 'stroke-dasharray': o.dash || null }, o.parent);
  }
  function badgeIn(h, parent, cx, cy, kind, r) { return into(parent, h.badge(cx, cy, kind, r)); }
  const pulse = p => 1 + 0.12 * Math.sin(Math.PI * p);

  /* ------------------------------------------------------------------ the scoring diagram (scenes 4 and 5) */
  const SX = 330, SW = 240, FX = 880, FW = 200;
  const SY = i => 300 + i * 72, FY = j => 285 + j * 60;
  const CORRECT = [0, 1, 2, 4, 5, 6], WRONG = 3, MADE = 7, NOTFOUND = [7, 8, 9];
  function diagram(h) {
    const d = {};
    d.shead = h.label('The answer', SX, 245, { size: 26, weight: 700, color: C.navy });
    d.fhead = h.label('Gold set, claims process', FX, 235, { size: 26, weight: 700, color: C.navy });
    d.facts = [...Array(10)].map((_, j) => pill(h, FX, FY(j), FW, 46, 'Fact ' + (j + 1), { fill: C.white, stroke: C.blue, sw: 3, color: C.navy, size: 22, shadow: false }));
    d.stmts = [...Array(8)].map((_, i) => pill(h, SX, SY(i), SW, 50, 'Statement ' + (i + 1), { fill: C.tint1, stroke: C.tint2, sw: 2, color: C.ink, size: 24, shadow: false }));
    const link = (i, j, col) => h.line(`M${SX + SW / 2 + 6},${SY(i)} L${FX - FW / 2 - 6},${FY(j)}`, { w: 5, color: col });
    d.links = CORRECT.map(i => link(i, i, C.green));
    d.wrongLink = link(WRONG, WRONG, C.red);
    d.sOk = CORRECT.map(i => h.badge(185, SY(i), 'ok', 17));
    d.sWrong = h.badge(185, SY(WRONG), 'stop', 17);
    d.sMade = h.badge(185, SY(MADE), 'warn', 17);
    return d;
  }
  function countRow(h, y, kind, label, value, parent) {
    const g = h.group(parent);
    if (kind) badgeIn(h, g, 1145, y, kind, 17);
    h.label(label, 1180, y, { size: 28, weight: 600, color: C.ink, anchor: 'start', parent: g });
    h.label(String(value), 1520, y, { size: 32, weight: 700, color: C.navy, anchor: 'end', parent: g });
    return g;
  }

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      ans: [0, 'answer', .6], gold: [1, 'gold set', .6], ten: [1, 'ten facts', .5], who: [2, 'someone', .6],
      tick: [2, 'verified', .5, -0.4], slots: [3, 'is what', .6], q1: [3, 'right', .6], q2: [3, 'what we needed', .6]
    },
    s02: {
      intro: [0, 'first', .5], i1: [0, 'measures', .6], f1: [0, 'pass mark', .5], i2: [1, 'hand score', .6], f2: [1, 'one answer', .5],
      i3: [2, 'second run', .6], f3: [2, 'risk', .5], i4: [3, 'review', .6], f4: [3, 'fix', .5, -0.6], spine: [3, 'fix', 1.0, -0.6]
    },
    s03: {
      frames: [0, 'fraction', .6], bars: [1, 'divide by', .5, -0.4], h1: [2, 'precision', .5], n1: [3, 'correct statements', .5],
      d1: [4, 'every statement', .5, 0.4], h2: [5, 'recall', .5], n2: [6, 'verified facts', .5], d2: [7, 'every verified fact', .5],
      gs1: [8, 'statements come', .6], gs2: [8, 'facts come', .6], h3: [9, 'pass mark', .5], lvl: [9, 'level', .7], adv: [10, 'in advance', .5, 0.5],
      use: [10, 'stated use', .5], p2: [11, 'pull apart', .6], e1: [12, 'one thing', .6, -0.5], pr1: [13, 'perfect precision', .5],
      rc1: [13, 'one fact in ten', .5, -0.4], e2: [14, 'everything', .7], rc2: [15, 'find most', .5], pr2: [15, 'unsupported', .5],
      both: [16, 'needs both', .6], fal: [17, 'wrong statement', .5, -0.45], mis: [17, 'missing', .5]
    },
    s04: {
      illus: [0, 'illustrative', .5], facts: [1, 'ten verified', .7], fhead: [2, 'claims process', .5], stmts: [3, 'eight statements', .7],
      ring: [4, 'each statement', .5], probe: [4, 'fact it matches', .7, -0.45], links: [5, 'six match', .9], ok: [5, 'correct', .5],
      wrongL: [6, 'opposite', .6], wrong: [6, "it's wrong", .5], probe8: [7, 'nothing', .6], made: [8, 'unsupported', .5],
      hall: [8, 'hallucination', .5], total: [9, 'eight', .5], pulse: [9, 'one label', .8, 0.4], num: [10, 'six correct', .5],
      den: [10, 'all eight', .5, -0.4], pct: [11, 'seventy-five', .6], rings: [12, 'denominator', .5], capD: [13, 'read them', .5]
    },
    s05: {
      back: [0, 'recall', .6], ring: [1, 'ten verified', .6], fok: [2, 'found', .6], pulse: [2, 'same six', .8],
      fc: [3, 'contradicted', .5], cv1: [4, 'convention', .5], cv2: [5, 'gets wrong', .5], cvk: [5, 'counts once', .5, -0.4],
      dash: [6, 'three facts', .6], nf: [6, 'not found', .5, -0.35], total: [7, 'ten', .5], s8: [8, 'unsupported statement', .5],
      only: [9, 'leaves recall', .5], num: [10, 'six facts found', .5, -0.3], den: [10, 'all ten', .5], pct: [11, 'sixty', .6]
    },
    s06: {
      c1: [0, 'seventy-five', .6], c2: [0, 'sixty', .6, 0.4], same: [1, 'same answer', .5], d1: [2, 'one statement in four', .7],
      b1: [2, 'trusted', .5], d2: [3, 'four in ten', .7], b2: [3, 'contradicted', .5], inc: [4, 'incomplete', .5],
      pre: [5, 'preprint', .6], f1: [6, 'mainly check', .5], f2: [7, 'models it tested', .5, -0.4], ul: [7, 'precision than', .5],
      out: [8, 'mostly', .5, -0.3], mr: [8, 'describes', .5], lo: [9, 'leaves out', .5], tile: [10, 'claims decision', .6]
    },
    s07: {
      runA: [0, 'suppose', .6], slotB: [0, 'run it again', .5], hB: [1, 'nine statements', .5], cB1: [2, 'seven correct', .4],
      cB2: [2, 'one wrong', .4], cB3: [2, 'unsupported', .4], rowC: [3, 'seven verified', .5], cB4: [3, 'two not found', .5],
      barP: [4, 'seven out of nine', .9], vP: [4, 'seventy-eight', .5], barR: [5, 'seven out of ten', .9], vR: [5, 'seventy percent', .5],
      rose: [6, 'both rose', .5], still: [6, 'still there', .5], gain: [7, 'one more fact', .5], one: [7, 'single run', .5],
      p2: [8, 'vary', .6], c1b: [8, 'hide', .5], c2: [9, 'tuned', .5], c2b: [9, 'fail', .5], c3: [10, 'fix', .5],
      a1: [11, 'repeat', .5], a2: [11, 'hold back', .5, 0.6], a3: [12, 'compare', .5]
    },
    s08: {
      bar: [0, 'good enough', .6], axis: [1, 'risk of the use', .8], ppl: [2, 'people', .6], p2: [3, 'regulator', .6],
      hi: [4, 'stricter bar', .7], c2: [5, 'internal summary', .6], lo: [5, 'prepare', .6], stop: [6, 'one unsupported', .5],
      grey: [7, 'percentages', .5], p3: [8, 'supervisors', .6], date1: [9, 'august', .5], eh: [10, 'european', .5],
      own: [11, 'own accuracy', .5], prop: [11, 'proportion', .5], rec: [12, 'names recall', .5], where: [13, 'where the client', .5],
      tile: [14, 'agree the pass mark', .6], tick: [15, 'tied', .5]
    },
    s09: {
      score: [0, 'gold set', .6, -0.4], ans: [1, 'the answer', .6], path: [1, 'send', .8, -0.45], rev: [2, 'person checks', .6],
      files: [3, 'files', .6, -0.45], p2: [3, 'tracing', .6], seven: [4, 'seven statements', .8], wrong: [5, 'wrong one', .5],
      n2: [6, 'correct it', .6], made: [7, 'unsupported', .5], unk: [8, 'remove it', .5], n3: [9, 'by name', .6, -0.35],
      trail: [10, 'keep the trail', .6], tp: [10, 'prompt', .4], tf: [10, 'files', .4], tm: [11, 'model', .4], td: [11, 'date', .4],
      expl: [12, 'explained', .5], ready: [13, 'stand behind', .6]
    },
    s10: {
      head: [0, 'costs tokens', .6, -0.5], card: [0, 'price', .6], illus: [1, 'separate', .5], sep: [2, 'test questions', .5],
      r1: [3, 'zero point', .5, -0.5], r2: [4, 'all ten', .5], r3: [4, 'two point', .5], cols: [5, 'five prompt', .8], rows: [5, 'three times', .8],
      n15: [5, 'fifteen', .5], tot: [6, 'thirty', .5], grows: [7, 'grows', .5], extra: [8, 'version', .5],
      p2: [9, 'microsoft foundry', .6], date: [10, 'december', .5], ga: [11, 'generally available', .5],
      prev: [11, 'some evaluators', .5], ol: [11, 'preview', .5], p3: [12, 'labels', .6], mh: [13, 'unsupported', .5],
      m1: [13, 'tighter sources', .5], m1b: [14, 'permission', .5], wh: [15, 'wrong', .5], w1: [15, 'better context', .5],
      nf: [16, 'not found', .5], nf2: [16, 'complete', .5], dec: [17, 'one decision', .6], d1: [18, "doesn't go", .5],
      d2: [19, 'next prompt', .5], d2b: [19, 'lists', .5], d3: [20, 'three times', .5]
    }
  };
  window.__SYNC__ = SYNC;

  /* ================================================================== s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.ans = h.group(); page(h, 560, 470, 2.4, { parent: s.ans });
      h.label("The model's answer", 560, 620, { size: 28, weight: 700, color: C.navy, parent: s.ans });
      s.link = h.dotted('M690,470 L1120,470', { w: 6 });
      s.linkL = h.label('Compared with', 905, 435, { size: 24, weight: 600, color: C.grey });
      s.gold = h.group(); page(h, 1250, 470, 2.4, { parent: s.gold, stroke: C.navy });
      h.label('Gold set', 1250, 620, { size: 28, weight: 700, color: C.navy, parent: s.gold });
      s.ten = h.label('Ten verified facts', 1250, 660, { size: 26, weight: 600, color: C.ink });
      s.who = h.group(); h.person(1580, 470, 0.95, { parent: s.who });
      h.label('Knows the process', 1580, 600, { size: 24, weight: 600, color: C.ink, parent: s.who });
      s.tick = h.badge(1640, 395, 'ok', 22);
      s.slots = [560, 1360].map(x => h.card(x, 810, 700, 96, { fill: C.tint1, stroke: C.tint2, shadow: false }));
      s.q1 = pill(h, 560, 810, 700, 96, 'Is what it says right?', { size: 30 });
      s.q2 = pill(h, 1360, 810, 700, 96, 'Is what we needed there?', { size: 30 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      show(h, s.ans, P(h, T, 'ans'), { dy: 20 });
      const g = P(h, T, 'gold');
      show(h, s.gold, g, { dy: 20 }); show(h, s.link, g, { from: 1 }); show(h, s.linkL, g);
      show(h, s.ten, P(h, T, 'ten'), { dy: 8 });
      show(h, s.who, P(h, T, 'who'), { dy: 16 });
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
      s.slots.forEach(el => show(h, el, P(h, T, 'slots'), { from: 1 }));
      show(h, s.q1, P(h, T, 'q1'), { from: .9, dy: 10 });
      show(h, s.q2, P(h, T, 'q2'), { from: .9, dy: 10 });
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [350, 500, 650, 800];
      s.intro = txt(h, 'In this segment we will:', 140, 255, { size: 34, weight: 700, color: C.navy });
      s.spine = h.line(`M200,${Y[0] + 36} L200,${Y[3] - 36}`, { w: 6, color: C.tint3 });
      s.outl = Y.map((y, i) => numChip(h, 200, y, i + 1, { fill: C.white, stroke: C.navy, sw: 4, color: C.navy }));
      s.items = ['Define precision, recall and the pass mark.', 'Score one answer by statement and by fact.',
        'Compare a second run and set the bar by risk.',
        'Review, price the checks and choose the fix.'].map((t, i) => txt(h, t, 265, Y[i], { size: 32 }));
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => { const p = P(h, T, k); show(h, s.items[i], p, { dx: -20 }); show(h, s.outl[i], p, { from: .6 }); });
      // the chip fills navy when its second line names the object (a colour change, never a second chip on top)
      ['f1', 'f2', 'f3', 'f4'].forEach((k, i) => {
        const f = P(h, T, k), c = s.outl[i].children[0], t = s.outl[i].children[1];
        c.setAttribute('fill', f > .5 ? C.navy : C.white); t.setAttribute('fill', f > .5 ? C.white : C.navy);
        if (f > 0 && f < 1) h.set(s.outl[i], { o: 1, s: 1 + .15 * Math.sin(Math.PI * f) });
      });
      drawIn(h, s.spine, P(h, T, 'spine', 'inOut'));
    }
  };

  /* ================================================================== s03 three words */
  SCENES.s03 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.p1 = h.group();
      s.frames = X.map(x => h.card(x, 570, 500, 580, { fill: C.white, stroke: C.tint2, parent: s.p1 }));
      s.heads = [['Precision', 300], ['Recall', 260], ['Pass mark', 300]].map(([t, w], i) => pill(h, X[i], 330, w, 64, t, { parent: s.p1 }));
      s.bars = [0, 1].map(i => h.line(`M${X[i] - 190},495 L${X[i] + 190},495`, { w: 5, color: C.navy, parent: s.p1 }));
      s.n1 = h.label('Correct statements', X[0], 450, { size: 28, weight: 700, color: C.green, parent: s.p1 });
      s.d1 = h.label('All statements made', X[0], 540, { size: 28, weight: 700, color: C.navy, parent: s.p1 });
      s.n2 = h.label('Verified facts found', X[1], 450, { size: 28, weight: 700, color: C.green, parent: s.p1 });
      s.d2 = h.label('All verified facts', X[1], 540, { size: 28, weight: 700, color: C.navy, parent: s.p1 });
      s.gs1 = h.label('Counted in the answer.', X[0], 660, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.gs2 = h.label('Counted in the gold set.', X[1], 660, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.lvl = h.group(s.p1);
      h.el('rect', { x: X[2] - 190, y: 452, width: 380, height: 36, rx: 18, fill: C.tint1, stroke: C.tint2, 'stroke-width': 2 }, s.lvl);
      h.el('rect', { x: X[2] - 190, y: 452, width: 266, height: 36, rx: 18, fill: C.tint3 }, s.lvl);
      h.el('path', { d: `M${X[2] + 76},432 L${X[2] + 76},508`, stroke: C.navy, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, s.lvl);
      h.el('path', { d: `M${X[2] + 62},420 L${X[2] + 90},420 L${X[2] + 76},440 Z`, fill: C.navy }, s.lvl);
      s.adv = h.label('Agreed in advance.', X[2], 580, { size: 28, weight: 700, color: C.navy, parent: s.p1 });
      s.use = h.label('For one stated use.', X[2], 630, { size: 28, weight: 600, color: C.ink, parent: s.p1 });
      // phase 2: the two measures pull apart
      s.p2 = h.group();
      s.cards = [520, 1400].map(x => h.card(x, 510, 760, 440, { fill: C.white, stroke: C.tint2, parent: s.p2 }));
      s.e1 = h.group(s.p2);
      h.label('States one thing, correctly', 520, 345, { size: 28, weight: 700, color: C.navy, parent: s.e1 });
      pill(h, 520, 430, 220, 50, 'Statement', { fill: C.tint1, stroke: C.tint2, color: C.ink, size: 24, shadow: false, parent: s.e1 });
      badgeIn(h, s.e1, 655, 430, 'ok', 18);
      s.pr1 = h.label('Precision: 1 correct of 1 = 100%', 520, 530, { size: 30, weight: 700, color: C.ink, parent: s.p2 });
      s.rc1 = h.group(s.p2);
      h.label('Recall: 1 found of 10 = 10%', 520, 590, { size: 30, weight: 700, color: C.ink, parent: s.rc1 });
      h.label('Against a gold set of 10 verified facts.', 520, 665, { size: 24, weight: 500, color: C.grey, parent: s.rc1 });
      s.e2 = h.group(s.p2);
      h.label('States everything it can', 1400, 345, { size: 28, weight: 700, color: C.navy, parent: s.e2 });
      for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) {
        const made = (r === 0 && k === 4) || (r === 1 && (k === 1 || k === 5));
        h.el('rect', { x: 1140 + k * 104 - 45, y: 420 + r * 54 - 18, width: 90, height: 36, rx: 18, fill: made ? C.white : C.tint2,
          stroke: made ? C.yellow : C.tint2, 'stroke-width': made ? 4 : 2 }, s.e2);
      }
      h.label('Outlined chips are unsupported statements.', 1400, 522, { size: 22, weight: 500, color: C.grey, parent: s.e2 });
      s.rc2 = h.label('Recall can be high.', 1400, 580, { size: 30, weight: 700, color: C.ink, parent: s.p2 });
      s.pr2 = h.label('Precision falls with each unsupported one.', 1400, 635, { size: 28, weight: 600, color: C.ink, parent: s.p2 });
      s.both = tile(h, 640, 820, 860, 72, 'The sponsor needs both measures.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.fal = h.group(s.p2); badgeIn(h, s.fal, 1175, 820, 'stop', 18);
      pill(h, 1340, 820, 280, 56, 'Wrong statement', { fill: C.white, stroke: C.tint2, color: C.ink, size: 24, shadow: false, parent: s.fal });
      s.mis = h.group(s.p2); badgeIn(h, s.mis, 1530, 820, 'warn', 18);
      pill(h, 1680, 820, 240, 56, 'Missing fact', { fill: C.white, stroke: C.tint2, color: C.ink, size: 24, shadow: false, parent: s.mis });
      return s;
    },
    update(h, s) {
      const T = SYNC.s03;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      s.frames.forEach((f, i) => show(h, f, h.seg(0, at(h, 0, 'fraction') + i * .2, .6, 'out'), { from: .96 }));
      s.bars.forEach(b => drawIn(h, b, P(h, T, 'bars', 'inOut')));
      ['h1', 'h2', 'h3'].forEach((k, i) => show(h, s.heads[i], P(h, T, k), { dy: 10 }));
      show(h, s.n1, P(h, T, 'n1'), { dy: -12 }); show(h, s.d1, P(h, T, 'd1'), { dy: 12 });
      show(h, s.n2, P(h, T, 'n2'), { dy: -12 }); show(h, s.d2, P(h, T, 'd2'), { dy: 12 });
      show(h, s.gs1, P(h, T, 'gs1'), { dy: 8 }); show(h, s.gs2, P(h, T, 'gs2'), { dy: 8 });
      show(h, s.lvl, P(h, T, 'lvl'), { from: .95 });
      show(h, s.adv, P(h, T, 'adv'), { dy: 8 }); show(h, s.use, P(h, T, 'use'), { dy: 8 });
      h.set(s.p2, { o: phaseIn(h, T, 'p2') });
      s.cards.forEach(c => h.set(c, { o: 1 }));
      show(h, s.e1, P(h, T, 'e1'), { dy: 10 });
      show(h, s.pr1, P(h, T, 'pr1'), { dx: -12 }); show(h, s.rc1, P(h, T, 'rc1'), { dx: -12 });
      show(h, s.e2, P(h, T, 'e2'), { dy: 10 });
      show(h, s.rc2, P(h, T, 'rc2'), { dx: -12 }); show(h, s.pr2, P(h, T, 'pr2'), { dx: -12 });
      show(h, s.both, P(h, T, 'both'), { dy: 10 });
      show(h, s.fal, P(h, T, 'fal'), { dy: 10 }); show(h, s.mis, P(h, T, 'mis'), { dy: 10 });
    }
  };

  /* ================================================================== s04 classifying every statement */
  SCENES.s04 = {
    build(h) {
      const s = { d: diagram(h) };
      s.illus = pill(h, 1690, 250, 260, 50, 'Illustrative counts', { fill: C.grey, size: 22 });
      s.ring = ring(h, SX, SY(0), SW + 20, 66);
      s.probe = h.el('path', { d: `M${SX + SW / 2 + 6},${SY(0)} L${FX - FW / 2 - 6},${FY(0)}`, stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': '10 8', fill: 'none' });
      s.probe8 = h.group();
      h.el('path', { d: `M${SX + SW / 2 + 6},${SY(MADE)} L700,${SY(MADE)}`, stroke: C.grey, 'stroke-width': 4, 'stroke-dasharray': '10 8', fill: 'none' }, s.probe8);
      h.label('No match', 640, SY(MADE) + 38, { size: 22, weight: 600, color: C.grey, parent: s.probe8 });
      s.hall = h.label('Often called a hallucination.', 210, SY(MADE) + 66, { size: 22, weight: 600, color: C.grey, anchor: 'start' });
      s.rows = [countRow(h, 320, 'ok', 'Correct', 6), countRow(h, 385, 'stop', 'Wrong', 1), countRow(h, 450, 'warn', 'Unsupported', 1)];
      s.total = h.group();
      h.line('M1130,492 L1530,492', { w: 3, color: C.grey, parent: s.total });
      h.label('6 + 1 + 1 = 8 statements', 1130, 530, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.total });
      s.fracL = h.label('Precision', 1130, 660, { size: 30, weight: 700, color: C.navy, anchor: 'start' });
      s.num = h.label('6 correct', 1440, 622, { size: 28, weight: 700, color: C.green });
      s.bar = h.line('M1320,660 L1560,660', { w: 4, color: C.navy });
      s.den = h.label('8 statements', 1440, 698, { size: 28, weight: 700, color: C.navy });
      s.pct = h.label('= 75%', 1600, 660, { size: 44, weight: 700, color: C.navy, anchor: 'start' });
      s.rings = [ring(h, SX, SY(WRONG), SW + 20, 66, { color: C.navy }), ring(h, SX, SY(MADE), SW + 20, 66, { color: C.navy }),
        ring(h, 1440, 698, 236, 52, { color: C.navy })];
      s.capD = h.label('Every statement made counts in the denominator.', 1130, 790, { size: 24, weight: 600, color: C.ink, anchor: 'start' });
      s.note = caption(h, 'Illustrative counts for teaching. They describe no real client.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s04, d = s.d;
      show(h, s.illus, P(h, T, 'illus'), { dy: -8 });
      show(h, s.note, P(h, T, 'illus'));
      d.facts.forEach((f, j) => show(h, f, h.seg(1, at(h, 1, 'ten verified') + j * .04, .6, 'out'), { dx: 16 }));
      show(h, d.fhead, P(h, T, 'fhead'), { dy: 8 });
      show(h, d.shead, P(h, T, 'stmts'), { dy: 8 });
      d.stmts.forEach((st, i) => {
        const base = h.seg(3, at(h, 3, 'eight statements') + i * .05, .6, 'out');
        const pz = P(h, T, 'pulse', 'inOut');
        h.set(st, { o: base, x: -16 * (1 - base), s: 1 + 0.04 * Math.sin(Math.PI * pz) });
      });
      const linksP = P(h, T, 'links');
      show(h, s.ring, P(h, T, 'ring') * (1 - linksP), { from: 1 });
      show(h, s.probe, P(h, T, 'probe') * (1 - linksP), { from: 1 });
      d.links.forEach((l, k) => drawIn(h, l, h.seg(5, at(h, 5, 'six match') + k * .08, .9, 'inOut')));
      drawIn(h, d.wrongLink, P(h, T, 'wrongL', 'inOut'));
      const pz = pulse(P(h, T, 'pulse', 'inOut'));
      const okp = P(h, T, 'ok');
      d.sOk.forEach(b => show(h, b, okp, { from: .5 }));
      d.sOk.forEach(b => { if (okp >= 1) h.set(b, { o: 1, s: pz }); });
      const wp = P(h, T, 'wrong'), mp = P(h, T, 'made');
      show(h, d.sWrong, wp, { from: .5 }); if (wp >= 1) h.set(d.sWrong, { o: 1, s: pz });
      show(h, s.probe8, P(h, T, 'probe8'), { from: 1 });
      show(h, d.sMade, mp, { from: .5 }); if (mp >= 1) h.set(d.sMade, { o: 1, s: pz });
      show(h, s.hall, P(h, T, 'hall'), { dy: 6 });
      show(h, s.rows[0], okp, { dx: -12 }); show(h, s.rows[1], wp, { dx: -12 }); show(h, s.rows[2], mp, { dx: -12 });
      show(h, s.total, P(h, T, 'total'), { dy: 8 });
      const nm = P(h, T, 'num'), dn = P(h, T, 'den');
      show(h, s.fracL, nm); show(h, s.num, nm, { dy: -10 });
      drawIn(h, s.bar, dn); show(h, s.den, dn, { dy: 10 });
      show(h, s.pct, P(h, T, 'pct'), { dx: -12 });
      s.rings.forEach(r => show(h, r, P(h, T, 'rings'), { from: 1 }));
      show(h, s.capD, P(h, T, 'capD'), { dy: 8 });
    }
  };

  /* ================================================================== s05 classifying every verified fact */
  SCENES.s05 = {
    build(h) {
      const s = { d: diagram(h) };
      s.illus = pill(h, 1690, 250, 260, 50, 'Illustrative counts', { fill: C.grey, size: 22 });
      s.ring = ring(h, FX, (FY(0) + FY(9)) / 2 + 4, FW + 40, FY(9) - FY(0) + 52, { r: 30 });
      s.fOk = CORRECT.map(j => h.badge(FX + FW / 2 + 28, FY(j), 'ok', 16));
      s.fStop = h.badge(FX + FW / 2 + 28, FY(WRONG), 'stop', 16);
      s.dash = NOTFOUND.map(j => ring(h, FX, FY(j), FW + 12, 54, { color: C.grey, dash: '10 7', sw: 3 }));
      s.fWarn = NOTFOUND.map(j => h.badge(FX + FW / 2 + 28, FY(j), 'warn', 16));
      s.rows = [countRow(h, 320, 'ok', 'Found', 6), countRow(h, 385, 'stop', 'Contradicted', 1), countRow(h, 450, 'warn', 'Not found', 3)];
      s.total = h.group();
      h.line('M1130,492 L1530,492', { w: 3, color: C.grey, parent: s.total });
      h.label('6 + 1 + 3 = 10 facts', 1130, 530, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.total });
      s.cvBox = h.card(1460, 624, 700, 124, { fill: C.tint1, stroke: C.blue, sw: 3 });
      s.cv1 = h.label('The convention used here:', 1135, 590, { size: 24, weight: 700, color: C.navy, anchor: 'start' });
      s.cv2 = h.group();
      h.label('A fact the answer gets wrong', 1135, 626, { size: 24, weight: 600, color: C.ink, anchor: 'start', parent: s.cv2 });
      h.label('counts once, as Contradicted.', 1135, 660, { size: 24, weight: 600, color: C.ink, anchor: 'start', parent: s.cv2 });
      s.cvk = h.badge(1772, 590, 'ok', 18);
      s.s8 = ring(h, SX, SY(MADE), SW + 20, 66, { color: C.navy });
      s.only = h.label('Lowers precision only.', SX + SW / 2 + 20, SY(MADE), { size: 24, weight: 700, color: C.navy, anchor: 'start' });
      s.fracL = h.label('Recall', 1130, 760, { size: 30, weight: 700, color: C.navy, anchor: 'start' });
      s.num = h.label('6 found', 1440, 722, { size: 28, weight: 700, color: C.green });
      s.bar = h.line('M1320,760 L1560,760', { w: 4, color: C.navy });
      s.den = h.label('10 verified facts', 1440, 798, { size: 28, weight: 700, color: C.navy });
      s.pct = h.label('= 60%', 1600, 760, { size: 44, weight: 700, color: C.navy, anchor: 'start' });
      s.note = caption(h, 'Illustrative counts for teaching. They describe no real client.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s05, d = s.d;
      const b = P(h, T, 'back');
      [d.shead, d.fhead, s.illus, s.note].forEach(el => show(h, el, b, { from: 1 }));
      d.facts.forEach(f => show(h, f, b, { from: 1 }));
      d.stmts.forEach(st => show(h, st, b, { from: 1 }));
      const pz = pulse(P(h, T, 'pulse', 'inOut'));
      d.links.forEach(l => { h.draw(l, 1); h.set(l, { o: b * (0.85 + 0.15 * (pz - 1) / 0.12) }); l.setAttribute('stroke-width', 5 + 4 * (pz - 1) / 0.12); });
      h.draw(d.wrongLink, 1); h.set(d.wrongLink, { o: b });
      d.sOk.forEach(x => show(h, x, b, { max: .45, from: 1 }));
      show(h, d.sWrong, b, { max: .45, from: 1 });
      const s8 = P(h, T, 's8');
      show(h, d.sMade, b, { max: .45 + .55 * s8, from: 1 });
      show(h, s.ring, P(h, T, 'ring') * (1 - P(h, T, 'fok')), { from: 1 });
      const fo = P(h, T, 'fok');
      s.fOk.forEach(x => show(h, x, fo, { from: .5 }));
      show(h, s.rows[0], fo, { dx: -12 });
      const fc = P(h, T, 'fc');
      show(h, s.fStop, fc, { from: .5 }); show(h, s.rows[1], fc, { dx: -12 });
      const c1 = P(h, T, 'cv1');
      show(h, s.cvBox, c1, { from: .97 }); show(h, s.cv1, c1, { dx: -10 });
      show(h, s.cv2, P(h, T, 'cv2'), { dx: -10 });
      show(h, s.cvk, P(h, T, 'cvk'), { from: .5 });
      s.dash.forEach(r => show(h, r, P(h, T, 'dash'), { from: 1 }));
      const nf = P(h, T, 'nf');
      s.fWarn.forEach(x => show(h, x, nf, { from: .5 })); show(h, s.rows[2], nf, { dx: -12 });
      show(h, s.total, P(h, T, 'total'), { dy: 8 });
      show(h, s.s8, s8, { from: 1 });
      show(h, s.only, P(h, T, 'only'), { dx: -10 });
      const nm = P(h, T, 'num'), dn = P(h, T, 'den');
      show(h, s.fracL, nm); show(h, s.num, nm, { dy: -10 });
      drawIn(h, s.bar, dn); show(h, s.den, dn, { dy: 10 });
      show(h, s.pct, P(h, T, 'pct'), { dx: -12 });
    }
  };

  /* ================================================================== s06 what the two numbers say */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.c1 = h.group(); h.card(520, 470, 760, 380, { fill: C.white, stroke: C.tint2, parent: s.c1 });
      pill(h, 520, 330, 340, 64, 'Precision 75%', { parent: s.c1 });
      s.c2 = h.group(); h.card(1400, 470, 760, 380, { fill: C.white, stroke: C.tint2, parent: s.c2 });
      pill(h, 1400, 330, 300, 64, 'Recall 60%', { fill: C.blue, parent: s.c2 });
      s.same = pill(h, 960, 705, 230, 50, 'Same answer', { fill: C.tint2, color: C.navy, size: 22, shadow: false });
      s.d1 = h.group();
      for (let k = 0; k < 8; k++) {
        const x = 275 + k * 70, col = k === WRONG ? C.red : k === MADE ? C.yellow : C.green;
        h.circle(x, 425, 22, { fill: col, parent: s.d1 });
      }
      s.cap1 = h.label('Each dot is one statement the answer made.', 520, 472, { size: 22, weight: 500, color: C.grey });
      s.cap2 = h.label('Each dot is one verified fact; open dots were not found.', 1400, 472, { size: 22, weight: 500, color: C.grey });
      s.b1 = h.label('One statement in four cannot be trusted.', 520, 520, { size: 26, weight: 600, color: C.ink });
      s.d2 = h.group();
      s.dx2 = k => 1121 + k * 62;
      for (let k = 0; k < 10; k++) {
        if (CORRECT.includes(k)) h.circle(s.dx2(k), 425, 20, { fill: C.green, parent: s.d2 });
        else if (k === WRONG) h.circle(s.dx2(k), 425, 20, { fill: C.red, parent: s.d2 });
        else h.circle(s.dx2(k), 425, 18, { fill: C.white, stroke: C.grey, sw: 4, parent: s.d2 });
      }
      s.b2 = h.label('Four in ten facts contradicted or not found.', 1400, 520, { size: 26, weight: 600, color: C.ink });
      s.inc = h.group(); badgeIn(h, s.inc, 1300, 595, 'warn', 20);
      h.label('Incomplete', 1335, 595, { size: 28, weight: 700, color: C.ink, anchor: 'start', parent: s.inc });
      s.pre = h.group();
      s.preChip = pill(h, 330, 780, 380, 58, 'Preprint, April 2026', { fill: C.tint1, stroke: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.pre });
      s.f1 = h.label('Existing methods mainly check precision.', 570, 760, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.pre });
      s.f2 = h.label('Tested models did better on precision than on recall.', 570, 805, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.pre });
      s.ul = h.line('M955,827 L1078,827', { w: 4, color: C.blue, parent: s.pre });
      s.mr = pill(h, 520, 600, 260, 56, 'Mostly right', { fill: C.navy, size: 26 });
      s.lo = ring(h, s.dx2(8), 425, 2 * 62 + 64, 62, { color: C.navy });
      s.lo2 = ring(h, s.dx2(3), 425, 56, 56, { color: C.navy });
      s.tile = tile(h, 960, 810, 1100, 76, 'A missing fact can decide a claims question.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.note = caption(h, 'Jafari, Allan and Iyyer, arXiv 2604.03141, 3 April 2026, preprint, not peer reviewed.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s06;
      show(h, s.c1, P(h, T, 'c1'), { dy: 16 }); show(h, s.c2, P(h, T, 'c2'), { dy: 16 });
      show(h, s.same, P(h, T, 'same'), { dy: 8 });
      show(h, s.d1, P(h, T, 'd1'), { from: .9 }); show(h, s.cap1, P(h, T, 'd1'));
      show(h, s.cap2, P(h, T, 'd2')); show(h, s.b1, P(h, T, 'b1'), { dy: 8 });
      show(h, s.d2, P(h, T, 'd2'), { from: .9 }); show(h, s.b2, P(h, T, 'b2'), { dy: 8 });
      show(h, s.inc, P(h, T, 'inc'), { from: .7 });
      const out = gone(h, T, 'out');
      h.set(s.pre, { o: out });
      show(h, s.preChip, P(h, T, 'pre'), { dy: 8 });
      show(h, s.f1, P(h, T, 'f1'), { dx: -12 }); show(h, s.f2, P(h, T, 'f2'), { dx: -12 });
      drawIn(h, s.ul, P(h, T, 'ul', 'inOut'));
      show(h, s.note, P(h, T, 'pre'));
      show(h, s.mr, P(h, T, 'mr'), { dy: -16 });
      const lo = P(h, T, 'lo');
      show(h, s.lo, lo, { from: 1 }); show(h, s.lo2, lo, { from: 1 });
      show(h, s.tile, P(h, T, 'tile'), { dy: 10 });
    }
  };

  /* ================================================================== s07 a second run */
  SCENES.s07 = {
    build(h) {
      const s = {}, BASE = 720, SC = 3.8;
      s.BASE = BASE; s.SC = SC;
      s.p1 = h.group();
      s.axis = h.group(s.p1);
      h.line(`M180,${BASE} L960,${BASE}`, { w: 4, color: C.grey, parent: s.axis });
      h.line(`M180,${BASE} L180,${BASE - 100 * SC - 10}`, { w: 4, color: C.grey, parent: s.axis });
      [0, 50, 100].forEach(v => h.label(v + '%', 165, BASE - v * SC, { size: 22, weight: 500, color: C.grey, anchor: 'end', parent: s.axis }));
      h.label('Score, percent', 200, BASE - 100 * SC - 30, { size: 24, weight: 700, color: C.navy, anchor: 'start', parent: s.axis });
      const bar = (x, col) => h.el('rect', { x: x - 50, y: BASE, width: 100, height: 0, rx: 10, fill: col }, s.p1);
      s.X = [320, 440, 680, 800];
      s.runA = h.group(s.p1);
      [[320, 75, C.navy, '75%'], [440, 60, C.blue, '60%']].forEach(([x, v, col, t]) => {
        h.el('rect', { x: x - 50, y: BASE - v * SC, width: 100, height: v * SC, rx: 10, fill: col }, s.runA);
        h.label(t, x, BASE - v * SC - 24, { size: 28, weight: 700, color: C.ink, parent: s.runA });
      });
      h.label('Precision', 320, BASE + 30, { size: 22, weight: 600, color: C.ink, parent: s.runA });
      h.label('Recall', 440, BASE + 30, { size: 22, weight: 600, color: C.ink, parent: s.runA });
      h.label('6 of 8', 320, BASE + 60, { size: 22, weight: 500, color: C.grey, parent: s.runA });
      h.label('6 of 10', 440, BASE + 60, { size: 22, weight: 500, color: C.grey, parent: s.runA });
      h.label('Run A', 380, BASE + 110, { size: 28, weight: 700, color: C.navy, parent: s.runA });
      s.slotB = h.group(s.p1);
      [680, 800].forEach(x => h.el('rect', { x: x - 50, y: BASE - 100 * SC, width: 100, height: 100 * SC, rx: 10, fill: 'none', stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, s.slotB));
      h.label('Run B', 740, BASE + 110, { size: 28, weight: 700, color: C.navy, parent: s.slotB });
      s.barP = bar(680, C.navy); s.barR = bar(800, C.blue);
      s.vP = h.group(s.p1); h.label('78%', 680, BASE - 77.8 * SC - 24, { size: 28, weight: 700, color: C.ink, parent: s.vP });
      h.label('Precision', 680, BASE + 30, { size: 22, weight: 600, color: C.ink, parent: s.vP });
      h.label('7 of 9', 680, BASE + 60, { size: 22, weight: 500, color: C.grey, parent: s.vP });
      s.vR = h.group(s.p1); h.label('70%', 800, BASE - 70 * SC - 24, { size: 28, weight: 700, color: C.ink, parent: s.vR });
      h.label('Recall', 800, BASE + 30, { size: 22, weight: 600, color: C.ink, parent: s.vR });
      h.label('7 of 10', 800, BASE + 60, { size: 22, weight: 500, color: C.grey, parent: s.vR });
      s.rose = h.group(s.p1); badgeIn(h, s.rose, 680, BASE - 77.8 * SC - 70, 'ok', 18); badgeIn(h, s.rose, 800, BASE - 70 * SC - 70, 'ok', 18);
      // count table
      const TX = [1180, 1520, 1720], TY = [400, 470, 540, 610];
      s.tA = h.group(s.p1);
      h.label('Count', TX[0], 320, { size: 24, weight: 700, color: C.grey, anchor: 'start', parent: s.tA });
      h.label('Run A', TX[1], 320, { size: 26, weight: 700, color: C.navy, parent: s.tA });
      h.label('8 statements', TX[1], 355, { size: 22, weight: 500, color: C.grey, parent: s.tA });
      ['Correct', 'Wrong', 'Unsupported', 'Facts not found'].forEach((t, i) => h.label(t, TX[0], TY[i], { size: 28, weight: 600, color: C.ink, anchor: 'start', parent: s.tA }));
      [6, 1, 1, 3].forEach((v, i) => h.label(String(v), TX[1], TY[i], { size: 30, weight: 700, color: C.ink, parent: s.tA }));
      s.hB = h.group(s.p1);
      h.label('Run B', TX[2], 320, { size: 26, weight: 700, color: C.navy, parent: s.hB });
      h.label('9 statements', TX[2], 355, { size: 22, weight: 500, color: C.grey, parent: s.hB });
      s.cB = [7, 1, 1, 2].map((v, i) => h.label(String(v), TX[2], TY[i], { size: 30, weight: 700, color: C.navy, parent: s.p1 }));
      s.rowRing = TY.map(y => ring(h, 1475, y, 650, 56, { color: C.navy, parent: s.p1 }));
      s.fP = h.label('Precision: 7 correct out of 9 statements', 1180, 680, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.p1 });
      s.fR = h.label('Recall: 7 found out of 10 verified facts', 1180, 728, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.p1 });
      s.one = h.group(s.p1); badgeIn(h, s.one, 1200, 810, 'warn', 18);
      h.label('One fact, one run.', 1235, 810, { size: 28, weight: 700, color: C.ink, anchor: 'start', parent: s.one });
      // phase 2: cautions and actions
      s.p2 = h.group();
      const CY = [330, 510, 690];
      s.cau = [['Variation between runs', 'It can hide a real gain or fake one.'], ['Tuned to one gold set', 'It fits these facts and fails on others.'],
        ['One fix, a new error', 'A change that fixes one error can create another.']].map(([hd, bd], i) => {
        const gh = h.group(s.p2); badgeIn(h, gh, 190, CY[i], 'warn', 20);
        h.label(hd, 230, CY[i], { size: 30, weight: 700, color: C.navy, anchor: 'start', parent: gh });
        const gb = h.label(bd, 230, CY[i] + 48, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.p2 });
        return { gh, gb };
      });
      s.actH = h.label('What we do', 1500, 300, { size: 28, weight: 700, color: C.navy, parent: s.p2 });
      s.act = ['Repeat each run.', 'Hold back unseen facts.', 'Compare which errors changed.'].map((t, i) => {
        const g = h.group(s.p2);
        tile(h, 1500, 400 + i * 130, 560, 86, t, { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: g });
        badgeIn(h, g, 1190, 400 + i * 130, 'ok', 18);
        return g;
      });
      s.note = caption(h, 'Illustrative counts for teaching. Precision 7 of 9 is 77.8 percent, shown rounded.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s07, BASE = s.BASE, SC = s.SC;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      const a = P(h, T, 'runA');
      show(h, s.axis, a, { from: 1 }); show(h, s.runA, a, { dy: 12 }); show(h, s.tA, a, { dx: -12 }); show(h, s.note, a);
      show(h, s.slotB, P(h, T, 'slotB'), { from: 1 });
      show(h, s.hB, P(h, T, 'hB'), { dy: 8 });
      ['cB1', 'cB2', 'cB3', 'cB4'].forEach((k, i) => show(h, s.cB[i], P(h, T, k), { from: .6 }));
      const setBar = (r, v, p) => { const hh = Math.max(0, v * SC * p); r.setAttribute('y', BASE - hh); r.setAttribute('height', hh); h.set(r, { o: p > .001 ? 1 : 0 }); };
      setBar(s.barP, 77.8, P(h, T, 'barP', 'inOut')); setBar(s.barR, 70, P(h, T, 'barR', 'inOut'));
      show(h, s.vP, P(h, T, 'vP')); show(h, s.vR, P(h, T, 'vR'));
      show(h, s.fP, P(h, T, 'vP'), { dx: -12 }); show(h, s.fR, P(h, T, 'vR'), { dx: -12 });
      show(h, s.rose, P(h, T, 'rose'), { from: .5 });
      const rc = P(h, T, 'rowC') * (1 - P(h, T, 'cB4'));
      const st = P(h, T, 'still') * (1 - P(h, T, 'gain'));
      const gn = P(h, T, 'gain');
      show(h, s.rowRing[0], Math.max(rc, gn), { from: 1 });
      show(h, s.rowRing[1], st, { from: 1 }); show(h, s.rowRing[2], st, { from: 1 });
      show(h, s.rowRing[3], 0, { from: 1 });
      show(h, s.one, P(h, T, 'one'), { dx: -12 });
      h.set(s.p2, { o: phaseIn(h, T, 'p2') });
      const heads = ['p2', 'c2', 'c3'], bodies = ['c1b', 'c2b', 'c3'];
      s.cau.forEach((c, i) => { show(h, c.gh, P(h, T, heads[i]), { dx: -14 }); show(h, c.gb, P(h, T, bodies[i]), { dx: -14 }); });
      show(h, s.actH, P(h, T, 'a1'));
      ['a1', 'a2', 'a3'].forEach((k, i) => show(h, s.act[i], P(h, T, k), { dy: 10 }));
    }
  };

  /* ================================================================== s08 how good is good enough */
  SCENES.s08 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.bar = h.group(s.p1);
      h.label('Pass mark for precision and recall', 960, 330, { size: 28, weight: 700, color: C.navy, parent: s.bar });
      h.el('rect', { x: 460, y: 382, width: 1000, height: 40, rx: 20, fill: C.tint1, stroke: C.tint2, 'stroke-width': 2 }, s.bar);
      pill(h, 960, 402, 70, 60, '?', { fill: C.blue, size: 34, parent: s.bar });
      s.axis = h.group(s.p1);
      h.line('M460,540 L1430,540', { w: 6, color: C.tint3, parent: s.axis });
      headR(h, 1460, 540, C.tint3, s.axis);
      h.label('Lower risk', 460, 585, { size: 26, weight: 600, color: C.ink, anchor: 'start', parent: s.axis });
      h.label('Higher risk', 1460, 585, { size: 26, weight: 600, color: C.ink, anchor: 'end', parent: s.axis });
      h.label('Risk of the use', 960, 505, { size: 24, weight: 600, color: C.grey, parent: s.axis });
      s.ppl = h.group(s.p1); h.person(720, 760, 0.75, { parent: s.ppl });
      h.label('Set by those who carry the risk.', 790, 770, { size: 30, weight: 700, color: C.navy, anchor: 'start', parent: s.ppl });
      // phase 2: two uses
      s.p2 = h.group();
      const card = (x, head, col) => { const g = h.group(s.p2); h.card(x, 540, 760, 500, { fill: C.white, stroke: C.tint2, parent: g });
        pill(h, x, 340, 420, 64, head, { fill: col, size: 28, parent: g });
        h.el('rect', { x: x - 300, y: 432, width: 600, height: 36, rx: 18, fill: C.tint1, stroke: C.tint2, 'stroke-width': 2 }, g);
        h.label('Required level', x - 300, 404, { size: 22, weight: 500, color: C.grey, anchor: 'start', parent: g }); return g; };
      s.c1 = card(520, 'Sent to a regulator', C.navy);
      s.c2 = card(1400, 'Internal preparation', C.blue);
      const mark = (x, frac, t) => { const g = h.group(s.p2); const mx = x - 300 + 600 * frac;
        h.el('rect', { x: x - 300, y: 432, width: 600 * frac, height: 36, rx: 18, fill: C.tint3 }, g);
        h.el('path', { d: `M${mx},420 L${mx},480`, stroke: C.navy, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, g);
        h.label(t, x, 520, { size: 28, weight: 700, color: C.navy, parent: g }); return g; };
      s.hi = mark(520, .92, 'A stricter bar.');
      s.lo = mark(1400, .6, 'A looser bar.');
      s.loT = h.label('A summary to prepare interview questions.', 1400, 610, { size: 26, weight: 600, color: C.ink, parent: s.p2 });
      s.stop = h.group(s.p2); badgeIn(h, s.stop, 250, 610, 'stop', 20);
      h.label('One unsupported statement can rule it out.', 285, 610, { size: 24, weight: 600, color: C.ink, anchor: 'start', parent: s.stop });
      s.grey = h.label('Percentages alone do not decide it.', 520, 690, { size: 24, weight: 600, color: C.grey, parent: s.p2 });
      // phase 3: the supervisor's documented position
      s.p3 = h.group();
      h.card(960, 500, 1200, 420, { fill: C.white, stroke: C.tint2, parent: s.p3 });
      s.e = pill(h, 960, 340, 200, 60, 'EIOPA', { size: 28, parent: s.p3 });
      s.eh = ring(h, 960, 340, 224, 80, { color: C.blue, parent: s.p3 });
      h.label('European insurance supervisor', 960, 410, { size: 28, weight: 700, color: C.navy, parent: s.p3 });
      s.date1 = h.label('Opinion on AI governance, August 2025', 960, 462, { size: 26, weight: 600, color: C.grey, parent: s.p3 });
      s.own = h.label('Insurers set their own accuracy levels.', 960, 535, { size: 30, weight: 700, color: C.ink, parent: s.p3 });
      s.prop = h.label('In proportion to the risk of each use.', 960, 590, { size: 30, weight: 700, color: C.ink, parent: s.p3 });
      s.rec = h.label('Recall is among the metrics named.', 960, 645, { size: 28, weight: 600, color: C.navy, parent: s.p3 });
      s.where = pill(h, 960, 762, 760, 52, 'Rules depend on where the client operates.', { fill: C.tint2, color: C.navy, size: 24, shadow: false, parent: s.p3 });
      s.tile = tile(h, 960, 850, 1140, 70, 'We agree the pass mark with the client before the run.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p3 });
      s.tick = h.badge(1560, 850, 'ok', 20); s.p3.appendChild(s.tick);
      s.note = caption(h, 'EIOPA opinion EIOPA-BoS-25-360, 6 August 2025, paragraphs 3.35 and 3.36.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s08;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.bar, P(h, T, 'bar'), { dy: 10 });
      show(h, s.axis, P(h, T, 'axis'), { dx: -20 });
      show(h, s.ppl, P(h, T, 'ppl'), { dy: 10 });
      h.set(s.p2, { o: phaseIn(h, T, 'p2') * gone(h, T, 'p3') });
      show(h, s.c1, phaseIn(h, T, 'p2'), { from: 1 });
      show(h, s.hi, P(h, T, 'hi'), { from: 1, max: 1 - .5 * P(h, T, 'grey') });
      show(h, s.c2, P(h, T, 'c2'), { dy: 12 });
      show(h, s.lo, P(h, T, 'lo'), { from: 1 }); show(h, s.loT, P(h, T, 'lo'), { dy: 8 });
      show(h, s.stop, P(h, T, 'stop'), { dx: -12 });
      show(h, s.grey, P(h, T, 'grey'), { dy: 8 });
      h.set(s.p3, { o: phaseIn(h, T, 'p3') });
      show(h, s.e, 1, { from: 1 });
      show(h, s.eh, P(h, T, 'eh') * (1 - P(h, T, 'own')), { from: 1 });
      show(h, s.date1, P(h, T, 'date1'), { dy: 8 }); show(h, s.own, P(h, T, 'own'), { dy: 8 });
      show(h, s.prop, P(h, T, 'prop'), { dy: 8 }); show(h, s.rec, P(h, T, 'rec'), { dy: 8 });
      show(h, s.where, P(h, T, 'where'), { dy: 8 });
      show(h, s.tile, P(h, T, 'tile'), { dy: 10 });
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
      show(h, s.note, phaseIn(h, T, 'p3'));
    }
  };

  /* ================================================================== s09 review before sharing */
  SCENES.s09 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.score = tile(h, 380, 470, 440, 150, ['Run B scores', '78% and 70%'], { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint2, parent: s.p1 });
      s.ans = h.group(s.p1); page(h, 880, 470, 2.0, { parent: s.ans });
      h.label('This answer', 880, 590, { size: 26, weight: 700, color: C.navy, parent: s.ans });
      pill(h, 960, 360, 64, 56, '?', { fill: C.blue, size: 32, parent: s.ans });
      s.path = h.dotted('M960,470 L1630,470', { w: 6, parent: s.p1 });
      s.sp = h.group(s.p1); h.person(1720, 470, 0.85, { parent: s.sp });
      h.label('Sponsor', 1720, 585, { size: 26, weight: 700, color: C.navy, parent: s.sp });
      s.rev = h.group(s.p1); h.person(1300, 470, 0.8, { color: C.navy, parent: s.rev });
      h.label('Reviewer', 1300, 580, { size: 26, weight: 700, color: C.navy, parent: s.rev });
      s.files = h.group(s.p1); [0, 1, 2].forEach(k => page(h, 1260 + k * 30, 720 - k * 14, 1.1, { parent: s.files }));
      h.label("Insurer's files", 1310, 815, { size: 24, weight: 600, color: C.ink, parent: s.files });
      // phase 2: the review steps
      s.p2 = h.group();
      const NX = [360, 960, 1560], NW = [400, 500, 400];
      s.nodes = ['Trace each statement', 'Correct, remove or mark unknown', 'Sign and keep the trail'].map((t, i) =>
        pill(h, NX[i], 290, NW[i], 64, t, { fill: i === 0 ? C.navy : C.blue, size: 24, parent: s.p2 }));
      s.arr = [0, 1].map(i => { const g = h.group(s.p2); const x1 = NX[i] + NW[i] / 2 + 10, x2 = NX[i + 1] - NW[i + 1] / 2 - 10;
        h.line(`M${x1},290 L${x2 - 20},290`, { w: 6, color: C.tint3, parent: g }); headR(h, x2, 290, C.tint3, g); return g; });
      s.ahead = h.label('Run B answer, nine statements', 192, 400, { size: 24, weight: 700, color: C.navy, anchor: 'start', parent: s.p2 });
      s.cx = k => 272 + k * 172;
      s.chips = [...Array(9)].map((_, k) => pill(h, s.cx(k), 460, 160, 54, 'Statement ' + (k + 1), { fill: C.tint1, stroke: C.tint2, color: C.ink, size: 22, shadow: false, parent: s.p2 }));
      s.ticks = [0, 1, 2, 4, 5, 6, 7].map(k => { const b = h.badge(s.cx(k), 525, 'ok', 16); s.p2.appendChild(b); return b; });
      s.wrongB = h.badge(s.cx(3), 525, 'stop', 16); s.p2.appendChild(s.wrongB);
      s.corr = h.label('Corrected', s.cx(3), 565, { size: 22, weight: 700, color: C.green, parent: s.p2 });
      s.madeB = h.badge(s.cx(8), 525, 'warn', 16); s.p2.appendChild(s.madeB);
      s.unk = h.group(s.p2); ring(h, s.cx(8), 460, 172, 66, { color: C.grey, dash: '8 6', sw: 3, parent: s.unk });
      h.label('Unknown', s.cx(8), 565, { size: 22, weight: 700, color: C.grey, parent: s.unk });
      s.sign = h.group(s.p2);
      h.card(470, 720, 600, 130, { fill: C.white, stroke: C.tint2, parent: s.sign });
      h.label('Checked by a named person.', 470, 690, { size: 28, weight: 700, color: C.navy, parent: s.sign });
      h.el('path', { d: 'M260,750 C300,725 330,770 370,745 S440,735 470,750 L680,750', fill: 'none', stroke: C.blue, 'stroke-width': 4, 'stroke-linecap': 'round' }, s.sign);
      s.trail = h.group(s.p2);
      h.card(1300, 720, 900, 170, { fill: C.tint1, stroke: C.tint2, parent: s.trail });
      h.label('Kept with the answer', 900, 670, { size: 26, weight: 700, color: C.navy, anchor: 'start', parent: s.trail });
      s.tchips = [['Prompt', 990, 160], ['Files', 1170, 140], ['Model and version', 1410, 280], ['Date', 1640, 120]].map(([t, x, w]) =>
        pill(h, x, 740, w, 54, t, { fill: C.white, stroke: C.blue, sw: 3, color: C.navy, size: 24, shadow: false, parent: s.p2 }));
      s.expl = h.badge(1735, 655, 'ok', 18); s.p2.appendChild(s.expl);
      s.ready = h.group(s.p2); badgeIn(h, s.ready, 830, 860, 'ok', 18);
      pill(h, 980, 860, 260, 52, 'Ready to share.', { fill: C.navy, size: 24, parent: s.ready });
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.score, P(h, T, 'score'), { dy: 12 });
      show(h, s.ans, P(h, T, 'ans'), { dy: 12 });
      const pp = P(h, T, 'path'); show(h, s.path, pp, { from: 1 }); show(h, s.sp, pp, { dy: 10 });
      show(h, s.rev, P(h, T, 'rev'), { dy: 12 });
      show(h, s.files, P(h, T, 'files'), { dy: 12 });
      h.set(s.p2, { o: phaseIn(h, T, 'p2') });
      const n1 = phaseIn(h, T, 'p2');
      show(h, s.nodes[0], n1, { from: .9 }); show(h, s.ahead, n1);
      s.chips.forEach((c, k) => show(h, c, h.seg(3, at(h, 3, 'tracing') + .6 + k * .05, .5, 'out'), { dy: 10 }));
      s.ticks.forEach((b, k) => show(h, b, h.seg(4, at(h, 4, 'seven statements') + k * .06, .6, 'out'), { from: .5 }));
      const cr = P(h, T, 'n2');
      show(h, s.wrongB, P(h, T, 'wrong') * (1 - cr), { from: .5 });
      show(h, s.corr, cr, { dy: 6 });
      show(h, s.nodes[1], cr, { from: .9 }); show(h, s.arr[0], cr, { dx: -14 });
      const un = P(h, T, 'unk');
      show(h, s.madeB, P(h, T, 'made') * (1 - un), { from: .5 });
      h.set(s.chips[8], { o: (1 - .65 * un) * h.seg(3, at(h, 3, 'tracing') + 1.0, .5, 'out') });
      show(h, s.unk, un, { from: 1 });
      const n3 = P(h, T, 'n3');
      show(h, s.nodes[2], n3, { from: .9 }); show(h, s.arr[1], n3, { dx: -14 }); show(h, s.sign, n3, { dy: 10 });
      show(h, s.trail, P(h, T, 'trail'), { dy: 10 });
      ['tp', 'tf', 'tm', 'td'].forEach((k, i) => show(h, s.tchips[i], P(h, T, k), { dy: 8 }));
      show(h, s.expl, P(h, T, 'expl'), { from: .5 });
      show(h, s.ready, P(h, T, 'ready'), { dy: 8 });
    }
  };

  /* ================================================================== s10 cost and what to change */
  SCENES.s10 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.head = h.label('Cost of checking', 140, 260, { size: 32, weight: 700, color: C.navy, anchor: 'start', parent: s.p1 });
      s.illus = pill(h, 1680, 260, 300, 50, 'Separate illustration', { fill: C.grey, size: 22, parent: s.p1 });
      s.sep = h.label('Ten test questions, a set apart from the ten verified facts.', 140, 312, { size: 24, weight: 600, color: C.grey, anchor: 'start', parent: s.p1 });
      s.card = h.card(500, 560, 720, 420, { fill: C.white, stroke: C.tint2, parent: s.p1 });
      s.r1 = h.label('0.204 units a question', 180, 430, { size: 32, weight: 700, color: C.ink, anchor: 'start', parent: s.p1 });
      s.r2 = h.label('\u00D7 10 questions in a pass', 180, 510, { size: 32, weight: 700, color: C.ink, anchor: 'start', parent: s.p1 });
      s.rl = h.line('M180,560 L820,560', { w: 3, color: C.grey, parent: s.p1 });
      s.r3 = h.label('= 2.04 units a pass', 180, 620, { size: 36, weight: 700, color: C.navy, anchor: 'start', parent: s.p1 });
      const GX = k => 1100 + k * 95, GY = r => 420 + r * 90;
      s.colH = h.label('Five prompt versions', 1290, 345, { size: 26, weight: 700, color: C.navy, parent: s.p1 });
      s.cells = [];
      for (let k = 0; k < 5; k++) for (let r = 0; r < 3; r++)
        s.cells.push({ k, r, el: h.el('rect', { x: GX(k) - 35, y: GY(r) - 35, width: 70, height: 70, rx: 12, fill: C.blue }, s.p1) });
      s.rowL = [0, 1, 2].map(r => h.label('Run ' + (r + 1), 1040, GY(r), { size: 22, weight: 600, color: C.ink, anchor: 'end', parent: s.p1 }));
      s.extra = h.group(s.p1);
      [0, 1, 2].forEach(r => h.el('rect', { x: GX(5) - 35, y: GY(r) - 35, width: 70, height: 70, rx: 12, fill: 'none', stroke: C.tint3, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, s.extra));
      s.n15 = h.label('15 passes \u00D7 2.04', 1290, 700, { size: 30, weight: 700, color: C.ink, parent: s.p1 });
      s.tot = h.label('= 30.6 units', 1290, 750, { size: 36, weight: 700, color: C.navy, parent: s.p1 });
      s.grows = h.label('It grows with questions, versions and prompt length.', 960, 850, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      // phase 2: Foundry status
      s.p2 = h.group();
      h.card(960, 560, 1300, 460, { fill: C.white, stroke: C.tint2, parent: s.p2 });
      s.fh = pill(h, 960, 370, 380, 64, 'Microsoft Foundry', { parent: s.p2 });
      s.f1 = h.label('Reports token counts with every response.', 960, 460, { size: 30, weight: 600, color: C.ink, parent: s.p2 });
      s.fd = h.label('Status, December 2026', 960, 530, { size: 26, weight: 600, color: C.grey, parent: s.p2 });
      s.fga = h.group(s.p2); badgeIn(h, s.fga, 420, 610, 'ok', 20);
      h.label('Evaluations are generally available.', 460, 610, { size: 30, weight: 700, color: C.ink, anchor: 'start', parent: s.fga });
      s.fpr = h.group(s.p2); badgeIn(h, s.fpr, 420, 690, 'warn', 20);
      h.label('Some evaluators are still in preview.', 460, 690, { size: 30, weight: 700, color: C.ink, anchor: 'start', parent: s.fpr });
      s.fol = ring(h, 745, 690, 710, 64, { color: C.blue, parent: s.p2 });
      // phase 3: labels to changes, then the decision
      s.p3 = h.group();
      const RY = [320, 450, 580];
      s.lab = [['Unsupported', 'warn'], ['Wrong', 'stop'], ['Not found', 'warn']].map(([t, k], i) => {
        const g = h.group(s.p3); badgeIn(h, g, 150, RY[i], k, 20);
        pill(h, 330, RY[i], 280, 64, t, { fill: C.tint1, stroke: C.tint2, color: C.ink, size: 28, shadow: false, parent: g });
        return g;
      });
      s.arw = RY.map(y => { const g = h.group(s.p3); h.line(`M490,${y} L600,${y}`, { w: 6, color: C.tint3, parent: g }); headR(h, 626, y, C.tint3, g); return g; });
      s.slot = RY.map(y => h.card(1200, y, 1100, 100, { fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p3 }));
      s.m1 = h.label('Tighter sources,', 680, 302, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.p3 });
      s.m1b = h.label('and permission to say a fact is unknown.', 680, 342, { size: 28, weight: 600, color: C.ink, anchor: 'start', parent: s.p3 });
      s.w1 = h.label('Better context.', 680, 450, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.p3 });
      s.nf2 = h.label('A clear statement of what complete means.', 680, 580, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.p3 });
      s.dec = h.group(s.p3);
      h.card(960, 790, 1660, 200, { fill: C.white, stroke: C.blue, sw: 3, parent: s.dec });
      h.label('Decision for Run B', 160, 725, { size: 26, weight: 700, color: C.navy, anchor: 'start', parent: s.dec });
      s.d1 = h.group(s.p3); badgeIn(h, s.d1, 170, 800, 'stop', 18);
      h.label('Not sent to a regulator', 200, 790, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.d1 });
      h.label('as it stands.', 200, 825, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.d1 });
      s.d2 = h.label('Next prompt tightens its sources', 700, 790, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.p3 });
      s.d2b = h.label('and lists what complete covers.', 700, 825, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.p3 });
      s.d3 = h.group(s.p3); badgeIn(h, s.d3, 1240, 800, 'ok', 18);
      h.label('Run it three times before', 1270, 790, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.d3 });
      h.label('calling it better.', 1270, 825, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.d3 });
      s.note = caption(h, 'Illustrative rate. Microsoft Learn, Foundry general availability overview, updated 16 December 2026.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s10;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.head, P(h, T, 'head'), { dy: 8 });
      show(h, s.card, P(h, T, 'card'), { from: .97 });
      show(h, s.illus, P(h, T, 'illus'), { dy: -8 }); show(h, s.sep, P(h, T, 'sep'), { dy: 6 });
      show(h, s.r1, P(h, T, 'r1'), { dx: -12 }); show(h, s.r2, P(h, T, 'r2'), { dx: -12 });
      const r3 = P(h, T, 'r3'); drawIn(h, s.rl, r3); show(h, s.r3, r3, { dx: -12 });
      show(h, s.colH, P(h, T, 'cols'));
      s.cells.forEach(c => {
        const pc = h.seg(5, at(h, 5, 'five prompt') + c.k * .08, .6, 'out');
        const pr = c.r === 0 ? 1 : h.seg(5, at(h, 5, 'three times') + (c.r - 1) * .15, .6, 'out');
        show(h, c.el, pc * pr, { from: .7 });
      });
      s.rowL.forEach((l, r) => show(h, l, r === 0 ? P(h, T, 'cols') : h.seg(5, at(h, 5, 'three times') + (r - 1) * .15, .6, 'out')));
      show(h, s.n15, P(h, T, 'n15'), { dy: 8 }); show(h, s.tot, P(h, T, 'tot'), { dy: 8 });
      show(h, s.grows, P(h, T, 'grows'), { dy: 8 });
      show(h, s.extra, P(h, T, 'extra') * .8, { from: 1 });
      const p2 = phaseIn(h, T, 'p2');
      h.set(s.p2, { o: p2 * gone(h, T, 'p3') });
      show(h, s.fh, p2, { from: .9 }); show(h, s.f1, p2, { dy: 8 });
      show(h, s.fd, P(h, T, 'date'), { dy: 8 });
      show(h, s.fga, P(h, T, 'ga'), { dx: -12 }); show(h, s.fpr, P(h, T, 'prev'), { dx: -12 });
      show(h, s.fol, P(h, T, 'ol'), { from: 1 });
      show(h, s.note, P(h, T, 'illus'));
      h.set(s.p3, { o: phaseIn(h, T, 'p3') });
      const p3 = phaseIn(h, T, 'p3');
      s.slot.forEach(c => show(h, c, p3, { from: 1 }));
      show(h, s.lab[0], P(h, T, 'mh'), { dx: -12 }); show(h, s.arw[0], P(h, T, 'mh'), { dx: -12 });
      show(h, s.lab[1], P(h, T, 'wh'), { dx: -12 }); show(h, s.arw[1], P(h, T, 'wh'), { dx: -12 });
      show(h, s.lab[2], P(h, T, 'nf'), { dx: -12 }); show(h, s.arw[2], P(h, T, 'nf'), { dx: -12 });
      show(h, s.m1, P(h, T, 'm1'), { dx: -12 }); show(h, s.m1b, P(h, T, 'm1b'), { dx: -12 });
      show(h, s.w1, P(h, T, 'w1'), { dx: -12 }); show(h, s.nf2, P(h, T, 'nf2'), { dx: -12 });
      show(h, s.dec, P(h, T, 'dec'), { dy: 10 });
      show(h, s.d1, P(h, T, 'd1'), { dx: -12 }); show(h, s.d2, P(h, T, 'd2'), { dx: -12 });
      show(h, s.d2b, P(h, T, 'd2b'), { dx: -12 }); show(h, s.d3, P(h, T, 'd3'), { dx: -12 });
    }
  };
})();
