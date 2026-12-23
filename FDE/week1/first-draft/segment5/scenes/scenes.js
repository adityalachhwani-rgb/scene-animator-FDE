/* Week 1, Video 6: Why a Fluent Answer Can Still Be Wrong. FIRST DRAFT, not approved.
 *
 * Structure: 1. FDE KIT v1 (copied from the Video 1 pilot, unchanged): colour roles, at()/when() timing, the Stage reveal
 * tracks and the diagram components. 2. One scene() per scene; every element is built at its final place and registered
 * with st.add(el, {in, out, dim}); the Stage sets every animated property on every update.
 * Colours come only from GL.C. Navy = primary steps and findings, blue = the answer, tint = supporting items, red, green and
 * yellow only for stop, success and warning.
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

  /* ============================================================================ s01: the task card */
  SCENES.s01 = scene((h, st) => {
    const CX = [470, 960, 1450];
    const names = ['Goal', 'Context', 'Success'];
    const bodies = [['Output', 'decision'], ['Material', 'it may use'], ['Finish', 'test']];
    st.add(h.card(960, 540, 1440, 560, { r: 30, fill: C.white, stroke: C.navy, sw: 4 }), { in: at(0, null, 0.2), still: true, dim: [[4, null, 0.6]] });
    st.add(h.label('Task for the system', 960, 300, { size: 34, weight: 700, color: C.navy }), { in: at(0, null, 0.5), dim: [[4, null, 0.6]] });
    const ph = ['output decision', 'context the system may use', 'how we tell the work is done'];
    for (let k = 0; k < 3; k++) {
      st.add(box(h, CX[k], 535, 400, 330, '?', 'ghost', { size: 90, dashed: true }), { in: at(0, 'settle three things', 0.3 + 0.2 * k), out: at(k + 1, ph[k], 0), dim: [[4, null, 0.6]] });
      st.add(box(h, CX[k], 425, 400, 90, names[k], 'main', { size: 42 }), { in: at(k + 1, ph[k], 0.1), dim: [[4, null, 0.6]] });
      st.add(box(h, CX[k], 565, 400, 170, bodies[k], 'support', { size: 34, stroke: C.navy, sw: 3 }), { in: at(k + 1, ph[k], 0.25), dim: [[4, null, 0.6]] });
    }
    st.add(pill(h, 375, 715, 'Approve', 'support', { size: 28, w: 190, stroke: C.navy }), { in: at(1, 'approve or escalate'), dim: [[4, null, 0.6]] });
    st.add(pill(h, 575, 715, 'Escalate', 'support', { size: 28, w: 190, stroke: C.navy }), { in: at(1, 'approve or escalate', 0.5), dim: [[4, null, 0.6]] });
    st.add(pill(h, 860, 715, 'Allowed', 'ok', { size: 28, w: 190 }), { in: at(2, 'which material is allowed'), dim: [[4, null, 0.6]] });
    st.add(pill(h, 1060, 715, 'Off limits', 'stop', { size: 28, w: 200 }), { in: at(2, 'out of bounds'), dim: [[4, null, 0.6]] });
    st.add(pill(h, 1450, 715, 'Checkable', 'ok', { size: 28, w: 240 }), { in: at(3, 'finish test'), dim: [[4, null, 0.6]] });
    st.add(pill(h, 600, 865, 'GCS', 'main', { size: 44, w: 220 }), { in: at(4, 'written GCS') });
    st.add(srcTag(h, 1200, 865, 'The program\u2019s own framework'), { in: at(4, 'own framework') });
  });

  /* ============================================================================ s02: why a system that chooses its steps needs a goal */
  SCENES.s02 = scene((h, st) => {
    /* A: the agent and the model that decides */
    const goA = { out: at(1, null, 0) };
    st.add(box(h, 480, 460, 340, 120, 'Agent', 'main', { size: 44 }), M({ in: at(0, 'agent is a system') }, goA));
    st.add(arrow(h, 660, 460, 800, 460, { w: 8, head: 24 }), M({ in: at(0, 'plans and acts through tools'), still: true, dur: 0.5 }, goA));
    st.add(box(h, 1230, 460, 520, 140, ['Language model', 'decides the next step'], 'support', { size: 34, stroke: C.navy, sw: 3 }), M({ in: at(0, 'language model decides what happens next') }, goA));
    st.add(srcTag(h, 960, 650, 'Microsoft Agent Framework workflow guidance, 2026'), M({ in: at(0, 'Agent Framework', 0) }, goA));

    /* B: the loop with a goal marker (cue 1), stays dimmed until the options replace it (cue 2) */
    const goB = { out: at(2, null, 0) };
    const LB = [[620, 360, 'Observe'], [1300, 360, 'Decide'], [1300, 620, 'Act'], [620, 620, 'Check']];
    const lph = ['An agent works in a loop', 'decides', 'acts and', 'checks the result'];
    LB.forEach(([x, y, t], k) => st.add(box(h, x, y, 340, 100, t, k === 3 ? 'main' : 'support', { size: 36, stroke: C.navy, sw: 3 }), M({ in: at(1, lph[k]) }, goB)));
    st.add(arrow(h, 800, 360, 1120, 360, { w: 8, head: 24 }), M({ in: at(1, 'decides', -0.3), still: true, dur: 0.5 }, goB));
    st.add(arrow(h, 1300, 415, 1300, 565, { w: 8, head: 24 }), M({ in: at(1, 'acts and', -0.3), still: true, dur: 0.5 }, goB));
    st.add(arrow(h, 1120, 620, 800, 620, { w: 8, head: 24 }), M({ in: at(1, 'checks the result', -0.3), still: true, dur: 0.5 }, goB));
    st.add(arrow(h, 620, 565, 620, 415, { w: 8, head: 24 }), M({ in: at(1, 'checks the result', 0.5), still: true, dur: 0.5 }, goB));
    st.add(pill(h, 960, 490, 'Goal', 'doc', { size: 38, w: 200, shadow: true }), M({ in: at(1, 'against its goal') }, goB));
    st.add(arrow(h, 880, 524, 775, 585, { w: 7, head: 22 }), M({ in: at(1, 'against its goal', 0.3), still: true, dur: 0.5 }, goB));
    st.add(pill(h, 960, 790, 'No goal, nothing to compare', 'warn', { size: 30 }), M({ in: at(1, 'nothing to compare with') }, goB));

    /* C: one generic case, four next actions (cues 2 and 3) */
    const goC = { out: at(4, null, 0) };
    st.add(h.doc(300, 440, 250, 190), M({ in: at(2, 'generic case', 0.2), dur: 0.6 }, goC));
    st.add(pill(h, 300, 580, 'Not found', 'stop', { size: 30, w: 250 }), M({ in: at(2, 'cannot find it') }, goC));
    const OP = [['Search again', 'search again'], ['Ask a person', 'ask a person'], ['Stop and escalate', 'stop and escalate'], ['Answer from general knowledge', 'answer from general knowledge']];
    OP.forEach(([t, p], k) => {
      const y = 320 + k * 130;
      st.add(box(h, 1230, y, 640, 90, t, 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(2, p) }, goC));
      st.add(arrow(h, 440, 440, 895, y, { w: 5, head: 20, color: C.tint3 }), M({ in: at(2, p, -0.2), still: true, dur: 0.5 }, goC));
    });
    ['Goal', 'Context', 'Success'].forEach((t, k) => {
      st.add(pill(h, [300, 700, 1100][k], 860, t, 'main', { size: 30, w: 230 }), M({ in: at(3, ['which decision', 'rules out general knowledge', 'unsupported answer'][k]) }, goC));
    });
    for (let k = 0; k < 3; k++) st.add(pill(h, 1690, 320 + k * 130, 'Steered', 'ok', { size: 28, w: 200 }), M({ in: at(3, 'steer the agent', 0.15 * k) }, goC));
    st.add(pill(h, 1690, 710, 'Discouraged', 'warn', { size: 28, w: 250 }), M({ in: at(3, 'only discourage') }, goC));

    /* D: the two preprints and what neither tests (cue 4); the loop comes back as the question (cue 5) */
    const goD = { out: at(5, null, 0) };
    st.add(srcTag(h, 960, 270, 'What Prompts Don\u2019t Say, arXiv preprint, third version April 2026'), M({ in: at(4, 'preprint titled') }, goD));
    st.add(growBar(h, 640, 370, 330, 72, 'token', 'Specified', { r: 14 }), M({ in: at(4, 'about twice as likely'), still: true, dur: 0.7 }, goD));
    st.add(growBar(h, 640, 460, 660, 72, 'doc', 'Underspecified', { r: 14 }), M({ in: at(4, 'about twice as likely', 0.5), still: true, dur: 0.9 }, goD));
    st.add(pill(h, 960, 555, 'About twice as likely to regress after a change', 'support', { size: 28, stroke: C.navy }), M({ in: at(4, 'regress across', 0.2) }, goD));
    st.add(srcTag(h, 960, 650, 'Revisiting Prompt Sensitivity, preprint, February 2026'), M({ in: at(4, 'February twenty twenty six') }, goD));
    st.add(pill(h, 960, 735, 'More variance with underspecified classification prompts', 'support', { size: 28, stroke: C.navy }), M({ in: at(4, 'more variance') }, goD));
    st.add(pill(h, 960, 830, 'Neither tests GCS', 'stop', { size: 32 }), M({ in: at(4, 'Neither tests GCS') }, goD));

    st.add(box(h, 640, 520, 300, 110, 'Goal', 'main', { size: 42 }), { in: at(5, 'three statements') });
    st.add(arrow(h, 800, 520, 1000, 520, { w: 9, head: 28 }), { in: at(5, 'something to check against'), still: true, dur: 0.6 });
    st.add(box(h, 1280, 520, 480, 110, 'Check in the loop', 'support', { size: 34, stroke: C.navy, sw: 3 }), { in: at(5, 'something to check against', 0.2) });
    st.add(pill(h, 960, 760, 'What does each heading say?', 'main', { size: 36 }), { in: at(5, 'each heading') });
  });

  /* ============================================================================ s03: three panes */
  SCENES.s03 = scene((h, st) => {
    const PX = [400, 960, 1520], PN = ['Goal', 'Context', 'Success'];
    const Q = [['What outcome', 'do we want?'], ['What material', 'may be used?'], ['How will we', 'judge it?']];
    const ans = ['Goal answers', 'Context answers', 'Success answers'];
    for (let k = 0; k < 3; k++) {
      st.add(box(h, PX[k], 460, 520, 360, '', 'ghost', { dashed: true }), { in: at(0, 'We have said', 0.1 + 0.15 * k), out: at(1, ans[k], 0.0), dim: [[4, null, 0.4]] });
      st.add(box(h, PX[k], 340, 520, 100, PN[k], 'main', { size: 46 }), M({ in: at(1, ans[k]) }, { dim: k === 0 ? [] : [[4, null, 0.35]] }));
      st.add(box(h, PX[k], 520, 520, 220, Q[k], 'support', { size: 40, stroke: C.navy, sw: 3 }), M({ in: at(1, ans[k], 0.2) }, { dim: k === 0 ? [] : [[4, null, 0.35]] }));
    }
    st.add(pill(h, 960, 790, 'Each answer is written into the prompt', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(1, 'in writing'), out: at(2, null, 0) });
    const GT = ['Explicit instruction', 'Relevant input', 'Constraints and format'], gout = { out: at(3, null, 0) };
    GT.forEach((t, k) => st.add(pill(h, PX[k], 790, t, 'support', { size: 28, stroke: C.navy, w: 440 }), M({ in: at(2, ['making the instruction explicit', 'giving relevant input', 'constraints and format'][k]) }, gout)));
    st.add(srcTag(h, 960, 855, 'Google Gemini API prompt design guide, October 2026'), M({ in: at(2, 'Gemini API prompt design guide') }, gout));
    st.add(pill(h, 1520, 790, 'Success criteria and tests', 'support', { size: 28, stroke: C.navy, w: 440 }), { in: at(3, 'clear success criteria'), dim: [[4, null, 0.35]] });
    st.add(srcTag(h, 960, 855, 'Anthropic prompt engineering documentation, undated'), { in: at(3, 'prompt engineering documentation'), out: at(4, null, 0) });
    st.add(pill(h, 960, 855, 'What makes a goal usable?', 'main', { size: 36 }), { in: at(4, 'usable') });
    st.add(h.card(400, 460, 560, 400, { r: 30, fill: 'none', stroke: C.blue, sw: 8, shadow: false }), { in: at(4, 'vague goal weakens everything'), still: true });
  });

  /* ============================================================================ s04: a goal with limits and sources */
  SCENES.s04 = scene((h, st) => {
    const CX = [360, 960, 1560];
    st.add(box(h, 960, 320, 1560, 110, 'Answer for a support lead: should this case escalate?', 'support', { size: 36, stroke: C.navy, sw: 4 }), { in: at(0, 'usable goal'), dim: [[4, null, 0.4]] });
    const goE = { out: at(4, null, 0) };
    const head = ['Outcome', 'Constraints', 'Sources'], ph = ['one outcome', 'second part is constraints', 'third part is the sources'];
    for (let k = 0; k < 3; k++) {
      st.add(box(h, CX[k], 590, 500, 300, String(k + 1), 'ghost', { size: 80, dashed: true }), M(goE, { in: at(0, 'three parts', 0.2 * k), out: at(k + 1, ph[k], 0) }));
      st.add(box(h, CX[k], 480, 500, 84, head[k], 'main', { size: 38 }), M({ in: at(k + 1, ph[k], 0.1) }, goE));
    }
    const items = [
      [0, 570, 'Purpose: decide to escalate', 'support', 'The purpose'], [0, 670, 'Audience: a support lead', 'support', 'an audience'],
      [1, 570, 'No legal advice', 'stop', 'such as legal advice'], [1, 670, 'Five sentences at most', 'stop', 'longer than five sentences'],
      [2, 570, 'Supplied documents only', 'ok', 'supplied context'], [2, 670, 'When unsure: say not found', 'ok', 'when unsure policy']];
    items.forEach(([c, y, t, kind, p], k) => {
      const ci = c + 1;
      st.add(box(h, CX[c], y, 500, 76, t, kind === 'support' ? 'support' : kind, { size: 28, stroke: kind === 'support' ? C.navy : undefined, sw: 3 }), M({ in: at(ci, p) }, goE));
    });
    st.add(srcTag(h, 540, 840, 'Microsoft Foundry guide, May 2026'), M({ in: at(3, 'advanced prompt engineering guide') }, goE));
    st.add(srcTag(h, 1380, 840, 'Google Gemini guide, October 2026'), M({ in: at(3, 'Google') }, goE));

    st.add(box(h, 700, 560, 440, 130, 'Not found', 'ok', { size: 40, sw: 6 }), { in: at(4, 'permitted answer') });
    st.add(pill(h, 700, 440, 'Permitted answer', 'support', { size: 28, stroke: C.navy }), { in: at(4, 'permitted answer') });
    st.add(box(h, 1260, 560, 440, 130, 'A guess', 'stop', { size: 40, sw: 6 }), { in: at(4, 'beats a guess') });
    st.add(pill(h, 960, 800, 'How much context?', 'main', { size: 36 }), { in: at(4, 'how much context') });
  });

  /* ============================================================================ s05: context that earns its place */
  SCENES.s05 = scene((h, st) => {
    const CH = ['Policy section', 'The question', 'Glossary', 'Email thread', 'Last year report', 'Style guide'];
    const ys = CH.map((_, k) => 310 + k * 90);
    CH.forEach((t, k) => {
      st.add(box(h, 360, ys[k], 400, 70, t, 'support', { size: 28, stroke: C.navy, sw: 3, shadow: false }), { in: at(0, 'Once the goal', 0.15 * k), dim: [[3, 'Only the policy section', k < 2 ? 1 : 0.3]] });
    });
    st.add(pill(h, 360, 245, 'Illustrative items', 'ghost', { size: 28, weight: 600, dashed: true, w: 330 }), { in: at(3, 'Picture a pile', 0.2) });
    st.add(arrow(h, 580, 540, 700, 540, { w: 8, head: 24 }), { in: at(1, 'What decision does this help'), still: true, dur: 0.5 });
    st.add(box(h, 860, 540, 300, 180, ['What decision', 'does it help?'], 'main', { size: 30 }), { in: at(1, 'The test is one question', 0.3) });
    st.add(tick(h, 120, ys[0], '', 'ok', { r: 20 }), { in: at(3, 'carry a purpose tag') });
    st.add(tick(h, 120, ys[1], '', 'ok', { r: 20 }), { in: at(3, 'carry a purpose tag', 0.5) });
    st.add(arrow(h, 1020, 540, 1130, 540, { w: 8, head: 24 }), { in: at(2, 'The reason is cost'), still: true, dur: 0.5 });
    const bar = windowBar(h, 1160, 540, 640, 130, [{ key: 'ctx', a: 0, b: 0.8, kind: 'doc', label: 'Context' }]);
    addBar(st, bar, { outline: { in: at(2, 'sits in the window') }, ctx: { in: at(2, 'each item takes room') } }, {});
    st.add(pill(h, 1480, 420, 'Billed as input', 'support', { size: 30, stroke: C.navy }), { in: at(2, 'billed as input') });
    st.add(pill(h, 1480, 680, 'Room and money', 'warn', { size: 30 }), { in: at(2, 'room and money'), out: at(4, null, 0) });
    st.add(box(h, 1480, 830, 300, 90, 'Output', 'reply', { size: 32 }), { in: at(4, 'easier to check') });
    st.add(arrow(h, 1480, 610, 1480, 780, { w: 8, head: 24 }), { in: at(4, 'easier to check', -0.2), still: true, dur: 0.5 });
    st.add(pill(h, 960, 860, 'How will we check it?', 'main', { size: 34 }), { in: at(4, 'check the work') });
  });

  /* ============================================================================ s06: success you can check */
  SCENES.s06 = scene((h, st) => {
    const cardL = h.group(), cardR = h.group();
    h.card(520, 660, 660, 400, { r: 26, fill: C.white, stroke: C.navy, sw: 4, parent: cardL });
    h.label('Success criteria', 520, 500, { size: 34, weight: 700, color: C.navy, parent: cardL });
    h.card(1340, 660, 620, 400, { r: 26, fill: C.white, stroke: C.tint3, sw: 3, parent: cardR });
    h.label('One output', 1340, 500, { size: 34, weight: 700, color: C.navy, parent: cardR });
    st.add(cardL, { in: at(0, 'The last heading', 0.2), out: at(4, null, 0.3), still: true });
    st.add(cardR, { in: at(0, 'The last heading', 0.5), out: at(4, null, 0.3), still: true });
    st.add(box(h, 560, 290, 600, 80, 'Acceptance criteria', 'support', { size: 34, stroke: C.navy, sw: 3 }), { in: at(1, 'They differ from', 0.5), out: at(2, null, 0) });
    st.add(h.label('Client accepts the delivered system', 560, 365, { size: 28, weight: 600, color: C.ink }), { in: at(1, 'Acceptance criteria say', 0.3), out: at(2, null, 0) });
    st.add(box(h, 1280, 290, 600, 80, 'Success criteria', 'main', { size: 34 }), { in: at(1, 'Success criteria say'), out: at(2, null, 0) });
    st.add(h.label('One output is good enough to use', 1280, 365, { size: 28, weight: 600, color: C.ink }), { in: at(1, 'Success criteria say', 0.3), out: at(2, null, 0) });
    st.add(arrow(h, 860, 660, 1020, 660, { w: 8, head: 24 }), { in: at(1, 'evaluate the output later'), out: at(4, null, 0), still: true, dur: 0.5 });
    st.add(h.label('Check', 940, 620, { size: 28, weight: 700, color: C.navy }), { in: at(1, 'evaluate the output later', 0.2), out: at(4, null, 0) });
    /* weak criterion, then the rewrite */
    st.add(box(h, 520, 590, 580, 70, 'Be accurate', 'warn', { size: 30, shadow: false }), { in: at(2, 'cannot be checked'), out: at(3, 'The rewrite says', 0), dim: [[3, 'A weak criterion', 0.6]] });
    st.add(pill(h, 520, 665, 'Cannot be checked', 'warn', { size: 28, w: 300 }), { in: at(2, 'cannot guide'), out: at(3, 'The rewrite says', 0) });
    const rows = [['One figure', 'give one figure', 'Figure'], ['Quote its source sentence', 'quote its source sentence', 'Quote'], ['Say not found if absent', 'say not found', 'Not found option']];
    rows.forEach(([t, p, o], k) => {
      const y = 590 + k * 90;
      st.add(box(h, 520, y, 580, 70, t, 'support', { size: 28, stroke: C.navy, sw: 3, shadow: false }), { in: at(3, p), out: at(4, null, 0.3) });
      st.add(tick(h, 1190, y, o, 'ok', { size: 28, r: 20 }), { in: at(3, p, 0.5), out: at(4, null, 0.3) });
    });
    st.add(pill(h, 1340, 822, 'Written before sending', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(3, 'Each can be ticked'), out: at(4, null, 0.3) });
    /* snapshots */
    st.add(srcTag(h, 960, 290, 'OpenAI prompt engineering guide, undated'), { in: at(4, 'OpenAI'), });
    st.add(box(h, 1130, 520, 340, 100, 'Snapshot A', 'support', { size: 34, stroke: C.navy, sw: 3 }), { in: at(4, 'model snapshots') });
    st.add(box(h, 1530, 520, 340, 100, 'Snapshot B', 'support', { size: 34, stroke: C.navy, sw: 3 }), { in: at(4, 'model snapshots', 0.4) });
    st.add(box(h, 360, 520, 360, 100, 'Same checklist', 'main', { size: 32 }), { in: at(4, 'Written checks') });
    st.add(arrow(h, 540, 520, 940, 520, { w: 8, head: 24 }), { in: at(4, 'Written checks', 0.4), still: true, dur: 0.6 });
    st.add(pill(h, 1130, 640, 'Answer shifts', 'warn', { size: 28, w: 280 }), { in: at(4, 'when an answer shifts') });
    st.add(pill(h, 960, 820, 'One task held constant?', 'main', { size: 36 }), { in: at(4, 'held constant') });
  });

  /* ============================================================================ s07: plain prompt and GCS prompt, same task */
  SCENES.s07 = scene((h, st) => {
    st.add(pill(h, 480, 270, 'Mid size general insurer', 'support', { size: 28, w: 480, stroke: C.navy }), { in: at(0, 'general insurer'), dim: [[4, null, 0.4]] });
    st.add(pill(h, 1210, 270, 'COO: claims are too slow', 'support', { size: 28, w: 560, stroke: C.navy }), { in: at(0, 'claims are too slow'), dim: [[4, null, 0.4]] });
    st.add(pill(h, 1650, 270, 'Illustrative', 'ghost', { size: 28, weight: 600, dashed: true, w: 240 }), { in: at(0, 'Now the same discipline', 0.2), dim: [[4, null, 0.4]] });
    /* the constants: one question, two documents */
    const goK = { out: at(4, null, 0) };
    st.add(box(h, 440, 410, 620, 120, ['Question: target time', 'to first contact'], 'main', { size: 30 }), M({ in: at(1, 'hold the task and the sources constant') }, goK));
    st.add(h.doc(1010, 400, 190, 130), M({ in: at(1, 'process notes'), dur: 0.6 }, goK));
    st.add(h.label('Process notes', 1010, 500, { size: 28, weight: 600, color: C.ink }), M({ in: at(1, 'process notes', 0.2) }, goK));
    st.add(h.doc(1400, 400, 190, 130), M({ in: at(1, 'complaint summaries'), dur: 0.6 }, goK));
    st.add(h.label('Complaint summaries', 1400, 500, { size: 28, weight: 600, color: C.ink }), M({ in: at(1, 'complaint summaries', 0.2) }, goK));
    st.add(h.badge(1100, 345, 'stop', 24), M({ in: at(1, 'appears in neither') }, goK));
    st.add(h.badge(1490, 345, 'stop', 24), M({ in: at(1, 'appears in neither', 0.3) }, goK));
    st.add(pill(h, 1720, 410, 'No target', 'stop', { size: 28, w: 230 }), M({ in: at(1, 'appears in neither', 0.2) }, goK));

    /* plain prompt (left) */
    const dimB = { dim: [[4, null, 0.4]] };
    st.add(h.card(480, 740, 760, 320, { r: 26, fill: C.white, stroke: C.navy, sw: 4 }), M({ in: at(2, 'plain prompt says'), still: true }, dimB));
    st.add(pill(h, 480, 625, 'Plain prompt', 'support', { size: 30, stroke: C.navy }), M({ in: at(2, 'plain prompt says', 0.2) }, dimB));
    st.add(h.label('Tell me the target time to', 480, 695, { size: 28, weight: 600, color: C.ink }), M({ in: at(2, 'tell me the target time', 0.3) }, dimB));
    st.add(h.label('first contact, using our documents.', 480, 735, { size: 28, weight: 600, color: C.ink }), M({ in: at(2, 'tell me the target time', 0.5) }, dimB));
    st.add(h.label('Left for the system to decide', 480, 790, { size: 28, weight: 700, color: C.navy }), M({ in: at(2, 'leaves open') }, dimB));
    [['Guess', 190, 150], ['General knowledge', 480, 340], ['Stop', 770, 150]].forEach(([t, x, w], k) => {
      st.add(pill(h, x, 850, t, 'warn', { size: 28, w }), M({ in: at(2, ['may guess', 'general knowledge', 'or stop'][k]) }, dimB));
    });

    /* GCS prompt (right) */
    st.add(h.card(1440, 740, 760, 320, { r: 26, fill: C.white, stroke: C.navy, sw: 4 }), M({ in: at(3, 'GCS prompt states a goal'), still: true }, dimB));
    st.add(pill(h, 1440, 625, 'GCS prompt', 'main', { size: 30 }), M({ in: at(3, 'GCS prompt states a goal', 0.2) }, dimB));
    const rows = [['Goal: one figure and its quote', 'states a goal'], ['Context: these two documents only', 'context is those two documents'], ['Success: figure, quote, or not found', 'success test is']];
    rows.forEach(([t, p], k) => st.add(box(h, 1440, 690 + k * 58, 700, 50, t, 'support', { size: 28, stroke: C.navy, sw: 3, shadow: false }), M({ in: at(3, p) }, dimB)));
    st.add(box(h, 1440, 862, 460, 50, 'Next: report not found', 'ok', { size: 28, sw: 4, shadow: false }), M({ in: at(3, 'report not found') }, dimB));

    st.add(pill(h, 960, 410, 'No run claimed', 'ghost', { size: 36, weight: 700, dashed: true }), { in: at(4, 'ran neither') });
    st.add(pill(h, 960, 505, 'Anything left to chance?', 'main', { size: 40 }), { in: at(4, 'left to chance') });
  });

  /* ============================================================================ s08: what a prompt cannot guarantee */
  SCENES.s08 = scene((h, st) => {
    st.add(box(h, 960, 290, 1320, 100, 'Prompt: written guidance', 'support', { size: 38, stroke: C.navy, sw: 4 }), { in: at(0, 'Quite a lot', 0.2) });
    const goA = { out: at(2, null, 0) };
    st.add(arrow(h, 960, 345, 960, 400, { w: 7, head: 22 }), M({ in: at(1, 'system message'), still: true, dur: 0.4 }, goA));
    st.add(srcTag(h, 960, 440, 'Microsoft Foundry prompt engineering documentation, May 2026'), M({ in: at(1, 'prompt engineering documentation') }, goA));
    st.add(pill(h, 960, 530, 'Influences the model, no guarantee of compliance', 'warn', { size: 30 }), M({ in: at(1, 'does not guarantee compliance') }, goA));

    const G = ['Policies', 'Tool results', 'Budgets', 'Stop rules', 'Approvals'], gx = [330, 640, 940, 1220, 1500];
    st.add(h.label('Also govern a run', 960, 420, { size: 32, weight: 700, color: C.navy }), { in: at(2, 'also govern a run'), still: false });
    G.forEach((t, k) => st.add(pill(h, gx[k], 500, t, 'support', { size: 28, stroke: C.navy }), { in: at(2, ['Explicit policies', 'tool results', 'budgets', 'stop rules', 'approvals'][k]) }));

    /* the control layer drawn as a boundary */
    const bnd = h.card(960, 765, 1620, 270, { r: 30, fill: C.white, stroke: C.navy, sw: 8, shadow: false });
    bnd.setAttribute('stroke-dasharray', '26 14');
    st.add(bnd, { in: at(3, 'permissions are set in code'), still: true });
    st.add(h.label('Application controls', 440, 665, { size: 32, weight: 700, color: C.navy }), { in: at(3, 'permissions are set in code', 0.2) });
    st.add(box(h, 420, 770, 360, 90, 'Document store', 'ok', { size: 30, shadow: false }), { in: at(3, 'searches a document store') });
    st.add(box(h, 900, 770, 300, 90, 'Reply tool', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(3, 'sends replies') });
    st.add(arrow(h, 1060, 770, 1200, 770, { w: 7, head: 22 }), { in: at(3, 'approval step'), still: true, dur: 0.4 });
    st.add(box(h, 1400, 770, 340, 90, 'Approval step', 'warn', { size: 30, shadow: false }), { in: at(3, 'approval step'), out: at(4, 'missing mandatory approval', 0) });
    st.add(srcTag(h, 1260, 665, 'Microsoft least privilege guidance, November 2026'), { in: at(3, 'least privilege guidance'), out: at(4, null, 0) });
    st.add(pill(h, 1260, 665, 'Our own synthesis of the two pages', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(4, 'our own synthesis') });
    st.add(box(h, 1400, 770, 340, 90, ['Missing approval', 'Stop'], 'stop', { size: 28, shadow: false }), { in: at(4, 'whatever the prompt says') });
    st.add(pill(h, 960, 580, 'What do we decide?', 'main', { size: 32 }), { in: at(4, 'what do we decide') });
  });

  /* ============================================================================ s09: decision and vocabulary */
  SCENES.s09 = scene((h, st) => {
    const SX = [360, 960, 1560], ST = ['1  Write', '2  Check', '3  Enforce'];
    const goV = { out: at(3, null, 0) };
    ST.forEach((t, k) => {
      st.add(box(h, SX[k], 320, 420, 100, t, 'main', { size: 38 }), M({ in: at(0, ['The decision has', 'check it against', 'what the application enforces'][k]) }, goV));
      if (k < 2) st.add(arrow(h, SX[k] + 230, 320, SX[k + 1] - 230, 320, { w: 8, head: 24 }), M({ in: at(0, ['check it against', 'what the application enforces'][k], -0.3), still: true, dur: 0.4 }, goV));
    });
    st.add(pill(h, 360, 440, 'Stated before the output', 'support', { size: 28, w: 500, stroke: C.navy }), M({ in: at(1, 'Writing first matters') }, goV));
    st.add(pill(h, 960, 440, 'Each criterion can be ticked', 'support', { size: 28, w: 540, stroke: C.navy }), M({ in: at(1, 'cannot be ticked') }, goV));
    st.add(pill(h, 1560, 440, 'Application sets access', 'support', { size: 28, w: 500, stroke: C.navy }), M({ in: at(1, 'cannot be ticked', 1.5) }, goV));

    st.add(h.card(960, 680, 1240, 250, { r: 26, fill: C.white, stroke: C.navy, sw: 4 }), M({ in: at(2, 'illustrative first contact prompt'), still: true }, goV));
    st.add(h.label('Illustrative first contact prompt', 960, 590, { size: 34, weight: 700, color: C.navy }), M({ in: at(2, 'illustrative first contact prompt', 0.2) }, goV));
    [['One figure', 'its figure', 460], ['A quote', 'its quote', 880], ['Not found option', 'not found option', 1260]].forEach(([t, p, x]) => {
      st.add(tick(h, x, 690, t, 'ok', { size: 28, r: 20 }), M({ in: at(2, p) }, goV));
    });
    st.add(pill(h, 960, 752, 'Idea only, nothing sent', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(2, 'Only then is anything sent') }, goV));

    /* Foundry names */
    const goN = { out: at(4, null, 0) };
    st.add(h.label('Earlier names', 460, 330, { size: 30, weight: 700, color: C.navy }), M({ in: at(3, 'earlier names') }, goN));
    st.add(box(h, 460, 420, 440, 84, 'Azure AI Studio', 'ghost', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'Azure AI Studio') }, goN));
    st.add(box(h, 460, 530, 440, 84, 'Azure AI Foundry', 'ghost', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'Azure AI Foundry', 0) }, goN));
    st.add(h.label('Current name', 1300, 330, { size: 30, weight: 700, color: C.navy }), M({ in: at(3, 'current name') }, goN));
    st.add(box(h, 1300, 475, 560, 130, 'Microsoft Foundry', 'main', { size: 44 }), M({ in: at(3, 'Some vocabulary', 0.2) }, goN));
    st.add(arrow(h, 700, 475, 1000, 475, { w: 8, head: 26 }), M({ in: at(3, 'current name', 0.4), still: true, dur: 0.5 }, goN));
    st.add(box(h, 960, 700, 1100, 90, 'One Foundry resource, with projects', 'support', { size: 34, stroke: C.navy, sw: 3 }), M({ in: at(3, 'single Foundry resource') }, goN));
    st.add(srcTag(h, 960, 830, 'Microsoft Foundry overview, September 2026'), M({ in: at(3, 'overview') }, goN));

    /* project, deployment, model call */
    st.add(h.card(1200, 495, 1240, 410, { r: 34, fill: C.tint1, stroke: C.navy, sw: 6, shadow: false }), { in: at(4, 'A project holds our work'), still: true });
    st.add(h.label('Project', 700, 340, { size: 36, weight: 700, color: C.navy }), { in: at(4, 'A project holds our work', 0.2) });
    st.add(box(h, 1380, 500, 420, 130, ['Deployment', 'a named model'], 'main', { size: 32 }), { in: at(4, 'a deployment is') });
    st.add(box(h, 330, 500, 300, 100, 'Prompt', 'doc', { size: 36 }), { in: at(4, 'model call is one request'), still: false });
    st.add(arrow(h, 490, 500, 1160, 500, { w: 9, head: 28 }), { in: at(4, 'model call is one request', 0.3), still: true, dur: 0.9 });
    st.add(h.label('Model call', 830, 450, { size: 32, weight: 700, color: C.navy }), { in: at(4, 'model call is one request', 0.5) });
    st.add(tick(h, 170, 640, 'Written and checked', 'ok', { size: 28, r: 20 }), { in: at(4, 'write and check the prompt') });
    st.add(box(h, 1200, 800, 640, 90, 'Application enforces the rest', 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(4, 'enforces the rest') });
  });
})();
