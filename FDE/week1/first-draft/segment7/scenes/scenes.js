/* Week 1, Video 7: Scoring Answers Against Verified Facts. FIRST DRAFT, not approved.
 *
 * Structure: 1. FDE KIT v1 (copied from the Video 1 pilot) plus the extensions this video needs (fraction, outline, slot, row).
 *            2. One scene() per scene; each builds every element at its final place and registers a reveal track with
 *               st.add(el, {in, out, dim}). at(cue, 'phrase', delay) names the spoken moment that triggers it.
 * Colours come only from GL.C. Navy = primary steps, blue = documents, tint = supporting items, red/green/yellow only for stop/success/warning.
 * All figures in the worked examples are illustrative.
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

  /* ---------------------------------------------------------------- kit extensions for Video 7 */
  /* fraction: numerator label, bar and denominator label as three separate groups so each is revealed when it is named. */
  function fraction(h, cx, cy, top, bottom, size, w) {
    size = size || 36;
    const ww = w || Math.max(tw(top, size, 700), tw(bottom, size, 700)) + 40;
    const num = h.group(), line = h.group(), den = h.group();
    h.label(top, cx, cy - size * 0.95, { size, weight: 700, color: C.navy, parent: num });
    h.el('rect', { x: cx - ww / 2, y: cy - 3, width: ww, height: 6, rx: 3, fill: C.navy }, line);
    h.label(bottom, cx, cy + size * 0.95, { size, weight: 700, color: C.ink, parent: den });
    return { num, line, den };
  }
  /* outline: a coloured frame around a row, drawn on its own track. */
  function outline(h, cx, cy, w, hh, color) {
    const g = h.group();
    h.el('rect', { x: cx - w / 2 - 6, y: cy - hh / 2 - 6, width: w + 12, height: hh + 12, rx: 26, fill: 'none', stroke: color, 'stroke-width': 6 }, g);
    return g;
  }
  const lbl = (h, x, y, text, size, color, anchor) => h.label(text, x, y, { size: size || 30, weight: 700, color: color || C.navy, anchor: anchor });
  const slot = (h, cx, cy, w, hh, text, size) => box(h, cx, cy, w, hh, text || [], 'ghost', { dashed: true, size: size || 28, weight: 600 });
  const row = (h, cx, cy, w, hh, text, kind) => box(h, cx, cy, w, hh, text, kind || 'support', { size: 30, stroke: C.navy, sw: 3 });

  /* ============================================================================ s01 */
  SCENES.s01 = scene((h, st) => {
    const X0 = 560, Y1 = 560, Y2 = 710;
    const dimEnd = { dim: [[4, null, 0.3]] };
    const precDim = { dim: [[2, null, 0.5], [3, null, 1.0]] };
    st.add(box(h, 960, 345, 1000, 110, 'One answer from the model', 'doc', { size: 38 }), { in: at(0, 'When a model writes') });
    st.add(slot(h, X0 + 450, Y1, 900, 90, [], 28), M({ in: at(0, 'one score can hide'), still: true }, precDim));
    st.add(slot(h, X0 + 300, Y2, 600, 90, [], 28), { in: at(0, 'what they divide by'), still: true });
    st.add(lbl(h, 100, Y1, 'Claims made', 32, C.ink, 'start'), M({ in: at(0, 'what they divide by', 0.2) }, precDim));
    st.add(lbl(h, 100, Y2, 'Required facts', 32, C.ink, 'start'), { in: at(0, 'what they divide by', 0.4) });
    st.add(growBar(h, X0, Y1, 900, 90, 'main', 'Precision divides by this', { r: 14, size: 30 }), M({ in: at(1, 'everything the answer says'), still: true, dur: 1.0 }, precDim));
    st.add(arrow(h, 960, 410, 960, 506, { w: 7, head: 24 }), M({ in: at(1, 'distinct claims made'), still: true, dur: 0.6 }, precDim));
    st.add(growBar(h, X0, Y2, 600, 90, 'doc', 'Recall divides by this', { r: 14, size: 30 }), M({ in: at(2, 'required to contain'), still: true, dur: 1.0 }, dimEnd));
    st.add(pill(h, 1530, Y2, 'The gold set', 'support', { size: 30 }), M({ in: at(2, 'we call the gold set') }, dimEnd));
    st.add(arrow(h, 1230, Y2, 1330, Y2, { w: 7, head: 22 }), M({ in: at(2, 'we call the gold set'), still: true, dur: 0.4 }, dimEnd));
    st.add(pill(h, 1640, 635, 'Different lengths', 'ghost', { size: 30, dashed: true, weight: 600 }), M({ in: at(3, 'the two can differ') }, dimEnd));
    st.add(pill(h, 960, 850, 'Same answer, two totals', 'main', { size: 32 }), M({ in: at(3, 'counted against both totals') }, dimEnd));
    st.add(pill(h, 1520, 850, 'What is a claim?', 'support', { size: 32, stroke: C.navy, sw: 4 }), { in: at(4, 'What exactly is a claim') });
  });

  /* ============================================================================ s02 */
  SCENES.s02 = scene((h, st) => {
    const CX = [330, 720, 1110, 1500], CY = 325;
    const to1 = { out: at(1, null, 0) }, to2 = { out: at(2, null, 0) }, to3 = { out: at(3, null, 0) };
    /* claim chips: one checkable statement each; a repeat folds into the first */
    st.add(pill(h, 960, 225, 'The unit: a claim', 'main', { size: 30 }), M({ in: at(0, 'Precision starts', 0.1) }, to2));
    CX.forEach((x, k) => {
      st.add(box(h, x, CY, 340, 80, 'Claim ' + (k + 1), 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(0, 'the claim', k * 0.35) }, to2));
    });
    st.add(box(h, 720, 465, 340, 80, 'Claim 2 again', 'ghost', { size: 30, dashed: true, weight: 600 }), M({ in: at(0, 'repeated in other words') }, to1));
    st.add(arrow(h, 720, 421, 720, 371, { w: 6, head: 18 }), M({ in: at(0, 'counts once'), still: true, dur: 0.4 }, to1));
    st.add(pill(h, 1110, 465, 'Counted once', 'support', { size: 30 }), M({ in: at(0, 'counts once', 0.2) }, to1));
    /* fraction and badges */
    [0, 1, 2].forEach(k => st.add(h.badge(CX[k] + 150, CY - 40, 'ok', 22), M({ in: at(1, 'is supported when', k * 0.25), s0: 0.5 }, to2)));
    st.add(h.badge(CX[3] + 150, CY - 40, 'stop', 22), M({ in: at(1, 'backs it'), s0: 0.5 }, to2));
    const f = fraction(h, 560, 620, 'Supported claims', 'Distinct claims made', 38);
    st.add(f.num, M({ in: at(1, 'the supported claims') }, to2));
    st.add(f.line, M({ in: at(1, 'divided by'), still: true }, to2));
    st.add(f.den, M({ in: at(1, 'the distinct claims the answer makes') }, to2));
    st.add(srcTag(h, 1340, 540, 'Google Machine Learning Crash Course, January 2026'), M({ in: at(1, 'Machine Learning Crash Course') }, to2));
    st.add(box(h, 1340, 650, 720, 110, ['True positives /', '(true positives + false positives)'], 'support', { size: 28 }), M({ in: at(1, 'true positives over true positives') }, to2));
    /* FActScore */
    st.add(srcTag(h, 960, 270, 'FActScore, Min and colleagues, May 2023'), M({ in: at(2, 'The FActScore method') }, to3));
    st.add(slot(h, 960, 440, 1000, 90, [], 28), M({ in: at(2, 'atomic facts supported'), still: true }, to3));
    st.add(growBar(h, 460, 440, 580, 90, 'doc', '58 percent supported', { r: 14, size: 30 }), M({ in: at(2, 'fifty eight percent'), still: true, dur: 1.0 }, to3));
    st.add(pill(h, 960, 570, 'Precision, not recall', 'support', { size: 30 }), M({ in: at(2, 'considers precision but not recall') }, to3));
    st.add(lbl(h, 960, 660, 'ChatGPT, biographies, 2023 models', 32), M({ in: at(2, 'on biographies') }, to3));
    st.add(pill(h, 960, 750, 'Not a rate for current models', 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(2, 'models of that year') }, to3));
    /* what low and high precision show */
    st.add(box(h, 520, 400, 720, 130, ['Low precision', 'invented or unsupported content'], 'stop', { size: 32, sw: 5 }), { in: at(3, 'A low precision', 0.5) });
    st.add(box(h, 1400, 400, 720, 130, ['High precision', 'silent on what was left out'], 'support', { size: 32, stroke: C.navy, sw: 4 }), { in: at(3, 'A high precision', 0.5) });
    st.add(box(h, 1400, 570, 720, 100, 'What was left out', 'ghost', { size: 30, dashed: true, weight: 600 }), { in: at(3, 'silent on what was left out') });
    st.add(pill(h, 960, 780, 'Recall counts that other side', 'main', { size: 34 }), { in: at(3, 'the other side') });
  });

  /* ============================================================================ s03 */
  SCENES.s03 = scene((h, st) => {
    const RY = [300, 390, 480, 570, 660];
    const keep = { dim: [[2, null, 0.3]], out: at(3, null, 0) };
    const to2 = { out: at(2, null, 0) };
    RY.forEach((y, k) => st.add(slot(h, 480, y, 640, 74, 'Required fact ' + (k + 1), 30), M({ in: at(0, 'a list written', k * 0.2) }, keep)));
    st.add(pill(h, 480, 225, 'Required facts', 'main', { size: 32 }), M({ in: at(0, 'Recall starts', 0.1) }, keep));
    st.add(pill(h, 1180, 480, 'Gold set', 'main', { size: 32 }), { in: at(0, 'the gold set'), out: at(1, null, 0) });
    st.add(arrow(h, 1040, 480, 810, 480, { w: 7, head: 22 }), { in: at(0, 'the gold set', 0.2), still: true, dur: 0.5, out: at(1, null, 0) });
    [0, 1, 2, 3].forEach(k => st.add(h.badge(850, RY[k], 'ok', 24), M({ in: at(1, 'covered divided by', k * 0.25), s0: 0.5 }, keep)));
    const f = fraction(h, 1350, 460, 'Required facts covered', 'Required facts', 38);
    st.add(f.num, M({ in: at(1, 'the required facts covered') }, to2));
    st.add(f.line, M({ in: at(1, 'divided by the required facts'), still: true }, to2));
    st.add(f.den, M({ in: at(1, 'comes from the gold set') }, to2));
    st.add(srcTag(h, 1350, 650, 'Google Machine Learning Crash Course, January 2026'), M({ in: at(1, 'course gives') }, to2));
    st.add(box(h, 1350, 760, 720, 110, ['True positives /', '(true positives + false negatives)'], 'support', { size: 28 }), M({ in: at(1, 'matching definition') }, to2));
    /* the preprint */
    st.add(srcTag(h, 1350, 260, 'Preprint, April 2026, version one'), M({ in: at(2, 'An April') }, { out: at(3, null, 0) }));
    st.add(pill(h, 1350, 350, 'Recall: covers the relevant facts', 'main', { size: 30 }), M({ in: at(2, 'overlooks recall') }, { out: at(3, null, 0) }));
    st.add(box(h, 1350, 500, 720, 100, 'Reference: facts from retrieved documents', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'retrieved documents') }, { out: at(3, null, 0) }));
    st.add(lbl(h, 1350, 590, 'is a different reference from', 30, C.ink), M({ in: at(2, 'a different reference') }, { out: at(3, null, 0) }));
    st.add(slot(h, 1350, 680, 720, 100, "A client's gold set", 30), M({ in: at(2, 'gold set') }, { out: at(3, null, 0) }));
    /* one answer, two readings */
    st.add(box(h, 520, 430, 640, 150, ['Precision', 'looks strong'], 'ok', { size: 38, sw: 6 }), { in: at(3, 'So one answer') });
    st.add(box(h, 1400, 430, 640, 150, ['Recall', 'looks weak'], 'warn', { size: 38, sw: 6 }), { in: at(3, 'weak on recall') });
    st.add(pill(h, 960, 660, 'One number cannot show both', 'main', { size: 34 }), { in: at(3, 'single number') });
  });

  /* ============================================================================ s04 */
  SCENES.s04 = scene((h, st) => {
    const PX = r => 400 + r * 900, PY = p => 780 - p * 480;
    const go = { out: at(4, null, 0) };
    const ax = h.el('path', { d: 'M400,240 L400,780 L1320,780', fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    st.add(ax, M({ in: at(0, 'Each measure'), still: true }, go));
    const vl = h.el('path', { d: 'M850,260 L850,780', fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' });
    const hl = h.el('path', { d: 'M400,540 L1300,540', fill: 'none', stroke: C.tint3, 'stroke-width': 4, 'stroke-dasharray': '12 10' });
    st.add(vl, M({ in: at(0, 'Take two answers'), still: true }, go));
    st.add(hl, M({ in: at(0, 'Take two answers'), still: true }, go));
    st.add(lbl(h, 400, 218, 'Precision: claims supported', 28, C.navy, 'start'), M({ in: at(0, 'Each measure') }, go));
    st.add(lbl(h, 850, 830, 'Recall: required facts covered', 28, C.navy), M({ in: at(0, 'Each measure', 0.2) }, go));
    [['Careful, incomplete', 625, 520], ['Strong on both', 1075, 520], ['Weak on both', 625, 750], ['Complete, padded', 1075, 750]].forEach(([t, x, y], k) =>
      st.add(lbl(h, x, y, t, 28, C.ink), M({ in: at(0, 'Take two answers', 0.3 + k * 0.2) }, go)));
    st.add(pill(h, 1560, 250, 'Illustrative counts', 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(0, 'counts are illustrative') }, go));
    /* answer 1: careful and short */
    const p1 = h.group(); h.circle(PX(0.2), PY(1.0), 30, { fill: C.navy, parent: p1 }); h.label('1', PX(0.2), PY(1.0) + 1, { size: 32, weight: 700, color: C.white, parent: p1 });
    st.add(p1, M({ in: at(1, 'careful and short') }, go));
    st.add(pill(h, 600, 380, 'Precision 2/2', 'support', { size: 28 }), M({ in: at(1, 'precision is two over two') }, go));
    st.add(pill(h, 600, 445, 'Recall 2/10', 'support', { size: 28 }), M({ in: at(1, 'recall is two over ten') }, go));
    /* answer 2: complete and padded */
    const p2 = h.group(); h.circle(PX(1.0), PY(0.5), 30, { fill: C.blue, parent: p2 }); h.label('2', PX(1.0), PY(0.5) + 1, { size: 32, weight: 700, color: C.white, parent: p2 });
    st.add(p2, M({ in: at(2, 'complete and padded') }, go));
    st.add(pill(h, 1075, 620, 'Precision 10/20', 'support', { size: 28 }), M({ in: at(2, 'Precision is ten over twenty') }, go));
    st.add(pill(h, 1075, 690, 'Recall 10/10', 'support', { size: 28 }), M({ in: at(2, 'recall is ten over ten') }, go));
    /* what matters depends on the use */
    st.add(pill(h, 1605, 330, 'Depends on the use', 'main', { size: 28 }), M({ in: at(3, 'Which failure matters') }, go));
    st.add(box(h, 1605, 440, 450, 110, ['Acts on every sentence', 'Watch precision'], 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'acts on every sentence') }, go));
    st.add(box(h, 1605, 590, 450, 110, ['Needs completeness', 'Watch recall'], 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'relies on completeness') }, go));
    /* a worked-scoring frame */
    st.add(box(h, 500, 480, 400, 100, 'Required facts', 'doc', { size: 34 }), { in: at(4, 'Neither number alone', 0.3) });
    st.add(box(h, 1420, 480, 400, 100, 'Claims made', 'main', { size: 34 }), { in: at(4, 'which answer to trust') });
    st.add(box(h, 960, 480, 330, 100, 'Match', 'support', { size: 34, stroke: C.navy, sw: 4 }), { in: at(4, 'one worked answer', 0.4) });
    st.add(arrow(h, 710, 480, 790, 480, { w: 7, head: 22 }), { in: at(4, 'one worked answer', 0.5), still: true, dur: 0.4 });
    st.add(arrow(h, 1210, 480, 1130, 480, { w: 7, head: 22 }), { in: at(4, 'one worked answer', 0.6), still: true, dur: 0.4 });
  });

  /* ============================================================================ s05 */
  SCENES.s05 = scene((h, st) => {
    const RX = 410, CX = 1450, RW = 580, RY = [320, 420, 520, 620];
    const to2 = { out: at(2, null, 0) };
    /* the extract and the rule */
    st.add(h.doc(560, 400, 230, 180), M({ in: at(0, 'one worked answer'), dur: 0.6 }, to2));
    st.add(pill(h, 560, 550, 'Insurer claim extract', 'support', { size: 30 }), M({ in: at(0, 'claim file') }, to2));
    st.add(pill(h, 560, 630, 'Illustrative and fictional', 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(0, 'illustrative and fictional') }, to2));
    st.add(box(h, 1350, 380, 640, 100, 'Course proposal', 'main', { size: 36 }), M({ in: at(1, 'our own proposal') }, to2));
    st.add(pill(h, 1350, 510, 'Not a published standard', 'ghost', { size: 30, dashed: true, weight: 600 }), M({ in: at(1, 'not a published standard') }, to2));
    st.add(pill(h, 1350, 600, 'Adapted from classified items', 'support', { size: 30 }), M({ in: at(1, 'we adapt the idea') }, to2));
    /* four required facts */
    st.add(lbl(h, RX, 245, 'Required facts', 32, C.navy), { in: at(2, 'The gold set has four required facts') });
    const names = ['1  Loss date', '2  Policy section', '3  Approval step', '4  Appeal window'];
    const phr = ['the loss date', 'the policy section', 'required approval step', 'the appeal window'];
    names.forEach((t, k) => st.add(row(h, RX, RY[k], RW, 74, t), { in: at(2, phr[k]) }));
    st.add(outline(h, RX, RY[2], RW, 74, C.yellow), { in: at(2, 'marked critical'), still: true });
    st.add(pill(h, 860, RY[2], 'Critical', 'warn', { size: 28 }), { in: at(2, 'marked critical'), out: at(4, null, 0) });
    /* answer A */
    st.add(lbl(h, CX, 245, 'Answer A: three distinct claims', 32, C.navy), { in: at(3, 'Answer A makes') });
    st.add(box(h, CX, RY[0], RW, 74, 'Claim: loss date', 'ok', { size: 30, sw: 4 }), { in: at(3, 'Two state the loss date') });
    st.add(box(h, CX, RY[1], RW, 74, 'Claim: policy section', 'ok', { size: 30, sw: 4 }), { in: at(3, 'the policy section correctly') });
    st.add(arrow(h, CX - RW / 2 - 4, RY[0], RX + RW / 2 + 10, RY[0], { w: 7, head: 22 }), { in: at(3, 'Two state the loss date', 0.3), still: true, dur: 0.5 });
    st.add(arrow(h, CX - RW / 2 - 4, RY[1], RX + RW / 2 + 10, RY[1], { w: 7, head: 22 }), { in: at(3, 'the policy section correctly', 0.3), still: true, dur: 0.5 });
    st.add(box(h, CX, 560, RW, 74, 'Claim: invented assertion', 'stop', { size: 30, sw: 5 }), { in: at(3, 'an invented assertion') });
    st.add(box(h, CX, 800, RW, 90, 'Precision: 2 of 3 claims', 'main', { size: 34 }), { in: at(3, 'precision is two over three') });
    st.add(box(h, RX, 800, RW, 90, 'Recall: 2 of 4 facts', 'main', { size: 34 }), { in: at(3, 'recall is two over four') });
    /* the omissions */
    st.add(outline(h, RX, RY[2], RW, 74, C.red), { in: at(4, 'the appeal window were omitted'), still: true });
    st.add(outline(h, RX, RY[3], RW, 74, C.red), { in: at(4, 'the appeal window were omitted', 0.3), still: true });
    st.add(pill(h, 860, RY[2], 'Omitted', 'stop', { size: 28 }), { in: at(4, 'the appeal window were omitted', 0.1) });
    st.add(pill(h, 860, RY[3], 'Omitted', 'stop', { size: 28 }), { in: at(4, 'the appeal window were omitted', 0.4) });
  });

  /* ============================================================================ s06 */
  SCENES.s06 = scene((h, st) => {
    const RX = 960, RW = 500, CX = 1560, CW = 440, RY = [320, 420, 520, 620];
    const to2 = { out: at(2, null, 0) }, to4 = { out: at(4, null, 0) };
    st.add(box(h, 330, 480, 420, 190, ['Answer A', 'Precision 2/3', 'Recall 2/4'], 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(0, 'We change the prompt') }, to2));
    const names = ['1  Loss date', '2  Policy section', '3  Approval step', '4  Appeal window'];
    names.forEach((t, k) => st.add(row(h, RX, RY[k], RW, 74, t), M({ in: at(0, 'the same four required facts', k * 0.2) }, to2)));
    st.add(outline(h, RX, RY[2], RW, 74, C.yellow), M({ in: at(0, 'the same four required facts', 0.9), still: true }, to2));
    /* answer B */
    st.add(lbl(h, CX, 245, 'Answer B: three claims', 32, C.navy), M({ in: at(1, 'Answer B makes') }, to2));
    [['Claim: loss date', 0, 'the loss date'], ['Claim: policy section', 1, 'the policy section'], ['Claim: appeal window', 3, 'the appeal window']].forEach(([t, r, ph]) => {
      st.add(box(h, CX, RY[r], CW, 74, t, 'ok', { size: 30, sw: 4 }), M({ in: at(1, ph) }, to2));
      st.add(arrow(h, CX - CW / 2 - 4, RY[r], RX + RW / 2 + 8, RY[r], { w: 7, head: 22 }), M({ in: at(1, ph, 0.3), still: true, dur: 0.5 }, to2));
    });
    st.add(box(h, CX, 800, 500, 120, ['Answer B', 'Precision 3/3, recall 3/4'], 'main', { size: 28 }), M({ in: at(1, 'precision is three over three') }, to2));
    /* side by side */
    st.add(box(h, 560, 500, 500, 240, ['Answer A', 'Precision  2/3', 'Recall  2/4'], 'support', { size: 36, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Side by side') }, to4));
    st.add(box(h, 1360, 500, 500, 240, ['Answer B', 'Precision  3/3', 'Recall  3/4'], 'main', { size: 36 }), M({ in: at(2, 'Side by side', 0.3) }, to4));
    st.add(arrow(h, 850, 440, 1070, 440, { w: 8, head: 26 }), M({ in: at(2, 'precision rose'), still: true, dur: 0.5 }, to4));
    st.add(lbl(h, 960, 400, 'Precision up', 28), M({ in: at(2, 'precision rose', 0.1) }, to4));
    st.add(arrow(h, 850, 560, 1070, 560, { w: 8, head: 26 }), M({ in: at(2, 'recall rose'), still: true, dur: 0.5 }, to4));
    st.add(lbl(h, 960, 520, 'Recall up', 28), M({ in: at(2, 'recall rose', 0.1) }, to4));
    st.add(pill(h, 960, 662, 'Invented assertion gone', 'support', { size: 28 }), M({ in: at(2, 'has gone') }, to4));
    /* the critical omission */
    st.add(box(h, 1360, 775, 500, 80, 'Approval step omitted', 'warn', { size: 30, sw: 5 }), M({ in: at(3, 'omits the required approval step') }, to4));
    st.add(box(h, 560, 775, 500, 80, 'Approval step omitted', 'warn', { size: 30, sw: 5 }), M({ in: at(3, 'omitted the same step') }, to4));
    st.add(box(h, 960, 890, 1000, 84, 'Both blocked: the critical step is missing', 'stop', { size: 32, sw: 5 }), M({ in: at(3, 'Both answers need revising') }, to4));
    /* how good is good enough */
    st.add(slot(h, 960, 520, 1000, 90, [], 28), { in: at(4, 'does not settle release'), still: true });
    st.add(pill(h, 960, 400, 'Pass mark?', 'main', { size: 40 }), { in: at(4, 'A better score', 0.3) });
  });

  /* ============================================================================ s07 */
  SCENES.s07 = scene((h, st) => {
    const to3 = { out: at(3, null, 0) }, to4 = { out: at(4, null, 0) }, to5 = { out: at(5, null, 0) };
    const LX = 480, RX2 = 1360, RW = 760;
    st.add(box(h, 370, 270, 560, 90, 'Course counting rule', 'main', { size: 34 }), M({ in: at(0, 'A pass mark', 0.1) }, to3));
    st.add(pill(h, 960, 270, 'Not a published standard', 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(0, 'neither a published standard') }, to3));
    st.add(pill(h, 1500, 270, "Not the preprint's recall", 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(0, 'preprint') }, to3));
    const L = [['Repeated claim counts once', 'Repeated claims count once'], ['One fact matches one claim', 'matches at most one claim'], ['No half credit', 'no half credit'], ['Extra supported claim: precision only', 'An extra supported claim']];
    L.forEach(([t, ph], k) => st.add(row(h, 515, 390 + k * 85, 850, 66, t), M({ in: at(1, ph) }, to3)));
    const R = [['Contradiction: unsupported, flagged', 'A contradicted claim'], ['Unavailable: say so to match', 'evidence is unavailable'], ['No claims: report it, never perfect', 'An answer with no claims']];
    R.forEach(([t, ph], k) => st.add(row(h, 1405, 390 + k * 85, 850, 66, t), M({ in: at(2, ph) }, to3)));
    /* the critical gate */
    st.add(box(h, 500, 430, 560, 110, 'Critical fact present?', 'main', { size: 36 }), M({ in: at(3, 'One rule sits above') }, to4));
    st.add(arrow(h, 500, 492, 500, 640, { w: 8, head: 26 }), M({ in: at(3, 'cannot be released'), still: true, dur: 0.6 }, to4));
    st.add(box(h, 500, 720, 560, 100, ['If missing:', 'cannot release'], 'stop', { size: 32, sw: 6 }), M({ in: at(3, 'cannot be released', 0.3) }, to4));
    st.add(arrow(h, 790, 430, 1010, 430, { w: 8, head: 26 }), M({ in: at(3, 'whatever its scores'), still: true, dur: 0.6 }, to4));
    st.add(box(h, 1300, 430, 520, 110, 'Then read the scores', 'support', { size: 34, stroke: C.navy, sw: 4 }), M({ in: at(3, 'whatever its scores', 0.3) }, to4));
    st.add(pill(h, 1300, 640, 'A percentage averages unequal facts', 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(3, 'averages facts of unequal') }, to4));
    /* the pass mark */
    st.add(growBar(h, 360, 540, 600, 80, 'stop', 'Revise', { r: 14, fill: C.white, size: 32 }), M({ in: at(4, 'The pass mark is a separate decision'), still: true, dur: 0.7 }, to5));
    st.add(growBar(h, 960, 540, 600, 80, 'ok', 'Pass', { r: 14, fill: C.white, size: 32 }), M({ in: at(4, 'The pass mark is a separate decision', 0.3), still: true, dur: 0.7 }, to5));
    const mk = h.el('path', { d: 'M960,480 L960,600', fill: 'none', stroke: C.navy, 'stroke-width': 8, 'stroke-linecap': 'round' });
    st.add(mk, M({ in: at(4, 'pass mark is a separate decision'), still: true }, to5));
    st.add(lbl(h, 960, 440, 'Pass mark', 32), M({ in: at(4, 'pass mark is a separate decision', 0.2) }, to5));
    st.add(pill(h, 960, 330, 'No universal threshold found', 'ghost', { size: 28, dashed: true, weight: 600 }), M({ in: at(4, 'no universal threshold') }, to5));
    st.add(box(h, 960, 700, 1000, 100, 'Agreed with the client as a risk decision', 'main', { size: 34 }), M({ in: at(4, 'we agree the pass mark with the client') }, to5));
    /* what the numbers leave out */
    st.add(pill(h, 960, 480, 'What do the numbers leave out?', 'main', { size: 42 }), { in: at(5, 'The cost of a wrong', 0.3) });
  });

  /* ============================================================================ s08 */
  SCENES.s08 = scene((h, st) => {
    const to4 = { out: at(4, null, 0) };
    const dim3 = { dim: [[3, null, 0.45]] };
    st.add(box(h, 470, 400, 640, 260, ['Answer score', 'Precision and recall'], 'doc', { size: 38 }), M({ in: at(0, 'A score is a count') }, to4));
    st.add(slot(h, 1370, 500, 900, 560, [], 28), M({ in: at(0, 'sit outside the numbers'), still: true }, to4));
    st.add(lbl(h, 1370, 250, 'Not covered by the numbers', 32), M({ in: at(0, 'sit outside the numbers', 0.2) }, to4));
    st.add(row(h, 1370, 340, 800, 80, 'How claims were split'), M(M({ in: at(1, 'a score does not show') }, dim3), to4));
    st.add(row(h, 1370, 440, 800, 80, 'Were the required facts right?'), M(M({ in: at(1, 'required facts were the right ones') }, dim3), to4));
    st.add(row(h, 1370, 540, 800, 80, 'What it means to a regulator'), M(M({ in: at(2, 'mean to a regulator') }, dim3), to4));
    st.add(srcTag(h, 1370, 650, 'EU insurance supervisor opinion, August 2025'), M(M({ in: at(2, 'August twenty twenty five') }, dim3), to4));
    st.add(pill(h, 1370, 740, 'Proportionate approach', 'support', { size: 30 }), M(M({ in: at(2, 'proportionate approach') }, dim3), to4));
    st.add(pill(h, 470, 600, 'Context only, no pass mark drawn', 'ghost', { size: 28, dashed: true, weight: 600 }), M(M({ in: at(2, 'as context') }, dim3), to4));
    st.add(h.badge(740, 285, 'warn', 30), M({ in: at(3, 'hide one serious error'), s0: 0.5 }, to4));
    st.add(pill(h, 470, 700, 'One serious error can hide', 'stop', { size: 28 }), M({ in: at(3, 'hide one serious error') }, to4));
    st.add(slot(h, 960, 560, 1200, 100, [], 28), { in: at(4, 'and that has a price'), still: true });
    st.add(pill(h, 960, 420, 'Tokens used by one run', 'main', { size: 38 }), { in: at(4, 'Producing and scoring', 0.3) });
  });

  /* ============================================================================ s09 */
  SCENES.s09 = scene((h, st) => {
    const CXs = [300, 740, 1180, 1620], TY = 260, R1 = 345, R2 = 425;
    const to2 = { out: at(2, null, 0) }, to3 = { out: at(3, null, 0) }, to4 = { out: at(4, null, 0) };
    ['Run', 'Score', 'Tokens', 'Decision'].forEach((t, k) => st.add(box(h, CXs[k], TY, 400, 70, t, 'main', { size: 32 }), { in: at(0, 'Evaluation consumes', k * 0.2) }));
    st.add(box(h, CXs[0], R1, 400, 70, 'Answer A', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(0, 'beside its score') });
    st.add(box(h, CXs[1], R1, 400, 70, '2/3 and 2/4', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(0, 'beside its score', 0.2) });
    st.add(box(h, CXs[0], R2, 400, 70, 'Answer B', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(0, 'beside its score', 0.4) });
    st.add(box(h, CXs[1], R2, 400, 70, '3/3 and 3/4', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(0, 'beside its score', 0.6) });
    st.add(slot(h, CXs[2], R1, 400, 70, 'from usage counts', 28), { in: at(0, 'We record both') });
    st.add(slot(h, CXs[2], R2, 400, 70, 'from usage counts', 28), { in: at(0, 'We record both', 0.2) });
    /* the usage object */
    ['Input', 'Cached', 'Output', 'Reasoning', 'Total'].forEach((t, k) => st.add(box(h, 244 + k * 358, 640, 320, 80, t, k === 4 ? 'main' : 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(1, 'returns input, cached, output', k * 0.3) }, to2)));
    st.add(srcTag(h, 960, 760, 'Microsoft Foundry reasoning models page, December 2026'), M({ in: at(1, 'Foundry documentation') }, to2));
    st.add(lbl(h, 960, 560, 'Usage object returned with each response', 30, C.ink), M({ in: at(1, 'describes a usage object') }, to2));
    /* product status */
    st.add(box(h, 480, 660, 700, 100, ['Cost', 'Preview'], 'warn', { size: 32, sw: 5 }), M({ in: at(2, 'lists Cost as preview') }, to3));
    st.add(box(h, 1400, 660, 760, 120, ['Evaluations: generally available', 'some evaluators in preview'], 'ok', { size: 30, sw: 5 }), M({ in: at(2, 'Evaluations as generally available') }, to3));
    st.add(srcTag(h, 960, 790, 'Microsoft general availability page, 30 November 2026'), M({ in: at(2, 'general availability page') }, to3));
    /* the decision */
    st.add(box(h, CXs[3], R1, 400, 70, 'Revise', 'stop', { size: 30, sw: 5 }), { in: at(3, 'Neither answer can go out') });
    st.add(box(h, CXs[3], R2, 400, 70, 'Revise', 'stop', { size: 30, sw: 5 }), { in: at(3, 'Neither answer can go out', 0.3) });
    st.add(box(h, 960, 680, 1100, 100, 'Not yet ready for a regulator', 'stop', { size: 38, sw: 6 }), M({ in: at(3, 'does not yet go to a regulator') }, to4));
    /* the next run */
    [['Require the', 'approval step', 'require the approval step'], ['Use the supplied', 'extract only', 'restrict claims'], ['Say when evidence', 'is unavailable', 'to say when evidence']].forEach(([a, b, ph], k) =>
      st.add(box(h, 314 + k * 566, 680, 460, 110, [a, b], 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(4, ph) }));
    st.add(box(h, 960, 840, 1000, 84, 'Score the same facts again, record tokens', 'main', { size: 32 }), { in: at(4, 'score the same four facts again') });
    const lp = h.el('path', { d: 'M1460,840 L1770,840 L1770,640', fill: 'none', stroke: C.navy, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    lp.setP = p => h.draw(lp, p);
    st.add(lp, { in: at(4, 'record the tokens'), still: true, dur: 1.0 });
    st.add(arrow(h, 1770, 650, 1770, 468, { w: 8, head: 26 }), { in: at(4, 'record the tokens', 0.9), still: true, dur: 0.5 });
  });
})();
