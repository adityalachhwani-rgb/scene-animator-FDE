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

  /* two-line card: title and a sub label inside one rounded rectangle */
  function card2(h, cx, cy, w, hh, title, sub, kind, o) {
    o = o || {};
    const k = KIND[kind], gr = h.group();
    h.card(cx, cy, w, hh, { r: 24, fill: k.fill, stroke: o.stroke || k.stroke, sw: o.sw || 3, shadow: kind === 'main', parent: gr });
    h.label(title, cx, cy - 22, { size: o.size || 34, weight: 700, color: k.text, parent: gr });
    h.label(sub, cx, cy + 34, { size: 28, weight: 600, color: k.text, parent: gr });
    return gr;
  }
  const ghost = (h, cx, cy, text, o) => pill(h, cx, cy, text, 'ghost', M({ size: 28, weight: 600, dashed: true }, o));
  const qmark = (h, cx, cy, r) => {
    const gr = h.group();
    h.circle(cx, cy, r || 30, { fill: C.navy, parent: gr });
    h.label('?', cx, cy + 2, { size: (r || 30) * 1.3, weight: 700, color: C.white, parent: gr });
    return gr;
  };

  /* ============================================================================ s01 */
  SCENES.s01 = scene((h, st) => {
    /* c0: a request is built, the problem stays untouched */
    const g0 = { out: at(1, null, 0) };
    st.add(pill(h, 380, 470, 'Request', 'main', { size: 36 }), M({ in: at(0, null, 0.2) }, g0));
    st.add(arrow(h, 520, 470, 760, 470, { w: 9 }), M({ in: at(0, 'build exactly what was asked for'), still: true, dur: 0.7 }, g0));
    st.add(pill(h, 900, 470, 'Build it', 'main', { size: 36 }), M({ in: at(0, 'build exactly what was asked for', 0.4) }, g0));
    st.add(ghost(h, 1450, 470, 'Problem', { size: 36, w: 280 }), M({ in: at(0, 'the problem behind it') }, g0));
    st.add(h.badge(1450, 390, 'warn', 30), M({ in: at(0, 'stays untouched'), s0: 0.5 }, g0));
    st.add(h.label('Untouched', 1450, 560, { size: 30, weight: 700, color: C.ink }), M({ in: at(0, 'stays untouched', 0.2) }, g0));

    /* c1: the two definitions as two cards */
    const dimEnd = { dim: [[3, 'A request left at that', 0.3]] };
    st.add(card2(h, 500, 470, 700, 220, 'Requested solution', 'what the client asks us to build', 'main'), M({ in: at(1, null, 0.45) }, dimEnd));
    st.add(card2(h, 1420, 470, 700, 220, 'Evidenced business problem', 'a gap, shown by evidence', 'support', { stroke: C.navy, sw: 4, size: 32 }), M({ in: at(1, 'An evidenced business problem', 0.3) }, dimEnd));
    st.add(pill(h, 1300, 650, 'Records', 'support', { size: 30 }), M({ in: at(1, 'records or measurements') }, dimEnd));
    st.add(pill(h, 1560, 650, 'Measurements', 'support', { size: 30 }), M({ in: at(1, 'records or measurements', 0.5) }, dimEnd));

    /* c2: looks like a problem, the gap has no evidence */
    st.add(ghost(h, 500, 330, 'Looks like a problem', { size: 30 }), M({ in: at(2, null, 0.4) }, dimEnd));
    st.add(bracket(h, 850, 1070, 590, -1), M({ in: at(2, 'whether a record or a measurement shows the gap'), still: true }, dimEnd));
    st.add(pill(h, 960, 660, 'No evidence yet', 'warn', { size: 30, sw: 4 }), M({ in: at(2, 'Where none does') }, dimEnd));

    /* c3: discovery fills the gap */
    st.add(pill(h, 960, 790, 'Discovery', 'main', { size: 38 }), { in: at(3, 'Discovery is the work') });
    st.add(arrow(h, 960, 756, 960, 700, { w: 8, head: 24 }), { in: at(3, 'finding out which is which'), still: true, dur: 0.7 });
    st.add(pill(h, 1500, 790, 'Ask for evidence', 'support', { size: 32, stroke: C.navy, sw: 4 }), { in: at(3, 'only evidence shows') });
    st.add(qmark(h, 1760, 790, 40), { in: at(3, 'What are they') });
  });

  /* ============================================================================ s02 */
  SCENES.s02 = scene((h, st) => {
    const FX = [400, 910, 1420], FY = 520, FW = 440, FH = 110, RX = [700, 1220], RY = 690;
    const dimC = { dim: [[3, 'Take a generic request', 0.5]] };
    st.add(h.card(960, 560, 1500, 620, { r: 30, fill: C.white, stroke: C.tint3, sw: 4 }), M({ in: at(0, 'A vague client request is usually one line'), still: true }, dimC));
    st.add(pill(h, 330, 335, 'The request', 'main', { size: 30 }), M({ in: at(0, 'A vague client request is usually one line') }, dimC));
    st.add(box(h, 1130, 335, 1000, 90, '"Make our reporting faster"', 'support', { size: 32, stroke: C.navy, sw: 3 }), M({ in: at(0, 'one line', 0.2) }, dimC));
    const fields = [
      [FX[0], FY, 'Outcome', 'What should change', at(1, 'The outcome is missing')],
      [FX[1], FY, 'Measure', 'How we would know', at(1, 'The measure is missing')],
      [FX[2], FY, 'Scope', 'What is included', at(1, 'Scope is missing')],
      [RX[0], RY, 'Owner', 'Who confirms it', at(2, 'The owner is missing')],
      [RX[1], RY, 'Constraints', 'Budget, time, rules', at(2, 'Constraints are missing')]];
    /* empty outlines appear with the sentence about what the brief leaves out, labels follow when each gap is named */
    fields.forEach(([cx, cy, name, cap, when_], k) => {
      st.add(box(h, cx, cy, FW, FH, '', 'ghost', { dashed: true, sw: 3, shadow: false }), M({ in: at(0, 'Each thing it leaves out', 0.3 + k * 0.35), still: true }, dimC));
      st.add(h.label(name, cx, cy - 18, { size: 34, weight: 700, color: C.navy }), M({ in: when_ }, dimC));
      st.add(h.label(cap, cx, cy + 26, { size: 28, weight: 600, color: C.ink }), M({ in: [when_[0], when_[1], 0.5] }, dimC));
    });
    st.add(h.badge(FX[1] + FW / 2 - 8, FY - FH / 2 + 4, 'stop', 24), M({ in: at(2, 'cannot judge success'), s0: 0.5 }, dimC));
    st.add(pill(h, 1580, 690, 'Five gaps', 'main', { size: 28, w: 220 }), M({ in: at(1, null, 0.3) }, dimC));
    st.add(pill(h, 330, 780, 'Working practice', 'ghost', { size: 28, weight: 600, dashed: true }), { in: at(3, 'working practice') });
    [FX[0], FX[1], FX[2], RX[0], RX[1]].forEach((cx, k) => {
      const cy = k < 3 ? FY - FH / 2 - 8 : RY - FH / 2 - 8;
      st.add(qmark(h, cx + FW / 2 - 6, cy, 24), { in: at(3, 'Who holds each one', 0.15 * k) });
    });
  });

  /* ============================================================================ s03 */
  SCENES.s03 = scene((h, st) => {
    const SP = [960, 300], WK = [380, 700], US = [1540, 700], SV = [960, 560];
    const dimS = { dim: [[3, 'What is special', 0.35]] };
    st.add(box(h, SV[0], SV[1], 380, 130, 'Service', 'main', { size: 40 }), M({ in: at(0, null, 0.2) }, dimS));
    [[SP, 'Sponsor', 'who funds it', at(1, 'the sponsor who funds it')], [WK, 'Does the work', 'who run it', at(1, 'the people who do the work')], [US, 'Uses the result', 'who receive it', at(1, 'those who use the result')]].forEach(([p, name, , t], k) => {
      const seat = h.group();
      h.circle(p[0], p[1] - 4, 70, { fill: C.tint1, stroke: C.tint3, sw: 3, parent: seat });
      st.add(seat, { in: at(0, null, 0.5 + k * 0.4), still: true, dim: [[t[0], t[1], 0.0]] });
      const who = h.group();
      h.person(p[0], p[1], 0.9, { parent: who });
      st.add(who, M({ in: t }, dimS));
      const tagY = p[1] + 124;
      st.add(pill(h, k === 0 ? 740 : p[0], k === 0 ? 300 : tagY, name, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(1, k === 0 ? 'the sponsor' : k === 1 ? 'the people who do the work' : 'those who use the result', 0.3) }, dimS));
    });
    /* seats show only until the real people arrive */
    /* c1 shows a bracket: anyone affected or able to affect the result */
    st.add(pill(h, 330, 290, 'Stakeholder', 'main', { size: 32 }), M({ in: at(1, 'A stakeholder is anyone'), out: at(2, null, 0) }));
    /* c2 view cones and labels */
    const cone = (a, b, ph, label, lx, ly) => {
      const dx = SV[0] - a[0], dy = SV[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L * 46, ny = dx / L * 46;
      const sx = a[0] + dx * 0.2, sy = a[1] + dy * 0.2, ex = a[0] + dx * 0.55, ey = a[1] + dy * 0.55;
      const g = h.group();
      h.el('polygon', { points: `${sx},${sy} ${ex + nx * 1.6},${ey + ny * 1.6} ${ex - nx * 1.6},${ey - ny * 1.6}`, fill: C.tint2, stroke: C.tint3, 'stroke-width': 3, 'fill-opacity': 0.8 }, g);
      st.add(g, M({ in: at(2, ph), still: true, dur: 0.7 }, dimS));
      st.add(pill(h, lx, ly, label, 'support', { size: 28 }), M({ in: at(2, ph, 0.3) }, dimS));
    };
    cone(SP, SV, 'The sponsor sees cost and outcome', 'Cost and outcome', 1330, 300);
    cone(WK, SV, 'The people doing the work see', 'Steps and workarounds', 520, 540);
    cone(US, SV, 'The users see what it is like', 'Waiting or help', 1480, 540);
    [[640, 780], [1280, 780]].forEach(([x, y], k) => {
      st.add(ghost(h, x, y, 'Unspoken', {}), M({ in: at(2, 'many are never said aloud', k * 0.4) }, dimS));
    });
    st.add(ghost(h, 520, 300, 'Unspoken', {}), M({ in: at(2, 'many are never said aloud', 0.8) }, dimS));
    /* c3 */
    st.add(pill(h, 960, 780, 'Differing is normal', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, null, 0.3) }, dimS));
    st.add(pill(h, 960, 880, 'Surface them early', 'main', { size: 32 }), M({ in: at(3, 'bring them out early') }, dimS));
  });

  /* ============================================================================ s04 */
  SCENES.s04 = scene((h, st) => {
    const g1 = { out: at(2, null, 0) };
    /* c0: the sponsor, short and costly */
    const sp = h.group();
    h.person(330, 470, 1.4, { parent: sp });
    st.add(sp, M({ in: at(0, 'The executive sponsor is the senior person') }, g1));
    st.add(pill(h, 330, 640, 'Executive sponsor', 'main', { size: 32 }), M({ in: at(0, 'owns the goal and the budget') }, g1));
    const clock = h.group();
    h.circle(800, 440, 78, { fill: C.white, stroke: C.navy, sw: 6, parent: clock });
    h.el('path', { d: 'M800,440 L800,392 M800,440 L836,462', stroke: C.navy, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none' }, clock);
    st.add(clock, M({ in: at(0, 'time is scarce') }, { out: at(1, null, 0) }));
    st.add(pill(h, 800, 570, 'Short and costly', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(0, 'short and costly') }, { out: at(1, null, 0) }));
    /* c1: what a sponsor typically knows */
    st.add(box(h, 1060, 330, 440, 74, 'Typically knows', 'main', { size: 32 }), M({ in: at(1, 'typically knows the aims') }, g1));
    ['Aims', 'Pressure', 'Constraints', 'Who to ask'].forEach((t, k) => {
      st.add(pill(h, 1060, 430 + k * 92, t, 'support', { size: 30, w: 300 }), M({ in: at(1, ['the aims', 'the pressure behind the request', 'the constraints', 'who else to ask'][k]) }, g1));
    });
    st.add(box(h, 1560, 330, 440, 74, 'Typically knows less', 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(1, 'knows less about process detail') }, g1));
    st.add(pill(h, 1560, 430, 'Process detail', 'ghost', { size: 30, w: 320, dashed: true }), M({ in: at(1, 'process detail', 0.2) }, g1));
    st.add(box(h, 1560, 560, 440, 80, 'Held by the doers', 'ghost', { size: 28, weight: 600, shadow: false }), M({ in: at(1, 'sits with the people doing the work') }, g1));
    st.add(arrow(h, 1560, 475, 1560, 515, { w: 7, head: 20 }), M({ in: at(1, 'sits with the people doing the work'), still: true, dur: 0.4 }, g1));
    /* c2: three preparation steps */
    const steps = [['1  Read', 'what already exists', 'We read what already exists'], ['2  List', 'known and unknown', 'We list what is known and unknown'], ['3  Plan', 'questions, in order', 'we plan the questions']];
    const goS = { out: at(3, null, 0) };
    st.add(pill(h, 960, 360, 'Preparation', 'ghost', { size: 30, weight: 600, dashed: true }), M({ in: at(2, null, 0.3) }, goS));
    steps.forEach(([t, sub, ph], k) => {
      const cx = 480 + k * 480;
      st.add(box(h, cx, 500, 380, 110, t, 'main', { size: 40 }), M({ in: at(2, k === 2 ? 'Then we plan the questions' : ph) }, goS));
      st.add(h.label(sub, cx, 610, { size: 30, weight: 600, color: C.ink }), M({ in: at(2, k === 2 ? 'Then we plan the questions' : ph, 0.3) }, goS));
      if (k < 2) st.add(arrow(h, cx + 200, 500, cx + 280, 500, { w: 8, head: 22 }), M({ in: at(2, k === 0 ? 'We list what is known' : 'Then we plan the questions', -0.2), still: true, dur: 0.4 }, goS));
    });
    /* c3: the one sentence and its unknowns */
    const dimQ = { dim: [[3, 'What kinds of question', 0.35]] };
    st.add(ghost(h, 960, 260, 'Illustrative case: mid size general insurer', {}), { in: at(3, null, 0.3) });
    st.add(box(h, 960, 480, 760, 150, '"Claims are too slow"', 'main', { size: 44 }), M({ in: at(3, 'says that claims are too slow') }, dimQ));
    st.add(pill(h, 960, 598, 'The COO says', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'chief operating officer') }, dimQ));
    const unk = [['Outcome?', 330, 380], ['Measure?', 330, 500], ['Scope?', 330, 620], ['Owner?', 1590, 380], ['Constraints?', 1590, 500], ['Process?', 1590, 620]];
    unk.forEach(([t, x, y], k) => {
      st.add(ghost(h, x, y, t, { w: 260 }), M({ in: at(3, 'the rest is unknown', 0.12 * k) }, dimQ));
    });
    ['Open', 'Probing', 'Quantifying', 'Confirming'].forEach((t, k) => {
      st.add(ghost(h, 330 + k * 420, 800, t + '?', { w: 340, size: 30 }), { in: at(3, 'What kinds of question', 0.2 * k) });
    });
  });

  /* ============================================================================ s05 */
  SCENES.s05 = scene((h, st) => {
    const CX = [300, 740, 1180, 1620], CY = 530, CW = 400, CH = 440;
    const T = [
      ['Open', 'Widen', ['How does this', 'work today?'], 'An open question widens'],
      ['Probing', 'Deepen', ['What happens just', 'before that step?'], 'A probing question deepens'],
      ['Quantifying', 'Size', ['How many', 'a week?'], 'A quantifying question sizes it'],
      ['Confirming', 'Check', ['So is this', 'what you meant?'], 'A confirming question checks']];
    const dimC = { dim: [[3, 'In what order', 0.45]] };
    st.add(pill(h, 960, 262, 'Question types', 'main', { size: 32 }), { in: at(0, null, 0.2) });
    const gA = { out: at(0, 'So we need a small set', 0) };
    st.add(ghost(h, 560, 430, 'Unprepared: whatever is said', { w: 640 }), M({ in: at(0, 'collects whatever') }, gA));
    st.add(box(h, 560, 600, 640, 84, 'Prepared: each question chosen', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(0, 'chooses each question') }, gA));
    st.add(arrow(h, 900, 600, 1080, 600, { w: 8, head: 22 }), M({ in: at(0, 'for the answer it should return'), still: true, dur: 0.5 }, gA));
    st.add(box(h, 1360, 600, 420, 84, 'Answer it returns', 'main', { size: 28 }), M({ in: at(0, 'for the answer it should return', 0.2) }, gA));
    CX.forEach((cx, k) => {
      st.add(h.card(cx, CY, CW, CH, { r: 26, fill: C.white, stroke: C.tint3, sw: 4 }), M({ in: at(0, 'each with its own job', 0.2 * k + 0.5), still: true }, dimC));
      const [name, job, ex, ph] = T[k];
      st.add(pill(h, cx, 360, name, 'main', { size: 32, w: 300 }), M({ in: at(2, ph) }, dimC));
      st.add(h.label(job, cx, 460, { size: 52, weight: 700, color: C.navy }), M({ in: at(2, ph, 0.3) }, dimC));
      st.add(h.label('Example', cx, 540, { size: 28, weight: 600, color: C.navy }), M({ in: at(2, ph, 0.6) }, dimC));
      ex.forEach((l, j) => st.add(h.label(l, cx, 590 + j * 40, { size: 30, weight: 700, color: C.ink }), M({ in: at(2, ph, 0.7) }, dimC)));
      st.add(qmark(h, cx + 160, 332, 26), { in: at(3, 'In what order', 0.2 * k) });
    });
    st.add(pill(h, 1620, 800, 'Invites yes or no', 'support', { size: 28, stroke: C.navy, sw: 3 }), { in: at(3, null, 0.4) });
    const gone = { out: at(2, null, 0) };
    st.add(pill(h, 480, 800, 'Common: open, closed, probing', 'support', { size: 28 }), M({ in: at(1, 'open ended, closed ended') }, gone));
    st.add(pill(h, 1330, 800, 'Program framework: four types', 'main', { size: 28 }), M({ in: at(1, 'four types of its own') }, gone));
    st.add(srcTag(h, 960, 870, 'IIBA guide, version three, 2015, secondary copy'), M({ in: at(1, null, 0.5) }, gone));
  });

  /* ============================================================================ s06 */
  SCENES.s06 = scene((h, st) => {
    const FC = 640, Y0 = 280, BH = 112, GAP = 12, SL = 0.52, WT = 920;
    const wAt = y => WT - (y - Y0) * SL;
    const band = (k, kind, label, o) => {
      const y1 = Y0 + k * (BH + GAP), y2 = y1 + BH, w1 = wAt(y1), w2 = wAt(y2), g = h.group(), c = KIND[kind];
      h.el('polygon', { points: `${FC - w1 / 2},${y1} ${FC + w1 / 2},${y1} ${FC + w2 / 2},${y2} ${FC - w2 / 2},${y2}`, fill: c.fill, stroke: c.stroke, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
      h.label(label, FC, (y1 + y2) / 2, { size: 32, weight: 700, color: c.text, parent: g });
      return g;
    };
    const dimC = { dim: [[3, 'What does this look like', 0.35]] };
    const outl = h.el('polygon', { points: `${FC - WT / 2},${Y0} ${FC + WT / 2},${Y0} ${FC + wAt(Y0 + 4 * BH + 3 * GAP) / 2},${Y0 + 4 * BH + 3 * GAP} ${FC - wAt(Y0 + 4 * BH + 3 * GAP) / 2},${Y0 + 4 * BH + 3 * GAP}`, fill: 'none', stroke: C.tint3, 'stroke-width': 5, 'stroke-dasharray': '14 10' });
    st.add(outl, { in: at(0, null, 0.2), still: true, dim: [[3, 'What does this look like', 0.35]] });
    st.add(h.badge(FC, 790, 'warn', 28), M({ in: at(0, 'lock the sponsor into our own assumptions'), s0: 0.5 }, { out: at(1, null, 0) }));
    st.add(h.label('Our assumptions', FC + 60, 790, { size: 30, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(0, 'lock the sponsor into our own assumptions', 0.2) }, { out: at(1, null, 0) }));
    [['tint1', 'Open: widen', 'We open to widen'], ['support', 'Probing: deepen', 'probe to deepen'], ['doc', 'Quantifying: size', 'quantify to size'], ['main', 'Confirming: check', 'confirm to check']].forEach(([kind, t, ph], k) => {
      st.add(band(k, kind === 'tint1' ? 'support' : kind, t), M({ in: at(1, ph), dy: -20 }, dimC));
    });
    st.add(pill(h, 1580, 330, 'Fewer, well ordered', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(1, 'Fewer questions'), out: at(2, null, 0) });
    st.add(pill(h, 1580, 430, 'More than a long list', 'ghost', { size: 30, weight: 600, dashed: true }), { in: at(1, 'return more than a long list'), out: at(2, null, 0) });
    st.add(pill(h, 1230, 300, 'Wide', 'main', { size: 30 }), { in: at(1, null, 0.4), out: at(2, null, 0) });
    st.add(arrow(h, 1230, 350, 1230, 700, { w: 8, head: 24 }), { in: at(1, 'wide to narrow'), still: true, dur: 0.8, out: at(2, null, 0) });
    st.add(pill(h, 1230, 760, 'Narrow', 'main', { size: 30 }), { in: at(1, 'wide to narrow', 0.6), out: at(2, null, 0) });
    /* c2: three habits, then leading versus neutral */
    ['Ask for an example', 'Note who could contradict', 'Avoid leading questions'].forEach((t, k) => {
      st.add(pill(h, 1480, 320 + k * 90, t, 'support', { size: 30, stroke: C.navy, sw: 3 }), M({ in: at(2, ['We ask for an example', 'We note who could contradict', 'We avoid leading questions'][k]), out: at(3, null, 0) }, dimC));
    });
    st.add(box(h, 1480, 640, 640, 120, ['Leading: "The approval step', 'causes the delays, doesn\'t it?"'], 'ghost', { size: 28, weight: 600, stroke: C.red, sw: 4, shadow: false }), M({ in: at(2, 'because a leading question such as'), out: at(3, null, 0) }, dimC));
    st.add(h.badge(1118, 640, 'stop', 24), M({ in: at(2, 'returns the answer we expected'), s0: 0.5, out: at(3, null, 0) }, dimC));
    st.add(box(h, 1480, 790, 640, 120, ['Neutral: "Where does', 'the waiting happen?"'], 'ghost', { size: 28, weight: 600, stroke: C.green, sw: 4, shadow: false }), M({ in: at(2, 'A neutral one asks'), out: at(3, null, 0) }, dimC));
    st.add(h.badge(1118, 790, 'ok', 24), M({ in: at(2, 'where the waiting happens'), s0: 0.5, out: at(3, null, 0) }, dimC));
    /* c3 */
    st.add(box(h, 1480, 540, 560, 200, ['A real sentence', 'to try this on'], 'main', { size: 36 }), { in: at(3, 'What does this look like', 0.3) });
  });

  /* ============================================================================ s07 */
  SCENES.s07 = scene((h, st) => {
    const PX = 560, PW = 900, PY = 535, PH = 500, BXC = 1450, BWID = 700;
    const dimC = { dim: [[4, 'How do we keep them straight', 0.35]] };
    st.add(pill(h, PX, 240, '"Claims are too slow"', 'main', { size: 32 }), M({ in: at(0, null, 0.2) }, dimC));
    st.add(h.card(PX, PY, PW, PH, { r: 26, fill: C.white, stroke: C.tint3, sw: 4 }), M({ in: at(0, 'Every answer we hear'), still: true }, dimC));
    st.add(ghost(h, PX, 305, 'Illustrative dialogue', { size: 28 }), M({ in: at(0, 'invented to show the method') }, dimC));
    st.add(ghost(h, PX, 520, 'An answer is an account', { size: 32 }), { in: at(1, null, 0.3), out: at(2, null, 0) });
    st.add(h.card(BXC, PY, BWID, PH, { r: 26, fill: C.white, stroke: C.tint3, sw: 4 }), M({ in: at(1, 'the board of requests'), still: true }, dimC));
    st.add(pill(h, BXC, 305, 'Next evidence to ask for', 'main', { size: 30 }), M({ in: at(1, 'the board of requests', 0.2) }, dimC));
    st.add(arrow(h, 1020, PY, 1098, PY, { w: 8, head: 22 }), M({ in: at(1, 'watch what each answer adds'), still: true, dur: 0.5 }, dimC));
    const QA = [
      ['Open: How does a claim move today?', 'Illustrative: claims wait for an assessor', 2, 'An open question', 'claims wait for an assessor'],
      ['Probing: What happens while it waits?', 'Illustrative: it sits in a queue', 2, 'A probing question', 'it sits in a queue'],
      ['Quantifying: How many wait, how long?', 'Illustrative: about one in four, a week', 3, 'A quantifying question', 'about one in four'],
      ['Confirming: Is the wait the delay?', 'Illustrative: mostly yes', 3, 'A confirming question', 'mostly yes']];
    QA.forEach(([q, a, ci, pq, pa], k) => {
      const y = 365 + k * 108;
      st.add(h.label(q, 150, y, { size: 30, weight: 700, color: C.navy, anchor: 'start' }), M({ in: at(ci, pq) }, dimC));
      st.add(h.label(a, 190, y + 44, { size: 28, weight: 600, color: C.ink, anchor: 'start' }), M({ in: at(ci, pa) }, dimC));
    });
    st.add(box(h, BXC, 430, 640, 84, 'Request: times at the wait step', 'main', { size: 28 }), M({ in: at(2, 'request the times recorded') }, dimC));
    st.add(box(h, BXC, 560, 640, 84, 'Open: what do the records say?', 'support', { size: 28, stroke: C.navy, sw: 3 }), M({ in: at(3, 'the real figures open') }, dimC));
    st.add(pill(h, 960, 860, 'Told statements and open items', 'ghost', { size: 30, weight: 600, dashed: true }), { in: at(4, 'a mix of told statements') });
    st.add(qmark(h, 1400, 860, 30), { in: at(4, 'How do we keep them straight') });
  });

  /* ============================================================================ s08 */
  SCENES.s08 = scene((h, st) => {
    const CXs = [420, 960, 1500], CW = 480, CT = 360, CB = 820;
    const goC = { out: at(1, null, 0) };
    /* c0: an unlabelled statement hardens */
    st.add(box(h, 960, 540, 640, 100, '"Claims are too slow"', 'ghost', { size: 34, dashed: true, shadow: false, stroke: C.navy, sw: 3 }), { in: at(0, null, 0.2), out: at(0, 'sounds like a fact', -0.1) });
    st.add(box(h, 960, 540, 640, 100, '"Claims are too slow"', 'main', { size: 34 }), M({ in: at(0, 'sounds like a fact', 0.4) }, goC));
    st.add(pill(h, 960, 700, 'Treated as fact', 'stop', { size: 32, sw: 4 }), M({ in: at(0, 'a build rests on it') }, goC));
    /* c1: three headings */
    const H = [['Known', 'from a named source', 'ok', at(1, 'Known is what')], ['Assumed', 'told, not checked', 'warn', at(1, 'Assumed is what')], ['Unknown', 'cannot say yet', 'support', at(1, 'Unknown is what')]];
    const dimK = { dim: [[3, 'Which unknowns need evidence', 0.35]] };
    H.forEach(([t, sub, kind, when_], k) => {
      st.add(h.card(CXs[k], (CT + CB) / 2, CW, CB - CT, { r: 26, fill: C.white, stroke: C.tint3, sw: 4 }), M({ in: at(1, null, 0.3 + 0.4 * k), still: true }, k === 0 ? dimK : {}));
      st.add(box(h, CXs[k], 300, CW - 60, 80, t, kind, { size: 36, stroke: kind === 'support' ? C.navy : undefined, sw: 4 }), M({ in: when_ }, k === 0 ? dimK : {}));
      st.add(h.label(sub, CXs[k], 384, { size: 28, weight: 600, color: C.ink }), M({ in: when_, delay: 0 }, k === 0 ? dimK : {}));
    });
    st.add(ghost(h, 960, 240, 'Illustrative dialogue', {}), { in: at(2, null, 0.3) });
    /* c2: sort the statements, flying in from below */
    const chip = (col, y, text, ph, extra) => {
      const cx = CXs[col];
      st.add(box(h, cx, y, 430, 70, text, 'support', { size: 28, weight: 600, stroke: C.navy, sw: 3, shadow: false }), M({ in: at(2, ph), dx: 960 - cx, dy: 780 - y, dur: 0.9 }, extra || {}));
    };
    chip(0, 440, 'COO: claims are too slow', 'is known, because the sheet records it', dimK);
    chip(1, 440, 'Assessor wait', 'The assessor wait');
    chip(1, 600, 'One in four', 'the one in four figure');
    chip(2, 440, 'Time start to finish', 'How long claims take');
    /* c3: owner and date tags */
    [[1, 440], [1, 600], [2, 440]].forEach(([col, y], k) => {
      st.add(pill(h, CXs[col], y + 64, 'Who, by when', 'ghost', { size: 28, weight: 600, dashed: true, w: 300 }), { in: at(3, null, 0.3 + 0.7 * k) });
    });
    st.add(qmark(h, 960, 880, 30), { in: at(3, 'from whom') });
  });

  /* ============================================================================ s09 */
  SCENES.s09 = scene((h, st) => {
    const g0 = { out: at(2, null, 0) };
    const dim1 = { dim: [[1, 'We turn each unknown', 0.35]] };
    /* c0: accounts are checked against records, giving a request list */
    const chain = [[330, 'Interview', 'main', 'An interview gives us'], [760, 'Accounts', 'support', 'accounts must be checked'], [1190, ['Check against', 'records'], 'doc', 'checked against records'], [1620, ['Request', 'list'], 'main', 'a list of requests']];
    chain.forEach(([cx, t, kind, ph], k) => {
      st.add(box(h, cx, 330, 340, 120, t, kind, { size: 32, stroke: kind === 'support' ? C.navy : undefined, sw: 4 }), M(M({ in: k === 0 ? at(0, null, 0.3) : at(0, ph) }, dim1), g0));
      if (k < 3) st.add(arrow(h, cx + 180, 330, cx + 250, 330, { w: 8, head: 22 }), M(M({ in: at(0, chain[k + 1][3], -0.3), still: true, dur: 0.4 }, dim1), g0));
    });
    /* c1: three kinds of source */
    const g1 = { out: at(2, null, 0) };
    st.add(ghost(h, 960, 440, 'Each unknown becomes a request', { w: 640 }), { in: at(1, null, 0.3), out: at(2, null, 0) });
    const docI = h.doc(480, 590, 190, 150);
    st.add(docI, M({ in: at(1, 'a document') }, g1));
    st.add(pill(h, 480, 740, 'A document', 'support', { size: 30 }), M({ in: at(1, 'a document', 0.2) }, g1));
    const tbl = h.group();
    h.card(960, 590, 220, 150, { r: 16, parent: tbl });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) h.el('rect', { x: 878 + c * 62, y: 540 + r * 30, width: 52, height: 20, rx: 5, fill: r === 0 ? C.blue : C.tint2 }, tbl);
    st.add(tbl, M({ in: at(1, 'a data extract') }, g1));
    st.add(pill(h, 960, 740, 'A data extract', 'support', { size: 30 }), M({ in: at(1, 'a data extract', 0.2) }, g1));
    const pr = h.group();
    h.person(1440, 580, 1.0, { parent: pr });
    st.add(pr, M({ in: at(1, 'or a person') }, g1));
    st.add(pill(h, 1440, 740, 'A person', 'support', { size: 30 }), M({ in: at(1, 'or a person', 0.2) }, g1));
    st.add(box(h, 960, 850, 1180, 80, 'Each names what we ask and which answer it settles', 'main', { size: 30 }), M({ in: at(1, 'which answer it would settle') }, g1));
    /* c2: the illustrative request list */
    const dim3 = { dim: [[3, 'the recorded times come first', 0.5, 0]] };
    st.add(ghost(h, 960, 262, 'Illustrative requests for the insurer', {}), { in: at(2, 'three illustrative requests') });
    const R = [['Times at the assessment step', 'Data extract', 'The recorded times at the assessment step'], ['Written handling procedure', 'Document', 'The written handling procedure'], ['Interviews with assessors', 'Person', 'the people who assess claims']];
    R.forEach(([t, src, ph], k) => {
      const y = 480 + k * 130;
      st.add(h.card(960, y, 1500, 104, { r: 24, fill: C.white, stroke: C.tint3, sw: 3, shadow: false }), M({ in: at(2, ph), still: true }, k === 0 ? {} : dim3));
      st.add(h.circle(250, y, 28, { fill: C.tint3 }), M({ in: at(2, ph) }, k === 0 ? {} : dim3));
      st.add(h.label(String(k + 1), 250, y + 1, { size: 32, weight: 700, color: C.navy }), M({ in: at(2, ph) }, k === 0 ? {} : dim3));
      st.add(h.label(t, 310, y, { size: 32, weight: 700, color: C.ink, anchor: 'start' }), M({ in: at(2, ph, 0.2) }, k === 0 ? {} : dim3));
      st.add(pill(h, 1200, y, src, 'support', { size: 28, w: 230 }), M({ in: at(2, ph, 0.4) }, k === 0 ? {} : dim3));
      st.add(pill(h, 1560, y, 'Not yet asked', 'ghost', { size: 28, weight: 600, dashed: true, w: 270 }), M({ in: at(2, ph, 0.6) }, k === 0 ? {} : dim3));
    });
    /* c3: told versus measured, the decision */
    st.add(pill(h, 600, 340, 'Interview: where to look', 'support', { size: 30, stroke: C.navy, sw: 3 }), { in: at(3, 'An interview tells us where to look') });
    st.add(pill(h, 1320, 340, 'Records: how large it is', 'doc', { size: 30 }), { in: at(3, 'the records tell us') });
    st.add(box(h, 960, 860, 1300, 84, 'Decision: which evidence, and from whom', 'main', { size: 36 }), { in: at(3, 'the decision in front of us') });
    st.add(h.badge(1790, 480, 'ok', 28), { in: at(3, 'the recorded times come first'), s0: 0.5 });
  });
})();
