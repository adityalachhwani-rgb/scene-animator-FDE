/* FDE Week 1, Video 1: Tokens, Windows and Long Documents.
 *
 * Synchronization model: every visual element is anchored to the subtitle line that speaks about it AND to
 * the word in that line that names it. SYNC below is the single table of anchors: name -> [line index (0-based),
 * anchor word, enter seconds]. at() turns the word's position in the line into a time inside that line's real voiced
 * duration, so an element lands when its word is heard, never on an evenly spaced grid. The same table is exposed
 * as window.__SYNC__ and printed into the narration-to-animation synchronization matrix.
 * Rules: SKILL.md "scenes.js API"; references/animation-patterns.md. update() is a pure function of h.t.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ sync helpers */
  // Nominal offset (seconds after the line starts) at which `word` is spoken in line i.
  const lc = v => String(v || '').toLowerCase().replace(/\u2019/g, "'");
  function at(h, i, word, nudge) {
    const c = h.cue(i), t = lc(c.q && c.q.text);
    let k = word ? t.indexOf(lc(word)) : 0;
    if (k < 0) k = 0;
    const frac = t.length ? k / t.length : 0;
    return Math.max(0, frac * c.dur - 0.12 + (nudge || 0)) * (c.speed || 1);
  }
  // Progress 0..1 of the named anchor in a scene's sync table.
  function P(h, T, name, e) {
    const a = T[name];
    if (!a) return 1;
    return h.seg(a[0], at(h, a[0], a[1], a[3]), a[2] === undefined ? 0.6 : a[2], e || 'out');
  }
  // Fade-out progress of a whole phase, anchored like P (1 = visible, 0 = gone).
  function gone(h, T, name) { return 1 - P(h, T, name, 'inOut'); }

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
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent
    });
  }
  function txt(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor || 'start', parent: o.parent });
  }
  function caption(h, s, o = {}) {          // grey source/schematic note at the bottom of the content area
    return h.label(s, o.x || 100, o.y || 1000, { size: 22, weight: 500, color: C.grey, anchor: 'start', parent: o.parent });
  }
  function numChip(h, cx, cy, n, o = {}) {
    const g = h.group(o.parent);
    h.circle(cx, cy, o.r || 34, { fill: o.fill || C.navy, shadow: true, parent: g });
    h.label(String(n), cx, cy + 1, { size: o.size || 30, weight: 700, color: C.white, parent: g });
    return g;
  }
  function page(h, cx, cy, sc, o = {}) {      // a small document
    const g = h.group(o.parent), w = 64 * sc, hh = 84 * sc;
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 8 * sc, fill: C.white, stroke: o.stroke || C.blue, 'stroke-width': 4 * sc, filter: 'url(#gl-soft)' }, g);
    for (let k = 0; k < 4; k++) {
      const yy = cy - hh / 2 + 16 * sc + k * 15 * sc;
      if (o.noisy) h.el('path', { d: `M${cx - w / 2 + 10 * sc},${yy} l${8 * sc},${-5 * sc} l${7 * sc},${8 * sc} l${9 * sc},${-7 * sc} l${8 * sc},${6 * sc} l${7 * sc},${-4 * sc}`, fill: 'none', stroke: C.tint3, 'stroke-width': 4 * sc, 'stroke-linecap': 'round' }, g);
      else h.el('rect', { x: cx - w / 2 + 10 * sc, y: yy - 3 * sc, width: (k === 3 ? 22 : 42) * sc, height: 6 * sc, rx: 3 * sc, fill: o.line || C.tint3 }, g);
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
  function headR(h, x, y, col, parent) {      // arrow head pointing right, tip at (x, y)
    return h.el('path', { d: `M${x},${y} L${x - 26},${y - 15} L${x - 26},${y + 15} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  /* appear: fade + scale + slide from a progress value p; `k` multiplies the opacity (phase fades). */
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }
  function rectW(el, x0, w) { el.setAttribute('x', x0); el.setAttribute('width', Math.max(0, w)); }

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      docs: [0, 'claim files', .6], bot: [0, 'model', .6], slots: [1, 'three answers', .7],
      fly: [2, 'receive', 1.4], q1: [2, 'receive', .6], q2: [3, 'how much', .6], q3: [4, 'attention', .6]
    },
    s02: {
      intro: [0, 'so we', .6], nums: [0, 'in order', .5], spine: [0, 'in order', 1.0],
      i1: [1, 'words', .6], t1: [2, 'token', .5], t2: [2, 'context window', .5], t3: [2, 'maximum output', .5],
      i2: [3, 'how well', .6], i3: [4, 'documents', .6]
    },
    s03: {
      intro: [0, 'across', .6], steps: [0, 'four abilities', .8], lift: [0, 'each on', .6],
      a1: [1, 'behaves', .6], a2: [2, 'real problem', .6], a3: [3, 'prompt', .6], a4: [4, 'check', .6],
      route: [4, 'comes back', 1.4], defend: [4, 'relies', .6], ring: [5, 'first', .6], here: [5, 'first', .6]
    },
    s04: {
      sent: [0, 'never sees', .6], head1: [1, 'tokens', .5], split: [1, 'pieces', .7], frag: [2, 'fragment', .4],
      punct: [2, 'punctuation', .4], illus: [3, 'split', .5], count: [4, 'counted', .6], usage: [5, 'reports', .6],
      head2: [6, 'context window', .5], frame: [6, 'total', .6], qblk: [7, 'question', .7], ablk: [7, 'answer', .7],
      head3: [8, 'maximum output', .5], cap: [8, 'cap', .6], upper: [9, 'upper limit', .5], actual: [10, 'no promise', 1.0],
      p2: [11, 'two pages', .6], pages: [11, 'word count', .6], bars: [11, 'token count', .9],
      tokLab: [12, 'count tokens', .5], grey: [12, 'never pages', .5], rule: [13, 'fits', .6, -0.3]
    },
    s05: {
      src: [0, 'publishes', .6], axis: [1, 'differ widely', 1.0], ctxRow: [2, 'context windows', .5], ctxBar: [2, 'one hundred', .9, 0.6],
      ctxMax: [3, 'one million', 1.1], outBar: [4, 'four thousand', .9], warn: [5, 'warns', .5], warnT: [6, 'together', .5],
      p2: [6, 'so we budget', .6],
      hypo: [7, 'illustrative', .5], win: [7, 'window', 1.0], ins: [8, 'instructions', .6], pap: [9, 'claim files', 1.0],
      inp: [10, 'input', .7], resv: [11, 'reserve', .6], ans: [12, 'ten thousand', .8], free: [13, 'free', .5],
      tot: [14, 'seventy-two', .6], spare: [15, 'fifty-six', .7],
      cap: [17, 'capacity', .7], use: [18, 'usage', .5], uin: [19, 'reply', .8], uout: [19, 'three thousand', .5],
      card: [20, 'usage report', .6], used: [21, 'sixty-five', .6], bill: [22, 'pricing', .5], tick: [23, 'track', .5]
    },
    s06: {
      fits: [0, 'fitting', .6], used: [0, 'used well', .6], strip: [1, "insurer's files", 1.0], illus: [2, 'illustrative', .5],
      mid: [2, 'middle pages', .6], rule: [3, 'second approval', .7], ques: [4, 'which approvals', .6],
      gS: [5, 'first', .5], gE: [5, 'last pages', .5], ans: [6, 'sound complete', .6], miss: [6, 'leave', .5],
      p2: [7, 'researchers', .7], axes: [7, 'twenty twenty-four', 1.0], axLab: [8, 'study', .6],
      marker: [10, 'tested', .5], slide: [11, 'different points', 1.6], start: [12, 'start', .5], end: [12, 'the end', .5],
      curve: [13, 'fell', 1.4], dip: [13, 'middle', .5], clause: [14, "insurer's rule", .6],
      cap: [15, 'capacity', .8], att: [16, 'attention', .8], chipsOut: [17, 'testing', .5], toMid: [17, 'testing', 1.2],
      tile: [17, 'middle', .6]
    },
    s07: {
      pos: [0, 'position', .5], len: [0, 'length', .5], chroma: [1, 'chroma', .6], n18: [1, 'eighteen', .5],
      line: [2, 'less reliable', 1.6], axisL: [2, 'longer', .5], same: [3, 'same', .5],
      p2: [4, 'may', .5], pre: [4, 'may', .6], peer: [4, 'peer review', .5], nine: [5, 'nine', .5],
      rows: [6, 'middle', .6], k64: [6, 'sixty-four', .5], older: [7, 'eighty-eight', 1.2], newer: [8, 'thirty-two', 1.0],
      three: [9, 'three of four', .6], fillB: [10, 'filler', .5], fillT: [10, 'back', .5, -0.6],
      p3: [11, 'so the effect', .6], tileL: [11, 'depends', .6], file: [12, "insurer's own files", .6]
    },
    s08: {
      stack: [0, 'documents', .6], arrow: [0, 'into a prompt', .7], frame: [0, 'prompt', .6], nums: [1, 'conditions', .8],
      c1: [2, 'fit', .6], fill: [2, 'room to spare', 1.0], recall: [3, 'arithmetic', .5], k1: [3, 'showed', .4],
      c2: [4, 'readable', .6], k2: [5, 'poor scan', .4], c3: [6, 'agree', .6], k3: [7, 'one answer', .4],
      c4: [8, 'answerable', .6], k4: [8, 'supply', .4], src: [9, 'guidance', .6], recallOut: [10, 'grounding', .5],
      gLab: [10, 'grounding', .6], dots: [11, 'supplied material', .6], closer: [12, 'final answer', 1.2],
      less: [13, 'error', .5], tail: [14, 'for the insurer', .5], take: [14, 'focused', .7],
      thin: [15, 'one question', .8], pile: [16, 'everything', .6]
    },
    s09: {
      cells: [0, 'each of those', 1.6], c1: [1, 'too long', .6], over: [1, 'different design', .8],
      sel: [2, 'selects', .6], into: [3, 'model sees', .9], c2: [4, 'two versions', .6], quote: [5, 'quote either', .8],
      chk: [6, 'risk', .5], c3: [7, 'poor scans', .6], noise: [7, 'noise', .5], c4: [8, 'confidential', .6],
      p2: [9, 'privacy page', .6], date: [10, 'sells directly', .5], r1: [11, 'other customers', .6],
      r2: [12, 'model providers', .6], r3: [12, 'train', .6], r3b: [13, 'permission', .5],
      p3: [14, 'cost', .6], grow: [14, 'every token', 1.6], calls: [15, 'each time', 1.0], foc: [16, 'focused', 1.0]
    }
  };
  window.__SYNC__ = SYNC;
  function into(parent, el) { parent.appendChild(el); return el; }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  // A stagger of n children from one anchor: child i starts i * step seconds after it (step at most 0.5 s).
  function stag(h, T, name, i, step, dur) { const a = T[name]; return h.seg(a[0], at(h, a[0], a[1], a[3]) + i * step, dur || .5, 'out'); }

  /* ================================================================== s01 cover: three answers before the files go in */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.docs = h.group(); [0, 1, 2].forEach(k => page(h, 400 + k * 30, 480 - k * 20, 1.4, { parent: s.docs }));
      h.label('Insurer\u2019s claim files', 430, 630, { size: 26, weight: 700, color: C.navy, parent: s.docs });
      s.bot = h.group(); h.bot(1500, 470, 1.3, { parent: s.bot });
      h.label('Language model', 1500, 630, { size: 26, weight: 700, color: C.navy, parent: s.bot });
      s.arc = h.dotted('M560,430 C820,270 1170,270 1390,420', { w: 6 });
      s.flyer = page(h, 560, 430, 0.9);
      const qs = ['What goes in?', 'How much fits?', 'How well is it held?'];
      s.slots = qs.map((_, i) => h.card(440 + i * 520, 810, 460, 96, { fill: C.tint1, stroke: C.tint2, shadow: false }));
      s.qs = qs.map((t, i) => pill(h, 440 + i * 520, 810, 460, 96, t, { size: 32 }));
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      show(h, s.docs, P(h, T, 'docs'), { dy: 16 });
      show(h, s.bot, P(h, T, 'bot'), { dy: 20, from: .8 });
      show(h, s.arc, P(h, T, 'bot'), { from: 1 });                 // dotted lines fade in, never draw
      const f = P(h, T, 'fly', 'inOut');
      const pt = h.along(s.arc, f), fade = f < .85 ? 1 : (1 - f) / .15;
      h.set(s.flyer, { x: pt.x - 560, y: pt.y - 430, o: f > 0 && f < 1 ? fade : 0 });
      s.slots.forEach((el, i) => show(h, el, stag(h, T, 'slots', i, .2, .6), { from: 1 }));
      ['q1', 'q2', 'q3'].forEach((k, i) => show(h, s.qs[i], P(h, T, k), { from: .85, dy: 10 }));
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [360, 570, 730];
      s.intro = txt(h, 'In this video we will:', 140, 260, { size: 34, weight: 700, color: C.navy });
      s.spine = h.line(`M200,${Y[0] + 34} L200,${Y[2] - 34}`, { w: 6, color: C.tint3 });
      s.n = Y.map((y, i) => numChip(h, 200, y, i + 1));
      s.items = ['Define token, context window and maximum output.', 'Test how well a long prompt is held.',
        'Decide when documents belong in a prompt.'].map((t, i) => txt(h, t, 270, Y[i], { size: 36 }));
      s.terms = [['Token', 370, 180], ['Context window', 610, 270], ['Maximum output', 910, 290]]
        .map(([t, x, w]) => pill(h, x, 450, w, 56, t, { fill: C.tint2, color: C.navy, size: 24, shadow: false }));
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      drawIn(h, s.spine, P(h, T, 'spine', 'inOut'));
      s.n.forEach((el, i) => show(h, el, stag(h, T, 'nums', i, .25), { from: .6 }));
      ['i1', 'i2', 'i3'].forEach((k, i) => show(h, s.items[i], P(h, T, k), { dx: -20 }));
      ['t1', 't2', 't3'].forEach((k, i) => show(h, s.terms[i], P(h, T, k), { dy: 10 }));
    }
  };

  /* ================================================================== s03 module abilities: a staircase */
  SCENES.s03 = {
    build(h) {
      const s = {};
      s.intro = txt(h, 'By the end of this module we will be able to:', 120, 250, { size: 32, weight: 700, color: C.navy });
      const X = [330, 750, 1170, 1590], Y = [780, 650, 520, 390];
      const L = [['Explain how', 'models behave'], ['Find the real problem', 'behind a request'], ['Write a prompt that', 'says what success is'], ['Check what a model', 'returns']];
      s.steps = X.map((x, i) => h.card(x, Y[i], 380, 116, { fill: C.tint1, stroke: C.tint2, shadow: false }));
      s.fill = X.map((x, i) => tile(h, x, Y[i], 380, 116, L[i], { size: 26, lh: 34, fill: C.white, stroke: C.blue, sw: 3 }));
      s.route = h.line(`M${X[0] - 180},${Y[0] - 76} L${X[0] + 180},${Y[0] - 76} L${X[1] - 180},${Y[1] - 76} L${X[1] + 180},${Y[1] - 76} L${X[2] - 180},${Y[2] - 76} L${X[2] + 180},${Y[2] - 76} L${X[3] - 180},${Y[3] - 76} L${X[3] + 180},${Y[3] - 76}`, { w: 6, color: C.blue });
      s.vague = h.label('Vague request', 150, Y[0] - 104, { size: 24, weight: 600, color: C.grey, anchor: 'start' });
      s.defend = h.group(); tile(h, 1590, 262, 380, 64, 'An answer we can defend', { size: 24, fill: C.white, stroke: C.green, sw: 3, parent: s.defend });
      into(s.defend, h.badge(1400, 262, 'ok', 24));
      s.ring = h.el('rect', { x: 330 - 200, y: Y[0] - 68, width: 400, height: 136, rx: 28, fill: 'none', stroke: C.navy, 'stroke-width': 5 });
      s.here = pill(h, 330, 880, 240, 52, 'We start here', { fill: C.navy, size: 22 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s03;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      // 'four abilities': the steps rise in; 'each on the one before': they lift in turn, left to right
      s.steps.forEach((el, i) => show(h, el, stag(h, T, 'steps', i, .2, .6),
        { from: 1, dy: 16, y: -16 * Math.sin(Math.PI * h.seg(0, at(h, 0, 'each on') + i * .3, .6, 'inOut')) }));
      ['a1', 'a2', 'a3', 'a4'].forEach((k, i) => show(h, s.fill[i], P(h, T, k), { from: .92 }));
      drawIn(h, s.route, P(h, T, 'route', 'inOut'));
      show(h, s.vague, P(h, T, 'route'));
      show(h, s.defend, P(h, T, 'defend'), { dy: 10 });
      show(h, s.ring, P(h, T, 'ring'), { from: 1 });
      show(h, s.here, P(h, T, 'here'), { dy: -14 });
    }
  };

  /* ================================================================== s04 three words: token, window, max output */
  SCENES.s04 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.p1 = h.group();
      s.head1 = pill(h, X[0], 280, 300, 70, 'Token', { parent: s.p1 });
      s.head2 = pill(h, X[1], 280, 380, 70, 'Context window', { parent: s.p1 });
      s.head3 = pill(h, X[2], 280, 380, 70, 'Maximum output', { parent: s.p1 });
      s.sent = h.label('Claims are too slow.', X[0], 430, { size: 34, weight: 700, color: C.ink, parent: s.p1 });
      const chips = [['Claim', 104], ['s', 44], ['are', 74], ['too', 74], ['slow', 92], ['.', 40]];
      let x = X[0] - (chips.reduce((a, c) => a + c[1], 0) + 8 * (chips.length - 1)) / 2;
      s.chips = chips.map(([t, w]) => { const g = pill(h, x + w / 2, 430, w, 58, t, { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p1 }); x += w + 8; return g; });
      s.frag = h.el('rect', { x: 0, y: 0, width: 0, height: 0 }, s.p1);
      s.illus = h.label('Illustrative split', X[0], 500, { size: 22, weight: 500, color: C.grey, parent: s.p1 });
      s.count = tile(h, X[0], 620, 300, 84, '6 tokens', { size: 34, weight: 700, color: C.navy, fill: C.tint1, parent: s.p1 });
      s.usage = h.group(s.p1);
      h.card(X[0], 770, 440, 120, { fill: C.navy, stroke: C.navy, parent: s.usage });
      h.label('"usage": {', X[0] - 190, 740, { size: 24, weight: 600, color: C.tint2, anchor: 'start', parent: s.usage });
      h.label('  "total_tokens": 6 }', X[0] - 190, 790, { size: 24, weight: 600, color: C.white, anchor: 'start', parent: s.usage });
      // column 2: the window frame holding question and answer
      s.frame = h.card(X[1], 600, 360, 420, { fill: C.white, stroke: C.blue, sw: 4, parent: s.p1 });
      s.qblk = tile(h, X[1], 470, 300, 130, 'Question', { fill: C.blue, stroke: C.blue, color: C.white, size: 30, shadow: false, parent: s.p1 });
      s.ablk = tile(h, X[1], 640, 300, 170, 'Answer', { fill: C.tint3, stroke: C.tint3, color: C.navy, size: 30, shadow: false, parent: s.p1 });
      // column 3: the answer column under a dashed cap
      s.capLine = h.el('path', { d: `M${X[2] - 190},420 L${X[2] + 190},420`, stroke: C.navy, 'stroke-width': 5, 'stroke-dasharray': '14 10', fill: 'none' }, s.p1);
      s.upper = h.label('Upper limit', X[2] + 60, 385, { size: 26, weight: 700, color: C.navy, parent: s.p1 });
      s.col = h.el('rect', { x: X[2] - 70, y: 420, width: 140, height: 380, rx: 16, fill: C.tint1, stroke: C.tint2, 'stroke-width': 2 }, s.p1);
      s.colFill = h.el('rect', { x: X[2] - 70, y: 800, width: 140, height: 0, rx: 16, fill: C.blue }, s.p1);
      s.actual = h.label('Actual answer', X[2], 850, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      // phase 2: two pages, same words, different tokens
      s.p2 = h.group();
      s.pages = h.group(s.p2);
      page(h, 640, 470, 2.0, { parent: s.pages }); page(h, 1280, 470, 2.0, { parent: s.pages });
      s.wc = h.label('Same word count', 960, 470, { size: 28, weight: 700, color: C.navy, parent: s.p2 });
      s.barA = h.el('rect', { x: 500, y: 620, width: 0, height: 44, rx: 12, fill: C.blue }, s.p2);
      s.barB = h.el('rect', { x: 1140, y: 620, width: 0, height: 44, rx: 12, fill: C.navy }, s.p2);
      s.tokA = h.label('Tokens', 500, 690, { size: 24, weight: 600, color: C.ink, anchor: 'start', parent: s.p2 });
      s.tokB = h.label('Tokens', 1140, 690, { size: 24, weight: 600, color: C.ink, anchor: 'start', parent: s.p2 });
      s.rule = tile(h, 960, 810, 640, 84, 'Count tokens, never pages.', { size: 32, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.note = caption(h, 'Illustrative: the pages and the token split are examples, not measurements.', { parent: s.p2 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s04, k1 = gone(h, T, 'p2');
      h.set(s.p1, { o: k1 });
      show(h, s.head1, P(h, T, 'head1'), { dy: 10 });
      const sp = P(h, T, 'split');
      const sentOut = h.seg(1, at(h, 1, 'pieces'), .3, 'inOut');
      show(h, s.sent, P(h, T, 'sent') * (1 - sentOut), { from: 1 });
      s.chips.forEach((c, i) => show(h, c, h.seg(1, at(h, 1, 'pieces') + .35 + i * .12, .45, 'out'), { from: .8 }));
      const fr = P(h, T, 'frag'), pu = P(h, T, 'punct');
      // light the fragment and the mark: recolour by overlaying a blue copy via opacity on the chip itself
      h.set(s.chips[1], { o: h.seg(1, at(h, 1, 'pieces') + .47, .45, 'out'), s: 1 + .15 * fr });
      h.set(s.chips[5], { o: h.seg(1, at(h, 1, 'pieces') + .95, .45, 'out'), s: 1 + .15 * pu });
      show(h, s.illus, P(h, T, 'illus'));
      show(h, s.count, P(h, T, 'count'), { dy: 12 });
      show(h, s.usage, P(h, T, 'usage'), { dy: 12 });
      show(h, s.head2, P(h, T, 'head2'), { dy: 10 });
      show(h, s.frame, P(h, T, 'frame'), { from: .95 });
      show(h, s.qblk, P(h, T, 'qblk'), { dy: -20 });
      show(h, s.ablk, P(h, T, 'ablk'), { dy: 20 });
      show(h, s.head3, P(h, T, 'head3'), { dy: 10 });
      const cp = P(h, T, 'cap');
      show(h, s.capLine, cp, { from: 1 }); show(h, s.col, cp, { from: 1 });
      show(h, s.upper, P(h, T, 'upper'));
      const a = P(h, T, 'actual', 'inOut'), hh = 210 * a;
      s.colFill.setAttribute('y', 800 - hh); s.colFill.setAttribute('height', Math.max(0, hh));
      h.set(s.colFill, { o: a > .001 ? 1 : 0 });
      show(h, s.actual, P(h, T, 'actual'));
      // phase 2
      const p2 = h.seg(11, at(h, 11, 'two pages') + .55, .6, 'out');
      h.set(s.p2, { o: p2 });
      show(h, s.pages, P(h, T, 'pages'), { dy: 16 });
      const b = P(h, T, 'bars', 'inOut');
      rectW(s.barA, 500, 280 * b); rectW(s.barB, 1140, 380 * b);
      h.set(s.barA, { o: b > .001 ? 1 : 0 }); h.set(s.barB, { o: b > .001 ? 1 : 0 });
      show(h, s.tokA, P(h, T, 'tokLab')); show(h, s.tokB, P(h, T, 'tokLab'));
      show(h, s.wc, P(h, T, 'pages') * (1 - .6 * P(h, T, 'grey')), { from: 1 });
      show(h, s.rule, P(h, T, 'rule'), { dy: 12 });
      show(h, s.note, P(h, T, 'pages'));
    }
  };

  /* ================================================================== s05 token budget: plan, then usage */
  SCENES.s05 = {
    build(h) {
      const s = {};
      const X0 = 330, SC = 1400 / 1100000, X = v => X0 + v * SC;     // one scale for both published rows
      s.X = X;
      s.p1 = h.group();
      s.src = tile(h, 420, 260, 560, 70, 'Published limits, Microsoft Learn', { size: 26, fill: C.tint1, parent: s.p1 });
      s.axis = h.line(`M${X0},760 L${X(1100000)},760`, { w: 4, color: C.grey, parent: s.p1 });
      s.ticks = h.group(s.p1);
      [[0, '0'], [250000, '250,000'], [500000, '500,000'], [750000, '750,000'], [1000000, '1,000,000']].forEach(([v, t]) => {
        h.el('line', { x1: X(v), y1: 750, x2: X(v), y2: 770, stroke: C.grey, 'stroke-width': 3 }, s.ticks);
        h.label(t, X(v), 800, { size: 22, weight: 500, color: C.grey, parent: s.ticks });
      });
      h.label('Tokens', X(1100000), 726, { size: 22, weight: 700, color: C.grey, anchor: 'end', parent: s.ticks });
      s.ctxRow = h.label('Context window', X0 - 20, 480, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.ctxBar = h.el('rect', { x: X(128000), y: 456, width: 0, height: 48, rx: 14, fill: C.blue }, s.p1);
      s.ctxLo = h.label('128,000', X(128000), 420, { size: 24, weight: 700, color: C.ink, parent: s.p1 });
      s.ctxHi = h.label('1,050,000', X(1050000), 420, { size: 24, weight: 700, color: C.ink, parent: s.p1 });
      s.outRow = h.label('Max output', X0 - 20, 640, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.outBar = h.el('rect', { x: X(4096), y: 616, width: 0, height: 48, rx: 14, fill: C.navy }, s.p1);
      s.outLab = h.label('4,096 to 128,000', X(128000) + 24, 640, { size: 24, weight: 700, color: C.ink, anchor: 'start', parent: s.p1 });
      s.warn = h.badge(560, 865, 'warn', 26); s.p1.appendChild(s.warn);
      s.warnT = h.label('Input and output limits are not additive.', 600, 865, { size: 28, weight: 600, color: C.ink, anchor: 'start', parent: s.p1 });
      // phase 2: the illustrative plan, 128,000 tokens (smallest published window) = 1400 px
      const B0 = 260, BS = 1400 / 128000, B = v => B0 + v * BS;
      s.B = B; s.BS = BS;
      s.p2 = h.group();
      s.hypo = pill(h, 1540, 335, 230, 52, 'Illustrative', { fill: C.grey, size: 24, parent: s.p2 });
      s.winLab = h.label('Window 128,000 tokens', B0, 335, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.p2 });
      s.planLab = h.label('Plan', B0 - 24, 505, { size: 28, weight: 700, color: C.navy, anchor: 'end', parent: s.p2 });
      s.win = h.el('rect', { x: B0, y: 450, width: 1400, height: 110, rx: 18, fill: C.white, stroke: C.blue, 'stroke-width': 4 }, s.p2);
      s.ins = h.el('rect', { x: B(0) + 4, y: 456, width: 0, height: 98, rx: 6, fill: C.navy }, s.p2);
      s.insLab = h.label('Instructions 2,000', B0, 592, { size: 22, weight: 700, color: C.navy, anchor: 'start', parent: s.p2 });
      s.pap = h.el('rect', { x: B(2000) + 4, y: 456, width: 0, height: 98, rx: 6, fill: C.blue }, s.p2);
      s.papLab = h.label('Claim files 60,000', B(32000), 505, { size: 30, weight: 700, color: C.white, parent: s.p2 });
      s.brk = h.line(`M${B(0) + 4},430 L${B(0) + 4},418 L${B(62000)},418 L${B(62000)},430`, { w: 4, color: C.navy, parent: s.p2 });
      s.inpLab = h.label('Input 62,000', B(31000), 398, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.resv = h.el('rect', { x: B(62000) + 2, y: 456, width: 10000 * BS - 4, height: 98, rx: 6, fill: 'none', stroke: C.navy, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, s.p2);
      s.ans = h.el('rect', { x: B(62000) + 2, y: 456, width: 0, height: 98, rx: 6, fill: C.tint3 }, s.p2);
      s.ansLine = h.el('rect', { x: B(62000) + 2, y: 456, width: 10000 * BS - 4, height: 98, rx: 6, fill: 'none', stroke: C.navy, 'stroke-width': 4 }, s.p2);
      s.ansLab = h.label('Reserved for the answer 10,000', B(67000), 592, { size: 22, weight: 700, color: C.navy, parent: s.p2 });
      s.totBrk = h.line(`M${B(0) + 4},612 L${B(0) + 4},624 L${B(72000)},624 L${B(72000)},612`, { w: 4, color: C.navy, parent: s.p2 });
      s.totLab = h.label('Input + reserve 72,000', B(36000), 656, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.spare = h.el('rect', { x: B(72000) + 2, y: 456, width: B(128000) - B(72000) - 8, height: 98, rx: 6, fill: '#E3F4EA' }, s.p2);
      s.spareLab = h.label('Remaining 56,000', B(100000), 505, { size: 26, weight: 700, color: C.green, parent: s.p2 });
      // phase 3: usage against capacity, same scale
      s.p3 = h.group();
      s.useLab = h.label('Usage', B0 - 24, 760, { size: 28, weight: 700, color: C.grey, anchor: 'end', parent: s.p3 });
      s.capFrame = h.el('rect', { x: B0, y: 715, width: 1400, height: 90, rx: 16, fill: C.white, stroke: C.tint2, 'stroke-width': 4 }, s.p3);
      s.capLab = h.label('Capacity 128,000', B(128000), 692, { size: 24, weight: 700, color: C.grey, anchor: 'end', parent: s.p3 });
      s.uin = h.el('rect', { x: B(0) + 4, y: 721, width: 0, height: 78, rx: 6, fill: C.blue }, s.p3);
      s.uinLab = h.label('In 62,000', B(31000), 760, { size: 26, weight: 700, color: C.white, parent: s.p3 });
      s.uout = h.el('rect', { x: B(62000) + 2, y: 721, width: 0, height: 78, rx: 4, fill: C.navy }, s.p3);
      s.uoutLab = h.label('Out 3,000', B(63500), 692, { size: 22, weight: 700, color: C.navy, parent: s.p3 });
      s.usedLab = h.label('Used 65,000 of 128,000', B(65000) + 24, 760, { size: 26, weight: 700, color: C.navy, anchor: 'start', parent: s.p3 });
      s.bill = h.label('Billed on tokens used', B0, 868, { size: 26, weight: 700, color: C.navy, anchor: 'start', parent: s.p3 });
      s.card = tile(h, 1400, 868, 520, 72, 'usage  input 62,000  output 3,000', { size: 24, fill: C.navy, stroke: C.navy, color: C.white, parent: s.p3 });
      s.tick = h.badge(1700, 868, 'ok', 28); s.p3.appendChild(s.tick);
      s.note = caption(h, 'Ranges: Microsoft Learn, Foundry Models sold by Azure, updated 16 December 2026. The 128,000 window and every budget number are illustrative.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s05, X = s.X, B = s.B, BS = s.BS;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.src, P(h, T, 'src'), { dy: 10 });
      const ax = P(h, T, 'axis', 'inOut');
      drawIn(h, s.axis, ax); show(h, s.ticks, ax, { from: 1 });
      show(h, s.ctxRow, P(h, T, 'ctxRow'));
      const c1 = P(h, T, 'ctxBar', 'inOut'), c2 = P(h, T, 'ctxMax', 'inOut');
      rectW(s.ctxBar, X(128000), 12 + (X(1050000) - X(128000) - 12) * c2);
      h.set(s.ctxBar, { o: c1 });
      show(h, s.ctxLo, c1); show(h, s.ctxHi, c2);
      const o = P(h, T, 'outBar', 'inOut');
      show(h, s.outRow, P(h, T, 'outBar'));
      rectW(s.outBar, X(4096), (X(128000) - X(4096)) * o); h.set(s.outBar, { o: o > .001 ? 1 : 0 });
      show(h, s.outLab, o);
      show(h, s.warn, P(h, T, 'warn'), { from: .6 });
      show(h, s.warnT, P(h, T, 'warnT'), { dx: -16 });
      // phase 2: the plan
      const p2 = h.seg(6, at(h, 6, 'so we budget') + .5, .6, 'out');
      h.set(s.p2, { o: p2 });
      show(h, s.hypo, P(h, T, 'hypo'), { dy: -10 });
      const w = P(h, T, 'win'); show(h, s.win, w, { from: .97 }); show(h, s.winLab, w); show(h, s.planLab, w);
      const i1 = P(h, T, 'ins', 'inOut'); rectW(s.ins, B(0) + 4, 2000 * BS * i1); h.set(s.ins, { o: i1 > .001 ? 1 : 0 }); show(h, s.insLab, i1);
      const i2 = P(h, T, 'pap', 'inOut'); rectW(s.pap, B(2000) + 4, 60000 * BS * i2 - 4); h.set(s.pap, { o: i2 > .001 ? 1 : 0 });
      show(h, s.papLab, P(h, T, 'pap') * (i2 > .6 ? 1 : 0));
      const ip = P(h, T, 'inp'); show(h, s.brk, ip, { from: 1 }); show(h, s.inpLab, ip);
      const rv = P(h, T, 'resv'), an = P(h, T, 'ans', 'inOut');
      show(h, s.resv, rv * (1 - an), { from: 1 });
      rectW(s.ans, B(62000) + 2, (10000 * BS - 4) * an); h.set(s.ans, { o: an > .001 ? 1 : 0 });
      show(h, s.ansLab, P(h, T, 'ans'));
      show(h, s.ansLine, P(h, T, 'free'), { from: 1 });
      const tt = P(h, T, 'tot'); show(h, s.totBrk, tt, { from: 1 }); show(h, s.totLab, tt);
      const sp = P(h, T, 'spare'); show(h, s.spare, sp, { from: 1 }); show(h, s.spareLab, sp);
      // phase 3: usage against capacity
      const cp = P(h, T, 'cap');
      h.set(s.p3, { o: cp > .001 ? 1 : 0 });
      show(h, s.capFrame, cp, { from: 1 }); show(h, s.capLab, cp);
      const us = P(h, T, 'use');
      show(h, s.useLab, cp, { from: 1 }); s.useLab.setAttribute('fill', us > .5 ? C.navy : C.grey);   // one label, recoloured on 'usage'
      const ui = P(h, T, 'uin', 'inOut'); rectW(s.uin, B(0) + 4, 62000 * BS * ui - 4); h.set(s.uin, { o: ui > .001 ? 1 : 0 });
      show(h, s.uinLab, ui > .8 ? P(h, T, 'uin') : 0, { from: 1 });
      const uo = P(h, T, 'uout', 'inOut'); rectW(s.uout, B(62000) + 2, (3000 * BS - 2) * uo); h.set(s.uout, { o: uo > .001 ? 1 : 0 });
      show(h, s.uoutLab, P(h, T, 'uout'));
      show(h, s.card, P(h, T, 'card'), { dy: 12 });
      show(h, s.usedLab, P(h, T, 'used'), { dx: -12 });
      show(h, s.bill, P(h, T, 'bill'), { dx: -12 });
      show(h, s.tick, P(h, T, 'tick'), { from: .5 });
      show(h, s.note, P(h, T, 'src'));
    }
  };

  /* ================================================================== s06 where a fact sits: the insurer's rule, then the schematic */
  SCENES.s06 = {
    build(h) {
      const s = {}, x0 = 360, x1 = 1460, yb = 800, yt = 380, mid = (x0 + x1) / 2;
      s.fits = h.group(); tile(h, 1270, 262, 330, 64, 'Fits in the window', { size: 24, fill: C.tint1, parent: s.fits }); into(s.fits, h.badge(1110, 262, 'ok', 20));
      s.used = tile(h, 1650, 262, 300, 64, 'Used well?', { size: 24, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.cap = tile(h, 1270, 262, 330, 64, 'Capacity: yes', { size: 24, fill: C.white, stroke: C.green, sw: 3 });
      s.att = tile(h, 1650, 262, 300, 64, 'Attention: unknown', { size: 24, fill: C.white, stroke: C.yellow, sw: 3 });
      // phase 1: the insurer's file strip, the rule in the middle, a question and an answer that leaves it out
      const S0 = 200, SW = 1520, PG = SW / 12;
      s.p1 = h.group();
      s.stripLab = txt(h, 'Insurer\u2019s claim files, 60,000 tokens', S0, 385, { size: 26, weight: 700, color: C.navy, parent: s.p1 });
      s.illus = pill(h, 1580, 385, 230, 50, 'Illustrative', { fill: C.grey, size: 22, parent: s.p1 });
      s.strip = h.el('rect', { x: S0, y: 430, width: 0, height: 70, rx: 12, fill: C.tint1, stroke: C.blue, 'stroke-width': 3 }, s.p1);
      s.seams = h.group(s.p1);
      for (let k = 1; k < 12; k++) h.el('line', { x1: S0 + k * PG, y1: 440, x2: S0 + k * PG, y2: 490, stroke: C.tint2, 'stroke-width': 2 }, s.seams);
      s.gS = h.el('rect', { x: S0 + 4, y: 434, width: 2 * PG - 8, height: 62, rx: 10, fill: C.tint3 }, s.p1);
      s.gE = h.el('rect', { x: S0 + 10 * PG + 4, y: 434, width: 2 * PG - 8, height: 62, rx: 10, fill: C.tint3 }, s.p1);
      s.mid = h.el('rect', { x: S0 + 5 * PG + 4, y: 434, width: 2 * PG - 8, height: 62, rx: 10, fill: C.navy }, s.p1);
      s.rule = h.group(s.p1);
      h.el('line', { x1: 960, y1: 504, x2: 960, y2: 548, stroke: C.navy, 'stroke-width': 4 }, s.rule);
      tile(h, 960, 590, 1060, 76, 'Rule: claims above a set amount need a second approval.', { size: 28, weight: 700, color: C.navy, fill: C.white, stroke: C.navy, sw: 3, parent: s.rule });
      s.ques = tile(h, 520, 730, 760, 76, 'Which approvals does a large claim need?', { size: 26, fill: C.tint1, parent: s.p1 });
      s.ans = tile(h, 1340, 730, 640, 76, 'Answer: one approval, by the claims handler.', { size: 26, fill: C.white, stroke: C.tint2, parent: s.p1 });
      s.miss = h.group(s.p1); into(s.miss, h.badge(1060, 830, 'warn', 22)); txt(h, 'The rule is left out.', 1095, 830, { size: 26, weight: 700, parent: s.miss });
      // phase 2: the schematic U-curve
      s.p2 = h.group();
      s.src = tile(h, 480, 262, 420, 64, 'Transactions of the ACL, 2024', { size: 24, fill: C.tint1, parent: s.p2 });
      s.axes = h.line(`M${x0},${yt - 20} L${x0},${yb} L${x1 + 40},${yb}`, { w: 5, color: C.grey, parent: s.p2 });
      s.axLab = h.group(s.p2);
      h.label('Accuracy', x0, yt - 44, { size: 24, weight: 700, color: C.navy, parent: s.axLab });
      [['Start', x0 + 40], ['Middle', mid], ['End', x1]].forEach(([t, x]) => h.label(t, x, yb + 36, { size: 24, weight: 600, color: C.ink, parent: s.axLab }));
      h.label('Position of the relevant passage in the input', mid, yb + 76, { size: 24, weight: 500, color: C.grey, parent: s.axLab });
      s.marker = h.circle(x0 + 40, yb, 14, { fill: C.blue, parent: s.p2 });
      s.curve = h.line(`M${x0 + 40},430 C${x0 + 260},680 ${mid - 200},700 ${mid},700 C${mid + 200},700 ${x1 - 220},680 ${x1},460`, { w: 8, color: C.blue, parent: s.p2 });
      s.pS = h.circle(x0 + 40, 430, 16, { fill: C.navy, parent: s.p2 }); s.pSl = txt(h, 'Highest', x0 + 70, 410, { size: 24, weight: 700, color: C.navy, parent: s.p2 });
      s.pE = h.circle(x1, 460, 16, { fill: C.navy, parent: s.p2 }); s.pEl = h.label('High', x1, 418, { size: 24, weight: 700, color: C.navy, parent: s.p2 });
      s.dip = h.badge(mid, 700, 'warn', 22); s.p2.appendChild(s.dip);
      s.dipL = h.label('Lower', mid, 652, { size: 24, weight: 700, color: C.ink, parent: s.p2 });
      s.clause = h.group(s.p2); page(h, mid - 150, 752, 0.6, { parent: s.clause, stroke: C.navy }); txt(h, 'Insurer\u2019s rule', mid - 118, 752, { size: 22, weight: 700, color: C.navy, parent: s.clause });
      s.tile = tile(h, 1460, 262, 700, 64, 'Test with the key facts in the middle.', { size: 26, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.note = caption(h, 'Schematic of the reported pattern, not data. Liu et al., Transactions of the ACL, vol. 12, 2024. The rule and the answer are illustrative.', { x: 1820, y: 1000 });
      s.note.setAttribute('text-anchor', 'end');
      s.X = { x0, x1, mid, S0, SW };
      return s;
    },
    update(h, s) {
      const T = SYNC.s06, { x0, x1, mid, S0, SW } = s.X;
      const out = 1 - P(h, T, 'chipsOut', 'inOut');
      // old chip fully out (first half of the anchor) before the new one comes in (second half)
      const cp = P(h, T, 'cap'), ap_ = P(h, T, 'att');
      show(h, s.fits, P(h, T, 'fits') * (1 - clamp01(cp * 2)), { from: .9 });
      show(h, s.used, P(h, T, 'used') * (1 - clamp01(ap_ * 2)));
      show(h, s.cap, clamp01(cp * 2 - 1) * out); show(h, s.att, clamp01(ap_ * 2 - 1) * out);
      // phase 1
      const k1 = gone(h, T, 'p2');
      h.set(s.p1, { o: k1 });
      const st = P(h, T, 'strip', 'inOut');
      rectW(s.strip, S0, SW * st); h.set(s.strip, { o: st > .001 ? 1 : 0 });
      show(h, s.stripLab, P(h, T, 'strip')); show(h, s.seams, st > .98 ? 1 : 0, { from: 1 });
      show(h, s.illus, P(h, T, 'illus'), { dy: -8 });
      show(h, s.mid, P(h, T, 'mid'), { from: 1 });
      show(h, s.rule, P(h, T, 'rule'), { dy: -16 });
      show(h, s.ques, P(h, T, 'ques'), { dy: 10 });
      show(h, s.gS, P(h, T, 'gS'), { from: 1 }); show(h, s.gE, P(h, T, 'gE'), { from: 1 });
      show(h, s.ans, P(h, T, 'ans'), { dy: 10 });
      show(h, s.miss, P(h, T, 'miss'), { dx: -12 });
      // phase 2
      const p2 = h.seg(7, at(h, 7, 'researchers') + .5, .6, 'out');
      h.set(s.p2, { o: p2 });
      show(h, s.src, P(h, T, 'p2'), { dy: 10 });
      drawIn(h, s.axes, P(h, T, 'axes', 'inOut'));
      show(h, s.axLab, P(h, T, 'axLab'));
      const m = P(h, T, 'slide', 'inOut'), back = P(h, T, 'toMid', 'inOut');
      const mx = m < 1 ? (x0 + 40) + (x1 - x0 - 40) * m : x1 + (mid - x1) * back;
      h.set(s.marker, { x: mx - (x0 + 40), o: P(h, T, 'marker') });
      show(h, s.pS, P(h, T, 'start'), { from: .5 }); show(h, s.pSl, P(h, T, 'start'));
      show(h, s.pE, P(h, T, 'end'), { from: .5 }); show(h, s.pEl, P(h, T, 'end'));
      drawIn(h, s.curve, P(h, T, 'curve', 'inOut'));
      show(h, s.dip, P(h, T, 'dip'), { from: .5 }); show(h, s.dipL, P(h, T, 'dip'));
      show(h, s.clause, P(h, T, 'clause'), { dy: 10 });
      show(h, s.tile, P(h, T, 'tile'), { dy: 10 });
      show(h, s.note, P(h, T, 'p2'));
    }
  };

  /* ================================================================== s07 length matters too */
  SCENES.s07 = {
    build(h) {
      const s = {};
      s.pos = pill(h, 230, 260, 210, 56, 'Position', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.len = pill(h, 460, 260, 200, 56, 'Length', { size: 24 });
      // phase 1: Chroma
      s.p1 = h.group();
      s.chroma = tile(h, 420, 420, 560, 90, 'Chroma, July 2025', { size: 34, weight: 700, color: C.navy, fill: C.tint1, parent: s.p1 });
      s.n18 = pill(h, 420, 540, 300, 58, 'Eighteen models', { fill: C.blue, size: 26, parent: s.p1 });
      s.same = pill(h, 420, 640, 240, 58, 'Same task', { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p1 });
      s.chart = h.line('M900,380 L900,800 L1760,800', { w: 4, color: C.grey, parent: s.p1 });
      s.relL = h.label('Reliability', 900, 350, { size: 24, weight: 700, color: C.navy, parent: s.p1 });
      s.line = h.line('M930,420 C1150,440 1350,560 1720,740', { w: 8, color: C.blue, parent: s.p1 });
      s.axisL = h.label('Input length', 1330, 840, { size: 24, weight: 600, color: C.ink, parent: s.p1 });
      // phase 2: the preprint
      s.p2 = h.group();
      s.pre = tile(h, 420, 400, 560, 90, 'Preprint, May 2026', { size: 34, weight: 700, color: C.navy, fill: C.tint1, parent: s.p2 });
      s.peer = h.group(s.p2); into(s.peer, h.badge(190, 510, 'warn', 22)); txt(h, 'Not peer reviewed', 225, 510, { size: 26, parent: s.peer });
      s.nine = tile(h, 420, 610, 560, 70, 'Nine models, school maths and science', { size: 24, fill: C.white, stroke: C.tint2, parent: s.p2 });
      const B0 = 1080, BS = 600 / 100;
      s.k64 = h.label('End to middle, at 64,000 tokens', 1380, 330, { size: 24, weight: 600, color: C.grey, parent: s.p2 });
      s.rowO = txt(h, 'Older model', B0, 410, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.barO = h.el('rect', { x: B0, y: 440, width: 0, height: 52, rx: 12, fill: C.navy }, s.p2);
      s.labO = txt(h, '88 points lost', B0 + 88 * BS + 16, 466, { size: 26, weight: 700, parent: s.p2 });
      s.rowN = txt(h, 'Newer relative', B0, 560, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.barN = h.el('rect', { x: B0, y: 590, width: 0, height: 52, rx: 12, fill: C.blue }, s.p2);
      s.labN = txt(h, '32 points lost', B0 + 32 * BS + 16, 616, { size: 26, weight: 700, parent: s.p2 });
      s.three = h.group(s.p2); into(s.three, h.badge(B0 + 18, 730, 'ok', 20)); txt(h, '3 of 4 newer models: within 6 points', B0 + 50, 730, { size: 26, parent: s.three });
      s.fillB = h.badge(B0 + 18, 810, 'warn', 20); s.p2.appendChild(s.fillB);
      s.fillT = txt(h, 'Other filler: losses return for all 4', B0 + 50, 810, { size: 26, parent: s.p2 });
      // phase 3: the lesson, on the insurer's files
      s.p3 = h.group();
      s.tileL = tile(h, 860, 560, 1300, 90, 'The effect depends on the model and the surrounding text.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p3 });
      s.file = h.group(s.p3); page(h, 1650, 560, 1.3, { parent: s.file }); pill(h, 1715, 495, 56, 56, '?', { fill: C.blue, size: 30, parent: s.file });
      h.label('Insurer\u2019s files', 1650, 665, { size: 24, weight: 700, color: C.navy, parent: s.file });
      s.note = caption(h, 'Chroma research report, 14 July 2025. arXiv 2605.23170, 22 May 2026, preprint, not peer reviewed.');
      s.B = { B0, BS };
      return s;
    },
    update(h, s) {
      const T = SYNC.s07, { BS } = s.B;
      const k12 = gone(h, T, 'p3');
      show(h, s.pos, P(h, T, 'pos') * k12); show(h, s.len, P(h, T, 'len') * k12);
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.chroma, P(h, T, 'chroma'), { dy: 10 }); show(h, s.n18, P(h, T, 'n18'), { dy: 10 });
      show(h, s.chart, P(h, T, 'chroma'), { from: 1 }); show(h, s.relL, P(h, T, 'chroma'));
      drawIn(h, s.line, P(h, T, 'line', 'inOut'));
      show(h, s.axisL, P(h, T, 'axisL')); show(h, s.same, P(h, T, 'same'), { dy: 10 });
      const p2in = h.seg(4, at(h, 4, 'may') + .5, .6, 'out');
      h.set(s.p2, { o: p2in * k12 });
      show(h, s.pre, P(h, T, 'pre'), { dy: 10 }); show(h, s.peer, P(h, T, 'peer'));
      show(h, s.nine, P(h, T, 'nine'), { dy: 10 });
      const r = P(h, T, 'rows'); show(h, s.rowO, r); show(h, s.rowN, r);
      const o = P(h, T, 'older', 'inOut'); rectW(s.barO, s.B.B0, 88 * BS * o); h.set(s.barO, { o: o > .001 ? 1 : 0 }); show(h, s.labO, P(h, T, 'older') * (o > .95 ? 1 : 0), { from: 1 });
      show(h, s.k64, P(h, T, 'k64'));
      const n = P(h, T, 'newer', 'inOut'); rectW(s.barN, s.B.B0, 32 * BS * n); h.set(s.barN, { o: n > .001 ? 1 : 0 }); show(h, s.labN, P(h, T, 'newer') * (n > .95 ? 1 : 0), { from: 1 });
      show(h, s.three, P(h, T, 'three'), { dx: -16 });
      show(h, s.fillB, P(h, T, 'fillB'), { from: .5 }); show(h, s.fillT, P(h, T, 'fillT'), { dx: -16 });
      const p3in = h.seg(11, at(h, 11, 'so the effect') + .5, .6, 'out');
      h.set(s.p3, { o: p3in });
      show(h, s.tileL, P(h, T, 'tileL'), { dy: 12 });
      show(h, s.file, P(h, T, 'file'), { from: .7 });
      show(h, s.note, P(h, T, 'chroma'));
    }
  };

  /* ================================================================== s08 when documents in a prompt work */
  SCENES.s08 = {
    build(h) {
      const s = {}, Y = [330, 450, 570, 690];
      s.nums = Y.map((y, i) => numChip(h, 170, y, i + 1, { r: 30, size: 26 }));
      s.conds = ['The text fits with room to spare.', 'The text is readable.', 'The files agree with one another.', 'The question can be answered from what we supply.']
        .map((t, i) => txt(h, t, 225, Y[i], { size: 30 }));
      s.ticks = Y.map(y => h.badge(1090, y, 'ok', 22));
      s.stack = h.group(); [0, 1, 2, 3].forEach(k => page(h, 1270 + k * 16, 520 - k * 14, 1.1, { parent: s.stack }));
      s.arrow = h.arrow(1360, 500, 1440, 500, { color: C.tint3, w: 10 });
      s.frame = h.card(1640, 500, 300, 380, { fill: C.white, stroke: C.blue, sw: 4 });
      s.fLab = h.label('Prompt', 1640, 285, { size: 24, weight: 700, color: C.navy });
      s.fill = h.el('rect', { x: 1505, y: 680, width: 270, height: 0, rx: 10, fill: C.tint2 });
      s.recall = tile(h, 1640, 755, 300, 56, '72,000 of 128,000', { size: 24, fill: C.tint1, shadow: false });
      s.gLab = h.label('Grounding data', 1300, 620, { size: 24, weight: 700, color: C.navy });
      s.src = h.label('Microsoft Learn, prompt engineering, updated June 2026', 1820, 1000, { size: 22, weight: 500, color: C.grey, anchor: 'end' });
      s.gap = h.group();
      s.gLine = h.line('M560,770 L1260,770', { w: 5, color: C.tint3, parent: s.gap });
      s.dotM = h.circle(560, 770, 18, { fill: C.blue, parent: s.gap }); s.dotML = h.label('Supplied material', 560, 722, { size: 24, weight: 600, color: C.ink, parent: s.gap });
      s.dotA = h.circle(1260, 770, 18, { fill: C.navy, parent: s.gap }); h.label('Answer', 1260, 722, { size: 24, weight: 600, color: C.ink, parent: s.gap });
      s.less = h.label('Less room for error', 910, 830, { size: 26, weight: 700, color: C.green });
      s.take = tile(h, 860, 830, 1300, 84, 'Give the model the pages that bear on one question at a time.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.pile = h.group(); [0, 1, 2, 3, 4].forEach(k => page(h, 1250 + (k % 3) * 22, 720 - k * 10, 0.7, { parent: s.pile, stroke: C.grey })); txt(h, 'Everything', 1330, 730, { size: 24, color: C.grey, parent: s.pile });
      s.stop = h.badge(1500, 720, 'stop', 22);
      return s;
    },
    update(h, s) {
      const T = SYNC.s08;
      show(h, s.stack, P(h, T, 'stack'), { dy: 12 });
      show(h, s.arrow, P(h, T, 'arrow'), { from: 1, dx: -20 });
      const fr = P(h, T, 'frame'); show(h, s.frame, fr, { from: .96 }); show(h, s.fLab, fr);
      s.nums.forEach((el, i) => show(h, el, h.seg(1, at(h, 1, 'conditions') + i * .2, .5, 'out'), { from: .6 }));
      ['c1', 'c2', 'c3', 'c4'].forEach((k, i) => show(h, s.conds[i], P(h, T, k), { dx: -16 }));
      ['k1', 'k2', 'k3', 'k4'].forEach((k, i) => show(h, s.ticks[i], P(h, T, k), { from: .5 }));
      const f = P(h, T, 'fill', 'inOut'), hh = 250 * f; s.fill.setAttribute('y', 680 - hh); s.fill.setAttribute('height', Math.max(0, hh)); h.set(s.fill, { o: f > .001 ? 1 : 0 });
      show(h, s.recall, P(h, T, 'recall') * (1 - P(h, T, 'recallOut')), { dy: 10 });
      show(h, s.gLab, P(h, T, 'gLab'));
      const tail = 1 - P(h, T, 'tail', 'inOut');
      show(h, s.src, P(h, T, 'src') * tail);
      const cl = P(h, T, 'closer', 'inOut');
      h.set(s.gap, { o: P(h, T, 'dots') * tail });
      h.set(s.dotM, { x: 520 * cl }); h.set(s.dotML, { x: 520 * cl });
      s.gLine.setAttribute('d', `M${560 + 520 * cl},770 L1260,770`);
      show(h, s.less, P(h, T, 'less') * tail);
      show(h, s.take, h.seg(14, at(h, 14, 'focused') + .45, .7, 'out'), { dy: 12 });
      const thin = P(h, T, 'thin', 'inOut');
      [...s.stack.children].forEach((pg, k) => { if (k >= 2) h.set(pg, { o: 1 - thin }); });
      show(h, s.pile, P(h, T, 'pile') * .9); show(h, s.stop, P(h, T, 'pile'), { from: .5 });
    }
  };

  /* ================================================================== s09 four ways a long file fails */
  SCENES.s09 = {
    build(h) {
      const s = {}, CX = [530, 1390], CY = [430, 770], W = 800, HH = 290;
      const cell = (i) => ({ x: CX[i % 2], y: CY[i >> 1] });
      s.p1 = h.group();
      s.frames = [0, 1, 2, 3].map(i => h.card(cell(i).x, cell(i).y, W, HH, { fill: C.white, stroke: C.tint2, parent: s.p1 }));
      const heads = ['Too long', 'Conflicting versions', 'Poor scans', 'Confidential and costly'];
      s.heads = heads.map((t, i) => pill(h, cell(i).x - W / 2 + 40 + (t.length * 15 + 60) / 2, cell(i).y - HH / 2 + 50, t.length * 15 + 60, 56, t, { size: 24, parent: s.p1 }));
      // cell 1: overflow, then selection
      const a = cell(0);
      s.over = h.group(s.p1);
      h.el('rect', { x: a.x - 340, y: a.y - 10, width: 380, height: 60, rx: 10, fill: 'none', stroke: C.blue, 'stroke-width': 4 }, s.over);
      h.el('rect', { x: a.x - 336, y: a.y - 6, width: 440, height: 52, rx: 8, fill: C.tint3 }, s.over);
      into(s.over, h.badge(a.x + 140, a.y + 20, 'stop', 20));
      s.sel = h.group(s.p1);
      [0, 1, 2].forEach(k => page(h, a.x + 230 + k * 50, a.y - 30, 0.55, { parent: s.sel, stroke: k === 1 ? C.navy : C.tint3 }));
      s.selBody = txt(h, 'Select the relevant passages first.', a.x - 360, a.y + 95, { size: 24, parent: s.p1 });
      s.mover = page(h, a.x + 280, a.y - 30, 0.55, { parent: s.p1, stroke: C.navy });
      // cell 2: two versions, one quote
      const b = cell(1);
      s.v = h.group(s.p1);
      page(h, b.x - 250, b.y + 10, 0.9, { parent: s.v }); h.label('Older', b.x - 250, b.y + 75, { size: 22, weight: 600, color: C.ink, parent: s.v });
      page(h, b.x - 90, b.y + 10, 0.9, { parent: s.v }); h.label('Newer', b.x - 90, b.y + 75, { size: 22, weight: 600, color: C.ink, parent: s.v });
      s.quote = h.group(s.p1);
      h.line(`M${b.x - 215},${b.y + 10} L${b.x + 140},${b.y + 10}`, { w: 4, color: C.tint3, parent: s.quote });
      h.line(`M${b.x - 55},${b.y + 10} L${b.x + 140},${b.y + 10}`, { w: 4, color: C.tint3, parent: s.quote });
      tile(h, b.x + 210, b.y + 10, 130, 70, '\u201C \u201D', { size: 40, weight: 700, color: C.navy, fill: C.tint1, parent: s.quote });
      s.chk = h.group(s.p1); into(s.chk, h.badge(b.x + 300, b.y - HH / 2 + 50, 'warn', 22)); h.label('Check', b.x + 250, b.y - HH / 2 + 50, { size: 24, weight: 700, color: C.ink, anchor: 'end', parent: s.chk });
      // cell 3: noise
      const c = cell(2);
      s.noisy = page(h, c.x + 240, c.y + 20, 1.1, { parent: s.p1, noisy: true });
      s.noise = txt(h, 'Formatting reaches the model as noise.', c.x - 360, c.y + 95, { size: 24, parent: s.p1 });
      // cell 4: padlock
      const d = cell(3);
      s.lock = padlock(h, d.x + 260, d.y + 10, 1.3, s.p1);
      s.lockT = txt(h, 'Who sees what we send?', d.x - 360, d.y + 95, { size: 24, parent: s.p1 });
      // phase 2: privacy statements
      s.p2 = h.group();
      s.ph = txt(h, 'Microsoft data privacy page, models sold by Azure', 200, 320, { size: 34, weight: 700, color: C.navy, parent: s.p2 });
      s.pd = txt(h, 'Updated 15 December 2026. Prompts and completions are:', 200, 380, { size: 26, weight: 500, color: C.grey, parent: s.p2 });
      s.rows = ['Not available to other customers.', 'Not available to model providers.', 'Not used to train foundation models', 'without permission.']
        .map((t, i) => { const g = h.group(s.p2); const y = 500 + Math.min(i, 2) * 130 + (i === 3 ? 0 : 0);
          if (i < 3) into(g, h.badge(230, y, 'ok', 26));
          txt(h, t, i === 3 ? 1010 : 280, y, { size: 34, parent: g }); return g; });
      // phase 3: cost and waiting time
      s.p3 = h.group();
      s.cstack = h.group(s.p3); [0, 1, 2, 3, 4, 5].forEach(k => page(h, 300 + k * 18, 470 - k * 16, 1.2, { parent: s.cstack }));
      s.cLab = txt(h, 'Cost', 660, 390, { size: 30, weight: 700, color: C.navy, parent: s.p3 });
      s.cBar = h.el('rect', { x: 960, y: 366, width: 0, height: 48, rx: 12, fill: C.navy }, s.p3);
      s.wLab = txt(h, 'Waiting time', 660, 490, { size: 30, weight: 700, color: C.navy, parent: s.p3 });
      s.wBar = h.el('rect', { x: 960, y: 466, width: 0, height: 48, rx: 12, fill: C.blue }, s.p3);
      const callRow = (y, bw, col) => [0, 1, 2].map(i => { const g = h.group(s.p3); tile(h, 700 + i * 400, y, 340, 88, `Call ${i + 1}`, { size: 26, weight: 700, color: C.navy, fill: C.tint1, dy: -16, parent: g });
        h.el('rect', { x: 700 + i * 400 - 140, y: y + 14, width: bw, height: 16, rx: 8, fill: col }, g); return g; });
      s.rowS = txt(h, 'Stuffed prompt', 120, 650, { size: 26, weight: 700, color: C.navy, parent: s.p3 });
      s.calls = callRow(650, 280, C.navy);
      s.rowF = txt(h, 'Focused prompt', 120, 800, { size: 26, weight: 700, color: C.navy, parent: s.p3 });
      s.focus = callRow(800, 70, C.blue);
      s.note = caption(h, 'Microsoft Learn, Data, privacy and security for Foundry Models sold by Azure, updated 15 December 2026. Cost and call rows are illustrative.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      s.frames.forEach((f, i) => show(h, f, h.seg(0, at(h, 0, 'each of those') + i * .3, .6, 'out'), { from: .96 }));
      ['c1', 'c2', 'c3', 'c4'].forEach((k, i) => show(h, s.heads[i], P(h, T, k), { dy: 8 }));
      const ov = P(h, T, 'over'), sl = P(h, T, 'sel'), mv = P(h, T, 'into', 'inOut');
      show(h, s.over, ov * (1 - .65 * mv), { from: 1 });
      show(h, s.sel, sl); show(h, s.selBody, sl, { dx: -12 });
      h.set(s.mover, { x: (-430) * mv, y: 50 * mv, o: sl > .99 && mv > 0 ? 1 : 0 });
      show(h, s.v, P(h, T, 'c2'), { dy: 10 }); show(h, s.quote, P(h, T, 'quote'), { from: 1 }); show(h, s.chk, P(h, T, 'chk'), { from: .6 });
      show(h, s.noisy, P(h, T, 'c3'), { from: .8 }); show(h, s.noise, P(h, T, 'noise'), { dx: -12 });
      show(h, s.lock, P(h, T, 'c4'), { from: .7 }); show(h, s.lockT, P(h, T, 'c4'), { dx: -12 });
      const p2in = h.seg(9, at(h, 9, 'privacy page') + .5, .6, 'out'), p3 = gone(h, T, 'p3');
      h.set(s.p2, { o: p2in * p3 });
      show(h, s.ph, p2in); show(h, s.pd, P(h, T, 'date'));
      show(h, s.rows[0], P(h, T, 'r1'), { dx: -16 }); show(h, s.rows[1], P(h, T, 'r2'), { dx: -16 });
      show(h, s.rows[2], P(h, T, 'r3'), { dx: -16 }); show(h, s.rows[3], P(h, T, 'r3b'), { dx: -16 });
      const p3in = h.seg(14, at(h, 14, 'cost') + .5, .6, 'out');
      h.set(s.p3, { o: p3in });
      const g = P(h, T, 'grow', 'inOut');
      [...s.cstack.children].forEach((pg, k) => h.set(pg, { o: k < 2 ? 1 : clamp01(g * 4 - (k - 2)) }));
      s.cBar.setAttribute('width', Math.max(0, 120 + 620 * g)); s.wBar.setAttribute('width', Math.max(0, 100 + 540 * g));
      show(h, s.rowS, P(h, T, 'calls'), { dx: -12 }); show(h, s.rowF, P(h, T, 'foc'), { dx: -12 });
      s.calls.forEach((c, i) => show(h, c, stag(h, T, 'calls', i, .3), { dy: 12 }));
      s.focus.forEach((c, i) => show(h, c, stag(h, T, 'foc', i, .3), { dy: 12 }));
      show(h, s.note, P(h, T, 'p2'));
    }
  };
})();
