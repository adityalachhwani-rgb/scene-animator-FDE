/* Week 1, Video 4: From Symptom to Testable Hypothesis. FIRST DRAFT, not approved.
 * FDE KIT v1 copied from the pilot, then one scene() per scene with reveal tracks driven by at(cue, phrase, delay).
 * Colours only from GL.C.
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

  /* helpers local to this video */
  const gone = k => ({ out: at(k, null, 0) });
  const dimAt = (k, lvl) => ({ dim: [[k, null, lvl === undefined ? 0.3 : lvl]] });
  const ghostBox = (h, cx, cy, w, hh, text, o) => box(h, cx, cy, w, hh, text, 'ghost', M({ dashed: true, stroke: C.navy, sw: 3, size: 30 }, o || {}));
  const ring = (h, cx, cy, w, hh, o) => h.el('rect', { x: cx - w / 2, y: cy - hh / 2, width: w, height: hh, rx: (o && o.r) || 28, fill: 'none', stroke: (o && o.color) || C.navy, 'stroke-width': (o && o.sw) || 6 });

  /* ============================================================================ s01 */
  SCENES.s01 = scene((h, st) => {
    const SY = 560, CX = 1180, YS = [340, 560, 780], d3 = dimAt(3);
    st.add(box(h, 330, SY, 360, 130, 'Symptom', 'main', { size: 40 }), M({ in: at(0, null, 0.3) }, d3));
    st.add(ghostBox(h, 760, SY, 300, 100, 'An explanation'), M({ in: at(0, 'an explanation') }, gone(1)));
    st.add(pill(h, 330, 440, 'Observed and recorded', 'support', { size: 28, stroke: C.navy }), M({ in: at(1, 'observed and recorded') }, d3));
    ['A', 'B', 'C'].forEach((L, i) => {
      const y = YS[i], ph = i === 0 ? 'A suspected cause is an explanation' : 'One symptom usually has several', dl = i === 2 ? 0.6 : 0;
      const dd = { dim: [[2, 'root cause is the cause', i === 1 ? 1 : 0.4], [3, null, 0.3]] };
      st.add(box(h, CX, y, 480, 100, 'Suspected cause ' + L, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(1, ph, dl) }, dd));
      st.add(arrow(h, 930, y, 520, SY + (i - 1) * 30, { w: 7, head: 26 }), M({ in: at(1, ph, dl + 0.2), still: true, dur: 0.6 }, dd));
      st.add(pill(h, 1640, y, 'Not yet evidenced', 'warn', { size: 26, sw: 3 }), M({ in: at(1, 'needs evidence before we build on it', i * 0.35) }, dd));
    });
    st.add(ring(h, CX, YS[1], 520, 130), M({ in: at(2, 'root cause is the cause'), still: true }, d3));
    st.add(pill(h, CX, 470, 'Root cause', 'main', { size: 28 }), M({ in: at(2, 'root cause is the cause', 0.2) }, d3));
    st.add(pill(h, 330, 790, 'Remove the sign', 'stop', { size: 28, sw: 3 }), M({ in: at(2, 'Removing a sign') }, d3));
    st.add(arrow(h, 330, 755, 330, 640, { w: 7, head: 24 }), M({ in: at(2, 'Removing a sign', 0.3), still: true, dur: 0.6 }, d3));
    st.add(pill(h, CX, 670, 'Cause stays in place', 'warn', { size: 28, sw: 3 }), M({ in: at(2, 'leaves its cause in place') }, d3));
    st.add(pill(h, 330, 880, 'Sign or cause?', 'support', { size: 28, stroke: C.navy }), M({ in: at(2, 'which of the two') }, d3));
    st.add(pill(h, CX, 885, 'Grade the statements', 'main', { size: 32 }), { in: at(3, 'How do we grade the statements') });
  });

  /* ============================================================================ s02 */
  SCENES.s02 = scene((h, st) => {
    const X = [420, 960, 1500], d3 = dimAt(3, 0.3), BY = 520;
    const heads = [['Seen', 'main', 'An observation is', 'Saw or measured'], ['Told', 'doc', 'A report is something we were told', 'Passed along'], ['Assumed', 'ghost', 'An assumption is something', 'No evidence so far']];
    heads.forEach(([name, kind, ph, sub], i) => {
      const bin = h.group();
      h.card(X[i], BY, 460, 460, { r: 26, fill: C.white, stroke: i === 2 ? C.navy : C.tint3, sw: i === 2 ? 4 : 3, shadow: false, parent: bin });
      st.add(bin, M({ in: at(0, null, 0.3 + i * 0.3), still: true }, d3));
      st.add(pill(h, X[i], 335, name, kind, { size: 34, w: 260, dashed: i === 2, stroke: i === 2 ? C.navy : undefined, sw: i === 2 ? 3 : undefined }), M({ in: at(1, ph) }, d3));
      st.add(h.label(sub, X[i], 405, { size: 28, weight: 600, color: C.ink }), M({ in: at(1, ph, 0.3) }, d3));
    });
    const stm = [['Chart: slow', 'after noon'], ['Users complained', 'on Monday'], ['Database must be', 'the slow part']];
    const ph2 = ['A monitoring chart', 'A colleague saying users complained', 'The belief that the database'];
    stm.forEach((t, i) => st.add(box(h, X[i], 520, 390, 120, t, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, ph2[i]), dy: -60 }, d3)));
    st.add(pill(h, X[1], 810, 'Cannot check how it was made', 'warn', { size: 28, sw: 3 }), M({ in: at(3, 'we cannot check how it was made') }, d3));
    st.add(pill(h, X[2], 650, 'Suspected cause', 'warn', { size: 28, sw: 3 }), M({ in: at(3, 'A suspected cause stays an assumption') }, d3));
    st.add(pill(h, 960, 232, 'A slow internal service', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, null, 0.3) }, d3));
    st.add(pill(h, 960, 885, 'Toward causes?', 'main', { size: 34 }), { in: at(3, 'how do we move toward causes') });
  });

  /* ============================================================================ s03 */
  SCENES.s03 = scene((h, st) => {
    const X = 520, Y = [260, 395, 530, 665], d3 = dimAt(3, 0.3);
    /* generic skeleton (c0, c1), replaced by the invented fault in c2 */
    st.add(box(h, X, Y[0], 560, 84, 'Symptom', 'main', { size: 34 }), M({ in: at(0, null, 0.3) }, gone(2)));
    for (let i = 1; i < 4; i++) st.add(ghostBox(h, X, Y[i], 560, 84, 'Answer ' + i, { size: 30 }), M({ in: at(1, i === 1 ? 'We ask why of the symptom' : 'why of each answer in turn', i === 3 ? 0.5 : 0) }, gone(2)));
    for (let i = 0; i < 3; i++) {
      st.add(arrow(h, X, Y[i] + 46, X, Y[i + 1] - 46, { w: 7, head: 22 }), M({ in: at(1, i === 0 ? 'We ask why of the symptom' : 'why of each answer in turn', i === 2 ? 0.5 : 0), still: true, dur: 0.5 }, d3));
      st.add(pill(h, X + 190, (Y[i] + Y[i + 1]) / 2, 'Why?', 'main', { size: 28, h: 50, w: 130 }), M({ in: at(1, i === 0 ? 'We ask why of the symptom' : 'why of each answer in turn', i === 2 ? 0.7 : 0.2) }, d3));
    }
    st.add(pill(h, 1370, 232, 'The Five Whys', 'main', { size: 30 }), M({ in: at(1, 'That habit is called the Five Whys', 0.3) }, gone(2)));
    /* five circles: a common starting point */
    for (let k = 0; k < 5; k++) {
      const cx = 1130 + k * 120, g = h.group();
      h.circle(cx, 330, 42, { fill: C.tint2, stroke: C.navy, sw: 3, parent: g });
      h.label(String(k + 1), cx, 331, { size: 34, weight: 700, color: C.navy, parent: g });
      st.add(g, M({ in: at(1, 'Five is a common starting point', k * 0.25) }, gone(2)));
    }
    st.add(pill(h, 1370, 430, 'A common starting point', 'support', { size: 28, stroke: C.navy }), M({ in: at(1, 'Five is a common starting point', 0.4) }, gone(2)));
    st.add(pill(h, 1370, 540, 'Shorter or longer is fine', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(1, 'shorter or longer') }, gone(2)));
    /* the invented fault */
    const L = ['Report arrived late', 'Export started late', 'Server was busy', 'A backup set for the same hour'];
    const ph = ['A nightly report arrived late', 'The export started late', 'because the server was busy', 'because a backup was set'];
    L.forEach((t, i) => st.add(box(h, X, Y[i], 560, 84, t, i === 0 ? 'main' : 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, ph[i], 0.1) }, d3)));
    st.add(pill(h, 1370, 290, 'Invented for teaching', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'invented for teaching'), out: at(3, null, 0) }, d3));
    st.add(pill(h, 1370, 470, 'Each answer is a hypothesis to test', 'support', { size: 28, stroke: C.navy }), M({ in: at(2, 'Each answer is a hypothesis'), out: at(3, null, 0) }, d3));
    /* stop */
    st.add(h.badge(880, Y[3], 'stop', 30), M({ in: at(3, 'leaves the team', 0), s0: 0.5 }, d3));
    st.add(pill(h, 1250, Y[3], 'Stop: next why has no evidence', 'stop', { size: 28, sw: 3 }), M({ in: at(3, 'has no evidence behind it') }, d3));
    st.add(arrow(h, X, Y[3] + 46, X, 750, { w: 7, head: 22, color: C.tint3 }), M({ in: at(3, 'leaves the team', 0.2), still: true, dur: 0.5 }, d3));
    st.add(ghostBox(h, X, 800, 560, 84, 'Next why?', { size: 30 }), M({ in: at(3, 'leaves the team', 0.3) }, d3));
    /* a second chain begins */
    [330, 460, 590].forEach((y, i) => st.add(ghostBox(h, 1650, y, 260, 84, '?', { size: 36 }), { in: at(3, 'What can a single chain miss', i * 0.3) }));
  });

  /* ============================================================================ s04 */
  SCENES.s04 = scene((h, st) => {
    const SX = 960, SY = 330, LX = 520, RX = 1400, Y = [480, 610, 740], d4 = dimAt(4, 0.25);
    st.add(box(h, SX, SY, 460, 90, 'Report arrived late', 'main', { size: 32 }), M({ in: at(0, null, 0.3) }, d4));
    st.add(srcTag(h, SX, 228, 'Card, 2017, healthcare root cause analysis'), M({ in: at(1, 'In a twenty seventeen paper', 0.3) }, d4));
    const L = ['Export started late', 'Server was busy', 'Backup clash'], R = ['Report slow to build', 'Query is slow', 'Reads the whole table'];
    const pl = [['One person asks why the export started late', 'reaches the backup clash'], ['Another asks why the report took so long to build', 'reaches a query that reads']];
    L.forEach((t, i) => {
      st.add(box(h, LX, Y[i], 500, 84, t, i === 2 ? 'main' : 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, i === 0 ? pl[0][0] : pl[0][1], i === 2 ? 0.6 : 0) }, d4));
      if (i > 0) st.add(arrow(h, LX, Y[i - 1] + 44, LX, Y[i] - 44, { w: 7, head: 20 }), M({ in: at(2, pl[0][1], i === 2 ? 0.5 : 0), still: true, dur: 0.5 }, d4));
    });
    R.forEach((t, i) => {
      st.add(box(h, RX, Y[i], 500, 84, t, i === 2 ? 'main' : 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, i === 0 ? pl[1][0] : (i === 1 ? pl[1][1] : 'reads the whole table')) }, d4));
      if (i > 0) st.add(arrow(h, RX, Y[i - 1] + 44, RX, Y[i] - 44, { w: 7, head: 20 }), M({ in: at(2, i === 1 ? pl[1][1] : 'reads the whole table'), still: true, dur: 0.5 }, d4));
    });
    st.add(arrow(h, 860, SY + 40, LX + 150, Y[0] - 44, { w: 7, head: 22 }), M({ in: at(2, pl[0][0]), still: true, dur: 0.6 }, d4));
    st.add(arrow(h, 1060, SY + 40, RX - 150, Y[0] - 44, { w: 7, head: 22 }), M({ in: at(2, pl[1][0]), still: true, dur: 0.6 }, d4));
    st.add(pill(h, 960, 400, 'Two questions', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, null, 0.3) }, d4));
    st.add(pill(h, 240, 395, 'Person A', 'support', { size: 28, stroke: C.navy }), M({ in: at(2, pl[0][0]) }, d4));
    st.add(pill(h, 1680, 395, 'Person B', 'support', { size: 28, stroke: C.navy }), M({ in: at(2, pl[1][0]) }, d4));
    st.add(pill(h, 960, 610, 'Both plausible', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Both are plausible') }, d4));
    st.add(pill(h, LX, 850, 'Candidate A', 'main', { size: 30 }), M({ in: at(3, 'Different starting questions', 0.8) }, d4));
    st.add(pill(h, RX, 850, 'Candidate B', 'main', { size: 30 }), M({ in: at(3, 'only a candidate', 0.3) }, d4));
    st.add(ghostBox(h, 960, 850, 300, 70, 'Candidate C?', { size: 28, r: 35 }), M({ in: at(3, 'keep several candidates open') }, d4));
    st.add(ghostBox(h, 960, 610, 340, 200, ['A hypothesis', 'we can test?'], { size: 32 }), { in: at(3, 'something testable') });
  });

  /* ============================================================================ s05 */
  SCENES.s05 = scene((h, st) => {
    const LX = [480, 1380], d4 = dimAt(4, 0.3);
    const lane = i => {
      const g = h.group();
      h.card(LX[i], 700, 780, 250, { r: 26, fill: C.white, stroke: i === 0 ? C.navy : C.tint3, sw: i === 0 ? 4 : 3, shadow: false, parent: g });
      return g;
    };
    st.add(lane(0), M({ in: at(0, null, 0.3), still: true }, d4));
    st.add(lane(1), M({ in: at(0, null, 0.6), still: true }, d4));
    st.add(ghostBox(h, 960, 330, 1500, 170, 'A hypothesis', { size: 44 }), M({ in: at(0, null, 0.4) }, M(gone(1), d4)));
    st.add(box(h, 960, 330, 1500, 170, 'We think X, because Y', 'main', { size: 46 }), M({ in: at(1, 'A hypothesis takes the form', 0.5), out: at(2, 'For the slow service', 0) }, d4));
    st.add(box(h, 960, 330, 1500, 170, ['We think the slow responses come from the nightly backup,', 'because they begin near midnight'], 'main', { size: 36 }), M({ in: at(2, 'For the slow service', 0.6) }, d4));
    const chips = [['Same kind of case', 'the same kind of case'], ['Same period', 'the same period'], ['Same measure', 'the same measure']];
    chips.forEach(([t, ph], i) => st.add(pill(h, 420 + i * 540, 490, t, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(1, ph), out: at(2, null, 0) }, d4)));
    st.add(pill(h, LX[0], 600, 'Findings that support it', 'doc', { size: 30 }), M({ in: at(2, 'Findings that support it') }, d4));
    st.add(box(h, LX[0], 710, 640, 100, 'Slow only on nights the backup runs', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'slow responses only on nights') }, d4));
    st.add(pill(h, LX[1], 600, 'Findings that weaken it', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Findings that weaken it') }, d4));
    st.add(box(h, LX[1], 710, 640, 100, 'Equally slow when the backup is skipped', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'equal slowness') }, d4));
    st.add(pill(h, 560, 490, 'Who can pull the records', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'who can pull the records') }, d4));
    st.add(pill(h, 1340, 490, 'Second cause: batch import', 'ghost', { size: 30, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(3, 'a batch import') }, d4));
    st.add(pill(h, 960, 885, 'Which case first?', 'main', { size: 34 }), { in: at(3, 'Where do we apply this form first') });
  });

  /* ============================================================================ s06 */
  SCENES.s06 = scene((h, st) => {
    const d4 = { dim: [[4, null, 0.3], [4, 'A process note may say', 0]] };
    const rows = [['Mid size general insurer', 'Now we apply the form'], ['COO says claims are too slow', 'the COO'], ['Complaints are rising', 'Complaints are rising'], ['Regulator is asking questions', 'regulator has started asking']];
    rows.forEach(([t, ph], i) => st.add(box(h, 400, 300 + i * 120, 620, 90, t, i === 1 ? 'main' : 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(0, ph), dim: [[1, null, 0.3]], out: at(2, null, 0) }));
    const gm = { out: at(2, null, 0) };
    st.add(pill(h, 1560, 232, 'Illustrative', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(1, 'is illustrative') }, d4));
    st.add(box(h, 1000, 470, 280, 100, 'Slow claims', 'main', { size: 34 }), M({ in: at(1, 'We have no figures', 0.3) }, gm));
    const br = ['Missing documents', 'Assessment queue', 'Approvals', 'Handoffs between teams'];
    br.forEach((t, i) => {
      const y = 310 + i * 130;
      st.add(arrow(h, 1145, 470, 1340, y, { w: 6, head: 22 }), M({ in: at(1, 'Choosing one branch', 0.3 + i * 0.15), still: true, dur: 0.5 }, gm));
      st.add(ghostBox(h, 1560, y, 420, 90, t, { size: 28 }), M({ in: at(1, 'Choosing one branch', 0.4 + i * 0.15) }, i === 0 ? { out: at(1, 'Ours is claims waiting', 0) } : gm));
    });
    st.add(box(h, 1560, 310, 420, 90, 'Missing documents', 'main', { size: 28 }), M({ in: at(1, 'Ours is claims waiting', 0.6) }, gm));
    st.add(pill(h, 1000, 640, 'Others stay open', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(1, 'the other branches stay open') }, gm));
    st.add(box(h, 960, 350, 1500, 150, ['We think claims are slow because', 'they wait for missing documents'], 'main', { size: 36 }), M({ in: at(2, 'We think claims are slow', 0.6) }, d4));
    const TY = 590, TX = [400, 960, 1520];
    const tl = h.el('path', { d: `M${TX[0]},${TY} L${TX[2]},${TY}`, fill: 'none', stroke: C.navy, 'stroke-width': 7, 'stroke-linecap': 'round' });
    tl.setP = p => h.draw(tl, p);
    st.add(tl, M({ in: at(2, 'The comparable records'), still: true, dur: 1.0 }, d4));
    st.add(pill(h, 960, 735, 'Claims of one type, one quarter', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'claims of one type'), out: at(3, null, 0) }, d4));
    [['Opened', 'dates for opened'], ['Documents complete', 'documents complete'], ['Assessed', 'and assessed']].forEach(([t, ph], i) => {
      st.add(h.circle(TX[i], TY, 20, { fill: C.navy }), M({ in: at(2, ph) }, d4));
      st.add(h.label(t, TX[i], TY - 55, { size: 30, weight: 700, color: C.navy }), M({ in: at(2, ph, 0.1) }, d4));
    });
    st.add(pill(h, 960, 840, 'Conditional: no result yet', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'All of this is conditional'), out: at(3, null, 0) }, d4));
    st.add(bracket(h, TX[0], TX[1] - 20, TY + 55, -1), M({ in: at(3, 'most of the time falling', 0), still: true }, d4));
    st.add(h.label('Wait before documents complete', (TX[0] + TX[1]) / 2, TY + 110, { size: 28, weight: 600, color: C.ink }), M({ in: at(3, 'most of the time falling', 0.1) }, d4));
    st.add(pill(h, (TX[0] + TX[1]) / 2, TY + 190, 'Supports it', 'main', { size: 30 }), M({ in: at(3, 'would gain support') }, d4));
    st.add(bracket(h, TX[1] + 20, TX[2], TY + 55, -1), M({ in: at(3, 'waited as long after that point', 0), still: true }, d4));
    st.add(h.label('Wait after documents complete', (TX[1] + TX[2]) / 2, TY + 110, { size: 28, weight: 600, color: C.ink }), M({ in: at(3, 'waited as long after that point', 0.1) }, d4));
    st.add(pill(h, (TX[1] + TX[2]) / 2, TY + 190, 'Weakens it', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(3, 'it would weaken') }, d4));
    st.add(h.doc(960, 520, 260, 200), { in: at(4, 'A process note may say') });
    st.add(pill(h, 960, 680, 'Process note', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(4, 'A process note may say', 0.3) });
    st.add(pill(h, 960, 770, 'What really happens?', 'main', { size: 32 }), { in: at(4, 'what really happens') });
  });

  /* ============================================================================ s07 */
  SCENES.s07 = scene((h, st) => {
    const d3 = dimAt(3, 0.3), RA = 340, RB = 620, X0 = 700;
    st.add(h.doc(330, 430, 250, 200), M({ in: at(0, null, 0.3) }, gone(1)));
    st.add(pill(h, 330, 580, 'Written process note', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(0, null, 0.6) }, gone(1)));
    st.add(arrow(h, 500, 430, 700, 430, { w: 8, head: 26 }), M({ in: at(0, 'assume it describes the work'), still: true, dur: 0.6 }, gone(1)));
    st.add(box(h, 940, 430, 400, 110, ['Describes', 'the work?'], 'main', { size: 34 }), M({ in: at(0, 'assume it describes the work', 0.3) }, gone(1)));
    st.add(box(h, 300, RA, 400, 110, ['Intent', 'from the note'], 'doc', { size: 32 }), M({ in: at(1, 'A written rule records intent', 0.6) }, d3));
    st.add(box(h, 300, RB, 400, 110, ['What happened', 'from the records'], 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(1, 'A timestamp records what did happen') }, d3));
    const lineA = h.el('path', { d: `M${X0},${RA} L1780,${RA}`, fill: 'none', stroke: C.tint3, 'stroke-width': 6, 'stroke-linecap': 'round' });
    const lineB = h.el('path', { d: `M${X0},${RB} L1780,${RB}`, fill: 'none', stroke: C.tint3, 'stroke-width': 6, 'stroke-linecap': 'round' });
    lineA.setP = p => h.draw(lineA, p); lineB.setP = p => h.draw(lineB, p);
    st.add(lineA, M({ in: at(1, 'A written rule records intent', 0.9), still: true, dur: 0.8 }, d3));
    st.add(lineB, M({ in: at(1, 'A timestamp records what did happen', 0.4), still: true, dur: 0.8 }, d3));
    st.add(pill(h, 1240, 480, 'The two can differ', 'warn', { size: 28, sw: 3 }), M({ in: at(1, 'The two can differ') }, d3));
    st.add(h.circle(X0 + 40, RA, 20, { fill: C.navy }), M({ in: at(2, 'documents being complete') }, d3));
    st.add(h.label('Documents complete', X0 + 40, RA - 60, { size: 28, weight: 700, color: C.navy }), M({ in: at(2, 'documents being complete', 0.1) }, d3));
    st.add(growBar(h, X0 + 40, RA, 560, 40, 'main', null, { r: 20 }), M({ in: at(2, 'within two days'), still: true, dur: 0.9 }, d3));
    st.add(h.circle(X0 + 600, RA, 20, { fill: C.navy }), M({ in: at(2, 'That is the planned timeline') }, d3));
    st.add(h.label('Assessment starts', X0 + 600, RA - 60, { size: 28, weight: 700, color: C.navy }), M({ in: at(2, 'That is the planned timeline', 0.1) }, d3));
    st.add(h.label('Two days', X0 + 320, RA + 50, { size: 30, weight: 700, color: C.navy }), M({ in: at(2, 'within two days', 0.5) }, d3));
    st.add(pill(h, 1640, 232, 'Illustrative', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'illustrative') }, d3));
    st.add(h.circle(X0 + 40, RB, 20, { fill: C.blue }), M({ in: at(2, 'marked complete') }, d3));
    st.add(h.label('Marked complete', X0 + 40, RB + 60, { size: 28, weight: 700, color: C.navy }), M({ in: at(2, 'marked complete', 0.1) }, d3));
    st.add(h.circle(X0 + 760, RB, 20, { fill: C.white, stroke: C.navy, sw: 4 }), M({ in: at(2, 'assessment began') }, d3));
    st.add(h.label('Assessment began', X0 + 760, RB + 60, { size: 28, weight: 700, color: C.navy }), M({ in: at(2, 'assessment began', 0.1) }, d3));
    st.add(pill(h, X0 + 400, RB, 'Not seen yet', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'we have not seen those dates') }, d3));
    st.add(pill(h, 660, 830, 'Ask for the records', 'main', { size: 32 }), M({ in: at(3, 'ask for the records') }, d3));
    st.add(arrow(h, 660, 795, 660, 760, { w: 7, head: 20 }), M({ in: at(3, 'ask for the records', 0.2), still: true, dur: 0.4 }, d3));
    st.add(pill(h, 1300, 830, 'While we are unsure?', 'main', { size: 32 }), { in: at(3, 'What do we do while we are unsure') });
  });

  /* ============================================================================ s08 */
  SCENES.s08 = scene((h, st) => {
    const X = [340, 960, 1580], d4 = dimAt(4, 0.3), d3x = { out: at(3, null, 0) };
    X.forEach((x, i) => {
      const g = h.group();
      h.card(x, 560, 500, 540, { r: 26, fill: C.white, stroke: C.tint3, sw: 3, shadow: false, parent: g });
      st.add(g, M({ in: at(0, null, 0.3 + i * 0.3), still: true }, d4));
    });
    const hd = [['Observations', 'main', 'We keep three lists apart', 'Seen'], ['Hypotheses', 'doc', 'Hypotheses are what we suspect', 'Suspected, with confidence'], ['Missing evidence', 'ghost', 'Missing evidence is what we still need', 'To request, with who verifies']];
    hd.forEach(([t, k, ph, sub], i) => {
      st.add(pill(h, X[i], 335, t, k, { size: 30, w: 400, dashed: i === 2, stroke: i === 2 ? C.navy : undefined, sw: i === 2 ? 3 : undefined }), M({ in: at(1, ph) }, d4));
      st.add(h.label(sub, X[i], 400, { size: 28, weight: 600, color: C.ink }), M({ in: at(1, ph, 0.3) }, d4));
    });
    const trk = h.group();
    h.el('rect', { x: X[1] - 200, y: 664, width: 400, height: 32, rx: 16, fill: C.white, stroke: C.navy, 'stroke-width': 3 }, trk);
    st.add(trk, M({ in: at(1, 'each with a confidence level'), still: true }, d4));
    st.add(h.label('Confidence', X[1], 720, { size: 28, weight: 600, color: C.ink }), M({ in: at(1, 'each with a confidence level', 0.2) }, d4));
    st.add(arrow(h, 700, 780, 595, 780, { w: 7, head: 24 }), M({ in: at(2, 'A statement moves between lists', 0.3), still: true, dur: 0.5 }, d3x));
    st.add(arrow(h, 1320, 780, 1215, 780, { w: 7, head: 24 }), M({ in: at(2, 'only when evidence moves it', 0.2), still: true, dur: 0.5 }, d3x));
    st.add(pill(h, 960, 880, 'Moves only with evidence', 'main', { size: 30 }), M({ in: at(2, 'only when evidence moves it', 0.3) }, d3x));
    st.add(srcTag(h, 960, 232, 'UK government digital blog, 11 December 2026'), M({ in: at(2, 'eleventh December') }, d3x));
    st.add(pill(h, 1640, 232, 'A single post', 'ghost', { size: 28, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(2, 'It is a single blog post') }, d3x));
    st.add(ghostBox(h, X[0], 530, 420, 100, ['None first hand', 'yet'], { size: 28 }), M({ in: at(3, 'nothing is observed first hand') }, d4));
    st.add(box(h, X[0], 670, 420, 130, ['Reports only:', 'slow claims,', 'rising complaints'], 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'reports from the client') }, d4));
    st.add(box(h, X[1], 530, 420, 110, ['Claims wait for', 'missing documents'], 'doc', { size: 28 }), M({ in: at(3, 'The documents hypothesis') }, d4));
    st.add(growBar(h, X[1] - 200, 680, 110, 32, 'doc', null, { r: 16 }), M({ in: at(3, 'low confidence'), still: true, dur: 0.7 }, d4));
    st.add(h.label('Low', X[1] + 40, 680, { size: 28, weight: 700, color: C.navy }), M({ in: at(3, 'low confidence', 0.3) }, d4));
    st.add(box(h, X[2], 540, 420, 150, ['Dates: opened,', 'documents complete,', 'assessed'], 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'the missing evidence is the dates') }, d4));
    st.add(pill(h, X[2], 710, 'Owner: the COO names one', 'warn', { size: 26, sw: 3, w: 440 }), M({ in: at(3, 'an owner the COO can name') }, d4));
    st.add(pill(h, 960, 885, 'What goes in a prompt?', 'main', { size: 34 }), { in: at(4, 'What from all of this goes into a prompt') });
  });

  /* ============================================================================ s09 */
  SCENES.s09 = scene((h, st) => {
    const IX = 560, OX = 1360, d3 = dimAt(3, 0.35), g1 = gone(2);
    const laneCard = (cx, stroke, sw) => { const g = h.group(); h.card(cx, 560, 780, 520, { r: 26, fill: C.white, stroke, sw, shadow: false, parent: g }); return g; };
    st.add(laneCard(IX, C.navy, 4), M({ in: at(0, 'what we hand to a model'), still: true }, d3));
    st.add(pill(h, IX, 335, 'In the prompt', 'main', { size: 32, w: 420 }), M({ in: at(0, 'what we hand to a model', 0.3) }, d3));
    st.add(laneCard(OX, C.tint3, 3), M({ in: at(0, 'finding out what that starting point'), still: true }, d3));
    st.add(pill(h, OX, 335, 'Stays out', 'ghost', { size: 32, w: 420, dashed: true, stroke: C.navy, sw: 3 }), M({ in: at(0, 'finding out what that starting point', 0.3) }, d3));
    st.add(pill(h, IX, 395, 'Context is read as given', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(1, 'The reason to be careful', 0.3) }, M(g1, d3)));
    st.add(ghostBox(h, IX, 505, 560, 100, 'Assumed cause', { size: 32 }), M({ in: at(1, 'An assumption placed in as context') }, M(g1, d3)));
    st.add(arrow(h, IX, 560, IX, 625, { w: 8, head: 24 }), M({ in: at(1, 'turns into an instruction'), still: true, dur: 0.5 }, M(g1, d3)));
    st.add(pill(h, IX, 670, 'Read as an instruction', 'warn', { size: 30, sw: 3 }), M({ in: at(1, 'turns into an instruction', 0.3) }, M(g1, d3)));
    st.add(pill(h, IX, 770, 'Steers the answer', 'stop', { size: 30, sw: 3 }), M({ in: at(1, 'steers the answer') }, M(g1, d3)));
    st.add(pill(h, 960, 232, 'Insurer statements', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(2, 'Sort the statements about the insurer', 0.3) }, d3));
    [['Claims are slow', 'claims are slow'], ['Complaints are rising', 'complaints are rising'], ['Regulator is asking', 'regulator is asking questions']].forEach(([t, ph], i) =>
      st.add(box(h, IX, 440 + i * 105, 620, 84, t, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, ph, 0.15) }, d3)));
    st.add(pill(h, IX, 760, 'Reported by the client', 'main', { size: 28 }), M({ in: at(2, 'labelled as reported by the client') }, d3));
    st.add(ghostBox(h, OX, 460, 620, 110, ['Hypothesis:', 'missing documents'], { size: 30 }), M({ in: at(2, 'The documents hypothesis') }, d3));
    st.add(ghostBox(h, OX, 620, 620, 90, 'Open question: the dates', { size: 30 }), M({ in: at(2, 'open question about the dates') }, d3));
    st.add(ring(h, IX, 560, 800, 540), { in: at(3, 'established context'), still: true });
    st.add(pill(h, IX, 885, 'Established context in', 'main', { size: 30 }), { in: at(3, 'established context') });
    st.add(pill(h, OX, 885, 'Assumption or open question out', 'ghost', { size: 30, dashed: true, stroke: C.navy, sw: 3 }), { in: at(3, 'assumption or open question') });
  });
})();
