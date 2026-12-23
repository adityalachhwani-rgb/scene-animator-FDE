/* Week 1, Video 2: Reasoning, Repeatability and Cost: When One Model Call Is Enough. FIRST DRAFT, not approved.
 *
 * Structure: 1. FDE KIT v1 (copied from the pilot standard, extended with panel, loopBack, vbrace, cell helpers).
 *            2. One scene() per scene; every element is built at its final place and given a reveal track st.add(el, {in, out, dim}).
 * Timing: at(cueIndex, 'phrase', delaySeconds) names the moment a phrase is spoken inside a cue (measured once voiced).
 * Colours come only from GL.C. Navy = the main step, blue = input, light blue = reply, tint blocks = working / tokens,
 * white or tint with a soft border = supporting items; red, green, yellow only for stop, success, warning.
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

  /* kit extensions for this video */
  /* panel: a labelled white frame (no shadow) centred at (cx, cy). */
  function panel(h, cx, cy, w, hh, title) {
    const g = h.group();
    h.card(cx, cy, w, hh, { r: 28, fill: C.white, stroke: C.tint3, sw: 3, shadow: false, parent: g });
    if (title) h.label(title, cx, cy - hh / 2 + 42, { size: 34, weight: 700, color: C.navy, parent: g });
    return g;
  }
  /* loopBack: a drawn polyline with an arrow head at its last point (points = [[x,y],...]). */
  function loopBack(h, pts, o) {
    o = o || {};
    const col = o.color || C.navy, gr = h.group();
    const d = 'M' + pts.map(p => p.join(',')).join(' L');
    const ln = h.el('path', { d, fill: 'none', stroke: col, 'stroke-width': o.w || 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gr);
    const a = pts[pts.length - 2], b = pts[pts.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, hl = 28;
    const bx = b[0] - ux * hl, by = b[1] - uy * hl, nx = -uy * hl * 0.55, ny = ux * hl * 0.55;
    const hd = h.el('polygon', { points: `${b[0]},${b[1]} ${bx + nx},${by + ny} ${bx - nx},${by - ny}`, fill: col }, gr);
    gr.setP = p => { h.draw(ln, p); hd.style.opacity = clamp((p - 0.9) / 0.1); };
    return gr;
  }
  /* vbrace: a vertical bracket at x from y1 to y2 opening to the left. */
  function vbrace(h, x, y1, y2) {
    const gr = h.group();
    h.el('path', { d: `M${x},${y1} L${x + 20},${y1} L${x + 20},${y2} L${x},${y2}`, fill: 'none', stroke: C.navy, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gr);
    return gr;
  }
  const lab = (h, text, cx, cy, o) => h.label(text, cx, cy, M({ size: 30, weight: 700, color: C.navy }, o || {}));
  /* ================================================================= FDE KIT v1: END */

  /* ============================================================================ s01 */
  SCENES.s01 = scene((h, st) => {
    const LX = 500, RX = 1420, PY = 510;
    const dimL = { dim: [[4, 'separate design choice', 0.4]] };
    st.add(panel(h, LX, PY, 800, 540, 'Inside one call'), M({ in: at(0, null, 0.3), still: true }, dimL));
    st.add(panel(h, RX, PY, 800, 540, 'Around the call'), { in: at(0, 'who decides what happens'), still: true });

    /* row B: with working (introduced first) */
    st.add(lab(h, 'With working', 140, 480, { size: 28, anchor: 'start' }), M({ in: at(1, 'A reasoning model writes') }, dimL));
    st.add(pill(h, 215, 540, 'Request', 'doc', { size: 28 }), M({ in: at(1, 'A reasoning model writes') }, dimL));
    st.add(arrow(h, 318, 540, 352, 540, { w: 7, head: 22 }), M({ in: at(1, 'intermediate tokens'), still: true, dur: 0.4 }, dimL));
    st.add(box(h, 495, 540, 280, 100, 'Working', 'token', { size: 30 }), M({ in: at(1, 'intermediate tokens', 0.2) }, dimL));
    st.add(arrow(h, 643, 540, 690, 540, { w: 7, head: 22 }), M({ in: at(1, 'before its answer'), still: true, dur: 0.4 }, dimL));
    st.add(pill(h, 780, 540, 'Answer', 'reply', { size: 28 }), M({ in: at(1, 'before its answer', 0.2) }, dimL));
    /* c2: the working takes room and is billed */
    st.add(bracket(h, 355, 840, 618, -1), M({ in: at(2, 'occupy space in the context window'), still: true }, dimL));
    st.add(lab(h, 'Takes room in the window', 597, 662, { size: 30 }), M({ in: at(2, 'occupy space in the context window', 0.2) }, dimL));
    st.add(pill(h, 597, 725, 'Billed as output', 'main', { size: 28 }), M({ in: at(2, 'billed as output tokens') }, dimL));
    st.add(srcTag(h, 960, 840, 'Microsoft Foundry reasoning models page, December 2026'), { in: at(2, 'Microsoft'), out: at(3, null, 0) });
    /* c3: the same call without working, and whether it is returned */
    st.add(lab(h, 'Without working', 140, 340, { size: 28, anchor: 'start' }), M({ in: at(3, 'Picture one call twice') }, dimL));
    st.add(pill(h, 215, 395, 'Request', 'doc', { size: 28 }), M({ in: at(3, 'Picture one call twice') }, dimL));
    st.add(arrow(h, 318, 395, 690, 395, { w: 7, head: 22 }), M({ in: at(3, 'Picture one call twice', 0.3), still: true, dur: 0.6 }, dimL));
    st.add(pill(h, 780, 395, 'Answer', 'reply', { size: 28 }), M({ in: at(3, 'Picture one call twice', 0.5) }, dimL));
    st.add(pill(h, 660, 480, 'Shown? Model dependent', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(3, 'Whether we receive') }, dimL));
    /* c4: the arrangement around the call */
    st.add(box(h, RX, 380, 300, 90, 'The call', 'support', { size: 32, stroke: C.navy, sw: 3 }), { in: at(4, 'belong to the call') });
    st.add(arrow(h, RX, 430, RX, 540, { w: 8, head: 26 }), { in: at(4, 'separate design choice'), still: true, dur: 0.6 });
    st.add(box(h, RX, 620, 620, 130, ['Who chooses', 'the next step?'], 'main', { size: 36 }), { in: at(4, 'separate design choice', 0.3) });
  });

  /* ============================================================================ s02 */
  SCENES.s02 = scene((h, st) => {
    const LY = [330, 510, 690], dimE = { dim: [[4, 'Supported settings differ', 0.45]] };
    const RQ = 640, WK = 1010, RP = 1380;
    /* c0: the request that arrives in every lane */
    LY.forEach((y, k) => st.add(pill(h, RQ, y, 'Request', 'doc', { size: 28 }), M({ in: at(0, null, 0.4 + k * 0.3) }, dimE)));
    /* lane 1: non-reasoning */
    st.add(box(h, 270, LY[0], 340, 96, 'Non-reasoning', 'main', { size: 32 }), M({ in: at(1, 'A non-reasoning model') }, dimE));
    st.add(arrow(h, 742, LY[0], 1290, LY[0], { w: 8 }), M({ in: at(1, 'answers directly'), still: true, dur: 0.8 }, dimE));
    st.add(pill(h, RP, LY[0], 'Reply', 'reply', { size: 28 }), M({ in: at(1, 'writes the reply') }, dimE));
    st.add(pill(h, 1640, LY[0], 'Quick', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(1, 'so it is quick') }, dimE));
    /* lane 2: reasoning */
    st.add(box(h, 270, LY[1], 340, 96, 'Reasoning', 'main', { size: 32 }), M({ in: at(2, 'A reasoning model') }, dimE));
    st.add(arrow(h, 742, LY[1], 858, LY[1], { w: 8, head: 24 }), M({ in: at(2, 'always does its working first'), still: true, dur: 0.5 }, dimE));
    st.add(box(h, WK, LY[1], 260, 96, 'Working', 'token', { size: 30 }), M({ in: at(2, 'always does its working first', 0.2) }, dimE));
    st.add(arrow(h, 1146, LY[1], 1290, LY[1], { w: 8, head: 24 }), M({ in: at(2, 'We pay for that working', 0.1), still: true, dur: 0.5 }, dimE));
    st.add(pill(h, RP, LY[1], 'Reply', 'reply', { size: 28 }), M({ in: at(2, 'We pay for that working', 0.3) }, dimE));
    st.add(pill(h, 1640, LY[1], 'Pay and wait', 'ghost', { size: 28, weight: 600, dashed: true, w: 220 }), M({ in: at(2, 'wait for it') }, dimE));
    st.add(pill(h, 1640, 590, 'Not always better', 'warn', { size: 28, weight: 600, w: 340, sw: 4 }), M({ in: at(2, 'may gain little') }, dimE));
    /* lane 3: hybrid */
    st.add(box(h, 270, LY[2], 340, 96, 'Hybrid', 'main', { size: 32 }), M({ in: at(3, 'Some vendors use the label hybrid') }, dimE));
    st.add(arrow(h, 742, LY[2], 800, LY[2], { w: 8, head: 22 }), M({ in: at(3, 'answer directly or reason on request'), still: true, dur: 0.4 }, dimE));
    st.add(box(h, 1010, LY[2], 400, 96, ['Switch: direct', 'or reason'], 'support', { size: 28, stroke: C.navy, sw: 4 }), M({ in: at(3, 'answer directly or reason on request', 0.2) }, dimE));
    st.add(arrow(h, 1216, LY[2], 1290, LY[2], { w: 8, head: 22 }), M({ in: at(3, 'answer directly or reason on request', 0.6), still: true, dur: 0.4 }, dimE));
    st.add(pill(h, RP, LY[2], 'Reply', 'reply', { size: 28 }), M({ in: at(3, 'answer directly or reason on request', 0.9) }, dimE));
    st.add(pill(h, 1640, LY[2], 'Vendor label', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(3, 'usually says reasoning models') }, dimE));
    st.add(pill(h, 960, 815, 'Settings differ by model', 'main', { size: 32 }), { in: at(4, 'Supported settings differ') });
  });

  /* ============================================================================ s03 */
  SCENES.s03 = scene((h, st) => {
    const RY = [380, 480, 580], LX = 100, LW = 1150, TX = 780, CX = 1100;
    const gone4 = { out: at(4, null, 0) }, gone5 = { out: at(5, null, 0) };
    const specs = [['Input tokens', 'What we send', 'doc', 'Input tokens are'], ['Visible output tokens', 'The reply we read', 'reply', 'Visible output tokens are'], ['Reasoning tokens', 'The working before the reply', 'token', 'Reasoning tokens are']];
    specs.forEach(([name, sub, kind, ph], k) => {
      const y = RY[k], k0 = KIND[kind];
      st.add(box(h, LX + LW / 2, y, LW, 84, '', 'ghost', { stroke: C.tint3, sw: 3 }), M({ in: at(0, null, 0.4 + k * 0.4), still: true }, gone4));
      const sw = h.card(LX + 20 + 12, y, 24, 56, { r: 8, fill: k0.fill, stroke: kind === 'token' ? C.navy : k0.stroke, sw: 3, shadow: false });
      st.add(sw, M({ in: at(1, ph) }, gone4));
      st.add(h.label(name, LX + 62, y - 14, { size: 30, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(1, ph) }, gone4));
      st.add(h.label(sub, LX + 62, y + 22, { size: 28, weight: 600, color: C.navy, anchor: 'start' }), M({ in: at(1, ph, 0.2) }, gone4));
    });
    st.add(pill(h, 960, 232, 'Hypothetical rates: $2 per million input, $8 per million output', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(2, 'hypothetical rates') }, gone4));
    st.add(h.label('Tokens per request', TX, 300, { size: 28, weight: 700, color: C.navy }), M({ in: at(2, 'hypothetical rates', 0.4) }, gone4));
    st.add(h.label('Cost of 1,000 requests', CX + 40, 300, { size: 28, weight: 700, color: C.navy }), M({ in: at(3, 'Over a thousand such requests') }, gone4));
    [['2,000', 0, 'two thousand input tokens'], ['300', 1, 'three hundred output tokens'], ['1,500', 2, 'fifteen hundred reasoning tokens']].forEach(([t, k, ph]) =>
      st.add(h.label(t, TX, RY[k], { size: 38, weight: 700, color: C.navy }), M({ in: at(2, ph) }, gone4)));
    st.add(h.label('$4.00', CX + 40, RY[0], { size: 38, weight: 700, color: C.navy }), M({ in: at(3, 'input costs four dollars') }, gone4));
    st.add(vbrace(h, 1262, RY[1] - 36, RY[2] + 36), M({ in: at(3, 'eighteen hundred tokens each'), still: true }, gone4));
    st.add(h.label('1,800 output tokens', 1308, RY[1] - 8, { size: 28, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(3, 'eighteen hundred tokens each', 0.2) }, gone4));
    st.add(h.label('$2.40', CX + 40, RY[1], { size: 38, weight: 700, color: C.navy }), M({ in: at(3, 'fourteen dollars forty', 0.2) }, gone4));
    st.add(h.label('$12.00', CX + 40, RY[2], { size: 38, weight: 700, color: C.navy }), M({ in: at(3, 'fourteen dollars forty', 0.3) }, gone4));
    st.add(h.label('$14.40 billed', 1308, RY[1] + 32, { size: 30, weight: 700, color: C.navy, anchor: 'start' }), M({ in: at(3, 'fourteen dollars forty', 0.4) }, gone4));
    st.add(box(h, 675, 700, 1150, 92, '', 'support', { stroke: C.navy, sw: 4 }), M({ in: at(3, 'The total is') }, gone4));
    st.add(h.label('Total', LX + 62, 700, { size: 32, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(3, 'The total is') }, gone4));
    st.add(h.label('$18.40', CX + 40, 700, { size: 42, weight: 700, color: C.navy }), M({ in: at(3, 'eighteen dollars forty') }, gone4));
    st.add(box(h, 1580, 700, 440, 100, ['Without reasoning', '$6.40'], 'ghost', { size: 30, stroke: C.navy, sw: 4 }), M({ in: at(3, 'six dollars forty') }, gone4));

    /* c4: the window, then Microsoft's advice */
    const K = 0.3, X0 = 520, WY = [400, 520];
    st.add(h.label('Window used per request', 960, 290, { size: 30, weight: 700, color: C.navy }), M({ in: at(4, 'The window feels it too', 0.7) }, gone5));
    st.add(h.label('With reasoning', 460, WY[0], { size: 30, weight: 700, color: C.ink, anchor: 'end' }), M({ in: at(4, 'The window feels it too', 1.0) }, gone5));
    st.add(h.label('Without reasoning', 460, WY[1], { size: 30, weight: 700, color: C.ink, anchor: 'end' }), M({ in: at(4, 'The window feels it too', 1.2) }, gone5));
    st.add(growBar(h, X0, WY[0], 2000 * K, 70, 'doc', 'Input', { r: 10 }), M({ in: at(4, 'The window feels it too', 1.2), still: true, dur: 0.6 }, gone5));
    st.add(growBar(h, X0 + 2000 * K, WY[0], 1500 * K, 70, 'token', 'Reasoning', { r: 10, size: 28 }), M({ in: at(4, 'The window feels it too', 1.7), still: true, dur: 0.6 }, gone5));
    st.add(growBar(h, X0 + 3500 * K, WY[0], 300 * K, 70, 'reply', null, { r: 10 }), M({ in: at(4, 'The window feels it too', 2.2), still: true, dur: 0.4 }, gone5));
    st.add(h.label('3,800', X0 + 3800 * K + 20, WY[0], { size: 34, weight: 700, color: C.navy, anchor: 'start' }), M({ in: at(4, 'The window feels it too', 2.5) }, gone5));
    st.add(growBar(h, X0, WY[1], 2000 * K, 70, 'doc', 'Input', { r: 10 }), M({ in: at(4, 'The window feels it too', 1.9), still: true, dur: 0.6 }, gone5));
    st.add(growBar(h, X0 + 2000 * K, WY[1], 300 * K, 70, 'reply', null, { r: 10 }), M({ in: at(4, 'The window feels it too', 2.5), still: true, dur: 0.4 }, gone5));
    st.add(h.label('2,300', X0 + 2300 * K + 20, WY[1], { size: 34, weight: 700, color: C.navy, anchor: 'start' }), M({ in: at(4, 'The window feels it too', 2.8) }, gone5));
    st.add(box(h, 960, 680, 1240, 100, ['Reserve at least 25,000 tokens for reasoning and output', 'while a workload is being learned'], 'main', { size: 30 }), M({ in: at(4, 'at least twenty five thousand') }, gone5));
    st.add(srcTag(h, 960, 800, 'Microsoft Foundry reasoning models page, December 2026'), M({ in: at(4, 'Microsoft', 0.2) }, gone5));
    /* c5: no real price */
    st.add(pill(h, 960, 360, 'No real price quoted', 'main', { size: 38 }), { in: at(5, 'no real price') });
    st.add(srcTag(h, 960, 500, 'Foundry pricing page: no per token values, December 2026'), { in: at(5, 'Foundry pricing page') });
    st.add(pill(h, 960, 640, 'Every rate in the estimate is hypothetical', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(5, 'no per token values', 0.4) });
    st.add(box(h, 960, 790, 760, 96, 'Same request twice: same answer?', 'support', { size: 34, stroke: C.navy, sw: 4 }), { in: at(5, 'same request twice') });
  });

  /* ============================================================================ s04 */
  SCENES.s04 = scene((h, st) => {
    /* c0: two reasons */
    const g1 = { out: at(1, null, 0) };
    st.add(box(h, 300, 480, 340, 120, 'One request', 'main', { size: 36 }), M({ in: at(0, 'Not always') }, g1));
    st.add(arrow(h, 478, 450, 760, 360, { w: 8 }), M({ in: at(0, 'two reasons'), still: true, dur: 0.6 }, g1));
    st.add(arrow(h, 478, 510, 760, 600, { w: 8 }), M({ in: at(0, 'two reasons', 0.3), still: true, dur: 0.6 }, g1));
    st.add(box(h, 1180, 340, 800, 110, ['Reason one', 'How the model chooses words'], 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(0, 'how the model chooses words') }, g1));
    st.add(box(h, 1180, 620, 800, 110, ['Reason two', 'How the serving system does arithmetic'], 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(0, 'how the serving system does arithmetic') }, g1));

    /* c1: next token tree and fan of replies */
    const g2 = { out: at(2, null, 0) }, dimS = { dim: [[1, 'A sampling setting', 1]] };
    st.add(box(h, 240, 520, 280, 100, 'Request', 'doc', { size: 32 }), M({ in: at(1, 'builds its reply one token at a time') }, g2));
    const toks = [['"Dear"', 380], ['"Hello"', 520], ['"Thanks"', 660]], rep = ['Reply A', 'Reply B', 'Reply C'];
    toks.forEach(([t, y], k) => {
      st.add(arrow(h, 384, 520 + (y - 520) * 0.35, 640, y, { w: 7, head: 22 }), M({ in: at(1, 'choosing among likely next tokens', 0.2 + k * 0.3), still: true, dur: 0.5 }, g2));
      st.add(box(h, 780, y, 250, 84, t, 'token', { size: 30 }), M({ in: at(1, 'choosing among likely next tokens', 0.4 + k * 0.3), dim: [[1, 'A sampling setting', k === 1 ? 1 : 0.35]] }, g2));
      st.add(arrow(h, 912, y, 1180, y, { w: 7, head: 22 }), M({ in: at(1, 'leads down a different path', 0.2 + k * 0.3), still: true, dur: 0.5, dim: [[1, 'A sampling setting', k === 1 ? 1 : 0.35]] }, g2));
      st.add(box(h, 1330, y, 300, 84, rep[k], 'reply', { size: 30 }), M({ in: at(1, 'leads down a different path', 0.5 + k * 0.3), dim: [[1, 'A sampling setting', k === 1 ? 1 : 0.35]] }, g2));
    });
    st.add(pill(h, 1640, 520, 'Illustrative', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(1, 'leads down a different path', 1.4) }, g2));
    st.add(pill(h, 960, 800, 'A sampling setting narrows the choice', 'main', { size: 32 }), M({ in: at(1, 'A sampling setting') }, g2));

    /* c2: settings reduce, never guarantee */
    const g3 = { out: at(3, null, 0) };
    st.add(pill(h, 330, 360, 'Lower sampling', 'support', { size: 32, w: 400, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Narrowing is different') }, g3));
    st.add(pill(h, 330, 480, 'Fixed seed', 'support', { size: 32, w: 400, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Narrowing is different', 0.4) }, g3));
    st.add(arrow(h, 540, 365, 840, 420, { w: 8 }), M({ in: at(2, 'determinism is not guaranteed'), still: true, dur: 0.5 }, g3));
    st.add(arrow(h, 540, 478, 840, 440, { w: 8 }), M({ in: at(2, 'determinism is not guaranteed', 0.2), still: true, dur: 0.5 }, g3));
    st.add(box(h, 1160, 420, 520, 130, ['Identical output', 'guaranteed?'], 'main', { size: 36 }), M({ in: at(2, 'determinism is not guaranteed', 0.4) }, g3));
    st.add(h.badge(1460, 360, 'warn', 30), M({ in: at(2, 'determinism is not guaranteed', 1.0), s0: 0.5 }, g3));
    st.add(srcTag(h, 700, 640, 'Microsoft reproducible output page, November 2025'), M({ in: at(2, 'reproducible output page', 0.6) }, g3));
    st.add(srcTag(h, 700, 740, 'OpenAI chat reference: seed is best effort'), M({ in: at(2, 'labels the seed best effort', 0.2) }, g3));
    st.add(pill(h, 1500, 690, 'Not guaranteed', 'warn', { size: 34, sw: 5 }), M({ in: at(2, 'determinism is not guaranteed', 0.9) }, g3));

    /* c3 and c4: the one dated experiment */
    const g5 = { out: at(5, null, 0) }, COLS = 16, CW = 64, CX0 = 480, CY0 = 470;
    st.add(srcTag(h, 960, 250, 'Thinking Machines, 10 September 2025'), M({ in: at(3, 'Thinking Machines published') }, g5));
    st.add(box(h, 460, 350, 620, 80, 'One prompt, 1,000 completions', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'one prompt one thousand times') }, g5));
    st.add(pill(h, 1090, 350, 'Temperature zero', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'at temperature zero') }, g5));
    st.add(pill(h, 1520, 350, 'Open model: Qwen3', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'from one open model') }, g5));
    st.add(pill(h, 960, 440, 'Default serving setup', 'main', { size: 30 }), M(g5, { in: at(3, 'default setup'), out: at(4, null, 0) }));
    for (let k = 0; k < 80; k++) {
      const cx = CX0 + (k % COLS) * CW, cy = CY0 + 60 + Math.floor(k / COLS) * 58;
      st.add(h.card(cx, cy, 52, 40, { r: 10, fill: C.tint2, stroke: C.navy, sw: 2, shadow: false }), M(g5, { in: at(3, 'eighty unique completions', k * 0.025), dy: 8, dur: 0.3, out: at(4, 'all one thousand', 0) }));
    }
    st.add(box(h, 960, 880 - 40, 700, 80, '80 different completions', 'support', { size: 32, stroke: C.navy, sw: 3 }), M(g5, { in: at(3, 'eighty unique completions', 2.2), out: at(4, null, 0) }));
    st.add(pill(h, 960, 440, "Authors' batch invariant kernels", 'main', { size: 30 }), M({ in: at(4, 'batch invariant kernels') }, g5));
    st.add(box(h, 960, 620, 700, 110, ['All 1,000 identical'], 'main', { size: 42 }), M({ in: at(4, 'all one thousand completions were identical') }, g5));
    st.add(pill(h, 560, 800, 'One open model, authors\u2019 setup', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(4, 'one open model on the authors') }, g5));
    st.add(pill(h, 1400, 800, 'Nothing about any Azure deployment', 'warn', { size: 28, sw: 4 }), M({ in: at(4, 'says nothing about any Azure deployment') }, g5));

    /* c5: the next question */
    st.add(box(h, 960, 500, 960, 150, ['Settings reduce some variation', 'and guarantee none'], 'main', { size: 40 }), { in: at(5, 'settings reduce some variation') });
    st.add(pill(h, 960, 700, 'Repeatable means correct?', 'support', { size: 36, stroke: C.navy, sw: 4 }), { in: at(5, 'Is a repeatable answer') });
  });

  /* ============================================================================ s05 */
  SCENES.s05 = scene((h, st) => {
    /* c0: two definitions */
    const gT = { out: at(2, null, 0) };
    st.add(box(h, 500, 300, 700, 120, ['Consistency', 'Answers agree with each other'], 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(0, null, 0.4) }, gT));
    st.add(box(h, 1320, 300, 700, 120, ['Accuracy', 'Answers match the facts'], 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(0, 'Accuracy is how close') }, gT));
    /* c1: two targets */
    const tgt = (cx, cy, ph, delay) => {
      [[170, C.white], [120, C.tint1], [70, C.tint2], [24, C.blue]].forEach(([r, f], k) => st.add(h.circle(cx, cy, r, { fill: f, stroke: C.tint3, sw: 3 }), M({ in: at(1, ph, delay + k * 0.1), still: false }, gT)));
    };
    const dots = (cx, cy, pts, ph, delay) => pts.forEach(([dx, dy], k) => st.add(h.circle(cx + dx, cy + dy, 13, { fill: C.navy }), M({ in: at(1, ph, delay + k * 0.15), s0: 0.4 }, gT)));
    tgt(500, 620, null, 0.3);
    dots(500, 620, [[92, -88], [108, -72], [84, -66], [100, -100], [118, -90], [96, -78]], 'tight cluster of shots', 0.4);
    st.add(lab(h, 'Consistent and wrong', 500, 835, { size: 30 }), M({ in: at(1, 'consistent and wrong') }, gT));
    tgt(1320, 620, 'loose cluster around', 0);
    dots(1320, 620, [[-70, -40], [60, 50], [-30, 80], [80, -60], [-50, 20], [10, -30]], 'loose cluster around', 0.4);
    st.add(lab(h, 'Varies, centred on the target', 1320, 835, { size: 30 }), M({ in: at(1, 'its average is right') }, gT));
    /* c2 and c3: the illustrative table */
    const gE = { out: at(4, null, 0) };
    st.add(h.doc(250, 480, 220, 170), M({ in: at(2, 'a letter about a late delivery') }, gE));
    st.add(pill(h, 250, 620, 'Delivery letter', 'support', { size: 28, w: 330 }), M({ in: at(2, 'a letter about a late delivery', 0.2) }, gE));
    st.add(pill(h, 960, 232, 'Illustrative', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(2, 'Here is an illustrative table') }, gE));
    const RY = [330, 410, 490, 570, 650];
    RY.forEach((y, k) => {
      st.add(box(h, 700, y, 440, 64, 'Run ' + (k + 1) + ': Billing', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Five runs say Billing', k * 0.35) }, gE));
      st.add(h.badge(1000, y, 'stop', 22), M({ in: at(2, 'every run is wrong', k * 0.2), s0: 0.5 }, gE));
      st.add(h.label('Wrong', 1040, y, { size: 28, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(2, 'every run is wrong', k * 0.2 + 0.1) }, gE));
    });
    st.add(pill(h, 1560, 450, 'All five agree', 'support', { size: 30, stroke: C.navy, sw: 3 }), M(gE, { in: at(2, 'Every run agrees'), out: at(3, null, 0.2) }));
    st.add(pill(h, 1560, 450, 'Looks reliable', 'warn', { size: 30, sw: 5 }), M({ in: at(3, null, 0.8) }, gE));
    st.add(pill(h, 1500, 640, 'Known fact: a delivery issue', 'main', { size: 28 }), M({ in: at(3, 'facts we already know') }, gE));
    /* c4: the loop */
    const stp = [['Sample many runs', 400], ['Judge against facts', 960], ['Decide', 1520]];
    const stPh = [null, 'judge each against known facts', 'suits every task'];
    stp.forEach(([t, x], k) => {
      st.add(box(h, x, 430, 440, 110, t, 'main', { size: 34 }), { in: at(4, stPh[k], k === 0 ? 0.4 : 0) });
    });
    st.add(arrow(h, 628, 430, 732, 430, { w: 8, head: 24 }), { in: at(4, 'judge each against known facts'), still: true, dur: 0.4 });
    st.add(arrow(h, 1188, 430, 1292, 430, { w: 8, head: 24 }), { in: at(4, 'suits every task'), still: true, dur: 0.4 });
    st.add(loopBack(h, [[1520, 490], [1520, 610], [400, 610], [400, 492]]), { in: at(4, 'What exactly is a model call', -0.6), still: true, dur: 1.2 });
    st.add(pill(h, 960, 740, 'What exactly is a model call?', 'support', { size: 36, stroke: C.navy, sw: 4 }), { in: at(4, 'What exactly is a model call') });
  });

  /* ============================================================================ s06 */
  SCENES.s06 = scene((h, st) => {
    const dimE = { dim: [[4, 'What if the task needs several steps', 0.4]] };
    const CX = 960, CY = 470;
    /* c0: the empty call boundary */
    const bd = h.card(CX, CY, 800, 330, { r: 30, fill: C.white, stroke: C.navy, sw: 5, shadow: false });
    bd.setAttribute('stroke-dasharray', '14 10');
    st.add(bd, M({ in: at(0, null, 0.3), still: true }, dimE));
    st.add(lab(h, 'The call', CX - 372, CY - 128, { size: 32, anchor: 'start' }), M({ in: at(0, null, 0.6) }, dimE));
    st.add(box(h, CX, CY, 300, 110, 'Model', 'main', { size: 36 }), M({ in: at(1, 'one request whose one response', 0.1) }, dimE));
    /* c1: one request in, one response used as the answer */
    st.add(box(h, 270, CY, 340, 270, '', 'support', { stroke: C.navy, sw: 3 }), M({ in: at(1, 'one request') }, dimE));
    st.add(lab(h, 'Request', 270, CY - 100, { size: 30 }), M({ in: at(1, 'one request', 0.2) }, dimE));
    st.add(arrow(h, 446, CY, 556, CY, { w: 8, head: 24 }), M({ in: at(1, 'one request', 0.5), still: true, dur: 0.5 }, dimE));
    st.add(arrow(h, 1364, CY, 1560, CY, { w: 8, head: 24 }), M({ in: at(1, 'one response', 0.1), still: true, dur: 0.6 }, dimE));
    st.add(lab(h, 'Response', 1462, CY - 44, { size: 28 }), M({ in: at(1, 'one response', 0.3) }, dimE));
    st.add(pill(h, 1700, CY, 'Answer', 'reply', { size: 28 }), M({ in: at(1, 'uses as the answer') }, dimE));
    st.add(pill(h, 960, 700, 'Set aside: earlier messages, tool definitions', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(1, 'earlier messages or tool definitions'), out: at(2, null, 0) }, dimE));
    /* c2: goal oriented prompting inside the request */
    [['Goal', 'goal'], ['Context', 'the context'], ['Success', 'what success looks like']].forEach(([t, ph], k) =>
      st.add(pill(h, 270, CY - 30 + k * 66, t, 'doc', { size: 28, w: 260, h: 54 }), M({ in: at(2, ph) }, dimE)));
    /* c3: the three fixed things */
    [[345, 'Input', 'The complaint letter', 'the letter'], [960, 'Evidence', 'The policy text', 'relevant policy text'], [1575, 'Outcome', 'Triaged letter and reply', 'a triaged letter']].forEach(([x, a, b, ph], k) =>
      st.add(box(h, x, 800, 500, 110, [a, b], k === 2 ? 'main' : 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, k === 0 ? 'triage of one complaint letter' : ph, k === 0 ? 0.2 : 0) }, dimE)));
    st.add(pill(h, 960, 700, 'Fixed for the next two arrangements', 'ghost', { size: 28, weight: 600, dashed: true }), M(dimE, { in: at(3, 'desired outcome', 0.4), out: at(4, null, 0) }));
    /* c4: sources and the next question */
    st.add(srcTag(h, 560, 700, 'Azure Architecture Center: least complex'), M({ in: at(4, null, 0.4) }, dimE));
    st.add(srcTag(h, 1380, 700, 'Anthropic, December 2024: simplest that works'), M({ in: at(4, 'simplest solution that works', 0.3) }, dimE));
    st.add(pill(h, 960, 585, 'Several steps?', 'main', { size: 34 }), { in: at(4, 'several steps') });
  });

  /* ============================================================================ s07 */
  SCENES.s07 = scene((h, st) => {
    const SX = [450, 920, 1390], FY = 520;
    const dim4 = { dim: [[4, 'What we gain', 1]] };
    /* c0: the fixed things at the top */
    [[345, 'Input: complaint letter'], [960, 'Evidence: policy text'], [1575, 'Outcome: triaged, replied']].forEach(([x, t], k) =>
      st.add(box(h, x, 250, 500, 70, t, 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(0, null, 0.4 + k * 0.35) }));
    /* c1: the programmed path */
    st.add(h.doc(150, FY, 120, 100), { in: at(1, 'In a fixed workflow') });
    st.add(arrow(h, 215, FY, 284, FY, { w: 8, head: 22 }), { in: at(1, 'In a fixed workflow', 0.4), still: true, dur: 0.4 });
    const steps = [['Classify', 'classifies the letter'], ['Retrieve policy', 'retrieves the policy passage'], ['Draft reply', 'drafts the reply']];
    steps.forEach(([t, ph], k) => {
      st.add(box(h, SX[k], FY, 320, 110, t, 'main', { size: 34 }), { in: at(1, ph) });
      if (k < 2) st.add(arrow(h, SX[k] + 165, FY, SX[k + 1] - 165, FY, { w: 8, head: 24 }), { in: at(1, steps[k + 1][1], -0.3), still: true, dur: 0.4 });
    });
    st.add(arrow(h, 1555, FY, 1650, FY, { w: 8, head: 22 }), { in: at(1, 'drafts the reply', 0.5), still: true, dur: 0.4 });
    st.add(pill(h, 1740, FY, 'Reply', 'reply', { size: 28 }), { in: at(1, 'drafts the reply', 0.7) });
    [0, 2].forEach(k => st.add(pill(h, SX[k], 410, 'Model call', 'doc', { size: 28, h: 52 }), { in: at(1, 'The model is called at chosen steps', k * 0.4) }));
    st.add(lab(h, 'Engineer writes the order', 960, 385, { size: 30 }), { in: at(1, 'the engineer writes the order'), out: at(2, null, 0) });
    /* c2: who decides next */
    st.add(pill(h, 960, 640, 'Who decides next? The program', 'main', { size: 34 }), M(dim4, { in: at(2, 'who should decide what happens next'), out: at(3, null, 0) }));
    st.add(srcTag(h, 640, 800, 'Microsoft Agent Framework guidance'), { in: at(2, 'Agent Framework'), out: at(3, null, 0) });
    st.add(srcTag(h, 1380, 800, 'Azure Architecture Center'), { in: at(2, 'The Azure Architecture Center'), out: at(3, null, 0) });
    /* c3: a branch written in advance */
    st.add(arrow(h, SX[0], 580, SX[0], 664, { w: 8, head: 24 }), { in: at(3, null, 0.4), still: true, dur: 0.5 });
    st.add(lab(h, 'Legal threat', SX[0] + 24, 622, { size: 28, anchor: 'start', color: C.ink }), { in: at(3, 'legal threat', 0.1) });
    st.add(box(h, SX[0], 720, 300, 90, 'Person', 'support', { size: 32, stroke: C.navy, sw: 4 }), { in: at(3, 'sends it to a person') });
    st.add(pill(h, 1000, 700, 'Illustrative rule', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(3, 'We chose that rule in advance'), out: at(4, null, 0) });
    st.add(pill(h, 1000, 790, 'Written in advance, so testable', 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(3, 'so we can test it'), out: at(4, null, 0) });
    /* c4: gain and lose */
    const g4 = { out: at(4, null, 0) };
    st.add(box(h, 1480, 700, 480, 100, ['Gain', 'Predictable, easy to test'], 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(4, 'predictability and easier testing', 0.5) });
    st.add(box(h, 1480, 830, 480, 100, ['Lose', 'No path for a surprise'], 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(4, 'flexibility') });
    st.add(h.badge(1760, 830, 'stop', 24), { in: at(4, 'has no path'), s0: 0.5 });
  });

  /* ============================================================================ s08 */
  SCENES.s08 = scene((h, st) => {
    const HX = 960, HY = 480;
    const gS = { out: at(5, null, 0) };
    /* c0: the path opens up, the model sits at a hub */
    st.add(box(h, HX, HY, 360, 140, ['Model chooses', 'the next step'], 'main', { size: 34 }), M({ in: at(0, null, 0.4) }, gS));
    st.add(pill(h, HX, 330, 'Goal', 'doc', { size: 32 }), M({ in: at(1, 'the LLM decides what happens next') }, gS));
    st.add(arrow(h, HX, 360, HX, 405, { w: 7, head: 20 }), M({ in: at(1, 'the LLM decides what happens next', 0.3), still: true, dur: 0.4 }, gS));
    st.add(srcTag(h, 960, 232, 'Microsoft Agent Framework guidance, August 2026'), M(gS, { in: at(1, 'Agent Framework'), out: at(2, null, 0) }));
    st.add(pill(h, HX, 650, 'Tools', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(1, 'call tools') }, gS));
    st.add(arrow(h, HX, 610, HX, 555, { w: 7, head: 20 }), M({ in: at(1, 'call tools', 0.3), still: true, dur: 0.4 }, gS));
    /* c2: the loop: choose, act, observe */
    st.add(box(h, 1560, 350, 400, 100, 'Act: search policy', 'support', { size: 30, stroke: C.navy, sw: 4 }), M({ in: at(2, null, 0.4) }, gS));
    st.add(arrow(h, 1145, 440, 1400, 380, { w: 8 }), M({ in: at(2, null, 0.8), still: true, dur: 0.5 }, gS));
    st.add(box(h, 1560, 610, 400, 100, 'Observe the result', 'support', { size: 30, stroke: C.navy, sw: 4 }), M({ in: at(2, 'observes the result') }, gS));
    st.add(arrow(h, 1560, 404, 1560, 556, { w: 8 }), M({ in: at(2, 'observes the result', 0.2), still: true, dur: 0.5 }, gS));
    st.add(arrow(h, 1360, 590, 1145, 530, { w: 8 }), M({ in: at(2, 'chooses again'), still: true, dur: 0.5 }, gS));
    st.add(box(h, 360, 480, 440, 130, ['Stop:', 'goal met or limit reached'], 'support', { size: 28, stroke: C.navy, sw: 4 }), M({ in: at(2, 'It stops when') }, gS));
    st.add(arrow(h, 775, 480, 585, 480, { w: 8 }), M({ in: at(2, 'It stops when', 0.2), still: true, dur: 0.5 }, gS));
    /* c3: observation changes the choice */
    st.add(pill(h, 1560, 700, 'No match found', 'warn', { size: 30, sw: 5 }), M({ in: at(3, null, 1.2) }, gS));
    st.add(arrow(h, 870, 548, 640, 700, { w: 8 }), M({ in: at(3, 'asks a person'), still: true, dur: 0.5 }, gS));
    st.add(box(h, 520, 740, 360, 90, 'Ask a person', 'main', { size: 32 }), M({ in: at(3, 'asks a person') }, gS));
    st.add(pill(h, 700, 860, 'The application sets tools and approvals', 'ghost', { size: 28, weight: 600, dashed: true }), M({ in: at(3, 'The application sets') }, gS));
    /* c4: why a goal; more steps */
    st.add(pill(h, 1560, 780, 'More steps, more cost', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(4, 'More steps can mean') }, gS));
    st.add(pill(h, 1560, 850, 'More steps, more variation', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(4, 'more cost and variation') }, gS));
    st.add(pill(h, 960, 232, 'Needs a goal: no fixed script', 'main', { size: 28 }), M({ in: at(4, 'needs a goal'), out: at(5, null, 0) }, { }));
    /* c5: more reasoning inside one call is still one call */
    st.add(pill(h, 250, 480, 'Request', 'doc', { size: 28 }), { in: at(5, 'More reasoning inside a call', 0.7) });
    st.add(arrow(h, 355, 480, 480, 480, { w: 8, head: 24 }), { in: at(5, 'More reasoning inside a call', 1.0), still: true, dur: 0.4 });
    st.add(box(h, 760, 480, 560, 120, 'A longer working block', 'token', { size: 32 }), { in: at(5, 'think longer') });
    st.add(arrow(h, 1045, 480, 1180, 480, { w: 8, head: 24 }), { in: at(5, 'think longer', 0.5), still: true, dur: 0.4 });
    st.add(pill(h, 1300, 480, 'Answer', 'reply', { size: 28 }), { in: at(5, 'think longer', 0.7) });
    st.add(pill(h, 760, 640, 'Still one call, no loop', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(5, 'no action in a loop') });
    st.add(pill(h, 960, 800, 'Which arrangement fits?', 'main', { size: 36 }), { in: at(5, 'How do we choose among the three') });
  });

  /* ============================================================================ s09 */
  SCENES.s09 = scene((h, st) => {
    const RY = [440, 570, 700], RX = 960, RW = 1752;
    const colX = [760, 1070, 1380], arrX = 1683;
    /* c0: the insurer enters, three illustrative tasks */
    st.add(pill(h, 500, 232, 'Mid size general insurer', 'main', { size: 28 }), { in: at(0, 'the insurer enters') });
    st.add(pill(h, 1380, 232, 'COO says claims are too slow', 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(0, 'chief operating officer') });
    const tasks = ['Summarise complaint letters', 'Route and check a claim form', 'Investigate a delay'];
    tasks.forEach((t, k) => {
      st.add(h.card(RX, RY[k], RW, 112, { r: 24, fill: C.white, stroke: C.tint3, sw: 3, shadow: false }), { in: at(0, 'Three illustrative tasks', k * 0.4), still: true });
      st.add(h.label(t, 120, RY[k], { size: 30, weight: 700, color: C.ink, anchor: 'start' }), { in: at(0, 'Three illustrative tasks', k * 0.4 + 0.1) });
    });
    st.add(pill(h, 960, 330, 'Illustrative tasks', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(0, 'Three illustrative tasks', 1.4), out: at(1, 'Is the path known', 0) });
    /* c1: the three questions as column heads */
    ['Path known?', 'Variation allowed?', 'Wrong step costs?'].forEach((t, k) =>
      st.add(h.label(t, colX[k], 330, { size: 28, weight: 700, color: C.navy }), { in: at(1, ['Is the path known', 'How much variation is acceptable', 'What does a wrong step cost'][k], 0.5) }));
    st.add(h.label('Arrangement', arrX, 330, { size: 28, weight: 700, color: C.navy }), { in: at(2, 'one call is enough') });
    /* rows: cells appear when the row is spoken */
    const cells = [
      [['Known', 'Some is fine', 'Caught on review'], 2, 'summarise complaint letters', ['One call']],
      [['Known', 'Little', 'Costly'], 3, 'route and check a claim form', ['Fixed', 'workflow']],
      [['Unknown', 'Within limits', 'Costs more'], 4, 'investigate a delay', ['Agent', 'with limits']]];
    cells.forEach(([vals, ci, ph, arr], k) => {
      vals.forEach((v, j) => st.add(h.label(v, colX[j], RY[k], { size: 30, weight: 600, color: C.ink }), { in: at(ci, ph, 0.3 + j * 0.6) }));
      st.add(box(h, arrX, RY[k], 290, 92, arr, 'main', { size: 28 }), { in: at(ci, k === 0 ? 'one call is enough' : k === 1 ? 'fixed workflow' : 'An agent may fit') });
    });
    /* c5: start simple */
    st.add(srcTag(h, 960, 810, 'Microsoft Azure Architecture Center guidance'), { in: at(5, 'Microsoft') });
    st.add(pill(h, 960, 880, 'Start with one call, move up only for a stated need', 'main', { size: 30, w: 1100 }), { in: at(5, 'moves up only when a stated need requires it') });
  });
})();
