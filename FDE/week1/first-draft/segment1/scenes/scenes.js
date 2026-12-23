/* Week 1, Video 1: Tokens, Context Windows and Long Documents. FIRST DRAFT, not approved.
 *
 * Structure of this file (the pilot standard other Week 1 videos can copy):
 *   1. FDE KIT v1: colour roles, timing helpers (when / at), the Stage (declarative reveal tracks) and the diagram
 *      components (box, pill, token, windowBar, growBar, arrow, bracket, tick, srcTag, checkRow). Copy this block as is.
 *   2. One scene() per scene. Each scene builds every element at its final place, registers a reveal track per
 *      element with st.add(el, {in, out, dim}) and the Stage sets every animated property on every update.
 *
 * Timing: at(cueIndex, 'phrase', delaySeconds) names the moment a phrase inside a cue is spoken (measured word
 * boundaries once voiced). Nothing appears before its phrase and old items fade fully out before new ones fade in.
 * Colours come only from GL.C. Navy = instructions and primary steps, blue = the document, light blue = the reply,
 * tint blocks = tokens, white/tint1 with a soft border = supporting items; red, green, yellow only for stop, success, warning.
 */
(function () {
  const C = GL.C, clamp = GL.clamp, lerp = GL.lerp;

  /* ================================================================= FDE KIT v1: START */
  const KIND = {
    main:    { fill: C.navy,  stroke: C.navy,   text: C.white },
    doc:     { fill: C.blue,  stroke: C.blue,   text: C.white },
    reply:   { fill: C.tint3, stroke: C.tint3,  text: C.ink },
    token:   { fill: C.tint2, stroke: C.navy,   text: C.ink },
    support: { fill: C.tint1, stroke: C.tint3,  text: C.ink },
    ghost:   { fill: C.white, stroke: C.tint3,  text: C.ink },
    ok:      { fill: C.white, stroke: C.green,  text: C.ink },
    warn:    { fill: C.white, stroke: C.yellow, text: C.ink },
    stop:    { fill: C.white, stroke: C.red,    text: C.ink }
  };
  const tw = (s, size, weight) => String(s).length * size * ((weight || 600) >= 700 ? 0.68 : 0.62);

  /* at(): a moment inside a cue. Returns [cue, phrase, delay]. */
  const at = (i, phrase, delay) => [i, phrase === undefined ? null : phrase, delay || 0];

  /* when(): nominal seconds into cue i at which `phrase` is spoken, from the cue's caption frames (measured once voiced). */
  function when(h, i, phrase) {
    if (i < 0 || !phrase) return 0;
    const c = h.cue(i), q = c && c.q;
    if (!q || !q.text) return 0;
    const k = q.text.toLowerCase().indexOf(String(phrase).toLowerCase());
    if (k < 0) return 0;
    const span = Math.max(0.01, c.end - c.start);
    let frac = k / q.text.length;
    if (q.frames && q.frames.length) {
      let pos = 0;
      for (const f of q.frames) {
        const L = f.text.length;
        if (k <= pos + L) { frac = f.f0 + (f.f1 - f.f0) * clamp((k - pos) / Math.max(1, L)); break; }
        pos += L + 1;
      }
    }
    return Math.max(0, frac * span - 0.1) * (c.speed || 1);
  }
  const clock = (h, a, d, e) => h.seg(a[0], when(h, a[0], a[1]) + (a[2] || 0), d, e || 'inOut');

  /* Stage: one reveal track per element. spec = { in, out, dim:[[cue,phrase,level,delay]], dur, outDur, dx, dy, s0, still, max }.
   * An element with setP(p) grows with the reveal (bars, arrows, drawn paths). Every property is set on every run(). */
  function stage(h) {
    const items = [];
    return {
      add(el, sp) { items.push({ el, sp: sp || {} }); return el; },
      run() {
        for (const { el, sp } of items) {
          const inn = sp.in || [-1, null, 0.1];
          const pin = clock(h, inn, sp.dur || 0.5, 'out');
          const pout = sp.out ? clock(h, sp.out, sp.outDur || 0.4, 'inOut') : 0;
          let dim = 1;
          if (sp.dim) for (const d of sp.dim) dim = lerp(dim, d[2], h.seg(d[0], when(h, d[0], d[1]) + (d[3] || 0), 0.5, 'inOut'));
          if (el.setP) el.setP(pin);
          const o = (sp.max === undefined ? 1 : sp.max) * (el.setP ? (pin > 0.001 ? 1 : 0) : pin) * (1 - pout) * dim;
          const s0 = sp.s0 === undefined ? 0.96 : sp.s0;
          h.set(el, sp.still ? { o } : { o, x: (sp.dx || 0) * (1 - pin), y: (sp.dy === undefined ? 14 : sp.dy) * (1 - pin), s: s0 + (1 - s0) * pin });
        }
      }
    };
  }
  const M = (a, b) => Object.assign({}, a, b);

  /* Scene wrapper: fn(h, st) builds and registers tracks; it may return a tick() for custom per-frame work. */
  function scene(fn) {
    return {
      build(h) { const st = stage(h); const tick = fn(h, st) || null; return { st, tick }; },
      update(h, s) { s.st.run(); if (s.tick) s.tick(); }
    };
  }

  /* box: rounded rectangle with centred text (string or array of lines). kinds in KIND. */
  function box(h, cx, cy, w, hh, text, kind, o) {
    o = o || {};
    const k = KIND[kind || 'support'], gr = h.group();
    const r = h.card(cx, cy, w, hh, { r: o.r === undefined ? 22 : o.r, fill: o.fill || k.fill, stroke: o.stroke || k.stroke, sw: o.sw || 2, shadow: o.shadow === undefined ? (kind === 'main' || kind === 'doc') : o.shadow, parent: gr });
    if (o.dashed) r.setAttribute('stroke-dasharray', '12 9');
    const lines = Array.isArray(text) ? text : [text], size = o.size || 30, lh = size * 1.3;
    lines.forEach((s, i) => h.label(s, cx, cy + (i - (lines.length - 1) / 2) * lh, { size, weight: o.weight || 700, color: o.color || k.text, parent: gr }));
    return gr;
  }
  function pill(h, cx, cy, text, kind, o) {
    o = o || {};
    const size = o.size || 28, hh = o.h || size + 30, w = o.w || tw(text, size, o.weight || 700) + 56;
    return box(h, cx, cy, w, hh, text, kind, M({ r: hh / 2, size, shadow: false }, o));
  }
  /* source tag: a small ghost pill that names a dated source on screen. */
  const srcTag = (h, cx, cy, text, o) => pill(h, cx, cy, text, 'ghost', M({ size: 28, weight: 600, dashed: true }, o));

  /* token block: left edge at x, vertical centre cy. Returns { g, w }. */
  function tokenBlock(h, x, cy, text, o) {
    o = o || {};
    const size = o.size || 30, w = Math.max(56, text.length * size * 0.62 + 34);
    return { g: box(h, x + w / 2, cy, w, o.h || 68, text, o.kind || 'token', { size, r: 14, shadow: false, sw: 3, weight: 600 }), w };
  }
  /* a row of token blocks registered on the stage one after another. */
  function tokenRow(h, st, x0, cy, toks, inSpec, gap, extra) {
    let x = x0;
    toks.forEach((t, k) => {
      const b = tokenBlock(h, x, cy, t);
      st.add(b.g, M(M(inSpec, { in: [inSpec.in[0], inSpec.in[1], (inSpec.in[2] || 0) + k * gap], dy: 14 }), extra || {}));
      x += b.w + 14;
    });
    return x;
  }

  /* windowBar: one outline with regions given as fractions of its width. Each region group grows with setP. */
  function windowBar(h, x, cy, w, hh, regions) {
    const gr = h.group(), top = cy - hh / 2;
    const outline = h.el('rect', { x, y: top, width: w, height: hh, rx: 22, fill: C.white, stroke: C.navy, 'stroke-width': 5 }, gr);
    const reg = {};
    for (const r of regions) {
      const k = KIND[r.kind] || KIND.support, g2 = h.group(gr);
      const rx = x + r.a * w + 6, rw = (r.b - r.a) * w - 12;
      const rect = h.el('rect', { x: rx, y: top + 8, width: rw, height: hh - 16, rx: 14, fill: k.fill, stroke: r.dashed ? C.navy : k.stroke, 'stroke-width': r.dashed ? 3 : 2 }, g2);
      if (r.dashed) rect.setAttribute('stroke-dasharray', '12 9');
      const lab = r.label ? h.label(r.label, rx + rw / 2, cy, { size: r.size || 30, weight: 700, color: k.text, parent: g2 }) : null;
      g2.setP = p => { rect.setAttribute('width', Math.max(0.01, rw * p)); if (lab) lab.style.opacity = clamp((p - 0.7) / 0.3); };
      reg[r.key] = g2;
    }
    return { outline, reg };
  }
  /* register a windowBar: perRegion = { key: stageSpec }, all = spec merged into every part (dim, out). */
  function addBar(st, bar, perRegion, all) {
    st.add(bar.outline, M(M({ still: true }, all), perRegion.outline));
    for (const key in bar.reg) st.add(bar.reg[key], M(M({ still: true }, all), perRegion[key]));
  }
  /* growBar: a labelled bar that grows to the right with its reveal. */
  function growBar(h, x, cy, w, hh, kind, label, o) {
    o = o || {};
    const k = KIND[kind], gr = h.group();
    const rect = h.el('rect', { x, y: cy - hh / 2, width: w, height: hh, rx: o.r === undefined ? 12 : o.r, fill: o.fill || k.fill, stroke: o.stroke || k.stroke, 'stroke-width': o.sw || 3 }, gr);
    const lab = label ? h.label(label, x + w / 2, cy, { size: o.size || 30, weight: 700, color: k.text, parent: gr }) : null;
    gr.setP = p => { rect.setAttribute('width', Math.max(0.01, w * p)); if (lab) lab.style.opacity = clamp((p - 0.7) / 0.3); };
    return gr;
  }
  /* arrow: shaft and head that grow from (x1,y1) to (x2,y2). Always points the way work or information moves. */
  function arrow(h, x1, y1, x2, y2, o) {
    o = o || {};
    const col = o.color || C.navy, sw = o.w || 8, hl = o.head || 28, gr = h.group();
    const ln = h.el('line', { x1, y1, x2: x1, y2: y1, stroke: col, 'stroke-width': sw, 'stroke-linecap': 'butt' }, gr);
    const hd = h.el('polygon', { points: '0,0 0,0 0,0', fill: col }, gr);
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    gr.setP = p => {
      const d = L * p, hc = Math.min(hl, d), sh = Math.max(0, d - hc), tx = x1 + ux * d, ty = y1 + uy * d, bx = tx - ux * hc, by = ty - uy * hc, nx = -uy * hc * 0.55, ny = ux * hc * 0.55;
      ln.setAttribute('x2', x1 + ux * sh); ln.setAttribute('y2', y1 + uy * sh);
      hd.setAttribute('points', p < 0.02 ? '0,0 0,0 0,0' : `${tx},${ty} ${bx + nx},${by + ny} ${bx - nx},${by - ny}`);
    };
    return gr;
  }
  /* bracket: dir 1 puts the ticks below the line (bracket above a thing), -1 puts them above (bracket below a thing). */
  function bracket(h, x1, x2, y, dir, o) {
    const gr = h.group();
    h.el('path', { d: `M${x1},${y + dir * 18} L${x1},${y} L${x2},${y} L${x2},${y + dir * 18}`, fill: 'none', stroke: (o && o.color) || C.navy, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gr);
    return gr;
  }
  /* tick: a status badge with a short label to its right (kind ok | warn | stop). */
  function tick(h, cx, cy, text, kind, o) {
    o = o || {};
    const size = o.size || 30, gr = h.group();
    gr.appendChild(h.badge(cx, cy, kind || 'ok', o.r || 24));
    h.label(text, cx + (o.r || 24) + 14, cy, { size, weight: 600, color: C.ink, anchor: 'start', parent: gr });
    return gr;
  }
  /* checkRow: numbered row card. idle = white card, lit = tint card with navy border (revealed when the condition is named),
   * content = number, label and sub label (drawn once, always on top). Returns the three parts so each gets its own track. */
  function checkRow(h, x, cy, w, hh, n, label, sub) {
    const idle = h.group(), lit = h.group(), content = h.group(), cx = x + w / 2;
    h.card(cx, cy, w, hh, { r: 20, fill: C.white, stroke: C.tint3, sw: 3, shadow: false, parent: idle });
    h.card(cx, cy, w, hh, { r: 20, fill: C.tint1, stroke: C.navy, sw: 4, shadow: false, parent: lit });
    h.circle(x + 52, cy, 30, { fill: C.tint3, parent: content });
    h.label(String(n), x + 52, cy + 1, { size: 32, weight: 700, color: C.navy, parent: content });
    h.label(label, x + 106, cy - (sub ? 16 : 0), { size: 32, weight: 700, color: C.ink, anchor: 'start', parent: content });
    if (sub) h.label(sub, x + 106, cy + 22, { size: 28, weight: 600, color: C.ink, anchor: 'start', parent: content });
    return { idle, lit, content };
  }
  /* ================================================================= FDE KIT v1: END */


  /* ============================================================================ s01 */
  SCENES.s01 = scene((h, st) => {
    const BX = 300, BW = 1320, CY = 560, HH = 140;
    const bar = windowBar(h, BX, CY, BW, HH, [
      { key: 'ins', a: 0, b: 0.19, kind: 'main', label: 'Instructions', size: 28 },
      { key: 'doc', a: 0.19, b: 0.70, kind: 'doc', label: 'Document and question' },
      { key: 'rep', a: 0.70, b: 0.92, kind: 'reply', label: 'Reply' }]);
    const gone = { out: at(4, null, 0) };
    addBar(st, bar, {
      outline: { in: at(0, null, 0.4) },
      ins: { in: at(2, 'the instructions we write') },
      doc: { in: at(2, 'the document and question', 0) },
      rep: { in: at(2, 'the reply the model generates') }
    }, { dim: [[4, null, 0.5]] });
    const top = bracket(h, BX, BX + BW, 450, 1);
    st.add(top, { in: at(0, null, 0.5), still: true, dim: [[4, null, 0.5]] });
    st.add(pill(h, 960, 405, 'One request', 'main', { size: 32 }), { in: at(0, null, 0.7), dim: [[4, null, 0.5]] });
    st.add(pill(h, 960, 270, 'Three parts, one allowance', 'support', { size: 32, stroke: C.navy, sw: 3 }), { in: at(2, null, 0.3), out: at(3, null, 0) });
    st.add(pill(h, 960, 270, 'Our choice, after permission', 'support', { size: 32, stroke: C.navy, sw: 3 }), { in: at(3, null, 0.3), out: at(4, null, 0) });

    st.add(arrow(h, 100, CY, 296, CY, { w: 9 }), { in: at(1, 'one request in'), dur: 0.7, still: true, dim: [[4, null, 0.5]] });
    st.add(h.label('Request', 198, 508, { size: 30, weight: 700, color: C.navy }), { in: at(1, 'one request in', 0.2), dim: [[4, null, 0.5]] });
    st.add(arrow(h, 1624, CY, 1820, CY, { w: 9 }), { in: at(1, 'one response out'), dur: 0.7, still: true, dim: [[4, null, 0.5]] });
    st.add(h.label('Response', 1722, 508, { size: 30, weight: 700, color: C.navy }), { in: at(1, 'one response out', 0.2), dim: [[4, null, 0.5]] });

    st.add(bracket(h, BX, BX + 0.70 * BW, 700, -1), M({ in: at(3, 'we decide what goes'), still: true }, gone));
    st.add(h.label('We choose what goes in', BX + 0.35 * BW, 752, { size: 32, weight: 700, color: C.navy }), M({ in: at(3, 'we decide what goes', 0.1) }, gone));
    st.add(box(h, 250, 800, 320, 84, 'Client permits?', 'support', { size: 30, stroke: C.navy, sw: 4 }), M({ in: at(3, 'permission to send') }, gone));
    st.add(arrow(h, 198, 758, 198, 576, { w: 7, head: 24 }), M({ in: at(3, 'permission to send', 0.3), still: true, dur: 0.7 }, gone));

    const ruler = h.el('path', { d: `M${BX},668 L${BX + BW},668` + Array.from({ length: 11 }, (_, k) => ` M${BX + k * BW / 10},652 L${BX + k * BW / 10},684`).join(''), fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-linecap': 'round' });
    ruler.setP = p => h.draw(ruler, p);
    st.add(ruler, { in: at(4, 'fixed capacity'), dur: 1.0, still: true });
    st.add(pill(h, 960, 780, 'Counted in what?', 'main', { size: 34 }), { in: at(4, 'What is that capacity counted in') });
  });

  /* ============================================================================ s02 */
  SCENES.s02 = scene((h, st) => {
    /* phase A: limits and charges share one unit */
    const goA = { out: at(1, null, 0) };
    st.add(pill(h, 960, 270, 'Counted in what?', 'main', { size: 34 }), M({ in: at(0, null, 0.4) }, goA));
    st.add(pill(h, 960, 270, 'Not pages or words', 'support', { size: 32, stroke: C.navy, sw: 3 }), { in: at(4, null, 0.3) });
    st.add(box(h, 560, 400, 300, 90, 'Limits', 'support', { size: 34, stroke: C.navy, sw: 3 }), M({ in: at(0, 'Every limit') }, goA));
    st.add(box(h, 560, 560, 300, 90, 'Charges', 'support', { size: 34, stroke: C.navy, sw: 3 }), M({ in: at(0, 'every charge') }, goA));
    st.add(arrow(h, 716, 404, 1008, 452, { w: 8 }), M({ in: at(0, 'that unit'), still: true, dur: 0.6 }, goA));
    st.add(arrow(h, 716, 556, 1008, 508, { w: 8 }), M({ in: at(0, 'that unit'), still: true, dur: 0.6 }, goA));
    st.add(box(h, 1200, 480, 360, 150, ['Same unit', '?'], 'main', { size: 42 }), M({ in: at(0, 'that unit', 0.2) }, goA));

    /* phase B: text -> tokenizer -> token kinds */
    const goB = { out: at(2, null, 0) };
    st.add(box(h, 640, 400, 300, 100, 'Tokenizer', 'main', { size: 36 }), M({ in: at(1, 'A tokenizer is the program', 0.5) }, goB));
    st.add(box(h, 250, 400, 230, 90, 'Text', 'support', { size: 34, stroke: C.navy, sw: 3 }), M({ in: at(1, 'cuts text into tokens') }, goB));
    st.add(arrow(h, 372, 400, 482, 400, { w: 8, head: 24 }), M({ in: at(1, 'cuts text into tokens', 0.2), still: true, dur: 0.5 }, goB));
    st.add(arrow(h, 796, 400, 914, 400, { w: 8, head: 24 }), M({ in: at(1, 'before the model reads it'), still: true, dur: 0.5 }, goB));
    const kinds = [['report', 'a word', 'word', 1000], ['ing', 'a piece of a word', 'word piece', 1240], ['2026', 'a number', 'number', 1480], ['.', 'a mark of punctuation', 'punctuation', 1720]];
    kinds.forEach(([t, ph, cap, cx]) => {
      const b = tokenBlock(h, cx - Math.max(56, t.length * 18.6 + 34) / 2, 400, t);
      st.add(b.g, M({ in: at(1, ph), dy: 14 }, goB));
      st.add(h.label(cap, cx, 480, { size: 28, weight: 600, color: C.navy }), M({ in: at(1, ph, 0.2) }, goB));
    });

    /* phase C and D: two rows, labelled sides, counted in tokens */
    const dimE = { dim: [[4, null, 0.3]] };
    st.add(pill(h, 1560, 262, 'Illustrative cuts', 'ghost', { size: 28, dashed: true }), M({ in: at(2, 'illustrative') }, dimE));
    st.add(box(h, 230, 400, 240, 90, 'Sentence', 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Here is a short sentence', 0.6) }, dimE));
    tokenRow(h, st, 400, 400, ['The', 'report', 'was', 'approved'], { in: at(2, 'cut into tokens', 0.2) }, 0.3, dimE);
    st.add(box(h, 1560, 400, 440, 120, ['23 characters', '4 tokens'], 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(2, 'tend to stay whole') }, dimE));
    st.add(box(h, 230, 620, 240, 100, ['Reference', 'number'], 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'a reference number', 0.1) }, dimE));
    tokenRow(h, st, 400, 620, ['REF', '-', '202', '6', '-', '044', '187', '2', '-B'], { in: at(3, 'splits into many small pieces') }, 0.22, dimE);
    st.add(box(h, 1560, 620, 440, 120, ['18 characters', '9 tokens'], 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(3, 'uses more tokens') }, dimE));
    st.add(box(h, 960, 810, 1180, 92, "Count with the model's own tokenizer", 'main', { size: 36 }), { in: at(4, 'We count with the tokenizer') });
  });

  /* ============================================================================ s03 */
  SCENES.s03 = scene((h, st) => {
    const BX = 300, BW = 1320, CY = 520, HH = 130;
    const gone4 = { out: at(4, null, 0) };
    const bar = windowBar(h, BX, CY, BW, HH, [
      { key: 'in', a: 0, b: 0.55, kind: 'doc', label: 'Input' },
      { key: 'out', a: 0.55, b: 1, kind: 'ghost', dashed: true, label: 'Output', size: 30 },
      { key: 'rsn', a: 0.55, b: 0.75, kind: 'token', label: 'Reasoning', size: 28 },
      { key: 'res', a: 0.75, b: 1, kind: 'reply', label: 'Reserved output' }]);
    addBar(st, bar, {
      outline: { in: at(0, null, 0.4) },
      in: { in: at(1, 'input and output together') },
      out: { in: at(1, 'input and output together', 0.7), out: at(2, 'the output we reserve', 0.1) },
      rsn: { in: at(3, 'reasoning tokens occupy space') },
      res: { in: at(2, 'the output we reserve', 0.6) }
    }, gone4);
    st.add(box(h, 960, 520, 150, 150, '?', 'main', { size: 90, r: 75 }), { in: at(0, 'easy to mix up'), out: at(1, null, 0) });
    st.add(bracket(h, BX, BX + BW, 428, 1), M({ in: at(1, 'The context window is the total'), still: true }, gone4));
    st.add(h.label('Context window', 960, 384, { size: 34, weight: 700, color: C.navy }), M({ in: at(1, 'The context window is the total', 0.2) }, gone4));
    st.add(bracket(h, BX + 0.60 * BW, BX + BW, 618, -1), M({ in: at(1, 'The output cap is a separate maximum'), still: true }, gone4));
    st.add(h.label('Output cap', BX + 0.80 * BW, 664, { size: 32, weight: 700, color: C.navy }), M({ in: at(1, 'The output cap is a separate maximum', 0.2) }, gone4));
    st.add(tick(h, 560, 790, 'Fits in the window', 'ok'), M(gone4, { in: at(2, 'fit in the window'), out: at(3, null, 0) }));
    st.add(tick(h, 1100, 790, 'Under the output cap', 'ok'), M(gone4, { in: at(2, 'under the output cap'), out: at(3, null, 0) }));
    st.add(pill(h, BX + 0.65 * BW, 728, 'Billed as output', 'support', { size: 28 }), M({ in: at(3, 'billed as output tokens') }, gone4));
    st.add(srcTag(h, 960, 820, 'Microsoft Foundry reasoning models page, December 2026'), M({ in: at(3, 'Microsoft') }, gone4));

    /* limits are published per model and version */
    const gone5 = { out: at(5, null, 0) };
    st.add(h.doc(330, 470, 230, 180), M({ in: at(4, 'lists limits model by model'), dur: 0.6 }, gone5));
    st.add(pill(h, 330, 620, 'Model limits table', 'support', { size: 28 }), M({ in: at(4, 'lists limits model by model', 0.2) }, gone5));
    st.add(srcTag(h, 960, 790, 'Microsoft Foundry documentation, November 2026'), M({ in: at(4, 'Microsoft') }, gone5));
    st.add(growBar(h, 640, 560, 840, 90, 'doc', 'Later version', { r: 14 }), M({ in: at(4, 'A later version of one listed model'), still: true, dur: 0.8 }, gone5));
    st.add(growBar(h, 640, 420, 520, 90, 'token', 'Earlier version', { r: 14 }), M({ in: at(4, 'than the earlier one'), still: true, dur: 0.8 }, gone5));
    st.add(pill(h, 1650, 560, 'Larger window', 'support', { size: 28 }), M({ in: at(4, 'larger window') }, gone5));
    st.add(pill(h, 960, 690, 'Relative sizes only, not real figures', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(4, 'larger window', 0.4) }, gone5));

    /* three amounts feed the budget check */
    st.add(box(h, 270, 480, 340, 100, 'Input we send', 'doc', { size: 30 }), { in: at(5, 'input,') });
    st.add(box(h, 660, 480, 340, 100, 'Reserved output', 'reply', { size: 30 }), { in: at(5, 'reserved output') });
    st.add(box(h, 1050, 480, 340, 100, 'Output cap', 'support', { size: 30, stroke: C.navy, sw: 4 }), { in: at(5, 'the cap') });
    st.add(arrow(h, 1235, 480, 1420, 480, { w: 9 }), { in: at(5, 'into a check'), still: true, dur: 0.6 });
    st.add(box(h, 1630, 480, 360, 110, 'Budget check?', 'main', { size: 32 }), { in: at(5, 'into a check', 0.3) });
    st.add(pill(h, 960, 650, 'Each read for the exact model version', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(5, 'each read for') });
  });

  /* ============================================================================ s04 */
  SCENES.s04 = scene((h, st) => {
    const X0 = 860, K = 0.038, WLIM = X0 + 20000 * K;               // 1620
    const Y = { win: 290, ins: 374, doc: 458, res: 542, rem: 626, cap: 740 };
    const dim4 = { dim: [[4, null, 0.3]] };
    const goB = { out: at(3, null, 0) };
    st.add(pill(h, 330, 236, 'Made-up numbers', 'ghost', { size: 28, dashed: true }), M({ in: at(0, null, 0.7) }, dim4));
    const axis = h.el('path', { d: `M${X0},262 L${X0},800`, stroke: C.tint3, 'stroke-width': 4, fill: 'none' });
    st.add(axis, M({ in: at(0, null, 0.3), still: true }, dim4));
    const lim = h.el('path', { d: `M${WLIM},262 L${WLIM},800`, stroke: C.navy, 'stroke-width': 4, fill: 'none', 'stroke-dasharray': '12 10' });
    st.add(lim, M({ in: at(0, null, 0.9), still: true }, dim4));
    st.add(h.label('Window limit', WLIM, 236, { size: 28, weight: 700, color: C.navy }), M({ in: at(0, null, 1.1) }, dim4));
    st.add(h.el('path', { d: `M100,683 L1700,683`, stroke: C.tint2, 'stroke-width': 3, fill: 'none' }), M({ in: at(1, 'output cap is eight thousand'), still: true }, dim4));

    const lab = (key, text, spec) => st.add(h.label(text, 120, Y[key], { size: 32, weight: 700, color: C.ink, anchor: 'start' }), M(spec, dim4));
    const val = (key, text, spec, color, extra) => st.add(h.label(text, 810, Y[key], { size: 34, weight: 700, color: color || C.navy, anchor: 'end' }), M(M(spec, dim4), extra || {}));
    const bar = (key, x, w, kind, spec, o) => st.add(growBar(h, x, Y[key], w, 56, kind, null, o), M(M({ still: true, dur: 0.7 }, spec), dim4));

    lab('win', 'Window', { in: at(1, 'twenty thousand tokens') });
    val('win', '20,000', { in: at(1, 'twenty thousand tokens', 0.1) });
    bar('win', X0, 20000 * K, 'token', { in: at(1, 'twenty thousand tokens') });
    lab('cap', 'Output cap', { in: at(1, 'output cap is eight thousand') });
    val('cap', '8,000', { in: at(1, 'output cap is eight thousand', 0.1) });
    bar('cap', X0, 8000 * K, 'ghost', { in: at(1, 'output cap is eight thousand') }, { stroke: C.navy });
    lab('ins', 'Instructions', { in: at(1, 'instructions take one thousand') });
    val('ins', '1,000', { in: at(1, 'instructions take one thousand', 0.1) });
    bar('ins', X0, 1000 * K, 'main', { in: at(1, 'instructions take one thousand') });
    lab('doc', 'Document', { in: at(1, 'The document takes') });
    val('doc', '12,000', { in: at(1, 'The document takes', 0.1), out: at(3, null, 0) });
    bar('doc', X0 + 1000 * K, 12000 * K, 'doc', { in: at(1, 'The document takes'), out: at(3, null, 0) });
    lab('res', 'Reserved output', { in: at(1, 'we reserve four thousand') });
    val('res', '4,000', { in: at(1, 'we reserve four thousand', 0.1) });
    bar('res', X0 + 13000 * K, 4000 * K, 'reply', { in: at(1, 'we reserve four thousand'), out: at(3, null, 0) });
    st.add(growBar(h, X0, Y.cap, 4000 * K, 30, 'reply', null, { r: 8, sw: 2 }), M({ in: at(2, 'sits under the eight thousand cap'), still: true, dur: 0.6 }, dim4));

    /* case one: it fits */
    st.add(pill(h, 1560, Y.doc, 'Input 13,000', 'support', { size: 28 }), M({ in: at(2, 'Input is thirteen thousand'), out: at(3, null, 0) }, dim4));
    st.add(pill(h, 1700, Y.res, '17,000 used', 'support', { size: 28 }), M({ in: at(2, 'seventeen thousand are spoken for'), out: at(3, null, 0) }, dim4));
    lab('rem', 'Remainder', { in: at(2, 'That leaves three thousand') });
    val('rem', '3,000', { in: at(2, 'That leaves three thousand', 0.1), out: at(3, null, 0) }, C.green);
    bar('rem', X0 + 17000 * K, 3000 * K, 'ok', { in: at(2, 'That leaves three thousand'), out: at(3, null, 0) }, { fill: C.tint1, stroke: C.green });
    st.add(h.badge(1700, Y.rem, 'ok', 24), M({ in: at(2, 'Both checks pass'), s0: 0.5, out: at(3, null, 0) }, dim4));
    st.add(tick(h, 1214, Y.cap, 'Reserve fits', 'ok', { r: 22 }), M({ in: at(2, 'sits under the eight thousand cap', 0.3), out: at(3, null, 0) }, dim4));

    /* case two: it does not fit */
    val('doc', '19,000', { in: at(3, 'nineteen thousand', 0.4) });
    bar('doc', X0 + 1000 * K, 19000 * K, 'doc', { in: at(3, 'nineteen thousand', 0.4) });
    bar('res', WLIM, 4000 * K, 'stop', { in: at(3, 'The total becomes twenty four thousand') }, { fill: C.red, stroke: C.red });
    val('rem', '-4,000', { in: at(3, 'four thousand over the window') }, C.red);
    st.add(pill(h, 1480, Y.rem, '4,000 over the window', 'stop', { size: 28, sw: 3 }), M({ in: at(3, 'four thousand over the window') }, dim4));
    st.add(h.badge(1800, Y.res, 'stop', 24), M({ in: at(3, 'four thousand over the window', 0.2), s0: 0.5 }, dim4));
    st.add(box(h, 1230, 840, 920, 76, 'Shorten the document or select the parts', 'main', { size: 32 }), { in: at(3, 'so we act before sending'), out: at(4, null, 0) });

    /* does it fit means is it used well */
    st.add(tick(h, 700, 840, 'Fits', 'ok', { size: 34 }), { in: at(4, 'whether a request fits') });
    st.add(arrow(h, 880, 840, 1090, 840, { w: 8, head: 26 }), { in: at(4, 'nothing about how well'), still: true, dur: 0.6 });
    st.add(box(h, 1330, 840, 400, 84, 'Used well?', 'main', { size: 36 }), { in: at(4, 'how well the model uses it') });
  });

  /* ============================================================================ s05 */
  SCENES.s05 = scene((h, st) => {
    const AX0 = 300, AX1 = 1640, AY0 = 640, AY1 = 330;
    /* axes + labelled chart shell. phase = [cue in, cue out] */
    function shell(phase, yTitle, xTitle, ticks) {
      const sp = { in: at(phase[0], null, 0.5), out: at(phase[1], null, 0) };
      st.add(h.el('path', { d: `M${AX0},${AY1 - 10} L${AX0},${AY0} L${AX1 + 10},${AY0}`, fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), M(sp, { still: true }));
      st.add(h.label(yTitle, AX0, 285, { size: 30, weight: 700, color: C.navy, anchor: 'start' }), sp);
      st.add(h.label(xTitle, 970, 752, { size: 30, weight: 600, color: C.ink }), sp);
      ticks.forEach(([t, x]) => st.add(h.label(t, x, 690, { size: 28, weight: 600, color: C.ink }), sp));
      return sp;
    }
    function curve(d, color, spec, w) {
      const p = h.el('path', { d, fill: 'none', stroke: color, 'stroke-width': w || 9, 'stroke-linecap': 'round' });
      p.setP = v => h.draw(p, v);
      st.add(p, M({ still: true, dur: 1.6 }, spec));
      return p;
    }

    /* c0: a long input that fits */
    const strip = h.group();
    for (let k = 0; k < 24; k++) h.el('rect', { x: 300 + k * 60, y: 470, width: 52, height: 110, rx: 10, fill: k < 23 ? C.tint2 : C.tint2, stroke: C.tint3, 'stroke-width': 2 }, strip);
    st.add(strip, { in: at(0, 'A request that fits'), out: at(1, null, 0), still: true });
    st.add(pill(h, 880, 400, 'A long input', 'main', { size: 32 }), { in: at(0, 'A request that fits'), out: at(1, null, 0) });
    st.add(tick(h, 1480, 650, 'Fits', 'ok', { size: 34 }), { in: at(0, 'A request that fits'), out: at(0, 'can still be used', 0) });
    st.add(tick(h, 1480, 650, 'Used badly?', 'warn', { size: 34 }), { in: at(0, 'can still be used badly', 0.45), out: at(1, null, 0) });

    /* c1: Liu et al., position */
    const sp1 = shell([1, 2], 'Answer accuracy', 'Where the relevant text sits in the input', [['Start', 400], ['Middle', 970], ['End', 1540]]);
    curve('M330,380 C600,380 700,590 970,590 C1240,590 1340,380 1610,380', C.navy, M(sp1, { in: at(1, 'often highest') }));
    st.add(h.circle(330, 380, 16, { fill: C.blue }), M(sp1, { in: at(1, 'at the beginning or end') }));
    st.add(h.circle(1610, 380, 16, { fill: C.blue }), M(sp1, { in: at(1, 'at the beginning or end', 0.3) }));
    st.add(h.label('Highest', 470, 345, { size: 30, weight: 700, color: C.navy }), M(sp1, { in: at(1, 'at the beginning or end', 0.2) }));
    st.add(h.badge(970, 590, 'warn', 26), M(sp1, { in: at(1, 'degrades in the middle'), s0: 0.5 }));
    st.add(h.label('Lower', 970, 530, { size: 30, weight: 700, color: C.ink }), M(sp1, { in: at(1, 'degrades in the middle', 0.1) }));
    st.add(pill(h, 1360, 262, 'Liu and colleagues, July 2023', 'support', { size: 28 }), M(sp1, { in: at(1, 'In a July', 0.6) }));
    st.add(pill(h, 970, 835, 'Lost in the middle: schematic of a published pattern', 'ghost', { size: 28, weight: 600, dashed: true }), M(sp1, { in: at(1, 'This is called') }));

    /* c2: Chroma, length */
    const sp2 = shell([2, 3], 'Performance on a fixed task', 'Length of the input', [['Short', 400], ['Long', 1540]]);
    curve('M330,400 C700,410 1000,520 1610,610', C.navy, M(sp2, { in: at(2, 'varying only input length') }));
    st.add(pill(h, 1360, 262, 'Chroma report, July 2025', 'support', { size: 28 }), M(sp2, { in: at(2, 'the vendor Chroma') }));
    st.add(pill(h, 560, 835, 'Eighteen models', 'support', { size: 28 }), M(sp2, { in: at(2, 'eighteen models') }));
    st.add(pill(h, 1000, 835, 'Vendor report', 'support', { size: 28 }), M(sp2, { in: at(2, 'It is not peer reviewed') }));
    st.add(pill(h, 1420, 835, 'Not peer reviewed', 'support', { size: 28 }), M(sp2, { in: at(2, 'It is not peer reviewed', 0.4) }));
    st.add(box(h, 1250, 352, 760, 70, 'Task held constant, only length changes', 'ghost', { size: 28, weight: 600, stroke: C.navy, sw: 3 }), M(sp2, { in: at(2, 'Holding task complexity constant') }));

    /* c3: May 2026 preprint, end versus middle */
    const sp3 = shell([3, 4], 'Reasoning task accuracy', 'Length of the context', [['Short', 400], ['Long', 1540]]);
    curve('M330,400 C800,396 1200,402 1610,408', C.navy, M(sp3, { in: at(3, 'than at the end') }));
    curve('M330,408 C700,425 1100,520 1610,610', C.red, M(sp3, { in: at(3, 'in the middle of a long context') }));
    st.add(h.label('Target at the end', 1500, 360, { size: 30, weight: 700, color: C.navy, anchor: 'end' }), M(sp3, { in: at(3, 'than at the end', 0.6) }));
    st.add(h.label('Target in the middle', 900, 568, { size: 30, weight: 700, color: C.red, anchor: 'end' }), M(sp3, { in: at(3, 'in the middle of a long context', 0.6) }));
    st.add(pill(h, 1360, 262, 'Preprint, May 2026, version one', 'support', { size: 28 }), M(sp3, { in: at(3, 'A May', 0.6) }));
    st.add(pill(h, 520, 835, 'Reasoning tasks', 'support', { size: 28 }), M(sp3, { in: at(3, 'reasoning tasks') }));
    st.add(pill(h, 930, 835, 'Not peer reviewed', 'support', { size: 28 }), M(sp3, { in: at(3, 'not peer reviewed') }));
    st.add(pill(h, 1380, 835, 'Depends on the model', 'support', { size: 28 }), M(sp3, { in: at(3, 'depends on the model') }));

    /* c4: so test our own model */
    st.add(box(h, 480, 470, 440, 120, ['Published results', 'other models, other tasks'], 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(4, 'None of this') });
    st.add(arrow(h, 710, 470, 1040, 470, { w: 9 }), { in: at(4, 'so we test', 0), still: true, dur: 0.6 });
    st.add(box(h, 1400, 470, 640, 130, ['Our own deployment:', 'test our own model'], 'main', { size: 34 }), { in: at(4, 'test our own model') });
    st.add(pill(h, 960, 700, 'What does a long input cost?', 'main', { size: 34 }), { in: at(4, 'what does a long input cost') });
  });

  /* ============================================================================ s06 */
  SCENES.s06 = scene((h, st) => {
    /* c0: two open questions */
    const g0 = { out: at(1, null, 0) };
    st.add(box(h, 700, 480, 340, 130, 'Cost', 'support', { size: 46, stroke: C.navy, sw: 4 }), M({ in: at(0, null, 0.4) }, g0));
    st.add(box(h, 1220, 480, 340, 130, 'Wait', 'support', { size: 46, stroke: C.navy, sw: 4 }), M({ in: at(0, 'how long we wait') }, g0));
    st.add(h.circle(836, 428, 24, { fill: C.navy }), M({ in: at(0, 'what each request costs', 0.3), s0: 0.5 }, g0));
    st.add(h.label('?', 836, 429, { size: 32, weight: 700, color: C.white }), M({ in: at(0, 'what each request costs', 0.3), s0: 0.5 }, g0));
    st.add(h.circle(1356, 428, 24, { fill: C.navy }), M({ in: at(0, 'how long we wait', 0.3), s0: 0.5 }, g0));
    st.add(h.label('?', 1356, 429, { size: 32, weight: 700, color: C.white }), M({ in: at(0, 'how long we wait', 0.3), s0: 0.5 }, g0));

    /* c1: what is billed */
    const g1 = { out: at(2, null, 0) };
    st.add(box(h, 360, 400, 380, 100, 'Input tokens', 'doc', { size: 34 }), M({ in: at(1, 'input tokens we send', 0.5) }, g1));
    st.add(box(h, 360, 580, 380, 100, 'Output tokens', 'reply', { size: 34 }), M({ in: at(1, 'output tokens we receive') }, g1));
    st.add(arrow(h, 566, 410, 806, 480, { w: 8, head: 26 }), M({ in: at(1, 'input tokens we send', 0.9), still: true, dur: 0.5 }, g1));
    st.add(arrow(h, 566, 570, 806, 500, { w: 8, head: 26 }), M({ in: at(1, 'output tokens we receive', 0.9), still: true, dur: 0.5 }, g1));
    st.add(box(h, 1000, 490, 340, 150, 'Bill', 'main', { size: 48 }), M({ in: at(1, 'generally costs more') }, g1));
    st.add(box(h, 1560, 490, 420, 170, ['Delay may rise', 'Measure it'], 'support', { size: 34, stroke: C.navy, sw: 3, dashed: true }), M({ in: at(1, 'Delay may rise too') }, g1));

    /* c2: two labelled sides, same variables, hypothetical rate */
    const COLA = 820, COLB = 1420, RY = { doc: 440, req: 530, tok: 620, cost: 730 };
    const dimEnd = { dim: [[3, 'still the right choice', 0.3]] };
    st.add(pill(h, 960, 250, 'Hypothetical rate: $2 per million input tokens', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(2, 'hypothetical two dollars') }, dimEnd));
    st.add(box(h, COLA, 340, 540, 80, 'Send once', 'main', { size: 36 }), M({ in: at(2, 'a twelve thousand token document') }, dimEnd));
    st.add(box(h, COLB, 340, 540, 80, 'Send with every request', 'main', { size: 30 }), M({ in: at(2, 'a twelve thousand token document', 0.2) }, dimEnd));
    [['Document', 'doc'], ['Requests', 'req'], ['Input tokens', 'tok'], ['Cost', 'cost']].forEach(([t, k]) => {
      st.add(h.label(t, 470, RY[k], { size: 32, weight: 700, color: C.navy, anchor: 'end' }), M({ in: at(2, 'a twelve thousand token document', 0.3) }, dimEnd));
    });
    const cell = (cx, k, text, spec, big) => st.add(h.label(text, cx, RY[k], { size: big ? 44 : 36, weight: big ? 700 : 600, color: big ? C.navy : C.ink }), M(spec, dimEnd));
    cell(COLA, 'doc', '12,000 tokens', { in: at(2, 'a twelve thousand token document', 0.4) });
    cell(COLB, 'doc', '12,000 tokens', { in: at(2, 'a twelve thousand token document', 0.6) });
    cell(COLA, 'req', '1', { in: at(2, 'sent once') });
    cell(COLA, 'tok', '12,000', { in: at(2, 'sent once', 0.3) });
    cell(COLA, 'cost', 'about $0.02', { in: at(2, 'costs about two cents') }, true);
    cell(COLB, 'req', '1,000', { in: at(2, 'a thousand requests') });
    cell(COLB, 'tok', '12,000,000', { in: at(2, 'twelve million tokens') });
    cell(COLB, 'cost', 'about $24', { in: at(2, 'about twenty four dollars') }, true);
    st.add(h.el('path', { d: `M520,395 L1700,395 M520,485 L1700,485 M520,575 L1700,575 M520,670 L1700,670`, stroke: C.tint2, 'stroke-width': 3, fill: 'none' }), M({ in: at(2, 'a twelve thousand token document', 0.3), still: true }, dimEnd));

    /* c3: the multiplier, then the open question */
    st.add(box(h, COLB, 800, 560, 70, 'Cost multiplied by the number of calls', 'warn', { size: 28, sw: 4 }), M({ in: at(3, 'multiplies that price'), out: at(3, 'When is the whole', 0) }, dimEnd));
    st.add(pill(h, 500, 800, 'Sending everything has a price', 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(3, null, 0.3), out: at(3, 'When is the whole', 0) }, dimEnd));
    st.add(pill(h, 960, 810, 'When is whole the right choice?', 'main', { size: 34 }), { in: at(3, 'still the right choice') });
  });

  /* ============================================================================ s07 */
  SCENES.s07 = scene((h, st) => {
    const RX = 560, RW = 700, RY = [330, 450, 570, 690], RH = 100, FX = 1540;
    const dim4 = { dim: [[5, null, 0.3]] };
    st.add(h.doc(290, 450, 240, 190), M({ in: at(0, 'Sometimes the whole document') }, dim4));
    st.add(pill(h, 290, 590, 'Generic document', 'support', { size: 28 }), M({ in: at(0, 'Sometimes the whole document', 0.2) }, dim4));
    st.add(arrow(h, 500, 290, 500, 740, { w: 6, head: 24 }), M({ in: at(0, 'checked in a fixed order'), still: true, dur: 0.9 }, dim4));
    st.add(pill(h, 960, 810, 'Send whole or select?', 'main', { size: 34 }), { in: at(0, null, 0.4), out: at(1, null, 0) });
    st.add(pill(h, FX, 260, 'Each one rules out', 'main', { size: 30 }), M({ in: at(1, 'which prevents sending') }, dim4));
    const rows = [
      ['Permission', 'Client allows it', 'First, permission', 'prevents sending', 'Sending without consent'],
      ['Fit', 'Room to spare', 'Second, fit', 'prevents a document', 'Document too long'],
      ['Findable', 'Part can be located', 'Third, findable', 'prevents a buried', 'Answer buried'],
      ['Answerable', 'Answer is inside', 'Fourth, answerable', 'prevents the model', 'Model fills the gap']];
    const cueOf = [1, 2, 3, 4];
    rows.forEach(([label, sub, lightPhrase, failPhrase, fail], k) => {
      const r = checkRow(h, RX, RY[k], RW, RH, k + 1, label, sub);
      const ci = cueOf[k];
      st.add(r.idle, M({ in: at(0, 'four conditions', 0.1 + k * 0.35), still: true }, dim4));
      st.add(r.lit, M({ in: at(ci, lightPhrase), still: true, dur: 0.4 }, dim4));
      st.add(r.content, M({ in: at(0, 'four conditions', 0.1 + k * 0.35) }, dim4));
      st.add(h.badge(RX + RW - 50, RY[k], 'ok', 24), M({ in: at(ci, lightPhrase, 0.3), s0: 0.5 }, dim4));
      st.add(box(h, FX, RY[k], 520, RH - 10, fail, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(ci, failPhrase) }, dim4));
    });
    st.add(srcTag(h, 960, 810, 'Microsoft data privacy documentation, May 2026'), { in: at(1, 'Microsoft', 0), out: at(2, null, 0) });
    st.add(srcTag(h, 960, 810, 'Microsoft and Google prompting guidance'), { in: at(4, 'Microsoft', 0), out: at(5, null, 0) });
    st.add(pill(h, 960, 810, 'What when a check fails?', 'main', { size: 34 }), { in: at(5, 'What do we do when a check fails') });
  });

  /* ============================================================================ s08 */
  SCENES.s08 = scene((h, st) => {
    const RX = 100, RW = 700, RY = [290, 400, 510, 620], RH = 88, MX = 1340, MW = 880;
    const gone4 = { out: at(4, null, 0) };
    const failAt = [[1, 'If permission fails', 'we stop and ask the client'], [1, 'If fit fails', 'we select the parts'],
      [2, 'If findable fails', 'we rank and select'], [2, 'If answerable fails', 'we tell the model to say']];
    const rows = [['Permission', 'Stop and ask the client'], ['Fit', 'Select the parts that can answer'],
      ['Findable', 'Rank the pages, select the best'], ['Answerable', 'Tell the model to say not found']];
    rows.forEach(([label, fix], k) => {
      const r = checkRow(h, RX, RY[k], RW, RH, k + 1, label, null);
      const [ci, failPhrase, fixPhrase] = failAt[k];
      st.add(r.idle, M(gone4, { in: at(0, 'checks run in a fixed order', 0.1 + k * 0.3), still: true }));
      st.add(r.lit, M(gone4, { in: at(0, 'checks run in a fixed order', 0.1 + k * 0.3), still: true }));
      st.add(r.content, M(gone4, { in: at(0, 'checks run in a fixed order', 0.1 + k * 0.3) }));
      /* green pass first, then red stop when the condition fails */
      st.add(h.badge(RX + RW - 50, RY[k], 'ok', 24), M(gone4, { in: at(0, 'checks run in a fixed order', 0.4 + k * 0.3), s0: 0.5, out: at(ci, failPhrase) }));
      st.add(h.badge(RX + RW - 50, RY[k], 'stop', 24), M({ in: at(ci, failPhrase, 0.4), s0: 0.5 }, gone4));
      st.add(arrow(h, RX + RW + 14, RY[k], MX - MW / 2 - 14, RY[k], { w: 7, head: 24, color: C.navy }), M({ in: at(ci, fixPhrase), still: true, dur: 0.5 }, gone4));
      st.add(box(h, MX, RY[k], MW, RH - 6, fix, 'main', { size: 32 }), M({ in: at(ci, fixPhrase, 0.3) }, gone4));
    });
    const docs = ['Restricted', 'Very long', 'Noisy', 'Answer missing'];
    docs.forEach((t, k) => {
      const cx = 290 + k * 410, g = h.group();
      h.card(cx, 790, 380, 86, { r: 18, fill: C.white, stroke: C.tint3, sw: 3, shadow: false, parent: g });
      h.circle(cx - 150, 790, 26, { fill: C.navy, parent: g });
      h.label(String(k + 1), cx - 150, 791, { size: 30, weight: 700, color: C.white, parent: g });
      h.label(t, cx - 100, 790, { size: 30, weight: 700, color: C.ink, anchor: 'start', parent: g });
      st.add(g, M({ in: at(3, 'altered four ways', 0.2 + k * 0.45) }, gone4));
    });
    st.add(pill(h, 960, 880, 'No instruction, the model may fill the gap', 'warn', { size: 30, sw: 4 }), { in: at(3, null, 0.4), out: at(4, null, 0) });
    st.add(pill(h, 960, 500, 'Four failures, four responses', 'support', { size: 40, stroke: C.navy, sw: 3 }), { in: at(4, null, 0.3), out: at(4, 'real paperwork', 0) });
    st.add(box(h, 960, 500, 1040, 150, ["The client's", 'real paperwork?'], 'main', { size: 44 }), { in: at(4, 'real paperwork', 0.5) });
  });

  /* ============================================================================ s09 */
  SCENES.s09 = scene((h, st) => {
    const GX = [855, 1105, 1355, 1605], GW = 230, GY0 = 300, GY1 = 760, RYS = [400, 540, 680];
    const goEnd = { out: at(4, null, 0) };
    st.add(pill(h, 480, 245, 'The client: a mid-size general insurer', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(0, 'The client is') }, goEnd));
    st.add(pill(h, 1400, 245, 'Illustrative: kinds known, contents unknown', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(0, 'illustrative') }, goEnd));
    const docs = [['Annual report', 'an annual report'], ['Claims process notes', 'notes on its claims process'], ['Complaint summaries', 'complaint summaries']];
    docs.forEach(([t, ph], k) => {
      st.add(h.doc(170, RYS[k], 110, 84), M({ in: at(0, ph) }, goEnd));
      st.add(h.label(t, 250, RYS[k], { size: 28, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(0, ph, 0.15) }, goEnd));
      st.add(h.el('path', { d: `M640,${RYS[k]} L1720,${RYS[k]}`, stroke: C.tint2, 'stroke-width': 4, fill: 'none' }), M({ in: at(1, 'We run the conditions in order'), still: true }, goEnd));
    });
    const heads = [['Permission', 1, 'We run the conditions in order'], ['Fit', 2, 'Then fit and findable'], ['Findable', 2, 'Then fit and findable'], ['Answerable', 3, 'Last, answerable']];
    heads.forEach(([t, ci, ph], g) => {
      const gr = h.group();
      h.card(GX[g], (GY0 + GY1) / 2, GW, GY1 - GY0, { r: 22, fill: C.tint1, stroke: C.tint3, sw: 3, shadow: false, parent: gr });
      h.label(t, GX[g], GY0 + 38, { size: 30, weight: 700, color: C.navy, parent: gr });
      st.add(gr, M({ in: at(ci, ph, g === 2 ? 0.8 : 0) }, goEnd));
    });
    /* cells: [gate, row, kind, text, cue, phrase] */
    const cells = [
      [0, 0, 'warn', 'ask first', 1, 'we ask the client', 0], [0, 1, 'warn', 'ask first', 1, 'we ask the client', 0.25], [0, 2, 'warn', 'ask first', 1, 'we ask the client', 0.5],
      [1, 0, 'warn', 'select', 2, 'The annual report is likely long', 0.2], [2, 0, 'warn', 'rank', 2, 'The annual report is likely long', 0.9],
      [1, 1, 'ok', 'whole', 2, 'The process notes may be short', 0.2], [2, 1, 'ok', 'clear', 2, 'The process notes may be short', 0.9],
      [1, 2, 'warn', 'select', 2, 'Of the complaint summaries', 0.2], [2, 2, 'warn', 'rank', 2, 'Of the complaint summaries', 0.9],
      [3, 1, 'warn', 'not found', 3, 'say not found', 0]];
    cells.forEach(([g, r, kind, text, ci, ph, dl]) => {
      st.add(tick(h, GX[g] - 84, RYS[r], text, kind, { size: 28, r: 20 }), M({ in: at(ci, ph, dl) }, goEnd));
    });
    ['Which kinds may go?', 'Which deployment?', 'Personal data?'].forEach((t, k) => {
      st.add(pill(h, [900, 1290, 1640][k], 835, t, 'support', { size: 28 }), { in: at(1, ['which kinds we may send', 'to which deployment', 'hold personal data'][k]), out: at(2, null, 0) });
    });

    /* the decision rule */
    const steps = ['1  Permission', '2  Fit', '3  Findable', '4  Answerable'], cx4 = [330, 750, 1170, 1590];
    const phr = ['permission, then', 'then fit', 'then findable', 'then answerable'];
    steps.forEach((t, k) => {
      st.add(box(h, cx4[k], 360, 350, 90, t, 'main', { size: 32 }), { in: at(4, phr[k]) });
      if (k < 3) st.add(arrow(h, cx4[k] + 180, 360, cx4[k + 1] - 180, 360, { w: 7, head: 22 }), { in: at(4, phr[k + 1], -0.2), still: true, dur: 0.4 });
    });
    st.add(arrow(h, 900, 420, 640, 560, { w: 8, head: 26 }), { in: at(4, 'Send whole only'), still: true, dur: 0.6 });
    st.add(arrow(h, 1020, 420, 1280, 560, { w: 8, head: 26 }), { in: at(4, 'select what can answer'), still: true, dur: 0.6 });
    st.add(box(h, 520, 660, 760, 130, ['All four pass', 'Send whole'], 'ok', { size: 38, sw: 6 }), { in: at(4, 'Send whole only') });
    st.add(box(h, 1400, 660, 760, 130, ['Fit or findable fails', 'Select what can answer'], 'support', { size: 36, stroke: C.navy, sw: 5 }), { in: at(4, 'select what can answer') });
  });
})();
