/* FDE Week 1, Video 4: From Symptoms to a Testable Hypothesis.
 *
 * Synchronization model (as the Video 1 pilot): every visual element is anchored to the subtitle line that speaks
 * about it AND to the word in that line that names it. SYNC below is the single table of anchors:
 * name -> [line index (0-based), anchor words, enter seconds, nudge?]. at() turns the word's position in the line into
 * a time inside that line's real voiced duration. The table is exposed as window.__SYNC__ for sync_matrix.py.
 * Rules: SKILL.md "scenes.js API"; references/animation-patterns.md. update() is a pure function of h.t.
 * No glyphs outside Latin-1: arrows are drawn as paths, relations are written in words.
 */
(function () {
  const C = GL.C;

  /* ------------------------------------------------------------------ sync helpers (from Video 1) */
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
  const clamp01 = v => Math.max(0, Math.min(1, v));

  /* ------------------------------------------------------------------ drawing helpers (template kit, as Video 1) */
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
  function caption(h, s, o = {}) {
    return h.label(s, o.x || 100, o.y || 1000, { size: 22, weight: 500, color: C.grey, anchor: 'start', parent: o.parent });
  }
  function numChip(h, cx, cy, n, o = {}) {
    const g = h.group(o.parent);
    h.circle(cx, cy, o.r || 30, { fill: o.fill || C.navy, shadow: true, parent: g });
    h.label(String(n), cx, cy + 1, { size: o.size || 28, weight: 700, color: C.white, parent: g });
    return g;
  }
  // word wrap by an estimate of Montserrat's width (0.58 em per character at weight 600)
  function wrap(s, maxPx, size) {
    const per = Math.max(4, Math.floor(maxPx / (size * 0.52))), out = [];
    let cur = '';
    String(s).split(' ').forEach(w => {
      if (cur && (cur + ' ' + w).length > per) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    });
    if (cur) out.push(cur);
    return out;
  }
  // a wrapped paragraph; y is the centre of the block
  function para(h, s, x, y, maxPx, o = {}) {
    const g = h.group(o.parent), size = o.size || 26, lh = o.lh || Math.round(size * 1.32);
    const L = wrap(s, maxPx, size);
    L.forEach((t, i) => h.label(t, x, y + (i - (L.length - 1) / 2) * lh,
      { size, weight: o.weight || 600, color: o.color || C.ink, anchor: o.anchor || 'start', parent: g }));
    return g;
  }
  function page(h, cx, cy, sc, o = {}) {
    const g = h.group(o.parent), w = 64 * sc, hh = 84 * sc;
    h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: 8 * sc, fill: C.white, stroke: o.stroke || C.blue, 'stroke-width': 4 * sc, filter: 'url(#gl-soft)' }, g);
    for (let k = 0; k < 4; k++) {
      const yy = cy - hh / 2 + 16 * sc + k * 15 * sc;
      h.el('rect', { x: cx - w / 2 + 10 * sc, y: yy - 3 * sc, width: (k === 3 ? 22 : 42) * sc, height: 6 * sc, rx: 3 * sc, fill: C.tint3 }, g);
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
  // arrow head with its tip at (x, y), pointing along angle a (degrees; 0 = right, 90 = down)
  function head(h, x, y, a, col, parent, sz) {
    const r = a * Math.PI / 180, L = sz || 24, W = (sz || 24) * 0.6;
    const bx = x - Math.cos(r) * L, by = y - Math.sin(r) * L, nx = -Math.sin(r) * W, ny = Math.cos(r) * W;
    return h.el('path', { d: `M${x},${y} L${bx + nx},${by + ny} L${bx - nx},${by - ny} Z`, fill: col || C.blue, stroke: col || C.blue, 'stroke-width': 3, 'stroke-linejoin': 'round' }, parent);
  }
  // a straight connector with its head as one group: returns {line, hd}
  function conn(h, d, tipX, tipY, ang, o = {}) {
    const line = h.line(d, { w: o.w || 5, color: o.color || C.tint3, parent: o.parent });
    const hd = head(h, tipX, tipY, ang, o.color || C.tint3, o.parent, o.sz || 20);
    return { line, hd };
  }
  function show(h, el, p, o = {}) {
    const f = o.from === undefined ? 0.9 : o.from, k = o.k === undefined ? 1 : o.k;
    h.set(el, { o: p * k * (o.max === undefined ? 1 : o.max), s: f + (1 - f) * p, x: (o.dx || 0) * (1 - p) + (o.x || 0), y: (o.dy || 0) * (1 - p) + (o.y || 0) });
    return p;
  }
  function drawIn(h, path, p, k = 1) { h.draw(path, p); h.set(path, { o: p > 0.001 ? k : 0 }); }
  function showConn(h, c, p, k = 1) { drawIn(h, c.line, p, k); h.set(c.hd, { o: (p > 0.98 ? 1 : 0) * k }); }
  function ring(h, x, y, w, hh, col, parent, r) {
    return h.el('rect', { x, y, width: Math.max(0, w), height: Math.max(0, hh), rx: r === undefined ? 20 : r, fill: 'none', stroke: col || C.navy, 'stroke-width': 5 }, parent);
  }
  function into(parent, el) { parent.appendChild(el); return el; }

  /* ------------------------------------------------------------------ the anchor table */
  const SYNC = {
    s01: {
      notes: [0, 'notes', .6, -0.31], path: [0, 'which step', .8], slow: [0, 'slow', .5, -0.58], why: [1, 'what makes', .5],
      saw: [2, 'saw', .6], heard: [3, 'heard', .6], guess: [4, 'guess', .6], test: [4, 'test', .9, -0.53]
    },
    s02: {
      intro: [0, 'we take', .6], chips: [0, 'order', .5], i1: [1, 'notes', .6], i2: [2, 'symptom', .6],
      i3: [3, 'hypothesis', .6], i4: [4, 'open question', .6], spine: [5, 'help', 1.0], prompt: [5, 'prompt', .5, -0.43]
    },
    s03: {
      disc: [0, 'discovery', .6], frames: [1, 'three kinds', .7], trust: [2, 'trust', .9, -0.52],
      c1: [3, 'observation', .6], e1: [4, 'dates', .6], c2: [5, 'told', .6, -0.32], e2: [6, 'chief', .6], tag: [7, 'checked', .5],
      c3: [8, 'assumption', .6], e3: [9, 'every claim', .6], div: [10, 'apart', .8], warn: [11, 'feel like', .6],
      ringT: [12, 'slow', .6], t1: [13, 'starts', .6, -0.39], t2: [14, 'where', .6]
    },
    s04: {
      sym: [0, 'symptom', .6], cause: [1, 'cause', .6], why5: [2, 'five whys', .6], mfg: [3, 'manufacturing', .6],
      w1: [4, 'ask why', .6], w2: [4, 'again', .6], w3: [5, 'past', .6], five: [6, 'five', .6],
      src: [7, 'bmj', .6], src2: [8, 'healthcare', .5], chain: [9, 'single chain', .6, -0.31], over: [10, 'oversimplifies', .5],
      stop: [11, 'should not', .5], p2: [12, 'a slow', .5], br: [12, 'several causes', 1.2], whyL: [13, 'branch', .6, -0.51],
      ill: [14, 'illustration', .5], b1: [14, 'second review', .6], b2: [15, 'documents', .6], b3: [16, 'queue', .6],
      hyp: [17, 'hypothesis', .5, -0.33], ev: [18, 'evidence', .6]
    },
    s05: {
      form: [0, 'hypothesis', .7, -0.52], sub: [1, 'proposed', .6], stamp: [2, 'illustration', .5], r1: [3, 'review stage', .6],
      r2: [4, 'second review', .6], l3: [5, 'confirm', .5], l4: [6, 'refute', .5], r3: [7, 'confirmed', .6],
      ev: [8, 'each stage', .6], r4: [9, 'refuted', .6], r4b: [10, 'quick', .5, -0.43], conf: [11, 'low', .6, -0.43],
      why: [12, 'one conversation', .6], oRef: [13, 'refute', .5], oConf: [14, 'certain', .5], nf: [15, 'never report', .6]
    },
    s06: {
      path: [0, 'starting point', 1.0], base: [1, 'baseline', .6, -0.48], def: [2, 'today', .6, -0.34], ask: [3, 'ask', .6],
      i1: [4, 'time', .6, -0.31], marks: [4, 'every stage', .6], brk: [5, 'payment', .8], i2: [6, 'claim type', .6, -0.35],
      i2b: [7, 'simple', .6], i3: [8, 'recent', .6], pulse: [9, 'guess', .6, 0.31], t1: [10, 'no figure', .6],
      t2: [11, 'collecting', .6], p2: [12, 'without', .5], ba: [12, 'faster', .7, -0.34], q: [13, 'faster than', .6, -0.4]
    },
    s07: {
      gov: [0, 'government', .6], proc: [1, 'different process', .6], date: [2, 'december', .6], team: [3, 'ministry', .6],
      nine: [4, 'nine', .6], june: [5, 'june', .6], p2: [6, 'the team', .45], asm: [6, 'assumed', .6], slow: [7, 'slow', .5],
      found: [8, 'partly', .6, -0.41], f1: [9, 'scale', .6, -0.51], f2: [10, 'main pain point', .6, -0.46],
      ch1: [11, 'fragmented', .5], ch2: [11, 'patchy', .5, 0.33], ch3: [11, 'paperwork', .5], ticks: [12, 'confirmed', .5],
      arr: [13, 'interviews', .8], held: [14, 'held', .5], t1: [15, 'second review', .6], t2: [16, 'waiting', .6]
    },
    s08: {
      i1: [0, 'open questions', .6], why: [1, 'reason', .6], who: [1, 'person', .6], q: [2, 'handling times', .6],
      v1: [3, 'recorded', .6], v2: [4, 'claims system', .6], i2: [5, 'assumptions', .6], warn: [6, 'findings', .5, -0.4],
      p2: [7, 'a stakeholder', .4], person: [7, 'anyone', .6], doc: [8, 'discovery summary', .6, 0.35], s1: [9, 'hypothesis', .6, 0.64],
      s2: [10, 'facts', .6], s3: [11, 'questions', .6], rule: [12, 'trace', .6], ok: [13, 'solid', .5],
      g: [14, 'guess', .5], next: [14, 'next', .6]
    },
    s09: {
      help: [0, 'help', .6], sub: [1, 'process', .6], h1: [2, 'draft', .5], h2: [3, 'gaps', .5], h3: [3, 'summarise', .5],
      h4: [4, 'propose', .5], cant: [5, 'cannot', .6], c2: [6, 'knows nothing', .6], gen: [7, 'fluent list', .6],
      genL: [8, 'common', .6], stop: [9, 'no evidence', .5], take: [10, 'candidate', .6], chk: [11, 'left out', .6, -0.46],
      lock: [12, 'allows', .6], conf: [13, 'confidential', .5, -0.35]
    },
    s10: {
      stack: [0, 'gathered', .7], frame: [0, 'prompt', .6], cap: [1, 'instructions', .6], goal: [2, 'goal', .8],
      gv: [3, 'faster', .6, -0.56], ctx: [4, 'context', .8], f1: [5, 'facts', .5], f2: [5, 'hypothesis', .5],
      f3: [6, 'open questions', .5], f4: [6, 'files', .5], suc: [7, 'success', .8], sv: [8, 'baseline', .6, -0.63],
      slot: [9, 'never told', .6], foot: [10, 'thin prompt', .6], pulse: [11, 'however', .6],
      o1: [12, 'with a', .5], o2: [12, 'evidence', .5], o3: [12, 'baseline', .5], tick: [13, 'before anyone', .5, -0.42]
    }
  };
  window.__SYNC__ = SYNC;

  /* ================================================================== s01 cover: notes that say slow */
  SCENES.s01 = {
    build(h) {
      const s = {};
      s.notes = h.group();
      h.card(430, 540, 540, 560, { r: 18, parent: s.notes });
      h.label('Interview notes', 200, 300, { size: 28, weight: 700, color: C.navy, anchor: 'start', parent: s.notes });
      const rows = [380, 450, 520, 590, 660, 730];
      const slowRows = { 0: 420, 2: 330, 4: 470 };   // row index -> x of the word slow
      rows.forEach((y, i) => {
        if (slowRows[i] !== undefined) {
          const x = slowRows[i];
          h.el('rect', { x: 200, y: y - 7, width: Math.max(0, x - 225), height: 14, rx: 7, fill: C.tint2 }, s.notes);
          h.el('rect', { x: x + 115, y: y - 7, width: Math.max(0, 660 - x - 115), height: 14, rx: 7, fill: C.tint2 }, s.notes);
        } else {
          h.el('rect', { x: 200, y: y - 7, width: i % 2 ? 400 : 460, height: 14, rx: 7, fill: C.tint2 }, s.notes);
        }
      });
      s.slow = Object.keys(slowRows).map(k => {
        const g = h.group(), x = slowRows[k], y = rows[k];
        h.el('rect', { x: x - 10, y: y - 24, width: 110, height: 48, rx: 10, fill: C.tint3 }, g);
        h.label('slow', x + 45, y, { size: 30, weight: 700, color: C.navy, parent: g });
        return g;
      });
      // the claim path: four unknown steps
      s.pathLab = h.label('One claim, step by step', 1260, 300, { size: 28, weight: 700, color: C.navy });
      const X = [960, 1160, 1360, 1560];
      s.steps = X.map(x => tile(h, x, 390, 160, 80, 'Step ?', { size: 26, fill: C.white, stroke: C.blue, sw: 3 }));
      s.links = X.slice(0, 3).map(x => conn(h, `M${x + 84},390 L${x + 112},390`, x + 118, 390, 0, { w: 4, sz: 14 }));
      s.why = pill(h, 1260, 495, 160, 56, 'Why?', { fill: C.blue, size: 28 });
      s.chips = [['What we saw', C.tint1, C.navy], ['What we heard', C.tint1, C.navy], ['A guess we can test', C.navy, C.white]]
        .map(([t, f, col], i) => tile(h, 1160, 640 + i * 100, 440, 72, t, { size: 28, weight: 700, fill: f, color: col, stroke: C.blue, sw: 2, r: 36 }));
      s.arrow = conn(h, 'M1384,840 L1560,840 L1560,446', 1560, 432, -90, { w: 5, color: C.blue, sz: 20 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s01;
      show(h, s.notes, P(h, T, 'notes'), { dy: 20 });
      s.slow.forEach((g, i) => show(h, g, h.seg(T.slow[0], at(h, T.slow[0], T.slow[1], T.slow[3]) + i * 0.12, .5, 'out'), { from: .7 }));
      const pp = P(h, T, 'path');
      show(h, s.pathLab, pp, { dy: 10 });
      s.steps.forEach((g, i) => show(h, g, clamp01(pp * 1.6 - i * 0.2), { dy: 12 }));
      s.links.forEach(c => showConn(h, c, pp));
      show(h, s.why, P(h, T, 'why'), { from: .6 });
      ['saw', 'heard', 'guess'].forEach((k, i) => show(h, s.chips[i], P(h, T, k), { dx: -20 }));
      showConn(h, s.arrow, P(h, T, 'test', 'inOut'));
    }
  };

  /* ================================================================== s02 agenda */
  SCENES.s02 = {
    build(h) {
      const s = {}, Y = [350, 480, 610, 740];
      s.intro = txt(h, 'In this segment we will:', 140, 250, { size: 34, weight: 700, color: C.navy });
      s.spine = h.line('M200,384 L200,840', { w: 6, color: C.tint3 });
      s.n = Y.map((y, i) => numChip(h, 200, y, i + 1));
      s.items = ['Sort the notes into what we saw, were told and assume.',
        'Separate the symptom from its causes, and test the Five Whys.',
        'Write one hypothesis with its evidence and its baseline.',
        'List open questions, use a model with care, and feed a prompt.'].map((t, i) => txt(h, t, 270, Y[i], { size: 34 }));
      s.prompt = pill(h, 200, 868, 200, 52, 'Prompt', { fill: C.blue, size: 26 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s02;
      show(h, s.intro, P(h, T, 'intro'), { dy: 10 });
      s.n.forEach((g, i) => show(h, g, h.seg(T.chips[0], at(h, T.chips[0], T.chips[1], T.chips[3]) + i * 0.12, .5, 'out'), { from: .6 }));
      ['i1', 'i2', 'i3', 'i4'].forEach((k, i) => show(h, s.items[i], P(h, T, k), { dx: -20 }));
      drawIn(h, s.spine, P(h, T, 'spine', 'inOut'));
      show(h, s.prompt, P(h, T, 'prompt'), { dy: 10 });
    }
  };

  /* ================================================================== s03 three kinds of statement */
  SCENES.s03 = {
    build(h) {
      const s = {}, X = [340, 960, 1580];
      s.disc = h.group(); page(h, 130, 245, .6, { parent: s.disc });
      txt(h, 'Discovery notes', 170, 245, { size: 28, weight: 700, color: C.navy, parent: s.disc });
      s.frames = X.map(x => h.card(x, 520, 500, 440, { fill: C.tint1, stroke: C.tint2, shadow: false }));
      const heads = ['Observed', 'Told', 'Assumed'];
      const defs = ['Something we saw or measured ourselves.', 'Something a person who knows the work said.', 'Something treated as true that nobody has checked.'];
      const ex = ['A date we read in a claim file.', 'The chief operating officer says claims are slow.', 'Every claim follows the same path.'];
      s.cols = X.map((x, i) => {
        const g = h.group();
        pill(h, x, 345, 260, 58, heads[i], { parent: g, size: 28 });
        para(h, defs[i], x, 435, 440, { size: 26, anchor: 'middle', parent: g });
        return g;
      });
      s.ex = X.map((x, i) => {
        const g = h.group();
        h.card(x, 600, 440, 120, { r: 16, stroke: C.blue, sw: 2, parent: g });
        para(h, ex[i], x, 600, 400, { size: 26, anchor: 'middle', color: C.navy, weight: 700, parent: g });
        return g;
      });
      s.tag = pill(h, 960, 702, 250, 44, 'Not checked yet.', { fill: C.grey, size: 22 });
      s.trust = h.group();
      h.line('M120,775 L1785,775', { w: 5, color: C.tint3, parent: s.trust });
      head(h, 1800, 775, 0, C.tint3, s.trust, 22);
      txt(h, 'More trust', 120, 808, { size: 24, weight: 600, color: C.grey, parent: s.trust });
      txt(h, 'Less trust', 1800, 808, { size: 24, weight: 600, color: C.grey, anchor: 'end', parent: s.trust });
      s.div = [650, 1270].map(x => h.dotted(`M${x},310 L${x},730`, { w: 5, color: C.tint3 }));
      s.warn = h.group();
      h.dotted('M735,640 L572,640', { w: 5, color: C.grey, parent: s.warn });
      head(h, 566, 640, 180, C.grey, s.warn, 16);
      into(s.warn, h.badge(650, 545, 'warn', 22));
      s.ringT = ring(h, 732, 532, 456, 136, C.navy);
      s.t = h.group();
      h.card(960, 866, 1040, 64, { r: 32, fill: C.white, stroke: C.blue, sw: 3, parent: s.t });
      s.t1 = txt(h, 'Slow is our starting point.', 730, 866, { size: 28, weight: 700, color: C.navy, anchor: 'middle', parent: s.t });
      s.t2 = txt(h, 'Its cause is still unknown.', 1200, 866, { size: 28, weight: 700, color: C.ink, anchor: 'middle', parent: s.t });
      return s;
    },
    update(h, s) {
      const T = SYNC.s03;
      show(h, s.disc, P(h, T, 'disc'), { dx: -16 });
      const fr = P(h, T, 'frames');
      s.frames.forEach((f, i) => show(h, f, clamp01(fr * 1.5 - i * 0.25), { from: .96 }));
      const tr = P(h, T, 'trust', 'inOut');
      show(h, s.trust, tr, { dx: -30, from: 1 });
      ['c1', 'c2', 'c3'].forEach((k, i) => show(h, s.cols[i], P(h, T, k), { dy: 14 }));
      ['e1', 'e2', 'e3'].forEach((k, i) => show(h, s.ex[i], P(h, T, k), { dy: 14 }));
      show(h, s.tag, P(h, T, 'tag'), { dy: 8 });
      s.div.forEach(d => show(h, d, P(h, T, 'div'), { from: 1 }));
      show(h, s.warn, P(h, T, 'warn'), { from: .8 });
      show(h, s.ringT, P(h, T, 'ringT'), { from: 1.04 });
      const t1 = P(h, T, 't1');
      h.set(s.t, { o: t1 });
      show(h, s.t1, t1, { dy: 8 });
      show(h, s.t2, P(h, T, 't2'), { dx: -16 });
    }
  };

  /* ================================================================== s04 a symptom and its possible causes */
  SCENES.s04 = {
    build(h) {
      const s = {};
      s.sym = h.group();
      h.card(290, 520, 340, 170, { stroke: C.blue, sw: 3, parent: s.sym });
      h.label('Symptom', 290, 485, { size: 30, weight: 700, color: C.navy, parent: s.sym });
      h.label('Claims feel slow.', 290, 545, { size: 28, weight: 600, color: C.ink, parent: s.sym });
      into(s.sym, h.badge(455, 440, 'warn', 24));
      // phase 1: one chain of whys
      s.p1 = h.group();
      s.cause = h.group(s.p1);
      h.el('rect', { x: 1480, y: 460, width: 260, height: 120, rx: 20, fill: C.white, stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, s.cause);
      h.label('Cause?', 1610, 520, { size: 30, weight: 700, color: C.grey, parent: s.cause });
      s.why5 = pill(h, 960, 268, 300, 60, 'Five Whys', { parent: s.p1, size: 30 });
      s.mfg = h.label('A questioning habit from manufacturing.', 960, 328, { size: 24, weight: 600, color: C.grey, parent: s.p1 });
      const BX = [690, 960, 1230];
      s.w = BX.map((x, i) => {
        const g = h.group(s.p1);
        const x0 = i === 0 ? 462 : BX[i - 1] + 92;
        h.line(`M${x0},520 L${x - 112},520`, { w: 5, color: C.tint3, parent: g });
        head(h, x - 96, 520, 0, C.tint3, g, 18);
        h.label('Why?', (x0 + x - 96) / 2, 492, { size: 22, weight: 700, color: C.blue, parent: g });
        tile(h, x, 520, 190, 84, 'Answer ' + ['one', 'two', 'three'][i], { size: 22, fill: C.tint1, stroke: C.blue, sw: 2, parent: g });
        if (i === 2) { h.line('M1322,520 L1462,520', { w: 5, color: C.tint3, parent: g }); head(h, 1478, 520, 0, C.tint3, g, 18); }
        return g;
      });
      s.five = h.label('Five is a common starting point.', 960, 640, { size: 26, weight: 600, color: C.ink, parent: s.p1 });
      s.src = h.group(s.p1);
      h.card(960, 770, 760, 110, { stroke: C.tint3, parent: s.src });
      h.label('BMJ Quality and Safety, 2017', 960, 748, { size: 28, weight: 700, color: C.navy, parent: s.src });
      s.src2 = h.label('Root cause analysis in healthcare.', 960, 792, { size: 24, weight: 600, color: C.ink, parent: s.p1 });
      s.chain = ring(h, 590, 462, 740, 116, C.navy, s.p1, 24);
      s.over = h.badge(1330, 462, 'warn', 22); s.p1.appendChild(s.over);
      s.stop = h.group(s.p1); into(s.stop, h.badge(1385, 770, 'stop', 24));
      txt(h, 'Advises against it there.', 1420, 770, { size: 24, weight: 700, color: C.ink, parent: s.stop });
      // phase 2: branches
      s.p2 = h.group();
      const BY = [330, 520, 710];
      s.br = BY.map(y => h.line(`M462,520 C700,520 720,${y} 962,${y}`, { w: 5, color: C.tint3, parent: s.p2 }));
      s.brH = BY.map(y => head(h, 976, y, 0, C.tint3, s.p2, 18));
      s.whyL = BY.map((y, i) => h.label('Why?', 880, y - 32, { size: 22, weight: 700, color: C.blue, parent: s.p2 }));
      s.ill = pill(h, 1270, 238, 220, 48, 'Illustrative', { fill: C.grey, size: 22, parent: s.p2 });
      const bt = ['Wait for a second review', 'Wait for documents from the claimant', 'Queue between teams'];
      s.b = BY.map((y, i) => {
        const g = h.group(s.p2);
        h.card(1270, y, 560, 104, { stroke: C.blue, sw: 2, parent: g });
        para(h, bt[i], 1010, y, 400, { size: 26, weight: 700, color: C.navy, parent: g });
        return g;
      });
      s.hyp = BY.map(y => pill(h, 1660, y, 190, 44, 'Hypothesis', { fill: C.tint2, color: C.navy, size: 22, shadow: false, parent: s.p2 }));
      s.ev = tile(h, 1270, 842, 820, 62, 'Each branch is tested against evidence.', { size: 28, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 2, r: 31, parent: s.p2 });
      s.note = caption(h, 'BMJ Quality and Safety, vol. 26, 2017, on root cause analysis in healthcare. The three causes shown are illustrative.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s04;
      show(h, s.note, h.seg(0, 0, .6, 'out'));
      show(h, s.sym, P(h, T, 'sym'), { dy: 16 });
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.cause, P(h, T, 'cause'), { dx: 20 });
      show(h, s.why5, P(h, T, 'why5'), { dy: 10 });
      show(h, s.mfg, P(h, T, 'mfg'));
      ['w1', 'w2', 'w3'].forEach((k, i) => show(h, s.w[i], P(h, T, k), { dx: -20 }));
      show(h, s.five, P(h, T, 'five'), { dy: 8 });
      show(h, s.src, P(h, T, 'src'), { dy: 12 });
      show(h, s.src2, P(h, T, 'src2'));
      show(h, s.chain, P(h, T, 'chain'), { from: 1.03 });
      show(h, s.over, P(h, T, 'over'), { from: .6 });
      show(h, s.stop, P(h, T, 'stop'), { from: .6 });
      const br = P(h, T, 'br', 'inOut');
      s.br.forEach((p, i) => drawIn(h, p, clamp01(br * 1.3 - i * 0.15)));
      s.brH.forEach((p, i) => h.set(p, { o: clamp01(br * 1.3 - i * 0.15) > .98 ? 1 : 0 }));
      s.whyL.forEach(l => show(h, l, P(h, T, 'whyL')));
      show(h, s.ill, P(h, T, 'ill'), { dy: 8 });
      ['b1', 'b2', 'b3'].forEach((k, i) => show(h, s.b[i], P(h, T, k), { dx: -20 }));
      s.hyp.forEach((g, i) => show(h, g, h.seg(T.hyp[0], at(h, T.hyp[0], T.hyp[1], T.hyp[3]) + i * 0.15, .5, 'out'), { from: .7 }));
      show(h, s.ev, P(h, T, 'ev'), { dy: 10 });
    }
  };

  /* ================================================================== s05 a hypothesis that can be wrong */
  SCENES.s05 = {
    build(h) {
      const s = {}, LX = 190, VX = 470, VW = 820;
      s.form = h.group();
      h.card(740, 515, 1200, 570, { r: 22, stroke: C.blue, sw: 3, parent: s.form });
      txt(h, 'Hypothesis', LX, 275, { size: 36, weight: 700, color: C.navy, parent: s.form });
      s.sub = txt(h, 'A proposed explanation we can test.', LX, 322, { size: 26, weight: 600, color: C.grey });
      s.stamp = pill(h, 1180, 280, 220, 50, 'Illustrative', { fill: C.grey, size: 24 });
      const row = (y, lab) => txt(h, lab, LX, y, { size: 26, weight: 700, color: C.navy });
      s.l1 = row(400, 'Told'); s.v1 = para(h, 'The chief operating officer mentions a review stage.', VX, 400, VW, { size: 26 });
      s.l2 = row(475, 'Proposed cause'); s.v2 = para(h, 'Claims wait for a second review before payment.', VX, 475, VW, { size: 26, weight: 700, color: C.navy });
      s.l3 = row(550, 'Confirmed if'); s.v3 = para(h, 'Claims wait longest at that review.', VX, 550, VW, { size: 26 });
      s.ok = h.badge(1290, 550, 'ok', 22);
      s.l4 = row(635, 'Refuted if'); s.v4 = para(h, 'The long wait sits at another stage.', VX, 620, VW, { size: 26 });
      s.v4b = para(h, 'Or the review is quick.', VX, 655, VW, { size: 26 });
      s.no = h.badge(1290, 635, 'stop', 22);
      s.l5 = row(740, 'Confidence');
      s.meter = [0, 1, 2].map(k => h.el('rect', { x: VX + k * 78, y: 727, width: 70, height: 26, rx: 8, fill: C.white, stroke: C.tint3, 'stroke-width': 3 }));
      s.low = h.el('rect', { x: VX, y: 727, width: 70, height: 26, rx: 8, fill: C.yellow });
      s.lowT = txt(h, 'Low', VX + 250, 740, { size: 26, weight: 700, color: C.ink });
      s.why = txt(h, 'One conversation produced it.', VX + 330, 740, { size: 24, weight: 600, color: C.grey });
      s.oRef = ring(h, 160, 596, 1160, 80, C.navy, undefined, 16);
      s.oConf = ring(h, 160, 702, 1160, 76, C.navy, undefined, 16);
      s.ev = h.group();
      h.card(1620, 550, 340, 120, { stroke: C.blue, sw: 2, parent: s.ev });
      h.label('Evidence needed', 1620, 525, { size: 26, weight: 700, color: C.navy, parent: s.ev });
      h.label('Time at each stage', 1620, 570, { size: 24, weight: 600, color: C.ink, parent: s.ev });
      h.line('M1448,550 L1340,550', { w: 4, color: C.tint3, parent: s.ev });
      s.nf = h.group();
      h.card(740, 865, 520, 62, { r: 31, fill: C.white, stroke: C.yellow, sw: 3, parent: s.nf });
      into(s.nf, h.badge(530, 865, 'warn', 20));
      h.label('Not a finding yet.', 760, 865, { size: 28, weight: 700, color: C.ink, parent: s.nf });
      s.note = caption(h, 'Illustrative hypothesis for teaching. Nothing here is a fact about the insurer.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s05;
      show(h, s.note, h.seg(0, 0, .6, 'out'));
      show(h, s.form, P(h, T, 'form'), { dy: 16, from: .97 });
      show(h, s.sub, P(h, T, 'sub'));
      show(h, s.stamp, P(h, T, 'stamp'), { from: 1.3 });
      const r1 = P(h, T, 'r1'); show(h, s.l1, r1); show(h, s.v1, r1, { dx: -16 });
      const r2 = P(h, T, 'r2'); show(h, s.l2, r2); show(h, s.v2, r2, { dx: -16 });
      show(h, s.l3, P(h, T, 'l3'));
      show(h, s.l4, P(h, T, 'l4'));
      const r3 = P(h, T, 'r3'); show(h, s.v3, r3, { dx: -16 }); show(h, s.ok, r3, { from: .6 });
      show(h, s.ev, P(h, T, 'ev'), { dx: 20 });
      const r4 = P(h, T, 'r4'); show(h, s.v4, r4, { dx: -16 }); show(h, s.no, r4, { from: .6 });
      show(h, s.v4b, P(h, T, 'r4b'), { dx: -16 });
      const c = P(h, T, 'conf');
      show(h, s.l5, c); s.meter.forEach(m => show(h, m, c, { from: 1 }));
      show(h, s.low, P(h, T, 'conf', 'inOut'), { from: 1 }); show(h, s.lowT, c);
      show(h, s.why, P(h, T, 'why'));
      show(h, s.oRef, P(h, T, 'oRef') * gone(h, T, 'oConf'), { from: 1 });
      show(h, s.oConf, P(h, T, 'oConf') * gone(h, T, 'nf'), { from: 1 });
      show(h, s.nf, P(h, T, 'nf'), { dy: 10 });
    }
  };

  /* ================================================================== s06 the baseline we ask for */
  SCENES.s06 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      const X = [300, 680, 1060, 1440], st = ['Reported', 'Assessed', 'Second review', 'Paid'];
      s.path = h.group(s.p1);
      X.forEach((x, i) => {
        tile(h, x, 290, 280, 70, st[i], { size: 26, weight: 700, color: C.navy, fill: C.tint1, stroke: C.blue, sw: 2, parent: s.path });
        if (i < 3) { h.line(`M${x + 144},290 L${x + 220},290`, { w: 4, color: C.tint3, parent: s.path }); head(h, x + 236, 290, 0, C.tint3, s.path, 16); }
      });
      h.label('Illustrative claim path', 1590, 232, { size: 22, weight: 500, color: C.grey, anchor: 'end', parent: s.path });
      s.marks = X.map(x => {
        const g = h.group(s.p1);
        h.label('? days', x, 352, { size: 24, weight: 700, color: C.grey, parent: g });
        return g;
      });
      s.pulse = X.map(x => ring(h, x - 60, 334, 120, 36, C.yellow, s.p1, 12));
      s.brk = h.line('M160,382 L160,392 L1580,392 L1580,382', { w: 4, color: C.navy, parent: s.p1 });
      s.base = pill(h, 290, 455, 260, 60, 'Baseline', { size: 30, parent: s.p1 });
      s.def = txt(h, 'How the process performs today, before any change.', 450, 455, { size: 28, weight: 600, parent: s.p1 });
      s.ask = txt(h, 'Ask the insurer for', 160, 540, { size: 30, weight: 700, color: C.navy, parent: s.p1 });
      const IY = [610, 690, 770];
      const heads = ['Time at each stage', 'Split by claim type', 'A recent period'];
      const bodies = ['How long claims spend at every step, from first report to payment.',
        'Simple and disputed claims rarely move at the same speed.', "Recent months, taken from the insurer's own records."];
      s.ih = IY.map((y, i) => { const g = h.group(s.p1); numChip(h, 190, y, i + 1, { r: 26, size: 24, parent: g }); txt(h, heads[i], 235, y, { size: 28, weight: 700, color: C.navy, parent: g }); return g; });
      s.ib = IY.map((y, i) => txt(h, bodies[i], 610, y, { size: 26, weight: 600, parent: s.p1 }));
      s.t = h.group(s.p1);
      h.card(960, 866, 1500, 64, { r: 32, fill: C.white, stroke: C.blue, sw: 3, parent: s.t });
      s.t1 = txt(h, 'No figure until the records supply one.', 600, 866, { size: 28, weight: 700, color: C.navy, anchor: 'middle', parent: s.t });
      s.t2 = txt(h, 'Missing records are collected first.', 1335, 866, { size: 28, weight: 700, color: C.ink, anchor: 'middle', parent: s.t });
      // phase 2: faster than what?
      s.p2 = h.group();
      s.before = tile(h, 620, 520, 440, 240, ['Before', 'Never measured.'], { size: 32, lh: 60, color: C.navy, fill: C.tint1, stroke: C.tint3, sw: 3, parent: s.p2 });
      s.after = tile(h, 1300, 520, 440, 240, ['After', 'Reported as faster.'], { size: 32, lh: 60, color: C.navy, stroke: C.blue, sw: 3, parent: s.p2 });
      s.arr = conn(h, 'M850,520 L1060,520', 1076, 520, 0, { w: 6, color: C.blue, sz: 22, parent: s.p2 });
      s.q = h.group(s.p2);
      h.label('Faster than what?', 960, 730, { size: 44, weight: 700, color: C.navy, parent: s.q });
      s.qb = h.badge(830, 410, 'warn', 26); s.p2.appendChild(s.qb);
      s.note = caption(h, 'Measures we ask the client for. No figure about the insurer is assumed.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s06;
      show(h, s.note, h.seg(0, 0, .6, 'out'));
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.path, P(h, T, 'path'), { dy: 12 });
      show(h, s.base, P(h, T, 'base'), { from: .7 });
      show(h, s.def, P(h, T, 'def'), { dx: -16 });
      show(h, s.ask, P(h, T, 'ask'), { dy: 8 });
      show(h, s.ih[0], P(h, T, 'i1'), { dx: -16 }); show(h, s.ib[0], P(h, T, 'i1'), { dx: -16 });
      s.marks.forEach((m, i) => show(h, m, h.seg(T.marks[0], at(h, T.marks[0], T.marks[1], T.marks[3]) + i * 0.12, .5, 'out'), { dy: 8 }));
      drawIn(h, s.brk, P(h, T, 'brk', 'inOut'));
      show(h, s.ih[1], P(h, T, 'i2'), { dx: -16 }); show(h, s.ib[1], P(h, T, 'i2b'), { dx: -16 });
      show(h, s.ih[2], P(h, T, 'i3'), { dx: -16 }); show(h, s.ib[2], P(h, T, 'i3'), { dx: -16 });
      const pu = P(h, T, 'pulse', 'lin'), pv = pu > 0 && pu < 1 ? Math.sin(pu * Math.PI) : 0;
      s.pulse.forEach(r => h.set(r, { o: pv }));
      const t1 = P(h, T, 't1'); h.set(s.t, { o: t1 }); show(h, s.t1, t1, { dy: 8 });
      show(h, s.t2, P(h, T, 't2'), { dx: -16 });
      const ba = P(h, T, 'ba');
      show(h, s.before, ba, { dy: 14 }); show(h, s.after, ba, { dy: 14 }); showConn(h, s.arr, P(h, T, 'ba', 'inOut'));
      const q = P(h, T, 'q'); show(h, s.q, q, { from: .6 }); show(h, s.qb, q, { from: .6 });
    }
  };

  /* ================================================================== s07 an assumption tested by discovery */
  SCENES.s07 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.gov = pill(h, 960, 270, 440, 64, 'UK government team', { size: 30, parent: s.p1 });
      s.proc = h.label('Temporary accommodation for households', 960, 350, { size: 28, weight: 600, color: C.grey, parent: s.p1 });
      s.date = pill(h, 960, 440, 340, 56, '11 December 2026', { fill: C.tint2, color: C.navy, size: 28, shadow: false, parent: s.p1 });
      s.team = h.label('Local AI Incubation team, MHCLG', 960, 525, { size: 32, weight: 700, color: C.navy, parent: s.p1 });
      s.nine = h.group(s.p1);
      h.label('9', 700, 650, { size: 96, weight: 700, color: C.blue, parent: s.nine });
      txt(h, 'local housing authorities', 770, 655, { size: 34, weight: 700, color: C.ink, parent: s.nine });
      s.june = tile(h, 960, 790, 760, 64, 'Interviews and a survey, June and July 2026', { size: 28, fill: C.tint1, stroke: C.tint3, r: 32, parent: s.p1 });
      // phase 2: assumed and found
      s.p2 = h.group();
      s.asm = h.group(s.p2);
      h.card(470, 400, 680, 240, { stroke: C.tint3, sw: 3, parent: s.asm });
      h.label('Assumed', 470, 315, { size: 32, weight: 700, color: C.navy, parent: s.asm });
      para(h, 'Matching a household to a property was the slow, error-prone step.', 470, 405, 600, { size: 28, anchor: 'middle', parent: s.asm });
      s.slow = pill(h, 470, 485, 220, 44, 'Slow step?', { fill: C.tint2, color: C.navy, size: 22, shadow: false, parent: s.p2 });
      s.found = h.group(s.p2);
      h.card(1390, 400, 680, 240, { stroke: C.blue, sw: 3, parent: s.found });
      h.label('Found', 1390, 315, { size: 32, weight: 700, color: C.navy, parent: s.found });
      s.mBg = h.el('rect', { x: 1110, y: 345, width: 300, height: 24, rx: 12, fill: C.tint1, stroke: C.tint3, 'stroke-width': 2 }, s.p2);
      s.mFill = h.el('rect', { x: 1110, y: 345, width: 150, height: 24, rx: 12, fill: C.blue }, s.p2);
      s.mLab = txt(h, 'Partly held', 1430, 357, { size: 24, weight: 700, color: C.blue, parent: s.p2 });
      s.f1 = h.label('Matching was slow mainly at scale.', 1390, 420, { size: 28, weight: 600, color: C.ink, parent: s.p2 });
      s.f2 = h.label('For many authorities, not the main pain point.', 1390, 470, { size: 24, weight: 600, color: C.grey, parent: s.p2 });
      s.arr = h.group(s.p2);
      h.line('M818,400 L1028,400', { w: 6, color: C.blue, parent: s.arr }); head(h, 1046, 400, 0, C.blue, s.arr, 22);
      h.label('Interviews', 930, 368, { size: 24, weight: 700, color: C.blue, parent: s.arr });
      s.held = ring(h, 1104, 339, 162, 36, C.navy, s.p2, 16);
      s.obs = h.label('Confirmed obstacles', 960, 600, { size: 26, weight: 700, color: C.navy, parent: s.p2 });
      const CX = [440, 960, 1480], ct = ['Fragmented systems', 'Patchy property data', 'Heavy paperwork'];
      s.ch = CX.map((x, i) => tile(h, x, 665, 460, 64, ct[i], { size: 28, weight: 700, color: C.ink, fill: C.white, stroke: C.blue, sw: 2, r: 32, dx: 18, parent: s.p2 }));
      s.tk = CX.map(x => { const b = h.badge(x - 190, 665, 'ok', 20); s.p2.appendChild(b); return b; });
      s.t = h.group(s.p2);
      h.card(960, 808, 1240, 112, { r: 26, fill: C.tint1, stroke: C.blue, sw: 3, parent: s.t });
      s.t1 = h.label("The insurer's second review", 960, 786, { size: 30, weight: 700, color: C.navy, parent: s.t });
      s.t2 = h.label('is a reasonable guess still waiting for evidence.', 960, 830, { size: 28, weight: 600, color: C.ink, parent: s.t });
      s.note = caption(h, 'MHCLG digital blog, Local AI Incubation team, 11 December 2026. Nine local housing authorities, June and July 2026.');
      return s;
    },
    update(h, s) {
      const T = SYNC.s07;
      show(h, s.note, h.seg(0, 0, .6, 'out'));
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.gov, P(h, T, 'gov'), { dy: 10 });
      show(h, s.proc, P(h, T, 'proc'));
      show(h, s.date, P(h, T, 'date'), { dy: 10 });
      show(h, s.team, P(h, T, 'team'));
      show(h, s.nine, P(h, T, 'nine'), { from: .8 });
      show(h, s.june, P(h, T, 'june'), { dy: 10 });
      show(h, s.asm, P(h, T, 'asm'), { dx: -20 });
      show(h, s.slow, P(h, T, 'slow'), { from: .7 });
      const f = P(h, T, 'found');
      show(h, s.found, f, { dx: 20 }); show(h, s.mBg, f, { from: 1 }); show(h, s.mLab, f);
      const fw = P(h, T, 'found', 'inOut');
      s.mFill.setAttribute('width', Math.max(0, 150 * fw)); h.set(s.mFill, { o: fw > .001 ? 1 : 0 });
      show(h, s.f1, P(h, T, 'f1'), { dy: 8 });
      show(h, s.f2, P(h, T, 'f2'), { dy: 8 });
      const c1 = P(h, T, 'ch1');
      show(h, s.obs, c1);
      ['ch1', 'ch2', 'ch3'].forEach((k, i) => show(h, s.ch[i], P(h, T, k), { dy: 12 }));
      const tk = P(h, T, 'ticks');
      s.tk.forEach((b, i) => show(h, b, clamp01(tk * 1.6 - i * 0.25), { from: .5 }));
      show(h, s.arr, P(h, T, 'arr'), { dx: -20 });
      show(h, s.held, P(h, T, 'held'), { from: 1.1 });
      const t1 = P(h, T, 't1'); show(h, s.t, t1, { dy: 10 });
      h.set(s.t2, { o: P(h, T, 't2') });
    }
  };

  /* ================================================================== s08 what we do not know yet */
  SCENES.s08 = {
    build(h) {
      const s = {};
      s.p1 = h.group();
      s.i1 = h.group(s.p1); numChip(h, 170, 270, 1, { parent: s.i1 }); txt(h, 'Open questions', 220, 270, { size: 32, weight: 700, color: C.navy, parent: s.i1 });
      s.qcard = h.card(820, 450, 1300, 220, { stroke: C.blue, sw: 2, parent: s.p1 });
      s.q = txt(h, 'Are handling times recorded at every stage?', 210, 385, { size: 30, weight: 700, color: C.ink, parent: s.p1 });
      s.why = txt(h, 'Why it matters', 210, 455, { size: 26, weight: 700, color: C.blue, parent: s.p1 });
      s.who = txt(h, 'Who can answer', 210, 515, { size: 26, weight: 700, color: C.blue, parent: s.p1 });
      s.v1 = txt(h, 'The baseline depends on it.', 470, 455, { size: 26, weight: 600, parent: s.p1 });
      s.v2 = txt(h, 'Whoever runs the claims system.', 470, 515, { size: 26, weight: 600, parent: s.p1 });
      s.i2 = h.group(s.p1);
      numChip(h, 170, 640, 2, { parent: s.i2 }); txt(h, 'Assumptions', 220, 640, { size: 32, weight: 700, color: C.navy, parent: s.i2 });
      h.card(820, 735, 1300, 88, { stroke: C.tint3, sw: 2, parent: s.i2 });
      txt(h, 'Every claim follows the same path.', 210, 735, { size: 28, weight: 600, parent: s.i2 });
      pill(h, 1300, 735, 220, 46, 'Assumption', { fill: C.grey, size: 22, parent: s.i2 });
      s.warn = h.badge(1440, 735, 'warn', 24); s.p1.appendChild(s.warn);
      // phase 2: a summary a stakeholder can rely on
      s.p2 = h.group();
      s.i3 = h.group(s.p2); numChip(h, 170, 270, 3, { parent: s.i3 }); txt(h, 'A summary to rely on', 220, 270, { size: 32, weight: 700, color: C.navy, parent: s.i3 });
      s.person = h.group(s.p2); h.person(360, 520, 1.2, { parent: s.person });
      h.label('Stakeholder', 360, 655, { size: 28, weight: 700, color: C.navy, parent: s.person });
      s.doc = h.group(s.p2);
      h.card(1050, 530, 760, 400, { r: 20, stroke: C.blue, sw: 3, parent: s.doc });
      h.line('M660,530 L470,530', { w: 5, color: C.blue, parent: s.doc }); head(h, 452, 530, 180, C.blue, s.doc, 20);
      h.label('Discovery summary', 1050, 375, { size: 30, weight: 700, color: C.navy, parent: s.doc });
      const SY = [450, 550, 650], sec = ['Hypothesis, confidence, evidence', 'Verified facts', 'Open questions'];
      s.sec = SY.map((y, i) => tile(h, 1030, y, 640, 76, sec[i], { size: 28, weight: 700, color: C.ink, fill: C.tint1, stroke: C.tint3, sw: 2, r: 16, parent: s.p2 }));
      s.ok = h.badge(1385, 550, 'ok', 22); s.p2.appendChild(s.ok);
      s.g = h.badge(1385, 450, 'warn', 22); s.p2.appendChild(s.g);
      s.next = h.group(s.p2);
      h.line('M1440,650 L1530,650', { w: 5, color: C.blue, parent: s.next }); head(h, 1548, 650, 0, C.blue, s.next, 18);
      txt(h, 'Next', 1562, 650, { size: 26, weight: 700, color: C.blue, parent: s.next });
      s.rule = h.label('Every line traces to a person, a file or a measurement.', 960, 850, { size: 30, weight: 700, color: C.navy, parent: s.p2 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s08;
      h.set(s.p1, { o: gone(h, T, 'p2') });
      show(h, s.i1, P(h, T, 'i1'), { dx: -16 });
      const w = P(h, T, 'why');
      show(h, s.qcard, w, { from: .98 }); show(h, s.why, w, { dx: -12 });
      show(h, s.who, P(h, T, 'who'), { dx: -12 });
      show(h, s.q, P(h, T, 'q'), { dy: 8 });
      show(h, s.v1, P(h, T, 'v1'), { dx: -12 });
      show(h, s.v2, P(h, T, 'v2'), { dx: -12 });
      show(h, s.i2, P(h, T, 'i2'), { dy: 12 });
      show(h, s.warn, P(h, T, 'warn'), { from: .6 });
      show(h, s.i3, P(h, T, 'person'), { dx: -16 });
      show(h, s.person, P(h, T, 'person'), { dy: 14 });
      show(h, s.doc, P(h, T, 'doc'), { dy: 14, from: .97 });
      ['s1', 's2', 's3'].forEach((k, i) => show(h, s.sec[i], P(h, T, k), { dx: -16 }));
      show(h, s.rule, P(h, T, 'rule'), { dy: 8 });
      show(h, s.ok, P(h, T, 'ok'), { from: .6 });
      show(h, s.g, P(h, T, 'g'), { from: .6 });
      show(h, s.next, P(h, T, 'next'), { dx: -16 });
    }
  };

  /* ================================================================== s09 where a language model helps */
  SCENES.s09 = {
    build(h) {
      const s = {};
      s.bot = h.group(); h.bot(960, 330, .8, { parent: s.bot });
      h.label('Language model', 960, 420, { size: 22, weight: 700, color: C.navy, parent: s.bot });
      s.help = h.group();
      h.card(500, 470, 700, 440, { stroke: C.blue, sw: 3, parent: s.help });
      h.label('Helps', 500, 290, { size: 32, weight: 700, color: C.navy, parent: s.help });
      s.sub = h.label('Preparing and processing', 500, 335, { size: 24, weight: 600, color: C.grey });
      const hi = ['Drafts questions for us to edit.', 'Points out gaps in our notes.', 'Summarises a transcript.', 'Suggests hypotheses to test.'];
      s.h = hi.map((t, i) => { const g = h.group(); h.circle(200, 405 + i * 65, 8, { fill: C.blue, parent: g }); txt(h, t, 225, 405 + i * 65, { size: 28, weight: 600, parent: g }); return g; });
      s.cant = h.group();
      h.card(1420, 405, 700, 310, { stroke: C.tint3, sw: 3, parent: s.cant });
      h.label('Cannot', 1420, 290, { size: 32, weight: 700, color: C.navy, parent: s.cant });
      para(h, 'It cannot hold the conversations for us.', 1110, 365, 620, { size: 28, parent: s.cant });
      s.c2 = para(h, 'It knows this insurer only through what we give it.', 1110, 465, 620, { size: 28 });
      s.gen = h.group();
      h.card(1420, 665, 700, 150, { stroke: C.tint3, sw: 2, fill: C.tint1, parent: s.gen });
      h.label('Common causes, in general', 1420, 620, { size: 26, weight: 700, color: C.grey, parent: s.gen });
      s.genL = h.group();
      [0, 1, 2].forEach(k => h.el('rect', { x: 1150, y: 655 + k * 28, width: [420, 360, 300][k], height: 12, rx: 6, fill: C.tint3 }, s.genL));
      s.stop = h.badge(1745, 600, 'stop', 26);
      s.chk = pill(h, 500, 745, 460, 52, 'Check what was left out', { fill: C.tint2, color: C.navy, size: 24, shadow: false });
      s.take = h.group();
      h.card(960, 860, 1680, 72, { r: 36, fill: C.white, stroke: C.blue, sw: 3, parent: s.take });
      txt(h, 'Every suggestion is a candidate to test, and client material needs permission to send.', 990, 860, { size: 28, weight: 700, color: C.navy, anchor: 'middle', parent: s.take });
      s.lock = padlock(h, 178, 858, .7);
      s.lockR = h.el('circle', { cx: 178, cy: 858, r: 34, fill: 'none', stroke: C.navy, 'stroke-width': 4 });
      return s;
    },
    update(h, s) {
      const T = SYNC.s09;
      const hp = P(h, T, 'help');
      show(h, s.bot, hp, { from: .8 }); show(h, s.help, hp, { dy: 14, from: .97 });
      show(h, s.sub, P(h, T, 'sub'));
      ['h1', 'h2', 'h3', 'h4'].forEach((k, i) => show(h, s.h[i], P(h, T, k), { dx: -16 }));
      show(h, s.cant, P(h, T, 'cant'), { dy: 14, from: .97 });
      show(h, s.c2, P(h, T, 'c2'), { dx: -16 });
      show(h, s.gen, P(h, T, 'gen'), { dy: 12 });
      show(h, s.genL, P(h, T, 'genL'), { from: 1 });
      show(h, s.stop, P(h, T, 'stop'), { from: .6 });
      show(h, s.take, P(h, T, 'take'), { dy: 10 });
      show(h, s.chk, P(h, T, 'chk'), { dy: 8 });
      show(h, s.lock, P(h, T, 'lock'), { from: .6 });
      show(h, s.lockR, P(h, T, 'conf'), { from: 1.2 });
    }
  };

  /* ================================================================== s10 discovery answers become a prompt */
  SCENES.s10 = {
    build(h) {
      const s = {};
      const SY = [330, 430, 530, 630], st = ['Interview notes', 'Hypothesis', 'Baseline request', 'Open questions'];
      s.stack = SY.map((y, i) => { const g = h.group(); page(h, 150, y, .55, { parent: g }); tile(h, 320, y, 290, 70, st[i], { size: 24, weight: 700, color: C.navy, fill: C.tint1, stroke: C.tint3, sw: 2, r: 16, parent: g }); return g; });
      s.frame = h.card(1330, 490, 880, 560, { r: 22, stroke: C.blue, sw: 4 });
      s.cap = h.label('Instructions to a model', 1330, 250, { size: 26, weight: 700, color: C.grey });
      const box = (cy, hh) => h.el('rect', { x: 920, y: cy - hh / 2, width: 820, height: hh, rx: 16, fill: C.tint1, stroke: C.tint2, 'stroke-width': 2 });
      s.gBox = box(335, 100); s.cBox = box(500, 190); s.sBox = box(670, 100);
      s.gH = txt(h, 'Goal', 950, 335, { size: 30, weight: 700, color: C.navy });
      s.gV = txt(h, 'Claims that move faster.', 1130, 335, { size: 28, weight: 600 });
      s.cH = txt(h, 'Context', 950, 440, { size: 30, weight: 700, color: C.navy });
      const CH = [[1180, 490, 'Verified facts'], [1530, 490, 'Hypothesis, low confidence'], [1180, 550, 'Open questions'], [1530, 550, 'Relevant files']];
      s.chips = CH.map(([x, y, t]) => pill(h, x, y, x === 1180 ? 300 : 370, 46, t, { fill: C.white, color: C.navy, stroke: C.blue, size: 22, shadow: false }));
      s.sH = txt(h, 'Success', 950, 670, { size: 30, weight: 700, color: C.navy });
      s.sV = txt(h, 'Measured against the baseline.', 1130, 670, { size: 28, weight: 600 });
      s.brace = h.line('M478,300 L505,300 L505,660 L478,660', { w: 5, color: C.blue });
      const arr = (y0, y1) => conn(h, `M505,${y0} C700,${y0} 700,${y1} 896,${y1}`, 912, y1, 0, { w: 5, color: C.blue, sz: 18 });
      s.aG = arr(335, 335); s.aC = arr(480, 500); s.aS = arr(625, 670);
      s.slot = h.group();
      h.el('rect', { x: 1080, y: 790, width: 500, height: 50, rx: 14, fill: 'none', stroke: C.grey, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, s.slot);
      h.label('What the client never told us', 1330, 815, { size: 22, weight: 600, color: C.grey, parent: s.slot });
      s.slotP = ring(h, 1074, 784, 512, 62, C.yellow, undefined, 16);
      s.foot = h.label('A thin interview produces a thin prompt.', 1330, 880, { size: 28, weight: 700, color: C.navy });
      s.o = [[335, 100], [500, 190], [670, 100]].map(([cy, hh]) => ring(h, 914, cy - hh / 2 - 6, 832, hh + 12, C.blue, undefined, 20));
      s.tick = h.badge(1770, 215, 'ok', 28);
      return s;
    },
    update(h, s) {
      const T = SYNC.s10;
      s.stack.forEach((g, i) => show(h, g, h.seg(T.stack[0], at(h, T.stack[0], T.stack[1], T.stack[3]) + i * 0.12, .6, 'out'), { dx: -20 }));
      drawIn(h, s.brace, P(h, T, 'stack', 'inOut'));
      const fr = P(h, T, 'frame');
      show(h, s.frame, fr, { from: .97 });
      [s.gBox, s.cBox, s.sBox].forEach(b => show(h, b, fr, { from: 1 }));
      show(h, s.cap, P(h, T, 'cap'));
      showConn(h, s.aG, P(h, T, 'goal', 'inOut')); show(h, s.gH, P(h, T, 'goal'));
      show(h, s.gV, P(h, T, 'gv'), { dx: -12 });
      showConn(h, s.aC, P(h, T, 'ctx', 'inOut')); show(h, s.cH, P(h, T, 'ctx'));
      ['f1', 'f2', 'f3', 'f4'].forEach((k, i) => show(h, s.chips[i], P(h, T, k), { dy: 8 }));
      showConn(h, s.aS, P(h, T, 'suc', 'inOut')); show(h, s.sH, P(h, T, 'suc'));
      show(h, s.sV, P(h, T, 'sv'), { dx: -12 });
      show(h, s.slot, P(h, T, 'slot'), { dy: 8 });
      show(h, s.foot, P(h, T, 'foot'), { dy: 8 });
      const pu = P(h, T, 'pulse', 'lin');
      h.set(s.slotP, { o: pu > 0 && pu < 1 ? Math.sin(pu * Math.PI) : 0 });
      ['o1', 'o2', 'o3'].forEach((k, i) => show(h, s.o[i], P(h, T, k), { from: 1 }));
      show(h, s.tick, P(h, T, 'tick'), { from: .6 });
    }
  };
})();
