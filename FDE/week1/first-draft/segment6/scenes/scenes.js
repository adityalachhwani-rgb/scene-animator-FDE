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

  /* helpers for this video */
  const lag = (a, d) => [a[0], a[1], (a[2] || 0) + d];
  const gone = n => ({ out: at(n, null, 0) });
  const dimTo = (n, lv) => ({ dim: [[n, null, lv]] });
  /* a plain bordered sheet (document, answer): returns the group */
  function sheet(h, cx, cy, w, hh, o) {
    o = o || {};
    const gr = h.group();
    h.card(cx, cy, w, hh, { r: 22, fill: o.fill || C.white, stroke: o.stroke || C.navy, sw: o.sw || 4, shadow: true, parent: gr });
    return gr;
  }
  const text = (h, s, x, y, o) => h.label(s, x, y, M({ size: 30, weight: 600, color: C.ink, anchor: 'start' }, o || {}));

  /* ============================================================================ s01 */
  SCENES.s01 = scene((h, st) => {
    /* phase A: an answer that reads well is passed on; the model writes likely text and nothing checks it */
    const gA = gone(2);
    st.add(box(h, 960, 480, 520, 170, ['An answer', 'that reads well'], 'doc', { size: 40 }), M({ in: at(0, 'An answer that reads well') }, gA));
    st.add(arrow(h, 1236, 480, 1396, 480, { w: 9 }), M({ in: at(0, 'gets passed on'), still: true, dur: 0.6 }, gA));
    st.add(box(h, 1580, 480, 320, 110, 'Passed on', 'support', { size: 36, stroke: C.navy, sw: 4 }), M({ in: at(0, 'gets passed on', 0.3) }, gA));
    st.add(box(h, 330, 480, 300, 120, 'Model', 'main', { size: 42 }), M({ in: at(1, 'A model produces') }, gA));
    st.add(arrow(h, 486, 480, 684, 480, { w: 9 }), M({ in: at(1, 'most likely to come next'), still: true, dur: 0.6 }, gA));
    st.add(h.label('Likely text', 585, 424, { size: 30, weight: 700, color: C.navy }), M({ in: at(1, 'most likely to come next', 0.2) }, gA));
    st.add(box(h, 960, 740, 620, 100, 'No check inside the process', 'ghost', { size: 32, stroke: C.red, sw: 4, dashed: true }), M({ in: at(1, 'Nothing in that process checks') }, gA));
    st.add(h.badge(1340, 740, 'stop', 28), M({ in: at(1, 'Nothing in that process checks', 0.3), s0: 0.5 }, gA));

    /* phase B: one sentence, three independent marks */
    const gB = gone(4);
    st.add(box(h, 960, 360, 1180, 120, 'A clear, well written answer sentence', 'doc', { size: 40 }), M({ in: at(2, 'Take one answer') }, gB));
    const px = [400, 960, 1520], pl = [['Reads well', 'fluency'], ['True in the world', 'factual accuracy'], ['Backed by the material', 'source support']];
    const ph = [at(2, 'It reads well'), at(2, 'It agrees with the real world'), at(2, 'the material the model was given')];
    px.forEach((x, k) => {
      const ax = [[560, 420], [960, 960], [1360, 1500]][k];
      st.add(arrow(h, ax[0], 424, ax[1], 562, { w: 7, head: 22 }), M({ in: ph[k], still: true, dur: 0.6 }, gB));
      st.add(box(h, x, 620, 480, 112, pl[k], 'support', { size: 32, stroke: C.navy, sw: 4 }), M({ in: lag(ph[k], 0.2) }, gB));
    });
    st.add(tick(h, 335, 790, 'Present', 'ok', { size: 30 }), M({ in: at(3, 'Any one mark can be present') }, gB));
    st.add(tick(h, 895, 790, 'Missing', 'stop', { size: 30 }), M(gB, { in: at(3, 'while the others are missing'), out: at(3, 'a true answer can go beyond', 0) }));
    st.add(tick(h, 895, 790, 'Present', 'ok', { size: 30 }), M({ in: at(3, 'a true answer can go beyond', 1.0) }, gB));
    st.add(tick(h, 1455, 790, 'Missing', 'stop', { size: 30 }), M({ in: at(3, 'while the others are missing', 0.4) }, gB));

    /* phase C: each property needs a reference */
    st.add(box(h, 560, 500, 480, 130, 'The real world', 'support', { size: 38, stroke: C.navy, sw: 4 }), { in: at(4, 'its own reference') });
    st.add(box(h, 1360, 500, 480, 130, 'The supplied material', 'support', { size: 38, stroke: C.navy, sw: 4 }), { in: at(4, 'its own reference', 0.4) });
    st.add(box(h, 960, 500, 110, 110, '?', 'main', { size: 70, r: 55 }), { in: at(4, 'What are those references') });
  });

  /* ============================================================================ s02 */
  SCENES.s02 = scene((h, st) => {
    const g0 = gone(1), g4 = gone(4);
    st.add(pill(h, 960, 330, 'Hallucination', 'main', { size: 44 }), M({ in: at(0, null, 0.4) }, g0));
    st.add(arrow(h, 860, 392, 700, 520, { w: 8, head: 24 }), M({ in: at(0, 'two different failures'), still: true, dur: 0.6 }, g0));
    st.add(arrow(h, 1060, 392, 1220, 520, { w: 8, head: 24 }), M({ in: at(0, 'two different failures', 0.2), still: true, dur: 0.6 }, g0));
    st.add(pill(h, 640, 580, 'Failure one', 'support', { size: 36, stroke: C.navy, sw: 3 }), M({ in: at(0, 'two different failures', 0.4) }, g0));
    st.add(pill(h, 1280, 580, 'Failure two', 'support', { size: 36, stroke: C.navy, sw: 3 }), M({ in: at(0, 'two different failures', 0.7) }, g0));

    /* the answer and its two references */
    st.add(box(h, 960, 690, 520, 130, 'Model answer', 'doc', { size: 40 }), M({ in: at(1, 'A survey of hallucination') }, g4));
    st.add(srcTag(h, 960, 810, 'Huang and colleagues, survey, 2023, updated 2024'), M({ in: at(1, 'by Huang and colleagues') }, dimTo(4, 0.5)));
    st.add(h.label('Factuality hallucination', 470, 285, { size: 34, weight: 700, color: C.navy }), M({ in: at(1, 'Factuality hallucination is') }, g4));
    st.add(h.label('Conflicts with the world', 470, 328, { size: 28, weight: 600, color: C.ink }), M({ in: at(1, 'verifiable real world facts') }, g4));
    st.add(box(h, 470, 420, 520, 110, 'Real world facts', 'support', { size: 36, stroke: C.navy, sw: 4 }), M({ in: at(1, 'verifiable real world facts') }, g4));
    st.add(arrow(h, 800, 626, 590, 480, { w: 8, head: 26 }), M({ in: at(1, 'a discrepancy between generated content', 0.2), still: true, dur: 0.7 }, g4));

    st.add(h.label('Faithfulness hallucination', 1450, 285, { size: 34, weight: 700, color: C.navy }), M({ in: at(2, 'faithfulness hallucination as a divergence') }, g4));
    st.add(h.label('Departs from the input or itself', 1450, 328, { size: 28, weight: 600, color: C.ink }), M({ in: at(2, 'from the user') }, g4));
    st.add(box(h, 1450, 420, 520, 110, 'Supplied material', 'support', { size: 36, stroke: C.navy, sw: 4 }), M({ in: at(2, 'from the user') }, g4));
    st.add(arrow(h, 1120, 626, 1330, 480, { w: 8, head: 26 }), M({ in: at(2, 'a lack of self consistency'), still: true, dur: 0.7 }, g4));

    st.add(h.badge(740, 380, 'stop', 26), M({ in: at(3, 'fail the first test'), s0: 0.5 }, g4));
    st.add(h.badge(1180, 380, 'stop', 26), M({ in: at(3, 'the second'), s0: 0.5 }, g4));

    /* the survey is a taxonomy; does unsupported mean false */
    st.add(pill(h, 540, 590, 'First test', 'ghost', { size: 28, dashed: true }), M({ in: at(3, null, 0.4) }, g4));
    st.add(pill(h, 1380, 590, 'Second test', 'ghost', { size: 28, dashed: true }), M({ in: at(3, null, 1.0) }, g4));
    st.add(pill(h, 960, 410, 'A taxonomy of failures', 'support', { size: 34, stroke: C.navy, sw: 3 }), { in: at(4, 'sorts failures', 0.3) });
    st.add(pill(h, 960, 540, 'Unsupported means false?', 'main', { size: 38 }), { in: at(4, 'does that make it false') });
  });

  /* ============================================================================ s03 */
  SCENES.s03 = scene((h, st) => {
    const g4 = gone(4);
    st.add(sheet(h, 480, 560, 640, 500), M({ in: at(0, null, 0.3), still: true }, g4));
    st.add(pill(h, 480, 310, 'Supplied document', 'main', { size: 32 }), M({ in: at(0, null, 0.3) }, g4));
    st.add(h.label('Report due Friday.', 480, 560, { size: 44, weight: 700, color: C.navy }), M({ in: at(0, 'the supplied material', 0.3) }, g4));

    st.add(h.label('Statements to check', 1400, 262, { size: 32, weight: 700, color: C.navy }), M({ in: at(1, null, 0.3) }, g4));
    const rows = [[380, 'The report is due Friday', at(1, 'The first matches the document'), [1050, 380, 806, 500]],
                  [560, 'The report is due Monday', at(1, 'The second says the opposite'), [1050, 560, 806, 560]],
                  [740, 'The report has twelve pages', at(1, 'a detail the document never raises'), [1050, 740, 806, 620]]];
    rows.forEach(r => {
      st.add(box(h, 1400, r[0], 700, 100, r[1], 'support', { size: 34, stroke: C.navy, sw: 4 }), M({ in: r[2] }, g4));
      st.add(arrow(h, r[3][0], r[3][1], r[3][2], r[3][3], { w: 7, head: 22 }), M({ in: lag(r[2], 0.3), still: true, dur: 0.6 }, g4));
    });
    st.add(pill(h, 1230, 467, 'Supported', 'ok', { size: 28 }), M({ in: at(1, 'The first matches the document', 1.2) }, g4));
    st.add(h.badge(1790, 380, 'ok', 26), M({ in: at(1, 'The first matches the document', 1.2), s0: 0.5 }, g4));
    st.add(pill(h, 1230, 647, 'Contradiction', 'stop', { size: 28 }), M({ in: at(2, 'is a contradiction') }, g4));
    st.add(h.badge(1790, 560, 'stop', 26), M({ in: at(2, 'is a contradiction'), s0: 0.5 }, g4));
    st.add(pill(h, 1230, 827, 'Unsupported', 'warn', { size: 28 }), M({ in: at(2, 'is unsupported by the document') }, g4));
    st.add(h.badge(1790, 740, 'warn', 26), M({ in: at(2, 'is unsupported by the document'), s0: 0.5 }, g4));
    st.add(pill(h, 1610, 827, 'May be true outside', 'ghost', { size: 28, dashed: true }), M({ in: at(2, 'It may even be true') }, g4));
    st.add(h.card(1400, 740, 724, 112, { r: 24, fill: 'none', stroke: C.navy, sw: 6, shadow: false }), M({ in: at(3, null, 0.3), still: true }, g4));
    st.add(pill(h, 480, 880, 'Needs a decision', 'main', { size: 30 }), M({ in: at(3, 'still needs a decision') }, g4));

    st.add(pill(h, 960, 430, 'Agreement with the material', 'support', { size: 36, stroke: C.navy, sw: 3 }), { in: at(4, null, 0.8) });
    st.add(pill(h, 960, 570, 'How many results?', 'main', { size: 42 }), { in: at(4, 'How many different results') });
  });

  /* ============================================================================ s04 */
  SCENES.s04 = scene((h, st) => {
    const g1 = gone(1), g4 = gone(4);
    st.add(pill(h, 760, 440, 'Right', 'ghost', { size: 46, stroke: C.navy, sw: 3 }), M({ in: at(0, null, 0.4) }, g1));
    st.add(pill(h, 1160, 440, 'Wrong', 'ghost', { size: 46, stroke: C.navy, sw: 3 }), M({ in: at(0, null, 0.8) }, g1));
    st.add(pill(h, 960, 620, 'What next?', 'main', { size: 40 }), M({ in: at(0, 'hides what to do next') }, g1));

    const Y = [300, 440, 580, 720];
    const stm = [['Due Monday, the document says Friday', 'ghost'], ['The report has twelve pages', 'ghost'], ['A needed fact is absent', 'ghost'], ['Who reviewed it? The record is silent', 'ghost']];
    const tag = [['Incorrect', 'contradiction'], ['Unsupported', 'unsupported addition'], ['Missing', 'omitted required fact'], ['Explicitly unavailable', 'the evidence is unavailable']];
    const sIn = [at(1, 'A contradiction is an answer'), at(1, 'An unsupported addition is a statement'), at(2, 'An omitted required fact'), at(2, 'some questions have no answer')];
    const tIn = [at(1, 'we call it incorrect'), at(1, 'we call that one unsupported'), at(2, 'we call it missing'), at(2, 'the evidence is unavailable')];
    Y.forEach((y, k) => {
      st.add(box(h, 500, y, 760, 104, stm[k][0], 'support', { size: 32, stroke: C.navy, sw: 3, dashed: k === 2 }), M({ in: sIn[k] }, g4));
      st.add(arrow(h, 900, y, 1040, y, { w: 8, head: 24 }), M({ in: tIn[k], still: true, dur: 0.5 }, g4));
      st.add(box(h, 1440, y, 760, 104, tag[k], 'main', { size: 30 }), M({ in: lag(tIn[k], 0.2) }, g4));
    });
    st.add(h.label('Statement', 500, 222, { size: 32, weight: 700, color: C.navy }), M({ in: at(3, 'Look at the four together') }, g4));
    st.add(h.label('Finding', 1440, 222, { size: 32, weight: 700, color: C.navy }), M({ in: at(3, 'Look at the four together', 0.2) }, g4));
    st.add(pill(h, 960, 850, 'A different repair for each', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'a different repair') }, g4));

    st.add(pill(h, 960, 420, 'Name it, then fix it', 'support', { size: 36, stroke: C.navy, sw: 3 }), { in: at(4, null, 0.8) });
    st.add(pill(h, 960, 560, 'What is the fixed reference?', 'main', { size: 42 }), { in: at(4, 'a reference that is fixed in advance') });
  });

  /* ============================================================================ s05 */
  SCENES.s05 = scene((h, st) => {
    const g4 = dimTo(4, 0.45);
    st.add(pill(h, 520, 240, 'Insurer, illustrative', 'ghost', { size: 28, dashed: true }), M({ in: at(0, 'general insurer') }, g4));
    st.add(pill(h, 1330, 240, 'Gold set', 'main', { size: 36 }), M({ in: at(0, null, 0.4) }, g4));
    [['Verified', 1010, at(1, 'verified reference material')], ['Fixed first', 1310, at(1, 'before the run')], ['Mixed cases', 1610, at(1, 'ordinary, conflicting and unanswerable')]]
      .forEach(t => st.add(pill(h, t[1], 320, t[0], 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: t[2] }, g4)));

    st.add(sheet(h, 520, 570, 700, 500), M({ in: at(2, 'short fictional extract'), still: true }, g4));
    st.add(pill(h, 520, 345, 'Fictional extract: process note', 'ghost', { size: 28, dashed: true }), M({ in: at(2, 'short fictional extract') }, g4));
    const L = [['Handlers review low value cases', 450, at(2, 'handlers review low value cases')], ['within five working days.', 495, at(2, 'within five working days')],
               ['Higher value cases go to a senior', 580, at(2, 'Higher value cases go to a senior assessor')], ['assessor. Payment waits for the', 625, at(2, 'payment waits for the')], ["assessor's sign off.", 670, at(2, 'sign off')]];
    L.forEach(l => st.add(text(h, l[0], 190, l[1], { size: 32 }), M({ in: l[2] }, g4)));

    const Y = [420, 530, 640, 750], F = ['Low value cases go to a handler', 'Higher value cases go to a senior assessor', 'Payment waits for sign off', 'How long an assessor takes'];
    const FI = [at(3, 'write four required', 0.2), at(3, 'Higher value cases go to a senior assessor'), at(3, 'Payment waits for sign off'), at(3, 'The fourth asks')];
    Y.forEach((y, k) => {
      st.add(box(h, 1330, y, 800, 92, F[k], 'support', { size: 30, stroke: k === 3 ? C.yellow : C.navy, sw: k === 3 ? 5 : 4, dashed: k === 3 }), M({ in: FI[k] }, g4));
    });
    st.add(pill(h, 1330, 832, 'Evidence unavailable', 'warn', { size: 28, sw: 3 }), M({ in: at(3, 'the extract never says') }, g4));
    st.add(h.card(1330, 750, 816, 106, { r: 24, fill: 'none', stroke: C.navy, sw: 7, shadow: false }), { in: at(4, 'correct answer to the fourth'), still: true, out: at(4, 'How do we split', 0), dim: [] });
    st.add(pill(h, 960, 905, 'How do we split an answer?', 'main', { size: 34 }), { in: at(4, 'How do we split') });
  });

  /* ============================================================================ s06 */
  SCENES.s06 = scene((h, st) => {
    const g5 = gone(5);
    st.add(h.label('Required facts', 480, 850, { size: 30, weight: 700, color: C.navy, anchor: 'end' }), { in: at(0, 'four required facts') });
    [600, 790, 980, 1170].forEach((x, k) => st.add(pill(h, x, 850, 'Fact ' + (k + 1), 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(0, 'four required facts', 0.3 + 0.25 * k) }));

    st.add(sheet(h, 480, 450, 700, 320), M({ in: at(1, 'an illustrative answer'), still: true }, g5));
    st.add(pill(h, 480, 270, 'Illustrative answer, no model was run', 'ghost', { size: 28, dashed: true }), M({ in: at(1, 'an illustrative answer') }, g5));
    [['Handlers review low value cases', 375, at(1, 'handlers review low value cases within')], ['within three working days.', 420, at(1, 'within three working days')],
     ['A senior assessor takes about', 495, at(1, 'a senior assessor takes about two days')], ['two days.', 540, at(1, 'two days', 0)]].forEach(l => {
      st.add(text(h, l[0], 150, l[1], { size: 32 }), M({ in: l[2] }, g5));
    });

    st.add(pill(h, 1400, 235, 'Smallest checkable statement', 'ghost', { size: 28, dashed: true }), M({ in: at(2, null, 0.3) }, g5));
    const CY = [340, 470, 600], CT = [['Claim 1', 'Handlers review low value cases'], ['Claim 2', 'Within three working days'], ['Claim 3', 'An assessor takes about two days']];
    const CI = [at(2, 'that handlers review low value cases'), at(2, 'within three working days'), at(2, 'The second sentence holds one')];
    const AY = [[836, 420, 1012, 340], [836, 450, 1012, 470], [836, 500, 1012, 600]];
    CY.forEach((y, k) => {
      st.add(arrow(h, AY[k][0], AY[k][1], AY[k][2], AY[k][3], { w: 7, head: 22 }), M({ in: CI[k], still: true, dur: 0.5 }, g5));
      st.add(box(h, 1400, y, 760, 100, CT[k], 'main', { size: 30 }), M({ in: CI[k] }, g5));
    });

    st.add(h.badge(1800, 340, 'ok', 24), M({ in: at(3, null, 0.5), s0: 0.5 }, g5));
    st.add(h.badge(1800, 470, 'stop', 24), M({ in: at(3, null, 1.5), s0: 0.5 }, g5));
    st.add(srcTag(h, 480, 690, 'FActScore, Min and colleagues, 2023'), M({ in: at(3, 'FActScore, a twenty twenty three method') }, gone(5)));
    st.add(pill(h, 480, 765, 'Share of atomic facts supported', 'support', { size: 28, stroke: C.navy, sw: 3 }), M(g5, { in: at(3, 'percentage of atomic facts'), out: at(4, 'precision and leaves recall out') }));
    st.add(pill(h, 1400, 710, 'Precision only, recall left out', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(4, 'precision and leaves recall out') }, g5));
    st.add(box(h, 1560, 815, 520, 100, ['58 percent', 'ChatGPT, biographies, 2023'], 'ghost', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(4, 'fifty eight percent') }, g5));
    st.add(box(h, 480, 765, 620, 84, 'Splitting rule: written down', 'main', { size: 30 }), M({ in: at(4, 'Our splitting rule', 0.9) }, g5));

    st.add(pill(h, 480, 470, 'Check them how?', 'main', { size: 40 }), { in: at(5, null, 0.8) });
  });

  /* ============================================================================ s07 */
  SCENES.s07 = scene((h, st) => {
    const g5 = gone(5);
    st.add(h.label('Claims', 360, 215, { size: 34, weight: 700, color: C.navy }), M({ in: at(0, 'three claims') }, g5));
    st.add(h.label('Required facts', 1560, 215, { size: 34, weight: 700, color: C.navy }), M({ in: at(0, 'four facts') }, g5));
    const CY = [430, 560, 690], CT = ['Handlers review low value', 'Within three working days', 'Assessor takes two days'];
    CY.forEach((y, k) => st.add(box(h, 360, y, 520, 100, CT[k], 'main', { size: 28 }), M({ in: at(0, 'three claims', 0.3 + 0.25 * k) }, g5)));
    const FY = [410, 520, 630, 740], FT = ['Handler for low value cases', 'Higher value to assessor', 'Payment waits for sign off', 'Assessor time: unavailable'];
    FY.forEach((y, k) => st.add(box(h, 1560, y, 520, 96, FT[k], 'support', { size: 28, stroke: k === 3 ? C.yellow : C.navy, sw: 4, dashed: k === 3 }), M({ in: at(0, 'four facts', 0.3 + 0.25 * k) }, g5)));

    /* direction one, then direction two (same band, one after the other) */
    const g3 = gone(3);
    st.add(h.label('Direction one: claim against material', 760, 265, { size: 30, weight: 700, color: C.navy }), M({ in: at(1, 'Direction one runs from the answer') }, g3));
    st.add(arrow(h, 480, 315, 1040, 315, { w: 9 }), M({ in: at(1, 'Direction one runs from the answer'), still: true, dur: 0.8 }, g3));
    st.add(h.label('Direction two: fact against answer', 1160, 265, { size: 30, weight: 700, color: C.navy }), M({ in: at(3, 'Direction two runs from the facts', 0.8) }, g5));
    st.add(arrow(h, 1440, 315, 880, 315, { w: 9 }), M({ in: at(3, 'Direction two runs from the facts', 0.8), still: true, dur: 0.8 }, g5));

    /* claim verdicts (right of each claim) */
    const cv = [['Supported', 'ok', at(2, 'is supported')], ['Contradicted', 'stop', at(2, 'is contradicted')], ['Unsupported', 'warn', at(2, 'two days is unsupported')]];
    cv.forEach((v, k) => {
      st.add(h.badge(665, CY[k], v[1], 24), M({ in: v[2], s0: 0.5 }, g5));
      st.add(text(h, v[0], 705, CY[k], { size: 28, weight: 700 }), M({ in: v[2] }, g5));
    });
    /* fact verdicts (left of each fact) */
    const fv = [['Present', 'ok', at(4, 'The handler fact is present')], ['Omitted', 'stop', at(4, 'The senior assessor')], ['Omitted', 'stop', at(4, 'sign off facts')], ['Wrongly filled', 'stop', at(4, 'filled with two days')]];
    fv.forEach((v, k) => {
      st.add(h.badge(1255, FY[k], v[1], 24), M({ in: v[2], s0: 0.5 }, g5));
      st.add(h.label(v[0], 1215, FY[k], { size: 28, weight: 700, color: C.ink, anchor: 'end' }), M({ in: v[2] }, g5));
    });

    st.add(pill(h, 960, 420, 'Findings need an owner', 'support', { size: 36, stroke: C.navy, sw: 3 }), { in: at(5, null, 0.8) });
    st.add(pill(h, 960, 560, 'Who owns the findings?', 'main', { size: 40 }), { in: at(5, 'Who is responsible') });
    st.add(pill(h, 860, 365, 'Applied to the extract', 'ghost', { size: 28, dashed: true }), M({ in: at(2, null, 0.3), out: at(3, null, 0) }, {}));
  });

  /* ============================================================================ s08 */
  SCENES.s08 = scene((h, st) => {
    const g4 = dimTo(4, 0.35);
    st.add(box(h, 250, 420, 280, 120, 'Check', 'main', { size: 40 }), M({ in: at(0, 'Findings do nothing') }, g4));
    st.add(arrow(h, 400, 420, 490, 420, { w: 8, head: 24 }), M({ in: at(0, 'Findings do nothing', 0.3), still: true, dur: 0.5 }, g4));
    st.add(box(h, 640, 420, 280, 120, 'Findings', 'doc', { size: 40 }), M({ in: at(0, 'Findings do nothing', 0.5) }, g4));
    st.add(pill(h, 640, 290, 'Owner?', 'warn', { size: 34, sw: 4, dashed: true }), M({ in: at(0, 'somebody owns them'), out: at(3, 'A named person signs') }, g4));

    /* evaluation and testing are coupled */
    const g2 = gone(2);
    st.add(box(h, 500, 690, 360, 110, 'Evaluation', 'support', { size: 38, stroke: C.navy, sw: 4 }), M({ in: at(1, 'evaluating AI workloads') }, g2));
    st.add(box(h, 1420, 690, 360, 110, 'Testing', 'support', { size: 38, stroke: C.navy, sw: 4 }), M({ in: at(1, 'evaluating AI workloads', 0.3) }, g2));
    st.add(arrow(h, 700, 665, 1220, 665, { w: 8, head: 24 }), M({ in: at(1, 'coupled in actual implementation'), still: true, dur: 0.7 }, g2));
    st.add(arrow(h, 1220, 715, 700, 715, { w: 8, head: 24 }), M({ in: at(1, 'coupled in actual implementation', 0.3), still: true, dur: 0.7 }, g2));
    st.add(h.label('Complementary, never a replacement', 960, 775, { size: 30, weight: 700, color: C.navy }), M({ in: at(1, 'They complement each other') }, g2));
    st.add(srcTag(h, 960, 850, 'Microsoft Well Architected, August 2025'), M({ in: at(1, 'Microsoft') }, g2));

    /* a gold set covers only what it contains */
    const g3 = gone(3);
    st.add(sheet(h, 640, 690, 840, 190, { stroke: C.navy, sw: 4, fill: C.tint1 }), M({ in: at(2, 'covers only what it contains'), still: true }, g3));
    st.add(pill(h, 640, 595, 'Gold set', 'main', { size: 30 }), M({ in: at(2, 'covers only what it contains') }, g3));
    [340, 550, 760, 970].forEach((x, k) => st.add(pill(h, x, 700, 'Fact ' + (k + 1), 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'covers only what it contains', 0.3 + 0.2 * k) }, g3)));
    st.add(box(h, 1480, 690, 440, 100, 'Five working days', 'ghost', { size: 30, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'never asks about the five working days') }, g3));
    st.add(h.label('Outside the set', 1480, 760, { size: 28, weight: 600, color: C.ink }), M({ in: at(2, 'never asks about the five working days', 0.3) }, g3));
    st.add(pill(h, 1480, 830, 'Direction one still checks it', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'although direction one can') }, g3));
    st.add(pill(h, 640, 830, 'Extend as new cases appear', 'ghost', { size: 28, dashed: true }), M({ in: at(2, 'We extend a set') }, g3));

    /* a named person signs */
    st.add(arrow(h, 790, 420, 880, 420, { w: 8, head: 24 }), M({ in: at(3, 'A named person signs'), still: true, dur: 0.5 }, g4));
    st.add(box(h, 1030, 420, 280, 120, 'Sign off', 'main', { size: 40 }), M({ in: at(3, 'A named person signs') }, g4));
    st.add(box(h, 1030, 600, 360, 92, 'Named owner', 'ghost', { size: 34, stroke: C.navy, sw: 4 }), M({ in: at(3, 'A named person signs', 0.5) }, g4));
    st.add(arrow(h, 1030, 554, 1030, 492, { w: 7, head: 22 }), M({ in: at(3, 'A named person signs', 0.7), still: true, dur: 0.5 }, g4));
    st.add(bracket(h, 110, 780, 505, -1), M({ in: at(3, 'we run the check and present the findings'), still: true }, g4));
    st.add(h.label('We run the check and present', 445, 555, { size: 28, weight: 700, color: C.navy }), M({ in: at(3, 'we run the check and present the findings', 0.2) }, g4));
    st.add(arrow(h, 1180, 420, 1270, 420, { w: 8, head: 24 }), M({ in: at(3, 'before anything is shared'), still: true, dur: 0.5 }, g4));
    st.add(box(h, 1420, 420, 280, 120, 'Shared', 'ok', { size: 40, sw: 5 }), M({ in: at(3, 'before anything is shared', 0.3) }, g4));

    st.add(pill(h, 960, 690, 'Sign off sits after the check', 'support', { size: 32, stroke: C.navy, sw: 3 }), { in: at(4, null, 0.8) });
    st.add(pill(h, 960, 800, 'What do we do with each finding?', 'main', { size: 38 }), { in: at(4, 'what do we do with each finding') });
  });

  /* ============================================================================ s09 */
  SCENES.s09 = scene((h, st) => {
    const g3 = dimTo(3, 0.45);
    const Y = [290, 410, 530, 650], FN = ['Incorrect', 'Unsupported', 'Missing', 'Explicitly unavailable'];
    const AC = ['Correct it from the material', 'Remove it, or back it with a source', 'Add the fact, or change the instructions', 'Leave as evidence unavailable, never fill'];
    const AI = [at(1, 'corrected from the material'), at(1, 'is removed, or backed by a source'), at(1, 'is added, or the instructions change'), at(2, 'An unanswerable question', 0.3)];
    Y.forEach((y, k) => {
      st.add(box(h, 450, y, 560, 92, FN[k], 'main', { size: 34 }), M({ in: at(0, null, 0.3 + 0.35 * k) }, g3));
      st.add(arrow(h, 750, y, 880, y, { w: 8, head: 24 }), M({ in: AI[k], still: true, dur: 0.5 }, g3));
      st.add(box(h, 1340, y, 880, 92, AC[k], 'support', { size: 30, stroke: C.navy, sw: 4 }), M({ in: AI[k], dur: 0.5 }, g3));
    });
    st.add(box(h, 400, 800, 440, 100, ['Corrected answer', 'every claim supported'], 'ok', { size: 28, sw: 5 }), { in: at(3, 'The corrected answer') });
    st.add(arrow(h, 640, 800, 760, 800, { w: 8, head: 24 }), { in: at(3, 'A named person signs that version'), still: true, dur: 0.5 });
    st.add(box(h, 1030, 800, 520, 100, ['Signed by', 'a named owner'], 'doc', { size: 30 }), { in: at(3, 'A named person signs that version', 0.2) });
    st.add(arrow(h, 1310, 800, 1400, 800, { w: 8, head: 24 }), { in: at(3, 'only then is it shared'), still: true, dur: 0.5 });
    st.add(box(h, 1560, 800, 300, 100, 'Shared', 'main', { size: 36 }), { in: at(3, 'only then is it shared', 0.2) });
    st.add(h.badge(1300, 750, 'ok', 28), { in: at(4, null, 0.4), s0: 0.5 });
  });
})();
