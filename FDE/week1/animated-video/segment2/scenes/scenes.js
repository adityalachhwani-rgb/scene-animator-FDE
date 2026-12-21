/* FDE Week 1, Video 2: Reasoning, Repeatability and Cost.
 *
 * Synchronization: every animated element is anchored to the subtitle line that speaks about it AND to the word in
 * that line that names it. SYNC is the single anchor table: name -> [line index (0-based, within the scene),
 * anchor words, enter seconds, nudge?]. at() turns the word's position in the line into a time inside that line's
 * real voiced duration. The table is published as window.__SYNC__ and measured by scripts/sync_matrix.py.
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
  // Same anchor, shifted by `d` seconds (children of one anchor stagger by at most 0.5 s in total).
  function PS(h, T, name, d, e) {
    const a = T[name];
    return h.seg(a[0], at(h, a[0], a[1], a[3]) + d, a[2] === undefined ? 0.6 : a[2], e || 'out');
  }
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
      size: o.size || 28, weight: 700, shadow: o.shadow, parent: o.parent, sw: o.sw
    });
  }
  function txt(h, s, x, y, o = {}) {
    return h.label(s, x, y, { size: o.size || 30, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor || 'start', parent: o.parent });
  }
  function lines(h, arr, x, y, o = {}) {       // centred multi-line sentence
    const g = h.group(o.parent), size = o.size || 26, lh = o.lh || size * 1.35;
    arr.forEach((s, i) => h.label(s, x, y + i * lh, { size, weight: o.weight || 500, color: o.color || C.ink, parent: g, anchor: o.anchor }));
    return g;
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
  function chip(h, cx, cy, w, s, o = {}) {      // a token chip; dashed when hidden
    const g = h.group(o.parent);
    h.el('rect', { x: cx - w / 2, y: cy - 22, width: w, height: 44, rx: 12, fill: o.fill || C.tint2, stroke: o.stroke || 'none', 'stroke-width': 3, 'stroke-dasharray': o.dash ? '8 6' : null }, g);
    if (s) h.label(s, cx, cy + 1, { size: o.size || 24, weight: 600, color: o.color || C.navy, parent: g });
    return g;
  }
  function headR(h, x, y, col, parent) {
    return h.el('path', { d: `M${x},${y} L${x - 24},${y - 14} L${x - 24},${y + 14} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  function headD(h, x, y, col, parent) {
    return h.el('path', { d: `M${x},${y} L${x - 14},${y - 24} L${x + 14},${y - 24} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }
  function rectW(el, x0, w) { el.setAttribute('x', x0); el.setAttribute('width', Math.max(0, w)); }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function into(parent, el) { parent.appendChild(el); return el; }
  function ring(h, cx, cy, w, hh, o = {}) {
    return h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: Math.max(0, w), height: Math.max(0, hh), rx: o.r === undefined ? hh / 2 : o.r, fill: 'none', stroke: o.color || C.blue, 'stroke-width': o.w || 5 }, o.parent);
  }

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      qs: [0, 'questions', .7], ring: [0, 'reasoning', .6], bot: [1, 'model', .6], hidden: [1, 'never shows', .6, -0.36],
      e1: [2, 'fits', .6], e2: [3, 'costs', .6], e3: [3, 'test', .6, -0.3]
    },
    s02: {
      intro: [0, 'terms', .6], nums: [0, 'terms', .5], i1: [0, 'come first', .6], i2: [1, 'different answers', .6],
      i3: [2, 'price', .6], i4: [3, 'prompt', .6]
    },
    s03: {
      bot1: [0, 'reasoning model', .6], head1: [0, 'reasoning model', .5], loop: [0, 'extra tokens', .9],
      head2: [1, 'reasoning tokens', .5], chips: [1, 'reasoning tokens', .6], reply: [2, 'visible reply', .6],
      hidden: [2, 'never shows', .6], billed: [3, 'billed', .6, -0.41], win: [4, 'context window', .6, -0.32], scope: [5, 'azure openai', .6, -0.46],
      usage: [6, 'reports', .6], head3: [7, 'reasoning effort', .5], scale: [7, 'how much', .8], vals: [8, 'none', .6],
      only: [9, 'only some', .6], more: [10, 'more reasoning', .7],
      reserve: [11, 'reserving', .6, 0.29], k25: [12, 'twenty-five', .6], tune: [13, 'tuning', .6]
    },
    s04: {
      frames: [0, 'trade', .6], lhead: [1, 'answers directly', .5], lbar: [1, 'quickly', .7, -0.27], lcost: [2, 'cost', .6],
      rhead: [3, 'reasoning model', .5], rbar: [3, 'time', .8], rchips: [3, 'before', .6], range: [4, 'one request', .8],
      lo: [5, 'few hundred', .5], hi: [5, 'tens of thousands', .5], dep: [6, 'how hard', .6],
      bill: [7, 'bill', .5], wait: [7, 'wait', .5], q: [8, 'improves', .6], meas: [8, 'measure', .6, -0.36], warn: [9, 'gain', .5, -0.33],
      p2: [10, 'some', .35], now: [10, 'with or without', .5], anth: [11, 'anthropic', .6], hyb: [11, 'hybrid', .6],
      ms: [12, 'azure openai', .6], knob: [12, 'none', .6, -0.26], vendor: [13, 'label', .6], name: [13, 'name', .6, -0.31]
    },
    s05: {
      chips: [0, 'one token', .6], up: [1, 'and', .6], fork: [1, 'small differences', .5], down: [2, 'different path', .8],
      dial: [3, 'temperature', .6], zero: [4, 'zero', .8, -0.35], reduce: [4, 'reduces', .8],
      p2: [5, 'in september', .4], src: [5, 'horace', .6, 0.28], prompt: [6, 'one prompt', .6], model: [6, 'open model', .6, 0.28],
      runs: [6, 'thousand', .6], n80: [7, 'eighty', 1.0], server: [8, 'server', .6, -0.5], batch: [8, 'batches', .6, -0.59],
      p3: [9, 'that', .4], open: [9, 'open model', .6], dep: [10, "insurer's", .6, -0.26], seed: [11, 'microsoft', .6],
      nog: [11, 'guaranteed', .6], best: [12, 'best effort', .6, -0.38], diff: [13, 'differ', .6], read: [14, 'read the page', .6]
    },
    s06: {
      one: [0, 'single run', .6, 0.32], illus: [1, 'illustration', .5], q: [1, 'same question', .6], letter: [2, 'claim letter', .6],
      slots: [2, 'five times', .6, -0.49], qring: [3, 'what date', .6], a: [4, 'four answers', .6], b: [4, 'different one', .6],
      four: [5, 'four out of five', .6], pct: [5, 'eighty percent', .6], grey: [6, 'that figure', .6], cmp: [6, 'compare', .6, -0.56],
      p2: [7, 'agreement', .4], cons: [7, 'consistency', .6, -0.26], wrong: [8, 'wrong date', .6, -0.29], check: [9, 'check', .6],
      rec: [10, 'model', .6, -0.49], ver: [10, 'version', .5], set: [10, 'settings', .5], date: [11, 'date', .5],
      exp: [11, 'new experiment', .6, -0.29], stop: [12, 'never promise', .6], often: [13, 'how often', .6], person: [14, 'person checks', .6, -0.33]
    },
    s07: {
      frame: [0, 'paid calls', .6], f1: [1, 'input tokens', .6], f2: [2, 'output tokens', .6], list: [3, 'price list', .6],
      hdr: [4, 'per million', .6], rows: [4, 'differ', .6], cal: [5, 'day we quote', .6, -0.26],
      p2: [6, 'to show', .4], rates: [6, 'illustration', .6], r2: [7, 'two units', .6], r8: [7, 'eight', .6],
      req: [8, 'insurer request', .6], in62: [9, 'sixty-two', .6], a3: [9, 'three thousand', .6],
      s1: [10, 'sixty-two', .6], e1: [11, 'zero point', .6], s2: [12, 'three thousand', .6], e2: [13, 'zero point', .6],
      tot: [14, 'zero point', .6], x4: [15, 'four times', .6, -0.26], ol: [16, 'reasoning tokens', .6]
    },
    s08: {
      before: [0, 'zero point', .9], reas: [1, 'seven thousand', .8], vis: [2, 'three thousand', .6], billed: [3, 'billed', .6],
      o10: [4, 'ten thousand', .6, -0.3], sum: [5, 'ten thousand', .6], e08: [6, 'zero point', .6], plus: [7, 'input cost', .6],
      after: [8, 'zero point', 1.0], pct: [9, 'thirty-eight', .6], same: [9, 'same length', .6, -0.44],
      p2: [10, 'testing', .4], runs: [10, 'multiplies', .8], mult: [11, 'twenty-five runs', .6], e51: [12, 'five point', .6],
      win: [13, 'window', .6], inp: [14, 'sixty-two', .8], res: [14, 'twenty-five', .8, 0.33], tot: [15, 'eighty-seven', .6, 0.29],
      fit: [16, 'fits', .5], spare: [17, 'forty-one', .6]
    },
    s09: {
      big: [0, 'bigger', .6], prompt: [1, 'prompt', .6], q: [1, 'already', .5], src: [2, 'microsoft', .6],
      s1: [3, 'lowest level', .6], single: [4, 'direct model call', .6], rex: [4, 'well-crafted', .6, -0.27],
      s2: [5, 'agent with tools', .9, -0.38], s3: [5, 'several agents', .6],
      p2: [6, 'a prompt', .35], lh: [6, 'may be enough', .5], l1: [6, 'text goes in', .6], l2: [7, 'one step', .6],
      l3: [7, 'person reviews', .6], l4: [7, 'volume', .6], rh: [8, 'need more', .5], r1: [8, 'live data', .6, -0.32],
      r2: [9, 'actions', .6], r3: [10, 'beyond', .6], weigh: [11, 'weigh', .6, -0.28],
      p3: [12, 'for the insurer', .4], bal: [12, 'insurer', .6], c1: [12, 'claim letter', .6], c2: [13, 'tracking', .6],
      slow: [14, 'which part', .6, -0.33], first: [14, 'finding out', .6]
    }
  };
  window.__SYNC__ = SYNC;

  /* ================================================================== s01 cover */
  SCENES.s01 = {
    build(h) {
      const s = {}, Y = [380, 520, 660];
      s.qs = ['Same answer every time?', 'Does more reasoning help?', 'What will it cost?']
        .map((t, i) => pill(h, 430, Y[i], 560, 90, t, { fill: i === 1 ? C.navy : C.tint2, color: i === 1 ? C.white : C.navy, size: 30, shadow: false }));
      s.ring = ring(h, 430, Y[1], 590, 118, { color: C.blue, w: 5 });
      s.link = h.dotted('M720,520 C860,520 980,470 1130,470', { w: 6 });
      s.bot = h.group(); h.bot(1300, 480, 1.25, { parent: s.bot });
      h.label('Language model', 1300, 630, { size: 26, weight: 700, color: C.navy, parent: s.bot });
      s.hidden = h.group();
      [0, 1, 2, 3].forEach(k => chip(h, 1190 + k * 74, 300, 60, '', { fill: C.white, stroke: C.blue, dash: true, parent: s.hidden }));
      h.label('Hidden tokens', 1300, 248, { size: 24, weight: 600, color: C.grey, parent: s.hidden });
      const E = [['How much fits', 820], ['What it costs', 1240], ['How often we test', 1640]];
      s.eff = E.map(([t, x]) => {
        const g = h.group();
        h.line(`M1300,660 L${x},770`, { w: 4, color: C.tint3, parent: g });
        tile(h, x, 810, 340, 76, t, { size: 26, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, parent: g });
        return g;
      });
      // keep the connector lines behind the bot
      s.eff.forEach(g => g.parentNode.insertBefore(g, g.parentNode.firstChild));
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      s.qs.forEach((q, i) => show(h, q, PS(h, T, 'qs', i * .2), { dx: -20 }));
      show(h, s.ring, P(h, T, 'ring'), { from: 1 });
      show(h, s.link, P(h, T, 'bot'), { from: 1 });
      show(h, s.bot, P(h, T, 'bot'), { dy: 16, from: .85 });
      show(h, s.hidden, P(h, T, 'hidden'), { dy: 10 });
      ['e1', 'e2', 'e3'].forEach((k, i) => show(h, s.eff[i], P(h, T, k), { dy: 14 }));
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [350, 500, 650, 800];
      s.intro = txt(h, 'In this segment we will:', 140, 255, { size: 34, weight: 700, color: C.navy });
      s.spine = h.line('M200,384 L200,766', { w: 6, color: C.tint3 });
      s.n = Y.map((y, i) => numChip(h, 200, y, i + 1));
      s.items = ['Define reasoning model, reasoning tokens and reasoning effort.',
        'Measure how often repeated runs of one prompt agree.',
        'Price one insurer request, with and without reasoning tokens.',
        'Decide when a single well-written prompt is enough.'].map((t, i) => txt(h, t, 270, Y[i], { size: 34 }));
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      const sp = PS(h, T, 'nums', 0, 'inOut');
      drawIn(h, s.spine, sp);
      s.n.forEach((el, i) => { const p = PS(h, T, 'nums', i * .12); h.set(el, { o: p, s: .6 + .4 * p }); });
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => show(h, s.items[i], P(h, T, k), { dx: -20 }));
    }
  };

  /* ================================================================== s03 three words */
  SCENES.s03 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.head1 = pill(h, X[0], 268, 400, 66, 'Reasoning model');
      s.body1 = lines(h, ['It generates reasoning tokens', 'before the visible reply.'], X[0], 340, { size: 24 });
      s.head2 = pill(h, X[1], 268, 400, 66, 'Reasoning tokens');
      s.body2 = lines(h, ['Unseen in the reply, billed as', 'output and held in the window.'], X[1], 340, { size: 24 });
      s.head3 = pill(h, X[2], 268, 400, 66, 'Reasoning effort');
      s.body3 = lines(h, ['A parameter that sets how much', 'reasoning the model applies.'], X[2], 340, { size: 24 });
      // column 1: a model with a looping thought path
      s.bot1 = h.group(); h.bot(X[0], 600, 1.25, { parent: s.bot1 });
      s.loop = h.group();
      h.el('path', { d: 'M230,470 C190,410 260,400 300,440 C340,480 410,460 438,418', fill: 'none', stroke: C.blue, 'stroke-width': 6, 'stroke-linecap': 'round' }, s.loop);
      h.el('path', { d: 'M452,398 L428,412 L446,428 Z', fill: C.blue, stroke: C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, s.loop);
      s.loopL = h.label('Reasoning before the reply', X[0], 760, { size: 24, weight: 600, color: C.navy });
      // column 2: hidden chips then the visible reply, inside the window
      s.frame = h.el('rect', { x: 760, y: 428, width: 400, height: 222, rx: 18, fill: C.white, stroke: C.tint2, 'stroke-width': 4 });
      s.winL = h.label('Context window', X[1], 408, { size: 24, weight: 700, color: C.navy });
      s.chips = [0, 1, 2, 3].map(k => chip(h, 800 + k * 72, 490, 60, ''));
      s.chipsD = [0, 1, 2, 3].map(k => chip(h, 800 + k * 72, 490, 60, '', { fill: C.white, stroke: C.blue, dash: true }));
      s.hidL = h.label('Hidden', 1110, 490, { size: 22, weight: 600, color: C.grey });
      s.reply = tile(h, X[1], 590, 340, 60, 'Visible reply', { size: 24, weight: 700, color: C.white, fill: C.blue, stroke: C.blue, shadow: false });
      s.billed = pill(h, X[1], 695, 300, 50, 'Billed as output', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.scope = h.label('For Azure OpenAI reasoning models.', X[1], 742, { size: 22, weight: 600, color: C.grey });
      s.usage = tile(h, X[1], 790, 380, 44, '"reasoning_tokens"', { size: 24, weight: 600, color: C.white, fill: C.navy, stroke: C.navy, shadow: false });
      // column 3: the effort scale
      const vals = ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'];
      s.scale = h.line('M1490,760 L1490,430', { w: 6, color: C.tint3 });
      s.vals = vals.map((v, i) => { const g = h.group(), y = 760 - i * 55;
        h.circle(1490, y, 10, { fill: C.blue, parent: g }); txt(h, v, 1520, y, { size: 24, weight: 600, color: C.ink, parent: g }); return g; });
      s.only = h.label('Accepted values vary by model.', X[2], 805, { size: 24, weight: 600, color: C.grey });
      s.more = h.group();
      h.line('M1760,740 L1760,500', { w: 5, color: C.navy, parent: s.more });
      h.el('path', { d: 'M1760,478 L1746,502 L1774,502 Z', fill: C.navy, stroke: C.navy, 'stroke-width': 3, 'stroke-linejoin': 'round' }, s.more);
      h.label('More', 1760, 428, { size: 22, weight: 700, color: C.navy, parent: s.more });
      h.label('tokens', 1760, 454, { size: 22, weight: 700, color: C.navy, parent: s.more });
      s.reserve = tile(h, 760, 868, 1100, 56, 'Reserve at least 25,000 tokens for reasoning and the answer.', { size: 26, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3 });
      s.k25 = ring(h, 760, 868, 1114, 66, { color: C.navy, w: 4, r: 30 });
      s.tune = pill(h, 1590, 868, 400, 56, 'Then tune to real usage.', { fill: C.navy, size: 24 });
      s.note = caption(h, 'Microsoft Learn, Azure OpenAI reasoning models (Microsoft Foundry), updated 16 December 2026. Values and billing as documented there.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s03;
      show(h, s.bot1, P(h, T, 'bot1'), { dy: 16 });
      const lp = P(h, T, 'loop', 'inOut'); show(h, s.loop, lp, { from: .7 }); show(h, s.loopL, lp);
      show(h, s.head1, P(h, T, 'head1'), { dy: 10 }); show(h, s.body1, P(h, T, 'head1'), { dy: 8 });
      show(h, s.head2, P(h, T, 'head2'), { dy: 10 }); show(h, s.body2, P(h, T, 'head2'), { dy: 8 });
      show(h, s.frame, P(h, T, 'head2'), { from: 1 });
      const hid = P(h, T, 'hidden', 'inOut');
      s.chips.forEach((c, i) => show(h, c, PS(h, T, 'chips', i * .1), { from: .7, k: 1 - hid }));
      s.chipsD.forEach((c, i) => show(h, c, hid, { from: 1 }));
      show(h, s.hidL, hid);
      show(h, s.reply, P(h, T, 'reply'), { dy: 10 });
      show(h, s.billed, P(h, T, 'billed'), { dy: 10 });
      const w = P(h, T, 'win');
      s.frame.setAttribute('stroke', w > .5 ? C.blue : C.tint2); show(h, s.winL, w);
      show(h, s.scope, P(h, T, 'scope'));
      show(h, s.usage, P(h, T, 'usage'), { dy: 10 });
      show(h, s.head3, P(h, T, 'head3'), { dy: 10 }); show(h, s.body3, P(h, T, 'head3'), { dy: 8 });
      drawIn(h, s.scale, P(h, T, 'scale', 'inOut'));
      s.vals.forEach((g, i) => show(h, g, PS(h, T, 'vals', i * .07), { dx: -10 }));
      show(h, s.only, P(h, T, 'only'));
      show(h, s.more, P(h, T, 'more'), { dy: 12 });
      show(h, s.reserve, P(h, T, 'reserve'), { dy: 10 });
      show(h, s.k25, P(h, T, 'k25'), { from: 1 });
      show(h, s.tune, P(h, T, 'tune'), { dx: -16 });
      show(h, s.note, P(h, T, 'bot1'));
    }
  };

  /* ================================================================== s04 answering directly or thinking first */
  SCENES.s04 = {
    build(h) {
      const s = {}, LX = 520, RX = 1400;
      s.p1 = h.group();
      s.frames = [LX, RX].map(x => h.card(x, 515, 780, 470, { fill: C.white, stroke: C.tint2, parent: s.p1 }));
      s.lhead = pill(h, LX, 330, 340, 62, 'Answers directly', { parent: s.p1 });
      s.rhead = pill(h, RX, 330, 320, 62, 'Reasoning first', { parent: s.p1 });
      // time bars on one scale
      s.ltl = txt(h, 'Time', LX - 330, 425, { size: 24, weight: 700, color: C.navy, parent: s.p1 });
      s.lbar = h.el('rect', { x: LX - 240, y: 405, width: 0, height: 40, rx: 10, fill: C.blue }, s.p1);
      s.lcost = lines(h, ['Cost follows the visible words.'], LX, 540, { size: 28, weight: 600, parent: s.p1 });
      s.lreply = tile(h, LX, 625, 300, 56, 'Visible reply', { size: 24, weight: 700, color: C.white, fill: C.blue, stroke: C.blue, shadow: false, parent: s.p1 });
      s.rtl = txt(h, 'Time', RX - 330, 425, { size: 24, weight: 700, color: C.navy, parent: s.p1 });
      s.rbar = h.el('rect', { x: RX - 240, y: 405, width: 0, height: 40, rx: 10, fill: C.navy }, s.p1);
      s.wait = h.badge(RX + 330, 425, 'warn', 20); s.p1.appendChild(s.wait);
      s.rchips = h.group(s.p1);
      [0, 1, 2, 3].forEach(k => chip(h, RX - 300 + k * 70, 500, 56, '', { fill: C.white, stroke: C.blue, dash: true, parent: s.rchips }));
      tile(h, RX + 130, 500, 240, 50, 'Visible reply', { size: 22, weight: 700, color: C.white, fill: C.blue, stroke: C.blue, shadow: false, parent: s.rchips });
      s.rangeL = txt(h, 'Reasoning tokens per request', RX - 330, 575, { size: 22, weight: 600, color: C.grey, parent: s.p1 });
      s.range = h.el('rect', { x: RX - 330, y: 600, width: 0, height: 34, rx: 10, fill: C.tint3 }, s.p1);
      s.lo = txt(h, 'A few hundred', RX - 330, 665, { size: 24, weight: 700, color: C.navy, parent: s.p1 });
      s.hi = h.label('Tens of thousands', RX + 330, 665, { size: 24, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.dep = h.label('Depends on the problem.', RX, 715, { size: 24, weight: 600, color: C.ink, parent: s.p1 });
      s.bill = h.badge(RX + 360, 617, 'warn', 20); s.p1.appendChild(s.bill);
      s.q = pill(h, 360, 840, 300, 60, 'Better answer?', { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p1 });
      s.warnQ = h.badge(530, 840, 'warn', 20); s.p1.appendChild(s.warnQ);
      s.meas = tile(h, 1150, 840, 880, 64, 'Raise the setting when evaluations show a gain.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p1 });
      // phase 2: the vendor term
      s.p2 = h.group();
      s.hyb = pill(h, LX, 300, 520, 66, 'Hybrid reasoning model', { parent: s.p2 });
      s.anth = tile(h, LX, 385, 520, 56, 'Anthropic, Claude Sonnet, 2026', { size: 24, fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p2 });
      s.track = h.el('rect', { x: LX - 260, y: 490, width: 520, height: 84, rx: 42, fill: C.tint1, stroke: C.tint2, 'stroke-width': 3 }, s.p2);
      s.knob = h.el('rect', { x: LX - 252, y: 498, width: 248, height: 68, rx: 34, fill: C.tint3 }, s.p2);
      s.now = h.label('With reasoning', LX - 128, 532, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.longer = h.label('No reasoning', LX + 128, 532, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.vendor = h.label('A vendor\u2019s label.', LX, 640, { size: 26, weight: 600, color: C.grey, parent: s.p2 });
      s.ms = h.group(s.p2);
      tile(h, RX, 400, 700, 120, ['Several Azure OpenAI', 'models accept none.'], { size: 28, lh: 40, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, parent: s.ms });
      h.line(`M${RX - 260},560 L${RX + 260},560`, { w: 6, color: C.tint3, parent: s.ms });
      ['none', 'max'].forEach((t, i) => { h.circle(RX - 260 + i * 520, 560, 10, { fill: C.blue, parent: s.ms }); h.label(t, RX - 260 + i * 520, 600, { size: 24, weight: 600, color: C.ink, parent: s.ms }); });
      s.name = tile(h, 960, 790, 1100, 70, 'With the client, we name the exact setting.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.note = caption(h, 'Microsoft Learn, Azure OpenAI reasoning models, updated 16 December 2026. Anthropic, Claude Sonnet page (Sonnet 5.5, 28 September 2026).');
      return s;
    },
    update(h, s) {
      const T = SYNC.s04, LX = 520, RX = 1400;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      s.frames.forEach((f, i) => show(h, f, PS(h, T, 'frames', i * .2), { from: .97 }));
      show(h, s.lhead, P(h, T, 'lhead'), { dy: 10 });
      const lb = P(h, T, 'lbar', 'inOut'); rectW(s.lbar, LX - 240, 160 * lb); h.set(s.lbar, { o: lb > .001 ? 1 : 0 }); show(h, s.ltl, P(h, T, 'lhead'));
      show(h, s.lcost, P(h, T, 'lcost'), { dy: 8 }); show(h, s.lreply, P(h, T, 'lcost'), { dy: 8 });
      show(h, s.rhead, P(h, T, 'rhead'), { dy: 10 });
      const rb = P(h, T, 'rbar', 'inOut'); rectW(s.rbar, RX - 240, 520 * rb); h.set(s.rbar, { o: rb > .001 ? 1 : 0 }); show(h, s.rtl, P(h, T, 'rhead'));
      show(h, s.rchips, P(h, T, 'rchips'), { dx: -16 });
      const rg = P(h, T, 'range', 'inOut'); rectW(s.range, RX - 330, 660 * rg); h.set(s.range, { o: rg > .001 ? 1 : 0 }); show(h, s.rangeL, rg);
      show(h, s.lo, P(h, T, 'lo')); show(h, s.hi, P(h, T, 'hi'));
      show(h, s.dep, P(h, T, 'dep'));
      show(h, s.bill, P(h, T, 'bill'), { from: .5 }); show(h, s.wait, P(h, T, 'wait'), { from: .5 });
      show(h, s.q, P(h, T, 'q'), { dy: 10 }); show(h, s.meas, P(h, T, 'meas'), { dy: 10 });
      show(h, s.warnQ, P(h, T, 'warn'), { from: .5 });
      show(h, s.hyb, P(h, T, 'hyb'), { dy: 10 });
      show(h, s.anth, P(h, T, 'anth'), { dy: 8 });
      const nw = P(h, T, 'now'); show(h, s.track, nw, { from: 1 }); show(h, s.now, nw);
      show(h, s.longer, nw);
      const kb = P(h, T, 'knob', 'inOut');
      s.knob.setAttribute('x', LX - 252 + 256 * kb); h.set(s.knob, { o: nw });
      show(h, s.vendor, P(h, T, 'vendor'));
      show(h, s.ms, P(h, T, 'ms'), { dy: 10 });
      show(h, s.name, P(h, T, 'name'), { dy: 10 });
      show(h, s.note, P(h, T, 'frames'));
    }
  };

  /* ================================================================== s05 the same prompt, a thousand times */
  SCENES.s05 = {
    build(h) {
      const s = {};
      // phase 1: next-token writing, a fork, the temperature dial
      s.p1 = h.group();
      s.chips = [['The', 110, 220], ['claim', 140, 360], ['is', 80, 485]].map(([t, w, x]) => chip(h, x, 470, w, t, { size: 26, parent: s.p1 }));
      s.fork = h.circle(600, 470, 12, { fill: C.navy, parent: s.p1 });
      s.upPath = h.line('M545,470 L600,470 C660,470 680,380 740,380', { w: 5, color: C.blue, parent: s.p1 });
      s.upChip = chip(h, 850, 380, 190, 'approved', { size: 26, fill: C.blue, color: C.white, parent: s.p1 });
      s.downPath = h.line('M600,470 C660,470 680,560 740,560', { w: 5, color: C.tint3, parent: s.p1 });
      s.downChip = chip(h, 850, 560, 190, 'pending', { size: 26, fill: C.tint2, parent: s.p1 });
      s.illus = h.label('Illustrative tokens', 520, 650, { size: 22, weight: 500, color: C.grey, parent: s.p1 });
      const DX = 1420, DY = 540, R = 190;
      s.dial = h.group(s.p1);
      h.el('path', { d: `M${DX - R},${DY} A${R},${R} 0 0 1 ${DX + R},${DY}`, fill: 'none', stroke: C.tint2, 'stroke-width': 26, 'stroke-linecap': 'round' }, s.dial);
      h.label('0', DX - R, DY + 46, { size: 26, weight: 700, color: C.navy, parent: s.dial });
      h.label('Higher', DX + R, DY + 46, { size: 24, weight: 600, color: C.ink, parent: s.dial });
      h.label('Temperature', DX, DY + 100, { size: 28, weight: 700, color: C.navy, parent: s.dial });
      s.needle = h.el('path', { d: '', stroke: C.navy, 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' }, s.dial);
      h.circle(DX, DY, 16, { fill: C.navy, parent: s.dial });
      s.D = { DX, DY, R };
      // phase 2: the experiment
      s.p2 = h.group();
      s.src = tile(h, 620, 285, 820, 60, 'Horace He, Thinking Machines Lab, September 2025', { size: 24, fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p2 });
      s.prompt = h.group(s.p2); h.doc(260, 470, 150, 110, { parent: s.prompt }); h.label('One prompt', 260, 560, { size: 24, weight: 700, color: C.navy, parent: s.prompt });
      s.arr = h.arrow(360, 470, 470, 470, { parent: s.p2, w: 10 });
      s.model = h.group(s.p2); h.bot(580, 470, 1.0, { parent: s.model }); h.label('Open model', 580, 560, { size: 24, weight: 700, color: C.navy, parent: s.model });
      s.runs = tile(h, 420, 660, 520, 60, '1,000 runs at temperature 0', { size: 26, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, shadow: false, parent: s.p2 });
      s.big = h.label('0', 1060, 450, { size: 150, weight: 800, color: C.navy, parent: s.p2 });
      s.bigC = lines(h, ['different completions', 'from 1,000 runs of one prompt'], 1060, 560, { size: 30, weight: 700, color: C.ink, parent: s.p2 });
      s.server = h.group(s.p2); h.server(1600, 450, 170, { parent: s.server }); h.label('Server', 1600, 362, { size: 24, weight: 700, color: C.navy, parent: s.server });
      s.batch = h.group(s.p2);
      [[90, 0], [150, 1], [60, 2]].forEach(([w, k]) => h.el('rect', { x: 1515, y: 560 + k * 40, width: w, height: 28, rx: 8, fill: C.tint3 }, s.batch));
      h.label('Batches change with load.', 1600, 700, { size: 24, weight: 600, color: C.ink, parent: s.batch });
      // phase 3: what it means for us
      s.p3 = h.group();
      s.open = tile(h, 480, 330, 680, 70, 'An open model gave 80 different completions.', { size: 26, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint2, parent: s.p3 });
      s.down = h.group(s.p3); h.line('M480,375 L480,425', { w: 5, color: C.tint3, parent: s.down }); headD(h, 480, 448, C.tint3, s.down);
      s.dep = pill(h, 480, 490, 440, 70, 'The insurer\u2019s deployment?', { fill: C.white, color: C.navy, stroke: C.blue, sw: 3, size: 28 , parent: s.p3 });
      s.seed = tile(h, 1360, 330, 760, 70, 'Microsoft, seed setting', { size: 26, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, parent: s.p3 });
      s.nog = lines(h, ['Determinism is not guaranteed,', 'even with a seed.'], 1360, 420, { size: 30, weight: 700, color: C.ink, parent: s.p3 });
      s.best = pill(h, 1360, 540, 260, 56, 'Best effort', { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p3 });
      s.diff = h.label('Accepted settings differ by model.', 960, 690, { size: 28, weight: 600, color: C.ink, parent: s.p3 });
      s.read = tile(h, 960, 820, 1000, 70, 'Read the page for the deployment we use.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p3 });
      s.note = caption(h, 'Thinking Machines Lab, 10 September 2025, open model. Microsoft Learn, reproducible output (Foundry classic), updated 5 June 2026.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s05, { DX, DY, R } = s.D;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      s.chips.forEach((c, i) => show(h, c, PS(h, T, 'chips', i * .15), { from: .8 }));
      const up = P(h, T, 'up', 'inOut'); drawIn(h, s.upPath, up); show(h, s.upChip, P(h, T, 'up') * (up > .9 ? 1 : 0), { from: 1 });
      show(h, s.fork, P(h, T, 'fork'), { from: .4 });
      const dn = P(h, T, 'down', 'inOut'), rd = P(h, T, 'reduce', 'inOut');
      drawIn(h, s.downPath, dn, 1 - .55 * rd); s.downPath.setAttribute('stroke-width', 5 - 2 * rd);
      show(h, s.downChip, P(h, T, 'down') * (dn > .9 ? 1 : 0), { from: 1, max: 1 - .55 * rd });
      show(h, s.illus, P(h, T, 'chips'));
      show(h, s.dial, P(h, T, 'dial'), { dy: 12 });
      const z = P(h, T, 'zero', 'inOut'), ang = Math.PI * (0.5 + 0.5 * z);   // 90 deg (middle) to 180 deg (zero)
      s.needle.setAttribute('d', `M${DX},${DY} L${DX + Math.cos(ang) * (R - 40)},${DY - Math.sin(ang) * (R - 40)}`);
      // phase 2
      h.set(s.p2, { o: gone(h, T, 'p3') });
      show(h, s.src, P(h, T, 'src'), { dy: 8 });
      show(h, s.prompt, P(h, T, 'prompt'), { dy: 10 });
      const m = P(h, T, 'model'); show(h, s.model, m, { dy: 10 }); show(h, s.arr, m, { from: 1, dx: -16 });
      show(h, s.runs, P(h, T, 'runs'), { dy: 10 });
      const n = P(h, T, 'n80', 'inOut');
      s.big.textContent = String(Math.round(80 * n)); show(h, s.big, P(h, T, 'n80'), { from: .9 }); show(h, s.bigC, P(h, T, 'n80'));
      show(h, s.server, P(h, T, 'server'), { dy: 10 });
      show(h, s.batch, P(h, T, 'batch'), { dy: 10 });
      // phase 3
      show(h, s.open, P(h, T, 'open'), { dy: 10 });
      const d = P(h, T, 'dep'); show(h, s.down, d, { from: 1 }); show(h, s.dep, d, { dy: 10 });
      show(h, s.seed, P(h, T, 'seed'), { dy: 10 });
      show(h, s.nog, P(h, T, 'nog'), { dy: 8 });
      show(h, s.best, P(h, T, 'best'), { dy: 8 });
      show(h, s.diff, P(h, T, 'diff'));
      show(h, s.read, P(h, T, 'read'), { dy: 10 });
      show(h, s.note, P(h, T, 'src'));
    }
  };

  /* ================================================================== s06 agreement over repeated runs */
  SCENES.s06 = {
    build(h) {
      const s = {}, X = [560, 760, 960, 1160, 1360];
      s.p1 = h.group();
      s.one = h.group(s.p1);
      h.card(230, 580, 200, 130, { fill: C.white, stroke: C.blue, sw: 3, parent: s.one });
      h.label('One run', 230, 555, { size: 26, weight: 700, color: C.navy, parent: s.one });
      h.label('?', 230, 605, { size: 36, weight: 800, color: C.blue, parent: s.one });
      s.illus = pill(h, 960, 255, 240, 50, 'Illustrative', { fill: C.grey, size: 24, parent: s.p1 });
      s.q = tile(h, 1010, 360, 860, 74, 'When did the insurer receive the claim?', { size: 30, weight: 700, color: C.navy, fill: C.white, stroke: C.tint2, parent: s.p1 });
      s.letter = h.group(s.p1); h.doc(500, 360, 90, 100, { parent: s.letter });
      s.qring = ring(h, 1010, 360, 880, 94, { color: C.blue, w: 4, r: 28, parent: s.p1 });
      s.slots = X.map(x => h.card(x, 560, 170, 110, { fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p1 }));
      s.runL = X.map((x, i) => h.label(`Run ${i + 1}`, x, 485, { size: 22, weight: 600, color: C.grey, parent: s.p1 }));
      s.ans = X.map((x, i) => tile(h, x, 560, 170, 110, i < 4 ? 'Date A' : 'Date B', { size: 28, weight: 700, color: i < 4 ? C.white : C.navy, fill: i < 4 ? C.navy : C.white, stroke: i < 4 ? C.navy : C.blue, sw: 3, shadow: false, parent: s.p1 }));
      s.four = h.label('4 of 5', 640, 720, { size: 64, weight: 800, color: C.navy, parent: s.p1 });
      s.pct = h.label('runs agree, so agreement is 80%.', 1140, 722, { size: 36, weight: 700, color: C.ink, parent: s.p1 });
      s.cmp = tile(h, 960, 850, 900, 64, 'We compare this rate after each prompt change.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p1 });
      // phase 2: the run record and what we promise
      s.p2 = h.group();
      s.rec = h.group(s.p2);
      h.card(480, 560, 620, 470, { fill: C.white, stroke: C.tint2, parent: s.rec });
      h.label('Record for every run', 480, 375, { size: 30, weight: 700, color: C.navy, parent: s.rec });
      const R = ['Model', 'Version', 'Settings', 'Date'];
      s.rows = R.map((t, i) => { const g = h.group(s.p2), y = 460 + i * 80;
        into(g, h.badge(260, y, 'ok', 20)); txt(h, t, 300, y, { size: 30, weight: 600, parent: g }); return g; });
      s.exp = h.label('A new version is a new experiment.', 480, 840, { size: 26, weight: 600, color: C.grey, parent: s.p2 });
      s.cons = tile(h, 1380, 360, 760, 70, 'Agreement measures consistency.', { size: 30, weight: 700, color: C.white, fill: C.navy, stroke: C.navy, parent: s.p2 });
      s.wrong = h.group(s.p2); into(s.wrong, h.badge(1050, 460, 'warn', 22)); txt(h, 'Five runs can agree on a wrong date.', 1090, 460, { size: 28, weight: 600, parent: s.wrong });
      s.check = h.group(s.p2); into(s.check, h.badge(1050, 545, 'ok', 22)); txt(h, 'We check the answers against the letter.', 1090, 545, { size: 28, weight: 600, parent: s.check });
      s.stop = h.group(s.p2); into(s.stop, h.badge(1050, 640, 'stop', 22)); txt(h, 'Promise identical answers.', 1090, 640, { size: 28, weight: 600, parent: s.stop });
      s.often = tile(h, 1380, 740, 760, 70, 'We report how often the runs agreed.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.person = h.group(s.p2); into(s.person, h.badge(1050, 840, 'ok', 22)); txt(h, 'A person checks the answer before use.', 1090, 840, { size: 28, weight: 600, parent: s.person });
      s.note = caption(h, 'Illustrative example: five runs of one question about one claim letter.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s06;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.one, P(h, T, 'one'), { dy: 12, max: 1 - .6 * P(h, T, 'grey') });
      show(h, s.illus, P(h, T, 'illus'), { dy: -8 });
      show(h, s.q, P(h, T, 'q'), { dy: 10 });
      show(h, s.letter, P(h, T, 'letter'), { dy: 8 });
      show(h, s.qring, Math.sin(Math.PI * P(h, T, 'qring', 'inOut')), { from: 1 });
      s.slots.forEach((el, i) => show(h, el, PS(h, T, 'slots', i * .08), { from: .9 }));
      s.runL.forEach((el, i) => show(h, el, PS(h, T, 'slots', i * .08)));
      s.ans.forEach((el, i) => show(h, el, i < 4 ? PS(h, T, 'a', i * .1) : P(h, T, 'b'), { from: .8 }));
      show(h, s.four, P(h, T, 'four'), { dy: 10 }); show(h, s.pct, P(h, T, 'pct'), { dx: -16 });
      show(h, s.cmp, P(h, T, 'cmp'), { dy: 10 });
      show(h, s.rec, P(h, T, 'rec'), { dy: 10, from: .97 });
      ['rec', 'ver', 'set', 'date'].forEach((k, i) => show(h, s.rows[i], P(h, T, k), { dx: -14 }));
      show(h, s.exp, P(h, T, 'exp'));
      show(h, s.cons, P(h, T, 'cons'), { dy: 10 });
      show(h, s.wrong, P(h, T, 'wrong'), { dx: -14 });
      show(h, s.check, P(h, T, 'check'), { dx: -14 });
      show(h, s.stop, P(h, T, 'stop'), { dx: -14 });
      show(h, s.often, P(h, T, 'often'), { dy: 10 });
      show(h, s.person, P(h, T, 'person'), { dx: -14 });
      show(h, s.note, P(h, T, 'illus'));
    }
  };

  /* ================================================================== s07 the cost of one call */
  SCENES.s07 = {
    build(h) {
      const s = {};
      s.frame = h.card(960, 290, 1560, 90, { fill: C.tint1, stroke: C.blue, sw: 3 });
      s.cost = txt(h, 'Cost =', 220, 290, { size: 32, weight: 800, color: C.navy });
      s.f1 = txt(h, 'input tokens \u00D7 input rate', 350, 290, { size: 32, weight: 700, color: C.ink });
      s.f2 = txt(h, '+ output tokens \u00D7 output rate', 810, 290, { size: 32, weight: 700, color: C.ink });
      // phase 1: the price list schematic
      s.p1 = h.group();
      s.list = h.group(s.p1);
      h.card(860, 600, 1000, 300, { fill: C.white, stroke: C.tint2, parent: s.list });
      h.label('Microsoft price list', 860, 405, { size: 28, weight: 700, color: C.navy, parent: s.list });
      s.hdr = h.group(s.p1);
      txt(h, 'Per 1M tokens', 400, 500, { size: 26, weight: 700, color: C.navy, parent: s.hdr });
      h.label('Input', 900, 500, { size: 26, weight: 700, color: C.navy, parent: s.hdr });
      h.label('Output', 1180, 500, { size: 26, weight: 700, color: C.navy, parent: s.hdr });
      s.rows = h.group(s.p1);
      [590, 670].forEach(y => {
        txt(h, 'Model, deployment type', 400, y, { size: 24, weight: 600, color: C.ink, parent: s.rows });
        h.el('rect', { x: 840, y: y - 14, width: 120, height: 28, rx: 8, fill: C.tint2 }, s.rows);
        h.el('rect', { x: 1120, y: y - 14, width: 120, height: 28, rx: 8, fill: C.tint2 }, s.rows);
      });
      s.cal = h.group(s.p1);
      h.el('rect', { x: 1500, y: 520, width: 150, height: 130, rx: 16, fill: C.white, stroke: C.blue, 'stroke-width': 4 }, s.cal);
      h.el('rect', { x: 1500, y: 520, width: 150, height: 36, rx: 12, fill: C.blue }, s.cal);
      into(s.cal, h.badge(1575, 605, 'ok', 26));
      h.label('Checked on the day we quote.', 1575, 700, { size: 24, weight: 600, color: C.ink, parent: s.cal });
      // phase 2: the worked sum
      s.p2 = h.group();
      s.rates = pill(h, 300, 420, 290, 54, 'Illustrative rates', { fill: C.grey, size: 24, parent: s.p2 });
      s.r2 = pill(h, 800, 420, 560, 54, '2 units per 1M input tokens', { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p2 });
      s.r8 = pill(h, 1430, 420, 580, 54, '8 units per 1M output tokens', { fill: C.tint2, color: C.navy, size: 26, shadow: false, parent: s.p2 });
      s.x4 = h.label('4 \u00D7 the input rate', 1430, 476, { size: 22, weight: 600, color: C.navy, parent: s.p2 });
      s.req = tile(h, 300, 545, 290, 60, 'One insurer request', { size: 22, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, shadow: false, parent: s.p2 });
      s.in62 = pill(h, 800, 545, 400, 54, 'Input 62,000 tokens', { fill: C.navy, size: 26, parent: s.p2 });
      s.a3 = pill(h, 1430, 545, 400, 54, 'Answer 3,000 tokens', { fill: C.blue, size: 26, parent: s.p2 });
      s.l1 = txt(h, 'Input', 200, 655, { size: 30, weight: 700, color: C.navy, parent: s.p2 });
      s.s1 = txt(h, '62,000 \u00D7 2 \u00F7 1,000,000', 560, 655, { size: 32, weight: 600, parent: s.p2 });
      s.e1 = txt(h, '= 0.124', 1120, 655, { size: 32, weight: 800, color: C.navy, parent: s.p2 });
      s.l2 = txt(h, 'Output', 200, 740, { size: 30, weight: 700, color: C.navy, parent: s.p2 });
      s.s2 = txt(h, '3,000 \u00D7 8 \u00F7 1,000,000', 560, 740, { size: 32, weight: 600, parent: s.p2 });
      s.e2 = txt(h, '= 0.024', 1120, 740, { size: 32, weight: 800, color: C.navy, parent: s.p2 });
      s.ol = ring(h, 870, 740, 1420, 70, { color: C.blue, w: 4, r: 18, parent: s.p2 });
      s.tot = h.group(s.p2);
      h.line('M180,792 L1500,792', { w: 3, color: C.tint3, parent: s.tot });
      txt(h, 'Call', 200, 845, { size: 30, weight: 700, color: C.navy, parent: s.tot });
      txt(h, '0.124 + 0.024 = 0.148 units', 560, 845, { size: 34, weight: 800, color: C.navy, parent: s.tot });
      s.note = caption(h, 'Microsoft price list: per 1M tokens, by model and deployment type, changes over time. Rates here are illustrative.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s07;
      const fr = P(h, T, 'frame'); show(h, s.frame, fr, { from: .97 }); show(h, s.cost, fr);
      show(h, s.f1, P(h, T, 'f1'), { dx: -14 }); show(h, s.f2, P(h, T, 'f2'), { dx: -14 });
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.list, P(h, T, 'list'), { dy: 10, from: .97 });
      show(h, s.hdr, P(h, T, 'hdr')); show(h, s.rows, P(h, T, 'rows'));
      show(h, s.cal, P(h, T, 'cal'), { dy: 10 });
      show(h, s.rates, P(h, T, 'rates'), { dy: 8 });
      const pu = Math.sin(Math.PI * P(h, T, 'x4', 'inOut'));
      show(h, s.r2, P(h, T, 'r2'), { dy: 8 });
      h.set(s.r8, { o: P(h, T, 'r8'), s: (.9 + .1 * P(h, T, 'r8')) * (1 + .08 * pu), y: 8 * (1 - P(h, T, 'r8')) });
      show(h, s.x4, P(h, T, 'x4'));
      show(h, s.req, P(h, T, 'req'), { dy: 8 });
      show(h, s.in62, P(h, T, 'in62'), { dy: 8 }); show(h, s.a3, P(h, T, 'a3'), { dy: 8 });
      const a1 = P(h, T, 's1'); show(h, s.l1, a1); show(h, s.s1, a1, { dx: -12 });
      show(h, s.e1, P(h, T, 'e1'), { dx: -12 });
      const a2 = P(h, T, 's2'); show(h, s.l2, a2); show(h, s.s2, a2, { dx: -12 });
      show(h, s.e2, P(h, T, 'e2'), { dx: -12 });
      show(h, s.tot, P(h, T, 'tot'), { dy: 10 });
      show(h, s.ol, P(h, T, 'ol'), { from: 1 });
      show(h, s.note, P(h, T, 'frame'));
    }
  };

  /* ================================================================== s08 thinking and repetition */
  SCENES.s08 = {
    build(h) {
      const s = {}, X0 = 420, US = 5000;            // 1 unit = 5000 px on the cost scale
      s.p1 = h.group();
      s.axis = txt(h, 'Cost of one call, in illustrative cost units', X0, 250, { size: 24, weight: 600, color: C.grey, parent: s.p1 });
      s.bL = h.label('Without reasoning', X0 - 24, 320, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.bBar = h.el('rect', { x: X0, y: 290, width: 0, height: 60, rx: 12, fill: C.tint3 }, s.p1);
      s.bV = txt(h, '0.148 units', X0 + 0.148 * US + 20, 320, { size: 30, weight: 800, color: C.ink, parent: s.p1 });
      s.aL = h.label('With reasoning', X0 - 24, 410, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.aBar = h.el('rect', { x: X0, y: 380, width: 0, height: 60, rx: 12, fill: C.navy }, s.p1);
      s.aV = txt(h, '0.204 units', X0 + 0.204 * US + 20, 410, { size: 30, weight: 800, color: C.ink, parent: s.p1 });
      s.pct = pill(h, X0 + 0.204 * US + 300, 410, 140, 54, '+38%', { fill: C.blue, size: 28, parent: s.p1 });
      // output tokens: 10,000 tokens = 900 px
      const TS = 0.09;
      s.oL = h.label('Output tokens', X0 - 24, 635, { size: 26, weight: 700, color: C.navy, anchor: 'end', parent: s.p1 });
      s.reas = h.group(s.p1);
      h.el('rect', { x: X0, y: 600, width: 7000 * TS - 6, height: 70, rx: 10, fill: C.white, stroke: C.blue, 'stroke-width': 4, 'stroke-dasharray': '12 8' }, s.reas);
      h.label('Reasoning 7,000', X0 + 3500 * TS, 635, { size: 26, weight: 700, color: C.navy, parent: s.reas });
      s.vis = tile(h, X0 + 7000 * TS + 1500 * TS, 635, 3000 * TS, 70, 'Visible 3,000', { size: 24, weight: 700, color: C.white, fill: C.blue, stroke: C.blue, shadow: false, r: 10, parent: s.p1 });
      s.same = ring(h, X0 + 8500 * TS, 635, 3000 * TS + 16, 86, { color: C.navy, w: 4, r: 14, parent: s.p1 });
      s.brk = h.group(s.p1);
      h.line(`M${X0},578 L${X0},566 L${X0 + 900},566 L${X0 + 900},578`, { w: 4, color: C.navy, parent: s.brk });
      h.label('Billed as output', X0 + 450, 538, { size: 24, weight: 700, color: C.navy, parent: s.brk });
      s.o10 = txt(h, 'Output 10,000 tokens', X0 + 930, 635, { size: 28, weight: 700, color: C.navy, parent: s.p1 });
      s.sum = txt(h, '10,000 \u00D7 8 \u00F7 1,000,000', X0, 770, { size: 32, weight: 600, parent: s.p1 });
      s.e08 = txt(h, '= 0.080', X0 + 470, 770, { size: 32, weight: 800, color: C.navy, parent: s.p1 });
      s.plus = txt(h, '+ 0.124 input = 0.204', X0 + 680, 770, { size: 32, weight: 700, color: C.ink, parent: s.p1 });
      // phase 2: repetition and the window
      s.p2 = h.group();
      s.runs = h.group(s.p2);
      s.runCards = [0, 1, 2, 3, 4].map(k => tile(h, 240 + k * 16, 360 - k * 14, 200, 90, 'Run', { size: 24, weight: 700, color: C.navy, fill: C.white, stroke: C.blue, sw: 3, parent: s.runs }));
      s.mult = txt(h, '25 runs \u00D7 0.204', 520, 340, { size: 40, weight: 700, color: C.ink, parent: s.p2 });
      s.e51 = txt(h, '= 5.1 units', 930, 340, { size: 40, weight: 800, color: C.navy, parent: s.p2 });
      const B0 = 260, BS = 1400 / 128000;            // 128,000 tokens (smallest published window) = 1400 px
      s.winL = txt(h, 'Illustrative window of 128,000 tokens', B0, 520, { size: 28, weight: 700, color: C.navy, parent: s.p2 });
      s.win = h.el('rect', { x: B0, y: 560, width: 1400, height: 100, rx: 16, fill: C.white, stroke: C.blue, 'stroke-width': 4 }, s.p2);
      s.inp = h.el('rect', { x: B0 + 4, y: 566, width: 0, height: 88, rx: 8, fill: C.navy }, s.p2);
      s.inpL = h.label('Input 62,000', B0 + 31000 * BS, 610, { size: 28, weight: 700, color: C.white, parent: s.p2 });
      s.res = h.el('rect', { x: B0 + 62000 * BS + 2, y: 566, width: 0, height: 88, rx: 8, fill: C.tint3 }, s.p2);
      s.resL = h.label('Reserve 25,000', B0 + 74500 * BS, 610, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      s.spare = h.el('rect', { x: B0 + 87000 * BS + 2, y: 566, width: 41000 * BS - 8, height: 88, rx: 8, fill: C.white, stroke: C.green, 'stroke-width': 3 }, s.p2);
      s.spareL = h.label('Spare 41,000', B0 + 107500 * BS, 610, { size: 22, weight: 700, color: C.green, parent: s.p2 });
      s.tot = h.group(s.p2);
      h.line(`M${B0 + 4},690 L${B0 + 4},702 L${B0 + 87000 * BS},702 L${B0 + 87000 * BS},690`, { w: 4, color: C.navy, parent: s.tot });
      h.label('Total 87,000', B0 + 43500 * BS, 740, { size: 28, weight: 700, color: C.navy, parent: s.tot });
      s.fit = h.badge(B0 + 87000 * BS, 740, 'ok', 26);
      s.p2.appendChild(s.fit);
      s.eq = tile(h, 960, 850, 1060, 64, '62,000 + 25,000 = 87,000, within 128,000.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      s.note = caption(h, 'Illustrative rates and token counts. Reasoning tokens billed as output on Azure OpenAI reasoning models: Microsoft Learn, updated 16 December 2026.');
      s.K = { X0, US, B0, BS };
      return s;
    },
    update(h, s) {
      const T = SYNC.s08, { X0, US, BS } = s.K;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      const b = P(h, T, 'before', 'inOut'); rectW(s.bBar, X0, 0.148 * US * b); h.set(s.bBar, { o: b > .001 ? 1 : 0 });
      show(h, s.axis, P(h, T, 'before'));
      show(h, s.bL, P(h, T, 'before')); show(h, s.bV, P(h, T, 'before') * (b > .9 ? 1 : 0), { from: 1 });
      show(h, s.oL, P(h, T, 'reas'));
      show(h, s.reas, P(h, T, 'reas'), { dx: -16 });
      show(h, s.vis, P(h, T, 'vis'), { dx: -16 });
      show(h, s.brk, P(h, T, 'billed'), { dy: 8 });
      show(h, s.o10, P(h, T, 'o10'), { dx: -12 });
      show(h, s.sum, P(h, T, 'sum'), { dx: -12 });
      show(h, s.e08, P(h, T, 'e08'), { dx: -12 });
      show(h, s.plus, P(h, T, 'plus'), { dx: -12 });
      const a = P(h, T, 'after', 'inOut'); rectW(s.aBar, X0, 0.204 * US * a); h.set(s.aBar, { o: a > .001 ? 1 : 0 });
      show(h, s.aL, P(h, T, 'after')); show(h, s.aV, P(h, T, 'after') * (a > .9 ? 1 : 0), { from: 1 });
      show(h, s.pct, P(h, T, 'pct'), { from: .6 });
      show(h, s.same, P(h, T, 'same'), { from: 1 });
      // phase 2
      const r = P(h, T, 'runs', 'inOut');
      s.runCards.forEach((c, k) => h.set(c, { o: clamp01(r * 5 - k) }));
      show(h, s.mult, P(h, T, 'mult'), { dx: -12 });
      show(h, s.e51, P(h, T, 'e51'), { dx: -12 });
      const w = P(h, T, 'win'); show(h, s.win, w, { from: .98 }); show(h, s.winL, w);
      const i1 = P(h, T, 'inp', 'inOut'); s.inp.setAttribute('width', Math.max(0, 62000 * BS * i1 - 6)); h.set(s.inp, { o: i1 > .001 ? 1 : 0 });
      show(h, s.inpL, P(h, T, 'inp') * (i1 > .6 ? 1 : 0), { from: 1 });
      const i2 = P(h, T, 'res', 'inOut'); s.res.setAttribute('width', Math.max(0, 25000 * BS * i2 - 4)); h.set(s.res, { o: i2 > .001 ? 1 : 0 });
      show(h, s.resL, P(h, T, 'res') * (i2 > .6 ? 1 : 0), { from: 1 });
      show(h, s.tot, P(h, T, 'tot'), { dy: 8 });
      show(h, s.fit, P(h, T, 'fit'), { from: .5 });
      show(h, s.eq, P(h, T, 'fit'), { dy: 10 });
      const sp = P(h, T, 'spare'); show(h, s.spare, sp, { from: 1 }); show(h, s.spareL, sp);
      show(h, s.note, P(h, T, 'before'));
    }
  };

  /* ================================================================== s09 when one prompt may be enough */
  SCENES.s09 = {
    build(h) {
      const s = {}, LX = 520, RX = 1400;
      // phase 1: the guidance
      s.p1 = h.group();
      s.src = tile(h, 960, 270, 520, 60, 'Microsoft, December 2026', { size: 26, fill: C.tint1, stroke: C.tint2, shadow: false, parent: s.p1 });
      s.prompt = h.group(s.p1); h.doc(300, 500, 170, 130, { parent: s.prompt }); h.label('Prompt', 300, 600, { size: 26, weight: 700, color: C.navy, parent: s.prompt });
      s.q = pill(h, 400, 430, 64, 64, '?', { fill: C.blue, size: 34, parent: s.p1 });
      s.big = h.group(s.p1);
      h.el('rect', { x: 1260, y: 400, width: 520, height: 300, rx: 24, fill: 'none', stroke: C.grey, 'stroke-width': 4, 'stroke-dasharray': '14 10' }, s.big);
      h.label('Bigger system', 1520, 370, { size: 26, weight: 700, color: C.grey, parent: s.big });
      [[1360, 500], [1520, 500], [1680, 500], [1440, 620], [1600, 620]].forEach(([x, y]) => h.card(x, y, 110, 70, { fill: C.tint1, stroke: C.tint3, shadow: false, parent: s.big }));
      s.stair = h.line('M520,780 L720,780 L720,680 L920,680 L920,580 L1120,580', { w: 8, color: C.tint3, parent: s.p1 });
      s.step1 = h.line('M520,780 L720,780', { w: 10, color: C.blue, parent: s.p1 });
      s.rule = h.label('Use the lowest level of complexity that meets the need.', 960, 350, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.s1L = h.label('Direct model call', 620, 815, { size: 24, weight: 700, color: C.navy, parent: s.p1 });
      s.rexL = h.label('with a well-crafted prompt', 620, 847, { size: 22, weight: 600, color: C.ink, parent: s.p1 });
      s.s2L = h.label('Agent with tools', 836, 714, { size: 22, weight: 700, color: C.grey, parent: s.p1 });
      s.s3L = h.label('Several agents', 1022, 612, { size: 22, weight: 700, color: C.grey, parent: s.p1 });
      // phase 2: the signals
      s.p2 = h.group();
      s.cards = [LX, RX].map(x => h.card(x, 520, 800, 470, { fill: C.white, stroke: C.tint2, parent: s.p2 }));
      s.lh = pill(h, LX, 335, 460, 62, 'A prompt may be enough', { fill: C.blue, size: 28, parent: s.p2 });
      s.rh = pill(h, RX, 335, 300, 62, 'We need more', { fill: C.navy, size: 28, parent: s.p2 });
      const Ls = ['Text goes in and text comes out.', 'One step does the work.', 'A person reviews the result.', 'The volume is small enough to review.'];
      const Rs = ['The answer depends on live data.', 'The work needs actions across systems.', 'The volume is too large to review.'];
      s.ls = Ls.map((t, i) => { const g = h.group(s.p2); h.circle(LX - 350, 430 + i * 85, 9, { fill: C.blue, parent: g }); txt(h, t, LX - 325, 430 + i * 85, { size: 27, weight: 600, parent: g }); return g; });
      s.rs = Rs.map((t, i) => { const g = h.group(s.p2); h.circle(RX - 350, 430 + i * 85, 9, { fill: C.navy, parent: g }); txt(h, t, RX - 325, 430 + i * 85, { size: 27, weight: 600, parent: g }); return g; });
      s.weigh = tile(h, 960, 845, 900, 64, 'We weigh the signals together.', { size: 30, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p2 });
      // phase 3: the insurer on the balance
      s.p3 = h.group();
      s.slow = pill(h, 960, 410, 460, 66, 'Which part is slow?', { fill: C.navy, size: 30, parent: s.p3 });
      s.bal = h.group(s.p3);
      h.line('M500,560 L1420,560', { w: 8, color: C.navy, parent: s.bal });
      h.el('path', { d: 'M960,566 L920,650 L1000,650 Z', fill: C.navy }, s.bal);
      h.label('The insurer', 960, 685, { size: 26, weight: 700, color: C.navy, parent: s.bal });
      [500, 1420].forEach(x => h.el('path', { d: `M${x - 240},690 L${x + 240},690 L${x + 200},720 L${x - 200},720 Z`, fill: C.tint2 }, s.bal));
      [500, 1420].forEach(x => h.line(`M${x},560 L${x},620`, { w: 4, color: C.tint3, parent: s.bal }));
      h.label('A prompt', 500, 760, { size: 26, weight: 700, color: C.navy, parent: s.bal });
      h.label('More than a prompt', 1420, 760, { size: 26, weight: 700, color: C.navy, parent: s.bal });
      s.c1 = pill(h, 500, 655, 440, 60, 'Read one claim letter', { fill: C.white, color: C.navy, stroke: C.blue, sw: 3, size: 26, parent: s.p3 });
      s.c2 = pill(h, 1420, 655, 560, 60, 'Track every claim across systems', { fill: C.white, color: C.navy, stroke: C.navy, sw: 3, size: 26, parent: s.p3 });
      s.illus = h.label('Illustrative examples', 960, 745, { size: 22, weight: 500, color: C.grey, parent: s.p3 });
      s.first = tile(h, 960, 850, 600, 66, 'Find out first.', { size: 32, weight: 800, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.p3 });
      s.note = caption(h, 'Microsoft Azure Architecture Center, AI agent orchestration patterns, updated 9 December 2026. The signals are practice, weighed together.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.big, P(h, T, 'big'), { from: .97 });
      show(h, s.prompt, P(h, T, 'prompt'), { dy: 10 });
      show(h, s.q, P(h, T, 'q'), { from: .5 });
      show(h, s.src, P(h, T, 'src'), { dy: 8 });
      const a1 = P(h, T, 's1', 'inOut'); drawIn(h, s.step1, a1); show(h, s.rule, P(h, T, 's1'), { dy: 8 });
      show(h, s.s1L, P(h, T, 'single'), { dy: 8 }); show(h, s.rexL, P(h, T, 'rex'), { dy: 8 });
      const a2 = P(h, T, 's2', 'inOut'); drawIn(h, s.stair, a2); show(h, s.s2L, P(h, T, 's2'));
      show(h, s.s3L, P(h, T, 's3'));
      h.set(s.p2, { o: gone(h, T, 'p3') });
      s.cards.forEach((c, i) => show(h, c, i ? P(h, T, 'rh') : P(h, T, 'lh'), { from: .97 }));
      show(h, s.lh, P(h, T, 'lh'), { dy: 8 }); show(h, s.rh, P(h, T, 'rh'), { dy: 8 });
      ['l1', 'l2', 'l3', 'l4'].forEach((k, i) => show(h, s.ls[i], P(h, T, k), { dx: -14 }));
      ['r1', 'r2', 'r3'].forEach((k, i) => show(h, s.rs[i], P(h, T, k), { dx: -14 }));
      show(h, s.weigh, P(h, T, 'weigh'), { dy: 10 });
      show(h, s.bal, P(h, T, 'bal'), { dy: 10 });
      show(h, s.illus, P(h, T, 'c1'));
      show(h, s.c1, P(h, T, 'c1'), { dy: -40 });
      show(h, s.c2, P(h, T, 'c2'), { dy: -40 });
      show(h, s.slow, P(h, T, 'slow'), { dy: 10 });
      show(h, s.first, P(h, T, 'first'), { dy: 10 });
      show(h, s.note, P(h, T, 'src'));
    }
  };
})();
